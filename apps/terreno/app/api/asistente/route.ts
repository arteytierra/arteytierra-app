import { SITE_ORIGIN } from '@/lib/http';
import { limitar } from '@/lib/rateLimit';
import { getCurrentUser } from '@/lib/auth/session';
import { askClaude, type ClaudeMessage } from '@arteytierra/ia/claude';
import { getPlan } from '@/lib/auth/plan';
import { faltaParaPreguntar } from '@/lib/asistente/base';
import { contextoDelProyecto } from '@/lib/asistente/contexto';
import { bloquesDelTerritorio, ecorregionDelPredio } from '@/lib/asistente/territorio';
import { tomarPregunta } from '@/lib/asistente/cupo';
import { falloDelModelo } from '@/lib/asistente/falloDelModelo';
import { leerBitacoraDelProyecto } from '@/lib/bitacoraServidor';
import {
  asistenteHabilitado, promptDelAsistente,
  LIMITE_BITACORA, LIMITE_HISTORIAL, LIMITE_PREGUNTA,
} from '@/lib/asistente/contrato';
import type { InformeData } from '@/lib/informe';
import { decirEnLaRuta, type Decir } from '@/lib/idiomaRuta';

/**
 * El asistente del agua.
 *
 * Recibe el análisis que el proyecto ya calculó, una pregunta y el ida y vuelta
 * anterior, y devuelve una respuesta escrita bajo el contrato de
 * `lib/asistente/contrato.ts`, que es lo único que impide que esto sea un
 * generador de números plausibles.
 *
 * ## Por qué el análisis viaja en el pedido y no se lee de la base
 *
 * Porque ya está en la pantalla. El mapa tiene el `InformeData` armado en
 * memoria —es el mismo objeto con el que se arma el informe— y leerlo de nuevo
 * del proyecto guardado obligaría a que el asistente sólo funcione después de
 * guardar, que es justo cuando menos se lo necesita: las preguntas aparecen
 * mientras se trabaja.
 *
 * No abre un agujero: son los datos de quien pregunta, de su propio predio. Lo
 * peor que puede hacer alguien mandando un análisis inventado es recibir una
 * respuesta sobre un predio inventado.
 *
 * ## Y por qué la bitácora sí se lee de la base
 *
 * Por lo contrario de lo anterior: no está en la pantalla. Las entradas se
 * cargan desde el teléfono, en el campo, y el mapa abierto en la computadora no
 * las tiene. Además son el único dato del contexto que no es copia de lo que el
 * usuario ya ve: leerlas de la base con la sesión de quien pregunta, y no con
 * la clave de service-role, es lo que impide que un `proyectoId` ajeno escrito
 * a mano en el cuerpo del pedido devuelva la bitácora de otra persona. La
 * política de `terreno.bitacora` es la que decide, no este archivo.
 *
 * ## Las cuatro puertas antes de gastar un peso
 *
 * 1. **La bandera**, que falla cerrada: sin `ASISTENTE_ENABLED=true` esto no
 *    habla. Cada consulta le cuesta plata a quien paga la cuenta de la API.
 * 2. **La sesión.** No hay asistente sin cuenta.
 * 3. **La base**: sin los análisis de `lib/asistente/base.ts` no hay nada que
 *    contestar. Va antes del cupo, así que no le gasta la pregunta a nadie.
 * 4. **Los dos límites por usuario**: el de por minuto frena el bucle accidental
 *    de un cliente que reintenta solo, y el mensual es el que trae cada plan
 *    (`lib/asistente/cupo.ts`), compartido con las preguntas a la guía.
 */

const HDRS = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': SITE_ORIGIN };

/** Una respuesta de Claude puede tardar; el techo de Hobby son 60 s. */
export const runtime = 'nodejs';
export const maxDuration = 60;

interface Body {
  informe?: InformeData;
  pregunta?: string;
  historial?: ClaudeMessage[];
  /** El proyecto guardado, si lo hay: sin él no hay bitácora que leer. */
  proyectoId?: string;
}

export async function POST(req: Request) {
  if (!asistenteHabilitado()) {
    return err(t => t('El asistente todavía no está disponible.'), 503);
  }

  const user = await getCurrentUser();
  if (!user) return err(t => t('Necesitás iniciar sesión.'), 401);

  // Por usuario y no por IP: acá ya sabemos quién es, y la IP de una oficina
  // con varias personas trabajando es una sola.
  if (!limitar(`asistente:${user.id}`, 20, 60_000)) {
    return err(t => t('Esperá unos segundos antes de la próxima pregunta.'), 429);
  }

  let body: Body;
  try { body = await req.json() as Body; } catch { return err(t => t('JSON inválido.'), 400); }

  const pregunta = (body.pregunta ?? '').trim();
  if (!pregunta) return err(t => t('Escribí una pregunta.'), 400);
  if (pregunta.length > LIMITE_PREGUNTA) {
    return err(t => t('La pregunta no puede pasar de {tope} caracteres.', { tope: LIMITE_PREGUNTA }), 400);
  }
  if (!body.informe) return err(t => t('Falta el análisis del proyecto.'), 400);

  const plan = await getPlan(user.id);
  const faltan = faltaParaPreguntar(body.informe, plan);
  if (faltan.length > 0) {
    return err(t => t('Para contestar sobre este predio todavía falta calcular: {faltan}.', {
      faltan: faltan.map(p => t(p.nombre)).join(', '),
    }), 422);
  }

  // Sin proyecto guardado va `undefined`, que el contexto dice como «todavía
  // no se puede tener bitácora» y no como «no hay entradas».
  const proyectoId = typeof body.proyectoId === 'string' ? body.proyectoId.trim() : '';
  const [bitacora, donde] = await Promise.all([
    proyectoId ? leerBitacoraDelProyecto(proyectoId, LIMITE_BITACORA) : undefined,
    ecorregionDelPredio(body.informe, plan),
  ]);

  const contexto = contextoDelProyecto(body.informe, bitacora, bloquesDelTerritorio(body.informe, donde));

  // El historial se recorta acá y no en el cliente: lo que el cliente mande es
  // una sugerencia, y un historial largo es la forma más fácil de inflar el
  // costo de una consulta.
  const historial = (body.historial ?? [])
    .filter(m => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .slice(-LIMITE_HISTORIAL);

  const mensajes: ClaudeMessage[] = [...historial, { role: 'user', content: pregunta }];

  const cupo = await tomarPregunta(user.id);
  if (!cupo.ok) return err(cupo.decir, cupo.status);

  let respuesta: string;
  try {
    respuesta = await askClaude({
      system: promptDelAsistente(contexto),
      messages: mensajes,
      // El análisis es el mismo durante toda la conversación: se paga entero
      // una vez y después se lee del caché.
      cachear: true,
      maxTokens: 4096,
      timeoutMs: 45_000,
    });
  } catch (e) {
    await cupo.devolver();
    const fallo = falloDelModelo(e, 'asistente');
    return err(fallo.decir, fallo.status);
  }

  if (!respuesta) {
    await cupo.devolver();
    return err(t => t('El asistente no devolvió una respuesta.'), 502);
  }

  return new Response(
    JSON.stringify({
      respuesta,
      // Qué módulos leyó y cuáles no: la pantalla los muestra para que quien
      // pregunta sepa sobre qué base está contestando, sin tener que creerle.
      modulos_presentes: contexto.presentes,
      modulos_ausentes: contexto.ausentes,
    }),
    { status: 200, headers: HDRS },
  );
}

async function err(decir: Decir, status: number) {
  return new Response(JSON.stringify({ error: await decirEnLaRuta(decir) }), { status, headers: HDRS });
}

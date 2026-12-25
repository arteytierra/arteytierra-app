import { limitar, ipDe } from '@/lib/rateLimit';
import { decidirRespuesta } from '@/lib/chatbot/decidir';
import { chatSitioHabilitado } from '@/lib/chatbot/bandera';
import type { ClaudeMessage } from '@/lib/integrations/anthropic';

/**
 * El asistente de Arte y Tierra, atendiendo en el sitio.
 *
 * Es el mismo cerebro que contesta por WhatsApp, Messenger e Instagram —mismo
 * prompt, misma base de conocimiento, mismo catálogo de cursos y precios— con
 * el canal puesto en 'web'. Hasta el 25/12/2026 el asistente no atendía en
 * arteytierra.org, que es donde la gente llega primero.
 *
 * ## Lo que este endpoint NO hace, a propósito
 *
 * No guarda nada. Ni la conversación, ni la IP, ni un identificador. El hilo
 * viaja en cada pedido y vive en la pestaña: si la persona la cierra, se
 * terminó. Hacerlo al revés —registrar cada charla anónima en `messages`, como
 * el bot de Meta— sería juntar lo que la gente escribe sin que haya a quién
 * contestarle después ni para qué guardarlo, y encima quedaría ahí lo que
 * alguien cuente de su terreno o de su salud creyendo que habla con un chat.
 *
 * Cuando el bot escala (una obra, un diseño privado), el camino es el que ya
 * existe: el formulario de /contacto, que sí registra el lead en el CRM. El
 * chat no junta teléfonos ni mails.
 *
 * ## Las tres puertas antes de gastar un peso
 *
 * Esto es un endpoint público que le cuesta plata a quien paga la cuenta de la
 * API, así que son tres y todas fallan cerradas:
 *
 * 1. **La bandera `CHAT_SITIO_ENABLED`**, que tiene que decir 'true'. Propia y
 *    no `BOT_ENABLED`: prender el bot de WhatsApp no tiene por qué poner a
 *    hablar un chat público en la portada, ni al revés.
 * 2. **El origen.** Sólo se contesta a pedidos del propio sitio. Falsificar un
 *    header es trivial y esto no frena a nadie decidido; frena al script que
 *    encuentra el endpoint y lo usa de API gratis de Claude, que es el caso
 *    probable.
 * 3. **El límite por IP**, en dos ventanas: la ráfaga y la hora. Es el mismo
 *    helper en memoria del resto del sitio, así que en serverless cada
 *    instancia cuenta la suya y el techo real es el límite por la cantidad de
 *    instancias calientes. No es un límite duro: es lo que se puede hacer sin
 *    sumar un store compartido, y alcanza para el bucle accidental y el
 *    curioso. Si alguna vez hay que frenar un ataque de verdad, va a hacer
 *    falta Upstash o la base.
 */

/** Una respuesta de Claude puede tardar; el techo de Hobby son 60 s. */
export const runtime = 'nodejs';
export const maxDuration = 60;

/** Lo que la persona escribe de una vez. En un chat se escribe corto. */
const LIMITE_MENSAJE = 600;

/** Turnos de ida y vuelta que se le mandan al modelo. */
const LIMITE_HISTORIAL = 10;

function err(mensaje: string, status: number): Response {
  return Response.json({ error: mensaje }, { status });
}

/** ¿El pedido viene de una página del sitio? */
function delSitio(req: Request): boolean {
  const propio = process.env.NEXT_PUBLIC_SITE_URL;
  if (!propio) return false;
  const origen = req.headers.get('origin');
  // Sin `origin` no se contesta: un navegador siempre lo manda en un POST de
  // fetch a la misma página, así que el que falta no es un visitante.
  if (!origen) return false;
  try {
    return new URL(origen).origin === new URL(propio).origin;
  } catch {
    return false;
  }
}

interface Body {
  mensaje?: string;
  historial?: ClaudeMessage[];
}

export async function POST(req: Request) {
  if (!chatSitioHabilitado()) {
    return err('El asistente del sitio no está disponible por ahora.', 503);
  }
  if (!delSitio(req)) return err('Pedido no permitido.', 403);

  const ip = ipDe(req);
  if (!limitar(`chat:rafaga:${ip}`, 6, 60_000)) {
    return err('Esperá unos segundos antes del próximo mensaje.', 429);
  }
  if (!limitar(`chat:hora:${ip}`, 30, 3_600_000)) {
    return err(
      'Por hoy llegaste al límite de este chat. Escribinos por WhatsApp al +54 9 3549 431594 y seguimos por ahí 🙏',
      429,
    );
  }

  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return err('JSON inválido.', 400);
  }

  const mensaje = (body.mensaje ?? '').trim();
  if (!mensaje) return err('Escribí un mensaje.', 400);
  if (mensaje.length > LIMITE_MENSAJE) {
    return err(`El mensaje no puede pasar de ${LIMITE_MENSAJE} caracteres.`, 400);
  }

  // El historial se recorta acá y no en el cliente: lo que el cliente mande es
  // una sugerencia, y un historial largo es la forma más fácil de inflar el
  // costo de una consulta.
  const historial = (body.historial ?? [])
    .filter(
      (m) =>
        (m.role === 'user' || m.role === 'assistant') &&
        typeof m.content === 'string' &&
        m.content.trim().length > 0 &&
        m.content.length <= LIMITE_MENSAJE * 4,
    )
    .slice(-LIMITE_HISTORIAL);

  const decision = await decidirRespuesta({
    canal: 'web',
    mensajes: [...historial, { role: 'user', content: mensaje }],
  });

  return Response.json({
    respuesta: decision.reply,
    // La pantalla lo usa para mostrar el camino de contacto: en el sitio no hay
    // forma de contestarle a nadie después, así que un escalado tiene que
    // terminar en el formulario o en el WhatsApp, no en una promesa.
    derivar: decision.escalate === true,
  });
}

import { SITE_ORIGIN } from '@/lib/http';
import { cacheGet, cacheSet } from '@/lib/db/cache';
import { requierePlan } from '@/lib/auth/apiGuard';
import { leerPredio, pedirEstadistica } from '@/lib/sateliteServidor';
import {
  aniosDeLaSerie, cuerpoDelPedido, interpretarRespuesta, sateliteHabilitado,
  ATRIBUCION_SATELITE, FUENTE_SATELITE, TTL_SATELITE_S,
  type SerieEspejo,
} from '@/lib/satelite';
import { decirEnLaRuta, type Decir } from '@/lib/idiomaRuta';

/**
 * El espejo de agua del predio, por Sentinel-2.
 *
 * Es un proxy por tres razones, y las tres importan:
 *
 * 1. **Las credenciales.** El servicio se autentica con un cliente OAuth cuyo
 *    secreto no puede viajar al navegador.
 * 2. **La cuota es de la app, no del usuario.** Los términos del Copernicus
 *    Data Space Ecosystem prohíben abrir varias cuentas para esquivar el
 *    límite, así que acequia usa un solo cliente y los 10 000 pedidos
 *    mensuales se reparten entre todos. Por eso esta ruta **no acepta un
 *    polígono**: recibe el id de un proyecto y lee sus mojones de la base. Si
 *    aceptara una geometría cualquiera, un pedido suelto podría gastar la
 *    cuota de todos midiendo cualquier lugar del mundo.
 * 3. **El caché.** Una semana, que es más que la revisita del satélite.
 *
 * La licencia, las cuotas y dónde miente el índice están en
 * `_research/fuentes-suelo-clima/global/copernicus-sentinel2-agua.md`. Lo que
 * comparte con la ruta del vigor —token, predio y pedido— vive en
 * `lib/sateliteServidor.ts`.
 *
 * ## Por qué nace apagado
 *
 * Igual que el pronóstico y el asistente: `SATELITE_ENABLED` falla cerrada, y
 * además no hay con qué firmar hasta que alguien cree la cuenta en el CDSE y su
 * cliente OAuth aceptando los términos. Crear cuentas y aceptar términos no es
 * algo que haga el agente que escribió esto.
 */

const HDRS = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': SITE_ORIGIN };

/**
 * Cuánto puede durar esta ruta.
 *
 * Son dos pedidos encadenados —el token y la estadística— y la estadística
 * sobre un año de intervalos de cinco días es trabajo de verdad del lado del
 * servicio. El plan Hobby no admite más de 60.
 */
export const maxDuration = 55;

/** Cuántos meses hacia atrás como máximo. Más que eso no es una serie, es un archivo. */
const MESES_MAX = 36;

async function err(decir: Decir, status: number): Promise<Response> {
  return new Response(JSON.stringify({ error: await decirEnLaRuta(decir) }), { status, headers: HDRS });
}

export async function GET(req: Request) {
  // 404 y no 503: con la bandera apagada el satélite no está caído, todavía no
  // existe, y la pantalla que lo pide tiene que poder no dibujar nada.
  if (!sateliteHabilitado()) {
    return err(t => t('La medición satelital todavía no está disponible.'), 404);
  }

  const bloqueo = await requierePlan('analisis.cobertura');
  if (bloqueo) return bloqueo;

  const p = new URL(req.url).searchParams;
  const proyecto = (p.get('proyecto') ?? '').trim();
  if (!/^[0-9a-f-]{36}$/i.test(proyecto)) return err(t => t('Falta el proyecto.'), 400);

  const mesesNum = parseInt(p.get('meses') ?? '12', 10);
  const meses = Number.isFinite(mesesNum)
    ? Math.min(MESES_MAX, Math.max(1, mesesNum))
    : 12;

  const predio = await leerPredio(proyecto);
  if (!predio.ok) return err((_, aviso) => aviso(predio.aviso), predio.status);

  // El rango arranca en el primer día de un mes para que la misma consulta de
  // dos días seguidos caiga en la misma clave de caché, y los intervalos de
  // cinco días empiecen siempre en el mismo lugar: una serie que se corre un
  // día por vez no se puede comparar consigo misma.
  const hoy = new Date();
  const hasta = new Date(Date.UTC(hoy.getUTCFullYear(), hoy.getUTCMonth() + 1, 1));
  const desde = new Date(Date.UTC(hoy.getUTCFullYear(), hoy.getUTCMonth() + 1 - meses, 1));
  const desdeISO = desde.toISOString().slice(0, 19) + 'Z';
  const hastaISO = hasta.toISOString().slice(0, 19) + 'Z';

  // La clave lleva la huella del contorno: si el predio se redibuja, la medición
  // vieja es de otro polígono y no vale para éste.
  const clave = `satelite-agua-v2:${predio.huella}:${meses}:${desdeISO.slice(0, 10)}`;
  const dbHit = await cacheGet<{ raw: string }>(clave);
  if (dbHit?.raw) return new Response(dbHit.raw, { status: 200, headers: HDRS });

  const r = await pedirEstadistica(
    cuerpoDelPedido(predio.mojones, desdeISO, hastaISO), 43_000,
  );
  if (!r.ok) return err((_, aviso) => aviso(r.aviso), r.status);

  const mediciones = interpretarRespuesta(r.crudo, predio.area_ha);
  const serie: SerieEspejo = {
    mediciones,
    anios: aniosDeLaSerie(mediciones),
    fuente: FUENTE_SATELITE,
    atribucion: ATRIBUCION_SATELITE,
  };

  const payload = JSON.stringify(serie);
  await cacheSet(clave, { raw: payload }, TTL_SATELITE_S);

  return new Response(payload, { status: 200, headers: HDRS });
}

import { SITE_ORIGIN } from '@/lib/http';
import { cacheGet, cacheSet } from '@/lib/db/cache';
import { requierePlan } from '@/lib/auth/apiGuard';
import {
  agruparPorDia, pronosticoHabilitado,
  ATRIBUCION_PRONOSTICO, FUENTE_PRONOSTICO, TTL_PRONOSTICO_S, URL_PRONOSTICO,
  type PasoMet, type Pronostico,
} from '@/lib/pronostico';

/**
 * El pronóstico del punto, por MET Norway.
 *
 * Es un proxy, y no por comodidad: los términos del servicio piden
 * explícitamente que las aplicaciones no le peguen desde el navegador sino
 * desde un servidor propio que identifique quién llama y guarde lo que ya pidió.
 * Un navegador tampoco podría: el `User-Agent` que exigen no se puede fijar
 * desde JavaScript, y sin él la respuesta es un 403.
 *
 * Las nueve reglas del TOS y dónde se cumple cada una están en
 * `_research/fuentes-suelo-clima/global/met-norway-pronostico.md`. Las tres que
 * viven en este archivo:
 *
 * 1. **Identificación.** El `User-Agent` lleva el nombre de la app y el
 *    dominio. El dominio y no un correo, a propósito: el correo de Jonatan no
 *    se le manda a un servicio ajeno.
 * 2. **Coordenadas cortas.** Piden 4 decimales como máximo —con 5 contestan
 *    403— y acá van 2, que es la misma clave de caché que usa el resto de la
 *    app y sobra para un modelo de decenas de kilómetros.
 * 3. **No repetir.** Tres horas de caché, que es lo que la documentación del
 *    producto pide fuera de la región nórdica. Es más que el `Expires` de la
 *    respuesta, y manda la documentación.
 *
 * ## Por qué nace apagado
 *
 * El TOS dice que es un acuerdo legal que tiene que leer y aceptar una persona
 * con autoridad, y que cuando se escribe el código con herramientas de IA la
 * responsabilidad de que cumpla sigue siendo de quien lo usa. El código cumple;
 * aceptar no es algo que pueda hacer el agente que lo escribió. Así que
 * `PRONOSTICO_ENABLED` falla cerrada, como la bandera del asistente: mientras
 * esté apagada no sale ni un pedido.
 */

const HDRS = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': SITE_ORIGIN };

/** Un pedido chico a un servicio ajeno, con su propio corte a los 10 s. */
export const maxDuration = 20;

/** Lo que el servicio pide ver para no bloquear a nadie. Ver el encabezado. */
const USER_AGENT = 'acequia/1.0 (+https://acequia.app)';

const URL_BASE = 'https://api.met.no/weatherapi/locationforecast/2.0/compact';

function err(mensaje: string, status: number): Response {
  return new Response(JSON.stringify({ error: mensaje }), { status, headers: HDRS });
}

async function openCache(): Promise<Cache | null> {
  try { return await caches.open('terreno-pronostico-v1'); } catch { return null; }
}

export async function GET(req: Request) {
  // 404 y no 503 a propósito: con la bandera apagada el pronóstico no está
  // caído, no existe todavía, y la pantalla que lo pide tiene que poder no
  // dibujar nada en vez de mostrarle a alguien el aviso de una falla que no
  // hay. Mirar el texto del error para distinguirlo sería atar la pantalla a
  // una oración.
  if (!pronosticoHabilitado()) {
    return err('El pronóstico todavía no está disponible.', 404);
  }

  const bloqueo = await requierePlan('analisis.clima');
  if (bloqueo) return bloqueo;

  const p   = new URL(req.url).searchParams;
  const lat = parseFloat(p.get('lat') ?? '');
  const lng = parseFloat(p.get('lng') ?? '');
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return err('Faltan lat/lng.', 400);
  if (lat < -90 || lat > 90 || lng < -180 || lng > 180) return err('lat/lng fuera de rango.', 400);

  const latR = lat.toFixed(2);
  const lngR = lng.toFixed(2);

  // La altura entera del terreno mejora la temperatura, que es de lo que
  // depende el aviso de helada. Se acota porque es un parámetro que viaja en
  // una URL: fuera del rango del relieve de la Tierra, se ignora.
  const altNum = parseFloat(p.get('altitud') ?? '');
  const alt = Number.isFinite(altNum) && altNum >= -500 && altNum <= 9000
    ? Math.round(altNum)
    : null;

  const clave   = `pronostico-v1:${latR},${lngR}${alt === null ? '' : `,${alt}`}`;
  const urlCache = `https://terreno-cache/${clave}`;
  const cache   = await openCache();

  if (cache) {
    const hit = await cache.match(urlCache);
    if (hit) return new Response(hit.body, { status: 200, headers: HDRS });
  }
  const dbHit = await cacheGet<{ raw: string }>(clave);
  if (dbHit?.raw) return new Response(dbHit.raw, { status: 200, headers: HDRS });

  const url = `${URL_BASE}?lat=${latR}&lon=${lngR}${alt === null ? '' : `&altitude=${alt}`}`;

  let res: Response;
  try {
    res = await fetch(url, {
      headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' },
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    return err('El servicio de pronóstico no respondió, probá de nuevo en un rato.', 503);
  }

  // 203 significa que esta versión del producto quedó deprecada y la apagan en
  // un mes más o menos. No es un error y el dato sirve; lo que no puede pasar
  // es que nadie se entere.
  if (res.status === 203) {
    console.warn('[pronostico] MET Norway devolvió 203: locationforecast 2.0 está deprecada.');
  }
  if (!res.ok) {
    return err(`El servicio de pronóstico respondió con error ${res.status}.`, 502);
  }

  let crudo: {
    properties?: { meta?: { updated_at?: string }; timeseries?: PasoMet[] };
  };
  try {
    crudo = await res.json() as typeof crudo;
  } catch {
    return err('Respuesta inválida del servicio de pronóstico.', 502);
  }

  const pasos = crudo.properties?.timeseries;
  if (!pasos?.length) return err('El servicio no devolvió pronóstico para este punto.', 502);

  const pronostico: Pronostico = {
    fuente:      FUENTE_PRONOSTICO,
    atribucion:  ATRIBUCION_PRONOSTICO,
    url_fuente:  URL_PRONOSTICO,
    corrido_utc: crudo.properties?.meta?.updated_at ?? '',
    dias:        agruparPorDia(pasos, parseFloat(lngR)),
  };

  const payload = JSON.stringify(pronostico);
  if (cache) {
    await cache.put(urlCache, new Response(payload, {
      headers: { 'Content-Type': 'application/json', 'Cache-Control': `public, max-age=${TTL_PRONOSTICO_S}` },
    }));
  }
  await cacheSet(clave, { raw: payload }, TTL_PRONOSTICO_S);

  return new Response(payload, { status: 200, headers: HDRS });
}

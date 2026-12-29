import 'server-only';
import type { Aviso } from '@/lib/aviso';
import { cacheGet, cacheSet } from '@/lib/db/cache';
import {
  agruparPorDia,
  ATRIBUCION_PRONOSTICO, FUENTE_PRONOSTICO, TTL_PRONOSTICO_S, URL_PRONOSTICO,
  type PasoMet, type Pronostico,
} from '@/lib/pronostico';

/**
 * El único lugar que le pega a MET Norway.
 *
 * Los términos del servicio piden que las aplicaciones no lo llamen desde el
 * navegador sino desde un servidor propio, que identifique quién llama y guarde
 * lo que ya pidió. Un navegador tampoco podría: el `User-Agent` que exigen no se
 * puede fijar desde JavaScript, y sin él la respuesta es un 403.
 *
 * Las nueve reglas y dónde se cumple cada una están en
 * `_research/fuentes-suelo-clima/global/met-norway-pronostico.md`. Las que viven
 * en este archivo:
 *
 * 1. **Identificación.** El `User-Agent` lleva el nombre de la app y la página de
 *    contacto del estudio. La página y no un correo, a propósito: el correo de
 *    Jonatan no se le manda a un servicio ajeno. Y no `acequia.app`, que está
 *    detrás del portón y contesta un 404 en blanco: piden poder encontrar con
 *    quién hablar, y a quien no ubican lo bloquean sin avisar.
 * 2. **Coordenadas cortas.** Piden 4 decimales como máximo —con 5 contestan
 *    403— y acá van 2, que es la misma clave de caché que usa el resto de la app
 *    y sobra para un modelo de decenas de kilómetros.
 * 3. **No repetir.** Tres horas de caché, que es lo que la documentación del
 *    producto pide fuera de la región nórdica. Es más que el `Expires` de la
 *    respuesta, y manda la documentación.
 *
 * Lo usan la ruta que alimenta la pantalla y la tarea de los avisos por correo:
 * si cada una tuviera su pedido, tendría también su caché y le pegaría dos veces
 * al mismo punto. **Quien llama mira la bandera primero**; ver
 * `pronosticoHabilitado`.
 */

/** Lo que el servicio pide ver para no bloquear a nadie. Ver el encabezado. */
const USER_AGENT = 'acequia/1.0 (+https://arteytierra.org/contacto)';

const URL_BASE = 'https://api.met.no/weatherapi/locationforecast/2.0/compact';

const TIMEOUT_MS = 10_000;

export type RespuestaPronostico =
  | { pronostico: Pronostico; falla: null }
  | { pronostico: null; falla: { aviso: Aviso; status: number } };

/** Por qué no hay pronóstico. Lo cierra la ruta, en el idioma de quien mira. */
export const PLANTILLAS_PRONOSTICO_SERVIDOR = {
  sin_respuesta: 'El servicio de pronóstico no respondió, probá de nuevo en un rato.',
  con_error: 'El servicio de pronóstico respondió con error {codigo}.',
  invalida: 'Respuesta inválida del servicio de pronóstico.',
  sin_dato: 'El servicio no devolvió pronóstico para este punto.',
} as const;

const falla = (aviso: Aviso, status: number): RespuestaPronostico =>
  ({ pronostico: null, falla: { aviso, status } });

async function openCache(): Promise<Cache | null> {
  try { return await caches.open('terreno-pronostico-v1'); } catch { return null; }
}

/**
 * @param altitudM Altura del terreno en metros enteros: mejora la temperatura,
 *   que es de lo que depende el aviso de helada. Fuera del rango del relieve de
 *   la Tierra se ignora.
 */
export async function traerPronostico(
  lat: number, lng: number, altitudM: number | null = null,
): Promise<RespuestaPronostico> {
  const latR = lat.toFixed(2);
  const lngR = lng.toFixed(2);
  const alt = altitudM !== null && altitudM >= -500 && altitudM <= 9000
    ? Math.round(altitudM)
    : null;

  const clave    = `pronostico-v1:${latR},${lngR}${alt === null ? '' : `,${alt}`}`;
  const urlCache = `https://terreno-cache/${clave}`;
  const cache    = await openCache();

  const guardado = await cache?.match(urlCache);
  if (guardado) return { pronostico: await guardado.json() as Pronostico, falla: null };
  const enBase = await cacheGet<{ raw: string }>(clave);
  if (enBase?.raw) return { pronostico: JSON.parse(enBase.raw) as Pronostico, falla: null };

  let res: Response;
  try {
    res = await fetch(
      `${URL_BASE}?lat=${latR}&lon=${lngR}${alt === null ? '' : `&altitude=${alt}`}`,
      {
        headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' },
        signal: AbortSignal.timeout(TIMEOUT_MS),
      },
    );
  } catch {
    return falla({ clave: PLANTILLAS_PRONOSTICO_SERVIDOR.sin_respuesta }, 503);
  }

  // 203 significa que esta versión del producto quedó deprecada y la apagan en
  // un mes más o menos. No es un error y el dato sirve; lo que no puede pasar
  // es que nadie se entere.
  if (res.status === 203) {
    console.warn('[pronostico] MET Norway devolvió 203: locationforecast 2.0 está deprecada.');
  }
  if (!res.ok) {
    return falla({ clave: PLANTILLAS_PRONOSTICO_SERVIDOR.con_error, datos: { codigo: res.status } }, 502);
  }

  let crudo: {
    properties?: { meta?: { updated_at?: string }; timeseries?: PasoMet[] };
  };
  try {
    crudo = await res.json() as typeof crudo;
  } catch {
    return falla({ clave: PLANTILLAS_PRONOSTICO_SERVIDOR.invalida }, 502);
  }

  const pasos = crudo.properties?.timeseries;
  if (!pasos?.length) return falla({ clave: PLANTILLAS_PRONOSTICO_SERVIDOR.sin_dato }, 502);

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

  return { pronostico, falla: null };
}

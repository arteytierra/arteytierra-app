import 'server-only';
import { cacheGet, cacheSet } from '@/lib/db/cache';
import type { Ecorregion } from '@/lib/ecorregiones';
import type { Aviso } from '@/lib/aviso';

/**
 * La ecorregión de un punto, preguntada del lado del servidor.
 *
 * Sale de RESOLVE Ecoregions 2017 por su FeatureServer público: ECO_ID,
 * ECO_NAME, BIOME_NUM, BIOME_NAME y REALM, sin clave de API. El mapa es
 * estático desde 2017, así que la caché es de un año y la celda de ~1 km
 * alcanza de sobra para un predio: dos vecinos comparten ecorregión.
 *
 * Está en su propio módulo porque hay dos rutas que preguntan lo mismo —
 * `/api/bioma`, que lo sirve al mapa, y `/api/prediagnostico`, que lo arma del
 * lado del servidor para alguien que todavía no tiene cuenta— y escribir la
 * consulta dos veces es la falla que ya apareció varias veces en este repo: el
 * mismo criterio en dos archivos se corrige una vez y sigue mal en el otro.
 * Las dos comparten también la clave de caché, así que la segunda no vuelve a
 * salir a la red.
 *
 * La atribución de la fuente es `ATRIBUCION_RESOLVE`, en `lib/ecorregiones.ts`,
 * y no se repite acá: es una sola y la exige la licencia CC BY 4.0.
 *
 * Nunca inventa una ecorregión: un punto en el mar o una isla sin polígono
 * devuelven `no_encontrada`, no el vecino más cercano.
 */

const RESOLVE =
  'https://services.arcgis.com/P3ePLMYs2RVChkJx/ArcGIS/rest/services/Resolve_Ecoregions/FeatureServer/0/query';

/** Un año: RESOLVE 2017 no cambia. */
export const ECORREGION_CACHE_TTL = 60 * 60 * 24 * 365;

interface RespuestaArcGIS {
  features?: Array<{ attributes?: Record<string, unknown> }>;
  error?: { message?: string };
}

export type ResultadoEcorregion =
  | { ok: true; eco: Ecorregion }
  | { ok: false; motivo: 'no_encontrada' | 'servicio_caido' | 'servicio_error'; detalle: Aviso };

/** Por qué no hay ecorregión. La ruta que la pidió cierra la oración. */
export const PLANTILLAS_ECORREGION = {
  respondio: 'RESOLVE respondió {codigo}.',
  caido: 'No se pudo consultar la ecorregión (RESOLVE no disponible).',
  error: 'RESOLVE contestó con un error: {mensaje}.',
  sin_poligono: 'Sin ecorregión terrestre en ese punto.',
} as const;

/** La clave de caché compartida. Dos decimales: ~1 km. */
export function claveCacheEcorregion(lat: number, lng: number): string {
  return `bioma:${lat.toFixed(2)},${lng.toFixed(2)}`;
}

export async function ecorregionDelPuntoServidor(
  lat: number,
  lng: number,
): Promise<ResultadoEcorregion> {
  const dbKey = claveCacheEcorregion(lat, lng);
  const dbHit = await cacheGet<{ raw: string }>(dbKey);
  if (dbHit?.raw) {
    try {
      return { ok: true, eco: JSON.parse(dbHit.raw) as Ecorregion };
    } catch {
      // Caché corrupta: se sigue de largo y se vuelve a preguntar.
    }
  }

  const params = new URLSearchParams({
    f: 'json',
    geometry: JSON.stringify({ x: lng, y: lat, spatialReference: { wkid: 4326 } }),
    geometryType: 'esriGeometryPoint',
    inSR: '4326',
    spatialRel: 'esriSpatialRelIntersects',
    outFields: 'ECO_ID,ECO_NAME,BIOME_NUM,BIOME_NAME,REALM',
    returnGeometry: 'false',
  });

  let js: RespuestaArcGIS;
  try {
    const r = await fetch(`${RESOLVE}?${params}`, { signal: AbortSignal.timeout(12_000) });
    if (!r.ok) {
      return { ok: false, motivo: 'servicio_error', detalle: { clave: PLANTILLAS_ECORREGION.respondio, datos: { codigo: r.status } } };
    }
    js = await r.json() as RespuestaArcGIS;
  } catch {
    return {
      ok: false,
      motivo: 'servicio_caido',
      detalle: { clave: PLANTILLAS_ECORREGION.caido },
    };
  }

  if (js.error) {
    return {
      ok: false,
      motivo: 'servicio_error',
      detalle: { clave: PLANTILLAS_ECORREGION.error, datos: { mensaje: js.error.message ?? '?' } },
    };
  }

  const at = js.features?.[0]?.attributes;
  if (!at || at.ECO_ID == null) {
    return {
      ok: false,
      motivo: 'no_encontrada',
      detalle: { clave: PLANTILLAS_ECORREGION.sin_poligono },
    };
  }

  const eco: Ecorregion = {
    eco_id:     Number(at.ECO_ID),
    eco_name:   String(at.ECO_NAME ?? ''),
    bioma_num:  Number(at.BIOME_NUM),
    bioma_name: String(at.BIOME_NAME ?? ''),
    realm:      at.REALM ? String(at.REALM) : undefined,
  };

  await cacheSet(dbKey, { raw: JSON.stringify(eco) }, ECORREGION_CACHE_TTL);
  return { ok: true, eco };
}

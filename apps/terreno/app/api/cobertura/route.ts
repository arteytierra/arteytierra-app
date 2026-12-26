import { SITE_ORIGIN } from '@/lib/http';
import { cacheGet, cacheSet } from '@/lib/db/cache';
import { requierePlan } from '@/lib/auth/apiGuard';
import { decirEnLaRuta, type Decir } from '@/lib/idiomaRuta';

/**
 * Cobertura del suelo (C3) — ESA WorldCover 10 m vía Microsoft Planetary Computer.
 * Busca el ítem WorldCover que cubre el predio (STAC) y pide el histograma de
 * clases del polígono (titiler statistics, modo categórico). Sin API key.
 */

const HDRS      = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': SITE_ORIGIN };
const CACHE_TTL = 60 * 60 * 24 * 90; // 90 días — WorldCover es un mapa anual estático
const MPC       = 'https://planetarycomputer.microsoft.com/api/';

interface Body { mojones?: Array<{ lat: number; lng: number }>; }

/**
 * Cuánto puede durar esta ruta antes de que Vercel la corte.
 *
 * Dos pedidos SECUENCIALES al Planetary Computer: buscar el
 * ítem (25 s) y después calcular el histograma del polígono (30 s).
 * Sumaban 70 s y el techo del plan son 60, asi que se recortaron.
 *
 * Sin esta línea rige el default de la plataforma, que es más corto que el
 * timeout interno: entonces la función muere antes de que nuestro propio
 * `AbortSignal` alcance a devolver un mensaje, y el usuario recibe un 504 de
 * Vercel sin explicación en vez del aviso que la ruta sabe dar.
 *
 * El plan Hobby no admite más de 60.
 */
export const maxDuration = 60;

export async function POST(req: Request) {
  const bloqueo = await requierePlan('analisis.cobertura');
  if (bloqueo) return bloqueo;

  let body: Body;
  try { body = await req.json() as Body; } catch { return err(t => t('JSON inválido.'), 400); }
  const moj = body.mojones ?? [];
  if (moj.length < 3) return err(t => t('Se necesitan al menos 3 mojones.'), 400);

  // Centroide para clave de caché y búsqueda del tile
  const cLat = moj.reduce((s, m) => s + m.lat, 0) / moj.length;
  const cLng = moj.reduce((s, m) => s + m.lng, 0) / moj.length;
  const area = bboxArea(moj);
  const dbKey = `cobertura:${cLat.toFixed(3)},${cLng.toFixed(3)}:${area}`;

  const dbHit = await cacheGet<{ raw: string }>(dbKey);
  if (dbHit?.raw) return new Response(dbHit.raw, { status: 200, headers: HDRS });

  // 1) STAC — ítem WorldCover 2021 que cubre el centroide
  let items: Array<{ id: string; year: number }> = [];
  try {
    const r = await fetch(`${MPC}stac/v1/search`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ collections: ['esa-worldcover'], intersects: { type: 'Point', coordinates: [cLng, cLat] }, limit: 5 }),
      // 25 s: con el histograma de abajo suman 55 y el techo del plan es 60.
      signal: AbortSignal.timeout(25_000),
    });
    if (!r.ok) return err(t => t('Planetary Computer respondió {codigo}.', { codigo: r.status }), 502);
    const js = await r.json() as { features?: Array<{ id: string; properties?: Record<string, unknown> }> };
    items = (js.features ?? []).map(f => ({
      id: f.id,
      year: f.id.includes('2021') ? 2021 : f.id.includes('2020') ? 2020 : 0,
    })).sort((a, b) => b.year - a.year);
  } catch {
    return err(t => t('No se pudo consultar la cobertura (Planetary Computer no disponible).'), 503);
  }
  if (items.length === 0) return err(t => t('Sin datos de cobertura para esta ubicación.'), 404);
  const item = items[0]!;

  // 2) titiler statistics — histograma categórico del polígono
  const ring = moj.map(m => [m.lng, m.lat]);
  ring.push(ring[0]!);
  const feature = { type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [ring] } };
  const statsUrl = `${MPC}data/v1/item/statistics?collection=esa-worldcover&item=${item.id}&assets=map&categorical=true`;

  let stats: unknown;
  try {
    const r = await fetch(statsUrl, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify(feature), signal: AbortSignal.timeout(30_000),
    });
    if (!r.ok) return err(t => t('No se pudo calcular la cobertura ({codigo}).', { codigo: r.status }), 502);
    stats = await r.json();
  } catch {
    return err(t => t('El cálculo de cobertura tardó demasiado, reintentá.'), 503);
  }

  // Extrae histograma [[counts],[classValues]]
  const hist = (stats as { properties?: { statistics?: { map_b1?: { histogram?: [number[], number[]] } } } })
    ?.properties?.statistics?.map_b1?.histogram;
  if (!hist || !hist[0] || !hist[1]) return err(t => t('Respuesta de cobertura sin datos.'), 502);

  const payload = JSON.stringify({ counts: hist[0], clases: hist[1], item: item.id, year: item.year });
  await cacheSet(dbKey, { raw: payload }, CACHE_TTL);
  return new Response(payload, { status: 200, headers: HDRS });
}

async function err(decir: Decir, status: number) {
  return new Response(JSON.stringify({ error: await decirEnLaRuta(decir) }), { status, headers: HDRS });
}

function bboxArea(moj: Array<{ lat: number; lng: number }>): number {
  const lats = moj.map(m => m.lat), lngs = moj.map(m => m.lng);
  const d = (Math.max(...lats) - Math.min(...lats)) * (Math.max(...lngs) - Math.min(...lngs));
  return Math.round(d * 1e6); // clave estable, no exacta
}

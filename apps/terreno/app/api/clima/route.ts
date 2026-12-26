import { SITE_ORIGIN } from '@/lib/http';
import { cacheGet, cacheSet } from '@/lib/db/cache';
import { requierePlan } from '@/lib/auth/apiGuard';
import { decirEnLaRuta, type Decir } from '@/lib/idiomaRuta';

// NASA POWER puede tardar 10-25 s en un punto sin caché. Sin esto Vercel corta
// la función a los 10 s (default) y devuelve un body vacío → el cliente explota
// con "Unexpected end of JSON input".
//
// Y NO va alineado con el timeout del fetch, que es lo que estaba: con 30 y 30
// los dos relojes vencen en el mismo instante, así que si POWER se cuelga la
// carrera la gana la plataforma, el `catch` de abajo no corre y el usuario
// recibe un 504 pelado en vez del aviso que esta ruta sabe dar. El techo tiene
// que dejarle lugar al mensaje.
export const runtime = 'nodejs';
export const maxDuration = 60;

const HDRS      = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': SITE_ORIGIN };
const CACHE_TTL = 60 * 60 * 24 * 90; // 90 días — climatología histórica NASA POWER 1981–2023

async function openCache(): Promise<Cache | null> {
  try { return await caches.open('terreno-clima-v2'); } catch { return null; }
}

async function err(decir: Decir, status: number): Promise<Response> {
  return new Response(JSON.stringify({ error: await decirEnLaRuta(decir) }), { status, headers: HDRS });
}

export async function GET(req: Request) {
  const bloqueo = await requierePlan('analisis.clima');
  if (bloqueo) return bloqueo;

  const p   = new URL(req.url).searchParams;
  const lat = p.get('lat');
  const lng = p.get('lng');
  if (!lat || !lng) return err(t => t('Faltan lat/lng.'), 400);

  // Redondear a 2 decimales (~10 km = resolución climática POWER)
  const latR = parseFloat(lat).toFixed(2);
  const lngR = parseFloat(lng).toFixed(2);

  const cacheKey = `https://terreno-cache/clima?lat=${latR}&lng=${lngR}`;
  const dbKey    = `clima:${latR},${lngR}`;
  const cache    = await openCache();

  if (cache) {
    const hit = await cache.match(cacheKey);
    if (hit) return new Response(hit.body, { status: 200, headers: HDRS });
  }
  // Caché persistente compartido (Supabase)
  const dbHit = await cacheGet<{ raw: string }>(dbKey);
  if (dbHit?.raw) return new Response(dbHit.raw, { status: 200, headers: HDRS });

  const params = 'PRECTOTCORR,T2M,T2M_MAX,T2M_MIN,WS10M,WS10M_MAX,WD10M,RH2M,T2MDEW,T2M_RANGE,ALLSKY_SFC_SW_DWN';
  const url    = 'https://power.larc.nasa.gov/api/temporal/climatology/point'
    + `?parameters=${params}&community=AG&longitude=${lngR}&latitude=${latR}&format=JSON`;

  let res: Response;
  try {
    res = await fetch(url, { signal: AbortSignal.timeout(30_000) });
  } catch {
    return err(t => t('NASA POWER no disponible, reintentá en unos segundos.'), 503);
  }

  if (!res.ok) {
    return err(t => t('NASA POWER respondió con error {codigo}.', { codigo: res.status }), res.status);
  }

  const text = await res.text();
  if (cache) {
    await cache.put(cacheKey, new Response(text, {
      headers: { 'Content-Type': 'application/json', 'Cache-Control': `public, max-age=${CACHE_TTL}` },
    }));
  }
  await cacheSet(dbKey, { raw: text }, CACHE_TTL);

  return new Response(text, { status: 200, headers: HDRS });
}

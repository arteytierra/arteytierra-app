import { cacheGet, cacheSet } from '@/lib/db/cache';
import { ipDe, limitar } from '@/lib/rateLimit';
import { decirEnLaRuta, type Decir } from '@/lib/idiomaRuta';

/**
 * Búsqueda de localidad/dirección (forward geocoding) vía Nominatim (OSM).
 *
 * Es una ayuda de navegación —como "Mi ubicación"—, no un análisis: no está
 * detrás de un plan pago. Se rutea por el server (nunca desde el browser) para
 * respetar la política de uso de Nominatim: User-Agent válido + caché. Global
 * a propósito (hay predios fuera de Argentina, p.ej. Puerto Rico).
 */

const HDRS      = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' };
const CACHE_TTL = 60 * 60 * 24 * 30; // 30 días
const UA        = `ArteyTierra-acequia/1.0 (${process.env.NEXT_PUBLIC_SITE_URL ?? 'https://terreno.arteytierra.org'})`;

interface Resultado {
  nombre: string;
  lat: number;
  lng: number;
  tipo: string;
  /** [sur, norte, oeste, este] para encuadrar el mapa cuando existe. */
  bbox?: [number, number, number, number];
}

/**
 * Cuánto puede durar esta ruta antes de que Vercel la corte.
 *
 * Un pedido a Nominatim, con 15 s de timeout.
 *
 * Sin esta línea rige el default de la plataforma, que es más corto que el
 * timeout interno: entonces la función muere antes de que nuestro propio
 * `AbortSignal` alcance a devolver un mensaje, y el usuario recibe un 504 de
 * Vercel sin explicación en vez del aviso que la ruta sabe dar.
 *
 * El plan Hobby no admite más de 60.
 */
export const maxDuration = 30;

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get('q') ?? '').trim();
  if (q.length < 3) return new Response(JSON.stringify({ resultados: [] }), { status: 200, headers: HDRS });

  const dbKey = `geocode:${q.toLowerCase()}`;
  const dbHit = await cacheGet<{ raw: string }>(dbKey);
  if (dbHit?.raw) return new Response(dbHit.raw, { status: 200, headers: HDRS });

  // El límite va DESPUÉS de la caché: una búsqueda ya resuelta no le cuesta nada
  // a Nominatim, así que no tiene por qué gastar cupo. Lo que se limita es salir
  // a pedirle.
  //
  // Nominatim es un servicio comunitario con una política de uso explícita —un
  // pedido por segundo, nada de uso masivo— y la sanción es el bloqueo de la IP,
  // que nos dejaría sin buscador de lugares para todos. Hasta hoy esta ruta no
  // tenía ningún límite: alguien tecleando rápido, o un script, le pegaba de
  // corrido con nuestro User-Agent.
  if (!limitar(`geocode:${ipDe(req)}`, 30, 60_000))
    return err(t => t('Demasiadas búsquedas seguidas. Esperá unos segundos.'), 429);

  try {
    const u = 'https://nominatim.openstreetmap.org/search'
      + `?q=${encodeURIComponent(q)}&format=jsonv2&addressdetails=1&limit=6&accept-language=es`;
    const r = await fetch(u, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(15_000) });
    if (!r.ok) return err(t => t('Servicio de búsqueda no disponible.'), 503);

    const arr = await r.json() as Array<{
      display_name: string; lat: string; lon: string;
      type?: string; addresstype?: string; boundingbox?: string[];
    }>;

    const resultados: Resultado[] = arr.map(x => {
      const bb = x.boundingbox;
      const bbox: [number, number, number, number] | undefined =
        bb && bb.length === 4
          ? [parseFloat(bb[0]!), parseFloat(bb[1]!), parseFloat(bb[2]!), parseFloat(bb[3]!)]
          : undefined;
      return {
        nombre: x.display_name,
        lat: parseFloat(x.lat),
        lng: parseFloat(x.lon),
        tipo: x.addresstype ?? x.type ?? '',
        bbox: bbox && bbox.every(Number.isFinite) ? bbox : undefined,
      };
    }).filter(x => Number.isFinite(x.lat) && Number.isFinite(x.lng));

    const payload = JSON.stringify({ resultados });
    await cacheSet(dbKey, { raw: payload }, CACHE_TTL);
    return new Response(payload, { status: 200, headers: HDRS });
  } catch {
    return err(t => t('No se pudo buscar la localidad.'), 503);
  }
}

async function err(decir: Decir, status: number) {
  return new Response(JSON.stringify({ error: await decirEnLaRuta(decir), resultados: [] }), { status, headers: HDRS });
}

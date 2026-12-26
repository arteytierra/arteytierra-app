import { SITE_ORIGIN } from '@/lib/http';
import { requierePlan } from '@/lib/auth/apiGuard';
import { ecorregionDelPuntoServidor } from '@/lib/ecorregionServidor';
import { decirEnLaRuta, type Decir } from '@/lib/idiomaRuta';

/**
 * Ecorregión del predio — RESOLVE Ecoregions 2017 vía FeatureServer público.
 *
 * Devuelve ECO_ID, ECO_NAME, BIOME_NUM y BIOME_NAME para un punto. Sin API key.
 * El servicio no publica SLA, así que cacheamos fuerte: el mapa es estático
 * desde 2017 y una celda de ~1 km es de sobra para un predio.
 *
 * Si el servicio falla devolvemos 503 y la interfaz se queda con la
 * clasificación por Köppen, que es lo que ya hacía antes. Nunca inventamos
 * una ecorregión.
 *
 * La consulta, la caché y el mapeo de la respuesta viven en
 * `lib/ecorregionServidor.ts`, que comparte con `/api/prediagnostico`: lo que
 * esta ruta pone encima es el candado de plan y los códigos HTTP.
 */

const HDRS = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': SITE_ORIGIN };

interface Body { lat?: number; lng?: number }

/**
 * Cuánto puede durar esta ruta antes de que Vercel la corte.
 *
 * Un pedido al FeatureServer de RESOLVE, con 12 s de timeout.
 *
 * Sin esta línea rige el default de la plataforma, que es más corto que el
 * timeout interno: entonces la función muere antes de que nuestro propio
 * `AbortSignal` alcance a devolver un mensaje, y el usuario recibe un 504 de
 * Vercel sin explicación en vez del aviso que la ruta sabe dar.
 *
 * El plan Hobby no admite más de 60.
 */
export const maxDuration = 30;

export async function POST(req: Request) {
  const bloqueo = await requierePlan('analisis.contexto');
  if (bloqueo) return bloqueo;

  let body: Body;
  try { body = await req.json() as Body; } catch { return err(t => t('JSON inválido.'), 400); }

  const lat = Number(body.lat), lng = Number(body.lng);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return err(t => t('Faltan lat/lng.'), 400);
  if (lat < -90 || lat > 90 || lng < -180 || lng > 180) return err(t => t('Coordenadas fuera de rango.'), 400);

  const r = await ecorregionDelPuntoServidor(lat, lng);
  if (r.ok) return new Response(JSON.stringify(r.eco), { status: 200, headers: HDRS });

  // Punto en el mar o isla sin polígono: no forzamos el vecino más cercano.
  const status = r.motivo === 'no_encontrada' ? 404
    : r.motivo === 'servicio_caido' ? 503
    : 502;
  return err((_, aviso) => aviso(r.detalle), status);
}

async function err(decir: Decir, status: number) {
  return new Response(JSON.stringify({ error: await decirEnLaRuta(decir) }), { status, headers: HDRS });
}

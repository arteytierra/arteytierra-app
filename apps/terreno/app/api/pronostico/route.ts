import { SITE_ORIGIN } from '@/lib/http';
import { requierePlan } from '@/lib/auth/apiGuard';
import { pronosticoHabilitado } from '@/lib/pronostico';
import { traerPronostico } from '@/lib/pronosticoServidor';
import { decirEnLaRuta, type Decir } from '@/lib/idiomaRuta';

/**
 * El pronóstico del punto, por MET Norway.
 *
 * El pedido, la caché y las reglas del servicio están en
 * `lib/pronosticoServidor.ts`; acá sólo se decide quién puede preguntar.
 *
 * ## Por qué nace apagado
 *
 * Los términos dicen que son un acuerdo legal que tiene que leer y aceptar una
 * persona con autoridad, y que cuando se escribe el código con herramientas de
 * IA la responsabilidad de que cumpla sigue siendo de quien lo usa. El código
 * cumple; aceptar no es algo que pueda hacer el agente que lo escribió. Así que
 * `PRONOSTICO_ENABLED` falla cerrada, como la bandera del asistente: mientras
 * esté apagada no sale ni un pedido.
 */

const HDRS = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': SITE_ORIGIN };

/** Un pedido chico a un servicio ajeno, con su propio corte a los 10 s. */
export const maxDuration = 20;

async function err(decir: Decir, status: number): Promise<Response> {
  return new Response(JSON.stringify({ error: await decirEnLaRuta(decir) }), { status, headers: HDRS });
}

export async function GET(req: Request) {
  // 404 y no 503 a propósito: con la bandera apagada el pronóstico no está
  // caído, no existe todavía, y la pantalla que lo pide tiene que poder no
  // dibujar nada en vez de mostrarle a alguien el aviso de una falla que no
  // hay. Mirar el texto del error para distinguirlo sería atar la pantalla a
  // una oración.
  if (!pronosticoHabilitado()) {
    return err(t => t('El pronóstico todavía no está disponible.'), 404);
  }

  const bloqueo = await requierePlan('analisis.clima');
  if (bloqueo) return bloqueo;

  const p   = new URL(req.url).searchParams;
  const lat = parseFloat(p.get('lat') ?? '');
  const lng = parseFloat(p.get('lng') ?? '');
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return err(t => t('Faltan lat/lng.'), 400);
  if (lat < -90 || lat > 90 || lng < -180 || lng > 180) return err(t => t('lat/lng fuera de rango.'), 400);

  const alt = parseFloat(p.get('altitud') ?? '');
  const { pronostico, falla } = await traerPronostico(lat, lng, Number.isFinite(alt) ? alt : null);
  return falla
    ? err((_, aviso) => aviso(falla.aviso), falla.status)
    : new Response(JSON.stringify(pronostico), { status: 200, headers: HDRS });
}

import { SITE_ORIGIN } from '@/lib/http';
import { cacheGet, cacheSet } from '@/lib/db/cache';
import { requierePlan } from '@/lib/auth/apiGuard';
import { createSupabaseServerClient } from '@/lib/db/server';
import { calcularMetricas } from '@/lib/geometria';
import type { Mojon } from '@/lib/types';
import {
  aniosDeLaSerie, cuerpoDelPedido, interpretarRespuesta, sateliteHabilitado,
  ATRIBUCION_SATELITE, FUENTE_SATELITE, TTL_SATELITE_S,
  type SerieEspejo,
} from '@/lib/satelite';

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
 * `_research/fuentes-suelo-clima/global/copernicus-sentinel2-agua.md`.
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

const URL_TOKEN =
  'https://identity.dataspace.copernicus.eu/auth/realms/CDSE/protocol/openid-connect/token';
const URL_STATS = 'https://sh.dataspace.copernicus.eu/statistics/v1';

/** Cuántos meses hacia atrás como máximo. Más que eso no es una serie, es un archivo. */
const MESES_MAX = 36;

function err(mensaje: string, status: number): Response {
  return new Response(JSON.stringify({ error: mensaje }), { status, headers: HDRS });
}

/**
 * El token, guardado en la memoria del proceso y no en la base.
 *
 * La documentación pide explícitamente reusarlo mientras viva —pedir uno por
 * cada llamada da 429— y guardarlo en memoria en vez de en la tabla de caché
 * evita escribir un secreto en una fila. Cada instancia de la función pide el
 * suyo la primera vez; con una cuota de 10 000 pedidos por mes eso no mueve la
 * aguja.
 */
let tokenEnMemoria: { valor: string; vence: number } | null = null;

async function obtenerToken(): Promise<string | null> {
  const ahora = Date.now();
  if (tokenEnMemoria && tokenEnMemoria.vence > ahora + 30_000) {
    return tokenEnMemoria.valor;
  }

  const id = process.env.CDSE_CLIENT_ID;
  const secreto = process.env.CDSE_CLIENT_SECRET;
  if (!id || !secreto) return null;

  let res: Response;
  try {
    res = await fetch(URL_TOKEN, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'client_credentials',
        client_id: id,
        client_secret: secreto,
      }),
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    return null;
  }
  if (!res.ok) {
    // El cuerpo trae el motivo (`invalid_client` y compañía) y va a los logs,
    // nunca al cliente: puede nombrar la credencial.
    console.warn(`[satelite] el token del CDSE falló con ${res.status}.`);
    return null;
  }

  let cuerpo: { access_token?: string; expires_in?: number };
  try {
    cuerpo = (await res.json()) as typeof cuerpo;
  } catch {
    return null;
  }
  if (!cuerpo.access_token) return null;

  const vive = typeof cuerpo.expires_in === 'number' ? cuerpo.expires_in : 600;
  tokenEnMemoria = { valor: cuerpo.access_token, vence: ahora + vive * 1000 };
  return cuerpo.access_token;
}

/** Los mojones del proyecto que el usuario tiene permitido ver. */
async function leerMojones(proyectoId: string): Promise<Mojon[] | null> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .schema('terreno').from('proyectos')
    .select('mojones')
    .eq('id', proyectoId)
    .maybeSingle();
  if (error || !data) return null;
  const m = (data as Record<string, unknown>)['mojones'];
  return Array.isArray(m) ? (m as Mojon[]) : [];
}

export async function GET(req: Request) {
  // 404 y no 503: con la bandera apagada el satélite no está caído, todavía no
  // existe, y la pantalla que lo pide tiene que poder no dibujar nada.
  if (!sateliteHabilitado()) {
    return err('La medición satelital todavía no está disponible.', 404);
  }

  const bloqueo = await requierePlan('analisis.cobertura');
  if (bloqueo) return bloqueo;

  const p = new URL(req.url).searchParams;
  const proyecto = (p.get('proyecto') ?? '').trim();
  if (!/^[0-9a-f-]{36}$/i.test(proyecto)) return err('Falta el proyecto.', 400);

  const mesesNum = parseInt(p.get('meses') ?? '12', 10);
  const meses = Number.isFinite(mesesNum)
    ? Math.min(MESES_MAX, Math.max(1, mesesNum))
    : 12;

  const mojones = await leerMojones(proyecto);
  if (mojones === null) return err('No se encontró el proyecto.', 404);
  if (mojones.length < 3) {
    return err('El proyecto todavía no tiene un predio dibujado.', 422);
  }

  const metricas = calcularMetricas(mojones);
  if (!metricas) return err('El predio del proyecto no cierra un polígono.', 422);

  // El rango arranca en el primer día de un mes para que la misma consulta de
  // dos días seguidos caiga en la misma clave de caché, y los intervalos de
  // cinco días empiecen siempre en el mismo lugar: una serie que se corre un
  // día por vez no se puede comparar consigo misma.
  const hoy = new Date();
  const hasta = new Date(Date.UTC(hoy.getUTCFullYear(), hoy.getUTCMonth() + 1, 1));
  const desde = new Date(Date.UTC(hoy.getUTCFullYear(), hoy.getUTCMonth() + 1 - meses, 1));
  const desdeISO = desde.toISOString().slice(0, 19) + 'Z';
  const hastaISO = hasta.toISOString().slice(0, 19) + 'Z';

  const clave = `satelite-agua-v1:${proyecto}:${meses}:${desdeISO.slice(0, 10)}`;
  const dbHit = await cacheGet<{ raw: string }>(clave);
  if (dbHit?.raw) return new Response(dbHit.raw, { status: 200, headers: HDRS });

  const token = await obtenerToken();
  if (!token) {
    return err('La medición satelital no está configurada todavía.', 503);
  }

  let res: Response;
  try {
    res = await fetch(URL_STATS, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(cuerpoDelPedido(mojones, desdeISO, hastaISO)),
      signal: AbortSignal.timeout(45_000),
    });
  } catch {
    return err('El servicio satelital no respondió, probá de nuevo en un rato.', 503);
  }

  if (res.status === 401 || res.status === 403) {
    // El token venció entre que se pidió y se usó, o el cliente perdió permiso.
    // Se tira el de memoria para que el próximo pedido no repita el error.
    tokenEnMemoria = null;
    return err('La medición satelital rechazó las credenciales.', 503);
  }
  if (res.status === 429) {
    return err('Se agotó la cuota mensual de mediciones satelitales.', 429);
  }
  if (!res.ok) {
    return err(`El servicio satelital respondió con error ${res.status}.`, 502);
  }

  let crudo: unknown;
  try {
    crudo = await res.json();
  } catch {
    return err('Respuesta inválida del servicio satelital.', 502);
  }

  const mediciones = interpretarRespuesta(crudo, metricas.area_ha);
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

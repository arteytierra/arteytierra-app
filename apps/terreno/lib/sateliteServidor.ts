import 'server-only';
import type { Aviso } from '@/lib/aviso';
import { createSupabaseServerClient } from '@/lib/db/server';
import { claveHash } from '@/lib/db/cache';
import { calcularMetricas } from '@/lib/geometria';
import type { Mojon } from '@/lib/types';

/**
 * Lo que comparten las dos rutas del satélite: la credencial, el predio y el
 * pedido a la Statistical API del Copernicus Data Space Ecosystem.
 *
 * Vive acá y no en cada ruta porque la cuota es **una para toda la app** —los
 * términos del CDSE prohíben abrir varias cuentas para esquivarla— y porque el
 * manejo de una credencial rechazada escrito dos veces es uno que se corrige en
 * un lado nada más.
 */

/** Por qué no hay medición. Lo cierra la ruta, en el idioma de quien mira. */
export const PLANTILLAS_SATELITE = {
  sin_proyecto: 'No se encontró el proyecto.',
  sin_predio: 'El proyecto todavía no tiene un predio dibujado.',
  no_cierra: 'El predio del proyecto no cierra un polígono.',
  sin_configurar: 'La medición satelital no está configurada todavía.',
  sin_respuesta: 'El servicio satelital no respondió, probá de nuevo en un rato.',
  credenciales: 'La medición satelital rechazó las credenciales.',
  sin_cuota: 'Se agotó la cuota mensual de mediciones satelitales.',
  con_error: 'El servicio satelital respondió con error {codigo}.',
  invalida: 'Respuesta inválida del servicio satelital.',
} as const;

const URL_TOKEN =
  'https://identity.dataspace.copernicus.eu/auth/realms/CDSE/protocol/openid-connect/token';
const URL_STATS = 'https://sh.dataspace.copernicus.eu/statistics/v1';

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

// ─── El predio ────────────────────────────────────────────────────────────────

export type PredioMedible =
  | { ok: true; mojones: Mojon[]; area_ha: number; huella: string }
  | { ok: false; status: number; aviso: Aviso };

/**
 * El predio de un proyecto, leído de la base con la sesión de quien pregunta.
 *
 * Las rutas no aceptan un polígono a propósito: si aceptaran una geometría
 * cualquiera, un pedido suelto podría gastar la cuota de todos midiendo
 * cualquier lugar del mundo.
 *
 * `huella` identifica **el contorno**, y no el proyecto. Con el id del proyecto
 * en la clave de caché, quien redibujaba el predio seguía viendo hasta una
 * semana la medición del polígono anterior, con toda la apariencia de ser la del
 * nuevo.
 */
export async function leerPredio(proyectoId: string): Promise<PredioMedible> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .schema('terreno').from('proyectos')
    .select('mojones')
    .eq('id', proyectoId)
    .maybeSingle();
  if (error || !data) {
    return { ok: false, status: 404, aviso: { clave: PLANTILLAS_SATELITE.sin_proyecto } };
  }
  const crudo = (data as Record<string, unknown>)['mojones'];
  const mojones = Array.isArray(crudo) ? (crudo as Mojon[]) : [];
  if (mojones.length < 3) {
    return { ok: false, status: 422, aviso: { clave: PLANTILLAS_SATELITE.sin_predio } };
  }
  const metricas = calcularMetricas(mojones);
  if (!metricas) {
    return { ok: false, status: 422, aviso: { clave: PLANTILLAS_SATELITE.no_cierra } };
  }
  const huella = await claveHash(
    'contorno', mojones.map((m) => `${m.lat.toFixed(6)},${m.lng.toFixed(6)}`).join(';'),
  );
  return { ok: true, mojones, area_ha: metricas.area_ha, huella: huella.split(':')[1]! };
}

// ─── El pedido ────────────────────────────────────────────────────────────────

export type RespuestaEstadistica =
  | { ok: true; crudo: unknown }
  /** `definitivo`: volver a pedir ahora daría lo mismo (credencial o cuota). */
  | { ok: false; status: number; aviso: Aviso; definitivo: boolean };

/** Un pedido a la Statistical API, con cada falla dicha por su nombre. */
export async function pedirEstadistica(
  cuerpo: Record<string, unknown>, limiteMs: number,
): Promise<RespuestaEstadistica> {
  const T = PLANTILLAS_SATELITE;
  const falla = (status: number, aviso: Aviso, definitivo = false): RespuestaEstadistica =>
    ({ ok: false, status, aviso, definitivo });

  const token = await obtenerToken();
  if (!token) return falla(503, { clave: T.sin_configurar }, true);

  let res: Response;
  try {
    res = await fetch(URL_STATS, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(cuerpo),
      signal: AbortSignal.timeout(limiteMs),
    });
  } catch {
    return falla(503, { clave: T.sin_respuesta });
  }

  if (res.status === 401 || res.status === 403) {
    // El token venció entre que se pidió y se usó, o el cliente perdió permiso.
    // Se tira el de memoria para que el próximo pedido no repita el error.
    tokenEnMemoria = null;
    return falla(503, { clave: T.credenciales }, true);
  }
  if (res.status === 429) {
    return falla(429, { clave: T.sin_cuota }, true);
  }
  if (!res.ok) return falla(502, { clave: T.con_error, datos: { codigo: res.status } });

  try {
    return { ok: true, crudo: await res.json() };
  } catch {
    return falla(502, { clave: T.invalida });
  }
}

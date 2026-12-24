'use client';

/**
 * Leer y escribir aprobaciones de etapa desde el navegador de alguien que
 * **no tiene cuenta**.
 *
 * Va directo a PostgREST con la clave anónima, igual que el informe, pero por
 * las dos funciones de la migración 0068 y no por la tabla: `anon` no tiene
 * ningún permiso sobre `terreno.aprobaciones_etapa` y no se le va a dar. La
 * lección de la 0066 es que RLS filtra filas *después* del permiso de tabla,
 * así que una política abierta no habría alcanzado; acá el único camino desde
 * afuera son las funciones, que piden el token.
 *
 * Las dos devuelven lo mismo ante un token que no sirve y ante un informe que
 * se dejó de compartir: nada. No distinguen «no existe» de «ya no se comparte»,
 * que para quien pregunta es la misma cosa.
 */

import { getSupabaseBrowserClient } from './db/browser';
import type { AprobacionEtapa } from './aprobacion';

// Acceso al schema 'terreno' sin tipos generados, igual que en lib/proyectos.ts.
/* eslint-disable @typescript-eslint/no-explicit-any */
const rpc = (nombre: string, args: Record<string, unknown>): any =>
  (getSupabaseBrowserClient() as any).schema('terreno').rpc(nombre, args);
/* eslint-enable @typescript-eslint/no-explicit-any */

/** Lo que devuelve la base cuando la migración 0068 todavía no corrió. */
export function faltaLaFuncion(e: unknown): boolean {
  const msg = (e as { message?: string } | null)?.message ?? '';
  const code = (e as { code?: string } | null)?.code ?? '';
  // 42883 = undefined_function; PGRST202 = PostgREST no la encuentra.
  return code === '42883' || code === 'PGRST202' || /does not exist/i.test(msg);
}

export async function listarAprobaciones(token: string): Promise<AprobacionEtapa[]> {
  const { data, error } = await rpc('aprobaciones_por_token', { p_token: token });
  if (error) {
    if (faltaLaFuncion(error)) return [];
    throw error;
  }
  return Array.isArray(data) ? (data as AprobacionEtapa[]) : [];
}

/**
 * Aprueba una obra. Devuelve false cuando el token no corresponde a un informe
 * compartido, cuando la obra no es una de las doce o cuando el nombre no pasa
 * el largo mínimo: la base decide y acá no se adivina.
 *
 * Una obra ya aprobada devuelve true y **no se pisa**: la primera aprobación
 * queda. Desde el enlace no se puede deshacer, porque cualquiera con el enlace
 * podría tachar la aprobación de otro; lo borra el dueño desde su cuenta.
 */
export async function aprobarObra(
  token: string,
  obraId: string,
  nombre: string,
): Promise<boolean> {
  const { data, error } = await rpc('aprobar_etapa', {
    p_token: token, p_obra: obraId, p_nombre: nombre,
  });
  if (error) {
    if (faltaLaFuncion(error)) return false;
    throw error;
  }
  return data === true;
}

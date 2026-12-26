'use client';

import { getSupabaseBrowserClient } from './db/browser';
import type { UmbralesDeLluvia } from './avisosCorreo';

/**
 * Los avisos por correo de un predio, desde el navegador.
 *
 * Va directo a la base con la sesión de quien entró, igual que la bitácora: la
 * política de `terreno.avisos_correo` resuelve el dueño contra el proyecto. La
 * persona puede escribir su punto y sus dos lluvias; la hora de la revisión no,
 * porque de ella depende que la pantalla diga que el predio está cubierto.
 */

export interface PuntoYLluvias extends UmbralesDeLluvia {
  lat: number;
  lng: number;
}

export interface AvisosPrendidos extends PuntoYLluvias {
  activado_en: string;
  revisado_en: string | null;
}

const COLUMNAS = 'lat, lng, lluvia_t2_mm, lluvia_t100_mm, activado_en, revisado_en';

// Acceso al schema 'terreno' sin tipos generados, igual que en lib/proyectos.ts.
/* eslint-disable @typescript-eslint/no-explicit-any */
const tabla = (): any =>
  (getSupabaseBrowserClient() as any).schema('terreno').from('avisos_correo');
/* eslint-enable @typescript-eslint/no-explicit-any */

/** `null` si están apagados. */
export async function leerAvisos(proyectoId: string): Promise<AvisosPrendidos | null> {
  const { data, error } = await tabla()
    .select(COLUMNAS).eq('proyecto_id', proyectoId).maybeSingle();
  if (error) throw error;
  return data as AvisosPrendidos | null;
}

export async function prenderAvisos(proyectoId: string, datos: PuntoYLluvias): Promise<AvisosPrendidos> {
  const { data, error } = await tabla()
    .insert({ proyecto_id: proyectoId, ...datos }).select(COLUMNAS).single();
  if (error) throw error;
  return data as AvisosPrendidos;
}

/** Cuando el predio se movió o la serie cambió: los números viejos no valen más. */
export async function actualizarAvisos(proyectoId: string, datos: PuntoYLluvias): Promise<AvisosPrendidos> {
  const { data, error } = await tabla()
    .update(datos).eq('proyecto_id', proyectoId).select(COLUMNAS).single();
  if (error) throw error;
  return data as AvisosPrendidos;
}

export async function apagarAvisos(proyectoId: string): Promise<void> {
  const { error } = await tabla().delete().eq('proyecto_id', proyectoId);
  if (error) throw error;
}

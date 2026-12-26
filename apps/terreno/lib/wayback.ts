/**
 * Imagen histórica (D2) — cliente de ESRI World Imagery Wayback.
 * Trae la línea de tiempo de releases (una por año) desde /api/wayback.
 */

import { Falla } from './falla';

export interface ReleaseWayback {
  rel:     string;   // número de release (embebido en tileUrl)
  fecha:   string;   // ISO YYYY-MM-DD
  label:   string;   // año (para el slider)
  tileUrl: string;   // plantilla Leaflet {z}/{y}/{x}
}

/** Por qué no hay imágenes de otros años. */
export const FALLAS_WAYBACK = {
  codigo: 'El servicio histórico respondió {codigo}.',
} as const;

export async function obtenerReleasesWayback(): Promise<ReleaseWayback[]> {
  const res = await fetch('/api/wayback', { signal: AbortSignal.timeout(30_000) });
  const json = await res.json() as { releases?: ReleaseWayback[]; error?: string };
  if (json.error) throw new Error(json.error);
  if (!res.ok) throw new Falla({ clave: FALLAS_WAYBACK.codigo, datos: { codigo: res.status } });
  return json.releases ?? [];
}

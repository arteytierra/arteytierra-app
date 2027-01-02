/**
 * Los puntos que marcó el modelo y todavía nadie fue a ver.
 *
 * Un cruce de agua, un lugar para represa o un keypoint salen de una cuenta sobre el
 * relieve. Con el agua corriendo, o recién corrida, se ve en un minuto si era cierto.
 * La lista vive en la bitácora porque es la pantalla que se abre en el campo.
 *
 * Nadie tilda nada: un punto está visto cuando hay una anotación cerca, con fecha de
 * ese día o posterior. Así no hay dos registros que puedan decir cosas distintas, y
 * borrar la anotación lo devuelve a la lista.
 */
import type { CategoriaBitacora } from './bitacora';
import { RADIO_MISMO_MARCADOR_M } from './bitacoraEnMapa';
import { distanciaMetros } from './dibujos';
import type { Pin, QueMirar } from './pines';

/**
 * Hasta qué distancia una anotación cuenta como haber visto el punto, en metros.
 * Criterio de acequia: la celda del relieve mundial es de 30 m, y el GPS de un
 * teléfono suma lo suyo.
 */
export const RADIO_VISTO_M = 50;

export const QUE_MIRAR: Record<QueMirar, { texto: string; categoria: CategoriaBitacora }> = {
  cruce:    { texto: '¿Pasó agua por acá? Fijate hasta dónde subió y si arrastró tierra.', categoria: 'agua' },
  represa:  { texto: '¿Se junta agua en este lugar? Fijate por dónde entra y cuánto tarda en irse.', categoria: 'agua' },
  keypoint: { texto: 'Acá la ladera tendría que pasar de empinada a suave. Fijate si el agua afloja y deja tierra.', categoria: 'agua' },
  otro:     { texto: 'Fijate qué hizo el agua en este punto.', categoria: 'agua' },
};

export interface PuntoAVer { id: string; lat: number; lng: number; nombre: string; que: QueMirar; desde: string }

/** Los pines marcados para ir a ver. Vienen de un `jsonb`: lo que no cierra se saltea. */
export function puntosAVer(pines: unknown): PuntoAVer[] {
  if (!Array.isArray(pines)) return [];
  return (pines as Array<Partial<Pin> | null>).flatMap(p => {
    const m = p?.mirar;
    if (!p || !m || !(m.que in QUE_MIRAR) || !/^\d{4}-\d{2}-\d{2}$/.test(m.desde)) return [];
    if (!Number.isFinite(p.lat) || !Number.isFinite(p.lng)) return [];
    return [{ id: String(p.id), lat: p.lat!, lng: p.lng!, nombre: String(p.nombre ?? ''), que: m.que, desde: m.desde }];
  });
}

/**
 * Separa lo que falta de lo visto. Cada anotación cuenta para un solo lugar, el más
 * cercano: dos cruces a 40 m son dos cosas distintas que hay que mirar. Los puntos
 * encimados son el mismo lugar: repetir un análisis deja otro pin arriba del anterior,
 * y quien fue vio los dos.
 */
export function separarVistos(
  puntos: readonly PuntoAVer[],
  entradas: ReadonlyArray<{ lat: number; lng: number; fecha: string }>,
): { faltan: PuntoAVer[]; vistos: PuntoAVer[] } {
  const vistos = new Set<string>();
  for (const e of entradas) {
    let cerca: PuntoAVer | null = null, a = RADIO_VISTO_M;
    for (const p of puntos) {
      const d = distanciaMetros(p.lat, p.lng, e.lat, e.lng);
      if (e.fecha >= p.desde && d <= a) { cerca = p; a = d; }
    }
    if (!cerca) continue;
    for (const p of puntos) {
      if (e.fecha >= p.desde && distanciaMetros(p.lat, p.lng, cerca.lat, cerca.lng) <= RADIO_MISMO_MARCADOR_M) vistos.add(p.id);
    }
  }
  return { faltan: puntos.filter(p => !vistos.has(p.id)), vistos: puntos.filter(p => vistos.has(p.id)) };
}

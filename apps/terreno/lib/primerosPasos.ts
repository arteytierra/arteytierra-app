import { HERRAMIENTAS, PELDANOS, PRIMEROS_PASOS, type Herramienta, type IdPaso, type PrimerPaso } from './guia';

/**
 * En qué paso de la guía está un proyecto.
 *
 * El texto de cada paso vive en `lib/guia.ts`; acá sólo se decide cuál toca.
 * Es una función pura de lo que el proyecto ya tiene, para que la guía no le
 * diga «marcá los mojones» a quien ya cerró el predio.
 */

/** Qué tiene ya el proyecto, paso por paso. El informe no deja rastro: nunca está «hecho». */
export type HechosDelProyecto = Record<Exclude<IdPaso, 'informe'>, boolean>;

export const estaHecho = (id: IdPaso, hechos: HechosDelProyecto): boolean =>
  id !== 'informe' && hechos[id];

/**
 * El primer paso sin hacer, en el orden de la escala.
 *
 * El primero y no «el que sigue al último hecho»: quien trazó zonas sin haber
 * corrido el relieve tiene un hueco abajo, y la escala es justamente eso.
 */
export function pasoActual(hechos: HechosDelProyecto): PrimerPaso {
  return PRIMEROS_PASOS.find(p => !estaHecho(p.id, hechos)) ?? PRIMEROS_PASOS[PRIMEROS_PASOS.length - 1]!;
}

export function pasoSiguiente(id: IdPaso): PrimerPaso | null {
  const i = PRIMEROS_PASOS.findIndex(p => p.id === id);
  return PRIMEROS_PASOS[i + 1] ?? null;
}

/** El «para qué» de un paso: los mismos párrafos que ya publica `/guia`. */
export function paraQue(paso: PrimerPaso): string[] {
  if (paso.id === 'presupuesto') {
    return HERRAMIENTAS.filter(h => h.id === 'economia').map(h => h.que);
  }
  return PELDANOS.filter(p => p.id === paso.peldano).flatMap(p => [p.que, p.porque]);
}

/** Las herramientas del peldaño, con la que abre el paso adelante. */
export function herramientasDelPaso(paso: PrimerPaso): Herramienta[] {
  const suyas = HERRAMIENTAS.filter(h => h.peldano === paso.peldano);
  return [...suyas.filter(h => h.id === paso.abre), ...suyas.filter(h => h.id !== paso.abre)];
}

/**
 * Dónde se anota, en la cuenta, que la persona ya contestó si conoce acequia.
 *
 * Son los metadatos del usuario de Supabase y no una columna: viajan con la
 * sesión, así que leerlos no cuesta una consulta y no piden migración. Los
 * puede escribir su propio dueño, y está bien: lo único que decide esta marca
 * es si la guía se abre sola.
 */
export const MARCA_GUIA_VISTA = 'acequia_guia_vista';

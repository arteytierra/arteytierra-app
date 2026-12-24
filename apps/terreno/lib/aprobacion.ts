/**
 * Qué etapas del master plan aprobó el comitente.
 *
 * ── Qué vale una aprobación hecha desde un enlace ───────────────────────────
 *
 * Jonatan decidió el 24/12/2026 que el enlace del informe alcanza para **dejar
 * constancia**, no para firmar: quien abre el informe marca la etapa y escribe
 * su nombre, se registra la fecha, y no hay identidad verificada. La pantalla
 * lo dice con todas las letras, porque una aprobación que no identifica a
 * nadie y se presenta como si lo hiciera es peor que no tenerla.
 *
 * ── Por qué la aprobación se ancla a la obra y no a la etapa ────────────────
 *
 * El número de etapa lo calcula `ordenarEtapas` cada vez, a partir de las
 * obras que el proyecto tenga y de las precedencias publicadas: si mañana se
 * agrega un camino, lo que era la etapa 3 pasa a ser la 4. Anclar ahí una
 * aprobación la movería de lugar sola.
 *
 * Los ids de obra de `obrasDelProyecto`, en cambio, están escritos a mano y
 * son doce y fijos. La aprobación se guarda contra el id de la obra, y la
 * etapa se da por aprobada cuando **todas** sus obras lo están. El SQL de la
 * migración 0068 repite esa lista de doce y hay un test que la compara contra
 * esta, como manda la skill de la fuente única.
 */

import type { Obra } from './etapas';

export interface AprobacionEtapa {
  obra_id:              string;
  nombre_quien_aprueba: string;
  /** ISO 8601, como la devuelve la base. */
  aprobada_en:          string;
}

/**
 * Las doce obras que `obrasDelProyecto` sabe nombrar, que son las únicas que
 * la base acepta aprobar.
 *
 * Está escrita acá y en `supabase/migrations/0068_*.sql`, en el CHECK de la
 * tabla y en la validación de la función. El test
 * `tests/unit/seguridad/aprobacionEtapas.test.ts` compara las tres.
 */
export const OBRAS_APROBABLES = [
  'replanteo', 'represa', 'swales', 'keyline', 'caminos', 'cobertura',
  'red_agua', 'riego', 'cortinas', 'estructuras', 'cierre', 'potreros',
] as const;

export type ObraAprobable = typeof OBRAS_APROBABLES[number];

export function esObraAprobable(id: string): id is ObraAprobable {
  return (OBRAS_APROBABLES as readonly string[]).includes(id);
}

/** Lo mínimo y lo máximo que puede medir un nombre, igual que el CHECK. */
export const NOMBRE_MIN = 2;
export const NOMBRE_MAX = 80;

export function nombreValido(nombre: string): boolean {
  const n = nombre.trim().length;
  return n >= NOMBRE_MIN && n <= NOMBRE_MAX;
}

export interface EstadoDeEtapa {
  /** Todas las obras de la etapa están aprobadas. */
  aprobada: boolean;
  /** Cuántas de sus obras lo están, para una etapa a medio aprobar. */
  aprobadas: number;
  total: number;
  /**
   * Quién la cerró y cuándo: el nombre y la fecha de la **última** obra que
   * se aprobó, que es el momento en que la etapa quedó aprobada. Null hasta
   * que estén todas.
   */
  nombre: string | null;
  fecha:  string | null;
}

/**
 * El estado de una etapa a partir de las aprobaciones que hay y de las obras
 * que la componen.
 *
 * Una etapa sin obras no existe en el plan, pero si llegara, no se da por
 * aprobada: cero de cero sería un «sí» gratis, y el default de algo que
 * decide un permiso tiene que ser el valor más restrictivo.
 */
export function estadoDeEtapa(
  obras: readonly Obra[],
  aprobaciones: readonly AprobacionEtapa[],
): EstadoDeEtapa {
  const porObra = new Map(aprobaciones.map(a => [a.obra_id, a]));
  const suyas = obras.map(o => porObra.get(o.id)).filter((a): a is AprobacionEtapa => a != null);

  const total = obras.length;
  const aprobada = total > 0 && suyas.length === total;

  // La última en orden de tiempo: es la que cerró la etapa.
  let ultima: AprobacionEtapa | null = null;
  for (const a of suyas) {
    if (ultima == null || a.aprobada_en > ultima.aprobada_en) ultima = a;
  }

  return {
    aprobada,
    aprobadas: suyas.length,
    total,
    nombre: aprobada && ultima ? ultima.nombre_quien_aprueba : null,
    fecha:  aprobada && ultima ? ultima.aprobada_en : null,
  };
}

/** Cuántas etapas del plan quedaron aprobadas, para el resumen de arriba. */
export function contarAprobadas(
  etapas: readonly { obras: readonly Obra[] }[],
  aprobaciones: readonly AprobacionEtapa[],
): number {
  return etapas.filter(e => estadoDeEtapa(e.obras, aprobaciones).aprobada).length;
}

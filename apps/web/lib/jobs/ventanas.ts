/**
 * Cuánto mira cada tarea que busca «lo que pasó desde la última corrida».
 *
 * Vercel, en el plan que usamos, corre cada tarea una vez por día y en algún
 * momento de la hora pedida: a las 13:00 o a las 13:59. Entre dos corridas
 * pueden pasar casi 25 horas, así que una ventana de 24 justas deja un hueco, y
 * quien cae ahí no recibe su aviso sin que nada falle ni quede registrado.
 *
 * Que dos corridas se pisen no duplica nada: cada fila anota que ya se avisó.
 */
export const MAX_HORAS_ENTRE_CORRIDAS = 25;

export interface Ventana {
  desde: number;
  hasta: number;
}

/** En horas, contadas desde el momento en que corre la tarea. */
export const VENTANAS = {
  /** Hacia atrás: cuánto hace que nadie toca el carrito. */
  carrito: { desde: 2, hasta: 28 },
  /** Hacia adelante: cuánto falta para la reserva. */
  reserva: { desde: 12, hasta: 38 },
  /** Hacia adelante: cuánto falta para el primer cobro de acequia. */
  primerCobro: { desde: 12, hasta: 38 },
  /**
   * Hacia adelante: cuánto falta para la clase en vivo. La tarea corre a las 8
   * de la mañana de Argentina, así que las primeras 16 horas son «hoy» y lo que
   * sigue es «mañana».
   */
  claseHoy: { desde: 0, hasta: 16 },
  claseManana: { desde: 16, hasta: 42 },
} as const satisfies Record<string, Ventana>;

const HORA_MS = 60 * 60 * 1000;

/** El rango de fechas de una ventana que mira para adelante. */
export function haciaAdelante(v: Ventana, ahora = Date.now()): { desde: string; hasta: string } {
  return {
    desde: new Date(ahora + v.desde * HORA_MS).toISOString(),
    hasta: new Date(ahora + v.hasta * HORA_MS).toISOString(),
  };
}

/** El rango de fechas de una ventana que mira para atrás. */
export function haciaAtras(v: Ventana, ahora = Date.now()): { desde: string; hasta: string } {
  return {
    desde: new Date(ahora - v.hasta * HORA_MS).toISOString(),
    hasta: new Date(ahora - v.desde * HORA_MS).toISOString(),
  };
}

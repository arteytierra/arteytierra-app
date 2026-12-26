/**
 * Los nombres de los días y los meses, escritos una sola vez.
 *
 * No salen de `toLocaleDateString` a propósito: el runtime de producción puede
 * venir con un ICU recortado, y ahí un día en castellano sale en inglés **sin
 * que nada falle**. Una tabla propia no tiene ese modo de falla silencioso.
 *
 * Y viven acá, en vez de adentro del componente que los estrenó, porque el
 * segundo componente que necesitó la misma tabla la habría copiado: una tabla
 * de meses duplicada es la forma más prolija de que «mié» quede bien en una
 * pantalla y mal en la de al lado.
 *
 * Los meses están en el catálogo y se traducen pasándole el traductor a
 * `fechaCorta`. Sin él la fecha sale en castellano, que es lo que hacen las
 * pantallas que todavía no están traducidas.
 */

export const DIAS_SEMANA = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'] as const;

export const MESES_ABR = [
  'ene', 'feb', 'mar', 'abr', 'may', 'jun',
  'jul', 'ago', 'sep', 'oct', 'nov', 'dic',
] as const;

/**
 * `2026-12-25` → `jue 25 dic`. Para fechas cercanas, donde el año se sobreentiende.
 *
 * El mediodía UTC evita el corrimiento de un día: una fecha pelada se
 * interpreta a medianoche UTC y al oeste de Greenwich eso ya es el día
 * anterior.
 */
export function diaCorto(iso: string): string {
  const d = new Date(`${iso.slice(0, 10)}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  const semana = DIAS_SEMANA[d.getUTCDay()] ?? '';
  const mes = MESES_ABR[d.getUTCMonth()] ?? '';
  return `${semana} ${d.getUTCDate()} ${mes}`;
}

/** Cuánto hace de un instante, para que se vea si un dato quedó viejo. */
export function haceCuanto(iso: string): string | null {
  const t = Date.parse(iso);
  if (Number.isNaN(t)) return null;
  const hs = Math.round((Date.now() - t) / 3_600_000);
  if (hs < 1) return 'hace menos de una hora';
  if (hs === 1) return 'hace una hora';
  return `hace ${hs} horas`;
}

/**
 * `2026-03-01` → `1 mar 2026`. Para una serie que cruza años.
 *
 * Lleva el año y no el día de la semana: en una medición de hace ocho meses
 * saber que fue un martes no le sirve a nadie, y saber de qué año sí.
 */
export function fechaCorta(iso: string, t: (es: string) => string = (es) => es): string {
  const d = new Date(`${iso.slice(0, 10)}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  const mes = MESES_ABR[d.getUTCMonth()] ?? '';
  return `${d.getUTCDate()} ${t(mes)} ${d.getUTCFullYear()}`;
}

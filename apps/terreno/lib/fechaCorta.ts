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
 * Las cuatro funciones reciben el traductor. Sin él sale castellano, que es lo que
 * usa el correo de los avisos, escrito en un solo idioma.
 */
import { interpolar, type Traductor } from '@arteytierra/i18n/catalogo';
import { etiquetaIntl, type Locale } from '@arteytierra/i18n/config';

/**
 * Enteros, y `diaCorto` abrevia el nombre **ya traducido**: el martes es «mar» en
 * castellano y «ter» en portugués, y «mar» ya es la clave de marzo.
 */
export const DIAS_SEMANA = [
  'domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado',
] as const;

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
export function diaCorto(iso: string, t: Traductor = interpolar): string {
  const d = new Date(`${iso.slice(0, 10)}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  const semana = t(DIAS_SEMANA[d.getUTCDay()] ?? '').slice(0, 3);
  const mes = MESES_ABR[d.getUTCMonth()] ?? '';
  return `${semana} ${d.getUTCDate()} ${t(mes)}`;
}

/** Cuánto hace de un instante, para que se vea si un dato quedó viejo. */
export function haceCuanto(iso: string, t: Traductor = interpolar): string | null {
  const cuando = Date.parse(iso);
  if (Number.isNaN(cuando)) return null;
  const horas = Math.round((Date.now() - cuando) / 3_600_000);
  if (horas < 1) return t('hace menos de una hora');
  if (horas === 1) return t('hace una hora');
  return t('hace {horas} horas', { horas });
}

/**
 * `2026-03-01` → `1 mar 2026`. Para una serie que cruza años.
 *
 * Lleva el año y no el día de la semana: en una medición de hace ocho meses
 * saber que fue un martes no le sirve a nadie, y saber de qué año sí.
 */
export function fechaCorta(iso: string, t: Traductor = interpolar): string {
  const d = new Date(`${iso.slice(0, 10)}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  const mes = MESES_ABR[d.getUTCMonth()] ?? '';
  return `${d.getUTCDate()} ${t(mes)} ${d.getUTCFullYear()}`;
}

/**
 * `12 sep` → `12 set`. Para un día sin año que ya está guardado escrito.
 *
 * Los percentiles de las heladas viajan con el proyecto como texto, con el mes
 * abreviado en castellano. El día no se toca y el mes se dice en el idioma de
 * la pantalla.
 */
export function diaYMes(guardado: string, t: Traductor = interpolar): string {
  return guardado.replace(/[a-z]{3}$/, mes => t(mes));
}

/**
 * La fecha con que arranca el rótulo del plano. En inglés va con el mes en
 * letras: «1/2/2026» es enero o febrero según de qué país sea el que lo lee.
 */
export function fechaDelRotulo(hoy: Date, locale: Locale): string {
  return locale === 'en'
    ? hoy.toLocaleDateString(etiquetaIntl(locale), { day: 'numeric', month: 'short', year: 'numeric' })
    : hoy.toLocaleDateString(etiquetaIntl(locale));
}

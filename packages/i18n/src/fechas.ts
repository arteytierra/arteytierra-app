/**
 * Fechas y mayúsculas, que también dependen del idioma.
 *
 * Una fecha corta en castellano es `28/11/26` y en `en-US` `11/28/26`: el mismo
 * string con los campos permutados, y nada avisa. El mes largo cambia de
 * palabra, y `toLocaleLowerCase` cambia de reglas —en turco la `I` baja a `ı`,
 * que es otra letra—.
 *
 * Acá están sólo los dos formatos que la app repite. Lo que usa un juego de
 * opciones propio —un año de dos dígitos, un mes abreviado— se queda en su
 * lugar y toma la etiqueta de `etiquetaIntl(locale)`: lo que tiene que estar
 * en un solo lugar es el idioma, no cada decisión de presentación.
 */

import { DEFAULT_LOCALE, etiquetaIntl, type Locale } from './config';

/** «28 de noviembre de 2026» · «28 November 2026». */
export function formatearFechaLarga(
  fecha: Date | number | string,
  locale: Locale = DEFAULT_LOCALE,
): string {
  const d = fecha instanceof Date ? fecha : new Date(fecha);
  return d.toLocaleDateString(etiquetaIntl(locale), {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

/** «28/11, 04:55 p. m.» · «28/11, 16:55». Día, mes, hora y minuto con dos dígitos. */
export function formatearFechaHoraCorta(
  fecha: Date | number | string,
  locale: Locale = DEFAULT_LOCALE,
): string {
  const d = fecha instanceof Date ? fecha : new Date(fecha);
  return d.toLocaleString(etiquetaIntl(locale), {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

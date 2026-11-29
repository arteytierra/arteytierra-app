/**
 * Las operaciones de texto que dependen del idioma.
 *
 * `toLowerCase` y `toLocaleLowerCase` no son lo mismo: en turco la `I` baja a
 * `ı`, que es otra letra, y en lituano la `Į` arrastra su punto. Son pocos
 * casos y ninguno es de los cuatro idiomas de la casa, pero la regla es la
 * misma que para los números: si el resultado depende del idioma, el idioma no
 * puede quedar clavado en el medio de una pantalla.
 */

import { DEFAULT_LOCALE, etiquetaIntl, type Locale } from './config';

/** Minúsculas con las reglas del idioma, no con las del inglés. */
export function minusculas(texto: string, locale: Locale = DEFAULT_LOCALE): string {
  return texto.toLocaleLowerCase(etiquetaIntl(locale));
}

/** Mayúsculas con las reglas del idioma. */
export function mayusculas(texto: string, locale: Locale = DEFAULT_LOCALE): string {
  return texto.toLocaleUpperCase(etiquetaIntl(locale));
}

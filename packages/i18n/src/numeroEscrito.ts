/**
 * Leer un número escrito a mano en un campo de plata, de cantidad o de medida.
 *
 * `parseFloat` lee «17.046» como diecisiete, y en castellano y en portugués eso
 * es diecisiete **mil**: mil veces menos, sin error y sin aviso. Y «10,3» lo lee
 * como 10. Un presupuesto con cualquiera de los dos se imprime y se cree.
 *
 * La regla es la del idioma —el punto separa los miles y la coma los
 * decimales—, y acepta además el punto decimal donde no se puede confundir,
 * porque es el que trae el teclado numérico:
 *
 * | Escrito    | Se lee  | Por qué                                              |
 * |------------|---------|------------------------------------------------------|
 * | 17.046     | 17046   | un punto con tres cifras detrás son miles            |
 * | 10.5       | 10,5    | una o dos cifras detrás del punto no pueden ser miles |
 * | 0.125      | 0,125   | nadie escribe miles empezando en cero                |
 * | 17.046,50  | 17046,5 | con los dos separadores, el último es el decimal     |
 * | 1,234.5    | 1234,5  | ídem                                                 |
 *
 * En inglés los dos signos están cambiados, así que la tabla vale con la coma y
 * el punto dados vuelta: «1,200» son mil doscientos y «10.5» diez y medio. Por eso
 * cada función recibe el idioma de la pantalla y, sin él, lee en castellano.
 */

import { DEFAULT_LOCALE, type Locale } from './config';

/** ¿El punto marca los decimales? De los idiomas de la app, sólo en inglés. */
const conPuntoDecimal = (locale: Locale) => locale === 'en';

/** El texto como se escribiría en castellano: con la coma y el punto cambiados si hace falta. */
const aLaCastellana = (texto: string, locale: Locale) =>
  conPuntoDecimal(locale) ? texto.replace(/[.,]/g, (c) => (c === '.' ? ',' : '.')) : texto;

/** Cuál de los separadores de `t` marca los decimales, o `null` si ninguno. */
function separadorDecimal(t: string, max: number): ',' | '.' | null {
  const coma = t.lastIndexOf(',');
  const punto = t.lastIndexOf('.');
  if (coma >= 0 && punto >= 0) return coma > punto ? ',' : '.';
  // Repetido, sólo puede separar miles.
  if (coma >= 0) return t.indexOf(',') === coma ? ',' : null;
  if (punto < 0 || t.indexOf('.') !== punto) return null;
  return max >= 1000 && /^[1-9]\d{0,2}\.\d{3}$/.test(t) ? null : '.';
}

/** El texto sin espacios ni el signo de la moneda. */
const sinAdornos = (texto: string) => texto.replace(/\s|US\$|\$/gi, '');

function leer(texto: string, max: number): number | null {
  const limpio = sinAdornos(texto);
  if (!/^-?[\d.,]*\d[\d.,]*$/.test(limpio)) return null;
  const negativo = limpio.startsWith('-');
  const t = negativo ? limpio.slice(1) : limpio;
  const sep = separadorDecimal(t, max);
  const n = sep === null
    ? Number(t.replace(/[.,]/g, ''))
    : Number(t.split(sep === ',' ? '.' : ',').join('').replace(sep, '.'));
  if (!Number.isFinite(n)) return null;
  return negativo ? -n : n;
}

/**
 * El número, o `null` si lo escrito no es uno.
 *
 * El `null` es para que quien llama se quede con el valor anterior: volverlo
 * cero borraría un precio por una letra de más. Un campo vacío también da
 * `null`, y qué significa eso lo decide la pantalla.
 */
export function leerNumeroEscrito(texto: string, locale: Locale = DEFAULT_LOCALE): number | null {
  return leer(aLaCastellana(texto, locale), Infinity);
}

/**
 * Lo mismo, en un campo que llega hasta `max`. Donde mil no entra, «1.250» sólo
 * puede ser uno con veinticinco: un coeficiente, un porcentaje, la altura de un
 * alero.
 *
 * Va aparte, y no como un segundo parámetro de `leerNumeroEscrito`, porque ahí un
 * tope pasado por descuido cambiaría la lectura sin avisar.
 */
export function leerNumeroHasta(
  texto: string, max: number, locale: Locale = DEFAULT_LOCALE,
): number | null {
  return leer(aLaCastellana(texto, locale), max);
}

/**
 * Lo mismo, donde se sabe cuántos decimales puede haber: un importe, o algo que se
 * cuenta de a uno. Devuelve la cuenta en la unidad más chica, que es exacta.
 *
 * Saberlo atrapa el error del otro lado. En «14,490» la coma está puesta donde va el
 * punto, y leer catorce con cuarenta y nueve es perder mil veces el importe: acá no
 * se lee. Los miles, además, van de a tres: «1.234.56» no dice qué quiso ser.
 */
function leerUnidades(texto: string, decimales: number): number | null {
  const limpio = sinAdornos(texto);
  const negativo = limpio.startsWith('-');
  const t = negativo ? limpio.slice(1) : limpio;
  const sep = separadorDecimal(t, Infinity);
  const corte = sep === null ? t.length : t.lastIndexOf(sep);
  const entera = t.slice(0, corte), decimal = t.slice(corte + 1);
  if (!/^(?:\d*|\d{1,3}([.,])\d{3}(?:\1\d{3})*)$/.test(entera)) return null;
  if (!/^\d*$/.test(decimal) || decimal.length > decimales || entera + decimal === '') return null;
  const n = Number(entera.replace(/\D/g, '') + decimal.padEnd(decimales, '0'));
  if (!Number.isSafeInteger(n)) return null;
  return negativo && n !== 0 ? -n : n;
}

/** El número escrito con `decimales` a lo sumo, o `null`. Con cero, un entero. */
export function leerExacto(texto: string, decimales: number): number | null {
  const n = leerUnidades(texto, decimales);
  return n === null ? null : n / 10 ** decimales;
}

/** Un importe en centavos, que es como lo guarda la base: «14.490,50» son 1.449.050. */
export function leerCentavos(texto: string): number | null {
  return leerUnidades(texto, 2);
}

/**
 * El número tal como se deja en un campo para corregirlo: con su decimal, sin
 * separar los miles y con `decimales` a lo sumo.
 *
 * Es la inversa de `leerNumeroEscrito` y por eso vive acá. Con `String(v)` el
 * campo muestra «102.456», y leído de vuelta son ciento dos **mil**.
 */
export function numeroParaEditar(
  valor: number, decimales = 2, locale: Locale = DEFAULT_LOCALE,
): string {
  const f = 10 ** decimales;
  const escrito = String(Math.round(valor * f) / f);
  return conPuntoDecimal(locale) ? escrito : escrito.replace('.', ',');
}

/**
 * El número como lo guarda una pantalla que tiene el campo en un texto: con
 * punto y sin miles, que es lo que después entiende `Number`.
 */
export function numeroParaGuardar(valor: number | null): string {
  return valor === null ? '' : String(valor);
}

/** El valor que sigue al apretar una flecha: un paso más, sin salirse del rango. */
export function moverPorPaso(valor: number | null, paso: number, min = -Infinity, max = Infinity): number {
  // 0,1 + 0,2 da 0,30000000000000004, y así se vería en el campo.
  const n = Math.round(((valor ?? 0) + paso) * 1e6) / 1e6;
  return Math.min(max, Math.max(min, n));
}

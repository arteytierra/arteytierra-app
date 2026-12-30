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
 */

/** Cuál de los separadores de `t` marca los decimales, o `null` si ninguno. */
function separadorDecimal(t: string): ',' | '.' | null {
  const coma = t.lastIndexOf(',');
  const punto = t.lastIndexOf('.');
  if (coma >= 0 && punto >= 0) return coma > punto ? ',' : '.';
  // Repetido, sólo puede separar miles.
  if (coma >= 0) return t.indexOf(',') === coma ? ',' : null;
  if (punto < 0 || t.indexOf('.') !== punto) return null;
  return /^[1-9]\d{0,2}\.\d{3}$/.test(t) ? null : '.';
}

/**
 * El número, o `null` si lo escrito no es uno.
 *
 * El `null` es para que quien llama se quede con el valor anterior: volverlo
 * cero borraría un precio por una letra de más. Un campo vacío también da
 * `null`, y qué significa eso lo decide la pantalla.
 */
export function leerNumeroEscrito(texto: string): number | null {
  const limpio = texto.replace(/\s|US\$|\$/gi, '');
  if (!/^-?[\d.,]*\d[\d.,]*$/.test(limpio)) return null;
  const negativo = limpio.startsWith('-');
  const t = negativo ? limpio.slice(1) : limpio;
  const sep = separadorDecimal(t);
  const n = sep === null
    ? Number(t.replace(/[.,]/g, ''))
    : Number(t.split(sep === ',' ? '.' : ',').join('').replace(sep, '.'));
  if (!Number.isFinite(n)) return null;
  return negativo ? -n : n;
}

/**
 * El número tal como se deja en un campo para corregirlo: con la coma y sin
 * separar los miles, y con dos decimales a lo sumo.
 *
 * Es la inversa de `leerNumeroEscrito` y por eso vive acá. Con `String(v)` el
 * campo muestra «102.456», y leído de vuelta son ciento dos **mil**.
 */
export function numeroParaEditar(valor: number): string {
  return String(Math.round(valor * 100) / 100).replace('.', ',');
}

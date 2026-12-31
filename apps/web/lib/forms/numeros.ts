/**
 * Qué se acepta en un campo de plata o de cantidad del sitio.
 *
 * Va aparte del componente porque lo usan los dos lados: el campo, para avisar antes
 * de guardar, y la acción del servidor, que recibe el texto tal como se tipeó.
 */
import { formatearDecimales, formatearHasta } from '@arteytierra/i18n/numeros';
import { leerExacto } from '@arteytierra/i18n/numeroEscrito';

/** Lo que entra en una columna `int` en centavos, como las de Finanzas y los productos. */
export const MONTO_MAXIMO = 21_474_836.47;

/** Con los miles separados, que es como se nota si se leyó lo que uno quiso poner. */
export function numeroParaMostrar(n: number, decimales: number): string {
  return Number.isInteger(n) ? formatearHasta(n, 0) : formatearDecimales(n, decimales);
}

/**
 * Lo que hay que decirle a quien lo escribió, o `null` si se puede guardar. Un campo
 * vacío no es un error: si es obligatorio lo dice `required`.
 */
export function queTieneDeMalo(
  texto: string,
  { decimales, min, max }: { decimales: number; min?: number; max?: number },
): string | null {
  if (texto.trim() === '') return null;
  const n = leerExacto(texto, decimales);
  if (n === null) {
    return decimales === 0
      ? 'No se entiende. Va sólo el número, sin decimales.'
      : 'No se entiende. Va sólo el número, con punto en los miles y coma en los decimales: 1.234,50.';
  }
  if (min !== undefined && n < min) return `Tiene que ser ${numeroParaMostrar(min, decimales)} o más.`;
  if (max !== undefined && n > max) return `Tiene que ser ${numeroParaMostrar(max, decimales)} o menos.`;
  return null;
}

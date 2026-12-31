import { interpolar, type Traductor } from '@arteytierra/i18n/catalogo';
import type { Locale } from '@arteytierra/i18n/config';
import { formatearEntero, formatearNumero } from '@arteytierra/i18n/numeros';

/**
 * Cómo se escriben los números en pantalla.
 *
 * Salió de una confusión concreta y evitable: el volumen escurrido se mostraba
 * como "19.0 dam³" con "19.041 m³" abajo. El decámetro cúbico no lo usa nadie
 * fuera de un manual de hidráulica, y los dos números se leían como el mismo
 * valor mal escrito. Peor: en castellano el punto separa los miles, así que
 * "19.041 m³" se lee como diecinueve coma cero cuarenta y uno.
 *
 * La regla de la casa, entonces:
 *   · nada de dam³ — metros cúbicos, y al lado la equivalencia en litros, que
 *     es la unidad con la que la gente piensa el agua;
 *   · todo caudal lleva su equivalente en litros por segundo;
 *   · todo número que sea un total lleva dicho de qué período es el total.
 *
 * Las que escriben una palabra —«millones de litros»— reciben el traductor; las
 * que sólo escriben un símbolo —m³, L/s, ha— reciben el idioma.
 */

/** Entero con separador de miles (1.234.567). */
export function miles(n: number, locale?: Locale): string {
  return formatearEntero(n, locale);
}

/** Volumen en m³, con la precisión que corresponde a su magnitud. */
export function volumenM3(m3: number, locale?: Locale): string {
  if (!Number.isFinite(m3)) return '—';
  if (Math.abs(m3) < 10)  return `${formatearNumero(Math.round(m3 * 10) / 10, locale)} m³`;
  return `${miles(m3, locale)} m³`;
}

/**
 * El mismo volumen en litros, que es como se piensa el agua en el campo.
 * Arriba del millón se redondea a millones: "19 millones de litros" dice más
 * que "19.041.000 litros".
 */
export function volumenEnLitros(m3: number, t: Traductor = interpolar): string {
  if (!Number.isFinite(m3) || m3 <= 0) return '—';
  const litros = m3 * 1000;
  if (litros >= 1e6) {
    const M = litros / 1e6;
    const n = Math.round(M * (M < 10 ? 10 : 1)) / (M < 10 ? 10 : 1);
    return n === 1 ? t('1 millón de litros') : t('{n} millones de litros', { n: formatearNumero(n, t.locale) });
  }
  return t('{n} litros', { n: miles(litros, t.locale) });
}

/**
 * Selector de unidad de volumen.
 *
 * Al principio el volumen de agua se mostraba en m³ con la equivalencia en
 * litros entre paréntesis al lado. Se descartó: dos números pegados se
 * confunden entre sí, y con el punto de miles del castellano ("19.041") la
 * lectura se vuelve ambigua para cualquiera que no venga de la hidráulica.
 * Un número por vez, y que la persona elija en qué unidad lo quiere ver.
 */
export type UnidadVolumen = 'm3' | 'litros';

export const UNIDADES_VOLUMEN: Array<{ id: UnidadVolumen; label: string }> = [
  { id: 'm3',     label: 'm³' },
  { id: 'litros', label: 'litros' },
];

/** Un volumen en m³, escrito en la unidad elegida. */
export function volumen(m3: number, unidad: UnidadVolumen, t: Traductor = interpolar): string {
  return unidad === 'litros' ? volumenEnLitros(m3, t) : volumenM3(m3, t.locale);
}

/** Caudal en m³/s. Abajo de 1 m³/s el número interesante es el de litros. */
export function caudalM3s(m3s: number, locale?: Locale): string {
  if (!Number.isFinite(m3s)) return '—';
  if (m3s < 1) return `${miles(m3s * 1000, locale)} L/s`;
  return `${formatearNumero(Math.round(m3s * 100) / 100, locale)} m³/s`;
}

/**
 * Superficie en metros cuadrados.
 *
 * El metro cuadrado es la unidad con la que se piensa un lote de huerta, una
 * platabanda o un galpón, y es la única que permite comparar dos categorías de
 * aptitud sin traducir nada. La hectárea va al lado, no en su lugar: arriba de
 * una hectárea el número en m² deja de ser agarrable y conviene tener las dos.
 */
export function superficie(m2: number, locale?: Locale): string {
  if (!Number.isFinite(m2) || m2 < 0) return '—';
  if (m2 < 100) return `${formatearNumero(Math.round(m2 * 10) / 10, locale)} m²`;
  return `${miles(m2, locale)} m²`;
}

/** La misma superficie en hectáreas (vacío abajo de media hectárea, donde la
 *  hectárea ya no dice nada: "0,08 ha" es menos claro que "800 m²"). */
export function superficieEnHa(m2: number, locale?: Locale): string {
  if (!Number.isFinite(m2) || m2 < 5_000) return '';
  const ha = m2 / 10_000;
  return `${formatearNumero(Math.round(ha * 100) / 100, locale)} ha`;
}

/** Duración en minutos escrita como la diría una persona. */
export function duracionMin(min: number, locale?: Locale): string {
  if (!Number.isFinite(min) || min <= 0) return '—';
  if (min < 60) return `${formatearNumero(Math.round(min * 10) / 10, locale)} min`;
  const h = Math.floor(min / 60), m = Math.round(min % 60);
  return m === 0 ? `${h} h` : `${h} h ${m} min`;
}

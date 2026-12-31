/**
 * Cómo se escribe un número, en el idioma de quien lo lee.
 *
 * Esto no es cosmética. En es-AR el punto separa los miles y la coma es el
 * decimal; en en-US es exactamente al revés. El mismo `1.418,4` que un
 * argentino lee «mil cuatrocientos dieciocho con cuatro» lo lee un
 * estadounidense como «uno punto cuatro», y `1.418` a secas como «uno coma
 * cuatro dieciocho»: **mil veces menos**. Es la forma de fallar que este repo
 * tiene escrita en su propio CLAUDE.md —acequia no se estrella, imprime un
 * número plausible y equivocado— aplicada al separador de miles.
 *
 * Hasta acá el formateo estaba clavado en 376 llamadas con `'es-AR'` adentro,
 * repartidas en 75 archivos de `apps/terreno`. Con eso, la app podía estar
 * perfectamente traducida y seguir escribiéndole «1.418,4» a un lector de
 * Texas. Ahora la etiqueta sale de un solo lugar —`etiquetaIntl`, sobre
 * `LOCALE_NATIVE_TAGS`— y `tests/unit/estetica/unIdiomaSolo.test.ts` prohíbe
 * el literal `'es-AR'` fuera de este paquete.
 *
 * **Sin `locale` escribe en castellano**, que es lo que hace hoy toda la app.
 * No es un default para siempre: es el estado de la fase 1, que centraliza el
 * idioma sin cambiar todavía ninguna pantalla. La fase 2 del plan de idiomas
 * pasa el idioma del usuario y estas mismas llamadas empiezan a hablar en otro
 * idioma sin tocar un archivo más.
 *
 * **La compatibilidad es deliberada:** sin opciones, `formatearNumero(x)`
 * devuelve exactamente lo mismo que `x.toLocaleString('es-AR')`, incluido el
 * tope de tres decimales que `Intl` trae por default y el `NaN` / `∞` de un
 * valor no finito. El refactor de los 376 sitios tenía que poder demostrarse
 * neutral; cambiar de paso lo que imprime cada uno habría mezclado dos cosas.
 * Que un `NaN` llegue al informe es un problema real, pero es de quien calcula
 * el valor, no de quien lo escribe, y se arregla donde nace.
 */

import { DEFAULT_LOCALE, etiquetaIntl, type Locale } from './config';

export interface OpcionesNumero {
  /** Decimales exactos: fija el mínimo y el máximo en el mismo valor. */
  decimales?: number;
  /** Decimales mínimos (rellena con ceros). */
  decimalesMin?: number;
  /** Decimales máximos. El default de `Intl` son 3. */
  decimalesMax?: number;
}

/**
 * Un número escrito en el idioma pedido.
 *
 * Sin opciones es el reemplazo exacto de `valor.toLocaleString('es-AR')`.
 */
export function formatearNumero(
  valor: number,
  locale: Locale = DEFAULT_LOCALE,
  opciones?: OpcionesNumero,
): string {
  const intl: Intl.NumberFormatOptions = {};
  if (opciones?.decimales !== undefined) {
    intl.minimumFractionDigits = opciones.decimales;
    intl.maximumFractionDigits = opciones.decimales;
  }
  if (opciones?.decimalesMin !== undefined) {
    intl.minimumFractionDigits = opciones.decimalesMin;
  }
  if (opciones?.decimalesMax !== undefined) {
    intl.maximumFractionDigits = opciones.decimalesMax;
  }
  return valor.toLocaleString(etiquetaIntl(locale), intl);
}

/**
 * Un número con una cantidad exacta de decimales, rellenando con ceros.
 *
 * Es el caso de `{ minimumFractionDigits: 2, maximumFractionDigits: 2 }`, que
 * en la app aparece cuando el decimal es parte del dato —un factor, una
 * proporción— y un «1,5» en vez de «1,50» se lee como menos precisión.
 */
export function formatearDecimales(
  valor: number,
  decimales: number,
  locale: Locale = DEFAULT_LOCALE,
): string {
  return formatearNumero(valor, locale, { decimales });
}

/**
 * Un número con **hasta** esa cantidad de decimales, sin rellenar.
 *
 * Es el caso de `{ maximumFractionDigits: 1 }`: el decimal se muestra si
 * aporta algo y «12» no se escribe «12,0».
 */
export function formatearHasta(
  valor: number,
  decimalesMax: number,
  locale: Locale = DEFAULT_LOCALE,
): string {
  return formatearNumero(valor, locale, { decimalesMax });
}

/**
 * El mismo número, con los mismos dígitos que trae y los signos del idioma.
 *
 * `formatearNumero` a secas corta en tres decimales, que es el default de
 * `Intl`. Acá no se corta ni se rellena: quien calculó el valor ya decidió con
 * cuántos decimales va, y escribirlo no es el momento de volver a opinar. Es lo
 * que `String(valor)` imprimía, sin el punto inglés.
 */
export function formatearSinRedondear(valor: number, locale: Locale = DEFAULT_LOCALE): string {
  const crudo = String(valor);
  // `String(1e-7)` es «1e-7»: ahí los dígitos no están a la vista y se pide el
  // máximo que `Intl` acepta en todos los navegadores.
  const decimalesMax = crudo.includes('e')
    ? 20
    : Math.min(20, (crudo.split('.')[1] ?? '').length);
  return formatearNumero(valor, locale, { decimalesMax });
}

/** Un entero con separador de miles: 1.234.567 en castellano, 1,234,567 en inglés. */
export function formatearEntero(valor: number, locale: Locale = DEFAULT_LOCALE): string {
  return formatearNumero(Math.round(valor), locale, { decimalesMax: 0 });
}

/**
 * Un número a la castellana que ocupa todo el texto, con o sin su unidad detrás.
 *
 * Los miles van siempre separados, así que «2026» no entra: es un año. Y tiene
 * que ser el texto entero, así que «Ley 24.240» y «FAO 56, §4.2» tampoco.
 */
const ESCRITO_EN_CASTELLANO = /^([~±+-]?)(\d{1,3}(?:\.\d{3})*)(?:,(\d+))?(?=$| ?[^\s\d.,]\S{0,7}$)/;

const PROGRESIVA = /^\d+\+\d{2},\d+$/;

/**
 * Lo que un motor ya escribió en castellano, con los signos de otro idioma.
 *
 * Un motor no sabe en qué idioma se lo va a leer, y muchos mandan el número ya
 * escrito —«1.418,4», «0,45 m»— porque los decimales los decide el cálculo. En
 * inglés eso se lee mil veces menos. Se corrige en el borde, una vez, y con los
 * mismos decimales que eligió el motor.
 *
 * Sólo vale para texto que **salió de un motor**: pasarle uno que ya está en
 * inglés lo da vuelta de nuevo.
 */
export function reescribirNumero(texto: string, locale: Locale = DEFAULT_LOCALE): string {
  if (locale === DEFAULT_LOCALE) return texto;
  // Una progresiva de topografía, «9+08,30»: no lleva miles, sólo el decimal.
  if (PROGRESIVA.test(texto)) return texto.replace(',', formatearNumero(0.5, locale).charAt(1));
  return texto.replace(ESCRITO_EN_CASTELLANO, (_, signo: string, entera: string, decimal?: string) =>
    signo + formatearNumero(
      Number(`${entera.replace(/\./g, '')}.${decimal ?? 0}`), locale, { decimales: decimal?.length ?? 0 },
    ));
}

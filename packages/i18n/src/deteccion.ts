/**
 * En qué idioma hay que renderizar, decidido sin tocar `next/headers`.
 *
 * La detección estaba adentro de `getLocale()` del sitio, que es `async` y
 * lee `headers()` y `cookies()`. Eso la hacía intestable y la ataba a una app:
 * acequia necesita el mismo orden de prioridad pero con una fuente más —el
 * `locale` del perfil, que está en la base desde la migración 0001— y sin
 * prefijo de URL, porque todavía no tiene rutas por idioma.
 *
 * Entonces: las funciones de acá son puras y reciben los valores ya leídos.
 * Cada app tiene su adaptador de tres líneas que los saca de donde los tenga.
 */

import { DEFAULT_LOCALE, esLocale, type Locale } from './config';

/**
 * Los idiomas que pide el navegador, en el orden en que los escribió.
 *
 * No se miran los factores `q`: en la práctica los navegadores ya mandan la
 * lista ordenada, y respetar el orden declarado es lo que hacía la versión
 * anterior. Cambiarlo acá cambiaría el idioma que ve gente que hoy no se
 * queja.
 */
export function localesDeAcceptLanguage(header: string | null | undefined): Locale[] {
  const out: Locale[] = [];
  for (const seg of (header ?? '').split(',')) {
    const tag = seg.split(';')[0]?.trim().slice(0, 2).toLowerCase();
    if (esLocale(tag) && !out.includes(tag)) out.push(tag);
  }
  return out;
}

/**
 * El primer candidato que esté habilitado, o el castellano.
 *
 * `candidatos` viene ya en orden de prioridad y puede traer basura —un valor
 * de cookie que alguien editó a mano, un `locale` de perfil de una versión
 * vieja—: lo que no es un idioma conocido se ignora en silencio, que es lo
 * correcto acá. Un idioma no reconocido no es un error que haya que mostrar:
 * es un motivo para hablarle en castellano.
 */
export function elegirLocale(
  candidatos: ReadonlyArray<string | null | undefined>,
  habilitados: readonly Locale[],
): Locale {
  const ok = new Set<Locale>(habilitados);
  for (const c of candidatos) {
    const v = typeof c === 'string' ? c.trim().toLowerCase() : c;
    if (esLocale(v) && ok.has(v)) return v;
  }
  return DEFAULT_LOCALE;
}

/**
 * Los idiomas de Arte y Tierra, en un solo lugar.
 *
 * Esto vivía en `apps/web/lib/i18n/config.ts` y lo usaba sólo el sitio. Ahora
 * lo comparten el sitio y acequia, por el mismo motivo por el que
 * `packages/config` tiene los planes: cuando la lista de idiomas existe dos
 * veces, un día dicen cosas distintas. La skill `fuente-unica-de-verdad`
 * cuenta cómo pasó con `lib/plans.ts` de la landing.
 *
 * Lo que queda en cada app es lo que sólo esa app sabe: qué rutas tiene
 * traducidas, qué idiomas tienen páginas escritas. Acá está lo que no depende
 * de ninguna de las dos.
 *
 * Estrategia de rutas (la del sitio, y la que heredaría acequia):
 *  - `es` en la raíz, sin prefijo.
 *  - `en` / `fr` / `pt` bajo `/en` / `/fr` / `/pt`.
 */

export const DEFAULT_LOCALE = 'es' as const;
export const ALL_LOCALES = ['es', 'en', 'fr', 'pt'] as const;
export type Locale = (typeof ALL_LOCALES)[number];

/** Los que llevan prefijo de ruta: todos menos el castellano. */
export type LocaleExtra = Exclude<Locale, typeof DEFAULT_LOCALE>;

export const LOCALE_LABELS: Record<Locale, string> = {
  es: 'Español',
  en: 'English',
  fr: 'Français',
  pt: 'Português',
};

/**
 * La etiqueta BCP 47 de cada idioma, que es la que va en `<html lang>` y la
 * que usa `Intl` para formatear números y fechas.
 *
 * El `es-AR` no es decorativo: en es-AR el punto separa los miles y la coma
 * es el decimal, y en inglés es al revés. Ver `numeros.ts`.
 *
 * El inglés es estadounidense, y así está escrito el catálogo de acequia: las
 * dos cosas cambian juntas o la app declara un inglés y escribe otro. El sitio
 * no lee esta tabla para el suyo: se declara `en-US` por su cuenta.
 */
export const LOCALE_NATIVE_TAGS: Record<Locale, string> = {
  es: 'es-AR',
  en: 'en-US',
  fr: 'fr-FR',
  pt: 'pt-BR',
};

/**
 * La etiqueta BCP 47 que entiende `Intl` para este idioma.
 *
 * Es el unico lugar del repo donde puede quedar escrito un `es-AR`, y de eso
 * se encarga un test en cada app.
 */
export function etiquetaIntl(locale: Locale = DEFAULT_LOCALE): string {
  return LOCALE_NATIVE_TAGS[locale] ?? LOCALE_NATIVE_TAGS[DEFAULT_LOCALE];
}

export function esLocale(v: string | null | undefined): v is Locale {
  return v === 'es' || v === 'en' || v === 'fr' || v === 'pt';
}

export function esLocaleExtra(v: string | null | undefined): v is LocaleExtra {
  return v === 'en' || v === 'fr' || v === 'pt';
}

export function detectLocaleFromPath(pathname: string): Locale {
  const seg = pathname.split('/')[1];
  if (esLocaleExtra(seg)) return seg;
  return DEFAULT_LOCALE;
}

export function stripLocaleFromPath(pathname: string): string {
  const seg = pathname.split('/')[1];
  if (esLocaleExtra(seg)) return pathname.slice(seg.length + 1) || '/';
  return pathname;
}

export function pathWithLocale(pathname: string, locale: Locale): string {
  const clean = stripLocaleFromPath(pathname);
  if (locale === DEFAULT_LOCALE) return clean;
  return `/${locale}${clean === '/' ? '' : clean}`;
}

/**
 * Qué idiomas quedan habilitados, cruzando la bandera con lo que existe.
 *
 * `bandera` es el valor crudo de `ENABLE_LOCALES` (`'en,fr'`). `disponibles`
 * es lo que esa app tiene escrito de verdad: las carpetas de `app/` en el
 * sitio, la interfaz traducida en acequia. El cruce no es paranoia: con
 * `ENABLE_LOCALES=en,fr,pt` el sitio ofrecía «Português» en el selector y
 * `/pt` devolvía un 404, porque el portugués tiene el diccionario completo y
 * cero páginas. Una variable mal puesta en un panel de Vercel no debería poder
 * hacer eso.
 *
 * La función es pura a propósito: la bandera la lee cada app —en el momento,
 * no al cargar el módulo, porque en Vercel el valor llega por entorno— y acá
 * entra ya resuelta. Así se puede testear sin tocar `process.env`.
 *
 * El castellano va siempre primero y no se puede apagar: es la fuente.
 */
export function localesHabilitados(
  bandera: string | null | undefined,
  disponibles: readonly Locale[],
): Locale[] {
  const extras = (bandera ?? '')
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(esLocaleExtra)
    .filter((s) => disponibles.includes(s));
  return [DEFAULT_LOCALE, ...new Set(extras)];
}

import {
  DEFAULT_LOCALE,
  enabledLocales,
  RUTAS_TRADUCIDAS,
  type Locale,
} from '@/lib/i18n/config';

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://arteytierra.org';

/**
 * Hreflang · una alternativa por idioma, sólo donde la página existe.
 *
 * Convención: idioma por subpath `/en/...` `/fr/...` `/pt/...`, castellano como
 * default (root). Los idiomas salen de `enabledLocales()`, que cruza
 * `ENABLE_LOCALES` con los que tienen páginas escritas.
 *
 * Lo que esta función **no** hace, y antes hacía: declarar la alternativa de
 * una ruta que no está traducida. El sitio en castellano tiene ciento veintitrés
 * páginas y hay veinte traducidas; prefijarle el idioma a `/carrito` o a un
 * post del blog apunta a un 404, y un `hreflang` roto no es un detalle de
 * posicionamiento: le dice al buscador que esa versión existe.
 *
 * Doc: https://developers.google.com/search/docs/specialty/international/localized-versions
 */

/** Las rutas traducidas, sin la barra final, para comparar. */
function normalizar(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return clean.length > 1 && clean.endsWith('/') ? clean.slice(0, -1) : clean;
}

export function languagesFor(path: string): Record<string, string> | undefined {
  const extras = enabledLocales().filter((l): l is Exclude<Locale, 'es'> => l !== DEFAULT_LOCALE);
  if (extras.length === 0) return undefined;

  const clean = normalizar(path);
  if (!RUTAS_TRADUCIDAS.includes(clean)) return undefined;

  const es = `${SITE}${clean === '/' ? '' : clean}`;
  const out: Record<string, string> = { 'es-AR': es, 'x-default': es };
  for (const loc of extras) {
    out[loc] = `${SITE}/${loc}${clean === '/' ? '' : clean}`;
  }
  return out;
}

/** Para `generateMetadata`: devuelve el objeto alternates.languages si hay locales. */
export function alternatesFor(path: string) {
  const languages = languagesFor(path);
  if (!languages) return undefined;
  return { languages };
}

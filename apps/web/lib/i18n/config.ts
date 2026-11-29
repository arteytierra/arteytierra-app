/**
 * i18n del sitio · Arte y Tierra
 *
 * Lo que es de todos —la lista de idiomas, las etiquetas, los helpers de ruta,
 * el formateo de números— se fue a `@arteytierra/i18n`, que comparten el sitio
 * y acequia. Acá queda lo que sólo el sitio sabe: **qué rutas tiene traducidas
 * y qué idiomas tienen páginas escritas**.
 *
 * Se re-exporta el package para que los veintidós archivos que importan
 * `@/lib/i18n/config` sigan andando sin cambios: este archivo es la puerta del
 * sitio a los idiomas, y conviene que lo siga siendo.
 */

export {
  ALL_LOCALES,
  DEFAULT_LOCALE,
  LOCALE_LABELS,
  LOCALE_NATIVE_TAGS,
  detectLocaleFromPath,
  esLocale,
  esLocaleExtra,
  pathWithLocale,
  stripLocaleFromPath,
  type Locale,
  type LocaleExtra,
} from '@arteytierra/i18n/config';

import {
  DEFAULT_LOCALE,
  localesHabilitados,
  pathWithLocale,
  stripLocaleFromPath,
  type Locale,
} from '@arteytierra/i18n/config';

/**
 * Los idiomas que tienen páginas escritas, además del castellano.
 *
 * El portugués tiene el diccionario completo —las 72 claves, igual que los
 * otros tres— y **cero páginas**: no existe `app/pt`. Con
 * `ENABLE_LOCALES=en,fr,pt` el selector ofrecía «Português» y `/pt` devolvía
 * un 404. Una variable de entorno mal puesta en un panel no debería poder
 * hacer eso, así que la bandera se cruza con esta lista: lo que no tiene
 * páginas no se enciende, se encienda lo que se encienda.
 *
 * `tests/unit/i18n-paginas.test.ts` compara esta lista contra las carpetas que
 * hay de verdad en `app/`, en los dos sentidos.
 */
export const LOCALES_CON_PAGINAS: readonly Locale[] = ['es', 'en', 'fr'];

/**
 * La bandera se lee acá y no en el package, y se lee en cada llamada.
 *
 * En Vercel `ENABLE_LOCALES` llega por entorno, así que resolverla al cargar
 * el módulo la congelaría en el valor del build. El cruce con
 * `LOCALES_CON_PAGINAS` lo hace `localesHabilitados`, que es puro y tiene test.
 */
export const enabledLocales = (): Locale[] =>
  localesHabilitados(process.env.ENABLE_LOCALES, LOCALES_CON_PAGINAS);

/**
 * Las rutas que existen traducidas, tal cual están en `app/en` y `app/fr`.
 *
 * El sitio en castellano tiene cuarenta y pico de rutas; en inglés y en francés
 * hay veinte. No es una lista de deseos: es el inventario de los `page.tsx`
 * que existen, y **si se traduce una página nueva hay que sumarla acá** o el
 * selector de idioma va a seguir mandando a la portada.
 */
export const RUTAS_TRADUCIDAS: readonly string[] = [
  '/',
  '/arte-y-tierra',
  '/asesorias',
  '/becas',
  '/biocosmetica',
  '/blog',
  '/contacto',
  '/cursos',
  '/cursos/alquimia-natural',
  '/cursos/bioarquitectura',
  '/cursos/cultivo-girgolas',
  '/cursos/inmersion-viva',
  '/cursos/mi-tierra-mi-casa',
  '/diseno',
  '/ebooks',
  '/hospedaje',
  '/nosotros',
  '/proyectos',
  '/tay-pichin',
  '/tienda',
];

/**
 * A dónde lleva el selector de idioma.
 *
 * No es `pathWithLocale` a secas, y la diferencia importa: el carrito, el
 * checkout, el aula, la búsqueda, la ficha de un producto y cada post del blog
 * **no tienen versión en inglés ni en francés**, así que pegarles el prefijo
 * devuelve un 404. Un 404 por apretar «EN» es peor que leer esa página en
 * castellano.
 *
 * Entonces: si la ruta está traducida se va a su equivalente; si no, a la
 * portada de ese idioma, que es contenido y no un error. Al volver al
 * castellano no hace falta ninguna cautela, porque ahí está el sitio entero.
 *
 * `pathWithLocale` se deja como está —pura— porque la usa el `hreflang`, donde
 * degradar a la portada sería declarar una alternativa que no es la misma
 * página.
 */
export function rutaParaCambiarDeIdioma(pathname: string, locale: Locale): string {
  const clean = stripLocaleFromPath(pathname);
  if (locale === DEFAULT_LOCALE) return clean;
  const sinBarra = clean.length > 1 && clean.endsWith('/') ? clean.slice(0, -1) : clean;
  return RUTAS_TRADUCIDAS.includes(sinBarra) ? pathWithLocale(sinBarra, locale) : `/${locale}`;
}

/**
 * Los cuatro diccionarios, juntos y con la caída al castellano.
 *
 * Estaba adentro del `index.ts` del sitio, que es `async` y lee `headers()`;
 * acá queda sincrónico y sin dependencias, que es lo que necesita cualquiera
 * que ya sepa en qué idioma está —un client component, acequia, un test—.
 */

import { DEFAULT_LOCALE, type Locale } from './config';
import { es, type Dict } from './dictionaries/es';
import { en } from './dictionaries/en';
import { fr } from './dictionaries/fr';
import { pt } from './dictionaries/pt';

export const DICCIONARIOS: Record<Locale, Dict> = { es, en, fr, pt };

/** El diccionario de ese idioma, o el castellano si el idioma no existe. */
export function dict(locale: Locale): Dict {
  return DICCIONARIOS[locale] ?? DICCIONARIOS[DEFAULT_LOCALE];
}

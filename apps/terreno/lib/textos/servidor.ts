import 'server-only';
import { traductor, type Catalogo, type Traductor } from '@arteytierra/i18n/catalogo';
import { DEFAULT_LOCALE, type Locale } from '@arteytierra/i18n/config';
import { en } from './en';
import { pt } from './pt';

export * from './index';

/**
 * Los catálogos en memoria, para las páginas y las rutas de servidor.
 *
 * `server-only` es lo que cuida el peso de la app: este módulo importa los
 * catálogos enteros —el portugués pasa el mega—, y si un componente cliente
 * llegara a importarlo, quien lee en castellano bajaría un idioma que no va a
 * usar. Así no compila. Del lado del navegador está `cliente.ts`, que pide el
 * catálogo aparte y sólo cuando hace falta.
 */
const CATALOGOS: Partial<Record<Locale, Catalogo>> = { en, pt };

/** La función `t` de una página de servidor. Para castellano no toca ningún catálogo. */
export function textos(locale: Locale = DEFAULT_LOCALE): Traductor {
  return traductor(locale, CATALOGOS);
}

import { cache } from 'react';
import { headers, cookies } from 'next/headers';
import {
  DEFAULT_LOCALE,
  dict as dictCompartido,
  elegirLocale,
  localesDeAcceptLanguage,
  type Dict,
  type Locale,
} from '@arteytierra/i18n';
import { detectLocaleFromPath, enabledLocales } from './config';

export type { Dict, Locale };

/**
 * Detecta el locale activo durante la request.
 * Cacheado por request (React cache).
 *
 * Prioridad:
 *  1. Prefijo en URL (`/en`, `/fr`).
 *  2. Cookie `NEXT_LOCALE`.
 *  3. Header `Accept-Language`.
 *  4. Default `es`.
 *
 * Sólo devuelve un locale que esté en `enabledLocales()`. La elección en sí la
 * hace `elegirLocale` de `@arteytierra/i18n`, que es pura y la comparte acequia;
 * lo único que queda acá es sacar los tres valores de la request.
 *
 * El prefijo entra como candidato **sólo si existe**: si la URL no lleva
 * prefijo, `detectLocaleFromPath` devuelve `es`, y como el castellano está
 * siempre habilitado eso ganaría la elección y la cookie no se mirara nunca.
 */
export const getLocale = cache(async (): Promise<Locale> => {
  const h = await headers();
  const pathname = h.get('x-pathname') ?? h.get('x-invoke-path') ?? '/';
  const prefijo = detectLocaleFromPath(pathname);
  const c = await cookies();
  return elegirLocale(
    [
      prefijo === DEFAULT_LOCALE ? null : prefijo,
      c.get('NEXT_LOCALE')?.value,
      ...localesDeAcceptLanguage(h.get('accept-language')),
    ],
    enabledLocales(),
  );
});

export async function getDict(locale?: Locale): Promise<Dict> {
  return dictCompartido(locale ?? (await getLocale()));
}

/** Helper sincrónico para client components: recibe locale y devuelve dict. */
export function dict(locale: Locale): Dict {
  return dictCompartido(locale);
}

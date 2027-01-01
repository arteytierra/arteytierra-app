'use client';

import { useEffect, useState } from 'react';
import { DEFAULT_LOCALE, LOCALE_NATIVE_TAGS, type Locale } from '@arteytierra/i18n/config';
import type { Traductor } from '@arteytierra/i18n/catalogo';
import { cargarCatalogo, textosEnMemoria } from '@/lib/textos/cliente';

/**
 * El idioma que dejó puesto `ScriptIdioma`: en el `<html>` o en la cookie.
 *
 * La cookie hace falta para `global-error`, que reemplaza el documento entero
 * y con él la etiqueta que había.
 */
function idiomaDelDocumento(conCookie: boolean): Locale {
  const idiomas = Object.keys(LOCALE_NATIVE_TAGS) as Locale[];
  const etiqueta = document.documentElement.lang;
  const delHtml = idiomas.find(l => LOCALE_NATIVE_TAGS[l] === etiqueta) ?? DEFAULT_LOCALE;
  if (delHtml !== DEFAULT_LOCALE || !conCookie) return delHtml;
  try {
    const cookie = /(?:^|;\s*)NEXT_LOCALE=([a-z-]{2,5})/.exec(document.cookie)?.[1];
    return idiomas.find(l => l === cookie) ?? DEFAULT_LOCALE;
  } catch {
    return DEFAULT_LOCALE;
  }
}

/**
 * El idioma y la función `t` de las pantallas que quedan afuera del proveedor:
 * las de error, la de página no encontrada y el aviso de versión nueva, que
 * cuelga del layout.
 *
 * Mientras el catálogo llega se lee la clave, que es la oración en castellano,
 * y si no llega se queda así: estas pantallas aparecen justo cuando algo se
 * cayó, y no pueden depender de nada. Por eso acá no se usa `useTextosDe`, que
 * hace esperar.
 *
 * `conCookie: false` es para el informe compartido, que no va en el idioma de
 * quien lo abre: ahí un `es-AR` es una elección y no falta de dato.
 */
export function useIdiomaDelDocumento({ conCookie = true } = {}): { locale: Locale; t: Traductor } {
  const [voz, setVoz] = useState<{ locale: Locale; t: Traductor }>(
    () => ({ locale: DEFAULT_LOCALE, t: textosEnMemoria(DEFAULT_LOCALE) }),
  );

  useEffect(() => {
    const locale = idiomaDelDocumento(conCookie);
    if (locale === DEFAULT_LOCALE) return;
    let vivo = true;
    void cargarCatalogo(locale).then(() => {
      if (vivo) setVoz({ locale, t: textosEnMemoria(locale) });
    });
    return () => { vivo = false; };
  }, [conCookie]);

  return voz;
}

/** Sólo la función `t`. Ver `useIdiomaDelDocumento`. */
export const useTextosDelDocumento = (opciones?: { conCookie?: boolean }): Traductor =>
  useIdiomaDelDocumento(opciones).t;

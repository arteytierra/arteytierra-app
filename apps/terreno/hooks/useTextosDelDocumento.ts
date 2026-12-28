'use client';

import { useEffect, useState } from 'react';
import { DEFAULT_LOCALE, LOCALE_NATIVE_TAGS, type Locale } from '@arteytierra/i18n/config';
import { traductor, type Traductor } from '@arteytierra/i18n/catalogo';

/** Interpola las marcas y no trae ningún catálogo. */
const CASTELLANO = traductor(DEFAULT_LOCALE, {});

/** El idioma que `ScriptIdioma` dejó puesto en el `<html>`. */
function idiomaDelDocumento(): Locale {
  const etiqueta = document.documentElement.lang;
  const par = Object.entries(LOCALE_NATIVE_TAGS).find(([, tag]) => tag === etiqueta);
  return (par?.[0] as Locale | undefined) ?? DEFAULT_LOCALE;
}

/**
 * La función `t` de las pantallas que quedan afuera del proveedor de idioma: la
 * de error, la de página no encontrada y el aviso de versión nueva, que cuelga
 * del layout.
 *
 * El catálogo se pide recién acá y no se importa arriba: importado, viajaría en
 * todas las páginas de acequia por dos oraciones. Mientras llega se lee la
 * clave, que es la oración en castellano, y si no llega se queda así: estas
 * pantallas aparecen justo cuando algo se cayó, y no pueden depender de nada.
 */
export function useTextosDelDocumento(): Traductor {
  const [t, setT] = useState<Traductor>(() => CASTELLANO);

  useEffect(() => {
    const locale = idiomaDelDocumento();
    if (locale === DEFAULT_LOCALE) return;
    let vivo = true;
    void import('@/lib/textos').then(
      ({ textos }) => { if (vivo) setT(() => textos(locale)); },
      () => { /* sin catálogo se queda en castellano */ },
    );
    return () => { vivo = false; };
  }, []);

  return t;
}

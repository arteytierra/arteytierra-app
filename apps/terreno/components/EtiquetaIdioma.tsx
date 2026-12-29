'use client';

import { useEffect } from 'react';
import { etiquetaIntl, type Locale } from '@arteytierra/i18n/config';

/**
 * El `lang` del documento cuando el idioma cambia sin volver a cargar la página.
 *
 * El script de `ScriptIdioma` corre una sola vez, con el HTML. Al elegir otro
 * idioma en `/cuenta`, o al ingresar y pasar de `/login` a `/mapa` con otro
 * idioma en el perfil, el texto cambia y ese script no vuelve a correr: quedaba
 * la página en portugués con `lang="es-AR"`, que es de donde un lector de
 * pantalla saca con qué voz leer.
 */
export function EtiquetaIdioma({ locale }: { locale: Locale }) {
  useEffect(() => { document.documentElement.lang = etiquetaIntl(locale); }, [locale]);
  return null;
}

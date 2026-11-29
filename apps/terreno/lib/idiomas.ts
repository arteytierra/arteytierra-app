/**
 * Los idiomas en que acequia existe de verdad.
 *
 * Está separado de `lib/i18n.ts` —que es `server-only`— porque es una lista y
 * una función pura, y los tests tienen que poder leerla sin arrastrar el
 * cliente de Supabase.
 */

import { localesHabilitados, type Locale } from '@arteytierra/i18n/config';

/**
 * Los idiomas en que existe la interfaz de acequia, además del castellano.
 *
 * Hoy: ninguno. Es el mismo criterio que `LOCALES_CON_PAGINAS` en el sitio, y
 * está por el mismo motivo: **poner `ENABLE_LOCALES=pt` no puede alcanzar para
 * que la app se muestre en portugués**, porque no hay portugués escrito. Lo
 * que saldría es castellano con un `lang="pt-BR"` arriba, que es peor que no
 * hacer nada: el lector de pantalla leería castellano con voz portuguesa y
 * Google indexaría la página como portuguesa.
 *
 * Cuando la fase 2 traduzca la interfaz, se suma el idioma acá y la app
 * empieza a responder en ese idioma sin tocar nada más.
 */
export const LOCALES_CON_INTERFAZ: readonly Locale[] = ['es'];

/** La bandera del panel, cruzada con lo que hay escrito de verdad. */
export const idiomasHabilitados = (): Locale[] =>
  localesHabilitados(process.env.ENABLE_LOCALES, LOCALES_CON_INTERFAZ);

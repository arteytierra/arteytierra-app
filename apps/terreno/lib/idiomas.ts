/**
 * Los idiomas en que acequia existe de verdad.
 *
 * Está separado de `lib/i18n.ts` —que es `server-only`— porque es una lista y
 * una función pura, y los tests tienen que poder leerla sin arrastrar el
 * cliente de Supabase.
 */

import { localesHabilitados, type Locale } from '@arteytierra/i18n/config';
import { elegirLocale } from '@arteytierra/i18n/deteccion';

/**
 * Los idiomas en que existe la interfaz de acequia.
 *
 * **Estar acá no es estar prendido.** Esta lista dice qué idiomas están
 * *escritos*; `ENABLE_LOCALES` dice cuáles se *sirven*, y es una variable de
 * entorno de Vercel. Hacen falta las dos cosas, y por eso son dos: un idioma a
 * medio escribir no puede salir por accidente.
 *
 * Prenderlo no toca código, pero sí pide volver a deployar: Vercel le pasa la
 * variable nueva sólo a los deployments nuevos, y qué página es estática se
 * decide al construir. Con un solo idioma, `/guia`, las legales y las demás
 * páginas públicas se sirven estáticas; con dos, cada una lee la cookie y el
 * `Accept-Language` de quien entra.
 *
 * El criterio para sumar un idioma es el mismo que `LOCALES_CON_PAGINAS` en
 * el sitio: **que haya algo escrito**. Un `lang="pt-BR"` arriba de castellano
 * es peor que no hacer nada —el lector de pantalla lee castellano con voz
 * portuguesa y Google indexa la página como portuguesa—.
 *
 * El portugués está escrito entero desde el 28/12/2026. Qué cubre y qué queda
 * en castellano a propósito está en `lib/textos/index.ts`; cómo se llegó, en
 * `_research/PLAN_IDIOMAS_ACEQUIA.md`.
 *
 * El inglés está escrito entero desde el 31/12/2026, en ortografía estadounidense,
 * y se suma sin que lo haya leído alguien del oficio.
 */
export const LOCALES_CON_INTERFAZ: readonly Locale[] = ['es', 'pt', 'en'];

/** La bandera del panel, cruzada con lo que hay escrito de verdad. */
export const idiomasHabilitados = (): Locale[] =>
  localesHabilitados(process.env.ENABLE_LOCALES, LOCALES_CON_INTERFAZ);

/** Dónde queda guardado, en los metadatos del proyecto, el idioma del informe. */
export const CLAVE_IDIOMA_INFORME = 'informe_idioma';

/**
 * En qué idioma se abre el informe compartido: el que eligió el dueño.
 *
 * No mira ni el navegador ni el perfil de quien lo abre: la regla es no mandar
 * un idioma que nadie eligió. Sin elección guardada, o con una de un idioma que
 * hoy no se sirve, sale en castellano.
 */
export function idiomaDelInforme(metadatos: unknown, habilitados: readonly Locale[]): Locale {
  const elegido = (metadatos as Record<string, unknown> | null | undefined)?.[CLAVE_IDIOMA_INFORME];
  return elegirLocale([typeof elegido === 'string' ? elegido : null], habilitados);
}

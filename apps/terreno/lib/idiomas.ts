/**
 * Los idiomas en que acequia existe de verdad.
 *
 * Está separado de `lib/i18n.ts` —que es `server-only`— porque es una lista y
 * una función pura, y los tests tienen que poder leerla sin arrastrar el
 * cliente de Supabase.
 */

import { localesHabilitados, type Locale } from '@arteytierra/i18n/config';

/**
 * Los idiomas en que existe la interfaz de acequia.
 *
 * **Estar acá no es estar prendido.** Esta lista dice qué idiomas están
 * *escritos*; `ENABLE_LOCALES` dice cuáles se *sirven*, y es una variable de
 * entorno de Vercel que en producción no está puesta. Hacen falta las dos
 * cosas, y por eso son dos: el día que se prenda portugués no hay que
 * deployar nada, y mientras tanto el portugués a medio escribir no puede
 * salir por accidente.
 *
 * El criterio para sumar un idioma es el mismo que `LOCALES_CON_PAGINAS` en
 * el sitio: **que haya algo escrito**. Un `lang="pt-BR"` arriba de castellano
 * es peor que no hacer nada —el lector de pantalla lee castellano con voz
 * portuguesa y Google indexa la página como portuguesa—.
 *
 * ## Qué tan escrito está el portugués (fase 2, en curso)
 *
 * Traducido y con guardia, en dos rebanadas:
 *
 * - **El camino de la cuenta** —ingreso, registro, recuperar contraseña,
 *   bienvenida, cuenta, completar datos, suscripción, canje, el cartel de
 *   función bloqueada y las pantallas de error—. Es la parte que una persona
 *   ve *antes* de pagar, y es la que decide si la app se puede vender afuera.
 * - **El marco de `/mapa`** —el riel de la Escala de Permanencia, la barra
 *   superior, la de estado, la barra de dibujo, la paleta de Ctrl+K, los menús
 *   de Archivo y Ajustes, el onboarding, los avisos que contesta la app y el
 *   candado de las features pagas—. Es todo lo que se ve de `/mapa` sin abrir
 *   ningún análisis.
 *
 * Son 514 entradas de catálogo, 2.752 palabras de castellano, sobre 19
 * archivos declarados en `tests/unit/estetica/textos.test.ts`.
 *
 * Sin traducir todavía: los paneles de cada análisis, el informe y la guía.
 * Medidos: **12.761 palabras en 133 archivos** (y la cáscara entera son
 * 15.925, no las ~23.500 que decía el plan antes de que el medidor dejara de
 * contar genéricos de TypeScript como texto). El reparto está en
 * `_research/PLAN_IDIOMAS_ACEQUIA.md`. Hasta que eso esté, prender la bandera
 * daría un mapa con el marco en portugués y cada análisis en castellano.
 *
 * Los textos legales —`/terminos`, `/privacidad`, `/arrepentimiento`— **no se
 * traducen y no es un olvido**: son el contrato bajo la ley argentina
 * (Ley 24.240, Res. 424/2020). Una traducción de cortesía de un texto que
 * obliga crea una segunda versión que nadie redactó y que podría decir otra
 * cosa. Si alguna vez se traducen, las traduce un abogado, no un catálogo.
 */
export const LOCALES_CON_INTERFAZ: readonly Locale[] = ['es', 'pt'];

/** La bandera del panel, cruzada con lo que hay escrito de verdad. */
export const idiomasHabilitados = (): Locale[] =>
  localesHabilitados(process.env.ENABLE_LOCALES, LOCALES_CON_INTERFAZ);

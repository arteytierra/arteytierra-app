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
 * Traducido y con guardia, en tres rebanadas:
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
 * - **El panel de capas** —el árbol entero de capas y carpetas, la
 *   topografía, el plano, las curvas de nivel con sus advertencias, la
 *   erosión, los overlays de diseño— más los dos bloques que comparten todos
 *   los paneles: la cautela y la salud del cálculo.
 * - **El clima del terreno** —el escalón 1 de la Escala: la clase de Köppen
 *   con su prosa y su deriva a futuro, el resumen anual, los extremos, los
 *   gráficos mensuales, las heladas y la calibración de la lluvia— con las
 *   tablas que lo alimentan: las 31 clases, los doce meses y las seis clases
 *   de aridez.
 * - **El balance hídrico del suelo** —el bloque que se dibuja adentro de ese
 *   panel— y, con él, las veintiséis oraciones que escribe su motor. Es la
 *   primera rebanada que traduce prosa de un motor, y de ahí sale la regla de
 *   que **el motor no termina la oración**: devuelve la plantilla y los
 *   valores, y la pantalla la cierra. Ver `lib/balanceHidrico.ts`.
 *
 * Son 975 entradas de catálogo, 6.955 palabras de castellano, sobre 24
 * archivos y 27 bloques de constantes declarados en
 * `tests/unit/estetica/textos.test.ts`. (Ese renglón decía 17 bloques y
 * estaba mal: eran 24 antes de esta rebanada. El error se arrastraba desde
 * la 2c, que dijo 6 donde había 13.)
 *
 * Sin traducir todavía: el resto de los paneles, el informe y la guía.
 * Medidos: **22.059 palabras en 128 archivos**, de una cáscara de 27.485.
 *
 * Ese número se midió cuatro veces y cambió las cuatro —~8.600, 23.537,
 * 15.925 y 26.835—, dos veces para abajo y dos para arriba, y la historia
 * está en el §3 de `_research/PLAN_IDIOMAS_ACEQUIA.md` porque de ahí sale el
 * presupuesto. La cuarta es la primera que cuenta la prosa larga de JSX, que
 * son justo las oraciones más caras: las notas de método y las citas de
 * fuente, que el formateador parte en varias líneas.
 *
 * Y que era un piso quedó demostrado al traducir, dos veces: la 2d-1 subió el
 * total de 26.835 a 27.062 y la 2d-2 lo subió a 27.485, **sin agregar una sola
 * pantalla**. Lo que hacen es juntar fragmentos en oraciones enteras —«Afinada
 * a » más un número más « mm/año» pasa a ser una oración con una marca—, y
 * un fragmento no se cuenta como prosa aunque haya que traducirlo. El medidor
 * cuenta lo que un traductor toca, y los fragmentos los ve de menos.
 *
 * El catálogo portugués pasó los **100 kB** en esta rebanada (105.477 bytes),
 * y `lib/textos/index.ts` lo importa de forma estática: viaja en el bundle de
 * toda pantalla traducida, esté la bandera prendida o no. Medido en el build:
 * un chunk de cliente de **94 kB** con el portugués adentro, que hoy bajan
 * todos. Partirlo por idioma con `import()` dejó de ser una idea para más
 * adelante.
 *
 * Hasta que eso esté, prender la bandera daría un mapa con el marco, el
 * panel de capas y el clima entero —balance hídrico incluido— en portugués, y
 * los otros análisis en castellano.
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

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
 * - **El sol** —el recurso solar del predio y el control solar de sus
 *   aberturas— con las quince oraciones del motor del alero, los nombres de
 *   la rosa de dieciséis puntas y las seis maneras de nombrar un solsticio.
 *   Ver `lib/alero.ts` y `lib/estaciones.ts`.
 *
 * Son 1.098 entradas de catálogo, 8.423 palabras de castellano, sobre 39
 * archivos y 41 bloques de constantes declarados en
 * `tests/unit/estetica/textos.test.ts`. (Ese renglón decía 17 bloques y
 * estaba mal: eran 24 antes de la 2d-2. El error se arrastraba desde la 2c,
 * que dijo 6 donde había 13.)
 *
 * Sin traducir todavía: el resto de los paneles, el informe y la guía.
 * Medidos: **28.422 palabras en 126 archivos**, de una cáscara de 34.690.
 *
 * Ese número se midió cinco veces y cambió las cinco —~8.600, 23.537, 15.925,
 * 26.835 y 34.625—, y la historia está en el §3 de
 * `_research/PLAN_IDIOMAS_ACEQUIA.md` porque de ahí sale el presupuesto.
 *
 * **La quinta corrección es la grande y la más vergonzosa: el 26 %.** El
 * medidor extraía el texto JSX con `>([^<>{}]{4,}?)<`, y esa clase negada
 * descarta el nodo entero si tiene una interpolación adentro. Estaba escrito
 * como límite conocido, en la lista de «lo que sigue sin contarse a
 * propósito», y ahí estuvo el error: no era una palabra suelta, eran **7.133
 * palabras**. En un panel que dice «son {n} personas, el {p} % de las {m} que
 * viven ahí» no hay *ninguna* oración sin marca, así que de
 * `ContextoPanel.tsx` veía 1.118 palabras donde hay 2.499.
 *
 * Y peor: **el error se curaba solo al traducir, y eso lo escondió dos
 * veces.** Una oración partida en nodos JSX con un `{dato}` en el medio es
 * invisible; la misma oración vuelta `t('… {dato} …')` es un literal, y los
 * literales sí se contaban. Así que cada rebanada traducida «subía» el total
 * —la 2d-1 de 26.835 a 27.062, la 2d-2 a 27.485— y eso se leyó como que
 * traducir recuperaba prosa que el medidor no veía. La dirección era correcta
 * y la explicación no: no subía el piso, se curaba la ceguera, y sólo en los
 * archivos tocados. El control es limpio: con el patrón nuevo, los cuatro
 * archivos ya traducidos miden +0, +0, +3 y +4, y los 128 que faltaban,
 * +7.133.
 *
 * Lo que sí agrega palabras de verdad es partir un condicional en dos
 * oraciones enteras —«Falta un año» y «Faltan {n} años» donde había una con
 * un pedazo pegado—, y se mide: la 2d-3 llevó la cáscara de 34.625 a 34.690,
 * sesenta y cinco palabras, y la 2d-4 a 35.146, cuatrocientas cincuenta y
 * seis. Es la rebanada que más oraciones partió: el panel de contexto
 * escribe el singular y el plural de todo, y el bloque de los once países
 * tiene tres formas de contestar según qué publique el organismo.
 *
 * El catálogo portugués pasó los **168 kB** (168.229 bytes: +42 kB en la
 * 2d-4, el salto más grande de la serie), y `lib/textos/index.ts` lo importa
 * de forma estática: viaja en el bundle de toda pantalla traducida, esté la
 * bandera prendida o no. Medido en el build: el chunk de cliente que lo lleva
 * pasó de **94 kB** en la 2d-2 a **112** en la 2d-3, **152** en la 2d-4,
 * **181** en la 2d-6, **210** en la 2d-8, **222** en la 2d-9, **247** en la
 * 2d-11, **269** en la 2d-12, **276** en la 2d-13, **285** en la 2d-14,
 * **296** en la 2d-15, **309** en la 2d-17, **327** en la 2d-18, **335** en
 * la 2d-19, **343** en la 2d-20 y **371 kB** en la 2d-21 (379.459 bytes,
 * `chunks/3252-*.js`), y lo baja todo el que abre `/mapa`, en castellano
 * también. Partirlo por idioma dejó de ser una idea para más adelante, y la
 * 2d-4 encontró una forma más barata que hacer `textos()` asíncrona: que un
 * componente de servidor le pase al proveedor el único catálogo que hace
 * falta como prop.
 *
 * Hasta que eso esté, prender la bandera daría un mapa con el marco, el
 * panel de capas, el clima entero —balance hídrico incluido—, el sol, el
 * contexto del predio —con las fichas de ecorregión marcadas «ES», que es
 * contenido y no cáscara—, el embalse, el corte de pasto, el pastoreo
 * rotativo, la reserva de agua, la producción agropecuaria, los criterios
 * publicados de la represa, la zonificación guiada, la bioconstrucción, las
 * zanjas de infiltración, los criterios de obra, las exclusiones del
 * emplazamiento, la red de servicios —con su cálculo hidráulico— y el
 * análisis de suelo —los números, la textura, el perfil y la roca de abajo—,
 * la cuenca de aporte —con el CN, el caudal de pico, el vertedero y la
 * alcantarilla del cruce— y la pestaña de Keyline —el keypoint, el patrón de
 * surcos y la validación surco por surco, menos el bloque del camellón, que
 * espera que `AvisoCalculo` tenga el tratamiento que tuvo `Aviso`— en
 * portugués, y los otros análisis en castellano.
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

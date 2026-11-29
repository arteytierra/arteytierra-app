/**
 * Los textos de acequia en los idiomas que no son el de la casa.
 *
 * La clave de cada entrada es **la oración en castellano tal cual está en el
 * componente**. El porqué de esa decisión está en
 * `packages/i18n/src/catalogo.ts`; acá va lo que es propio de acequia.
 *
 * ## Qué entra y qué no
 *
 * Entra lo que una persona lee en pantalla. **No entran** los nombres de
 * plan (`Semilla`, `Personal`, `Profesional`, `Estudio`), que salen de
 * `packages/config/src/acequia.ts` y son la única fuente; ni los nombres de
 * fuente, versiones de dataset y referencias legales, que por el §4.2 del
 * plan de idiomas no se traducen nunca. Si una cita entrara al catálogo, lo
 * que saldría sería un «Lei 24.240» que no existe.
 *
 * ## Cobertura
 *
 * Hoy están traducidos:
 *
 * - **El camino de la cuenta** (fase 2a): ingreso, registro, recuperar
 *   contraseña, bienvenida, cuenta, completar datos, suscripción y canje.
 * - **El marco de `/mapa`** (fase 2b): el riel de la Escala de Permanencia, la
 *   barra superior, la de estado, la barra de dibujo, la paleta de Ctrl+K, los
 *   menús de Archivo y Ajustes, el onboarding, los avisos que contesta la app
 *   y el candado de las features pagas.
 * - **El panel de capas** (fase 2c): el árbol de capas y carpetas entero, con
 *   la topografía, el plano, las curvas de nivel y sus advertencias, la
 *   erosión, los overlays de diseño y las filas de cada carpeta; más los dos
 *   bloques que comparten todos los paneles: la cautela (`Cautela`) y la salud
 *   del cálculo (`SaludCalculo`). Los avisos que escribe
 *   `lib/saludCalculo.ts` —el texto de cada observación— son 2.342 palabras y
 *   todavía no están: el marco del bloque habla portugués y las
 *   observaciones, en castellano.
 *
 * Lo que falta —los paneles de cada análisis, el informe y la guía: 22.990
 * palabras en 130 archivos— sale en castellano por el fallback de `t()`, sin
 * romperse.
 *
 * ## Lo que el guardia aprendió en la 2c
 *
 * `tests/unit/estetica/textos.test.ts` exigía cobertura del 100 % sobre los
 * archivos declarados, y era menos de lo que parecía: preguntaba si el
 * catálogo tiene lo que `t()` le pide, que es preguntarle al catálogo si está
 * de acuerdo consigo mismo. Una oración que **nunca llegó a `t()`** no
 * aparecía en ninguna de las dos direcciones.
 *
 * No era teórico: `MapaTerrenoApp.tsx` estaba declarado traducido con
 * treinta y tres oraciones en castellano adentro —los avisos de cada
 * exportación, los dos carteles de la barra de dibujo, el onboarding entero,
 * los textos de carga, la leyenda del PNG— y los tests decían 100 %. Seis de
 * ellas ya estaban traducidas en el catálogo y nadie las llamaba.
 *
 * Ahora hay una tercera red: ninguna oración de un archivo declarado puede
 * quedarse sin pasar por `t()`, ni escrita como literal —de las dos
 * comillas— ni suelta entre etiquetas JSX. Lo que no pasa por `t()` a
 * propósito se declara una por una, con el motivo.
 *
 * ## Dos cosas que entran y no parecen texto
 *
 * Las **palabras clave de la paleta de comandos** no se leen en pantalla: son
 * lo que alguien tipea para encontrar un comando. Se traducen igual, porque
 * quien busca «relevo» no encuentra «relieve», y en cada idioma pueden ser los
 * sinónimos que convengan.
 *
 * El **texto del candado de las features pagas** (`BENEFICIO_FEATURE`) es,
 * comercialmente, el más importante de la app: es lo que alguien lee justo
 * antes de decidir si paga. Traducir la cuenta y no la venta no tendría
 * sentido.
 *
 * ## Y una que no entra
 *
 * Los **nombres de los objetos dibujados** —«Swale 3», «Espejo de agua 2»— no
 * se traducen: se guardan en el proyecto, salen en el DXF, y uno de ellos se
 * usa como dato para numerar los siguientes. Está explicado en el docblock de
 * `components/MapaTerrenoApp.tsx`.
 */
import { traductor, type Catalogo, type Traductor } from '@arteytierra/i18n/catalogo';
import { DEFAULT_LOCALE, type Locale } from '@arteytierra/i18n/config';
import { pt } from './pt';

export const CATALOGOS: Partial<Record<Locale, Catalogo>> = { pt };

/** La función `t` de una pantalla. Para castellano no toca ningún catálogo. */
export function textos(locale: Locale = DEFAULT_LOCALE): Traductor {
  return traductor(locale, CATALOGOS);
}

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
 *
 * Lo que falta —los paneles de cada análisis, el informe y la guía— sale en
 * castellano por el fallback de `t()`, sin romperse.
 * `tests/unit/estetica/textos.test.ts` exige cobertura del 100 % sobre los
 * archivos declarados: si alguien edita una oración de esas pantallas y no
 * toca el catálogo, el test se pone rojo.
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

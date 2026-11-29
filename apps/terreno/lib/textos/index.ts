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
 * Hoy está traducido el camino de la cuenta: ingreso, registro, recuperar
 * contraseña, bienvenida, cuenta, completar datos, suscripción y canje. Lo
 * que falta —los paneles del mapa, el informe y la guía— sale en castellano
 * por el fallback de `t()`, sin romperse. `tests/unit/estetica/textos.test.ts`
 * exige cobertura del 100 % sobre los archivos ya migrados: si alguien edita
 * una oración de esas pantallas y no toca el catálogo, el test se pone rojo.
 */
import { traductor, type Catalogo, type Traductor } from '@arteytierra/i18n/catalogo';
import { DEFAULT_LOCALE, type Locale } from '@arteytierra/i18n/config';
import { pt } from './pt';

export const CATALOGOS: Partial<Record<Locale, Catalogo>> = { pt };

/** La función `t` de una pantalla. Para castellano no toca ningún catálogo. */
export function textos(locale: Locale = DEFAULT_LOCALE): Traductor {
  return traductor(locale, CATALOGOS);
}

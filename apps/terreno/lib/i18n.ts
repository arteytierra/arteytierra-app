import 'server-only';
import { cache } from 'react';
import { cookies, headers } from 'next/headers';
import {
  DEFAULT_LOCALE,
  elegirLocale,
  localesDeAcceptLanguage,
  type Locale,
} from '@arteytierra/i18n';
import { idiomasHabilitados } from '@/lib/idiomas';
import { getCurrentUser } from '@/lib/auth/session';

/**
 * En qué idioma renderiza acequia.
 *
 * La app está escrita en castellano de punta a punta: `lang="es-AR"` clavado
 * en el layout y 376 llamadas con `'es-AR'` adentro, que la fase 1 del plan de
 * idiomas pasó a `@arteytierra/i18n`. Lo que falta para que hable otro idioma
 * es prosa, no cañería; la cañería es esto.
 *
 * El `locale` del perfil existe en la base desde la migración 0001, con
 * default `'es'`, y hasta ahora nadie lo leía.
 */

/**
 * El idioma de esta request: perfil → cookie → navegador → castellano.
 *
 * **El atajo del principio no es una optimización: es lo que mantiene a la app
 * renderizando estático.** Mientras la interfaz exista en un solo idioma no
 * hay nada que averiguar, y averiguarlo tendría un costo desproporcionado:
 * `cookies()`, `headers()` y `auth.getUser()` en el layout raíz saca de
 * prerenderizado **todas** las páginas de acequia, incluidas las que hoy son
 * estáticas. Es exactamente el error que la fase 0 evitó en el pie del sitio.
 *
 * El orden de prioridad pone el perfil arriba de la cookie a propósito: la
 * cookie la escribe un selector de idioma y vale para el navegador donde se
 * apretó, pero el perfil es lo que la persona eligió para su cuenta y tiene
 * que viajar con ella a cualquier máquina.
 */
export const idiomaDeRenderizado = cache(async (): Promise<Locale> => {
  const habilitados = idiomasHabilitados();
  if (habilitados.length === 1) return DEFAULT_LOCALE;

  const [c, h, user] = await Promise.all([cookies(), headers(), getCurrentUser()]);
  return elegirLocale(
    [
      user?.locale,
      c.get('NEXT_LOCALE')?.value,
      ...localesDeAcceptLanguage(h.get('accept-language')),
    ],
    habilitados,
  );
});

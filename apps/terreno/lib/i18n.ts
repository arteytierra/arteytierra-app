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
 * **Esto no se llama desde el layout raíz, y es deliberado.** `cookies()`,
 * `headers()` y `auth.getUser()` en el layout sacan de prerenderizado
 * **todas** las páginas de acequia, incluidas las seis que hoy son
 * estáticas y se traducen igual. El `lang` del documento lo termina de
 * resolver `components/ScriptIdioma.tsx` en el navegador; esta función la llaman las
 * páginas que **ya eran dinámicas** porque consultan la sesión —ingreso,
 * cuenta, suscripción, el mapa—, así que traducirlas no cuesta ningún
 * renderizado que no se estuviera haciendo igual.
 *
 * Las excepciones son seis: `/auth/nueva-password`, `/guia` desde la 2d-35,
 * las tres legales —`/terminos`, `/privacidad`, `/arrepentimiento`— desde la
 * 2d-36, y `/prediagnostico`. Son estáticas, se tradujeron igual y pasan a
 * dinámicas el día que la bandera se prenda. Mientras esté apagada el atajo de abajo las deja
 * prerenderizadas, así que el costo es futuro y está anotado en el docblock
 * de cada una. La guía y las legales, de servidor puro, no le mandan el catálogo a nadie:
 * la traducción ocurre al construir y al navegador sólo le llega HTML.
 *
 * El atajo de la primera línea sigue valiendo para cuando la bandera está
 * apagada: si no hay más de un idioma habilitado no hay nada que averiguar.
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

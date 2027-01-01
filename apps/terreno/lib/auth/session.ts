import 'server-only';
import { cache } from 'react';
import { redirect } from 'next/navigation';
import { esLocale, type Locale } from '@arteytierra/i18n/config';
import { createSupabaseServerClient } from '@/lib/db/server';
import { rutaInterna } from '@/lib/rutaInterna';
import { MARCA_GUIA_VISTA } from '@/lib/primerosPasos';

export interface SessionUser {
  id: string;
  email: string;
  fullName?: string | null;
  /**
   * El idioma elegido para la cuenta, si es uno de los cuatro.
   *
   * `app.profiles.locale` está en la base desde la migración 0001 con
   * default `'es'` y hasta la fase 1 del plan de idiomas nadie lo leía.
   * Viene de la misma consulta que el nombre, así que no cuesta un viaje
   * más. Un valor que no sea un idioma conocido llega como `null`: ver
   * `lib/i18n.ts`.
   */
  locale: Locale | null;
  /** Ya contestó si conoce la app: la guía no se le abre sola. */
  guiaVista: boolean;
}

export const getCurrentUser = cache(async (): Promise<SessionUser | null> => {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase
    .schema('app').from('profiles')
    .select('full_name, locale')
    .eq('id', user.id)
    .single<{ full_name: string | null; locale: string | null }>();

  return {
    id: user.id,
    email: user.email ?? '',
    fullName: profile?.full_name ?? null,
    locale: esLocale(profile?.locale) ? profile.locale : null,
    guiaVista: user.user_metadata?.[MARCA_GUIA_VISTA] === true,
  };
});

/**
 * Exige sesión. Si no hay, manda a /login y vuelve acá después de entrar.
 *
 * `volverA` se valida igual que cualquier otro `next=`, aunque hoy lo escriba
 * siempre nuestro propio código: si mañana alguien lo arma con un dato de la
 * URL, no se convierte en una puerta de salida del sitio.
 */
export async function requireUser(volverA = '/mapa'): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) {
    redirect(`/login?estado=sesion-vencida&next=${encodeURIComponent(rutaInterna(volverA))}`);
  }
  return user;
}

import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { esLocale } from '@arteytierra/i18n/config';
import { createSupabaseServerClient } from '@/lib/db/server';
import { idiomasHabilitados } from '@/lib/idiomas';
import { decirEnLaRuta, type Decir } from '@/lib/idiomaRuta';

async function no(decir: Decir, status: number) {
  return NextResponse.json({ error: await decirEnLaRuta(decir) }, { status });
}

/**
 * El idioma de la cuenta se guarda en dos lados, y los dos hacen falta.
 *
 * 1. `app.profiles.locale`, que es lo que la persona eligió para su cuenta y
 *    viaja con ella a cualquier máquina. Lo lee `SessionUser` en la misma
 *    consulta que el nombre, así que no cuesta un viaje más a la base.
 * 2. La cookie `NEXT_LOCALE`, que es lo único que puede leer el script que
 *    corrige el `lang` del `<html>` antes de pintar —ver
 *    `components/ScriptIdioma.tsx`—. Sin la cookie el texto saldría traducido
 *    y el atributo seguiría diciendo `es-AR`.
 *
 * La cookie no es `httpOnly` a propósito: tiene que poder leerla ese script.
 * No hay nada sensible en saber en qué idioma lee alguien, y es la misma
 * decisión que toma Next con el nombre `NEXT_LOCALE`.
 */
export async function PATCH(request: Request) {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return no(t => t('Tu sesión venció. Volvé a ingresar.'), 401);
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return no(t => t('Solicitud inválida.'), 400);
  }

  const pedido = (raw as { locale?: unknown })?.locale;
  const locale = typeof pedido === 'string' ? pedido.trim().toLowerCase() : '';

  // Se valida contra los idiomas habilitados, no contra la lista de todos los
  // que existen: un `fr` por acá no puede habilitar una interfaz que no está
  // escrita, por mucho que `Locale` lo acepte como tipo.
  if (!esLocale(locale) || !idiomasHabilitados().includes(locale)) {
    return no(t => t('Ese idioma no está disponible.'), 400);
  }

  const { error } = await supabase
    .schema('app')
    .from('profiles')
    .update({ locale })
    .eq('id', user.id);
  if (error) {
    console.error('[account_locale_update]', error.message);
    return no(t => t('No pudimos guardar el idioma. Probá nuevamente.'), 503);
  }

  const jar = await cookies();
  jar.set('NEXT_LOCALE', locale, {
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
  });

  return NextResponse.json({ ok: true, locale });
}

import { NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/db/server';
import { decirEnLaRuta, type Decir } from '@/lib/idiomaRuta';

async function no(decir: Decir, status: number) {
  return NextResponse.json({ error: await decirEnLaRuta(decir) }, { status });
}

export async function PATCH(request: Request) {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return no(t => t('Tu sesión venció. Volvé a ingresar.'), 401);

  let raw: unknown;
  try { raw = await request.json(); } catch { return no(t => t('Solicitud inválida.'), 400); }

  const pedido = (raw as { fullName?: unknown })?.fullName;
  const fullName = typeof pedido === 'string' ? pedido.trim() : '';
  if (fullName.length < 2 || fullName.length > 120) {
    return no(t => t('Ingresá un nombre de entre 2 y 120 caracteres.'), 400);
  }

  const { error } = await supabase.schema('app').from('profiles').update({ full_name: fullName }).eq('id', user.id);
  if (error) {
    console.error('[account_profile_update]', error.message);
    return no(t => t('No pudimos guardar el nombre. Probá nuevamente.'), 503);
  }
  return NextResponse.json({ ok: true });
}

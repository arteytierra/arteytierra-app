import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth/session';
import { adminClient } from '@/lib/db/admin';
import { limitar } from '@/lib/rateLimit';
import { decirEnLaRuta, type Decir } from '@/lib/idiomaRuta';

export const runtime = 'nodejs';

async function no(decir: Decir, status: number) {
  return NextResponse.json({ ok: false, error: await decirEnLaRuta(decir) }, { status });
}

/** Canjea un código de invitación sobre la cuenta del usuario logueado. */
export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return no(t => t('Iniciá sesión.'), 401);

  // Frena la enumeración de códigos por fuerza bruta (los códigos son de baja
  // entropía). 8 intentos/min por usuario: suficiente para un par de typos.
  if (!limitar(`canjear:${user.id}`, 8, 60_000)) {
    return no(t => t('Demasiados intentos. Esperá un momento y probá de nuevo.'), 429);
  }

  const body = await request.json().catch(() => ({}));
  const codigo = String(body.codigo ?? '').trim();
  if (!codigo) return no(t => t('Ingresá un código.'), 400);

  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data, error } = await (adminClient() as any)
      .schema('terreno')
      .rpc('canjear_codigo', { p_codigo: codigo, p_user: user.id });
    if (error) throw error;
    return NextResponse.json(data);
  } catch (err) {
    console.error('[canjear]', err);
    return no(t => t('No pudimos validar el código.'), 500);
  }
}

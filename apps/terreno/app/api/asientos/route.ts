import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth/session';
import { esTitularDeEstudio } from '@/lib/auth/plan';
import { normalizarMail, normalizarNota } from '@/lib/asientos';
import { invitarAsiento, revocarAsiento } from '@/lib/asientosServidor';

/**
 * Los asientos de Estudio: invitar una cuenta y devolver el asiento.
 *
 * ## Las dos puertas
 *
 * 1. **La sesión.** Sin cuenta no hay nada que administrar.
 * 2. **El plan propio, no el efectivo.** `esTitularDeEstudio` mira
 *    `getPlanPropio`: una cuenta que entró POR un asiento tiene Estudio y, si
 *    la puerta mirara el plan efectivo, podría invitar a su vez. Cinco
 *    asientos serían veinticinco, pagando uno.
 *
 * El tope de cuatro y la unicidad del mail los aplica la base
 * (`terreno.limite_asientos()` y el índice único parcial de la migración
 * 0069), no este archivo: acá el chequeo sería una carrera entre dos pestañas.
 * Lo que sí hace este archivo es normalizar el mail antes del INSERT, porque
 * la base lo exige normalizado en vez de arreglarlo sola.
 */

export const runtime = 'nodejs';

async function titular(): Promise<{ id: string } | NextResponse> {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Tu sesión venció. Volvé a ingresar.' }, { status: 401 });
  }
  if (!(await esTitularDeEstudio(user.id))) {
    return NextResponse.json(
      { error: 'Los asientos los incluye el plan Estudio.' },
      { status: 403 },
    );
  }
  return { id: user.id };
}

export async function POST(request: Request) {
  const quien = await titular();
  if (quien instanceof NextResponse) return quien;

  let crudo: unknown;
  try { crudo = await request.json(); } catch {
    return NextResponse.json({ error: 'Solicitud inválida.' }, { status: 400 });
  }
  const cuerpo = (crudo ?? {}) as { email?: unknown; nota?: unknown };

  const email = normalizarMail(cuerpo.email);
  if (!email) {
    return NextResponse.json(
      { error: 'Escribí un mail válido, con arroba y dominio.' },
      { status: 400 },
    );
  }

  const resultado = await invitarAsiento(quien.id, email, normalizarNota(cuerpo.nota));
  if (!resultado.ok) {
    // 409 y no 400: lo que falla acá no es la forma del pedido sino el estado
    // —el tope lleno, el mail ya invitado, el plan vencido—, y la pantalla lo
    // muestra tal cual porque los mensajes vienen escritos para leerse.
    return NextResponse.json({ error: resultado.error }, { status: 409 });
  }
  return NextResponse.json({ ok: true, asiento: resultado.asiento });
}

export async function DELETE(request: Request) {
  const quien = await titular();
  if (quien instanceof NextResponse) return quien;

  let crudo: unknown;
  try { crudo = await request.json(); } catch {
    return NextResponse.json({ error: 'Solicitud inválida.' }, { status: 400 });
  }
  const id = (crudo as { id?: unknown })?.id;
  if (typeof id !== 'string' || !id) {
    return NextResponse.json({ error: 'Falta el asiento.' }, { status: 400 });
  }

  const resultado = await revocarAsiento(quien.id, id);
  if (!resultado.ok) {
    return NextResponse.json({ error: resultado.error ?? 'No se pudo revocar.' }, { status: 409 });
  }
  return NextResponse.json({ ok: true });
}

import 'server-only';
import { createClient } from '@supabase/supabase-js';
import { createSupabaseServerClient } from '@/lib/db/server';
import { PLANES, type Plan } from '@/lib/entitlements';
import type { Asiento } from '@/lib/asientos';

/**
 * Los asientos de Estudio del lado del servidor.
 *
 * Todo lo que pasa por acá usa el cliente de la cookie de sesión y no el de
 * service-role, así que la política de `terreno.asientos` es la que decide
 * quién ve y escribe qué. La única excepción es `planPorAsientoServiceRole`,
 * que existe para el informe público, donde no hay sesión del dueño.
 *
 * Los mensajes de error que vuelven de la base ya están escritos para que los
 * lea una persona: el trigger `terreno.limite_asientos()` los redacta en
 * castellano con el prefijo de la regla que falló. Acá se traducen los dos
 * errores que no vienen de un RAISE propio —el del índice único y el del
 * CHECK del mail— y el resto se pasa tal cual.
 */

const COLUMNAS = 'id, email, nota, invitado_el, revocado_el';

function aAsiento(r: Record<string, unknown>): Asiento {
  return {
    id: String(r['id'] ?? ''),
    email: String(r['email'] ?? ''),
    nota: (r['nota'] as string | null) ?? null,
    invitadoEl: String(r['invitado_el'] ?? ''),
    revocadoEl: (r['revocado_el'] as string | null) ?? null,
  };
}

/** Los asientos vigentes que invitó esta cuenta, del más nuevo al más viejo.
 *
 *  Se filtra por `titular_id` además de la RLS porque la política también deja
 *  ver el asiento propio —el que alguien recibió— y la pantalla del titular
 *  mezclaría los dos. */
export async function leerMisAsientos(userId: string): Promise<Asiento[]> {
  if (!userId) return [];
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .schema('terreno').from('asientos')
    .select(COLUMNAS)
    .eq('titular_id', userId)
    .is('revocado_el', null)
    .order('invitado_el', { ascending: false });
  if (error || !data) return [];
  return (data as Record<string, unknown>[]).map(aAsiento);
}

/** El asiento que recibió esta cuenta, si lo hay.
 *
 *  No trae quién es el titular: la fila guarda su `user_id` y resolverlo a un
 *  mail obligaría a leer `auth.users` de otra persona. Alcanza con que la
 *  pantalla pueda decir de dónde sale el plan; de quién fue la invitación, la
 *  persona ya se enteró cuando se la hicieron. */
export async function leerMiAsiento(email: string): Promise<Asiento | null> {
  const mail = email.trim().toLowerCase();
  if (!mail) return null;
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .schema('terreno').from('asientos')
    .select(COLUMNAS)
    .eq('email', mail)
    .is('revocado_el', null)
    .maybeSingle();
  if (error || !data) return null;
  return aAsiento(data as Record<string, unknown>);
}

export type ResultadoAsiento = { ok: true; asiento: Asiento } | { ok: false; error: string };

/** Invita una cuenta. El mail ya tiene que venir normalizado. */
export async function invitarAsiento(
  userId: string, email: string, nota: string | null,
): Promise<ResultadoAsiento> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .schema('terreno').from('asientos')
    .insert({ titular_id: userId, email, nota })
    .select(COLUMNAS)
    .maybeSingle();

  if (error) {
    // 23505: el índice único parcial sobre el mail vigente. Puede ser un
    // asiento propio repetido o uno de otro estudio, y no se distingue a
    // propósito: decir «esa persona ya tiene un asiento en otro estudio»
    // contaría algo de un tercero.
    if (error.code === '23505') {
      return { ok: false, error: 'Ese mail ya tiene un asiento. Revisá la lista de abajo.' };
    }
    // 23514: el CHECK del mail. No debería llegar —la API normaliza antes—
    // pero si llega, el mensaje de Postgres nombra la constraint y no sirve.
    if (error.code === '23514') {
      return { ok: false, error: 'Ese mail no parece válido. Revisalo y probá de nuevo.' };
    }
    return { ok: false, error: error.message || 'No se pudo invitar.' };
  }
  if (!data) return { ok: false, error: 'No se pudo invitar.' };
  return { ok: true, asiento: aAsiento(data as Record<string, unknown>) };
}

/** Devuelve el asiento al plan: la cuenta invitada vuelve a su propio plan.
 *
 *  No borra la fila. Un asiento es parte de lo que se cobró, y saber que una
 *  cuenta estuvo adentro tres meses importa si mañana alguien reclama. */
export async function revocarAsiento(userId: string, id: string): Promise<{ ok: boolean; error?: string }> {
  if (!id) return { ok: false, error: 'Falta el asiento.' };
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .schema('terreno').from('asientos')
    .update({ revocado_el: new Date().toISOString() })
    .eq('id', id)
    .eq('titular_id', userId)
    .is('revocado_el', null)
    .select('id')
    .maybeSingle();
  if (error) return { ok: false, error: error.message || 'No se pudo revocar.' };
  // Sin fila: o no existe, o es de otra persona, o ya estaba revocado. Las
  // tres se contestan igual para no confirmar cuál fue.
  if (!data) return { ok: false, error: 'Ese asiento no está vigente.' };
  return { ok: true };
}

function esPlan(valor: unknown): valor is Plan {
  return typeof valor === 'string' && (PLANES as readonly string[]).includes(valor);
}

/** El plan que me da un asiento, o `null`.
 *
 *  Pasa por la RPC `terreno.mi_plan_por_asiento()` y no por una consulta,
 *  porque para saberlo hay que leer la suscripción del titular y la RLS de
 *  `terreno.suscripciones` sólo deja ver la propia —como corresponde—. La RPC
 *  no recibe parámetros: pregunta por `auth.uid()` y por nadie más. */
export async function miPlanPorAsiento(): Promise<Plan | null> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.schema('terreno').rpc('mi_plan_por_asiento');
  if (error) return null;
  return esPlan(data) ? data : null;
}

// Limpia BOM/comillas del env (ver lib/db/cache.ts).
function limpiarEnv(v: string | undefined): string {
  return (v ?? '').replace(/[\uFEFF\u200B]/g, '').replace(/^["']|["']$/g, '').trim();
}

/** Lo mismo, con service-role y por id, para el informe público.
 *
 *  `/informe/[token]` decide la marca de agua con el plan de quien creó el
 *  proyecto, y ahí no hay sesión del dueño: sin esto, el informe de alguien
 *  que entra por un asiento de Estudio saldría con la marca de Semilla. */
export async function planPorAsientoServiceRole(userId: string): Promise<Plan | null> {
  const url = limpiarEnv(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const key = limpiarEnv(process.env.SUPABASE_SERVICE_ROLE_KEY);
  if (!userId || !url || !key) return null;
  try {
    const svc = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data, error } = await svc.schema('terreno').rpc('plan_por_asiento', { p_user_id: userId });
    if (error) return null;
    return esPlan(data) ? data : null;
  } catch {
    return null;
  }
}

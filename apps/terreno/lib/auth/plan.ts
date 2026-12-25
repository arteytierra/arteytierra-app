import 'server-only';
import { cache } from 'react';
import { createClient } from '@supabase/supabase-js';
import { createSupabaseServerClient } from '@/lib/db/server';
import { acequiaMejorPlan } from '@arteytierra/config/acequia';
import { PLANES, type Plan } from '@/lib/entitlements';
import { getCurrentUser } from '@/lib/auth/session';
import { miPlanPorAsiento, planPorAsientoServiceRole } from '@/lib/asientosServidor';
import type { SuscripcionActual } from '@/lib/suscripcionEstado';

/**
 * Columnas que necesita `planEfectivo`. Se pedían con o sin `trial_end` según
 * `ACEQUIA_TRIAL_ENABLED`, de cuando la columna todavía no existía. Existe desde
 * la migración 0051, y la bandera en falso hacía que una prueba vigente se leyera
 * como Semilla: la persona entraba en la prueba y la app le mostraba el plan
 * gratis. La bandera decide si se ofrece una prueba, no si se la ve.
 */
const COLUMNAS_PLAN = 'plan, estado, vigente_hasta, trial_end';

function planEfectivo(data: Record<string, unknown> | null): Plan {
  if (!data) return 'semilla';
  const estado = data['estado'];
  if (estado === 'prueba') {
    const trialEnd = data['trial_end'];
    if (!trialEnd || new Date(trialEnd as string).getTime() <= Date.now()) return 'semilla';
  } else if (estado === 'activa') {
    const hasta = data['vigente_hasta'];
    if (hasta && new Date(hasta as string).getTime() < Date.now()) return 'semilla';
  } else {
    return 'semilla';
  }
  const plan = data['plan'];
  return typeof plan === 'string' && (PLANES as readonly string[]).includes(plan)
    ? (plan as Plan) : 'semilla';
}

// Limpia BOM/comillas del env (ver lib/db/cache.ts).
function limpiarEnv(v: string | undefined): string {
  return (v ?? '').replace(/[﻿​]/g, '').replace(/^["']|["']$/g, '').trim();
}

/**
 * Plan de un usuario leído con service-role (bypassa RLS). Se usa donde no hay
 * sesión del dueño, p.ej. el informe público `/informe/[token]`, para decidir
 * la marca de agua según el plan de quien creó el proyecto.
 */
export async function getPlanServiceRole(userId: string): Promise<Plan> {
  const url = limpiarEnv(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const key = limpiarEnv(process.env.SUPABASE_SERVICE_ROLE_KEY);
  if (!userId || !url || !key) return 'semilla';
  try {
    const svc = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data } = await (svc as unknown as {
      schema: (s: string) => { from: (t: string) => { select: (c: string) => {
        eq: (k: string, v: string) => { maybeSingle: () => Promise<{ data: Record<string, unknown> | null }> };
      } } };
    })
      .schema('terreno').from('suscripciones')
      .select(COLUMNAS_PLAN)
      .eq('user_id', userId)
      .maybeSingle();
    const propio = planEfectivo(data);
    // Un asiento de Estudio tambien da plan, y aca es donde importa: el
    // informe publico decide la marca de agua con el plan de quien creo el
    // proyecto. Sin esto, el informe de una cuenta invitada saldria con la
    // marca de Semilla aunque el Estudio este pago.
    if (propio === 'estudio') return propio;
    return acequiaMejorPlan(propio, await planPorAsientoServiceRole(userId)) ?? 'semilla';
  } catch {
    return 'semilla';
  }
}

/**
 * Plan efectivo de un usuario, leído server-side desde `terreno.suscripciones`.
 * Fuente de verdad de los entitlements: NUNCA confiar sólo en el cliente.
 *
 * Sin fila, estado no-activo o vencida ⇒ 'semilla' (el default seguro).
 * Cacheado por request (como getCurrentUser) para no repetir la consulta.
 */
export const getPlan = cache(async (userId: string): Promise<Plan> => {
  const propio = await getPlanPropio(userId);
  // Estudio ya es el plan mas alto: no hay asiento que lo mejore y preguntar
  // seria un viaje a la base por cada request de quien mas la usa.
  if (propio === 'estudio') return propio;

  // El asiento se resuelve con `auth.uid()` del lado de la base, asi que solo
  // vale cuando el que pregunta es el de la sesion. Fuera de la sesion esta
  // `getPlanServiceRole`, que lo resuelve por id.
  const sesion = await getCurrentUser();
  if (sesion?.id !== userId) return propio;

  return acequiaMejorPlan(propio, await miPlanPorAsiento()) ?? 'semilla';
});

/**
 * El plan que paga esta cuenta, sin contar un asiento recibido.
 *
 * Es lo que `getPlan` devolvia hasta que existieron los asientos. Sigue
 * haciendo falta por separado para dos cosas: `getPlan` lo usa como base de la
 * comparacion, y `esTitularDeEstudio` lo necesita porque **administrar los
 * asientos es facultad del titular y no del plan**. Si mirara el plan
 * efectivo, una cuenta invitada —que tiene Estudio— podria invitar a su vez, y
 * cinco asientos serian veinticinco.
 */
export const getPlanPropio = cache(async (userId: string): Promise<Plan> => {
  if (!userId) return 'semilla';
  const supabase = await createSupabaseServerClient();

  const { data } = await (supabase as unknown as {
    schema: (s: string) => {
      from: (t: string) => {
        select: (c: string) => {
          eq: (k: string, v: string) => {
            maybeSingle: () => Promise<{ data: Record<string, unknown> | null }>;
          };
        };
      };
    };
  })
    .schema('terreno')
    .from('suscripciones')
    .select(COLUMNAS_PLAN)
    .eq('user_id', userId)
    .maybeSingle();

  return planEfectivo(data);
});

/** Esta cuenta administra los asientos de un Estudio: los suyos, no los de
 *  nadie mas. Se mide contra el plan PROPIO a proposito; ver `getPlanPropio`. */
export async function esTitularDeEstudio(userId: string): Promise<boolean> {
  return (await getPlanPropio(userId)) === 'estudio';
}

/**
 * Cuenta interna de Arte y Tierra: plan sin vencimiento y sin tope de proyectos.
 *
 * Es `suscripciones.fundador`, que existe desde la 0041 y hasta la 0063 no la leía
 * nadie. Sirve como permiso porque la RLS de la tabla sólo deja SELECT de la fila
 * propia y reserva la escritura a service_role: nadie se la puede poner a sí
 * mismo. Se exige además `provider = 'manual'` para que un alta venida de un
 * webhook de pago no quede sin tope ni por un error de mapeo.
 *
 * Espejo de `terreno.limite_proyectos()` (migración 0063), que es la que enforcea
 * de verdad; esto sólo evita que el cliente corte antes con un cartel de tope.
 */
export const esCuentaInterna = cache(async (userId: string): Promise<boolean> => {
  if (!userId) return false;
  const supabase = await createSupabaseServerClient();
  const { data } = await (supabase as unknown as {
    schema: (s: string) => { from: (t: string) => { select: (c: string) => {
      eq: (k: string, v: string) => { maybeSingle: () => Promise<{ data: Record<string, unknown> | null }> };
    } } };
  })
    .schema('terreno').from('suscripciones')
    .select('fundador, provider, estado, vigente_hasta')
    .eq('user_id', userId)
    .maybeSingle();

  if (!data) return false;
  if (data['fundador'] !== true) return false;
  if (data['provider'] !== 'manual') return false;
  if (data['estado'] !== 'activa') return false;
  const hasta = data['vigente_hasta'];
  return !hasta || new Date(hasta as string).getTime() > Date.now();
});

export type { SuscripcionActual } from '@/lib/suscripcionEstado';

/**
 * La suscripción tal cual está en la base, para mostrarla en "Mi cuenta".
 * Devuelve null si la persona nunca contrató nada (plan Semilla).
 */
export async function leerSuscripcionActual(userId: string): Promise<SuscripcionActual | null> {
  if (!userId) return null;
  const supabase = await createSupabaseServerClient();
  const { data } = await (supabase as unknown as {
    schema: (s: string) => { from: (t: string) => { select: (c: string) => {
      eq: (k: string, v: string) => { maybeSingle: () => Promise<{ data: Record<string, unknown> | null }> };
    } } };
  })
    .schema('terreno').from('suscripciones')
    .select('plan, estado, periodo, provider, vigente_hasta, trial_end, cancel_at_period_end')
    .eq('user_id', userId)
    .maybeSingle();

  if (!data) return null;
  return {
    plan: String(data['plan'] ?? 'semilla'),
    estado: String(data['estado'] ?? ''),
    periodo: (data['periodo'] as string | null) ?? null,
    provider: (data['provider'] as string | null) ?? null,
    vigenteHasta: (data['vigente_hasta'] as string | null) ?? null,
    finDePrueba: (data['trial_end'] as string | null) ?? null,
    seDaDeBajaAlFinal: Boolean(data['cancel_at_period_end']),
  };
}

/** Plan del usuario actual (o 'semilla' si no hay sesión). */
export async function getPlanActual(): Promise<Plan> {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  return user ? getPlan(user.id) : 'semilla';
}

import 'server-only';
import { ACEQUIA_PLANS, ACEQUIA_PREGUNTAS_MES, type AcequiaPlanId } from '@arteytierra/config/acequia';
import { getPlan } from '@/lib/auth/plan';
import { adminClient } from '@/lib/db/admin';
import type { Decir } from '@/lib/idiomaRuta';

/**
 * El tope mensual de preguntas, que comparten el asistente del agua y la guía.
 *
 * La pregunta se cuenta antes de ir al modelo y se devuelve si no hubo
 * respuesta: contarla después dejaría pasar de más a varios pedidos juntos.
 *
 * Si la base contesta mal, no se pregunta: el tope existe para acotar un gasto.
 * La única excepción es que la función todavía no exista —la 0076 sin aplicar—,
 * y ahí todo sigue como antes de que hubiera tope.
 */
export type Cupo =
  | { ok: true; devolver: () => Promise<void> }
  | { ok: false; status: number; decir: Decir };

/** PostgREST no encontró la función, o Postgres no la tiene. */
const SIN_MIGRACION = new Set(['PGRST202', '42883']);

/** El plan siguiente que trae más preguntas, o null si ya está en el tope más alto. */
export function planConMasPreguntas(plan: AcequiaPlanId): AcequiaPlanId | null {
  const planes = Object.keys(ACEQUIA_PLANS) as AcequiaPlanId[];
  return planes.find(p => ACEQUIA_PREGUNTAS_MES[p] > ACEQUIA_PREGUNTAS_MES[plan]) ?? null;
}

export async function tomarPregunta(userId: string): Promise<Cupo> {
  const plan = await getPlan(userId);
  const tope = ACEQUIA_PREGUNTAS_MES[plan];
  const terreno = adminClient().schema('terreno');

  const { data, error } = await terreno.rpc('contar_pregunta', { p_user_id: userId, p_tope: tope });
  if (error) {
    if (SIN_MIGRACION.has(error.code)) {
      console.warn('[asistente] migracion_0076_sin_aplicar', error.code);
      return { ok: true, devolver: async () => {} };
    }
    console.error('[asistente] no se pudo contar la pregunta', error.code);
    return { ok: false, status: 502, decir: t => t('No se pudo responder ahora. Probá de nuevo en un rato.') };
  }

  if (data !== true) {
    const mejor = planConMasPreguntas(plan);
    return {
      ok: false,
      status: 429,
      decir: mejor
        ? t => t('Ya hiciste las {tope} preguntas de este mes, entre el asistente y la guía. Se renuevan el día 1; con {plan} son {mas} por mes.', {
            tope, plan: ACEQUIA_PLANS[mejor].name, mas: ACEQUIA_PREGUNTAS_MES[mejor],
          })
        : t => t('Ya hiciste las {tope} preguntas de este mes, entre el asistente y la guía. Se renuevan el día 1.', { tope }),
    };
  }

  return {
    ok: true,
    devolver: async () => {
      const { error: falla } = await terreno.rpc('devolver_pregunta', { p_user_id: userId });
      if (falla) console.error('[asistente] no se pudo devolver la pregunta', falla.code);
    },
  };
}

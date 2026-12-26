import 'server-only';
import {
  RUTA_AVISOS,
  type PredioRevisado,
  type RespuestaDeAvisos,
} from '@arteytierra/config/avisos-lluvia';
import { CABECERA_FIRMA, firmarPedido } from '@arteytierra/config/firma-interna';
import { COOKIE_PORTON, limpio } from '@arteytierra/config/porton';
import type { createSupabaseAdminClient } from '@/lib/db/admin';
import { sendTransactional } from '@/lib/email';
import { ACEQUIA_APP_URL } from './app-url';
import { destinatario } from './notificaciones-suscripcion';

/**
 * Los correos que acequia manda antes de una tormenta.
 *
 * Qué lluvia amerita un aviso lo decide acequia
 * (`apps/terreno/lib/avisosCorreo.ts`); acá se le pregunta, se manda y se anota.
 * Está de este lado porque acá viven los horarios y el correo.
 *
 * Se anota después de mandar: si el correo no salió, el predio queda sin revisar
 * y mañana se intenta de nuevo. Y si algo quedó sin cubrir la tarea termina en
 * error aunque el resto haya salido bien: un aviso que no llega no lo reclama
 * nadie, porque nadie sabe que tenía que llegar.
 */

export const PAGINA_BAJA = '/preferencias/avisos-de-lluvia';

type Admin = ReturnType<typeof createSupabaseAdminClient>;
type Habilitada = Extract<RespuestaDeAvisos, { habilitado: true }>;

/** El esquema `terreno` no está en los tipos generados de la web. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const esquema = (admin: Admin) => (admin as any).schema('terreno');

async function preguntar(): Promise<RespuestaDeAvisos> {
  const firma = await firmarPedido(RUTA_AVISOS, process.env.SUPABASE_SERVICE_ROLE_KEY);
  if (!firma) throw new Error('Falta SUPABASE_SERVICE_ROLE_KEY para firmar el pedido');

  const res = await fetch(`${ACEQUIA_APP_URL}${RUTA_AVISOS}`, {
    headers: {
      [CABECERA_FIRMA]: firma,
      Cookie: `${COOKIE_PORTON}=${limpio(process.env.PORTON_LLAVE)}`,
    },
    cache: 'no-store',
    // Una redirección se llevaría la firma y la llave a otro lado.
    redirect: 'error',
    signal: AbortSignal.timeout(70_000),
  });
  if (res.status === 404) {
    throw new Error('acequia contestó 404: es el portón. ¿PORTON_LLAVE es la misma en los dos proyectos?');
  }
  if (!res.ok) throw new Error(`acequia contestó ${res.status}: ${(await res.text()).slice(0, 200)}`);
  return (await res.json()) as RespuestaDeAvisos;
}

async function mandar(
  userId: string, predios: PredioRevisado[], r: Habilitada,
): Promise<'sent' | 'suppressed' | 'failed'> {
  const d = await destinatario(userId);
  if (!d) return 'failed';
  const { status } = await sendTransactional({
    to: d.email,
    userId,
    template: 'terreno-aviso-lluvia',
    vars: {
      predios: predios.map((p) => ({
        nombre: p.nombre,
        avisos: p.avisos.map(({ dia, aviso }) => ({ dia, aviso })),
      })),
      mirar: r.mirar,
      atribucion: r.atribucion,
      url: `${ACEQUIA_APP_URL}/bitacora`,
    },
    baja: PAGINA_BAJA,
  });
  return status;
}

export async function correrAvisosDeLluvia(admin: Admin): Promise<Record<string, unknown>> {
  const r = await preguntar();
  if (!r.habilitado) return { habilitado: false };

  const terreno = esquema(admin);
  const cuenta = { predios: r.predios.length, correos: 0, fallidos: 0, bajas: 0 };
  const revisados: string[] = [];

  const porPersona = new Map<string, PredioRevisado[]>();
  for (const p of r.predios) {
    if (p.estado !== 'revisado') continue;
    porPersona.set(p.user_id, [...(porPersona.get(p.user_id) ?? []), p]);
  }

  for (const [userId, predios] of porPersona) {
    const ids = predios.map((p) => p.proyecto_id);
    const conAviso = predios.filter((p) => p.avisos.length > 0);
    try {
      if (conAviso.length > 0) {
        const estado = await mandar(userId, conAviso, r);
        if (estado === 'failed') { cuenta.fallidos++; continue; }
        if (estado === 'suppressed') {
          // Ese correo rebota o pidió que no le escriban más: dejarlos prendidos
          // sería decirle que está cubierto.
          const { error } = await terreno.from('avisos_correo').delete().in('proyecto_id', ids);
          if (error) throw error;
          cuenta.bajas++;
          continue;
        }
        cuenta.correos++;
        const { error } = await terreno.from('avisos_correo_enviados').upsert(
          conAviso.flatMap((p) => p.avisos.map((a) => ({
            proyecto_id: p.proyecto_id, fecha: a.fecha, clase: a.clase,
          }))),
        );
        if (error) throw error;
      }
      revisados.push(...ids);
    } catch (err) {
      console.error('[avisos-lluvia]', userId, err);
      cuenta.fallidos++;
    }
  }

  if (revisados.length > 0) {
    const { error } = await terreno.from('avisos_correo')
      .update({ revisado_en: new Date().toISOString() })
      .in('proyecto_id', revisados);
    if (error) throw new Error(`no se pudo anotar la revisión: ${error.message}`);
  }

  const sinPronostico = r.predios.filter((p) => p.estado === 'sin_pronostico').length;
  const resumen = {
    ...cuenta,
    sinPronostico,
    mudados: r.predios.filter((p) => p.estado === 'mudado').length,
    quedan: r.quedan,
  };
  if (cuenta.fallidos + sinPronostico + r.quedan > 0) {
    throw new Error(`quedaron predios sin cubrir: ${JSON.stringify(resumen)}`);
  }
  return resumen;
}

/** Cuántos predios de una persona tienen los avisos prendidos. */
export async function contarAvisosDeLluvia(admin: Admin, userId: string): Promise<number> {
  const { count, error } = await esquema(admin).from('avisos_correo')
    .select('proyecto_id, proyectos!inner(user_id)', { count: 'exact', head: true })
    .eq('proyectos.user_id', userId);
  if (error) throw new Error(error.message);
  return count ?? 0;
}

/** Los apaga todos. Prenderlos de nuevo se hace desde la bitácora. */
export async function apagarAvisosDeLluvia(admin: Admin, userId: string): Promise<void> {
  const terreno = esquema(admin);
  const { data, error } = await terreno.from('proyectos').select('id').eq('user_id', userId);
  if (error) throw new Error(error.message);
  const ids = (data as Array<{ id: string }>).map((p) => p.id);
  const borrado = await terreno.from('avisos_correo').delete().in('proyecto_id', ids);
  if (borrado.error) throw new Error(borrado.error.message);
}

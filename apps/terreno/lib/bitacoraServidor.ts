import 'server-only';
import { ACEQUIA_BITACORA_SEMILLA } from '@arteytierra/config/acequia';
import { getPlan } from '@/lib/auth/plan';
import { createSupabaseServerClient } from '@/lib/db/server';
import {
  aEntrada, puntoDelPredio, type EntradaBitacora, type ProyectoDeBitacora, type UsoDeBitacora,
} from '@/lib/bitacora';
import { puntosAVer } from '@/lib/irAVer';

/**
 * La bitácora leída desde el servidor, con la sesión de quien pregunta.
 *
 * Dos usos: la pantalla `/bitacora`, que necesita la lista de predios antes de
 * dibujar nada, y el asistente del agua, que lee las entradas para poder
 * contestar sobre lo que pasó en el campo.
 *
 * Usa el cliente de servidor —el de la cookie de sesión— y no el de
 * service-role: así la política de `terreno.bitacora` sigue siendo la que
 * decide, y una entrada de otra persona no puede llegar por un `proyectoId`
 * mandado a mano en el cuerpo de la request.
 */

const COLUMNAS =
  'id, proyecto_id, fecha, lat, lng, categoria, nota, medicion_valor, medicion_unidad, fotos, created_at, updated_at';

/** Los predios de quien entró, con un punto para posar el primer pin. */
export async function leerProyectosDeBitacora(): Promise<ProyectoDeBitacora[]> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .schema('terreno').from('proyectos')
    .select('id, nombre, mojones')
    .order('updated_at', { ascending: false });
  if (error || !data) return [];

  // Aparte a propósito: si los pines no se pueden leer, la bitácora abre igual.
  const { data: conPines } = await supabase
    .schema('terreno').from('proyectos')
    .select('id, pines:metadatos->pines')
    .not('metadatos->pines', 'is', null);
  const pines = new Map(((conPines ?? []) as Record<string, unknown>[]).map(r => [String(r['id']), r['pines']]));

  return (data as Record<string, unknown>[]).map(r => {
    const punto = puntoDelPredio(r['mojones']);
    return {
      id: String(r['id'] ?? ''),
      nombre: String(r['nombre'] ?? 'Sin nombre'),
      lat: punto?.lat ?? null,
      lng: punto?.lng ?? null,
      aVer: puntosAVer(pines.get(String(r['id']))),
    };
  });
}

/**
 * Cuántas anotaciones lleva una cuenta Semilla, sumando sus predios, o `null`
 * si su plan no tiene tope.
 *
 * Es para avisar antes de que alguien escriba; el que decide es el trigger de
 * la base. Por eso, si no se puede contar, también es `null` y se deja intentar.
 */
export async function usoDeBitacora(userId: string): Promise<UsoDeBitacora | null> {
  if (await getPlan(userId) !== 'semilla') return null;
  const supabase = await createSupabaseServerClient();
  // La política sólo deja ver las propias, así que no hace falta filtrar.
  const { count, error } = await supabase
    .schema('terreno').from('bitacora')
    .select('id', { count: 'exact', head: true });
  if (error || count === null) return null;
  return { hechas: count, tope: ACEQUIA_BITACORA_SEMILLA };
}

/**
 * Las últimas entradas de un proyecto, de la más nueva a la más vieja.
 *
 * El tope lo pone quien llama. Para el asistente es bajo a propósito: cada
 * entrada entra entera en el prompt y una bitácora de dos años de trabajo
 * costaría más que la pregunta.
 */
export async function leerBitacoraDelProyecto(
  proyectoId: string,
  limite: number,
): Promise<EntradaBitacora[] | null> {
  if (!proyectoId) return [];
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .schema('terreno').from('bitacora')
    .select(COLUMNAS)
    .eq('proyecto_id', proyectoId)
    .order('fecha', { ascending: false })
    .order('created_at', { ascending: false })
    .limit(limite);
  // `null` cuando no se pudo leer, y no una lista vacía: son dos cosas
  // distintas y el asistente las dice distinto. «No hay entradas» es una
  // afirmación sobre el predio; «no se pudo leer la bitácora» es una sobre la
  // app, y confundirlas es decirle a alguien que no anotó nada cuando anotó.
  if (error || !data) return null;
  return (data as Record<string, unknown>[]).map(aEntrada);
}

import 'server-only';
import { createSupabaseServerClient } from '@/lib/db/server';
import { aEntrada, type EntradaBitacora, type ProyectoDeBitacora } from '@/lib/bitacora';
import type { Mojon } from '@/lib/types';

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

/**
 * Los predios de quien entró, con un punto para posar el primer pin.
 *
 * El punto es el promedio de los mojones. No es el centroide del polígono —el
 * promedio de los vértices se corre hacia el lado donde hay más vértices— y por
 * eso no se usa para calcular nada: sólo rellena el formulario para que nadie
 * tenga que escribir dos coordenadas a mano.
 */
export async function leerProyectosDeBitacora(): Promise<ProyectoDeBitacora[]> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .schema('terreno').from('proyectos')
    .select('id, nombre, mojones')
    .order('updated_at', { ascending: false });
  if (error || !data) return [];

  return (data as Record<string, unknown>[]).map(r => {
    const mojones = Array.isArray(r['mojones']) ? (r['mojones'] as Mojon[]) : [];
    const n = mojones.length;
    return {
      id: String(r['id'] ?? ''),
      nombre: String(r['nombre'] ?? 'Sin nombre'),
      lat: n ? mojones.reduce((s, m) => s + m.lat, 0) / n : null,
      lng: n ? mojones.reduce((s, m) => s + m.lng, 0) / n : null,
    };
  });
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

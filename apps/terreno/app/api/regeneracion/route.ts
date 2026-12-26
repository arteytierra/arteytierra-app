import { createSupabaseServerClient } from '@/lib/db/server';
import { FORMAS_ELEMENTO, leerLista } from '@/lib/informeMetadatos';
import { datosDelProyecto } from '@/lib/regeneracionProyecto';
import type { Mojon } from '@/lib/types';
import { decirEnLaRuta, type Decir } from '@/lib/idiomaRuta';

/**
 * Los números de un proyecto que lee el indicador de regeneración hídrica.
 *
 * No llama a ningún servicio de afuera ni calcula nada nuevo: abre el proyecto,
 * saca de `metadatos` lo que hace falta y lo devuelve en unos cientos de bytes.
 * El porqué está en `lib/regeneracionProyecto.ts`.
 *
 * Lee con la sesión de quien pregunta, así que la que decide es la política de
 * `terreno.proyectos`: un proyecto ajeno contesta lo mismo que uno que no existe.
 */

// Lleva datos de una cuenta: no lo puede guardar nadie en el camino.
const HDRS = { 'Cache-Control': 'private, no-store' };

const err = async (decir: Decir, status: number): Promise<Response> =>
  Response.json({ error: await decirEnLaRuta(decir) }, { status, headers: HDRS });

export async function GET(req: Request) {
  const proyecto = (new URL(req.url).searchParams.get('proyecto') ?? '').trim();
  if (!/^[0-9a-f-]{36}$/i.test(proyecto)) return err(t => t('Falta el proyecto.'), 400);

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .schema('terreno').from('proyectos')
    .select('mojones, metadatos')
    .eq('id', proyecto)
    .maybeSingle();
  if (error || !data) return err(t => t('No se encontró el proyecto.'), 404);

  const fila = data as { mojones: unknown; metadatos: unknown };
  const meta = fila.metadatos && typeof fila.metadatos === 'object'
    ? (fila.metadatos as Record<string, unknown>) : {};
  const mojones = leerLista<Mojon>(fila.mojones ?? [], FORMAS_ELEMENTO.mojon) ?? [];
  return Response.json(datosDelProyecto(mojones, meta), { headers: HDRS });
}

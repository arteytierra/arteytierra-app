import 'server-only';
import { createSupabaseServerClient } from '@/lib/db/server';
import { createSupabaseAdminClient } from '@/lib/db/admin';
import { captureError } from '@/lib/observability/capture';
import { buscarEnElSitio, normalizar } from './sitio';
import {
  SEARCH_KINDS,
  emptySearchGroups,
  type SearchGroups,
  type SearchHit,
  type SearchKind,
} from './tipos';

export type { SearchGroups, SearchHit, SearchKind } from './tipos';

/**
 * Búsqueda del sitio. Junta dos fuentes:
 *
 * - `buscarEnElSitio`: formaciones, obras y páginas, que viven en el código.
 * - la RPC `app.global_search`: productos activos, artículos publicados y los
 *   temas del foro de los cursos donde la persona está inscripta.
 *
 * Si la base falla, la primera igual contesta. Antes el error se escribía en la
 * consola y la pantalla decía «No encontramos resultados», que es lo mismo que
 * se ve cuando de verdad no hay nada: así estuvo rota meses sin que se notara.
 */

const MAX = 12;

function normalize(q: string) {
  return q.trim().slice(0, 80);
}

/** La base devuelve el tipo del producto en inglés; en pantalla va su nombre. */
const ETIQUETA_DE_TIPO: Record<string, string> = {
  course: 'Curso',
  ebook: 'Ebook',
  biocosmetic: 'Biocosmética',
  lodging: 'Hospedaje',
  immersion: 'Inmersión',
  consult: 'Asesoría',
  service: 'Servicio',
  physical: 'Producto',
  gift_card: 'Tarjeta de regalo',
};

function esTipoConocido(k: string): k is SearchKind {
  return (SEARCH_KINDS as readonly string[]).includes(k);
}

async function buscarEnLaBase(q: string, limit: number): Promise<SearchHit[]> {
  try {
    // Resolver user para filtrar Q&A privadas
    const supabase = await createSupabaseServerClient();
    const { data: { user } } = await supabase.auth.getUser();

    // RPC con security definer hace el filtrado por enrollments en SQL.
    const admin = createSupabaseAdminClient();
    const { data, error } = await admin.schema('app').rpc('global_search', {
      p_query: q,
      p_limit: limit,
      p_user: user?.id ?? undefined,
    });
    if (error) throw new Error(`global_search: ${error.message}`);

    const rows = (data ?? []) as Array<Omit<SearchHit, 'kind'> & { kind: string }>;
    return rows.flatMap((r) => {
      if (!esTipoConocido(r.kind)) return [];
      const badge = r.badge ? ETIQUETA_DE_TIPO[r.badge.toLowerCase()] ?? r.badge : r.badge;
      return [{ ...r, kind: r.kind, badge }];
    });
  } catch (err) {
    console.error('[search] la base no contestó', err);
    // Queda en el panel de errores, que es donde alguien lo va a ver.
    void captureError({ source: 'route', route: '/api/search', error: err });
    return [];
  }
}

/**
 * Agrupa por tipo sin repetir. Un curso está en las dos fuentes con la misma
 * dirección, y la Inmersión Viva, además, con dos direcciones y el mismo
 * nombre: se queda la ficha del código, que es la página completa.
 */
function juntar(...fuentes: SearchHit[][]): SearchGroups {
  const grupos = emptySearchGroups();
  const vistos = new Set<string>();
  for (const hit of fuentes.flat()) {
    const claves = [hit.href, `=${normalizar(hit.title)}`];
    if (claves.some((c) => vistos.has(c))) continue;
    for (const c of claves) vistos.add(c);
    grupos[hit.kind].push(hit);
  }
  return grupos;
}

export async function globalSearch(rawQ: string, limit = MAX): Promise<SearchHit[]> {
  const q = normalize(rawQ);
  if (q.length < 2) return [];

  const grupos = juntar(buscarEnElSitio(q, limit), await buscarEnLaBase(q, limit));

  // Round-robin: uno de cada tipo por vuelta, para que un tipo con muchos
  // resultados no tape a los demás. Empieza el que tiene la mejor coincidencia:
  // «hostel» es el hospedaje antes que el voluntariado del hostel.
  const mejor = (k: SearchKind) => grupos[k][0]?.rank ?? 0;
  const orden = [...SEARCH_KINDS].sort((a, b) => mejor(b) - mejor(a));
  const out: SearchHit[] = [];
  for (let vuelta = 0; out.length < limit; vuelta++) {
    let agregados = 0;
    for (const k of orden) {
      const item = grupos[k][vuelta];
      if (!item) continue;
      out.push(item);
      agregados++;
      if (out.length >= limit) break;
    }
    if (agregados === 0) break;
  }
  return out;
}

/** Devuelve resultados agrupados por kind, útil para UI tipo Spotlight. */
export async function groupedSearch(rawQ: string, limit = MAX): Promise<SearchGroups> {
  const groups = emptySearchGroups();
  for (const h of await globalSearch(rawQ, limit)) groups[h.kind].push(h);
  return groups;
}

/**
 * Los tipos de resultado del buscador, en un solo lugar y sin `server-only`:
 * los usan la API, la página `/buscar`, el desplegable y el atajo Ctrl+K. Antes
 * cada uno tenía su lista escrita a mano, y agregar un tipo en uno solo hacía
 * que el resultado existiera en la respuesta y no se dibujara.
 */

/** El orden es el de la pantalla: primero lo que alguien viene a buscar. */
export const SEARCH_KINDS = ['course', 'project', 'page', 'product', 'post', 'thread'] as const;

export type SearchKind = (typeof SEARCH_KINDS)[number];

export interface SearchHit {
  kind: SearchKind;
  id: string;
  title: string;
  subtitle?: string | null;
  href: string;
  thumb?: string | null;
  badge?: string | null;
  rank?: number;
}

export type SearchGroups = Record<SearchKind, SearchHit[]>;

/** Cómo se llama cada tipo: el título del grupo y la etiqueta de un resultado. */
export const SEARCH_LABELS: Record<SearchKind, { grupo: string; etiqueta: string }> = {
  course: { grupo: 'Cursos', etiqueta: 'Curso' },
  project: { grupo: 'Obras', etiqueta: 'Obra' },
  page: { grupo: 'Páginas', etiqueta: 'Página' },
  product: { grupo: 'Productos', etiqueta: 'Producto' },
  post: { grupo: 'Blog', etiqueta: 'Blog' },
  thread: { grupo: 'Foros', etiqueta: 'Foro' },
};

export function emptySearchGroups(): SearchGroups {
  return { course: [], project: [], page: [], product: [], post: [], thread: [] };
}

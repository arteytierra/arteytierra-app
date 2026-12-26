import { COURSES, type CourseData } from '@/lib/courses/data';
import { PROYECTOS, type Proyecto } from '@/lib/proyectos/datos';
import type { SearchHit, SearchKind } from './tipos';

/**
 * El índice de lo que el sitio publica desde el código.
 *
 * La búsqueda miraba sólo la base, y en la base hay 22 productos: las
 * formaciones, las obras y las páginas están escritas en el código. Por eso
 * «taller», «adobe», «hostel» o «voluntariado» no encontraban nada aunque el
 * sitio hable de eso en todas partes, y habrían seguido así con la RPC
 * arreglada (0073).
 *
 * Las formaciones y las obras se leen de su propio archivo de datos, entero:
 * acá no se copia ni un texto. Las páginas sueltas no tienen datos, así que se
 * declaran abajo con dos listas distintas a propósito:
 *
 * - `temas`: palabras que la página dice. Un test las busca en el archivo de la
 *   página, para que el buscador no prometa algo que después no está.
 * - `sinonimos`: palabras que la gente escribe y la página no usa.
 *
 * **acequia no va.** `arteytierra.org/acequia` está detrás del portón y le
 * contesta 404 a quien no tiene la llave: listarla acá anunciaría lo que el
 * portón esconde. Hay un test que lo cuida.
 *
 * Tampoco van `/blog` ni `/ayuda` mientras no tengan nada publicado: los
 * artículos, cuando existan, los trae la base uno por uno.
 */

interface Pagina {
  href: string;
  titulo: string;
  resumen: string;
  temas: readonly string[];
  sinonimos?: readonly string[];
}

export const PAGINAS: readonly Pagina[] = [
  {
    href: '/cursos',
    titulo: 'Cursos y formaciones',
    resumen: 'Presenciales en Tay Pichín, online a tu ritmo y lo que viene.',
    temas: [
      'taller', 'formación', 'intensivo', 'presencial', 'online', 'bioconstrucción', 'adobe', 'quincha',
      'revoques naturales', 'biopiscinas', 'diseño ecosistémico del agua', 'formación integral',
      'construcción natural', 'techos vivos', 'cosecha de lluvia',
    ],
    sinonimos: ['capacitación', 'aprender', 'clases', 'inscripción'],
  },
  {
    href: '/cursos/inmersion-viva/oficio',
    titulo: 'Voluntariado de oficio',
    resumen: 'Aportá tu oficio a la construcción de la ecoescuela y accedé a una beca completa para la Inmersión Viva.',
    temas: ['voluntariado', 'oficio', 'beca', 'electricidad', 'plomería', 'herrería', 'carpintería'],
  },
  {
    href: '/hospedaje',
    titulo: 'Ecohostel Tay Pichín',
    resumen: 'Habitaciones compartidas y privadas en una casa de tierra, en San Marcos Sierras.',
    temas: [
      'hospedaje', 'ecohostel', 'habitaciones', 'Booking', 'Airbnb', 'ecopiscina', 'huerta', 'adobe',
      'quincha', 'piedra',
    ],
    sinonimos: ['alojamiento', 'hostel', 'dormir', 'cabaña', 'hotel', 'reservar'],
  },
  {
    href: '/tay-pichin',
    titulo: 'Tay Pichín — Ecoescuela y Ecohostel',
    resumen: 'La sede de Arte y Tierra en San Marcos Sierras, Córdoba: talleres, hospedaje y voluntariado.',
    temas: ['talleres', 'ecoescuela', 'ecohostel', 'hospedaje', 'voluntariado', 'San Marcos Sierras', 'biopiscina', 'agroecología'],
    sinonimos: ['cómo llegar', 'dónde queda', 'alojamiento'],
  },
  {
    href: '/diseno',
    titulo: 'Diseño del territorio',
    resumen: 'Agua, vivienda, producción y paisaje en un mismo diseño, desde los planos hasta la obra.',
    temas: [
      'bioarquitectura', 'hidrología', 'represas', 'biofiltros', 'cosecha de lluvias', 'adobe', 'tapial',
      'quincha', 'cob', 'techos vivos', 'bosques comestibles', 'huertas', 'planos', 'plan maestro', 'bioconstrucción',
    ],
    sinonimos: ['permacultura', 'masterplan', 'arquitecto', 'anteproyecto', 'presupuesto', 'casa'],
  },
  {
    href: '/asesorias',
    titulo: 'Asesoría online',
    resumen: 'Una hora con el equipo para revisar tu terreno, tu agua y tus ideas antes del diseño.',
    temas: ['asesoría', 'videollamada', 'terreno', 'diagnóstico', 'informe', 'bioarquitectura'],
    sinonimos: ['consulta', 'consultoría', 'turno'],
  },
  {
    href: '/proyectos',
    titulo: 'Obras realizadas',
    resumen: 'Bioarquitectura, diseño hidrológico y paisaje en Argentina y otros seis países.',
    temas: ['proyectos', 'bioarquitectura', 'diseño hidrológico'],
    sinonimos: ['casas', 'viviendas', 'portfolio', 'adobe', 'bioconstrucción'],
  },
  {
    href: '/nosotros',
    titulo: 'Nosotros',
    resumen: 'El equipo de bioarquitectos, hidrólogos y diseñadores ecosistémicos de Arte y Tierra.',
    temas: ['equipo', 'bioarquitectos', 'hidrólogos', 'agroecología'],
    sinonimos: ['quiénes somos', 'Jonatan Palma', 'historia'],
  },
  {
    href: '/biocosmetica',
    titulo: 'Biocosmética agroecológica',
    resumen: 'Ungüentos, repelentes y tinturas madre elaborados a mano en Tay Pichín.',
    temas: ['biocosmética', 'ungüentos', 'repelente', 'tinturas madre'],
    sinonimos: ['cosmética', 'cremas', 'plantas medicinales', 'hierbas'],
  },
  {
    href: '/ebooks',
    titulo: 'Manuales y ebooks',
    resumen: 'Manuales descargables de bioarquitectura, agua y oficios.',
    temas: ['ebooks', 'manuales', 'bioarquitectura'],
    sinonimos: ['libros', 'pdf', 'guía', 'bioconstrucción'],
  },
  {
    href: '/tienda',
    titulo: 'Tienda',
    resumen: 'Biocosmética artesanal y manuales de bioconstrucción y diseño del territorio.',
    temas: ['tienda', 'biocosmética', 'manuales', 'bioconstrucción'],
    sinonimos: ['comprar', 'productos', 'envío'],
  },
  {
    href: '/becas',
    titulo: 'Becas',
    resumen: 'Programas de becas y descuentos por situación económica, comunidad o estudio de campo.',
    temas: ['becas', 'descuentos'],
    sinonimos: ['ayuda económica'],
  },
  {
    href: '/contacto',
    titulo: 'Contacto',
    resumen: 'Escribinos sobre tu terreno, tu idea o tu proyecto.',
    temas: ['contacto', 'terreno', 'proyecto'],
    sinonimos: ['WhatsApp', 'teléfono', 'mail', 'dirección'],
  },
  {
    href: '/terminos',
    titulo: 'Términos y condiciones',
    resumen: 'Las condiciones de compra, reservas y uso del sitio.',
    temas: ['términos'],
    sinonimos: ['condiciones', 'política'],
  },
  {
    href: '/privacidad',
    titulo: 'Privacidad',
    resumen: 'Qué datos guardamos y cómo pedir que se borren.',
    temas: ['privacidad', 'datos'],
  },
  {
    href: '/arrepentimiento',
    titulo: 'Botón de arrepentimiento',
    resumen: 'Cómo cancelar una compra y pedir la devolución.',
    temas: ['arrepentimiento'],
    sinonimos: ['devolución', 'reembolso', 'cancelar compra'],
  },
];

/**
 * Las formaciones que están en los datos y no tienen ficha propia: terminaron y
 * su dirección redirige a `/cursos` desde `next.config.ts`. Se siguen encontrando
 * por ahí, donde figuran en «Próximamente». Un test compara esta lista con las
 * carpetas que existen, en los dos sentidos.
 */
export const CURSOS_SIN_FICHA: ReadonlySet<string> = new Set([
  'formacion-construccion-natural',
  'formacion-integral-intensivo',
]);

interface Ficha {
  hit: Omit<SearchHit, 'rank'>;
  campos: ReadonlyArray<{ peso: number; palabras: readonly string[] }>;
}

/** Minúsculas y sin tildes: «Biocosmética» y «biocosmetica» son lo mismo. */
export function normalizar(texto: string): string {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function palabras(...textos: Array<string | undefined>): string[] {
  const vistas = new Set<string>();
  for (const t of textos) {
    if (!t) continue;
    for (const p of normalizar(t).split(/[^a-z0-9]+/)) if (p) vistas.add(p);
  }
  return [...vistas];
}

function ficha(
  kind: SearchKind,
  href: string,
  badge: string,
  titulo: string,
  resumen: string,
  thumb: string | null,
  temas: string[],
  cuerpo: string[],
): Ficha {
  return {
    hit: { kind, id: href, title: titulo, subtitle: resumen, href, thumb, badge },
    campos: [
      { peso: 10, palabras: palabras(titulo) },
      { peso: 5, palabras: palabras(badge, ...temas) },
      { peso: 4, palabras: palabras(resumen) },
      { peso: 1, palabras: palabras(...cuerpo) },
    ],
  };
}

function fichaDeCurso(c: CourseData): Ficha {
  return ficha(
    'course', `/cursos/${c.slug}`, 'Curso', c.name, c.subtitle, c.heroImg,
    [c.badge, c.tag, ...c.modulos.map((m) => m.title)],
    [
      ...c.intro,
      ...c.datos.map((d) => d.val),
      ...(c.paraQuien ?? []),
      ...(c.vasASalir ?? []),
      ...c.modulos.flatMap((m) => [m.teoria ?? '', m.practica ?? '', ...m.items]),
    ],
  );
}

function fichaDeObra(p: Proyecto): Ficha {
  return ficha(
    'project', `/proyectos/${p.slug}`, 'Obra', p.nombre, p.resumen.es, p.portada,
    [p.tipo.es, p.lugar, ...p.tecnicas],
    p.relato.flatMap((r) => [r.titulo, r.texto]),
  );
}

function fichaDePagina(p: Pagina): Ficha {
  return ficha('page', p.href, 'Página', p.titulo, p.resumen, null, [...p.temas, ...(p.sinonimos ?? [])], []);
}

/** Se arma una vez por proceso: los datos salen del código y no cambian. */
let indice: readonly Ficha[] | null = null;

function fichas(): readonly Ficha[] {
  indice ??= [
    ...Object.values(COURSES).filter((c) => !CURSOS_SIN_FICHA.has(c.slug)).map(fichaDeCurso),
    ...PROYECTOS.map(fichaDeObra),
    ...PAGINAS.map(fichaDePagina),
  ];
  return indice;
}

/** Todas las direcciones que el buscador puede ofrecer sin consultar la base. */
export function direccionesIndexadas(): string[] {
  return fichas().map((f) => f.hit.href);
}

/** Palabras que no dicen de qué se trata la búsqueda. */
const VACIAS = new Set([
  'a', 'al', 'con', 'de', 'del', 'el', 'en', 'es', 'la', 'las', 'lo', 'los', 'mi', 'o', 'para', 'por', 'que',
  'se', 'sobre', 'su', 'un', 'una', 'y',
]);

/** «talleres» busca «taller», «adobes» busca «adobe». Sólo el plural. */
function singular(p: string): string {
  if (p.length > 5 && /[lnrdz]es$/.test(p)) return p.slice(0, -2);
  if (p.length > 4 && p.endsWith('s')) return p.slice(0, -1);
  return p;
}

/**
 * Cuánto se parece una palabra buscada a una de la ficha.
 *
 * El medio de la palabra cuenta sólo desde cinco letras: así «cosmética»
 * encuentra «biocosmética» y «hostel» encuentra «ecohostel», sin que «cal»
 * encuentre «local».
 */
function parecido(buscada: string, propia: string): number {
  if (propia === buscada || singular(propia) === buscada) return 1;
  if (propia.startsWith(buscada)) return 0.7;
  if (buscada.length >= 5 && propia.includes(buscada)) return 0.4;
  return 0;
}

/**
 * Manda la mejor coincidencia, y las de los otros campos desempatan: una página
 * que dice «devolución» en el resumen y en los temas va antes que un curso que
 * la nombra una vez en el programa.
 */
function puntaje(f: Ficha, buscadas: readonly string[]): number {
  let total = 0;
  for (const b of buscadas) {
    const porCampo = f.campos.map(
      (campo) => campo.peso * campo.palabras.reduce((mejor, p) => Math.max(mejor, parecido(b, p)), 0),
    );
    const mejor = Math.max(...porCampo);
    // Tienen que estar todas: «techo vivo» no es cualquier cosa que diga techo.
    if (mejor === 0) return 0;
    total += mejor + 0.25 * (porCampo.reduce((a, v) => a + v, 0) - mejor);
  }
  return total;
}

/** Busca en el índice del sitio. Devuelve lo más parecido primero. */
export function buscarEnElSitio(consulta: string, limite = 24): SearchHit[] {
  const todas = palabras(consulta).map(singular);
  const utiles = todas.filter((p) => !VACIAS.has(p));
  const buscadas = utiles.length > 0 ? utiles : todas;
  if (buscadas.length === 0) return [];

  return fichas()
    .map((f) => ({ f, rank: puntaje(f, buscadas) }))
    .filter((x) => x.rank > 0)
    // `sort` es estable: a igual puntaje queda el orden en que se declararon.
    .sort((a, b) => b.rank - a.rank)
    .slice(0, limite)
    .map(({ f, rank }) => ({ ...f.hit, rank }));
}

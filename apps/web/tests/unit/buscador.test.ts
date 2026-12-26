import { describe, it, expect, beforeEach, vi } from 'vitest';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';
import { COURSES } from '@/lib/courses/data';
import { PROYECTOS } from '@/lib/proyectos/datos';
import {
  CURSOS_SIN_FICHA,
  PAGINAS,
  buscarEnElSitio,
  direccionesIndexadas,
  normalizar,
} from '@/lib/search/sitio';
import { SEARCH_KINDS } from '@/lib/search/tipos';

/**
 * El buscador no encontraba nada. La RPC reventaba (`initcap` sobre un enum),
 * pero arreglarla sola no alcanzaba: en la base hay 22 productos y lo que la
 * gente busca —un taller, adobe, el hostel— está escrito en el código.
 */

const APP = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'app');
const CONFIG = readFileSync(join(APP, '..', 'next.config.ts'), 'utf8');

function archivoDe(href: string): string {
  return join(APP, ...href.split('/').filter(Boolean), 'page.tsx');
}

describe('lo que alguien escribe, lo encuentra', () => {
  // Las tres con las que se descubrió que el buscador estaba roto.
  it.each(['taller', 'adobe', 'bioconstruccion'])('«%s» trae resultados', (q) => {
    expect(buscarEnElSitio(q).length).toBeGreaterThan(2);
  });

  it.each([
    ['hostel', '/hospedaje'],
    ['dormir', '/hospedaje'],
    ['tadelakt', '/cursos/tadelakt'],
    ['girgolas', '/cursos/cultivo-girgolas'],
    ['asesoria', '/asesorias'],
    ['cosmetica', '/biocosmetica'],
    ['devolucion', '/arrepentimiento'],
    ['uritorco', '/proyectos/armonia'],
  ])('«%s» lleva primero a %s', (q, href) => {
    expect(buscarEnElSitio(q)[0]?.href).toBe(href);
  });

  it('«voluntariado» trae primero las dos convocatorias', () => {
    const dos = buscarEnElSitio('voluntariado').slice(0, 2).map((h) => h.href);
    expect(dos.sort()).toEqual(['/cursos/inmersion-viva/oficio', '/cursos/voluntariado']);
  });

  it('da lo mismo con tilde, en mayúsculas o en plural', () => {
    const base = buscarEnElSitio('bioconstruccion').map((h) => h.href);
    expect(buscarEnElSitio('BIOCONSTRUCCIÓN').map((h) => h.href)).toEqual(base);
    expect(buscarEnElSitio('talleres').map((h) => h.href)).toEqual(buscarEnElSitio('taller').map((h) => h.href));
    expect(buscarEnElSitio('adobes').map((h) => h.href)).toEqual(buscarEnElSitio('adobe').map((h) => h.href));
  });

  it('con varias palabras tienen que estar todas', () => {
    const uno = buscarEnElSitio('techos vivos');
    expect(uno.length).toBeGreaterThan(0);
    expect(buscarEnElSitio('techos vivos zanahoria')).toEqual([]);
    // Los artículos no cuentan: «curso de adobe» es «curso adobe».
    expect(buscarEnElSitio('curso de adobe')).toEqual(buscarEnElSitio('curso adobe'));
  });

  it('lo que no está, no está; y los símbolos no rompen nada', () => {
    for (const q of ['xyzqw', '', '  ', '???', '.*', '(', '\\', "'; drop table"]) {
      expect(buscarEnElSitio(q), q).toEqual([]);
    }
  });

  it('una palabra corta no aparece en el medio de otra', () => {
    // «cal» no es «local» ni «escala».
    for (const h of buscarEnElSitio('cal')) {
      const c = COURSES[h.href.replace('/cursos/', '')];
      const p = PROYECTOS.find((x) => `/proyectos/${x.slug}` === h.href);
      const g = PAGINAS.find((x) => x.href === h.href);
      expect(normalizar(JSON.stringify(c ?? p ?? g)), h.href).toMatch(/\bcal/);
    }
  });
});

describe('cada resultado lleva a una página que existe', () => {
  it('no hay direcciones repetidas', () => {
    const d = direccionesIndexadas();
    expect(new Set(d).size).toBe(d.length);
  });

  it('todas tienen su archivo y ninguna redirige a otro lado', () => {
    for (const href of direccionesIndexadas()) {
      const archivo = href.startsWith('/proyectos/') ? join(APP, 'proyectos', '[slug]', 'page.tsx') : archivoDe(href);
      expect(existsSync(archivo), href).toBe(true);
      expect(CONFIG, href).not.toContain(`source: '${href}'`);
    }
  });

  /**
   * En los dos sentidos. Si una formación vuelve a tener ficha y nadie la saca
   * de `CURSOS_SIN_FICHA`, existe y el buscador no la ofrece.
   */
  it('las formaciones que faltan son exactamente las que no tienen ficha', () => {
    const conCarpeta = new Set(
      readdirSync(join(APP, 'cursos'), { withFileTypes: true })
        .filter((e) => e.isDirectory() && existsSync(join(APP, 'cursos', e.name, 'page.tsx')))
        .map((e) => e.name),
    );
    for (const slug of Object.keys(COURSES)) {
      expect(CURSOS_SIN_FICHA.has(slug), slug).toBe(!conCarpeta.has(slug));
    }
    for (const slug of CURSOS_SIN_FICHA) expect(COURSES[slug], slug).toBeDefined();
  });

  /** acequia está detrás del portón: ofrecerla sería anunciar lo que esconde. */
  it('no ofrece ni nombra acequia', () => {
    for (const href of direccionesIndexadas()) expect(href).not.toContain('acequia');
    expect(normalizar(JSON.stringify(PAGINAS))).not.toContain('acequia');
    expect(buscarEnElSitio('acequia')).toEqual([]);
  });

  /** Un tema es una palabra que la página dice. Lo que no dice va en `sinonimos`. */
  it('los temas de cada página están escritos en la página', () => {
    for (const p of PAGINAS) {
      const fuente = normalizar(readFileSync(archivoDe(p.href), 'utf8')).replace(/\s+/g, ' ');
      for (const t of p.temas) expect(fuente, `${p.href}: «${t}»`).toContain(normalizar(t));
    }
  });
});

const rpc = vi.fn();
const errores = vi.fn();
vi.mock('@/lib/db/server', () => ({
  createSupabaseServerClient: async () => ({ auth: { getUser: async () => ({ data: { user: null } }) } }),
}));
vi.mock('@/lib/db/admin', () => ({
  createSupabaseAdminClient: () => ({ schema: () => ({ rpc }) }),
}));
vi.mock('@/lib/observability/capture', () => ({ captureError: errores }));

describe('la base y el sitio, juntos', () => {
  beforeEach(() => {
    rpc.mockReset();
    errores.mockReset();
  });

  it('suma los productos de la base, sin repetir y con la etiqueta en castellano', async () => {
    rpc.mockResolvedValue({
      error: null,
      data: [
        { kind: 'course', id: 'a', title: 'Bioarquitectura, Construcción y Territorio', href: '/cursos/bioarquitectura', badge: 'Course' },
        { kind: 'product', id: 'b', title: 'Inmersión Viva', href: '/inmersion-viva/inmersion-viva', badge: 'Immersion' },
        { kind: 'product', id: 'c', title: 'Manual de Bioconstrucción', href: '/ebooks/manual-bioconstruccion', badge: 'Ebook' },
        { kind: 'product', id: 'd', title: 'Ungüento Relajante', href: '/biocosmetica/unguento-relajante', badge: 'Biocosmetic' },
      ],
    });
    const { globalSearch } = await import('@/lib/search');
    const hits = await globalSearch('bioconstruccion', 24);
    const hrefs = hits.map((h) => h.href);

    expect(new Set(hrefs).size).toBe(hrefs.length);
    expect(hrefs.filter((h) => h === '/cursos/bioarquitectura')).toHaveLength(1);
    // La Inmersión Viva tiene dos direcciones: queda la ficha completa.
    expect(hrefs).toContain('/cursos/inmersion-viva');
    expect(hrefs).not.toContain('/inmersion-viva/inmersion-viva');
    expect(hits.find((h) => h.id === 'c')?.badge).toBe('Ebook');
    expect(hits.find((h) => h.id === 'd')?.badge).toBe('Biocosmética');
  });

  /** Es lo que faltó: con la base caída, la pantalla decía «sin resultados». */
  it('con la base caída igual contesta, y el error queda registrado', async () => {
    rpc.mockResolvedValue({ data: null, error: { message: 'function initcap(product_type) does not exist' } });
    const silencio = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { globalSearch } = await import('@/lib/search');
    expect((await globalSearch('adobe')).length).toBeGreaterThan(2);
    expect(errores).toHaveBeenCalledOnce();
    silencio.mockRestore();
  });

  it('agrupado trae los mismos resultados, uno por casillero', async () => {
    rpc.mockResolvedValue({ data: [], error: null });
    const { globalSearch, groupedSearch } = await import('@/lib/search');
    const planos = await globalSearch('taller', 24);
    const grupos = await groupedSearch('taller', 24);
    expect(Object.keys(grupos).sort()).toEqual([...SEARCH_KINDS].sort());
    expect(SEARCH_KINDS.flatMap((k) => grupos[k]).map((h) => h.href).sort()).toEqual(planos.map((h) => h.href).sort());
  });

  it('lo primero es la mejor coincidencia, sea del tipo que sea', async () => {
    rpc.mockResolvedValue({ data: [], error: null });
    const { globalSearch } = await import('@/lib/search');
    expect((await globalSearch('hostel'))[0]?.href).toBe('/hospedaje');
    expect((await globalSearch('casa'))[0]?.kind).toBe('project');
  });

  it('un tipo que la pantalla no conoce no se cuela', async () => {
    rpc.mockResolvedValue({ data: [{ kind: 'otro', id: 'z', title: 'Z', href: '/z' }], error: null });
    const { globalSearch } = await import('@/lib/search');
    expect(await globalSearch('xyzqw')).toEqual([]);
  });
});

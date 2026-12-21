/**
 * Un curso que terminó sale del sitio, y salir tiene dos mitades que se
 * desincronizan sola.
 *
 * El 21/12/2026 se retiraron las ediciones 2026 de la Formación Integral y de
 * su Intensivo: dejaron de figurar como vigentes en `/cursos`, sus fichas
 * dejaron de existir como ruta y los links viejos pasaron a redirigir al
 * listado. El riesgo no es el día del retiro: es **el día que la formación
 * vuelve**. Alguien repone `app/cursos/<slug>/page.tsx`, el build sale en
 * verde, Vercel dice `● Ready`… y nadie puede entrar, porque el redirect de
 * `next.config.ts` corre antes del ruteo y se sigue llevando a todo el mundo a
 * `/cursos`. Una ficha que existe, compila y es inalcanzable: exactamente la
 * familia de falla de esta casa —no se estrella, afirma algo que otra parte
 * contradice—.
 *
 * El otro lado de la misma pinza: que el listado muestre como vigente un curso
 * cuyo link redirige. La tarjeta grande apunta a `/cursos/<slug>`, así que
 * alguien hace clic en «Bioarquitectura» y aterriza de vuelta en el listado.
 *
 * Las dos mitades se leen de los archivos, no se tipean acá: la lista de
 * retirados sale de los redirects.
 */
import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const config = readFileSync(join(RAIZ, 'next.config.ts'), 'utf8');
const listado = readFileSync(join(RAIZ, 'app', 'cursos', 'page.tsx'), 'utf8');

/** Los slugs de curso que hoy redirigen a otro lado en vez de tener ficha. */
const RETIRADOS = [...config.matchAll(/source: '\/cursos\/([a-z0-9-]+)'/g)].map(m => m[1]!);

/** Lo que el listado declara en una de sus listas, entre `desde` y `hasta`. */
function bloque(desde: string, hasta: string): string {
  const a = listado.indexOf(desde);
  const b = listado.indexOf(hasta);
  expect(a, `no encontré ${desde}`).toBeGreaterThan(-1);
  expect(b, `no encontré ${hasta}`).toBeGreaterThan(a);
  return listado.slice(a, b);
}

/** El código sin los comentarios: un comentario puede citar lo que ya no se
 *  imprime —y acá justamente lo cita— así que buscar en el archivo entero da
 *  un falso positivo. */
const SIN_COMENTARIOS = listado
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/^\s*\/\/.*$/gm, '');

const TODOS = bloque('const FALLBACK_TODOS', 'const FALLBACK_CURSOS');
const CURSOS = bloque('const FALLBACK_CURSOS', 'const FALLBACK_PROXIMOS');

/** Los slugs que la grilla muestra encendidos, con fecha o disponibles. */
const VIGENTES = TODOS.split('\n')
  .filter(l => l.includes('tentativo: false'))
  .map(l => /slug: '([a-z0-9-]+)'/.exec(l)?.[1])
  .filter((s): s is string => Boolean(s));

describe('un curso retirado está retirado de las dos puntas', () => {
  it('hay al menos un retiro declarado y es el de las ediciones 2026', () => {
    expect(RETIRADOS).toContain('formacion-construccion-natural');
    expect(RETIRADOS).toContain('formacion-integral-intensivo');
  });

  it('ninguno conserva su ficha: el redirect la haría inalcanzable', () => {
    for (const slug of RETIRADOS) {
      const ficha = join(RAIZ, 'app', 'cursos', slug, 'page.tsx');
      expect(
        existsSync(ficha),
        `app/cursos/${slug}/page.tsx existe y el redirect de next.config.ts lo ` +
        `tapa: la página compila y nadie la ve. Sacá el redirect o sacá la página.`,
      ).toBe(false);
    }
  });

  it('ninguno vuelve a ofrecerse como vigente en el listado', () => {
    for (const slug of RETIRADOS) {
      expect(VIGENTES, `${slug} redirige y la grilla lo linkea igual`).not.toContain(slug);
      expect(
        CURSOS.includes(`slug: '${slug}'`),
        `${slug} redirige y sigue teniendo tarjeta con precio en FALLBACK_CURSOS`,
      ).toBe(false);
    }
  });

  it('la grilla sigue teniendo algo que ofrecer', () => {
    // Si el retiro se llevara puesto todo, el listado quedaría vacío sin que
    // nada fallara. Quedan el intensivo de bioarquitectura y las tres online.
    expect(VIGENTES.length).toBeGreaterThanOrEqual(4);
    expect(VIGENTES).toContain('bioarquitectura');
  });

  it('el año del encabezado no está tipeado', () => {
    // «Formaciones · 2026» quedó un año atrás el día en que se fueron los dos
    // cursos de 2026. Ahora sale de las fechas del catálogo.
    expect(SIN_COMENTARIOS).not.toMatch(/Formaciones · 20\d\d/);
    expect(listado).toContain('aniosDelCalendario');
  });
});

/**
 * Ninguna clase de color puede apuntar a algo que la paleta no define.
 *
 * Tailwind no avisa: `text-mute` sobre una paleta sin `mute` no es un error de
 * compilación ni de lint, es CSS que no se emite. El elemento hereda el color
 * de arriba o se queda sin fondo. Hasta el 28/12/2026 había 37 archivos así: el
 * buscador del encabezado salía transparente, con la página leyéndose por
 * detrás, y los botones `bg-leaf text-bone` eran texto suelto.
 *
 * La otra app tiene el mismo guardia (`apps/terreno/tests/unit/estetica/
 * paleta.test.ts`), pero ése busca familia **con número** y acá lo que falló no
 * tenía ninguno: `text-ink`, `bg-leaf`. Por eso acá no se compara contra una
 * lista: se le pregunta al propio Tailwind, con la configuración del sitio, qué
 * clases saben generar CSS. Agarra el tono que no existe (`ink-600`), la
 * familia sin tono (`text-ink`) y el nombre inventado (`mute`), y si mañana la
 * paleta suma un color, el test se entera solo.
 *
 * Lo que no ve: una clase armada por partes (`text-${familia}-700`). Tailwind
 * tampoco la ve, así que no habría que escribirla.
 */
import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import postcss from 'postcss';
import tailwindcss, { type Config } from 'tailwindcss';
import preset from '@arteytierra/config/tailwind';

const APP = join(__dirname, '..', '..');
const UI = join(APP, '..', '..', 'packages', 'ui', 'src');

function fuentes(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (e.name === 'node_modules' || e.name === '.next') return [];
    const p = join(dir, e.name);
    if (e.isDirectory()) return fuentes(p);
    return /\.(tsx|mdx)$/.test(e.name) ? [p] : [];
  });
}

/**
 * `utilidad-nombre`, con variantes, tono y opacidad opcionales. Los lados del
 * borde (`border-t-…`) entran por el mismo camino.
 */
const CLASE =
  /(?<![\w./@-])(?:[a-z-]+:)*((?:text|bg|border|ring|accent|caret|fill|stroke|divide|outline|decoration|placeholder|shadow|from|via|to)-[a-z][a-z0-9-]*(?:\/(?:\d+|\[[^\]\s]+\]))?)(?=[\s"'`]|$)/g;

/** Los literales de un archivo: las clases viven siempre entre comillas. */
const LITERAL = /"[^"\n]*"|'[^'\n]*'|`[^`]*`/g;

interface Uso { clase: string; donde: string }

function clasesDe(texto: string, nombre: string): Uso[] {
  const usos: Uso[] = [];
  for (const lit of texto.matchAll(LITERAL)) {
    for (const m of lit[0].matchAll(CLASE)) {
      const linea = texto.slice(0, lit.index + m.index).split('\n').length;
      usos.push({ clase: m[1]!, donde: `${nombre}:${linea}` });
    }
  }
  return usos;
}

/** De una lista de clases, las que Tailwind no sabe convertir en CSS. */
async function sinCss(clases: string[]): Promise<Set<string>> {
  const config: Config = {
    presets: [preset as Config],
    content: [{ raw: clases.join(' '), extension: 'html' }],
  };
  const { root } = await postcss([tailwindcss(config)]).process('@tailwind utilities', {
    from: undefined,
  });
  const emitidas = new Set<string>();
  root.walkRules((r) => {
    for (const m of r.selector.matchAll(/\.((?:\\.|[\w-])+)/g)) {
      emitidas.add(m[1]!.replace(/\\(.)/g, '$1'));
    }
  });
  return new Set(clases.filter((c) => !emitidas.has(c)));
}

describe('la paleta del sitio', () => {
  it('ninguna clase de color se queda sin CSS', async () => {
    const usos = [join(APP, 'app'), join(APP, 'components'), UI]
      .flatMap(fuentes)
      .flatMap((f) => clasesDe(readFileSync(f, 'utf8'), relative(APP, f)));
    // Si el recorrido o el regex se rompen, el test no puede quedar en verde
    // por no haber mirado nada.
    expect(usos.length).toBeGreaterThan(3000);

    const huerfanas = await sinCss([...new Set(usos.map((u) => u.clase))]);
    const lista = usos.filter((u) => huerfanas.has(u.clase)).map((u) => `${u.donde} — ${u.clase}`);
    expect(lista, `clases que no generan CSS:\n${lista.join('\n')}`).toEqual([]);
  });

  it('el guardia reconoce las tres formas de equivocarse', async () => {
    const texto = `<a className="hover:text-ink bg-leaf/[0.04] border-t-ink-600 text-mute bg-moss-700 border-ink-950/10" />`;
    const clases = clasesDe(texto, 'x').map((u) => u.clase);
    expect([...(await sinCss(clases))]).toEqual([
      'text-ink', 'bg-leaf/[0.04]', 'border-t-ink-600', 'text-mute',
    ]);
  });
});

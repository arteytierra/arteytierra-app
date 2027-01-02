/**
 * La paleta completa — ninguna clase de color puede apuntar a un tono que no
 * existe.
 *
 * Por qué existe este test. Tailwind no avisa cuando una clase no resuelve:
 * `text-water-900` sobre una paleta que llega hasta 800 no es un error de
 * compilación ni de lint, es CSS que simplemente no se emite. El elemento sale
 * sin color y nadie se entera hasta que alguien mira esa pantalla.
 *
 * Ya pasó dos veces. La primera fueron 19 clases en apps/terreno, que es de
 * donde salió el bloque `tonosFaltantes` de `tailwind.config.ts`; la segunda
 * fue el barrido de apps/web del 02/09/2026. Este test cierra el ciclo: si
 * alguien escribe un tono que no existe, o borra uno que se estaba usando, la
 * compuerta lo agarra.
 *
 * Alcance: sólo las familias propias del design system. Los colores que trae
 * Tailwind de fábrica (`slate`, `red`, `white`…) no se verifican, porque su
 * escala la define Tailwind y no este repo.
 */
import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import defaultTheme from 'tailwindcss/defaultTheme';
import { colors } from '@arteytierra/config/tokens';

/** La raíz de la app, desde este archivo. */
const APP = join(__dirname, '..', '..', '..');

/**
 * Los tonos que la app agrega por encima de la paleta compartida. Se leen del
 * archivo y no se importan porque `tailwind.config.ts` importa el preset por
 * `require`, que vitest no resuelve en este contexto. Leer el texto es menos
 * elegante y más honesto: verifica lo que Tailwind va a ver de verdad.
 */
function tonosDeLaApp(): Record<string, Set<string>> {
  const s = readFileSync(join(APP, 'tailwind.config.ts'), 'utf8');
  const bloque = s.match(/const tonosFaltantes = \{([\s\S]*?)\n\};/);
  if (!bloque?.[1]) throw new Error('no se encontró `tonosFaltantes` en tailwind.config.ts');
  const salida: Record<string, Set<string>> = {};
  for (const linea of bloque[1].split('\n')) {
    const m = linea.match(/^\s*([a-z]+):\s*\{(.*)\},?\s*$/);
    if (!m?.[1] || !m[2]) continue;
    salida[m[1]] = new Set([...m[2].matchAll(/(\d+):/g)].map(x => x[1]!));
  }
  return salida;
}

/** La paleta que Tailwind realmente conoce: la compartida más la de la app. */
function paletaEfectiva(): Record<string, Set<string>> {
  const salida: Record<string, Set<string>> = {};
  for (const [familia, tonos] of Object.entries(colors)) {
    salida[familia] = new Set(Object.keys(tonos));
  }
  for (const [familia, tonos] of Object.entries(tonosDeLaApp())) {
    salida[familia] = new Set([...(salida[familia] ?? []), ...tonos]);
  }
  return salida;
}

/** Los archivos que Tailwind escanea, según `content` de la config. */
function fuentes(): string[] {
  const salida: string[] = [];
  const recorrer = (dir: string) => {
    for (const entrada of readdirSync(dir)) {
      if (entrada === 'node_modules' || entrada === '.next') continue;
      const p = join(dir, entrada);
      if (statSync(p).isDirectory()) recorrer(p);
      else if (/\.tsx?$/.test(p)) salida.push(p);
    }
  };
  for (const d of ['app', 'components', 'lib']) recorrer(join(APP, d));
  return salida;
}

/**
 * Las utilidades de Tailwind que llevan color. `border` incluye sus variantes
 * por lado (`border-t-`, `border-x-`…), que también aceptan color.
 */
const UTILIDADES = [
  'text', 'bg', 'border', 'border-[trblxyse]', 'ring', 'ring-offset', 'divide',
  'outline', 'decoration', 'accent', 'caret', 'fill', 'stroke', 'shadow',
  'placeholder', 'from', 'via', 'to',
].join('|');

describe('la paleta de acequia', () => {
  const paleta = paletaEfectiva();
  const familias = Object.keys(paleta).join('|');
  // Sin barras invertidas a propósito: `[0-9]` y `[A-Za-z0-9_-]` en vez de
  // las clases cortas de un carácter. La primera versión las usaba dentro de
  // un template literal, que se come la barra invertida y las deja como
  // letras sueltas: el regex no matcheaba nada y el test pasaba sin mirar
  // un solo archivo.
  //
  // Tampoco lleva anclaje por izquierda, para que las variantes de Tailwind
  // (`hover:text-water-700`, `md:bg-water-50`) entren igual. El lookahead de
  // la derecha sí hace falta: sin él, `water-50` matchearía adentro de
  // `water-500`, que fue el error de la primera medición a mano.
  const claseDeColor = new RegExp(
    `(?:${UTILIDADES})-(${familias})-([0-9]+)(?![0-9A-Za-z_-])`, 'g',
  );

  it('no hay ninguna clase que apunte a un tono inexistente', () => {
    const huerfanas: string[] = [];
    for (const archivo of fuentes()) {
      const texto = readFileSync(archivo, 'utf8');
      for (const m of texto.matchAll(claseDeColor)) {
        const [clase, familia, tono] = m;
        if (paleta[familia!]?.has(tono!)) continue;
        const linea = texto.slice(0, m.index).split('\n').length;
        huerfanas.push(`${relative(APP, archivo)}:${linea} — ${clase}`);
      }
    }
    expect(huerfanas, `clases sin tono en la paleta:\n${huerfanas.join('\n')}`).toEqual([]);
  });

  it('ninguna opacidad cae fuera de la escala de Tailwind', () => {
    // `bg-clay-500/8` no da error: la escala va de 5 en 5 y la clase desaparece.
    // Entre corchetes, `/[0.08]`, sí vale cualquier número.
    const escala = new Set(Object.keys(defaultTheme.opacity));
    const conOpacidad = new RegExp(
      `(?<![A-Za-z0-9_-])(?:(?:${UTILIDADES})-[a-z]+(?:-[0-9]+)?/|opacity-)([0-9]+)(?![0-9A-Za-z_/.-])`, 'g',
    );
    const perdidas: string[] = [];
    let vistas = 0;
    for (const archivo of fuentes()) {
      const texto = readFileSync(archivo, 'utf8');
      for (const m of texto.matchAll(conOpacidad)) {
        vistas++;
        if (escala.has(m[1]!)) continue;
        perdidas.push(`${relative(APP, archivo)}:${texto.slice(0, m.index).split('\n').length} — ${m[0]}`);
      }
    }
    // Si el patrón dejara de agarrar, el test pasaría sin mirar nada.
    expect(vistas).toBeGreaterThan(100);
    expect(perdidas, `opacidades que no generan CSS:\n${perdidas.join('\n')}`).toEqual([]);
  });

  it('las etiquetas grises de 9 px se leen, y las que faltan sólo pueden bajar', () => {
    // WCAG 2.1, criterio 1.4.3: 4,5 a 1. El peor fondo claro donde van es moss-100.
    const rgb = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
    const luz = (c: number[]) => c.map(v => v / 255).map(v => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
      .reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i]!, 0);
    const contraste = (pct: number) => {
      const fondo = rgb(colors.moss[100]);
      const texto = rgb(colors.ink[700]).map((v, i) => (v * pct + fondo[i]! * (100 - pct)) / 100);
      return (luz(fondo) + 0.05) / (luz(texto) + 0.05);
    };
    expect(contraste(75)).toBeGreaterThan(4.5);
    expect(contraste(70)).toBeLessThan(4.5);

    const LISTOS = /(BalanceHidricoBloque|BioconstruccionBloque|ClimaPanel|ReservaPredioPanel|TopografiaPanel|ZonificacionGuiadaBloque)\.tsx$/;
    const flojas: string[] = [];
    for (const archivo of fuentes()) {
      readFileSync(archivo, 'utf8').split('\n').forEach((l, i) => {
        if (!l.includes('text-[9px]')) return;
        for (const m of l.matchAll(/text-ink-700\/([0-9]+)/g)) {
          if (contraste(Number(m[1])) < 4.5) flojas.push(`${relative(APP, archivo)}:${i + 1} — ${m[0]}`);
        }
      });
    }
    expect(flojas.filter(f => LISTOS.test(f.split(':')[0]!))).toEqual([]);
    // Las de los demás paneles. Al arreglar alguna, bajar este número.
    expect(flojas.length, 'usá text-ink-700/75 en las etiquetas de 9 px').toBeLessThanOrEqual(335);
  });

  it('water tiene la rampa entera, que es la familia que se rompió', () => {
    // 50 a 800 sin huecos. Si alguien saca uno, esto lo dice antes que la pantalla.
    expect([...paleta.water!].sort((a, b) => +a - +b))
      .toEqual(['50', '100', '200', '300', '400', '500', '600', '700', '800']);
  });

  it('ningún tono de la app pisa uno de la paleta compartida', () => {
    // Si el preset compartido gana un tono que la app ya interpolaba, hay dos
    // valores para el mismo nombre y el que manda depende del orden del merge.
    const choques: string[] = [];
    for (const [familia, tonos] of Object.entries(tonosDeLaApp())) {
      const compartidos = colors[familia as keyof typeof colors];
      if (!compartidos) continue;
      for (const t of tonos) {
        if (t in compartidos) choques.push(`${familia}-${t}`);
      }
    }
    expect(choques, `tonos definidos dos veces: ${choques.join(', ')}`).toEqual([]);
  });
});

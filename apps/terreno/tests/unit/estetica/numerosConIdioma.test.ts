/**
 * Un número que se muestra sale con los signos del idioma de la pantalla.
 *
 * «1.250 mm» es mil doscientos cincuenta en castellano y uno con veinticinco en
 * inglés. El formateador cae en castellano si no se le dice el idioma, así que
 * olvidarlo no rompe nada: imprime un número plausible y mil veces menor. Eran
 * más de mil llamadas; este archivo es para que la próxima no se olvide.
 *
 * Tres miradas: el código, que toda llamada de una pantalla diga el idioma; el
 * informe dibujado, que no quede un número a la castellana; y lo que se tipea,
 * que se lea como lo escribe quien lo tipea.
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import ts from 'typescript';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import type { Locale } from '@arteytierra/i18n/config';
import { traductor } from '@arteytierra/i18n/catalogo';
import { leerNumeroEscrito, leerNumeroHasta, numeroParaEditar } from '@arteytierra/i18n/numeroEscrito';
import { reescribirNumero } from '@arteytierra/i18n/numeros';
import { InformeView } from '@/components/InformeView';
import { calcularEconomia, rubrosDesdeProyecto } from '@/lib/economia';
import type { MetricasPoligono } from '@/lib/geometria';
import { azimutARumbo } from '@/lib/geometria';
import type { InformeData } from '@/lib/informe';
import type { RiegoResumen } from '@/lib/riego';
import { oracionEn, traducirAviso } from '@/lib/textos';
import { cargarCatalogo } from '@/lib/textos/cliente';
import { en } from '@/lib/textos/en';
import { pt } from '@/lib/textos/pt';

vi.mock('next/navigation', () => ({ useRouter: () => ({}), usePathname: () => '/', useSearchParams: () => new URLSearchParams() }));

const RAIZ = join(__dirname, '../../..');

/** Los que escriben o leen un número, y en qué lugar va el idioma. */
const LUGAR: Record<string, number> = {
  formatearNumero: 1, formatearDecimales: 2, formatearHasta: 2, formatearEntero: 1, formatearSinRedondear: 1,
  formatearLongitud: 1, formatearArea: 1, formatearDistancia: 1, formatearMetros: 1, formatearHa: 1,
  formatearMoneda: 2, formatearPrecio: 2, miles: 1, volumenM3: 1, caudalM3s: 1, superficie: 1,
  superficieEnHa: 1, duracionMin: 1, fmtPaso: 1, numeroConDecimales: 2, escribirIndice: 1, porcentaje: 2,
  medidasDibujo: 1, tamanoDeElemento: 1, azimutARumbo: 1,
  leerNumeroEscrito: 1, leerNumeroHasta: 2, numeroParaEditar: 2,
};

function pantallas(dir: string): string[] {
  return readdirSync(join(RAIZ, dir), { withFileTypes: true }).flatMap(e => {
    const ruta = `${dir}/${e.name}`;
    return e.isDirectory() ? pantallas(ruta) : /\.tsx?$/.test(e.name) ? [ruta] : [];
  });
}

/** Las llamadas sin idioma, y las funciones pasadas como valor, que tampoco lo llevan. */
function sinIdioma(nombre: string, fuente: string): string[] {
  const sf = ts.createSourceFile(nombre, fuente, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const importados = new Map<string, number>();
  for (const s of sf.statements) {
    if (!ts.isImportDeclaration(s)) continue;
    const b = s.importClause?.namedBindings;
    if (b && ts.isNamedImports(b)) for (const e of b.elements) {
      const lugar = LUGAR[(e.propertyName ?? e.name).text];
      if (lugar !== undefined) importados.set(e.name.text, lugar);
    }
  }
  const mal: string[] = [];
  const mirar = (n: ts.Node): void => {
    if (ts.isIdentifier(n) && importados.has(n.text) && !ts.isImportSpecifier(n.parent)
      && !(ts.isPropertyAccessExpression(n.parent) && n.parent.name === n)
      && !(ts.isPropertyAssignment(n.parent) && n.parent.name === n)) {
      const llamada = ts.isCallExpression(n.parent) && n.parent.expression === n ? n.parent : null;
      const dicho = llamada?.arguments[importados.get(n.text)!]?.getText();
      if (!dicho || /^(undefined|DEFAULT_LOCALE)$/.test(dicho)) {
        const { line } = sf.getLineAndCharacterOfPosition(n.getStart());
        mal.push(`${nombre}:${line + 1} ${(llamada ?? n).getText().slice(0, 70)}`);
      }
    }
    ts.forEachChild(n, mirar);
  };
  mirar(sf);
  return mal;
}

describe('toda pantalla dice en qué idioma escribe el número', () => {
  it('ninguna llamada se olvida del idioma', () => {
    const archivos = [...pantallas('components'), ...pantallas('hooks'), ...pantallas('app').filter(r => !r.startsWith('app/api/'))];
    expect(archivos.length).toBeGreaterThan(100);
    expect(archivos.flatMap(r => sinIdioma(r, readFileSync(join(RAIZ, r), 'utf8')))).toEqual([]);
  });

  it('y la guardia ve las dos maneras de olvidarlo', () => {
    const caso = "import { formatearNumero as f } from 'x';\nf(1); f(1, locale); [1].map(f); f(1, undefined);";
    expect(sinIdioma('x.tsx', caso)).toHaveLength(3);
  });
});

/** Lo que el catálogo escribe a mano adentro de una oración: «(9,1 m)». Lo cuida `textosEn.test.ts`. */
const A_MANO = [...Object.keys(pt), ...Object.values(en)].flatMap(k => k.split(/\{[^}]+\}|\*/)).map(x => x.trim())
  .filter(x => /\d[.,]\d/.test(x) && /[a-záéíóúñ]{3}/i.test(x)).sort((a, b) => b.length - a.length);

/** Lo impreso, renglón por renglón, sin lo escrito a mano ni los «§1.2» de una cita. */
function renglones(locale: Locale): string[] {
  const metricas = { perimetro_m: 800, linderos: Array.from({ length: 6 }, () => ({})) } as unknown as MetricasPoligono;
  const datos = {
    nombre: 'Prueba', fecha: '2026-12-31T12:00:00.000Z',
    economia: calcularEconomia({
      rubros: rubrosDesdeProyecto({ metricas, riego: { sistema: 'Pivote central', area_ha: 4 } as RiegoResumen }),
      moneda: 'USD', arsPorUsd: 1655, ingreso: { valor: 5000, moneda: 'USD' }, costoOperativo: { valor: 1000, moneda: 'USD' },
    }),
    represa: {
      capacidad_m3: 468_867, demanda_m3_mes: 120, cuenca_ha: 60.5, confiabilidad_pct: 98.5, aguanta: true,
      volumen_min_m3: 300_000, mes_critico: 8, aporte_anual_m3: 90_000,
      sobre_muro: { nivel_m: 637.4, hasta_m: 634.28, nada: false },
    },
    mojones: [[-31.9, -65], [-31.9, -64.99], [-31.89, -64.99], [-31.89, -65]]
      .map(([lat, lng], i) => ({ id: `m${i}`, numero: i + 1, lat, lng })),
  } as unknown as InformeData;
  return renderToStaticMarkup(createElement(InformeView, { datos, locale }))
    .replace(/<style[\s\S]*?<\/style>/g, '').split(/<[^>]+>/)
    // React escapa el apóstrofo como «&#x27;»: sin esto, «day's» trae un 27 que nadie imprimió.
    .map(x => x.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&'))
    .map(x => A_MANO.reduce((r, m) => r.replaceAll(m, ''), x.replace(/\u00a0/g, ' ').replace(/§[\w.]+/g, '')))
    .filter(x => /\d/.test(x));
}

/** Los números con coma o punto. Una coordenada va con punto en los tres idiomas y no cuenta. */
const conSigno = (x: string) => (x.match(/\d[\d.,]*\d/g) ?? []).filter(n => /[.,]/.test(n) && !/\.\d{5,}$/.test(n));
const alReves = (n: string) => n.replace(/[.,]/g, c => (c === '.' ? ',' : '.'));

describe('el informe dibujado en inglés', () => {
  beforeAll(() => cargarCatalogo('en'));

  it('NO TRAE NINGÚN NÚMERO A LA CASTELLANA', () => {
    const es = renglones('es').map(conSigno), en = renglones('en').map(conSigno);
    expect(es.flat().length).toBeGreaterThan(20);
    expect(en).toEqual(es.map(r => r.map(alReves)));
  });

  it('trae las mismas cifras que el castellano, con los signos cambiados', () => {
    const cifras = (l: Locale) => renglones(l).map(x => x.replace(/[^\d]/g, ''));
    expect(cifras('en')).toEqual(cifras('es'));
    const en = renglones('en').join('|');
    for (const x of ['468,867', '637.4', 'US$ 10.30', 'US$ 8,240']) expect(en).toContain(x);
    const es = renglones('es').join('|');
    for (const x of ['468.867', '637,4', 'US$ 10,30', 'US$ 8.240']) expect(es).toContain(x);
  });
});

describe('lo que un motor ya había escrito', () => {
  const en = traductor('en', {});
  it('se da vuelta una vez, con sus decimales y su unidad', () => {
    expect(reescribirNumero('1.418,4', 'en')).toBe('1,418.4');
    expect(reescribirNumero('0,450 m', 'en')).toBe('0.450 m');
    expect(reescribirNumero('-3,5', 'en')).toBe('-3.5');
    expect(reescribirNumero('9+08,30', 'en')).toBe('9+08.30');
    expect(reescribirNumero('1.418,4', 'es')).toBe('1.418,4');
    expect(reescribirNumero('1.418,4', 'pt')).toBe('1.418,4');
  });

  it('y no toca lo que no es un número escrito', () => {
    for (const x of ['1990', '2010–2020', 'M1 → M2', 'v2.0', 'Pivote, 2 posiciones', '']) expect(reescribirNumero(x, 'en')).toBe(x);
  });

  it('un aviso pasa por ahí una sola vez, venga escrito o en número', () => {
    const a = { clave: 'son {a} y {b}', datos: { a: '1.250', b: 1250.5 } };
    expect(oracionEn(en, a, { locale: 'en' })).toBe('son 1,250 y 1,250.5');
    expect(traducirAviso(en, { clave: '{a}', datos: { a: '1.250' } })).toBe('1,250');
  });
});

describe('lo que se tipea', () => {
  it('se lee como lo escribe cada idioma', () => {
    expect(leerNumeroEscrito('1,250', 'en')).toBe(1250);
    expect(leerNumeroEscrito('1.25', 'en')).toBe(1.25);
    expect(leerNumeroEscrito('1,250.5', 'en')).toBe(1250.5);
    expect(leerNumeroEscrito('1.250', 'es')).toBe(1250);
    expect(leerNumeroEscrito('1,25', 'pt')).toBe(1.25);
    expect(leerNumeroHasta('1,250', 1, 'en')).toBe(1.25);
  });

  it('y lo que el campo muestra, el campo lo vuelve a leer', () => {
    for (const l of ['es', 'en', 'pt'] as const) for (const v of [0.05, 1.25, 999.5, 1250, 1250.75, 17046.5]) {
      expect(leerNumeroEscrito(numeroParaEditar(v, 2, l), l)).toBe(v);
    }
  });
});

it('el oeste es W sólo en inglés', () => {
  expect(azimutARumbo(225.5, 'en')).toBe('S 45.5° W');
  expect(azimutARumbo(225.5, 'pt')).toBe('S 45,5° O');
  expect(azimutARumbo(225.5)).toBe('S 45,5° O');
});

/**
 * Un decimal que alguien va a leer no se escribe con punto.
 *
 * En la misma pantalla convivían «1.234 mm» —mil doscientos treinta y cuatro— y
 * «1.234 L/s» —uno coma dos—, porque el primero salía de `formatearNumero` y el
 * segundo de `toFixed` o de meter el número pelado en una plantilla. Con tres
 * decimales la lectura equivocada es por mil, y nada falla.
 *
 * El arreglo fueron unos seiscientos sitios. Este archivo es para que no vuelva
 * a hacer falta: mira las dos maneras en que se cuela, y la inversa, que es un
 * campo que no lee lo que se tipeó.
 */
import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const RAIZ = join(__dirname, '../../..');

/** Los `toFixed` que quedan son para una máquina, y cada uno dice para cuál. */
const PARA_UNA_MAQUINA: Record<string, { cuantos: number; porque: string }> = {
  'components/BandaAnual.tsx':            { cuantos: 2, porque: 'trazo SVG' },
  'components/CaminosPanel.tsx':          { cuantos: 2, porque: 'trazo SVG' },
  'components/CorteDeForrajeBloque.tsx':  { cuantos: 1, porque: 'consulta al servidor' },
  'components/PerfilPanel.tsx':           { cuantos: 2, porque: 'trazo SVG' },
  'components/RedServiciosPanel.tsx':     { cuantos: 4, porque: 'trazo SVG' },
  'components/SwalesPanel.tsx':           { cuantos: 1, porque: 'nombre de archivo' },
  'components/mapa/iconos.ts':            { cuantos: 1, porque: 'clave de caché' },
  'lib/coordenadas.ts':                   { cuantos: 1, porque: 'segundos de una coordenada' },
  'lib/demExport.ts':                     { cuantos: 1, porque: 'archivo XYZ' },
  'lib/dxf.ts':                           { cuantos: 17, porque: 'archivo de CAD' },
  'lib/elevacion/proveedores/ignfr.ts':   { cuantos: 1, porque: 'consulta al IGN' },
  'lib/masterplan.ts':                    { cuantos: 2, porque: 'clave de un borde' },
  'lib/planilla.ts':                      { cuantos: 3, porque: 'progresiva, clave y CSV' },
};

/** Números enteros por definición: un diámetro nominal, los días de una racha. */
const ENTEROS = new Set(['e.diametro_mm', 'ex.sequia.racha_max_dias']);

function fuentes(dir: string): string[] {
  return readdirSync(join(RAIZ, dir), { withFileTypes: true }).flatMap(e => {
    const r = `${dir}/${e.name}`;
    if (e.isDirectory()) return fuentes(r);
    return /\.tsx?$/.test(e.name) ? [r] : [];
  });
}

/** El código sin sus comentarios, con los renglones en su lugar. */
function codigo(ruta: string): string {
  return readFileSync(join(RAIZ, ruta), 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, c => c.replace(/[^\n]/g, ''))
    .replace(/(^|\s)\/\/.*$/gm, '$1');
}

/** Dónde empieza la expresión a la que se le pide el `toFixed` que está en `fin`. */
function inicio(s: string, fin: number): number {
  let i = fin, hondo = 0;
  for (; i > 0; i--) {
    const c = s[i - 1]!;
    if (c === ')' || c === ']') hondo++;
    else if (c === '(' || c === '[') { if (hondo === 0) break; hondo--; }
    else if (hondo === 0 && !/[\w.!?$]/.test(c)) break;
  }
  return i;
}

// `app/api` contesta JSON y arma claves y direcciones: no escribe para nadie.
const ARCHIVOS = ['components', 'lib', 'hooks', 'app'].flatMap(fuentes)
  .filter(f => !f.startsWith('app/api/'))
  .map(ruta => ({ ruta, s: codigo(ruta) }));

describe('un decimal que se lee va con la coma', () => {
  it('NO HAY UN `toFixed` NUEVO EN UN TEXTO', () => {
    const cuenta: Record<string, number> = {};
    for (const { ruta, s } of ARCHIVOS) {
      for (const m of s.matchAll(/\.toFixed\(/g)) {
        const desde = inicio(s, m.index);
        const antes = s.slice(Math.max(0, desde - 12), desde).trimEnd();
        // `+x.toFixed(1)` y `Number(x.toFixed(1))` redondean: dan un número.
        if (/(?:^|[^\w)\]])\+$/.test(antes) || /(?:Number|parseFloat)\($/.test(antes)) continue;
        // Una coordenada se escribe con punto en todos los idiomas.
        if (/\b(?:lat|lng|lon)(?:[A-Z]\w*|itude|gitude)?[!)]*$/.test(s.slice(desde, m.index))) continue;
        cuenta[ruta] = (cuenta[ruta] ?? 0) + 1;
      }
    }
    const esperado = Object.fromEntries(
      Object.entries(PARA_UNA_MAQUINA).map(([f, v]) => [f, v.cuantos]),
    );
    expect(cuenta, 'para leer va `formatearDecimales`; si es para una máquina, sumalo a la tabla')
      .toEqual(esperado);
  });

  it('NI UN NÚMERO PELADO CON SU UNIDAD AL LADO', () => {
    // `{res.area_ha} ha` imprime «12.5 ha». El nombre del campo dice la unidad,
    // así que alcanza con mirar el texto: no hacen falta los tipos. Con un `=`
    // adelante es el valor de un atributo, y lo escribe el que lo recibe.
    const pelado = /(?<!=)\{\s*([\w.!?[\]]+_(?:m|ha|mm|cm|km|m2|m3|ls|lh|pct|kg|kw|mca|ms|dias|deg|kwh)!?)\s*\}(?=\s*[a-zA-Z%°·–<])/g;
    const hallados = ARCHIVOS.flatMap(({ ruta, s }) =>
      [...s.matchAll(pelado)].filter(m => !ENTEROS.has(m[1]!)).map(m => `${ruta}: {${m[1]}}`));
    expect(hallados, 'va con `formatearNumero`').toEqual([]);
  });

  it('NI UN CAMPO QUE LEA «1.200» COMO UNO COMA DOS', () => {
    // Lo que hacían los nativos está medido en la cabecera de `EntradaNumero`.
    const nativos = ARCHIVOS.filter(({ s }) => /type=\{?["'`]number/.test(s)).map(({ ruta }) => ruta);
    expect(nativos, 'va con `EntradaNumero`').toEqual([]);
  });
});

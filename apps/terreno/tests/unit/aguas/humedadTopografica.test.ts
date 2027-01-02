import { describe, expect, it } from 'vitest';
import type { GrillaElevacion } from '../../../lib/grillaElevacion';
import {
  PLANTILLAS_HUMEDAD, calcularHumedad, indiceTopografico, repartirAgua, saberesDeLosBajos,
} from '../../../lib/humedadTopografica';
import type { DatosShader } from '../../../lib/shaders';

const M = 111_320;

/** Una grilla sobre el ecuador, para que un grado mida lo mismo a los dos lados. */
function grilla(n: number, paso: number, z: (x: number, y: number) => number): GrillaElevacion {
  const medio = ((n - 1) * paso) / 2 / M;
  const elev = new Float64Array(n * n);
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) elev[r * n + c] = z(c * paso, r * paso);
  return { rows: n, cols: n, latMin: -medio, latMax: medio, lngMin: 0, lngMax: 2 * medio, elev,
    elev_min: Math.min(...elev), elev_max: Math.max(...elev) };
}

function shader(g: GrillaElevacion, fuente?: DatosShader['fuente'], dentro?: (r: number, c: number) => boolean): DatosShader {
  const d = (g.latMax - g.latMin) / (g.rows - 1);
  const celdas: DatosShader['celdas'] = [];
  for (let r = 0; r < g.rows; r++) for (let c = 0; c < g.cols; c++) {
    const lat = g.latMin + r * d, lng = g.lngMin + c * d;
    celdas.push({ row: r, col: c, latMin: lat - d / 2, latMax: lat + d / 2, lngMin: lng - d / 2, lngMax: lng + d / 2,
      elevation: g.elev[r * g.cols + c]!, pendiente_pct: 0, dentro: dentro ? dentro(r, c) : undefined });
  }
  return { celdas, elev_min: g.elev_min, elev_max: g.elev_max, pend_max: 0, fuente };
}

describe('el reparto del agua: Qin et al. (2007), figura 3', () => {
  // Celda de 1 m. La de al lado, la de abajo y la diagonal, en cotas.
  it.each([
    { lado: 99.5,  diagonal: 99,    aLado: 9.0,  aDiagonal: 82.1 },
    { lado: 99.9,  diagonal: 99.8,  aLado: 27.8, aDiagonal: 44.5 },
    { lado: 99.97, diagonal: 99.94, aLado: 31.5, aDiagonal: 37.1 },
  ])('con $lado al lado y $diagonal en diagonal', ({ lado, diagonal, aLado, aDiagonal }) => {
    const r = repartirAgua([100 - lado, 100 - lado, (100 - diagonal) / Math.SQRT2], [0.5, 0.5, 0.354]);
    // Publicado con un decimal, y sumando 100,1: se admite una unidad del último.
    expect(Math.abs(r[0]! * 100 - aLado)).toBeLessThan(0.1);
    expect(Math.abs(r[1]! * 100 - aLado)).toBeLessThan(0.1);
    expect(Math.abs(r[2]! * 100 - aDiagonal)).toBeLessThan(0.1);
    expect(r.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 12);
  });

  it('en un llano el agua no va a ningún lado', () => {
    expect(repartirAgua([0, -0.1], [0.5, 0.5])).toEqual([0, 0]);
  });
});

describe('el índice contra el plano de valor conocido: Qin et al. (2009), figura 1d y tabla 1', () => {
  // z = 0,3x + 0,2y + 100 en 600 × 600 m. La ladera que aporta es la distancia,
  // cuesta arriba, hasta el borde; de ahí sale el valor exacto.
  const tan = Math.hypot(0.3, 0.2);
  const exacto = (x: number, y: number) => Math.log(Math.min((600 - x) / 0.3, (600 - y) / 0.2));

  it.each([10, 20, 30])('con celda de %i m', (paso) => {
    const n = 600 / paso;
    const { indice } = indiceTopografico(grilla(n, paso, (x, y) => 0.3 * x + 0.2 * y + 100));
    let suma = 0, peor = 0;
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      const e = exacto(c * paso, r * paso) - indice[r * n + c]!;
      suma += e * e; peor = Math.max(peor, Math.abs(e));
    }
    // Ellos publican 0,076 a 0,085 a estas resoluciones, sin decir en qué punto de
    // la celda toman la cota. El D8 les da de 0,44 a 0,48 y el reparto clásico, 0,21 a 0,24.
    expect(Math.sqrt(suma / (n * n))).toBeLessThan(0.11);
    expect(peor).toBeLessThan(0.3);   // la primera celda bajo el filo
  });

  it('el valor exacto es el de la definición', () => {
    // A 300 m de los dos bordes: 300/0,3 · tan de ladera sobre tan.
    expect(exacto(300, 300)).toBeCloseTo(Math.log((300 / (0.3 / tan)) / tan), 12);
  });
});

describe('el índice en un valle', () => {
  const valle = grilla(41, 15, (x, y) => 200 + Math.abs(x - 300) * 0.1 + y * 0.03);

  it('el fondo es más húmedo que la ladera, y más abajo que arriba', () => {
    const { orden } = calcularHumedad(shader(valle));
    expect(orden!.get('10,20')!).toBeGreaterThan(0.95);
    expect(orden!.get('10,20')!).toBeGreaterThan(orden!.get('10,8')!);
    expect(orden!.get('5,20')!).toBeGreaterThanOrEqual(orden!.get('35,20')!);
  });

  it('un bajo cerrado sale húmedo y no como un hueco', () => {
    const { orden } = calcularHumedad(shader(grilla(41, 15, (x, y) => 200 + Math.hypot(x - 300, y - 300) * 0.05)));
    expect(orden!.get('20,20')!).toBeGreaterThan(0.95);
  });

  it('el orden se toma adentro del predio y va de 0 a 1', () => {
    const adentro = (r: number, c: number) => r >= 10 && r <= 30 && c >= 10 && c <= 30;
    const { orden } = calcularHumedad(shader(valle, undefined, adentro));
    const v = [...orden!].filter(([k]) => adentro(...(k.split(',').map(Number) as [number, number]))).map(([, x]) => x);
    expect(Math.min(...v)).toBe(0);
    expect(Math.max(...v)).toBeLessThanOrEqual(1);
    expect(v.filter(x => x >= 0.8).length / v.length).toBeGreaterThan(0.15);
    expect(v.filter(x => x >= 0.8).length / v.length).toBeLessThan(0.3);
  });
});

describe('cuándo no dibuja y qué avisa', () => {
  const claves = (d: DatosShader) => calcularHumedad(d).avisos.map(a => a.clave);

  it('un campo llano con el modelo global no se dibuja, y dice los dos números', () => {
    const h = calcularHumedad(shader(grilla(30, 30, (x) => 100 + x * 0.002), 'glo30'));
    expect(h.orden).toBeNull();
    // 2 m al 90 % punto a punto: 2 · √2 · 2/1,64.
    expect(h.avisos).toEqual([{ clave: PLANTILLAS_HUMEDAD.sin_desnivel, datos: { desnivel: 1.6, error: 3.4 } }]);
  });

  it('el mismo campo con un relieve que no publica su error se dibuja avisando', () => {
    const h = calcularHumedad(shader(grilla(30, 30, (x) => 100 + x * 0.002), 'usuario'));
    expect(h.orden).not.toBeNull();
    expect(h.avisos.map(a => a.clave)).toContain(PLANTILLAS_HUMEDAD.sin_exactitud);
  });

  it('avisa que le falta agua cuando la ladera sigue afuera, y no en una loma entera', () => {
    expect(claves(shader(grilla(30, 30, (x) => 100 + x * 0.1)))).toContain(PLANTILLAS_HUMEDAD.agua_de_afuera);
    expect(claves(shader(grilla(31, 30, (x, y) => 200 - Math.hypot(x - 450, y - 450) * 0.1)))).not.toContain(PLANTILLAS_HUMEDAD.agua_de_afuera);
  });

  it('avisa que el modelo de superficie lee los árboles como lomas', () => {
    expect(claves(shader(grilla(30, 30, (x) => 100 + x * 0.1), 'glo30'))).toContain(PLANTILLAS_HUMEDAD.superficie);
  });

  it('con cuatro puntos no compara nada', () => {
    expect(claves(shader(grilla(4, 30, (x) => x)))).toEqual([PLANTILLAS_HUMEDAD.pocas_celdas]);
  });

  it('cada aviso trae un valor para cada marca', () => {
    for (const d of [
      shader(grilla(30, 30, (x) => 100 + x * 0.002), 'glo30'), shader(grilla(30, 30, (x) => 100 + x * 0.1), 'glo30'),
    ]) for (const a of calcularHumedad(d).avisos) {
      for (const [, marca] of a.clave.matchAll(/\{(\w+)\}/g)) expect(a.datos).toHaveProperty(marca!);
    }
  });
});

describe('los saberes de los bajos', () => {
  const con = (...practicas: string[]) => ({ saberes: practicas.map(p => ({ cultura: 'x', practicas: p })) });

  it('trae los que nombran un lugar húmedo y deja los demás', () => {
    expect(saberesDeLosBajos(con('Uso de mallines como reserva forrajera.', 'Cortinas contra el viento.'))).toHaveLength(1);
    expect(saberesDeLosBajos(con('Camellones y qochas para amortiguar heladas.'))).toHaveLength(1);
    expect(saberesDeLosBajos(con('Trabajos bajo cubierta con bajo consumo.'))).toEqual([]);
    expect(saberesDeLosBajos(null)).toEqual([]);
  });
});


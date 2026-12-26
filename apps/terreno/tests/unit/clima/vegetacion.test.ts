import { describe, expect, it } from 'vitest';
import { CLASES_SCL_EXCLUIDAS } from '@/lib/satelite';
import type { Aviso } from '@/lib/aviso';
import {
  anioPorAnio, compararLluvia, compararMes, correrMes, evalscriptVegetacion,
  incertidumbreDelIndice, interpretarVegetacion, leerVegetacion, lluviaHasta,
  lluviaMensual, mesDeLectura, mesPorMes, ndmi, ndvi, resolucionPara,
  tendenciaDelVigor, ultimoAnio,
  ANIOS_PARA_COMPARAR, BANDAS_VEGETACION, CAMBIO_MINIMO_INDICE, CLASES_SCL_SIN_TIERRA,
  DESPEJADO_MINIMO_PCT, MESES_EN_COMUN, PIXELES_MINIMOS, PLANTILLAS_IR_A_VER_VEGETACION,
  PLANTILLAS_PORQUE, PLANTILLAS_VEGETACION, RESOLUCION_VEGETACION_M,
  type FechaVegetacion, type MesVegetacion,
} from '@/lib/vegetacion';

const HOY = new Date('2026-12-26T12:00:00Z');

/** Meses con vigor dado por una función del año y del mes (1 a 12). */
function meses(
  desde: number, hasta: string, valor: (anio: number, mes: number) => number | null,
): MesVegetacion[] {
  const salida: MesVegetacion[] = [];
  for (let m = `${desde}-01`; m <= hasta; m = correrMes(m, 1)) {
    const v = valor(Number(m.slice(0, 4)), Number(m.slice(5)));
    if (v !== null) salida.push({ mes: m, vigor: v, humedad: v - 0.2, fechas: 4 });
  }
  return salida;
}

/** Lluvia de cada mes desde noviembre de 2016. */
function lluvias(mm: (anio: number, mes: number) => number): Record<string, number> {
  const salida: Record<string, number> = {};
  for (let m = '2016-10'; m <= '2026-12'; m = correrMes(m, 1)) {
    salida[m] = mm(Number(m.slice(0, 4)), Number(m.slice(5)));
  }
  return salida;
}

const base = { pixeles: 2_500, resolucion_m: 20 };

describe('los índices', () => {
  // Reflectancias de superficie típicas: vegetación sana 0,05 de rojo y 0,35 de
  // infrarrojo; suelo desnudo 0,20 y 0,30; agua 0,03 y 0,01.
  it('la vegetación sana da alto, el suelo desnudo bajo y el agua negativo', () => {
    expect(ndvi(0.35, 0.05)).toBeCloseTo(0.75, 2);
    expect(ndvi(0.30, 0.20)).toBeCloseTo(0.20, 2);
    expect(ndvi(0.01, 0.03)!).toBeLessThan(0);
  });

  it('la hoja con agua da más humedad que la seca', () => {
    // El agua de la hoja absorbe el infrarrojo de onda corta.
    expect(ndmi(0.35, 0.18)!).toBeGreaterThan(ndmi(0.35, 0.32)!);
  });

  it('sin señal no hay índice, y no es cero', () => {
    expect(ndvi(0, 0)).toBeNull();
    expect(ndvi(NaN, 0.1)).toBeNull();
  });

  it('el cambio mínimo sale de propagar el requisito de la ESA', () => {
    // Del pasto ralo al monte cerrado: (infrarrojo, rojo).
    const casos: [number, number][] = [[0.18, 0.06], [0.25, 0.06], [0.35, 0.05], [0.40, 0.03]];
    const us = casos.map(([a, b]) => incertidumbreDelIndice(a, b));
    expect(Math.min(...us)).toBeGreaterThan(0.015);
    expect(Math.max(...us)).toBeLessThan(0.065);
    expect(us[0]!).toBeGreaterThan(CAMBIO_MINIMO_INDICE);
    expect(us[2]!).toBeLessThan(CAMBIO_MINIMO_INDICE);
  });
});

describe('el evalscript', () => {
  const ev = evalscriptVegetacion();
  /** Es JavaScript: se corre, en vez de leerlo. */
  const { evaluatePixel, setup } = new Function(
    `${ev.replace('//VERSION=3', '')}; return { evaluatePixel, setup };`,
  )() as {
    evaluatePixel: (s: Record<string, number>) => {
      vigor: number[]; humedad: number[]; predio: number[]; dataMask: number[];
    };
    setup: () => { input: { bands: string[] }[]; output: { id: string; bands: unknown }[] };
  };
  const pasto = { B04: 0.05, B08: 0.35, B8A: 0.36, B11: 0.20, SCL: 4, dataMask: 1 };

  it('pide las bandas declaradas', () => {
    expect(setup().input[0]!.bands).toEqual([...BANDAS_VEGETACION]);
  });

  it('calcula los dos índices sobre un píxel de pasto', () => {
    const r = evaluatePixel(pasto);
    expect(r.vigor[0]).toBeCloseTo(ndvi(0.35, 0.05)!, 6);
    expect(r.humedad[0]).toBeCloseTo(ndmi(0.36, 0.20)!, 6);
    expect(r.dataMask).toEqual([1, 1, 1]);
  });

  it('una nube no entra en los índices y cuenta como tapado', () => {
    for (const SCL of CLASES_SCL_EXCLUIDAS) {
      const r = evaluatePixel({ ...pasto, SCL });
      expect(r.predio).toEqual([0]);
      expect(r.dataMask).toEqual([0, 0, 1]);
    }
  });

  it('el agua no entra en los índices pero está a la vista', () => {
    // Si entrara, la represa que se llena bajaría el vigor del predio.
    const r = evaluatePixel({ ...pasto, SCL: 6 });
    expect(r.predio).toEqual([1]);
    expect(r.dataMask).toEqual([0, 0, 1]);
    expect(CLASES_SCL_SIN_TIERRA).toContain(6);
  });

  it('afuera del predio no cuenta para nada', () => {
    expect(evaluatePixel({ ...pasto, dataMask: 0 }).dataMask).toEqual([0, 0, 0]);
  });

  it('un píxel sin señal queda enmascarado y no vale cero', () => {
    const r = evaluatePixel({ ...pasto, B04: 0, B08: 0 });
    expect(r.dataMask[0]).toBe(0);
  });
});

describe('la resolución', () => {
  const cuadrado = (lado_m: number) => {
    const d = lado_m / 110_540;
    const e = lado_m / (111_320 * Math.cos((31 * Math.PI) / 180));
    return [
      { lat: -31, lng: -64 }, { lat: -31, lng: -64 + e },
      { lat: -31 - d, lng: -64 + e }, { lat: -31 - d, lng: -64 },
    ];
  };

  it('un predio común se mide a 20 m', () => {
    expect(resolucionPara(cuadrado(1_000))).toBe(RESOLUCION_VEGETACION_M);
    expect(resolucionPara(cuadrado(3_900))).toBe(20);
  });

  it('uno enorme, con píxeles más grandes', () => {
    // 10.000 ha: 10 km de lado en 200 × 200 píxeles.
    expect(resolucionPara(cuadrado(9_990))).toBe(50);
  });

  it('un contorno vacío no revienta', () => {
    expect(resolucionPara([])).toBe(20);
  });
});

describe('interpretar la respuesta', () => {
  const intervalo = (
    desde: string, vigor: unknown, humedad: unknown, visto: unknown,
    { muestras = 1000, fuera = 200 } = {},
  ) => ({
    interval: { from: desde, to: desde },
    outputs: {
      vigor: { bands: { B0: { stats: { mean: vigor, sampleCount: muestras, noDataCount: fuera } } } },
      humedad: { bands: { B0: { stats: { mean: humedad, sampleCount: muestras, noDataCount: fuera } } } },
      predio: { bands: { B0: { stats: { mean: visto, sampleCount: muestras, noDataCount: fuera } } } },
    },
  });

  it('lee las tres salidas', () => {
    const r = interpretarVegetacion({ data: [intervalo('2026-11-02T00:00:00Z', 0.5123, 0.1, 0.95)] });
    expect(r).toEqual([{
      desde: '2026-11-02T00:00:00Z', vigor: 0.512, humedad: 0.1, despejado_pct: 95,
    }]);
  });

  it('una fecha enteramente tapada se conserva como tapada', () => {
    // El servicio devuelve la media de nada como el texto "NaN".
    const r = interpretarVegetacion({ data: [intervalo('2026-11-02T00:00:00Z', 'NaN', 'NaN', 0)] });
    expect(r).toEqual([{
      desde: '2026-11-02T00:00:00Z', vigor: null, humedad: null, despejado_pct: 0,
    }]);
  });

  it('con poco a la vista no hay medición, aunque venga un número', () => {
    const r = interpretarVegetacion({ data: [intervalo('2026-11-02T00:00:00Z', 0.7, 0.3, 0.6)] });
    expect(r[0]).toMatchObject({ vigor: null, humedad: null, despejado_pct: 60 });
    expect(60).toBeLessThan(DESPEJADO_MINIMO_PCT);
  });

  it('se saltea los intervalos con error o sin un píxel del predio, y ordena', () => {
    const r = interpretarVegetacion({
      data: [
        { interval: { from: '2026-01-01T00:00:00Z' }, error: { type: 'BAD_REQUEST' } },
        intervalo('2026-03-07T00:00:00Z', 0.4, 0.1, 1),
        intervalo('2026-02-05T00:00:00Z', 0.4, 0.1, 1),
        intervalo('2026-04-01T00:00:00Z', 0.4, 0.1, 1, { muestras: 100, fuera: 100 }),
      ],
    });
    expect(r.map((f) => f.desde.slice(0, 7))).toEqual(['2026-02', '2026-03']);
  });

  it('sin datos devuelve vacío', () => {
    for (const x of [null, {}, { data: 'x' }]) expect(interpretarVegetacion(x)).toEqual([]);
  });
});

describe('mes por mes', () => {
  const f = (desde: string, vigor: number | null, humedad: number | null = null): FechaVegetacion =>
    ({ desde, vigor, humedad, despejado_pct: vigor === null ? 10 : 100 });

  it('es la mediana, así una fecha con bruma no corre el mes', () => {
    const r = mesPorMes([
      f('2026-11-02', 0.50, 0.1), f('2026-11-07', 0.20, 0.0), f('2026-11-12', 0.52, 0.2),
    ]);
    expect(r).toEqual([{ mes: '2026-11', vigor: 0.50, humedad: 0.1, fechas: 3 }]);
  });

  it('un mes tapado no aparece, ni en cero', () => {
    const r = mesPorMes([f('2026-10-02', 0.4), f('2026-11-02', null), f('2026-12-02', 0.6)]);
    expect(r.map((m) => m.mes)).toEqual(['2026-10', '2026-12']);
  });

  it('corre los meses cruzando el año', () => {
    expect(correrMes('2026-01', -2)).toBe('2025-11');
    expect(correrMes('2026-12', 1)).toBe('2027-01');
    expect(correrMes('2026-07', -12)).toBe('2025-07');
  });

  it('le da cinco días al mes que terminó antes de leerlo', () => {
    expect(mesDeLectura(new Date('2026-12-26T00:00:00Z'))).toBe('2026-11');
    expect(mesDeLectura(new Date('2026-12-03T00:00:00Z'))).toBe('2026-10');
    expect(mesDeLectura(new Date('2026-12-06T00:00:00Z'))).toBe('2026-11');
    expect(mesDeLectura(new Date('2026-01-10T00:00:00Z'))).toBe('2025-12');
  });
});

describe('la lluvia', () => {
  const diaria = (mes: string, dias: number, mm: number) =>
    Object.fromEntries(Array.from({ length: dias }, (_, i) =>
      [`${mes}${String(i + 1).padStart(2, '0')}`, mm]));

  it('suma los días de un mes completo', () => {
    expect(lluviaMensual(diaria('202611', 30, 2.5))).toEqual({ '2026-11': 75 });
  });

  it('un mes con días sin dato no es un mes seco: no entra', () => {
    const d = { ...diaria('202612', 31, 3), '20261230': -999, '20261231': -999 };
    expect(lluviaMensual(d)).toEqual({});
  });

  it('cuenta los días de febrero, también en bisiesto', () => {
    expect(lluviaMensual(diaria('202402', 28, 1))).toEqual({});
    expect(lluviaMensual(diaria('202402', 29, 1))).toEqual({ '2024-02': 29 });
    expect(lluviaMensual(diaria('202302', 28, 1))).toEqual({ '2023-02': 28 });
  });

  it('la suma hacia atrás cruza el año y no rellena', () => {
    const l = { '2025-11': 50, '2025-12': 60, '2026-01': 70 };
    expect(lluviaHasta(l, '2026-01', 3)).toBe(180);
    expect(lluviaHasta(l, '2026-01', 4)).toBeNull();
  });
});

describe('la comparación con los otros años', () => {
  it('compara noviembre con noviembre', () => {
    const m = meses(2020, '2026-11', (a, n) => (n === 11 ? 0.4 + (a - 2020) * 0.01 : 0.9));
    const c = compararMes(m, '2026-11', 'vigor')!;
    expect(c.anios).toEqual([2020, 2021, 2022, 2023, 2024, 2025]);
    expect(c.max).toBeCloseTo(0.45, 6);
    expect(c.mediana).toBeCloseTo(0.425, 6);
    expect(c.valor).toBeCloseTo(0.46, 6);
    expect(c.posicion).toBe('parecido');
  });

  it('la lluvia se compara con los mismos años que el vigor', () => {
    // 2018 fue lluviosísimo, pero ese año el mes no tuvo una pasada despejada.
    const l = lluvias((a) => (a === 2018 ? 500 : 60));
    expect(compararLluvia(l, '2026-11', [2019, 2020, 2021])).toEqual({
      mm: 180, mediana: 180, posicion: 'parecida',
    });
  });

  it('en un lugar donde esos meses no llueve, no divide por cero', () => {
    const seco = lluvias(() => 0);
    expect(compararLluvia(seco, '2026-08', [2019, 2020, 2021])!.posicion).toBe('parecida');
    const uno = lluvias((a) => (a === 2026 ? 10 : 0));
    expect(compararLluvia(uno, '2026-08', [2019, 2020, 2021])!.posicion).toBe('mas');
  });

  it('con pocos años de lluvia no compara', () => {
    expect(compararLluvia(lluvias(() => 60), '2026-11', [2024, 2025])).toBeNull();
  });
});

describe('la lectura', () => {
  const normal = (n: number) => 0.4 + 0.1 * Math.cos(((n - 1) / 12) * 2 * Math.PI);
  const armar = (
    delta: number, mm2026: number,
    { desde = 2018, hum = 0 }: { desde?: number; hum?: number } = {},
  ) => ({
    ...base,
    meses: meses(desde, '2026-11', (a, n) => normal(n) + (a === 2026 ? delta : 0))
      .map((m) => (m.mes === '2026-11' ? { ...m, humedad: m.humedad! - delta + hum } : m)),
    lluvia: lluvias((a) => (a === 2026 ? mm2026 : 60)),
  });

  const CASOS = {
    chico: { ...base, pixeles: PIXELES_MINIMOS - 1, meses: [], lluvia: {} },
    vacio: { ...base, meses: [], lluvia: {} },
    sin_mes: {
      ...base, lluvia: {},
      meses: meses(2018, '2026-11', (a, n) => (a === 2026 && n === 11 ? null : normal(n))),
    },
    joven: armar(0, 60, { desde: 2025 }),
    sin_lluvia: { ...armar(-0.1, 60), lluvia: {} },
    abajo_seco: armar(-0.1, 30, { hum: -0.1 }),
    abajo_normal: armar(-0.1, 60),
    igual_seco: armar(0, 30),
    igual_normal: armar(0, 60),
    igual_humedo: armar(0, 90, { hum: 0.1 }),
    arriba_humedo: armar(0.1, 90),
    arriba_normal: armar(0.1, 60),
  };

  const claves = (caso: keyof typeof CASOS) =>
    leerVegetacion(CASOS[caso], HOY).avisos
      .flatMap((a) => [a.aviso, a.porque, a.mirar])
      .filter((a): a is Aviso => a !== null);

  it('en una seca, menos vigor no es mal manejo', () => {
    const r = leerVegetacion(CASOS.abajo_seco, HOY);
    expect(r.mes).toBe('2026-11');
    expect(r.vigor!.posicion).toBe('abajo');
    expect(r.lluvia).toEqual({ mm: 90, mediana: 180, posicion: 'menos' });
    expect(r.avisos[0]!.porque!.clave).toBe(PLANTILLAS_PORQUE.abajo_menos);
    expect(r.avisos[0]!.mirar).toBeNull();
  });

  it('si llovió lo de siempre y está más apagado, manda a ver', () => {
    const r = leerVegetacion(CASOS.abajo_normal, HOY);
    expect(r.avisos[0]!.porque!.clave).toBe(PLANTILLAS_PORQUE.abajo_igual);
    expect(r.avisos[0]!.mirar!.clave).toBe(PLANTILLAS_IR_A_VER_VEGETACION.abajo);
  });

  it('en un año llovedor, más vigor todavía no es una mejora', () => {
    const r = leerVegetacion(CASOS.arriba_humedo, HOY);
    expect(r.avisos[0]!.porque!.clave).toBe(PLANTILLAS_PORQUE.arriba_mas);
    expect(r.avisos[0]!.mirar).toBeNull();
  });

  it('nombra los tres meses de lluvia que miró', () => {
    const r = leerVegetacion(CASOS.igual_normal, HOY);
    expect(r.avisos[0]!.porque!.rotulos).toEqual({ desde: 'septiembre', hasta: 'noviembre' });
    expect(r.avisos[0]!.aviso.rotulos).toEqual({ mes: 'noviembre' });
  });

  it('sin historia no dice si es mucho o poco', () => {
    const [unico, ...resto] = claves('joven');
    expect(resto).toEqual([]);
    expect(unico!.clave).toBe(PLANTILLAS_VEGETACION.sin_historia);
    expect(unico!.datos).toMatchObject({ n: 1, minimo: ANIOS_PARA_COMPARAR });
  });

  it('un mes sin pasadas no se completa con los de al lado', () => {
    expect(claves('sin_mes').map((a) => a.clave)).toEqual([PLANTILLAS_VEGETACION.sin_mes]);
  });

  describe('el contrato de las plantillas', () => {
    const declaradas = [
      ...Object.values(PLANTILLAS_VEGETACION), ...Object.values(PLANTILLAS_PORQUE),
      ...Object.values(PLANTILLAS_IR_A_VER_VEGETACION),
    ];
    const todos = (Object.keys(CASOS) as (keyof typeof CASOS)[]).flatMap(claves);

    it('declaradas y alcanzables son el mismo conjunto', () => {
      expect([...new Set(todos.map((a) => a.clave))].sort()).toEqual([...declaradas].sort());
    });

    it('cada marca tiene su valor', () => {
      for (const a of todos) {
        for (const [, marca] of a.clave.matchAll(/\{(\w+)\}/g)) {
          const v = a.datos?.[marca!] ?? a.rotulos?.[marca!];
          expect(v, `falta {${marca}} en: ${a.clave}`).toBeDefined();
          expect(String(v)).not.toMatch(/NaN|undefined|null/);
        }
      }
    });
  });
});

describe('el último año contra su historia', () => {
  it('son doce puntos, con banda sólo donde hay años para armarla', () => {
    const m = meses(2022, '2026-11', (a, n) => (a === 2023 && n === 3 ? null : 0.3 + a / 1e4));
    const p = ultimoAnio({ meses: m, lluvia: {} }, '2026-11', 'vigor');
    expect(p).toHaveLength(12);
    expect(p[0]!.mes).toBe('2025-12');
    expect(p[11]!.mes).toBe('2026-11');
    // Diciembre de 2025 tiene tres diciembres anteriores: 2022, 2023 y 2024.
    expect(p[0]!.min).toBeCloseTo(0.3 + 0.2022, 6);
    // Marzo de 2026 tiene 2022, 2024 y 2025: el que falta no se inventa.
    expect(p[3]!.min).toBeCloseTo(0.3 + 0.2022, 6);
    expect(p[3]!.lluvia_mm).toBeNull();
  });
});

describe('año por año', () => {
  const estacional = (n: number) => 0.4 + 0.2 * Math.cos(((n - 1) / 12) * 2 * Math.PI);

  it('arma años de doce meses que terminan en el mismo mes', () => {
    const s = anioPorAnio(
      { meses: meses(2017, '2026-11', (_, n) => estacional(n)), lluvia: lluvias(() => 50) },
      '2026-11',
    );
    expect(s.serie.map((a) => a.hasta)).toEqual([
      '2017-11', '2018-11', '2019-11', '2020-11', '2021-11',
      '2022-11', '2023-11', '2024-11', '2025-11', '2026-11',
    ]);
    // 2017 empieza en enero, así que diciembre no está en todos.
    expect(s.meses).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
    // La lluvia es la de los doce meses, no sólo la de los meses en común.
    expect(s.serie.every((a) => a.lluvia_mm === 600)).toBe(true);
  });

  it('el año al que las nubes le taparon el verano no sale peor', () => {
    // El verano es la parte verde y la más nublada. Promediando lo que hay, a
    // 2022 le daría un vigor más bajo sin que el campo haya cambiado nada.
    const m = meses(2018, '2026-11', (a, n) => (a === 2022 && n <= 2 ? null : estacional(n)));
    const s = anioPorAnio({ meses: m, lluvia: {} }, '2026-11');
    expect(s.meses).not.toContain(1);
    const valores = s.serie.map((a) => a.valor);
    expect(Math.max(...valores) - Math.min(...valores)).toBeLessThan(1e-9);
  });

  it('un año casi sin pasadas no deja sin meses en común a los demás', () => {
    const m = meses(2017, '2026-11', (a, n) => {
      if (a === 2020 && [2, 5, 8].includes(n)) return null;
      if (a === 2021 && [1, 4, 7].includes(n)) return null;
      if (a === 2022 && [3, 6, 9].includes(n)) return null;
      return estacional(n);
    });
    const s = anioPorAnio({ meses: m, lluvia: {} }, '2026-11');
    expect(s.meses.length).toBeGreaterThanOrEqual(MESES_EN_COMUN);
    expect(s.serie.length).toBeGreaterThanOrEqual(8);
  });

  it('sin meses no hay serie', () => {
    expect(anioPorAnio({ meses: [], lluvia: {} }, '2026-11')).toEqual({ serie: [], meses: [] });
  });
});

describe('la tendencia, de punta a punta', () => {
  const estacional = (n: number) => 0.4 + 0.15 * Math.cos(((n - 1) / 12) * 2 * Math.PI);
  /** Lluvia que cambia de un año al otro sin ir para ningún lado. */
  const MM: Record<number, number> = {
    2016: 50, 2017: 42, 2018: 61, 2019: 38, 2020: 72, 2021: 51, 2022: 46, 2023: 65, 2024: 39, 2025: 56, 2026: 48,
  };
  /** Un temblor chico y fijo por año, para que no sea una recta perfecta. */
  const TEMBLOR: Record<number, number> = {
    2017: 0.004, 2018: -0.006, 2019: 0.003, 2020: -0.002, 2021: 0.006,
    2022: -0.005, 2023: 0.002, 2024: -0.004, 2025: 0.005, 2026: -0.001,
  };
  const serie = (porAnio: number) => {
    const lluvia = lluvias((a) => MM[a]!);
    return {
      lluvia,
      meses: meses(2017, '2026-11', (a, n) =>
        estacional(n) + 0.15 * Math.log(MM[a]! / 50) + TEMBLOR[a]! + porAnio * (a - 2017)),
    };
  };

  it('un campo que sólo sigue a la lluvia no mejora ni empeora', () => {
    const t = tendenciaDelVigor(serie(0), HOY);
    expect(t.camino).toBe('residuos');
    expect(t.veredicto).toBe('sin_tendencia');
    expect(t.anios).toBeGreaterThanOrEqual(8);
  });

  it('uno que se recupera se ve, con la lluvia descontada', () => {
    const t = tendenciaDelVigor(serie(0.01), HOY);
    expect(t.veredicto).toBe('mejora');
    expect(t.por_anio!).toBeGreaterThan(0.006);
    expect(t.por_anio!).toBeLessThan(0.013);
  });

  it('y uno que se degrada también', () => {
    expect(tendenciaDelVigor(serie(-0.01), HOY).veredicto).toBe('empeora');
  });

  it('con tres años dice que faltan años', () => {
    const corta = { ...serie(0.01), meses: serie(0.01).meses.filter((m) => m.mes >= '2023-12') };
    expect(tendenciaDelVigor(corta, HOY).veredicto).toBe('pocos_anios');
  });
});

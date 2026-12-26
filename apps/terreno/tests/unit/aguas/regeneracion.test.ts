import { describe, expect, it } from 'vitest';
import { paraLeer, textoDeAviso, type Aviso } from '@/lib/aviso';
import type { EntradaBitacora } from '@/lib/bitacora';
import { COBERTURAS, escurrimientoSCS, type GrupoHidro } from '@/lib/cuenca';
import { T_POR_DEFECTO } from '@/lib/hidrologiaPredio';
import {
  condicionDelSuelo, cuandoRepetir, elPeorManda, errorEntreDosMediciones,
  indicadorRegeneracion, lugaresMedidos, lugarQueManda, medicionesDeSuelo, mismaEpoca,
  numeroDeCurva, repartirTormenta,
  ANALISIS_QUE_FALTAN, ARIDEZ_ZONA_SECA, CAMBIO_MINIMO_SUELO, NOTA_DE_SUELO, PERIODO_TORMENTA,
  PLANTILLAS_CARBONO, PLANTILLAS_COBERTURA, PLANTILLAS_INFILTRADA, PLANTILLAS_PASOS,
  PLANTILLAS_RETENIDA, PLANTILLAS_TITULAR,
  type Condicion, type EntradaRegeneracion, type IdLinea, type MedicionDeSuelo,
} from '@/lib/regeneracion';
import type { MedicionAgua } from '@/lib/satelite';
import type { Tendencia } from '@/lib/tendencia';

const HOY = new Date('2026-12-26T12:00:00Z');
const LAT = -31.4;
const LNG = -64.2;
/** Un grado de latitud son 111,32 km. */
const metrosAlNorte = (m: number): number => LAT + m / 111_320;

let cuenta = 0;
function anotada(p: Partial<EntradaBitacora> & { pct?: number }): EntradaBitacora {
  cuenta++;
  return {
    id: `e${cuenta}`, proyecto_id: 'p', fecha: '2026-12-10', lat: LAT, lng: LNG,
    categoria: 'vegetacion', nota: NOTA_DE_SUELO,
    medicion_valor: p.pct ?? 60, medicion_unidad: '%', fotos: [], created_at: '', updated_at: '',
    ...p,
  };
}
const suelo = (fecha: string, pct: number, lat = LAT): EntradaBitacora =>
  anotada({ fecha, pct, lat });
const medicion = (fecha: string, pct: number, lat = LAT): MedicionDeSuelo =>
  medicionesDeSuelo([suelo(fecha, pct, lat)])[0]!;

const vigor = (veredicto: Tendencia['veredicto'], anios = 10): Tendencia => ({
  veredicto, camino: null, anios, por_anio: null, mk: null, recta: null,
});

const agua = (desde: string, espejo_ha: number | null): MedicionAgua => ({
  desde, cobertura_clara_pct: espejo_ha === null ? 10 : 95,
  fraccion_agua: null, espejo_ha, motivo: espejo_ha === null ? 'nube' : null,
});

/** Un predio de 50 ha en zona húmeda, con todos los análisis corridos. */
const PREDIO: EntradaRegeneracion = {
  area_ha: 50, lluvia_anual_mm: 850, aridez: 0.7, tormenta_mm: 120, grupo: 'C',
  se_agrieta: false, reserva_m3: 5_000,
  carbono: { stock_tCO2e_ha: 180, captura_tCO2e_anio: 36, cota_superior: false },
  espejo: null, vigor: null, bitacora: [], hoy: HOY,
};
/** El mismo predio, en una zona seca. */
const SECO: EntradaRegeneracion = {
  ...PREDIO, lluvia_anual_mm: 320, aridez: 0.22, tormenta_mm: 60,
};
/** Uno recién dibujado. */
const PELADO: EntradaRegeneracion = {
  area_ha: 50, lluvia_anual_mm: null, aridez: null, tormenta_mm: null, grupo: null,
  se_agrieta: false, reserva_m3: 0, carbono: null,
  espejo: null, vigor: null, bitacora: [], hoy: HOY,
};

const linea = (e: EntradaRegeneracion, id: IdLinea) =>
  indicadorRegeneracion(e).lineas.find((l) => l.id === id)!;
const decir = (a: Aviso): string => textoDeAviso(paraLeer(a));

// ─── El número de curva ───────────────────────────────────────────────────────

describe('el número de curva sale de las tablas publicadas', () => {
  const GRUPOS: GrupoHidro[] = ['A', 'B', 'C', 'D'];

  it('zona húmeda: TR-55, tabla 2-2c, pastizal', () => {
    const TABLA: Record<Condicion, number[]> = {
      pobre: [68, 79, 86, 89], regular: [49, 69, 79, 84], buena: [39, 61, 74, 80],
    };
    for (const [condicion, valores] of Object.entries(TABLA)) {
      expect(GRUPOS.map((g) => numeroDeCurva(condicion as Condicion, g, false))).toEqual(valores);
    }
  });

  it('zona seca: TR-55, tabla 2-2d, «Herbaceous», que no publica el grupo A', () => {
    const TABLA: Record<Condicion, (number | null)[]> = {
      pobre: [null, 80, 87, 93], regular: [null, 71, 81, 89], buena: [null, 62, 74, 85],
    };
    for (const [condicion, valores] of Object.entries(TABLA)) {
      expect(GRUPOS.map((g) => numeroDeCurva(condicion as Condicion, g, true))).toEqual(valores);
    }
  });

  it('los cortes de suelo cubierto son los de cada tabla', () => {
    // 2-2c: pobre < 50 %, regular 50 a 75, buena > 75.
    expect([49, 50, 75, 76].map((p) => condicionDelSuelo(p, false)))
      .toEqual(['pobre', 'regular', 'regular', 'buena']);
    // 2-2d: pobre < 30 %, regular 30 a 70, buena > 70.
    expect([29, 30, 70, 71].map((p) => condicionDelSuelo(p, true)))
      .toEqual(['pobre', 'regular', 'regular', 'buena']);
  });

  it('la zona seca es la del PNUMA: de semiárido para abajo', () => {
    expect(ARIDEZ_ZONA_SECA).toBe(0.5);
  });
});

describe('cuánto entra y cuánto se va', () => {
  it('el caso resuelto de TR-55: 6 pulgadas con CN 70 escurren 2,81', () => {
    expect(escurrimientoSCS(6 * 25.4, 70) / 25.4).toBeCloseTo(2.81, 1);
    expect(repartirTormenta(6 * 25.4, 70)).toEqual({ entra_mm: 81, escurre_mm: 71 });
  });

  it('las dos partes suman la lluvia, y nunca se va más de lo que cayó', () => {
    for (const cn of [39, 61, 74, 89, 93]) {
      for (const mm of [10, 35, 60, 120, 260]) {
        const { entra_mm, escurre_mm } = repartirTormenta(mm, cn);
        expect(entra_mm + escurre_mm).toBe(mm);
        expect(escurre_mm).toBeGreaterThanOrEqual(0);
        expect(entra_mm).toBeGreaterThan(0);
      }
    }
  });

  it('con más suelo cubierto nunca entra menos', () => {
    for (const seco of [true, false]) {
      for (const g of ['B', 'C', 'D'] as const) {
        const entran = (['pobre', 'regular', 'buena'] as const)
          .map((c) => repartirTormenta(90, numeroDeCurva(c, g, seco)!).entra_mm);
        expect(entran).toEqual([...entran].sort((a, b) => a - b));
        expect(entran[2]).toBeGreaterThan(entran[0]!);
      }
    }
  });

  it('usa la misma tormenta que el resto de la app', () => {
    expect(PERIODO_TORMENTA).toBe(T_POR_DEFECTO);
  });

  it('las pasturas de la pestaña Cuenca siguen existiendo con esos nombres', () => {
    for (const id of ['pastura_pobre', 'pastura_regular', 'pastura_buena']) {
      expect(COBERTURAS.some((c) => c.id === id), id).toBe(true);
    }
  });
});

// ─── El suelo cubierto ────────────────────────────────────────────────────────

describe('el error de contar cien puntos', () => {
  it('dos mediciones iguales pueden diferir 14 puntos', () => {
    // 1,96 · √(2 · 0,5 · 0,5 / 100) = 13,86.
    expect(errorEntreDosMediciones(100)).toBeCloseTo(13.86, 2);
    expect(CAMBIO_MINIMO_SUELO).toBe(14);
  });

  it('con el doble de puntos el error baja, y no a la mitad', () => {
    expect(errorEntreDosMediciones(200)).toBeCloseTo(13.86 / Math.SQRT2, 2);
  });
});

describe('qué entradas son una medición de suelo cubierto', () => {
  it('las que lo dicen y traen un porcentaje, en cualquier categoría', () => {
    const es = medicionesDeSuelo([
      anotada({ pct: 70 }),
      anotada({ pct: 55, categoria: 'obra', nota: 'Loma norte. SUELO  CUBIERTO al paso' }),
    ]);
    expect(es.map((m) => m.cubierto_pct)).toEqual([70, 55]);
  });

  it('no un porcentaje cualquiera, ni otra unidad, ni un valor imposible', () => {
    expect(medicionesDeSuelo([
      anotada({ pct: 80, nota: 'Prendió el 80 % de los plantines.' }),
      anotada({ medicion_unidad: 'cm' }),
      anotada({ medicion_valor: 130 }),
      anotada({ medicion_valor: null, medicion_unidad: null }),
    ])).toEqual([]);
  });
});

describe('contra qué se compara', () => {
  it('la misma época es a 45 días del aniversario, también cruzando el año', () => {
    expect(mismaEpoca('2026-12-10', '2025-12-10')).toBe(true);
    expect(mismaEpoca('2027-01-05', '2025-12-10')).toBe(true);
    expect(mismaEpoca('2026-12-10', '2020-11-05')).toBe(true);
    expect(mismaEpoca('2026-12-10', '2025-10-10')).toBe(false);
    expect(mismaEpoca('2026-12-10', '2026-06-10')).toBe(false);
    // Un mes antes no es otro año: es la misma medición, repetida.
    expect(mismaEpoca('2026-12-10', '2026-11-20')).toBe(false);
  });

  it('un lugar son doscientos metros', () => {
    const lugares = lugaresMedidos([
      medicion('2026-12-10', 70),
      medicion('2025-12-12', 40, metrosAlNorte(150)),
      medicion('2024-12-01', 20, metrosAlNorte(400)),
    ]);
    expect(lugares).toHaveLength(2);
    expect(lugares[0]!.cambio).toBe(30);
    expect(lugares[1]!.antes).toBeNull();
  });

  it('compara con la más vieja de la misma época, no con la última', () => {
    const [l] = lugaresMedidos([
      medicion('2026-12-10', 72), medicion('2025-12-10', 64), medicion('2023-12-20', 45),
      medicion('2024-07-01', 20),
    ]);
    expect(l!.antes!.fecha).toBe('2023-12-20');
    expect(l!.cambio).toBe(27);
  });

  it('medir en otra época no borra la comparación que ya estaba', () => {
    const [l] = lugaresMedidos([
      medicion('2026-07-15', 35), medicion('2026-01-10', 70), medicion('2025-01-08', 50),
    ]);
    expect(l!.ahora.fecha).toBe('2026-01-10');
    expect(l!.cambio).toBe(20);
  });

  it('manda el lugar que cayó, aunque otro haya subido más', () => {
    const sube = [medicion('2026-12-10', 90), medicion('2025-12-10', 40)];
    const baja = [
      medicion('2026-12-11', 40, metrosAlNorte(900)), medicion('2025-12-11', 60, metrosAlNorte(900)),
    ];
    expect(lugarQueManda(lugaresMedidos([...sube, ...baja]))!.cambio).toBe(-20);
    // Una caída que entra en el error no le gana a una mejora de verdad.
    const quieto = [
      medicion('2026-12-11', 52, metrosAlNorte(900)), medicion('2025-12-11', 60, metrosAlNorte(900)),
    ];
    expect(lugarQueManda(lugaresMedidos([...sube, ...quieto]))!.cambio).toBe(50);
  });

  it('sin nada para comparar, manda el último que se midió', () => {
    const l = lugarQueManda(lugaresMedidos([
      medicion('2025-03-01', 30, metrosAlNorte(900)), medicion('2026-12-10', 70),
    ]));
    expect(l!.ahora.cubierto_pct).toBe(70);
    expect(lugarQueManda([])).toBeNull();
  });
});

describe('cuándo repetir', () => {
  it('en el próximo aniversario', () => {
    expect(cuandoRepetir('2026-12-20', HOY)).toBe('2027-12-20');
    expect(cuandoRepetir('2024-03-15', HOY)).toBe('2027-03-15');
  });

  it('si la época de este año sigue abierta, hoy', () => {
    expect(cuandoRepetir('2025-11-20', HOY)).toBe('2026-12-26');
    expect(cuandoRepetir('2025-12-30', HOY)).toBe('2026-12-30');
  });
});

// ─── El veredicto ─────────────────────────────────────────────────────────────

describe('lo peor manda', () => {
  it('una parte que empeora no se compensa con una que mejora', () => {
    expect(elPeorManda(['mejora', 'empeora', 'igual'])).toBe('empeora');
    expect(elPeorManda(['igual', 'mejora', 'sin_base'])).toBe('mejora');
    expect(elPeorManda(['sin_base', 'igual'])).toBe('igual');
    expect(elPeorManda(['sin_base', 'dato'])).toBe('sin_base');
    expect(elPeorManda([])).toBe('sin_base');
  });

  it('el satélite mejora y el suelo contado a pie empeora: empeora', () => {
    const r = indicadorRegeneracion({
      ...PREDIO, vigor: vigor('mejora'),
      bitacora: [suelo('2025-12-10', 80), suelo('2026-12-10', 40)],
    });
    expect(r.sentido).toBe('empeora');
    expect(decir(r.titular)).toContain('Hay un retroceso: la cobertura y el agua que entra al suelo.');
  });

  it('ni el agua guardada ni el carbono mueven el resultado', () => {
    const vacio = indicadorRegeneracion(PELADO).sentido;
    const lleno = indicadorRegeneracion({
      ...PELADO, reserva_m3: 90_000, espejo: [agua('2026-01-01', 0.2), agua('2026-11-01', 9)],
      carbono: { stock_tCO2e_ha: 400, captura_tCO2e_anio: 900, cota_superior: true },
    });
    expect(lleno.sentido).toBe(vacio);
    expect(lleno.sentido).toBe('sin_base');
    expect(lleno.lineas.filter((l) => l.sentido === 'dato').map((l) => l.id))
      .toEqual(['retenida', 'carbono']);
  });
});

describe('el agua que entra al suelo', () => {
  it('sube con la cobertura y se dice de cuánto a cuánto', () => {
    // Grupo C en zona húmeda: 40 % es pobre (CN 86) y 80 % buena (CN 74). A mano,
    // Q = (120 − 0,2·S)² / (120 + 0,8·S): 81,6 mm con S = 41,3 y 54,5 con S = 89,2.
    const l = linea({
      ...PREDIO, bitacora: [suelo('2025-12-10', 40), suelo('2026-12-10', 80)],
    }, 'infiltrada');
    expect(l.sentido).toBe('mejora');
    expect(decir(l.lecturas[0]!)).toBe(
      'Con 80 % de suelo cubierto, de una tormenta de 120 mm en un día entran 65 mm y se van 55. '
      + 'Con el 40 % de antes entraban 38.',
    );
  });

  it('un cambio que entra en el error no se nombra aunque cruce un escalón', () => {
    // 48 y 52 % están a los dos lados del corte de 50, y difieren 4 puntos.
    const l = linea({
      ...PREDIO, bitacora: [suelo('2025-12-10', 48), suelo('2026-12-10', 52)],
    }, 'infiltrada');
    expect(l.sentido).toBe('igual');
    expect(l.lecturas[0]!.clave).toBe(PLANTILLAS_INFILTRADA.compara_igual);
  });

  it('un cambio grande adentro del mismo escalón no cambia el agua, pero sí la cobertura', () => {
    const e = { ...PREDIO, bitacora: [suelo('2025-12-10', 100), suelo('2026-12-10', 80)] };
    expect(linea(e, 'infiltrada').sentido).toBe('igual');
    expect(linea(e, 'cobertura').sentido).toBe('empeora');
    expect(decir(indicadorRegeneracion(e).titular)).toContain('Hay un retroceso: la cobertura.');
  });

  it('en zona seca usa la otra tabla', () => {
    // 60 % de suelo cubierto: regular en las dos, con otro número (CN 79 y 81).
    const en = (e: EntradaRegeneracion) =>
      linea({ ...e, tormenta_mm: 90, bitacora: [suelo('2026-12-10', 60)] }, 'infiltrada')
        .lecturas[0]!.datos!['escurre'];
    expect(en(PREDIO)).toBe(Math.round(escurrimientoSCS(90, 79)));
    expect(en(SECO)).toBe(Math.round(escurrimientoSCS(90, 81)));
  });

  it('un arenal en zona seca se queda sin número, no con uno inventado', () => {
    const l = linea({ ...SECO, grupo: 'A', bitacora: [suelo('2026-12-10', 60)] }, 'infiltrada');
    expect(l.sentido).toBe('sin_base');
    expect(l.lecturas[0]!.clave).toBe(PLANTILLAS_INFILTRADA.sin_tabla);
    expect(l.datos).toEqual([]);
  });

  it('avisa cuando el método afloja: poca agua que se va o un número de curva bajo', () => {
    const avisa = (e: EntradaRegeneracion) =>
      linea({ ...e, bitacora: [suelo('2026-12-10', 80)] }, 'infiltrada').aclaraciones
        .some((a) => a.clave === PLANTILLAS_INFILTRADA.flojo);
    expect(avisa(PREDIO)).toBe(false);
    expect(avisa({ ...PREDIO, tormenta_mm: 30 })).toBe(true);
    // Grupo A y buena cobertura: CN 39, abajo del 40 que pide TR-55.
    expect(avisa({ ...PREDIO, grupo: 'A', tormenta_mm: 200 })).toBe(true);
  });

  it('en un suelo que se agrieta dice que la cuenta es con las grietas cerradas', () => {
    const l = linea(
      { ...PREDIO, grupo: 'D', se_agrieta: true, bitacora: [suelo('2026-12-10', 60)] }, 'infiltrada',
    );
    expect(l.aclaraciones.map((a) => a.clave)).toContain(PLANTILLAS_INFILTRADA.grietas);
  });

  it('por hectárea y del lugar medido, nunca multiplicado por el predio', () => {
    const l = linea({ ...PREDIO, bitacora: [suelo('2026-12-10', 80)] }, 'infiltrada');
    const dato = l.datos.find((d) => d.aviso.clave === PLANTILLAS_INFILTRADA.dato_hectarea)!;
    // 1 mm sobre 1 ha son 10 m³.
    expect(dato.aviso.datos).toEqual({ entra: 65, m3: 650 });
  });
});

describe('la cobertura', () => {
  it('lo que no se puede separar de la lluvia no se cuenta', () => {
    const r = indicadorRegeneracion({ ...PREDIO, vigor: vigor('confundida') });
    expect(r.sentido).toBe('sin_base');
  });

  it('sin tendencia no se dice que el campo está estable', () => {
    const r = indicadorRegeneracion({ ...PREDIO, vigor: vigor('sin_tendencia') });
    expect(r.sentido).toBe('igual');
    expect(decir(r.titular)).toContain('No quiere decir que esté igual');
    expect(JSON.stringify(r)).not.toMatch(/estable/i);
  });

  it('si el satélite ve más verde manda a mirar qué creció', () => {
    const l = linea({ ...PREDIO, vigor: vigor('mejora') }, 'cobertura');
    expect(l.aclaraciones.map((a) => a.clave)).toEqual([PLANTILLAS_COBERTURA.mas_verde]);
  });

  it('muestra todas las mediciones que tomó, de la más nueva a la más vieja', () => {
    const l = linea({
      ...PREDIO,
      bitacora: [suelo('2025-12-10', 40), suelo('2026-12-10', 80), suelo('2026-06-01', 30)],
    }, 'cobertura');
    expect(l.datos.map((d) => d.aviso.datos!['fecha']))
      .toEqual(['2026-12-10', '2026-06-01', '2025-12-10']);
    expect(l.datos.every((d) => d.naturaleza === 'campo')).toBe(true);
  });
});

describe('el agua guardada', () => {
  it('en milímetros sobre todo el predio', () => {
    // 5 000 m³ en 50 ha son 100 m³ por hectárea: 10 mm.
    expect(decir(linea(PREDIO, 'retenida').lecturas[0]!)).toContain('si 10 mm de lluvia');
  });

  it('un tanque en un campo grande no se imprime como cero milímetros', () => {
    const l = linea({ ...PREDIO, area_ha: 800, reserva_m3: 20 }, 'retenida');
    expect(l.lecturas[0]!.clave).toBe(PLANTILLAS_RETENIDA.reservas_poco);
  });

  it('una fecha tapada no es una fecha sin agua', () => {
    const l = linea(
      { ...PREDIO, espejo: [agua('2026-10-01', 1.4), agua('2026-11-01', 0.9), agua('2026-12-01', null)] },
      'retenida',
    );
    expect(l.datos.map((d) => decir(d.aviso)).slice(0, 2)).toEqual([
      'El 1 nov 2026 el espejo de agua medía 0,9 ha.',
      'El más grande de los últimos doce meses fue de 1,4 ha, el 1 oct 2026.',
    ]);
  });

  it('sin agua a la vista y sin reservas no hay nada que contar; con reservas, sí', () => {
    const espejo = [agua('2026-11-01', 0)];
    expect(linea({ ...PELADO, espejo }, 'retenida').datos).toEqual([]);
    expect(decir(linea({ ...PREDIO, espejo }, 'retenida').datos[0]!.aviso))
      .toBe('El 1 nov 2026 el espejo de agua medía 0 ha.');
  });
});

describe('qué falta', () => {
  it('un proyecto recién dibujado dice por dónde se empieza', () => {
    const r = indicadorRegeneracion(PELADO);
    expect(r.pasos.map((p) => p.clave)).toEqual([
      PLANTILLAS_PASOS.medir, PLANTILLAS_PASOS.analisis, PLANTILLAS_PASOS.reservas,
    ]);
    expect(r.pasos[1]!.rotulos!['que']).toEqual(Object.values(ANALISIS_QUE_FALTAN));
  });

  it('con una medición hecha, dice cuándo repetirla', () => {
    const r = indicadorRegeneracion({ ...PREDIO, bitacora: [suelo('2026-12-10', 60)] });
    expect(r.pasos.map(decir)).toEqual([
      'Volvé a medir el suelo cubierto en el mismo lugar cerca del 10 dic 2027. '
      + 'Con dos mediciones de la misma época se puede decir si cambió.',
    ]);
  });
});

// ─── El contrato de las plantillas ────────────────────────────────────────────

describe('las plantillas', () => {
  const PARES: EntradaBitacora[][] = [
    [], [suelo('2026-12-10', 60)],
    [suelo('2025-12-10', 40), suelo('2026-12-10', 80)],
    [suelo('2025-12-10', 80), suelo('2026-12-10', 40)],
    [suelo('2025-12-10', 60), suelo('2026-12-10', 62)],
  ];
  const VIGORES = [
    null, vigor('mejora'), vigor('empeora'), vigor('sin_tendencia'), vigor('confundida'),
    vigor('pocos_anios', 4),
  ];
  const PREDIOS: EntradaRegeneracion[] = [
    PREDIO, SECO, PELADO,
    { ...SECO, grupo: 'A' }, { ...PREDIO, grupo: 'D', se_agrieta: true },
    { ...PREDIO, tormenta_mm: 30 }, { ...PREDIO, area_ha: null }, { ...PREDIO, reserva_m3: 1 },
    { ...PELADO, espejo: [agua('2026-10-01', 2), agua('2026-11-01', 1)] },
    { ...PREDIO, carbono: { stock_tCO2e_ha: 180, captura_tCO2e_anio: 0, cota_superior: false } },
    { ...PREDIO, carbono: { stock_tCO2e_ha: null, captura_tCO2e_anio: 4.26, cota_superior: true } },
  ];
  const todos: Aviso[] = PREDIOS.flatMap((p) => VIGORES.flatMap((v) => PARES.flatMap((bitacora) => {
    const r = indicadorRegeneracion({ ...p, vigor: v, bitacora });
    return [
      r.titular, ...r.pasos,
      ...r.lineas.flatMap((l) => [...l.lecturas, ...l.datos.map((d) => d.aviso), ...l.aclaraciones]),
    ];
  })));

  it('declaradas y alcanzables son el mismo conjunto', () => {
    const declaradas = [
      PLANTILLAS_TITULAR, PLANTILLAS_RETENIDA, PLANTILLAS_INFILTRADA, PLANTILLAS_COBERTURA,
      PLANTILLAS_CARBONO, PLANTILLAS_PASOS,
    ].flatMap((t) => Object.values(t));
    expect([...new Set(todos.map((a) => a.clave))].sort()).toEqual([...declaradas].sort());
  });

  it('cada marca tiene su valor', () => {
    for (const a of todos) {
      for (const [, marca] of a.clave.matchAll(/\{(\w+)\}/g)) {
        const v = a.datos?.[marca!] ?? a.rotulos?.[marca!];
        expect(v, `falta {${marca}} en: ${a.clave}`).toBeDefined();
        expect(String(v)).not.toMatch(/NaN|undefined|null|Infinity/);
      }
      expect(decir(a)).not.toMatch(/[{}]/);
    }
  });
});

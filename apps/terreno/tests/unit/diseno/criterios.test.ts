import { describe, it, expect } from 'vitest';
import { textoDeAviso, type Aviso } from '@/lib/aviso';
import {
  TABLA_ZANJAS, distanciaDeTabla, separacionZanjas, separacionVerticalZanjas,
  escurrimientoAnual, claseSueloSugerida, claseInfiltracionDeKsat,
  anchoCorona, taludesSugeridos, evaluar, acotar,
  PENDIENTE_MIN_PCT, PENDIENTE_MAX_PCT,
} from '@/lib/criterios';

/**
 * El castellano de un aviso, que es lo que estas aserciones mirábamos antes de
 * que el motor dejara de terminar la oración. El texto no se movió ni una
 * letra al volverse plantilla, y eso es justamente lo que estos `toMatch`
 * siguen comprobando.
 */
const dice = (a: Aviso | null | undefined): string =>
  a ? textoDeAviso(a) : '';

/** Varias oraciones compuestas, unidas sólo para buscar adentro. */
const diceTodo = (as: readonly Aviso[]): string => as.map(dice).join(' ');

describe('tabla de separación de zanjas', () => {
  it('devuelve los valores de tabla en los puntos exactos', () => {
    for (const fila of TABLA_ZANJAS) {
      expect(distanciaDeTabla(fila.pendiente_pct)).toBe(fila.distancia_m);
    }
  });

  it('interpola entre dos filas', () => {
    // 12% cae entre 10% (20 m) y 14% (18 m) → la mitad del camino es 19 m.
    expect(distanciaDeTabla(12)).toBeCloseTo(19, 5);
  });

  it('la distancia decrece siempre al aumentar la pendiente', () => {
    let anterior = Infinity;
    for (let p = PENDIENTE_MIN_PCT; p <= PENDIENTE_MAX_PCT; p += 0.5) {
      const d = distanciaDeTabla(p);
      expect(d).toBeLessThanOrEqual(anterior);
      anterior = d;
    }
  });
});

describe('separacionZanjas', () => {
  it('sin ajustes devuelve el valor de tabla y un rango de ±20%', () => {
    const r = separacionZanjas({ pendiente_pct: 10 });
    expect(r.aplica).toBe(true);
    expect(r.valor).toBe(20);
    expect(r.min).toBe(16);
    expect(r.max).toBe(24);
    expect(r.ajustes).toHaveLength(0);
  });

  it('el suelo lento acerca las zanjas y el rápido las aleja', () => {
    const lento  = separacionZanjas({ pendiente_pct: 10, infiltracion: 'lenta' });
    const rapido = separacionZanjas({ pendiente_pct: 10, infiltracion: 'rapida' });
    expect(lento.valor).toBeLessThan(20);
    expect(rapido.valor).toBeGreaterThan(20);
    expect(lento.ajustes).toHaveLength(1);
  });

  it('la ladera desnuda acerca las zanjas y la cubierta las aleja', () => {
    const desnuda = separacionZanjas({ pendiente_pct: 20, cobertura: 'desnuda' });
    const buena   = separacionZanjas({ pendiente_pct: 20, cobertura: 'buena' });
    expect(desnuda.valor).toBeLessThan(buena.valor);
  });

  it('los dos ajustes se acumulan', () => {
    const r = separacionZanjas({ pendiente_pct: 10, infiltracion: 'rapida', cobertura: 'buena' });
    expect(r.ajustes).toHaveLength(2);
    expect(r.valor).toBeGreaterThan(separacionZanjas({ pendiente_pct: 10, infiltracion: 'rapida' }).valor);
  });

  it('no recomienda nada por debajo del 2% y explica por qué', () => {
    const r = separacionZanjas({ pendiente_pct: 1 });
    expect(r.aplica).toBe(false);
    expect(dice(r.motivo)).toMatch(/2%/);
  });

  it('no recomienda nada por encima del 45% y advierte del deslizamiento', () => {
    const r = separacionZanjas({ pendiente_pct: 55 });
    expect(r.aplica).toBe(false);
    expect(dice(r.motivo)).toMatch(/desliza/i);
  });

  it('sin pendiente calculada no inventa un número', () => {
    expect(separacionZanjas({ pendiente_pct: 0 }).aplica).toBe(false);
    expect(separacionZanjas({ pendiente_pct: NaN }).aplica).toBe(false);
  });
});

describe('separacionVerticalZanjas', () => {
  it('convierte la distancia horizontal en desnivel con la pendiente', () => {
    // 10% → 20 m horizontales → 2,0 m de desnivel.
    const r = separacionVerticalZanjas({ pendiente_pct: 10 });
    expect(r.valor).toBeCloseTo(2, 5);
  });

  it('nunca baja de 0,25 m, que es el escalón mínimo de trazado', () => {
    const r = separacionVerticalZanjas({ pendiente_pct: 2 });
    expect(r.valor).toBeGreaterThanOrEqual(0.25);
  });

  it('arrastra el motivo cuando la pendiente está fuera de tabla', () => {
    expect(separacionVerticalZanjas({ pendiente_pct: 60 }).aplica).toBe(false);
  });
});

describe('evaluar', () => {
  const rec = separacionZanjas({ pendiente_pct: 10 });   // 20 m, rango 16–24

  it('reconoce el valor sugerido', () => {
    expect(evaluar(20, rec).estado).toBe('recomendado');
    expect(evaluar(20, rec).mensaje).toBeNull();
  });

  it('acepta dentro del rango pero lo dice', () => {
    const e = evaluar(23, rec);
    expect(e.estado).toBe('en_rango');
    expect(e.mensaje).not.toBeNull();
    expect(e.corregido).toBe(23);
  });

  it('marca fuera de rango y ofrece el borde más cercano', () => {
    expect(evaluar(40, rec).estado).toBe('fuera_de_rango');
    expect(evaluar(40, rec).corregido).toBe(rec.max);
    expect(evaluar(5, rec).corregido).toBe(rec.min);
  });

  it('no bloquea nada cuando no hay recomendación', () => {
    const sin = separacionZanjas({ pendiente_pct: 60 });
    expect(evaluar(99, sin).estado).toBe('en_rango');
    expect(acotar(99, sin)).toBe(99);
  });

  it('acotar encierra el valor en el rango', () => {
    expect(acotar(40, rec)).toBe(rec.max);
    expect(acotar(18, rec)).toBe(18);
  });
});

describe('escurrimiento anual (tabla 8.3)', () => {
  it('lee la fila de mucha lluvia sin necesitar la evaporación', () => {
    const r = escurrimientoAnual({
      precip_anual_mm: 1400, evap_anual_mm: null,
      suelo: 'arcilloso_inelastico', confiabilidad: 8,
    });
    expect(r.aplica).toBe(true);
    expect(r.pct_min).toBe(15);
    expect(r.pct_max).toBe(25);
    expect(r.pct).toBe(20);
    expect(r.lamina_mm).toBeCloseTo(280, 1);
    expect(r.m3_por_ha).toBe(2800);
  });

  it('la confiabilidad 9 siempre da menos o igual que la 8', () => {
    const base = { precip_anual_mm: 1400, evap_anual_mm: 1200 } as const;
    for (const suelo of ['arenoso_superficial', 'areno_arcilloso', 'arcilloso_elastico'] as const) {
      const c8 = escurrimientoAnual({ ...base, suelo, confiabilidad: 8 });
      const c9 = escurrimientoAnual({ ...base, suelo, confiabilidad: 9 });
      expect(c9.pct).toBeLessThanOrEqual(c8.pct);
    }
  });

  it('elige la fila por evaporación cuando llueve poco', () => {
    const humedo = escurrimientoAnual({
      precip_anual_mm: 700, evap_anual_mm: 1100,
      suelo: 'arenoso_superficial', confiabilidad: 8,
    });
    const seco = escurrimientoAnual({
      precip_anual_mm: 700, evap_anual_mm: 1400,
      suelo: 'arenoso_superficial', confiabilidad: 8,
    });
    expect(humedo.pct_max).toBe(10);
    expect(seco.pct_max).toBe(7.5);
    expect(seco.pct).toBeLessThan(humedo.pct);
  });

  it('pide la evaporación cuando la fila la necesita y no está', () => {
    const r = escurrimientoAnual({
      precip_anual_mm: 700, evap_anual_mm: null,
      suelo: 'areno_arcilloso', confiabilidad: 8,
    });
    expect(r.aplica).toBe(false);
    expect(dice(r.motivo)).toMatch(/evaporación/i);
  });

  it('no extrapola por debajo de 250 mm', () => {
    const r = escurrimientoAnual({
      precip_anual_mm: 180, evap_anual_mm: 2000,
      suelo: 'arcilloso_inelastico', confiabilidad: 8,
    });
    expect(r.aplica).toBe(false);
    expect(dice(r.motivo)).toMatch(/250/);
  });

  it('dice claramente cuando la tabla da escurrimiento nulo', () => {
    const r = escurrimientoAnual({
      precip_anual_mm: 300, evap_anual_mm: 1900,
      suelo: 'arenoso_superficial', confiabilidad: 8,
    });
    expect(r.aplica).toBe(true);
    expect(r.pct).toBe(0);
    expect(r.m3_por_ha).toBe(0);
    expect(diceTodo(r.nota)).toMatch(/nulo/i);
  });
});

describe('claseSueloSugerida', () => {
  it('un arenal cae en la clase que menos escurre, con certeza alta', () => {
    const s = claseSueloSugerida(10, 70);
    expect(s.clase).toBe('arenoso_superficial');
    expect(s.certeza).toBe('alta');
  });

  it('ante una arcilla se queda del lado conservador y lo explica', () => {
    const s = claseSueloSugerida(45, 20);
    expect(s.clase).toBe('arcilloso_inelastico');
    expect(s.certeza).toBe('baja');
    expect(dice(s.nota)).toMatch(/expansiva/i);
  });
});

describe('claseInfiltracionDeKsat', () => {
  it('parte el Ksat en las tres clases', () => {
    expect(claseInfiltracionDeKsat(40)).toBe('rapida');
    expect(claseInfiltracionDeKsat(10)).toBe('media');
    expect(claseInfiltracionDeKsat(2)).toBe('lenta');
  });

  it('sin dato de suelo no inventa una clase', () => {
    expect(claseInfiltracionDeKsat(null)).toBeNull();
    expect(claseInfiltracionDeKsat(0)).toBeNull();
  });
});

describe('anchoCorona', () => {
  it('la corona crece con la altura del muro', () => {
    const bajo = anchoCorona({ alto_m: 1.5 });
    const alto = anchoCorona({ alto_m: 10 });
    expect(bajo.valor).toBeLessThan(alto.valor);
    expect(bajo.min).toBeGreaterThanOrEqual(1);
  });

  it('un muro largo suma corona y lo declara', () => {
    const corto = anchoCorona({ alto_m: 4, largo_m: 40 });
    const largo = anchoCorona({ alto_m: 4, largo_m: 350 });
    expect(largo.valor).toBe(corto.valor + 1);
    expect(largo.ajustes).toHaveLength(1);
  });

  it('transitable por vehículo lleva el mínimo a 16 pies, no a 3 m', () => {
    // Cambió el 03/10/2026. Este test fijaba los 3 m del criterio propio que
    // acequia usaba antes de abrir la fuente. AH-590 dice textualmente: «If the
    // top of the embankment is to be used for a roadway, provide for a shoulder
    // on each side of the roadway to prevent raveling. The top width should be
    // at least 16 feet». No son 3 m de huella: son 4,88 m, huella más las dos
    // banquinas que evitan que el borde se desmorone bajo la rueda.
    const r = anchoCorona({ alto_m: 1.5, transitable: true });
    expect(r.min).toBeCloseTo(16 * 0.3048, 2);
    expect(r.min).toBeGreaterThan(3);
    expect(r.valor).toBeGreaterThanOrEqual(r.min);
    expect(diceTodo(r.ajustes)).toMatch(/banquinas/);
  });

  it('ningún ancho de corona queda por debajo del mínimo publicado', () => {
    // Es la razón del cambio: la tabla anterior quedaba por debajo de AH-590 en
    // todas sus filas, y la diferencia crecía con la altura —para un muro de
    // 8 m sugería 3,0 m contra los 4,27 del manual—. Como la base del muro es
    // corona + alto × (ti + te), ese error se iba derecho al volumen de
    // terraplén, o sea al presupuesto, siempre del lado barato.
    const minimos: Array<[number, number]> = [
      [2, 6], [3, 6], [4, 8], [5, 10], [6, 12], [8, 14], [10, 14],
    ];
    for (const [alto_m, pies] of minimos) {
      expect(anchoCorona({ alto_m }).min).toBeCloseTo(pies * 0.3048, 2);
    }
  });

  it('sin altura no recomienda nada', () => {
    expect(anchoCorona({ alto_m: 0 }).aplica).toBe(false);
  });

  it('el rango siempre contiene al valor sugerido', () => {
    for (const h of [0.8, 1.5, 2.5, 4, 6, 10, 20]) {
      for (const transitable of [false, true]) {
        const r = anchoCorona({ alto_m: h, transitable, largo_m: 150 });
        expect(r.valor).toBeGreaterThanOrEqual(r.min);
        expect(r.valor).toBeLessThanOrEqual(r.max);
      }
    }
  });
});

describe('taludesSugeridos', () => {
  it('el talud interno va siempre más tendido que el externo', () => {
    for (const suelo of ['arenoso_superficial', 'areno_arcilloso', 'arcilloso_elastico', 'arcilloso_inelastico', null] as const) {
      for (const alto of [2, 8]) {
        const t = taludesSugeridos(suelo, alto);
        expect(t.interno).toBeGreaterThanOrEqual(t.externo);
      }
    }
  });

  it('ningún talud interno baja de 3:1, que es el mínimo de las dos filas del cuadro 16', () => {
    // Cambió el 03/10/2026, y es la corrección que más cambia la obra. Esta
    // función daba 2,5:1 aguas arriba para arcilla no expansiva y para la
    // mezcla areno-arcillosa cuando el muro medía menos de 5 m —o sea en el
    // rango de altura más común de un predio—. El cuadro 16 de AH-590 tiene
    // 3:1 aguas arriba en sus dos filas, y el texto dice «the slopes should not
    // be steeper than those shown in table 16, but they can be flatter». 2,5:1
    // no era una variante admisible: estaba por debajo del mínimo, y en el lado
    // del muro que desliza con el vaciado rápido.
    for (const suelo of ['arenoso_superficial', 'areno_arcilloso', 'arcilloso_elastico', 'arcilloso_inelastico', null] as const) {
      for (const alto of [1, 2, 3, 5, 8, 12]) {
        expect(taludesSugeridos(suelo, alto).interno).toBeGreaterThanOrEqual(3);
        expect(taludesSugeridos(suelo, alto).externo).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it('el ajuste por altura sobrevive donde suma, no donde restaba', () => {
    // Un muro alto con material flojo sigue recibiendo medio punto más que el
    // mínimo: ese ajuste es de acequia y va siempre hacia el lado tendido.
    expect(taludesSugeridos('arenoso_superficial', 8).interno)
      .toBeGreaterThan(taludesSugeridos('arenoso_superficial', 2).interno);
    // Con material bueno los dos quedan en el piso publicado, y está bien: el
    // manual no gradúa por altura, gradúa por material.
    expect(taludesSugeridos('areno_arcilloso', 8).interno)
      .toBe(taludesSugeridos('areno_arcilloso', 2).interno);
  });

  it('los materiales que el cuadro 16 no cubre quedan marcados', () => {
    expect(taludesSugeridos('arenoso_superficial', 3).fueraDeTabla).toBe(true);
    expect(taludesSugeridos('arcilloso_elastico', 3).fueraDeTabla).toBe(true);
    expect(taludesSugeridos('areno_arcilloso', 3).fueraDeTabla).toBe(false);
    expect(taludesSugeridos('arcilloso_inelastico', 3).fueraDeTabla).toBe(false);
  });
});

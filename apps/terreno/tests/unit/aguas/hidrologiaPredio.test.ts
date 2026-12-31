import { describe, it, expect } from 'vitest';
import {
  hidrologiaPredio, resolucionDem, USLE_C_REF, T_POR_DEFECTO,
  type EntradaHidro,
} from '@/lib/hidrologiaPredio';
import { escurrimientoSCS } from '@/lib/cuenca';
import { textoDeAviso, textoDeParrafo } from '@/lib/aviso';

/** Serie de tormentas con forma realista (crece con T), 40 años de registro. */
const TORMENTA = {
  anios: 40,
  recurrencias: [
    { periodo_retorno: 2,   mm: 62 },
    { periodo_retorno: 5,   mm: 84 },
    { periodo_retorno: 10,  mm: 99 },
    { periodo_retorno: 25,  mm: 117 },
    { periodo_retorno: 50,  mm: 131 },
    { periodo_retorno: 100, mm: 145 },
  ],
};

const SUELO_C = { grupo: 'C' as const, ksat_mm_h: 8.4, capa_limitante: '30-60cm' };

/** Predio completo: suelo, cobertura y clima cargados. */
const COMPLETO: EntradaHidro = {
  suelo: SUELO_C,
  cobertura: [{ wc: 30, pct: 60 }, { wc: 10, pct: 30 }, { wc: 40, pct: 10 }],
  tormenta: TORMENTA,
};

describe('hidrologiaPredio · CN compuesto', () => {
  it('pondera el CN por área, entre el de la cobertura más baja y la más alta', () => {
    const h = hidrologiaPredio(COMPLETO);
    // pastizal→pastura_regular C=79 · bosque→monte_regular C=73 · cultivo→cultivo_bueno C=85
    const esperado = 0.6 * 79 + 0.3 * 73 + 0.1 * 85;
    expect(h.cn).toBeCloseTo(esperado, 1);
    expect(h.cn).toBeGreaterThan(73);
    expect(h.cn).toBeLessThan(85);
  });

  it('usa el grupo hidrológico del suelo: el mismo predio en A escurre menos que en D', () => {
    const enA = hidrologiaPredio({ ...COMPLETO, suelo: { ...SUELO_C, grupo: 'A' } });
    const enD = hidrologiaPredio({ ...COMPLETO, suelo: { ...SUELO_C, grupo: 'D' } });
    expect(enA.cn).toBeLessThan(enD.cn);
    expect(enA.coef).toBeLessThan(enD.coef);
  });

  it('cae en pastura regular cuando no hay cobertura, y lo avisa', () => {
    const h = hidrologiaPredio({ ...COMPLETO, cobertura: null });
    expect(h.cn).toBe(79);   // pastura_regular en grupo C
    expect(h.confianza.avisos.map(a => a.id)).toContain('sin_cobertura');
    expect(h.confianza.fuentes.cobertura).toBe(false);
  });

  it('trata el agua y el humedal con CN fijo, sin mirar el grupo del suelo', () => {
    const lago = { cobertura: [{ wc: 80, pct: 100 }], tormenta: TORMENTA };
    expect(hidrologiaPredio({ ...lago, suelo: { ...SUELO_C, grupo: 'A' } }).cn).toBe(100);
    expect(hidrologiaPredio({ ...lago, suelo: { ...SUELO_C, grupo: 'D' } }).cn).toBe(100);
  });

  it('ignora clases desconocidas y avisa si pesan', () => {
    const h = hidrologiaPredio({ ...COMPLETO, cobertura: [{ wc: 30, pct: 70 }, { wc: 999, pct: 30 }] });
    expect(h.cn).toBe(79);   // el CN sale sólo del 70 % mapeable
    expect(h.confianza.avisos.map(a => a.id)).toContain('cobertura_parcial');
  });
});

describe('hidrologiaPredio · tormenta y coeficiente', () => {
  it('toma la lluvia del período de retorno pedido', () => {
    expect(hidrologiaPredio({ ...COMPLETO, periodoRetorno: 2 }).precip_mm).toBe(62);
    expect(hidrologiaPredio({ ...COMPLETO, periodoRetorno: 100 }).precip_mm).toBe(145);
  });

  it('usa T10 por defecto', () => {
    const h = hidrologiaPredio(COMPLETO);
    expect(h.periodoRetorno).toBe(T_POR_DEFECTO);
    expect(h.precip_mm).toBe(99);
  });

  it('deriva el coeficiente del SCS-CN en vez de pedirlo a ojo', () => {
    const h = hidrologiaPredio(COMPLETO);
    const Q = escurrimientoSCS(h.precip_mm, h.cn);
    expect(h.coef).toBeCloseTo(Q / h.precip_mm, 2);
    expect(h.escurrimiento_mm).toBeCloseTo(Q, 0);
  });

  it('el coeficiente crece con el período de retorno (más lluvia, proporcionalmente más escurre)', () => {
    const t2   = hidrologiaPredio({ ...COMPLETO, periodoRetorno: 2 });
    const t100 = hidrologiaPredio({ ...COMPLETO, periodoRetorno: 100 });
    expect(t100.coef).toBeGreaterThan(t2.coef);
  });

  it('sin clima asume 50 mm y lo marca como alerta', () => {
    const h = hidrologiaPredio({ ...COMPLETO, tormenta: null });
    expect(h.precip_mm).toBe(50);
    expect(h.precipAsumida).toBe(true);
    const aviso = h.confianza.avisos.find(a => a.id === 'sin_clima');
    expect(aviso?.nivel).toBe('alerta');
  });

  it('avisa cuando el período de retorno excede la serie disponible', () => {
    const h = hidrologiaPredio({ ...COMPLETO, tormenta: { ...TORMENTA, anios: 15 }, periodoRetorno: 100 });
    expect(h.confianza.avisos.map(a => a.id)).toContain('T_extrapolado');
  });

  // Desde el 10/10/2026 la serie diaria se escala al pluviómetro del predio,
  // pero la tormenta de Gumbel no —el escalado lineal corrige la media y no la
  // distribución—. Cuando el dato local llueve MÁS que el reanálisis, esta
  // lluvia de diseño queda corta y todo lo que se dimensione con ella también.
  it('avisa cuando la serie se calibró para arriba y la tormenta quedó cruda', () => {
    const h = hidrologiaPredio({
      ...COMPLETO,
      tormenta: { ...TORMENTA, factor_calibracion: 1.3 },
    });
    const aviso = h.confianza.avisos.find(a => a.id === 'tormenta_sin_calibrar');
    expect(aviso).toBeDefined();
    expect(textoDeAviso(aviso!.titulo)).toContain('30 %');
    expect(textoDeParrafo(aviso!.detalle)).toContain('lado corto');
  });

  it('no avisa cuando la calibración fue para abajo: ahí la tormenta es prudente', () => {
    const h = hidrologiaPredio({
      ...COMPLETO,
      tormenta: { ...TORMENTA, factor_calibracion: 0.74 },
    });
    expect(h.confianza.avisos.map(a => a.id)).not.toContain('tormenta_sin_calibrar');
  });

  it('sin calibración no hay aviso: es el caso normal y no hay nada que decir', () => {
    expect(hidrologiaPredio(COMPLETO).confianza.avisos.map(a => a.id))
      .not.toContain('tormenta_sin_calibrar');
  });
});

describe('hidrologiaPredio · confianza', () => {
  it('es alta sólo con las tres fuentes cargadas y sin alertas', () => {
    const h = hidrologiaPredio(COMPLETO);
    expect(h.confianza.nivel).toBe('alta');
    expect(h.confianza.fuentes).toEqual({ suelo: true, cobertura: true, clima: true });
  });

  it('baja a media si falta una fuente no crítica', () => {
    expect(hidrologiaPredio({ ...COMPLETO, suelo: null }).confianza.nivel).toBe('media');
  });

  it('es baja si falta el clima, aunque el resto esté', () => {
    expect(hidrologiaPredio({ ...COMPLETO, tormenta: null }).confianza.nivel).toBe('baja');
  });

  it('nunca tira: sin ningún dato devuelve números y lo declara', () => {
    const h = hidrologiaPredio({});
    expect(h.cn).toBeGreaterThan(0);
    expect(h.precip_mm).toBe(50);
    expect(h.grupo).toBe('B');
    expect(h.grupoAsumido).toBe(true);
    expect(h.confianza.nivel).toBe('baja');
    const ids = h.confianza.avisos.map(a => a.id);
    expect(ids).toContain('sin_suelo');
    expect(ids).toContain('sin_cobertura');
    expect(ids).toContain('sin_clima');
  });
});

describe('hidrologiaPredio · avisos de contexto', () => {
  it('alerta si el DEM es grueso para el tamaño del predio', () => {
    const h = hidrologiaPredio({ ...COMPLETO, contexto: { fuenteDem: 'glo30', area_ha: 4 } });
    const a = h.confianza.avisos.find(x => x.id === 'dem_grueso');
    expect(a?.nivel).toBe('alerta');
    expect(textoDeAviso(a!.titulo)).toContain('30 m');
  });

  it('no molesta cuando el DEM alcanza sobradamente', () => {
    const h = hidrologiaPredio({ ...COMPLETO, contexto: { fuenteDem: 'glo30', area_ha: 800 } });
    const ids = h.confianza.avisos.map(x => x.id);
    expect(ids).not.toContain('dem_grueso');
    expect(ids).not.toContain('dem_justo');
  });

  it('marca la pendiente fuera del rango de swales', () => {
    const alta = hidrologiaPredio({ ...COMPLETO, contexto: { pendiente_pct: 22 } });
    expect(alta.confianza.avisos.find(a => a.id === 'pendiente_alta')?.nivel).toBe('alerta');
    const baja = hidrologiaPredio({ ...COMPLETO, contexto: { pendiente_pct: 0.4 } });
    expect(baja.confianza.avisos.map(a => a.id)).toContain('pendiente_baja');
  });

  it('avisa cuando la cuenca de aporte se sale de la grilla', () => {
    const h = hidrologiaPredio({ ...COMPLETO, contexto: { fueraDeGrilla: true } });
    expect(textoDeParrafo(h.confianza.avisos.find(a => a.id === 'fuera_grilla')!.detalle)).toContain('SUBESTIMADO');
  });

  it('EN UN MONTE SOBRE ARENA AVISA QUE EL MÉTODO NO CORRESPONDE', () => {
    // Bosque en suelo A: CN 36, y el manual (TR-55, p. 2-11) pide 40.
    const h = hidrologiaPredio({
      ...COMPLETO, cobertura: [{ wc: 10, pct: 100 }], suelo: { ...SUELO_C, grupo: 'A' },
    });
    expect(h.cn).toBeLessThan(40);
    const a = h.confianza.avisos.find(x => x.id === 'scs_fuera_de_rango')!;
    expect(textoDeAviso(a.titulo)).toContain('debajo de 40');
    // Y con todo cargado y un suelo común, no molesta.
    expect(hidrologiaPredio(COMPLETO).confianza.avisos.map(x => x.id)).not.toContain('scs_fuera_de_rango');
  });

  it('conoce la resolución de cada fuente de relieve', () => {
    expect(resolucionDem('glo30')).toBe(30);
    expect(resolucionDem('ignfr')).toBe(5);
    expect(resolucionDem('ideuy')).toBe(2.5);
    expect(resolucionDem('usuario')).toBeNull();   // DEM propio: no se sabe
    expect(resolucionDem(undefined)).toBeNull();
    // El paso realmente leído le gana a la tabla: swissALTI3D tiene el mismo
    // km² en 0,5 m y en 2 m, y con la tabla sola un predio suízo leído a 0,5 m
    // contaba sus celdas como si midieran 2 m y el aviso de «DEM grueso»
    // saltaba cuatro veces antes de lo que corresponde.
    expect(resolucionDem('swisstopo')).toBe(2);
    expect(resolucionDem('swisstopo', 0.5)).toBe(0.5);
    expect(resolucionDem('swisstopo', null)).toBe(2);
    expect(resolucionDem('usuario', 1.7)).toBe(1.7);
  });
});

describe('hidrologiaPredio · factor C para erosión', () => {
  it('el monte cerrado da un C mucho menor que el suelo desnudo', () => {
    const monte  = hidrologiaPredio({ ...COMPLETO, cobertura: [{ wc: 10, pct: 100 }] });
    const pelado = hidrologiaPredio({ ...COMPLETO, cobertura: [{ wc: 60, pct: 100 }] });
    expect(monte.usleC).toBeLessThan(pelado.usleC);
    expect(monte.usleC).toBeLessThan(USLE_C_REF);
    expect(pelado.usleC).toBeGreaterThan(USLE_C_REF);
  });

  it('un pastizal puro queda en el C de referencia', () => {
    expect(hidrologiaPredio({ ...COMPLETO, cobertura: [{ wc: 30, pct: 100 }] }).usleC).toBeCloseTo(USLE_C_REF, 3);
  });
});

/**
 * Coeficiente ANUAL — el que llena la represa.
 *
 * El error que estos tests cuidan es confundirlo con `coef`, que es el de una
 * tormenta de diseño. Son dos preguntas distintas —"cuánto escurre en el peor
 * aguacero de la década" y "cuánta agua junta la cuenca en un año normal"— y
 * usar el primero para dimensionar un embalse lo llena en el papel varias veces
 * de más.
 */
describe('hidrologiaPredio · coeficiente anual', () => {
  it('es bastante menor que el del evento de diseño', () => {
    const h = hidrologiaPredio(COMPLETO);
    expect(h.coefAnual).toBeLessThan(h.coef);
    expect(h.coefAnual).toBeGreaterThan(0);
  });

  it('no lo mueve la tormenta: el año no depende del aguacero elegido', () => {
    const t10  = hidrologiaPredio({ ...COMPLETO, periodoRetorno: 10 });
    const t100 = hidrologiaPredio({ ...COMPLETO, periodoRetorno: 100 });
    expect(t100.coef).toBeGreaterThan(t10.coef);        // el evento sí cambia
    expect(t100.coefAnual).toBe(t10.coefAnual);         // el año, no
  });

  it('sube con el grupo hidrológico: el mismo predio en D escurre más que en A', () => {
    const a = hidrologiaPredio({ ...COMPLETO, suelo: { ...SUELO_C, grupo: 'A' } });
    const d = hidrologiaPredio({ ...COMPLETO, suelo: { ...SUELO_C, grupo: 'D' } });
    expect(d.coefAnual).toBeGreaterThan(a.coefAnual);
  });

  it('el monte retiene más que el suelo desnudo', () => {
    const monte  = hidrologiaPredio({ ...COMPLETO, cobertura: [{ wc: 10, pct: 100 }] });
    const pelado = hidrologiaPredio({ ...COMPLETO, cobertura: [{ wc: 60, pct: 100 }] });
    expect(monte.coefAnual).toBeLessThan(pelado.coefAnual);
  });

  // Un espejo de agua o un glaciar aguas arriba no tienen suelo que infiltre:
  // salen de la tabla fija, no de la SCS, y tienen que pesar en el promedio.
  it('una cuenca con laguna arriba aporta más que la misma sin ella', () => {
    const seca  = hidrologiaPredio({ ...COMPLETO, cobertura: [{ wc: 30, pct: 100 }] });
    const conAgua = hidrologiaPredio({ ...COMPLETO, cobertura: [{ wc: 30, pct: 70 }, { wc: 80, pct: 30 }] });
    expect(conAgua.coefAnual).toBeGreaterThan(seca.coefAnual);
  });

  it('sin datos de cobertura cae al valor neutro, no a cero', () => {
    const h = hidrologiaPredio({ ...COMPLETO, cobertura: null });
    expect(h.coefAnual).toBeGreaterThan(0.03);
    expect(h.coefAnual).toBeLessThanOrEqual(0.9);
  });

  it('queda siempre dentro de un rango físicamente posible', () => {
    for (const wc of [10, 20, 30, 40, 50, 60, 70, 80, 90, 95, 100]) {
      for (const grupo of ['A', 'B', 'C', 'D'] as const) {
        const h = hidrologiaPredio({ ...COMPLETO, suelo: { ...SUELO_C, grupo }, cobertura: [{ wc, pct: 100 }] });
        expect(h.coefAnual).toBeGreaterThanOrEqual(0.03);
        expect(h.coefAnual).toBeLessThanOrEqual(0.9);
      }
    }
  });
});

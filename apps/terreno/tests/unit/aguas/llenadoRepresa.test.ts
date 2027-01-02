/**
 * El llenado de la represa desde vacía y la curva cota–volumen que lo dibuja.
 *
 * La curva se prueba con el caso publicado de la pileta excavada del capítulo 11
 * del Engineering Field Manual (USDA SCS): 3.996 yd³. El balance, con cuentas que
 * se siguen a mano.
 */
import { describe, expect, it } from 'vitest';
import {
  MESES_TOPE, curvaDelVaso, llenarDesdeVacia, mojado, nivelDeVolumen, vasoParaDibujar, volumenANivel,
} from '@/lib/llenadoRepresa';
import { simularRepresaAnual, type ParamsRepresa } from '@/lib/represa';
import { grillaMetrica, puntoMetrico } from '../topografia/_grilla';

const base: ParamsRepresa = {
  capacidad_m3: 1000, area_espejo_m2: 500, cuencaArea_m2: 10_000, coefEscorrentia: 0.5,
  meses: Array.from({ length: 12 }, () => ({ precip_mm: 50, etp_mm: 0 })),
  demanda_m3_mes: 50, infiltracion_mm_dia: 0,
};

describe('llenarDesdeVacia', () => {
  it('entran 250 m³ por mes y salen 50: los 1.000 se juntan en 5 meses', () => {
    const r = llenarDesdeVacia(base, 0)!;
    expect(r.meses.slice(0, 5).map(m => m.volumen_m3)).toEqual([200, 400, 600, 800, 1000]);
    expect(r.seLlenaEn).toBe(5);
    expect(r.meses).toHaveLength(17);
  });

  it('el mes en que se termina la obra cambia la espera', () => {
    const meses = base.meses.map((_, m) => ({ precip_mm: m < 3 ? 200 : 0, etp_mm: 0 }));
    // Enero: entran 1.000 y salen 50; febrero la llena. En abril hay que esperar al verano.
    expect(llenarDesdeVacia({ ...base, meses }, 0)!.seLlenaEn).toBe(2);
    expect(llenarDesdeVacia({ ...base, meses }, 3)!.seLlenaEn).toBe(11);
    expect(llenarDesdeVacia({ ...base, meses }, 3)!.meses[0]!.mes).toBe(3);
  });

  it('si la cuenca no alcanza lo dice, con lo máximo que junta', () => {
    const r = llenarDesdeVacia({ ...base, cuencaArea_m2: 1000 }, 0)!;
    expect(r.seLlenaEn).toBeNull();
    expect(r.meses).toHaveLength(MESES_TOPE);
    expect(r.maximo).toBe(0);
  });

  it('conserva el agua: lo que entró está, salió o se perdió', () => {
    const p = { ...base, infiltracion_mm_dia: 2, meses: base.meses.map((_, m) => ({ precip_mm: 20 + 10 * m, etp_mm: 100 })) };
    let antes = 0;
    for (const m of llenarDesdeVacia(p, 4)!.meses) {
      const cierre = antes + m.aporte_m3 + m.deficit_m3 - m.evap_m3 - m.infiltr_m3 - m.demanda_m3 - m.derrame_m3;
      expect(Math.abs(m.volumen_m3 - cierre)).toBeLessThanOrEqual(4);   // redondeo de siete sumandos
      antes = m.volumen_m3;
    }
  });

  it('una vez llena sigue el mismo ciclo que informa el panel', () => {
    const p = { ...base, infiltracion_mm_dia: 2, demanda_m3_mes: 150, meses: base.meses.map((_, m) => ({ precip_mm: m < 6 ? 90 : 5, etp_mm: 80 })) };
    const r = llenarDesdeVacia(p, 0)!;
    const panel = simularRepresaAnual(p)!;
    const ultimo = r.meses.at(-1)!;
    expect(ultimo.volumen_m3).toBe(panel.meses[ultimo.mes]!.volumen_m3);
  });

  it('sin datos no inventa', () => {
    expect(llenarDesdeVacia({ ...base, capacidad_m3: 0 }, 0)).toBeNull();
    expect(llenarDesdeVacia({ ...base, meses: [] }, 0)).toBeNull();
    expect(llenarDesdeVacia({ ...base, cuencaArea_m2: NaN }, 0)).toBeNull();
  });
});

describe('la curva del vaso — pileta del Engineering Field Manual, cap. 11', () => {
  const PIE = 0.3048, YD3 = 0.764554857984;
  const PROF = 12 * PIE, LARGO = 100 * PIE, ANCHO = 40 * PIE, X0 = (80 - LARGO) / 2, Y0 = (50 - ANCHO) / 2;
  const g = grillaMetrica(126, 201, 0.4, (x, y) => -PROF + Math.max(
    0, (X0 - x) / 2, (x - X0 - LARGO) / 4, (Y0 - y) / 2, (y - Y0 - ANCHO) / 2));
  const espejo = [puntoMetrico(g, 1, 1), puntoMetrico(g, 79, 1), puntoMetrico(g, 79, 49), puntoMetrico(g, 1, 49)];
  const c = curvaDelVaso(g, espejo, 160)!;

  it('a ras del terreno da los 3.996 yd³ publicados, dentro del 1 %', () => {
    expect(Math.abs(volumenANivel(c, 0) / YD3 - 3996) / 3996).toBeLessThan(0.01);
  });

  it('del volumen se vuelve a la cota', () => {
    for (const cota of [-3.5, -2, -0.7, 0]) expect(nivelDeVolumen(c, volumenANivel(c, cota))!).toBeCloseTo(cota, 6);
    expect(nivelDeVolumen(c, 0)).toBeNull();
  });

  it('a media capacidad el agua tapa menos, y toda queda debajo del mismo pelo', () => {
    const lleno = mojado(c, 0, 1), medio = mojado(c, 0, 0.5);
    expect(medio.length).toBeLessThan(lleno.length);
    expect(medio.length).toBeGreaterThan(0);
    expect(medio.reduce((s, m) => s + m.prof_m, 0) / lleno.reduce((s, m) => s + m.prof_m, 0)).toBeCloseTo(0.5, 6);
    expect(mojado(c, 0, 0)).toEqual([]);
  });

  it('si este relieve no da la misma represa, no la dibuja', () => {
    const v = volumenANivel(curvaDelVaso(g, espejo)!, 0);
    expect(vasoParaDibujar(g, espejo, 0, v)).not.toBeNull();
    expect(vasoParaDibujar(g, espejo, 0, v * 2)).toBeNull();
    expect(vasoParaDibujar(g, espejo, 0, v / 2)).toBeNull();
    expect(vasoParaDibujar(g, [{ lat: 10, lng: 10 }, { lat: 10, lng: 11 }, { lat: 11, lng: 11 }], 0, v)).toBeNull();
  });
});

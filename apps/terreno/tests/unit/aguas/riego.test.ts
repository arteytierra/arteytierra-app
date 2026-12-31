/**
 * Tests del dominio "aguas" — el riego por sector: la lluvia efectiva (USDA-SCS
 * simplificado, por tramos), las eficiencias contra lo publicado y lo que se
 * pierde entre la fuente y el sector.
 */
import { describe, it, expect } from 'vitest';
import { textoDeParrafo } from '@/lib/aviso';
import {
  calcularRiego, eficienciaConduccion, precipEfectiva, sueloDeAcequia,
  CULTIVOS, FUENTES_EFICIENCIA, LARGOS_DE_ACEQUIA, SISTEMAS,
  type Conduccion, type ParamsRiego,
} from '@/lib/riego';

describe('precipEfectiva (USDA-SCS)', () => {
  it('lluvia nula o negativa da 0', () => {
    expect(precipEfectiva(0)).toBe(0);
    expect(precipEfectiva(-5)).toBe(0);
  });

  it('tramo bajo (≤250 mm): valores de referencia', () => {
    // p·(125 − 0.2p)/125
    expect(precipEfectiva(50)).toBeCloseTo(46, 1);   // 50·115/125 = 46
    expect(precipEfectiva(100)).toBeCloseTo(84, 1);  // 100·105/125 = 84
  });

  it('tramo alto (>250 mm): 125 + 0.1p', () => {
    expect(precipEfectiva(300)).toBeCloseTo(155, 1); // 125 + 30
  });

  it('nunca devuelve más que la lluvia caída', () => {
    for (const p of [10, 50, 100, 200, 300, 500]) {
      expect(precipEfectiva(p)).toBeLessThanOrEqual(p);
    }
  });
});

/** Un sector donde todo el agua que hace falta la pide enero, sin una gota de lluvia. */
const enEnero = (etc_mm: number, over: Partial<ParamsRiego> = {}): ParamsRiego => ({
  area_ha: 1,
  cultivo: { ...CULTIVOS[0]!, kc: 1 },
  sistema: SISTEMAS[0]!,
  eto_mes_mm: [etc_mm, ...new Array<number>(11).fill(0)],
  precip_mes_mm: new Array<number>(12).fill(0),
  agua_util_mm_m: 120, horas_dia: 8,
  ...over,
});
const conEficiencia = (eficiencia: number) => ({ ...SISTEMAS.find(s => s.id === 'surco')!, eficiencia });

describe('la eficiencia de aplicación de cada sistema', () => {
  it.each(SISTEMAS.map(s => [s.id, s] as const))('%s cae adentro de lo publicado', (_, s) => {
    expect(s.rango[0]).toBeLessThan(s.rango[1]);
    expect(s.eficiencia).toBeGreaterThanOrEqual(s.rango[0]);
    expect(s.eficiencia).toBeLessThanOrEqual(s.rango[1]);
    expect(FUENTES_EFICIENCIA[s.fuente].url).toMatch(/^https:/);
  });

  it('sólo la nebulización usa una fila prestada, y lo dice', () => {
    expect(SISTEMAS.filter(s => s.prestada).map(s => s.id)).toEqual(['nebulizacion']);
  });

  it('caso resuelto de la FAO: 198 m³ netos son 280 entregados con 70,7 %', () => {
    // Phocaides (2007), cap. 6: «Ea = 198 x 100 ÷ 280 = 70.7 percent», con una
    // lámina neta de 19,8 mm sobre una hectárea.
    const r = calcularRiego(enEnero(19.8, { sistema: conEficiencia(198 / 280) }))!;
    expect(r.meses[0]!.neto_mm).toBe(19.8);
    expect(r.meses[0]!.volumen_m3).toBe(280);
  });
});

describe('cuánta agua menos pide el goteo', () => {
  // Bruta = neta / eficiencia, con los valores de la tabla (goteo, 0,90).
  it.each([['aspersion', 17], ['canon', 28], ['surco', 39]] as const)(
    'contra %s, un %i %%', (id, ahorro) => {
      const r = calcularRiego(enEnero(200, { sistema: SISTEMAS.find(s => s.id === id)! }))!;
      expect(r.advertencias.find(a => a.clave.includes('el goteo pide'))?.datos?.ahorro).toBe(ahorro);
    },
  );

  it('al que ya riega por goteo no se le dice nada', () => {
    const r = calcularRiego(enEnero(200, { sistema: SISTEMAS.find(s => s.id === 'goteo')! }))!;
    expect(r.advertencias.some(a => a.clave.includes('el goteo pide'))).toBe(false);
  });
});

describe('el caudal en las horas de riego', () => {
  it('caso resuelto de la FAO: 26 m³/h para 1,5 ha de algodón', () => {
    // Phocaides (2007), cap. 6: Q = 10 × 1,5 ha × 85 mm / (7 días × 7 h) = 26 m³/h.
    // Los 85 mm brutos cada 7 días son la demanda bruta de un día por 7.
    const brutoDelMes = (85 / 7) * 31;
    const r = calcularRiego(enEnero(brutoDelMes * 0.7, {
      area_ha: 1.5, sistema: conEficiencia(0.7), horas_dia: 7,
    }))!;
    expect(r.caudal_operativo_ls * 3.6).toBeCloseTo(26, 0);
    expect(r.horas_dia).toBe(7);
  });

  it('es el continuo multiplicado por 24 sobre las horas', () => {
    const r = calcularRiego(enEnero(200, { area_ha: 10 }))!;
    expect(r.caudal_operativo_ls / r.caudal_continuo_ls).toBeCloseTo(3, 1);
  });
});

describe('lo que se pierde entre la fuente y el sector', () => {
  const tierra = (tramo: Conduccion['tramo'], suelo: Conduccion['suelo']): Conduccion => ({ como: 'tierra', tramo, suelo });

  it('la tabla 7 de la FAO, entera', () => {
    // Filas de la fuente: largo (más de 2.000 m), medio (200 a 2.000), corto
    // (menos de 200). Columnas: arena, franco, arcilla.
    const publicada = { larga: [60, 70, 80], media: [70, 75, 85], corta: [80, 85, 90] } as const;
    for (const [tramo, fila] of Object.entries(publicada)) {
      const leida = (['arenoso', 'franco', 'arcilloso'] as const)
        .map(suelo => Math.round(eficienciaConduccion(tierra(tramo as Conduccion['tramo'], suelo))! * 100));
      expect(leida, tramo).toEqual([...fila]);
    }
    expect(eficienciaConduccion({ como: 'revestido' })).toBe(0.95);
    expect(eficienciaConduccion({ como: 'caneria' })).toBe(1);
    expect(LARGOS_DE_ACEQUIA).toHaveLength(3);
  });

  it('caso resuelto de la FAO: canal largo en arcilla con surco, 48 %', () => {
    // Training Manual n.º 4, anexo I: ec 80 %, ea 60 %, e = 80 × 60 / 100 = 48 %.
    const r = calcularRiego(enEnero(200, { sistema: conEficiencia(0.6), conduccion: tierra('larga', 'arcilloso') }))!;
    expect(r.conduccion!.eficiencia_total).toBe(0.48);
  });

  it('no toca los números del sector: agrega los de la fuente', () => {
    const base = calcularRiego(enEnero(200, { area_ha: 3 }))!;
    const r = calcularRiego(enEnero(200, { area_ha: 3, conduccion: tierra('media', 'franco') }))!;
    const { conduccion, advertencias: _a, ...sector } = r;
    const { conduccion: sin, advertencias: _b, ...igual } = base;
    expect(sector).toEqual(igual);
    expect(sin).toBeNull();
    expect(conduccion!.volumen_toma_m3).toBe(Math.round(base.volumen_anual_m3 / 0.75));
    expect(conduccion!.caudal_toma_ls).toBeCloseTo(base.caudal_continuo_ls / 0.75, 2);
    expect(textoDeParrafo(r.advertencias)).toContain('el 25 % se pierde antes de llegar');
    expect(textoDeParrafo([conduccion!.como])).toBe('Por acequia de tierra, suelo franco, de 200 a 2.000 m');
  });

  it('sin saber cómo llega el agua no descuenta nada y dice cuánto puede ser', () => {
    for (const c of [undefined, null, { como: 'sin_dato' } as const, tierra('media', undefined), tierra(undefined, 'franco')]) {
      const r = calcularRiego(enEnero(200, { conduccion: c }))!;
      expect(r.conduccion).toBeNull();
      expect(textoDeParrafo(r.advertencias)).toContain('se pierde entre el 10 y el 40 %');
    }
  });

  it('por cañería no se descuenta nada, y no asusta con la tabla de canales', () => {
    const r = calcularRiego(enEnero(200, { conduccion: { como: 'caneria' } }))!;
    expect(r.conduccion!.volumen_toma_m3).toBe(r.volumen_anual_m3);
    const dicho = textoDeParrafo(r.advertencias);
    expect(dicho).toContain('lo que sale de la fuente llega al sector');
    expect(dicho).not.toContain('mal mantenido');
  });

  it('si la lluvia alcanza no hay agua que perder en el camino', () => {
    const r = calcularRiego(enEnero(0, { conduccion: tierra('larga', 'arenoso') }))!;
    expect(textoDeParrafo(r.advertencias)).not.toContain('se pierde');
  });

  it('el suelo de la acequia sale de la textura de la capa de arriba', () => {
    expect(sueloDeAcequia({ arcilla: 5, arena: 90, limo: 5 })).toBe('arenoso');
    expect(sueloDeAcequia({ arcilla: 20, arena: 40, limo: 40 })).toBe('franco');
    expect(sueloDeAcequia({ arcilla: 60, arena: 20, limo: 20 })).toBe('arcilloso');
    // Una composición que no suma un suelo no elige casilla.
    expect(sueloDeAcequia({ arcilla: 10, arena: 10, limo: 10 })).toBeNull();
    expect(sueloDeAcequia(null)).toBeNull();
  });
});

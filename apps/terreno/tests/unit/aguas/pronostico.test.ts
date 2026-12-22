import { describe, it, expect } from 'vitest';
import {
  agruparPorDia, desfasePorLongitud, evaluarPronostico,
  parametrosGumbel, periodoDeRetorno,
  PLANTILLAS_PRONOSTICO, RETORNO_MINIMO_ANIOS, RETORNO_TOPE_ANIOS,
  type AvisoDePronostico, type ClaseAviso, type ClimatologiaDelPunto, type PasoMet,
} from '@/lib/pronostico';

/**
 * El motor de pronóstico y avisos.
 *
 * Lo que estos tests cuidan no es que devuelva un número: es que no devuelva
 * **el triple** de la lluvia que viene, que es lo que pasa si se suman las
 * ventanas solapadas de la respuesta, y que el umbral de «lluvia grande» salga
 * de la climatología del propio punto y no de un número inventado.
 */

// ── Serie de prueba ───────────────────────────────────────────────────────────

/** Un paso con las tres ventanas, como las manda MET: solapadas. */
function paso(
  time: string,
  opts: { t?: number; h1?: number; h6?: number; h12?: number; viento?: number } = {},
): PasoMet {
  const data: PasoMet['data'] = {};
  if (opts.t !== undefined || opts.viento !== undefined) {
    data.instant = { details: { air_temperature: opts.t, wind_speed: opts.viento } };
  }
  if (opts.h1  !== undefined) data.next_1_hours  = { details: { precipitation_amount: opts.h1 } };
  if (opts.h6  !== undefined) data.next_6_hours  = { details: { precipitation_amount: opts.h6 } };
  if (opts.h12 !== undefined) data.next_12_hours = { details: { precipitation_amount: opts.h12 } };
  return { time, data };
}

/** Veinticuatro pasos horarios de un día, más el primero del siguiente. */
function diaHorario(fecha: string, mmPorHora: number, temp = 20): PasoMet[] {
  const pasos: PasoMet[] = [];
  for (let h = 0; h < 24; h++) {
    const hh = String(h).padStart(2, '0');
    pasos.push(paso(`${fecha}T${hh}:00:00Z`, {
      t: temp,
      h1: mmPorHora,
      // La trampa: la ventana de 6 horas cuenta las mismas horas que las seis
      // ventanas de 1 hora que le siguen.
      h6: mmPorHora * 6,
      h12: mmPorHora * 12,
    }));
  }
  return pasos;
}

/**
 * Una climatología sintética con una Gumbel conocida.
 *
 * Las recurrencias se generan con la misma fórmula que usa `climaExtremos`
 * —método de los momentos sobre máximos anuales, Chow, Maidment y Mays,
 * *Applied Hydrology* (1988), §12.3— así que el test de ida y vuelta compara
 * contra la curva publicada y no contra una tabla copiada a mano.
 */
function climatologia(mu: number, beta: number, umbralHeladaC = 0): ClimatologiaDelPunto {
  const y = (T: number) => -Math.log(-Math.log(1 - 1 / T));
  return {
    heladas: {
      hay_heladas: true, umbral_c: umbralHeladaC, dias_helada_anio: 12,
      ultima_helada: null, primera_helada: null, periodo_libre_dias: null,
    },
    tormenta: {
      metodo: 'Gumbel (momentos) sobre máximos anuales de P24h',
      p24h_max_registrada: Math.round((mu + beta * y(35)) * 10) / 10,
      recurrencias: [2, 5, 10, 25, 50, 100].map(T => ({
        periodo_retorno: T,
        mm: Math.round((mu + beta * y(T)) * 10) / 10,
      })),
    },
  };
}

const CLIMA = climatologia(40, 15);
const mmDe = (T: number): number =>
  CLIMA.tormenta.recurrencias.find(r => r.periodo_retorno === T)?.mm ?? 0;

// ── El día local ──────────────────────────────────────────────────────────────

describe('el día local', () => {
  it('sale de la longitud, a la hora entera', () => {
    expect(desfasePorLongitud(-64.18)).toBe(-4);   // Córdoba
    expect(desfasePorLongitud(0)).toBe(0);
    expect(desfasePorLongitud(10.72)).toBe(1);     // Oslo
    expect(desfasePorLongitud(151.2)).toBe(10);    // Sídney
  });

  it('una lluvia de la madrugada UTC cae el día anterior al oeste', () => {
    // 02:00 UTC con desfase −4 son las 22:00 del día anterior.
    const dias = agruparPorDia(
      [paso('2026-12-25T02:00:00Z', { t: 18, h1: 5 }), paso('2026-12-25T03:00:00Z', { t: 18 })],
      -64.18,
    );
    expect(dias[0]?.fecha).toBe('2026-12-24');
  });
});

// ── La lluvia, que es donde se cuenta dos veces ───────────────────────────────

describe('la lluvia del día', () => {
  it('no suma las ventanas solapadas: con pasos horarios usa la de una hora', () => {
    const pasos = [...diaHorario('2026-12-25', 2), paso('2026-12-26T00:00:00Z', { t: 20 })];
    const dia = agruparPorDia(pasos, 0).find(d => d.fecha === '2026-12-25');
    // 24 horas × 2 mm = 48. Sumar también las de 6 y 12 horas daría 480.
    expect(dia?.lluvia_mm).toBe(48);
    expect(dia?.incompleto).toBe(false);
    expect(dia?.paso_max_h).toBe(1);
  });

  it('con pasos cada seis horas usa la ventana de seis y no pierde cinco', () => {
    const pasos = [
      paso('2026-12-25T00:00:00Z', { t: 20, h1: 1, h6: 9 }),
      paso('2026-12-25T06:00:00Z', { t: 20, h1: 1, h6: 9 }),
      paso('2026-12-25T12:00:00Z', { t: 20, h1: 1, h6: 9 }),
      paso('2026-12-25T18:00:00Z', { t: 20, h1: 1, h6: 9 }),
      paso('2026-12-26T00:00:00Z', { t: 20 }),
    ];
    const dia = agruparPorDia(pasos, 0).find(d => d.fecha === '2026-12-25');
    expect(dia?.lluvia_mm).toBe(36);
    expect(dia?.paso_max_h).toBe(6);
  });

  it('declara el hueco cuando la ventana que haría falta no vino', () => {
    const pasos = [
      paso('2026-12-25T00:00:00Z', { t: 20, h1: 1 }),   // seis horas y solo trae una
      paso('2026-12-25T06:00:00Z', { t: 20, h1: 1 }),
      paso('2026-12-26T00:00:00Z', { t: 20 }),
    ];
    const dia = agruparPorDia(pasos, 0).find(d => d.fecha === '2026-12-25');
    expect(dia?.incompleto).toBe(true);
  });

  it('el día del último paso queda incompleto: no hay con qué medir su ventana', () => {
    const dias = agruparPorDia(diaHorario('2026-12-25', 1), 0);
    expect(dias.at(-1)?.incompleto).toBe(true);
  });

  it('toma la mínima, la máxima y el viento máximo de los instantes', () => {
    const pasos = [
      paso('2026-12-25T00:00:00Z', { t: -2, viento: 3 }),
      paso('2026-12-25T01:00:00Z', { t: 14, viento: 9 }),
      paso('2026-12-25T02:00:00Z', { t: 6,  viento: 5 }),
      paso('2026-12-26T00:00:00Z', { t: 10 }),
    ];
    const dia = agruparPorDia(pasos, 0).find(d => d.fecha === '2026-12-25');
    expect(dia?.tmin_c).toBe(-2);
    expect(dia?.tmax_c).toBe(14);
    expect(dia?.viento_max_ms).toBe(9);
  });
});

// ── El período de retorno del propio punto ────────────────────────────────────

describe('el período de retorno', () => {
  it('recupera los parámetros del ajuste que publicó climaExtremos', () => {
    const p = parametrosGumbel(CLIMA.tormenta);
    expect(p?.mu).toBeCloseTo(40, 1);
    expect(p?.beta).toBeCloseTo(15, 1);
  });

  it('invierte la curva: cada recurrencia publicada vuelve a su propio T', () => {
    for (const r of CLIMA.tormenta.recurrencias) {
      const T = periodoDeRetorno(r.mm, CLIMA.tormenta);
      // Tolerancia del 5 %: las recurrencias vienen redondeadas a 0,1 mm.
      expect(T).not.toBeNull();
      expect(Math.abs((T as number) - r.periodo_retorno) / r.periodo_retorno).toBeLessThan(0.05);
    }
  });

  it('no extrapola arriba del tope del ajuste', () => {
    expect(periodoDeRetorno(mmDe(100) * 3, CLIMA.tormenta)).toBe(RETORNO_TOPE_ANIOS);
  });

  it('una lluvia chica se queda abajo del piso del aviso, y nunca bajo un año', () => {
    const T = periodoDeRetorno(0.2, CLIMA.tormenta);
    expect(T).toBeGreaterThanOrEqual(1);
    expect(T as number).toBeLessThan(RETORNO_MINIMO_ANIOS);
  });

  it('sin las dos recurrencias del borde no hay curva que invertir', () => {
    const rota = { recurrencias: [{ periodo_retorno: 5, mm: 60 }] };
    expect(parametrosGumbel(rota)).toBeNull();
    expect(periodoDeRetorno(100, rota)).toBeNull();
  });
});

// ── La decisión ───────────────────────────────────────────────────────────────

const diaCon = (o: Partial<Parameters<typeof evaluarPronostico>[0][number]>) => ({
  fecha: '2026-12-25', lluvia_mm: 0, tmin_c: 15, tmax_c: 25,
  viento_max_ms: 4, paso_max_h: 1, incompleto: false, ...o,
});

const clases = (avisos: AvisoDePronostico[]): ClaseAviso[] => avisos.map(a => a.clase);

describe('qué amerita ir a ver', () => {
  it('una lluvia bajo la de dos años no amerita nada', () => {
    const avisos = evaluarPronostico([diaCon({ lluvia_mm: mmDe(2) - 5 })], CLIMA);
    expect(avisos).toHaveLength(0);
  });

  it('la lluvia de dos años avisa, y dice cada cuánto vuelve acá', () => {
    const avisos = evaluarPronostico([diaCon({ lluvia_mm: mmDe(2) })], CLIMA);
    expect(clases(avisos)).toEqual(['lluvia']);
    expect(avisos[0]?.aviso.datos?.retorno).toBe(2);
    expect(avisos[0]?.categoria).toBe('obra');
  });

  it('la de diez años cambia de tono', () => {
    expect(clases(evaluarPronostico([diaCon({ lluvia_mm: mmDe(10) })], CLIMA)))
      .toEqual(['lluvia_fuerte']);
  });

  it('arriba del tope deja de dar el número', () => {
    const avisos = evaluarPronostico([diaCon({ lluvia_mm: mmDe(100) * 2 })], CLIMA);
    expect(clases(avisos)).toEqual(['lluvia_extrema']);
    expect(avisos[0]?.aviso.datos?.retorno).toBeUndefined();
  });

  it('la helada avisa con la mínima y manda a mirar la plantación', () => {
    const avisos = evaluarPronostico([diaCon({ tmin_c: -1.5 })], CLIMA);
    expect(clases(avisos)).toEqual(['helada']);
    expect(avisos[0]?.aviso.datos?.tmin).toBe(-1.5);
    expect(avisos[0]?.categoria).toBe('vegetacion');
  });

  it('respeta el umbral de helada del punto y no un cero propio', () => {
    const conUmbral3 = climatologia(40, 15, 3);
    expect(clases(evaluarPronostico([diaCon({ tmin_c: 2 })], conUmbral3))).toEqual(['helada']);
    expect(evaluarPronostico([diaCon({ tmin_c: 2 })], CLIMA)).toHaveLength(0);
  });

  it('sin climatología avisa la helada y calla la lluvia', () => {
    const avisos = evaluarPronostico(
      [diaCon({ lluvia_mm: mmDe(100), tmin_c: -4 })],
      null,
    );
    expect(clases(avisos)).toEqual(['helada']);
  });

  it('un día incompleto no avisa nada', () => {
    const avisos = evaluarPronostico(
      [diaCon({ lluvia_mm: mmDe(100), tmin_c: -4, incompleto: true })],
      CLIMA,
    );
    expect(avisos).toHaveLength(0);
  });

  it('un día con pasos cada doce horas no avisa: la mínima no se midió', () => {
    const avisos = evaluarPronostico(
      [diaCon({ lluvia_mm: mmDe(100), tmin_c: -4, paso_max_h: 12 })],
      CLIMA,
    );
    expect(avisos).toHaveLength(0);
  });
});

// ── Las oraciones ─────────────────────────────────────────────────────────────

describe('las plantillas', () => {
  /** Todas las ramas, una por clase declarada. */
  const alcanzables = (): AvisoDePronostico[] => [
    ...evaluarPronostico([diaCon({ lluvia_mm: mmDe(2) })], CLIMA),
    ...evaluarPronostico([diaCon({ lluvia_mm: mmDe(10) })], CLIMA),
    ...evaluarPronostico([diaCon({ lluvia_mm: mmDe(100) * 2 })], CLIMA),
    ...evaluarPronostico([diaCon({ tmin_c: -1 })], CLIMA),
  ];

  it('las declaradas y las alcanzables son el mismo conjunto', () => {
    const declaradas = new Set(Object.keys(PLANTILLAS_PRONOSTICO));
    const vistas = new Set(alcanzables().map(a => a.clase as string));
    expect([...vistas].sort()).toEqual([...declaradas].sort());
  });

  it('cada aviso trae valor para cada marca de su plantilla', () => {
    for (const a of alcanzables()) {
      for (const aviso of [a.aviso, a.mirar]) {
        const marcas = [...aviso.clave.matchAll(/\{(\w+)\}/g)].map(m => m[1]);
        for (const marca of marcas) {
          expect(
            aviso.datos?.[marca as string] ?? aviso.rotulos?.[marca as string],
            `falta ${marca} en «${aviso.clave}»`,
          ).toBeDefined();
        }
      }
    }
  });
});

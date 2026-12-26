import { describe, expect, it } from 'vitest';
import { dominioIndice, escribirIndice, rotulosDelEje, tramosSeguidos } from '@/lib/graficoIndice';
import { correrMes } from '@/lib/vegetacion';

describe('el eje del índice', () => {
  it('son décimas enteras que contienen todos los valores', () => {
    const d = dominioIndice([0.13, 0.62, 0.48]);
    expect(d).toEqual({ desde: 0, hasta: 0.8, marcas: [0, 0.2, 0.4, 0.6, 0.8] });
  });

  it('un año sin novedades no se estira hasta parecer un derrumbe', () => {
    // Dos centésimas: menos de lo que el índice distingue.
    const { desde, hasta } = dominioIndice([0.44, 0.46]);
    expect(hasta - desde).toBeCloseTo(0.4, 9);
    expect(desde).toBeLessThanOrEqual(0.4);
    expect(hasta).toBeGreaterThanOrEqual(0.5);
  });

  it('entra lo negativo, y no pasa de los límites del índice', () => {
    const agua = dominioIndice([-0.24, 0.29]);
    expect(agua.desde).toBeLessThanOrEqual(-0.24);
    expect(agua.hasta).toBeGreaterThanOrEqual(0.29);
    expect(agua.marcas).toContain(0);
    expect(dominioIndice([0.97, 0.99])).toMatchObject({ desde: 0.6, hasta: 1 });
    expect(dominioIndice([-0.99])).toMatchObject({ desde: -1, hasta: -0.6 });
  });

  it('las marcas empiezan y terminan en los bordes, a pasos iguales', () => {
    for (const v of [[0.1, 0.9], [0.31, 0.55], [-0.9, 0.9], [0.5]]) {
      const { desde, hasta, marcas } = dominioIndice(v);
      expect(marcas[0]).toBe(desde);
      expect(marcas.at(-1)).toBe(hasta);
      const pasos = marcas.slice(1).map((m, i) => Math.round((m - marcas[i]!) * 10));
      expect(new Set(pasos).size).toBe(1);
    }
  });

  it('sin datos no revienta', () => {
    expect(dominioIndice([]).marcas.length).toBeGreaterThan(1);
    expect(dominioIndice([NaN]).desde).toBe(0);
  });
});

describe('los tramos', () => {
  it('donde falta un mes, la línea se corta', () => {
    const tiene = [true, true, false, true, false, false, true, true];
    expect(tramosSeguidos(8, (i) => tiene[i]!)).toEqual([[0, 1], [3], [6, 7]]);
    expect(tramosSeguidos(3, () => false)).toEqual([]);
  });
});

describe('los meses al pie', () => {
  const doce = (ultimo: string) => Array.from({ length: 12 }, (_, i) => correrMes(ultimo, i - 11));
  const escritos = (ultimo: string, angosto: boolean) => {
    const meses = doce(ultimo);
    return rotulosDelEje(meses, angosto).map((r) => ({ mes: meses[r.i]!, anio: r.anio }));
  };

  it('en pantalla ancha van los doce, con el año donde cambia', () => {
    const junio = escritos('2026-06', false);
    expect(junio).toHaveLength(12);
    expect(junio.filter((r) => r.anio)).toEqual([
      { mes: '2025-07', anio: '2025' }, { mes: '2026-01', anio: '2026' },
    ]);
  });

  it('el primer año se calla si quedaría pegado al otro', () => {
    expect(escritos('2026-11', false).filter((r) => r.anio)).toEqual([{ mes: '2026-01', anio: '2026' }]);
  });

  it('en teléfono va uno de cada dos, y el año nunca cuelga de un mes que no está', () => {
    for (let n = 1; n <= 12; n++) {
      const ultimo = `2026-${String(n).padStart(2, '0')}`;
      const r = escritos(ultimo, true);
      expect(r).toHaveLength(6);
      expect(r.at(-1)!.mes).toBe(ultimo);
      expect(r.some((x) => x.anio === '2026')).toBe(true);
      for (const x of r) if (x.anio) expect(x.mes.startsWith(x.anio)).toBe(true);
    }
  });
});

describe('el número escrito', () => {
  it('siempre dos decimales, con coma y sin menos cero', () => {
    expect(escribirIndice(0.5)).toBe('0,50');
    expect(escribirIndice(-0.236)).toBe('-0,24');
    expect(escribirIndice(-0.004)).toBe('0,00');
  });
});

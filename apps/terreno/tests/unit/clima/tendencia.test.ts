import { describe, expect, it } from 'vitest';
import {
  buscarTendencia, colaExactaKendall, mannKendall, mediana, pBilateralT,
  pendienteTheilSen, rectaMinimosCuadrados,
  ANIOS_MINIMOS, SIGNIFICANCIA,
  type AnioDeSerie,
} from '@/lib/tendencia';

/** Todas las permutaciones de una lista corta, para probar contra la cuenta a mano. */
function permutaciones<T>(xs: readonly T[]): T[][] {
  if (xs.length <= 1) return [[...xs]];
  return xs.flatMap((x, i) =>
    permutaciones([...xs.slice(0, i), ...xs.slice(i + 1)]).map((r) => [x, ...r]));
}

function anios(valores: number[], lluvias: (number | null)[]): AnioDeSerie[] {
  return valores.map((valor, i) => ({
    hasta: `${2018 + i}-11`, valor, lluvia_mm: lluvias[i] ?? null,
  }));
}

describe('la distribución exacta de Mann-Kendall', () => {
  // La tabla A18 de Gilbert (1987) y la de Kendall (1975): P(S ≥ s).
  it.each([
    [4, 6, 0.042], [4, 4, 0.167], [5, 10, 0.0083], [5, 8, 0.042], [5, 6, 0.117],
    [8, 16, 0.031], [8, 18, 0.016], [8, 20, 0.0071], [9, 20, 0.022], [10, 23, 0.023],
  ])('con n = %i y S = %i da %f', (n, s, p) => {
    expect(colaExactaKendall(n, s)).toBeCloseTo(p, p < 0.01 ? 3 : 2);
  });

  it('coincide con contar las 5040 permutaciones de siete años', () => {
    const todas = permutaciones([1, 2, 3, 4, 5, 6, 7]);
    const eses = todas.map((x) => mannKendall(x)!.s);
    for (const s of [1, 5, 9, 13, 15, 21]) {
      const contadas = eses.filter((e) => e >= s).length / todas.length;
      expect(colaExactaKendall(7, s)).toBeCloseTo(contadas, 12);
    }
  });

  it('una serie que sube siempre llega al máximo', () => {
    const r = mannKendall([1, 2, 3, 4, 5])!;
    expect(r).toMatchObject({ n: 5, s: 10, exacta: true });
    expect(r.p).toBeCloseTo(2 / 120, 12);
  });

  it('dar vuelta la serie cambia el signo y no la probabilidad', () => {
    const x = [3.1, 2.2, 5.9, 4.4, 6.3, 5.1, 7.7, 6.8];
    const ida = mannKendall(x)!;
    const vuelta = mannKendall([...x].reverse())!;
    expect(vuelta.s).toBe(-ida.s);
    expect(vuelta.p).toBeCloseTo(ida.p, 12);
  });

  it('con empates lo declara y no usa la distribución exacta', () => {
    const r = mannKendall([1, 2, 2, 3, 4, 4, 5, 6])!;
    expect(r.exacta).toBe(false);
    expect(r.p).toBeLessThan(0.05);
  });

  it('con todos iguales no hay tendencia', () => {
    expect(mannKendall([2, 2, 2, 2, 2])).toMatchObject({ s: 0, p: 1 });
  });

  it('un hueco no se rellena: no hay prueba', () => {
    expect(mannKendall([1, 2, NaN, 4, 5])).toBeNull();
    expect(mannKendall([1, 2, 3])).toBeNull();
  });
});

describe('la pendiente de Theil-Sen', () => {
  it('sobre una recta devuelve la pendiente', () => {
    expect(pendienteTheilSen([1, 3, 5, 7])).toBeCloseTo(2, 12);
  });

  it('un año raro no la mueve', () => {
    expect(pendienteTheilSen([1, 2, 3, 100, 5, 6, 7])).toBeCloseTo(1, 12);
  });

  it('la mediana de una lista vacía no es cero', () => {
    expect(mediana([])).toBeNull();
    expect(mediana([3, 1, 2])).toBe(2);
    expect(mediana([4, 1, 2, 3])).toBe(2.5);
  });
});

describe('la recta', () => {
  // El primer juego del cuarteto de Anscombe (1973), que está publicado con su
  // resultado: y = 3,00 + 0,500·x, R² = 0,67, t = 4,24.
  const x = [10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5];
  const y = [8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68];

  it('reproduce el cuarteto de Anscombe', () => {
    const r = rectaMinimosCuadrados(x, y)!;
    expect(r.pendiente).toBeCloseTo(0.500, 3);
    expect(r.ordenada).toBeCloseTo(3.00, 2);
    expect(r.r2).toBeCloseTo(0.667, 3);
    expect(r.p).toBeCloseTo(0.00217, 5);
  });

  // La tabla de la t de Student, bilateral.
  it.each([
    [2.306, 8, 0.05], [2.571, 5, 0.05], [3.355, 8, 0.01], [2.228, 10, 0.05], [1.860, 8, 0.10],
  ])('t = %f con %i grados de libertad es p = %f', (t, gl, p) => {
    expect(pBilateralT(t, gl)).toBeCloseTo(p, 3);
  });

  it('con x constante no inventa una pendiente', () => {
    expect(rectaMinimosCuadrados([5, 5, 5, 5], [1, 2, 3, 4])).toBeNull();
  });

  // Wessels et al. (2007) §4.1: con 16 temporadas, las regresiones con R² > 0,3
  // eran significativas. Es la misma cuenta, hecha con otra herramienta.
  it('con 16 años el corte de significancia cae cerca de R² = 0,3', () => {
    const t = (r2: number) => Math.sqrt((r2 * 14) / (1 - r2));
    expect(pBilateralT(t(0.30), 14)).toBeLessThan(0.05);
    expect(pBilateralT(t(0.20), 14)).toBeGreaterThan(0.05);
  });
});

describe('el veredicto', () => {
  const LLUVIAS = [420, 610, 380, 720, 510, 460, 650, 390, 560];
  /** Un campo al que sólo lo mueve la lluvia, con un ruido chico que no es tendencia. */
  const RUIDO = [0.004, -0.006, 0.003, -0.002, 0.006, -0.005, 0.002, -0.004, 0.001];
  const porLluvia = LLUVIAS.map((mm, i) => 0.10 + 0.06 * Math.log(mm) + RUIDO[i]!);

  it('con pocos años no busca, y no dice «sin tendencia»', () => {
    const t = buscarTendencia(anios([0.3, 0.4, 0.5], [500, 500, 500]));
    expect(t.veredicto).toBe('pocos_anios');
    expect(t.anios).toBe(3);
    expect(t.mk).toBeNull();
  });

  it('si sólo lo mueve la lluvia, descuenta la lluvia y no encuentra nada', () => {
    const t = buscarTendencia(anios(porLluvia, LLUVIAS));
    expect(t.camino).toBe('residuos');
    expect(t.recta!.p).toBeLessThan(SIGNIFICANCIA);
    expect(t.veredicto).toBe('sin_tendencia');
  });

  it('una mejora de verdad aparece aunque la lluvia la tape', () => {
    // Un campo semiárido: el vigor responde fuerte a la lluvia y encima mejora
    // 0,01 por año. Mirando el vigor solo, los años secos tapan la mejora.
    const semiarido = LLUVIAS.map((mm, i) => -0.8 + 0.20 * Math.log(mm) + RUIDO[i]! + 0.010 * i);
    const crudo = mannKendall(semiarido)!;
    expect(crudo.s).toBe(12);
    expect(crudo.p).toBeGreaterThan(SIGNIFICANCIA);
    const t = buscarTendencia(anios(semiarido, LLUVIAS));
    expect(t.veredicto).toBe('mejora');
    expect(t.camino).toBe('residuos');
    expect(t.mk!.s).toBe(32);
    expect(t.por_anio!).toBeGreaterThan(0.008);
    expect(t.por_anio!).toBeLessThan(0.012);
  });

  it('una serie de años cada vez más húmedos no es una mejora', () => {
    // El caso que importa: el vigor sube todos los años y es sólo la lluvia.
    const subiendo = [300, 350, 400, 460, 520, 590, 660, 740, 820];
    const vigor = subiendo.map((mm, i) => 0.10 + 0.06 * Math.log(mm) + RUIDO[i]! / 3);
    expect(mannKendall(vigor)!.p).toBeLessThan(SIGNIFICANCIA);
    expect(buscarTendencia(anios(vigor, subiendo)).veredicto).not.toBe('mejora');
  });

  it('una caída con la lluvia pareja es una caída', () => {
    const baja = [0.52, 0.50, 0.49, 0.47, 0.46, 0.43, 0.42, 0.40, 0.38];
    const pareja = [500, 510, 495, 505, 498, 507, 493, 511, 502];
    const t = buscarTendencia(anios(baja, pareja));
    expect(t.veredicto).toBe('empeora');
    expect(t.camino).toBe('directo');
    expect(t.por_anio!).toBeCloseTo(-0.0175, 3);
  });

  it('sin lluvia hay cambio pero no hay a quién atribuírselo', () => {
    const sube = [0.30, 0.32, 0.33, 0.35, 0.36, 0.38, 0.40, 0.41];
    const t = buscarTendencia(anios(sube, sube.map(() => null)));
    expect(t.veredicto).toBe('confundida');
    expect(t.recta).toBeNull();
  });

  it('si la lluvia no explica pero también viene subiendo, no elige', () => {
    // Vigor que sube parejo; lluvia que sube a los saltos y no ajusta.
    const sube = [0.30, 0.32, 0.33, 0.35, 0.36, 0.38, 0.40, 0.41, 0.43];
    const saltos = [900, 520, 940, 980, 610, 1010, 1040, 990, 1100];
    const t = buscarTendencia(anios(sube, saltos));
    expect(t.recta!.p).toBeGreaterThan(SIGNIFICANCIA);
    expect(t.veredicto).toBe('confundida');
  });

  it('una relación al revés con la lluvia no se descuenta', () => {
    const anegado = LLUVIAS.map((mm, i) => 0.9 - 0.06 * Math.log(mm) + RUIDO[i]! / 4);
    const t = buscarTendencia(anios(anegado, LLUVIAS));
    expect(t.recta!.pendiente).toBeLessThan(0);
    expect(t.camino).toBe('directo');
  });

  it('con el mínimo de años hacen falta 23 de los 28 pares, que es lo que dice el comentario', () => {
    const pares = (ANIOS_MINIMOS * (ANIOS_MINIMOS - 1)) / 2;
    expect(pares).toBe(28);
    const necesario = [...Array(pares + 1).keys()]
      .filter((s) => (pares - s) % 2 === 0)
      .find((s) => 2 * colaExactaKendall(ANIOS_MINIMOS, s) <= SIGNIFICANCIA)!;
    expect((pares + necesario) / 2).toBe(23);
    // Y con seis, 14 de 15.
    const conSeis = [...Array(16).keys()]
      .filter((s) => (15 - s) % 2 === 0)
      .find((s) => 2 * colaExactaKendall(6, s) <= SIGNIFICANCIA)!;
    expect((15 + conSeis) / 2).toBe(14);
  });
});

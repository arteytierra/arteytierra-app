import { describe, expect, it } from 'vitest';
import { calcularEscorrentias } from '@/lib/escorrentias';
import { armarRedDeFlujo } from '@/lib/recorridoAgua';
import { shaderDesdeGrilla } from '@/lib/shaders';
import {
  escurrimientoPorTramo, hietogramaBloques, obrasDelPredio, prepararRed, simularTormenta, tormentaDelDia,
  volumenRedondo, type ObraRetencion,
} from '@/lib/tormentaPredio';
import { grillaMetrica, puntoMetrico } from '../topografia/_grilla';

const suma = (xs: readonly number[]) => xs.reduce((s, x) => s + x, 0);

describe('cómo cae la tormenta', () => {
  /**
   * Chow, Maidment y Mays (1988), § 14.4: Denver, 10 años, 2 h en tramos de 10 min,
   * con i = 96,6 / (Td^0,97 + 13,90) en pulgadas por hora. El hietograma publicado.
   */
  it('REPRODUCE EL HIETOGRAMA PUBLICADO DE DENVER', () => {
    const acumulada = Array.from({ length: 12 }, (_, k) => {
      const td = (k + 1) * 10;
      return (96.6 / (td ** 0.97 + 13.9)) * (td / 60);
    });
    const publicado = [0.024, 0.033, 0.050, 0.084, 0.178, 0.693, 0.308, 0.117, 0.063, 0.040, 0.028, 0.021];
    hietogramaBloques(acumulada).forEach((p, k) => expect(Math.abs(p - publicado[k]!)).toBeLessThanOrEqual(0.0015));
  });

  it('el día entero suma la lluvia de diseño, ni más ni menos', () => {
    const t = tormentaDelDia(120);
    expect(t).toHaveLength(48);
    expect(suma(t)).toBeCloseTo(120, 6);
    expect(Math.max(...t)).toBe(t[23]);
  });
});

describe('cuánto escurre mientras llueve', () => {
  /** NEH 630, cap. 10 (2004), tabla 10-2: 21 horas de lluvia sobre una cuenca de CN 80, en pulgadas. */
  it('REPRODUCE LA TABLA 10-2 DEL NEH 630', () => {
    const lluvia = [0, .15, .30, .62, 1.01, 1.27, 1.36, 1.36, 1.38, 1.38, 1.55, 1.87, 2.25, 2.61, 2.66, 2.68, 3.22, 4.17, 4.82, 4.93, 5.00];
    const escurrido = [0, 0, 0, 0, .08, .18, .22, .22, .23, .23, .32, .48, .72, .97, 1.00, 1.02, 1.42, 2.18, 2.74, 2.83, 2.89];
    const tramos = lluvia.map((p, k) => (p - (lluvia[k - 1] ?? 0)) * 25.4);
    let q = 0;
    escurrimientoPorTramo(tramos, 80).forEach((dq, k) => {
      q += dq / 25.4;
      expect(Math.abs(q - escurrido[k]!), `hora ${k + 1}`).toBeLessThanOrEqual(0.011);
    });
  });
});

describe('la tormenta con y sin obras', () => {
  const PASO = 10, LADO = 30;
  /** Un plano inclinado que baja hacia donde diga `rumbo` (radianes). */
  function ladera(rumbo: number, dentro?: (r: number, c: number) => boolean) {
    const g = grillaMetrica(LADO, LADO, PASO, (x, y) => 500 - 0.05 * (x * Math.cos(rumbo) + y * Math.sin(rumbo)));
    if (dentro) g.dentro = Uint8Array.from({ length: LADO * LADO }, (_, i) => (dentro((i / LADO) | 0, i % LADO) ? 1 : 0));
    const shader = shaderDesdeGrilla(g)!;
    return { g, red: armarRedDeFlujo(shader, calcularEscorrentias(shader))! };
  }
  const AREA = LADO * LADO * PASO * PASO;
  const lluvia = tormentaDelDia(100), CN = 80;
  const escurre_m3 = (suma(escurrimientoPorTramo(lluvia, CN)) / 1000) * AREA;
  const correr = (red: ReturnType<typeof ladera>['red'], obras: ObraRetencion[], area = AREA) =>
    simularTormenta(prepararRed(red, obras, area)!, obras, lluvia, CN).at(-1)!;

  it('SIN OBRAS SE VA TODO LO QUE ESCURRE', () => {
    const fin = correr(ladera(0).red, []);
    expect(fin.llovido_m3).toBeCloseTo(0.1 * AREA, 3);
    expect(fin.salio_m3).toBeCloseTo(escurre_m3, 3);
    expect(fin.retenido_m3).toBe(0);
  });

  it('EN TODO MOMENTO LO QUE LLOVIÓ ES LO QUE ENTRÓ, LO QUE SE FRENÓ Y LO QUE SE FUE', () => {
    const { g, red } = ladera(0.4);
    const obras = [{ id: 'a', traza: [puntoMetrico(g, 150, -5), puntoMetrico(g, 150, 295)], libre_m3: 300 }];
    for (const k of simularTormenta(prepararRed(red, obras, AREA)!, obras, lluvia, CN)) {
      expect(k.absorbido_m3 + k.retenido_m3 + k.salio_m3).toBeCloseTo(k.llovido_m3, 6);
    }
  });

  // Una zanja marcada celda por celda era un colador en diagonal: por eso se prueba girada.
  it.each([0, 0.3, Math.PI / 4, 1.1, Math.PI / 2, 2.5, 4])('UNA ZANJA CRUZADA A LA LADERA NO DEJA PASAR NADA, GIRADA %f', rumbo => {
    const { g, red } = ladera(rumbo);
    const mitad = ((LADO - 1) * PASO) / 2, L = 400;
    const ux = Math.cos(rumbo), uy = Math.sin(rumbo);
    // Corrida media celda para no pasar por los centros, y más larga que la ladera.
    const cx = mitad + ux * 3.3, cy = mitad + uy * 3.3;
    const traza = Array.from({ length: 9 }, (_, k) => {
      const s = -L + (k * 2 * L) / 8;
      return puntoMetrico(g, cx - uy * s, cy + ux * s);
    });
    const obras = [{ id: 'z', traza, libre_m3: 1e9 }];
    // Lo que nace aguas arriba de la zanja: la misma cuenta, hecha celda por celda.
    let arriba = 0;
    for (let r = 0; r < LADO; r++) for (let c = 0; c < LADO; c++) {
      if ((c * PASO - cx) * ux + (r * PASO - cy) * uy < 0) arriba++;
    }
    const fin = correr(red, obras);
    const cota = (escurre_m3 * arriba) / (LADO * LADO);
    // En los rumbos torcidos algo se va por el costado antes de llegar: nunca de más.
    expect(fin.retenido_m3).toBeLessThanOrEqual(cota + 1e-6);
    expect(fin.retenido_m3).toBeGreaterThan(cota * 0.6);
    if (rumbo === 0 || rumbo === Math.PI / 2) expect(fin.retenido_m3).toBeCloseTo(cota, 6);
  });

  it('UNA ZANJA LLENA DEJA SEGUIR EL SOBRANTE, Y LO AGARRA LA DE ABAJO', () => {
    const { g, red } = ladera(0);
    const zanja = (x: number, id: string, libre_m3: number) =>
      ({ id, traza: [puntoMetrico(g, x, -5), puntoMetrico(g, x, 295)], libre_m3 });
    const fin = correr(red, [zanja(103, 'arriba', 50), zanja(203, 'abajo', 80)]);
    expect(fin.obras_m3).toEqual([50, 80].map(x => expect.closeTo(x, 6)));
  });

  it('dos zanjas más juntas que el ancho de la celda cuentan las dos, primero la de arriba', () => {
    const { g, red } = ladera(0);
    const z = (x: number, id: string, libre_m3: number) => ({ id, traza: [puntoMetrico(g, x, -5), puntoMetrico(g, x, 295)], libre_m3 });
    const fin = correr(red, [z(207, 'abajo', 1e9), z(203, 'arriba', 400)]);
    expect(fin.obras_m3[1]).toBeCloseTo(400, 6);
    expect(fin.obras_m3[0]).toBeCloseTo(escurre_m3 * (21 / 30) - 400, 3);
  });

  it('sólo cuenta la lluvia que cae adentro del predio, con la superficie del predio', () => {
    const { red } = ladera(0, (r, c) => c >= 10 && c < 20);
    const fin = correr(red, [], 12_345);
    expect(fin.llovido_m3).toBeCloseTo(1234.5, 6);
    expect(fin.salio_m3).toBeCloseTo((escurre_m3 / AREA) * 12_345, 6);
  });
});

describe('las obras del proyecto', () => {
  const p = (lat: number, lng: number) => ({ lat, lng });
  const espejo = [p(0, 0), p(0, 1), p(1, 1)];
  const swales = { bloques: [{ resultado: {
    seccion: { area_m2: 0.5 },
    swales: [{ puntos: [p(0, 0), p(0, 1)], longitud_m: 100, volumen_m3: 900 }],
  } }] } as never;

  it('DE UNA ZANJA CUENTA LO QUE LE ENTRA, NO LO QUE INTERCEPTA LA FRANJA', () => {
    expect(obrasDelPredio({ swales, lleno: 0 })).toEqual([expect.objectContaining({ libre_m3: 50 })]);
  });

  it('de la represa cuenta el lugar libre, y nada si su nivel no se alcanza', () => {
    const represa = { capacidad_m3: 1000 };
    expect(obrasDelPredio({ represa, espejo, lleno: 0.5 })[0]!.libre_m3).toBe(500);
    expect(obrasDelPredio({ represa, espejo, lleno: 0 })[0]!.traza).toHaveLength(4);
    expect(obrasDelPredio({
      represa: { ...represa, sobre_muro: { nivel_m: 2, hasta_m: 1, nada: false } }, espejo, lleno: 0,
    })).toEqual([]);
  });

  it('redondea a dos cifras', () => {
    expect([0, 7.4, 84, 1234, 98_765].map(volumenRedondo)).toEqual([0, 7, 84, 1200, 99_000]);
  });
});

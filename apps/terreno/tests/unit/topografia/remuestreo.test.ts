/**
 * Pasar un relieve de una grilla a otra.
 *
 * Todo se prueba sobre un plano inclinado porque ahí el resultado se conoce sin
 * calcularlo: cualquier error de posición —medio píxel, un promedio cargado para
 * un lado— aparece como una cota corrida, y en un relieve cualquiera no se vería.
 */
import { describe, expect, it } from 'vitest';
import { cotaDeNodo, leerBilineal, lecturasDeNodo, LECTURAS_MAX } from '@/lib/elevacion/remuestreo';
import { remuestrearGrilla } from '@/lib/grillaElevacion';
import { grillaDesdeFn } from './_grilla';

const ANCHO = 60, ALTO = 40;
const plano = (x: number, y: number) => 300 + 0.7 * x - 0.4 * y;
const celdas = (vacia: (x: number, y: number) => boolean = () => false) =>
  Float64Array.from({ length: ANCHO * ALTO }, (_, i) => {
    const x = i % ANCHO, y = Math.floor(i / ANCHO);
    return vacia(x, y) ? NaN : plano(x, y);
  });

describe('leer una cota entre celdas', () => {
  const z = celdas();
  const leer = (x: number, y: number) => leerBilineal(z, ANCHO, ALTO, x, y);

  it('sobre un plano es exacta en cualquier posición', () => {
    for (const [x, y] of [[0, 0], [12.25, 7.8], [58.99, 38.5], [59, 39]] as const) {
      expect(leer(x, y)).toBeCloseTo(plano(x, y), 9);
    }
  });

  it('el archivo termina en el borde de la última celda, medio paso después de su centro', () => {
    expect(leer(-0.5, 10)).toBeCloseTo(plano(0, 10), 9);
    expect(leer(-0.51, 10)).toBeNaN();
    expect(leer(59.5, 39.5)).toBeCloseTo(plano(59, 39), 9);
    expect(leer(59.51, 10)).toBeNaN();
    expect(leer(NaN, 10)).toBeNaN();
  });

  it('al lado de un hueco vale la celda en la que cae', () => {
    const conHueco = celdas(x => x < 20);
    expect(leerBilineal(conHueco, ANCHO, ALTO, 19.6, 10)).toBeCloseTo(plano(20, 10), 9);
    expect(leerBilineal(conHueco, ANCHO, ALTO, 19.4, 10)).toBeNaN();
  });
});

describe('la cota de un nodo que junta varias celdas', () => {
  // Una grilla cada cinco celdas y girada, como la de un predio sobre un archivo en UTM.
  const lecturas = lecturasDeNodo([4.9, 0.6], [-0.6, 4.9]);

  it('sobre un plano es la de su centro, aunque los pasos estén girados', () => {
    const z = celdas();
    for (const [x, y] of [[20, 20], [31.3, 12.7], [44.44, 30.1]] as const) {
      expect(cotaDeNodo(z, ANCHO, ALTO, x, y, lecturas)).toBeCloseTo(plano(x, y), 9);
    }
  });

  it('CONTRA UN HUECO NO SE CARGA PARA EL LADO QUE TIENE DATO', () => {
    const z = celdas(x => x < 20);
    // El promedio de lo que haya se pasa 65 cm justo en el borde y 32 una celda
    // más adentro. Lo que queda es de leer pegado al hueco: media décima de celda.
    for (const x of [20, 20.5, 21, 21.5]) {
      expect(Math.abs(cotaDeNodo(z, ANCHO, ALTO, x, 20, lecturas) - plano(x, 20)), `en ${x}`).toBeLessThan(0.07);
    }
    expect(cotaDeNodo(z, ANCHO, ALTO, 22.2, 20, lecturas)).toBeCloseTo(plano(22.2, 20), 9);
    expect(cotaDeNodo(z, ANCHO, ALTO, 18, 20, lecturas)).toBeNaN();
  });

  it('lee un punto por celda que se salta, hasta ocho por lado', () => {
    expect(lecturasDeNodo([1, 0], [0, 1]).dx).toHaveLength(1);
    expect(lecturasDeNodo([3, 0], [0, 4]).dx).toHaveLength(12);
    expect(lecturasDeNodo([200, 0], [0, 200]).dx).toHaveLength(LECTURAS_MAX ** 2);
    // Nunca ninguna, aunque el archivo sea más grueso que la grilla.
    expect([...lecturasDeNodo([0.1, 0], [0, 0.1]).dx]).toEqual([0]);
  });
});

describe('achicar la grilla de un relieve propio', () => {
  const g = grillaDesdeFn(400, 512, (r, c) => 100 + 0.05 * c + 0.03 * r);

  it('NO CAMBIA LA PENDIENTE: el plano sigue siendo el mismo plano', () => {
    const chica = remuestrearGrilla(g, 120);
    expect([chica.cols, chica.rows]).toEqual([120, 94]);
    let peor = 0;
    for (let r = 0; r < chica.rows; r++) {
      for (let c = 0; c < chica.cols; c++) {
        const esperada = 100 + 0.05 * c * 511 / 119 + 0.03 * r * 399 / 93;
        peor = Math.max(peor, Math.abs(chica.elev[r * chica.cols + c]! - esperada));
      }
    }
    // Copiando el nodo más cercano, que es lo que hacía, el error llegaba a 14 cm.
    expect(peor).toBeLessThan(1e-9);
    // Y ocupa el mismo lugar, con las mismas cotas en las esquinas.
    expect([chica.latMin, chica.latMax, chica.lngMin, chica.lngMax]).toEqual([g.latMin, g.latMax, g.lngMin, g.lngMax]);
    expect([chica.elev_min, chica.elev_max]).toEqual([g.elev_min, g.elev_max]);
  });

  it('la que ya es chica no se toca, y la marca de «adentro del predio» viaja', () => {
    expect(remuestrearGrilla(g, 512)).toBe(g);
    const dentro = Uint8Array.from({ length: 400 * 512 }, (_, i) => (i % 512 < 256 ? 1 : 0));
    const chica = remuestrearGrilla({ ...g, dentro }, 128);
    const cuantos = chica.dentro!.reduce((a, b) => a + b, 0) / chica.dentro!.length;
    expect(cuantos).toBeCloseTo(0.5, 2);
  });
});

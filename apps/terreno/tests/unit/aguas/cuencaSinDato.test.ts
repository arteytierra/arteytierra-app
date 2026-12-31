/**
 * Una cuenca que llega a donde el modelo no tiene dato no está completa.
 *
 * Los modelos nacionales se terminan en la frontera, y del otro lado también
 * baja agua. El cálculo trata el borde del hueco como una salida, así que la
 * divisoria se cerraba sola contra el límite del país y se informaba como
 * completa: un área de aporte chica, sin aviso, con la que se dimensiona un
 * vertedero.
 */
import { describe, expect, it } from 'vitest';
import { delinearCuencaEnGrilla } from '@/lib/cuencaHidro';
import { grillaDesdeFn, BBOX_DEFECTO } from '../topografia/_grilla';

const N = 61, CIMA = 30;
/** Un cerro: el agua baja para todos lados desde el medio de la grilla. */
const cerro = (r: number, c: number) => 500 - 3 * Math.hypot(r - CIMA, (c - CIMA) * 1.1);
/** Un punto a media ladera, al sur de la cima. */
const salida = {
  lat: BBOX_DEFECTO.latMin + (14 / (N - 1)) * (BBOX_DEFECTO.latMax - BBOX_DEFECTO.latMin),
  lng: (BBOX_DEFECTO.lngMin + BBOX_DEFECTO.lngMax) / 2,
};
const delinear = (f: (r: number, c: number) => number) =>
  delinearCuencaEnGrilla(grillaDesdeFn(N, N, f), salida.lat, salida.lng)!;

describe('la cuenca y los lugares sin dato', () => {
  it('CON EL CERRO ENTERO ADENTRO ESTÁ COMPLETA', () => {
    const r = delinear(cerro);
    expect(r.completa).toBe(true);
    expect(r.cuenca.area_ha).toBeGreaterThan(0);
  });

  it('SI LA FRONTERA PASA POR LA LADERA DE ARRIBA, NO: PUEDE BAJAR AGUA DEL OTRO LADO', () => {
    const cortada = delinear((r, c) => (r > 24 ? NaN : cerro(r, c)));
    expect(cortada.cuenca.area_ha).toBeLessThan(delinear(cerro).cuenca.area_ha);
    expect(cortada.completa).toBe(false);
  });

  it('UN HUECO CERRADO ADENTRO —UN GALPÓN, UNA LAGUNA— NO ESCONDE NINGUNA LADERA', () => {
    const conHueco = delinear((r, c) => (Math.abs(r - 22) <= 1 && Math.abs(c - CIMA) <= 1 ? NaN : cerro(r, c)));
    expect(conHueco.completa).toBe(true);
  });

  it('dice de qué relieve salió, que no es el del archivo propio aunque haya uno cargado', () => {
    const g = { ...grillaDesdeFn(N, N, cerro), fuente: 'glo30' as const };
    expect(delinearCuencaEnGrilla(g, salida.lat, salida.lng)!.cuenca.fuente).toBe('glo30');
  });

  it('Y UNA FRONTERA LEJOS DE LA CUENCA NO MOLESTA', () => {
    expect(delinear((r, c) => (c > 55 ? NaN : cerro(r, c))).completa).toBe(true);
  });
});

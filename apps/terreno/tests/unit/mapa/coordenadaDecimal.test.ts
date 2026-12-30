import { describe, expect, it } from 'vitest';
import { parsearDecimal, parsearPar } from '@/lib/coordenadaDecimal';

describe('una coordenada escrita a mano', () => {
  it('con punto, con coma y con el signo de grados', () => {
    const punto = { lat: -31.4201, lng: -64.1888 };
    expect(parsearDecimal('-31.4201', '-64.1888')).toEqual(punto);
    expect(parsearDecimal(' -31,4201 ', '-64,1888')).toEqual(punto);
    expect(parsearDecimal('-31.4201°', '-64.1888 °')).toEqual(punto);
  });

  it('un campo vacío no es el 0, 0', () => {
    // `Number('')` es 0: la bitácora guardaba la entrada en medio del Atlántico.
    expect(parsearDecimal('', '')).toBeNull();
    expect(parsearDecimal('-31.42', '  ')).toBeNull();
    expect(parsearDecimal('0', '0')).toEqual({ lat: 0, lng: 0 });
  });

  it('grados y minutos no se leen por la mitad', () => {
    // `parseFloat` los cortaba en 31: otro hemisferio y sin avisar.
    expect(parsearDecimal(`31°14'04"S`, `64°07'24"O`)).toBeNull();
  });

  it('fuera del planeta no hay punto', () => {
    expect(parsearDecimal('-91', '-64')).toBeNull();
    expect(parsearDecimal('-31', '-181')).toBeNull();
  });
});

describe('una lista de coordenadas pegada', () => {
  const punto = { lat: -31.42, lng: -64.18 };

  it.each([
    '-31.42, -64.18', '-31.42,-64.18', '-31.42 -64.18', '-31.42;-64.18', '-31.42\t-64.18',
    '-31,42, -64,18', '-31,42 -64,18', '-31,42; -64,18', '-31,42\t-64,18', '-31,42,-64,18',
    '-31.42, -64.18, 540 m',
  ])('«%s»', linea => {
    expect(parsearPar(linea)).toEqual(punto);
  });

  it('LA COMA DECIMAL NO PARTE LA LATITUD', () => {
    // Partido en todas las comas daba latitud -31 y longitud 42: el Índico.
    expect(parsearPar('-31,42 -64,18')).not.toEqual({ lat: -31, lng: 42 });
  });

  it('dos enteros valen, y lo que no se entiende no es un punto', () => {
    expect(parsearPar('-31,-64')).toEqual({ lat: -31, lng: -64 });
    for (const l of ['', '-31.42', 'esquina norte', '-31,42,-64']) {
      expect(parsearPar(l), l).toBeNull();
    }
  });
});

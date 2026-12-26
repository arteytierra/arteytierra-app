import { describe, expect, it } from 'vitest';
import { parsearDecimal } from '@/lib/coordenadaDecimal';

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

/**
 * Leer un número escrito a mano. El caso que importa es el de los miles: un
 * «17.046» leído como diecisiete no tira ningún error y sale en el presupuesto.
 */
import { describe, it, expect } from 'vitest';
import { formatearHasta } from '@arteytierra/i18n/numeros';
import {
  leerNumeroEscrito, leerNumeroHasta, moverPorPaso, numeroParaEditar, numeroParaGuardar,
} from '@arteytierra/i18n/numeroEscrito';

describe('leerNumeroEscrito', () => {
  it.each([
    ['17.046', 17046],
    ['1.234.567', 1234567],
    ['17.046,50', 17046.5],
    ['1,234.5', 1234.5],
    ['10,3', 10.3],
    ['10.3', 10.3],
    ['10.25', 10.25],
    ['0.125', 0.125],
    ['2500', 2500],
    ['1234.567', 1234.567],
    [',5', 0.5],
    ['-500', -500],
    ['US$ 2.500', 2500],
    ['$ 14.490', 14490],
    // A medio escribir: el campo pregunta en cada tecla.
    ['10,', 10],
    ['17.0', 17],
  ])('«%s» se lee %d', (texto, valor) => {
    expect(leerNumeroEscrito(texto)).toBeCloseTo(valor, 9);
  });

  it.each(['', '   ', 'abc', '12 m', '.', ',', '-', '1,2,3.4.5'])('«%s» no es un número', texto => {
    expect(leerNumeroEscrito(texto)).toBeNull();
  });

  it('LEE LO MISMO QUE LA APP ESCRIBE', () => {
    // Si el campo muestra «17.046,5» y al volver a leerlo da otra cosa, el
    // número cambia sin que nadie lo toque.
    for (const v of [0.5, 3, 10.3, 999, 1000, 2500, 17046.5, 5378750]) {
      expect(leerNumeroEscrito(formatearHasta(v, 2)), formatearHasta(v, 2)).toBeCloseTo(v, 9);
    }
  });

  it('Y LO QUE UN CAMPO DEJA PARA CORREGIR SE LEE IGUAL', () => {
    // La lluvia de CHIRPS trae tres decimales. Con `String(v)` el campo decía
    // «102.456» y al aplicar los doce meses eran ciento dos mil milímetros.
    expect(numeroParaEditar(102.456)).toBe('102,46');
    for (const v of [0, 0.5, 102.456, 943.2, 1000, 17046.5]) {
      expect(leerNumeroEscrito(numeroParaEditar(v))).toBeCloseTo(v, 2);
    }
    // Con más decimales también: «0,125» no puede volver como ciento veinticinco.
    expect(numeroParaEditar(0.125, 4)).toBe('0,125');
    for (const v of [0.125, 1.25, 1.234, -3.5, 12345.6789]) {
      expect(leerNumeroEscrito(numeroParaEditar(v, 4)), String(v)).toBeCloseTo(v, 4);
    }
  });
});

describe('un campo que no llega a mil', () => {
  it('«1.250» ES UNO CON VEINTICINCO DONDE MIL NO ENTRA', () => {
    expect(leerNumeroHasta('1.250', 1)).toBe(1.25);
    expect(leerNumeroHasta('2.500', 100)).toBe(2.5);
    // Con lugar para mil manda la regla del idioma.
    expect(leerNumeroHasta('1.250', 1000)).toBe(1250);
    expect(leerNumeroHasta('1.250', Infinity)).toBe(1250);
    // El tope sólo decide cómo se lee: recortar es cosa de la pantalla.
    expect(leerNumeroHasta('120', 100)).toBe(120);
    expect(leerNumeroHasta('1.234.567', 100)).toBe(1234567);
  });

  it('leer una lista pasándola derecho no compila', () => {
    // `.map` manda la posición como segundo argumento, que es el idioma: el tipo
    // lo rechaza, y si alguien lo fuerza se lee en castellano y no por la posición.
    // @ts-expect-error el índice no es un idioma
    expect(['1.250', '1.250'].map(leerNumeroEscrito)).toEqual([1250, 1250]);
  });
});

describe('las flechas y lo que se guarda', () => {
  it('sube y baja de a un paso, sin salirse ni arrastrar la coma flotante', () => {
    expect(moverPorPaso(0.1, 0.2)).toBe(0.3);
    expect(moverPorPaso(0.85, 0.05, 0, 1)).toBe(0.9);
    expect(moverPorPaso(1, 0.05, 0, 1)).toBe(1);
    expect(moverPorPaso(0, -1, 0)).toBe(0);
    expect(moverPorPaso(-12, -1, -12, 14)).toBe(-12);
    expect(moverPorPaso(null, 5)).toBe(5);
  });

  it('lo guardado como texto lo entiende `Number`', () => {
    for (const v of [0, 0.5, 1200, 17046.5, -3]) expect(Number(numeroParaGuardar(v))).toBe(v);
    expect(numeroParaGuardar(null)).toBe('');
  });
});

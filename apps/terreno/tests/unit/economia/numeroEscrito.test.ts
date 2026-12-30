/**
 * Leer un número escrito a mano. El caso que importa es el de los miles: un
 * «17.046» leído como diecisiete no tira ningún error y sale en el presupuesto.
 */
import { describe, it, expect } from 'vitest';
import { formatearHasta } from '@arteytierra/i18n/numeros';
import { leerNumeroEscrito, numeroParaEditar } from '@/lib/numeroEscrito';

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
  });
});

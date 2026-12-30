/**
 * Cómo se escribe un número en castellano, y por qué eso es un cálculo y no un
 * gusto.
 *
 * En es-AR el punto es el separador de MILES y la coma el decimal. El informe
 * imprimía el perímetro con `toFixed(3)` —«3.669 km»— a unos renglones de
 * «840.800 m²», donde el mismo punto sí quiere decir miles. El mismo carácter
 * con dos significados en la misma página, y en la unidad grande la lectura
 * equivocada es por mil.
 *
 * Y los cuatro decimales de hectárea —«84,0769 ha»— son un metro cuadrado de
 * precisión sobre una superficie que el propio anexo del informe declara como
 * 84,08 ± 0,52 ha. Ese anexo llama a esas cifras, textual, «ruido con aspecto
 * de dato».
 */
import { describe, it, expect } from 'vitest';
import { interpolar, traductor } from '@arteytierra/i18n/catalogo';
import { formatearSinRedondear } from '@arteytierra/i18n/numeros';
import { formatearDistancia, formatearMetros, formatearHa, numeroConDecimales } from '../../../lib/geometria';

describe('los números que salen impresos', () => {
  it('UNA DISTANCIA LARGA VA EN km CON COMA DECIMAL, NO CON PUNTO', () => {
    expect(formatearDistancia(3669.4)).toBe('3,669 km');
    expect(formatearDistancia(3669.4)).not.toContain('.');
  });

  it('Y EL PUNTO QUEDA RESERVADO PARA LOS MILES', () => {
    expect(formatearMetros(3669.4)).toBe('3.669,4 m');
    expect(numeroConDecimales(840769, 0)).toBe('840.769');
  });

  it('UNA DISTANCIA CORTA SE QUEDA EN METROS', () => {
    expect(formatearDistancia(945.2)).toBe('945,2 m');
  });

  it('LA SUPERFICIE EN HECTÁREAS LLEVA DOS DECIMALES: 100 m², NO 1 m²', () => {
    expect(formatearHa(84.0769)).toBe('84,08 ha');
    expect(formatearHa(6.9102)).toBe('6,91 ha');
  });
});

describe('el número que entra en una oración', () => {
  // La marca lo escribía con `String(v)`: «1.234 L/s» por 1,234 L/s, en la
  // misma pantalla donde «1.234 mm» son mil doscientos treinta y cuatro.
  it('UN DECIMAL SALE CON LA COMA, SIN QUE QUIEN LLAMA TENGA QUE ACORDARSE', () => {
    expect(interpolar('Caudal continuo: {q} L/s', { q: 1.234 })).toBe('Caudal continuo: 1,234 L/s');
    expect(interpolar('{delta} °C', { delta: -0.5 })).toBe('-0,5 °C');
  });

  it('CADA IDIOMA CON SUS SIGNOS', () => {
    const q = (locale: 'es' | 'pt' | 'en') => traductor(locale, {})('{q} m³', { q: 1234.5 });
    expect(q('es')).toBe('1.234,5 m³');
    expect(q('pt')).toBe('1.234,5 m³');
    expect(q('en')).toBe('1,234.5 m³');
  });

  it('UN ENTERO QUEDA COMO ESTÁ: PUEDE SER UN AÑO O UN CÓDIGO', () => {
    expect(interpolar('CHIRPS {anio} (EPSG {epsg})', { anio: 2026, epsg: 32720 }))
      .toBe('CHIRPS 2026 (EPSG 32720)');
  });

  it('Y UN TEXTO TAMBIÉN, AUNQUE PAREZCA UN NÚMERO', () => {
    // Las coordenadas viajan escritas: «-31.42010» no es un decimal castellano.
    expect(interpolar('Centro: {lat}', { lat: '-31.42010' })).toBe('Centro: -31.42010');
  });

  it('NO REDONDEA NI RELLENA: ESO YA LO DECIDIÓ QUIEN CALCULÓ', () => {
    expect(formatearSinRedondear(0.1234567)).toBe('0,1234567');
    expect(formatearSinRedondear(2)).toBe('2');
    expect(formatearSinRedondear(0.0000001)).toBe('0,0000001');
    expect(interpolar('{x}', { x: NaN })).toBe('NaN');
  });
});

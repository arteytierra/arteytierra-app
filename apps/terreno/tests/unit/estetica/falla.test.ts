import { describe, expect, it } from 'vitest';
import { avisoDeArchivo, avisoDeFalla, FALLAS_DE_RED, Falla } from '../../../lib/falla';
import { textos, traducirAviso } from '../../../lib/textos/servidor';

/**
 * Lo que se le muestra a alguien cuando algo falla.
 *
 * Los carteles de error eran el único texto de la app que escribía otro. Sin
 * señal en el medio del campo —que es donde se usa la bitácora— salía «Failed
 * to fetch», en inglés y sin decir qué hacer. Cada navegador lo dice a su
 * manera, así que se prueban los tres.
 */

const SINO = 'No se pudo consultar el relieve. Revisá la conexión y probá de nuevo.';

describe('un pedido que no volvió', () => {
  it.each([
    ['Chrome', 'Failed to fetch'],
    ['Firefox', 'NetworkError when attempting to fetch resource.'],
    ['Safari', 'Load failed'],
  ])('%s dice «%s» y se lee como falta de conexión', (_navegador, mensaje) => {
    expect(avisoDeFalla(new TypeError(mensaje), SINO)).toEqual({ clave: FALLAS_DE_RED.sin_conexion });
  });

  it('el que se cortó por tiempo se lee como demora, no como falta de señal', () => {
    // `AbortSignal.timeout()` tira `TimeoutError`; un `AbortController` propio,
    // `AbortError`. Los dos traen un mensaje en inglés.
    for (const nombre of ['TimeoutError', 'AbortError']) {
      expect(avisoDeFalla(new DOMException('The operation was aborted.', nombre), SINO))
        .toEqual({ clave: FALLAS_DE_RED.demora });
    }
  });

  it('un TypeError del programa no se disfraza de problema de red', () => {
    // Es un error nuestro: decir «revisá la conexión» manda a alguien a mirar
    // el router por un bug.
    const e = new TypeError("Cannot read properties of undefined (reading 'lat')");
    expect(avisoDeFalla(e, SINO)).toEqual({ clave: e.message });
  });
});

describe('un error que ya sabe decirse', () => {
  const aviso = { clave: 'El servicio de suelo no respondió ({codigo}). Probá de nuevo en un minuto.', datos: { codigo: 503 } };

  it('viaja sin cerrar, y la pantalla lo cierra en su idioma', () => {
    const e = new Falla(aviso);
    expect(avisoDeFalla(e, SINO)).toBe(aviso);
    expect(traducirAviso(textos('pt'), avisoDeFalla(e, SINO)))
      .toBe('O serviço de solo não respondeu (503). Tente de novo em um minuto.');
  });

  it('y en la consola se lee entero en castellano', () => {
    const e = new Falla(aviso);
    expect(e.message).toBe('El servicio de suelo no respondió (503). Probá de nuevo en un minuto.');
    expect(e.name).toBe('Falla');
    expect(e).toBeInstanceOf(Error);
  });
});

describe('un archivo que no se pudo leer', () => {
  it('lo que dice la biblioteca que lo abre no llega a la pantalla', () => {
    // Está en inglés y habla de bytes: «Invalid byte order value», «Offset is
    // outside the bounds of the DataView».
    const e = new RangeError('Offset is outside the bounds of the DataView');
    expect(avisoDeArchivo(e, 'No se pudo leer el modelo de elevación.'))
      .toEqual({ clave: 'No se pudo leer el modelo de elevación.' });
  });

  it('y lo que decimos nosotros, sí', () => {
    const aviso = { clave: 'El GeoTIFF no tiene cotas válidas.' };
    expect(avisoDeArchivo(new Falla(aviso), 'No se pudo leer el modelo de elevación.')).toBe(aviso);
  });
});

describe('lo que viene de afuera', () => {
  it('un error de la base no es un Error: es un objeto con message', () => {
    expect(avisoDeFalla({ message: 'duplicate key value', code: '23505' }, SINO))
      .toEqual({ clave: 'duplicate key value' });
  });

  it('y lo que no trae nada que decir sale con el respaldo', () => {
    for (const nada of [null, undefined, 'texto suelto', 42, {}, new Error(''), { message: 7 }]) {
      expect(avisoDeFalla(nada, SINO)).toEqual({ clave: SINO });
    }
  });
});

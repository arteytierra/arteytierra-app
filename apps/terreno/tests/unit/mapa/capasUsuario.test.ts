import { describe, expect, it } from 'vitest';
import {
  CAPAS_USUARIO_INICIAL,
  CAPA_DEFAULT_ID,
  PLANTILLA_KEYLINE,
  capaDeElemento,
  carpetaEscalaPara,
  crearCapasKeyline,
  idKeyline,
  tieneEscalaCompleta,
} from '../../../lib/capasUsuario';

/**
 * Las carpetas de la Escala de permanencia se identifican por id.
 *
 * Tres funciones distintas tienen que estar de acuerdo sobre qué es «la
 * carpeta 4 · Accesos», y las tres la identifican por su id estable:
 * `CAPAS_USUARIO_INICIAL` la crea, `carpetaEscalaPara` archiva ahí un camino
 * nuevo y `tieneEscalaCompleta` decide con eso si todavía hay que ofrecer el
 * botón de restaurarlas.
 *
 * La cuarta, `crearCapasKeyline`, no estaba de acuerdo: las creaba con
 * `crypto.randomUUID()` y deduplicaba por nombre. No fallaba nada a la vista
 * —las ocho carpetas aparecían con su nombre correcto— y sin embargo el botón
 * no desaparecía nunca y el auto-archivado dejaba de funcionar, porque el id
 * que `carpetaEscalaPara` devuelve no existía y `capaDeElemento` degradaba a
 * la carpeta «Dibujos».
 *
 * Es la misma clase de error que la traducción fue encontrando en el panel:
 * dos partes del código que creen hablar del mismo objeto y lo identifican de
 * dos maneras distintas.
 */

describe('las carpetas de la Escala de permanencia', () => {
  it('EL PROYECTO NUEVO YA TIENE LA ESCALA COMPLETA', () => {
    expect(tieneEscalaCompleta(CAPAS_USUARIO_INICIAL)).toBe(true);
    expect(CAPAS_USUARIO_INICIAL).toHaveLength(PLANTILLA_KEYLINE.length + 1);
  });

  it('RESTAURARLAS SOBRE UN PROYECTO SIN NINGUNA LAS DEJA COMPLETAS', () => {
    const solaDefault = [{ id: CAPA_DEFAULT_ID, nombre: 'Dibujos', orden: 0 }];
    const nuevas = crearCapasKeyline(solaDefault);
    expect(nuevas).toHaveLength(PLANTILLA_KEYLINE.length);
    // Si esto falla, el botón «Restaurar carpetas de la Escala» se queda a la
    // vista para siempre: la Escala nunca termina de estar completa.
    expect(tieneEscalaCompleta([...solaDefault, ...nuevas])).toBe(true);
  });

  it('LAS RESTAURADAS RECIBEN EL ELEMENTO QUE LES TOCA', () => {
    const capas = [
      { id: CAPA_DEFAULT_ID, nombre: 'Dibujos', orden: 0 },
      ...crearCapasKeyline([{ id: CAPA_DEFAULT_ID, nombre: 'Dibujos', orden: 0 }]),
    ];
    // Un camino nuevo tiene que caer en «4 · Accesos», no en «Dibujos».
    const destino = carpetaEscalaPara('camino');
    expect(destino).toBe(idKeyline(3));
    expect(capaDeElemento(destino, capas)).toBe(destino);
    expect(capas.find((c) => c.id === destino)?.nombre).toBe('4 · Accesos');
  });

  it('RESTAURAR DOS VECES NO DUPLICA NADA', () => {
    const capas = [{ id: CAPA_DEFAULT_ID, nombre: 'Dibujos', orden: 0 }];
    const primera = crearCapasKeyline(capas);
    expect(crearCapasKeyline([...capas, ...primera])).toEqual([]);
  });

  it('SÓLO CREA LA QUE FALTA', () => {
    const capas = [
      { id: CAPA_DEFAULT_ID, nombre: 'Dibujos', orden: 0 },
      ...CAPAS_USUARIO_INICIAL.filter((c) => c.id !== idKeyline(2)),
    ];
    const nuevas = crearCapasKeyline(capas);
    expect(nuevas.map((c) => c.id)).toEqual([idKeyline(2)]);
    expect(nuevas[0]?.nombre).toBe('3 · Agua');
  });

  it('NO PISA UNA CARPETA VIEJA QUE YA SE LLAMA IGUAL', () => {
    // Un proyecto que apretó el botón cuando las creaba con un id al azar.
    // No se le agrega una carpeta gemela; adoptar la suya es otra decisión.
    const capas = [
      { id: CAPA_DEFAULT_ID, nombre: 'Dibujos', orden: 0 },
      { id: 'c3f0a1b2', nombre: '4 · Accesos', orden: 1 },
    ];
    const nuevas = crearCapasKeyline(capas);
    expect(nuevas.map((c) => c.nombre)).not.toContain('4 · Accesos');
    expect(nuevas).toHaveLength(PLANTILLA_KEYLINE.length - 1);
  });

  it('EL ORDEN SIGUE AL ÚLTIMO QUE HABÍA', () => {
    const capas = [
      { id: CAPA_DEFAULT_ID, nombre: 'Dibujos', orden: 0 },
      { id: 'propia', nombre: 'Mis trazos', orden: 7 },
    ];
    const nuevas = crearCapasKeyline(capas);
    expect(nuevas.map((c) => c.orden)).toEqual([8, 9, 10, 11, 12, 13, 14, 15]);
  });

  it('UN capaId QUE NO EXISTE CAE EN LA CARPETA POR DEFECTO', () => {
    // La degradación de `capaDeElemento`, que es la que escondía el error.
    expect(capaDeElemento('keyline-4', CAPAS_USUARIO_INICIAL)).toBe(idKeyline(3));
    expect(capaDeElemento('no-existe', CAPAS_USUARIO_INICIAL)).toBe(CAPA_DEFAULT_ID);
  });
});

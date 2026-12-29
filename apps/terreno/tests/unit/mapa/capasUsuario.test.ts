import { describe, expect, it } from 'vitest';
import {
  CAPAS_USUARIO_INICIAL,
  CAPA_DEFAULT_ID,
  PLANTILLA_KEYLINE,
  capaDeElemento,
  carpetaEscalaPara,
  crearCapasKeyline,
  idKeyline,
  nombreDeCapa,
  tieneEscalaCompleta,
} from '../../../lib/capasUsuario';
import { textos } from '../../../lib/textos/servidor';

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

/**
 * El nombre de una carpeta se guarda en castellano y se muestra traducido.
 *
 * Se guarda así porque el mismo proyecto lo puede abrir alguien en otro idioma,
 * y porque dos partes del código la buscan por ese texto. Pero en cuanto alguien
 * le cambia el nombre, el nombre es suyo.
 */
describe('cómo se lee el nombre de una carpeta', () => {
  const t = textos('pt');

  it('las nueve que trae la app salen en el idioma de la pantalla', () => {
    expect(CAPAS_USUARIO_INICIAL.map(c => nombreDeCapa(c, t))).toEqual([
      'Desenhos', '1 · Clima', '2 · Geografia', '3 · Água', '4 · Acessos',
      '5 · Sistemas', '6 · Estruturas', '7 · Subdivisões', '8 · Solo',
    ]);
  });

  it('y en castellano salen como se guardaron', () => {
    const es = textos('es');
    expect(CAPAS_USUARIO_INICIAL.map(c => nombreDeCapa(c, es)))
      .toEqual(CAPAS_USUARIO_INICIAL.map(c => c.nombre));
  });

  it('LA QUE ALGUIEN RENOMBRÓ SALE COMO LA ESCRIBIÓ', () => {
    expect(nombreDeCapa({ id: idKeyline(2), nombre: 'Agua de la casa' }, t)).toBe('Agua de la casa');
    // Aunque la palabra esté en el catálogo: le sacó el número, es suya.
    expect(nombreDeCapa({ id: idKeyline(2), nombre: 'Agua' }, t)).toBe('Agua');
    expect(nombreDeCapa({ id: CAPA_DEFAULT_ID, nombre: 'Agua' }, t)).toBe('Agua');
  });

  it('y una carpeta propia tampoco se traduce, aunque se llame igual que una de la app', () => {
    expect(nombreDeCapa({ id: 'c3f0a1b2', nombre: '4 · Accesos' }, t)).toBe('4 · Accesos');
    expect(nombreDeCapa({ id: 'c3f0a1b2', nombre: 'Dibujos' }, t)).toBe('Dibujos');
  });
});

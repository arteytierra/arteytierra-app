import {
  agruparPorLugar, CATEGORIAS, type CategoriaBitacora, type EntradaBitacora,
} from './bitacora';

/**
 * La bitácora de campo sobre el mapa: qué se dibuja y dónde.
 *
 * Es para mirar. Se carga y se borra en `/bitacora`, que abre en el campo con poca
 * señal; acá una entrada no se mueve ni se edita, porque es algo que ya pasó y no
 * una parte del diseño.
 */

export const ICONOS_BITACORA: Readonly<Record<CategoriaBitacora, string>> = {
  obra:       '⛏️',
  agua:       '💧',
  erosion:    '⛰️',
  suelo:      '🕳️',
  vegetacion: '🌱',
  ganado:     '🐄',
  clima:      '⛈️',
  otro:       '📝',
};

/**
 * Hasta qué distancia dos entradas comparten marcador, en metros.
 *
 * Más cerca que esto un marcador tapa al otro aun con el zoom al máximo, y el de
 * abajo no se puede abrir. El caso común es exacto: todo lo que se anota con «El
 * centro del predio» cae en el mismo punto.
 */
export const RADIO_MISMO_MARCADOR_M = 10;

/** Los marcadores a dibujar. Cada uno se para en su entrada más nueva. */
export const lugaresAnotados = (
  entradas: readonly EntradaBitacora[],
): Array<[EntradaBitacora, ...EntradaBitacora[]]> =>
  agruparPorLugar(entradas, RADIO_MISMO_MARCADOR_M);

/** La llave con la que el panel de capas esconde una categoría. */
export const claveDeCategoria = (c: CategoriaBitacora): string => `bi:${c}`;

/** Las categorías que hay anotadas, en el orden del formulario. */
export const categoriasAnotadas = (
  entradas: ReadonlyArray<{ categoria: CategoriaBitacora }>,
): CategoriaBitacora[] =>
  CATEGORIAS.filter((c) => entradas.some((e) => e.categoria === c));

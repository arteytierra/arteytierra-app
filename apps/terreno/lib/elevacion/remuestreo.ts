/**
 * Pasar un relieve de una grilla a otra sin correrlo ni ensuciarlo.
 *
 * Lo usan los dos lugares donde acequia remuestrea por su cuenta: el archivo
 * propio que carga el usuario (`lib/demImport.ts`) y la grilla de 120 celdas de
 * la que salen las pendientes y las escorrentías (`remuestrearGrilla`).
 *
 * ── Por qué se promedia, y no se toma un punto ─────────────────────────────
 * Un vuelo de dron trae píxeles de 5 a 10 cm y un nodo de la grilla queda cada
 * uno o dos metros. Leer un solo píxel de los cientos que caen adentro del nodo
 * se lleva puesto el pasto: con 10 cm de rugosidad y nodos cada 2 m, la
 * pendiente entre vecinos queda con un error de varios puntos. El promedio de
 * lo que hay adentro del nodo no.
 *
 * ── Por qué de a pares opuestos ────────────────────────────────────────────
 * Un promedio al que le faltan lecturas de un solo lado —en el borde del vuelo,
 * o contra un hueco— ya no está centrado en el nodo, y sobre una ladera eso es
 * una cota corrida. Las lecturas entran de a dos, una a cada lado del nodo: si
 * falta una se descarta la otra. Sobre un plano inclinado el resultado es
 * exacto en cualquier posición, que es lo que comprueba la prueba.
 */

/** Hasta cuántas lecturas por lado se promedian en un nodo: 8 × 8 = 64. */
export const LECTURAS_MAX = 8;

/** Un paso de la grilla de destino, medido en celdas de la de origen. */
export type Paso = readonly [x: number, y: number];

/** Los corrimientos de las lecturas que se promedian en un nodo. */
export interface LecturasDeNodo { dx: Float64Array; dy: Float64Array }

/**
 * Cota en una posición cualquiera, bilineal. El entero es el CENTRO de la celda.
 *
 * NaN si cae afuera. Contra un hueco vale la celda en la que cae, si tiene dato:
 * así lo que se puede leer es exactamente lo que el archivo cubre, ni una celda
 * más ni una menos.
 */
export function leerBilineal(
  z: ArrayLike<number>, ancho: number, alto: number, x: number, y: number,
): number {
  if (!(x >= -0.5 && x <= ancho - 0.5 && y >= -0.5 && y <= alto - 0.5)) return NaN;
  const cx = Math.min(Math.max(x, 0), ancho - 1);
  const cy = Math.min(Math.max(y, 0), alto - 1);
  const x0 = Math.min(Math.floor(cx), Math.max(0, ancho - 2));
  const y0 = Math.min(Math.floor(cy), Math.max(0, alto - 2));
  const x1 = Math.min(x0 + 1, ancho - 1), y1 = Math.min(y0 + 1, alto - 1);
  const fx = cx - x0, fy = cy - y0;
  const a = z[y0 * ancho + x0]!, b = z[y0 * ancho + x1]!;
  const c = z[y1 * ancho + x0]!, d = z[y1 * ancho + x1]!;
  const v = (a * (1 - fx) + b * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy;
  return Number.isNaN(v) ? z[Math.round(cy) * ancho + Math.round(cx)]! : v;
}

/**
 * Dónde se lee adentro de un nodo, según cuánto avanza la grilla de destino en
 * cada dirección. Los dos pasos son vectores y no largos porque un archivo en
 * UTM está girado respecto de los meridianos.
 */
export function lecturasDeNodo(este: Paso, norte: Paso): LecturasDeNodo {
  const cuantas = (p: Paso) =>
    Math.min(LECTURAS_MAX, Math.max(1, Math.round(Math.hypot(p[0], p[1]))));
  const ne = cuantas(este), nn = cuantas(norte);
  const dx = new Float64Array(ne * nn), dy = new Float64Array(ne * nn);
  for (let j = 0; j < nn; j++) {
    const fn = (j + 0.5) / nn - 0.5;
    for (let i = 0; i < ne; i++) {
      const fe = (i + 0.5) / ne - 0.5;
      dx[j * ne + i] = fe * este[0] + fn * norte[0];
      dy[j * ne + i] = fe * este[1] + fn * norte[1];
    }
  }
  return { dx, dy };
}

/** La cota de un nodo: el promedio de sus lecturas, o la de su centro si no hay pares. */
export function cotaDeNodo(
  z: ArrayLike<number>, ancho: number, alto: number, x: number, y: number,
  { dx, dy }: LecturasDeNodo,
): number {
  let suma = 0, peso = 0;
  // La lectura `i` y la `n - 1 - i` son opuestas respecto del centro del nodo.
  for (let i = 0, j = dx.length - 1; i <= j; i++, j--) {
    const a = leerBilineal(z, ancho, alto, x + dx[i]!, y + dy[i]!);
    const b = i === j ? a : leerBilineal(z, ancho, alto, x + dx[j]!, y + dy[j]!);
    const par = a + b;
    if (Number.isNaN(par)) continue;
    const p = i === j ? 0.5 : 1;
    suma += par * p;
    peso += 2 * p;
  }
  return peso > 0 ? suma / peso : leerBilineal(z, ancho, alto, x, y);
}

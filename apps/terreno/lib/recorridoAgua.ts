/**
 * Seguir el agua: por dónde corre desde un punto hasta que se va del relieve.
 *
 * ## De dónde sale
 *
 * - **Dirección de flujo D8**: O'Callaghan y Mark, «The extraction of drainage
 *   networks from digital elevation data», *Computer Vision, Graphics, and Image
 *   Processing* 28 (1984). Cada celda le pasa toda el agua a la vecina de mayor
 *   pendiente. Es la misma que ya calculó `escorrentias.ts`: se recibe hecha para
 *   que el recorrido caiga encima de las líneas dibujadas y no al lado.
 * - **Relleno de hoyas**: Barnes, Lehman y Mulla, «Priority-flood», *Computers &
 *   Geosciences* 62 (2014), el que ya usa `cuencaHidro.ts`.
 * - El test compara contra el ejemplo de 6 × 6 de Jenson y Domingue (1988), que
 *   trae publicada la dirección de cada celda.
 *
 * ## Las hoyas se cruzan y se cuentan
 *
 * El D8 sin rellenar se corta en la primera hoya, y en un modelo de 30 m casi
 * todo cauce tiene alguna: puede ser un bajo de verdad o ruido del modelo, y
 * desde acá no se distinguen. Cortar ahí dibujaría un arroyo de tres celdas;
 * rellenar todo de entrada borraría el dato. Se hace lo del medio: al llegar a
 * una hoya, el recorrido la cruza por donde desbordaría, sigue por el terreno en
 * cuanto vuelve a bajar, y la hoya queda anotada con su profundidad. Las cotas
 * del perfil son siempre las del modelo, nunca las rellenadas.
 *
 * ## Qué NO dice
 *
 * - **Ni caudal, ni volumen, ni velocidad**: es un recorrido. Tampoco informa
 *   superficie de aporte, porque la grilla se recorta cerca del predio y no ve la
 *   ladera de arriba; eso lo mide la herramienta Cuenca.
 * - El **largo** se suma por pasos de celda en ocho rumbos: un cauce recto que
 *   corre entre dos rumbos sale hasta un 8 % más largo (1/cos 22,5°).
 * - Con menos detalle que el cauce, el modelo no lo ve. Vale lo que valga el
 *   relieve, y la pantalla lo nombra al lado.
 *
 * Lo consumen la Vista 3D y su perfil. No entra al informe ni a otro motor.
 */
import type { PerfilElevacion } from './caminos';
import type { DatosEscorrentia } from './escorrentias';
import type { DatosShader } from './shaders';
import { direccionFlujo, dimsCelda, rellenarDepresiones } from './cuencaHidro';
import { grillaDesdeShader, type GrillaElevacion } from './grillaElevacion';

type Punto = { lat: number; lng: number };

/**
 * Desde qué profundidad se nombra una hoya (m). Es criterio de acequia y no
 * norma: abajo de 10 cm no la separa del redondeo ningún modelo que usa la app.
 */
export const HOYA_MIN_M = 0.1;

export interface HoyaCruzada {
  /** Dónde está el fondo, medido sobre el recorrido. */
  distancia_m: number;
  /** Del fondo al borde por el que desbordaría. */
  profundidad_m: number;
}

export interface RecorridoAgua {
  vertices: Punto[];
  /** Distancia acumulada a cada vértice, del mismo largo que `vertices`. */
  distancias_m: number[];
  perfil: PerfilElevacion;
  hoyas: HoyaCruzada[];
  /** A qué distancia sale del predio; `null` si empieza afuera o no se sabe. */
  sale_del_predio_m: number | null;
}

/** El relieve listo para preguntarle muchas veces: rellenar es lo caro. */
export interface RedDeFlujo {
  g: GrillaElevacion;
  /** Hacia qué celda baja el agua, por el terreno tal cual. -1 = no baja a ninguna. */
  terreno: Int32Array;
  relleno: Float64Array;
  /** Lo mismo sobre el terreno rellenado: siempre llega al borde. */
  salida: Int32Array;
}

export function armarRedDeFlujo(datos: DatosShader, escorrentia: DatosEscorrentia): RedDeFlujo | null {
  const g = grillaDesdeShader(datos);
  if (!g) return null;
  // La grilla empieza en la primera fila con dato, y las claves del D8 no.
  let fila0 = Infinity, col0 = Infinity;
  for (const c of datos.celdas) { if (c.row < fila0) fila0 = c.row; if (c.col < col0) col0 = c.col; }
  const terreno = new Int32Array(g.rows * g.cols).fill(-1);
  for (const c of datos.celdas) {
    const a = escorrentia.flowDir.get(`${c.row},${c.col}`);
    if (!a) continue;
    const [f, k] = a.split(',').map(Number) as [number, number];
    terreno[(c.row - fila0) * g.cols + (c.col - col0)] = (f - fila0) * g.cols + (k - col0);
  }
  const relleno = rellenarDepresiones(g);
  return { g, terreno, relleno, salida: direccionFlujo(g, relleno) };
}

/** `null` si en ese punto no hay relieve, o si es el borde y no hay a dónde seguir. */
export function seguirAgua(red: RedDeFlujo, desde: Punto): RecorridoAgua | null {
  const { g, terreno, relleno, salida } = red;
  const { rows, cols, elev } = g;
  const dLat = (g.latMax - g.latMin) / (rows - 1), dLng = (g.lngMax - g.lngMin) / (cols - 1);
  const r0 = Math.round((desde.lat - g.latMin) / dLat), c0 = Math.round((desde.lng - g.lngMin) / dLng);
  if (r0 < 0 || c0 < 0 || r0 >= rows || c0 >= cols) return null;
  const inicio = r0 * cols + c0;
  if (Number.isNaN(elev[inicio]!)) return null;

  const camino = [inicio];
  const fondos: Array<{ paso: number; profundidad_m: number }> = [];
  let i = inicio;
  // Cada tramo por el terreno baja siempre y cada cruce termina más abajo del
  // fondo que cruzó, así que no puede haber vueltas. El tope es por las dudas.
  while (camino.length <= rows * cols) {
    if (terreno[i]! >= 0) { i = terreno[i]!; camino.push(i); continue; }
    const fondo = elev[i]!;
    const profundidad_m = relleno[i]! - fondo;
    if (salida[i]! >= 0 && profundidad_m >= HOYA_MIN_M) fondos.push({ paso: camino.length - 1, profundidad_m });
    let salio = false;
    while (salida[i]! >= 0 && camino.length <= rows * cols) {
      i = salida[i]!; camino.push(i);
      if (elev[i]! < fondo) { salio = true; break; }
    }
    if (!salio) break;   // llegó al borde del relieve
  }
  if (camino.length < 2) return null;

  const { dx, dy, ddiag } = dimsCelda(g);
  const distancias_m = [0];
  let pos = 0, neg = 0, min = Infinity, max = -Infinity;
  camino.forEach((c, k) => {
    const z = elev[c]!;
    if (z < min) min = z;
    if (z > max) max = z;
    if (k === 0) return;
    const p = camino[k - 1]!;
    const cambiaFila = ((c / cols) | 0) !== ((p / cols) | 0), cambiaCol = c % cols !== p % cols;
    distancias_m.push(distancias_m[k - 1]! + (cambiaFila && cambiaCol ? ddiag : cambiaFila ? dy : dx));
    const dz = z - elev[p]!;
    if (dz > 0) pos += dz; else neg -= dz;
  });
  const largo = distancias_m[distancias_m.length - 1]!;
  const caida = elev[inicio]! - elev[i]!;

  let sale: number | null = null;
  if (g.dentro && g.dentro[inicio] === 1) {
    const k = camino.findIndex(c => g.dentro![c] !== 1);
    if (k > 0) sale = distancias_m[k]!;
  }

  return {
    vertices: camino.map(c => ({ lat: g.latMin + ((c / cols) | 0) * dLat, lng: g.lngMin + (c % cols) * dLng })),
    distancias_m,
    perfil: {
      puntos: camino.map((c, k) => ({ distancia_m: distancias_m[k]!, elevation: elev[c]! })),
      elev_min: min, elev_max: max,
      desnivel_pos: Math.round(pos), desnivel_neg: Math.round(neg),
      longitud_m: Math.round(largo),
      // La caída de punta a punta, que es la que empuja el agua; no max − min.
      pendiente_media_pct: Math.round((caida / largo) * 1000) / 10,
    },
    hoyas: fondos.map(f => ({ distancia_m: distancias_m[f.paso]!, profundidad_m: f.profundidad_m })),
    sale_del_predio_m: sale,
  };
}

/** El punto del recorrido a esa distancia del arranque; fuera de rango, la punta. */
export function puntoDelRecorrido(r: Pick<RecorridoAgua, 'vertices' | 'distancias_m'>, distancia_m: number): Punto {
  const { vertices, distancias_m } = r;
  const k = distancias_m.findIndex(d => d >= distancia_m);
  if (k === 0) return vertices[0]!;
  if (k < 0) return vertices[vertices.length - 1]!;
  const a = vertices[k - 1]!, b = vertices[k]!;
  const f = (distancia_m - distancias_m[k - 1]!) / (distancias_m[k]! - distancias_m[k - 1]!);
  return { lat: a.lat + (b.lat - a.lat) * f, lng: a.lng + (b.lng - a.lng) * f };
}

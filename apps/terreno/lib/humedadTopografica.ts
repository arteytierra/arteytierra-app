/**
 * Dónde se junta la humedad: el índice topográfico de humedad del predio.
 *
 * ## De dónde sale
 *
 * - **El índice**, ln(a / tan β): Beven y Kirkby, «A physically based, variable
 *   contributing area model of basin hydrology», *Hydrological Sciences
 *   Bulletin* 24 (1979). `a` es la ladera que aporta por metro de curva de nivel
 *   (en metros) y tan β la pendiente (m/m): mucha ladera arriba y poca pendiente
 *   para irse es un lugar húmedo.
 * - **El reparto del agua**: Qin et al., «An adaptive approach to selecting a
 *   flow-partition exponent for a multiple-flow-direction algorithm», *Int. J.
 *   of Geographical Information Science* 21 (2007), ecuaciones 4 y 5. Cada celda
 *   reparte entre todas las vecinas más bajas, y se concentra más cuanto más
 *   empinada es. Las longitudes de contorno (0,5 y 0,354) son de Quinn et al.
 *   (1991), citadas ahí.
 * - **La pendiente es la máxima hacia abajo** y no la media de la celda: Qin et
 *   al., «An approach to computing topographic wetness index based on maximum
 *   downslope gradient», *Precision Agriculture* (2009), que lo midió contra
 *   superficies de valor conocido.
 * - **Las hoyas** se rellenan antes, con el `rellenarDepresiones` de
 *   `cuencaHidro.ts`, como pide ese mismo trabajo, para que el agua siga camino.
 *   Pero adentro de la hoya el índice sale del terreno sin rellenar: rellena es un
 *   plano, y el fondo quedaba menos húmedo que la orilla. Lo del medio es nuestro.
 *
 * El test repite los tres repartos resueltos de la figura 3 de 2007 y el plano
 * inclinado de 2009, que tiene el valor exacto escrito.
 *
 * ## El borde es donde se equivoca
 *
 * Una celda del borde no ve a su vecina de afuera. Si no se hace nada, el agua
 * que llega al borde bajo no puede salir y corre pegada al marco: en el plano de
 * prueba eso multiplica el error por cinco. Acá se prolonga el terreno en línea
 * recta una celda: lo que baja hacia afuera se va, y lo que baja desde afuera
 * queda anotado como agua que falta contar.
 *
 * ## Qué NO dice
 *
 * - **No es humedad medida** ni milímetros. Es un orden entre lugares del mismo
 *   predio con el mismo modelo; el valor cambia con el tamaño de la celda, así
 *   que afuera de este archivo sale sólo el orden, de 0 a 1.
 * - Supone suelo y lluvia parejos, y agua que corre cerca de la superficie. El
 *   contraste de campo que se leyó —Sørensen, Zinko y Seibert, *HESS* 10 (2006)—
 *   es de bosque boreal con 600 mm al año y encuentra que ningún método es el
 *   mejor para todo. En un suelo muy permeable o en zona seca no está probado.
 *
 * Lo consumen la capa «Dónde se junta la humedad» del mapa y su leyenda. No
 * entra al informe, a la aptitud ni a ningún otro motor.
 */
import type { Aviso } from './aviso';
import type { BiomaFicha, SaberCultural } from './biomaTipos';
import { dimsCelda, rellenarDepresiones } from './cuencaHidro';
import { esDeSuperficie, grillaDesdeShader, type GrillaElevacion } from './grillaElevacion';
import { K_95, incertidumbreDeCota } from './modeloDeclarado';
import type { DatosShader } from './shaders';

export const PLANTILLAS_HUMEDAD = {
  pocas_celdas: 'El relieve tiene muy pocos puntos adentro del predio para comparar un lugar con otro.',
  sin_desnivel: 'El predio tiene {desnivel} m de desnivel y este relieve puede errar {error} m entre dos puntos: no separa un bajo de un error, así que no se dibuja.',
  sin_exactitud: 'El predio es casi llano y este relieve no publica cuánto puede errar entre dos puntos: puede estar dibujando un error y no un bajo.',
  agua_de_afuera: 'Al {pct} % de lo más húmedo le llega agua de laderas que quedaron afuera del recorte: puede ser más húmedo de lo que se ve.',
  superficie: 'Este relieve incluye árboles y edificios: un monte se lee como una loma seca.',
} as const;

/** Abajo de esto no hay con qué ordenar. Es el mismo piso de `flujoD8`. */
const CELDAS_MIN = 20;
/** Lo que se llama «lo más húmedo»: el quinto de arriba. Criterio de acequia. */
export const CORTE_HUMEDO = 0.8;
/** Desde qué parte de sus hilos de agua nacida afuera se anota una celda. Criterio de acequia. */
const PARTE_DE_AFUERA = 0.5;
/** Caída del fondo de una hoya, en metros: la misma con que se rellena. El índice pide alguna. */
const CAIDA_MIN_M = 1e-3;

/** Las vecinas, con su longitud de contorno (Quinn et al., 1991). */
const VECINAS = [
  [-1, -1, 0.354], [-1, 0, 0.5], [-1, 1, 0.354], [0, -1, 0.5],
  [0, 1, 0.5], [1, -1, 0.354], [1, 0, 0.5], [1, 1, 0.354],
] as const;

/**
 * Qué parte del agua se lleva cada vecina más baja, con MFD-md.
 * @param tan pendiente hacia cada vecina (m/m); cero o negativa no recibe.
 * @param largo longitud de contorno de cada una, en lados de celda.
 */
export function repartirAgua(tan: readonly number[], largo: readonly number[]): number[] {
  const e = Math.max(0, ...tan);
  if (e <= 0) return tan.map(() => 0);
  const p = 8.9 * Math.min(e, 1) + 1.1;
  // Dividida por la máxima, la potencia no se va a cero en un llano.
  const peso = tan.map((x, i) => (x > 0 ? (x / e) ** p * largo[i]! : 0));
  const suma = peso.reduce((a, b) => a + b, 0);
  return peso.map(w => w / suma);
}

/**
 * Lleva el agua cuesta abajo sobre las cotas `z`. `NaN` donde no hay dato.
 * `deAfuera` es qué parte de los hilos de agua que llegan nacen en un borde alto,
 * sin contar la lluvia de la propia celda: esa diluye el número y no la duda.
 */
function recorrer(g: GrillaElevacion, z: Float64Array): { indice: Float64Array; deAfuera: Float64Array } {
  const { rows, cols } = g;
  const n = rows * cols;
  const { dist, areaCelda } = dimsCelda(g);
  const lado = Math.sqrt(areaCelda);
  const cota = (r: number, c: number) => (r < 0 || c < 0 || r >= rows || c >= cols ? NaN : z[r * cols + c]!);

  const indice = new Float64Array(n).fill(NaN);
  const deAfuera = new Float64Array(n);
  const area = new Float64Array(n).fill(areaCelda);
  const orden: number[] = [];
  for (let i = 0; i < n; i++) if (!Number.isNaN(z[i]!)) orden.push(i);
  orden.sort((a, b) => z[b]! - z[a]!);

  const tan = new Array<number>(8);
  const largo = VECINAS.map(v => v[2]);
  for (const i of orden) {
    const r = (i / cols) | 0, c = i % cols;
    let entra = false;
    for (let k = 0; k < 8; k++) {
      const [dr, dc] = VECINAS[k]!;
      let vecina = cota(r + dr, c + dc);
      if (Number.isNaN(vecina)) {
        // El terreno, prolongado en línea recta una celda.
        vecina = 2 * z[i]! - cota(r - dr, c - dc);
        if (vecina > z[i]!) entra = true;
      }
      tan[k] = Number.isNaN(vecina) ? 0 : (z[i]! - vecina) / dist[k]!;
    }
    // `deAfuera` viene acumulando m²; recién acá se vuelve una parte.
    const llega = area[i]! - areaCelda;
    const parte0 = entra ? 1 : llega > 0 ? deAfuera[i]! / llega : 0;
    deAfuera[i] = parte0;
    const e = Math.max(...tan);
    indice[i] = Math.log(area[i]! / lado / Math.max(e, CAIDA_MIN_M / lado));
    if (e <= 0) continue;
    repartirAgua(tan, largo).forEach((parte, k) => {
      const rr = r + VECINAS[k]![0], cc = c + VECINAS[k]![1];
      if (parte <= 0 || Number.isNaN(cota(rr, cc))) return;
      area[rr * cols + cc]! += area[i]! * parte;
      deAfuera[rr * cols + cc]! += area[i]! * parte * parte0;
    });
  }
  return { indice, deAfuera };
}

/** El índice celda por celda, y qué parte del agua viene de afuera. `NaN` donde no hay dato. */
export function indiceTopografico(g: GrillaElevacion): { indice: Float64Array; deAfuera: Float64Array } {
  const relleno = rellenarDepresiones(g);
  const sigue = recorrer(g, relleno);
  const hoya = (i: number) => relleno[i]! > g.elev[i]!;
  if (!relleno.some((_, i) => hoya(i))) return sigue;
  const queda = recorrer(g, g.elev);
  return {
    indice:   sigue.indice.map((x, i) => (hoya(i) ? queda.indice[i]! : x)),
    deAfuera: sigue.deAfuera.map((x, i) => (hoya(i) ? queda.deAfuera[i]! : x)),
  };
}

export interface HumedadDelPredio {
  /** De 0 (lo más seco del predio) a 1 (lo más húmedo), por `row,col` del shader. `null` si no se puede. */
  orden: Map<string, number> | null;
  avisos: Aviso[];
}

/** Error al 95 % de un desnivel entre dos puntos, en metros. */
const errorDeDesnivel = (u_relativa: number) => K_95 * Math.SQRT2 * u_relativa;

export function calcularHumedad(shader: DatosShader): HumedadDelPredio {
  const nada = (clave: string, datos?: Aviso['datos']): HumedadDelPredio => ({ orden: null, avisos: [{ clave, datos }] });
  const g = grillaDesdeShader(shader);
  if (!g) return nada(PLANTILLAS_HUMEDAD.pocas_celdas);
  const { indice, deAfuera } = indiceTopografico(g);

  const delPredio: number[] = [];
  for (let i = 0; i < indice.length; i++) {
    if (!Number.isNaN(indice[i]!) && (!g.dentro || g.dentro[i])) delPredio.push(i);
  }
  if (delPredio.length < CELDAS_MIN) return nada(PLANTILLAS_HUMEDAD.pocas_celdas);

  // ¿El relieve ve este desnivel, o lo que ve es su propio error?
  const cotas = delPredio.map(i => g.elev[i]!).sort((a, b) => a - b);
  const desnivel = cotas[Math.floor(0.95 * (cotas.length - 1))]! - cotas[Math.floor(0.05 * (cotas.length - 1))]!;
  const avisos: Aviso[] = [];
  const u = incertidumbreDeCota(shader.fuente, null, shader.paso_fuente_m).u_relativa;
  if (u != null) {
    const error = errorDeDesnivel(u);
    if (desnivel < error) {
      return nada(PLANTILLAS_HUMEDAD.sin_desnivel, { desnivel: redondo(desnivel), error: redondo(error) });
    }
  } else if (desnivel < errorDeDesnivel(incertidumbreDeCota('glo30').u_relativa!)) {
    // Sin número propio, la vara es la del modelo global que sí lo publica.
    avisos.push({ clave: PLANTILLAS_HUMEDAD.sin_exactitud });
  }

  // El orden se toma entre celdas del predio; las del halo se leen contra él.
  const valores = Float64Array.from(delPredio, i => indice[i]!).sort();
  const puesto = (x: number) => {
    let a = 0, b = valores.length;
    while (a < b) { const m = (a + b) >> 1; if (valores[m]! < x) a = m + 1; else b = m; }
    return Math.min(1, a / (valores.length - 1));
  };
  let row0 = Infinity, col0 = Infinity;
  for (const c of shader.celdas) { row0 = Math.min(row0, c.row); col0 = Math.min(col0, c.col); }
  const orden = new Map<string, number>();
  indice.forEach((x, i) => {
    if (!Number.isNaN(x)) orden.set(`${row0 + ((i / g.cols) | 0)},${col0 + (i % g.cols)}`, puesto(x));
  });

  const humedas = delPredio.filter(i => puesto(indice[i]!) >= CORTE_HUMEDO);
  const ajenas = humedas.filter(i => deAfuera[i]! >= PARTE_DE_AFUERA).length;
  const pct = Math.round((ajenas / Math.max(1, humedas.length)) * 100);
  if (pct >= 10) avisos.push({ clave: PLANTILLAS_HUMEDAD.agua_de_afuera, datos: { pct } });
  if (shader.fuente && esDeSuperficie(shader.fuente)) avisos.push({ clave: PLANTILLAS_HUMEDAD.superficie });
  return { orden, avisos };
}

const redondo = (m: number) => Math.round(m * 10) / 10;

const hechas = new WeakMap<DatosShader, HumedadDelPredio>();
/** La misma cuenta, una sola vez por relieve: la piden el mapa y el panel de capas. */
export function humedadDelPredio(shader: DatosShader): HumedadDelPredio {
  let h = hechas.get(shader);
  if (!h) hechas.set(shader, h = calcularHumedad(shader));
  return h;
}

/** Cómo se nombran los lugares húmedos en las fichas, que se escriben en castellano. */
const LUGAR_HUMEDO = /humedal|bofedal|mallin|mallín|\bvegas?\b|cañada|\bbajos\b|ciénaga|chinampa|camellon|qocha|inunda|pantano|turbera|dambo|\besteros?\b|anegad|encharca/i;

/**
 * Los saberes de la ficha que hablan de los lugares húmedos, tal cual están
 * escritos. Si no hay ninguno devuelve vacío: no se deduce una práctica del mapa.
 */
export function saberesDeLosBajos(ficha: Pick<BiomaFicha, 'saberes'> | null): SaberCultural[] {
  return ficha?.saberes.filter(s => LUGAR_HUMEDO.test(s.practicas)) ?? [];
}

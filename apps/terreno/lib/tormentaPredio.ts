/**
 * La tormenta de diseño sobre el predio, con y sin obras: cuánta agua se queda.
 *
 * ## De dónde sale
 *
 * - **Cómo cae** (`hietogramaBloques`): bloques alternos, Chow, Maidment y Mays,
 *   *Applied Hydrology* (1988), § 14.4. El acumulado de cada duración sale de la
 *   ley potencia de `tormenta.ts`, que es un supuesto y no una curva IDF local.
 * - **Cuánto escurre en cada tramo**: la ecuación del número de curva aplicada a
 *   la lluvia acumulada y restada de a pasos. USDA-NRCS, *National Engineering
 *   Handbook* 630, cap. 10 (2004), § 630.1001(c), ejemplo 10-6. El propio manual
 *   avisa que el CN no es una ecuación de infiltración y que acá se usa como
 *   sustituto: reparte el total, no mide cuánto entra en cada momento.
 * - **Por dónde corre**: el D8 con las hoyas rellenas de `recorridoAgua.ts`.
 *
 * ## Qué hace una obra
 *
 * Es un balde. El agua que cruza su traza entra hasta llenarlo y la que sobra
 * sigue por donde iba. El cruce se busca en el tramo entre una celda y la
 * siguiente y no marcando celdas: una zanja en diagonal marcada sobre la grilla
 * es un colador, y dos zanjas dentro de una misma celda se pierden.
 *
 * El total que retiene cada balde no depende de la hora a la que llega el agua,
 * así que el número final no necesita velocidad. El dibujo sí supone algo: que lo
 * que cae en un tramo recorre el predio en ese mismo tramo. Por eso acá no hay
 * caudal ni hora de llegada, y no hay que agregarlos sin trasladar la onda.
 *
 * ## Qué NO cuenta, y para qué lado tira
 *
 * - **El agua que entra de los vecinos.** La grilla se corta cerca del predio. Si
 *   una ladera de afuera descarga en una obra, esa obra tiene menos lugar para la
 *   lluvia propia: el número queda ALTO.
 * - Lo que una zanja infiltra mientras llueve, y lo que se queda en los bajos del
 *   terreno: queda BAJO.
 * - El CN es uno solo para todo el predio, el compuesto de `hidrologiaPredio`.
 * - Que la obra no se rompa ni se colmate. No verifica vertederos.
 *
 * Lo consume la Vista 3D. No entra al informe ni a otro motor.
 */
import { escurrimientoSCS } from './cuenca';
import type { RedDeFlujo } from './recorridoAgua';
import type { RepresaResumen } from './represa';
import type { ResultadoSwalesMulti } from './swales';
import { laminaDuracion } from './tormenta';

type Punto = { lat: number; lng: number };

/** La lluvia de diseño es la de un día. */
export const DURACION_MIN = 24 * 60;
/** Lo que dura cada tramo. Más fino no agrega dato: la ley potencia ya es un supuesto. */
export const PASO_MIN = 30;

/**
 * Ordena los incrementos de una curva de lámina acumulada en bloques alternos: el
 * mayor en el centro y los demás, de mayor a menor, a derecha e izquierda.
 * `acumulada[k]` es la lámina de la duración `(k + 1)·Δt`.
 */
export function hietogramaBloques(acumulada: readonly number[]): number[] {
  const inc = acumulada.map((p, k) => p - (acumulada[k - 1] ?? 0)).sort((a, b) => b - a);
  const n = inc.length, centro = Math.ceil(n / 2) - 1;
  const orden = new Array<number>(n).fill(0);
  inc.forEach((p, k) => { orden[centro + (k % 2 === 1 ? (k + 1) / 2 : -k / 2)] = p; });
  return orden;
}

/** La lluvia de 24 h repartida en tramos de `PASO_MIN` (mm por tramo). */
export function tormentaDelDia(p24_mm: number): number[] {
  return hietogramaBloques(
    Array.from({ length: DURACION_MIN / PASO_MIN }, (_, k) => laminaDuracion(p24_mm, (k + 1) * PASO_MIN)));
}

/** Lo que escurre en cada tramo (mm): diferencias del acumulado, NEH 630 ej. 10-6. */
export function escurrimientoPorTramo(lluvia_mm: readonly number[], cn: number): number[] {
  let p = 0, q = 0;
  return lluvia_mm.map(x => {
    p += x;
    const nuevo = escurrimientoSCS(p, cn), dq = nuevo - q;
    q = nuevo;
    return dq;
  });
}

export interface ObraRetencion {
  id: string;
  /** La traza que corta el paso. El espejo de una represa va cerrado. */
  traza: readonly Punto[];
  /** El lugar que tiene libre cuando empieza a llover (m³). */
  libre_m3: number;
}

export interface TramoTormenta {
  /** Acumulados desde que empezó a llover (m³). */
  llovido_m3: number;
  absorbido_m3: number;
  retenido_m3: number;
  salio_m3: number;
  /** Cuánto juntó cada obra hasta acá (m³), en el orden de `obras`. */
  obras_m3: number[];
  /** Cuánta agua pasa por cada celda en este tramo (m³). */
  pasa_m3: Float64Array;
}

export interface RedPreparada {
  red: RedDeFlujo;
  /** De la celda más alta a la más baja: el agua siempre se pasa hacia adelante. */
  orden: number[];
  /** Superficie que representa cada celda del predio (m²). */
  celda_m2: number;
  /** Qué obras corta el paso de cada celda a la siguiente, en el orden en que las cruza. */
  cruces: Map<number, number[]>;
}

/** De qué lado de la recta a→b está p. El cero cae siempre del mismo lado, así un
 *  paso que toca justo un vértice de la traza se cuenta una vez y no dos ni ninguna. */
const lado = (ax: number, ay: number, bx: number, by: number, px: number, py: number) =>
  (bx - ax) * (py - ay) - (by - ay) * (px - ax) >= 0;

/**
 * Cruza la red de flujo con las obras. `area_m2` es la del predio: con ella las
 * celdas suman lo mismo que la superficie que muestra el resto de la pantalla.
 */
export function prepararRed(red: RedDeFlujo, obras: readonly ObraRetencion[], area_m2: number): RedPreparada | null {
  const { g, relleno, salida } = red;
  const { rows, cols, elev } = g;
  const orden: number[] = [];
  let adentro = 0;
  for (let i = 0; i < rows * cols; i++) {
    if (Number.isNaN(elev[i]!)) continue;
    orden.push(i);
    if (!g.dentro || g.dentro[i] === 1) adentro++;
  }
  if (adentro === 0 || !(area_m2 > 0)) return null;
  orden.sort((a, b) => relleno[b]! - relleno[a]!);

  // Todo en unidades de celda: la fila y la columna, con decimales.
  const dLat = (g.latMax - g.latMin) / (rows - 1), dLng = (g.lngMax - g.lngMin) / (cols - 1);
  const hallados = new Map<number, Array<{ obra: number; t: number }>>();
  obras.forEach((o, n) => {
    for (let k = 1; k < o.traza.length; k++) {
      const a = o.traza[k - 1]!, b = o.traza[k]!;
      const ax = (a.lng - g.lngMin) / dLng, ay = (a.lat - g.latMin) / dLat;
      const bx = (b.lng - g.lngMin) / dLng, by = (b.lat - g.latMin) / dLat;
      if (ax === bx && ay === by) continue;
      const r0 = Math.max(0, Math.floor(Math.min(ay, by)) - 1), r1 = Math.min(rows - 1, Math.ceil(Math.max(ay, by)) + 1);
      const c0 = Math.max(0, Math.floor(Math.min(ax, bx)) - 1), c1 = Math.min(cols - 1, Math.ceil(Math.max(ax, bx)) + 1);
      for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) {
        const i = r * cols + c, d = salida[i]!;
        if (d < 0 || Number.isNaN(elev[i]!)) continue;
        const dx = d % cols, dy = (d / cols) | 0;
        if (lado(ax, ay, bx, by, c, r) === lado(ax, ay, bx, by, dx, dy)) continue;
        if (lado(c, r, dx, dy, ax, ay) === lado(c, r, dx, dy, bx, by)) continue;
        // A qué altura del paso está el cruce: ordena las obras que corta.
        const nx = by - ay, ny = -(bx - ax);
        const t = ((ax - c) * nx + (ay - r) * ny) / ((dx - c) * nx + (dy - r) * ny);
        const lista = hallados.get(i) ?? [];
        if (!lista.some(h => h.obra === n)) lista.push({ obra: n, t });
        hallados.set(i, lista);
      }
    }
  });
  const cruces = new Map([...hallados].map(([i, l]) => [i, l.sort((a, b) => a.t - b.t).map(h => h.obra)] as const));
  return { red, orden, celda_m2: area_m2 / adentro, cruces };
}

/**
 * La tormenta, tramo por tramo. Con `obras` vacío es el predio como está.
 * `obras` tiene que ser la misma lista con la que se preparó la red.
 */
export function simularTormenta(
  p: RedPreparada, obras: readonly ObraRetencion[], lluvia_mm: readonly number[], cn: number,
): TramoTormenta[] {
  const { g, salida } = p.red;
  const esPredio = (i: number) => !g.dentro || g.dentro[i] === 1;
  const n = p.orden.reduce((s, i) => s + (esPredio(i) ? 1 : 0), 0);
  const escurre = escurrimientoPorTramo(lluvia_mm, cn);
  const juntado = obras.map(() => 0);
  let llovido = 0, escurrido = 0, salio = 0;

  return lluvia_mm.map((mm, k) => {
    const propio = (escurre[k]! / 1000) * p.celda_m2;
    llovido += (mm / 1000) * p.celda_m2 * n;
    escurrido += propio * n;
    const pasa = new Float64Array(g.rows * g.cols);
    for (const i of p.orden) {
      if (!esPredio(i)) continue;
      let agua = (pasa[i]! += propio);
      for (const o of (obras.length ? p.cruces.get(i) : undefined) ?? []) {
        const entra = Math.min(agua, obras[o]!.libre_m3 - juntado[o]!);
        if (entra <= 0) continue;
        juntado[o]! += entra; agua -= entra;
      }
      const d = salida[i]!;
      // Cruzó el límite: se fue, aunque más abajo la grilla vuelva a entrar al predio.
      if (d < 0 || !esPredio(d)) salio += agua; else pasa[d]! += agua;
    }
    return {
      llovido_m3: llovido, absorbido_m3: llovido - escurrido,
      retenido_m3: juntado.reduce((s, x) => s + x, 0), salio_m3: salio,
      obras_m3: [...juntado], pasa_m3: pasa,
    };
  });
}

/** El id con el que entra la represa a la lista de obras. */
export const ID_REPRESA = 'represa';

/**
 * Las obras del proyecto que retienen agua, con el lugar que tienen.
 *
 * De una zanja cuenta la sección por el largo —lo que le ENTRA— y no su
 * `volumen_m3`, que es lo que intercepta la franja de arriba aunque no le quepa.
 * Una represa cuyo nivel está por encima de lo que el muro retiene no se cuenta:
 * esa capacidad no existe (`NivelSobreMuro`).
 */
export function obrasDelPredio(e: {
  swales?: Pick<ResultadoSwalesMulti, 'bloques'> | null;
  represa?: Pick<RepresaResumen, 'capacidad_m3' | 'sobre_muro'> | null;
  espejo?: readonly Punto[] | null;
  /** Qué parte de la represa ya tiene agua cuando empieza a llover, de 0 a 1. */
  lleno: number;
}): ObraRetencion[] {
  const obras: ObraRetencion[] = [];
  for (const b of e.swales?.bloques ?? []) {
    const r = b.resultado;
    if (!r?.seccion) continue;
    for (const s of r.swales) {
      obras.push({ id: `swale-${obras.length + 1}`, traza: s.puntos, libre_m3: r.seccion.area_m2 * s.longitud_m });
    }
  }
  if (e.represa && !e.represa.sobre_muro && e.represa.capacidad_m3 > 0 && e.espejo && e.espejo.length >= 3) {
    obras.push({
      id: ID_REPRESA, traza: [...e.espejo, e.espejo[0]!],
      libre_m3: e.represa.capacidad_m3 * (1 - Math.min(1, Math.max(0, e.lleno))),
    });
  }
  return obras;
}

/** Un volumen con las cifras que aguanta la cuenta: dos. El CN no da para más. */
export function volumenRedondo(m3: number): number {
  if (!(m3 > 0)) return 0;
  const p = 10 ** Math.max(0, Math.floor(Math.log10(m3)) - 1);
  return Math.round(m3 / p) * p;
}

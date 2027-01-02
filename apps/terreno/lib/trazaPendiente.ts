/**
 * Una línea a pendiente fija, estación por estación, como se lleva en el campo con
 * un nivel de manguera o de cuerda.
 *
 * ── Método ──────────────────────────────────────────────────────────────────
 * FAO, «Water harvesting» (Critchley y Siegert, 1991, AGL/MISC/17/91), apéndice A.1,
 * «Use of the line level for surveying», leído en fao.org/4/u3160e/u3160e0a.htm. Una
 * cuerda de 8 m entre dos varas: la de arriba queda quieta y la otra sube o baja por
 * la ladera hasta que el nivel marca la caída pedida; ahí va la estaca, y se sigue.
 * Su tabla: 2 cm de caída por cuerda son 0,25 %; 4 cm, 0,5 %; 20 cm, 2,5 %.
 *
 * Acá se busca lo mismo: sobre la circunferencia de radio `paso` alrededor de la
 * estación, el punto que tiene la cota de diseño. La cota de diseño se cuenta siempre
 * desde el arranque, así que lo que falla en una estación no se suma a la siguiente.
 * Es la diferencia con `trazarLineaGuia` (`camellon.ts`), que avanza por el gradiente
 * y mide al final cuánto se apartó: ahí la línea es la guía de un lote, acá es el
 * producto.
 *
 * ── Rango de validez ────────────────────────────────────────────────────────
 * - Pendiente de 0 (curva de nivel) a `PENDIENTE_MAX_PCT`. La tabla de la FAO llega
 *   al 5 %; hasta el 15 % es el mismo cálculo, para caminos. Fuera de eso, `null`.
 * - El paso nunca es menor que el del relieve: entre dos cotas leídas no hay dato,
 *   hay interpolación. Lo que haga la ladera entre dos estaciones no se ve.
 * - La línea es tan buena como el relieve. Con cuál se trazó viaja guardado con ella,
 *   y sale escrito en el GPX: un archivo de GPS promete precisión de estaca.
 */
import type { Aviso } from './aviso';
import { cotaBilineal } from './camellon';
import { pasoEfectivoM, type GrillaElevacion } from './grillaElevacion';
import { K_95, incertidumbreDeCota } from './modeloDeclarado';
import type { RelieveUsado } from './nivelRelieve';

/** La cuerda de la FAO, en metros. */
export const CUERDA_M = 8;
export const PENDIENTE_MAX_PCT = 15;
/** Hasta dónde se sigue buscando el destino. Criterio de acequia. */
const LARGO_MAX_M = 5_000;
/** Cuánto puede doblar de una estación a otra, y cada cuánto se tantea. */
const GIRO_MAX_GRADOS = 120;
const TANTEO_GRADOS = 5;

const M_POR_GRADO = 111_320;
const RAD = Math.PI / 180;

export interface Estacion {
  lat: number; lng: number;
  /** Desde el arranque, en metros y siguiendo la línea. */
  distancia_m: number;
  /** Cuánto más abajo que el arranque tiene que quedar, en metros. Sale de la pendiente, no del relieve. */
  baja_m: number;
  /** La cota que lee el relieve, en metros. */
  cota_m: number;
}

export type PorQueNo = 'pendiente' | 'sin_dato' | 'no_baja' | 'otro_lado' | 'cerca';

export interface TrazaPendiente {
  estaciones: Estacion[];
  pendiente_pct: number;
  paso_m: number;
  /** A cuánto del destino marcado queda la punta, en metros. */
  falta_m: number;
}

/** Lo que se guarda con el camino. El resto se vuelve a sacar de los vértices. */
export interface TrazaGuardada { pendiente_pct: number; paso_m: number; relieve: RelieveUsado | null }

export const PLANTILLAS_TRAZA = {
  pendiente:  'La pendiente tiene que estar entre 0 y {max} %.',
  sin_dato:   'Ahí no hay relieve cargado. Marcá los dos puntos adentro del predio.',
  no_baja:    'Desde ese punto el terreno no baja al {pendiente} %. Probá con menos pendiente o con otro arranque.',
  otro_lado:  'A esa pendiente la línea se va para el otro lado. Marcá un destino más bajo que el arranque, o cambiá la pendiente.',
  cerca:      'El destino está muy cerca del arranque: marcalo más lejos.',
  lejos:      'A esa pendiente la línea no llega al destino: pasa a {falta} m.',
  desnivel:   'La línea baja {baja} m en total y este relieve se puede equivocar {error} m entre dos puntos: en el campo el agua puede correr para el otro lado.',
  sin_exactitud: 'No se conoce el error de este relieve: no se puede decir cuánto se corre la línea en el campo.',
  campo:      'En el campo, usá el GPS sólo para encontrar el arranque y el rumbo. Las estacas van con el nivel: cada {cuerda} m, {caida} cm más abajo.',
  campo_nivel: 'En el campo, usá el GPS sólo para encontrar el arranque y el rumbo. Las estacas van con el nivel: todas a la misma altura.',
  no_estacar: '{nivel}, no estacar',
  arranque:   'Arranque',
  estacion:   '{caida} cm más abajo que el arranque',
  estacion_nivel: 'A la misma altura que el arranque',
} as const;

const enRango = (p: number) => Number.isFinite(p) && p >= 0 && p <= PENDIENTE_MAX_PCT;

/**
 * Traza desde `inicio` hacia `destino` bajando siempre `pendiente_pct`. Termina en la
 * estación que más se acerca al destino: el destino dice para qué lado, no obliga.
 */
export function trazarPendienteFija(
  g: GrillaElevacion,
  inicio: { lat: number; lng: number },
  destino: { lat: number; lng: number },
  pendiente_pct: number,
): TrazaPendiente | PorQueNo {
  if (!enRango(pendiente_pct)) return 'pendiente';
  const paso = Math.max(CUERDA_M, pasoEfectivoM(g));
  const z0 = cotaBilineal(g, inicio.lat, inicio.lng);
  if (Number.isNaN(z0) || Number.isNaN(cotaBilineal(g, destino.lat, destino.lng))) return 'sin_dato';

  const mLng = M_POR_GRADO * Math.cos(inicio.lat * RAD);
  const aLL = (x: number, y: number) => ({ lat: inicio.lat + y / M_POR_GRADO, lng: inicio.lng + x / mLng });
  const cota = (x: number, y: number) => { const p = aLL(x, y); return cotaBilineal(g, p.lat, p.lng); };
  const dx = (destino.lng - inicio.lng) * mLng, dy = (destino.lat - inicio.lat) * M_POR_GRADO;

  const pts = [{ x: 0, y: 0, z: z0 }];
  let rumbo = Math.atan2(dy, dx);
  let corte: PorQueNo | null = null;
  const n = Math.floor(LARGO_MAX_M / paso);
  for (let i = 1; i <= n; i++) {
    const aqui = pts[i - 1]!;
    const objetivo = z0 - (pendiente_pct / 100) * paso * i;
    const error = (giro: number) =>
      cota(aqui.x + paso * Math.cos(rumbo + giro), aqui.y + paso * Math.sin(rumbo + giro)) - objetivo;
    // Del arranque se puede salir para cualquier lado: si es el contrario, se dice.
    const giro = giroMasDerecho(error, i === 1 ? 180 : GIRO_MAX_GRADOS);
    if (typeof giro === 'string') { corte = giro; break; }
    rumbo += giro;
    const x = aqui.x + paso * Math.cos(rumbo), y = aqui.y + paso * Math.sin(rumbo);
    // Una curva de nivel cerrada vuelve al principio: ahí termina.
    if (pts.some((p, j) => j < i - 2 && Math.hypot(p.x - x, p.y - y) < paso / 2)) break;
    pts.push({ x, y, z: cota(x, y) });
  }
  if (pts.length < 2) return corte ?? 'no_baja';

  const aDestino = pts.map(p => Math.hypot(p.x - dx, p.y - dy));
  const fin = aDestino.indexOf(Math.min(...aDestino));
  // Más cerca que un paso, no es que la línea se vaya para otro lado: no hay lugar para una estación.
  if (fin === 0) return Math.hypot(dx, dy) < paso ? 'cerca' : 'otro_lado';
  return {
    pendiente_pct, paso_m: paso, falta_m: aDestino[fin]!,
    estaciones: pts.slice(0, fin + 1).map((p, i) => ({
      ...aLL(p.x, p.y), distancia_m: i * paso, baja_m: (pendiente_pct / 100) * paso * i, cota_m: p.z,
    })),
  };
}

/** El menor giro que cae justo en la cota buscada, en radianes. */
function giroMasDerecho(error: (giro: number) => number, giroMax_grados: number): number | PorQueNo {
  const pasos = giroMax_grados / TANTEO_GRADOS;
  const a = TANTEO_GRADOS * RAD;
  let sinDato = false;
  for (let k = 0; k < pasos; k++) {
    const raices: number[] = [];
    for (const lado of [1, -1]) {
      let cerca = lado * k * a, lejos = lado * (k + 1) * a;
      const eCerca = error(cerca), eLejos = error(lejos);
      if (Number.isNaN(eCerca) || Number.isNaN(eLejos)) { sinDato = true; continue; }
      if (eCerca === 0) { raices.push(cerca); continue; }
      if (eCerca * eLejos > 0) continue;
      for (let i = 0; i < 40; i++) {
        const medio = (cerca + lejos) / 2;
        if (error(medio) * eCerca > 0) cerca = medio; else lejos = medio;
      }
      raices.push((cerca + lejos) / 2);
    }
    if (raices.length) return raices.reduce((m, r) => (Math.abs(r) < Math.abs(m) ? r : m));
  }
  return sinDato ? 'sin_dato' : 'no_baja';
}

/** Por qué no salió una línea. */
export function motivoSinTraza(m: PorQueNo, pendiente_pct: number): Aviso {
  return { clave: PLANTILLAS_TRAZA[m], datos: { max: PENDIENTE_MAX_PCT, pendiente: pendiente_pct } };
}

/** Si la línea no llegó a donde se marcó. Sólo se sabe al trazarla. */
export function avisoDeLlegada(r: TrazaPendiente): Aviso[] {
  return r.falta_m > r.paso_m ? [{ clave: PLANTILLAS_TRAZA.lejos, datos: { falta: Math.round(r.falta_m) } }] : [];
}

/** Lo que hay que saber antes de usar la línea. */
export function avisosDeTraza(p: TrazaGuardada, largo_m: number): Aviso[] {
  const P = PLANTILLAS_TRAZA;
  const avisos: Aviso[] = [];
  const u = p.relieve ? incertidumbreDeCota(p.relieve.fuente, null, p.relieve.paso_fuente_m).u_relativa : null;
  const baja = largo_m * p.pendiente_pct / 100;
  // Diferencia entre dos puntos del mismo relieve, al 95 %. Ver `modeloDeclarado.ts`.
  const error = u == null ? null : K_95 * Math.SQRT2 * u;
  if (error == null) avisos.push({ clave: P.sin_exactitud });
  else if (p.pendiente_pct > 0 && baja < error) avisos.push({ clave: P.desnivel, datos: { baja: r1(baja), error: r1(error) } });
  avisos.push(p.pendiente_pct > 0
    ? { clave: P.campo, datos: { cuerda: CUERDA_M, caida: r1(CUERDA_M * p.pendiente_pct) } }
    : { clave: P.campo_nivel });
  return avisos;
}

const r1 = (x: number) => Math.round(x * 10) / 10;

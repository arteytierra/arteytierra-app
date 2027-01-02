/**
 * El llenado de la represa en el tiempo: cuánta agua tiene cada mes y hasta
 * dónde llega en el terreno.
 *
 * Contesta la pregunta que la simulación anual no contesta. `simularRepresaAnual`
 * itera hasta el ciclo estable, o sea que describe una represa que ya lleva años
 * hecha; acá la represa arranca **vacía**, en el mes en que se termina la obra.
 *
 * ── De dónde sale ──────────────────────────────────────────────────────────
 *
 * 1. El balance de cada mes es el mismo de la simulación (`balanceDelMes`, en
 *    `represa.ts`): una sola cuenta, para que el panel y la Vista 3D no digan
 *    cosas distintas de la misma obra.
 * 2. Del volumen al contorno se pasa por la curva de capacidad del vaso: el
 *    volumen a una cota L es Σ (L − terreno) · área, sobre lo que queda debajo de
 *    L (USDA NRCS, NEH Part 650, cap. 11 «Ponds and Reservoirs»: la relación
 *    cota–volumen de un embalse). Acá se recorre al revés, de volumen a cota, y es
 *    exacto porque entre dos muestras la curva es una recta. El test usa la pileta
 *    que ese capítulo resuelve en 3.996 yd³.
 *
 * ── Lo que no hace ─────────────────────────────────────────────────────────
 *
 * · **Usa doce meses promedio.** Un año seco tarda más y uno lluvioso, menos.
 *   Por eso el resultado son meses enteros y no fechas.
 * · La demanda corre desde el primer mes, aunque la represa esté vacía: lo que
 *   falta se pierde, no queda debiéndose.
 * · El contorno hereda la resolución del relieve. Se muestrea más fino que la
 *   grilla para que no salga a los escalones, pero eso es interpolar, no medir.
 *
 * Si se rompe: la app dice que una represa se llena en un invierno y tarda tres
 * años, o que no se llena nunca y alguien la excava igual.
 */
import { elevacionEn, puntoEnPoligono } from './cutfill';
import type { GrillaElevacion } from './grillaElevacion';
import { balanceDelMes, type MesRepresa, type ParamsRepresa } from './represa';

type Punto = { lat: number; lng: number };

/** Más allá de tres años promedio seguidos, lo que no se llenó no se llena. */
export const MESES_TOPE = 36;

export interface Llenado {
  meses: MesRepresa[];
  /** Cuántos meses tarda en llenarse; `null` si no se llena en `MESES_TOPE`. */
  seLlenaEn: number | null;
  /** El mayor llenado que alcanza, de 0 a 1. */
  maximo: number;
}

/**
 * La represa recién hecha: vacía, empezando por `mesInicio` (0 = enero).
 *
 * Devuelve hasta doce meses después de llenarse, para ver cómo sigue, o
 * `MESES_TOPE` si no se llena. `null` si faltan datos o no son números.
 */
export function llenarDesdeVacia(p: ParamsRepresa, mesInicio: number): Llenado | null {
  if (!(p.capacidad_m3 > 0) || p.meses.length !== 12 || !Number.isInteger(mesInicio)) return null;
  const meses: MesRepresa[] = [];
  let volumen = 0, maximo = 0, seLlenaEn: number | null = null;
  while (meses.length < MESES_TOPE && (seLlenaEn === null || meses.length < seLlenaEn + 12)) {
    const r = balanceDelMes(p, (((mesInicio + meses.length) % 12) + 12) % 12, volumen);
    if (!Number.isFinite(r.volumen)) return null;
    volumen = r.volumen;
    meses.push(r.mes);
    maximo = Math.max(maximo, volumen / p.capacidad_m3);
    if (seLlenaEn === null && volumen >= p.capacidad_m3) seLlenaEn = meses.length;
  }
  return { meses, seLlenaEn, maximo };
}

export interface CurvaVaso {
  /** Muestras adentro del espejo, de la más baja a la más alta. */
  muestras: Array<{ lat: number; lng: number; elev_m: number }>;
  /** Suma de las primeras `k` elevaciones. */
  suma: Float64Array;
  areaMuestra_m2: number;
  /** Lado de la muestra, en grados. */
  dLat: number;
  dLng: number;
}

/** Cuántas muestras entran a lo largo del lado mayor del espejo. */
const MUESTRAS_LADO = 48;
const M_POR_GRADO = 111_320;

/** La curva cota–volumen de lo que hay adentro del polígono del espejo. */
export function curvaDelVaso(g: GrillaElevacion, espejo: Punto[], lado = MUESTRAS_LADO): CurvaVaso | null {
  if (espejo.length < 3) return null;
  const lats = espejo.map(p => p.lat), lngs = espejo.map(p => p.lng);
  const latMin = Math.min(...lats), latMax = Math.max(...lats);
  const lngMin = Math.min(...lngs), lngMax = Math.max(...lngs);
  const mLng = M_POR_GRADO * Math.cos(((latMin + latMax) / 2) * Math.PI / 180);
  const paso_m = Math.max((latMax - latMin) * M_POR_GRADO, (lngMax - lngMin) * mLng) / lado;
  if (!(paso_m > 0)) return null;
  const dLat = paso_m / M_POR_GRADO, dLng = paso_m / mLng;
  const muestras: CurvaVaso['muestras'] = [];
  for (let lat = latMin + dLat / 2; lat < latMax; lat += dLat) {
    for (let lng = lngMin + dLng / 2; lng < lngMax; lng += dLng) {
      if (!puntoEnPoligono(lat, lng, espejo)) continue;
      const elev_m = elevacionEn(g, lat, lng);
      if (elev_m !== null) muestras.push({ lat, lng, elev_m });
    }
  }
  if (muestras.length < 3) return null;
  muestras.sort((a, b) => a.elev_m - b.elev_m);
  const suma = new Float64Array(muestras.length + 1);
  muestras.forEach((m, k) => { suma[k + 1] = suma[k]! + m.elev_m; });
  return { muestras, suma, areaMuestra_m2: paso_m * paso_m, dLat, dLng };
}

/** Volumen que entra hasta la cota `nivel_m`. */
export function volumenANivel(c: CurvaVaso, nivel_m: number): number {
  let k = 0;
  while (k < c.muestras.length && c.muestras[k]!.elev_m < nivel_m) k++;
  return (nivel_m * k - c.suma[k]!) * c.areaMuestra_m2;
}

/** La cota que alcanza un volumen; `null` si no hay agua. Inversa de `volumenANivel`. */
export function nivelDeVolumen(c: CurvaVaso, volumen_m3: number): number | null {
  if (!(volumen_m3 > 0)) return null;
  const n = c.muestras.length;
  for (let k = 1; k <= n; k++) {
    const nivel = (volumen_m3 / c.areaMuestra_m2 + c.suma[k]!) / k;
    if (k === n || nivel <= c.muestras[k]!.elev_m) return nivel;
  }
  return null;
}

/**
 * Cuánto se puede apartar la capacidad medida con esta grilla de la que calculó el
 * panel antes de que el contorno deje de ser el de esa represa.
 */
const DESVIO_MAX = 1.5;

/**
 * El vaso para dibujar, o `null` si este relieve no da la misma represa.
 *
 * La Vista 3D tiene la grilla del predio y el panel calculó con otra más densa, o
 * con un relieve propio que después se cambió. Un contorno de otra represa se ve
 * igual de bien que el correcto, así que si no coinciden no se dibuja.
 */
export function vasoParaDibujar(
  g: GrillaElevacion, espejo: Punto[], nivel_m: number, capacidad_m3: number,
): CurvaVaso | null {
  const c = curvaDelVaso(g, espejo);
  if (!c || !(capacidad_m3 > 0)) return null;
  const razon = volumenANivel(c, nivel_m) / capacidad_m3;
  return razon <= DESVIO_MAX && razon >= 1 / DESVIO_MAX ? c : null;
}

/** Las muestras con agua cuando la represa está a la fracción `lleno` de su capacidad. */
export function mojado(
  c: CurvaVaso, nivelLleno_m: number, lleno: number,
): Array<{ lat: number; lng: number; prof_m: number }> {
  const nivel = nivelDeVolumen(c, volumenANivel(c, nivelLleno_m) * Math.min(1, lleno));
  if (nivel === null) return [];
  return c.muestras.filter(m => m.elev_m < nivel).map(m => ({ lat: m.lat, lng: m.lng, prof_m: nivel - m.elev_m }));
}

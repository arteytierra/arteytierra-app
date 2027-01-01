/**
 * GEM-15 v1.1 (Google) — modelo de terreno casi global, 15 m.
 *
 * ── Qué es ─────────────────────────────────────────────────────────────────
 * Un modelo de aprendizaje automático estima la altura del suelo a partir de
 * imágenes satelitales, radar y GEDI, entrenado con el LiDAR de 1 m de Estados
 * Unidos. **No es una medición**: donde hay monte, el suelo está inferido. Sus
 * autores lo publican como experimental. Cotas ortométricas sobre EGM2008, el
 * mismo geoide que GLO-30. Batchu et al. 2026, doi:10.31223/X55N75.
 *
 * Va entre los modelos nacionales y GLO-30 porque mide lo que GLO-30 no: el
 * suelo y no la copa. Lo que se comprobó antes de usarlo, y dónde anda mal, está
 * en `_research/fuentes-suelo-clima/global/gem-15.md`.
 *
 * ── Licencia ───────────────────────────────────────────────────────────────
 * CC BY 4.0, con la frase de atribución que pide la ficha: «This dataset is
 * produced by Google». Va entera en `ATRIBUCION` y en `CREDITO_RELIEVE`.
 *
 * ── Cómo se lee ────────────────────────────────────────────────────────────
 * Un COG por celda de 1° × 1° en un depósito público, sin cuenta ni clave. Cada
 * uno está en el huso UTM de su celda. Cuando la grilla pedida es más gruesa que
 * 30 m se lee una de las vistas reducidas del archivo, que son promedios.
 */
import { fromUrl } from 'geotiff';
import proj4 from 'proj4';
import type { BBox, GrillaProveedor } from '../tipos';
import { leerBilineal } from '../remuestreo';

const DEPOSITO = 'https://storage.googleapis.com/climate-and-sustainability/gem-15_v1.1.0';

/** Lado del píxel, en metros. */
export const PASO_GEM15 = 15;

/** Cobertura publicada: de 60° S a 84° N. */
const LAT_MIN = -60, LAT_MAX = 84;
/** Cruzar más celdas que esto es un predio de más de cien kilómetros. */
const MAX_CELDAS = 4;
/** Lado máximo de la ventana que se baja por celda, en píxeles. */
const MAX_LADO = 1500;
/** Deja margen para que GLO-30 conteste después: el navegador espera 45 s. */
const TIEMPO_MS = 20_000;

const entero = (v: number) => (v < 0 ? `m${-v}` : `${v}`);

/** El archivo de la celda de 1° que contiene el punto, por su esquina sudoeste. */
export function urlGem15(lat: number, lng: number): string {
  const la = Math.floor(lat), lo = Math.floor(lng);
  const decena = (v: number) => { const d = Math.floor(v / 10) * 10; return d < 0 ? entero(d) : `p${d}`; };
  return `${DEPOSITO}/${decena(la)}_${decena(lo)}/w${entero(lo)}s${entero(la)}/dtm/zall/mosaic.tif`;
}

/** Definición proj4 del huso que declara el archivo (EPSG 326xx norte, 327xx sur). */
export function utmDeEpsg(epsg: number): string | null {
  const huso = epsg % 100, sur = Math.floor(epsg / 100) === 327;
  if (!(sur || Math.floor(epsg / 100) === 326) || huso < 1 || huso > 60) return null;
  return `+proj=utm +zone=${huso}${sur ? ' +south' : ''} +datum=WGS84 +units=m +no_defs`;
}

/** Cuántas veces conviene reducir (1, 2, 4…) para una grilla de ese paso. */
export function reduccionPara(pasoNodoM: number): number {
  return Number.isFinite(pasoNodoM) && pasoNodoM > PASO_GEM15
    ? 2 ** Math.floor(Math.log2(pasoNodoM / PASO_GEM15)) : 1;
}

interface Ventana {
  aUtm: (lng: number, lat: number) => [number, number];
  /** Este y norte del CENTRO del primer píxel leído, y lado del píxel. */
  e0: number; n0: number; paso: number;
  ancho: number; alto: number; z: Float32Array;
}

/** `null` = esa celda no existe en el conjunto (mar, Rusia, China, Groenlandia). */
async function abrirCelda(
  url: string, [w, s, e, n]: BBox, cols: number, rows: number, corte: AbortSignal,
): Promise<Ventana | null> {
  const hay = await fetch(url, { method: 'HEAD', cache: 'no-store', signal: corte });
  if (hay.status === 404) return null;
  if (!hay.ok) throw new Error(`GEM-15 contestó ${hay.status}`);

  const tiff = await fromUrl(url, {}, corte);
  const entera = await tiff.getImage();
  const claves = (entera.getGeoKeys() ?? {}) as Record<string, unknown>;
  const def = utmDeEpsg(Number(claves.ProjectedCSTypeGeoKey));
  const [resX, resY] = entera.getResolution() as [number, number];
  if (!def || Math.abs(resX - PASO_GEM15) > 1e-6 || Math.abs(resY + PASO_GEM15) > 1e-6) {
    throw new Error('GEM-15: el formato del archivo cambió');
  }
  const conv = proj4('EPSG:4326', def);
  const aUtm = (lng: number, lat: number) => conv.forward([lng, lat]) as [number, number];

  // El perímetro y no las esquinas: un rectángulo en grados se curva en UTM.
  let mnE = Infinity, mnN = Infinity, mxE = -Infinity, mxN = -Infinity;
  for (let i = 0; i <= 16; i++) {
    const lng = w + (i / 16) * (e - w), lat = s + (i / 16) * (n - s);
    for (const [E, N] of [aUtm(w, lat), aUtm(e, lat), aUtm(lng, s), aUtm(lng, n)]) {
      mnE = Math.min(mnE, E); mxE = Math.max(mxE, E);
      mnN = Math.min(mnN, N); mxN = Math.max(mxN, N);
    }
  }

  const quiere = reduccionPara(Math.min((mxE - mnE) / (cols - 1), (mxN - mnN) / (rows - 1)));
  const nivel = Math.min(Math.log2(quiere), await tiff.getImageCount() - 1);
  const imagen = nivel > 0 ? await tiff.getImage(nivel) : entera;
  const [oE, oN] = entera.getOrigin() as [number, number];
  const W = imagen.getWidth(), H = imagen.getHeight();
  const paso = PASO_GEM15 * entera.getWidth() / W;

  const x0 = Math.max(0, Math.floor((mnE - oE) / paso) - 1), x1 = Math.min(W, Math.ceil((mxE - oE) / paso) + 1);
  const y0 = Math.max(0, Math.floor((oN - mxN) / paso) - 1), y1 = Math.min(H, Math.ceil((oN - mnN) / paso) + 1);
  if (x1 - x0 < 2 || y1 - y0 < 2) return null;
  if (x1 - x0 > MAX_LADO || y1 - y0 > MAX_LADO) return null;

  const leido = await imagen.readRasters({ window: [x0, y0, x1, y1], interleave: true, signal: corte });
  return {
    aUtm, paso, ancho: x1 - x0, alto: y1 - y0,
    e0: oE + (x0 + 0.5) * paso, n0: oN - (y0 + 0.5) * paso,
    z: Float32Array.from(leido as unknown as ArrayLike<number>),
  };
}

/**
 * La grilla del predio, o `null` si acá no corresponde.
 *
 * Tira cuando el depósito no contestó: eso es un mal minuto y no tiene que
 * quedar guardado treinta días.
 *
 * Un solo nodo sin cota alcanza para no usarlo. GEM-15 deja en blanco los espejos
 * de agua con 9 m de orilla, y el arroyo que llega a un hueco se corta ahí: aguas
 * abajo del tajamar la cuenca sale de menos y nada lo avisa. Y no se completa con
 * GLO-30: uno mide el suelo y el otro la copa, y la costura sería un escalón que
 * el agua dibujaría.
 */
export async function grillaGem15(bbox: BBox, cols: number, rows: number): Promise<GrillaProveedor | null> {
  const [w, s, e, n] = bbox;
  if (cols < 2 || rows < 2 || s < LAT_MIN || n > LAT_MAX) return null;
  const urls = new Set<string>();
  for (let la = Math.floor(s); la <= Math.floor(n); la++) {
    for (let lo = Math.floor(w); lo <= Math.floor(e); lo++) urls.add(urlGem15(la, lo));
  }
  if (urls.size > MAX_CELDAS) return null;

  const corte = AbortSignal.timeout(TIEMPO_MS);
  const ventanas = (await Promise.all([...urls].map(u => abrirCelda(u, bbox, cols, rows, corte))))
    .filter((v): v is Ventana => v != null);
  if (ventanas.length === 0) return null;

  const elev = new Float32Array(rows * cols).fill(NaN);
  let conDato = 0;
  for (let r = 0; r < rows; r++) {
    const lat = s + (r / (rows - 1)) * (n - s);
    for (let c = 0; c < cols; c++) {
      const lng = w + (c / (cols - 1)) * (e - w);
      for (const v of ventanas) {
        const [E, N] = v.aUtm(lng, lat);
        const z = leerBilineal(v.z, v.ancho, v.alto, (E - v.e0) / v.paso, (v.n0 - N) / v.paso);
        if (Number.isFinite(z)) { elev[r * cols + c] = z; conDato++; break; }
      }
    }
  }
  if (conDato < rows * cols) return null;
  return { elev, pasoFuenteM: PASO_GEM15, muestreo: 'bilineal' };
}

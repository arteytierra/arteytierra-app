/**
 * Grilla densa de elevación GLO-30 leída server-side de los COGs de Copernicus.
 *
 * Lee la VENTANA de píxeles que cubre el bbox (una por tile 1°×1°) y muestrea
 * con bilineal a la grilla pedida. NO se usa `readRasters({bbox})` porque
 * interpreta mal la ventana geográfica y devuelve otra subzona (verificado
 * 06/08/2026). La lectura por ventana de píxeles sí coincide con las cotas
 * puntuales. Fila 0 = sur (latMin), igual que `GrillaElevacion` del cliente.
 */
import { fromUrl } from 'geotiff';
import type { BBox, FuenteDEM, GrillaProveedor } from './tipos';
import type { MuestreoDEM } from './muestreo';
import { tileUrl, validaCota, puntosGlo30 } from './glo30';
import { fuentesNacionalesGrilla, type FuenteNacional } from './router';
import { grillaUsgs3dep } from './proveedores/usgs3dep';
import { grillaIgnFr } from './proveedores/ignfr';
import { grillaIgnEs } from './proveedores/ignes';
import { grillaHrdemCa } from './proveedores/hrdemca';
import { grillaAhnNl } from './proveedores/ahnnl';
import { grillaSwisstopo } from './proveedores/swisstopo';
import { grillaIdeUy } from './proveedores/ideuy';
import { grillaGem15 } from './proveedores/gem15';

const MAX_LADO = 2000;   // lado máx. de la ventana nativa por tile; si excede → muestreo por nodo

export interface GrillaDEM {
  rows: number; cols: number;
  bbox: BBox;              // [oeste, sur, este, norte]
  elev: Float32Array;      // row-major, fila 0 = sur; NaN = sin dato
  fuente: FuenteDEM;
  /**
   * Quién interpoló. Importa tanto como la fuente: el mismo GLO-30 leído por la
   * ventana del COG sirve para calcular flujo y pedido por nodo no, y hasta el
   * 25/10/2026 las dos cosas salían de acá indistinguibles. Ver `muestreo.ts`.
   */
  muestreo: MuestreoDEM;
  /**
   * Paso del ráster que se leyó, en metros, cuando la fuente tiene más de uno.
   * Ausente = el del catálogo por fuente (`PASO_RELIEVE`). Hoy sólo lo manda
   * swisstopo, que publica 0,5 m y 2 m del mismo km². Ver `tipos.ts`.
   */
  pasoFuenteM?: number;
  /**
   * Hay un modelo mejor para este lugar —el nacional o GEM-15— y no contestó, así
   * que esto es el respaldo y no la fuente que corresponde. No cambia ningún número;
   * cambia cuánto tiempo vale la pena guardarlo. Ver `/api/dem`.
   */
  deRespaldo?: boolean;
}

interface Ventana {
  minX: number; maxX: number; minY: number; maxY: number; W: number; H: number;
  x0: number; y0: number; ww: number; hh: number;
  band: ArrayLike<number>; noData: number | null;
}

async function abrirVentana(latTile: number, lonTile: number, bbox: BBox): Promise<Ventana | null> {
  const [w, s, e, n] = bbox;
  const tiff  = await fromUrl(tileUrl(latTile + 0.5, lonTile + 0.5));
  const image = await tiff.getImage();
  const [minX, minY, maxX, maxY] = image.getBoundingBox() as [number, number, number, number];
  const W = image.getWidth(), H = image.getHeight();
  const noData = image.getGDALNoData();

  // Intersección bbox ∩ tile
  const iw = Math.max(w, minX), ie = Math.min(e, maxX);
  const is = Math.max(s, minY), inn = Math.min(n, maxY);
  if (!(ie > iw && inn > is)) return null;

  const toPx = (lng: number) => ((lng - minX) / (maxX - minX)) * W;
  const toPy = (lat: number) => ((maxY - lat) / (maxY - minY)) * H;
  const x0 = Math.max(0, Math.floor(toPx(iw)));
  const y0 = Math.max(0, Math.floor(toPy(inn)));   // inn = norte → py menor
  const x1 = Math.min(W, Math.ceil(toPx(ie)) + 1);
  const y1 = Math.min(H, Math.ceil(toPy(is)) + 1);
  const ww = x1 - x0, hh = y1 - y0;
  if (ww <= 0 || hh <= 0 || ww > MAX_LADO || hh > MAX_LADO) return null;

  const rasters = await image.readRasters({ window: [x0, y0, x1, y1] });
  const band = (rasters as unknown as ArrayLike<number>[])[0]!;
  return { minX, maxX, minY, maxY, W, H, x0, y0, ww, hh, band, noData };
}

function muestrear(v: Ventana, lat: number, lng: number): number {
  if (lng < v.minX || lng > v.maxX || lat < v.minY || lat > v.maxY) return NaN;
  const gx = ((lng - v.minX) / (v.maxX - v.minX)) * v.W - v.x0;
  const gy = ((v.maxY - lat) / (v.maxY - v.minY)) * v.H - v.y0;
  const px = Math.max(0, Math.min(v.ww - 2, Math.floor(gx)));
  const py = Math.max(0, Math.min(v.hh - 2, Math.floor(gy)));
  const fx = gx - px, fy = gy - py;
  const g = (xx: number, yy: number) => validaCota(v.band[yy * v.ww + xx]!, v.noData);
  const e00 = g(px, py), e10 = g(px + 1, py), e01 = g(px, py + 1), e11 = g(px + 1, py + 1);
  if (e00 == null || e10 == null || e01 == null || e11 == null) {
    return e00 ?? e10 ?? e01 ?? e11 ?? NaN;
  }
  const a = e00 + (e10 - e00) * fx;
  const b = e01 + (e11 - e01) * fx;
  return a + (b - a) * fy;
}

/**
 * Una pasada por la ventana de píxeles del COG. Devuelve null si no se pudo:
 * quien llama decide si reintenta o degrada.
 */
async function porVentana(bbox: BBox, cols: number, rows: number): Promise<Float32Array | null> {
  const [w, s, e, n] = bbox;
  const elev = new Float32Array(rows * cols).fill(NaN);

  const ventanas: Ventana[] = [];
  for (let la = Math.floor(s); la <= Math.floor(n); la++) {
    for (let lo = Math.floor(w); lo <= Math.floor(e); lo++) {
      const v = await abrirVentana(la, lo, bbox);
      if (v) ventanas.push(v);
    }
  }
  if (ventanas.length === 0) return null;

  let ok = 0;
  for (let r = 0; r < rows; r++) {
    const lat = s + (r / (rows - 1)) * (n - s);
    for (let c = 0; c < cols; c++) {
      const lng = w + (c / (cols - 1)) * (e - w);
      for (const v of ventanas) {
        const val = muestrear(v, lat, lng);
        if (Number.isFinite(val)) { elev[r * cols + c] = val; ok++; break; }
      }
    }
  }
  return ok >= rows * cols * 0.2 ? elev : null;
}

/**
 * Cuántas veces se intenta la ventana COG antes de degradar a muestreo por
 * nodo.
 *
 * Dos, y no una, porque el fallo que se midió fue un TIMEOUT y no una
 * indisponibilidad: ese día `fromUrl` tardó 20 s y `readRasters` 120 s contra
 * eu-central-1, y el intento siguiente —el de la corrida de al lado— funcionó
 * en 86 s. Degradar al primer tropiezo cambia un camino lento por uno que
 * destruye la hidrología, y además NO es más rápido: el respaldo por nodo
 * tarda 466 s, cinco veces más que reintentar.
 */
const INTENTOS_VENTANA = 2;

export async function grillaGlo30(bbox: BBox, cols: number, rows: number): Promise<GrillaDEM | null> {
  if (cols < 2 || rows < 2) return null;
  const [w, s, e, n] = bbox;

  for (let intento = 0; intento < INTENTOS_VENTANA; intento++) {
    try {
      const elev = await porVentana(bbox, cols, rows);
      if (elev) return { rows, cols, bbox, elev, fuente: 'glo30', muestreo: 'bilineal' };
    } catch { /* se reintenta y, si no, se degrada */ }
  }

  // Respaldo: muestreo por nodo (maneja bbox multi-tile grande y fallos de
  // ventana). Devuelve el píxel más cercano, así que a un paso más fino que la
  // fuente sale escalonado y el D8 no encuentra por dónde baja el agua. Sigue
  // valiendo la pena —un relieve escalonado dibuja curvas de nivel y una vista
  // 3D perfectamente buenas— pero viaja ETIQUETADO, que es lo que faltaba.
  const elev = new Float32Array(rows * cols).fill(NaN);
  const nodes: Array<{ lat: number; lng: number }> = [];
  for (let r = 0; r < rows; r++) {
    const lat = s + (r / (rows - 1)) * (n - s);
    for (let c = 0; c < cols; c++) nodes.push({ lat, lng: w + (c / (cols - 1)) * (e - w) });
  }
  const vals = await puntosGlo30(nodes);
  let ok = 0;
  for (let i = 0; i < vals.length; i++) { const v = vals[i]; if (v != null) { elev[i] = v; ok++; } }
  return ok >= rows * cols * 0.2
    ? { rows, cols, bbox, elev, fuente: 'glo30', muestreo: 'por_nodo' }
    : null;
}

/**
 * Grilla DEM ruteada: si el predio cae en un país con servicio nacional (router),
 * se usa esa fuente de mayor resolución; si falla o no hay, sigue GEM-15 (15 m, de
 * terreno) y después GLO-30 (30 m, de superficie).
 */
export async function obtenerGrillaDEM(bbox: BBox, cols: number, rows: number): Promise<GrillaDEM | null> {
  const ADAPTER: Record<
    FuenteNacional,
    (b: BBox, c: number, r: number) => Promise<Float32Array | GrillaProveedor | null>
  > = {
    usgs3dep: grillaUsgs3dep,
    ignfr:    grillaIgnFr,
    ignes:    grillaIgnEs,
    hrdemca:   grillaHrdemCa,
    ahnnl:     grillaAhnNl,
    swisstopo: grillaSwisstopo,
    ideuy:     grillaIdeUy,
  };
  // Prueba cada fuente nacional que cubre el predio (maneja solapes de frontera);
  // la primera con dato gana. Si ninguna responde, las globales.
  let sinRespuesta = false;
  for (const fuente of fuentesNacionalesGrilla(bbox)) {
    // `null` es «acá no corresponde» y una excepción es «no contestó». Hoy sólo
    // `ideuy` y `gem15` distinguen los dos casos; el resto se traga la falla y da `null`.
    let r: Float32Array | GrillaProveedor | null;
    try { r = await ADAPTER[fuente](bbox, cols, rows); }
    catch { sinRespuesta = true; continue; }
    // Un proveedor con paso fijo devuelve la grilla pelada; swisstopo devuelve
    // también con qué paso la leyó, porque lo elige según el predio.
    const elev = r instanceof Float32Array ? r : r?.elev ?? null;
    const pasoFuenteM = r instanceof Float32Array ? undefined : r?.pasoFuenteM;
    const muestreo = r instanceof Float32Array ? undefined : r?.muestreo;
    // `'servicio'` y no `'bilineal'`, salvo que el proveedor diga otra cosa: el
    // remuestreo lo hace el de enfrente y el método no siempre se declara. 3DEP
    // lo pide explícito (`RSP_BilinearInterpolation`), los WCS de España, Canadá
    // y Países Bajos usan el de su servidor, y el IGN francés devuelve una cota
    // por punto igual que el respaldo de GLO-30. Ponerles a todos la etiqueta
    // buena sería afirmar algo que este repo no verificó; la medición de
    // `diagnosticarMuestreo` sí los cubre, porque mira el dato.
    if (elev) return { rows, cols, bbox, elev, fuente, muestreo: muestreo ?? 'servicio', pasoFuenteM };
  }
  try {
    const g = await grillaGem15(bbox, cols, rows);
    if (g) {
      return {
        rows, cols, bbox, elev: g.elev, fuente: 'gem15', muestreo: g.muestreo ?? 'servicio', pasoFuenteM: g.pasoFuenteM,
        ...(sinRespuesta ? { deRespaldo: true } : {}),
      };
    }
  } catch { sinRespuesta = true; }
  const global = await grillaGlo30(bbox, cols, rows);
  return global && sinRespuesta ? { ...global, deRespaldo: true } : global;
}

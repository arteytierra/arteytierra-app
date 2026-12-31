/**
 * Un GeoTIFF como imagen de fondo: la ortofoto de un vuelo, una carta escaneada.
 *
 * La imagen se redibuja derecha antes de ponerla en el mapa. Leaflet sólo sabe
 * estirar una imagen entre dos esquinas, y la de un archivo en UTM o en POSGAR
 * está girada: pegada tal cual queda corrida hasta 18 m por kilómetro (la cuenta
 * está en `geotiffUbicacion.ts`).
 *
 * El que carga el relieve es otro: `demImport.ts`.
 */
import { fromBlob } from 'geotiff';
import { reduccionQueAlcanza, ubicarGeoTIFF, type UbicacionTIFF } from './geotiffUbicacion';

export interface GeoTIFFOverlay {
  url:    string;                          // dataURL PNG
  sw:     { lat: number; lng: number };
  ne:     { lat: number; lng: number };
  ancho:  number;                          // px originales
  alto:   number;
  epsg:   number | null;
  bandas: number;
}

/** Lado mayor de la imagen que va al mapa, en píxeles. */
const LADO_MAX = 1024;

const RAD = Math.PI / 180;
const mercator = (lat: number) => Math.log(Math.tan(Math.PI / 4 + lat * RAD / 2));
const latDeMercator = (y: number) => (2 * Math.atan(Math.exp(y)) - Math.PI / 2) / RAD;

/**
 * De una imagen leída a `ancho` × `alto`, qué píxel va en cada lugar de la que se
 * dibuja derecha. −1 donde el archivo no llega: las cuñas de las esquinas.
 *
 * La de salida es pareja en Mercator y no en latitud, porque así la estira
 * Leaflet.
 */
export function enderezar(
  u: UbicacionTIFF, ancho: number, alto: number,
): { ancho: number; alto: number; indices: Int32Array } {
  const yMin = mercator(u.latMin), yMax = mercator(u.latMax);
  const w = (u.lngMax - u.lngMin) * RAD, h = yMax - yMin;
  const lado = Math.max(ancho, alto), mayor = Math.max(w, h);
  const W = Math.max(1, Math.round(lado * w / mayor));
  const H = Math.max(1, Math.round(lado * h / mayor));

  const indices = new Int32Array(W * H).fill(-1);
  for (let f = 0; f < H; f++) {
    const lat = latDeMercator(yMax - ((f + 0.5) / H) * h);
    for (let c = 0; c < W; c++) {
      const [px, py] = u.aPixel(u.lngMin + ((c + 0.5) / W) * (u.lngMax - u.lngMin), lat);
      const x = Math.floor((px + 0.5) * ancho / u.ancho);
      const y = Math.floor((py + 0.5) * alto / u.alto);
      if (x >= 0 && x < ancho && y >= 0 && y < alto) indices[f * W + c] = y * ancho + x;
    }
  }
  return { ancho: W, alto: H, indices };
}

export async function cargarGeoTIFF(file: File): Promise<GeoTIFFOverlay> {
  const tiff = await fromBlob(file);
  const original = await tiff.getImage();
  const u = ubicarGeoTIFF(original);

  const escala = Math.min(1, LADO_MAX / Math.max(u.ancho, u.alto));
  const image = await reduccionQueAlcanza(tiff, original, u.ancho * escala);
  const ancho = Math.max(1, Math.round(u.ancho * escala));
  const alto  = Math.max(1, Math.round(u.alto * escala));
  const rasters = await image.readRasters({ width: ancho, height: alto }) as unknown as {
    length: number; [i: number]: ArrayLike<number>;
  };
  const bandas = rasters.length;
  const nodata = original.getGDALNoData();
  const vacio = (v: number) => !Number.isFinite(v) || v === nodata;

  // min/max por banda para normalizar (solo si el rango excede 0–255)
  const rango = (b: ArrayLike<number>) => {
    let mn = Infinity, mx = -Infinity;
    for (let i = 0; i < b.length; i++) { const v = b[i]!; if (vacio(v)) continue; if (v < mn) mn = v; if (v > mx) mx = v; }
    return { mn, mx };
  };
  const normal = (v: number, { mn, mx }: { mn: number; mx: number }) => (mx > mn ? ((v - mn) / (mx - mn)) * 255 : 0);

  const derecha = enderezar(u, ancho, alto);
  const canvas = document.createElement('canvas');
  canvas.width = derecha.ancho; canvas.height = derecha.alto;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(derecha.ancho, derecha.alto);
  const d = img.data;   // nace transparente: donde no hay píxel no se escribe nada

  if (bandas >= 3) {
    const R = rasters[0]!, G = rasters[1]!, B = rasters[2]!;
    const rr = rango(R), gr = rango(G), br = rango(B);
    const need = rr.mx > 255 || gr.mx > 255 || br.mx > 255;
    derecha.indices.forEach((i, destino) => {
      if (i < 0) return;
      const rv = R[i]!, gv = G[i]!, bv = B[i]!;
      if (vacio(rv) && vacio(gv) && vacio(bv)) return;
      const p = destino * 4;
      d[p]     = need ? normal(rv, rr) : rv;
      d[p + 1] = need ? normal(gv, gr) : gv;
      d[p + 2] = need ? normal(bv, br) : bv;
      d[p + 3] = 255;
    });
  } else {
    const A = rasters[0]!;
    const ar = rango(A);
    derecha.indices.forEach((i, destino) => {
      if (i < 0 || vacio(A[i]!)) return;
      const p = destino * 4;
      d[p] = d[p + 1] = d[p + 2] = Math.round(normal(A[i]!, ar));
      d[p + 3] = 255;
    });
  }
  ctx.putImageData(img, 0, 0);

  return {
    url: canvas.toDataURL('image/png'),
    sw: { lat: u.latMin, lng: u.lngMin }, ne: { lat: u.latMax, lng: u.lngMax },
    ancho: u.ancho, alto: u.alto, epsg: u.epsg, bandas,
  };
}

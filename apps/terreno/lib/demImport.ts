/**
 * El relieve propio: un GeoTIFF de una banda con cotas, sea el vuelo de un dron,
 * un relevamiento interpolado o la hoja de un modelo oficial.
 *
 * Existe porque el relieve que la app consigue sola tiene 30 m de paso en casi
 * todo el mundo, y para trazar un swale o una línea clave en un lote chico no
 * alcanza.
 *
 * ── Cómo se lee ────────────────────────────────────────────────────────────
 * Se arma la misma grilla que con cualquier otra fuente —el recuadro del predio,
 * un nodo en cada esquina— y se le busca la cota a cada nodo en el archivo. O
 * sea que se parte del terreno y no del archivo, y de ahí salen dos cosas:
 *
 * - **Queda donde va.** La posición de cada nodo se proyecta una por una
 *   (`geotiffUbicacion.ts`).
 * - **No se tira detalle.** Hasta el 31/12/2026 se achicaba el archivo entero a
 *   512 celdas de lado: de una hoja de 50 km con píxeles de 10 m quedaba un
 *   punto cada 98 m. Ahora los nodos se gastan sólo en el predio.
 *
 * Por eso mismo una grilla sirve para un predio: si los mojones cambian hay que
 * volver a leer el archivo, y para eso está `paraPredio`.
 *
 * ── Lo que no cubre ────────────────────────────────────────────────────────
 * Donde el archivo no llega quedan huecos. No se completan con el relieve
 * satelital: los dos no miden desde el mismo cero, y en la costura aparecería un
 * escalón de varios metros que no existe.
 */
import { formatearDecimales } from '@arteytierra/i18n/numeros';
import { fromBlob, type GeoTIFF, type GeoTIFFImage } from 'geotiff';
import type { Aviso } from './aviso';
import { Falla } from './falla';
import { cotaDeNodo, lecturasDeNodo, LECTURAS_MAX, type Paso } from './elevacion/remuestreo';
import { FALLAS_GEOTIFF, reduccionQueAlcanza, ubicarGeoTIFF, type UbicacionTIFF } from './geotiffUbicacion';
import {
  claveDePredio, ladoMayorM, pasoEfectivoM, recortarAlPredio, recuadroDelPredio, ventanaDe,
  type GrillaElevacion, type VentanaGrilla,
} from './grillaElevacion';

type Punto = { lat: number; lng: number };

export interface DEMImportado {
  nombre: string;
  epsg:   number | null;
  /** Tamaño del archivo, en píxeles. */
  ancho:  number;
  alto:   number;
  /** Lado del píxel del archivo, en metros. */
  pasoM:  number;
  /** El relieve del predio; el del archivo entero si todavía no hay predio. */
  grilla: GrillaElevacion;
  /** Qué parte del predio tiene cota, de 0 a 1. `null` si no hay predio. */
  cobertura: number | null;
  /** De qué predio es la grilla (`claveDePredio`). */
  clave:  string;
  /** Vuelve a leer el archivo para otro predio. Falla si no lo cubre. */
  paraPredio: (mojones: readonly Punto[]) => Promise<DEMImportado>;
}

/** Nodos en el lado mayor: los que dé el archivo, entre estos dos. */
const NODOS_MIN = 120, NODOS_MAX = 512;

/** Cuántos píxeles se tienen en memoria a la vez (8 M son 32 MB). */
const PIXELES_POR_TANDA = 8_000_000;

/**
 * Ninguna cota del planeta llega a esto. Los programas marcan el vacío con
 * -9999, -32767 o el número más grande que les entra, y no siempre lo declaran.
 */
const COTA_IMPOSIBLE_M = 9000;

/**
 * La cota de cada nodo de la ventana, con NaN donde el archivo no tiene dato.
 *
 * El archivo se recorre de a tandas de filas porque un vuelo de cien hectáreas a
 * 5 cm son cuatrocientos millones de píxeles: entero no entra en la memoria del
 * navegador. De una tanda a la otra se guardan las últimas filas, que son las
 * que necesitan los nodos que quedaron en el borde.
 */
async function leerCotas(
  tiff: GeoTIFF, original: GeoTIFFImage, u: UbicacionTIFF, v: VentanaGrilla, pixelesPorTanda: number,
): Promise<Float64Array> {
  const { rows, cols, latMin, lngMin } = v;
  const dLat = (v.latMax - latMin) / (rows - 1), dLng = (v.lngMax - lngMin) / (cols - 1);

  // Cuánto se avanza en el archivo al pasar de un nodo al siguiente. Son dos
  // vectores porque la grilla y el archivo están girados uno respecto del otro.
  const latC = latMin + dLat * (rows - 1) / 2, lngC = lngMin + dLng * (cols - 1) / 2;
  const centro = u.aPixel(lngC, latC);
  const avance = (lng: number, lat: number): Paso => {
    const [x, y] = u.aPixel(lng, lat);
    return [x - centro[0], y - centro[1]];
  };
  const este = avance(lngC + dLng, latC), norte = avance(lngC, latC + dLat);
  const pasoPx = Math.min(Math.hypot(...este), Math.hypot(...norte));

  // Del nodo se promedian a lo sumo LECTURAS_MAX píxeles por lado: una copia
  // reducida que todavía tenga esos da lo mismo y se lee mucho más rápido.
  const imagen = await reduccionQueAlcanza(tiff, original, LECTURAS_MAX * u.ancho / pasoPx);
  const ancho = imagen.getWidth(), alto = imagen.getHeight();
  const fx = ancho / u.ancho, fy = alto / u.alto;
  const lecturas = lecturasDeNodo([este[0] * fx, este[1] * fy], [norte[0] * fx, norte[1] * fy]);
  const margenX = Math.ceil(Math.max(...lecturas.dx.map(Math.abs))) + 1;
  const margenY = Math.ceil(Math.max(...lecturas.dy.map(Math.abs))) + 1;

  // Dónde cae cada nodo, y qué parte del archivo hay que leer.
  const n = rows * cols;
  const xs = new Float64Array(n), ys = new Float64Array(n);
  let xMin = Infinity, xMax = -Infinity, yMin = Infinity, yMax = -Infinity;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const [px, py] = u.aPixel(lngMin + c * dLng, latMin + r * dLat);
      const x = (px + 0.5) * fx - 0.5, y = (py + 0.5) * fy - 0.5;
      xs[r * cols + c] = x; ys[r * cols + c] = y;
      if (x < xMin) xMin = x;
      if (x > xMax) xMax = x;
      if (y < yMin) yMin = y;
      if (y > yMax) yMax = y;
    }
  }
  const x0 = Math.max(0, Math.floor(xMin) - margenX), x1 = Math.min(ancho, Math.ceil(xMax) + margenX + 1);
  const y0 = Math.max(0, Math.floor(yMin) - margenY), y1 = Math.min(alto, Math.ceil(yMax) + margenY + 1);

  const elev = new Float64Array(n).fill(NaN);
  if (!(x1 > x0) || !(y1 > y0)) return elev;

  const w = x1 - x0;
  const tira = imagen.getTileHeight();
  const filas = Math.max(tira, Math.floor(pixelesPorTanda / w / tira) * tira);
  const arrastre = 2 * margenY;
  const z = new Float32Array(w * (arrastre + filas));
  const nodata = original.getGDALNoData();

  let base = y0, cargadas = 0;   // `z` tiene las filas [base, base + cargadas)
  let resueltoHasta = -Infinity;
  for (let desde = y0; desde < y1;) {
    // Las tandas cortan donde cortan los bloques del archivo: si no, el de la
    // costura se descomprime dos veces.
    const fin = Math.min(y1, (Math.floor(desde / filas) + 1) * filas);
    const [banda] = await imagen.readRasters({ window: [x0, desde, x1, fin], samples: [0] }) as unknown as [ArrayLike<number>];
    const p = cargadas * w;
    for (let i = 0; i < banda.length; i++) {
      const cota = banda[i]!;
      z[p + i] = cota === nodata || !(Math.abs(cota) < COTA_IMPOSIBLE_M) ? NaN : cota;
    }
    cargadas += fin - desde;

    const resolverHasta = fin === y1 ? Infinity : fin - margenY;
    for (let i = 0; i < n; i++) {
      const y = ys[i]!;
      if (y >= resueltoHasta && y < resolverHasta) {
        elev[i] = cotaDeNodo(z, w, cargadas, xs[i]! - x0, y - base, lecturas);
      }
    }
    resueltoHasta = resolverHasta;

    const quedan = Math.min(cargadas, arrastre);
    z.copyWithin(0, (cargadas - quedan) * w, cargadas * w);
    base = fin - quedan;
    cargadas = quedan;
    desde = fin;
  }
  return elev;
}

/** Lee un GeoTIFF ya abierto para un predio. Separado de `cargarDEM` para poder probarlo. */
export async function abrirDEM(
  tiff: GeoTIFF, nombre: string, mojones: readonly Punto[], pixelesPorTanda = PIXELES_POR_TANDA,
): Promise<DEMImportado> {
  const imagen = await tiff.getImage();
  const bandas = imagen.getSamplesPerPixel();
  if (bandas > 1) {
    throw new Falla({
      clave: FALLAS_GEOTIFF.es_imagen, datos: { bandas },
      rotulos: { menu: 'Importar', item: 'GeoTIFF (dron / IGN)' },
    });
  }
  const u = ubicarGeoTIFF(imagen);

  const leerPara = async (ms: readonly Punto[]): Promise<DEMImportado> => {
    const clave = claveDePredio(ms);
    const recuadro = clave ? recuadroDelPredio(ms) : u;
    const nodos = Math.ceil(ladoMayorM(recuadro) / u.pasoM) + 1;
    const ventana = ventanaDe(recuadro, Math.min(NODOS_MAX, Math.max(NODOS_MIN, nodos)));
    const elev = await leerCotas(tiff, imagen, u, ventana, pixelesPorTanda);
    const { dentro, elev_min, elev_max, cobertura } = recortarAlPredio(elev, ventana, ms);
    if (!Number.isFinite(elev_min) || cobertura === 0) {
      throw new Falla({ clave: clave ? FALLAS_GEOTIFF.no_cubre : FALLAS_GEOTIFF.sin_cotas });
    }
    const dem: DEMImportado = {
      nombre, epsg: u.epsg, ancho: u.ancho, alto: u.alto, pasoM: u.pasoM,
      grilla: {
        ...ventana, elev, dentro, elev_min, elev_max,
        fuente: 'usuario', muestreo: 'bilineal', paso_fuente_m: u.pasoM,
      },
      cobertura, clave,
      paraPredio: async otros => (claveDePredio(otros) === clave ? dem : leerPara(otros)),
    };
    return dem;
  };
  return leerPara(mojones);
}

/** Lo que se le cuenta a quien acaba de cargar un relieve. */
export const AVISOS_DEM = {
  cargado: 'Modelo de elevación cargado: {px} px, paso ≈ {paso}, cotas {min}–{max} m{epsg}.',
  parcial: 'Cubre el {pct} % del terreno: en el resto no hay cotas, y ahí se cortan las curvas y los cálculos.',
  una_de_cada: 'Es más fino de lo que entra en un terreno de este tamaño, así que se usa una cota cada {paso}.',
  alcance: 'De acá salen las curvas, el sombreado, las escorrentías, los swales, el keyline y la represa. La cuenca, los caminos y los sitios sugeridos siguen con el relieve de la app, porque miran más allá del terreno.',
  recalcular: 'Lo que ya habías calculado no cambia solo: calculalo otra vez.',
  no_se_guarda: 'El archivo no se guarda con el proyecto: la próxima vez que lo abras, cargalo de nuevo.',
} as const;

const paso = (m: number) => (m < 1 ? `${formatearDecimales(m * 100, 0)} cm` : `${formatearDecimales(m, 1)} m`);

export function avisosDeCarga(dem: DEMImportado): Aviso[] {
  const usado = pasoEfectivoM(dem.grilla);
  return [
    {
      clave: AVISOS_DEM.cargado,
      datos: {
        px: `${dem.ancho}×${dem.alto}`,
        paso: paso(dem.pasoM),
        min: formatearDecimales(dem.grilla.elev_min, 1),
        max: formatearDecimales(dem.grilla.elev_max, 1),
        epsg: dem.epsg ? ` (EPSG ${dem.epsg})` : '',
      },
    },
    ...(dem.cobertura !== null && dem.cobertura < 0.99
      ? [{ clave: AVISOS_DEM.parcial, datos: { pct: Math.max(1, Math.floor(dem.cobertura * 100)) } }] : []),
    ...(usado > dem.pasoM * 1.5 ? [{ clave: AVISOS_DEM.una_de_cada, datos: { paso: paso(usado) } }] : []),
    { clave: AVISOS_DEM.alcance },
    { clave: AVISOS_DEM.recalcular },
    { clave: AVISOS_DEM.no_se_guarda },
  ];
}

export async function cargarDEM(file: File, mojones: readonly Punto[]): Promise<DEMImportado> {
  // `fromBlob` y no el archivo entero en memoria: sólo se leen los pedazos pedidos.
  return abrirDEM(await fromBlob(file), file.name, mojones);
}

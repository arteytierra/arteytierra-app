/**
 * Dónde cae sobre el terreno cada píxel de un GeoTIFF.
 *
 * ── Por qué existe ──────────────────────────────────────────────────────────
 * Hasta el 31/12/2026 los dos importadores —el del relieve propio y el de la
 * imagen de fondo— pasaban a WGS84 las cuatro esquinas del archivo y repartían
 * los píxeles parejo adentro de ese rectángulo, con el comentario de que en un
 * predio el error era despreciable. No lo es: un archivo en UTM o en POSGAR no
 * es un rectángulo en latitud y longitud, está girado la convergencia de
 * meridianos. Medido contra la posición verdadera de cada píxel:
 *
 *   | archivo                               | corrimiento máximo | típico |
 *   |---------------------------------------|--------------------|--------|
 *   | vuelo de 1 km, POSGAR 2007 faja 3     |            10 m    |   6 m  |
 *   | vuelo de 1 km, UTM 20 S               |            18 m    |  11 m  |
 *   | hoja de 10 km, POSGAR 2007 faja 3     |           106 m    |  61 m  |
 *   | hoja de 50 km, UTM 32 N (TINITALY)    |         1.505 m    | 807 m  |
 *
 * Así que acá se va al revés: se parte de la coordenada y se busca en qué píxel
 * cae, de a una.
 *
 * ── Medio píxel que también cuenta ─────────────────────────────────────────
 * Un GeoTIFF puede anclar su grilla en la esquina del píxel (PixelIsArea, lo
 * habitual) o en el centro (PixelIsPoint, como Copernicus y SRTM).
 * `getBoundingBox` de geotiff.js trata los dos casos igual, así que esto lee la
 * clave y no el recuadro.
 */
import type { GeoTIFF, GeoTIFFImage } from 'geotiff';
import proj4 from 'proj4';
import { Falla } from './falla';

/** Por qué no se pudo leer un GeoTIFF. */
export const FALLAS_GEOTIFF = {
  sin_proyeccion: 'El GeoTIFF no dice en qué lugar del mapa va. Exportalo georreferenciado, en WGS84 o en UTM WGS84.',
  proyeccion: 'Proyección no soportada (EPSG {epsg}). Reproyectá el GeoTIFF a WGS84 o UTM WGS84.',
  es_imagen: 'El archivo tiene {bandas} bandas: parece una imagen, no un modelo de elevación. Para calcarlo de fondo usá «{menu} → {item}».',
  sin_cotas: 'El GeoTIFF no tiene cotas válidas.',
  no_cubre: 'El archivo no cubre el terreno que marcaste. Fijate que sea el de este predio.',
} as const;

const proyeccionNoSoportada = (epsg: number | null): Falla => new Falla(epsg === null
  ? { clave: FALLAS_GEOTIFF.sin_proyeccion }
  : { clave: FALLAS_GEOTIFF.proyeccion, datos: { epsg: String(epsg) } });

// ─── Las proyecciones que se saben leer ──────────────────────────────────────

/**
 * Coordenadas geográficas en grados, que se leen como WGS84.
 *
 * Todas son geocéntricas —POSGAR, SIRGAS, ETRS89, NAD83—: contra WGS84 difieren
 * de centímetros a un par de metros, por debajo de lo que se puede marcar un
 * mojón en el mapa. Un sistema viejo como Campo Inchauspe está corrido más de
 * cien metros, y por eso no está: se rechaza y se pide reproyectar.
 */
const GEOGRAFICAS: ReadonlySet<number> = new Set([
  4326,   // WGS 84
  5340,   // POSGAR 2007
  4190,   // POSGAR 98
  4694,   // POSGAR 94
  4674,   // SIRGAS 2000
  5381,   // SIRGAS-ROU98 (Uruguay)
  5360,   // SIRGAS-Chile
  4258,   // ETRS89
  4269,   // NAD83
]);

/** Los que son UTM: del primer código al último, el huso del primero y el hemisferio. */
const UTM: ReadonlyArray<readonly [desde: number, hasta: number, huso: number, sur: boolean]> = [
  [32601, 32660, 1, false],     // WGS 84 norte
  [32701, 32760, 1, true],      // WGS 84 sur
  [31965, 31976, 11, false],    // SIRGAS 2000 norte
  [31977, 31985, 17, true],     // SIRGAS 2000 sur (Brasil)
  [5382, 5383, 21, true],       // SIRGAS-ROU98 (Uruguay)
  [5361, 5361, 19, true],       // SIRGAS-Chile
  [5362, 5362, 18, true],
  [5355, 5355, 20, true],       // MARGEN (Bolivia)
  [5356, 5356, 19, true],
  [5357, 5357, 21, true],
  [5387, 5387, 18, true],       // Peru96
  [5389, 5389, 19, true],
  [6366, 6371, 11, false],      // México ITRF2008
  [4484, 4489, 11, false],      // México ITRF92
  [25828, 25838, 28, false],    // ETRS89
  [26901, 26923, 1, false],     // NAD83
];

/** Las siete fajas de Gauss-Krüger de Argentina, por el código de la faja 1. */
const FAJAS_ARGENTINAS = [
  5343,    // POSGAR 2007
  22171,   // POSGAR 98
  22181,   // POSGAR 94
] as const;

const SUELTAS: Readonly<Record<number, string>> = {
  3857: 'EPSG:3857',
  900913: 'EPSG:3857',
  // Colombia: Origen Nacional y Bogotá.
  9377: '+proj=tmerc +lat_0=4 +lon_0=-73 +k=0.9992 +x_0=5000000 +y_0=2000000 +ellps=GRS80 +units=m +no_defs',
  3116: '+proj=tmerc +lat_0=4.59620041666667 +lon_0=-74.0775079166667 +k=1 +x_0=1000000 +y_0=1000000 +ellps=GRS80 +units=m +no_defs',
  // Portugal: PT-TM06, en el que la DGT entrega su LiDAR.
  3763: '+proj=tmerc +lat_0=39.6682583333333 +lon_0=-8.13310833333333 +k=1 +x_0=0 +y_0=0 +ellps=GRS80 +units=m +no_defs',
};

/**
 * La definición proj4 de un código EPSG, o `null` si no se sabe leer.
 *
 * Los parámetros de cada familia se leyeron en https://epsg.io/<código>.proj4 el
 * 31/12/2026, y la prueba compara el resultado contra esas cadenas. El elipsoide
 * va siempre como GRS80: contra el de WGS84 la diferencia es de una décima de
 * milímetro.
 */
export function proj4Def(epsg: number | null): string | null {
  if (epsg == null || GEOGRAFICAS.has(epsg)) return 'EPSG:4326';
  const suelta = SUELTAS[epsg];
  if (suelta) return suelta;
  for (const [desde, hasta, huso, sur] of UTM) {
    if (epsg >= desde && epsg <= hasta) {
      return `+proj=utm +zone=${huso + epsg - desde}${sur ? ' +south' : ''} +ellps=GRS80 +units=m +no_defs`;
    }
  }
  for (const primera of FAJAS_ARGENTINAS) {
    const faja = epsg - primera + 1;
    if (faja >= 1 && faja <= 7) {
      return `+proj=tmerc +lat_0=-90 +lon_0=${3 * faja - 75} +k=1 +x_0=${faja * 1_000_000 + 500_000} +y_0=0 +ellps=GRS80 +units=m +no_defs`;
    }
  }
  return null;
}

type Claves = Record<string, number | undefined>;

/** «Lo definí a mano»: el valor que usa GeoTIFF cuando no hay un código EPSG. */
const A_MANO = 32767;

/**
 * El código del sistema de coordenadas, aunque venga armado a mano.
 *
 * Las hojas del modelo nacional de Uruguay, por ejemplo, no traen código: dicen
 * «proyección 16121», que es UTM 21 sur sin decir sobre qué elipsoide. Se
 * aceptan sólo si el resto de las claves dice que es uno geocéntrico, porque el
 * mismo huso sobre un datum viejo queda corrido cien metros o más.
 */
function codigoDe(k: Claves): number | null {
  const proyectado = k.ProjectedCSTypeGeoKey;
  if (proyectado != null && proyectado !== A_MANO) return proyectado;

  const huso = k.ProjectionGeoKey ?? 0;
  const norte = huso >= 16001 && huso <= 16060, sur = huso >= 16101 && huso <= 16160;
  if (norte || sur) {
    const geografico = k.GeographicTypeGeoKey;
    const geocentrico = (geografico != null && GEOGRAFICAS.has(geografico))
      || k.GeogSemiMajorAxisGeoKey === 6_378_137
      || k.GeogEllipsoidGeoKey === 7030 || k.GeogEllipsoidGeoKey === 7019;
    return geocentrico ? (norte ? 32600 + huso - 16000 : 32700 + huso - 16100) : null;
  }
  if (proyectado === A_MANO) return null;
  const geografico = k.GeographicTypeGeoKey;
  return geografico === A_MANO ? null : geografico ?? null;
}

// ─── La grilla del archivo ───────────────────────────────────────────────────

/** De píxel a coordenada del archivo: x = a·col + b·fila + c; y = d·col + e·fila + f. */
interface Afin { a: number; b: number; c: number; d: number; e: number; f: number }

function afinDe(imagen: GeoTIFFImage): Afin | null {
  const dir = imagen.getFileDirectory() as {
    ModelTransformation?: ArrayLike<number>;
    ModelPixelScale?: ArrayLike<number>;
    ModelTiepoint?: ArrayLike<number>;
  };
  const t = dir.ModelTransformation;
  if (t && t.length >= 8) return { a: t[0]!, b: t[1]!, c: t[3]!, d: t[4]!, e: t[5]!, f: t[7]! };
  const s = dir.ModelPixelScale, p = dir.ModelTiepoint;
  if (!s || !p || s.length < 2 || p.length < 6) return null;
  // El punto de amarre dice qué coordenada tiene un píxel, y no siempre es el 0,0.
  return {
    a: s[0]!, b: 0, c: p[3]! - p[0]! * s[0]!,
    d: 0, e: -s[1]!, f: p[4]! + p[1]! * s[1]!,
  };
}

export interface UbicacionTIFF {
  epsg:  number | null;
  /** Tamaño del archivo, en píxeles. */
  ancho: number;
  alto:  number;
  /** Lado del píxel sobre el terreno, en metros. Si no es cuadrado, el mayor. */
  pasoM: number;
  /** Recuadro en grados que contiene al archivo entero. */
  latMin: number; latMax: number; lngMin: number; lngMax: number;
  /** [columna, fila] de una coordenada. El entero es el CENTRO del píxel. */
  aPixel: (lng: number, lat: number) => [number, number];
}

export function ubicarGeoTIFF(imagen: GeoTIFFImage): UbicacionTIFF {
  const claves = (imagen.getGeoKeys() ?? {}) as Claves;
  const epsg = codigoDe(claves);
  const def = proj4Def(epsg);
  const m = afinDe(imagen);
  if (!def) throw proyeccionNoSoportada(epsg);
  const det = m ? m.a * m.e - m.b * m.d : 0;
  if (!m || !det) throw proyeccionNoSoportada(null);

  const ancho = imagen.getWidth(), alto = imagen.getHeight();
  const centrado = claves.GTRasterTypeGeoKey === 2 ? 0 : 0.5;

  const conv = def === 'EPSG:4326' ? null : proj4(def);
  const aGrados = (col: number, fila: number): [number, number] => {
    const x = m.a * (col + centrado) + m.b * (fila + centrado) + m.c;
    const y = m.d * (col + centrado) + m.e * (fila + centrado) + m.f;
    return conv ? conv.inverse([x, y]) as [number, number] : [x, y];
  };
  const aPixel = (lng: number, lat: number): [number, number] => {
    const [x, y] = conv ? conv.forward([lng, lat]) as [number, number] : [lng, lat];
    const dx = x - m.c, dy = y - m.f;
    return [(m.e * dx - m.b * dy) / det - centrado, (m.a * dy - m.d * dx) / det - centrado];
  };

  // El recuadro sale del borde y no de las cuatro esquinas: los lados de un
  // archivo proyectado son curvos en latitud y longitud.
  let latMin = Infinity, latMax = -Infinity, lngMin = Infinity, lngMax = -Infinity;
  const PASOS = 16;
  for (let i = 0; i <= PASOS; i++) {
    const c = (i / PASOS) * ancho - 0.5, f = (i / PASOS) * alto - 0.5;
    for (const [lng, lat] of [aGrados(c, -0.5), aGrados(c, alto - 0.5), aGrados(-0.5, f), aGrados(ancho - 0.5, f)]) {
      latMin = Math.min(latMin, lat); latMax = Math.max(latMax, lat);
      lngMin = Math.min(lngMin, lng); lngMax = Math.max(lngMax, lng);
    }
  }
  // Un archivo sin proyección declarada se lee como grados. Si los números no
  // entran en un globo, son metros de vaya a saber qué sistema.
  if (!(latMin >= -90.001 && latMax <= 90.001 && lngMin >= -180.001 && lngMax <= 180.001)) {
    throw proyeccionNoSoportada(null);
  }

  const cc = (ancho - 1) / 2, cf = (alto - 1) / 2;
  const [lng0, lat0] = aGrados(cc, cf);
  const metros = ([lng, lat]: [number, number]) => Math.hypot(
    (lng - lng0) * 111_320 * Math.cos(lat0 * Math.PI / 180), (lat - lat0) * 111_320);
  const pasoM = Math.max(metros(aGrados(cc + 1, cf)), metros(aGrados(cc, cf + 1)));

  return { epsg, ancho, alto, pasoM, latMin, latMax, lngMin, lngMax, aPixel };
}

/**
 * La copia reducida más chica que todavía tiene `anchoMinimo` píxeles de ancho,
 * o la imagen entera si no hay ninguna.
 *
 * Los programas de vuelo guardan adentro del mismo archivo la imagen a la mitad,
 * a la cuarta parte y así. Leer la que alcanza evita descomprimir cientos de
 * millones de píxeles para quedarse con uno de cada cien.
 */
export async function reduccionQueAlcanza(
  tiff: GeoTIFF, imagen: GeoTIFFImage, anchoMinimo: number,
): Promise<GeoTIFFImage> {
  let elegida = imagen;
  const cuantas = await tiff.getImageCount();
  for (let i = 1; i < cuantas; i++) {
    const otra = await tiff.getImage(i);
    const { NewSubfileType: tipo = 0 } = otra.getFileDirectory() as { NewSubfileType?: number };
    // El bit 1 dice que es una reducción; el 4, que es una máscara de transparencia.
    if ((tipo & 1) === 0 || (tipo & 4) !== 0) continue;
    if (otra.getWidth() >= anchoMinimo && otra.getWidth() < elegida.getWidth()) elegida = otra;
  }
  return elegida;
}

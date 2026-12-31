/**
 * Uruguay — Modelo Digital de Terreno de cobertura nacional (IDE Uruguay), 2,5 m.
 *
 * ── Qué es ─────────────────────────────────────────────────────────────────
 * 6.597 hojas de unos 5 × 5 km sobre los ~176.000 km² del país. Según los
 * metadatos que acompañan a cada hoja es un modelo «hidrológicamente
 * consistente»: sale de correlacionar pares de fotos aéreas de 32 cm y después
 * se editó a mano, con líneas de quiebre y la hidrografía restituida. Las cotas
 * son ortométricas sobre EGM2008, el mismo geoide que GLO-30. Exactitud
 * publicada: 1,5 m vertical y 1,0 m horizontal, las dos al 95 % de confianza.
 *
 * **No es LiDAR**, y el propio metadato declara la consecuencia: donde hay monte
 * de más de 10 ha el suelo no se ve en las fotos y la cota está ESTIMADA. En un
 * país con forestación extensa eso no es una nota al pie, y por eso está dicho
 * también en la guía (`TERRITORIO_DEM`).
 *
 * ── Licencia ───────────────────────────────────────────────────────────────
 * «Licencia de Datos Abiertos – Uruguay», versión 0.1; la titular es AGESIC.
 * Autoriza el uso comercial y pide citar siempre al proveedor, la licencia y el
 * conjunto de datos, y mencionar qué se modificó. Eso es lo que dice el renglón
 * de `ATRIBUCION` y `CREDITO_RELIEVE`: no se acorta. La trazabilidad completa
 * está en `_research/fuentes-suelo-clima/sudamerica/uruguay-ideuy-mdt.md`.
 *
 * ── Cómo se lee, y por qué no con `readRasters` ────────────────────────────
 * 1. El WFS de grillas de la IDE dice qué hojas tocan el predio (~0,2 s). Con el
 *    nombre y la remesa la dirección del archivo es fija.
 * 2. Los GeoTIFF vienen sin comprimir y con una fila por tira, una detrás de la
 *    otra. O sea que la posición de cada fila se calcula, y se le puede pedir al
 *    servidor exactamente las que hacen falta en uno o dos pedidos por hoja.
 *    `readRasters` arma lo mismo con bloques de 64 KB y cientos de tiras en
 *    vuelo: medido el 31/12/2026 tardaba 10 s para 2,5 km de lado y en el cruce
 *    de cuatro hojas se caía adentro de la biblioteca.
 * 3. Si el nodo es más grueso que dos píxeles se leen filas salteadas: para una
 *    grilla cada 12 m, bajar las filas de 2,5 m son los mismos números con
 *    cuatro veces la descarga.
 *
 * Verificado el 31/12/2026: el máximo leído en el Cerro Catedral, el punto más
 * alto del país, es 513,1 m contra 513,66 publicados; y en los cruces de hojas
 * la diferencia media entre vecinas es de un milímetro, incluso donde cambian
 * la remesa o el huso.
 */
import { fromUrl } from 'geotiff';
import proj4 from 'proj4';
import type { BBox, GrillaProveedor } from '../tipos';

/**
 * El punto de acceso que declara el GetCapabilities del servicio «Grillas» de
 * https://www.gub.uy/infraestructura-datos-espaciales/geoservicios-ide-uruguay.
 */
const WFS = 'https://mapas.ide.uy/geoserver-raster/ortofotos/wfs';
const DESCARGAS = 'https://visualizador.ide.uy/descargas/datos';

/** Lado del píxel, en metros. Es el mismo en las 6.597 hojas. */
export const PASO_IDEUY = 2.5;

/** Un predio que toca más hojas que esto (unos 20 km de lado) va con GLO-30. */
const MAX_HOJAS = 16;
/** Cuántas hojas se leen a la vez: es un servidor público, no un CDN. */
const HOJAS_A_LA_VEZ = 4;
/** Tramos por pedido. El servidor deja de atenderlos entre 200 y 400. */
const MAX_TRAMOS = 150;
/** Red de seguridad de descarga, sumando todas las hojas. */
const MAX_BYTES = 24 * 1024 * 1024;
/**
 * Tiempo total. Deja margen para que GLO-30 conteste después: el navegador
 * espera 45 s y la ruta tiene 60.
 */
const TIEMPO_MS = 25_000;

/** Por debajo de esto es el «sin dato» del archivo (−32767), no una cota. */
const COTA_MINIMA = -1000;

const FLOTANTE = 4;   // bytes por píxel

export interface HojaIdeuy { nombre: string; remesa: string }

/**
 * La dirección del GeoTIFF de una hoja, o `null` si el nombre no tiene la forma
 * del catálogo. Se valida porque sale de la respuesta de un servicio y termina
 * adentro de una URL. Comprobado el 31/12/2026 con 48 hojas de las 12 remesas.
 */
export function urlHoja({ nombre, remesa }: HojaIdeuy): string | null {
  if (!/^[A-Z]\d{2}[A-D][1-6]$/.test(nombre) || !/^\d{2}$/.test(remesa)) return null;
  return `${DESCARGAS}/CN_Remesa_${remesa}/01_MDT/02_MDT_GeoTIFF_Resolucion_250cm/`
    + `${nombre}_MDT_Remesa_${remesa}.tif`;
}

/** Cada cuántos píxeles se lee, según el paso (m) de la grilla que se pide. */
export function saltoDePixeles(pasoNodoM: number): number {
  return Number.isFinite(pasoNodoM) ? Math.max(1, Math.floor(pasoNodoM / PASO_IDEUY)) : 1;
}

// ─── Los pedazos de una respuesta parcial ────────────────────────────────────

export interface Tramo { desde: number; bytes: Uint8Array }

/**
 * Los tramos que trae un 206, sea uno solo o `multipart/byteranges`.
 *
 * Cada parte se avanza por el largo que declara su `Content-Range` y no buscando
 * el separador: adentro van números de punto flotante, y nada impide que cuatro
 * cotas seguidas formen por casualidad los bytes de un separador.
 */
export function tramosDe206(
  cuerpo: Uint8Array, tipo: string | null, rango: string | null,
): Tramo[] {
  const unico = /^bytes (\d+)-\d+\//.exec(rango ?? '');
  if (unico) return [{ desde: Number(unico[1]), bytes: cuerpo }];
  if (!/^multipart\/byteranges/i.test(tipo ?? '')) return [];

  const tramos: Tramo[] = [];
  const texto = new TextDecoder('latin1');
  let p = 0;
  while (p < cuerpo.length) {
    let fin = p;   // dónde terminan los encabezados de esta parte (CR LF CR LF)
    while (fin + 3 < cuerpo.length && !(
      cuerpo[fin] === 13 && cuerpo[fin + 1] === 10
      && cuerpo[fin + 2] === 13 && cuerpo[fin + 3] === 10
    )) fin++;
    const cabeza = /content-range:\s*bytes\s+(\d+)-(\d+)\//i.exec(texto.decode(cuerpo.subarray(p, fin)));
    if (!cabeza) break;   // el cierre del multipart, o algo que no se entiende
    const desde = Number(cabeza[1]);
    const inicio = fin + 4, largo = Number(cabeza[2]) - desde + 1;
    if (inicio + largo > cuerpo.length) break;   // la conexión se cortó acá
    tramos.push({ desde, bytes: cuerpo.subarray(inicio, inicio + largo) });
    p = inicio + largo;
  }
  return tramos;
}

/**
 * Baja las filas pedidas y las devuelve una detrás de la otra.
 *
 * Tira si falta alguna: media hoja leída es un agujero en el relieve del predio,
 * y es preferible que el predio entero salga de GLO-30.
 */
async function leerFilas(
  url: string, base: number, anchoPx: number, filas: number[], corte: AbortSignal,
): Promise<Float32Array> {
  const largo = anchoPx * FLOTANTE;
  const salida = new Float32Array(filas.length * anchoPx);
  const destino = new Uint8Array(salida.buffer);
  const seguidas = filas.length < 2 || filas[1]! - filas[0]! === 1;

  for (let i = 0; i < filas.length;) {
    const j = seguidas ? filas.length : Math.min(filas.length, i + MAX_TRAMOS);
    const lote = filas.slice(i, j);
    const rangos = seguidas
      ? [`${base + lote[0]! * largo}-${base + (lote[lote.length - 1]! + 1) * largo - 1}`]
      : lote.map(f => `${base + f * largo}-${base + (f + 1) * largo - 1}`);

    const r = await fetch(url, {
      headers: { Range: `bytes=${rangos.join(',')}` }, cache: 'no-store', signal: corte,
    });
    // Un 200 es el archivo entero (20 MB): el servidor no atendió los tramos.
    if (r.status !== 206) {
      await r.body?.cancel();
      throw new Error(`IDE Uruguay contestó ${r.status}`);
    }
    const tramos = tramosDe206(
      new Uint8Array(await r.arrayBuffer()), r.headers.get('content-type'), r.headers.get('content-range'),
    );
    lote.forEach((f, k) => {
      const desde = base + f * largo;
      const t = tramos.find(x => x.desde <= desde && desde + largo <= x.desde + x.bytes.length);
      if (!t) throw new Error('IDE Uruguay: faltan filas en la respuesta');
      destino.set(t.bytes.subarray(desde - t.desde, desde - t.desde + largo), (i + k) * largo);
    });
    i = j;
  }
  return salida;
}

// ─── Una hoja ────────────────────────────────────────────────────────────────

/** Lo que se leyó de una hoja: filas enteras, cada `salto` píxeles. */
export interface VentanaIdeuy {
  /** Huso UTM sur de la hoja: 21 en casi todo el país, 22 al este de 54° O. */
  huso: number;
  /** Este y norte del CENTRO del píxel (0,0), en metros. */
  e0: number; n0: number;
  /** Ancho de la hoja en píxeles. */
  ancho: number;
  /** Primera fila leída y cada cuántas. */
  y0: number; salto: number;
  datos: Float32Array;   // (filas leídas) × ancho; fila 0 = norte
}

/**
 * Cota en un punto UTM, bilineal entre las cuatro muestras que lo rodean, o NaN
 * si alguna falta. No se completa con las que haya: las hojas se pisan unos
 * 100 m, así que donde a una le falta un vecino la de al lado los tiene todos.
 */
export function cotaEnVentana(v: VentanaIdeuy, este: number, norte: number): number {
  const x = (este - v.e0) / PASO_IDEUY / v.salto;
  const y = ((v.n0 - norte) / PASO_IDEUY - v.y0) / v.salto;
  const cx = Math.floor(x), cy = Math.floor(y);
  const filas = v.datos.length / v.ancho;
  if (cx < 0 || cy < 0 || (cx + 1) * v.salto >= v.ancho || cy + 1 >= filas) return NaN;
  const cota = (c: number, f: number) => {
    const z = v.datos[f * v.ancho + c * v.salto]!;
    return z > COTA_MINIMA ? z : NaN;
  };
  const fx = x - cx, fy = y - cy;
  const norteZ = cota(cx, cy) * (1 - fx) + cota(cx + 1, cy) * fx;
  const surZ   = cota(cx, cy + 1) * (1 - fx) + cota(cx + 1, cy + 1) * fx;
  return norteZ * (1 - fy) + surZ * fy;
}

type AUtm = (lng: number, lat: number) => [number, number];

/**
 * WGS84 → UTM sur. Las hojas están en SIRGAS-ROU98 (EPSG 5382 y 5383), que usa
 * el elipsoide GRS80 y difiere de WGS84 en decímetros: nada, contra un píxel de
 * 2,5 m.
 */
export function aUtmSur(huso: number): AUtm {
  const p = proj4('EPSG:4326', `+proj=utm +zone=${huso} +south +datum=WGS84 +units=m +no_defs`);
  return (lng, lat) => p.forward([lng, lat]) as [number, number];
}

/**
 * Envolvente UTM del predio, recorriendo el perímetro: un rectángulo en grados
 * no es un rectángulo en UTM y los lados se curvan un poco hacia afuera.
 */
function envolvente([w, s, e, n]: BBox, aUtm: AUtm): BBox {
  const PASOS = 16;
  let mnE = Infinity, mnN = Infinity, mxE = -Infinity, mxN = -Infinity;
  for (let i = 0; i <= PASOS; i++) {
    const t = i / PASOS, lng = w + t * (e - w), lat = s + t * (n - s);
    for (const [E, N] of [aUtm(w, lat), aUtm(e, lat), aUtm(lng, s), aUtm(lng, n)]) {
      mnE = Math.min(mnE, E); mxE = Math.max(mxE, E);
      mnN = Math.min(mnN, N); mxN = Math.max(mxN, N);
    }
  }
  return [mnE, mnN, mxE, mxN];
}

/** El huso que declara el GeoTIFF: 16100 + huso en `ProjectionGeoKey` (UTM sur). */
function husoDe(claves: Record<string, unknown>): number | null {
  const proy = Number(claves.ProjectionGeoKey) - 16100;
  return proy === 21 || proy === 22 ? proy : null;
}

interface HojaAbierta {
  url: string; huso: number; e0: number; n0: number;
  ancho: number; alto: number;
  /** Byte donde empieza la fila 0. */
  base: number;
}

/**
 * Lee el encabezado de una hoja y verifica que siga siendo lo que se midió. Si
 * algún día las republican comprimidas o en mosaicos, la posición de cada fila
 * deja de poder calcularse y lo que se leería es ruido con forma de número: acá
 * se corta y el predio cae a GLO-30.
 */
async function abrirHoja(url: string, corte: AbortSignal): Promise<HojaAbierta> {
  const imagen = await (await fromUrl(url, {}, corte)).getImage();
  const d = imagen.getFileDirectory() as Record<string, unknown>;
  const claves = (imagen.getGeoKeys() ?? {}) as Record<string, unknown>;
  const ancho = imagen.getWidth(), alto = imagen.getHeight();
  const [resX, resY] = imagen.getResolution() as [number, number];
  const [oE, oN] = imagen.getOrigin() as [number, number];
  const tiras = Array.from(d.StripOffsets as ArrayLike<number> ?? []);
  const huso = husoDe(claves);

  const esperada = huso != null
    && Number(d.Compression ?? 1) === 1
    && imagen.getSamplesPerPixel() === 1
    && imagen.getBitsPerSample() === 32
    && imagen.getSampleFormat() === 3
    && (imagen as unknown as { littleEndian: boolean }).littleEndian
    && Math.abs(resX - PASO_IDEUY) < 1e-6 && Math.abs(resY + PASO_IDEUY) < 1e-6
    && tiras.length > 0
    && tiras.every((o, i) => o === tiras[0]! + i * Number(d.RowsPerStrip) * ancho * FLOTANTE);
  if (!esperada) throw new Error('IDE Uruguay: el formato de la hoja cambió');

  // Con `RasterPixelIsPoint` (2) el origen ya es el centro del píxel; con
  // `RasterPixelIsArea` es su esquina, medio píxel más al noroeste.
  const medio = Number(claves.GTRasterTypeGeoKey) === 2 ? 0 : PASO_IDEUY / 2;
  return { url, huso, e0: oE + medio, n0: oN - medio, ancho, alto, base: tiras[0]! };
}

// ─── El predio ───────────────────────────────────────────────────────────────

async function hojasQueTocan([w, s, e, n]: BBox, corte: AbortSignal): Promise<HojaIdeuy[]> {
  const q = new URLSearchParams({
    service: 'WFS', version: '2.0.0', request: 'GetFeature',
    typeNames: 'ortofotos:grilla_nacional', propertyName: 'nombre,remesa',
    outputFormat: 'application/json', count: String(MAX_HOJAS + 1),
    // Con la URN de EPSG 4326 el orden es latitud, longitud.
    bbox: `${s},${w},${n},${e},urn:ogc:def:crs:EPSG::4326`,
  });
  const r = await fetch(`${WFS}?${q}`, { cache: 'no-store', signal: corte });
  if (!r.ok) throw new Error(`IDE Uruguay: la grilla contestó ${r.status}`);
  const j = await r.json() as { features?: Array<{ properties?: Partial<HojaIdeuy> }> };
  if (!Array.isArray(j.features)) throw new Error('IDE Uruguay: la grilla no trajo hojas');
  return j.features.map(f => ({
    nombre: String(f.properties?.nombre ?? ''), remesa: String(f.properties?.remesa ?? ''),
  }));
}

/**
 * Grilla del MDT nacional sobre el bbox.
 *
 * Devuelve `null` cuando la fuente NO CORRESPONDE —fuera del país, predio
 * demasiado grande, menos de la mitad con dato— y **tira** cuando no contestó.
 * La diferencia importa río arriba: lo primero es para siempre, y lo segundo es
 * un mal minuto del servidor que no tiene que quedar guardado treinta días.
 */
export async function grillaIdeUy(
  bbox: BBox, cols: number, rows: number,
): Promise<GrillaProveedor | null> {
  if (cols < 2 || rows < 2) return null;
  const [w, s, e, n] = bbox;
  const corte = AbortSignal.timeout(TIEMPO_MS);

  const hojas = await hojasQueTocan(bbox, corte);
  if (hojas.length === 0 || hojas.length > MAX_HOJAS) return null;
  const urls = hojas.map(urlHoja);
  if (!urls.every((u): u is string => u != null)) throw new Error('IDE Uruguay: nombre de hoja inesperado');

  const conversores = new Map<number, AUtm>();
  const conversor = (huso: number): AUtm => {
    const ya = conversores.get(huso);
    if (ya) return ya;
    const nuevo = aUtmSur(huso);
    conversores.set(huso, nuevo);
    return nuevo;
  };

  const ventanas: VentanaIdeuy[] = [];
  let bytes = 0;
  for (let i = 0; i < urls.length; i += HOJAS_A_LA_VEZ) {
    const abiertas = await Promise.all(urls.slice(i, i + HOJAS_A_LA_VEZ).map(u => abrirHoja(u, corte)));
    const lecturas = abiertas.flatMap(h => {
      const [mnE, mnN, mxE, mxN] = envolvente(bbox, conversor(h.huso));
      const salto = saltoDePixeles(Math.min((mxE - mnE) / (cols - 1), (mxN - mnN) / (rows - 1)));
      // Una muestra de margen de cada lado, para que el borde tenga con qué interpolar.
      const y0 = Math.max(0, Math.floor((h.n0 - mxN) / PASO_IDEUY) - salto);
      const y1 = Math.min(h.alto - 1, Math.ceil((h.n0 - mnN) / PASO_IDEUY) + salto);
      const filas: number[] = [];
      for (let y = y0; y <= y1; y += salto) filas.push(y);
      if (filas.length < 2) return [];
      bytes += filas.length * h.ancho * FLOTANTE;
      return [{ h, y0, salto, filas }];
    });
    if (bytes > MAX_BYTES) return null;
    ventanas.push(...await Promise.all(lecturas.map(async ({ h, y0, salto, filas }) => ({
      huso: h.huso, e0: h.e0, n0: h.n0, ancho: h.ancho, y0, salto,
      datos: await leerFilas(h.url, h.base, h.ancho, filas, corte),
    }))));
  }

  const elev = new Float32Array(rows * cols).fill(NaN);
  const husos = [...new Set(ventanas.map(v => v.huso))];
  let conDato = 0;
  for (let r = 0; r < rows; r++) {
    const lat = s + (r / (rows - 1)) * (n - s);
    for (let c = 0; c < cols; c++) {
      const lng = w + (c / (cols - 1)) * (e - w);
      buscar: for (const huso of husos) {
        const [E, N] = conversor(huso)(lng, lat);
        for (const v of ventanas) {
          if (v.huso !== huso) continue;
          const z = cotaEnVentana(v, E, N);
          if (Number.isFinite(z)) { elev[r * cols + c] = z; conDato++; break buscar; }
        }
      }
    }
  }
  if (conDato < rows * cols * 0.5) return null;
  return { elev, pasoFuenteM: PASO_IDEUY, muestreo: 'bilineal' };
}

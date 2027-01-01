/**
 * La grilla densa de elevación de la que sale todo lo que se dibuja sobre el
 * terreno.
 *
 * Se pide a `/api/dem`, que elige el mejor modelo del lugar —el nacional donde
 * hay uno, GEM-15 o GLO-30 en el resto—. Si esa ruta no contesta, el respaldo son las
 * teselas Terrarium (AWS elevation-tiles-prod, vía `/api/terrarium`), que se
 * decodifican en un canvas y se leen con interpolación bilineal.
 */
import * as turf from '@turf/turf';
import { proporcionDeMesetas, type MuestreoDEM } from './elevacion/muestreo';
import { cotaDeNodo, lecturasDeNodo } from './elevacion/remuestreo';
export type { MuestreoDEM };

export type FuenteRelieve = 'glo30' | 'srtm30' | 'terrarium' | 'usuario' | 'usgs3dep' | 'ignfr' | 'ignes' | 'hrdemca' | 'ahnnl' | 'swisstopo' | 'ideuy' | 'gem15';

/** Etiqueta corta de la fuente de relieve (chip del mapa). */
export const ETIQUETA_RELIEVE: Record<FuenteRelieve, string> = {
  glo30:     'Copernicus GLO-30',
  srtm30:    'SRTM 30 m',
  terrarium: 'Terrarium (SRTM/GMTED)',
  usuario:   'DEM propio',
  usgs3dep:  'USGS 3DEP',
  ignfr:     'IGN RGE ALTI',
  ignes:     'IGN España MDT',
  hrdemca:   'HRDEM Canadá',
  ahnnl:     'AHN Países Bajos',
  swisstopo: 'swissALTI3D',
  ideuy:     'IDE Uruguay MDT',
  gem15:     'GEM-15',
};

/** Línea de crédito completa (atribución exigida por Copernicus). */
export const CREDITO_RELIEVE: Record<FuenteRelieve, string> = {
  glo30:     'Relieve: Copernicus GLO-30 · © DLR e.V. 2010-2014 y © Airbus DS GmbH 2014-2018 (COPERNICUS · UE · ESA)',
  srtm30:    'Relieve: SRTM 30 m · NASA / USGS',
  terrarium: 'Relieve: Terrarium · Mapzen / AWS (SRTM + GMTED)',
  usuario:   'Relieve: DEM propio del usuario',
  usgs3dep:  'Relieve: USGS 3DEP · U.S. Geological Survey (dominio público)',
  ignfr:     'Relieve: IGN RGE ALTI · © IGN France (Licence Ouverte / Etalab 2.0)',
  ignes:     'Relieve: MDT PNOA-LiDAR · © IGN España (CC-BY 4.0, scne.es)',
  hrdemca:   'Relieve: HRDEM · CanElevation / RNCan (Open Government Licence – Canada)',
  ahnnl:     'Relieve: AHN · PDOK / Rijkswaterstaat (Países Bajos, dominio público)',
  swisstopo: 'Relieve: swissALTI3D · © swisstopo (Suiza, datos abiertos)',
  // No se acorta: la licencia pide proveedor, licencia, conjunto de datos y qué
  // se modificó. Ver `lib/elevacion/proveedores/ideuy.ts`.
  ideuy:     'Relieve: Modelo Digital de Terreno, cobertura nacional 2,5 m · AGESIC / IDE Uruguay (Licencia de Datos Abiertos – Uruguay) · remuestreado',
  // La frase en inglés es la atribución que exige la ficha de GEM-15.
  gem15:     'Relieve: GEM-15 v1.1, modelo de terreno de 15 m (experimental) · This dataset is produced by Google · CC BY 4.0 · remuestreado',
};

/**
 * Paso horizontal (m) que cada fuente puede entregar a los tamaños de ventana que
 * pide la app. NO es siempre el paso nativo del producto: 3DEP y HRDEM tienen
 * 1 m donde hubo vuelo LiDAR, pero el servicio nos remuestrea a lo que pedimos y
 * la cobertura fina no es nacional, así que acá va el número conservador —el que
 * se puede prometer en cualquier punto de la cobertura—, no el del folleto.
 *
 * Sirve para una sola cosa: saber hasta qué intervalo de curvas tiene sentido
 * dibujar. Antes la app asumía SRTM (~30 m) para todo el mundo, así que en Suiza
 * o en Países Bajos avisaba de un ruido de sensor que ya no existe y se negaba a
 * bajar de 2 m teniendo un modelo de 2 m y de 50 cm respectivamente.
 */
export const PASO_RELIEVE: Record<FuenteRelieve, number> = {
  glo30:     30,
  srtm30:    30,
  terrarium: 30,
  usuario:    1,   // se pisa con el paso real del archivo importado
  usgs3dep:  10,   // 1 m donde hay LiDAR; 10 m es lo garantizado en todo EE.UU.
  ignfr:      5,   // RGE ALTI es 1 m, pero el REST se consulta por lotes acotados
  ignes:      5,   // MDT05 PNOA-LiDAR (25 m en predios muy grandes)
  hrdemca:    2,
  ahnnl:      0.5,
  swisstopo:  2,
  ideuy:      2.5,
  gem15:     15,
};

/**
 * Cómo llegó muestreado el relieve de esta grilla, para que las herramientas de
 * agua puedan avisar antes de dar un número vacío.
 *
 * Usa la medición que vino de `/api/dem` si está, y si no la calcula. Esa
 * distinción es la que hace que sirva: la respuesta de la ruta se cachea
 * treinta días —una hora si salió escalonada—, un DEM propio importado no pasa
 * por la ruta, y la grilla de teselas Terrarium tampoco. Medir acá cubre los
 * tres casos; recorrer la grilla cuesta una pasada sobre los nodos.
 *
 * El tipo de salida es estructural a propósito: `RelieveMedido` vive en
 * `hidrologiaPredio`, que ya importa de este módulo, y traerlo de vuelta sólo
 * para nombrar cuatro campos cerraría el círculo sin necesidad.
 */
export function relieveMedido(
  g: GrillaElevacion | null | undefined,
  /** Qué parte del predio tiene árboles, si ya se midió la cobertura. */
  arbolado_pct?: number | null,
): { muestreo?: MuestreoDEM; mesetas: number; caida_por_nodo_m: number; arbolado_pct: number | null } | null {
  if (!g) return null;
  const mesetas = g.mesetas ?? proporcionDeMesetas(g);
  const lado = Math.max(g.cols, g.rows);
  const caida = lado > 1 && Number.isFinite(g.elev_min) && Number.isFinite(g.elev_max)
    ? (g.elev_max - g.elev_min) / lado
    : 0;
  return { muestreo: g.muestreo, mesetas, caida_por_nodo_m: caida, arbolado_pct: arboladoQueTapa(g.fuente, arbolado_pct) };
}

/**
 * Los modelos que miden lo primero que encuentran desde arriba: donde hay árboles
 * es la copa. Los nacionales y GEM-15 son de terreno, y el propio no se sabe.
 */
const RELIEVE_DE_SUPERFICIE: ReadonlySet<FuenteRelieve> = new Set(['glo30', 'srtm30', 'terrarium']);

export const esDeSuperficie = (fuente: FuenteRelieve): boolean => RELIEVE_DE_SUPERFICIE.has(fuente);

/** El arbolado del predio si este relieve mide las copas; `null` si no le hace nada. */
export function arboladoQueTapa(
  fuente: FuenteRelieve | null | undefined, arbolado_pct: number | null | undefined,
): number | null {
  return fuente && RELIEVE_DE_SUPERFICIE.has(fuente) ? arbolado_pct ?? null : null;
}

/**
 * Las fuentes que publican MÁS DE UNA resolución del mismo lugar, con la más
 * fina de las dos. `PASO_RELIEVE` guarda la gruesa, que es la que se puede
 * prometer en cualquier predio; de acá sale la que se usa de verdad cuando el
 * predio es chico, y la grilla la informa en `paso_fuente_m`.
 *
 * swissALTI3D tiene el mismo km² en 0,5 m y en 2 m. Cuál se lee lo decide el
 * tamaño del predio: a 0,5 m un km² son ~16 MB, así que la resolución fina se
 * pide cuando la grilla puede resolverla y la ventana entra en la descarga.
 */
export const PASO_FINO_RELIEVE: Partial<Record<FuenteRelieve, number>> = {
  swisstopo: 0.5,
};

/**
 * Paso del ráster del que salió esta grilla, en metros.
 *
 * El que vino CON la grilla manda sobre el del catálogo por fuente, porque hay
 * fuentes que publican varias resoluciones del mismo lugar —swissALTI3D tiene
 * el mismo km² en 0,5 m y en 2 m— y cuál se leyó lo sabe quien la leyó, no una
 * tabla indexada por nombre de fuente.
 */
export function pasoFuenteM(
  g: { fuente?: FuenteRelieve; paso_fuente_m?: number },
): number {
  return g.paso_fuente_m ?? (g.fuente ? PASO_RELIEVE[g.fuente] : PASO_RELIEVE.terrarium);
}

/**
 * Paso EFECTIVO de una grilla ya calculada, en metros: el mayor entre lo que da
 * la fuente y lo que da el muestreo. Es el segundo el que suele mandar —un predio
 * de 9 ha muestreado con 120 nodos por lado son ~3 m de paso, aunque swissALTI3D
 * tenga 2—: por debajo de esa distancia lo que se dibuja es la interpolación.
 */
export function pasoEfectivoM(g: GrillaElevacion): number {
  const { anchoM, altoM } = medidasM(g);
  const pasoGrilla = Math.max(
    g.cols > 1 ? anchoM / (g.cols - 1) : Infinity,
    g.rows > 1 ? altoM  / (g.rows - 1) : Infinity,
  );
  const pasoFuente = pasoFuenteM(g);
  return Math.max(pasoFuente, Number.isFinite(pasoGrilla) ? pasoGrilla : pasoFuente);
}

export interface GrillaElevacion {
  rows:     number;
  cols:     number;
  latMin:   number;
  latMax:   number;
  lngMin:   number;
  lngMax:   number;
  /** elevaciones row-major (row 0 = latMin). NaN = fuera del predio o sin dato */
  elev:     Float64Array;
  /**
   * 1 cuando el nodo cae dentro del polígono REAL del predio, 0 cuando está en
   * el halo. Ausente cuando no hay polígono con qué decidirlo —un DEM propio
   * importado suelto—, y entonces cuenta todo.
   *
   * Existe porque la grilla se calcula a propósito más grande que el predio:
   * `obtenerGrillaDensa` enmascara a 1,15× el polígono para que la pendiente
   * tenga vecinos en el borde y el D8 vea de dónde baja el agua. Eso está bien
   * para CALCULAR y está mal para INFORMAR: 1,15² es un 32 % de superficie de
   * más, así que un predio de 84 ha contaba 111 y las hectáreas impresas
   * incluían tierra del vecino. Quien reporta una superficie o un porcentaje
   * «del predio» mira acá; quien calcula una pendiente, no.
   */
  dentro?:  Uint8Array;
  elev_min: number;
  elev_max: number;
  /** fuente del relieve efectivamente usada (para atribución) */
  fuente?:  FuenteRelieve;
  /**
   * Quién interpoló el relieve. No es lo mismo que la fuente: el mismo GLO-30
   * sirve o no sirve para calcular flujo según cómo se lo haya leído.
   */
  muestreo?: MuestreoDEM;
  /**
   * Proporción de nodos iguales a su vecino, de 0 a 1. Es la medición que
   * delata una grilla escalonada, y está acá —y no sólo del lado del
   * servidor— porque `/api/dem` cachea su respuesta treinta días y porque un
   * DEM propio importado puede venir remuestreado por vecino más cercano
   * desde otro programa. Ver `lib/elevacion/muestreo.ts`.
   */
  mesetas?: number;
  /**
   * Paso del ráster que se leyó realmente, en metros, cuando la fuente publica
   * más de una resolución del mismo lugar. Le gana a `PASO_RELIEVE[fuente]`.
   *
   * Existe por swisstopo, que tiene el mismo km² en 0,5 m y en 2 m y elige
   * según el tamaño del predio. Un `Record` por fuente no puede representar eso
   * y, con la constante en 2 m, la app se negaba a dibujar curvas cada 0,25 m
   * teniendo un modelo de 0,5 m con qué hacerlo.
   */
  paso_fuente_m?: number;
}

/**
 * Remuestrea una grilla a un tamaño manejable. Un relieve propio puede traer
 * 512×512 = 262 k celdas: demasiado para el shader, las escorrentías y el render
 * de celdas en Leaflet. Se baja a ≤ `maxLado` por lado conservando el encuadre y
 * la fuente; si ya es chica, se devuelve tal cual.
 *
 * Cada nodo nuevo es el promedio de lo que cae adentro (`elevacion/remuestreo`).
 * Hasta el 31/12/2026 se copiaba el nodo más cercano, que tenía dos problemas: el
 * redondeo de la posición corría la cota hasta medio nodo —un 12 % de error en la
 * pendiente al pasar de 512 a 120— y la rugosidad del vuelo pasaba entera.
 */
export function remuestrearGrilla(g: GrillaElevacion, maxLado: number): GrillaElevacion {
  if (g.rows <= maxLado && g.cols <= maxLado) return g;
  const esc  = maxLado / Math.max(g.rows, g.cols);
  const rows = Math.max(2, Math.round(g.rows * esc));
  const cols = Math.max(2, Math.round(g.cols * esc));
  const elev = new Float64Array(rows * cols);
  // La máscara sí es la del nodo más cercano, porque es un sí o un no. Tiene que
  // viajar: sin ella, una grilla remuestreada volvería a informar el halo como si
  // fuera el predio.
  const dentro = g.dentro ? new Uint8Array(rows * cols) : undefined;
  const pasoC = (g.cols - 1) / (cols - 1), pasoR = (g.rows - 1) / (rows - 1);
  const lecturas = lecturasDeNodo([pasoC, 0], [0, pasoR]);
  let min = Infinity, max = -Infinity;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const v = cotaDeNodo(g.elev, g.cols, g.rows, c * pasoC, r * pasoR, lecturas);
      elev[r * cols + c] = v;
      if (dentro && g.dentro) {
        dentro[r * cols + c] = g.dentro[Math.round(r * pasoR) * g.cols + Math.round(c * pasoC)]!;
      }
      if (!Number.isNaN(v)) { if (v < min) min = v; if (v > max) max = v; }
    }
  }
  return {
    rows, cols,
    latMin: g.latMin, latMax: g.latMax, lngMin: g.lngMin, lngMax: g.lngMax,
    elev,
    dentro,
    elev_min: Number.isFinite(min) ? min : g.elev_min,
    elev_max: Number.isFinite(max) ? max : g.elev_max,
    fuente: g.fuente,
    paso_fuente_m: g.paso_fuente_m,
  };
}

/**
 * Recorta una grilla a la ventana de un polígono dibujado (una parcela dentro
 * del predio) y recalcula `elev_min`/`elev_max` SÓLO con las celdas que caen
 * adentro de ese polígono.
 *
 * El recálculo del rango es el punto de la función. Todo lo que se apoya en
 * curvas de nivel (swales, keyline) fija sus niveles a partir del desnivel
 * total de la grilla: en un predio de miles de hectáreas ese desnivel es tan
 * grande que un intervalo fino pide cientos de curvas. Acotado a una parcela,
 * el desnivel es el de la parcela y el trazado vuelve a ser posible.
 *
 * Al 24/09/2026 eso ya no afecta a las curvas de nivel en sí —el tope del motor
 * se sacó y se dibujan todas las que se pidan—, pero sigue valiendo para las
 * herramientas de diseño que tienen su propio límite de obra, como los swales.
 *
 * Las cotas de la ventana se conservan tal cual (no se enmascaran a NaN): el
 * marching squares necesita las 4 esquinas de cada celda, y el recorte fino al
 * polígono lo hace después quien consume las líneas.
 */
export function recortarGrillaA(
  g:     GrillaElevacion,
  verts: Array<{ lat: number; lng: number }>,
): GrillaElevacion | null {
  if (verts.length < 3 || g.rows < 2 || g.cols < 2) return null;

  const anillo = verts.map(v => [v.lng, v.lat] as [number, number]);
  anillo.push(anillo[0]!);
  let poly: ReturnType<typeof turf.polygon>;
  try { poly = turf.polygon([anillo]); } catch { return null; }

  const dLat = (g.latMax - g.latMin) / (g.rows - 1);
  const dLng = (g.lngMax - g.lngMin) / (g.cols - 1);
  if (!(dLat > 0) || !(dLng > 0)) return null;

  // Ventana de la parcela, con un anillo de margen para no perder la celda del borde.
  const lats = verts.map(v => v.lat), lngs = verts.map(v => v.lng);
  const r0 = Math.max(0, Math.floor((Math.min(...lats) - g.latMin) / dLat) - 1);
  const r1 = Math.min(g.rows - 1, Math.ceil((Math.max(...lats) - g.latMin) / dLat) + 1);
  const c0 = Math.max(0, Math.floor((Math.min(...lngs) - g.lngMin) / dLng) - 1);
  const c1 = Math.min(g.cols - 1, Math.ceil((Math.max(...lngs) - g.lngMin) / dLng) + 1);
  const rows = r1 - r0 + 1, cols = c1 - c0 + 1;
  if (rows < 2 || cols < 2) return null;

  const elev = new Float64Array(rows * cols);
  let min = Infinity, max = -Infinity;
  for (let r = 0; r < rows; r++) {
    const lat = g.latMin + (r0 + r) * dLat;
    for (let c = 0; c < cols; c++) {
      const v = g.elev[(r0 + r) * g.cols + (c0 + c)]!;
      elev[r * cols + c] = v;
      if (Number.isNaN(v)) continue;
      const lng = g.lngMin + (c0 + c) * dLng;
      if (!turf.booleanPointInPolygon(turf.point([lng, lat]), poly)) continue;
      if (v < min) min = v;
      if (v > max) max = v;
    }
  }
  if (!Number.isFinite(min)) return null;   // la parcela no toca ninguna celda con dato

  return {
    rows, cols,
    latMin: g.latMin + r0 * dLat,
    latMax: g.latMin + r1 * dLat,
    lngMin: g.lngMin + c0 * dLng,
    lngMax: g.lngMin + c1 * dLng,
    elev,
    elev_min: min,
    elev_max: max,
    fuente: g.fuente,
    paso_fuente_m: g.paso_fuente_m,
  };
}

/**
 * Grilla densa GLO-30 server-side (`/api/dem`, COGs de Copernicus). Devuelve la
 * grilla ya muestreada; null si el servicio falla → el llamador cae a Terrarium.
 */
async function grillaDemRemota(
  latMin: number, latMax: number, lngMin: number, lngMax: number, cols: number, rows: number,
): Promise<{ elev: Float64Array; fuente: FuenteRelieve; muestreo?: MuestreoDEM; mesetas?: number; paso_fuente_m?: number } | null> {
  try {
    const u = `/api/dem?w=${lngMin}&s=${latMin}&e=${lngMax}&n=${latMax}&cols=${cols}&rows=${rows}`;
    const res = await fetch(u, { signal: AbortSignal.timeout(45_000) });
    if (!res.ok) return null;
    const j = await res.json() as {
      ok: boolean; fuente: FuenteRelieve; cols: number; rows: number;
      elev: Array<number | null>; muestreo?: MuestreoDEM; mesetas?: number;
      paso_fuente_m?: number;
    };
    if (!j.ok || j.cols !== cols || j.rows !== rows || !Array.isArray(j.elev) || j.elev.length !== rows * cols) return null;
    const elev = new Float64Array(rows * cols);
    for (let i = 0; i < elev.length; i++) { const v = j.elev[i]; elev[i] = (v == null) ? NaN : v; }
    return { elev, fuente: j.fuente, muestreo: j.muestreo, mesetas: j.mesetas,
      paso_fuente_m: j.paso_fuente_m };
  } catch { return null; }
}

// ─── Proyección Web Mercator ──────────────────────────────────────────────────

function lngAPxGlobal(lng: number, z: number): number {
  return ((lng + 180) / 360) * 256 * Math.pow(2, z);
}

function latAPxGlobal(lat: number, z: number): number {
  const rad = (lat * Math.PI) / 180;
  const n = Math.log(Math.tan(Math.PI / 4 + rad / 2));
  return ((1 - n / Math.PI) / 2) * 256 * Math.pow(2, z);
}

// ─── Carga y decode de tiles ─────────────────────────────────────────────────

interface TileData { px: Uint8ClampedArray }

async function cargarTile(z: number, x: number, y: number): Promise<TileData | null> {
  return new Promise(resolve => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    const timer = setTimeout(() => { img.src = ''; resolve(null); }, 15_000);
    img.onload = () => {
      clearTimeout(timer);
      try {
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = 256;
        const ctx = canvas.getContext('2d');
        if (!ctx) { resolve(null); return; }
        ctx.drawImage(img, 0, 0);
        resolve({ px: ctx.getImageData(0, 0, 256, 256).data });
      } catch { resolve(null); }
    };
    img.onerror = () => { clearTimeout(timer); resolve(null); };
    img.src = `/api/terrarium?z=${z}&x=${x}&y=${y}`;
  });
}

function decodificarElev(px: Uint8ClampedArray, ix: number, iy: number): number {
  const i = (iy * 256 + ix) * 4;
  const r = px[i], g = px[i + 1], b = px[i + 2];
  if (r === undefined || g === undefined || b === undefined) return NaN;
  const elev = r * 256 + g + b / 256 - 32768;
  return elev < -500 ? NaN : elev;
}

// ─── La ventana que se lee de un predio ──────────────────────────────────────

export interface BBox { latMin: number; latMax: number; lngMin: number; lngMax: number; }

/** Un recuadro con la grilla que se le pone encima: un nodo en cada esquina. */
export interface VentanaGrilla extends BBox { rows: number; cols: number }

type Punto = { lat: number; lng: number };

/** Los lados de un recuadro, en metros a su latitud media. */
function medidasM(b: BBox): { latC: number; anchoM: number; altoM: number } {
  const latC = (b.latMin + b.latMax) / 2;
  return {
    latC,
    anchoM: (b.lngMax - b.lngMin) * 111_320 * Math.cos(latC * Math.PI / 180),
    altoM:  (b.latMax - b.latMin) * 111_320,
  };
}

/**
 * El mínimo y el máximo de una lista de cotas.
 *
 * Con un ciclo y no con `Math.min(...cotas)`: un relieve propio puede poner más
 * de doscientas mil adentro de un polígono, y a esa altura la llamada revienta
 * por cantidad de argumentos.
 */
export function extremosDeCota(cotas: ArrayLike<number>): { min: number; max: number } {
  let min = Infinity, max = -Infinity;
  for (let i = 0; i < cotas.length; i++) {
    const z = cotas[i]!;
    if (z < min) min = z;
    if (z > max) max = z;
  }
  return { min, max };
}

/** El lado mayor de un recuadro, en metros. */
export function ladoMayorM(b: BBox): number {
  const { anchoM, altoM } = medidasM(b);
  return Math.max(anchoM, altoM);
}

/** Una grilla proporcional al recuadro, con `resolucion` nodos en el lado mayor. */
export function ventanaDe(b: BBox, resolucion: number): VentanaGrilla {
  const { anchoM, altoM } = medidasM(b);
  const corto = Math.max(20, Math.round(resolucion * (Math.min(anchoM, altoM) / Math.max(anchoM, altoM))));
  const { latMin, latMax, lngMin, lngMax } = b;
  return anchoM >= altoM
    ? { latMin, latMax, lngMin, lngMax, cols: resolucion, rows: corto }
    : { latMin, latMax, lngMin, lngMax, cols: corto, rows: resolucion };
}

/** El recuadro del predio con 8 % de margen, para que el borde tenga vecinos. */
export function recuadroDelPredio(mojones: readonly Punto[]): BBox {
  const lats = mojones.map(m => m.lat);
  const lngs = mojones.map(m => m.lng);
  const latMin = Math.min(...lats), latMax = Math.max(...lats);
  const lngMin = Math.min(...lngs), lngMax = Math.max(...lngs);
  const mLat = (latMax - latMin) * 0.08 || 0.001;
  const mLng = (lngMax - lngMin) * 0.08 || 0.001;
  return { latMin: latMin - mLat, latMax: latMax + mLat, lngMin: lngMin - mLng, lngMax: lngMax + mLng };
}

/**
 * Qué predio es, para saber si una grilla ya leída sigue sirviendo (~1 m).
 * Vacía mientras no haya tres mojones: hasta ahí no hay predio.
 */
export function claveDePredio(mojones: readonly Punto[]): string {
  return mojones.length < 3 ? '' : mojones.map(m => `${m.lat.toFixed(5)},${m.lng.toFixed(5)}`).join('|');
}

/**
 * Vacía lo que queda lejos del predio y marca lo que cae adentro. Escribe sobre
 * `elev`.
 *
 * Son dos polígonos y no uno: el del predio decide qué se INFORMA, y el mismo
 * agrandado 1,15 decide hasta dónde hay dato para CALCULAR. Un nodo del predio
 * no se vacía nunca, aunque el agrandado no lo contenga: pasa en un terreno con
 * entrantes, porque se agranda desde el centro.
 */
export function recortarAlPredio(
  elev: Float64Array, v: VentanaGrilla, mojones: readonly Punto[],
): {
  dentro?: Uint8Array;
  /** Infinitos si no quedó ninguna cota. */
  elev_min: number; elev_max: number;
  /** Qué parte del predio tiene cota, de 0 a 1. `null` sin predio con qué medirla. */
  cobertura: number | null;
} {
  const { rows, cols, latMin, latMax, lngMin, lngMax } = v;
  let predio:  ReturnType<typeof turf.polygon> | null = null;
  let mascara: ReturnType<typeof turf.polygon> | null = null;
  if (mojones.length >= 3) {
    const anillo = mojones.map(m => [m.lng, m.lat] as [number, number]);
    anillo.push(anillo[0]!);
    try {
      predio  = turf.polygon([anillo]);
      mascara = turf.transformScale(predio, 1.15) as ReturnType<typeof turf.polygon>;
    } catch { predio = null; mascara = null; }
  }
  const dentro = predio ? new Uint8Array(rows * cols) : undefined;
  let elev_min = Infinity, elev_max = -Infinity, nodos = 0, conCota = 0;
  for (let r = 0; r < rows; r++) {
    const lat = latMin + (r / (rows - 1)) * (latMax - latMin);
    for (let c = 0; c < cols; c++) {
      const idx = r * cols + c;
      const e = elev[idx]!;
      if (dentro && predio && mascara) {
        const punto = turf.point([lngMin + (c / (cols - 1)) * (lngMax - lngMin), lat]);
        if (turf.booleanPointInPolygon(punto, predio)) {
          nodos++;
          if (!Number.isNaN(e)) { dentro[idx] = 1; conCota++; }
        } else if (!Number.isNaN(e) && !turf.booleanPointInPolygon(punto, mascara)) {
          elev[idx] = NaN;
          continue;
        }
      }
      if (e < elev_min) elev_min = e;
      if (e > elev_max) elev_max = e;
    }
  }
  return { dentro, elev_min, elev_max, cobertura: nodos > 0 ? conCota / nodos : null };
}

// ─── API pública ─────────────────────────────────────────────────────────────

/**
 * Obtiene una grilla densa de elevación sobre el bbox del polígono (+margen).
 * Los nodos fuera del polígono (escalado 1.15) quedan en NaN.
 * @param resolucion nodos en el eje mayor (default 120)
 */
export async function obtenerGrillaDensa(
  mojones: Array<{ lat: number; lng: number }>,
  resolucion = 120,
): Promise<GrillaElevacion | null> {
  if (mojones.length < 3 || typeof document === 'undefined') return null;

  const ventana = ventanaDe(recuadroDelPredio(mojones), resolucion);
  const { latMin, latMax, lngMin, lngMax, rows, cols } = ventana;
  const { latC, anchoM, altoM } = medidasM(ventana);

  // Fuente preferida: GLO-30 server-side. Si falla, tiles Terrarium (abajo).
  const dem = await grillaDemRemota(latMin, latMax, lngMin, lngMax, cols, rows);
  if (dem) {
    const { elev } = dem;
    const { dentro, elev_min, elev_max } = recortarAlPredio(elev, ventana, mojones);
    if (isFinite(elev_min) && elev_max - elev_min >= 0.5)
      return { ...ventana, elev, dentro, elev_min, elev_max,
        fuente: dem.fuente, muestreo: dem.muestreo, mesetas: dem.mesetas,
        paso_fuente_m: dem.paso_fuente_m };
  }

  // Zoom: 2× oversample respecto del paso de la grilla, clamp 9–14
  const pasoM = Math.max(anchoM / cols, altoM / rows);
  let z = Math.round(Math.log2((156543.03 * Math.cos(latC * Math.PI / 180)) / Math.max(pasoM / 2, 1)));
  z = Math.max(9, Math.min(14, z));

  // Rango de tiles necesario; si son demasiados bajar zoom
  let txMin = 0, txMax = 0, tyMin = 0, tyMax = 0;
  for (;;) {
    txMin = Math.floor(lngAPxGlobal(lngMin, z) / 256);
    txMax = Math.floor(lngAPxGlobal(lngMax, z) / 256);
    tyMin = Math.floor(latAPxGlobal(latMax, z) / 256);  // latMax → py menor
    tyMax = Math.floor(latAPxGlobal(latMin, z) / 256);
    const n = (txMax - txMin + 1) * (tyMax - tyMin + 1);
    if (n <= 16 || z <= 9) break;
    z--;
  }

  // Cargar tiles en paralelo
  const tiles = new Map<string, TileData>();
  const jobs: Promise<void>[] = [];
  for (let tx = txMin; tx <= txMax; tx++) {
    for (let ty = tyMin; ty <= tyMax; ty++) {
      jobs.push(cargarTile(z, tx, ty).then(t => { if (t) tiles.set(`${tx},${ty}`, t); }));
    }
  }
  await Promise.all(jobs);
  if (tiles.size === 0) return null;

  // Muestrear con bilineal sobre el espacio de píxeles global
  function muestrear(lat: number, lng: number): number {
    const gx = lngAPxGlobal(lng, z) - 0.5;
    const gy = latAPxGlobal(lat, z) - 0.5;
    const x0 = Math.floor(gx), y0 = Math.floor(gy);
    const fx = gx - x0, fy = gy - y0;

    function pixel(xg: number, yg: number): number {
      const tx = Math.floor(xg / 256), ty = Math.floor(yg / 256);
      const tile = tiles.get(`${tx},${ty}`);
      if (!tile) return NaN;
      return decodificarElev(tile.px, xg - tx * 256, yg - ty * 256);
    }

    const e00 = pixel(x0, y0),     e10 = pixel(x0 + 1, y0);
    const e01 = pixel(x0, y0 + 1), e11 = pixel(x0 + 1, y0 + 1);
    if (isNaN(e00) || isNaN(e10) || isNaN(e01) || isNaN(e11)) {
      // borde de tile faltante: usar el vecino válido más cercano
      const candidatos = [e00, e10, e01, e11].filter(e => !isNaN(e));
      return candidatos.length > 0 ? candidatos[0]! : NaN;
    }
    const a = e00 + (e10 - e00) * fx;
    const b = e01 + (e11 - e01) * fx;
    return a + (b - a) * fy;
  }

  const elev = new Float64Array(rows * cols);
  for (let r = 0; r < rows; r++) {
    const lat = latMin + (r / (rows - 1)) * (latMax - latMin);
    for (let c = 0; c < cols; c++) {
      elev[r * cols + c] = muestrear(lat, lngMin + (c / (cols - 1)) * (lngMax - lngMin));
    }
  }
  const { dentro, elev_min, elev_max } = recortarAlPredio(elev, ventana, mojones);
  if (!isFinite(elev_min) || elev_max - elev_min < 0.5) return null;

  return { ...ventana, elev, dentro, elev_min, elev_max, fuente: 'terrarium' };
}

// ─── Grilla de hidrología (sin recorte al predio) ────────────────────────────

/**
 * Grilla densa de elevación sobre un bbox explícito, SIN enmascarar al polígono
 * del predio. Se usa para delinear cuencas: el flujo puede salir del terreno y
 * subir por las laderas hasta la divisoria real. Misma fuente Terrarium (tiles
 * cacheados 1 año en el CDN) que `obtenerGrillaDensa`, sin llamadas por punto.
 *
 * @param resolucion nodos en el eje mayor (más nodos = celda más fina)
 */
export async function obtenerGrillaHidro(
  bbox: BBox,
  resolucion = 240,
): Promise<GrillaElevacion | null> {
  if (typeof document === 'undefined') return null;
  const { latMin, latMax, lngMin, lngMax } = bbox;
  if (!(latMax > latMin) || !(lngMax > lngMin)) return null;

  const { latC, anchoM, altoM } = medidasM(bbox);
  const { rows, cols } = ventanaDe(bbox, resolucion);

  // Fuente preferida: GLO-30 server-side (sin máscara). Si falla, Terrarium (abajo).
  const dem = await grillaDemRemota(latMin, latMax, lngMin, lngMax, cols, rows);
  if (dem) {
    let elev_min = Infinity, elev_max = -Infinity;
    for (let i = 0; i < dem.elev.length; i++) {
      const e = dem.elev[i]!;
      if (Number.isNaN(e)) continue;
      if (e < elev_min) elev_min = e;
      if (e > elev_max) elev_max = e;
    }
    if (isFinite(elev_min) && elev_max - elev_min >= 0.5)
      return { rows, cols, latMin, latMax, lngMin, lngMax, elev: dem.elev, elev_min, elev_max,
        fuente: dem.fuente, muestreo: dem.muestreo, mesetas: dem.mesetas,
        paso_fuente_m: dem.paso_fuente_m };
  }

  // Zoom: 2× oversample respecto del paso de la grilla, clamp 9–14
  const pasoM = Math.max(anchoM / cols, altoM / rows);
  let z = Math.round(Math.log2((156543.03 * Math.cos(latC * Math.PI / 180)) / Math.max(pasoM / 2, 1)));
  z = Math.max(9, Math.min(14, z));

  // Rango de tiles; si son demasiados (>36), bajar zoom hasta entrar en presupuesto.
  let txMin = 0, txMax = 0, tyMin = 0, tyMax = 0;
  for (;;) {
    txMin = Math.floor(lngAPxGlobal(lngMin, z) / 256);
    txMax = Math.floor(lngAPxGlobal(lngMax, z) / 256);
    tyMin = Math.floor(latAPxGlobal(latMax, z) / 256);  // latMax → py menor
    tyMax = Math.floor(latAPxGlobal(latMin, z) / 256);
    const n = (txMax - txMin + 1) * (tyMax - tyMin + 1);
    if (n <= 36 || z <= 9) break;
    z--;
  }

  // Cargar tiles en paralelo
  const tiles = new Map<string, TileData>();
  const jobs: Promise<void>[] = [];
  for (let tx = txMin; tx <= txMax; tx++) {
    for (let ty = tyMin; ty <= tyMax; ty++) {
      jobs.push(cargarTile(z, tx, ty).then(t => { if (t) tiles.set(`${tx},${ty}`, t); }));
    }
  }
  await Promise.all(jobs);
  if (tiles.size === 0) return null;

  function muestrear(lat: number, lng: number): number {
    const gx = lngAPxGlobal(lng, z) - 0.5;
    const gy = latAPxGlobal(lat, z) - 0.5;
    const x0 = Math.floor(gx), y0 = Math.floor(gy);
    const fx = gx - x0, fy = gy - y0;
    const pixel = (xg: number, yg: number): number => {
      const tx = Math.floor(xg / 256), ty = Math.floor(yg / 256);
      const tile = tiles.get(`${tx},${ty}`);
      if (!tile) return NaN;
      return decodificarElev(tile.px, xg - tx * 256, yg - ty * 256);
    };
    const e00 = pixel(x0, y0),     e10 = pixel(x0 + 1, y0);
    const e01 = pixel(x0, y0 + 1), e11 = pixel(x0 + 1, y0 + 1);
    if (isNaN(e00) || isNaN(e10) || isNaN(e01) || isNaN(e11)) {
      const c = [e00, e10, e01, e11].filter(e => !isNaN(e));
      return c.length > 0 ? c[0]! : NaN;
    }
    const a = e00 + (e10 - e00) * fx;
    const b = e01 + (e11 - e01) * fx;
    return a + (b - a) * fy;
  }

  const elev = new Float64Array(rows * cols).fill(NaN);
  let elev_min = Infinity, elev_max = -Infinity;
  for (let r = 0; r < rows; r++) {
    const lat = latMin + (r / (rows - 1)) * (latMax - latMin);
    for (let c = 0; c < cols; c++) {
      const lng = lngMin + (c / (cols - 1)) * (lngMax - lngMin);
      const e = muestrear(lat, lng);
      if (isNaN(e)) continue;
      elev[r * cols + c] = e;
      if (e < elev_min) elev_min = e;
      if (e > elev_max) elev_max = e;
    }
  }
  if (!isFinite(elev_min) || elev_max - elev_min < 0.5) return null;

  return { rows, cols, latMin, latMax, lngMin, lngMax, elev, elev_min, elev_max, fuente: 'terrarium' };
}

/** Elevación en un punto (nodo más cercano) de una grilla ya cargada. NaN si cae fuera. */
export function elevEnGrilla(g: GrillaElevacion, lat: number, lng: number): number {
  const { rows, cols, latMin, latMax, lngMin, lngMax, elev } = g;
  if (lat < latMin || lat > latMax || lng < lngMin || lng > lngMax) return NaN;
  const r = Math.round((lat - latMin) / (latMax - latMin) * (rows - 1));
  const c = Math.round((lng - lngMin) / (lngMax - lngMin) * (cols - 1));
  if (r < 0 || r >= rows || c < 0 || c >= cols) return NaN;
  return elev[r * cols + c] ?? NaN;
}

/** La grilla que hay en un sombreado ya calculado, con la fuente de la que salió. */
export function grillaDesdeShader(shader: {
  celdas: Array<{ row: number; col: number; latMin: number; latMax: number; lngMin: number; lngMax: number; elevation: number; dentro?: boolean }>;
  elev_min: number; elev_max: number;
  fuente?: FuenteRelieve; paso_fuente_m?: number;
}): GrillaElevacion | null {
  const { celdas } = shader;
  if (celdas.length === 0) return null;

  let minRow = Infinity, maxRow = -Infinity, minCol = Infinity, maxCol = -Infinity;
  let latMin = Infinity, latMax = -Infinity, lngMin = Infinity, lngMax = -Infinity;
  for (const c of celdas) {
    if (c.row < minRow) minRow = c.row;
    if (c.row > maxRow) maxRow = c.row;
    if (c.col < minCol) minCol = c.col;
    if (c.col > maxCol) maxCol = c.col;
    const lat = (c.latMin + c.latMax) / 2;
    const lng = (c.lngMin + c.lngMax) / 2;
    if (lat < latMin) latMin = lat;
    if (lat > latMax) latMax = lat;
    if (lng < lngMin) lngMin = lng;
    if (lng > lngMax) lngMax = lng;
  }

  const rows = maxRow - minRow + 1;
  const cols = maxCol - minCol + 1;
  if (rows < 2 || cols < 2) return null;

  const elev = new Float64Array(rows * cols).fill(NaN);
  // La marca de «esto es predio y no halo» viaja de vuelta. Si ninguna celda la
  // trae, no se arma la máscara: ausente significa «contá todo», que es lo que
  // corresponde cuando no hay con qué distinguir.
  const hayMascara = celdas.some(c => c.dentro !== undefined);
  const dentro = hayMascara ? new Uint8Array(rows * cols) : undefined;
  for (const c of celdas) {
    const i = (c.row - minRow) * cols + (c.col - minCol);
    elev[i] = c.elevation;
    if (dentro && c.dentro) dentro[i] = 1;
  }

  return { rows, cols, latMin, latMax, lngMin, lngMax, elev, dentro,
    elev_min: shader.elev_min, elev_max: shader.elev_max,
    fuente: shader.fuente, paso_fuente_m: shader.paso_fuente_m };
}

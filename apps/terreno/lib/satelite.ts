/**
 * El espejo de agua del predio, medido desde Sentinel-2.
 *
 * ── Qué contesta y qué no ───────────────────────────────────────────────────
 *
 * Una sola pregunta: **cuántas hectáreas de agua hay adentro del predio, fecha
 * por fecha**. Con eso alguien mira si la represa se está llenando, si el
 * vertedero descargó después de la tormenta o si el espejo bajó más de lo
 * esperado en la seca.
 *
 * No contesta el vigor de la vegetación ni su humedad, que son la otra mitad de
 * la etapa y viven en `lib/vegetacion.ts`. Ésta fue primero porque **una
 * superficie de agua se puede ir a verificar**: alguien camina hasta la represa
 * y ve si está llena. Un índice de vigor sale igual de prolijo esté bien o mal
 * calibrado, y nadie lo puede desmentir parado en el lote.
 *
 * ── Por qué una fracción y no un conteo de píxeles ──────────────────────────
 *
 * La superficie no sale de contar píxeles por 100 m². Sale de la **fracción**
 * de píxeles con agua —que es exactamente la media de un canal que vale 1 o 0—
 * multiplicada por la superficie del predio, que el proyecto ya conoce de sus
 * mojones y que calcula `calcularMetricas` en `lib/geometria.ts`.
 *
 * Así el tamaño real del píxel se cancela. Importa porque la geometría viaja en
 * grados y la resolución se pide como su equivalente aproximado en grados: el
 * píxel efectivo no mide 10,000 m de lado sino algo cercano, y distinto según
 * la latitud. Contando píxeles ese desvío entraría en el resultado.
 *
 * ── Los dos modos de falla, y cómo se evitan ────────────────────────────────
 *
 * 1. **La nube que se hace pasar por medición.** Si media imagen está tapada,
 *    la fracción de agua se calcula sobre una muestra que no representa al
 *    predio. Por eso el evalscript pide **dos salidas**: una mide agua sobre lo
 *    despejado y la otra cuenta cuánto del predio quedó despejado. Abajo de
 *    `COBERTURA_MINIMA_PCT` la fecha no es una medición y se dice así.
 * 2. **El espejo más chico que el error de borde.** Un píxel es 100 m². Un
 *    espejo de pocos píxeles es todo borde, y el borde de un cuerpo de agua es
 *    justamente donde el índice duda. Abajo de `AREA_MINIMA_HA` se informa que
 *    hay agua pero no cuánta.
 *
 * ── La fuente ──────────────────────────────────────────────────────────────
 *
 * NDWI = (verde − NIR) / (verde + NIR), agua donde NDWI > 0. Es el índice de
 * McFeeters (1996), *The use of the Normalized Difference Water Index (NDWI) in
 * the delineation of open water features*, International Journal of Remote
 * Sensing 17(7), 1425–1432, con el umbral que propone el trabajo original. En
 * Sentinel-2 el verde es B03 y el NIR es B08, las dos a 10 m.
 *
 * El relevamiento completo —licencia, cuotas, dónde miente el índice y qué se
 * pudo verificar sin credenciales— está en
 * `_research/fuentes-suelo-clima/global/copernicus-sentinel2-agua.md`.
 *
 * ── El idioma ──────────────────────────────────────────────────────────────
 *
 * Las plantillas están en castellano y este módulo todavía no está declarado en
 * el guardia de textos: la pantalla que las imprime tampoco. Se declara cuando
 * la etapa deje de estar apagada.
 */

import type { Aviso } from './aviso';

/** Cómo se nombra la fuente donde el número aparece impreso. */
export const FUENTE_SATELITE =
  'Copernicus Sentinel-2 L2A, índice NDWI (McFeeters, 1996)';

/**
 * La atribución que la licencia exige, con el año de la imagen adentro.
 *
 * La Legal Notice de Copernicus pide esta fórmula exacta cuando los datos se
 * **modifican**, y calcular un índice sobre ellos los modifica. El año es el de
 * la imagen, no el del día en que alguien mira la pantalla: una serie de dos
 * años lleva los dos.
 */
export const ATRIBUCION_SATELITE = 'Contains modified Copernicus Sentinel data';

export const URL_SATELITE =
  'https://documentation.dataspace.copernicus.eu/APIs/SentinelHub/Statistical.html';

/**
 * La etapa nace apagada.
 *
 * Falla cerrada a propósito: sin la bandera no hay satélite, y la bandera no
 * alcanza sin las credenciales del Copernicus Data Space Ecosystem, que una
 * persona tiene que crear aceptando los términos del servicio.
 */
export function sateliteHabilitado(): boolean {
  return process.env.SATELITE_ENABLED === 'true';
}

/**
 * Cuánto vive una medición en el caché, en segundos: una semana.
 *
 * Sentinel-2 revisita cada 5 días en el mejor caso, así que una serie pedida
 * hoy y otra pedida mañana son casi la misma. Y la cuota del servicio es de
 * 10 000 pedidos por mes **para toda la app**, porque los términos prohíben
 * abrir varias cuentas para esquivarla: acá el caché no es una optimización,
 * es parte de cumplir la licencia.
 */
export const TTL_SATELITE_S = 7 * 24 * 60 * 60;

/** El umbral de agua del NDWI, tal como lo publicó McFeeters (1996). */
export const UMBRAL_NDWI_AGUA = 0;

/** Lado del píxel de las bandas que se usan, en metros. */
export const RESOLUCION_M = 10;

/**
 * Abajo de esto hay agua pero no se dice cuánta, en hectáreas.
 *
 * Son 10 píxeles de 10 m. Un espejo de ese tamaño es todo borde, y el borde es
 * donde el índice duda: un píxel mitad agua y mitad pasto puede caer de
 * cualquier lado del umbral.
 */
export const AREA_MINIMA_HA = 0.1;

/** Cuánto del predio tiene que estar despejado para que la fecha sea una medición. */
export const COBERTURA_MINIMA_PCT = 70;

/**
 * Cada cuántos días se agrupa la serie.
 *
 * Es la revisita de Sentinel-2 con las dos naves en el ecuador. Un intervalo
 * más corto deja huecos y uno más largo mezcla dos pasadas distintas en una
 * fecha que después no se puede ir a ver.
 */
export const DIAS_INTERVALO = 5;

/**
 * Las clases de la Scene Classification Layer que se descartan.
 *
 * 0 sin dato · 1 saturado o defectuoso · 3 sombra de nube · 8 nube de
 * probabilidad media · 9 nube de probabilidad alta · 10 cirrus · 11 nieve.
 *
 * La nieve entra en la lista porque da falso positivo de agua, igual que el
 * hielo: el NDWI de un manto de nieve es alto por la misma razón física que el
 * del agua.
 */
export const CLASES_SCL_EXCLUIDAS = [0, 1, 3, 8, 9, 10, 11] as const;

/** Las bandas que se piden, para que el test las pueda leer de un solo lugar. */
export const BANDAS_SATELITE = ['B03', 'B08', 'SCL', 'dataMask'] as const;

// ─── El índice ────────────────────────────────────────────────────────────────

/**
 * NDWI de McFeeters (1996), sobre reflectancias de superficie.
 *
 * Entra reflectancia (adimensional, 0 a 1) del verde y del NIR; sale el índice,
 * entre −1 y 1. Devuelve `null` cuando la suma es cero, que no es agua ni
 * tierra: es un píxel sin señal.
 */
export function ndwi(verde: number, nir: number): number | null {
  const suma = verde + nir;
  if (!Number.isFinite(suma) || suma === 0) return null;
  const v = (verde - nir) / suma;
  return Number.isFinite(v) ? v : null;
}

/** Si un valor de NDWI corresponde a agua abierta, con el umbral publicado. */
export function esAgua(indice: number | null): boolean {
  return indice !== null && indice > UMBRAL_NDWI_AGUA;
}

// ─── El pedido ────────────────────────────────────────────────────────────────

/**
 * El evalscript que corre del lado del servicio.
 *
 * Se arma acá, desde las mismas constantes que usa el resto del módulo, en vez
 * de estar escrito a mano en el proxy: el umbral y las clases de nube viven una
 * sola vez. Un umbral escrito dos veces es un umbral que alguien va a mover en
 * un lado nada más.
 *
 * Devuelve dos salidas **con máscaras distintas**, porque hacen falta dos
 * preguntas distintas. El output `dataMask` declara en `bands` los ids de las
 * salidas, en orden, y `evaluatePixel` devuelve una máscara para cada una; así
 * lo muestra el ejemplo «Multiple outputs with different dataMasks» de la
 * documentación de la Statistical API.
 *
 * - `agua`: vale 1 donde hay agua, enmascarada por el predio **despejado**.
 *   Su media es la fracción de agua de lo que se pudo ver.
 * - `predio`: vale 1 donde el píxel está despejado, enmascarada por el predio
 *   entero. Su media es qué parte del predio no tapó la nube.
 *
 * Sin la segunda, una fecha con el 90 % del predio bajo nubes y una pileta
 * despejada informaría «el predio es todo agua». Y que la cobertura salga de
 * una media, y no de restar conteos de muestras, es lo que la vuelve legible:
 * `predio.mean` es la fracción despejada por definición.
 */
export function evalscriptAgua(): string {
  const excluidas = CLASES_SCL_EXCLUIDAS.join(', ');
  return `//VERSION=3
// Generado por lib/satelite.ts — no editar a mano.
function setup() {
  return {
    input: [{ bands: [${BANDAS_SATELITE.map((b) => `"${b}"`).join(', ')}] }],
    output: [
      { id: "agua",   bands: 1, sampleType: "FLOAT32" },
      { id: "predio", bands: 1, sampleType: "FLOAT32" },
      { id: "dataMask", bands: ["agua", "predio"] }
    ],
    mosaicking: "SIMPLE"
  };
}

const SCL_EXCLUIDAS = [${excluidas}];

function evaluatePixel(s) {
  var tapado = SCL_EXCLUIDAS.indexOf(s.SCL) >= 0 ? 0 : 1;
  var suma = s.B03 + s.B08;
  var ndwi = suma === 0 ? -1 : (s.B03 - s.B08) / suma;
  return {
    agua:   [ndwi > ${UMBRAL_NDWI_AGUA} ? 1 : 0],
    predio: [tapado],
    dataMask: [s.dataMask * tapado, s.dataMask]
  };
}`;
}

/** Un punto del contorno del predio. */
export interface PuntoPredio {
  lat: number;
  lng: number;
}

/**
 * El cuerpo de un pedido a la Statistical API.
 *
 * La geometría va en CRS84 —grados— y la resolución se pide como su
 * equivalente aproximado: un grado de latitud son unos 110 540 m en cualquier
 * lado, y uno de longitud 111 320 m multiplicado por el coseno de la latitud.
 * Esa aproximación es la razón por la que la superficie se calcula de una
 * fracción y no contando píxeles; ver el encabezado.
 *
 * Lo usan el espejo de agua y el vigor (`lib/vegetacion.ts`), que cambian el
 * evalscript y el lado del píxel y nada más.
 */
export function cuerpoEstadistica(
  contorno: readonly PuntoPredio[],
  desdeISO: string,
  hastaISO: string,
  { evalscript, resolucion_m }: { evalscript: string; resolucion_m: number },
): Record<string, unknown> {
  const latMedia =
    contorno.reduce((s, p) => s + p.lat, 0) / Math.max(1, contorno.length);
  const cosLat = Math.max(0.01, Math.cos((latMedia * Math.PI) / 180));
  const resy = resolucion_m / 110_540;
  const resx = resolucion_m / (111_320 * cosLat);

  const anillo = contorno.map((p) => [p.lng, p.lat]);
  const primero = anillo[0];
  if (primero) anillo.push(primero);

  return {
    input: {
      bounds: {
        geometry: { type: 'Polygon', coordinates: [anillo] },
        properties: { crs: 'http://www.opengis.net/def/crs/OGC/1.3/CRS84' },
      },
      data: [
        {
          type: 'sentinel-2-l2a',
          dataFilter: { mosaickingOrder: 'leastCC' },
        },
      ],
    },
    aggregation: {
      timeRange: { from: desdeISO, to: hastaISO },
      aggregationInterval: { of: `P${DIAS_INTERVALO}D` },
      evalscript,
      resx,
      resy,
    },
  };
}

/** El pedido del espejo de agua: el NDWI, a 10 m. */
export function cuerpoDelPedido(
  contorno: readonly PuntoPredio[],
  desdeISO: string,
  hastaISO: string,
): Record<string, unknown> {
  return cuerpoEstadistica(contorno, desdeISO, hastaISO, {
    evalscript: evalscriptAgua(), resolucion_m: RESOLUCION_M,
  });
}

// ─── La respuesta ─────────────────────────────────────────────────────────────

/** Lo que la Statistical API devuelve para un intervalo, en lo que acá se usa. */
interface BandaCruda {
  stats?: {
    mean?: number;
    sampleCount?: number;
    noDataCount?: number;
  };
}

interface IntervaloCrudo {
  interval?: { from?: string; to?: string };
  outputs?: Record<string, { bands?: Record<string, BandaCruda> }>;
  error?: unknown;
}

/** Una fecha medida. */
export interface MedicionAgua {
  /** Comienzo del intervalo, en ISO. */
  desde: string;
  /** Qué parte del predio no tapó la nube, en por ciento. */
  cobertura_clara_pct: number;
  /** Fracción de agua sobre lo despejado, de 0 a 1. `null` si no se vio nada. */
  fraccion_agua: number | null;
  /**
   * Hectáreas de espejo sobre lo despejado, o `null` cuando la fecha no da
   * para una medición: demasiada nube, o un espejo más chico que el error de
   * borde.
   */
  espejo_ha: number | null;
  /** Por qué no hay número, cuando no lo hay. */
  motivo: 'nube' | 'espejo_chico' | null;
}

function numero(v: unknown): number | null {
  return typeof v === 'number' && Number.isFinite(v) ? v : null;
}

/**
 * Pasa la respuesta cruda a mediciones.
 *
 * `areaPredioHa` tiene que venir de `calcularMetricas`, que es donde vive el
 * área del predio. Este módulo no la calcula: multiplicar una fracción por un
 * área es su trabajo, decidir cuánto mide el predio no.
 *
 * Un intervalo sin imagen no aparece en la respuesta, así que la serie puede
 * tener menos fechas que intervalos pedidos. Eso no es un error: es que no pasó
 * el satélite o no hubo nada que mosaiquear.
 */
export function interpretarRespuesta(
  crudo: unknown,
  areaPredioHa: number,
): MedicionAgua[] {
  const data = (crudo as { data?: unknown })?.data;
  if (!Array.isArray(data)) return [];

  const salida: MedicionAgua[] = [];

  for (const item of data as IntervaloCrudo[]) {
    if (!item || item.error) continue;
    const desde = item.interval?.from;
    if (typeof desde !== 'string' || !desde) continue;

    const agua = item.outputs?.['agua']?.bands?.['B0']?.stats;
    const predio = item.outputs?.['predio']?.bands?.['B0']?.stats;
    if (!agua || !predio) continue;

    const fraccion = numero(agua.mean);
    // La media de `predio` es la fracción despejada: la salida vale 1 donde el
    // píxel está despejado y su máscara es el predio entero.
    const despejada = numero(predio.mean);
    const muestras = numero(predio.sampleCount);
    const fueraDelPredio = numero(predio.noDataCount);
    if (despejada === null || muestras === null || fueraDelPredio === null) continue;
    // Un intervalo sin un solo píxel adentro del predio no es una medición con
    // cero agua: es una geometría que no cayó sobre la imagen.
    if (muestras - fueraDelPredio <= 0) continue;

    const coberturaPct = Math.max(0, Math.min(100, despejada * 100));

    if (coberturaPct < COBERTURA_MINIMA_PCT) {
      salida.push({
        desde,
        cobertura_clara_pct: Math.round(coberturaPct),
        fraccion_agua: fraccion,
        espejo_ha: null,
        motivo: 'nube',
      });
      continue;
    }
    if (fraccion === null) continue;

    const observadaHa = areaPredioHa * despejada;
    const espejoHa = fraccion * observadaHa;

    if (espejoHa > 0 && espejoHa < AREA_MINIMA_HA) {
      salida.push({
        desde,
        cobertura_clara_pct: Math.round(coberturaPct),
        fraccion_agua: fraccion,
        espejo_ha: null,
        motivo: 'espejo_chico',
      });
      continue;
    }

    salida.push({
      desde,
      cobertura_clara_pct: Math.round(coberturaPct),
      fraccion_agua: fraccion,
      espejo_ha: Math.round(espejoHa * 100) / 100,
      motivo: null,
    });
  }

  return salida.sort((a, b) => a.desde.localeCompare(b.desde));
}

// ─── Lo que hay para decir ─────────────────────────────────────────────────────

export const PLANTILLAS_SATELITE = {
  sin_fechas:
    'En ese período no hubo ninguna imagen utilizable del predio.',
  solo_nube:
    'Las {fechas} fechas con imagen quedaron tapadas por nubes. No hay medición, pero tampoco quiere decir que no haya agua.',
  ultima:
    'El {fecha} había {ha} ha de espejo de agua adentro del predio.',
  subio:
    'El espejo creció de {antes} a {ahora} ha entre el {fecha_antes} y el {fecha_ahora}.',
  bajo:
    'El espejo bajó de {antes} a {ahora} ha entre el {fecha_antes} y el {fecha_ahora}.',
  estable:
    'El espejo se mantuvo cerca de {ha} ha entre el {fecha_antes} y el {fecha_ahora}.',
  espejo_chico:
    'Hay agua adentro del predio, pero el espejo es más chico que {minimo} ha y a 10 m por píxel eso es todo borde: se ve que está, no cuánto mide.',
  nada:
    'No se detectó agua abierta adentro del predio en ninguna de las {fechas} fechas despejadas.',
} as const;

/** Lo que hay que ir a mirar, cuando el dato lo amerita. */
export const PLANTILLAS_IR_A_VER = {
  subio:
    'Si el agua subió, es el momento de ver hasta dónde llegó y si el vertedero trabajó. Sacá la foto desde el mismo lugar de la vez anterior.',
  bajo:
    'Una bajada fuerte puede ser consumo, evaporación o una pérdida. Mirá el pie del muro y el vaso.',
} as const;

export interface AvisoEspejo {
  aviso: Aviso;
  /** Qué ir a ver, cuando corresponde. */
  mirar: Aviso | null;
}

/**
 * Cuánto tiene que cambiar el espejo para que valga la pena nombrarlo.
 *
 * Un 10 % de diferencia entre dos fechas está dentro de lo que mueve el borde
 * de un píxel, así que abajo de eso la serie se lee como estable. No es un
 * umbral publicado: es el piso de lo que esta medición distingue.
 */
export const CAMBIO_MINIMO_FRACCION = 0.1;

/**
 * Lo que la serie tiene para decir.
 *
 * Es una función del conjunto: la última medición, y si el espejo se movió
 * entre la primera y la última de las fechas que sí midieron.
 */
export function evaluarEspejo(mediciones: readonly MedicionAgua[]): AvisoEspejo[] {
  if (mediciones.length === 0) {
    return [{ aviso: { clave: PLANTILLAS_SATELITE.sin_fechas }, mirar: null }];
  }

  const medidas = mediciones.filter((m) => m.espejo_ha !== null);
  const chicas = mediciones.filter((m) => m.motivo === 'espejo_chico');

  if (medidas.length === 0) {
    if (chicas.length > 0) {
      return [{
        aviso: {
          clave: PLANTILLAS_SATELITE.espejo_chico,
          datos: { minimo: AREA_MINIMA_HA },
        },
        mirar: null,
      }];
    }
    return [{
      aviso: {
        clave: PLANTILLAS_SATELITE.solo_nube,
        datos: { fechas: mediciones.length },
      },
      mirar: null,
    }];
  }

  const avisos: AvisoEspejo[] = [];
  const ultima = medidas[medidas.length - 1]!;
  const primera = medidas[0]!;

  if (ultima.espejo_ha === 0 && medidas.every((m) => m.espejo_ha === 0)) {
    return [{
      aviso: {
        clave: PLANTILLAS_SATELITE.nada,
        datos: { fechas: medidas.length },
      },
      mirar: null,
    }];
  }

  avisos.push({
    aviso: {
      clave: PLANTILLAS_SATELITE.ultima,
      datos: { fecha: ultima.desde.slice(0, 10), ha: ultima.espejo_ha! },
    },
    mirar: null,
  });

  if (medidas.length >= 2) {
    const antes = primera.espejo_ha!;
    const ahora = ultima.espejo_ha!;
    const base = Math.max(antes, ahora);
    const cambio = base > 0 ? Math.abs(ahora - antes) / base : 0;
    const fechas = {
      fecha_antes: primera.desde.slice(0, 10),
      fecha_ahora: ultima.desde.slice(0, 10),
    };

    if (cambio < CAMBIO_MINIMO_FRACCION) {
      avisos.push({
        aviso: {
          clave: PLANTILLAS_SATELITE.estable,
          datos: { ha: ahora, ...fechas },
        },
        mirar: null,
      });
    } else if (ahora > antes) {
      avisos.push({
        aviso: {
          clave: PLANTILLAS_SATELITE.subio,
          datos: { antes, ahora, ...fechas },
        },
        mirar: { clave: PLANTILLAS_IR_A_VER.subio },
      });
    } else {
      avisos.push({
        aviso: {
          clave: PLANTILLAS_SATELITE.bajo,
          datos: { antes, ahora, ...fechas },
        },
        mirar: { clave: PLANTILLAS_IR_A_VER.bajo },
      });
    }
  }

  return avisos;
}

// ─── El pedido desde la pantalla ──────────────────────────────────────────────

export interface SerieEspejo {
  mediciones: MedicionAgua[];
  /** Los años de las imágenes, para la atribución que pide la licencia. */
  anios: number[];
  fuente: string;
  /** La fórmula que la Legal Notice de Copernicus exige, sin el año. */
  atribucion: string;
}

/**
 * Trae la serie del proxy.
 *
 * Devuelve `null` cuando la etapa está apagada, que es distinto de fallar: la
 * pantalla no dibuja nada en vez de mostrar el aviso de una falla que no hay.
 */
export async function obtenerEspejo(
  proyectoId: string,
  meses = 12,
): Promise<SerieEspejo | null> {
  const r = await fetch(
    `/api/satelite?proyecto=${encodeURIComponent(proyectoId)}&meses=${meses}`,
  );
  if (r.status === 404) return null;
  if (!r.ok) {
    const cuerpo = (await r.json().catch(() => null)) as { error?: string } | null;
    throw new Error(cuerpo?.error ?? 'No se pudo medir el espejo de agua.');
  }
  return (await r.json()) as SerieEspejo;
}

/** Los años distintos que aparecen en una serie, en orden. */
export function aniosDeLaSerie(mediciones: readonly MedicionAgua[]): number[] {
  const vistos = new Set<number>();
  for (const m of mediciones) {
    const anio = Number(m.desde.slice(0, 4));
    if (Number.isFinite(anio) && anio > 2000) vistos.add(anio);
  }
  return [...vistos].sort((a, b) => a - b);
}

/**
 * `[2017, 2018, 2019, 2021]` → `2017–2019, 2021`.
 *
 * La licencia pide nombrar los años de las imágenes, y una serie de diez no
 * necesita diez números. El hueco se conserva: no se dice 2017–2021 si falta uno.
 */
export function rangoDeAnios(anios: readonly number[]): string {
  const orden = [...new Set(anios)].sort((a, b) => a - b);
  const tramos: [number, number][] = [];
  for (const a of orden) {
    const ultimo = tramos.at(-1);
    if (ultimo && ultimo[1] === a - 1) ultimo[1] = a;
    else tramos.push([a, a]);
  }
  return tramos.map(([a, b]) => (a === b ? `${a}` : `${a}–${b}`)).join(', ');
}

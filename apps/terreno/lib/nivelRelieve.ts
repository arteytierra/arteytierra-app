/**
 * Para qué alcanza el relieve con el que se trazó: reconocer el lugar, elegir un
 * trazado o replantear una obra.
 *
 * Es una sola función y la leen el panel de Keyline y el informe. Lo que se guarda
 * con el proyecto es el dato —qué fuente y cada cuántos metros— y nunca el nivel:
 * un nivel guardado se desactualiza el día que cambie un corte.
 *
 * ── De dónde salen los cortes ───────────────────────────────────────────────
 * Son un criterio de acequia y no una norma publicada. Lo que los sostiene:
 *
 * - **15 m de terreno para anteproyecto.** Zhang y Montgomery (1994, «Digital
 *   elevation model grid size, landscape representation, and hydrologic
 *   simulations», Water Resources Research 30(4)) compararon celdas de 2 a 90 m:
 *   con 10 m el camino del agua mejora mucho contra 30 y 90. Quince es el paso
 *   abierto más cercano a eso.
 * - **3 m y medición propia para replantear.** Un surco Keyline se sostiene con
 *   derivas de 0,2 a 0,5 %: son centímetros en veinte metros. Ningún modelo
 *   nacional promete eso, aunque tenga 50 cm de paso, así que el último nivel
 *   pide un relevamiento del lugar y no sólo un paso fino.
 *
 * ── Qué paso se mira ────────────────────────────────────────────────────────
 * El efectivo: el mayor entre el del modelo y el de la grilla. Un modelo de 2 m
 * leído cada 20 porque el predio es grande vale como uno de 20.
 */
import type { Aviso } from './aviso';
import {
  ETIQUETA_RELIEVE, PASO_RELIEVE, esDeSuperficie, ladoMayorM, pasoEfectivoM, pasoFuenteM, recuadroDelPredio,
  type FuenteRelieve, type GrillaElevacion,
} from './grillaElevacion';

/** Con qué relieve se hizo una cuenta. Es lo que se guarda. */
export interface RelieveUsado {
  fuente: FuenteRelieve;
  /** Cada cuánto mide el modelo, en metros. */
  paso_fuente_m: number;
  /** Cada cuánto se leyó de verdad, en metros. */
  paso_m: number;
}

export type NivelRelieve = 'reconocimiento' | 'anteproyecto' | 'replanteo';

export interface NivelDeclarado {
  nivel: NivelRelieve;
  /** Con qué relieve se trazó, y por qué da ese nivel. */
  porque: Aviso[];
  alcanza: Aviso;
  siguiente: Aviso;
}

/** Metros. Ver el encabezado. */
export const PASO_ANTEPROYECTO_M = 15;
export const PASO_REPLANTEO_M = 3;

export const ROTULO_NIVEL: Record<NivelRelieve, string> = {
  reconocimiento: 'Reconocimiento',
  anteproyecto:   'Anteproyecto',
  replanteo:      'Replanteo de obra',
};

export const PLANTILLAS_NIVEL = {
  superficie: '{modelo} tiene una cota cada {paso} m y mide lo primero que encuentra desde arriba: donde hay árboles, es la copa.',
  terreno: '{modelo} es un modelo del suelo, con una cota cada {paso} m.',
  estimado: '{modelo} estima el suelo con un modelo, una cota cada {paso} m. Donde hay monte la altura está deducida y no medida: ahí tomá el trazado como un reconocimiento.',
  propio: 'Es un relieve propio del proyecto, con una cota cada {paso} m.',
  muestreo: 'En un terreno de este tamaño no se usan todas: se lee una cada {paso} m.',
  sin_anotar: 'Este trazado se hizo antes de que la app anotara con qué relieve. Calculalo otra vez para saberlo.',
  alcanza_reconocimiento: 'Alcanza para leer el paisaje: dónde están los valles y los lomos, y por dónde anda el keypoint. No alcanza para estacar.',
  alcanza_anteproyecto: 'Alcanza para elegir el trazado y comparar alternativas. No alcanza para estacar.',
  alcanza_replanteo: 'Alcanza para llevar el trazado al campo, si el archivo mide el suelo y no las copas. Antes de mover tierra, controlá algunas cotas con nivel.',
  sigue_anteproyecto: 'Para subir de nivel: un vuelo de dron, un relevamiento o, en la Argentina, la hoja de 5 m del MDE-Ar del IGN. Se carga desde {menu} → {item}.',
  sigue_replanteo: 'Para estacar: un vuelo de dron, una estación total o un RTK, con una cota cada {tope} m o menos. Se carga desde {menu} → {item}.',
  sigue_por_partes: 'El archivo es más fino que lo que se usa: trabajá el terreno por partes y se aprovecha entero.',
  sigue_obra: 'Lo que sigue es el campo: marcar la directriz y controlarla con nivel.',
} as const;

const DONDE_SE_CARGA = { menu: 'Importar', item: 'MDE propio (relieve)' };

export function relieveDeGrilla(g: GrillaElevacion | null | undefined): RelieveUsado | null {
  if (!g) return null;
  return { fuente: g.fuente ?? 'terrarium', paso_fuente_m: pasoFuenteM(g), paso_m: pasoEfectivoM(g) };
}

/** Nodos en el lado mayor con que la app arma el relieve si nadie pide otra cosa. */
const NODOS_DE_LA_APP = 120;

/**
 * El relieve de un proyecto guardado antes de que se anotara. Sale de lo que la
 * topografía declara, con el paso de la grilla que la app usa por defecto.
 */
export function relieveDeTopografia(
  topo: { fuenteRelieve?: FuenteRelieve; pasoFuenteM?: number } | null | undefined,
  mojones: ReadonlyArray<{ lat: number; lng: number }>,
): RelieveUsado | null {
  if (!topo?.fuenteRelieve || mojones.length < 3) return null;
  const paso_fuente_m = topo.pasoFuenteM ?? PASO_RELIEVE[topo.fuenteRelieve];
  const lado = ladoMayorM(recuadroDelPredio(mojones));
  return { fuente: topo.fuenteRelieve, paso_fuente_m, paso_m: Math.max(paso_fuente_m, lado / (NODOS_DE_LA_APP - 1)) };
}

/** Lo que el panel de Keyline guarda y hace falta para saber con qué trazó. */
interface TrazadoGuardado {
  res?: unknown; patron?: unknown;
  relieveRes?: RelieveUsado | null; relievePatron?: RelieveUsado | null;
}

const ORDEN: Record<NivelRelieve, number> = { reconocimiento: 0, anteproyecto: 1, replanteo: 2 };

function nivelDe(r: RelieveUsado): NivelRelieve {
  if (esDeSuperficie(r.fuente) || r.paso_m > PASO_ANTEPROYECTO_M) return 'reconocimiento';
  return r.fuente === 'usuario' && r.paso_m <= PASO_REPLANTEO_M ? 'replanteo' : 'anteproyecto';
}

/** El nivel de un relieve, con su porqué y con lo que conviene hacer después. */
export function nivelDeRelieve(r: RelieveUsado): NivelDeclarado {
  const nivel = nivelDe(r);
  const P = PLANTILLAS_NIVEL;
  const paso = aLaVista(r.paso_fuente_m);
  const diezmado = r.paso_m > r.paso_fuente_m * 1.5;
  const porque: Aviso[] = [
    r.fuente === 'usuario'
      ? { clave: P.propio, datos: { paso } }
      : {
          clave: esDeSuperficie(r.fuente) ? P.superficie : r.fuente === 'gem15' ? P.estimado : P.terreno,
          datos: { paso }, rotulos: { modelo: ETIQUETA_RELIEVE[r.fuente] },
        },
    ...(diezmado ? [{ clave: P.muestreo, datos: { paso: aLaVista(r.paso_m) } }] : []),
  ];
  // Un archivo propio que subiría de nivel con sólo leerlo entero no necesita otro vuelo.
  const porPartes = r.fuente === 'usuario' && diezmado
    && ORDEN[nivelDe({ ...r, paso_m: r.paso_fuente_m })] > ORDEN[nivel];
  const siguiente: Aviso = nivel === 'replanteo' ? { clave: P.sigue_obra }
    : porPartes ? { clave: P.sigue_por_partes }
    : nivel === 'anteproyecto' ? { clave: P.sigue_replanteo, datos: { tope: PASO_REPLANTEO_M }, rotulos: DONDE_SE_CARGA }
    : { clave: P.sigue_anteproyecto, rotulos: DONDE_SE_CARGA };
  return { nivel, porque, alcanza: { clave: P[`alcanza_${nivel}`] }, siguiente };
}

/** Un decimal abajo de 10 m; entero arriba. */
function aLaVista(m: number): number {
  return m < 1 ? Math.round(m * 100) / 100 : m < 10 ? Math.round(m * 10) / 10 : Math.round(m);
}

/**
 * El nivel que se dice de un proyecto, en el panel y en el informe.
 *
 * Manda el relieve con que se hizo el trazado que se está mirando, y no el que
 * está cargado ahora: importar un vuelo no mejora unas líneas que ya se habían
 * calculado con otro. Con el keypoint y el patrón hechos sobre relieves distintos
 * vale el más flojo. Sin trazado, el del relieve activo.
 */
export function nivelDelKeyline(
  trazado: unknown, activo: RelieveUsado | null | undefined,
): NivelDeclarado | null {
  const k = (trazado && typeof trazado === 'object' ? trazado : {}) as TrazadoGuardado;
  const usados = [
    ...(k.res ? [k.relieveRes] : []),
    ...(k.patron ? [k.relievePatron] : []),
  ];
  if (usados.length === 0) return activo ? nivelDeRelieve(activo) : null;
  if (!usados.every(esRelieveUsado)) {
    const P = PLANTILLAS_NIVEL;
    return {
      nivel: 'reconocimiento', porque: [{ clave: P.sin_anotar }], alcanza: { clave: P.alcanza_reconocimiento },
      siguiente: { clave: P.sigue_anteproyecto, rotulos: DONDE_SE_CARGA },
    };
  }
  return usados.map(nivelDeRelieve).reduce((a, b) => (ORDEN[b.nivel] < ORDEN[a.nivel] ? b : a));
}

/** Lo guardado viene de un `jsonb`: se mira antes de imprimirlo. */
export function esRelieveUsado(v: unknown): v is RelieveUsado {
  const r = v as Partial<RelieveUsado> | null | undefined;
  return !!r && typeof r === 'object' && typeof r.fuente === 'string' && r.fuente in PASO_RELIEVE
    && Number.isFinite(r.paso_fuente_m) && Number.isFinite(r.paso_m);
}

/**
 * El nivel de un proyecto guardado, que es lo que lee el informe compartido. Es la
 * misma cuenta que hace el mapa con lo que tiene en memoria.
 */
export function nivelDelProyecto(
  meta: Record<string, unknown>,
  topo: Parameters<typeof relieveDeTopografia>[0],
  mojones: Parameters<typeof relieveDeTopografia>[1],
): NivelDeclarado | null {
  const paneles = meta['panel_inputs'];
  const trazado = paneles && typeof paneles === 'object' ? (paneles as Record<string, unknown>)['keyline'] : null;
  const activo = meta['relieve_activo'];
  return nivelDelKeyline(trazado, esRelieveUsado(activo) ? activo : relieveDeTopografia(topo, mojones));
}

/**
 * Análisis de suelo, multi-fuente.
 *
 * El piso global es SoilGrids (ISRIC), para cualquier punto del planeta. Es un
 * modelo que interpola perfiles dispersos, así que el agua útil y el grupo
 * hidrológico salen de pedotransferencia Saxton & Rawls (2006) a partir de la
 * textura. https://www.isric.org/explore/soilgrids
 *
 * Llega por dos caminos con distinto paso de grilla —1 km leyendo los rásters,
 * 250 m por la API de consulta— y cuál contestó lo dice `fuente`. La pantalla
 * no lo adivina: lo lee de ahí. Los dos números viven en `sueloFuentes.ts`.
 *
 * Donde existe un relevamiento nacional de campo se usa ése. Hoy: SSURGO
 * (USDA-NRCS) en Estados Unidos, con perfiles descriptos horizonte por horizonte
 * y agua útil, conductividad y grupo hidrológico medidos. Qué fuente le toca a
 * cada punto lo decide `lib/sueloFuentes.ts`; ahí está también cómo sumar otra.
 *
 * Todo esto es orientativo y no reemplaza un análisis de laboratorio.
 */
import { formatearNumero } from '@arteytierra/i18n/numeros';
import { Falla } from './falla';
import { fuentesNacionalesSuelo, pasoSueloTexto, PASO_SUELO_M } from './sueloFuentes';
import { detectarSueloOrganico, type SueloOrganico } from './sueloOrganico';
import { detectarSueloExpansivo, type SueloExpansivo } from './sueloExpansivo';
import { obtenerRocaMadre, type RocaMadre } from './rocaMadre';
import { claseTexturaUSDA, nombreTextura } from './textura';

/** Una capa del perfil, con propiedades e hidráulica derivada. */
export interface CapaSuelo {
  label:         string;   // '0-5cm'
  prof_top:      number;   // cm
  prof_bot:      number;   // cm
  espesor_mm:    number;
  ph:            number;
  carbono_org:   number;   // g/kg
  arcilla:       number;   // %
  arena:         number;   // %
  limo:          number;   // %
  densidad_ap:   number;   // g/cm³
  nitrogeno:     number;   // g/kg
  clase_textura: string;
  // Hidráulica (Saxton-Rawls) — fracciones volumétricas (m³/m³)
  pmp:           number;   // punto de marchitez permanente (θ1500)
  cc:            number;   // capacidad de campo (θ33)
  sat:           number;   // saturación (θS)
  awc_frac:      number;   // agua útil = cc − pmp
  awc_mm:        number;   // agua útil de la capa (mm)
  ksat:          number;   // conductividad hidráulica saturada (mm/h)
  /**
   * Capacidad de intercambio catiónico, en cmol(c)/kg de suelo, tamponada a
   * pH 7. Decide, junto con la arcilla, si el suelo es expansivo (ver
   * `lib/sueloExpansivo.ts`).
   *
   * Es **opcional y puede ser `null`**, y eso no es prolijidad: entró el
   * 12/11/2026 y las respuestas que quedaron en la caché de 30 días no la
   * traen. Un cero en su lugar leería una esmectita como caolinita, que es
   * justo el error que el módulo existe para no cometer.
   */
  cec?:          number | null;
  /**
   * Extensibilidad lineal, en % (≡ COLE × 100): cuánto cambia de largo un
   * terrón al secarse. Es la medición directa del hinchamiento y sólo la trae
   * un relevamiento de campo; hoy, SSURGO.
   */
  lep?:          number | null;
}

/** Resumen de agua útil (capacidad de almacenamiento de agua disponible). */
export interface AguaUtilPerfil {
  total_mm_100:  number;   // AWC acumulada 0–100 cm (zona radicular típica)
  total_mm_200:  number;   // AWC acumulada 0–200 cm
  por_capa:      Array<{ label: string; awc_mm: number }>;
  clase:         string;
  color:         'verde' | 'amarillo' | 'rojo';
  descripcion:   string;
}

/** Grupo hidrológico SCS/NRCS (A/B/C/D) para curva número y escorrentía. */
export interface GrupoHidrologico {
  grupo:         'A' | 'B' | 'C' | 'D';
  ksat_min:      number;   // mm/h de la capa más limitante (0–100 cm)
  capa_limitante:string;
  cn_pastura:    number;   // CN de referencia (pastura en buen estado)
  infiltracion:  string;
  descripcion:   string;
}

export interface DatosSuelo {
  lat:           number;
  lng:           number;
  ph:            number;   // pH en agua (0–5 cm, superficial)
  carbono_org:   number;   // Carbono orgánico g/kg (0–5 cm)
  arcilla:       number;   // % arcilla (0–5 cm)
  arena:         number;   // % arena (0–5 cm)
  limo:          number;   // % limo (0–5 cm)
  densidad_ap:   number;   // Densidad aparente g/cm³ (0–5 cm)
  nitrogeno:     number;   // Nitrógeno total g/kg (0–5 cm)
  clase_textura: string;
  interp:        InterpSuelo;
  perfil:        CapaSuelo[];       // 6 capas 0–200 cm
  agua_util:     AguaUtilPerfil;
  grupo_hidro:   GrupoHidrologico;
  /**
   * Turba o suelo orgánico en el punto, o `null` si el perfil no llega al
   * umbral. `null` no afirma que no haya turba: a 1 km la celda promedia y
   * diluye las turberas chicas. Ver `lib/sueloOrganico.ts`.
   */
  organico:      SueloOrganico | null;
  /**
   * Suelo expansivo en el punto, o `null` si no se puede afirmar que lo haya.
   * `null` no dice que no lo sea: la fuente puede no traer CEC, o el valor
   * puede quedar diluido en la celda. Ver `lib/sueloExpansivo.ts`.
   *
   * Importa porque contradice al grupo hidrológico: un suelo que se agrieta
   * infiltra mucho al principio de la temporada y nada después, y el
   * coeficiente anual que alimenta la represa queda sobreestimado.
   */
  expansivo:     SueloExpansivo | null;
  /**
   * Roca de base del punto, o `null` si ningún mapa geológico lo cubre o el
   * servicio no respondió. Nunca hace fallar el análisis de suelo: es una capa
   * que agrega contexto sobre lo que el suelo pudo haber heredado.
   *
   * Ojo con leerla como el material parental: ver `lib/rocaMadre.ts`.
   */
  roca:          RocaMadre | null;
  fuente:        string;
}

export interface InterpItem {
  clase:       string;
  descripcion: string;
  color:       'verde' | 'amarillo' | 'rojo';
}

export interface InterpSuelo {
  ph:         InterpItem;
  carbono:    InterpItem;
  textura:    { clase: string; descripcion: string };
  fertilidad: InterpItem;
  recomendaciones: string[];
}

// ─── SoilGrids API ────────────────────────────────────────────────────────────

interface SoilGridsLayer {
  name:         string;
  unit_measure: { d_factor: number };
  depths: Array<{
    label:  string;
    values: { mean: number | null };
  }>;
}

interface SoilGridsResponse {
  properties: { layers: SoilGridsLayer[] };
  /**
   * Lo agrega nuestro proxy cuando el perfil salió de leer los rásters en vez de
   * la API de consulta de ISRIC (ver `app/api/suelo/route.ts`). Es opcional a
   * propósito: las respuestas guardadas antes de ese cambio son de la API a
   * 250 m y no lo traen, así que la ausencia significa «250 m, API de consulta».
   */
  _acequia?: {
    fuente: 'cog-1000m';
    resolucion_m: number;
    /** Km que hubo que alejarse del punto para encontrar un píxel con dato. */
    desplazamiento_km: number | null;
  };
}

/**
 * Texto de la fuente, con la resolución que el dato realmente tiene.
 *
 * Importa más de lo que parece. La app decía «~250 m» para todo, y desde que el
 * piso global se lee de los rásters agregados eso sería falso en la mayoría de
 * los puntos. Ya nos pasó con el relieve, que anunciaba «SRTM 30 m» mientras
 * usaba un DEM nacional. Si el número salió de una grilla de 1 km, la pantalla
 * dice 1 km.
 */
export function fuenteSoilGrids(meta: SoilGridsResponse['_acequia']): string {
  const paso = pasoSueloTexto(meta ? meta.resolucion_m : PASO_SUELO_M.rest);
  const corrido = meta?.desplazamiento_km
    ? ` · el píxel del punto no tiene dato: el valor es del más cercano con dato, a ${formatearNumero(meta.desplazamiento_km)} km`
    : '';
  return `ISRIC SoilGrids v2.0 (0–200 cm, ${paso}) · agua útil y grupo hidrológico por `
       + `pedotransferencia Saxton-Rawls (2006) — orientativo${corrido}`;
}

/** Lo mismo para el relevamiento de EE. UU.: qué unidad y qué componente contestó. */
export function fuenteSsurgo(u: {
  muname: string; compname: string; comppct: number | null; drenaje: string | null;
}): string {
  return `USDA-NRCS SSURGO · ${u.muname} — componente ${u.compname}`
    + (u.comppct !== null ? ` (${u.comppct}% de la unidad)` : '')
    + (u.drenaje ? ` · drenaje: ${u.drenaje}` : '')
    + ' · agua útil, conductividad y grupo hidrológico medidos a campo'
    + ' · nitrógeno estimado con C:N ≈ 10 — orientativo';
}

/** Profundidades estándar SoilGrids con su rango top/bottom en cm. */
const DEPTHS: Array<{ label: string; top: number; bot: number }> = [
  { label: '0-5cm',     top: 0,   bot: 5   },
  { label: '5-15cm',    top: 5,   bot: 15  },
  { label: '15-30cm',   top: 15,  bot: 30  },
  { label: '30-60cm',   top: 30,  bot: 60  },
  { label: '60-100cm',  top: 60,  bot: 100 },
  { label: '100-200cm', top: 100, bot: 200 },
];

/**
 * Suelo del punto, de la mejor fuente disponible ahí.
 *
 * Donde hay un relevamiento nacional de campo se usa ése —perfiles descriptos
 * por un edafólogo, agua útil y conductividad medidas— y SoilGrids queda como
 * piso global. Si el servicio nacional no responde, o el punto cae fuera de lo
 * relevado, se cae a SoilGrids sin que el usuario tenga que hacer nada: la
 * cobertura de los servicios nacionales es irregular y un hueco no puede
 * significar "no hay datos de suelo".
 *
 * La fuente efectiva viaja en `fuente` y se imprime en el informe.
 */
export async function obtenerSuelo(lat: number, lng: number): Promise<DatosSuelo> {
  // La roca va en paralelo: es otra fuente, no depende del perfil y no tiene
  // por qué esperarlo ni hacerlo esperar. Si falla devuelve null por su cuenta.
  const [datos, roca] = await Promise.all([
    sinOrganico(lat, lng),
    obtenerRocaMadre(lat, lng),
  ]);
  // El orgánico y el expansivo se calculan acá y no en cada builder porque
  // dependen sólo del perfil, y el perfil lo arman igual SoilGrids y SSURGO.
  // Un solo lugar, un solo criterio. El `taxorder` sí es propio de SSURGO y
  // viaja aparte: donde existe, reemplaza a la inferencia.
  const { taxorder, ...limpio } = datos;
  return {
    ...limpio,
    organico:  detectarSueloOrganico(datos.perfil),
    expansivo: detectarSueloExpansivo(datos.perfil, { taxorder }),
    roca,
  };
}

/** Lo que trae el builder: el suelo sin diagnósticos, más el orden taxonómico
 *  cuando la fuente lo conoce. */
type SueloCrudo = Omit<DatosSuelo, 'organico' | 'expansivo' | 'roca'>
  & { taxorder?: string | null };

async function sinOrganico(lat: number, lng: number): Promise<SueloCrudo> {
  for (const f of fuentesNacionalesSuelo(lat, lng)) {
    if (f === 'ssurgo') {
      const d = await desdeSsurgo(lat, lng).catch(() => null);
      if (d) return d;
    }
  }
  return desdeSoilGrids(lat, lng);
}

/** Por qué no hay suelo, cuando la ruta no llegó a explicarlo. */
export const FALLAS_SUELO = {
  codigo: 'El servicio de suelo no respondió ({codigo}). Probá de nuevo en un minuto.',
} as const;

async function desdeSoilGrids(lat: number, lng: number): Promise<SueloCrudo> {
  const url = `/api/suelo?lat=${lat.toFixed(4)}&lng=${lng.toFixed(4)}`;

  // 45 s y no 35: el proxy reintenta hasta tres veces contra ISRIC, que limita
  // por IP y cuelga los pedidos que exceden el cupo (ver app/api/suelo/route.ts).
  // Si el cliente corta antes que el proxy, se pierde el reintento que iba a
  // entrar y el usuario ve un error que ya estaba resuelto del otro lado.
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 45_000);
  try {
    const res = await fetch(url, { signal: controller.signal });
    // Si el proxy se cayó entero la respuesta no es JSON: un SyntaxError crudo
    // en pantalla no le sirve a nadie.
    const json = await res.json().catch(() => null) as (SoilGridsResponse & { error?: string }) | null;
    if (json?.error) throw new Error(json.error);
    if (!res.ok || !json) throw new Falla({ clave: FALLAS_SUELO.codigo, datos: { codigo: res.status } });

    const layers = json.properties.layers;

    // Lee la propiedad `name` en la profundidad índice `di`, aplicando d_factor.
    function val(name: string, di: number): number {
      return valOpt(name, di) ?? 0;
    }

    /**
     * Lo mismo, pero distinguiendo «no hay dato» de «cero».
     *
     * Para el pH o la arcilla el cero de `val` es una simplificación que no
     * hace daño, porque todo lo que los consume ya trata el cero como hueco.
     * Para la CEC sí hace daño: una CEC de cero es arcilla de baja actividad,
     * o sea el diagnóstico contrario al que corresponde, y las respuestas
     * cacheadas antes del 12/11/2026 no traen la capa.
     */
    function valOpt(name: string, di: number): number | null {
      const layer = layers.find(l => l.name === name);
      if (!layer) return null;
      const raw = layer.depths[di]?.values?.mean ?? null;
      if (raw === null) return null;
      const df  = layer.unit_measure.d_factor || 1;
      return Math.round((raw / df) * 100) / 100;
    }

    // ── Construye el perfil (una CapaSuelo por profundidad) ──────────────────
    const perfil: CapaSuelo[] = DEPTHS.map((d, di) => {
      const ph          = val('phh2o', di);
      const carbono_org = val('soc', di);
      const arcilla     = val('clay', di);
      const arena       = val('sand', di);
      const limo        = val('silt', di);
      const densidad_ap = val('bdod', di);
      const nitrogeno   = val('nitrogen', di);
      const cec         = valOpt('cec', di);
      const espesor_mm  = (d.bot - d.top) * 10;

      // Materia orgánica % ≈ SOC% × 1.724 (factor Van Bemmelen). SOC g/kg → %: ÷10.
      const om = (carbono_org / 10) * 1.724;
      const sr = saxtonRawls(arena, arcilla, om);

      return {
        label: d.label, prof_top: d.top, prof_bot: d.bot, espesor_mm,
        ph, carbono_org, arcilla, arena, limo, densidad_ap, nitrogeno,
        clase_textura: clasificarTextura(arcilla, arena, limo),
        pmp: sr.pmp, cc: sr.cc, sat: sr.sat,
        awc_frac: sr.awc_frac,
        awc_mm: Math.round(sr.awc_frac * espesor_mm * 10) / 10,
        ksat: Math.round(sr.ksat * 100) / 100,
        cec,
        // SoilGrids no modela extensibilidad lineal: eso sólo lo mide un
        // relevamiento de campo.
        lep: null,
      };
    });

    const sup = perfil[0]!;   // capa superficial 0–5 cm para el resumen
    const clase_textura = sup.clase_textura;
    const interp = interpretarSuelo(sup.ph, sup.carbono_org, sup.arcilla, sup.arena, clase_textura, sup.nitrogeno);
    const agua_util   = resumirAguaUtil(perfil);
    const grupo_hidro = grupoHidrologico(perfil);

    return {
      lat, lng,
      ph: sup.ph, carbono_org: sup.carbono_org,
      arcilla: sup.arcilla, arena: sup.arena, limo: sup.limo,
      densidad_ap: sup.densidad_ap, nitrogeno: sup.nitrogeno,
      clase_textura, interp, perfil, agua_util, grupo_hidro,
      fuente: fuenteSoilGrids(json._acequia),
    };
  } finally {
    clearTimeout(timer);
  }
}

// ─── SSURGO (USDA-NRCS) ───────────────────────────────────────────────────────

/**
 * Un horizonte tal como lo describe SSURGO: espesor real, no una profundidad
 * estándar. Un perfil puede ser Ap 0–23, A 23–35, Bw 35–84, C 84–200.
 */
export interface HorizonteSsurgo {
  top: number; bot: number;
  arcilla: number; arena: number; limo: number;
  om: number; densidad_ap: number; ph: number;
  /** mm/h, ya convertido desde los µm/s de SSURGO. */
  ksat: number;
  /** Fracciones volumétricas medidas, no estimadas por pedotransferencia. */
  cc: number; pmp: number; awc_frac: number;
  /** CEC a pH 7 en cmol(c)/kg, si el horizonte la tiene descripta. */
  cec?: number | null;
  /** Extensibilidad lineal en %, la medición de campo del hinchamiento. */
  lep?: number | null;
}

/**
 * Perfil de SSURGO llevado a las mismas seis profundidades que usa el resto de
 * la app.
 *
 * Se remapea en vez de exponer los horizontes reales porque todo lo que consume
 * el perfil —agua útil, grupo hidrológico, USLE, swales, criterios de diseño—
 * ya está escrito contra esas seis capas. El valor de cada capa es el promedio
 * de los horizontes que la cruzan, ponderado por cuánto la cruzan.
 */
async function desdeSsurgo(lat: number, lng: number): Promise<SueloCrudo | null> {
  const res = await fetch(`/api/suelo/ssurgo?lat=${lat.toFixed(4)}&lng=${lng.toFixed(4)}`, {
    signal: AbortSignal.timeout(35_000),
  });
  if (!res.ok) return null;

  const json = await res.json() as { Table?: Array<Array<string | null>>; sinDatos?: boolean };
  if (json.sinDatos || !Array.isArray(json.Table) || json.Table.length < 2) return null;

  const [cols, ...filas] = json.Table as Array<Array<string | null>>;
  if (!cols) return null;
  const col = (fila: Array<string | null>, nombre: string): string | null => {
    const i = cols.indexOf(nombre);
    return i < 0 ? null : fila[i] ?? null;
  };
  const num = (v: string | null): number | null => {
    if (v === null || v === '') return null;
    const n = parseFloat(v);
    return isFinite(n) ? n : null;
  };

  const horizontes: HorizonteSsurgo[] = [];
  for (const f of filas) {
    const top = num(col(f, 'hzdept_r')), bot = num(col(f, 'hzdepb_r'));
    const arcilla = num(col(f, 'claytotal_r')), arena = num(col(f, 'sandtotal_r'));
    // Sin espesor o sin textura el horizonte no aporta nada al cálculo: son
    // típicamente horizontes orgánicos superficiales que SSURGO deja en blanco.
    if (top === null || bot === null || bot <= top || arcilla === null || arena === null) continue;

    const cc  = (num(col(f, 'wthirdbar_r'))   ?? 0) / 100;   // % volumétrico → fracción
    const pmp = (num(col(f, 'wfifteenbar_r')) ?? 0) / 100;
    const awc = num(col(f, 'awc_r'));                        // cm/cm, ya es fracción
    horizontes.push({
      top, bot,
      arcilla, arena,
      limo: num(col(f, 'silttotal_r')) ?? Math.max(0, 100 - arcilla - arena),
      om:          num(col(f, 'om_r')) ?? 0,
      densidad_ap: num(col(f, 'dbthirdbar_r')) ?? 0,
      ph:          num(col(f, 'ph1to1h2o_r')) ?? 0,
      ksat:        (num(col(f, 'ksat_r')) ?? 0) * 3.6,        // µm/s → mm/h
      // Estas dos van sin `?? 0`: SSURGO deja la CEC en blanco en muchos
      // horizontes y un cero inventado diría «arcilla de baja actividad».
      cec:         num(col(f, 'cec7_r')),
      lep:         num(col(f, 'lep_r')),
      cc, pmp,
      awc_frac: awc ?? Math.max(0, cc - pmp),
    });
  }
  if (horizontes.length === 0) return null;

  const perfil = perfilSsurgo(horizontes);
  // Sin la capa superficial no hay resumen posible: mejor SoilGrids que un
  // perfil que arranca a 30 cm.
  if (perfil.length === 0 || perfil[0]!.prof_top !== 0) return null;

  const primera = filas[0]!;
  const muname   = col(primera, 'muname')   ?? 'unidad cartográfica sin nombre';
  const compname = col(primera, 'compname') ?? 'componente dominante';
  const comppct  = num(col(primera, 'comppct_r'));
  const hydgrp   = col(primera, 'hydgrp');
  const taxorder = col(primera, 'taxorder');
  const drenaje  = col(primera, 'drainagecl');

  const sup = perfil[0]!;
  const clase_textura = sup.clase_textura;

  return {
    lat, lng,
    ph: sup.ph, carbono_org: sup.carbono_org,
    arcilla: sup.arcilla, arena: sup.arena, limo: sup.limo,
    densidad_ap: sup.densidad_ap, nitrogeno: sup.nitrogeno,
    clase_textura,
    interp: interpretarSuelo(sup.ph, sup.carbono_org, sup.arcilla, sup.arena, clase_textura, sup.nitrogeno),
    agua_util: resumirAguaUtil(perfil),
    grupo_hidro: grupoHidroSsurgo(hydgrp, perfil),
    perfil,
    taxorder,
    fuente: fuenteSsurgo({ muname, compname, comppct, drenaje }),
  };
}

/**
 * Los horizontes reales de SSURGO, llevados a las seis profundidades estándar.
 *
 * Cada capa es el promedio de los horizontes que la cruzan, ponderado por
 * cuánto la cruzan. Las capas que el perfil no alcanza no se inventan: se
 * omiten, y el resto de la app trabaja con las que hay.
 */
/** Promedio ponderado de los horizontes que traen el valor, o `null`. */
function medOpt(
  partes: Array<{ h: HorizonteSsurgo; ov: number }>,
  get: (h: HorizonteSsurgo) => number | null,
): number | null {
  const con = partes.filter(p => get(p.h) !== null);
  if (!con.length) return null;
  const total = con.reduce((a, p) => a + p.ov, 0);
  if (total <= 0) return null;
  return Math.round((con.reduce((a, p) => a + get(p.h)! * p.ov, 0) / total) * 100) / 100;
}

/** Máximo de los horizontes que traen el valor, o `null`. */
function maxOpt(
  partes: Array<{ h: HorizonteSsurgo; ov: number }>,
  get: (h: HorizonteSsurgo) => number | null,
): number | null {
  const vals = partes.map(p => get(p.h)).filter((v): v is number => v !== null);
  return vals.length ? Math.max(...vals) : null;
}

export function perfilSsurgo(horizontes: HorizonteSsurgo[]): CapaSuelo[] {
  const perfil: CapaSuelo[] = [];
  for (const d of DEPTHS) {
    const partes = horizontes
      .map(h => ({ h, ov: Math.min(d.bot, h.bot) - Math.max(d.top, h.top) }))
      .filter(p => p.ov > 0);
    if (partes.length === 0) continue;   // el perfil no llega hasta acá

    const total = partes.reduce((a, p) => a + p.ov, 0);
    const med = (get: (h: HorizonteSsurgo) => number) =>
      Math.round((partes.reduce((a, p) => a + get(p.h) * p.ov, 0) / total) * 100) / 100;

    const espesor_mm = (d.bot - d.top) * 10;
    const arcilla = med(h => h.arcilla), arena = med(h => h.arena), limo = med(h => h.limo);
    const om = med(h => h.om);
    const awc_frac = med(h => h.awc_frac);

    perfil.push({
      label: d.label, prof_top: d.top, prof_bot: d.bot, espesor_mm,
      ph: med(h => h.ph),
      // SSURGO informa materia orgánica, no carbono: SOC% = MO% / 1.724 (Van
      // Bemmelen), y de % a g/kg son diez veces.
      carbono_org: Math.round((om / 1.724) * 10 * 100) / 100,
      arcilla, arena, limo,
      densidad_ap: med(h => h.densidad_ap),
      // SSURGO no mide nitrógeno total. Se estima con C:N ≈ 10, que es la
      // relación corriente en suelos minerales; queda declarado en `fuente`.
      nitrogeno: Math.round((om / 1.724) * 100) / 100,
      clase_textura: clasificarTextura(arcilla, arena, limo),
      pmp: med(h => h.pmp), cc: med(h => h.cc), sat: 0,
      awc_frac,
      awc_mm: Math.round(awc_frac * espesor_mm * 10) / 10,
      ksat: med(h => h.ksat),
      // Estas dos se promedian sólo sobre los horizontes que las traen, y si
      // no las trae ninguno queda `null`. El criterio es distinto para cada
      // una: la CEC se pondera como el resto del perfil, y de la
      // extensibilidad se toma el **máximo**, porque WRB le pide el valor a
      // un horizonte y no al promedio de la capa.
      cec: medOpt(partes, h => h.cec ?? null),
      lep: maxOpt(partes, h => h.lep ?? null),
    });
  }
  return perfil;
}

/**
 * Grupo hidrológico oficial de SSURGO, en vez del derivado de la conductividad.
 *
 * Los grupos dobles (A/D, B/D, C/D) son suelos que se comportan distinto según
 * estén drenados o no: la primera letra vale con drenaje artificial, la segunda
 * sin él. Tomamos la segunda, que es la condición real de un campo que todavía
 * no se intervino y además la conservadora para dimensionar escorrentía.
 */
export function grupoHidroSsurgo(letra: string | null, perfil: CapaSuelo[]): GrupoHidrologico {
  const capas = perfil.filter(c => c.prof_top < 100);
  const lim = capas.reduce((min, c) => (c.ksat < min.ksat ? c : min), capas[0] ?? perfil[0]!);

  const g = (letra ?? '').trim().toUpperCase().split('/').pop();
  if (g !== 'A' && g !== 'B' && g !== 'C' && g !== 'D') return grupoHidrologico(perfil);

  return { grupo: g, ...GRUPOS_HIDRO[g], ksat_min: lim.ksat, capa_limitante: lim.label };
}

// ─── Pedotransferencia Saxton & Rawls (2006) ──────────────────────────────────
// Estima humedad a marchitez (1500 kPa), capacidad de campo (33 kPa),
// saturación y Ksat a partir de arena, arcilla y materia orgánica.
// Entrada: arena/arcilla en %, materia orgánica en % en peso.

function saxtonRawls(arenaPct: number, arcillaPct: number, omPct: number): {
  pmp: number; cc: number; sat: number; awc_frac: number; ksat: number;
} {
  const S  = Math.max(0, Math.min(1, arenaPct / 100));
  const C  = Math.max(0, Math.min(1, arcillaPct / 100));
  const OM = Math.max(0, Math.min(8, omPct));   // válido ~0–8 %

  // θ1500 — marchitez permanente
  const t1500  = -0.024 * S + 0.487 * C + 0.006 * OM + 0.005 * (S * OM) - 0.013 * (C * OM) + 0.068 * (S * C) + 0.031;
  const th1500 = t1500 + (0.14 * t1500 - 0.02);

  // θ33 — capacidad de campo
  const t33  = -0.251 * S + 0.195 * C + 0.011 * OM + 0.006 * (S * OM) - 0.027 * (C * OM) + 0.452 * (S * C) + 0.299;
  const th33 = t33 + (1.283 * t33 * t33 - 0.374 * t33 - 0.015);

  // θ(S-33) — porosidad de aireación
  const tS33  = 0.278 * S + 0.034 * C + 0.022 * OM - 0.018 * (S * OM) - 0.027 * (C * OM) - 0.584 * (S * C) + 0.078;
  const thS33 = tS33 + (0.636 * tS33 - 0.107);

  // θS — saturación
  const thS = th33 + thS33 - 0.097 * S + 0.043;

  // Ksat (mm/h) — modelo de Campbell con exponente B
  const B      = (Math.log(1500) - Math.log(33)) / (Math.log(th33) - Math.log(th1500));
  const lambda = 1 / B;
  const ksatRaw = 1930 * Math.pow(Math.max(0, thS - th33), 3 - lambda);
  const ksat    = Number.isFinite(ksatRaw) ? ksatRaw : 0;

  return {
    pmp: Math.max(0, th1500),
    cc:  Math.max(0, th33),
    sat: Math.max(0, thS),
    awc_frac: Math.max(0, th33 - th1500),
    ksat,
  };
}

// ─── Resumen de agua útil del perfil ──────────────────────────────────────────

/**
 * Las tres lecturas de la reserva de agua útil del primer metro.
 *
 * Vive en el módulo y no adentro de la función porque son oraciones de
 * pantalla: el guardia de textos las declara por nombre y así quedan exigidas
 * en el catálogo. `SuelosPanel` las cierra con `t()` en el borde.
 */
const AGUA_UTIL_CLASES = {
  baja: {
    clase: 'Baja',
    descripcion: 'Poca reserva de agua en el suelo. Riego frecuente y en dosis chicas; priorizar materia orgánica y mulching para aumentar retención.',
    color: 'rojo',
  },
  moderada: {
    clase: 'Moderada',
    descripcion: 'Reserva de agua media. Permite intervalos de riego razonables; cobertura para reducir evaporación.',
    color: 'amarillo',
  },
  alta: {
    clase: 'Alta',
    descripcion: 'Buena reserva de agua útil. Tolera períodos secos más largos entre riegos o lluvias.',
    color: 'verde',
  },
} as const;

/**
 * Los cuatro grupos hidrológicos del SCS/NRCS, con el CN de referencia de
 * pastura en buen estado y lo que cada uno significa.
 *
 * Estaba escrita dos veces —una adentro de `grupoHidrologico`, que deduce el
 * grupo de la Ksat, y otra adentro de `grupoHidroSsurgo`, que lo lee del
 * relevamiento de campo—, y una tabla duplicada se desincroniza. Ahora es una
 * sola y además se puede declarar: las oraciones son de pantalla.
 */
const GRUPOS_HIDRO = {
  A: { cn_pastura: 39, infiltracion: 'Muy alta',  descripcion: 'Suelos arenosos, drenaje libre. Escasa escorrentía, mucha infiltración.' },
  B: { cn_pastura: 61, infiltracion: 'Moderada',  descripcion: 'Suelos franco-arenosos. Infiltración moderada, escorrentía baja-media.' },
  C: { cn_pastura: 74, infiltracion: 'Lenta',     descripcion: 'Suelos franco-arcillosos. Infiltración lenta, escorrentía apreciable.' },
  D: { cn_pastura: 80, infiltracion: 'Muy lenta', descripcion: 'Suelos arcillosos/expansivos. Poca infiltración, alta escorrentía y anegamiento.' },
} as const;

function resumirAguaUtil(perfil: CapaSuelo[]): AguaUtilPerfil {
  const por_capa = perfil.map(c => ({ label: c.label, awc_mm: c.awc_mm }));
  const total_mm_100 = Math.round(perfil.filter(c => c.prof_top < 100).reduce((s, c) => s + c.awc_mm, 0) * 10) / 10;
  const total_mm_200 = Math.round(perfil.reduce((s, c) => s + c.awc_mm, 0) * 10) / 10;

  const { clase, color, descripcion } =
    total_mm_100 < 75  ? AGUA_UTIL_CLASES.baja :
    total_mm_100 < 150 ? AGUA_UTIL_CLASES.moderada :
                         AGUA_UTIL_CLASES.alta;

  return { total_mm_100, total_mm_200, por_capa, clase, color, descripcion };
}

// ─── Grupo hidrológico SCS/NRCS ───────────────────────────────────────────────
// Se asigna por la Ksat de la capa MÁS limitante en los primeros 100 cm.
// Umbrales NRCS (μm/s → mm/h): A>144, B 36–144, C 3.6–36, D<3.6.

function grupoHidrologico(perfil: CapaSuelo[]): GrupoHidrologico {
  const capas = perfil.filter(c => c.prof_top < 100);
  const lim = capas.reduce((min, c) => (c.ksat < min.ksat ? c : min), capas[0]!);
  const k = lim.ksat;

  const grupo =
    k > 144 ? 'A' as const :
    k > 36  ? 'B' as const :
    k > 3.6 ? 'C' as const :
              'D' as const;

  return { grupo, ...GRUPOS_HIDRO[grupo], ksat_min: k, capa_limitante: lim.label };
}

// ─── Clasificación textural USDA ──────────────────────────────────────────────

/**
 * El nombre de la clase textural, de las doce del triángulo USDA.
 *
 * Esto era una escalera de diez salidas sin fuente citada —el comentario decía
 * «(simplificada)»— y el 22/10/2026 se reemplazó por las doce definiciones del
 * **Soil Survey Manual** (USDA Handbook No. 18, 2017), capítulo 3, página 124,
 * leídas del primario. Barrido el triángulo entero en paso de 1 %, la escalera
 * vieja se equivocaba en **1.699 de 5.151 celdas, el 33,0 %**, y dos de las
 * doce clases no salían nunca.
 *
 * Importa más que un rótulo: `lib/usle.ts` indexa la erodabilidad K por este
 * nombre, así que la clase equivocada entraba en el cálculo de erosión. El
 * contrato completo, las definiciones y la verificación están en `textura.ts`.
 */
function clasificarTextura(arc: number, are: number, li: number): string {
  return nombreTextura(claseTexturaUSDA(arc, are, li));
}

// ─── Interpretación agronómica ────────────────────────────────────────────────

/**
 * Las siete lecturas del pH, con lo que hay que hacer en cada una.
 *
 * Los cortes son los de uso corriente en análisis de suelo y el texto es un
 * rótulo de pantalla: vive en el módulo para poder declararse.
 */
const INTERP_PH = {
  extremadamente_acido: { clase: 'Extremadamente ácido', descripcion: 'Toxicidad severa por Al y Mn. Requiere encalado urgente.',            color: 'rojo'     },
  muy_acido:            { clase: 'Muy ácido',            descripcion: 'Posible toxicidad por Al. Encalar para subir a 6,0–6,5.',            color: 'rojo'     },
  acido:                { clase: 'Ácido',                descripcion: 'Aceptable para muchos cultivos. Monitorear micronutrientes.',         color: 'amarillo' },
  neutro:               { clase: 'Neutro',               descripcion: 'Óptimo para la gran mayoría de cultivos.',                           color: 'verde'    },
  levemente_alcalino:   { clase: 'Levemente alcalino',   descripcion: 'Buen rango. Atención a disponibilidad de Zn, Fe y Mn.',              color: 'verde'    },
  alcalino:             { clase: 'Alcalino',             descripcion: 'Puede limitar micronutrientes. Enmiendas con azufre o materia org.', color: 'amarillo' },
  muy_alcalino:         { clase: 'Muy alcalino',         descripcion: 'Riesgo de sodicidad. Consultar especialista.',                       color: 'rojo'     },
} as const;

/** Las cinco lecturas del carbono orgánico. */
const INTERP_CARBONO = {
  muy_bajo: { clase: 'Muy bajo', descripcion: 'Suelo muy degradado. Prioridad: abonos verdes, compost, mulching.',      color: 'rojo'     },
  bajo:     { clase: 'Bajo',     descripcion: 'Bajo MO. Incorporar compost, coberturas y evitar labranza excesiva.',     color: 'amarillo' },
  medio:    { clase: 'Medio',    descripcion: 'Nivel aceptable. Mantener con coberturas y aporte orgánico anual.',      color: 'verde'    },
  alto:     { clase: 'Alto',     descripcion: 'Buen nivel de MO. Indica suelo con actividad biológica activa.',         color: 'verde'    },
  muy_alto: { clase: 'Muy alto', descripcion: 'Excelente. Suelo posiblemente con historial de siembra directa o monte.', color: 'verde'    },
} as const;

/** Lo que la textura le hace al agua, en tres casos. */
const TEXTURA_DESC = {
  arenosa:   'Alta permeabilidad, baja retención de agua y nutrientes. Riego frecuente necesario.',
  arcillosa: 'Alta retención de agua. Riesgo de compactación y anegamiento. Drenar y esponjar.',
  franca:    'Buena estructura. Equilibrio entre retención de agua, drenaje y aireación.',
} as const;

/** Las tres lecturas del índice compuesto de fertilidad. */
const INTERP_FERTILIDAD = {
  alta:  { clase: 'Alta',  descripcion: 'Condiciones favorables. Mantener prácticas actuales.',                               color: 'verde'    },
  media: { clase: 'Media', descripcion: 'Potencial productivo con manejo orgánico y correcciones puntuales.',                 color: 'amarillo' },
  baja:  { clase: 'Baja',  descripcion: 'Suelo degradado o con limitaciones. Trabajo de restauración ecosistémica necesario.', color: 'rojo'     },
} as const;

/** Las siete recomendaciones posibles, cada una con su disparador. */
const RECOMENDACIONES_SUELO = {
  encalar:     'Encalar con calcita o dolomita para subir pH a 6,0–6,5.',
  azufre:      'Aplicar azufre elemental o materia orgánica ácida para bajar pH.',
  compost:     'Incorporar compost maduro, abonos verdes y coberturas permanentes.',
  retencion:   'Aumentar materia orgánica para mejorar retención de agua.',
  subsolado:   'Subsolado o biofumigación para romper piso de arado. Evitar labranza en húmedo.',
  leguminosas: 'Incorporar leguminosas fijadoras de N₂ (abono verde o consociación).',
  mantener:    'Suelo en buen estado. Mantener coberturas y aporte orgánico anual.',
} as const;

function interpretarSuelo(
  ph:  number,
  co:  number,
  arc: number,
  are: number,
  tex: string,
  n:   number,
): InterpSuelo {

  // pH
  const phItem: InterpItem =
    ph < 4.5  ? INTERP_PH.extremadamente_acido :
    ph < 5.5  ? INTERP_PH.muy_acido :
    ph < 6.0  ? INTERP_PH.acido :
    ph <= 7.0 ? INTERP_PH.neutro :
    ph <= 7.5 ? INTERP_PH.levemente_alcalino :
    ph <= 8.5 ? INTERP_PH.alcalino :
                INTERP_PH.muy_alcalino;

  // Carbono orgánico
  const carbonoItem: InterpItem =
    co < 3  ? INTERP_CARBONO.muy_bajo :
    co < 10 ? INTERP_CARBONO.bajo :
    co < 20 ? INTERP_CARBONO.medio :
    co < 35 ? INTERP_CARBONO.alto :
              INTERP_CARBONO.muy_alto;

  // Textura
  const textDesc =
    are > 65 ? TEXTURA_DESC.arenosa :
    arc > 45 ? TEXTURA_DESC.arcillosa :
               TEXTURA_DESC.franca;

  // Fertilidad general (índice compuesto)
  const score =
    (ph >= 5.8 && ph <= 7.5 ? 2 : ph >= 5.0 ? 1 : 0) +
    (co >= 15 ? 2 : co >= 6 ? 1 : 0) +
    (arc >= 10 && arc <= 40 ? 1 : 0) +
    (n  >= 0.8 ? 1 : 0);

  const fertilidadItem: InterpItem =
    score >= 5 ? INTERP_FERTILIDAD.alta :
    score >= 3 ? INTERP_FERTILIDAD.media :
                 INTERP_FERTILIDAD.baja;

  // Recomendaciones específicas
  const recs: string[] = [];
  if (ph < 5.8)  recs.push(RECOMENDACIONES_SUELO.encalar);
  if (ph > 8.0)  recs.push(RECOMENDACIONES_SUELO.azufre);
  if (co < 10)   recs.push(RECOMENDACIONES_SUELO.compost);
  if (are > 65)  recs.push(RECOMENDACIONES_SUELO.retencion);
  if (arc > 45)  recs.push(RECOMENDACIONES_SUELO.subsolado);
  if (n < 0.5)   recs.push(RECOMENDACIONES_SUELO.leguminosas);
  if (recs.length === 0) recs.push(RECOMENDACIONES_SUELO.mantener);

  return {
    ph: phItem,
    carbono: carbonoItem,
    textura: { clase: tex, descripcion: textDesc },
    fertilidad: fertilidadItem,
    recomendaciones: recs,
  };
}

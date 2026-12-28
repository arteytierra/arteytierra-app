/**
 * Datos climáticos históricos. La base es NASA POWER (climatología 1981–2023,
 * grilla de ~50 km, sin clave de API, uso libre), y donde existe una fuente
 * regional más fina —hoy Daymet 1 km en Norteamérica— ésa pisa lluvia,
 * temperatura, radiación y humedad. El viento sale siempre de POWER: es lo
 * único que las regionales no miden. Ver `lib/climaFuentes.ts`.
 * ETP calculada con la fórmula de Hargreaves (sólo necesita T_max, T_min, latitud).
 * Clasificación Köppen-Geiger según Peel et al. (2007).
 * Resultados son valores promedio históricos — orientativos, no de precisión agronómica.
 */
import { formatearNumero } from '@arteytierra/i18n/numeros';
import type { Aviso } from './aviso';
import { fuentesRegionalesClima } from './climaFuentes';
import { diagnosticarAltura, type CorreccionAltura } from './climaAltura';
import { Falla } from './falla';
import { rotuloKoppen } from './koppenTexto';
import { azimutDeRumbo, rosaDelViento, rumboDeAzimut } from './viento';

export {
  GRADIENTE_TERMICO_C_KM, UMBRAL_IGNORAR_M, UMBRAL_AVISO_M,
  deltaTemperaturaC, diagnosticarAltura,
  type CorreccionAltura, type ConfianzaAltura,
} from './climaAltura';

/**
 * Megajoule por kilovatio-hora. Un kWh son 3,6 MJ por definición (1 kW × 3.600 s),
 * así que esto no es una constante empírica y no se ajusta: es el factor que
 * convierte la radiación como la publica POWER —MJ/m²/día— a la unidad con la
 * que se dimensiona un panel —kWh/m²/día—. Mezclarlas pasa desapercibido porque
 * las dos dan números de dos cifras en latitudes medias.
 */
export const MJ_POR_KWH = 3.6;

/**
 * Los doce meses, abreviados.
 *
 * **No se traducen acá.** Este array es a la vez rótulo y dato: `mes` se
 * guarda en el proyecto como parte de la serie mensual, y
 * `heladas.meses_riesgo` / `meses_seguras` se comparan con `includes` sobre
 * estos mismos strings. Traducirlos en el origen rompería la comparación y
 * dejaría proyectos guardados con los meses en el idioma de quien los hizo.
 *
 * El panel los traduce al dibujarlos (`t(m.mes)`), que es lo más tarde
 * posible. Es la regla de la fase 2b —lo que se muestra se traduce, lo que se
 * guarda o se compara, no— cuando el mismo string es las dos cosas.
 */
export const MESES = [
  'Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun',
  'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic',
] as const;
export type MesIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11;

export interface MesDato {
  mes: string;
  precip_mm: number;   // precipitación mensual media (mm)
  tmax_c:    number;   // temperatura máxima media (°C)
  tmin_c:    number;   // temperatura mínima media (°C)
  tmean_c:   number;   // temperatura media (°C)
  etp_mm:    number;   // ETP mensual Hargreaves (mm)
  balance_mm: number;  // balance hídrico = precip - ETP (mm)
  viento_ms: number;   // viento medio (m/s)
  // ── Nuevos (ola 2) ──
  viento_max_ms?: number;  // racha/viento máximo (m/s)
  viento_dir?:    string;  // dirección predominante del mes (rumbo N, NE, …)
  viento_dir_deg?: number; // dirección en grados
  rh_pct?:    number;  // humedad relativa media (%)
  rocio_c?:   number;  // punto de rocío (°C)
  t_range_c?: number;  // amplitud térmica diaria media (°C)
  rad_kwh?:   number;  // radiación solar incidente (kWh/m²/día)
  helada_riesgo?: boolean; // riesgo de helada (tmin medio ≤ 3 °C)
}

export interface Koppen {
  codigo: string;       // ej. 'BSk'
  grupo: string;        // ej. 'Árido'
  descripcion: string;  // ej. 'Estepa fría (semiárido frío)'
}

export interface IndiceAridez {
  valor: number;        // P / ETP anual
  clase: string;        // 'Árido', 'Semiárido', …
}

export interface Heladas {
  meses_riesgo: string[];   // meses con tmin medio ≤ 3 °C
  meses_seguras: string[];  // meses con tmin medio ≤ 0 °C
  periodo_libre: Aviso;    // descripción del período libre de heladas
}

/** Clase Köppen del predio en los tres períodos hosteados. */
export interface DerivaClima {
  pasado:     Koppen | null;
  futuro:     Koppen | null;
  /** La clase ya cambió entre 1961-1990 y 1991-2020. */
  yaCambio:   boolean;
  /** Cambia entre 1991-2020 y 2071-2099 bajo el escenario intermedio. */
  vaACambiar: boolean;
  /** Qué se mueve: el grupo, la estación de lluvias o el rigor térmico. */
  queCambia:  string | null;
  etiquetas:  { pasado: string; presente: string; futuro: string };
}

export interface DatosClima {
  lat: number;
  lng: number;
  precip_anual_mm: number;
  etp_anual_mm:    number;
  tmean_anual_c:   number;
  viento_dir_ppal: string;   // dirección predominante del viento (N, NE, E...)
  /**
   * El mismo rumbo en grados, sin pasar por la rosa de 16 puntas.
   *
   * Existe porque `viento_dir_ppal` redondea a la punta más cercana y pierde
   * hasta 11,25°, y quien dibuja una cuña o orienta una cortina necesita el
   * azimut y no la etiqueta. Antes el consumidor lo recuperaba convirtiendo la
   * etiqueta de vuelta a grados, o sea leyendo el número redondeado.
   */
  viento_dir_ppal_deg?: number;
  /**
   * Concentración de la rosa anual: la longitud resultante media R̄ de la
   * estadística circular, de 0 a 1. Ver `lib/viento.ts`.
   *
   * Sin ella, una dirección predominante de un predio donde el viento entra
   * siempre por el mismo lado y la de un predio donde entra por dos lados
   * opuestos se muestran igual. Córdoba da 0,754 —NE en verano, NO en
   * invierno—; Ámsterdam, 0,902.
   */
  viento_concentracion?: number;
  meses: MesDato[];
  fuente: string;
  weather_spark_url: string;
  // ── Nuevos (ola 2) ──
  rh_anual_pct?:    number;  // humedad relativa media anual (%)
  rad_anual_kwh?:   number;  // radiación media anual (kWh/m²/día)
  amplitud_anual_c?: number; // amplitud térmica media anual (°C)
  viento_medio_ms?: number;  // viento medio anual (m/s)
  viento_max_ms?:   number;  // viento máximo registrado (m/s)
  koppen?:          Koppen;
  /** De dónde salió `koppen`: el mapa de 1 km, o las reglas sobre las medias. */
  koppen_fuente?:   'mapa' | 'calculado';
  /**
   * El Köppen que dan las reglas sobre las medias mensuales, presente sólo
   * cuando mandó el mapa **y los dos no coinciden**. Se guarda para poder
   * mostrar la discrepancia en vez de esconderla: el mapa dice la clase pero no
   * dice por qué, y el calculado sí sabe qué mes seco o qué isoterma la decidió.
   */
  koppen_calculado?: Koppen;
  /**
   * La clase que dio el mapa de 1 km, guardada SIEMPRE que el mapa contestó —
   * también cuando después la pisó el cálculo local porque se calibró la lluvia.
   *
   * No es redundante con `koppen`: la hace falta la deriva. Los tres períodos de
   * `koppen_deriva` son tres lecturas del MISMO mapa, y sólo son comparables
   * entre sí. Si el presente de esa tira se reemplaza por una clase calculada
   * con otro método, la tira deja de medir cómo se mueve el clima y pasa a medir
   * la diferencia entre dos métodos: el panel llegó a mostrar «Cwa → BSk → Cwa»
   * con la leyenda «la clase es la misma en los tres períodos» debajo.
   */
  koppen_mapa?:     Koppen;
  /**
   * Cómo se mueve la clase del predio en el tiempo: dónde estaba (1961-1990),
   * dónde está (1991-2020) y a dónde va (2071-2099, SSP2-4.5). Sale de leer el
   * mismo punto en tres mapas de Beck. Está sólo si el mapa respondió.
   *
   * Es lo único del panel de clima que mira más allá de hoy, y existe por una
   * razón concreta: un monte tarda treinta años en ser monte, así que la especie
   * hay que elegirla para el clima que va a haber, no para el que hay.
   */
  koppen_deriva?:   DerivaClima;
  /**
   * Por qué no hay dato del mapa de 1 km, cuando el motivo NO es que el punto
   * esté fuera del mapa (océano). Sin esto, un mapa caído y un predio en el mar
   * se ven exactamente igual —la app dice "calculado con las medias" y sigue— y
   * la deriva climática desaparece de la pantalla sin que nadie sepa por qué.
   * Que el fallback sea silencioso está bien; que sea invisible, no.
   */
  koppen_mapa_falla?: string;
  aridez?:          IndiceAridez;
  gdd_anual?:       number;  // grados-día de crecimiento base 10 °C
  heladas?:         Heladas;
  mes_mas_seco?:    string;
  mes_mas_humedo?:  string;
  /** Presente si la precipitación fue calibrada con un dato local. */
  calibracion?:     CalibracionPrecip;
  /**
   * Altura, en metros, que la fuente climática le asigna a la celda de la que
   * salieron estos números. La informa NASA POWER en `geometry.coordinates[2]`.
   *
   * No es un dato de color: es el denominador de la corrección por altura. En
   * montaña la celda de ~50 km promedia el valle con la cumbre, y sin esta
   * altura no hay forma de saber en qué punto de ese promedio está el predio.
   */
  altura_celda_m?:  number;
  /**
   * Presente cuando la temperatura fue corregida por la diferencia de altura
   * entre el predio y la celda. Ausente significa que el dato se usa tal cual,
   * ya sea porque el desnivel es despreciable o porque todavía no se conoce la
   * altura del predio — y son dos cosas distintas que la pantalla distingue.
   * Ver `lib/climaAltura.ts`.
   */
  correccion_altura?: CorreccionAltura;
}

/**
 * Calibración manual de la precipitación con un dato local conocido.
 *
 * Por qué: la lluvia de los reanálisis de grilla gruesa (NASA POWER ~50 km,
 * ERA5 ~9-30 km) borra el efecto orográfico. Medido en Aguas Buenas (PR): la
 * grilla da 1121 mm/año donde llueven ~1879 mm (0.60×). El sesgo es errático
 * según el sitio (0.58× a 1.42× en 5 climas probados), así que no hay factor
 * global posible: lo resuelve el dato de la estación que conoce el profesional.
 */
export interface CalibracionPrecip {
  modo:        'anual' | 'mensual';
  anual_mm?:   number;    // total anual conocido → re-escala la curva mensual
  mensual_mm?: number[];  // 12 valores, si se tienen
  fuente?:     string;    // "Estación X (INTA)" — queda registrado en el informe
  /** `chirps` la puso la app sola; `manual` la cargó el usuario y manda. */
  origen?:     'manual' | 'chirps';
}

// ─── CHIRPS (~5 km) ───────────────────────────────────────────────────────────

interface RespuestaCHIRPS {
  estado:   'listo' | 'procesando' | 'no_disponible' | 'error';
  meses?:   number[];
  anual?:   number;
  años?:    number;
  fuente?:  string;
  job?:     string;
  progreso?: number;
}

/**
 * Precipitación mensual de CHIRPS, como calibración lista para aplicar.
 *
 * La lluvia de NASA POWER viene de una grilla de ~50 km y subestima mucho en
 * terreno quebrado (medido: 0.60x en Aguas Buenas, PR). CHIRPS trae ~5 km y da
 * en el clavo (1.01x ahí, 0.96x en Córdoba, 1.00x en Mendoza).
 *
 * La primera consulta de una zona encola un trabajo en ClimateSERV y puede
 * tardar minutos; después queda cacheada y es instantánea. Devuelve `null` si
 * no hay dato (fuera de 50°S–50°N, o si tarda demasiado): el llamador se queda
 * con POWER, que es peor pero existe.
 */
export async function obtenerPrecipCHIRPS(
  lat: number,
  lng: number,
  opts: { señal?: AbortSignal; onProgreso?: (pct: number) => void } = {},
): Promise<CalibracionPrecip | null> {
  const base = `/api/precipitacion?lat=${lat.toFixed(4)}&lng=${lng.toFixed(4)}`;
  const espera = (ms: number) => new Promise(r => setTimeout(r, ms));
  let job: string | undefined;

  // ~2 min de paciencia: alcanza para un trabajo nuevo sin dejar la promesa colgada.
  for (let intento = 0; intento < 25; intento++) {
    if (opts.señal?.aborted) return null;
    let r: RespuestaCHIRPS;
    try {
      const res = await fetch(job ? `${base}&job=${job}` : base, { signal: opts.señal });
      r = await res.json() as RespuestaCHIRPS;
    } catch {
      return null;
    }

    if (r.estado === 'listo' && r.meses?.length === 12) {
      return { modo: 'mensual', mensual_mm: r.meses, fuente: r.fuente ?? 'CHIRPS ~5 km', origen: 'chirps' };
    }
    if (r.estado !== 'procesando') return null;

    job = r.job ?? job;
    opts.onProgreso?.(r.progreso ?? 0);
    await espera(5000);
  }
  return null;
}

// ─── NASA POWER API ───────────────────────────────────────────────────────────

interface PowerResponse {
  properties: {
    parameter: Record<string, Record<string, number>>;
  };
  /**
   * `[lng, lat, altura_m]`. El tercer valor es la altura que POWER le asigna a
   * la celda, y es la pieza que faltaba para corregir la temperatura en montaña.
   * Ver `lib/climaAltura.ts`.
   */
  geometry?: { coordinates?: number[] };
}

const DAYS_IN_MONTH = [31,28,31,30,31,30,31,31,30,31,30,31] as const;
const MONTH_KEYS    = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'] as const;

/**
 * Los doce meses, calculados desde el bloque `properties.parameter` que devuelve
 * el endpoint de climatología de NASA POWER.
 *
 * Existe como función aparte, y exportada, porque hay dos consumidores: el
 * cliente, que pide el dato por `/api/clima` y lo ensambla con Köppen, Daymet
 * y la corrección por altura, y el prediagnóstico público, que lo pide del lado
 * del servidor y no ensambla nada. Escribir el parseo dos veces es la falla que
 * en este repo ya apareció tres veces: el mismo criterio en dos archivos se
 * corrige una vez y sigue mal en el otro.
 *
 * Unidades de entrada: PRECTOTCORR en mm/día, temperaturas en grados Celsius,
 * WS10M en m/s, WD10M en grados desde el norte, RH2M en por ciento,
 * ALLSKY_SFC_SW_DWN en MJ/m²/día. Las de salida son las de `MesDato`.
 */
export function mesesDePower(
  lat: number,
  param: Record<string, Record<string, number>>,
): MesDato[] {
  const precip  = param['PRECTOTCORR'] ?? {};
  const tmean   = param['T2M'] ?? {};
  const tmax    = param['T2M_MAX'] ?? {};
  const tmin    = param['T2M_MIN'] ?? {};
  const viento  = param['WS10M'] ?? {};
  const vientoMx= param['WS10M_MAX'] ?? {};
  const wdir    = param['WD10M'] ?? {};
  const rh      = param['RH2M'] ?? {};
  const rocio   = param['T2MDEW'] ?? {};
  const trange  = param['T2M_RANGE'] ?? {};
  const rad     = param['ALLSKY_SFC_SW_DWN'] ?? {};

  const meses: MesDato[] = MONTH_KEYS.map((key, i) => {
    const days    = DAYS_IN_MONTH[i] ?? 30;
    const precip_mm = (precip[key] ?? 0) * days;  // mm/día → mm/mes
    // Ojo con T2M_MAX/T2M_MIN del endpoint de climatología: NO son la máxima y
    // la mínima medias del mes, son los récords absolutos de toda la serie. En
    // Iowa dan 12,9 °C y −35,5 °C para enero, cuando la máxima media real anda
    // en −2 °C. La media diaria sale de T2M_RANGE, que sí es la amplitud media:
    //   tmax = T2M + rango/2   ·   tmin = T2M − rango/2
    // Importa mucho más de lo que parece: Hargreaves usa √(tmax−tmin), así que
    // tomar los récords infla la ETP entre 1,5× y 1,8× en todo el mundo, y con
    // ella el balance hídrico, el índice de aridez y los meses con helada.
    // Los récords no se guardan: los extremos de verdad —con percentiles y
    // fechas— salen de la serie diaria de ERA5 en `lib/climaExtremos.ts`.
    const record_max = tmax[key];
    const record_min = tmin[key];
    const tmean_c    = tmean[key] ?? ((record_max ?? 0) + (record_min ?? 0)) / 2;
    const rango      = trange[key];
    const tmax_c     = rango !== undefined ? tmean_c + rango / 2 : (record_max ?? tmean_c);
    const tmin_c     = rango !== undefined ? tmean_c - rango / 2 : (record_min ?? tmean_c);
    const viento_ms = viento[key] ?? 0;
    const etp_mm    = calcularETPHargreaves(lat, i as MesIndex, tmax_c, tmin_c, tmean_c);
    const dirDeg    = wdir[key];
    return {
      mes: MESES[i] ?? key,
      precip_mm: Math.round(precip_mm * 10) / 10,
      tmax_c:    Math.round(tmax_c    * 10) / 10,
      tmin_c:    Math.round(tmin_c    * 10) / 10,
      tmean_c:   Math.round(tmean_c   * 10) / 10,
      viento_ms: Math.round(viento_ms * 10) / 10,
      etp_mm:    Math.round(etp_mm    * 10) / 10,
      balance_mm: Math.round((precip_mm - etp_mm) * 10) / 10,
      viento_max_ms:  vientoMx[key] !== undefined ? Math.round(vientoMx[key]! * 10) / 10 : undefined,
      viento_dir:     dirDeg !== undefined ? rumboDeAzimut(dirDeg) : undefined,
      viento_dir_deg: dirDeg !== undefined ? Math.round(dirDeg) : undefined,
      rh_pct:    rh[key]     !== undefined ? Math.round(rh[key]!) : undefined,
      rocio_c:   rocio[key]  !== undefined ? Math.round(rocio[key]!  * 10) / 10 : undefined,
      t_range_c: trange[key] !== undefined ? Math.round(trange[key]! * 10) / 10 : undefined,
      // POWER entrega ALLSKY_SFC_SW_DWN en MJ/m²/día —lo declara el propio
      // `parameters.units` de la respuesta— y el campo de acá es kWh/m²/día, que
      // es la unidad con la que se dimensiona un panel. Sin el 3,6 el panel
      // imprimía 19,4 kWh/m²/día donde el lugar recibe 5,4: un número plausible,
      // 3,6 veces alto y del lado caro. `/api/clima/daymet` ya convertía.
      rad_kwh:   rad[key]    !== undefined ? Math.round((rad[key]! / MJ_POR_KWH) * 100) / 100 : undefined,
      helada_riesgo: tmin_c <= 3,
    };
  });
  return meses;
}

/** Por qué no hay clima, cuando la ruta no llegó a explicarlo. */
export const FALLAS_CLIMA = {
  demora: 'El servidor de clima (NASA POWER) tardó demasiado. Reintentá en unos segundos.',
  codigo: 'El servidor de clima respondió {codigo}. Reintentá en unos segundos.',
} as const;

export async function obtenerClima(lat: number, lng: number): Promise<DatosClima> {
  const url = `/api/clima?lat=${lat.toFixed(4)}&lng=${lng.toFixed(4)}`;

  const res = await fetch(url, { signal: AbortSignal.timeout(35_000) });
  // Si NASA (o el gateway de Vercel por timeout) devuelve un body vacío o no-JSON,
  // res.json() tira "Unexpected end of JSON input". Lo traducimos a algo accionable.
  let json: PowerResponse & { error?: string };
  try {
    json = await res.json() as PowerResponse & { error?: string };
  } catch {
    throw new Falla(res.ok
      ? { clave: FALLAS_CLIMA.demora }
      : { clave: FALLAS_CLIMA.codigo, datos: { codigo: res.status } });
  }
  if (json.error) throw new Error(json.error);
  if (!res.ok) throw new Falla({ clave: FALLAS_CLIMA.codigo, datos: { codigo: res.status } });
  const param = json.properties.parameter;

  // La altura de la celda, que POWER manda y hasta ahora se tiraba. Con ella se
  // corrige la temperatura en montaña; sin ella no se corrige nada.
  const alturaCelda = json.geometry?.coordinates?.[2];
  const altura_celda_m = Number.isFinite(alturaCelda) ? alturaCelda : undefined;

  const meses = mesesDePower(lat, param);
  const wdir  = param['WD10M'] ?? {};

  // Dirección predominante del viento. El valor anual de POWER queda como
  // respaldo: la dirección que se publica la calcula `ensamblar` con los doce
  // meses y media vectorial, para que la etiqueta del panel, la cuña del sector
  // y la cortina salgan todas del mismo número. Ver `lib/viento.ts`.
  const wdirAnual = wdir['ANN'] ?? wdir['JAN'];

  // La clase Köppen sale del mapa de 1 km, no de las medias. Es global y no
  // depende de la fuente de los números, así que se pide una sola vez.
  const { koppen: koppenMapa, deriva: koppenDeriva, falla: koppenFalla } = await obtenerKoppenBeck(lat, lng);

  // Donde hay una fuente regional fina, pisa lo que ella mide mejor y POWER
  // queda de base. El viento sale de POWER siempre: ninguna de las regionales
  // lo mide, y es lo que decide cortinas, secado y confort.
  for (const f of fuentesRegionalesClima(lat, lng)) {
    if (f !== 'daymet') continue;
    const d = await obtenerDaymet(lat, lng);
    if (!d) continue;
    // Daymet es de 1 km y ya resuelve la altura: su temperatura NO se corrige, y
    // por eso este camino no arrastra `altura_celda_m`. Marcar la celda de POWER
    // acá haría que se corrigiera un dato que no lo necesita.
    return ensamblar(
      lat, lng,
      fusionarDaymet(lat, meses, d.meses),
      wdirAnual,
      `${d.fuente} · viento de NASA POWER`,
      koppenMapa,
      koppenDeriva,
      koppenFalla,
    );
  }

  return {
    ...ensamblar(
      lat, lng, meses, wdirAnual,
      'NASA POWER Climatology (promedio 1981–2023)',
      koppenMapa,
      koppenDeriva,
      koppenFalla,
    ),
    altura_celda_m,
  };
}

// ─── Köppen de 1 km (global) ──────────────────────────────────────────────────

/**
 * Por qué no hay clase del mapa. Va adentro de una oración de la pantalla, así
 * que cada motivo es un pedazo fijo que el catálogo puede tener entero.
 */
export const MOTIVOS_KOPPEN = {
  error: 'el mapa respondió con un error',
  sin_clase: 'el mapa respondió sin la clase',
  demora: 'el mapa tardó más de 12 s',
  sin_respuesta: 'no se pudo consultar el mapa',
} as const;

/**
 * Clase Köppen leída del mapa de 1 km de Beck et al. (2023). Devuelve `null`
 * ante cualquier problema —incluido el océano, donde el mapa no tiene clase— y
 * el llamador se queda con el Köppen calculado a partir de las medias.
 *
 * El timeout fue de 3 s mientras del otro lado había **un** archivo: la lectura
 * es una tesela de disco local, del orden del milisegundo una vez abierto. Con
 * la deriva climática pasaron a ser tres, y abrir cada uno significa leer su
 * directorio de teselas (14.365 offsets) — barato en caliente, pero la primera
 * request contra una instancia fría hace eso tres veces sobre un bundle recién
 * descargado. Tres segundos alcanzaban para uno y no para tres, y el síntoma es
 * justo el que no se ve: la clase cae al calculado y la proyección a futuro
 * desaparece de la pantalla, sin error en ningún lado. Doce segundos es la
 * espera peor de un caso frío; el panel ya está pintado mientras tanto.
 */
async function obtenerKoppenBeck(
  lat: number,
  lng: number,
): Promise<{ koppen: Koppen | null; deriva: DerivaClima | null; falla?: string }> {
  const vacio = { koppen: null, deriva: null };
  try {
    const res = await fetch(
      `/api/clima/koppen?lat=${lat.toFixed(4)}&lng=${lng.toFixed(4)}`,
      { signal: AbortSignal.timeout(12_000) },
    );
    if (!res.ok) {
      return { ...vacio, falla: MOTIVOS_KOPPEN.error };
    }
    const json = await res.json() as {
      koppen?: Koppen;
      sinDatos?: boolean;
      deriva?: {
        pasado: Koppen | null; futuro: Koppen | null;
        yaCambio: boolean; vaACambiar: boolean; queCambia: string | null;
        periodos: Record<'pasado' | 'presente' | 'futuro', { etiqueta: string }>;
      };
    };
    // `sinDatos` no es una falla: es el mapa diciendo que ahí no hay clase
    // (océano). Ese caso se queda sin `falla` a propósito.
    if (json.sinDatos) return vacio;
    if (!json.koppen) return { ...vacio, falla: MOTIVOS_KOPPEN.sin_clase };
    const d = json.deriva;
    return {
      koppen: json.koppen,
      deriva: d ? {
        pasado: d.pasado, futuro: d.futuro,
        yaCambio: d.yaCambio, vaACambiar: d.vaACambiar, queCambia: d.queCambia,
        etiquetas: {
          pasado:   d.periodos.pasado.etiqueta,
          presente: d.periodos.presente.etiqueta,
          futuro:   d.periodos.futuro.etiqueta,
        },
      } : null,
    };
  } catch (e) {
    const timeout = e instanceof DOMException && e.name === 'TimeoutError';
    return { ...vacio, falla: timeout ? MOTIVOS_KOPPEN.demora : MOTIVOS_KOPPEN.sin_respuesta };
  }
}

// ─── Daymet 1 km (Norteamérica) ───────────────────────────────────────────────

/** Lo que devuelve `/api/clima/daymet`: acá todos los campos vienen siempre,
 *  a diferencia de `MesDato`, donde varios son opcionales porque POWER puede
 *  no traerlos. */
export interface MesDaymet {
  precip_mm: number;
  tmax_c:    number;
  tmin_c:    number;
  tmean_c:   number;
  t_range_c: number;
  rad_kwh:   number;
  rh_pct:    number;
  rocio_c:   number;
}

interface RespuestaDaymet {
  meses?:    MesDaymet[];
  años?:     number;
  fuente?:   string;
  sinDatos?: boolean;
}

/** Devuelve `null` ante cualquier problema: sin Daymet la app funciona con POWER. */
async function obtenerDaymet(lat: number, lng: number): Promise<{ meses: MesDaymet[]; fuente: string } | null> {
  try {
    const res  = await fetch(`/api/clima/daymet?lat=${lat.toFixed(2)}&lng=${lng.toFixed(2)}`, { signal: AbortSignal.timeout(60_000) });
    if (!res.ok) return null;
    const json = await res.json() as RespuestaDaymet;
    if (json.sinDatos || json.meses?.length !== 12) return null;
    return { meses: json.meses, fuente: json.fuente ?? 'Daymet V4 R1, celda de 1 km' };
  } catch {
    return null;
  }
}

/**
 * Reemplaza en los meses de POWER todo lo que Daymet mide mejor —lluvia,
 * temperatura, radiación y humedad— y recalcula la ETP con las temperaturas
 * nuevas. Lo que Daymet no trae (viento, dirección, récords) queda como estaba.
 */
export function fusionarDaymet(
  lat: number,
  power: MesDato[],
  daymet: MesDaymet[],
): MesDato[] {
  const r1 = (v: number) => Math.round(v * 10) / 10;
  return power.map((m, i) => {
    const d = daymet[i];
    if (!d) return m;
    const etp_mm = calcularETPHargreaves(lat, i as MesIndex, d.tmax_c, d.tmin_c, d.tmean_c);
    return {
      ...m,
      precip_mm: r1(d.precip_mm),
      tmax_c:    r1(d.tmax_c),
      tmin_c:    r1(d.tmin_c),
      tmean_c:   r1(d.tmean_c),
      t_range_c: r1(d.t_range_c),
      rad_kwh:   d.rad_kwh,
      rh_pct:    d.rh_pct,
      rocio_c:   r1(d.rocio_c),
      etp_mm:    r1(etp_mm),
      balance_mm: r1(d.precip_mm - etp_mm),
      helada_riesgo: d.tmin_c <= 3,
    };
  });
}

/** Agrega los doce meses en los totales, índices y clasificaciones del predio. */
function ensamblar(
  lat: number,
  lng: number,
  meses: MesDato[],
  /** El valor anual de WD10M que publica POWER, en grados. Sólo se usa como
   *  respaldo: la dirección que sale a pantalla la decide la rosa de los doce
   *  meses, que es la misma que orienta la cortina. */
  viento_dir_ann_deg: number | undefined,
  fuente: string,
  koppenMapa?: Koppen | null,
  koppenDeriva?: DerivaClima | null,
  koppenFalla?: string,
): DatosClima {
  const precip_anual_mm = Math.round(meses.reduce((s, m) => s + m.precip_mm, 0));
  const etp_anual_mm    = Math.round(meses.reduce((s, m) => s + m.etp_mm,    0));
  const tmean_anual_c   = Math.round(
    (meses.reduce((s, m) => s + m.tmean_c, 0) / 12) * 10,
  ) / 10;

  // ── Agregados nuevos ──
  const prom = (vals: Array<number | undefined>) => {
    const xs = vals.filter((v): v is number => v !== undefined);
    return xs.length ? xs.reduce((s, v) => s + v, 0) / xs.length : undefined;
  };
  const rh_anual_pct    = redondear(prom(meses.map(m => m.rh_pct)), 0);
  const rad_anual_kwh   = redondear(prom(meses.map(m => m.rad_kwh)), 2);
  const amplitud_anual_c= redondear(prom(meses.map(m => m.t_range_c)), 1);
  const viento_medio_ms = redondear(prom(meses.map(m => m.viento_ms)), 1);
  const viento_max_ms   = redondear(Math.max(...meses.map(m => m.viento_max_ms ?? m.viento_ms)), 1);

  // La dirección predominante sale de los doce meses con media vectorial, que es
  // la única manera de promediar direcciones —el promedio aritmético de 350° y
  // 10° es 180°, el norte al revés—. Si la serie no trae ninguna dirección queda
  // el valor anual de POWER, y si tampoco está, no se publica nada: un rumbo
  // inventado acá sale dibujado como una cuña en el plano. Ver `lib/viento.ts`.
  const rosa = rosaDelViento(meses);
  const viento_dir_ppal_deg = rosa?.az_deg ?? viento_dir_ann_deg;
  const viento_dir_ppal = viento_dir_ppal_deg !== undefined
    ? rumboDeAzimut(viento_dir_ppal_deg)
    : '—';

  // El mapa de 1 km manda cuando tiene dato: es un ensamble de fuentes ya
  // clasificado, contra una regla aplicada sobre una celda de ~50 km. Cuando no
  // lo tiene —océano, o el mapa no está disponible— queda el calculado.
  const calculado = clasificarKoppen(lat, meses);
  const koppen = koppenMapa ?? calculado;
  const aridez = clasificarAridez(precip_anual_mm, etp_anual_mm);
  const gdd_anual = Math.round(
    meses.reduce((s, m, i) => s + Math.max(m.tmean_c - 10, 0) * (DAYS_IN_MONTH[i] ?? 30), 0),
  );
  const heladas = estimarHeladas(meses, lat);

  const mesSeco   = meses.reduce((min, m) => (m.precip_mm < min.precip_mm ? m : min), meses[0]!);
  const mesHumedo = meses.reduce((max, m) => (m.precip_mm > max.precip_mm ? m : max), meses[0]!);

  return {
    lat, lng,
    precip_anual_mm, etp_anual_mm, tmean_anual_c,
    viento_dir_ppal, viento_dir_ppal_deg,
    viento_concentracion: rosa?.concentracion,
    meses,
    fuente,
    weather_spark_url: `https://weatherspark.com/y/${encodeURIComponent(`${lat.toFixed(2)},${lng.toFixed(2)}`)}`,
    rh_anual_pct, rad_anual_kwh, amplitud_anual_c, viento_medio_ms, viento_max_ms,
    koppen,
    koppen_fuente: koppenMapa ? 'mapa' : 'calculado',
    koppen_calculado:
      koppenMapa && koppenMapa.codigo !== calculado.codigo ? calculado : undefined,
    koppen_mapa: koppenMapa ?? undefined,
    koppen_deriva: koppenDeriva ?? undefined,
    koppen_mapa_falla: koppenMapa ? undefined : koppenFalla,
    aridez, gdd_anual, heladas,
    mes_mas_seco:   mesSeco.mes,
    mes_mas_humedo: mesHumedo.mes,
  };
}

/**
 * Devuelve una copia de los datos con la precipitación calibrada y **todo lo
 * derivado recomputado**: balance mensual, total anual, aridez, Köppen y meses
 * extremos (todos dependen de la lluvia).
 *
 * Aplicar SIEMPRE sobre los datos crudos: si se encadena sobre un resultado ya
 * calibrado, el factor se multiplica de nuevo.
 */
export function aplicarCalibracionPrecip(
  d: DatosClima,
  cal: CalibracionPrecip | null | undefined,
): DatosClima {
  if (!cal) return d;
  const r1 = (v: number) => Math.round(v * 10) / 10;

  let meses: MesDato[];
  if (cal.modo === 'mensual' && cal.mensual_mm?.length === 12) {
    meses = d.meses.map((m, i) => {
      const p = Math.max(cal.mensual_mm![i] ?? 0, 0);
      return { ...m, precip_mm: r1(p), balance_mm: r1(p - m.etp_mm) };
    });
  } else if (cal.modo === 'anual' && cal.anual_mm && cal.anual_mm > 0 && d.precip_anual_mm > 0) {
    const factor = cal.anual_mm / d.precip_anual_mm;
    meses = d.meses.map(m => {
      const p = m.precip_mm * factor;
      return { ...m, precip_mm: r1(p), balance_mm: r1(p - m.etp_mm) };
    });
  } else {
    return d;
  }

  const precip_anual_mm = Math.round(meses.reduce((s, m) => s + m.precip_mm, 0));
  const mesSeco   = meses.reduce((min, m) => (m.precip_mm < min.precip_mm ? m : min), meses[0]!);
  const mesHumedo = meses.reduce((max, m) => (m.precip_mm > max.precip_mm ? m : max), meses[0]!);

  return {
    ...d,
    meses,
    precip_anual_mm,
    // Acá el calculado le gana al mapa de 1 km, al revés que en `ensamblar`, y
    // es a propósito: calibrar es meter una medición local que ninguna fuente
    // global tiene: si el pluviómetro del predio corre la clase, esa es la
    // información nueva y no tendría sentido taparla con el mapa.
    koppen: clasificarKoppen(d.lat, meses),
    koppen_fuente: 'calculado',
    koppen_calculado: undefined,
    aridez: clasificarAridez(precip_anual_mm, d.etp_anual_mm),
    mes_mas_seco:   mesSeco.mes,
    mes_mas_humedo: mesHumedo.mes,
    calibracion: cal,
    fuente: `${d.fuente} · precipitación calibrada${cal.fuente ? ` con ${cal.fuente}` : ''}`,
  };
}

/**
 * Devuelve una copia de los datos con la temperatura corregida por la diferencia
 * de altura entre el predio y la celda de la fuente, y **todo lo derivado
 * recomputado**: la ETP de Hargreaves, el balance mensual, el total anual de
 * ETP, la aridez, los grados-día, los meses con riesgo de helada y el Köppen
 * calculado. Todos dependen de la temperatura.
 *
 * El método y su rango de validez están en `lib/climaAltura.ts`. Acá sólo se
 * aplica.
 *
 * Devuelve los datos **sin tocar** en tres casos, y los tres son correctos:
 * cuando la fuente no informó la altura de su celda, cuando no se conoce todavía
 * la altura del predio, y cuando el desnivel es menor que el umbral. Un dato sin
 * `correccion_altura` es un dato que se usa tal cual y la pantalla lo dice.
 *
 * Aplicar SIEMPRE sobre los datos crudos y **después** de la calibración de
 * precipitación, porque el balance mensual depende de las dos cosas. Si ya
 * traen corrección, se devuelven intactos: corregir dos veces duplicaría el
 * delta y el resultado seguiría pareciendo razonable, que es justo el error que
 * este archivo existe para no cometer.
 *
 * Lo que la corrección NO hace: cambiar la amplitud térmica diaria. Se le suma
 * el mismo delta a la máxima y a la mínima, así que `t_range_c` queda igual. La
 * amplitud sí crece con la altura, pero no con un gradiente universal, y
 * moverla a ojo cambiaría la ETP —Hargreaves usa √(tmax−tmin)— sin ninguna
 * fuente atrás.
 */
export function aplicarCorreccionAltura(
  d: DatosClima,
  alturaPredioM: number | null | undefined,
): DatosClima {
  if (d.correccion_altura) return d;

  const correccion = diagnosticarAltura(d.altura_celda_m, alturaPredioM);
  if (!correccion || correccion.delta_c === 0) return d;

  const r1 = (v: number) => Math.round(v * 10) / 10;
  const delta = correccion.delta_c;

  const meses: MesDato[] = d.meses.map((m, i) => {
    const tmax_c  = m.tmax_c  + delta;
    const tmin_c  = m.tmin_c  + delta;
    const tmean_c = m.tmean_c + delta;
    const etp_mm  = calcularETPHargreaves(d.lat, i as MesIndex, tmax_c, tmin_c, tmean_c);
    return {
      ...m,
      tmax_c:  r1(tmax_c),
      tmin_c:  r1(tmin_c),
      tmean_c: r1(tmean_c),
      etp_mm:  r1(etp_mm),
      balance_mm: r1(m.precip_mm - etp_mm),
      helada_riesgo: tmin_c <= 3,
    };
  });

  // Se rearma con `ensamblar` para no repetir acá los ocho agregados que
  // dependen de la temperatura. El Köppen del mapa de Beck se le devuelve tal
  // como estaba: es de 1 km y ya resuelve la altura, así que no se recalcula.
  const armado = ensamblar(
    d.lat, d.lng, meses, d.viento_dir_ppal_deg ?? azimutDeRumbo(d.viento_dir_ppal) ?? undefined, d.fuente,
    d.koppen_fuente === 'mapa' ? d.koppen ?? null : null,
    d.koppen_deriva ?? null,
    d.koppen_mapa_falla,
  );

  return {
    ...armado,
    // `ensamblar` no los conoce: se reponen para no perderlos en el camino.
    calibracion:    d.calibracion,
    // La clase del mapa se repone a mano porque a `ensamblar` se le pasa null
    // cuando el dato ya venía calibrado —ahí manda el cálculo local, y está
    // bien—, pero la tira de deriva la sigue necesitando para comparar tres
    // lecturas del mismo mapa.
    koppen_mapa:    d.koppen_mapa,
    altura_celda_m: d.altura_celda_m,
    correccion_altura: correccion,
    fuente: `${d.fuente} · temperatura corregida por altura (${delta > 0 ? '+' : ''}${formatearNumero(delta)} °C)`,
  };
}

function redondear(v: number | undefined, dec: number): number | undefined {
  if (v === undefined || !Number.isFinite(v)) return undefined;
  const f = 10 ** dec;
  return Math.round(v * f) / f;
}

// ─── ETP Hargreaves ───────────────────────────────────────────────────────────

/**
 * ETP mensual con la fórmula de Hargreaves (1985).
 * ETP = 0.0023 × Ra × (Tmax−Tmin)^0.5 × (Tmean+17.8) × días_mes
 * Ra = radiación extraterrestre [MJ/m²/día] calculada para el 15 de cada mes.
 */
function calcularETPHargreaves(
  lat_deg: number,
  mes: MesIndex,
  tmax: number,
  tmin: number,
  tmean: number,
): number {
  const days   = DAYS_IN_MONTH[mes] ?? 30;
  const Ra     = radiacionExtraterrestre(lat_deg, mes); // MJ/m²/día
  const Ra_mm  = Ra / 2.45; // → mm/día equivalente de agua (Hargreaves usa esta unidad)
  const tdiff  = Math.max(tmax - tmin, 0);
  // ETP diaria en mm → multiplicar por días del mes
  const etp_diaria = 0.0023 * Ra_mm * Math.pow(tdiff, 0.5) * (tmean + 17.8);
  return Math.max(etp_diaria * days, 0);
}

/**
 * Ra [MJ/m²/día] para el día 15 de cada mes.
 * Fórmula FAO-56 (Allen et al. 1998).
 */
function radiacionExtraterrestre(lat_deg: number, mes: MesIndex): number {
  const Gsc = 0.082;  // constante solar MJ/m²/min
  const DOY_MID = [17,47,75,105,135,162,198,228,259,289,319,345] as const;
  const doy = DOY_MID[mes] ?? 180;

  const phi = (lat_deg * Math.PI) / 180;
  const dr  = 1 + 0.033 * Math.cos((2 * Math.PI * doy) / 365);
  const delta = 0.409 * Math.sin((2 * Math.PI * doy) / 365 - 1.39);

  const cosWs = -Math.tan(phi) * Math.tan(delta);
  // Clamp para evitar acos fuera de rango (latitudes extremas)
  const ws = Math.acos(Math.max(-1, Math.min(1, cosWs)));

  const Ra =
    (24 * 60) / Math.PI *
    Gsc * dr *
    (ws * Math.sin(phi) * Math.sin(delta) + Math.cos(phi) * Math.cos(delta) * Math.sin(ws));

  return Math.max(Ra, 0);
}

// ─── Köppen-Geiger (Peel et al. 2007) ─────────────────────────────────────────

/** Clasifica el clima según Köppen-Geiger a partir de las medias mensuales. */
export function clasificarKoppen(lat: number, meses: MesDato[]): Koppen {
  const T = meses.map(m => m.tmean_c);
  const P = meses.map(m => m.precip_mm);
  const Pann = P.reduce((s, v) => s + v, 0);
  const Tann = T.reduce((s, v) => s + v, 0) / 12;
  const Thot = Math.max(...T);
  const Tcold = Math.min(...T);
  const Pdry = Math.min(...P);
  const mesesCalidos = T.filter(t => t >= 10).length;

  // Hemisferio: en el sur el verano es ONDEFM (índices 9,10,11,0,1,2)
  const sur = lat < 0;
  const idxVerano = sur ? [9,10,11,0,1,2] : [3,4,5,6,7,8];
  const idxInvierno = sur ? [3,4,5,6,7,8] : [9,10,11,0,1,2];
  const Pverano   = idxVerano.reduce((s, i) => s + (P[i] ?? 0), 0);
  const Pinvierno = idxInvierno.reduce((s, i) => s + (P[i] ?? 0), 0);
  const PsumDry = Math.min(...idxVerano.map(i => P[i] ?? 0));
  const PsumWet = Math.max(...idxVerano.map(i => P[i] ?? 0));
  const PwinDry = Math.min(...idxInvierno.map(i => P[i] ?? 0));
  const PwinWet = Math.max(...idxInvierno.map(i => P[i] ?? 0));

  // Umbral de aridez Pth
  let Pth: number;
  if (Pinvierno >= 0.7 * Pann)      Pth = 2 * Tann;
  else if (Pverano >= 0.7 * Pann)   Pth = 2 * Tann + 28;
  else                              Pth = 2 * Tann + 14;

  let codigo: string;

  // B — Árido
  if (Pann < 10 * Pth) {
    const segundo = Pann < 5 * Pth ? 'W' : 'S';
    const tercero = Tann >= 18 ? 'h' : 'k';
    codigo = `B${segundo}${tercero}`;
  }
  // A — Tropical
  else if (Tcold >= 18) {
    if (Pdry >= 60) codigo = 'Af';
    else if (Pdry >= 100 - Pann / 25) codigo = 'Am';
    else codigo = Pverano >= Pinvierno ? 'Aw' : 'As';
  }
  // C — Templado
  else if (Thot > 10 && Tcold > 0 && Tcold < 18) {
    let p = 'f';
    if (PsumDry < 40 && PsumDry < PwinWet / 3) p = 's';
    else if (PwinDry < PsumWet / 10) p = 'w';
    // 22 °C, no 21: es el umbral de la tabla 1 de Peel et al. (2007), que es la
    // fuente citada arriba y la que usa el mapa de Beck que manda cuando hay
    // dato. Con 21 un lugar de verano templado salía «a», y el rótulo decía
    // «verano cálido» de un verano que no llega.
    const t = Thot >= 22 ? 'a' : mesesCalidos >= 4 ? 'b' : 'c';
    codigo = `C${p}${t}`;
  }
  // D — Continental
  else if (Thot > 10 && Tcold <= 0) {
    let p = 'f';
    if (PsumDry < 40 && PsumDry < PwinWet / 3) p = 's';
    else if (PwinDry < PsumWet / 10) p = 'w';
    const t = Thot >= 22 ? 'a' : mesesCalidos >= 4 ? 'b' : Tcold < -38 ? 'd' : 'c';
    codigo = `D${p}${t}`;
  }
  // E — Polar / altoandino
  else {
    codigo = Thot > 0 ? 'ET' : 'EF';
  }

  // El rótulo sale de lib/koppenTexto.ts, que es la única tabla de las 31
  // clases: acá vivía una copia a la que le faltaban las cinco de invierno
  // riguroso (Dsc, Dsd, Dwc, Dwd, Dfd), que este mismo clasificador devuelve y
  // que se mostraban como un guión.
  const info = rotuloKoppen(codigo);
  return { codigo, grupo: info.grupo, descripcion: info.titulo };
}

// ─── Índice de aridez (UNEP) ──────────────────────────────────────────────────

/**
 * Las seis clases de aridez y su corte superior de P/ETP, según el PNUMA/UNEP
 * (World Atlas of Desertification, 1992). Estaban escritas adentro de la
 * cadena de `if` y ahora están acá, en un solo lugar, porque **la clase se
 * usa como dato río abajo**.
 *
 * `represaDiseno.ts` elige con ella la banda de la figura 12 de AH-590 —la
 * lámina de agua permanente que tiene que quedar en el vaso— con un `switch`
 * sobre estos strings exactos, y `factorEvaporacionEspejo` pregunta
 * `claseAridez === 'Húmedo' || === 'Subhúmedo'`.
 *
 * De ahí que **no se traduzcan en el origen.** Si esta función devolviera
 * portugués, el `switch` caería en su rama por defecto y la represa saldría
 * dimensionada con la banda del medio avisando «falta la clase de aridez del
 * predio», que sería mentira: no falta, está en otro idioma. Y la pregunta
 * del espejo de agua no avisa nada: se volvería `false` en silencio. El panel
 * las traduce al mostrarlas, con `t()`.
 */
export const CLASES_ARIDEZ = [
  { hasta: 0.03,     clase: 'Hiperárido' },
  { hasta: 0.2,      clase: 'Árido' },
  { hasta: 0.5,      clase: 'Semiárido' },
  { hasta: 0.65,     clase: 'Seco subhúmedo' },
  { hasta: 1,        clase: 'Subhúmedo' },
  { hasta: Infinity, clase: 'Húmedo' },
] as const;

/**
 * La misma clase, escrita para abrir una oración: «Clima semiárido: priorizar
 * captación…», que es como la imprime el resumen ejecutivo del informe.
 *
 * Es la tabla hermana de `CLASES_ARIDEZ`, con el mismo argumento que
 * `INTENSIDAD_SOLA` en `sueloPorQue.ts`: la clase de arriba es **dato** —con
 * ella `represaDiseno.ts` elige la banda de la figura 12— y la de acá es
 * **rótulo**. Conseguir la segunda con `clase.toLowerCase()` adentro del
 * motor es lo que la 2d-34 sacó de `aspectosInforme.ts`: bajarle la mayúscula
 * a un rótulo que se va a traducir es una decisión de idioma, y el resultado
 * es otra clave del catálogo que nadie escribió. Escritas, se traducen.
 *
 * En castellano cada una es su clase en minúscula, y eso lo fija el test
 * «LAS DOS FORMAS DE NOMBRAR LA ARIDEZ DICEN LO MISMO» de
 * `tests/unit/diseno/informeIdioma.test.ts`. En otro idioma puede no serlo:
 * hay lenguas que no bajan la mayúscula de un adjetivo de clima.
 */
export const CLASE_ARIDEZ_EN_ORACION: Readonly<Record<string, string>> = {
  'Hiperárido':     'hiperárido',
  'Árido':          'árido',
  'Semiárido':      'semiárido',
  'Seco subhúmedo': 'seco subhúmedo',
  'Subhúmedo':      'subhúmedo',
  'Húmedo':         'húmedo',
};

/** Índice de aridez P/ETP y su clase. Ver `CLASES_ARIDEZ`. */
export function clasificarAridez(precipAnual: number, etpAnual: number): IndiceAridez {
  const valor = etpAnual > 0 ? precipAnual / etpAnual : 0;
  // El último corte es `Infinity`, así que siempre hay una fila; el `??` está
  // por `noUncheckedIndexedAccess` y no por duda.
  const clase = CLASES_ARIDEZ.find(c => valor < c.hasta)?.clase ?? 'Húmedo';
  return { valor: Math.round(valor * 100) / 100, clase };
}

// ─── Heladas ──────────────────────────────────────────────────────────────────

/** Corrida contigua más larga de meses sin riesgo de helada (tmin > 3 °C),
 *  con el año tratado como cíclico (el verano austral cruza dic→ene). */
function corridaLibreMasLarga(meses: MesDato[]): { ini: string; fin: string; meses: number } | null {
  const n = meses.length;
  const ok = meses.map(m => m.tmin_c > 3);
  if (!ok.some(Boolean)) return null;
  if (ok.every(Boolean)) return { ini: meses[0]!.mes, fin: meses[n - 1]!.mes, meses: n };

  let mejorIni = -1, mejorLen = 0, ini = -1, len = 0;
  // Recorremos 2n para permitir corridas que envuelven el fin de año.
  for (let k = 0; k < 2 * n; k++) {
    const idx = k % n;
    if (ok[idx]) {
      if (len === 0) ini = idx;
      len++;
      if (len > mejorLen && len <= n) { mejorLen = len; mejorIni = ini; }
    } else {
      len = 0;
    }
  }
  const fin = (mejorIni + mejorLen - 1) % n;
  return { ini: meses[mejorIni]!.mes, fin: meses[fin]!.mes, meses: mejorLen };
}

function estimarHeladas(meses: MesDato[], lat: number): Heladas {
  const meses_riesgo  = meses.filter(m => m.tmin_c <= 3).map(m => m.mes);
  const meses_seguras = meses.filter(m => m.tmin_c <= 0).map(m => m.mes);

  let periodo_libre: Aviso;
  if (meses_riesgo.length === 0) {
    periodo_libre = { clave: 'Sin riesgo significativo de heladas (todo el año).' };
  } else if (meses_riesgo.length >= 11) {
    periodo_libre = { clave: 'Riesgo de heladas prácticamente todo el año (clima frío de altura).' };
  } else {
    // El período libre se define como la corrida CONTIGUA más larga de meses
    // sin riesgo (tmin > 3 °C), tratando el año como cíclico: en el hemisferio
    // sur el verano cruza el fin de año (p. ej. Nov–Mar). Tomar el primer y el
    // último mes libre en orden de calendario daba "Ene–Dic" —todo el año—
    // aunque el medio tuviera riesgo, contradiciendo `meses_riesgo`.
    const r = corridaLibreMasLarga(meses);
    if (!r) periodo_libre = { clave: 'Período libre de heladas muy acotado.' };
    else if (r.meses === 1) periodo_libre = { clave: 'Período libre de heladas aproximado: {mes} (~1 mes).', rotulos: { mes: r.ini } };
    else periodo_libre = { clave: 'Período libre de heladas aproximado: {ini}–{fin} (~{meses} meses).', datos: { meses: r.meses }, rotulos: { ini: r.ini, fin: r.fin } };
  }
  void lat;
  return { meses_riesgo, meses_seguras, periodo_libre };
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

/** Calcula el centroide geográfico de una lista de puntos. */
export function centroide(puntos: Array<{ lat: number; lng: number }>): { lat: number; lng: number } {
  if (puntos.length === 0) return { lat: -30.8, lng: -64.7 };
  return {
    lat: puntos.reduce((s, p) => s + p.lat, 0) / puntos.length,
    lng: puntos.reduce((s, p) => s + p.lng, 0) / puntos.length,
  };
}

/** Construye la URL de Weather Spark a partir de coordenadas. */
export function weatherSparkURL(lat: number, lng: number): string {
  // Weather Spark indexa por ciudad/región; la URL más directa es por coordenadas
  // aproximadas. Si el lugar no existe, redirige a la ciudad más cercana.
  return `https://weatherspark.com/map#key=0&lat=${lat.toFixed(3)}&lng=${lng.toFixed(3)}&metric=true`;
}

/**
 * El vigor y la humedad de la vegetación del predio, desde Sentinel-2.
 *
 * ── Qué contesta y qué no ───────────────────────────────────────────────────
 *
 * Contesta **si el campo está más verde o más apagado que en los mismos meses de
 * otros años, y si eso lo explica la lluvia**. No contesta si el campo está
 * bien: un índice de vigor no tiene un valor bueno. Un pastizal sano del Monte
 * da un número que en la pampa húmeda sería un desastre.
 *
 * Es la segunda mitad de la quinta etapa y la que más fácil imprime un número
 * plausible y equivocado. El espejo de agua se puede ir a ver; un índice mal
 * calibrado sale igual de prolijo que uno bueno. De ahí las tres reglas de este
 * módulo:
 *
 * 1. **Nunca un índice solo.** Se imprime siempre al lado de los mismos meses de
 *    los años anteriores, medidos por el mismo instrumento sobre el mismo
 *    predio.
 * 2. **Nunca sin la lluvia al lado.** El vigor sigue a la lluvia; sin ella, una
 *    seca se lee como mal manejo y un año bueno como una mejora.
 * 3. **Lo que falta se dice.** Un mes sin una pasada despejada no se interpola.
 *
 * ── Los dos índices ─────────────────────────────────────────────────────────
 *
 * **Vigor: NDVI = (B08 − B04) / (B08 + B04).** Rouse, Haas, Schell y Deering
 * (1974), *Monitoring vegetation systems in the Great Plains with ERTS*, NASA
 * SP-351, 309-317. Infrarrojo cercano contra rojo: la hoja verde absorbe uno y
 * devuelve el otro.
 *
 * **Humedad: NDMI = (B8A − B11) / (B8A + B11).** Gao (1996), *NDWI — A
 * normalized difference water index for remote sensing of vegetation liquid
 * water from space*, Remote Sens. Environ. 58, 257-266, propuso el cociente
 * entre el infrarrojo cercano y el de onda corta; Wilson y Sader (2002),
 * *Detection of forest harvest type using multiple dates of Landsat TM imagery*,
 * Remote Sens. Environ. 80, 385-396, lo usaron con el nombre NDMI. Mide el
 * **agua de las hojas** y de lo que se ve del suelo, no la humedad del perfil.
 * No es el NDWI de `lib/satelite.ts`, que es de McFeeters, usa el verde y busca
 * agua abierta: comparten la sigla y nada más.
 *
 * El relevamiento —qué se leyó de cada fuente y qué no se pudo leer— está en
 * `_research/fuentes-suelo-clima/global/copernicus-sentinel2-vegetacion.md`.
 *
 * ── Qué se descarta ─────────────────────────────────────────────────────────
 *
 * Las mismas clases de nube, sombra y nieve que el espejo, y además la 6: el
 * agua. Un espejo tiene NDVI negativo, así que sin sacarlo la represa que se
 * llena **baja** el vigor del predio, que es exactamente al revés.
 *
 * ── Qué se rompe si cambia ──────────────────────────────────────────────────
 *
 * `components/ComoVieneLaVegetacion.tsx` imprime la lectura y
 * `lib/regeneracion.ts` toma de acá la serie anual para el indicador.
 */

import type { Aviso } from './aviso';
import { MESES_NOMBRE } from './alero';
import { CLASES_SCL_EXCLUIDAS } from './satelite';
import {
  ANIOS_MINIMOS, buscarTendencia, mediana,
  type AnioDeSerie, type Tendencia,
} from './tendencia';

export const FUENTE_VEGETACION =
  'Copernicus Sentinel-2 L2A, índices NDVI (Rouse et al., 1974) y NDMI (Gao, 1996; Wilson y Sader, 2002)';

export const FUENTE_LLUVIA_MENSUAL = 'NASA POWER, precipitación diaria corregida (PRECTOTCORR)';

/**
 * El primer año que se pide.
 *
 * El archivo reprocesado llega hasta 2015, pero la segunda nave empezó a
 * observar en 2017: antes, la mitad de pasadas y más meses sin dato.
 */
export const PRIMER_ANIO = 2017;

/**
 * El lado del píxel, en metros.
 *
 * 20 y no 10 porque las dos bandas de la humedad —B8A y B11— son de 20 m, y
 * medir los dos índices sobre la misma grilla es lo que permite leerlos juntos.
 */
export const RESOLUCION_VEGETACION_M = 20;

/**
 * Cuántos píxeles por imagen como mucho.
 *
 * La cuota de procesamiento es de toda la app y no de quien mira. Con 40.000,
 * un predio de hasta 1.600 ha se mide a 20 m; uno más grande, con píxeles más
 * grandes, que para una media de todo el predio no cambia lo que se lee.
 */
export const PIXELES_MAX = 40_000;

/**
 * Con menos píxeles que esto no hay medición del predio sino de sus bordes.
 *
 * Son 25, un cuadrado de 5 × 5: ahí 16 de los 25 tocan el alambrado y mezclan lo
 * de adentro con lo del vecino. No es un umbral publicado.
 */
export const PIXELES_MINIMOS = 25;

/**
 * Cuánto del predio tiene que verse para que la fecha entre.
 *
 * Más que el 70 del espejo, y con su cuenta: lo tapado puede ser justo el bajo
 * verde o justo la loma seca. Con el 80 % a la vista y 0,25 de diferencia entre
 * una parte y la otra, la media se corre a lo sumo 0,05, que es el cambio más
 * chico que este módulo se anima a nombrar.
 */
export const DESPEJADO_MINIMO_PCT = 80;

/**
 * El cambio más chico que se nombra, en unidades del índice.
 *
 * Sale de propagar la incertidumbre que la ESA le pide a la reflectancia de
 * superficie de Sentinel-2 —0,05·ρ + 0,005 por banda, *Sentinel-2 L2A Data
 * Quality Report*— por la fórmula del índice: da entre 0,03 y 0,06 para
 * coberturas que van del pasto ralo al monte cerrado. Ver
 * `incertidumbreDelIndice` y su test.
 */
export const CAMBIO_MINIMO_INDICE = 0.05;

/** Cuántos años anteriores hacen falta para decir «lo habitual». */
export const ANIOS_PARA_COMPARAR = 3;

/**
 * Cuánto tiene que apartarse la lluvia de la mediana para llamarla distinta.
 *
 * Un quinto. No es publicado: es un redondeo que deja afuera las diferencias que
 * una grilla de medio grado no distingue.
 */
export const LLUVIA_DISTINTA = 0.2;

/** Las clases que no son tierra a la vista: nube, sombra, nieve, y el agua. */
export const CLASES_SCL_SIN_TIERRA = [...CLASES_SCL_EXCLUIDAS, 6].sort((a, b) => a - b);

export const BANDAS_VEGETACION = ['B04', 'B08', 'B8A', 'B11', 'SCL', 'dataMask'] as const;

// ─── Los índices ──────────────────────────────────────────────────────────────

/** (a − b) / (a + b), o `null` si no hay señal. */
export function diferenciaNormalizada(a: number, b: number): number | null {
  const suma = a + b;
  if (!Number.isFinite(suma) || suma <= 0) return null;
  const v = (a - b) / suma;
  return Number.isFinite(v) ? v : null;
}

/** NDVI, sobre reflectancias (0 a 1) del infrarrojo cercano y del rojo. */
export const ndvi = (nir: number, rojo: number): number | null => diferenciaNormalizada(nir, rojo);

/** NDMI, sobre reflectancias (0 a 1) del infrarrojo cercano y del de onda corta. */
export const ndmi = (nir: number, swir: number): number | null => diferenciaNormalizada(nir, swir);

/**
 * La incertidumbre de un índice normalizado, propagada desde las dos bandas.
 *
 * Cada banda lleva la que el requisito de la ESA le admite, 0,05·ρ + 0,005, y se
 * combinan como independientes: ∂/∂a = 2b/(a+b)², ∂/∂b = −2a/(a+b)².
 */
export function incertidumbreDelIndice(a: number, b: number): number {
  const u = (r: number) => 0.05 * r + 0.005;
  return (2 / (a + b) ** 2) * Math.hypot(b * u(a), a * u(b));
}

// ─── El pedido ────────────────────────────────────────────────────────────────

/**
 * El evalscript, armado desde las constantes de este archivo.
 *
 * Tres salidas con máscaras distintas, por la misma razón que en el espejo: la
 * media de los índices va sobre la **tierra a la vista**, y qué parte del predio
 * se vio va sobre el predio entero. El agua cuenta como vista: no es una nube.
 */
export function evalscriptVegetacion(): string {
  return `//VERSION=3
// Generado por lib/vegetacion.ts — no editar a mano.
function setup() {
  return {
    input: [{ bands: [${BANDAS_VEGETACION.map((b) => `"${b}"`).join(', ')}] }],
    output: [
      { id: "vigor",   bands: 1, sampleType: "FLOAT32" },
      { id: "humedad", bands: 1, sampleType: "FLOAT32" },
      { id: "predio",  bands: 1, sampleType: "FLOAT32" },
      { id: "dataMask", bands: ["vigor", "humedad", "predio"] }
    ],
    mosaicking: "SIMPLE"
  };
}

const SCL_TAPADAS = [${CLASES_SCL_EXCLUIDAS.join(', ')}];
const SCL_SIN_TIERRA = [${CLASES_SCL_SIN_TIERRA.join(', ')}];

function evaluatePixel(s) {
  var visto = SCL_TAPADAS.indexOf(s.SCL) >= 0 ? 0 : 1;
  var tierra = SCL_SIN_TIERRA.indexOf(s.SCL) >= 0 ? 0 : 1;
  var sv = s.B08 + s.B04;
  var sh = s.B8A + s.B11;
  return {
    vigor:   [sv > 0 ? (s.B08 - s.B04) / sv : 0],
    humedad: [sh > 0 ? (s.B8A - s.B11) / sh : 0],
    predio:  [visto],
    dataMask: [
      s.dataMask * tierra * (sv > 0 ? 1 : 0),
      s.dataMask * tierra * (sh > 0 ? 1 : 0),
      s.dataMask
    ]
  };
}`;
}

/**
 * El lado del píxel que le toca a un predio, en metros.
 *
 * Sale de la **caja** que lo encierra y no de su superficie, porque el servicio
 * procesa la caja: un predio largo y angosto en diagonal gasta mucho más de lo
 * que mide.
 */
export function resolucionPara(contorno: readonly { lat: number; lng: number }[]): number {
  if (contorno.length === 0) return RESOLUCION_VEGETACION_M;
  const lats = contorno.map((p) => p.lat);
  const lngs = contorno.map((p) => p.lng);
  const latMedia = lats.reduce((s, v) => s + v, 0) / lats.length;
  const alto = (Math.max(...lats) - Math.min(...lats)) * 110_540;
  const ancho = (Math.max(...lngs) - Math.min(...lngs))
    * 111_320 * Math.max(0.01, Math.cos((latMedia * Math.PI) / 180));
  const lado = Math.sqrt((alto * ancho) / PIXELES_MAX);
  return Math.max(RESOLUCION_VEGETACION_M, Math.ceil(lado / 10) * 10);
}

// ─── La respuesta ─────────────────────────────────────────────────────────────

/** Una pasada del satélite sobre el predio. */
export interface FechaVegetacion {
  /** Comienzo del intervalo de cinco días, en ISO. */
  desde: string;
  /** NDVI medio de la tierra a la vista, o `null` si el predio estaba tapado. */
  vigor: number | null;
  /** NDMI medio de la tierra a la vista. */
  humedad: number | null;
  despejado_pct: number;
}

interface IntervaloCrudo {
  interval?: { from?: string };
  outputs?: Record<string, { bands?: Record<string, { stats?: Record<string, unknown> }> }>;
  error?: unknown;
}

function numero(v: unknown): number | null {
  return typeof v === 'number' && Number.isFinite(v) ? v : null;
}

const redondear = (v: number, d: number): number => Math.round(v * 10 ** d) / 10 ** d;

/**
 * Pasa la respuesta cruda a fechas.
 *
 * Un intervalo con el predio enteramente tapado trae la media de los índices
 * como `"NaN"` y la del predio en cero: ésa es una fecha **tapada** y se
 * conserva dicha así, no se saltea.
 */
export function interpretarVegetacion(crudo: unknown): FechaVegetacion[] {
  const data = (crudo as { data?: unknown })?.data;
  if (!Array.isArray(data)) return [];

  const salida: FechaVegetacion[] = [];
  for (const item of data as IntervaloCrudo[]) {
    if (!item || item.error) continue;
    const desde = item.interval?.from;
    if (typeof desde !== 'string' || !desde) continue;

    const stats = (id: string) => item.outputs?.[id]?.bands?.['B0']?.stats;
    const predio = stats('predio');
    const visto = numero(predio?.['mean']);
    const muestras = numero(predio?.['sampleCount']);
    const afuera = numero(predio?.['noDataCount']);
    if (visto === null || muestras === null || afuera === null) continue;
    if (muestras - afuera <= 0) continue;

    const despejado = Math.max(0, Math.min(100, visto * 100));
    const alcanza = despejado >= DESPEJADO_MINIMO_PCT;
    const vigor = numero(stats('vigor')?.['mean']);
    const humedad = numero(stats('humedad')?.['mean']);
    salida.push({
      desde,
      vigor: alcanza && vigor !== null ? redondear(vigor, 3) : null,
      humedad: alcanza && humedad !== null ? redondear(humedad, 3) : null,
      despejado_pct: Math.round(despejado),
    });
  }
  return salida.sort((a, b) => a.desde.localeCompare(b.desde));
}

// ─── Mes por mes ──────────────────────────────────────────────────────────────

export interface MesVegetacion {
  /** `2026-11`. */
  mes: string;
  vigor: number;
  humedad: number | null;
  /** Cuántas pasadas despejadas hubo. */
  fechas: number;
}

/**
 * El valor de cada mes: la mediana de sus pasadas despejadas.
 *
 * La mediana y no la media porque una bruma que el clasificador no marcó baja el
 * índice de una fecha, y una sola fecha mala no tiene por qué correr el mes. Un
 * mes sin ninguna no aparece.
 */
export function mesPorMes(fechas: readonly FechaVegetacion[]): MesVegetacion[] {
  const porMes = new Map<string, FechaVegetacion[]>();
  for (const f of fechas) {
    if (f.vigor === null) continue;
    const mes = f.desde.slice(0, 7);
    porMes.set(mes, [...(porMes.get(mes) ?? []), f]);
  }
  return [...porMes.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([mes, lista]) => {
      const humedad = mediana(lista.flatMap((f) => (f.humedad === null ? [] : [f.humedad])));
      return {
        mes,
        vigor: redondear(mediana(lista.map((f) => f.vigor!))!, 3),
        humedad: humedad === null ? null : redondear(humedad, 3),
        fechas: lista.length,
      };
    });
}

/** `2026-01` y −2 → `2025-11`. */
export function correrMes(mes: string, cuantos: number): string {
  const [a, m] = mes.split('-').map(Number);
  const total = (a ?? 0) * 12 + ((m ?? 1) - 1) + cuantos;
  return `${Math.floor(total / 12)}-${String((total % 12) + 1).padStart(2, '0')}`;
}

/**
 * El último mes que ya se puede leer.
 *
 * El último terminado, pero dándole cinco días: es lo que tardan en llegar la
 * última pasada y los últimos días de lluvia. El 3 de diciembre todavía se lee
 * octubre.
 */
export function mesDeLectura(hoy: Date): string {
  const d = new Date(hoy.getTime() - 5 * 24 * 60 * 60 * 1000);
  return correrMes(d.toISOString().slice(0, 7), -1);
}

/** El nombre del mes, para meterlo en una oración. */
const nombreDelMes = (mes: string): string => MESES_NOMBRE[Number(mes.slice(5, 7)) - 1] ?? mes;

// ─── La lluvia ────────────────────────────────────────────────────────────────

/**
 * La lluvia mes por mes, desde la serie diaria de NASA POWER (mm por día).
 *
 * Entran sólo los meses **completos**: el servicio marca con −999 los días que
 * todavía no tiene, y un mes al que le faltan tres días no es un mes seco.
 */
export function lluviaMensual(diaria: Readonly<Record<string, unknown>>): Record<string, number> {
  const suma = new Map<string, { mm: number; dias: number }>();
  for (const [dia, valor] of Object.entries(diaria)) {
    if (!/^\d{8}$/.test(dia)) continue;
    const mm = numero(valor);
    if (mm === null || mm < 0) continue;
    const mes = `${dia.slice(0, 4)}-${dia.slice(4, 6)}`;
    const va = suma.get(mes) ?? { mm: 0, dias: 0 };
    suma.set(mes, { mm: va.mm + mm, dias: va.dias + 1 });
  }
  const salida: Record<string, number> = {};
  for (const [mes, { mm, dias }] of [...suma].sort(([a], [b]) => a.localeCompare(b))) {
    const [a, m] = mes.split('-').map(Number);
    const delMes = new Date(Date.UTC(a!, m!, 0)).getUTCDate();
    if (dias === delMes) salida[mes] = Math.round(mm * 10) / 10;
  }
  return salida;
}

/** La suma de varios meses seguidos que terminan en `mes`, o `null` si falta uno. */
export function lluviaHasta(
  lluvia: Readonly<Record<string, number>>, mes: string, cuantos: number,
): number | null {
  let total = 0;
  for (let i = 0; i < cuantos; i++) {
    const mm = lluvia[correrMes(mes, -i)];
    if (mm === undefined) return null;
    total += mm;
  }
  return Math.round(total);
}

/**
 * Cuántos meses de lluvia se miran al lado del vigor: el mes y los dos previos.
 *
 * Nicholson, Davenport y Malo (1990), *A comparison of the vegetation response
 * to rainfall in the Sahel and East Africa*, Climatic Change 17, 209-241: el
 * índice correlaciona mejor con la lluvia del mes más la de los dos anteriores
 * que con la del propio mes. Es de zonas secas; en una húmeda la relación se
 * afloja y la comparación pesa menos.
 */
export const MESES_DE_LLUVIA = 3;

// ─── La comparación con los otros años ────────────────────────────────────────

export type Posicion = 'abajo' | 'parecido' | 'arriba';

export interface Comparacion {
  valor: number;
  /** Los años anteriores que tienen ese mismo mes medido. */
  anios: number[];
  mediana: number;
  min: number;
  max: number;
  posicion: Posicion;
}

/** Un mes contra el mismo mes de los años anteriores. `null` si no se midió. */
export function compararMes(
  meses: readonly MesVegetacion[], mes: string, campo: 'vigor' | 'humedad',
): Comparacion | null {
  const actual = meses.find((m) => m.mes === mes)?.[campo] ?? null;
  if (actual === null) return null;
  const previos = meses.filter(
    (m) => m.mes < mes && m.mes.slice(5) === mes.slice(5) && m[campo] !== null,
  );
  const valores = previos.map((m) => m[campo]!);
  const medio = mediana(valores) ?? actual;
  const d = actual - medio;
  return {
    valor: actual,
    anios: previos.map((m) => Number(m.mes.slice(0, 4))),
    mediana: medio,
    min: valores.length ? Math.min(...valores) : actual,
    max: valores.length ? Math.max(...valores) : actual,
    posicion: d <= -CAMBIO_MINIMO_INDICE ? 'abajo' : d >= CAMBIO_MINIMO_INDICE ? 'arriba' : 'parecido',
  };
}

export interface ComparacionLluvia {
  mm: number;
  mediana: number;
  posicion: 'menos' | 'parecida' | 'mas';
}

/**
 * La lluvia de los tres meses contra la de los **mismos** años con que se
 * comparó el vigor. Comparar el pasto con unos años y la lluvia con otros es
 * cómo se arma una explicación falsa.
 */
export function compararLluvia(
  lluvia: Readonly<Record<string, number>>, mes: string, anios: readonly number[],
): ComparacionLluvia | null {
  const mm = lluviaHasta(lluvia, mes, MESES_DE_LLUVIA);
  if (mm === null) return null;
  const previos = anios.flatMap((a) => {
    const v = lluviaHasta(lluvia, `${a}-${mes.slice(5)}`, MESES_DE_LLUVIA);
    return v === null ? [] : [v];
  });
  if (previos.length < ANIOS_PARA_COMPARAR) return null;
  const medio = Math.round(mediana(previos)!);
  // Con una mediana de cero cualquier lluvia es «más», y con las dos en cero son
  // iguales: la cuenta por cociente ahí no existe.
  const posicion = medio === 0
    ? (mm > 0 ? 'mas' : 'parecida')
    : mm < medio * (1 - LLUVIA_DISTINTA) ? 'menos'
      : mm > medio * (1 + LLUVIA_DISTINTA) ? 'mas' : 'parecida';
  return { mm, mediana: medio, posicion };
}

// ─── Lo que hay para decir ────────────────────────────────────────────────────

export const PLANTILLAS_VEGETACION = {
  predio_chico: 'Píxeles de {lado} m que entran en el predio: {pixeles}. Hacen falta {minimo}: con menos, casi todo lo que se mide es el borde, mezclado con lo del vecino.',
  sin_fechas: 'No hubo ninguna pasada con el predio despejado, así que no hay vigor para mostrar.',
  sin_mes: 'En {mes} de {anio} no hubo ninguna pasada con el predio despejado. Ese mes no tiene medición y no se completa con los de al lado.',
  sin_historia: 'En {mes} de {anio} el vigor fue {valor}. Para saber si es mucho o poco en este campo hacen falta {minimo} años anteriores con {mes} medido, y por ahora hay {n}.',
  vigor_abajo: 'En {mes} de {anio} el vigor fue {valor}, más bajo que lo habitual: en {n} años anteriores {mes} dio entre {min} y {max}, con {mediana} al medio.',
  vigor_parecido: 'En {mes} de {anio} el vigor fue {valor}, dentro de lo habitual: en {n} años anteriores {mes} dio entre {min} y {max}, con {mediana} al medio.',
  vigor_arriba: 'En {mes} de {anio} el vigor fue {valor}, más alto que lo habitual: en {n} años anteriores {mes} dio entre {min} y {max}, con {mediana} al medio.',
  humedad_abajo: 'La vegetación tiene menos agua que lo habitual para {mes}: {valor}, contra {mediana} al medio de los otros años.',
  humedad_parecida: 'La vegetación tiene el agua habitual para {mes}: {valor}, contra {mediana} al medio de los otros años.',
  humedad_arriba: 'La vegetación tiene más agua que lo habitual para {mes}: {valor}, contra {mediana} al medio de los otros años.',
} as const;

/** El porqué, que lo pone la lluvia. */
export const PLANTILLAS_PORQUE = {
  sin_lluvia: 'No hay lluvia medida para esos meses, así que no se puede decir cuánto de eso lo hizo el cielo.',
  abajo_menos: 'Llovió menos: {mm} mm entre {desde} y {hasta}, contra {mediana} al medio de esos mismos años. La seca alcanza para explicarlo y esto no dice nada malo del manejo.',
  abajo_igual: 'No es por falta de lluvia: cayeron {mm} mm entre {desde} y {hasta}, contra {mediana} al medio de esos mismos años.',
  parecido_menos: 'Y con menos lluvia: {mm} mm entre {desde} y {hasta}, contra {mediana} al medio de esos mismos años. El campo sostuvo el verde con menos agua.',
  parecido_igual: 'La lluvia también fue la habitual: {mm} mm entre {desde} y {hasta}, contra {mediana} al medio de esos mismos años.',
  parecido_mas: 'Y con más lluvia: {mm} mm entre {desde} y {hasta}, contra {mediana} al medio de esos mismos años. El agua de más no se convirtió en más pasto.',
  arriba_mas: 'Llovió más: {mm} mm entre {desde} y {hasta}, contra {mediana} al medio de esos mismos años. Con más agua el campo se pone más verde, así que esto todavía no es una mejora.',
  arriba_igual: 'No es por la lluvia: cayeron {mm} mm entre {desde} y {hasta}, contra {mediana} al medio de esos mismos años.',
} as const;

/** Qué ir a ver, cuando la lluvia no lo explica. */
export const PLANTILLAS_IR_A_VER_VEGETACION = {
  abajo: 'Andá a ver qué cambió. Un pastoreo más cargado, un corte, una cosecha, una helada, una plaga o el fuego dan exactamente este número, y desde arriba no se distinguen.',
  arriba: 'Andá a ver dónde está más verde. Si es donde hiciste la obra, el descanso o la plantación, sacá la foto y anotalo.',
  agua_sin_pasto: 'Andá a ver por dónde se fue el agua después de la última lluvia fuerte: si corrió, si se encharcó o si el suelo está pelado.',
} as const;

export interface AvisoVegetacion {
  aviso: Aviso;
  /** Por qué, según la lluvia. */
  porque: Aviso | null;
  mirar: Aviso | null;
}

export interface LecturaVegetacion {
  mes: string;
  vigor: Comparacion | null;
  humedad: Comparacion | null;
  lluvia: ComparacionLluvia | null;
  avisos: AvisoVegetacion[];
}

const solo = (aviso: Aviso): AvisoVegetacion => ({ aviso, porque: null, mirar: null });

/** Dos decimales: el tercero está por debajo de lo que el índice distingue. */
const d2 = (v: number): number => redondear(v, 2);

function porQue(
  posicion: Posicion, lluvia: ComparacionLluvia | null, mes: string,
): Pick<AvisoVegetacion, 'porque' | 'mirar'> {
  if (!lluvia) return { porque: { clave: PLANTILLAS_PORQUE.sin_lluvia }, mirar: null };
  const armar = (clave: string): Aviso => ({
    clave,
    datos: { mm: lluvia.mm, mediana: lluvia.mediana },
    rotulos: {
      desde: nombreDelMes(correrMes(mes, 1 - MESES_DE_LLUVIA)),
      hasta: nombreDelMes(mes),
    },
  });
  if (posicion === 'abajo') {
    return lluvia.posicion === 'menos'
      ? { porque: armar(PLANTILLAS_PORQUE.abajo_menos), mirar: null }
      : {
        porque: armar(PLANTILLAS_PORQUE.abajo_igual),
        mirar: { clave: PLANTILLAS_IR_A_VER_VEGETACION.abajo },
      };
  }
  if (posicion === 'arriba') {
    return lluvia.posicion === 'mas'
      ? { porque: armar(PLANTILLAS_PORQUE.arriba_mas), mirar: null }
      : {
        porque: armar(PLANTILLAS_PORQUE.arriba_igual),
        mirar: { clave: PLANTILLAS_IR_A_VER_VEGETACION.arriba },
      };
  }
  if (lluvia.posicion === 'menos') return { porque: armar(PLANTILLAS_PORQUE.parecido_menos), mirar: null };
  if (lluvia.posicion === 'mas') {
    return {
      porque: armar(PLANTILLAS_PORQUE.parecido_mas),
      mirar: { clave: PLANTILLAS_IR_A_VER_VEGETACION.agua_sin_pasto },
    };
  }
  return { porque: armar(PLANTILLAS_PORQUE.parecido_igual), mirar: null };
}

/** Lo que la serie tiene para decir del último mes que se puede leer. */
export function leerVegetacion(
  serie: Pick<SerieVegetacion, 'meses' | 'lluvia' | 'pixeles' | 'resolucion_m'>, hoy: Date,
): LecturaVegetacion {
  const mes = mesDeLectura(hoy);
  const vacia = { mes, vigor: null, humedad: null, lluvia: null };

  if (serie.pixeles < PIXELES_MINIMOS) {
    return {
      ...vacia,
      avisos: [solo({
        clave: PLANTILLAS_VEGETACION.predio_chico,
        datos: { pixeles: serie.pixeles, lado: serie.resolucion_m, minimo: PIXELES_MINIMOS },
      })],
    };
  }
  if (serie.meses.length === 0) {
    return { ...vacia, avisos: [solo({ clave: PLANTILLAS_VEGETACION.sin_fechas })] };
  }

  const anio = mes.slice(0, 4);
  const rotulos = { mes: nombreDelMes(mes) };
  const vigor = compararMes(serie.meses, mes, 'vigor');
  if (!vigor) {
    return {
      ...vacia,
      avisos: [solo({ clave: PLANTILLAS_VEGETACION.sin_mes, datos: { anio }, rotulos })],
    };
  }

  const n = vigor.anios.length;
  if (n < ANIOS_PARA_COMPARAR) {
    return {
      ...vacia,
      vigor,
      avisos: [solo({
        clave: PLANTILLAS_VEGETACION.sin_historia,
        datos: { anio, valor: d2(vigor.valor), n, minimo: ANIOS_PARA_COMPARAR },
        rotulos,
      })],
    };
  }

  const lluvia = compararLluvia(serie.lluvia, mes, vigor.anios);
  const avisos: AvisoVegetacion[] = [{
    aviso: {
      clave: vigor.posicion === 'abajo' ? PLANTILLAS_VEGETACION.vigor_abajo
        : vigor.posicion === 'arriba' ? PLANTILLAS_VEGETACION.vigor_arriba
          : PLANTILLAS_VEGETACION.vigor_parecido,
      datos: {
        anio, valor: d2(vigor.valor), n,
        min: d2(vigor.min), max: d2(vigor.max), mediana: d2(vigor.mediana),
      },
      rotulos,
    },
    ...porQue(vigor.posicion, lluvia, mes),
  }];

  const humedad = compararMes(serie.meses, mes, 'humedad');
  if (humedad && humedad.anios.length >= ANIOS_PARA_COMPARAR) {
    avisos.push(solo({
      clave: humedad.posicion === 'abajo' ? PLANTILLAS_VEGETACION.humedad_abajo
        : humedad.posicion === 'arriba' ? PLANTILLAS_VEGETACION.humedad_arriba
          : PLANTILLAS_VEGETACION.humedad_parecida,
      datos: { valor: d2(humedad.valor), mediana: d2(humedad.mediana) },
      rotulos,
    }));
  }
  return { mes, vigor, humedad, lluvia, avisos };
}

// ─── El último año contra los anteriores, para dibujar ────────────────────────

export interface PuntoDelAnio {
  mes: string;
  valor: number | null;
  /** Entre qué valores anduvo ese mes en los años anteriores. */
  min: number | null;
  max: number | null;
  mediana: number | null;
  lluvia_mm: number | null;
}

/** Los doce meses que terminan en `hasta`, cada uno con la banda de su historia. */
export function ultimoAnio(
  serie: Pick<SerieVegetacion, 'meses' | 'lluvia'>, hasta: string, campo: 'vigor' | 'humedad',
): PuntoDelAnio[] {
  return Array.from({ length: 12 }, (_, i) => {
    const mes = correrMes(hasta, i - 11);
    const previos = serie.meses
      .filter((m) => m.mes < mes && m.mes.slice(5) === mes.slice(5))
      .flatMap((m) => (m[campo] === null ? [] : [m[campo]!]));
    const alcanza = previos.length >= ANIOS_PARA_COMPARAR;
    return {
      mes,
      valor: serie.meses.find((m) => m.mes === mes)?.[campo] ?? null,
      min: alcanza ? Math.min(...previos) : null,
      max: alcanza ? Math.max(...previos) : null,
      mediana: alcanza ? mediana(previos) : null,
      lluvia_mm: serie.lluvia[mes] ?? null,
    };
  });
}

// ─── Año por año, para el indicador ───────────────────────────────────────────

/** Con menos meses medidos que esto, un año no entra en la serie. */
export const MESES_POR_ANIO = 9;

/**
 * Con cuántos meses en común se puede comparar un año con otro.
 *
 * Los años se promedian **sólo sobre los meses que todos tienen medidos**. Si no,
 * al año al que le faltó enero —el mes verde, y también el más nublado— le
 * saldría un vigor más bajo por la nube y no por el campo.
 */
export const MESES_EN_COMUN = 6;

export interface SerieAnual {
  serie: AnioDeSerie[];
  /** Los meses del año (1 a 12) sobre los que se promedió. */
  meses: number[];
}

/**
 * Los años móviles de doce meses que terminan en `hasta`, del más viejo al más
 * nuevo.
 *
 * Móviles y no de enero a diciembre por dos razones: el año en curso entra
 * entero, y en el hemisferio sur el año calendario parte la temporada de
 * crecimiento al medio. Wessels et al. (2007) suman la temporada de crecimiento
 * de su región; acá va el año entero porque la temporada cambia con el lugar.
 */
export function anioPorAnio(
  serie: Pick<SerieVegetacion, 'meses' | 'lluvia'>, hasta: string,
): SerieAnual {
  const medidos = new Map(serie.meses.map((m) => [m.mes, m.vigor]));
  const primero = serie.meses[0]?.mes;
  if (!primero) return { serie: [], meses: [] };

  const ventanas: { fin: string; meses: string[] }[] = [];
  for (let fin = hasta; fin >= primero; fin = correrMes(fin, -12)) {
    const meses = Array.from({ length: 12 }, (_, i) => correrMes(fin, i - 11))
      .filter((m) => medidos.has(m));
    if (meses.length >= MESES_POR_ANIO) ventanas.push({ fin, meses });
  }

  const comunes = (vs: typeof ventanas): number[] =>
    Array.from({ length: 12 }, (_, i) => i + 1)
      .filter((n) => vs.length > 0 && vs.every((v) => v.meses.some((m) => Number(m.slice(5)) === n)));

  // Si un año muy nublado deja sin meses en común a todos, se va ése y no la
  // serie entera; a igualdad de meses, el más viejo.
  let quedan = ventanas;
  while (comunes(quedan).length < MESES_EN_COMUN && quedan.length > ANIOS_MINIMOS) {
    const peor = quedan.reduce((a, b) => (b.meses.length <= a.meses.length ? b : a));
    quedan = quedan.filter((v) => v !== peor);
  }
  const meses = comunes(quedan);
  if (meses.length < MESES_EN_COMUN) return { serie: [], meses: [] };

  return {
    meses,
    serie: [...quedan].reverse().map((v) => {
      const valores = v.meses
        .filter((m) => meses.includes(Number(m.slice(5))))
        .map((m) => medidos.get(m)!);
      return {
        hasta: v.fin,
        valor: redondear(valores.reduce((s, x) => s + x, 0) / valores.length, 4),
        lluvia_mm: lluviaHasta(serie.lluvia, v.fin, 12),
      };
    }),
  };
}

/** La tendencia del vigor del predio, con la lluvia descontada cuando se puede. */
export function tendenciaDelVigor(
  serie: Pick<SerieVegetacion, 'meses' | 'lluvia'>, hoy: Date,
): Tendencia & { meses: number[] } {
  const anual = anioPorAnio(serie, mesDeLectura(hoy));
  return { ...buscarTendencia(anual.serie), meses: anual.meses };
}

// ─── El pedido desde la pantalla ──────────────────────────────────────────────

export interface SerieVegetacion {
  /** Las pasadas de los últimos doce meses, para verlas una por una. */
  fechas: FechaVegetacion[];
  /** Todo el archivo, mes por mes. */
  meses: MesVegetacion[];
  /** Milímetros de cada mes completo: `{ '2026-11': 84 }`. */
  lluvia: Record<string, number>;
  /** Los años que el servicio no entregó a tiempo. */
  faltan: number[];
  /** Los años de las imágenes, para la atribución que pide la licencia. */
  anios: number[];
  resolucion_m: number;
  /** Cuántos píxeles de ese lado entran en el predio. */
  pixeles: number;
  fuente: string;
  fuente_lluvia: string;
  atribucion: string;
}

/** Trae la serie del proxy. `null` cuando la etapa está apagada. */
export async function obtenerVegetacion(proyectoId: string): Promise<SerieVegetacion | null> {
  const r = await fetch(`/api/satelite/vegetacion?proyecto=${encodeURIComponent(proyectoId)}`);
  if (r.status === 404) return null;
  if (!r.ok) {
    const cuerpo = (await r.json().catch(() => null)) as { error?: string } | null;
    throw new Error(cuerpo?.error ?? 'No se pudo medir el vigor de la vegetación.');
  }
  return (await r.json()) as SerieVegetacion;
}

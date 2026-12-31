/**
 * Riego por sector (C2) — diseño de riego a partir de la evapotranspiración.
 *
 * Cadena de cálculo: ETc = ETo · Kc → necesidad neta → necesidad bruta
 * (÷ eficiencia del sistema) → volumen y caudal del sector. El caudal continuo
 * resultante es el que alimenta un nodo de consumo en la red de agua (B1).
 * Además dimensiona el goteo (nº de emisores, caudal del sistema, horas de riego)
 * y el calendario de riego (lámina, intervalo/turno) según el agua útil del suelo.
 *
 * Método FAO-56 (Allen et al. 1998), simplificado. Valores orientativos de
 * planificación — ajustar con lecturas de humedad reales.
 *
 * ── Las tres eficiencias, que no son la misma ───────────────────────────────
 *
 * - **De aplicación** (`ea`): lo que queda en la zona de raíces sobre lo que
 *   llega al sector. Es la `eficiencia` de cada fila de `SISTEMAS`.
 * - **De conducción** (`ec`): lo que llega al sector sobre lo que sale de la
 *   fuente. Es `eficienciaConduccion`, y depende del canal y no del sistema.
 * - **Total**: el producto de las dos. El caso resuelto de la FAO es un canal
 *   largo en arcilla con riego por surco: 80 % × 60 % = 48 %.
 *
 * Todo lo que este módulo devolvía hasta el 30/12/2026 era en la cabecera del
 * sector, sin decirlo: en una acequia de tierra eso subestima lo que hay que
 * sacar de la fuente entre un 10 y un 40 %. Ahora se puede decir cómo llega el
 * agua, y si no se dice los números son los de siempre **y se avisa**.
 *
 * Lo leen el panel de Riego, el informe, el balance de agua del predio
 * (`balanceAgua.ts`, que usa lo que sale de la fuente), la red de servicios y el
 * presupuesto (`economia.ts`, que busca el sistema por nombre).
 */

import { formatearNumero } from '@arteytierra/i18n/numeros';
import type { Aviso } from './aviso';
import type { DatosClima } from './clima';
import type { DatosSuelo } from './suelos';
import { MESES } from './clima';
import { claseTexturaUSDA, grupoTexturaUSDA, type GrupoTextura } from './textura';

// ─── Cultivos y coeficientes ───────────────────────────────────────────────────
// Kc representativo de media temporada (mid-season) y profundidad radicular
// efectiva (mm) típica. Fuente: FAO-56, tablas 12 y 22 (rangos medios).

export interface Cultivo {
  id:            string;
  nombre:        string;
  kc:            number;   // coeficiente de cultivo (mid-season)
  prof_raiz_mm:  number;   // profundidad radicular efectiva
  agotamiento:   number;   // fracción de agotamiento permitida (p), RAW/TAW
}

export const CULTIVOS: Cultivo[] = [
  { id: 'huerta',    nombre: 'Huerta / hortalizas',   kc: 1.05, prof_raiz_mm: 400,  agotamiento: 0.4 },
  { id: 'frutales',  nombre: 'Frutales de pepita/carozo', kc: 1.15, prof_raiz_mm: 1000, agotamiento: 0.5 },
  { id: 'vid',       nombre: 'Vid',                    kc: 0.70, prof_raiz_mm: 1000, agotamiento: 0.45 },
  { id: 'olivo',     nombre: 'Olivo',                  kc: 0.65, prof_raiz_mm: 1200, agotamiento: 0.65 },
  { id: 'citricos',  nombre: 'Cítricos',              kc: 0.75, prof_raiz_mm: 900,  agotamiento: 0.5 },
  { id: 'aromaticas',nombre: 'Aromáticas / medicinales', kc: 0.90, prof_raiz_mm: 400, agotamiento: 0.45 },
  { id: 'pastura',   nombre: 'Pastura / forraje',      kc: 0.95, prof_raiz_mm: 600,  agotamiento: 0.55 },
  { id: 'cesped',    nombre: 'Césped / jardín',        kc: 0.85, prof_raiz_mm: 300,  agotamiento: 0.4 },
  { id: 'maiz',      nombre: 'Maíz',                   kc: 1.15, prof_raiz_mm: 900,  agotamiento: 0.55 },
  { id: 'forestal',  nombre: 'Forestal / monte joven', kc: 1.00, prof_raiz_mm: 1200, agotamiento: 0.6 },
];

// ─── Sistemas de riego ─────────────────────────────────────────────────────────

/**
 * De dónde sale el rango de eficiencia de aplicación de cada sistema. Son citas:
 * se imprimen como están, sin traducir.
 */
export const FUENTES_EFICIENCIA = {
  unl: {
    cita: 'Irmak, Odhiambo, Kranz y Eisenhauer (2011), «Irrigation Efficiency and Uniformity, and Crop Water Use Efficiency», University of Nebraska–Lincoln Extension, EC732, tabla 2.',
    url:  'https://extensionpubs.unl.edu/publication/ec732/2011/pdf/view/ec732-2011.pdf',
  },
  fao: {
    cita: 'Phocaides (2007), «Handbook on Pressurized Irrigation Techniques», 2.ª ed., FAO, capítulo 6, tabla 6.7.',
    url:  'https://www.fao.org/4/a1336e/a1336e06.pdf',
  },
} as const;

export interface SistemaRiego {
  id:          string;
  nombre:      string;
  eficiencia:  number;   // eficiencia de aplicación (0–1)
  /**
   * Lo que publica la fuente para esa fila, como fracción. Son eficiencias
   * *potenciales*: equipos bien diseñados y bien manejados. `[0,95, 1]` es la
   * forma de escribir «más de 95 %», que es como está publicado.
   */
  rango:       readonly [number, number];
  /** La fila de la tabla, dicha como la dice la fuente. */
  fila:        string;
  /** `true` cuando la fuente no trae ese sistema y se usa la fila más parecida. */
  prestada?:   true;
  fuente:      keyof typeof FUENTES_EFICIENCIA;
  caudal_lh:   number;   // caudal por emisor típico (L/h)
  esp_emisor_m:number;   // espaciamiento entre emisores sobre la línea (m)
  esp_lateral_m:number;  // espaciamiento entre líneas (m)
}

/**
 * Los once valores estaban sin fuente. El 30/12/2026 se los contrastó uno por
 * uno contra las dos publicaciones de arriba y **los once caen adentro del rango
 * publicado**: no se movió ninguno. Dos quedan en el borde y conviene saberlo si
 * se dimensiona fino: el pivote usa el techo de su rango y el cañón, el piso.
 */
export const SISTEMAS: SistemaRiego[] = [
  { id: 'goteo',      nombre: 'Goteo',                        eficiencia: 0.90, rango: [0.85, 0.95], fila: 'goteo superficial', fuente: 'unl',
    caudal_lh: 2,     esp_emisor_m: 0.5,  esp_lateral_m: 1.0 },
  { id: 'goteo_esp',  nombre: 'Goteo espaciado (frutal)',     eficiencia: 0.90, rango: [0.85, 0.95], fila: 'goteo superficial', fuente: 'unl',
    caudal_lh: 4,     esp_emisor_m: 1.0,  esp_lateral_m: 3.0 },
  { id: 'cinta',      nombre: 'Cinta de goteo (hortaliza)',   eficiencia: 0.90, rango: [0.85, 0.95], fila: 'goteo superficial', fuente: 'unl',
    caudal_lh: 1,     esp_emisor_m: 0.2,  esp_lateral_m: 0.75 },
  { id: 'subsup',     nombre: 'Goteo subsuperficial',         eficiencia: 0.95, rango: [0.95, 1],    fila: 'goteo subsuperficial', fuente: 'unl',
    caudal_lh: 2,     esp_emisor_m: 0.4,  esp_lateral_m: 1.0 },
  { id: 'exudante',   nombre: 'Manguera exudante',            eficiencia: 0.88, rango: [0.85, 0.90], fila: 'riego localizado en línea continua', fuente: 'unl',
    caudal_lh: 4,     esp_emisor_m: 1.0,  esp_lateral_m: 1.0 },
  { id: 'microasp',   nombre: 'Microaspersión',               eficiencia: 0.80, rango: [0.75, 0.85], fila: 'microaspersores y microjets', fuente: 'fao',
    caudal_lh: 40,    esp_emisor_m: 3.0,  esp_lateral_m: 4.0 },
  { id: 'nebulizacion', nombre: 'Nebulización (invernadero)', eficiencia: 0.85, rango: [0.75, 0.85], fila: 'microaspersores y microjets', prestada: true, fuente: 'fao',
    caudal_lh: 7,     esp_emisor_m: 2.0,  esp_lateral_m: 2.0 },
  { id: 'aspersion',  nombre: 'Aspersión',                    eficiencia: 0.75, rango: [0.70, 0.85], fila: 'aspersión de cobertura total', fuente: 'unl',
    caudal_lh: 1000,  esp_emisor_m: 12,   esp_lateral_m: 12 },
  { id: 'canon',      nombre: 'Cañón / aspersor grande',      eficiencia: 0.65, rango: [0.65, 0.75], fila: 'cañón viajero', fuente: 'unl',
    caudal_lh: 10000, esp_emisor_m: 40,   esp_lateral_m: 40 },
  { id: 'pivote',     nombre: 'Pivote central',               eficiencia: 0.85, rango: [0.75, 0.85], fila: 'pivote central', fuente: 'unl',
    caudal_lh: 0,     esp_emisor_m: 0,    esp_lateral_m: 0 },
  { id: 'surco',      nombre: 'Surco / manto',                eficiencia: 0.55, rango: [0.45, 0.65], fila: 'surco convencional', fuente: 'unl',
    caudal_lh: 0,     esp_emisor_m: 0,    esp_lateral_m: 0 },
];

// ─── La conducción: lo que se pierde entre la fuente y el sector ───────────────

/**
 * Tabla 7 del anexo I: eficiencia de conducción de canales **bien mantenidos**,
 * según el largo y el suelo en el que están excavados. La cañería no está en esa
 * tabla: el 100 % es de EC732, p. 2, que lo da para conductos cerrados.
 */
export const FUENTE_CONDUCCION = {
  cita: 'Brouwer, Prins y Heibloem (1989), «Irrigation Scheduling», Irrigation Water Management Training Manual n.º 4, FAO, anexo I, tabla 7.',
  url:  'https://www.fao.org/4/t7202e/t7202e08.htm',
} as const;

export type ComoLlega    = 'sin_dato' | 'caneria' | 'revestido' | 'tierra';
export type TramoAcequia = 'corta' | 'media' | 'larga';

export interface Conduccion {
  como:   ComoLlega;
  /** Sólo cuentan en una acequia de tierra. */
  suelo?: GrupoTextura;
  tramo?: TramoAcequia;
}

export const FORMAS_DE_LLEGAR: ReadonlyArray<{ id: ComoLlega; nombre: string }> = [
  { id: 'sin_dato',  nombre: 'No lo sé todavía' },
  { id: 'caneria',   nombre: 'Por cañería' },
  { id: 'revestido', nombre: 'Por canal revestido' },
  { id: 'tierra',    nombre: 'Por acequia de tierra' },
];

/**
 * El suelo de la acequia, con los tres nombres de la tabla. Se corresponden con
 * los tres grupos de textura del Soil Survey Manual (`grupoTexturaUSDA`).
 */
export const SUELOS_DE_ACEQUIA: ReadonlyArray<{ id: GrupoTextura; nombre: string }> = [
  { id: 'arenoso',   nombre: 'suelo arenoso' },
  { id: 'franco',    nombre: 'suelo franco' },
  { id: 'arcilloso', nombre: 'suelo arcilloso' },
];

/** Los tres largos de la tabla, con la eficiencia de cada suelo. */
export const LARGOS_DE_ACEQUIA: ReadonlyArray<{ id: TramoAcequia; nombre: string; ec: Record<GrupoTextura, number> }> = [
  { id: 'corta', nombre: 'menos de 200 m',   ec: { arenoso: 0.80, franco: 0.85, arcilloso: 0.90 } },
  { id: 'media', nombre: 'de 200 a 2.000 m', ec: { arenoso: 0.70, franco: 0.75, arcilloso: 0.85 } },
  { id: 'larga', nombre: 'más de 2.000 m',   ec: { arenoso: 0.60, franco: 0.70, arcilloso: 0.80 } },
];

/** El canal revestido rinde lo mismo en los tres largos y en cualquier suelo. */
export const EC_REVESTIDO = 0.95;
export const EC_CANERIA   = 1;

/**
 * La eficiencia de conducción (0–1), o `null` si no se sabe cómo llega el agua.
 *
 * `null` también para una acequia de tierra a la que le falta el suelo o el
 * largo: elegir una casilla por el usuario movería el volumen entre un 10 y un
 * 40 % sin decirlo.
 */
export function eficienciaConduccion(c: Conduccion | null | undefined): number | null {
  if (c?.como === 'caneria')   return EC_CANERIA;
  if (c?.como === 'revestido') return EC_REVESTIDO;
  if (c?.como === 'tierra' && c.suelo) {
    return LARGOS_DE_ACEQUIA.find(l => l.id === c.tramo)?.ec[c.suelo] ?? null;
  }
  return null;
}

/** El suelo de la acequia según la textura de la capa de arriba, o `null` sin dato. */
export function sueloDeAcequia(suelo: Pick<DatosSuelo, 'arcilla' | 'arena' | 'limo'> | null): GrupoTextura | null {
  if (!suelo) return null;
  const clase = claseTexturaUSDA(suelo.arcilla, suelo.arena, suelo.limo);
  return clase === null ? null : grupoTexturaUSDA(clase).grupo;
}

// ─── Parámetros y resultado ────────────────────────────────────────────────────

export interface ParamsRiego {
  area_ha:       number;
  cultivo:       Cultivo;
  sistema:       SistemaRiego;
  eto_mes_mm:    number[];    // ETo mensual (mm/mes) — de clima
  precip_mes_mm: number[];    // precipitación mensual (mm/mes) — de clima
  agua_util_mm_m:number;      // agua útil del suelo (mm por metro de profundidad)
  horas_dia:     number;      // horas de operación disponibles por día
  /** Cómo llega el agua al sector. Sin esto no se descuenta nada, y se avisa. */
  conduccion?:   Conduccion | null;
}

export interface MesRiego {
  mes:            string;
  etc_mm:         number;   // ETc del mes (mm)
  precip_ef_mm:   number;   // precipitación efectiva (mm)
  neto_mm:        number;   // necesidad neta de riego (mm)
  bruto_mm:       number;   // necesidad bruta (÷ eficiencia)
  volumen_m3:     number;   // volumen para el sector (m³)
}

export interface ResultadoRiego {
  // Diseño en el mes pico
  mes_pico:            string;
  etc_pico_mm_dia:     number;
  neto_pico_mm_dia:    number;
  bruto_pico_mm_dia:   number;
  volumen_pico_m3_dia: number;
  caudal_continuo_ls:  number;   // caudal medio si se regara 24 h — nodo de consumo (B1)
  caudal_operativo_ls: number;   // caudal necesario en las horas de operación
  horas_dia:           number;   // las horas con las que sale ese caudal (1 a 24)
  // Diseño de emisores
  n_emisores:          number | null;
  caudal_sistema_lh:   number | null;
  horas_riego_dia:     number | null;
  // Calendario (turno de riego)
  lamina_neta_mm:      number;   // dosis por riego (RAW)
  lamina_bruta_mm:     number;
  intervalo_dias:      number;   // frecuencia en el mes pico
  tiempo_turno_h:      number | null;
  // Balance anual
  neto_anual_mm:       number;
  volumen_anual_m3:    number;
  /** Lo que hay que sacar de la fuente. `null` si no se sabe cómo llega el agua. */
  conduccion:          ConduccionCalculada | null;
  meses:               MesRiego[];
  advertencias:        Aviso[];
}

/** Lo que hay que sacar de la fuente para que al sector le llegue lo suyo. */
export interface ConduccionCalculada {
  /** Cómo llega, dicho para leer: «Por acequia de tierra, suelo franco, …». */
  como:             Aviso;
  /** Eficiencia de conducción (0–1). */
  eficiencia:       number;
  /** Conducción × aplicación (0–1). */
  eficiencia_total: number;
  caudal_toma_ls:   number;
  volumen_toma_m3:  number;
}

export const PLANTILLAS_RIEGO = {
  lluvia_alcanza: 'La lluvia efectiva cubre la demanda todo el año: riego sólo de apoyo en rachas secas.',
  pico: 'Pico de riego en {mes}: {neto} mm/día netos ({bruto} mm/día brutos con eficiencia {eficiencia} %).',
  faltan_horas: 'El sistema necesita {necesita} h/día en el pico pero hay {hay} h disponibles: subí el caudal, agregá líneas o dividí el sector en turnos.',
  baja_eficiencia: 'Sistema de baja eficiencia: para la misma lámina neta, el goteo pide un {ahorro} % menos de agua.',
  todos_los_dias: 'Turno de riego todos los días, con lámina neta de {lamina} mm (agua útil de la zona radicular).',
  cada_tantos: 'Turno de riego cada {dias} días aproximadamente, con lámina neta de {lamina} mm (agua útil de la zona radicular).',
  sin_conduccion: 'El volumen y el caudal son los que tienen que llegar al sector. No descuentan lo que se pierde en el camino, porque falta decir cómo llega el agua: en una acequia de tierra bien mantenida se pierde entre el {menos} y el {mas} %.',
  por_caneria: 'Por cañería cerrada no se descuenta nada en el camino: lo que sale de la fuente llega al sector.',
  se_pierde: 'De lo que sale de la fuente, el {perdida} % se pierde antes de llegar: para que al sector le entren {sector} m³ por año hay que sacar {toma} m³. Vale para un canal bien mantenido; mal mantenido, la misma tabla avisa que puede rendir hasta la mitad.',
  tierra: 'Por acequia de tierra, {suelo}, {largo}',
} as const;

const DIAS_MES = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

/** Precipitación efectiva mensual — método USDA-SCS simplificado. */
export function precipEfectiva(p_mm: number): number {
  if (p_mm <= 0) return 0;
  if (p_mm <= 250) return Math.round((p_mm * (125 - 0.2 * p_mm) / 125) * 10) / 10;
  return Math.round((125 + 0.1 * p_mm) * 10) / 10;
}

export function calcularRiego(p: ParamsRiego): ResultadoRiego | null {
  if (p.area_ha <= 0) return null;

  const area_m2 = p.area_ha * 10000;
  const ef = Math.max(0.3, Math.min(1, p.sistema.eficiencia));

  // Balance mensual
  const meses: MesRiego[] = MESES.map((nombre, i) => {
    const eto = p.eto_mes_mm[i] ?? 0;
    const etc = eto * p.cultivo.kc;
    const pef = precipEfectiva(p.precip_mes_mm[i] ?? 0);
    const neto = Math.max(0, etc - pef);
    const bruto = neto / ef;
    return {
      mes: nombre,
      etc_mm:       Math.round(etc * 10) / 10,
      precip_ef_mm: Math.round(pef * 10) / 10,
      neto_mm:      Math.round(neto * 10) / 10,
      bruto_mm:     Math.round(bruto * 10) / 10,
      volumen_m3:   Math.round((bruto / 1000) * area_m2),   // mm → m: /1000; ×m² = m³
    };
  });

  // Mes pico = mayor necesidad neta
  let iPico = 0;
  for (let i = 1; i < 12; i++) if (meses[i]!.neto_mm > meses[iPico]!.neto_mm) iPico = i;
  const mp = meses[iPico]!;
  const diasPico = DIAS_MES[iPico] ?? 30;

  const etc_pico_dia   = mp.etc_mm / diasPico;
  const neto_pico_dia  = mp.neto_mm / diasPico;
  const bruto_pico_dia = mp.bruto_mm / diasPico;
  const volumen_pico_dia = (bruto_pico_dia / 1000) * area_m2;   // m³/día

  const caudal_continuo_ls  = (volumen_pico_dia * 1000) / 86400;  // m³/día → L/s (24 h)
  const horas = Math.max(1, Math.min(24, p.horas_dia));
  // Es el caudal mínimo del sistema que publica la FAO, Q = 10·A·dg/(i·t) en m³/h
  // (Phocaides 2007, cap. 6), con dg/i igual a la lámina bruta de un día. Sale de
  // regar toda la superficie adentro del intervalo: los sectores se turnan y cada
  // uno recibe el caudal entero, así que partir el lote en más sectores no lo
  // cambia ni hay picos de sectores que sumar.
  const caudal_operativo_ls = (volumen_pico_dia * 1000) / (horas * 3600);

  // Diseño de emisores (no aplica a surco/manto)
  let n_emisores: number | null = null;
  let caudal_sistema_lh: number | null = null;
  let horas_riego_dia: number | null = null;
  if (p.sistema.esp_emisor_m > 0 && p.sistema.esp_lateral_m > 0 && p.sistema.caudal_lh > 0) {
    const emisores_ha = 10000 / (p.sistema.esp_emisor_m * p.sistema.esp_lateral_m);
    n_emisores = Math.round(emisores_ha * p.area_ha);
    caudal_sistema_lh = Math.round(n_emisores * p.sistema.caudal_lh);
    // horas de riego para aportar el bruto diario del mes pico
    const litros_dia = volumen_pico_dia * 1000;
    horas_riego_dia = caudal_sistema_lh > 0 ? Math.round((litros_dia / caudal_sistema_lh) * 100) / 100 : null;
  }

  // Calendario — dosis por turno (RAW) según agua útil y profundidad radicular
  const awc_zona_mm = (p.agua_util_mm_m / 1000) * p.cultivo.prof_raiz_mm;  // agua útil en la zona radicular
  const lamina_neta = awc_zona_mm * p.cultivo.agotamiento;                  // RAW = p · TAW
  const lamina_bruta = lamina_neta / ef;
  const intervalo = neto_pico_dia > 0 ? Math.max(1, Math.round(lamina_neta / neto_pico_dia)) : 0;
  let tiempo_turno_h: number | null = null;
  if (caudal_sistema_lh && caudal_sistema_lh > 0) {
    const litros_turno = (lamina_bruta / 1000) * area_m2 * 1000;
    tiempo_turno_h = Math.round((litros_turno / caudal_sistema_lh) * 100) / 100;
  }

  const neto_anual = meses.reduce((s, m) => s + m.neto_mm, 0);
  const volumen_anual = meses.reduce((s, m) => s + m.volumen_m3, 0);

  const T = PLANTILLAS_RIEGO;
  const advertencias: Aviso[] = [];
  if (neto_anual <= 0) {
    advertencias.push({ clave: T.lluvia_alcanza });
  } else {
    advertencias.push({
      clave: T.pico,
      datos: {
        neto: Math.round(neto_pico_dia * 10) / 10, bruto: Math.round(bruto_pico_dia * 10) / 10,
        eficiencia: Math.round(ef * 100),
      },
      rotulos: { mes: mp.mes },
    });
  }
  if (horas_riego_dia !== null && horas_riego_dia > horas) {
    advertencias.push({ clave: T.faltan_horas, datos: { necesita: horas_riego_dia, hay: horas } });
  }
  if (['surco', 'aspersion', 'canon'].includes(p.sistema.id)) {
    // Con las eficiencias de la propia tabla: la bruta es neta/ef, así que el
    // cociente de las dos es lo único que decide y no depende del clima.
    const goteo = SISTEMAS.find(s => s.id === 'goteo')!.eficiencia;
    advertencias.push({ clave: T.baja_eficiencia, datos: { ahorro: Math.round((1 - ef / goteo) * 100) } });
  }
  if (intervalo >= 1) {
    advertencias.push({
      clave: intervalo === 1 ? T.todos_los_dias : T.cada_tantos,
      datos: { dias: intervalo, lamina: Math.round(lamina_neta) },
    });
  }

  // Lo que se pierde en el camino. No toca ninguno de los números de arriba, que
  // son los de la cabecera del sector.
  const ec = eficienciaConduccion(p.conduccion);
  const conduccion: ConduccionCalculada | null = ec === null ? null : {
    como:             comoLlega(p.conduccion!),
    eficiencia:       ec,
    eficiencia_total: Math.round(ec * ef * 1000) / 1000,
    caudal_toma_ls:   Math.round((caudal_continuo_ls / ec) * 1000) / 1000,
    volumen_toma_m3:  Math.round(volumen_anual / ec),
  };
  if (volumen_anual > 0) {
    if (ec === null) {
      const publicadas = LARGOS_DE_ACEQUIA.flatMap(l => Object.values(l.ec));
      advertencias.push({ clave: T.sin_conduccion, datos: {
        menos: Math.round((1 - Math.max(...publicadas)) * 100),
        mas:   Math.round((1 - Math.min(...publicadas)) * 100),
      } });
    } else if (ec === EC_CANERIA) {
      advertencias.push({ clave: T.por_caneria });
    } else {
      advertencias.push({ clave: T.se_pierde, datos: {
        perdida: Math.round((1 - ec) * 100),
        sector:  formatearNumero(Math.round(volumen_anual)),
        toma:    formatearNumero(conduccion!.volumen_toma_m3),
      } });
    }
  }

  return {
    mes_pico: mp.mes,
    etc_pico_mm_dia:   Math.round(etc_pico_dia * 100) / 100,
    neto_pico_mm_dia:  Math.round(neto_pico_dia * 100) / 100,
    bruto_pico_mm_dia: Math.round(bruto_pico_dia * 100) / 100,
    volumen_pico_m3_dia: Math.round(volumen_pico_dia * 100) / 100,
    caudal_continuo_ls:  Math.round(caudal_continuo_ls * 1000) / 1000,
    caudal_operativo_ls: Math.round(caudal_operativo_ls * 100) / 100,
    horas_dia: horas,
    n_emisores,
    caudal_sistema_lh,
    horas_riego_dia,
    lamina_neta_mm:  Math.round(lamina_neta * 10) / 10,
    lamina_bruta_mm: Math.round(lamina_bruta * 10) / 10,
    intervalo_dias:  intervalo,
    tiempo_turno_h,
    neto_anual_mm:   Math.round(neto_anual),
    volumen_anual_m3: Math.round(volumen_anual),
    conduccion,
    meses,
    advertencias,
  };
}

/** Cómo llega el agua, dicho para leer. */
function comoLlega(c: Conduccion): Aviso {
  if (c.como !== 'tierra') return { clave: FORMAS_DE_LLEGAR.find(f => f.id === c.como)!.nombre };
  return { clave: PLANTILLAS_RIEGO.tierra, rotulos: {
    suelo: SUELOS_DE_ACEQUIA.find(s => s.id === c.suelo)!.nombre,
    largo: LARGOS_DE_ACEQUIA.find(l => l.id === c.tramo)!.nombre,
  } };
}

// ─── Resumen para el informe ───────────────────────────────────────────────────

export interface RiegoResumen {
  cultivo:             string;
  sistema:             string;
  area_ha:             number;
  mes_pico:            string;
  neto_pico_mm_dia:    number;
  caudal_continuo_ls:  number;
  volumen_anual_m3:    number;
  intervalo_dias:      number;
  lamina_neta_mm:      number;
  /**
   * La lámina del mes pico con lo que pierde el método. Falta en lo guardado
   * antes del 31/12/2026; ahí sale del caudal continuo, que es la misma cuenta.
   */
  bruto_pico_mm_dia?:  number;
  // Los tres que siguen faltan en lo guardado antes del 30/12/2026.
  /** El caudal mientras se riega, y las horas por día con las que sale. */
  caudal_operativo_ls?: number;
  horas_dia?:           number;
  /** Falta también cuando no se dijo cómo llega el agua. */
  conduccion?:          ConduccionCalculada;
}

/** Campos que carga el usuario en el panel — se guardan para no perderlos al
 *  cambiar de pestaña (el panel se desmonta y volvería a los valores por defecto). */
export interface RiegoInputs {
  area:      number;
  cultivoId: string;
  sistemaId: string;
  horas:     number;
  /** Falta en lo guardado antes del 30/12/2026. */
  conduccion?: Conduccion;
}

/** Extrae ETo y precipitación mensual de los datos de clima para el motor de riego. */
export function seriesClima(clima: DatosClima): { eto: number[]; precip: number[] } {
  return {
    eto:    clima.meses.map(m => m.etp_mm),
    precip: clima.meses.map(m => m.precip_mm),
  };
}

/** Agua útil por metro (mm/m) a partir del perfil de suelo (0–100 cm). */
/**
 * El agua útil que se asume cuando no se cargó el panel de Suelo.
 *
 * 120 mm por metro de perfil es un suelo franco medio, que es el supuesto
 * menos comprometido para un predio del que todavía no se sabe la textura.
 * El número estaba dos veces en `RiegoPanel.tsx` —como fallback y escrito
 * a mano en el aviso de al lado—, a setenta líneas de distancia.
 */
export const AGUA_UTIL_ASUMIDA_MM_M = 120;

export function aguaUtilPorMetro(suelo: DatosSuelo): number {
  // total_mm_100 es la AWC de 0–100 cm ≈ mm por metro
  return Math.round(suelo.agua_util.total_mm_100);
}

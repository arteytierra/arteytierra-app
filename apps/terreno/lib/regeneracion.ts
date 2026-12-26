/**
 * El indicador de regeneración hídrica: si el predio se está regenerando.
 *
 * ── Qué contesta ────────────────────────────────────────────────────────────
 *
 * Es la última pieza del plan de seis. Junta lo que dejaron las otras —lo que
 * alguien midió en el campo, lo que vio el satélite, lo que calcularon los
 * análisis y lo que el proyecto declara— y contesta una sola cosa: **qué cambió,
 * para qué lado y con qué se sabe**.
 *
 * ── Por qué no hay una nota ─────────────────────────────────────────────────
 *
 * Un 72 sobre 100 obliga a decidir cuántos puntos de carbono valen un punto de
 * agua, y eso no lo publicó nadie. Lo que sí está publicado para juntar partes
 * que no se suman es el principio del indicador ODS 15.3.1 de Naciones Unidas,
 * **«One Out, All Out»**: si una parte empeora, el conjunto empeora aunque las
 * otras mejoren. Es lo que se usa acá. Las partes son las de este módulo y no las
 * de aquel indicador —que son cobertura de la tierra, productividad y carbono—,
 * así que el resultado **no es el ODS 15.3.1** ni se presenta como tal.
 *
 * ── Qué se califica y qué sólo se muestra ───────────────────────────────────
 *
 * Se califican las dos líneas que tienen una medición repetida con un error
 * conocido:
 *
 * - **La cobertura.** La tendencia del vigor con la lluvia descontada
 *   (`lib/tendencia.ts`) y el suelo cubierto contado a pie, comparado sólo contra
 *   el mismo lugar en la misma época de otro año.
 * - **El agua que entra al suelo.** No se mide: se calcula con el número de curva
 *   que la tabla del USDA le da al suelo cubierto que alguien contó. Sale de la
 *   misma medición que la anterior y por eso no es una segunda confirmación; en un
 *   método donde manda lo peor, contarla dos veces no suma nada.
 *
 * Las otras dos se muestran y no se califican:
 *
 * - **El agua guardada.** Un espejo sube y baja con la lluvia y con el uso. Un año
 *   con más agua no es una obra que funciona mejor.
 * - **El carbono.** Lo que hay es un mapa mundial y tasas publicadas. Ninguno de
 *   los dos se entera de lo que pasó en este suelo.
 *
 * ── Las fuentes ─────────────────────────────────────────────────────────────
 *
 * 1 · USDA NRCS (1986), *Urban Hydrology for Small Watersheds*, TR-55, 2.ª ed.
 *     Tabla 2-2c para pastizales de zona húmeda y tabla 2-2d, fila «Herbaceous»,
 *     para zonas áridas y semiáridas. El suelo cubierto es el que tapan el pasto,
 *     la hojarasca y el arbusto. **Los límites de la tabla:** es de pastizales, no
 *     de cultivos ni de monte; pide además que el pastoreo no sea intenso; y el
 *     propio manual avisa que el método es menos exacto con menos de media
 *     pulgada de escurrimiento.
 * 2 · Evans y Love (1957), *The Step-Point Method of Sampling*, J. Range
 *     Management 10, 208-212: contar la cobertura caminando, de a un punto.
 * 3 · Naciones Unidas, metadatos del indicador ODS 15.3.1.
 *
 * ── Criterios propios, que no salen de ninguna publicación ──────────────────
 *
 * Que un mismo lugar son 200 m, que la misma época son 45 días y que se cuentan
 * cien puntos. Están declarados en las constantes, con su cuenta.
 *
 * ── Qué se rompe si cambia ──────────────────────────────────────────────────
 *
 * Lo imprime `components/RegeneracionHidrica.tsx`. Un sentido mal puesto le dice a
 * alguien que su campo se regenera cuando no, o al revés.
 */

import { UNION_Y, type Aviso } from './aviso';
import type { EntradaBitacora } from './bitacora';
import { CLASES_ARIDEZ } from './clima';
import { COBERTURAS, escurrimientoSCS, type GrupoHidro } from './cuenca';
import { distanciaMetros } from './dibujos';
import type { MedicionAgua } from './satelite';
import { ANIOS_MINIMOS, type Tendencia } from './tendencia';

export const FUENTES_REGENERACION = [
  'Naciones Unidas, metadatos del indicador ODS 15.3.1, principio «One Out, All Out»',
  'USDA NRCS, TR-55 «Urban Hydrology for Small Watersheds», 2.ª ed. (1986), tablas 2-2c y 2-2d',
  'Evans y Love (1957), «The Step-Point Method of Sampling», J. Range Management 10, 208-212',
  'Evans y Geerken (2004) y Wessels et al. (2007), J. Arid Environments 57 y 68: el vigor sin la lluvia',
] as const;

// ─── El suelo cubierto, contado a pie ─────────────────────────────────────────

/** Cuántos puntos se cuentan en una caminata. */
export const PUNTOS_AL_PASO = 100;

/**
 * Cuánto pueden diferir dos mediciones sin que haya cambiado nada, en puntos
 * porcentuales y con 95 % de confianza.
 *
 * Cada punto cae o no cae sobre suelo cubierto, así que es una proporción y su
 * error se calcula: 1,96 · √(2·p·(1−p)/n), con el peor caso, p = 0,5. Supone que
 * los puntos son independientes; en un campo de manchones grandes el error es
 * mayor que éste, no menor.
 */
export function errorEntreDosMediciones(puntos: number): number {
  return 100 * 1.96 * Math.sqrt((2 * 0.5 * 0.5) / puntos);
}

/** El cambio más chico que se nombra: 14 puntos, con cien contados cada vez. */
export const CAMBIO_MINIMO_SUELO = Math.ceil(errorEntreDosMediciones(PUNTOS_AL_PASO));

/**
 * Hasta qué distancia dos mediciones son del mismo lugar.
 *
 * Es criterio propio: cien puntos cada dos pasos son unos 150 m de caminata, más
 * el error del GPS del teléfono.
 */
export const RADIO_MISMO_LUGAR_M = 200;

/**
 * Cuántos días de diferencia admite la misma época del año.
 *
 * También propio. El pasto cambia de cobertura entre el fin del invierno y el
 * verano mucho más que de un año al otro: comparar agosto con enero mediría la
 * estación.
 */
export const DIAS_MISMA_EPOCA = 45;

export interface MedicionDeSuelo {
  id: string;
  fecha: string;
  lat: number;
  lng: number;
  cubierto_pct: number;
}

/** La nota con la que la guía del formulario deja anotada una medición. */
export const NOTA_DE_SUELO = `Suelo cubierto, ${PUNTOS_AL_PASO} puntos al paso.`;

export const hablaDeSueloCubierto = (nota: string): boolean => /suelo\s+cubierto/i.test(nota);

/**
 * Las entradas de la bitácora que son una medición de suelo cubierto.
 *
 * Se reconocen por la unidad y porque la nota lo dice. Un «80 %» suelto puede ser
 * cuántos árboles prendieron, y tomarlo por cobertura del suelo cambiaría el
 * indicador sin que nadie lo pida. La categoría no se mira: la que viene elegida
 * por defecto es otra, y un olvido no tiene que perder la medición.
 */
export function medicionesDeSuelo(bitacora: readonly EntradaBitacora[]): MedicionDeSuelo[] {
  return bitacora.flatMap((e) => {
    const v = e.medicion_valor;
    if (e.medicion_unidad !== '%' || v === null || v < 0 || v > 100) return [];
    if (!hablaDeSueloCubierto(e.nota)) return [];
    return [{ id: e.id, fecha: e.fecha, lat: e.lat, lng: e.lng, cubierto_pct: v }];
  });
}

const ANIO_DIAS = 365.25;
const enDias = (fecha: string): number => Date.parse(`${fecha}T12:00:00Z`) / 86_400_000;

/** Si dos fechas son del mismo momento del año, en años distintos. */
export function mismaEpoca(a: string, b: string): boolean {
  const dias = Math.abs(enDias(a) - enDias(b));
  const resto = dias % ANIO_DIAS;
  return dias > ANIO_DIAS / 2 && Math.min(resto, ANIO_DIAS - resto) <= DIAS_MISMA_EPOCA;
}

export interface LugarMedido {
  /** La más nueva que tiene con qué compararse; si no hay ninguna, la más nueva. */
  ahora: MedicionDeSuelo;
  /** La más vieja del mismo lugar y la misma época. */
  antes: MedicionDeSuelo | null;
  /** En puntos porcentuales. `null` si no hay con qué comparar. */
  cambio: number | null;
}

/**
 * El par que se compara, en las mediciones de un lugar ordenadas de nueva a vieja.
 *
 * No alcanza con mirar la última: quien midió dos eneros seguidos y después un
 * julio perdería la comparación que ya tenía hecha.
 */
function compararLugar(grupo: readonly [MedicionDeSuelo, ...MedicionDeSuelo[]]): LugarMedido {
  for (const ahora of grupo) {
    const antes = grupo
      .filter((m) => m.fecha < ahora.fecha && mismaEpoca(ahora.fecha, m.fecha)).at(-1);
    if (antes) return { ahora, antes, cambio: ahora.cubierto_pct - antes.cubierto_pct };
  }
  return { ahora: grupo[0], antes: null, cambio: null };
}

/** Las mediciones agrupadas por lugar, del que se midió último al que hace más. */
export function lugaresMedidos(mediciones: readonly MedicionDeSuelo[]): LugarMedido[] {
  let quedan = [...mediciones].sort((a, b) => b.fecha.localeCompare(a.fecha));
  const lugares: LugarMedido[] = [];
  while (quedan.length > 0) {
    const [ultima, ...resto] = quedan as [MedicionDeSuelo, ...MedicionDeSuelo[]];
    const mismos = resto.filter(
      (m) => distanciaMetros(ultima.lat, ultima.lng, m.lat, m.lng) <= RADIO_MISMO_LUGAR_M,
    );
    lugares.push(compararLugar([ultima, ...mismos]));
    quedan = resto.filter((m) => !mismos.includes(m));
  }
  return lugares;
}

/**
 * De los lugares medidos, cuál se cuenta.
 *
 * El que más cayó, si alguno cayó de verdad; si no, el que más subió; y si ninguno
 * se puede comparar todavía, el último que se midió.
 */
export function lugarQueManda(lugares: readonly LugarMedido[]): LugarMedido | null {
  const conPar = lugares.filter((l) => l.cambio !== null);
  if (conPar.length === 0) return lugares[0] ?? null;
  const peor = conPar.reduce((a, b) => (b.cambio! < a.cambio! ? b : a));
  if (peor.cambio! <= -CAMBIO_MINIMO_SUELO) return peor;
  return conPar.reduce((a, b) => (b.cambio! > a.cambio! ? b : a));
}

/**
 * Cuándo conviene repetir una medición: el próximo aniversario.
 *
 * Si el de este año ya pasó pero la época sigue abierta, es hoy.
 */
export function cuandoRepetir(fecha: string, hoy: Date): string {
  const [a = 0, m = 1, d = 1] = fecha.split('-').map(Number);
  const cierre = hoy.getTime() - DIAS_MISMA_EPOCA * 86_400_000;
  let n = 1;
  while (Date.UTC(a + n, m - 1, d, 12) < cierre) n++;
  return new Date(Math.max(Date.UTC(a + n, m - 1, d, 12), hoy.getTime()))
    .toISOString().slice(0, 10);
}

// ─── El agua que entra al suelo ───────────────────────────────────────────────

/** Debajo de esta relación entre lluvia y evaporación va la tabla de zona seca. */
export const ARIDEZ_ZONA_SECA = CLASES_ARIDEZ.find((c) => c.clase === 'Semiárido')!.hasta;

/** La tormenta con la que se compara: la que usa el resto de la app por defecto. */
export const PERIODO_TORMENTA = 10;

/**
 * Media pulgada de escurrimiento y un número de curva de 40: por debajo de
 * cualquiera de los dos, dice TR-55, conviene calcularlo de otra manera.
 */
export const ESCURRIMIENTO_FLOJO_MM = 12.7;
export const CN_FLOJO = 40;

export type Condicion = 'pobre' | 'regular' | 'buena';

/** Los porcentajes de suelo cubierto que separan las tres condiciones. */
export function cortesDeCondicion(seco: boolean): { regular: number; buena: number } {
  return seco ? { regular: 30, buena: 70 } : { regular: 50, buena: 75 };
}

export function condicionDelSuelo(cubierto_pct: number, seco: boolean): Condicion {
  const cortes = cortesDeCondicion(seco);
  if (cubierto_pct < cortes.regular) return 'pobre';
  return cubierto_pct > cortes.buena ? 'buena' : 'regular';
}

/**
 * TR-55, tabla 2-2d, fila «Herbaceous».
 *
 * El grupo A no tiene número: la tabla lo da sólo para el arbustal del desierto.
 */
const CN_ZONA_SECA: Readonly<Record<Condicion, Readonly<Record<GrupoHidro, number | null>>>> = {
  pobre:   { A: null, B: 80, C: 87, D: 93 },
  regular: { A: null, B: 71, C: 81, D: 89 },
  buena:   { A: null, B: 62, C: 74, D: 85 },
};

/** La tabla 2-2c ya vive en `COBERTURAS`, que es la que usa la pestaña Cuenca. */
const PASTURA: Readonly<Record<Condicion, string>> = {
  pobre: 'pastura_pobre', regular: 'pastura_regular', buena: 'pastura_buena',
};

/** El número de curva, o `null` donde la tabla publicada no lo da. */
export function numeroDeCurva(
  condicion: Condicion, grupo: GrupoHidro, seco: boolean,
): number | null {
  if (seco) return CN_ZONA_SECA[condicion][grupo];
  return COBERTURAS.find((c) => c.id === PASTURA[condicion])?.cn[grupo] ?? null;
}

/**
 * De una lluvia de un día, cuánto entra y cuánto se va, en mm enteros.
 *
 * «Entra» es lo que no escurre: incluye lo que moja las hojas y se evapora después.
 */
export function repartirTormenta(
  lluvia_mm: number, cn: number,
): { entra_mm: number; escurre_mm: number } {
  const escurre_mm = Math.round(escurrimientoSCS(lluvia_mm, cn));
  return { entra_mm: Math.round(lluvia_mm) - escurre_mm, escurre_mm };
}

// ─── Lo que hay para decir ────────────────────────────────────────────────────

export type Sentido =
  | 'mejora' | 'empeora'
  /** Se comparó y la diferencia no pasa del error de medirla. */
  | 'igual'
  /** Se califica, pero todavía no hay con qué. */
  | 'sin_base'
  /** Se muestra y no se califica nunca. */
  | 'dato';

export type IdLinea = 'retenida' | 'infiltrada' | 'cobertura' | 'carbono';

/** Con qué se sabe un dato. La pantalla lo escribe al lado de cada uno. */
export type Naturaleza = 'satelite' | 'campo' | 'calculado';

export interface DatoRegeneracion {
  aviso: Aviso;
  naturaleza: Naturaleza;
}

export interface LineaRegeneracion {
  id: IdLinea;
  sentido: Sentido;
  lecturas: Aviso[];
  datos: DatoRegeneracion[];
  /** Por qué no se califica, o qué hay que mirar antes de creerle. */
  aclaraciones: Aviso[];
}

export interface IndicadorRegeneracion {
  sentido: Exclude<Sentido, 'dato'>;
  titular: Aviso;
  lineas: LineaRegeneracion[];
  /** Qué falta hacer para saberlo mejor, en orden de importancia. */
  pasos: Aviso[];
}

export const TITULOS_LINEA: Readonly<Record<IdLinea, string>> = {
  retenida: 'Agua guardada',
  infiltrada: 'Agua que entra al suelo',
  cobertura: 'Cobertura',
  carbono: 'Carbono del suelo',
};

/** Las dos que se califican, escritas para ir adentro de una oración. */
export const LINEA_EN_ORACION = {
  infiltrada: 'el agua que entra al suelo',
  cobertura: 'la cobertura',
} as const;

export const PLANTILLAS_TITULAR = {
  empeora: 'Hay un retroceso: {lineas}. Mientras una parte empeora no se puede decir que el predio se esté regenerando, aunque otra mejore.',
  mejora: 'Hay una mejora: {lineas}. De lo que se puede comparar, nada empeoró.',
  igual: 'No se distingue un cambio en lo que se puede comparar: {lineas}. No quiere decir que esté igual, sino que la diferencia es más chica que el error de medirla.',
  sin_base: 'Todavía no hay con qué decir si el predio se está regenerando. Esto es el punto de partida.',
} as const;

export const PLANTILLAS_RETENIDA = {
  reservas: 'Las reservas cargadas en el proyecto guardan {m3} m³ útiles: lo mismo que si {mm} mm de lluvia se quedaran en todo el predio.',
  reservas_poco: 'Las reservas cargadas en el proyecto guardan {m3} m³ útiles. Repartidos en todo el predio no llegan a una décima de milímetro de lluvia.',
  reservas_sin_area: 'Las reservas cargadas en el proyecto guardan {m3} m³ útiles.',
  solo_espejo: 'Desde el satélite se ve agua adentro del predio, pero el proyecto no tiene cargado cuánto guarda.',
  nada: 'El proyecto no tiene reservas de agua cargadas.',
  dato_espejo: 'El {fecha} el espejo de agua medía {ha} ha.',
  dato_mayor: 'El más grande de los últimos doce meses fue de {ha} ha, el {fecha}.',
  dato_lluvia: 'En este punto llueven unos {mm} mm por año.',
  no_se_califica: 'No se califica: el espejo sube y baja con la lluvia y con el uso, y un año con más agua no es una obra que funciona mejor.',
} as const;

export const PLANTILLAS_INFILTRADA = {
  sola: 'Con {ahora} % de suelo cubierto, de una tormenta de {mm} mm en un día entran {entra} mm y se van {escurre}.',
  compara: 'Con {ahora} % de suelo cubierto, de una tormenta de {mm} mm en un día entran {entra} mm y se van {escurre}. Con el {antes} % de antes entraban {entra_antes}.',
  compara_igual: 'Con {ahora} % de suelo cubierto, de una tormenta de {mm} mm en un día entran {entra} mm y se van {escurre}. Contra la medición anterior no se distingue un cambio.',
  sin_tabla: 'La tabla publicada no trae un número para un suelo arenoso en una zona seca, así que no se calcula cuánta agua entra.',
  sin_datos: 'Todavía no se puede calcular cuánta agua entra al suelo.',
  dato_tormenta: 'La de {mm} mm es la lluvia de un día que en este punto vuelve cada {anios} años.',
  dato_hectarea: 'En una hectárea como la que mediste, {entra} mm son {m3} m³.',
  dato_buena: 'Con más de {corte} % de suelo cubierto y sin pastoreo intenso entrarían {entra} mm.',
  que_es: 'Se calcula, no se mide: sale de una tabla de pastizales que va por escalones de suelo cubierto, y «entra» es todo lo que no se va. En un cultivo o en un monte no vale.',
  flojo: 'Con tan poca agua que se va, el método es menos exacto: tomalo como orden de magnitud.',
  grietas: 'Este suelo puede agrietarse al secarse. La cuenta es para cuando ya está mojado: con las grietas abiertas entra mucha más agua.',
} as const;

export const PLANTILLAS_COBERTURA = {
  vigor_mejora: 'En {anios} años el vigor de la vegetación subió, y la lluvia no alcanza para explicarlo.',
  vigor_empeora: 'En {anios} años el vigor de la vegetación bajó, y la lluvia no alcanza para explicarlo.',
  vigor_igual: 'En {anios} años el vigor de la vegetación no muestra una tendencia que se distinga de lo que varía solo.',
  vigor_confundido: 'El vigor de la vegetación cambió en {anios} años, pero no se puede separar de la lluvia: no se cuenta ni como mejora ni como retroceso.',
  vigor_pocos: 'Para buscar una tendencia del vigor hacen falta {minimo} años de imágenes que se puedan comparar, y por ahora hay {anios}.',
  suelo_mejora: 'El suelo cubierto subió de {antes} % a {ahora} % entre el {fecha_antes} y el {fecha}, en el mismo lugar.',
  suelo_empeora: 'El suelo cubierto bajó de {antes} % a {ahora} % entre el {fecha_antes} y el {fecha}, en el mismo lugar.',
  suelo_igual: 'El suelo cubierto dio {antes} % el {fecha_antes} y {ahora} % el {fecha}: la diferencia entra en el error de contar {puntos} puntos.',
  suelo_solo: 'El {fecha} había {ahora} % de suelo cubierto. Falta otra medición del mismo lugar y la misma época para compararla.',
  nada: 'Todavía no hay ninguna medición de la cobertura.',
  dato_suelo: 'Suelo cubierto el {fecha}: {pct} %.',
  mas_verde: 'Más verde no siempre es mejor: un arbusto que invade el pastizal también sube el vigor. Andá a ver qué fue lo que creció.',
} as const;

export const PLANTILLAS_CARBONO = {
  con_practicas: 'Se estima que los primeros 30 cm de suelo guardan {stock} t de CO₂ equivalente por hectárea, y que las prácticas elegidas sumarían {captura} t por año en todo el predio.',
  sin_practicas: 'Se estima que los primeros 30 cm de suelo guardan {stock} t de CO₂ equivalente por hectárea.',
  solo_practicas: 'Se estima que las prácticas elegidas sumarían {captura} t de CO₂ equivalente por año en todo el predio.',
  nada: 'El proyecto no tiene el carbono calculado.',
  cota: 'Con tantas prácticas a la vez esa suma es un techo y no lo que hay que esperar.',
  no_se_califica: 'No se califica: sale de un mapa mundial y de tasas publicadas, no de este suelo. Para saber si subió hace falta un análisis de laboratorio de los primeros 30 cm, repetido en los mismos puntos después de unos años.',
} as const;

export const PLANTILLAS_PASOS = {
  medir: 'Medí el suelo cubierto en un lugar que represente al campo. Se hace caminando y sin instrumentos: abajo, en el formulario, está cómo.',
  repetir: 'Volvé a medir el suelo cubierto en el mismo lugar cerca del {fecha}. Con dos mediciones de la misma época se puede decir si cambió.',
  analisis: 'Para calcular cuánta agua entra al suelo falta correr en el mapa: {que}.',
  reservas: 'Si tenés represas, tanques o cisternas, cargalos en el mapa, en Agua → Balance de agua.',
} as const;

/** Qué análisis falta, dicho por dónde se corre. */
export const ANALISIS_QUE_FALTAN = {
  clima: 'el clima (pestaña Clima)',
  tormenta: 'los extremos (pestaña Clima, «Calcular extremos y riesgo»)',
  suelo: 'el suelo (pestaña Suelo)',
} as const;

/**
 * El que manda entre varios: lo peor; si nada empeora, lo que mejora.
 *
 * Es el «One Out, All Out» del ODS 15.3.1. Lo que no se pudo comparar no opina.
 */
export function elPeorManda(sentidos: readonly Sentido[]): Exclude<Sentido, 'dato'> {
  if (sentidos.includes('empeora')) return 'empeora';
  if (sentidos.includes('mejora')) return 'mejora';
  return sentidos.includes('igual') ? 'igual' : 'sin_base';
}

/** Lo que el proyecto tiene calculado o cargado. Cada parte puede faltar. */
export interface DatosDelProyecto {
  area_ha: number | null;
  lluvia_anual_mm: number | null;
  /** Lluvia sobre evapotranspiración potencial, del clima ya calibrado. */
  aridez: number | null;
  /** La lluvia de un día que vuelve cada `PERIODO_TORMENTA` años, en mm. */
  tormenta_mm: number | null;
  grupo: GrupoHidro | null;
  /** Si el suelo es, o puede ser, de los que se agrietan al secarse. */
  se_agrieta: boolean;
  /** Lo que se puede sacar de represas, tanques y cisternas cargados, en m³. */
  reserva_m3: number;
  carbono: {
    stock_tCO2e_ha: number | null;
    captura_tCO2e_anio: number;
    cota_superior: boolean;
  } | null;
}

export interface EntradaRegeneracion extends DatosDelProyecto {
  /** La serie del espejo, o `null` si el satélite está apagado o no contestó. */
  espejo: readonly MedicionAgua[] | null;
  /** La tendencia del vigor, o `null` por lo mismo. */
  vigor: Tendencia | null;
  bitacora: readonly EntradaBitacora[];
  hoy: Date;
}

const r1 = (v: number): number => Math.round(v * 10) / 10;
const fechaDe = (iso: string): string => iso.slice(0, 10);

function lineaRetenida(e: EntradaRegeneracion): LineaRegeneracion {
  const datos: DatoRegeneracion[] = [];
  const m3 = Math.round(e.reserva_m3);
  const medidas = (e.espejo ?? []).filter((m) => m.espejo_ha !== null);
  const hayEspejo = medidas.some((m) => m.espejo_ha! > 0);
  const ultima = medidas.at(-1);
  // Un predio sin agua a la vista y sin reservas cargadas no tiene nada que
  // contar: «el espejo medía 0 ha» ahí sería ruido. Con una represa cargada, en
  // cambio, es justo lo que hay que decir.
  if (ultima && (hayEspejo || m3 > 0)) {
    datos.push({
      aviso: {
        clave: PLANTILLAS_RETENIDA.dato_espejo,
        datos: { fecha: fechaDe(ultima.desde), ha: ultima.espejo_ha! },
      },
      naturaleza: 'satelite',
    });
    const mayor = medidas.reduce((a, b) => (b.espejo_ha! > a.espejo_ha! ? b : a));
    if (mayor.espejo_ha! > ultima.espejo_ha!) {
      datos.push({
        aviso: {
          clave: PLANTILLAS_RETENIDA.dato_mayor,
          datos: { fecha: fechaDe(mayor.desde), ha: mayor.espejo_ha! },
        },
        naturaleza: 'satelite',
      });
    }
  }

  let lectura: Aviso;
  if (m3 > 0) {
    // 1 mm sobre 1 ha son 10 m³.
    const mm = e.area_ha ? r1(m3 / (e.area_ha * 10)) : null;
    lectura = mm === null ? { clave: PLANTILLAS_RETENIDA.reservas_sin_area, datos: { m3 } }
      : mm < 0.1 ? { clave: PLANTILLAS_RETENIDA.reservas_poco, datos: { m3 } }
        : { clave: PLANTILLAS_RETENIDA.reservas, datos: { m3, mm } };
    if (mm !== null && e.lluvia_anual_mm !== null) {
      datos.push({
        aviso: {
          clave: PLANTILLAS_RETENIDA.dato_lluvia,
          datos: { mm: Math.round(e.lluvia_anual_mm) },
        },
        naturaleza: 'calculado',
      });
    }
  } else {
    lectura = {
      clave: hayEspejo ? PLANTILLAS_RETENIDA.solo_espejo : PLANTILLAS_RETENIDA.nada,
    };
  }

  return {
    id: 'retenida', sentido: 'dato', lecturas: [lectura], datos,
    aclaraciones: datos.length > 0 || m3 > 0
      ? [{ clave: PLANTILLAS_RETENIDA.no_se_califica }] : [],
  };
}

function lineaInfiltrada(e: EntradaRegeneracion, lugar: LugarMedido | null): LineaRegeneracion {
  const linea = (
    sentido: Sentido, lectura: Aviso,
    datos: DatoRegeneracion[] = [], aclaraciones: Aviso[] = [],
  ): LineaRegeneracion => ({ id: 'infiltrada', sentido, lecturas: [lectura], datos, aclaraciones });

  if (!lugar || e.aridez === null || e.tormenta_mm === null || e.grupo === null) {
    return linea('sin_base', { clave: PLANTILLAS_INFILTRADA.sin_datos });
  }
  const { aridez, tormenta_mm, grupo } = e;
  const seco = aridez < ARIDEZ_ZONA_SECA;
  const entraCon = (condicion: Condicion) => {
    const cn = numeroDeCurva(condicion, grupo, seco);
    return cn === null ? null : { cn, ...repartirTormenta(tormenta_mm, cn) };
  };

  const condicion = condicionDelSuelo(lugar.ahora.cubierto_pct, seco);
  const hoy = entraCon(condicion);
  if (!hoy) return linea('sin_base', { clave: PLANTILLAS_INFILTRADA.sin_tabla });

  const mm = Math.round(tormenta_mm);
  const base = {
    ahora: Math.round(lugar.ahora.cubierto_pct), mm, entra: hoy.entra_mm, escurre: hoy.escurre_mm,
  };
  let sentido: Sentido = 'sin_base';
  let lectura: Aviso = { clave: PLANTILLAS_INFILTRADA.sola, datos: base };
  if (lugar.antes && lugar.cambio !== null) {
    const antes = entraCon(condicionDelSuelo(lugar.antes.cubierto_pct, seco))!;
    const seDistingue = Math.abs(lugar.cambio) >= CAMBIO_MINIMO_SUELO;
    if (seDistingue && antes.entra_mm !== hoy.entra_mm) {
      sentido = hoy.entra_mm > antes.entra_mm ? 'mejora' : 'empeora';
      lectura = {
        clave: PLANTILLAS_INFILTRADA.compara,
        datos: {
          ...base, antes: Math.round(lugar.antes.cubierto_pct), entra_antes: antes.entra_mm,
        },
      };
    } else {
      sentido = 'igual';
      lectura = { clave: PLANTILLAS_INFILTRADA.compara_igual, datos: base };
    }
  }

  const calculado = (aviso: Aviso): DatoRegeneracion => ({ aviso, naturaleza: 'calculado' });
  const datos = [
    calculado({
      clave: PLANTILLAS_INFILTRADA.dato_tormenta, datos: { mm, anios: PERIODO_TORMENTA },
    }),
    calculado({
      clave: PLANTILLAS_INFILTRADA.dato_hectarea,
      datos: { entra: hoy.entra_mm, m3: hoy.entra_mm * 10 },
    }),
  ];
  if (condicion !== 'buena') {
    datos.push(calculado({
      clave: PLANTILLAS_INFILTRADA.dato_buena,
      datos: { corte: cortesDeCondicion(seco).buena, entra: entraCon('buena')!.entra_mm },
    }));
  }
  const aclaraciones: Aviso[] = [{ clave: PLANTILLAS_INFILTRADA.que_es }];
  if (hoy.escurre_mm < ESCURRIMIENTO_FLOJO_MM || hoy.cn < CN_FLOJO) {
    aclaraciones.push({ clave: PLANTILLAS_INFILTRADA.flojo });
  }
  if (e.se_agrieta) aclaraciones.push({ clave: PLANTILLAS_INFILTRADA.grietas });
  return linea(sentido, lectura, datos, aclaraciones);
}

/** Lo que dice el vigor visto desde el satélite. */
function leerVigor(v: Tendencia): { sentido: Sentido; lectura: Aviso } {
  const datos = { anios: v.anios };
  switch (v.veredicto) {
    case 'mejora':
      return { sentido: 'mejora', lectura: { clave: PLANTILLAS_COBERTURA.vigor_mejora, datos } };
    case 'empeora':
      return { sentido: 'empeora', lectura: { clave: PLANTILLAS_COBERTURA.vigor_empeora, datos } };
    case 'sin_tendencia':
      return { sentido: 'igual', lectura: { clave: PLANTILLAS_COBERTURA.vigor_igual, datos } };
    case 'confundida':
      return { sentido: 'sin_base', lectura: { clave: PLANTILLAS_COBERTURA.vigor_confundido, datos } };
    case 'pocos_anios':
      return {
        sentido: 'sin_base',
        lectura: {
          clave: PLANTILLAS_COBERTURA.vigor_pocos, datos: { ...datos, minimo: ANIOS_MINIMOS },
        },
      };
  }
}

/** Lo que dice el suelo cubierto contado a pie. */
function leerSuelo({ ahora, antes, cambio }: LugarMedido): { sentido: Sentido; lectura: Aviso } {
  const datos = { ahora: Math.round(ahora.cubierto_pct), fecha: ahora.fecha };
  if (!antes || cambio === null) {
    return { sentido: 'sin_base', lectura: { clave: PLANTILLAS_COBERTURA.suelo_solo, datos } };
  }
  const par = { ...datos, antes: Math.round(antes.cubierto_pct), fecha_antes: antes.fecha };
  if (Math.abs(cambio) < CAMBIO_MINIMO_SUELO) {
    return {
      sentido: 'igual',
      lectura: { clave: PLANTILLAS_COBERTURA.suelo_igual, datos: { ...par, puntos: PUNTOS_AL_PASO } },
    };
  }
  return cambio > 0
    ? { sentido: 'mejora', lectura: { clave: PLANTILLAS_COBERTURA.suelo_mejora, datos: par } }
    : { sentido: 'empeora', lectura: { clave: PLANTILLAS_COBERTURA.suelo_empeora, datos: par } };
}

function lineaCobertura(
  e: EntradaRegeneracion, mediciones: readonly MedicionDeSuelo[], lugar: LugarMedido | null,
): LineaRegeneracion {
  const vigor = e.vigor ? leerVigor(e.vigor) : null;
  const suelo = lugar ? leerSuelo(lugar) : null;
  const partes = [vigor, suelo].filter((p) => p !== null);
  return {
    id: 'cobertura',
    sentido: elPeorManda(partes.map((p) => p.sentido)),
    lecturas: partes.length > 0
      ? partes.map((p) => p.lectura) : [{ clave: PLANTILLAS_COBERTURA.nada }],
    // Todas las que se tomaron, para que se vea cuáles son: se reconocen por el
    // texto de la nota y alguien tiene que poder darse cuenta si entró una de más.
    datos: [...mediciones]
      .sort((a, b) => b.fecha.localeCompare(a.fecha))
      .map((m) => ({
        aviso: {
          clave: PLANTILLAS_COBERTURA.dato_suelo,
          datos: { fecha: m.fecha, pct: Math.round(m.cubierto_pct) },
        },
        naturaleza: 'campo' as const,
      })),
    aclaraciones: vigor?.sentido === 'mejora' ? [{ clave: PLANTILLAS_COBERTURA.mas_verde }] : [],
  };
}

function lineaCarbono(e: EntradaRegeneracion): LineaRegeneracion {
  const stock = e.carbono?.stock_tCO2e_ha ?? null;
  const captura = e.carbono?.captura_tCO2e_anio ?? 0;
  const hayPracticas = captura > 0;
  const datos = {
    ...(stock === null ? {} : { stock: Math.round(stock) }),
    ...(hayPracticas ? { captura: captura < 10 ? r1(captura) : Math.round(captura) } : {}),
  };
  const clave = stock !== null
    ? (hayPracticas ? PLANTILLAS_CARBONO.con_practicas : PLANTILLAS_CARBONO.sin_practicas)
    : (hayPracticas ? PLANTILLAS_CARBONO.solo_practicas : PLANTILLAS_CARBONO.nada);
  const hay = stock !== null || hayPracticas;
  const aclaraciones: Aviso[] = [];
  if (hayPracticas && e.carbono?.cota_superior) aclaraciones.push({ clave: PLANTILLAS_CARBONO.cota });
  if (hay) aclaraciones.push({ clave: PLANTILLAS_CARBONO.no_se_califica });
  return {
    id: 'carbono', sentido: 'dato', lecturas: [hay ? { clave, datos } : { clave }],
    datos: [], aclaraciones,
  };
}

function pasosQueFaltan(e: EntradaRegeneracion, lugar: LugarMedido | null): Aviso[] {
  const pasos: Aviso[] = [];
  if (!lugar) {
    pasos.push({ clave: PLANTILLAS_PASOS.medir });
  } else {
    pasos.push({
      clave: PLANTILLAS_PASOS.repetir,
      datos: { fecha: cuandoRepetir(lugar.ahora.fecha, e.hoy) },
    });
  }
  const que = [
    e.aridez === null ? ANALISIS_QUE_FALTAN.clima : null,
    e.tormenta_mm === null ? ANALISIS_QUE_FALTAN.tormenta : null,
    e.grupo === null ? ANALISIS_QUE_FALTAN.suelo : null,
  ].filter((x) => x !== null);
  if (que.length > 0) pasos.push({ clave: PLANTILLAS_PASOS.analisis, rotulos: { que } });
  if (e.reserva_m3 <= 0) pasos.push({ clave: PLANTILLAS_PASOS.reservas });
  return pasos;
}

/** El indicador entero: el titular, las cuatro líneas y lo que falta. */
export function indicadorRegeneracion(e: EntradaRegeneracion): IndicadorRegeneracion {
  const mediciones = medicionesDeSuelo(e.bitacora);
  const lugar = lugarQueManda(lugaresMedidos(mediciones));
  const infiltrada = lineaInfiltrada(e, lugar);
  const cobertura = lineaCobertura(e, mediciones, lugar);

  const sentido = elPeorManda([cobertura.sentido, infiltrada.sentido]);
  const lineas = [
    cobertura.sentido === sentido ? LINEA_EN_ORACION.cobertura : null,
    infiltrada.sentido === sentido ? LINEA_EN_ORACION.infiltrada : null,
  ].filter((x) => x !== null);
  return {
    sentido,
    titular: sentido === 'sin_base'
      ? { clave: PLANTILLAS_TITULAR.sin_base }
      : { clave: PLANTILLAS_TITULAR[sentido], rotulos: { lineas }, union: UNION_Y },
    lineas: [cobertura, infiltrada, lineaRetenida(e), lineaCarbono(e)],
    pasos: pasosQueFaltan(e, lugar),
  };
}

/** Trae del servidor lo que el proyecto tiene calculado y cargado. */
export async function obtenerDatosDelProyecto(proyectoId: string): Promise<DatosDelProyecto> {
  const r = await fetch(`/api/regeneracion?proyecto=${encodeURIComponent(proyectoId)}`);
  if (!r.ok) throw new Error('No se pudieron leer los datos del proyecto.');
  return (await r.json()) as DatosDelProyecto;
}

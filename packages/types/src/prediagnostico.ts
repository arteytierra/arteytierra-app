/**
 * El contrato del prediagnóstico hídrico, que cruza las dos apps.
 *
 * Lo calcula `apps/terreno` y lo sirve `/api/prediagnostico`; lo consumen la
 * página pública de la app y su gemela en arteytierra.org, que lo pide desde su
 * servidor. Vive acá, y no en una de las dos, porque es la frontera entre ellas:
 * si estuviera escrito dos veces, agregar un campo de un lado dejaría al otro
 * leyendo una forma que ya no existe, y eso en este repo ya pasó —el catálogo
 * de planes de la landing es una copia a mano y se desincronizó—.
 *
 * Las unidades van en el nombre del campo, no en un comentario: `_mm`, `_m3`,
 * `_ha`. Es la misma regla que rige los motores de cálculo de acequia, por la
 * misma razón: el 90 % de los errores de este tipo de software son de unidades
 * y son invisibles, porque mm y cm difieren por diez y diez sigue pareciendo un
 * número razonable.
 */

/** Una fuente citada. El enlace es opcional: hay publicaciones sin URL estable. */
export interface FuenteCitada {
  label: string;
  url?: string;
}

export interface TemporadaLluvia {
  /** «Verano», «Invierno», o «Dic–Feb» entre los trópicos. */
  nombre: string;
  /** Los meses que la componen, siempre escritos: «Dic · Ene · Feb». */
  meses: string;
  precip_mm: number;
  /** Qué parte de la lluvia del año cae acá, de 0 a 1. */
  fraccion: number;
}

/**
 * El agua que se podría juntar en un año, como rango.
 *
 * Es un rango y no un número porque el coeficiente de escurrimiento lo decide
 * el suelo, y el prediagnóstico no lo mide. Quien dibuje una pantalla con esto
 * tiene que mostrar los dos extremos: quedarse con uno solo —sobre todo con el
 * alto— es dimensionar una obra con agua que puede no llegar.
 */
export interface CosechaDeAgua {
  superficie_ha: number;
  coef_min: number;
  coef_max: number;
  volumen_min_m3: number;
  volumen_max_m3: number;
  /** Qué hay que saber del rango antes de dimensionar nada con él. */
  aviso: string;
}

export interface BalanceDelPunto {
  etp_anual_mm: number;
  deficit_anual_mm: number;
  excedente_anual_mm: number;
  /** Cuántos de los doce meses cierran con déficit. */
  meses_con_deficit: number;
  /** La capacidad de agua útil supuesta, en mm. Se imprime porque es un supuesto. */
  awc_mm: number;
}

export interface Prediagnostico {
  lat: number;
  lng: number;
  superficie_ha: number;
  lluvia_anual_mm: number;
  temporadas: TemporadaLluvia[];
  mes_mas_seco: string;
  mes_mas_humedo: string;
  balance: BalanceDelPunto;
  /** P/ETP anual y la clase que le corresponde. */
  aridez: { valor: number; clase: string };
  cosecha: CosechaDeAgua;
  /** Lo que hay que saber de estos números. Nunca vacío. */
  avisos: string[];
  fuentes: FuenteCitada[];
}

export interface EcorregionDelPunto {
  eco_id: number;
  eco_name: string;
  bioma_num: number;
  /** El bioma en castellano; RESOLVE lo publica en inglés. */
  bioma: string;
  emoji: string;
  /** La ficha del catálogo, o `null` si esa ecorregión todavía no tiene una. */
  ficha_id: string | null;
}

export interface FichaResumida {
  nombre: string;
  emoji: string;
  resumen: string;
  suelos: string;
}

/** Una práctica documentada en el territorio, con su período y sus fuentes. */
export interface PracticaCitada {
  practica: string;
  periodo: string;
  tipo: string;
  vigencia: string;
  detalle: string;
  fuentes: Array<{ label: string; url: string }>;
}

/**
 * Lo que devuelve `/api/prediagnostico`.
 *
 * `ecorregion`, `ficha` y `practica` pueden venir en `null` sin que el resto se
 * caiga: el agua se calcula igual y el motivo queda escrito en `avisos`. Nunca
 * se completan con el vecino más cercano ni con un promedio regional.
 */
export interface RespuestaPrediagnostico {
  prediagnostico: Prediagnostico;
  ecorregion: EcorregionDelPunto | null;
  ficha: FichaResumida | null;
  practica: PracticaCitada | null;
  /** Atribuciones que exige la licencia de las fuentes. Se muestran siempre. */
  atribuciones: string[];
}

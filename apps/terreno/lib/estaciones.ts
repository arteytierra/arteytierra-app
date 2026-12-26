/**
 * Cómo se llama cada parte del año según dónde está el predio.
 *
 * Tres módulos tenían las estaciones escritas para el hemisferio sur —captación,
 * solar y arco solar—, cada uno con su copia y ninguno con la latitud a la vista.
 * La app se usa en Puerto Rico, Canadá, España y los Países Bajos: a un predio de
 * Ámsterdam el panel solar le rotulaba "Invierno" el arco del 21 de junio, que es
 * su día más largo. La astronomía estaba bien; el nombre estaba al revés, y en
 * una herramienta con la que alguien orienta un invernadero o una cortina el
 * nombre es la mitad del dato.
 *
 * Entre los trópicos no hay cuatro estaciones que nombrar: hay seca y lluvias, y
 * cuándo caen no lo decide la latitud sino el régimen del lugar. Ahí no se
 * afirma ninguna estación y se nombra el período por sus meses.
 */

/** Grados de latitud dentro de los cuales no se nombra ninguna estación. */
export const LATITUD_TROPICO = 10;

export type Hemisferio = 'norte' | 'sur' | 'tropico';

export function hemisferioDe(lat: number | null | undefined): Hemisferio {
  if (lat === null || lat === undefined || !Number.isFinite(lat)) return 'tropico';
  if (Math.abs(lat) <= LATITUD_TROPICO) return 'tropico';
  return lat < 0 ? 'sur' : 'norte';
}

/**
 * Los cuatro trimestres del año, siempre los mismos meses: el primero es
 * diciembre-enero-febrero. Lo único que cambia con la latitud es el nombre.
 */
export const MESES_POR_TRIMESTRE: readonly (readonly number[])[] = [
  [11, 0, 1], [2, 3, 4], [5, 6, 7], [8, 9, 10],
];

export const ETIQUETAS_TRIMESTRE = [
  'Dic · Ene · Feb', 'Mar · Abr · May', 'Jun · Jul · Ago', 'Sep · Oct · Nov',
] as const;

// Las tres, en varias líneas y cerrando el `]` en la primera columna: así el
// extractor del guardia de cobertura recorta cada tabla y no las tres juntas.
const NOMBRES_SUR = [
  'Verano', 'Otoño', 'Invierno', 'Primavera',
] as const;
const NOMBRES_NORTE = [
  'Invierno', 'Primavera', 'Verano', 'Otoño',
] as const;
const NOMBRES_TROPICO = [
  'Dic–Feb', 'Mar–May', 'Jun–Ago', 'Sep–Nov',
] as const;

/**
 * Las cuatro fechas de referencia del panel de sombras, en este orden: 21 de
 * diciembre, 21 de marzo, 21 de junio y 23 de septiembre.
 *
 * Estaban escritas en el panel con los nombres del sur, así que a un predio de
 * España le ofrecía el 21 de diciembre como «verano» para mirar hasta dónde
 * llega la sombra de una casa.
 */
export const DIAS_CLAVE = [355, 80, 172, 266] as const;

const FECHAS_CLAVE_SUR = [
  '21 dic (verano)', '21 mar (otoño)', '21 jun (invierno)', '23 sep (primavera)',
] as const;
const FECHAS_CLAVE_NORTE = [
  '21 dic (invierno)', '21 mar (primavera)', '21 jun (verano)', '23 sep (otoño)',
] as const;
const FECHAS_CLAVE_TROPICO = [
  '21 dic', '21 mar', '21 jun', '23 sep',
] as const;

/** El rótulo de cada fecha de `DIAS_CLAVE`, en el mismo orden. */
export function nombresDeFechasClave(lat: number | null | undefined): readonly string[] {
  switch (hemisferioDe(lat)) {
    case 'sur':   return FECHAS_CLAVE_SUR;
    case 'norte': return FECHAS_CLAVE_NORTE;
    default:      return FECHAS_CLAVE_TROPICO;
  }
}

/** Nombre de cada trimestre, en el orden de `MESES_POR_TRIMESTRE`. */
export function nombresDeTemporada(lat: number | null | undefined): readonly string[] {
  switch (hemisferioDe(lat)) {
    case 'sur':   return NOMBRES_SUR;
    case 'norte': return NOMBRES_NORTE;
    default:      return NOMBRES_TROPICO;
  }
}

/** Estación de un mes, con índice 0 = enero. */
export function estacionDelMes(mesIdx: number, lat: number | null | undefined): string {
  const trimestre = MESES_POR_TRIMESTRE.findIndex((meses) => meses.includes(mesIdx));
  const nombres = nombresDeTemporada(lat);
  return nombres[trimestre] ?? ETIQUETAS_TRIMESTRE[Math.max(0, trimestre)] ?? '';
}

/**
 * Las seis maneras de nombrar un solsticio, una oración por línea.
 *
 * Antes se armaban con una concatenación —`Solsticio de ${corto.toLowerCase()}
 * (${fecha})`— y eso hacía algo peor que quedar sin traducir: **la clave no
 * existía hasta que el código corría**. El catálogo portugués tenía las tres
 * del hemisferio sur, que son las que alguien vio en pantalla, y no las otras
 * tres; el guardia no las podía pedir porque no había dónde leerlas, y los
 * tests estaban en verde. Resultado: en Manaos y en Ciudad de México el
 * rótulo del arco solar salía en castellano y nadie se iba a enterar.
 *
 * Declaradas, el guardia las ve y la red de alcanzabilidad exige que las seis
 * estén y que las seis se usen. Es la regla de la 2d-2 —un motor no escribe
 * oraciones, devuelve la plantilla— en su forma más simple: acá la plantilla
 * no tiene ni una marca, así que es la oración entera.
 */
const SOLSTICIOS = {
  veranoDic:   'Solsticio de verano (21 dic)',
  inviernoDic: 'Solsticio de invierno (21 dic)',
  veranoJun:   'Solsticio de verano (21 jun)',
  inviernoJun: 'Solsticio de invierno (21 jun)',
  tropicoDic:  'Solsticio de diciembre (21 dic)',
  tropicoJun:  'Solsticio de junio (21 jun)',
} as const;

/**
 * La tercera fecha del arco, que no es un solsticio y no depende del
 * hemisferio: los dos equinoccios caen el mismo día en todo el planeta.
 *
 * Está acá y no en el panel porque estaba escrita **dos veces** —en
 * `lib/arco_solar.ts`, que dibuja el arco, y en `SolarPanel.tsx`, que explica
 * su leyenda— y porque el guardia de cobertura no puede exigir traducido un
 * literal que vive adentro de un arreglo del componente: lo ve como texto
 * suelto que no pasó por `t()`. Declarada, la pide igual que a las otras seis.
 */
export const EQUINOCCIOS = 'Equinoccios (21 mar / 23 sep)';

/** Y su rótulo corto, el que va sobre el arco. */
export const EQUINOCCIO_CORTO = 'Equinoccio';

/** El rótulo corto: el que va sobre el arco, al lado del mediodía. */
const SOLSTICIOS_CORTO = {
  verano:    'Verano',
  invierno:  'Invierno',
  diciembre: 'Diciembre',
  junio:     'Junio',
} as const;

/**
 * Cómo se llama cada solsticio. El del 21 de diciembre es de verano en el sur y
 * de invierno en el norte; el del 21 de junio, al revés. En el trópico son los
 * extremos del recorrido del sol y no estaciones, así que se nombran por su mes.
 *
 * Devuelve la etiqueta larga y la corta —la corta va sobre el mapa, al lado del
 * mediodía— para que las dos digan lo mismo. Las dos son castellano con marcas
 * cero: se traducen en el borde, con `t()`, como cualquier rótulo.
 */
export function nombreDelSolsticio(
  mes: 'diciembre' | 'junio',
  lat: number | null | undefined,
): { label: string; labelCorto: string } {
  const dic = mes === 'diciembre';
  const h = hemisferioDe(lat);
  if (h === 'tropico') {
    return dic
      ? { label: SOLSTICIOS.tropicoDic, labelCorto: SOLSTICIOS_CORTO.diciembre }
      : { label: SOLSTICIOS.tropicoJun, labelCorto: SOLSTICIOS_CORTO.junio };
  }
  if ((h === 'sur') === dic) {
    return dic
      ? { label: SOLSTICIOS.veranoDic, labelCorto: SOLSTICIOS_CORTO.verano }
      : { label: SOLSTICIOS.veranoJun, labelCorto: SOLSTICIOS_CORTO.verano };
  }
  return dic
    ? { label: SOLSTICIOS.inviernoDic, labelCorto: SOLSTICIOS_CORTO.invierno }
    : { label: SOLSTICIOS.inviernoJun, labelCorto: SOLSTICIOS_CORTO.invierno };
}

/** Las seis oraciones, para que un test pueda exigirlas todas traducidas. */
export const SOLSTICIOS_TODOS = Object.values(SOLSTICIOS);

/** Los cuatro rótulos cortos, por el mismo motivo. */
export const SOLSTICIOS_CORTOS_TODOS = Object.values(SOLSTICIOS_CORTO);

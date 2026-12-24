/**
 * Las tarifas del ecohostel Tay Pichín, decididas en un solo lugar.
 *
 * Hasta el 20/11/2026 estaban tipeadas tres veces, una por idioma, y ya se
 * habían desfasado. En castellano y en francés la cama compartida costaba
 * $17.000 y la privada de dos $45.000; la página en inglés —la única que lee
 * un huésped extranjero— vendía «Shared dorm $15,000» y «Double room $35,000»,
 * más un camping por noche y dos tarifas semanales que el hostel no ofrece.
 * Tres páginas, tres precios, y ninguna forma de notarlo leyendo una sola.
 *
 * Acá el importe vive una vez y cada idioma lo formatea. El test
 * `tarifas.test.ts` comprueba que ninguna página vuelva a tipear un precio.
 *
 * Lo que pasa por noche es esto. Las estadías largas —la Inmersión Viva, la
 * Formación— se cobran por semana y las decide el catálogo de cursos
 * (`lib/courses/data.ts`), no este archivo.
 *
 * Las tarifas vigentes son las del 23/12/2026. En esa lista la privada de cinco
 * sube $20.000 y no $10.000 como el resto de la escala, así que por cabeza
 * empata con la de cuatro: dos tamaños pueden salir lo mismo por persona, y lo
 * que no puede pasar es que el grupo más grande pague más. Lo fija el test.
 *
 * Ese empate está confirmado, no deducido: el 24/12/2026 Jonatan ratificó los
 * $100.000 de la privada de cinco. No es un error de tipeo en la lista y no se
 * “corrige” bajándolo a $90.000.
 */
import type { Locale } from '@/lib/i18n/config';
import { precioLocalizado } from '@/lib/courses/formato';

/** Los tres idiomas en los que está publicado el hostel. */
export type IdiomaHospedaje = 'es' | 'en' | 'fr';

export type TarifaHospedaje = {
  /** Clave estable para el `key` del JSX y para los tests: no se traduce. */
  readonly id: string;
  /**
   * Una cama suelta en el dormitorio mixto o una habitación entera. Son dos
   * productos distintos y por eso no comparten escala: la cama se cobra por
   * persona y la privada por habitación, así que a partir de tres personas la
   * privada sale más barata que las camas sueltas equivalentes.
   */
  readonly tipo: 'cama' | 'privada';
  /** Pesos argentinos por noche. Lo único que se cambia cuando cambia un precio. */
  readonly porNoche: number;
  /** Cuánta gente duerme. En la cama suelta, una. */
  readonly personas: number;
  /** La única card que la página en inglés resalta. */
  readonly destacada?: true;
  readonly icono: string;
  readonly nombre: Record<IdiomaHospedaje, string>;
  readonly detalle: Record<IdiomaHospedaje, string>;
};

const POR_NOCHE: Record<IdiomaHospedaje, string> = {
  es: 'por noche',
  en: 'per night',
  fr: 'par nuit',
};

export const TARIFAS_HOSPEDAJE: readonly TarifaHospedaje[] = [
  {
    id: 'cama-compartida',
    tipo: 'cama',
    porNoche: 25000,
    personas: 1,
    icono: '◈',
    nombre: {
      es: 'Cama en dormitorio compartido',
      en: 'Bed in a shared dorm',
      fr: 'Lit en dortoir partagé',
    },
    detalle: {
      es: 'por noche · mixto',
      en: 'per night · mixed',
      fr: 'par nuit · mixte',
    },
  },
  {
    id: 'privada-1',
    tipo: 'privada',
    porNoche: 50000,
    personas: 1,
    icono: '◉',
    nombre: {
      es: 'Habitación privada · 1 persona',
      en: 'Private room · 1 guest',
      fr: 'Chambre privée · 1 personne',
    },
    detalle: POR_NOCHE,
  },
  {
    id: 'privada-2',
    tipo: 'privada',
    porNoche: 60000,
    personas: 2,
    destacada: true,
    icono: '◉',
    nombre: {
      es: 'Habitación privada · 2 personas',
      en: 'Private room · 2 guests',
      fr: 'Chambre privée · 2 personnes',
    },
    detalle: POR_NOCHE,
  },
  {
    id: 'privada-3',
    tipo: 'privada',
    porNoche: 70000,
    personas: 3,
    icono: '◉',
    nombre: {
      es: 'Habitación privada · 3 personas',
      en: 'Private room · 3 guests',
      fr: 'Chambre privée · 3 personnes',
    },
    detalle: POR_NOCHE,
  },
  {
    id: 'privada-4',
    tipo: 'privada',
    porNoche: 80000,
    personas: 4,
    icono: '◉',
    nombre: {
      es: 'Habitación privada · 4 personas',
      en: 'Private room · 4 guests',
      fr: 'Chambre privée · 4 personnes',
    },
    detalle: POR_NOCHE,
  },
  {
    id: 'privada-5',
    tipo: 'privada',
    porNoche: 100000,
    personas: 5,
    icono: '◉',
    nombre: {
      es: 'Habitación privada · 5 personas',
      en: 'Private room · 5 guests',
      fr: 'Chambre privée · 5 personnes',
    },
    detalle: POR_NOCHE,
  },
];

/**
 * El importe con los separadores de miles del idioma: 25000 se lee «$25.000»
 * en castellano, «$25,000» en inglés y «$25 000» en francés. Cambia la forma,
 * nunca el número — el mismo criterio que ya usan las fichas de los cursos.
 */
export function importePorNoche(tarifa: TarifaHospedaje, locale: Locale): string {
  return precioLocalizado(`$${tarifa.porNoche}`, locale);
}

/**
 * El descuento por estadía larga, decidido el 23/12/2026.
 *
 * Son dos números —cuánto y desde cuántas noches— y los anuncian las tres
 * páginas, así que rige la misma regla que los importes: viven acá una vez. El
 * test de arriba sólo caza importes con signo peso, de modo que un «10%»
 * tipeado a mano en una página no lo vería ninguna red.
 *
 * `soloDirecta` no es una aclaración de cortesía: en Booking y en Airbnb el
 * precio lo pone la plataforma y el descuento no se puede aplicar del otro
 * lado. Sin esa línea, alguien que reservó por Booking llega al predio con
 * cinco noches pagadas y un cartel del sitio que le promete el 10%.
 */
export const DESCUENTO_ESTADIA = {
  porcentaje: 10,
  /** Desde la tercera noche, inclusive. */
  nochesMinimas: 3,
  soloDirecta: true,
} as const;

/**
 * El cartel que va abajo de las tarifas, en una sola pieza por idioma: la
 * oración entera y armada, no pedazos que el JSX junta. El número sale del
 * objeto de arriba, así que cambiarlo cambia las tres páginas.
 */
export const CARTEL_DESCUENTO: Record<IdiomaHospedaje, { titulo: string; nota: string }> = {
  es: {
    titulo: `¿Te quedás ${DESCUENTO_ESTADIA.nochesMinimas} noches o más? ¡Tenés un ${DESCUENTO_ESTADIA.porcentaje}% de descuento!`,
    nota: 'Válido sólo en reservas directas: escribinos por WhatsApp.',
  },
  en: {
    titulo: `Staying ${DESCUENTO_ESTADIA.nochesMinimas} nights or more? You get ${DESCUENTO_ESTADIA.porcentaje}% off.`,
    nota: 'Direct bookings only — message us on WhatsApp.',
  },
  fr: {
    titulo: `${DESCUENTO_ESTADIA.nochesMinimas} nuits ou plus ? Vous avez ${DESCUENTO_ESTADIA.porcentaje}% de réduction.`,
    nota: 'Valable uniquement sur les réservations directes : écrivez-nous sur WhatsApp.',
  },
};

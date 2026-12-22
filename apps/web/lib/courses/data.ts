import { cantidadDeDias, fechaSola, horarioApertura, modalidadTeoriaPractica, rangoFechas } from './formato';
import { COMO_LLEGAR } from '../ubicacion';

export type CourseKind = 'presencial' | 'online-live' | 'online-async' | 'inmersion';

export interface CourseModule {
  num: string;
  title: string;
  items: string[];
  teoria?: string;
  practica?: string;
  date?: string;
  nota?: string;
  highlighted?: boolean;
  /** En la grilla de "El programa": se muestra debajo, en un panel propio a todo el ancho, en vez de ocupar una celda de la grilla. */
  wide?: boolean;
}

export interface CourseOption {
  id: string;
  label: string;
  /** El importe y su moneda. La unidad de tiempo no va acá: va en `precioPor`. */
  precio: string;
  /**
   * Si el precio es por unidad de tiempo y no un total. Va aparte porque
   * «/ semana» hay que decirlo en cada idioma, y pegado al importe se coló
   * en castellano en las fichas en inglés y francés.
   */
  precioPor?: 'semana';
  precioAlt?: string;
  includes: string[];
  highlighted?: boolean;
  /** CTA de reserva con seña (pago parcial) directo a Mercado Pago, para cursos sinCarrito. */
  senaLabel?: string;
  senaHref?: string;
}

/**
 * Las fechas del encuentro como dato y no como prosa, para que la ficha, el
 * listado, las versiones traducidas y los datos estructurados las deriven de
 * un solo lugar. El día de la semana se calcula: ver `formato.ts`.
 */
export interface CourseFechas {
  /** Primer día, ISO `YYYY-MM-DD`. */
  desde: string;
  /** Último día, ISO `YYYY-MM-DD`. Igual a `desde` si dura un solo día. */
  hasta: string;
  /** Hora de apertura del primer día, `HH:MM` en 24 h. */
  horaInicio?: string;
  /** Hora de cierre del último día, `HH:MM` en 24 h. */
  horaFin?: string;
}

export interface Facilitador {
  name: string;
  role: string;
  bio: string;
  img?: string;
}

export interface CourseData {
  slug: string;
  kind: CourseKind;
  badge: string;
  name: string;
  subtitle: string;
  heroImg: string;
  galeria: string[];
  tag: string;
  intro: string[];
  datos: { label: string; val: string }[];
  /** Fechas y horario del encuentro. Si está, manda sobre cualquier fecha escrita a mano. */
  fechas?: CourseFechas;
  /** Reparto entre teoría y práctica, en porcentaje. Tiene que sumar 100. */
  teoriaPractica?: { teoria: number; practica: number };
  paraQuien?: string[];
  vasASalir?: string[];
  modulos: CourseModule[];
  /** Párrafo debajo del título de "El programa", para aclarar cómo se recorren los módulos (por ejemplo, que no son un cronograma cerrado). */
  programaNota?: string;
  trabajoFinal?: { icon: string; title: string; items: string[] }[];
  facilitadores: Facilitador[];
  opciones: CourseOption[];
  opcionesNota?: string;
  promoVideoId?: string;
  formCurso: string;
  whatsapp: string;
  mercadopago?: string;
  /** Oculta el botón "Agregar al carrito": inscripción solo por formulario + WhatsApp (cursos con seña / cupo muy chico). */
  sinCarrito?: boolean;
  /** % de seña para reservar cupo por Mercado Pago desde el formulario de inscripción (además del pago completo por carrito). Requiere `opciones`. */
  senaPercent?: number;
  /** Oculta el lenguaje de "cupos" (botón, notas, cajita de políticas) en cursos donde no aplica el framing de escasez. */
  ocultarCupos?: boolean;
  /** Fecha de inicio en ISO (YYYY-MM-DD). Si está y `ocultarCupos` es true, reemplaza el lenguaje de escasez por una cuenta regresiva real. */
  startDate?: string;
  /** Testimonios propios de este curso, si hay. Si no se define, se usan los testimonios generales de `lib/testimonios`. */
  testimonios?: { quote: string; author: string; role: string }[];
  /** Link flotante a la versión hermana del curso (corta ↔ larga), mostrado en la página de detalle. */
  crossLink?: { href: string; label: string };
  /** Label alternativo para el selector de `opciones` del formulario (ej. "Modalidad de participación" en vez de "¿Qué opción querés reservar?"). */
  opcionesLabel?: string;
  /** Muestra en el formulario los campos de fecha de llegada / salida estimada (estadías de duración variable, como Inmersión Viva). */
  pedirFechasEstadia?: boolean;
  /**
   * Reemplaza el encabezado de la sección de precios. Existe porque el texto por
   * defecto de las inmersiones —«Tu aporte · Nos impulsa a continuar con nuestra
   * labor»— habla de un aporte económico, y en una convocatoria sin costo no hay
   * ninguno: quedaba pidiendo plata en la página que dice que no se paga.
   */
  aporte?: { eyebrow: string; antes: string; enfasis: string; nota?: string };
  /**
   * Muestra el bloque de beca completa a cambio de un oficio. Es opt-in y no
   * automático para toda inmersión, porque el bloque ofrece una beca para
   * Inmersión Viva en particular y enlaza a su formulario.
   */
  becaOficio?: boolean;
  /**
   * Lo práctico: un día típico, qué traer, qué hay en el lugar, qué no está
   * incluido. Son las preguntas que llegan por WhatsApp cuando la página no las
   * contesta, y las que toda convocatoria comparable publica.
   */
  practico?: {
    eyebrow: string;
    antes: string;
    enfasis: string;
    bloques: { icon: string; title: string; items: string[] }[];
  };
  /**
   * Reemplaza el encabezado de la sección de inscripción. Para una convocatoria
   * con cupos que se eligen, «Reservá tu lugar» promete algo que no pasa: no se
   * reserva nada, se postula y se espera.
   */
  inscripcion?: { eyebrow?: string; antes: string; enfasis: string; nota: string };
}

/* ── Precios ──────────────────────────────────────────
 * El precio se escribe una vez, en pesos, y las dos formas en que aparece en
 * pantalla salen de ahí. El equivalente en dólares es orientativo, para quien
 * consulta desde afuera: se calcula con una sola cotización y no se tipea
 * número por número, que es como la ficha terminó anunciando tres dólares que
 * no guardaban relación entre sí.
 */

/** Cotización de referencia para mostrar el equivalente en dólares. Revisar cada tanto: al 15/10/2026, 1.300 ARS por dólar. */
const ARS_POR_USD = 1_300;

function precioArs(monto: number): string {
  return `$${monto.toLocaleString('es-AR')} ARS`;
}

/** Equivalente orientativo en dólares, redondeado a múltiplos de 5. */
function precioUsd(montoArs: number): string {
  return `USD ${Math.round(montoArs / ARS_POR_USD / 5) * 5}`;
}

/* ── Formación Integral · el precio, de un solo número ─
 * El 21/11/2026 el sitio cobraba $1.500.000 con seña del 10% y los dos
 * archivos de n8n decían $2.000.000 con seña del 50%: dos bots cotizando
 * distinto el curso más caro del catálogo. El precio real es $2.000.000, lo
 * confirmó Jonatan, y la seña es la mitad.
 *
 * Estaba tipeado en ocho lugares entre el catálogo, el listado y las dos bases
 * de conocimiento. Ahora sale de acá, y `tarifas.test.ts` ata los dos archivos
 * de n8n a este número leyéndolos y comparando.
 */
const FICN_PRECIO = 2_000_000;
/** La mitad: es la seña y también lo que pagan los dos cupos con experiencia. */
const FICN_MITAD = FICN_PRECIO / 2;
/** «$1.000.000», sin moneda: va dentro de frases que ya dicen pesos. */
const FICN_MITAD_TEXTO = `$${FICN_MITAD.toLocaleString('es-AR')}`;

/**
 * Los dos importes listos para el listado de `/cursos` y para la base del
 * chatbot de la web, que anuncian el precio fuera de la ficha. Que lo lean de
 * acá es la única forma de que no se vuelvan a separar.
 */
export const FICN_PRECIOS = {
  total: precioArs(FICN_PRECIO),
  mitad: FICN_MITAD_TEXTO,
} as const;

/* ── Bioarquitectura · intensivo de febrero ───────────
 * Los datos que las versiones en inglés y francés, el listado y los datos
 * estructurados también necesitan. Viven acá arriba para que ninguna de esas
 * páginas los vuelva a tipear.
 */
const BIOARQ_FECHAS: CourseFechas = {
  desde: '2027-02-20',
  hasta: '2027-02-22',
  horaInicio: '10:00',
  horaFin: '15:00',
};
const BIOARQ_TEORIA_PRACTICA = { teoria: 30, practica: 70 } as const;
/**
 * Las noches que cubren las opciones con hospedaje: la de llegada y las dos del
 * encuentro. La del último día no entra —el lunes cierra a las 15 hs—, así que
 * no se deriva de las fechas: es una decisión y por eso está escrita.
 */
const BIOARQ_NOCHES = '3 noches (viernes, sábado y domingo)';
const BIOARQ_BASE = ['Materiales', 'Certificado de participación', 'Desayuno, almuerzo y merienda'] as const;
/**
 * El descuento por pago anticipado: cuánto y hasta cuándo.
 *
 * Vive acá porque lo dicen las tres fichas y el listado, y porque un plazo
 * escrito cuatro veces es un plazo que en algún momento va a decir dos cosas
 * distintas. `cursos-traducciones.test.ts` también verifica que venza **antes**
 * del encuentro: un descuento por pagar antes que cierra después de terminar no
 * es un descuento, es el precio.
 */
const BIOARQ_DESCUENTO = { porcentaje: 10, hasta: '2027-01-31' } as const;

/**
 * Lo que la prosa de cada idioma necesita interpolar en vez de volver a
 * escribir. Cuántos días dura salió de acá por un caso real: las fichas en
 * inglés y francés anunciaron dos días durante un mes mientras la castellana
 * decía cuatro.
 */
export const INTENSIVO_BIOARQ = {
  fechas: BIOARQ_FECHAS,
  /** Contando el primero y el último. */
  dias: cantidadDeDias(BIOARQ_FECHAS),
  noches: BIOARQ_NOCHES,
  descuento: BIOARQ_DESCUENTO,
} as const;

/* ── Voluntariado · ventana de verano ─────────────────
 * La ventana y el cupo viven acá arriba porque los lee todo lo demás: la
 * ficha, el formulario de postulación y la acción de servidor que lo valida.
 * Escritos una sola vez, la página no puede invitar a unas fechas que el
 * formulario rechaza.
 *
 * Esta convocatoria es otra cosa que la de noviembre: no es obra, es
 * **hostelería**. La anterior fue del 15/11 al 09/12/2026, con cinco personas
 * en bioconstrucción y camping; ésta es una sola persona, en habitación
 * compartida, con las tareas que sostienen un lugar que recibe huéspedes.
 */
const VOLUNTARIADO_FECHAS: CourseFechas = {
  desde: '2026-12-16',
  hasta: '2027-01-31',
};
const VOLUNTARIADO_RANGO = rangoFechas(VOLUNTARIADO_FECHAS, 'es');
const VOLUNTARIADO_CUPOS = 1;
/** Las horas de intercambio por día. */
const VOLUNTARIADO_HORAS = 5;
/** Los días de intercambio. Descansa martes y miércoles, que son los flojos del hostel. */
const VOLUNTARIADO_DIAS = 'de jueves a lunes';
/**
 * Si el lugar ya está cubierto.
 *
 * Acá se decide una sola vez, y de acá lo leen los tres lados que tienen que
 * decir lo mismo: los textos de la ficha, el panel que reemplaza al formulario
 * y la acción de servidor que lo valida. Si esto viviera en el componente, la
 * página podría seguir invitando a postularse mientras el servidor rechaza —y
 * quien se postula se enteraría recién al apretar el botón—.
 *
 * Tipada `boolean` a propósito: con `as const` el `false` se vuelve literal y
 * el código del cupo lleno queda inalcanzable para TypeScript.
 */
const VOLUNTARIADO_CUPO_LLENO: boolean = false;

/**
 * Las reglas de la convocatoria, para el formulario de postulación.
 *
 * Se exportan desde acá y no se repiten en la acción de servidor por un motivo
 * concreto: si la ventana se escribiera dos veces, el formulario podría aceptar
 * una fecha que la página declara imposible, o rechazar una que anuncia. El
 * texto que se lee y la validación que corre salen del mismo lugar.
 */
export const CONVOCATORIA_VOLUNTARIADO = {
  fechas: VOLUNTARIADO_FECHAS,
  rango: VOLUNTARIADO_RANGO,
  cupos: VOLUNTARIADO_CUPOS,
  /** Si el lugar ya está cubierto. Cierra la postulación en los dos lados. */
  cupoLleno: VOLUNTARIADO_CUPO_LLENO,
  horas: VOLUNTARIADO_HORAS,
  dias: VOLUNTARIADO_DIAS,
  /**
   * El período completo es excluyente, así que no hay estadía mínima que
   * elegir: o se cubren las dos fechas o no se entra. Por eso el formulario no
   * pide fecha de llegada ni de salida —no hay nada que elegir— y pide en su
   * lugar que se confirme el período entero.
   */
  periodoCompletoExcluyente: true,
  edadMinima: 18,
} as const;

/* ── Jonatan bio (shared) ─────────────────────────── */
const JONATAN: Facilitador = {
  name: 'Jonatan Gabriel Palma',
  role: 'Bioarquitectura · Bioconstrucción',
  bio: 'Bioconstructor desde 2010, especializado en técnicas de construcción en tierra ancestrales y modernas, bioclimática, bioarquitectura y radiestesia. Su formación incluye el aporte de docentes referentes como Jorge Belanko, Gernot Minke, Marco Arestra y Daniel Smite, entre otrxs maestrxs. Hijo de un carpintero, desde niño aprendió a trabajar con la madera — un oficio que sigue siendo la base de su mirada constructiva. Fundador de Arte y Tierra y de la ecoescuela Tay Pichín en San Marcos Sierras.',
  img: '/img/cursos/vueltatierra/10.jpg',
};

const FABRICIO: Facilitador = {
  name: 'Fabricio Manzoni',
  role: 'Permacultura · Diseño Hidrológico',
  bio: 'Cofundador de Minga Verde, facilitador en Permacultura certificado por la Eco-escuela El Manzano, sede de Universidad Gaia en Chile. Se dedica al diseño, asesoría y consultoría en salud y regeneración de sistemas ecológicos en distintos países. Apasionado del manejo hidrológico, la fertilidad del suelo y los sistemas agroforestales.',
  img: '/img/cursos/vueltatierra/8.jpg',
};

/* ─────────────────────────────────────────────────── */

export const COURSES: Record<string, CourseData> = {

  /* Las dos ediciones 2026 terminaron y el 21/12/2026 salieron del sitio: no
     están en el listado como vigentes —figuran en «Próximamente», sin fecha— y
     sus fichas ya no existen como ruta: `/cursos/formacion-construccion-natural`
     y `/cursos/formacion-integral-intensivo` redirigen a `/cursos` desde
     `next.config.ts`. El contenido se queda acá entero —módulos, galería,
     precios— porque la formación vuelve: el día que haya fechas se repone la
     ruta, se saca el redirect y la tarjeta sube de `FALLBACK_PROXIMOS` a
     `FALLBACK_CURSOS`. El chatbot ya sabe que no se ofrecen
     (`lib/chatbot/knowledge-base.ts`) y `tarifas.test.ts` sigue atando este
     precio al que cotiza n8n. */
  'formacion-construccion-natural': {
    slug: 'formacion-construccion-natural',
    kind: 'presencial',
    badge: 'Formación intensiva · 2 meses',
    name: 'Formación Integral en Construcción Natural',
    subtitle: 'Dos meses de obra real, de los cimientos al techo. Construimos juntos una cabaña completa en San Marcos Sierras y vos te llevás el oficio en las manos.',
    heroImg: '/img/cursos/bioarquitectura/1.jpg',
    galeria: [
      '/img/cursos/bioarquitectura/3.jpg',
      '/img/cursos/bioarquitectura/7.jpg',
      '/img/cursos/bioarquitectura/9.jpg',
      '/img/cursos/vueltatierra/2.jpg',
      '/img/cursos/bioarquitectura/11.jpg',
      '/img/cursos/vueltatierra/10.jpg',
      '/img/cursos/mitierramicasa/2.jpg',
    ],
    tag: '21 de septiembre al 30 de noviembre 2026 · San Marcos Sierras · 3 cupos + 2 con experiencia (50% dto)',
    intro: [
      'Volvemos a abrir nuestra formación más profunda: dos meses viviendo una obra real de principio a fin. En San Marcos Sierras vamos a construir una cabaña de 25 m² completa —de los cimientos al techo— como primera intervención dentro de un predio que ya cuenta con su masterplan. Vos aprendés construyéndola.',
      'No es un taller de una técnica suelta: es el ciclo entero de una vivienda natural. Estructuras en madera, muros de adobe y quincha alivianada, techos vivos y de chapa, revoques de barro y de cal, biofiltros para aguas grises y negras, cosecha de agua de lluvia e instalación de servicios hasta el fin de obra.',
      'La práctica diaria en obra se complementa con teoría en campo, el curso grabado «Mi Tierra, Mi Casa», asesorías de diseño colectivas cada tres semanas para tu propio proyecto, círculos de proceso mensuales y el acompañamiento de un focalizador personal durante toda la vivencia.',
    ],
    datos: [
      { label: '¿Cuándo?', val: '21 de septiembre al 30 de noviembre 2026 · 2 meses (10 semanas)' },
      { label: '¿Dónde?', val: 'Obra en San Marcos Sierras, Córdoba · Hospedaje en Ecohostel Tay Pichín' },
      { label: 'Modalidad', val: 'Obra real diaria + teoría en campo + acompañamiento' },
      { label: 'Cupos', val: '3 cupos regulares + 2 cupos con 50% de descuento para personas con experiencia previa' },
    ],
    paraQuien: [
      'Estás por construir tu propia casa y querés vivir el proceso completo antes de emprenderlo por tu cuenta.',
      'Querés dedicarte a la bioconstrucción y necesitás horas reales de obra, no solo un taller de fin de semana.',
      'Ya hiciste talleres sueltos y sentís que te falta ver una obra entera, de los cimientos al techo.',
      'Buscás una vivencia transformadora: aprender un oficio noble, en comunidad y en contacto con la tierra.',
    ],
    vasASalir: [
      'Leer un terreno y replantear una obra con criterio propio.',
      'Ejecutar cimientos, estructuras de madera, muros de adobe y quincha alivianada.',
      'Montar techos vivos y de chapa, y aplicar revoques gruesos y finos de barro y de cal.',
      'Resolver el agua de la vivienda: biofiltros de aguas grises y negras, y cosecha de lluvia.',
      'Acompañar y organizar una obra de construcción natural de principio a fin.',
    ],
    modulos: [
      {
        num: 'Fase 01 · Semana 1', title: 'Fundación', date: 'Septiembre',
        teoria: 'Lectura del terreno, replanteo y elección del sistema constructivo. Tipos de fundación y su comportamiento.',
        practica: 'Preparación del terreno, replanteo, cimientos de piedra, encadenados y contrapisos.',
        items: ['Replanteo de obra', 'Cimientos', 'Contrapisos'],
      },
      {
        num: 'Fase 02 · Semanas 2–3', title: 'Estructura en madera', date: 'Septiembre — Octubre',
        teoria: 'Nociones de estructura: cargas, uniones y arriostramiento. La madera como base de la mirada constructiva.',
        practica: 'Montaje de la estructura portante en madera y del esqueleto del techo.',
        items: ['Estructura portante', 'Uniones', 'Esqueleto de techo'],
      },
      {
        num: 'Fase 03 · Semanas 4–5', title: 'Muros', date: 'Octubre',
        teoria: 'Comportamiento de tierra, paja y madera. Diseño bioclimático y ubicación de aberturas.',
        practica: 'Muros de adobe y quincha alivianada. Colocación de aberturas.',
        items: ['Adobe', 'Quincha alivianada', 'Colocación de aberturas'],
      },
      {
        num: 'Fase 04 · Semanas 6–7', title: 'Techos', date: 'Octubre — Noviembre',
        teoria: 'Cargas, pendientes e impermeabilización. Tipos de techo vivo y sus sustratos.',
        practica: 'Techo de chapa y montaje de techo vivo con sustrato y drenaje.',
        items: ['Techo de chapa', 'Techo vivo', 'Impermeabilización'],
      },
      {
        num: 'Fase 05 · Semana 8', title: 'Revoques', date: 'Noviembre',
        teoria: 'Ciclo de la cal, mezclas y proporciones según cada zona de la casa.',
        practica: 'Revoques gruesos y finos de barro y de cal.',
        items: ['Grueso de barro y de cal', 'Fino de barro y de cal'],
      },
      {
        num: 'Fase 06 · Semanas 9–10', title: 'Agua, servicios y fin de obra', date: 'Noviembre', highlighted: true,
        teoria: 'El ciclo del agua en la vivienda: biofiltros, cosecha de lluvia y saneamiento ecológico.',
        practica: 'Biofiltros de aguas grises y negras, recolección de lluvia, veredas, instalación de servicios y fin de obra.',
        items: ['Biofiltro de aguas grises y negras', 'Cosecha de lluvia', 'Veredas y servicios', 'Fin de obra'],
      },
    ],
    facilitadores: [
      JONATAN,
      {
        name: 'Equipo de obra Arte y Tierra',
        role: 'Cuadrilla y acompañamiento',
        bio: 'La formación se sostiene sobre una cuadrilla estable que trabaja la obra a diario: Julián Denaday y Valentín Nonino, junto a Jonatan. Un equipo con oficio que acompaña cada fase del proceso, sumado a los voluntarios del programa de Inmersión Viva que dan vida cotidiana a la obra.',
      },
    ],
    opciones: [
      {
        id: 'completo',
        label: 'Formación completa · 2 meses',
        precio: precioArs(FICN_PRECIO),
        includes: [
          'Hospedaje en habitación compartida en Ecohostel Tay Pichín',
          'Alimentación completa durante los dos meses',
          'Certificado de participación',
          'Manual de Diseño Simbiótico (PDF)',
          'Acceso al curso grabado «Mi Tierra, Mi Casa»',
          'Asesorías de diseño colectivas cada 3 semanas',
          'Círculos de proceso mensuales',
          'Acompañamiento con focalizador personal',
        ],
        highlighted: true,
        senaLabel: `Reservá tu cupo — seña 50% (${FICN_MITAD_TEXTO}) →`,
        senaHref: 'https://link.mercadopago.com.ar/arteytierra',
      },
      {
        id: 'con-experiencia',
        label: 'Cupo con experiencia previa · 50% dto',
        precio: precioArs(FICN_MITAD),
        includes: [
          'Solo 2 cupos — para quienes ya hicieron talleres de bioconstrucción con nosotrxs o tienen experiencia previa comprobable',
          'Hospedaje en carpa en Tay Pichín (la traés vos)',
          'Alimentación completa, certificado, manual, asesorías y acompañamiento — igual que la formación completa',
        ],
      },
    ],
    opcionesNota: `Reservás tu cupo con una seña del 50% (${FICN_MITAD_TEXTO}) por Mercado Pago. 3 cupos regulares + 2 cupos con 50% de descuento para personas con experiencia previa en bioconstrucción (hospedaje en carpa propia) — grupo chico para cuidar la profundidad del proceso.`,
    sinCarrito: true,
    formCurso: 'Formación Integral en Construcción Natural · 21 sep – 30 nov 2026',
    whatsapp: 'https://wa.me/5493549431594?text=Hola%2C%20quiero%20postularme%20a%20la%20Formaci%C3%B3n%20Integral%20en%20Construcci%C3%B3n%20Natural%20(arranca%20el%2021%20de%20septiembre)',
    mercadopago: 'https://link.mercadopago.com.ar/arteytierra',
    crossLink: { href: '/cursos/formacion-integral-intensivo', label: '¿Preferís algo más corto? Mirá el Intensivo (3 a 8 días) →' },
  },

  /* Edición 2026 terminada: ver la nota de `formacion-construccion-natural`. */
  'formacion-integral-intensivo': {
    slug: 'formacion-integral-intensivo',
    kind: 'presencial',
    badge: 'Intensivo · 3 u 8 días',
    name: 'Formación Integral — Intensivo',
    subtitle: '3 días: lo esencial del oficio — muro, revoque grueso, revoque fino y pintura de barro y cal. Quedate hasta el 17: para ir más allá, con techo verde, aberturas y carpintería.',
    heroImg: '/img/cursos/casualidad/1.jpg',
    galeria: [
      '/img/cursos/bioarquitectura/3.jpg',
      '/img/cursos/bioarquitectura/7.jpg',
      '/img/cursos/bioarquitectura/9.jpg',
      '/img/cursos/vueltatierra/2.jpg',
      '/img/cursos/bioarquitectura/11.jpg',
      '/img/cursos/vueltatierra/10.jpg',
      '/img/cursos/mitierramicasa/2.jpg',
      '/img/cursos/casualidad/2.jpg',
      '/img/cursos/casualidad/4.jpg',
    ],
    tag: '10, 11 y 12 de octubre 2026 · o toda la semana hasta el 17 · San Marcos Sierras',
    intro: [
      'Los primeros 3 días son la secuencia completa de un muro de tierra: lo levantás en adobe y quincha, le das el revoque grueso, y lo cerrás con el revoque fino y la pintura natural. Al tercer día vas a haber tocado cada etapa con tus manos, de la estructura a la terminación.',
      'Si te enganchás, te quedás. Del día 4 al 17 sumamos techo verde, colocación de aberturas y carpintería de obra — y más horas de práctica en lo que ya viste, hasta que el gesto te salga solo.',
    ],
    datos: [
      { label: '¿Cuándo?', val: '10, 11 y 12 de octubre 2026 · o extendé hasta el 17' },
      { label: '¿Dónde?', val: 'Obra real en San Marcos Sierras · Hospedaje en Ecohostel Tay Pichín' },
      { label: 'Modalidad', val: 'Práctica intensiva en obra · grupos chicos' },
      { label: 'Grupo', val: 'Acompañamiento cercano y personalizado' },
    ],
    paraQuien: [
      'Nunca tocaste barro y querés una primera experiencia real, de la mano de gente con oficio.',
      'Hiciste algún taller suelto y te falta encadenar la secuencia completa de un muro.',
      'Buscás una experiencia intensiva de pocos días.',
    ],
    vasASalir: [
      'Levantar un muro de adobe y de quincha alivianada con tus propias manos.',
      'Mezclar y aplicar un revoque grueso de barro y de cal, en las proporciones correctas.',
      'Cerrar una superficie con revoque fino y pintura natural de tierra o cal.',
      'Leer el ciclo completo de un muro de tierra, de la estructura a la terminación.',
    ],
    modulos: [
      { num: 'Día 1', title: 'Muros de adobe y quincha', items: ['Comportamiento de la tierra, la paja y la madera', 'Levantar muros de adobe', 'Quincha alivianada', 'Ubicación de aberturas'] },
      { num: 'Día 2', title: 'Revoques gruesos', items: ['Ciclo de la cal', 'Mezclas y proporciones', 'Revoque grueso de barro', 'Revoque grueso de cal'] },
      { num: 'Día 3', title: 'Revoque fino y pinturas', items: ['Revoque fino de barro y de cal', 'Texturas y acabados', 'Pinturas naturales de tierra', 'Pinturas de cal y pigmentos'] },
      {
        num: 'Días 4 a 8 · Extensión', title: 'Si te enganchás, te quedás',
        nota: 'No es solo más técnica: es vida de obra. Se suman oficios afines y encuentros que abren la mirada más allá del muro.',
        items: [
          'Techo verde',
          'Estructuras en madera',
          'Colocación de aberturas',
          'Charla de radiestesia y geobiología',
          'Introducción a la arquitectura simbiótica',
          'Más práctica de muros y revoques',
        ],
        wide: true,
      },
    ],
    facilitadores: [
      JONATAN,
      {
        name: 'Equipo de obra Arte y Tierra',
        role: 'Cuadrilla y acompañamiento',
        bio: 'La formación se sostiene sobre la misma cuadrilla estable que trabaja a diario en la Formación Integral: Julián Denaday y Valentín Nonino, junto a Jonatan, más los voluntarios de Inmersión Viva que dan vida cotidiana a la obra.',
      },
    ],
    opciones: [
      {
        id: '3dias-carpa', label: '3 días · Camping', precio: '$120.000 ARS',
        includes: ['Los 3 días de obra (muro, revoque grueso, revoque fino y pintura)', 'Materiales de práctica', 'Alimentación completa', 'Lugar de camping en Tay Pichín', 'Certificado de participación'],
      },
      {
        id: '3dias-habitacion', label: '3 días · Habitación compartida', precio: '$150.000 ARS',
        includes: ['Los 3 días de obra (muro, revoque grueso, revoque fino y pintura)', 'Materiales de práctica', 'Alimentación completa', 'Habitación compartida en Tay Pichín', 'Certificado de participación'],
        highlighted: true,
      },
      {
        id: 'semana-carpa', label: 'Semana completa (8 días) · Camping', precio: '$180.000 ARS',
        includes: ['Los 3 días de muro, revoque y pintura + techo verde, aberturas y carpintería', 'Más horas de práctica en obra', 'Materiales de práctica', 'Alimentación completa', 'Lugar de camping en Tay Pichín', 'Certificado de participación'],
      },
      {
        id: 'semana-habitacion', label: 'Semana completa (8 días) · Habitación compartida', precio: '$250.000 ARS',
        includes: ['Los 3 días de muro, revoque y pintura + techo verde, aberturas y carpintería', 'Más horas de práctica en obra', 'Materiales de práctica', 'Alimentación completa', 'Habitación compartida en Tay Pichín', 'Certificado de participación'],
        highlighted: true,
      },
    ],
    opcionesNota: 'Todos arrancan juntos el 10 de octubre. Si elegís la semana completa, seguís de largo hasta el 17. Precio de lanzamiento — grupo de hasta 25 personas en total. También podés reservar tu lugar con una seña del 20% por Mercado Pago desde el formulario de inscripción.',
    formCurso: 'Formación Integral — Intensivo · 10 al 17 de octubre 2026',
    whatsapp: 'https://wa.me/5493549431594?text=Hola%2C%20quiero%20inscribirme%20al%20Intensivo%20de%20Formaci%C3%B3n%20Integral%20(10%20de%20octubre)',
    mercadopago: 'https://link.mercadopago.com.ar/arteytierra',
    senaPercent: 20,
    ocultarCupos: true,
    startDate: '2026-10-10',
    crossLink: { href: '/cursos/formacion-construccion-natural', label: '¿Querés ir a fondo? Conocé la Formación completa (2 meses) →' },
  },

  'bioarquitectura': {
    slug: 'bioarquitectura',
    kind: 'presencial',
    badge: 'Intensivo presencial',
    name: 'Bioarquitectura, Construcción y Territorio',
    subtitle: `${INTENSIVO_BIOARQ.dias} días de obra real para aprender técnicas ancestrales de bioconstrucción integradas con diseño bioclimático y ecológico.`,
    heroImg: '/img/cursos/bioarquitectura/1.jpg',
    galeria: [
      '/img/cursos/bioarquitectura/2.jpg',
      '/img/cursos/bioarquitectura/3.jpg',
      '/img/cursos/bioarquitectura/4.jpg',
      '/img/cursos/bioarquitectura/5.jpeg',
      '/img/cursos/bioarquitectura/6.jpeg',
      '/img/cursos/bioarquitectura/7.jpg',
      '/img/cursos/bioarquitectura/8.jpg',
      '/img/cursos/bioarquitectura/9.jpg',
      '/img/cursos/bioarquitectura/10.jpg',
      '/img/cursos/bioarquitectura/11.jpg',
      '/img/cursos/bioarquitectura/13.jpeg',
    ],
    tag: `Intensivo · ${rangoFechas(BIOARQ_FECHAS, 'es')} · Tay Pichín`,
    intro: [
      `${INTENSIVO_BIOARQ.dias} días de experiencia intensiva donde aprenderemos integrando técnicas ancestrales de bioconstrucción con principios contemporáneos de diseño ecológico y arquitectura bioclimática.`,
      'Durante el encuentro trabajaremos colectivamente en distintas etapas constructivas utilizando tierra, piedra, fibras vegetales y materiales naturales, comprendiendo la vivienda como un organismo vivo en relación directa con el paisaje, el clima y las personas que la habitan.',
    ],
    fechas: BIOARQ_FECHAS,
    teoriaPractica: BIOARQ_TEORIA_PRACTICA,
    datos: [
      { label: '¿Cuándo?', val: `${rangoFechas(BIOARQ_FECHAS, 'es')} · ${horarioApertura(BIOARQ_FECHAS, 'es')}` },
      { label: '¿Dónde?', val: 'Ecoescuela Tay Pichín · San Marcos Sierras, Córdoba' },
      { label: 'Modalidad', val: `${modalidadTeoriaPractica(BIOARQ_TEORIA_PRACTICA, 'es')} real` },
      { label: 'Facilita', val: 'Jonatan Palma · Cupos limitados' },
    ],
    modulos: [
      { num: 'Fundamentos', title: 'Construcción con tierra', items: ['Propiedades de la tierra', 'Mezclas y comportamiento del material', 'Reconocimiento de materiales locales'] },
      { num: 'Diseño', title: 'Diseño ecosistémico del territorio', items: ['Arquitectura bioclimática y simbiótica', 'Vivienda como sistema vivo'] },
      { num: 'Técnicas de muro', title: 'Adobes, quincha y cob', items: ['Práctica en obra real', 'Criterios estructurales básicos'] },
      { num: 'Revoques tierra', title: 'Revoques gruesos y finos', items: ['Tierra estabilizada', 'Mezclas y proporciones', 'Aplicación en capas'] },
      { num: 'Revoques cal', title: 'Cal para zonas húmedas', items: ['Tipos de cal y comportamiento', 'Preparación y aplicación', 'Compatibilidad con muros de tierra'] },
      { num: 'Colectivo', title: 'Construcción colectiva', items: ['Como herramienta pedagógica', 'Organización del trabajo en minga', 'Aprendizaje comunitario'] },
    ],
    facilitadores: [JONATAN],
    opciones: [
      { id: 'sin-hospedaje', label: 'Sin hospedaje', precio: precioArs(130_000), precioAlt: precioUsd(130_000), includes: [...BIOARQ_BASE] },
      { id: 'camping', label: 'Con camping', precio: precioArs(150_000), precioAlt: precioUsd(150_000), includes: [...BIOARQ_BASE, `Lugar de camping en Tay Pichín · ${BIOARQ_NOCHES}`] },
      { id: 'habitacion', label: 'Habitación compartida', precio: precioArs(180_000), precioAlt: precioUsd(180_000), includes: [...BIOARQ_BASE, `Habitación compartida en Tay Pichín · ${BIOARQ_NOCHES}`], highlighted: true },
    ],
    opcionesNota: `Todas las opciones incluyen materiales, certificado de participación y desayuno, almuerzo y merienda durante el intensivo. El encuentro ${horarioApertura(BIOARQ_FECHAS, 'es')} — tenelo en cuenta para organizar el viaje. ${BIOARQ_DESCUENTO.porcentaje}% de descuento pagando antes del ${fechaSola(BIOARQ_DESCUENTO.hasta, 'es')}.`,
    formCurso: `Bioarquitectura, Construcción y Territorio · ${rangoFechas(BIOARQ_FECHAS, 'es')}`,
    whatsapp: `https://wa.me/5493549431594?text=${encodeURIComponent(`Hola, quiero inscribirme al Curso de Bioarquitectura (${rangoFechas(BIOARQ_FECHAS, 'es')})`)}`,
    mercadopago: 'https://link.mercadopago.com.ar/arteytierra',
  },

  'vuelta-a-la-tierra': {
    slug: 'vuelta-a-la-tierra',
    kind: 'online-live',
    badge: '7 semanas · Online en vivo',
    name: 'La Vuelta a la Tierra',
    subtitle: 'En 7 semanas te llevás los planos de tu vivienda y el masterplan de tu predio listos para empezar a construir. Con criterio técnico, sin gastar de más, y entendiendo por qué.',
    heroImg: '/img/cursos/vueltatierra/7.jpg',
    galeria: ['/img/cursos/vueltatierra/2.jpg', '/img/cursos/vueltatierra/3.jpg', '/img/cursos/vueltatierra/4.jpg', '/img/cursos/vueltatierra/5.jpg', '/img/cursos/vueltatierra/6.jpg'],
    tag: 'A partir de marzo 2027 · Online en vivo',
    intro: [
      'La Vuelta a la Tierra es un programa online en vivo orientado a personas que desean transitar un proceso consciente de regreso al territorio, integrando herramientas prácticas para el diseño de vivienda y predio desde una mirada ecosistémica.',
      'A lo largo de 7 semanas se desarrollan fundamentos técnicos y ejercicios aplicados que permiten comprender el hábitat como un sistema vivo en relación con el clima, el agua, el suelo y las dinámicas humanas.',
    ],
    datos: [
      { label: 'Inicio', val: 'A partir de marzo 2027' },
      { label: 'Encuentros en vivo', val: 'Lunes y jueves · quedan grabados' },
      { label: 'Dedicación', val: '4 a 6 hs semanales · clases + práctica' },
      { label: 'Facilitan', val: 'Jonatan Palma + Fabricio Manzoni' },
    ],
    paraQuien: [
      'Soñás con vivir en el campo y querés tomar decisiones técnicas con fundamento propio.',
      'Ya tenés un terreno y no sabés por dónde empezar a planificarlo.',
      'Estás por comprar tierra y querés aprender a leerla antes de construir.',
      'Querés diseñar tu vivienda integrada al paisaje, el agua y el clima.',
      'Sos arquitecto/a, agrónomo/a o constructor/a y querés sumar la mirada regenerativa.',
    ],
    vasASalir: [
      'Leer un terreno a partir de su clima, topografía, agua y suelo.',
      'Diseñar un masterplan con zonas, sectores, caminos y estrategia hídrica.',
      'Implantar tu vivienda con criterio bioclimático y bioarquitectónico.',
      'Elegir el sistema constructivo adecuado a tu clima y presupuesto.',
      'Integrar tecnologías apropiadas para el agua y el saneamiento.',
      'Desarrollar autonomía proyectual para tomar tus propias decisiones de diseño.',
    ],
    modulos: [
      { num: 'Intro', title: 'Visión Integral del Hábitat', date: 'Semana de inicio', items: ['Presentación del programa', 'Metodología de trabajo', 'Lectura del proceso de transición al campo'] },
      { num: 'Etapa 1 · Semana 1', title: 'Análisis Climático y Topográfico', items: ['Clima y microclimas', 'Topografía y formas del paisaje', 'Orientación y asoleamiento', 'Lectura ecosistémica'], teoria: 'Clima y microclimas · topografía · orientación y asoleamiento · lectura ecosistémica.', practica: 'Análisis de un predio · identificación de pendientes · reconocimiento de flujos de agua.' },
      { num: 'Etapa 2 · Semana 2', title: 'Sistemas, Subdivisiones y Caminos', items: ['Accesos y circulación', 'Subdivisiones funcionales', 'Infraestructura básica', 'Relación movilidad–paisaje'], teoria: 'Accesos · circulación · subdivisiones funcionales · infraestructura básica.', practica: 'Diseño inicial de accesos · planificación de recorridos · organización espacial del predio.' },
      { num: 'Etapa 3 · Semana 3', title: 'Permacultura e Hidrología Regenerativa', items: ['Principios de permacultura', 'Escala de permanencia', 'Agua en el paisaje', 'Diseño hidrológico regenerativo'], teoria: 'Principios de permacultura · escala de permanencia · agua en el paisaje · infiltración.', practica: 'Estrategia hídrica · zonas y sectores · primeros esquemas de masterplan.' },
      { num: 'Semana 4', title: 'Integración y Descanso', items: ['Ordenar contenidos', 'Avanzar en ejercicios', 'Consolidar el proyecto'], nota: 'Sin clases nuevas — espacio para ordenar, practicar y consolidar.' },
      { num: 'Etapa 4 · Semana 5', title: 'Materiales y Arquitectura Bioclimática', items: ['Materiales naturales', 'Comportamiento térmico', 'Arquitectura bioclimática', 'Implantación de vivienda'], teoria: 'Materiales naturales · comportamiento térmico · arquitectura bioclimática.', practica: 'Orientación de vivienda · criterios de elección constructiva · primeras plantas.' },
      { num: 'Etapa 5 · Semana 6', title: 'Tecnologías Apropiadas y Arquitectura Simbiótica', items: ['Vivienda como organismo vivo', 'Tecnologías apropiadas', 'Tratamiento ecológico del agua', 'Integración vivienda–territorio'], teoria: 'Vivienda como organismo vivo · tecnologías apropiadas · tratamiento ecológico del agua.', practica: 'Diseño de sistemas complementarios · relación vivienda–ecosistema.' },
      { num: 'Etapa 6 · Semana 7', title: 'Técnicas de Construcción y Revoques', items: ['Sistemas constructivos naturales', 'Tierra cruda y cal', 'Respirabilidad de muros', 'Criterios de terminación'], teoria: 'Sistemas constructivos naturales · tierra cruda · cal · respirabilidad de muros.', practica: 'Elección de técnica constructiva · resolución básica de muros · criterios de revoques.' },
      { num: 'Cierre', title: 'Integración y Devolución Colectiva', date: 'Última semana', items: ['Revisión general', 'Orientación final', 'Preparación de entrega integradora', 'Devolución colectiva'] },
      { num: 'Plus', title: 'Sesión Individual de Devolución', date: '~2 semanas post-cierre', items: ['Devolución personalizada', 'Revisión del anteproyecto', 'Orientación técnica', 'Recomendaciones de continuidad'], highlighted: true },
    ],
    trabajoFinal: [
      { icon: '📐', title: 'Anteproyecto de Vivienda', items: ['Implantación en el terreno', 'Plantas', 'Fachadas', 'Criterios bioclimáticos', 'Lógica constructiva'] },
      { icon: '🗺️', title: 'Anteproyecto de Predio', items: ['Hidrología', 'Zonas y sectores', 'Caminos', 'Estrategia productiva', 'Masterplan general'] },
    ],
    facilitadores: [JONATAN, FABRICIO],
    opciones: [
      { id: 'base', label: 'Vuelta a la Tierra — Base', precio: '$350.000', includes: ['Todas las clases en vivo grabadas', 'Material de práctica', 'Predio modelo para ejercicios', 'Certificado digital'], precioAlt: 'En 4 pagos: $50k + 3 × $100k' },
      { id: 'con-predio', label: 'Con tu propio predio', precio: '$550.000', includes: ['Todo lo del plan base', 'Ejercicios aplicados a tu terreno real', 'Revisión personalizada de tu análisis'], highlighted: true, precioAlt: 'Consultanos cuotas' },
      { id: 'acompanamiento', label: 'Acompañamiento completo', precio: '$950.000', includes: ['Todo lo del plan con predio', 'Sesión individual de devolución', 'Revisión del anteproyecto de vivienda y predio', 'Orientación técnica personalizada', 'Recomendaciones de continuidad'], precioAlt: 'A convenir según predio' },
    ],
    formCurso: 'La Vuelta a la Tierra · Marzo 2027',
    whatsapp: 'https://wa.me/5493549431594?text=Hola%2C%20quiero%20info%20de%20La%20Vuelta%20a%20la%20Tierra%20(marzo%202027)',
    mercadopago: 'https://link.mercadopago.com.ar/arteytierra',
  },

  'cultivo-girgolas': {
    slug: 'cultivo-girgolas',
    kind: 'presencial',
    badge: 'Taller modular · FUNGO × Tay Pichín',
    name: 'Cultivo de Gírgolas',
    subtitle: 'Tres encuentros para recorrer todo el proceso: desde entender cómo vive y crece un hongo hasta llegar a la cosecha. Sumate al ciclo completo o elegí el módulo que más te resuene.',
    heroImg: '/img/cursos/cultivo-girgolas/1.jpg',
    galeria: ['/img/cursos/cultivo-girgolas/2.jpg', '/img/cursos/cultivo-girgolas/3.jpg'],
    tag: 'Tres encuentros modulares · Fechas a confirmar · Tay Pichín',
    intro: [
      'Un taller intensivo, práctico y con los pies en la tierra para quienes se acercan por primera vez al mundo de los hongos —o para quienes quieren ir un paso más allá en su producción.',
      'El formato modular permite sumarse al ciclo completo o elegir el encuentro que más resuene con cada interés: laboratorio, autoproducción doméstica o emprendimiento.',
    ],
    datos: [
      { label: 'Fechas', val: 'A confirmar · tres sábados' },
      { label: '¿Dónde?', val: 'Ecoescuela Tay Pichín · San Marcos Sierras' },
      { label: 'Modalidad', val: 'Presencial · 3 encuentros modulares e independientes' },
      { label: 'Facilita', val: 'FUNGO · Co-organiza Arte y Tierra' },
    ],
    modulos: [
      { num: 'Módulo I', title: 'Biología del hongo y producción de micelio', items: ['Funcionamiento del hongo y ciclo de vida', 'Qué es el micelio y por qué es la clave', 'Tipos de inóculo, grano y esterilización', 'Prevención y manejo de contaminaciones', 'Práctica: inoculación de frascos con grano'], nota: 'Para curiosos, principiantes y quienes quieren meterse en el lado más de laboratorio del cultivo.' },
      { num: 'Módulo II', title: 'Sustrato, inoculación e incubación', items: ['Tipos de sustrato y preparación', 'Pasteurización y esterilización simple', 'Inoculación sin laboratorio', 'Condiciones de incubación', 'Práctica: preparación y siembra de bolsas'], nota: 'Pensado para quienes quieren producir en casa sin montar un laboratorio.' },
      { num: 'Módulo III', title: 'Fructificación, cosecha y escalado', items: ['Desencadenantes de la fructificación', 'Condiciones de temperatura y humedad', 'Cosecha en el momento justo', 'Conservación y uso culinario', 'Práctica: mantenimiento del cultivo y primeras cosechas'], nota: 'Para quienes quieren escalar la producción o emprender con hongos.' },
    ],
    facilitadores: [{
      name: 'Emmanuel Ciancio Manzoni',
      role: 'Cultivador · Productor de micelio',
      bio: 'Hace más de 9 años, su interés por el reino fungi cambió el rumbo de su vida. Lo que empezó como una curiosidad se convirtió en vocación: cultivar, aprender y compartir todo lo que los hongos tienen para ofrecer. Productor de micelio, extractos y kits de cultivo, acompaña a quienes sienten que hay algo fascinante detrás de estos organismos y quieren dar sus primeros pasos. Su objetivo es acercar el mundo de los hongos adaptógenos y comestibles a la vida cotidiana, de forma práctica, accesible y con la misma pasión con la que empezó.',
      img: '/img/cursos/cultivo-girgolas/Emmanuel.jpeg',
    }],
    opciones: [
      { id: 'modulo', label: 'Módulo suelto', precio: 'Consultanos', includes: ['Un encuentro presencial', 'Materiales incluidos', 'Práctica con insumos reales'] },
      { id: 'ciclo', label: 'Ciclo completo · 3 módulos', precio: 'Consultanos', includes: ['Los 3 encuentros', 'Materiales incluidos', 'Precio especial ciclo completo'], highlighted: true },
    ],
    opcionesNota: 'Cada módulo es una unidad cerrada e independiente — podés sumarte en cualquier momento del ciclo.',
    formCurso: 'Cultivo de Gírgolas 2026 · FUNGO × Tay Pichín',
    whatsapp: 'https://wa.me/5493549431594?text=Hola%2C%20quiero%20info%20del%20Taller%20de%20Cultivo%20de%20G%C3%ADrgolas',
  },

  'mi-tierra-mi-casa': {
    slug: 'mi-tierra-mi-casa',
    kind: 'online-async',
    badge: 'Online · Acceso ilimitado',
    name: 'Mi Tierra, Mi Casa',
    subtitle: 'Una formación que te invita a recordar y vivir la experiencia de bioconstrucción — y a recuperar el antiguo hábito de construir una vivienda de forma comunitaria.',
    heroImg: '/img/cursos/mitierramicasa/1.jpg',
    galeria: ['/img/cursos/mitierramicasa/2.jpg', '/img/cursos/mitierramicasa/3.jpg', '/img/cursos/mitierramicasa/4.jpg'],
    tag: 'Disponible ahora · Empezás cuando querés',
    intro: [
      'Así como cualquier especie en este planeta construye su casa o refugio, esta formación te conecta con ese saber ancestral. Te invita a crear tu propio proceso de aprendizaje a través del estudio de archivos multimedia que fomentan el uso de materiales naturales, herramientas y — principalmente — el desarrollo de tu criterio a la hora de poner manos a la obra.',
      '4 módulos y 18 clases que recorren todas las etapas de una obra natural — de los cimientos al criterio. Sin fechas, sin cupos. Mirás las clases tantas veces como necesitás.',
    ],
    datos: [
      { label: 'Formato', val: 'Video clases grabadas · acceso ilimitado' },
      { label: 'Contenido', val: '4 módulos · 18 clases (5 teóricas + 13 prácticas)' },
      { label: 'Duración', val: 'A tu ritmo · sin vencimiento · desde cualquier lugar' },
      { label: 'Facilita', val: 'Jonatan Palma' },
    ],
    modulos: [
      { num: '01', title: 'Introducción a la construcción natural', items: ['Introducción a la construcción natural', 'Cimientos y estructuras', 'Materiales de construcción', 'Laboratorio de pruebas'] },
      { num: '02', title: 'Muros', items: ['Estructuras y quincha', 'Paja alivianada', 'Cob', 'Rollos de paja', 'Paja encofrada', 'Paja seca'] },
      { num: '03', title: 'Terminaciones', items: ['Revoque grueso', 'Revoque fino', 'Pinturas hidrófugas', 'Relieves'] },
      { num: '04', title: 'Bioarquitectura', items: ['Arquitectura bioclimática', 'Geometría sagrada', 'Radiestesia', 'Techo vivo o techo verde'] },
    ],
    facilitadores: [JONATAN],
    promoVideoId: 'Fak9xHjoivQ',
    opciones: [
      { id: 'completo', label: 'Curso completo', precio: 'USD 80', includes: ['18 clases en video (alta calidad)', 'Asesoría por videollamada', 'Acceso ilimitado sin vencimiento', 'Desde cualquier parte del mundo'], highlighted: true },
    ],
    formCurso: 'Mi Tierra, Mi Casa — Curso Online',
    whatsapp: 'https://wa.me/5493549431594?text=Hola%2C%20quiero%20inscribirme%20a%20Mi%20Tierra%2C%20Mi%20Casa',
    mercadopago: 'https://link.mercadopago.com.ar/arteytierra',
  },

  'tadelakt': {
    slug: 'tadelakt',
    kind: 'online-async',
    badge: 'Online · Acceso ilimitado',
    name: 'Tadelakt Online',
    subtitle: 'Aprendé el arte marroquí del enlucido en cal — el acabado impermeable, brillante y vivo que transforma baños, cocinas y cualquier superficie en una pieza única.',
    heroImg: '/img/cursos/tadelakt/0.jpg',
    galeria: ['/img/cursos/tadelakt/1.jpg', '/img/cursos/tadelakt/2.jpg', '/img/cursos/tadelakt/3.jpg', '/img/cursos/tadelakt/4.jpg', '/img/cursos/tadelakt/5.jpg', '/img/cursos/tadelakt/6.jpg'],
    tag: 'Disponible ahora · Empezás cuando querés',
    intro: [
      'El Tadelakt es una técnica ancestral marroquí de enlucido que utiliza cal como material base y se trabaja por capas hasta lograr un acabado impermeable, brillante y bello — apto para zonas húmedas como baños, duchas y cocinas.',
      'A diferencia de las cerámicas y revestimientos sintéticos, el Tadelakt respira, regula la humedad y envejece con dignidad. Cada terminación es única — un objeto vivo más que un revestimiento.',
    ],
    datos: [
      { label: 'Formato',   val: 'Video clases grabadas · acceso ilimitado' },
      { label: 'Contenido', val: '3 módulos · acceso permanente' },
      { label: 'Modalidad', val: '100% online · a tu ritmo · desde donde estés' },
      { label: 'Facilita',  val: 'Jonatan Palma' },
    ],
    modulos: [
      { num: '01', title: 'Introducción al Tadelakt', items: ['Origen y tradición marroquí', 'Tipos de cal y su comportamiento', 'Lectura del soporte', 'Preparación e imprimación'] },
      { num: '02', title: 'Mortero base y aplicación', items: ['Proporciones y mezcla del mortero', 'Aplicación de primeras capas', 'Manejo de tiempos de fragüe', 'Corrección de defectos'] },
      { num: '03', title: 'Pulido, bruñido y acabados', items: ['Técnica de pulido con piedra lisa', 'Bruñido final', 'Pigmentación y colores', 'Sellado y conservación'] },
    ],
    facilitadores: [JONATAN],
    opciones: [
      { id: 'completo', label: 'Curso completo — 3 módulos', precio: '$90.000 ARS', includes: ['Video clases grabadas (3 módulos)', 'Material de apoyo descargable', 'Acceso permanente'], highlighted: true },
    ],
    formCurso: 'Tadelakt Online',
    whatsapp: 'https://wa.me/5493549431594?text=Hola%2C%20quiero%20info%20del%20curso%20de%20Tadelakt%20Online',
    mercadopago: 'https://link.mercadopago.com.ar/arteytierra',
  },

  'alquimia-natural': {
    slug: 'alquimia-natural',
    kind: 'presencial',
    badge: 'Ciclo de talleres presenciales',
    name: 'Alquimia Natural y Limpieza Consciente',
    subtitle: 'Una formación presencial para transformar ingredientes simples y nobles en soluciones de higiene que respetan tu salud y el planeta.',
    heroImg: '/img/taypichin/carousel/3.jpg',
    galeria: ['/img/taypichin/carousel/4.jpg', '/img/taypichin/carousel/6.jpg'],
    tag: 'Inicia sáb. 13 jun · 3er sábado de cada mes · Tay Pichín',
    intro: [
      '¿Querés vivir más coherente con la naturaleza pero no sabés por dónde empezar? ¿Quizá ya cambiaste tu alimentación o algunos aspectos pero tu baño y tu cocina siguen llenos de envases con químicos no naturales?',
      'En este ciclo vas a aprender a transformar ingredientes simples y nobles en soluciones de higiene: desde jabón con aceite usado hasta desodorantes corporales que sí funcionan y respetan tu salud.',
    ],
    datos: [
      { label: 'Frecuencia', val: 'Tercer sábado de cada mes · Inicia 13 jun 2026' },
      { label: '¿Dónde?', val: 'Ecoescuela Tay Pichín · San Marcos Sierras' },
      { label: 'Modalidad', val: '8 encuentros presenciales o módulos sueltos' },
      { label: 'Cupos', val: 'Limitados por encuentro' },
    ],
    modulos: [
      { num: '01', title: 'Jabón artesanal', items: ['Jabón frío con aceite usado', 'Propiedades de los aceites', 'Proceso de saponificación', 'Moldes y curado'] },
      { num: '02', title: 'Shampú y acondicionador naturales', items: ['Bases limpiadoras naturales', 'Plantas y extractos para el cabello', 'Formulación para distintos tipos de pelo'] },
      { num: '03', title: 'Desodorantes corporales', items: ['Por qué fallan los convencionales', 'Bases minerales y vegetales', 'Formulación sólida y en crema'] },
      { num: '04', title: 'Limpiadores multiuso y del hogar', items: ['Limpiadores multiusos', 'Lavavajillas natural', 'Detergente para ropa'] },
      { num: '05', title: 'Dentífrico y enjuague bucal', items: ['Ingredientes que sí funcionan', 'Polvo y pasta dentífrica', 'Enjuague con plantas medicinales'] },
      { num: '06', title: 'Cosmética básica natural', items: ['Cremas humectantes', 'Aceites y sérum', 'Protección solar natural'] },
      { num: '07', title: 'Aromaterapia aplicada', items: ['Aceites esenciales y su uso seguro', 'Ambientadores y difusores', 'Espráis corporales'] },
      { num: '08', title: 'Integración y soberanía del hogar', items: ['Repaso y preguntas frecuentes', 'Construcción de tu botiquín natural', 'Estrategia para la transición completa'] },
    ],
    facilitadores: [{ name: 'Equipo Arte y Tierra', role: 'Alquimia y soberanía del hogar', bio: 'Formación facilitada por el equipo de Arte y Tierra en la Ecoescuela Tay Pichín. Un espacio de experimentación y soberanía personal.' }],
    opciones: [
      { id: 'modulo', label: 'Encuentro suelto', precio: 'Consultanos', includes: ['Un taller presencial', 'Materiales de práctica incluidos', 'Recetas y fichas para llevar'] },
      { id: 'ciclo', label: 'Ciclo completo · 8 encuentros', precio: 'Consultanos', includes: ['Los 8 talleres presenciales', 'Materiales incluidos', 'Precio especial ciclo completo'], highlighted: true },
    ],
    formCurso: 'Alquimia Natural y Limpieza Consciente 2026',
    whatsapp: 'https://wa.me/5493549431594?text=Hola%2C%20quiero%20info%20del%20ciclo%20de%20Alquimia%20Natural',
  },

  'inmersion-viva': {
    slug: 'inmersion-viva',
    kind: 'inmersion',
    badge: 'Voluntariado educativo · Desde 2 semanas',
    name: 'Inmersión Viva',
    subtitle: 'Nuestra versión del voluntariado: no venís a trabajar, venís a aprender un oficio de la mano de quienes lo sostienen todos los días.',
    heroImg: '/img/taypichin/carousel/5.jpg',
    galeria: ['/img/taypichin/carousel/7.jpg', '/img/taypichin/carousel/8.jpg', '/img/taypichin/carousel/9.jpg', '/img/taypichin/1.jpg'],
    tag: 'Voluntariado educativo en Tay Pichín · Entrada los lunes · Todo el año',
    intro: [
      'En Tay Pichín no hay una lista de tareas para tildar: hay instructores con oficio, compartiendo un saber que pasa de mano en mano desde que el ser humano descubrió el barro. Bioconstrucción, agroecología, organización colectiva — todo se aprende haciendo, integrado a la vida diaria de la ecoescuela.',
      'Un proyecto que no paró desde noviembre de 2020, heredero de una tradición de voluntariado itinerante que Arte y Tierra sostiene desde 2014 entre Argentina, Colombia, Ecuador, Francia, Italia y Perú.',
    ],
    datos: [
      { label: 'Duración', val: 'Mínimo 2 semanas · recomendamos 3 meses para practicar en todas las áreas' },
      { label: '¿Dónde?', val: 'Ecoescuela Tay Pichín · San Marcos Sierras, Córdoba' },
      { label: 'Práctica diaria', val: '4–6 hs en obra, huerta y sistemas productivos' },
      { label: 'Ingreso', val: 'Todos los lunes · todo el año' },
    ],
    modulos: [
      { num: '🏗', title: 'Bioconstrucción', items: ['Técnicas con tierra cruda', 'Uso y lectura de materiales locales', 'Criterios constructivos en obra real', 'Revoques y terminaciones naturales'] },
      { num: '🌱', title: 'Agroecología', items: ['Manejo de huerta y sistemas vivos', 'Suelo, compost y bioinsumos', 'Integración vegetal–animal', 'Bosque comestible y zona 1'] },
      { num: '🌿', title: 'Biocosmética', items: ['Cosecha y secado de plantas medicinales', 'Macerados en aceite y alcohol', 'Tinturas madre artesanales', 'Ungüentos, cremas y elaboraciones naturales', 'Soberanía del cuerpo y el hogar'] },
      { num: '💧', title: 'Diseño Hidrológico', items: ['Lectura del paisaje', 'Agua, clima y topografía', 'Introducción al diseño hidrológico', 'Observación de cuencas'] },
      { num: '🎓', title: 'Participación en formaciones', nota: 'Si mientras estás acá se dicta un taller en la ecoescuela, podés entrar a las clases. Funciona como intercambio: participás como estudiante y a cambio das una mano con la logística del curso —materiales, cocina, armado y orden de los espacios.', items: ['Acceso libre a los talleres que se dicten en la ecoescuela durante tu estadía', 'Participación como parte del equipo logístico de las formaciones', 'Aprendizaje desde adentro de la organización pedagógica', 'Experiencia real de co-facilitación y sostenimiento'] },
      { num: '🤝', title: 'Organización comunitaria', items: ['Círculos de la palabra', 'Asambleas y toma de decisiones', 'Gestión del habitar colectivo', 'Vida cotidiana en ecoescuela'] },
    ],
    programaNota: 'Las áreas no son un cronograma cerrado: cada semana se trabaja en lo que el espacio necesita en ese momento —una obra que avanza, la huerta en su temporada, una formación que se está armando. Por eso en una estadía corta, de dos semanas, se entra a fondo en una o dos áreas y no en todas. Para recorrerlas todas recomendamos quedarse tres meses.',
    practico: {
      eyebrow: 'Antes de venir',
      antes: 'Lo que conviene',
      enfasis: 'saber de antemano.',
      bloques: [
        {
          icon: '🌅',
          title: 'Cómo es la semana',
          items: [
            'Cinco días de práctica y dos de descanso',
            '4 a 6 hs diarias, repartidas entre la mañana y la tarde',
            'Desayuno, almuerzo y merienda, todo vegetariano',
            'El ingreso es siempre un lunes',
          ],
        },
        {
          icon: '🎒',
          title: 'Qué traer',
          items: [
            'En habitación compartida la cama viene hecha: sábanas, almohada y frazadas las ponemos nosotros',
            'En camping, carpa, aislante térmico y bolsa de dormir',
            'Ropa de trabajo que puedas ensuciar de barro y calzado cerrado',
            'Gorro, protector solar, botella y linterna',
            'De mayo a agosto, abrigo de verdad: el invierno en la sierra es frío',
          ],
        },
        {
          icon: '🚿',
          title: 'Qué hay en el lugar',
          items: [
            'Baños y duchas con agua caliente',
            'Cocina y comedor de uso común',
            'Señal de celular e internet',
            'En la zona de camping no hay electricidad',
          ],
        },
        { icon: '🚌', title: 'Cómo llegar', items: [...COMO_LLEGAR] },
      ],
    },
    facilitadores: [JONATAN],
    opciones: [
      // Actualizados el 20/11/2026. Son el único lugar donde se decide cuánto
      // sale una semana de Inmersión Viva: las tres páginas de Tay Pichín y la
      // base del chatbot los leen de acá.
      { id: 'camping', label: 'En zona de camping', precio: '$80.000', precioPor: 'semana', includes: ['Alimentación completa', 'Lugar de camping en Tay Pichín', 'Participación en todas las actividades'] },
      { id: 'habitacion', label: 'En habitación compartida', precio: '$120.000', precioPor: 'semana', includes: ['Alimentación completa', 'Habitación compartida en Tay Pichín', 'Participación en todas las actividades'], highlighted: true },
    ],
    opcionesNota: 'Podés extenderte a un mes, a tres meses o más según disponibilidad — consultanos por WhatsApp.',
    formCurso: 'Inmersión Viva · Tay Pichín',
    whatsapp: 'https://wa.me/5493549431594?text=Hola%2C%20quiero%20info%20de%20la%20Inmersi%C3%B3n%20Viva',
    opcionesLabel: 'Modalidad de participación',
    pedirFechasEstadia: true,
    ocultarCupos: true,
    becaOficio: true,
    crossLink: { href: '/cursos/voluntariado', label: `Verano: voluntariado en el ecohostel · ${VOLUNTARIADO_CUPOS} cupo →` },
  },

  /*
   * No es una versión barata de la Inmersión Viva: es otra cosa y por eso tiene
   * ficha propia. Ventana fija en vez de entrada todos los lunes, dos áreas en
   * vez de seis, siete horas de intercambio en vez de cuatro a seis, y cinco
   * cupos que se eligen. Mientras corre, la Inmersión Viva está pausada —ver
   * el `opcionesNota` de arriba—, así que nadie termina pagando por semana algo
   * que al lado se ofrece sin costo.
   */
  'voluntariado': {
    slug: 'voluntariado',
    kind: 'inmersion',
    badge: 'Un solo cupo · período completo',
    name: 'Voluntariado en el Ecohostel',
    subtitle: 'Siete semanas sosteniendo el lugar que recibe a todo el mundo: habitaciones, espacios comunes y la puerta. Un solo cupo, del 16 de diciembre al 31 de enero.',
    heroImg: '/img/taypichin/carousel/5.jpg',
    galeria: ['/img/taypichin/carousel/7.jpg', '/img/taypichin/1.jpg', '/img/taypichin/carousel/8.jpg', '/img/taypichin/carousel/9.jpg'],
    tag: `${VOLUNTARIADO_RANGO} · Un solo cupo`,
    fechas: VOLUNTARIADO_FECHAS,
    intro: [
      `Del ${VOLUNTARIADO_RANGO} es temporada alta en Tay Pichín y el ecohostel trabaja todos los días. Para esa ventana abrimos un solo lugar de voluntariado con prioridad en hostelería: vos ponés ${VOLUNTARIADO_HORAS} horas por día, ${VOLUNTARIADO_DIAS}, y a cambio tenés tu lugar para dormir en habitación compartida.`,
      'Las tareas son las que sostienen un lugar que recibe gente: limpieza y orden de las habitaciones y los espacios comunes, recibir a quienes llegan y tareas básicas de pintura. No es obra ni es un curso: es el oficio de que un lugar esté impecable cuando alguien abre la puerta de su cuarto.',
      'Martes y miércoles son libres, enteros. Es un solo cupo y es excluyente para quien pueda estar el período completo: una persona que llega a mitad de enero deja el hostel sin cubrir las semanas de más movimiento del año.',
    ],
    datos: [
      { label: 'Cuándo', val: `${VOLUNTARIADO_RANGO} · período completo, excluyente` },
      { label: '¿Dónde?', val: 'Ecoescuela Tay Pichín · San Marcos Sierras, Córdoba' },
      { label: 'Intercambio', val: `${VOLUNTARIADO_HORAS} hs por día · 5 días por semana, ${VOLUNTARIADO_DIAS}` },
      { label: 'Descanso', val: 'Martes y miércoles libres' },
      { label: 'A cambio', val: 'Alojamiento en habitación compartida' },
      { label: 'Cupo', val: `${VOLUNTARIADO_CUPOS} persona` },
      { label: 'Comidas', val: 'No están incluidas · cocina y comedor de uso común' },
    ],
    paraQuien: [
      'Podés estar el período completo, del 16 de diciembre al 31 de enero, sin cortes',
      'Te sale natural dejar un espacio limpio y en orden, y te das cuenta solo de lo que falta',
      'Te sentís cómodo recibiendo gente que llega cansada de viajar',
      'No te asusta una brocha: pintar una pared, una puerta, un marco',
      'Buscás una base en las sierras para el verano y querés sostenerla con tu trabajo',
    ],
    vasASalir: [
      'Sostener la limpieza y el orden de un lugar que recibe huéspedes todos los días',
      'Recibir a quien llega: la llave, el lugar, lo que hay que saber del predio y del pueblo',
      'Preparar y pintar superficies con terminaciones simples',
      'Organizar tu tiempo en turnos de cinco horas sin que se te vaya el día',
      'Conocer San Marcos Sierras desde adentro y no de paso',
    ],
    modulos: [
      { num: '🧹', title: 'Habitaciones y espacios comunes', items: ['Limpieza y puesta a punto de las habitaciones', 'Ropa de cama y preparación para quien llega', 'Orden y mantenimiento de los espacios compartidos', 'Cocina y comedor en condiciones de uso'] },
      { num: '🔑', title: 'Recepción de huéspedes', items: ['Recibir a quien llega y mostrarle el lugar', 'Lo que hay que saber del predio, del agua y del pueblo', 'Coordinación de entradas y salidas con el equipo', 'Atención de lo que surge durante la estadía'] },
      { num: '🎨', title: 'Pintura y mantenimiento básico', items: ['Preparación de superficies', 'Pintura de paredes, puertas y marcos', 'Arreglos chicos de lo que se va gastando', 'Cuidado y orden de la herramienta'] },
    ],
    programaNota: `Las tres áreas no son un cronograma cerrado: en temporada alta se trabaja en lo que el lugar necesita ese día. Son ${VOLUNTARIADO_HORAS} horas diarias, ${VOLUNTARIADO_DIAS}, y martes y miércoles quedan libres enteros.`,
    practico: {
      eyebrow: 'Antes de postularte',
      antes: 'Lo que conviene',
      enfasis: 'saber de antemano.',
      bloques: [
        {
          icon: '🔆',
          title: 'Un día acá',
          items: [
            'Cinco horas de intercambio, repartidas según el movimiento del día',
            'Las entradas y salidas de huéspedes marcan el ritmo',
            'El resto del día es tuyo',
            'Martes y miércoles, libres enteros',
          ],
        },
        {
          icon: '🎒',
          title: 'Qué traer',
          items: [
            'Ropa de trabajo que puedas manchar de pintura',
            'Calzado cerrado y cómodo',
            'Gorro, protector solar y botella de agua',
            'Tus cosas de higiene personal',
          ],
        },
        {
          icon: '🛏',
          title: 'Qué hay en el lugar',
          items: [
            'Lugar para dormir en habitación compartida',
            'Baños y duchas con agua caliente',
            'Cocina y comedor de uso común',
            'Señal de celular e internet',
          ],
        },
        { icon: '🚌', title: 'Cómo llegar', items: [...COMO_LLEGAR] },
        {
          icon: '✋',
          title: 'Lo que no está incluido',
          items: [
            'Las comidas: cocinás vos, con la cocina a disposición',
            'El traslado hasta San Marcos Sierras',
            'Cobertura médica o seguro de viaje',
            'Gastos personales y salidas',
          ],
        },
      ],
    },
    facilitadores: [JONATAN],
    aporte: {
      eyebrow: 'Qué incluye',
      antes: 'Tu lugar para',
      enfasis: 'dormir.',
      nota: 'El intercambio es por el alojamiento en habitación compartida y nada más: las comidas corren por tu cuenta y tenés la cocina a disposición para prepararlas. No se paga por estar y no se cobra por el trabajo.',
    },
    opciones: [
      {
        id: 'habitacion',
        label: 'Alojamiento en habitación compartida',
        precio: 'Sin costo',
        includes: [
          'Cama en habitación compartida de Tay Pichín',
          'Baños y duchas con agua caliente',
          'Cocina y comedor de uso común',
          'Martes y miércoles libres',
        ],
      },
    ],
    opcionesNota: `Es un solo lugar y se elige. La postulación se lee, y si entra, seguimos con una entrevista por videollamada antes de confirmar nada.`,
    inscripcion: {
      eyebrow: 'Postulación abierta',
      antes: 'Un solo',
      enfasis: 'cupo.',
      nota: `Las postulaciones están abiertas hasta que el lugar se cubra. Es excluyente poder estar ${VOLUNTARIADO_RANGO} completo.`,
    },
    // `opcionesLabel` y `pedirFechasEstadia` no van: los lee el formulario
    // genérico, y acá lo reemplaza el de postulación, que pide sus propias cosas.
    formCurso: 'Voluntariado en el Ecohostel · Tay Pichín',
    whatsapp: 'https://wa.me/5493549431594?text=Hola%2C%20quiero%20postularme%20al%20voluntariado%20del%20ecohostel',
    crossLink: { href: '/cursos/inmersion-viva', label: 'Sumate a la Inmersión Viva →' },
  },
};

export function getCourse(slug: string): CourseData | undefined {
  return COURSES[slug];
}

export function getAllSlugs(): string[] {
  return Object.keys(COURSES);
}

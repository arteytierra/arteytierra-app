/**
 * El modelo declarado: qué se asumió, con qué datos y con cuánta incertidumbre.
 *
 * Primera mitad de la etapa J del plan de diseño de predio. Las otras cuatro
 * entregas —la planilla, la lista de materiales, el pedido de relevamiento
 * impreso y el master plan por etapas— son la segunda mitad; acá está el motor
 * que todas usan para no mentir con decimales.
 *
 * ── Lo que había, y sus tres límites ─────────────────────────────────────────
 *
 * acequia ya dice de dónde salió cada número. `hidrologiaPredio` devuelve un
 * objeto `Confianza` con nivel alta/media/baja y una lista de avisos;
 * `saludCalculo` hace lo mismo para cuenca, represa y erosión; `climaFuentes` y
 * `sueloFuentes` nombran el servicio y su resolución. Eso es trazabilidad, y
 * está bien. Pero no es un modelo declarado, por tres razones:
 *
 *  1 · **«Media» no es un número.** Un nivel de confianza ordena tres cajones;
 *      no se puede sumar, no se puede propagar y no se puede comparar con el
 *      espesor de la obra que se va a construir. Dos represas con confianza
 *      «media» pueden tener una el 4 % y otra el 60 % de incertidumbre.
 *
 *  2 · **Las incertidumbres no se propagan.** Cada herramienta declara la suya
 *      y ahí muere. El volumen de un vaso depende de la cota del vertedero y de
 *      la cota del fondo, las dos del mismo modelo de elevación, y nadie compone
 *      las dos cosas para decir cuánto puede valer el volumen.
 *
 *  3 · **Los números se imprimen con más cifras que las que tienen.** Es el
 *      modo exacto en que esta app falla: no se estrella, imprime
 *      «1.247,38 m³» cuando lo que sabe es «entre 600 y 1.900».
 *
 * ── La fuente ────────────────────────────────────────────────────────────────
 *
 * Esto no se improvisa: hay un estándar internacional que dice exactamente cómo
 * se declara un resultado con su incertidumbre, y es el mismo que usa un
 * laboratorio de calibración. Todo este módulo sale de ahí, cláusula por
 * cláusula, y cada función cita la suya:
 *
 *   · 4.2.3 ec. (5)   — incertidumbre típica de una media (evaluación tipo A)
 *   · 4.3.4           — un intervalo publicado al 90/95/99 % se divide por
 *                       1,64 / 1,96 / 2,58
 *   · 4.3.7 ec. (7)   — de una cota (±a) a una incertidumbre típica: a/√3
 *   · 4.3.9 ec. (9b)  — si los valores del medio son más probables: a/√6
 *   · 5.1.2 ec. (10)  — ley de propagación de incertidumbres
 *   · 5.1.3 ec. (11b) — coeficientes de sensibilidad y aporte de cada entrada
 *   · 5.1.3 nota 2    — cómo evaluar ec. (10) numéricamente, sin derivar a mano
 *   · 5.2   ec. (16)  — entradas correlacionadas
 *   · 6.3.3           — k = 2 ≈ 95 %, k = 3 ≈ 99 %
 *   · 7.2.6           — con cuántas cifras se imprime
 *
 * ── Lo que este módulo NO hace ───────────────────────────────────────────────
 *
 * No mide nada. No mejora ningún número: lo acompaña con el intervalo que le
 * corresponde, que casi siempre es más ancho de lo que la pantalla sugería. No
 * reemplaza el relevamiento: justamente lo pide, y dice en qué orden. Y no
 * declara lo que no puede: cuando el modelo de elevación del predio no publica
 * una exactitud punto a punto con su base de comparación, acequia dice que no
 * puede declarar la incertidumbre de ese número, en vez de inventarle una.
 */
import { formatearDecimales, formatearNumero } from '@arteytierra/i18n/numeros';
import { calcularMetricas } from './geometria';
import { intervaloConfiable } from './curvasNivel';
import {
  ETIQUETA_RELIEVE, PASO_RELIEVE,
  type FuenteRelieve,
} from './grillaElevacion';
import type { Aviso } from './aviso';
import type { Mojon } from './types';

// ─── Las fuentes ──────────────────────────────────────────────────────────────

/**
 * Las oraciones de este motor, una por línea.
 *
 * Hasta la 2d-36 este archivo armaba sus avisos con los números adentro
 * —«Los dos puntos están a 12,3 m y el modelo tiene celdas de 30 m: …»— y el
 * anexo los imprimía tal cual. Con el informe hablando portugués desde la
 * 2d-34, el anexo era una de las dos pantallas que seguían en castellano
 * adentro de una hoja portuguesa; la otra son las tres entregas de papel.
 *
 * El contrato es el de `lib/aviso.ts`: el motor declara la plantilla y manda
 * los valores, la pantalla la cierra con `traducirAviso`. Lo que importa acá y
 * se repite en cada caso: **los números van en `datos` y las citas también**,
 * porque una cita traducida deja de poder buscarse; el único `rotulos` de este
 * motor es el nombre del modelo de elevación, que es una oración de pantalla
 * —«el modelo de elevación», cuando no se sabe la fuente— y no un dato.
 */
export const PLANTILLAS_MODELO = {
  intervalo_mas_ancho:
    'El intervalo al {nivel} % es más ancho que el propio valor, así que este número no alcanza para dimensionar nada: sirve para saber el orden de magnitud y para decidir qué medir.',
  correlacion_ignorada:
    'Tratar las entradas como independientes daría una incertidumbre {razon} veces más chica, y sería la cuenta equivocada: varias de ellas heredan el mismo error del mismo origen y ese error no se cancela al sumarse.',
  puntos_dentro_de_una_celda:
    'Los dos puntos están a {distancia} m y el modelo tiene celdas de {paso} m: entre ellos no hay dos mediciones, hay una interpolada dos veces. El desnivel que sale de ahí no es un dato del terreno.',
  sesgo_se_cancela:
    'El sesgo del modelo contra el nivel del mar —{sesgo} m de incertidumbre típica— se cancela entero en una resta, así que no entra. Si entrara, este desnivel saldría con {conSesgo} m en vez de {sinSesgo} m.',
  cota_del_agua_pesa_por_celda:
    'La cota del agua es UNA celda y aparece en los {celdas} términos de la suma, así que su error no se promedia: se multiplica por {celdas}. Por eso la incertidumbre del volumen es, en la práctica, la superficie del espejo ({espejo} m²) por la incertidumbre punto a punto del modelo ({u} m), y no baja afinando la grilla.',
  cota_por_celda_independiente:
    'Darle a cada celda su propia cota de agua independiente —la cuenta que sale sin pensarla— daría una incertidumbre {razon} veces más chica, y sería la cuenta equivocada.',
  vaso_en_pocas_celdas:
    'Con celdas de {paso} m, un vaso de {espejo} m² entra en {celdas} celdas del modelo original: todo lo que se ve adentro es interpolación.',
  mojon_pesa_por_sus_vecinos:
    'Cada mojón pesa según la distancia entre sus DOS vecinos, que es lo que dice la derivada: un mojón en un tramo recto casi no mueve la superficie y uno en una punta la mueve mucho.',
  sin_exactitud_del_clic:
    'No hay una exactitud publicada para «un clic sobre una imagen satelital»: el corrimiento de cada mojón lo declara quien dibuja, y de ahí sale todo lo demás.',
  sin_exactitud_publicada:
    'No se leyó la exactitud vertical publicada de {modelo}. acequia tiene su propio criterio de intervalo de curva confiable ({intervalo} m para este modelo), pero eso dice cada cuánto tiene sentido dibujar una curva, no cuánto puede estar errada una cota: usarlo acá sería inventar una exactitud.',
  sin_exactitud_del_archivo:
    'El relieve es el archivo que cargaste, y un GeoTIFF no dice con qué exactitud mide la altura. La informa quien hizo el relevamiento: sin ese dato, los desniveles y los volúmenes salen sin su ±.',
  sin_base_declarada:
    '{modelo} publica una exactitud vertical relativa de {relativa} m al 90 %, pero sin decir sobre qué distancia vale. El error entre dos celdas vecinas no es el mismo que entre dos celdas a 100 km, así que ese número no se puede propagar a un desnivel ni a un volumen.',
  sin_relativa_publicada:
    '{modelo} publica su exactitud vertical absoluta, {absoluta} m al {confianza} %, pero no la relativa, que es la que vale entre dos puntos del mismo modelo. Sin ella no se sabe qué parte del error se cancela al restar dos cotas, así que ese número no se puede propagar a un desnivel ni a un volumen.',
  declaracion:
    '{magnitud}: {valor} ± {u} {unidad} (k = {k}, ≈{confianza} % de confianza).',
  declaracion_con_relativa:
    '{magnitud}: {valor} ± {u} {unidad} (k = {k}, ≈{confianza} % de confianza — un {relativa} %).',
  modelo_del_desnivel:
    '(z_alta + b) − (z_baja + b), las dos cotas del mismo modelo de elevación y su sesgo común b',
  modelo_del_vaso:
    'V = A_celda · Σ (z_agua − z_i), con {celdas} celdas de {area} m²',
  modelo_de_la_superficie:
    'fórmula del cordón de zapato sobre {mojones} mojones; la ec. (10) del GUM aplicada a sus derivadas da u(A) = σ·√(Σ|Pᵢ₊₁ − Pᵢ₋₁|²/4), y acá ese factor vale {factor} m',
  origen_cota_punto_a_punto:
    'error lineal punto a punto al 90 % de {modelo}, dividido por 1,64 (GUM 4.3.4)',
  origen_misma_zona:
    'ídem, del mismo modelo y la misma zona',
  origen_cota_del_agua:
    'error punto a punto al 90 % de {modelo} ÷ 1,64. Entra una vez por celda inundada, así que pesa {celdas} veces.',
  origen_fondo_promediado:
    'ídem, pero promediada sobre {celdas} celdas independientes, así que baja en √{celdas} = {raiz}',
  origen_sesgo_en_una_resta:
    'parte sistemática de la exactitud absoluta publicada. Entra en las dos cotas con el mismo signo, así que la resta lo cancela: su aporte es exactamente cero.',
  origen_sesgo_en_el_vaso:
    'el vaso es una diferencia de cotas del mismo modelo, así que el sesgo se cancela: aporta cero.',
  origen_del_clic:
    'lo declara quien dibujó el predio: no hay exactitud publicada para un clic sobre una imagen satelital',
} as const;

/** Para el guardia de textos y para el test de idioma de este motor. */
export const AVISOS_DECLARADOS: readonly string[] = Object.values(PLANTILLAS_MODELO);

/**
 * El nombre de cada magnitud que este módulo sabe declarar.
 *
 * Están acá y no adentro de cada función por una razón que no es de estilo: el
 * guardia de idiomas recorta el **bloque** de una constante con nombre y no
 * puede entrar en el cuerpo de una función, así que una oración escrita ahí
 * adentro es texto de pantalla que ninguna red vigila. Lo mismo vale para los
 * rótulos y para qué hay que ir a medir, abajo.
 *
 * Son las llaves de `MAGNITUD_EN_ORACION`, en el anexo, que tiene la forma en
 * minúscula de cada una para cuando el nombre va adentro de una oración.
 */
export const MAGNITUD = {
  desnivel:   'Desnivel entre los dos puntos',
  vaso:       'Volumen del vaso',
  superficie: 'Superficie del predio',
} as const;

/** El rótulo de cada entrada, como sale en la tabla del anexo. */
export const ROTULO_ENTRADA = {
  cota_alta:   'Cota del punto alto',
  cota_baja:   'Cota del punto bajo',
  sesgo:       'Sesgo del modelo contra el nivel del mar',
  cota_agua:   'Cota del agua (vertedero)',
  cota_fondo:  'Cota media del fondo',
  corrimiento: 'Corrimiento de cada mojón',
} as const;

/**
 * Qué hay que ir a medir, con qué, y cuánto cuesta.
 *
 * `u_esperada` es la incertidumbre típica que quedaría **después** de medirlo,
 * y de ahí sale el orden del pedido de relevamiento: 0,02 m es un nivel de
 * manguera bien corrido, 0,03 m un nivel óptico con mira en un vaso chico y
 * 0,3 m un GPS diferencial sobre un mojón. No son promesas de laboratorio: es
 * lo que se consigue en el campo, y por eso el anexo dice con qué se mide al
 * lado de cuánto baja el intervalo.
 */
export const MEDICION: Readonly<Record<string, Medicion>> = {
  desnivel_con_nivel: {
    que:  'el desnivel entre los dos puntos, en el terreno',
    como: 'nivel de manguera, nivel óptico con mira o nivel láser con receptor',
    u_esperada: 0.02,
    esfuerzo: 'una mañana con un ayudante para un predio chico',
  },
  vaso_con_nivel: {
    que:  'la cota del vertedero y tres o cuatro cotas del fondo del vaso, referidas entre sí',
    como: 'nivel óptico con mira desde el eje del muro, o nivel de manguera si el vaso es chico',
    u_esperada: 0.03,
    esfuerzo: 'medio día con un ayudante',
  },
  mojones_con_gps: {
    que:  'la posición de cada mojón',
    como: 'GPS diferencial o RTK, o la plancha catastral si el lote está mensurado',
    u_esperada: 0.3,
    esfuerzo: 'una jornada, o un trámite si ya existe la mensura',
  },
};

export const FUENTE_GUM =
  'JCGM 100:2008, «Evaluation of measurement data — Guide to the expression of uncertainty in measurement» (GUM 1995 con correcciones menores), BIPM/JCGM, 2008.';

export const FUENTE_COPERNICUS_DEM =
  'Copernicus DEM — Product Handbook, versión 5.0 (29/11/2022), GEO.2018-1988-2, §2.1 y §2.2.';

export const FUENTE_SRTM =
  'Farr, T. G. et al. (2007), «The Shuttle Radar Topography Mission», Reviews of Geophysics 45, RG2004, §1.2 y tabla 1.';

export const FUENTE_GEM15 =
  'Batchu, V. et al. (2026), «GEM-15: Global surface and terrain elevation models (15 meters)», EarthArXiv, doi:10.31223/X55N75; errores de la v1.1 según su ficha en el catálogo de Earth Engine.';

export const FUENTE_IDEUY =
  'IDE Uruguay / Dirección de Cartografía, metadatos de las hojas del «Modelo Digital de Terreno Hidrológicamente Consistente» (17/06/2019), visualizador.ide.uy/geonetwork.';

// ─── De una cota publicada a una incertidumbre típica ─────────────────────────

/**
 * Qué forma se le supone a la distribución dentro de la cota.
 *
 * Casi todo dato publicado llega como «±a» y no como un desvío estándar. El GUM
 * resuelve eso en 4.3.7: si no hay información sobre cómo se reparten los
 * valores dentro del intervalo, lo único que se puede suponer es que son
 * equiprobables —distribución rectangular— y entonces la varianza es a²/3,
 * ecuación (7). Si hay motivo para pensar que los valores del medio son más
 * probables que los de los bordes, 4.3.9 da la triangular, a²/6, ecuación (9b).
 * Y si la cota es en realidad el 99,73 % de una normal, la nota 1 de 4.3.9 da
 * a²/9.
 *
 * El propio GUM remata ese párrafo con la observación que vuelve esta elección
 * menos dramática de lo que parece: «The magnitudes of the variances of the
 * three distributions are surprisingly similar in view of the large differences
 * in the amount of information required to justify them». En números: a/√3 =
 * 0,577·a, a/√6 = 0,408·a y a/3 = 0,333·a. Elegir la forma mueve la
 * incertidumbre un factor 1,73 como máximo, y la cota misma rara vez se conoce
 * mejor que eso.
 *
 * acequia usa `rectangular` por defecto, que es la que menos supone y la que
 * devuelve el número más grande de las tres.
 */
export type FormaDeCota = 'rectangular' | 'triangular' | 'normal_3sigma';

const DIVISOR_DE_COTA: Record<FormaDeCota, number> = {
  rectangular:   Math.sqrt(3),   // GUM 4.3.7, ec. (7):  u² = a²/3
  triangular:    Math.sqrt(6),   // GUM 4.3.9, ec. (9b): u² = a²/6
  normal_3sigma: 3,              // GUM 4.3.9, nota 1:   u² = a²/9
};

/**
 * Incertidumbre típica a partir de una cota de semiancho `a`, en la unidad de
 * `a`. GUM 4.3.7 y 4.3.9. Evaluación de tipo B.
 */
export function uDeCota(a: number, forma: FormaDeCota = 'rectangular'): number {
  if (!Number.isFinite(a) || a <= 0) return 0;
  return a / DIVISOR_DE_COTA[forma];
}

/**
 * Niveles de confianza con los que se publica un intervalo, y el factor por el
 * que hay que dividirlo para recuperar la incertidumbre típica suponiendo
 * normal. Son los tres que el GUM tabula en 4.3.4, con sus valores: «The
 * factors corresponding to the above three levels of confidence are 1,64; 1,96;
 * and 2,58».
 *
 * Se usan los números del estándar y no los exactos de la normal (1,6449;
 * 1,9600; 2,5758) para que el cálculo se pueda rastrear hasta la cláusula.
 */
export const DIVISOR_POR_CONFIANZA = { 90: 1.64, 95: 1.96, 99: 2.58 } as const;
export type NivelPublicado = keyof typeof DIVISOR_POR_CONFIANZA;

/**
 * Incertidumbre típica a partir de un intervalo publicado con su nivel de
 * confianza. GUM 4.3.4.
 *
 * Es el caso de los modelos de elevación, que publican su exactitud vertical
 * como «error lineal al 90 %» (LE90): no es un desvío estándar y no se puede
 * propagar sin dividirlo primero.
 */
export function uDeIntervalo(semiancho: number, nivel: NivelPublicado = 90): number {
  if (!Number.isFinite(semiancho) || semiancho <= 0) return 0;
  return semiancho / DIVISOR_POR_CONFIANZA[nivel];
}

/**
 * Incertidumbre típica de una media de `n` observaciones, con desvío muestral
 * `s`. GUM 4.2.3, ecuación (5): s²(q̄) = s²(q_k)/n. Evaluación de tipo A.
 */
export function uDeMedia(desvio: number, n: number): number {
  if (!Number.isFinite(desvio) || desvio <= 0 || !Number.isFinite(n) || n < 2) return 0;
  return desvio / Math.sqrt(n);
}

// ─── Las entradas del modelo ──────────────────────────────────────────────────

/** A: de observaciones repetidas. B: de todo lo demás. GUM 4.2 y 4.3. */
export type TipoEvaluacion = 'A' | 'B';

/**
 * Qué habría que ir a medir para bajar la incertidumbre de una entrada.
 *
 * Esto no es un agregado de acequia: está en la nota al pie de GUM 4.3.7, que
 * es la cláusula de las cotas publicadas. Dice, textual: «When a component of
 * uncertainty determined in this manner contributes significantly to the
 * uncertainty of a measurement result, it is prudent to obtain additional data
 * for its further evaluation». El pedido de relevamiento es esa nota, aplicada.
 */
export interface Medicion {
  /** qué magnitud hay que ir a medir, en palabras del campo */
  que:   string;
  /** con qué: instrumento o procedimiento */
  como:  string;
  /** la incertidumbre típica que quedaría después de medirlo, en la unidad de la entrada */
  u_esperada: number;
  /** cuánto trabajo es, para que el productor pueda decidir */
  esfuerzo?: string;
}

export interface Entrada {
  id:      string;
  rotulo:  string;
  valor:   number;
  unidad:  string;
  /** incertidumbre TÍPICA (desvío estándar), en la unidad de `valor` */
  u:       number;
  tipo:    TipoEvaluacion;
  /** la frase que explica de dónde salió `u`; va impresa en el informe */
  /**
   * De dónde sale la incertidumbre de esta entrada. Aviso y no cadena porque
   * la mitad de los casos nombra el modelo de elevación o la cantidad de
   * celdas.
   */
  origen:  Aviso;
  /** fuente publicada del dato o de su incertidumbre, si la hay */
  fuente?: string;
  medicion?: Medicion;
  /**
   * Grupo de correlación perfecta: dos entradas con el mismo grupo se tratan
   * con r = +1 entre sí, y con r = 0 contra todo lo demás (GUM 5.2, ec. 16).
   *
   * Hace falta cuando varias entradas heredan el MISMO error de un origen
   * común —diez resistores calibrados contra el mismo patrón, o diez celdas del
   * mismo modelo de elevación— y entonces sus errores no se cancelan al sumarse:
   * se acumulan. Cuando el origen común se puede nombrar como una entrada
   * aparte, es mejor hacer eso: la ec. (10) sola alcanza y no hay que declarar
   * ninguna correlación.
   */
  grupo?:  string;
}

export interface Contribucion {
  id:      string;
  rotulo:  string;
  /** coeficiente de sensibilidad ∂f/∂xᵢ — GUM 5.1.3 */
  c:       number;
  /** uᵢ(y) = cᵢ·u(xᵢ), el aporte de esta entrada a la incertidumbre — ec. (11b) */
  ui:      number;
  /** uᵢ²/u_c²: qué fracción de la varianza total pone esta entrada */
  fraccion: number;
}

export interface Propagacion {
  valor: number;
  /** incertidumbre típica combinada u_c(y) — GUM 5.1.2, ec. (10) */
  uc:    number;
  contribuciones: Contribucion[];
  /**
   * El u_c que habría salido tratando TODAS las entradas como independientes.
   *
   * Cuando hay grupos de correlación esto es un número equivocado, y está acá a
   * propósito: es la cuenta que se hace sin pensar, y la diferencia entre los
   * dos mide cuánto cuesta no pensarla. El GUM trae el caso resuelto en la nota
   * 1 de 5.2.2 —diez resistores de 1 kΩ calibrados contra el mismo patrón— y lo
   * dice sin vueltas: 0,32 Ω «is incorrect because it does not take into account
   * that all of the calibrated values of the ten resistors are correlated». El
   * número correcto es 1 Ω.
   */
  uc_independiente: number;
}

// ─── La ley de propagación ────────────────────────────────────────────────────

/**
 * Propaga las incertidumbres de las entradas a través del modelo `f`.
 *
 * GUM 5.1.2, ecuación (10):  u_c²(y) = Σ (∂f/∂xᵢ)² u²(xᵢ)
 *
 * Las derivadas no se escriben a mano. El propio estándar autoriza evaluarlas
 * numéricamente en la nota 2 de 5.1.3: uᵢ(y) se calcula como la mitad de la
 * diferencia entre f evaluada en xᵢ+u(xᵢ) y en xᵢ−u(xᵢ), y el coeficiente de
 * sensibilidad sale de ahí dividiendo. Eso es decisivo para acequia, donde
 * media cadena de cálculo pasa por tablas con escalones —el CN del SCS, el
 * grupo hidrológico, la textura USDA— y no hay derivada que escribir.
 *
 * Con grupos de correlación se usa la ecuación (16) con r = +1 adentro del grupo
 * y r = 0 afuera, que se reduce a: los aportes de un mismo grupo se suman CON
 * SIGNO, y los grupos entre sí en cuadratura. El signo importa y es la mitad de
 * la gracia: si dos celdas del mismo modelo entran a una RESTA, el error común
 * se cancela; si entran a una SUMA, se acumula.
 */
export function propagar(
  f: (v: Readonly<Record<string, number>>) => number,
  entradas: readonly Entrada[],
): Propagacion | null {
  if (entradas.length === 0) return null;

  const base: Record<string, number> = {};
  for (const e of entradas) {
    if (!Number.isFinite(e.valor) || !Number.isFinite(e.u) || e.u < 0) return null;
    base[e.id] = e.valor;
  }

  const valor = f(base);
  if (!Number.isFinite(valor)) return null;

  // uᵢ(y) de la nota 2 de 5.1.3, con signo.
  const aportes: Array<{ e: Entrada; ui: number }> = [];
  for (const e of entradas) {
    if (e.u === 0) { aportes.push({ e, ui: 0 }); continue; }
    const arriba = f({ ...base, [e.id]: e.valor + e.u });
    const abajo  = f({ ...base, [e.id]: e.valor - e.u });
    if (!Number.isFinite(arriba) || !Number.isFinite(abajo)) return null;
    aportes.push({ e, ui: (arriba - abajo) / 2 });
  }

  // Ec. (16) con r = ±1 por grupo: suma con signo adentro, cuadratura afuera.
  const porGrupo = new Map<string, number>();
  let varianza = 0;
  for (const { e, ui } of aportes) {
    if (e.grupo) porGrupo.set(e.grupo, (porGrupo.get(e.grupo) ?? 0) + ui);
    else varianza += ui * ui;
  }
  for (const suma of porGrupo.values()) varianza += suma * suma;

  const uc = Math.sqrt(varianza);
  const varianzaIndep = aportes.reduce((a, { ui }) => a + ui * ui, 0);

  const contribuciones: Contribucion[] = aportes.map(({ e, ui }) => ({
    id:       e.id,
    rotulo:   e.rotulo,
    c:        e.u > 0 ? ui / e.u : 0,
    ui,
    fraccion: varianza > 0 ? (ui * ui) / varianza : 0,
  }));
  contribuciones.sort((a, b) => Math.abs(b.ui) - Math.abs(a.ui));

  return { valor, uc, contribuciones, uc_independiente: Math.sqrt(varianzaIndep) };
}

// ─── Incertidumbre expandida ──────────────────────────────────────────────────

/**
 * k = 2 da un intervalo de confianza de ≈95 %, y k = 3 de ≈99 %, cuando la
 * distribución del resultado es aproximadamente normal y los grados de libertad
 * efectivos no son pocos. GUM 6.3.3, que es explícito en que eso «frequently
 * occurs in practice».
 *
 * acequia usa k = 2 y lo imprime, porque el GUM insiste en 7.2.3 en que el
 * factor de cobertura siempre se declara: «U = 0,13 m» sin el k no significa
 * nada.
 */
export const K_95 = 2;
export const K_99 = 3;

export function expandir(uc: number, k: number = K_95): number {
  return Number.isFinite(uc) && uc > 0 ? k * uc : 0;
}

// ─── Con cuántas cifras se imprime ────────────────────────────────────────────

export interface NumeroRedondeado {
  valor:     number;
  u:         number;
  decimales: number;
  /** ya formateados con coma decimal, listos para pantalla */
  valorTexto: string;
  uTexto:     string;
}

/**
 * Redondea un resultado y su incertidumbre como manda GUM 7.2.6.
 *
 * Dos reglas, las dos textuales. Primera: «It usually suffices to quote u_c(y)
 * and U […] to at most two significant digits». Segunda, la que acequia venía
 * rompiendo en todas las pantallas: «Output and input estimates should be
 * rounded to be consistent with their uncertainties; for example, if
 * y = 10,057 62 Ω with u_c(y) = 27 mΩ, y should be rounded to 10,058 Ω».
 *
 * Devolver `1247,3829 m³` cuando la incertidumbre es de 600 m³ no es más
 * preciso: es menos honesto. Las cuatro cifras de la derecha son ruido con
 * aspecto de dato.
 *
 * Sobre redondear para arriba: el estándar lo permite pero no lo manda, y sus
 * dos ejemplos tiran para lados distintos —sugiere 10,47 m → 11 m y al mismo
 * tiempo aclara que «common sense should prevail and a value such as
 * u(xᵢ) = 28,05 kHz should be rounded down to 28 kHz»—. acequia redondea al más
 * cercano, siempre, porque una regla que se puede testear vale más que un
 * criterio que no.
 */
export function redondearGUM(valor: number, u: number, cifras = 2): NumeroRedondeado {
  if (!Number.isFinite(valor)) {
    return { valor: NaN, u: NaN, decimales: 0, valorTexto: '—', uTexto: '—' };
  }
  if (!Number.isFinite(u) || u <= 0) {
    const t = conComa(valor, 0);
    return { valor, u: 0, decimales: 0, valorTexto: t, uTexto: '—' };
  }

  // Lugar de la última cifra significativa de u.
  const exp  = Math.floor(Math.log10(u));
  const paso = Math.pow(10, exp - (cifras - 1));

  const uRed = Math.round(u / paso) * paso;
  const vRed = Math.round(valor / paso) * paso;
  const decimales = Math.max(0, -(exp - (cifras - 1)));

  return {
    valor: vRed, u: uRed, decimales,
    valorTexto: conComa(vRed, decimales),
    uTexto:     conComa(uRed, decimales),
  };
}

function conComa(n: number, decimales: number): string {
  return formatearDecimales(n, decimales);
}

// ─── El modelo declarado ──────────────────────────────────────────────────────

/**
 * Cuándo un aporte «contribuye significativamente», que es la condición con la
 * que la nota de GUM 4.3.7 pide ir a buscar más datos.
 *
 * El estándar no pone número, así que **este umbral es convención de acequia y
 * no del GUM**. Está elegido para que signifique algo: con el 10 % de la
 * varianza, hacer desaparecer esa entrada baja la incertidumbre combinada un
 * √(1−0,10) = 5 %. Por debajo de eso, ir a medir no cambia el resultado.
 */
export const FRACCION_SIGNIFICATIVA = 0.10;

export interface RenglonRelevamiento {
  id:      string;
  rotulo:  string;
  medicion: Medicion;
  /** u_c que quedaría si esta entrada se midiera, en la unidad del resultado */
  uc_despues: number;
  /** cuánto baja la incertidumbre combinada, 0 a 1 */
  ganancia: number;
  /** fracción de la varianza que esta entrada pone hoy */
  fraccion: number;
}

export interface ModeloDeclarado {
  /** qué se está midiendo, en una línea */
  magnitud:  string;
  unidad:    string;
  /**
   * El modelo: la fórmula con nombre y fuente, no el código. Es un aviso porque
   * dos de las tres magnitudes lo arman con sus propios números —cuántas celdas
   * tiene el vaso, cuántos mojones tiene el predio—.
   */
  modelo:    Aviso;
  fuente:    string;
  entradas:  readonly Entrada[];
  propagacion: Propagacion;
  /** k usado para expandir */
  k:         number;
  /** U = k·u_c */
  U:         number;
  /** el resultado redondeado según 7.2.6 */
  redondeo:  NumeroRedondeado;
  /** incertidumbre relativa expandida, 0 a 1 — null si el valor es 0 */
  relativa:  number | null;
  /** qué ir a medir, ordenado por cuánto baja la incertidumbre */
  relevamiento: RenglonRelevamiento[];
  /** avisos sobre el propio modelo, no sobre los datos */
  advertencias: Aviso[];
}

/**
 * Arma el modelo declarado de una magnitud: la propaga, la expande, la redondea
 * y arma el pedido de relevamiento.
 *
 * El pedido no es una lista de deseos: para cada entrada que tenga una
 * `medicion` declarada, se vuelve a propagar TODO el modelo con la `u_esperada`
 * en lugar de la actual, y lo que se informa es cuánto baja la incertidumbre
 * combinada. Así el orden sale de la cuenta y no de la intuición: medir lo que
 * pone el 2 % de la varianza es un viaje al campo que no cambia nada.
 */
export function declarar(params: {
  magnitud: string;
  unidad:   string;
  modelo:   Aviso;
  fuente:   string;
  f:        (v: Readonly<Record<string, number>>) => number;
  entradas: readonly Entrada[];
  k?:       number;
  advertencias?: Aviso[];
}): ModeloDeclarado | null {
  const { magnitud, unidad, modelo, fuente, f, entradas } = params;
  const k = params.k ?? K_95;

  const propagacion = propagar(f, entradas);
  if (!propagacion) return null;

  const U = expandir(propagacion.uc, k);
  const relevamiento: RenglonRelevamiento[] = [];

  // Una medición, un renglón —y no uno por entrada—, porque dos entradas pueden
  // compartir la MISMA medición: las dos cotas de un desnivel se levantan con el
  // mismo nivel en la misma mañana, y la cota del agua y la del fondo de un vaso
  // también. Un renglón por entrada decía dos veces lo mismo y, peor, calculaba
  // la ganancia mejorando UNA SOLA de las dos: el informe ofrecía «−29 %» dos
  // veces donde ir una mañana con un nivel baja el intervalo un 98 %. Así un
  // relevamiento que vale el viaje parecía que no, que es justo lo contrario de
  // para lo que existe esta tabla.
  const grupos = new Map<string, Entrada[]>();
  for (const e of entradas) {
    if (!e.medicion) continue;
    const clave = `${e.medicion.que}\u0000${e.medicion.como}`;
    const g = grupos.get(clave);
    if (g) g.push(e); else grupos.set(clave, [e]);
  }

  for (const grupo of grupos.values()) {
    // Las del grupo que la medición realmente mejora, con su aporte a la varianza.
    const utiles = grupo
      .map(e => ({ e, contrib: propagacion.contribuciones.find(c => c.id === e.id) }))
      .filter(x => x.contrib !== undefined && x.e.medicion!.u_esperada < x.e.u);
    if (utiles.length === 0) continue;

    // El umbral se mide sobre el aporte del GRUPO: dos entradas del 3 % que se
    // arreglan con el mismo viaje son un 6 %, y ese viaje sí vale.
    const fraccion = utiles.reduce((acc, x) => acc + (x.contrib?.fraccion ?? 0), 0);
    if (fraccion < FRACCION_SIGNIFICATIVA) continue;

    const ids = new Set(utiles.map(x => x.e.id));
    const despues = propagar(f, entradas.map(x =>
      ids.has(x.id) ? { ...x, u: x.medicion!.u_esperada } : x,
    ));
    if (!despues) continue;

    const cabeza = utiles[0]!.e;
    relevamiento.push({
      id:       utiles.map(x => x.e.id).join('+'),
      rotulo:   utiles.map(x => x.e.rotulo).join(' y '),
      medicion: cabeza.medicion!,
      uc_despues: despues.uc,
      ganancia:   propagacion.uc > 0 ? 1 - despues.uc / propagacion.uc : 0,
      fraccion,
    });
  }
  relevamiento.sort((a, b) => b.ganancia - a.ganancia);

  const advertencias = [...(params.advertencias ?? [])];

  // El aviso que importa: cuando el intervalo se come el valor, el número no
  // sirve para dimensionar. No es un error de cálculo: es el dato que no llega.
  if (propagacion.valor !== 0 && U >= Math.abs(propagacion.valor)) {
    advertencias.push({
      clave: PLANTILLAS_MODELO.intervalo_mas_ancho,
      datos: { nivel: k === K_99 ? 99 : 95 },
    });
  }

  // Y el que delata una correlación ignorada (GUM 5.2.5: «Correlations between
  // input quantities cannot be ignored if present and significant»).
  if (propagacion.uc_independiente > 0) {
    const razon = propagacion.uc / propagacion.uc_independiente;
    if (razon > 1.2) {
      advertencias.push({
        clave: PLANTILLAS_MODELO.correlacion_ignorada,
        datos: { razon: formatearDecimales(razon, 1) },
      });
    }
  }

  return {
    magnitud, unidad, modelo, fuente, entradas, propagacion, k, U,
    redondeo: redondearGUM(propagacion.valor, U),
    relativa: propagacion.valor !== 0 ? U / Math.abs(propagacion.valor) : null,
    relevamiento, advertencias,
  };
}

/**
 * El modelo declarado en una línea, para encabezar el bloque.
 *
 * Son dos plantillas y no una con un pedazo opcional: la relativa no existe
 * cuando el valor es cero, y una oración a la que le falta un tramo en el medio
 * no se puede traducir —en otro idioma la concordancia cae en otro lugar—. Es
 * el mismo motivo por el que el aviso del suelo expansivo tiene una plantilla
 * por variante.
 *
 * `magnitud` y `unidad` van en `rotulos` porque son nombres de pantalla
 * —«Superficie del predio», «m²»— y el resto son números.
 */
export function leerDeclaracion(d: ModeloDeclarado): Aviso {
  const r = d.redondeo;
  const confianza = d.k === K_99 ? 99 : 95;
  // La unidad va en `datos` y no en `rotulos`: «m²» es un símbolo del SI, no
  // una palabra. Un rótulo vuelve a pasar por el traductor y «m³» no es una
  // entrada de catálogo ni puede serlo.
  const datos = { valor: r.valorTexto, u: r.uTexto, unidad: d.unidad, k: d.k, confianza };
  const rotulos = { magnitud: d.magnitud };
  return d.relativa != null
    ? {
        clave: PLANTILLAS_MODELO.declaracion_con_relativa,
        datos: { ...datos, relativa: formatearDecimales(d.relativa * 100, 0) },
        rotulos,
      }
    : { clave: PLANTILLAS_MODELO.declaracion, datos, rotulos };
}

// ─── La exactitud de los modelos de elevación ─────────────────────────────────

/**
 * Exactitud vertical publicada de cada fuente de relieve, tal como la publica
 * el proveedor.
 *
 * Esto es el dato que faltaba, y cambia todo. Hasta hoy acequia declaraba su
 * propio criterio de dibujo —`INTERVALO_CONFIABLE_M`, 2 m, el intervalo mínimo
 * de curva de nivel que tiene sentido trazar— como si fuera la exactitud del
 * modelo. No lo es: es la respuesta a «cada cuánto dibujo una curva», no a
 * «cuánto puede estar errada esta cota».
 *
 * Y hay DOS exactitudes, no una. El manual de Copernicus las distingue con
 * precisión quirúrgica:
 *
 *  · **absoluta**: «describes all random or systematic uncertainties of a
 *    pixel, in vertical direction, with respect to the vertical datum used».
 *    Es cuánto puede estar corrida la cota contra el nivel del mar.
 *
 *  · **relativa**: «specified as uncertainty between two DEM pixels caused by
 *    random errors» — y, crucialmente, con su base declarada: «90 % linear
 *    point-to-point error within an area of 1° × 1°».
 *
 * La diferencia no es académica. La parte sistemática de la absoluta es un
 * sesgo COMPARTIDO por todas las celdas de la zona: se cancela entero en
 * cualquier RESTA —una pendiente, un desnivel, una profundidad, una deriva de
 * surco— y no se cancela en ninguna SUMA —un volumen, un movimiento de suelo—.
 * Propagar la absoluta en una resta infla la incertidumbre al doble; propagar
 * sólo la relativa en una suma la deja chica por un factor que crece con la
 * cantidad de celdas.
 *
 * `le90_rel_m` es el componente aleatorio punto a punto y `le90_abs_m` incluye
 * además el sesgo, así que el sesgo sale de la resta en cuadratura:
 * u_sesgo² = u_abs² − u_rel².
 */
export interface ExactitudDem {
  /** error lineal al 90 % de la cota contra el datum vertical, en m */
  le90_abs_m: number;
  /** El número tal como está publicado, si no es al 90 %. Es el que se imprime. */
  abs_publicada?: { m: number; confianza_pct: NivelPublicado };
  /** Lo publicado es un error cuadrático medio y no un LE90. Es el que se imprime. */
  rmse_publicado?: { abs_m: number; rel_m: number };
  /**
   * error lineal al 90 % punto a punto, en m — pendientes suaves. `null` si el
   * proveedor publica sólo la absoluta: no es lo mismo que no haberla leído.
   */
  le90_rel_m: number | null;
  /** ídem, en pendiente fuerte, si el proveedor lo separa */
  le90_rel_fuerte_m?: number;
  /** umbral de pendiente (%) que separa los dos valores anteriores */
  pendiente_corte_pct?: number;
  /** sobre qué distancia vale el «punto a punto». Sin esto el número no se puede usar. */
  base_declarada: string | null;
  fuente: string;
  nota?:  string;
  /**
   * Dónde la cota no es la del suelo aunque el modelo esté bien. Sale impresa en
   * el anexo: un número de exactitud solo da a entender que vale en todas partes.
   */
  salvedad?: string;
}

export const EXACTITUD_DEM: Partial<Record<FuenteRelieve, ExactitudDem>> = {
  // Verificado en el manual del producto, §2.1 y §2.2. Es la fuente global por
  // defecto de acequia, así que es la que vale para la mayoría de los predios.
  // Que es un modelo de superficie, con edificios y vegetación incluidos, lo dice
  // la página de la colección en el Copernicus Data Space Ecosystem (COP-DEM).
  glo30: {
    le90_abs_m: 4,
    le90_rel_m: 2,
    le90_rel_fuerte_m: 4,
    pendiente_corte_pct: 20,
    base_declarada: 'punto a punto dentro de un área de 1° × 1°',
    fuente: FUENTE_COPERNICUS_DEM,
    nota: 'La exactitud absoluta MEDIDA es mejor que la especificada: el manual informa una media global de 2,57 m y de 1,92 m excluyendo Groenlandia y la Antártida. Acá se usa la especificación —4 m— porque es la que el proveedor garantiza en cualquier punto, y porque mezclar una media medida con un techo especificado daría una relativa peor que la absoluta.',
    salvedad: 'Es un modelo de superficie y no de terreno: incluye la vegetación y los edificios, así que abajo de un monte la cota queda por encima del suelo.',
  },

  // SRTM publica los dos números, pero no dice sobre qué distancia vale el
  // relativo, y sin eso no se puede propagar: el error entre dos celdas
  // vecinas no es el mismo que entre dos celdas a 100 km. Queda declarado y
  // sin usar.
  srtm30: {
    le90_abs_m: 16,
    le90_rel_m: 10,
    base_declarada: null,
    fuente: FUENTE_SRTM,
    nota: 'La especificación de la misión era «linear vertical absolute height error of less than 16 m, linear vertical relative height error of less than 10 m […] All quoted errors are at 90% confidence level». El paper informa además que la exactitud absoluta lograda fue mejor que 9 m. Pero el relativo se publica sin base de comparación, y sin eso no se puede propagar.',
  },

  terrarium: {
    le90_abs_m: 16,
    le90_rel_m: 10,
    base_declarada: null,
    fuente: FUENTE_SRTM,
    nota: 'Terrarium es un mosaico: SRTM donde hay, GMTED y otras fuentes donde no. Los números son los de SRTM y valen sólo para la parte SRTM; el mosaico no publica una exactitud propia.',
  },

  // No publica un LE90: publica el RMSE contra nueve vuelos LiDAR y el mismo error
  // sin el corrimiento medio de cada zona (DRMSE). Son las dos partes que separa
  // este archivo, y un RMSE ya es una incertidumbre típica: se pasan a LE90 sólo
  // para que entren por la misma puerta. Acá no hace falta que el error relativo
  // tenga una distancia: lo que queda al sacar la media es lo propio de cada celda.
  gem15: {
    le90_abs_m: 2.20 * DIVISOR_POR_CONFIANZA[90],
    le90_rel_m: 1.55 * DIVISOR_POR_CONFIANZA[90],
    rmse_publicado: { abs_m: 2.20, rel_m: 1.55 },
    base_declarada: 'contra LiDAR aéreo, con el corrimiento medio de cada zona descontado',
    fuente: FUENTE_GEM15,
    nota: 'DTM v1.1: DRMSE 1,55 m, NMAD 0,69 m y RMSE 2,20 m sobre 100 millones de píxeles de nueve vuelos LiDAR. Parte de esos vuelos cae en los Estados Unidos, de donde salen también los datos de entrenamiento, así que afuera puede ser peor. El contraste propio está en _research/fuentes-suelo-clima/global/gem-15.md.',
    salvedad: 'El suelo está estimado por un modelo y no medido: donde hay monte el error es mayor. Sus autores lo publican como experimental.',
  },

  // Uruguay publica la absoluta y no la relativa, así que un desnivel sigue sin
  // poder declararse. Pero la entrada tiene que estar: sin ella el anexo dice
  // «no se leyó la exactitud publicada», y se leyó.
  ideuy: {
    le90_abs_m: 1.5 * DIVISOR_POR_CONFIANZA[90] / DIVISOR_POR_CONFIANZA[95],
    abs_publicada: { m: 1.5, confianza_pct: 95 },
    le90_rel_m: null,
    base_declarada: null,
    fuente: FUENTE_IDEUY,
    nota: 'El metadato de cada hoja declara 1,5 m de exactitud absoluta vertical y 1,0 m horizontal, las dos al 95 % de confianza. Se pasa a LE90 con los divisores de GUM 4.3.4. No publica una exactitud relativa.',
    salvedad: 'Se hizo con fotos aéreas: abajo de los montes de más de 10 ha la cota está estimada y no medida, porque ahí el suelo no se ve.',
  },
};

export interface IncertidumbreCota {
  /** u de la cota contra el datum, m. null si no se puede declarar. */
  u_absoluta: number | null;
  /** u entre dos celdas vecinas, m. null si no se puede declarar. */
  u_relativa: number | null;
  /** la parte sistemática, compartida por todas las celdas de la zona, m */
  u_sesgo: number | null;
  /** por qué no se puede declarar, cuando no se puede */
  motivo: Aviso | null;
  etiqueta: string;
  paso_m: number;
  exactitud: ExactitudDem | null;
}

/**
 * Incertidumbre típica de una cota de este modelo de relieve, separada en sus
 * dos componentes. Los LE90 publicados se convierten con GUM 4.3.4.
 *
 * Cuando el proveedor no publica una exactitud punto a punto CON su base de
 * comparación, esto devuelve `null` y el motivo, y el modelo declarado de
 * cualquier magnitud que dependa del relieve queda sin declarar. Es a propósito:
 * el criterio de curvas de nivel de la app existe y está a mano, pero es un
 * criterio de dibujo y usarlo acá sería fabricar una exactitud. Lo que falta
 * para cerrarlo es leer la especificación publicada de seis modelos nacionales
 * —3DEP, IGN Francia, IGN España, HRDEM, AHN, swissALTI3D— y la del relevamiento
 * propio que trae el usuario.
 */
export function incertidumbreDeCota(
  fuente: FuenteRelieve | null | undefined,
  pendiente_pct?: number | null,
  /**
   * Paso del ráster realmente leído (m). Le gana a `PASO_RELIEVE`, que es una
   * constante por fuente y no puede representar a swissALTI3D, que publica el
   * mismo km² en 0,5 m y en 2 m. El paso no entra en la incertidumbre vertical
   * —eso lo da la exactitud publicada— pero sí en el intervalo de curva que
   * esta función cita cuando no hay exactitud con qué declarar nada.
   */
  pasoLeidoM?: number | null,
): IncertidumbreCota {
  const f = fuente ?? 'terrarium';
  const etiqueta = ETIQUETA_RELIEVE[f];
  const paso_m   = (pasoLeidoM != null && Number.isFinite(pasoLeidoM) && pasoLeidoM > 0)
    ? pasoLeidoM
    : PASO_RELIEVE[f];
  const exactitud = EXACTITUD_DEM[f] ?? null;

  if (!exactitud) {
    return {
      u_absoluta: null, u_relativa: null, u_sesgo: null, etiqueta, paso_m, exactitud: null,
      motivo: f === 'usuario'
        ? { clave: PLANTILLAS_MODELO.sin_exactitud_del_archivo }
        : {
          clave: PLANTILLAS_MODELO.sin_exactitud_publicada,
          datos: { intervalo: intervaloConfiable(paso_m) },
          rotulos: { modelo: etiqueta },
        },
    };
  }
  if (exactitud.le90_rel_m == null) {
    const { m, confianza_pct } = exactitud.abs_publicada ?? { m: exactitud.le90_abs_m, confianza_pct: 90 };
    return {
      u_absoluta: uDeIntervalo(exactitud.le90_abs_m, 90),
      u_relativa: null, u_sesgo: null, etiqueta, paso_m, exactitud,
      motivo: {
        clave: PLANTILLAS_MODELO.sin_relativa_publicada,
        datos: { absoluta: m, confianza: confianza_pct },
        rotulos: { modelo: etiqueta },
      },
    };
  }
  if (exactitud.base_declarada == null) {
    return {
      u_absoluta: uDeIntervalo(exactitud.le90_abs_m, 90),
      u_relativa: null, u_sesgo: null, etiqueta, paso_m, exactitud,
      motivo: {
        clave: PLANTILLAS_MODELO.sin_base_declarada,
        datos: { relativa: exactitud.le90_rel_m },
        rotulos: { modelo: etiqueta },
      },
    };
  }

  const fuerte = pendiente_pct != null
    && exactitud.pendiente_corte_pct != null
    && pendiente_pct > exactitud.pendiente_corte_pct;
  const le90rel = fuerte ? (exactitud.le90_rel_fuerte_m ?? exactitud.le90_rel_m) : exactitud.le90_rel_m;

  const uAbs = uDeIntervalo(exactitud.le90_abs_m, 90);
  const uRel = uDeIntervalo(le90rel, 90);
  // u_abs incluye el aleatorio y el sistemático, y son independientes entre sí.
  const uSesgo = uAbs > uRel ? Math.sqrt(uAbs * uAbs - uRel * uRel) : 0;

  return {
    u_absoluta: uAbs, u_relativa: uRel, u_sesgo: uSesgo,
    motivo: null, etiqueta, paso_m, exactitud,
  };
}

// ─── Tres magnitudes declaradas ───────────────────────────────────────────────

/**
 * Desnivel entre dos puntos leídos del mismo modelo de elevación.
 *
 * Es el caso donde el sesgo se cancela, y por eso la incertidumbre es mucho
 * menor de lo que la exactitud ABSOLUTA del modelo sugiere. El sesgo se declara
 * como una entrada más —una sola, compartida por los dos términos— en vez de
 * dejarlo afuera a mano: así la cancelación la hace la ecuación (10) y queda a
 * la vista en la tabla de aportes, con su cero adelante, en lugar de ser una
 * afirmación del comentario.
 *
 * El `paso` del modelo entra como advertencia y no como entrada: un desnivel
 * medido entre dos puntos más cercanos que una celda no es un dato, es la
 * interpolación bilineal del mismo dato leída dos veces.
 */
export function declararDesnivel(params: {
  cota_alta_m: number;
  cota_baja_m: number;
  distancia_m: number;
  fuente: FuenteRelieve | null | undefined;
  pendiente_pct?: number | null;
}): ModeloDeclarado | null {
  const inc = incertidumbreDeCota(params.fuente, params.pendiente_pct);
  if (inc.u_relativa == null || inc.u_sesgo == null) return null;

  const advertencias: Aviso[] = [];
  if (params.distancia_m < inc.paso_m) {
    advertencias.push({
      clave: PLANTILLAS_MODELO.puntos_dentro_de_una_celda,
      datos: { distancia: formatearDecimales(params.distancia_m, 1), paso: inc.paso_m },
    });
  }
  advertencias.push({
    clave: PLANTILLAS_MODELO.sesgo_se_cancela,
    datos: {
      sesgo:    formatearDecimales(inc.u_sesgo, 2),
      conSesgo: formatearDecimales(Math.sqrt(2) * (inc.u_absoluta ?? 0), 2),
      sinSesgo: formatearDecimales(Math.sqrt(2) * inc.u_relativa, 2),
    },
  });

  const u = inc.u_relativa;
  const medicion = MEDICION.desnivel_con_nivel!;

  return declarar({
    magnitud: MAGNITUD.desnivel,
    unidad: 'm',
    modelo: { clave: PLANTILLAS_MODELO.modelo_del_desnivel },
    fuente: inc.exactitud?.fuente ?? FUENTE_GUM,
    f: v => ((v.z_alta ?? 0) + (v.sesgo ?? 0)) - ((v.z_baja ?? 0) + (v.sesgo ?? 0)),
    entradas: [
      { id: 'z_alta', rotulo: ROTULO_ENTRADA.cota_alta, valor: params.cota_alta_m, unidad: 'm', u, tipo: 'B',
        origen: {
          clave: PLANTILLAS_MODELO.origen_cota_punto_a_punto,
          rotulos: { modelo: inc.etiqueta },
        },
        fuente: inc.exactitud?.fuente, medicion },
      { id: 'z_baja', rotulo: ROTULO_ENTRADA.cota_baja, valor: params.cota_baja_m, unidad: 'm', u, tipo: 'B',
        origen: { clave: PLANTILLAS_MODELO.origen_misma_zona },
        fuente: inc.exactitud?.fuente, medicion },
      { id: 'sesgo', rotulo: ROTULO_ENTRADA.sesgo, valor: 0, unidad: 'm',
        u: inc.u_sesgo, tipo: 'B',
        origen: { clave: PLANTILLAS_MODELO.origen_sesgo_en_una_resta },
        fuente: inc.exactitud?.fuente },
    ],
    advertencias,
  });
}

/**
 * Volumen de un vaso de represa leído del modelo de elevación, y la cuenta que
 * hace falta ver una vez para no volver a confiar en un volumen satelital.
 *
 * El vaso se calcula celda por celda: V = A_celda · Σ (z_agua − z_i). El
 * detalle que decide todo es que **z_agua es una sola celda y aparece en los N
 * términos de la suma**, así que su error no se promedia: se multiplica por N.
 * El error de cada z_i, en cambio, es independiente y sí se promedia, en √N.
 *
 * El resultado, hecha la cuenta, se dice en una línea: la incertidumbre del
 * volumen es la SUPERFICIE DEL ESPEJO por la incertidumbre punto a punto del
 * modelo. No baja afinando la grilla. No baja contando más celdas. Baja de una
 * sola manera, que es ir a medir el desnivel con un nivel.
 *
 * Hecha la cuenta: u(V) = A_celda · u · √(N² + N). El término N² es la cota del
 * agua y el término N son las del fondo, y para cualquier vaso con más de una
 * celda el primero domina. La cuenta ingenua —darle a cada término (z_agua −
 * z_i) su propia cota de agua independiente— da A_celda · u · √(2N), que es
 * √((N+1)/2) veces menos: con 50 celdas, 5 veces; con 500, 16. Es la nota 1 de
 * GUM 5.2.2 con otra ropa, el caso de los diez resistores calibrados contra el
 * mismo patrón: «is incorrect because it does not take into account that all of
 * the calibrated values of the ten resistors are correlated».
 *
 * El sesgo contra el nivel del mar, en cambio, se cancela —el vaso es una
 * diferencia de cotas del mismo modelo— y entra igual como entrada, con su cero,
 * para que se vea que se canceló y no que se olvidó.
 */
export function declararVolumenDeVaso(params: {
  cota_agua_m: number;
  /** cotas del fondo, una por celda inundada */
  cotas_fondo_m: readonly number[];
  area_celda_m2: number;
  fuente: FuenteRelieve | null | undefined;
  pendiente_pct?: number | null;
}): ModeloDeclarado | null {
  const { cota_agua_m, cotas_fondo_m, area_celda_m2 } = params;
  if (cotas_fondo_m.length === 0 || !(area_celda_m2 > 0)) return null;

  const inc = incertidumbreDeCota(params.fuente, params.pendiente_pct);
  if (inc.u_relativa == null || inc.u_sesgo == null) return null;
  const u = inc.u_relativa;

  // El fondo entra como una sola entrada —la cota media— y no como N: lo que
  // interesa acá es cómo se compone la incertidumbre, y N cotas independientes
  // con la misma u aportan lo mismo que una sola con u/√N. Eso se declara.
  const n = cotas_fondo_m.length;
  const zMedia = cotas_fondo_m.reduce((a, b) => a + b, 0) / n;

  const medicionNivel = MEDICION.vaso_con_nivel!;

  const area_espejo = n * area_celda_m2;
  const advertencias: Aviso[] = [
    {
      clave: PLANTILLAS_MODELO.cota_del_agua_pesa_por_celda,
      datos: {
        celdas: n,
        espejo: formatearNumero(Math.round(area_espejo)),
        u: formatearDecimales(u, 2),
      },
    },
    {
      clave: PLANTILLAS_MODELO.cota_por_celda_independiente,
      datos: { razon: formatearDecimales(Math.sqrt((n + 1) / 2), 1) },
    },
  ];
  if (inc.paso_m >= 30) {
    advertencias.push({
      clave: PLANTILLAS_MODELO.vaso_en_pocas_celdas,
      datos: {
        paso:   inc.paso_m,
        espejo: formatearNumero(Math.round(area_espejo)),
        celdas: formatearDecimales(area_espejo / (inc.paso_m * inc.paso_m), 1),
      },
    });
  }

  return declarar({
    magnitud: MAGNITUD.vaso,
    unidad: 'm³',
    modelo: {
      clave: PLANTILLAS_MODELO.modelo_del_vaso,
      datos: { celdas: n, area: formatearDecimales(area_celda_m2, 0) },
    },
    fuente: inc.exactitud?.fuente ?? FUENTE_GUM,
    f: v => area_celda_m2 * n * (
      ((v.z_agua ?? 0) + (v.sesgo ?? 0)) - ((v.z_fondo ?? 0) + (v.sesgo ?? 0))
    ),
    entradas: [
      { id: 'z_agua', rotulo: ROTULO_ENTRADA.cota_agua, valor: cota_agua_m, unidad: 'm',
        u, tipo: 'B',
        origen: {
          clave: PLANTILLAS_MODELO.origen_cota_del_agua,
          datos: { celdas: n },
          rotulos: { modelo: inc.etiqueta },
        },
        fuente: inc.exactitud?.fuente, medicion: medicionNivel },
      { id: 'z_fondo', rotulo: ROTULO_ENTRADA.cota_fondo, valor: zMedia, unidad: 'm',
        u: u / Math.sqrt(n), tipo: 'B',
        origen: {
          clave: PLANTILLAS_MODELO.origen_fondo_promediado,
          datos: { celdas: n, raiz: formatearDecimales(Math.sqrt(n), 1) },
        },
        fuente: inc.exactitud?.fuente, medicion: medicionNivel },
      { id: 'sesgo', rotulo: ROTULO_ENTRADA.sesgo, valor: 0, unidad: 'm',
        u: inc.u_sesgo, tipo: 'B',
        origen: { clave: PLANTILLAS_MODELO.origen_sesgo_en_el_vaso },
        fuente: inc.exactitud?.fuente },
    ],
    advertencias,
  });
}

/**
 * Superficie del predio a partir de los mojones dibujados a mano.
 *
 * La incertidumbre de un polígono por la de sus vértices sale de aplicar la
 * ecuación (10) a la fórmula del cordón de zapato. Con A = ½|Σ(xᵢ·yᵢ₊₁ −
 * xᵢ₊₁·yᵢ)| las derivadas son ∂A/∂xᵢ = ½(yᵢ₊₁ − yᵢ₋₁) y ∂A/∂yᵢ = ½(xᵢ₋₁ −
 * xᵢ₊₁), así que con vértices independientes de incertidumbre σ en cada eje:
 *
 *     u²(A) = (σ²/4) · Σ |Pᵢ₊₁ − Pᵢ₋₁|²
 *
 * Cada vértice pesa según la distancia entre sus DOS vecinos, lo cual tiene
 * sentido geométrico: un mojón en un tramo recto casi no mueve la superficie, y
 * uno en una punta la mueve mucho. Para un cuadrado de lado L sale u(A) = σ·L·√2
 * exacto, que es el caso con el que se testea.
 *
 * `sigma_m` lo pone quien dibuja: es cuánto puede estar corrido cada mojón. No
 * hay un valor publicado para «un clic sobre una imagen satelital», así que
 * acequia no lo asume: lo pide.
 */
export function declararSuperficie(params: {
  mojones: readonly Mojon[];
  sigma_vertice_m: number;
}): ModeloDeclarado | null {
  const { mojones, sigma_vertice_m } = params;
  if (mojones.length < 3 || !(sigma_vertice_m > 0)) return null;

  const m = calcularMetricas([...mojones]);
  if (!m) return null;

  // Vértices a metros locales, para que las derivadas sean en metros.
  const lat0 = mojones.reduce((a, p) => a + p.lat, 0) / mojones.length;
  const mPorGradoLng = 111_320 * Math.cos(lat0 * Math.PI / 180);
  const xs = mojones.map(p => p.lng * mPorGradoLng);
  const ys = mojones.map(p => p.lat * 111_320);

  const n = mojones.length;
  const peso = pesoDeVertices(xs, ys);   // √(Σ|Pᵢ₊₁ − Pᵢ₋₁|² / 4), en m

  return declarar({
    magnitud: MAGNITUD.superficie,
    unidad: 'm²',
    modelo: {
      clave: PLANTILLAS_MODELO.modelo_de_la_superficie,
      datos: { mojones: n, factor: formatearDecimales(peso, 0) },
    },
    fuente: FUENTE_GUM,
    // El modelo se expresa en una sola entrada: el corrimiento equivalente del
    // contorno, de valor nominal cero, cuya incertidumbre típica es σ. El
    // coeficiente de sensibilidad que devuelve la propagación numérica es
    // entonces el factor geométrico en m² por metro de corrimiento, que es
    // justamente lo que vale la pena leer.
    f: v => m.area_m2 + peso * (v.corrimiento ?? 0),
    entradas: [
      { id: 'corrimiento', rotulo: ROTULO_ENTRADA.corrimiento, valor: 0, unidad: 'm',
        u: sigma_vertice_m, tipo: 'B',
        origen: { clave: PLANTILLAS_MODELO.origen_del_clic },
        medicion: MEDICION.mojones_con_gps },
    ],
    advertencias: [
      { clave: PLANTILLAS_MODELO.mojon_pesa_por_sus_vecinos },
      { clave: PLANTILLAS_MODELO.sin_exactitud_del_clic },
    ],
  });
}

/**
 * El factor geométrico de la superficie: √(Σ|Pᵢ₊₁ − Pᵢ₋₁|² / 4), en metros.
 * Multiplicado por el corrimiento típico de un vértice da u(A) en m².
 * Para un cuadrado de lado L vale exactamente L·√2.
 */
function pesoDeVertices(xs: readonly number[], ys: readonly number[]): number {
  const n = xs.length;
  let suma = 0;
  for (let i = 0; i < n; i++) {
    const sig = (i + 1) % n, ant = (i - 1 + n) % n;
    const dx = xs[sig]! - xs[ant]!, dy = ys[sig]! - ys[ant]!;
    suma += dx * dx + dy * dy;
  }
  return Math.sqrt(suma / 4);
}

/**
 * La incertidumbre de la superficie, aparte, porque la fórmula cerrada sirve
 * sola: la usan el movimiento de suelo, la receptividad y cualquier cosa que
 * multiplique por hectáreas.
 */
export function uDeSuperficie(mojones: readonly Mojon[], sigma_vertice_m: number): number | null {
  if (mojones.length < 3 || !(sigma_vertice_m > 0)) return null;
  const lat0 = mojones.reduce((a, p) => a + p.lat, 0) / mojones.length;
  const mPorGradoLng = 111_320 * Math.cos(lat0 * Math.PI / 180);
  return pesoDeVertices(
    mojones.map(p => p.lng * mPorGradoLng),
    mojones.map(p => p.lat * 111_320),
  ) * sigma_vertice_m;
}

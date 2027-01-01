/**
 * Hidrología del predio — motor compartido (H0).
 *
 * Hasta acá la hidrología vivía encerrada en la pestaña Cuenca: el SCS-CN, la
 * tormenta de Gumbel y el grupo hidrológico se calculaban ahí y no salían. El
 * resto de las herramientas de diseño (swales, represa, erosión) pedían al
 * usuario que adivinara a mano un "coeficiente de escorrentía" y una "lluvia de
 * diseño" que la app YA sabe.
 *
 * Este módulo responde una sola pregunta, y la responde una sola vez:
 *
 *     Para este predio, ¿cuál es el CN compuesto, la tormenta de diseño
 *     y el coeficiente de escorrentía?
 *
 * derivándolo de `datosSuelo.grupo_hidro` (Saxton-Rawls sobre SoilGrids),
 * `datosCobertura` (ESA WorldCover) y `datosExtremos.tormenta` (Gumbel sobre
 * máximos anuales de P24h). No reimplementa nada: reusa COBERTURAS y
 * `escurrimientoSCS` de `cuenca.ts`.
 *
 * Lo único realmente nuevo es el CN COMPUESTO — mapear las clases WorldCover a
 * las coberturas de la tabla SCS y ponderarlas por área — y el objeto
 * `confianza`, que dice qué faltó, qué se asumió y cuánto hay que creerle al
 * número. Todo orientativo: diseño preliminar, no proyecto ejecutivo.
 */
import { formatearDecimales } from '@arteytierra/i18n/numeros';
import {
  CN_FLOJO, COBERTURAS, coefEscorrentiaAnual, ESCURRIMIENTO_FLOJO_MM,
  escurrimientoSCS, type GrupoHidro,
} from './cuenca';
import type { FuenteRelieve } from './grillaElevacion';
import { UMBRAL_MESETAS, type MuestreoDEM } from './elevacion/muestreo';
import type { Aviso } from './aviso';
import { CLASES_WC } from './cobertura';

// ─── Mapeo ESA WorldCover → coberturas SCS ────────────────────────────────────

interface MapeoWC {
  /** id en COBERTURAS (cuenca.ts) cuando el CN depende del grupo hidrológico */
  coberturaId: string | null;
  /** CN fijo, para superficies donde el suelo debajo no manda */
  cnFijo:      number | null;
  /** factor C de cobertura (USLE) — lo consume `erosion.ts` */
  usleC:       number;
}

/**
 * WorldCover no distingue estado de manejo (una pastura sobrepastoreada y una
 * en buen estado son la misma clase 30), así que se asume el estado NEUTRO —
 * "regular" — y se avisa. Asumir "bueno" subestimaría la escorrentía, que es el
 * error caro cuando el número se usa para dimensionar.
 */
const MAPEO_WC: Record<number, MapeoWC> = {
  10:  { coberturaId: 'monte_regular',   cnFijo: null, usleC: 0.004 },  // Bosque / arbolado
  20:  { coberturaId: 'matorral',        cnFijo: null, usleC: 0.014 },  // Arbustal
  30:  { coberturaId: 'pastura_regular', cnFijo: null, usleC: 0.040 },  // Pastizal
  40:  { coberturaId: 'cultivo_bueno',   cnFijo: null, usleC: 0.280 },  // Cultivo
  50:  { coberturaId: 'urbano',          cnFijo: null, usleC: 0.010 },  // Construido
  60:  { coberturaId: 'barbecho',        cnFijo: null, usleC: 1.000 },  // Suelo desnudo / ralo
  70:  { coberturaId: null,              cnFijo: 98,   usleC: 0.000 },  // Nieve / hielo
  80:  { coberturaId: null,              cnFijo: 100,  usleC: 0.000 },  // Agua (toda la lluvia es "escurrimiento")
  90:  { coberturaId: null,              cnFijo: 92,   usleC: 0.010 },  // Humedal herbáceo (saturado)
  95:  { coberturaId: 'monte_regular',   cnFijo: null, usleC: 0.003 },  // Manglar
  100: { coberturaId: 'matorral',        cnFijo: null, usleC: 0.020 },  // Musgo / liquen
};

/**
 * Coeficiente de escorrentía ANUAL de las clases que no tienen equivalente en la
 * tabla SCS, donde el grupo hidrológico del suelo no manda porque no hay suelo
 * que infiltre. Orientativos, del mismo orden que la tabla de `cuenca.ts`: un
 * espejo de agua devuelve casi toda la lluvia que recibe, la nieve la devuelve
 * junta en el deshielo, y un humedal la retiene buena parte del año.
 */
const COEF_ANUAL_FIJO: Record<number, number> = {
  70: 0.60,   // nieve / hielo
  80: 0.90,   // agua
  90: 0.45,   // humedal herbáceo
};

/** Cobertura neutra cuando no hay dato de WorldCover cargado. */
const COBERTURA_POR_DEFECTO = 'pastura_regular';
/** Grupo hidrológico neutro cuando no hay dato de suelo. */
const GRUPO_POR_DEFECTO: GrupoHidro = 'B';
/** Lluvia de diseño de último recurso, cuando no hay serie climática. */
const PRECIP_POR_DEFECTO = 50;
/** Período de retorno por defecto: el estándar para obras rurales de conservación. */
export const T_POR_DEFECTO = 10;

/** C de USLE de referencia (pastizal): con esto se compara la cobertura real. */
export const USLE_C_REF = 0.04;

/** Resolución nominal de cada fuente de relieve (m). `null` = no se sabe. */
const RESOLUCION_DEM: Record<FuenteRelieve, number | null> = {
  glo30: 30, srtm30: 30, terrarium: 30, usuario: null,
  usgs3dep: 10, ignfr: 5, ignes: 5, hrdemca: 2, ahnnl: 0.5, swisstopo: 2,
  ideuy: 2.5, gem15: 15,
};

/**
 * `pasoLeidoM` le gana a la tabla cuando viene: hay fuentes que publican varias
 * resoluciones del mismo lugar —swissALTI3D tiene el mismo km² en 0,5 m y en
 * 2 m— y cuál se leyó lo sabe la grilla, no el nombre de la fuente. Con la tabla
 * sola, un predio suízo leído a 0,5 m contaba sus celdas como si fueran de 2 m y
 * el aviso de «DEM grueso» saltaba cuatro veces antes de lo que corresponde.
 */
export function resolucionDem(
  fuente: FuenteRelieve | undefined, pasoLeidoM?: number | null,
): number | null {
  if (pasoLeidoM != null && Number.isFinite(pasoLeidoM) && pasoLeidoM > 0) return pasoLeidoM;
  return fuente ? RESOLUCION_DEM[fuente] ?? null : null;
}

// ─── Salud del cálculo ────────────────────────────────────────────────────────

export type NivelAviso = 'ok' | 'aviso' | 'alerta';

/**
 * Una observacion sobre el calculo: que falto, que se asumio y cuanto hay que
 * creerle al numero.
 *
 * **El titulo y el detalle son `Aviso`, no oraciones.** El motivo es el mismo
 * que llevo a `lib/aviso.ts` y vale el doble aca, porque estas oraciones son
 * las que mas numeros llevan adentro: «DEM de 30 m para una cuenca de 12,4 ha»
 * no tiene clave que buscar en el catalogo si se arma con los numeros puestos.
 * Cada motor declara sus plantillas en una tabla con nombre y devuelve la
 * plantilla mas los valores; la pantalla cierra la oracion con
 * `traducirAviso`.
 *
 * Y el **detalle es una lista**, no una oracion: estos parrafos se armaban
 * pegando pedazos con `+`, y hay pedazos que traen sus propios numeros
 * —`vaciadoEntreLosDos` en `saludCalculo.ts` tiene cinco redacciones— o que
 * los escribe otro modulo —la cautela de `sueloExpansivo.ts`, el mecanismo de
 * una ficha—. Un `rotulos` no sirve para eso: vuelve a pasar por el traductor
 * sin datos. Asi que cada oracion es un `Aviso` y el borde las une.
 *
 * El `id` **no** es la clave del catalogo y no alcanza para eso: es la
 * categoria del aviso, se repite a proposito entre herramientas
 * —`sin_suelo` sale igual en la cuenca y en la represa— y hay ids que
 * cubren dos redacciones distintas segun el nivel (`vaso_permeable`). Lo que
 * identifica la oracion es la clave de su plantilla.
 */
export interface AvisoCalculo {
  id:      string;
  nivel:   NivelAviso;
  titulo:  Aviso;
  detalle: readonly Aviso[];
}

/**
 * Datos de entrada que una herramienta puede declarar. Cada una declara SÓLO
 * los que realmente usa: la erosión no mira el clima y la represa no compone un
 * CN por cobertura, así que mostrarles esos casilleros tachados mentiría sobre
 * lo que entró al cálculo.
 */
export type FuenteDato = 'relieve' | 'suelo' | 'cobertura' | 'clima';

export interface Confianza {
  nivel:   'alta' | 'media' | 'baja';
  avisos:  AvisoCalculo[];
  fuentes: Partial<Record<FuenteDato, boolean>>;
}

/**
 * Nivel de confianza a partir de los avisos y de qué fuentes faltaron.
 *
 * La regla, que vale para las cuatro herramientas: una alerta o dos fuentes
 * faltantes bajan a `baja`; un aviso o una fuente faltante dejan `media`; sólo
 * queda `alta` cuando entró todo lo que se podía cargar y nada llamó la
 * atención. Los avisos de nivel `ok` son afirmaciones de alcance del método
 * —cosas que el usuario no puede arreglar cargando datos— y por eso no bajan
 * el nivel: informan cómo leer el número, no lo desacreditan.
 */
export function armarConfianza(
  avisos:  AvisoCalculo[],
  fuentes: Partial<Record<FuenteDato, boolean>>,
): Confianza {
  const faltan = Object.values(fuentes).filter(v => v === false).length;
  const nivel: Confianza['nivel'] =
    avisos.some(a => a.nivel === 'alerta') || faltan >= 2 ? 'baja' :
    avisos.some(a => a.nivel === 'aviso')  || faltan >= 1 ? 'media' : 'alta';
  return { nivel, avisos, fuentes };
}

// ─── Entrada y salida ─────────────────────────────────────────────────────────

export interface ContextoHidro {
  /** fuente del relieve, para juzgar si el DEM alcanza para el área */
  fuenteDem?:      FuenteRelieve | null;
  /** Paso del ráster realmente leído (m), si la fuente tiene más de uno. */
  pasoFuenteDemM?: number | null;
  area_ha?:        number | null;
  pendiente_pct?:  number | null;
  /** el área analizada se sale de la grilla cargada (subestima la cuenca) */
  fueraDeGrilla?:  boolean;
  /**
   * Qué se está midiendo, para redactar el aviso de DEM («DEM de 30 m para
   * una cuenca de 12,4 ha»).
   *
   * Era una cadena libre y cada herramienta escribía ahí su propio castellano,
   * que es texto de pantalla que ningún archivo declaraba. Ahora es una de
   * tres, y las tres viven en `OBJETO`.
   */
  objeto?:         ObjetoMedido;
  /** cómo llegó muestreado el relieve (ver `elevacion/muestreo.ts`) */
  relieve?:        RelieveMedido | null;
}

/**
 * Lo que hay que saber del relieve para juzgar si se le puede calcular flujo.
 *
 * Viaja junto y no como tres campos sueltos porque las cuatro herramientas que
 * dependen del D8 —cuenca, represa, erosión y swales— lo necesitan entero: el
 * número que delata (`mesetas`), la salvedad que evita el falso positivo en
 * terreno llano (`caida_por_nodo_m`) y la causa para poder nombrarla
 * (`muestreo`).
 */
export interface RelieveMedido {
  muestreo?:         MuestreoDEM | null;
  mesetas?:          number | null;
  caida_por_nodo_m?: number | null;
  /** Qué parte del predio tiene árboles, sólo si este relieve mide las copas. */
  arbolado_pct?:     number | null;
}

export interface EntradaHidro {
  suelo?:     { grupo: GrupoHidro; ksat_mm_h: number; capa_limitante: string } | null;
  /** composición de cobertura: valor WorldCover + % del predio */
  cobertura?: Array<{ wc: number; pct: number }> | null;
  tormenta?:  {
    recurrencias: Array<{ periodo_retorno: number; mm: number }>;
    anios: number;
    /**
     * Factor con el que la serie diaria fue escalada a un dato local, si lo
     * fue. La tormenta de Gumbel que viene en `recurrencias` NO lo tiene
     * aplicado y es correcto que no lo tenga —el escalado lineal corrige la
     * media y no la distribución—, pero el que dimensiona con ella necesita
     * saber que el pluviómetro del predio dice otra cosa que el reanálisis.
     * Ver `lib/climaCalibracionSerie.ts`.
     */
    factor_calibracion?: number | null;
  } | null;
  /** período de retorno elegido (años). Por defecto T10. */
  periodoRetorno?: number;
  contexto?:  ContextoHidro;
}

export interface HidrologiaPredio {
  /** curva número compuesta, ponderada por área */
  cn:              number;
  grupo:           GrupoHidro;
  grupoAsumido:    boolean;
  ksat_mm_h:       number | null;
  /** lluvia de diseño del evento (mm en 24 h) */
  precip_mm:       number;
  periodoRetorno:  number;
  precipAsumida:   boolean;
  /** escurrimiento directo del evento por SCS-CN (mm) */
  escurrimiento_mm: number;
  /** fracción de la lluvia que escurre EN ESTE EVENTO — deja de ser un slider a ojo */
  coef:            number;
  /**
   * Fracción MEDIA ANUAL de la lluvia que llega al fondo de la cuenca, ponderada
   * por la misma composición de cobertura que el CN.
   *
   * No es `coef`: aquél es de una tormenta de diseño (un evento saturante, T10 o
   * peor) y da bastante más alto. El que dimensiona un embalse es éste — cuánta
   * agua junta la cuenca a lo largo de un año normal—, y confundirlos llena la
   * represa en el papel varias veces de más.
   */
  coefAnual:       number;
  /** factor C de USLE ponderado por cobertura (para erosión) */
  usleC:           number;
  /**
   * Cobertura SCS dominante por área. La consume el ajuste de Kirpich en
   * `cuenca.ts`: el agua no tarda lo mismo en bajar por un pastizal que por
   * una superficie dura, y ese factor cambia el caudal pico.
   */
  coberturaId:     string;
  composicion:     Array<{ nombre: string; pct: number; cn: number }>;
  confianza:       Confianza;
}

// ─── Las oraciones ────────────────────────────────────────────────

/**
 * Lo que mide el aviso de DEM, y cómo se nombra adentro de la oración.
 *
 * Es una frase nominal entera con su artículo, no un pedazo: en portugués
 * «una cuenca» es «uma bacia» y el artículo cambia de género con el
 * sustantivo, así que partirlo dejaría al borde eligiendo artículos, que es
 * exactamente lo que el contrato del aviso no quiere.
 */
export type ObjetoMedido = 'predio' | 'cuenca' | 'espejo';

const OBJETO: Record<ObjetoMedido, string> = {
  predio: 'un predio', cuenca: 'una cuenca', espejo: 'un espejo de agua',
};

/**
 * Las oraciones de este motor, una por línea.
 *
 * `dem_escalonado` tiene dos detalles y no uno con prefijo variable: el
 * comienzo cambia según cómo llegó el relieve —una cota por nodo, o una
 * grilla pedida más fina que la fuente— y pegar un prefijo a un cuerpo común
 * deja dos fragmentos, que no se traducen.
 */
const AVISOS = {
  sinSuelo: 'Sin datos de suelo: asumí grupo hidrológico {grupo}',
  sinSueloDetalle: 'El grupo define cuánta lluvia infiltra. Cargá Suelo para que el CN y la infiltración salgan del perfil real del predio.',

  sinCobertura: 'Sin datos de cobertura: asumí pastura en estado regular',
  sinCoberturaDetalle: 'Cargá Cobertura para que el CN se componga con el bosque, pastizal y cultivo reales del predio en lugar de un valor único.',

  coberturaParcial: '{pct} % del predio con cobertura sin equivalencia SCS',
  coberturaParcialDetalle: 'Ese porcentaje quedó fuera del promedio ponderado. El CN sale del resto del predio.',

  coberturaNeutra: 'CN compuesto por cobertura satelital',
  coberturaNeutraDetalle: 'WorldCover no distingue el estado de manejo, así que pasturas y cultivos se toman en condición regular. Si tu manejo es mejor que eso, el CN real es más bajo (menos escorrentía).',

  sinClima: 'Sin tormenta de diseño: asumí {mm} mm',
  sinClimaDetalle: 'Es un número inventado, no el de tu lugar. Cargá Clima → Extremos para que la lluvia salga del ajuste de Gumbel sobre 30+ años de tu ubicación.',

  extrapolado: 'T{t} extrapolado desde {anios} años de serie',
  extrapoladoDetalle: 'Estás pidiendo una recurrencia más larga que la serie disponible. El valor sale de la cola de la distribución, no de un evento observado. Para dimensionar, T{t} con {anios} años es una extrapolación fuerte.',

  serieCorta: 'Serie climática corta ({anios} años)',
  serieCortaDetalle: 'Gumbel se banca series cortas pero pierde precisión en las recurrencias altas. Tomá el número como orden de magnitud.',

  sinCalibrar: 'La tormenta no está calibrada y el dato local llueve un {pct} % más',
  sinCalibrarDetalle: 'El total anual de esta serie se escaló a un pluviómetro, pero la tormenta de diseño sigue saliendo de la serie cruda: el escalado lineal corrige la media y no la distribución, así que multiplicar el cuantil de Gumbel por el mismo factor no tendría respaldo. El efecto práctico es que esta lluvia de diseño queda del lado corto. Mientras no haya una serie diaria de estación, subir un escalón el período de retorno es la forma barata de cubrirlo.',

  sinEscurrimiento: 'Con este CN y esta lluvia, el SCS da escurrimiento cero',
  sinEscurrimientoDetalle: 'CN {cn} sobre {mm} mm: toda la lluvia se va en abstracción inicial e infiltración. Es un resultado válido (suelo permeable y bien cubierto) pero no sirve para dimensionar: subí el período de retorno.',

  cnBajo: 'CN {cn}: debajo de {min} el método no corresponde',
  cnBajoDetalle: 'Lo dice su propio manual (USDA, TR-55, 1986): con un número de curva menor que {min}, el escurrimiento se calcula de otra manera. Es un suelo que traga casi toda la lluvia. Tomá el resultado como orden de magnitud y no dimensiones una obra sólo con él.',

  escurrePoco: 'Escurren {mm} mm: con tan poca agua el método es menos exacto',
  escurrePocoDetalle: 'Su propio manual (USDA, TR-55, 1986) avisa que pierde exactitud con menos de media pulgada de escurrimiento, {min} mm, y pide contrastarlo con otro cálculo. Tomá el resultado como orden de magnitud.',

  completo: 'Suelo, cobertura y clima cargados',
  completoDetalle: 'El CN, la tormenta y el coeficiente salen de datos del predio, no de supuestos.',

  escalonado: 'El relieve llegó escalonado: {pct} % de los nodos repite la cota de su vecino',
  escalonadoPorNodo: 'El servicio devolvió una cota por nodo en vez del ráster: cada valor es el píxel más cercano, sin interpolar. Sobre esas mesetas el modelo de flujo no encuentra por dónde baja el agua, así que todo lo que dependa de escorrentías —cuenca, represa, erosión, swales, keyline— puede salir vacío o muy por debajo de lo real. Volvé a cargar la topografía en unos minutos: el relieve se vuelve a pedir y, si el servicio responde, llega interpolado.',
  escalonadoRepetido: 'La grilla se pidió más fina que la fuente y los valores llegaron repetidos en vez de interpolados. Sobre esas mesetas el modelo de flujo no encuentra por dónde baja el agua, así que todo lo que dependa de escorrentías —cuenca, represa, erosión, swales, keyline— puede salir vacío o muy por debajo de lo real. Volvé a cargar la topografía en unos minutos: el relieve se vuelve a pedir y, si el servicio responde, llega interpolado.',

  relieveConArboles: '{pct} % del predio tiene árboles, y este relieve mide las copas',
  relieveConArbolesDetalle: 'El modelo global de 30 m es de superficie: donde hay árboles, la cota es la de la copa y no la del suelo. En el borde de un monte aparece un escalón que no existe, y desvía las curvas, la pendiente y el camino del agua. Lo comparamos con el modelo oficial de terreno de Uruguay en cuadros de 9 ha: con 10 % o más de árboles, la pendiente se equivocó entre dos y ocho veces más que en campo abierto. Donde la obra pase cerca de un monte, medila en el campo o cargá un relevamiento que vea el suelo (LiDAR o topografía). Uno hecho con fotos de dron también ve las copas.',

  demGrueso: 'DEM de {res} m para {objeto} de {area} ha',
  demGruesoDetalle: 'Entra en unas {celdas} celdas de lado: cada celda del modelo cubre {ha} ha. El resultado es orientativo — para replantear, cargá un DEM propio (dron o LiDAR) desde el menú Importar.',

  demJusto: 'DEM de {res} m: resolución justa para {area} ha',
  demJustoDetalle: 'Alcanza para ver la forma del terreno y decidir, no para cotas de obra.',

  pendienteAlta: 'Pendiente media {pct} %: fuera del rango de swales',
  pendienteAltaDetalle: 'Por encima de 15 % las zanjas a nivel se vuelven inestables y el talud aguas abajo falla. En esa pendiente corresponden terrazas, andenes o forestación, no swales.',

  pendienteBaja: 'Pendiente media {pct} %: terreno casi llano',
  pendienteBajaDetalle: 'Con tan poca pendiente el agua no se concentra: las curvas de nivel se separan muchísimo y el trazado pierde sentido. Revisá si el problema es de anegamiento (drenaje) y no de escorrentía.',

  fueraDeGrilla: 'La cuenca de aporte excede la grilla cargada',
  fueraDeGrillaDetalle: 'Parte del agua que llega viene de afuera del área calculada, así que el volumen está SUBESTIMADO. Ampliá la topografía más allá del límite del predio.',
} as const;

/** Para el guardia de textos y para el test de idioma de este motor. */
export const AVISOS_DECLARADOS: readonly string[] = Object.values(AVISOS);

// ─── Núcleo ───────────────────────────────────────────────────────────────────

const CN_POR_ID = new Map(COBERTURAS.map(c => [c.id, c]));

function cnDeClase(wc: number, grupo: GrupoHidro): { cn: number; usleC: number; coefAnual: number; coberturaId: string } | null {
  const m = MAPEO_WC[wc];
  if (!m) return null;
  const coefAnual = m.coberturaId
    ? coefEscorrentiaAnual(grupo, m.coberturaId)
    : (COEF_ANUAL_FIJO[wc] ?? coefEscorrentiaAnual(grupo, COBERTURA_POR_DEFECTO));
  if (m.cnFijo !== null) return { cn: m.cnFijo, usleC: m.usleC, coefAnual, coberturaId: m.coberturaId ?? COBERTURA_POR_DEFECTO };
  const cob = m.coberturaId ? CN_POR_ID.get(m.coberturaId) : undefined;
  if (!cob) return null;
  return { cn: cob.cn[grupo], usleC: m.usleC, coefAnual, coberturaId: cob.id };
}

/**
 * Todo lo hidrológico del predio en un solo objeto. Función pura: mismos datos,
 * mismo resultado. Nunca tira — si falta un dato asume el valor neutro, lo
 * declara en `confianza.avisos` y baja el nivel de confianza.
 */
export function hidrologiaPredio(entrada: EntradaHidro): HidrologiaPredio {
  const avisos: AvisoCalculo[] = [];

  // ── Grupo hidrológico ──
  const hayS = !!entrada.suelo;
  const grupo = entrada.suelo?.grupo ?? GRUPO_POR_DEFECTO;
  const ksat  = entrada.suelo?.ksat_mm_h ?? null;
  if (!hayS) {
    avisos.push({
      id: 'sin_suelo', nivel: 'aviso',
      titulo: { clave: AVISOS.sinSuelo, datos: { grupo: GRUPO_POR_DEFECTO } },
      detalle: [{ clave: AVISOS.sinSueloDetalle }],
    });
  }

  // ── CN compuesto ponderado por área ──
  const items = (entrada.cobertura ?? []).filter(c => c.pct > 0);
  const hayC = items.length > 0;
  const composicion: Array<{ nombre: string; pct: number; cn: number }> = [];
  let cn = 0, usleC = 0, coefAnual = 0, pctUsado = 0, pctSinMapa = 0;
  // Cobertura dominante por área: la usa el ajuste de Kirpich, no el CN.
  let coberturaId = COBERTURA_POR_DEFECTO, pctDominante = 0;

  if (hayC) {
    for (const it of items) {
      const v = cnDeClase(it.wc, grupo);
      if (!v) { pctSinMapa += it.pct; continue; }
      cn        += v.cn        * it.pct;
      usleC     += v.usleC     * it.pct;
      coefAnual += v.coefAnual * it.pct;
      pctUsado  += it.pct;
      if (it.pct > pctDominante) { pctDominante = it.pct; coberturaId = v.coberturaId; }
      composicion.push({ nombre: nombreWC(it.wc), pct: it.pct, cn: v.cn });
    }
  }

  if (pctUsado > 0) {
    cn        = cn        / pctUsado;
    usleC     = usleC     / pctUsado;
    coefAnual = coefAnual / pctUsado;
  } else {
    const cob = CN_POR_ID.get(COBERTURA_POR_DEFECTO)!;
    cn        = cob.cn[grupo];
    usleC     = USLE_C_REF;
    coefAnual = coefEscorrentiaAnual(grupo, COBERTURA_POR_DEFECTO);
    avisos.push({
      id: 'sin_cobertura', nivel: 'aviso',
      titulo: { clave: AVISOS.sinCobertura },
      detalle: [{ clave: AVISOS.sinCoberturaDetalle }],
    });
  }

  if (pctSinMapa > 5) {
    avisos.push({
      id: 'cobertura_parcial', nivel: 'aviso',
      titulo: { clave: AVISOS.coberturaParcial, datos: { pct: Math.round(pctSinMapa) } },
      detalle: [{ clave: AVISOS.coberturaParcialDetalle }],
    });
  } else if (hayC) {
    avisos.push({
      id: 'cobertura_neutra', nivel: 'ok',
      titulo: { clave: AVISOS.coberturaNeutra },
      detalle: [{ clave: AVISOS.coberturaNeutraDetalle }],
    });
  }

  cn = Math.round(Math.min(100, Math.max(30, cn)) * 10) / 10;

  // ── Tormenta de diseño ──
  const T = entrada.periodoRetorno ?? T_POR_DEFECTO;
  const recs = entrada.tormenta?.recurrencias ?? [];
  const hit = recs.find(r => r.periodo_retorno === T);
  const hayCl = !!hit && hit.mm > 0;
  const precip = hayCl ? hit.mm : PRECIP_POR_DEFECTO;

  if (!hayCl) {
    avisos.push({
      id: 'sin_clima', nivel: 'alerta',
      titulo: { clave: AVISOS.sinClima, datos: { mm: PRECIP_POR_DEFECTO } },
      detalle: [{ clave: AVISOS.sinClimaDetalle }],
    });
  } else {
    const anios = entrada.tormenta?.anios ?? 0;
    if (anios > 0 && T > anios) {
      avisos.push({
        id: 'T_extrapolado', nivel: 'alerta',
        titulo: { clave: AVISOS.extrapolado, datos: { t: T, anios } },
        detalle: [{ clave: AVISOS.extrapoladoDetalle, datos: { t: T, anios } }],
      });
    } else if (anios > 0 && anios < 20) {
      avisos.push({
        id: 'serie_corta', nivel: 'aviso',
        titulo: { clave: AVISOS.serieCorta, datos: { anios } },
        detalle: [{ clave: AVISOS.serieCortaDetalle }],
      });
    }
  }

  // La serie se calibró con un dato local y la tormenta no: es la decisión
  // correcta del método, pero cambia de qué lado queda el dimensionamiento y eso
  // no se puede dejar callado en el panel que dimensiona.
  const fc = entrada.tormenta?.factor_calibracion;
  if (hayCl && typeof fc === 'number' && Number.isFinite(fc) && fc > 1.05) {
    avisos.push({
      id: 'tormenta_sin_calibrar', nivel: 'aviso',
      titulo: { clave: AVISOS.sinCalibrar, datos: { pct: Math.round((fc - 1) * 100) } },
      detalle: [{ clave: AVISOS.sinCalibrarDetalle }],
    });
  }

  // ── Escurrimiento y coeficiente, por SCS-CN ──
  const Q = escurrimientoSCS(precip, cn);
  const coef = precip > 0 ? Math.min(1, Math.max(0, Q / precip)) : 0;

  if (Q <= 0.05) {
    avisos.push({
      id: 'sin_escurrimiento', nivel: 'alerta',
      titulo: { clave: AVISOS.sinEscurrimiento },
      detalle: [{ clave: AVISOS.sinEscurrimientoDetalle, datos: { cn, mm: precip } }],
    });
  }

  avisoMetodoSCS(cn, Q, avisos);

  // ── Avisos de contexto (DEM, pendiente, extensión) ──
  avisosDeContexto(entrada.contexto, avisos);

  // ── Nivel de confianza ──
  const confianza = armarConfianza(avisos, { suelo: hayS, cobertura: hayC, clima: hayCl });

  if (confianza.nivel === 'alta') {
    avisos.unshift({
      id: 'completo', nivel: 'ok',
      titulo: { clave: AVISOS.completo },
      detalle: [{ clave: AVISOS.completoDetalle }],
    });
  }

  return {
    cn, grupo, grupoAsumido: !hayS, ksat_mm_h: ksat,
    precip_mm: precip, periodoRetorno: T, precipAsumida: !hayCl,
    escurrimiento_mm: Math.round(Q * 10) / 10,
    coef: Math.round(coef * 100) / 100,
    coefAnual: Math.round(Math.min(0.9, Math.max(0.03, coefAnual)) * 100) / 100,
    usleC: Math.round(usleC * 1000) / 1000,
    coberturaId,
    composicion: composicion.sort((a, b) => b.pct - a.pct),
    confianza,
  };
}

/**
 * El número de curva usado donde su propio manual dice que no alcanza. Lo
 * comparten el predio (swales) y la cuenca de aporte (`saludCalculo.ts`).
 *
 * Con un CN menor que 40 sale aunque el escurrimiento dé cero, porque ese cero
 * es justamente lo que el manual pide calcular de otra manera. Con un CN mayor,
 * el cero ya tiene su propio aviso, que es más fuerte.
 */
export function avisoMetodoSCS(cn: number, escurrimiento_mm: number, avisos: AvisoCalculo[]): void {
  if (cn < CN_FLOJO) {
    avisos.push({
      id: 'scs_fuera_de_rango', nivel: 'aviso',
      titulo:  { clave: AVISOS.cnBajo, datos: { cn, min: CN_FLOJO } },
      detalle: [{ clave: AVISOS.cnBajoDetalle, datos: { min: CN_FLOJO } }],
    });
  } else if (escurrimiento_mm > 0.05 && escurrimiento_mm < ESCURRIMIENTO_FLOJO_MM) {
    avisos.push({
      id: 'scs_fuera_de_rango', nivel: 'aviso',
      titulo:  { clave: AVISOS.escurrePoco, datos: { mm: Math.round(escurrimiento_mm * 10) / 10 } },
      detalle: [{ clave: AVISOS.escurrePocoDetalle, datos: { min: ESCURRIMIENTO_FLOJO_MM } }],
    });
  }
}

/**
 * Con cuántos árboles el relieve de superficie deja de servir para el detalle.
 *
 * Medido el 31/12/2026 contra el modelo oficial de terreno de Uruguay, en cinco
 * zonas y cuadros de 300 m: la mediana del error de pendiente pasa de 0,69–1,46
 * puntos con menos de 2 % de árboles a 1,77–5,77 con 10 % o más, entre 2 y 8,4
 * veces. Las tablas están en
 * `_research/fuentes-suelo-clima/global/relieve-y-arboles.md`.
 *
 * El umbral es sobre el predio entero y la medición es por cuadro, así que con
 * el 10 % de árboles en un rincón el resto del terreno está bien. Por eso es un
 * aviso y no corrige ningún número.
 */
const ARBOLES_QUE_PESAN_PCT = 10;

export function avisoRelieveConArboles(arbolado_pct: number | null | undefined): AvisoCalculo | null {
  if (arbolado_pct == null || arbolado_pct < ARBOLES_QUE_PESAN_PCT) return null;
  return {
    id: 'relieve_con_arboles', nivel: 'aviso',
    titulo:  { clave: AVISOS.relieveConArboles, datos: { pct: Math.round(arbolado_pct) } },
    detalle: [{ clave: AVISOS.relieveConArbolesDetalle }],
  };
}

/**
 * Avisos que no dependen de la hidrología sino de si la GRILLA alcanza para lo
 * que se le está pidiendo. Es el patrón que InfoDrainage llama "health check":
 * el número siempre sale, lo que cambia es cuánto vale.
 */
export function avisosDeContexto(ctx: ContextoHidro | undefined, avisos: AvisoCalculo[]): void {
  if (!ctx) return;

  const obj  = OBJETO[ctx.objeto ?? 'predio'];

  // El relieve llegó sin interpolar. Va primero y va como alerta porque no
  // degrada el resultado: lo vacía. Sobre una meseta el D8 no encuentra vecino
  // más bajo, así que el agua no tiene por dónde bajar y las escorrentías, los
  // swales, el keyline y los sitios de represa salen en cero sin un solo
  // error. Medido en un predio de 417 ha: la acumulación máxima pasó de 2.238
  // a 4 y las cadenas de escurrimiento de 123 a ninguna.
  //
  // El umbral lleva la salvedad de la caída por nodo a propósito: un salar o
  // una planicie de inundación tienen vecinos con la misma cota y ahí el dato
  // está bien, aunque el D8 sufra igual.
  const mes = ctx.relieve?.mesetas ?? null;
  const caida = ctx.relieve?.caida_por_nodo_m ?? null;
  if (mes !== null && mes > UMBRAL_MESETAS && caida !== null && caida > 0.2) {
    const porNodo = ctx.relieve?.muestreo === 'por_nodo';
    avisos.push({
      id: 'dem_escalonado', nivel: 'alerta',
      titulo: { clave: AVISOS.escalonado, datos: { pct: Math.round(mes * 100) } },
      detalle: [{
        clave: porNodo ? AVISOS.escalonadoPorNodo : AVISOS.escalonadoRepetido,
      }],
    });
  }
  const conArboles = avisoRelieveConArboles(ctx.relieve?.arbolado_pct);
  if (conArboles) avisos.push(conArboles);

  const res  = resolucionDem(ctx.fuenteDem ?? undefined, ctx.pasoFuenteDemM);
  const area = ctx.area_ha ?? null;
  if (res !== null && area !== null && area > 0) {
    // Lado del área analizada si fuera cuadrada, en celdas de DEM.
    const ladoM = Math.sqrt(area * 10_000);
    const celdas = ladoM / res;
    if (celdas < 12) {
      avisos.push({
        id: 'dem_grueso', nivel: 'alerta',
        titulo: {
          clave: AVISOS.demGrueso,
          datos: { res, area: formatearDecimales(area, 1) },
          rotulos: { objeto: obj },
        },
        detalle: [{
          clave: AVISOS.demGruesoDetalle,
          datos: {
            celdas: Math.round(celdas),
            ha: Math.round(res * res / 100) / 100,
          },
        }],
      });
    } else if (celdas < 30) {
      avisos.push({
        id: 'dem_justo', nivel: 'aviso',
        titulo: { clave: AVISOS.demJusto, datos: { res, area: formatearDecimales(area, 1) } },
        detalle: [{ clave: AVISOS.demJustoDetalle }],
      });
    }
  }

  const p = ctx.pendiente_pct ?? null;
  if (p !== null) {
    if (p > 15) {
      avisos.push({
        id: 'pendiente_alta', nivel: 'alerta',
        titulo: { clave: AVISOS.pendienteAlta, datos: { pct: formatearDecimales(p, 1) } },
        detalle: [{ clave: AVISOS.pendienteAltaDetalle }],
      });
    } else if (p < 1) {
      avisos.push({
        id: 'pendiente_baja', nivel: 'aviso',
        titulo: { clave: AVISOS.pendienteBaja, datos: { pct: formatearDecimales(p, 1) } },
        detalle: [{ clave: AVISOS.pendienteBajaDetalle }],
      });
    }
  }

  if (ctx.fueraDeGrilla) {
    avisos.push({
      id: 'fuera_grilla', nivel: 'alerta',
      titulo: { clave: AVISOS.fueraDeGrilla },
      detalle: [{ clave: AVISOS.fueraDeGrillaDetalle }],
    });
  }
}

/**
 * El nombre de pantalla de una clase de WorldCover.
 *
 * Sale de `CLASES_WC`, que es **la** tabla de la clasificación. Hasta la 2d-31
 * este módulo tenía su propia copia a mano de las once clases, con tres
 * nombres más cortos —«Construido», «Suelo desnudo», «Humedal»—, y así la
 * misma clase salía escrita de dos maneras según por dónde hubiera pasado el
 * dato: la línea del CN ponderado decía «Construido» y la de lo que no es
 * tierra de pastoreo «Construido / urbano», para la misma clase y en la misma
 * app. El catálogo de idiomas pagaba catorce entradas por once clases, y cada
 * idioma nuevo pagaba lo mismo.
 *
 * Los tres consumidores —`CuencaPanel`, `SwalesPanel` y la nota de
 * `CutFillPanel`— lo traducen en el borde con `t()`.
 */
function nombreWC(wc: number): string {
  return CLASES_WC[wc]?.nombre ?? `Clase ${wc}`;
}

/** Períodos de retorno ofrecidos en la UI (los que calcula `climaExtremos`). */
export const PERIODOS_RETORNO = [2, 5, 10, 25, 50, 100] as const;

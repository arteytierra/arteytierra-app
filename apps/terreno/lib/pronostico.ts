/**
 * Lo que viene: el pronóstico, y qué amerita ir a ver.
 *
 * La tercera etapa del plan de acequia. Las dos anteriores miran para atrás
 * —el prediagnóstico, con 35 años de climatología; la bitácora, con lo que
 * alguien ya fue a ver— y ésta es la única que mira para adelante. Cierra el
 * circuito con la bitácora: la app avisa, la persona va, saca la foto.
 *
 * ## Qué hace y qué no
 *
 * **No es un widget del tiempo.** Que mañana llueva 12 mm no le importa a nadie
 * acá. Lo que este módulo decide es otra cosa: si lo que viene amerita ir al
 * predio. Y eso no se puede decidir con un número fijo, porque **no hay lluvia
 * fuerte en abstracto**: 40 mm en un día son un martes cualquiera en Misiones y
 * un evento de varios años en Mendoza. El umbral tiene que salir del lugar.
 *
 * Sale de donde ya estaba: `climaExtremos.ts` ajusta una Gumbel sobre los
 * máximos anuales de lluvia diaria del propio punto y publica las recurrencias
 * (T = 2, 5, 10, 25, 50, 100 años) como tormenta de diseño. Acá se invierte esa
 * misma curva: dada la lluvia pronosticada, con qué frecuencia vuelve **en ese
 * punto**. El número que sale en pantalla no es un umbral inventado, es el
 * período de retorno del mismo ajuste que dimensiona los vertederos.
 *
 * ## La comparación, dicha con honestidad
 *
 * La climatología es ERA5 (reanálisis, ~10 km) y el pronóstico es el modelo
 * global de MET Norway: **dos modelos distintos**. Las dos magnitudes son
 * lluvia diaria de área y son del mismo tipo, así que la comparación tiene
 * sentido; lo que no se puede decir es que el pronóstico «sea» una tormenta de
 * tal período de retorno. Lo que se dice es: una lluvia diaria de ese tamaño,
 * en este punto, vuelve cada tantos años según la serie. Es una afirmación
 * sobre la climatología del lugar, no sobre la habilidad del pronóstico.
 *
 * Fuera del rango del ajuste no se extrapola: arriba de T = 100 la oración deja
 * de dar el número y dice que es más grande que la de 100 años.
 *
 * ## Los dos modos de falla propios
 *
 * **Uno: la lluvia se cuenta dos veces.** Cada paso de la respuesta trae
 * `next_1_hours`, `next_6_hours` y `next_12_hours`, y **se solapan**. Sumar
 * todas las ventanas de un día da hasta el triple, y no se estrella: sale
 * impreso y alguien sale a tapar una zanja por una tormenta que no existe. Por
 * eso `agruparPorDia` elige **una sola ventana por paso**, la que llega hasta
 * el paso siguiente, y marca el día como incompleto si queda un hueco.
 *
 * **Dos: el día no es el mismo en todos lados.** La respuesta viene en UTC y no
 * trae zona horaria. El día local se arma con el desfase por longitud, que es
 * el día solar; donde el huso civil está corrido —China entera, España— una
 * lluvia de madrugada puede caer del otro lado de la medianoche. Es un error de
 * horas en el borde de un día, no en el total, y está dicho acá porque un día
 * equivocado es una persona que va al campo el día que no era.
 *
 * ## Dónde está la fuente
 *
 * `_research/fuentes-suelo-clima/global/met-norway-pronostico.md`: qué entrega,
 * la licencia (NLOD 2.0 y CC BY 4.0, uso comercial permitido con atribución) y
 * las nueve reglas del TOS con el lugar del código que cumple cada una. La
 * atribución es obligatoria y se imprime; no es decorativa.
 */
import type { ClaseDeLluvia } from '@arteytierra/config/avisos-lluvia';
import type { Aviso } from './aviso';
import type { Extremos, TormentaDiseno } from './climaExtremos';
import type { CategoriaBitacora } from './bitacora';

export const FUENTE_PRONOSTICO =
  'MET Norway, Locationforecast 2.0 (modelo global, 9 días)';

/**
 * Lo que hay que decir para poder usar el dato. Va entero, en la pantalla y en
 * el correo, y no es cortesía: la licencia pide nombrar a quien lo hizo,
 * enlazarla y avisar que se cambió algo; el servicio pide además dejar claro que
 * lo calculado encima no es de ellos. Acá se suman los milímetros por día y se
 * los compara con otra serie, que es exactamente ese caso.
 */
export const ATRIBUCION_PRONOSTICO =
  'Basado en datos del Instituto Meteorológico de Noruega (MET Norway)';

export const LICENCIA_PRONOSTICO = {
  nombre: 'CC BY 4.0',
  url: 'https://creativecommons.org/licenses/by/4.0/',
} as const;

export const DERIVADO_PRONOSTICO =
  'Los totales por día y los avisos los calcula acequia: MET Norway no responde por ellos.';

/** Lo mismo de corrido, para el correo, que sale sólo en castellano. */
export const ATRIBUCION_DEL_CORREO =
  `${ATRIBUCION_PRONOSTICO}, con licencia ${LICENCIA_PRONOSTICO.nombre} (${LICENCIA_PRONOSTICO.url}). ${DERIVADO_PRONOSTICO}`;

export const URL_PRONOSTICO = 'https://api.met.no/weatherapi/locationforecast/2.0/documentation';

/**
 * La bandera, que falla cerrada. La llama la ruta, nunca el navegador.
 *
 * Es `=== 'true'` y no `!== 'false'` por lo mismo que la del asistente: la
 * variable ausente tiene que dejar esto callado. Y acá hay un motivo propio —
 * los términos de MET Norway son un acuerdo legal que tiene que aceptar una
 * persona, no el código que lo cumple—, así que la bandera es además la forma
 * de que el pronóstico no salga a la red antes de que alguien los lea.
 */
export function pronosticoHabilitado(): boolean {
  return process.env.PRONOSTICO_ENABLED === 'true';
}

/**
 * Cuánto se guarda una respuesta antes de volver a pedirla.
 *
 * Tres horas no es una elección de rendimiento: es lo que la documentación del
 * producto pide para no repetir un pedido idéntico fuera de la región nórdica,
 * y manda sobre el `Expires` de la respuesta, que llega bastante antes.
 */
export const TTL_PRONOSTICO_S = 3 * 60 * 60;

/**
 * Hasta qué resolución temporal se anima a emitir un aviso.
 *
 * Los pasos vienen cada hora los primeros dos días y medio, cada 6 horas
 * después y cada 12 al final. Con 12 horas la temperatura del amanecer —que es
 * cuando hiela— puede no estar en la serie, y una mínima que no se midió no es
 * una mínima: es un hueco. Con 6 los pasos caen a ambos lados del amanecer.
 */
export const PASO_MAXIMO_AVISO_H = 6;

/** Desde qué período de retorno una lluvia amerita ir a ver. Ver el encabezado. */
export const RETORNO_MINIMO_ANIOS = 2;

/** Desde dónde el aviso cambia de tono: la lluvia que dimensiona obras. */
export const RETORNO_FUERTE_ANIOS = 10;

/** El tope del ajuste. Más allá no se extrapola, se dice que es más grande. */
export const RETORNO_TOPE_ANIOS = 100;

/** El mismo cero con el que `climaExtremos` cuenta los días de helada. */
export const UMBRAL_HELADA_C = 0;

// ─── Lo que llega de MET Norway ───────────────────────────────────────────────

/** Una ventana de acumulación del JSON de Locationforecast. */
interface VentanaMet {
  details?: { precipitation_amount?: number };
}

export interface PasoMet {
  time: string;
  data?: {
    instant?: { details?: { air_temperature?: number; wind_speed?: number } };
    next_1_hours?:  VentanaMet;
    next_6_hours?:  VentanaMet;
    next_12_hours?: VentanaMet;
  };
}

// ─── Lo que esta app usa ──────────────────────────────────────────────────────

export interface DiaPronosticado {
  /** `YYYY-MM-DD` del día local solar. Ver el encabezado. */
  fecha:          string;
  lluvia_mm:      number;
  tmin_c:         number | null;
  tmax_c:         number | null;
  viento_max_ms:  number | null;
  /** El salto más grande entre pasos de este día, en horas. */
  paso_max_h:     number;
  /** Quedó un tramo del día sin ninguna ventana de lluvia que lo cubra. */
  incompleto:     boolean;
}

export interface Pronostico {
  fuente:       string;
  atribucion:   string;
  url_fuente:   string;
  /** Cuándo corrió el modelo (`properties.meta.updated_at`). Va en pantalla. */
  corrido_utc:  string;
  dias:         DiaPronosticado[];
}

/**
 * Lo que el motor necesita saber del lugar, y nada más.
 *
 * Es un `Pick` de `Extremos` y no el objeto entero porque de los treinta y
 * pico de números que trae la climatología acá se usan dos: la curva de Gumbel
 * de la tormenta de diseño y el umbral con el que ese mismo módulo cuenta los
 * días de helada. Pedir el objeto entero ataría este motor a los cambios de
 * forma del otro, y haría que un test tuviera que inventar treinta números
 * para probar uno.
 */
export type ClimatologiaDelPunto = Pick<Extremos, 'heladas' | 'tormenta'>;

export type ClaseAviso = ClaseDeLluvia | 'helada';

export interface AvisoDePronostico {
  clase:      ClaseAviso;
  /** El día al que corresponde, `YYYY-MM-DD`. La oración no lo nombra. */
  fecha:      string;
  /** Qué va a pasar. */
  aviso:      Aviso;
  /** Qué conviene ir a ver, dicho en condicional: el motor no sabe qué hay. */
  mirar:      Aviso;
  /** Con qué categoría se anota en la bitácora lo que se vea. */
  categoria:  CategoriaBitacora;
}

export type AvisoDeLluvia = AvisoDePronostico & { clase: ClaseDeLluvia };

/**
 * Las oraciones, una por línea y declaradas en una tabla con nombre.
 *
 * El test recorre todas las ramas y exige que las declaradas y las alcanzables
 * sean el mismo conjunto, y que cada aviso traiga valor para cada marca.
 */
export const PLANTILLAS_PRONOSTICO = {
  lluvia:
    'Se pronostican {mm} mm de lluvia en el día. Una lluvia diaria así vuelve acá cada {retorno} años.',
  lluvia_fuerte:
    'Se pronostican {mm} mm de lluvia en el día: una lluvia que en este punto vuelve cada {retorno} años.',
  lluvia_extrema:
    'Se pronostican {mm} mm de lluvia en el día, más que la lluvia diaria que en este punto vuelve cada 100 años.',
  helada:
    'La mínima baja a {tmin} °C.',
} as const;

export const PLANTILLAS_MIRAR = {
  lluvia:
    'Es el día de ir a ver la obra trabajando: por dónde entra el agua, si el vertedero descarga, hasta dónde sube la represa. Miralo desde un lugar alto: no cruces agua que corre ni te pares aguas abajo de un muro. Si hay movimiento de tierra abierto, conviene taparlo antes.',
  helada:
    'Mirá la plantación nueva y dónde se queda el aire frío. Lo que veas, anotalo.',
} as const;

// ─── El día local ─────────────────────────────────────────────────────────────

/**
 * El desfase horario del punto, por longitud y a la hora entera.
 *
 * No es el huso civil: es el día solar. La respuesta de MET no trae zona
 * horaria y resolverla de verdad pide una base de husos que esta app no tiene.
 * El error máximo es de un par de horas en el borde de un día. Ver el
 * encabezado.
 */
export function desfasePorLongitud(lonDeg: number): number {
  return Math.round(lonDeg / 15);
}

/** `YYYY-MM-DD` del día local que contiene ese instante UTC. */
export function diaLocal(iso: string, desfaseH: number): string {
  const t = new Date(iso).getTime() + desfaseH * 3_600_000;
  return new Date(t).toISOString().slice(0, 10);
}

/**
 * Qué ventana de lluvia usar en este paso: la que llega hasta el paso
 * siguiente.
 *
 * Es el arreglo del primer modo de falla. Si el próximo paso está a una hora,
 * `next_1_hours` cubre justo; si está a seis, hace falta `next_6_hours`, y
 * tomar la de una hora perdería cinco. Cuando la ventana que haría falta no
 * vino, se usa la más larga disponible que no pase del paso siguiente y lo que
 * queda es un hueco declarado.
 *
 * @returns los mm de la ventana elegida y cuántas horas cubre.
 */
function ventanaDeLluvia(
  paso: PasoMet,
  horasHastaElProximo: number,
): { mm: number; horas: number } {
  const d = paso.data;
  const opciones: Array<{ horas: number; v?: VentanaMet }> = [
    { horas: 12, v: d?.next_12_hours },
    { horas: 6,  v: d?.next_6_hours  },
    { horas: 1,  v: d?.next_1_hours  },
  ];
  for (const o of opciones) {
    const mm = o.v?.details?.precipitation_amount;
    if (typeof mm === 'number' && o.horas <= horasHastaElProximo) {
      return { mm, horas: o.horas };
    }
  }
  return { mm: 0, horas: 0 };
}

/**
 * Los pasos de MET, convertidos en días locales.
 *
 * Recorre en orden cronológico y cuenta cada paso una sola vez: la lluvia se
 * acumula en el día donde **empieza** la ventana elegida, que es donde empieza
 * a llover. Una ventana de 12 horas que cruza la medianoche carga todo en el
 * día de arranque; partirla por proporción sería inventar la distribución
 * horaria de una lluvia que el modelo no dio por hora.
 */
export function agruparPorDia(pasos: readonly PasoMet[], lonDeg: number): DiaPronosticado[] {
  const desfase = desfasePorLongitud(lonDeg);
  const orden = [...pasos].sort((a, b) => a.time.localeCompare(b.time));

  const porDia = new Map<string, {
    lluvia: number; tmin: number | null; tmax: number | null;
    viento: number | null; paso: number; hueco: boolean;
  }>();

  for (let i = 0; i < orden.length; i++) {
    const paso = orden[i];
    if (!paso) continue;
    const dia = diaLocal(paso.time, desfase);
    const acc = porDia.get(dia) ?? {
      lluvia: 0, tmin: null, tmax: null, viento: null, paso: 0, hueco: false,
    };

    const prox = orden[i + 1];
    if (prox) {
      const horas = (new Date(prox.time).getTime() - new Date(paso.time).getTime()) / 3_600_000;
      if (horas > acc.paso) acc.paso = horas;
      const { mm, horas: cubiertas } = ventanaDeLluvia(paso, horas);
      acc.lluvia += mm;
      if (cubiertas < horas) acc.hueco = true;
    } else {
      // El ultimo paso de la serie no tiene con que medir su propia ventana:
      // el dia que lo contiene queda incompleto y no emite avisos.
      acc.hueco = true;
    }

    const t = paso.data?.instant?.details?.air_temperature;
    if (typeof t === 'number') {
      acc.tmin = acc.tmin === null ? t : Math.min(acc.tmin, t);
      acc.tmax = acc.tmax === null ? t : Math.max(acc.tmax, t);
    }
    const v = paso.data?.instant?.details?.wind_speed;
    if (typeof v === 'number') acc.viento = acc.viento === null ? v : Math.max(acc.viento, v);

    porDia.set(dia, acc);
  }

  return [...porDia.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([fecha, a]) => ({
      fecha,
      lluvia_mm:     Math.round(a.lluvia * 10) / 10,
      tmin_c:        a.tmin === null ? null : Math.round(a.tmin * 10) / 10,
      tmax_c:        a.tmax === null ? null : Math.round(a.tmax * 10) / 10,
      viento_max_ms: a.viento === null ? null : Math.round(a.viento * 10) / 10,
      paso_max_h:    a.paso,
      incompleto:    a.hueco,
    }));
}

// ─── El período de retorno del propio punto ───────────────────────────────────

/** La variable reducida de Gumbel para un período de retorno T, en años. */
function reducidaGumbel(T: number): number {
  return -Math.log(-Math.log(1 - 1 / T));
}

/**
 * Los parámetros de la Gumbel que `climaExtremos` ya ajustó, recuperados de
 * sus recurrencias publicadas.
 *
 * Se podría haber exportado `mu` y `beta` desde el ajuste, y sería más
 * directo; no se hizo porque cambiarían la forma del payload de
 * `/api/clima-diario`, que está cacheado 90 días por punto, y una clave nueva
 * tiraría a la basura la climatología de todos los predios ya analizados para
 * ganar dos números que se recuperan exactamente de dos puntos de la curva.
 *
 * Se toman los extremos publicados (T = 2 y T = 100) para que el redondeo a
 * 0,1 mm de las recurrencias pese lo menos posible sobre la pendiente.
 */
export function parametrosGumbel(
  t: Pick<TormentaDiseno, 'recurrencias'>,
): { mu: number; beta: number } | null {
  const bajo = t.recurrencias.find(r => r.periodo_retorno === 2);
  const alto = t.recurrencias.find(r => r.periodo_retorno === RETORNO_TOPE_ANIOS);
  if (!bajo || !alto) return null;

  const yBajo = reducidaGumbel(2);
  const yAlto = reducidaGumbel(RETORNO_TOPE_ANIOS);
  const beta = (alto.mm - bajo.mm) / (yAlto - yBajo);
  if (!(beta > 0)) return null;

  return { mu: bajo.mm - beta * yBajo, beta };
}

/**
 * Cada cuántos años vuelve, en este punto, una lluvia diaria de `mm`.
 *
 * Invierte la Gumbel del ajuste. Devuelve `null` cuando la serie no alcanza
 * para el ajuste, y acota el resultado al tope: arriba de 100 años el ajuste
 * sobre 35 máximos anuales ya no dice nada que se pueda sostener.
 *
 * **Sin redondear**, y eso importa. Redondear acá movía el umbral: una lluvia
 * de 1,6 años de recurrencia pasaba a decir «cada 2 años» y con eso cruzaba el
 * mínimo para avisar. El número se redondea donde se escribe la oración, que
 * es donde el redondeo es una decisión de presentación y no de criterio.
 *
 * @returns años, entre 1 y `RETORNO_TOPE_ANIOS`, o `null`.
 */
export function periodoDeRetorno(
  mm: number,
  t: Pick<TormentaDiseno, 'recurrencias'>,
): number | null {
  const p = parametrosGumbel(t);
  if (!p) return null;
  const y = (mm - p.mu) / p.beta;
  const T = 1 / (1 - Math.exp(-Math.exp(-y)));
  if (!Number.isFinite(T) || T < 1) return 1;
  return Math.min(RETORNO_TOPE_ANIOS, T);
}

// ─── La decisión ──────────────────────────────────────────────────────────────

/** Con un hueco, o con pasos muy largos, lo que falta del día puede ser justo lo grande. */
const diaCompleto = (d: DiaPronosticado): boolean =>
  !d.incompleto && d.paso_max_h <= PASO_MAXIMO_AVISO_H;

/**
 * El aviso de lluvia de un día, o `null` si esa lluvia no es grande **acá**.
 *
 * Está aparte de `evaluarPronostico` porque la tarea que manda los correos sólo
 * tiene la curva de lluvia del punto, no la climatología entera. Es la misma
 * decisión en los dos lados: si hubiera dos, el correo y la pantalla podrían
 * decir cosas distintas de la misma tormenta.
 */
export function avisoDeLluvia(
  d: DiaPronosticado, tormenta: Pick<TormentaDiseno, 'recurrencias'>,
): AvisoDeLluvia | null {
  if (!diaCompleto(d) || d.lluvia_mm <= 0) return null;
  const T = periodoDeRetorno(d.lluvia_mm, tormenta);
  if (T === null || T < RETORNO_MINIMO_ANIOS) return null;

  const extrema = T >= RETORNO_TOPE_ANIOS;
  const clase = extrema
    ? 'lluvia_extrema'
    : T >= RETORNO_FUERTE_ANIOS ? 'lluvia_fuerte' : 'lluvia';
  return {
    clase,
    fecha: d.fecha,
    aviso: {
      clave: PLANTILLAS_PRONOSTICO[clase],
      datos: extrema ? { mm: d.lluvia_mm } : { mm: d.lluvia_mm, retorno: Math.round(T) },
    },
    mirar:     { clave: PLANTILLAS_MIRAR.lluvia },
    categoria: 'obra',
  };
}

/**
 * Qué amerita ir a ver, de todo lo que viene.
 *
 * Sin `extremos` no hay climatología del punto y entonces no hay forma de saber
 * si una lluvia es fuerte **acá**: se avisan solo las heladas, que no necesitan
 * serie —una mínima bajo cero es una helada en cualquier lado— y la pantalla
 * dice por qué el resto no está. Es la regla de degradar avisando: antes que
 * comparar contra un promedio regional, no comparar.
 *
 * Un día incompleto no avisa nada, ni siquiera una helada: si falta una ventana
 * de lluvia o es el último de la serie, tampoco se puede afirmar que la mínima
 * del día sea la mínima.
 */
export function evaluarPronostico(
  dias: readonly DiaPronosticado[],
  extremos: ClimatologiaDelPunto | null,
): AvisoDePronostico[] {
  const avisos: AvisoDePronostico[] = [];
  const umbralHelada = extremos?.heladas.umbral_c ?? UMBRAL_HELADA_C;

  for (const d of dias) {
    if (!diaCompleto(d)) continue;

    const lluvia = extremos && avisoDeLluvia(d, extremos.tormenta);
    if (lluvia) avisos.push(lluvia);

    if (d.tmin_c !== null && d.tmin_c <= umbralHelada) {
      avisos.push({
        clase: 'helada',
        fecha: d.fecha,
        aviso: {
          clave: PLANTILLAS_PRONOSTICO.helada,
          datos: { tmin: d.tmin_c },
        },
        mirar:     { clave: PLANTILLAS_MIRAR.helada },
        categoria: 'vegetacion',
      });
    }
  }

  return avisos;
}

// ─── Desde el cliente ─────────────────────────────────────────────────────────

/**
 * Trae el pronóstico del punto.
 *
 * Le pega a la ruta propia y nunca a MET: los términos piden un proxy con
 * identificación y caché, y además un navegador no puede mandar el
 * `User-Agent` que exigen.
 *
 * Devuelve `null` cuando la ruta contesta 404, que es lo que hace con la
 * bandera apagada: no es una falla, es que todavía no está, y la pantalla no
 * tiene que dibujar nada.
 *
 * @param altitudM Altura del terreno en metros enteros. Opcional y conviene:
 *   sin ella MET corrige la temperatura con su propia topografía, que es
 *   gruesa y en sierra puede errar varios grados — justo donde importa la
 *   helada.
 */
export async function obtenerPronostico(
  lat: number,
  lng: number,
  altitudM?: number | null,
): Promise<Pronostico | null> {
  const alt = typeof altitudM === 'number' && Number.isFinite(altitudM)
    ? `&altitud=${Math.round(altitudM)}`
    : '';
  const res = await fetch(`/api/pronostico?lat=${lat}&lng=${lng}${alt}`, {
    signal: AbortSignal.timeout(20_000),
  });
  if (res.status === 404) return null;
  if (!res.ok) {
    const txt = await res.text().catch(() => res.statusText);
    let msg = txt;
    try { msg = (JSON.parse(txt) as { error?: string }).error ?? txt; } catch { /* texto plano */ }
    throw new Error(msg.slice(0, 160));
  }
  return await res.json() as Pronostico;
}

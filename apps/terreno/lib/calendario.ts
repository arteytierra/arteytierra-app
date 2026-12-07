/**
 * Calendario agroclimático: ventanas de siembra, GDD y balance por cultivo.
 * Calculado 100% desde datos de NASA POWER (DatosClima).
 * Sin APIs adicionales — completamente offline una vez cargado el clima.
 */
import type { Aviso } from './aviso';
import type { DatosClima, MesDato } from './clima';
import { MESES } from './clima';
import type { BiomaFicha, SinCultivos } from './biomaTipos';
import {
  USO_SIN_NOMBRE, bloqueEcorregion, resolverEspecies, type BloqueEcorregion,
} from './especies';
import { calcularHorasFrio, type HorasFrio } from './horasFrio';

export {
  calcularFotoperiodo, horasLuz, LUZ_MINIMA_H, LUZ_NULA_H,
  type Fotoperiodo,
} from './fotoperiodo';
import { calcularFotoperiodo, LUZ_MINIMA_H, LUZ_NULA_H, type Fotoperiodo } from './fotoperiodo';

// El cálculo vive en `horasFrio.ts` para que `especies.ts` pueda usarlo sin
// import circular, pero se sigue leyendo desde acá porque es parte del
// calendario del predio.
export {
  calcularHorasFrio, UMBRAL_FRIO_C, LABEL_BANDA_FRIO,
  type HorasFrio, type BandaFrio,
} from './horasFrio';

const DAYS_IN_MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31] as const;

/**
 * Lo que el calendario tiene que decir cuando la lista de cultivos no es la de
 * la ecorregión. Una oración por línea, y el motor devuelve cuáles y con qué
 * valores: ver `lib/aviso.ts`.
 *
 * El aviso es un **párrafo de dos oraciones enteras** y no una oración partida:
 * primero por qué se cayó a la genérica, que depende de lo que declare la
 * ficha, y después qué es la genérica, que es siempre lo mismo. Las dos se
 * pueden traducir solas, que es la condición para unirlas con
 * `UNION_DE_ORACIONES`.
 *
 * `{uso}` y `{detalle}` los escribe la ficha del ecosistema y viajan como
 * rótulos, que es lo que corresponde; todavía salen en castellano porque la
 * prosa de las fichas es la fase 4.
 */
const AVISOS = {
  generica:      'Estos diez cultivos no son los de tu ecorregión: son la lista genérica de acequia —soja, girasol, olivo, alfalfa y otros del Cono Sur— y el Kc con que se calcula el balance es el de esa lista.',
  sinCurar:      'La ecorregión todavía no tiene su lista de cultivos curada.',
  otroUso:       'En esta ecorregión el sistema productivo documentado es {uso}, no la agricultura de cultivos. {detalle}',
  noCorresponde: 'En esta ecorregión el uso agrícola no es la pregunta. {detalle}',
} as const;

/** Las cuatro, para que el test del idioma recorra todas las ramas. */
export const AVISOS_CALENDARIO: readonly string[] = Object.values(AVISOS);

// ─── Grados-día de crecimiento (GDD) ─────────────────────────────────────────

export interface GDDMes {
  index:      number;
  nombre:     string;
  gdd:        number;   // GDD del mes
  acumulado:  number;   // GDD acumulado hasta este mes (suma anual progresiva)
}

export function calcularGDD(meses: MesDato[], base = 10): GDDMes[] {
  let acum = 0;
  return meses.map((m, i) => {
    const dias = DAYS_IN_MONTH[i] ?? 30;
    const gdd  = Math.max(0, m.tmean_c - base) * dias;
    acum += gdd;
    return { index: i, nombre: MESES[i] ?? '', gdd: Math.round(gdd), acumulado: Math.round(acum) };
  });
}

// ─── Balance hídrico por cultivo (Kc FAO-56 simplificado) ────────────────────

export interface CultivoKc {
  id:     string;
  nombre: string;
  kc:     number;   // Kc promedio anual (simplificado)
}

export const CULTIVOS_KC: CultivoKc[] = [
  { id: 'huerta',    nombre: 'Huerta mixta',   kc: 0.90 },
  { id: 'tomate',    nombre: 'Tomate',          kc: 1.15 },
  { id: 'maiz',      nombre: 'Maíz',            kc: 1.20 },
  { id: 'alfalfa',   nombre: 'Alfalfa',         kc: 0.95 },
  { id: 'papa',      nombre: 'Papa',            kc: 1.15 },
  { id: 'zapallo',   nombre: 'Zapallo/Cucurb.', kc: 1.00 },
  { id: 'soja',      nombre: 'Soja',            kc: 1.15 },
  { id: 'pasturas',  nombre: 'Pasturas',        kc: 0.85 },
  { id: 'olivo',     nombre: 'Olivo',           kc: 0.65 },
  { id: 'girasol',   nombre: 'Girasol',         kc: 1.05 },
];

export interface BalanceCultivoMes {
  index:     number;
  nombre:    string;
  etc_mm:    number;   // Evapotranspiración del cultivo = ETP × Kc
  precip_mm: number;
  balance:   number;   // precip - ETc (positivo = superávit, negativo = déficit)
}

/**
 * Los cultivos ofrecidos para el balance hídrico, con su procedencia.
 *
 * Devuelve las dos cosas juntas a propósito. La lista sola se podía consumir
 * sin saber de dónde venía, y eso es justamente lo que pasó: el `<select>` del
 * balance ofrecía «Soja (Kc 1,15)» y «Olivo (Kc 0,65)» en un manglar del
 * Caribe sin un solo cartel, porque la caída a la genérica era silenciosa. Acá
 * quien pide la lista recibe el origen en el mismo movimiento y no lo puede
 * ignorar por descuido.
 */
export interface CultivosDelPredio {
  lista: CultivoKc[];
  /**
   * `ficha` es la lista curada de la ecorregión. `generica` es `CULTIVOS_KC`,
   * diez del Cono Sur, y entonces el aviso no es null.
   */
  origen: 'ficha' | 'generica';
  /**
   * Qué hay que leer antes de creerle al balance, en plantillas. Vacío cuando
   * manda la ficha: ahí no hay nada que advertir.
   */
  aviso: Aviso[];
}

/**
 * Los cultivos ofrecidos para el balance hídrico en ESTE predio.
 *
 * `CULTIVOS_KC` es una lista fija de diez, y son diez del Cono Sur: soja,
 * girasol, olivo, alfalfa. Mientras tanto el catálogo de especies tiene 107 con
 * su Kc, y la ficha de la ecorregión ya declara cuáles corresponden acá — es lo
 * que el bloque "en esta ecorregión" viene mostrando. El balance hídrico era la
 * única parte del calendario que seguía ignorando esa lista: preguntaba cuánta
 * agua le falta a la soja en un predio donde nadie planta soja.
 *
 * Cuando la ficha trae cultivos, manda la ficha. Cuando no —ecorregión sin
 * curar, ficha que declara que acá no se cultiva, o clima sin ficha— se cae a la
 * lista genérica, que para eso está, **y el aviso lo dice**. La ficha que
 * declara `sinCultivos` aporta su propio motivo: no es lo mismo «falta curar»
 * que «acá la pregunta agrícola no corresponde», y hasta hoy las dos salían
 * iguales, o sea calladas. Ver `SinCultivos` en `lib/biomaTipos.ts`.
 */
export function cultivosDeFicha(
  idsFicha?: string[],
  sinCultivos?: SinCultivos | null,
): CultivosDelPredio {
  const deFicha = idsFicha?.length ? resolverEspecies(idsFicha) : [];
  if (deFicha.length > 0) {
    return {
      lista: deFicha
        .map(e => ({ id: e.id, nombre: e.nombre, kc: e.kc }))
        .sort((a, b) => a.nombre.localeCompare(b.nombre, 'es')),
      origen: 'ficha',
      aviso: [],
    };
  }

  const porque: Aviso = !sinCultivos || sinCultivos.motivo === 'sin_curar'
    ? { clave: AVISOS.sinCurar }
    : sinCultivos.motivo === 'otro_uso'
      ? { clave: AVISOS.otroUso, rotulos: {
          uso: sinCultivos.uso ?? USO_SIN_NOMBRE, detalle: sinCultivos.detalle } }
      : { clave: AVISOS.noCorresponde, rotulos: { detalle: sinCultivos.detalle } };

  return {
    lista: CULTIVOS_KC,
    origen: 'generica',
    aviso: [porque, { clave: AVISOS.generica }],
  };
}

export function calcularBalanceCultivo(meses: MesDato[], kc: number): BalanceCultivoMes[] {
  return meses.map((m, i) => {
    const etc_mm = Math.round(m.etp_mm * kc * 10) / 10;
    return {
      index:     i,
      nombre:    MESES[i] ?? '',
      etc_mm,
      precip_mm: m.precip_mm,
      balance:   Math.round((m.precip_mm - etc_mm) * 10) / 10,
    };
  });
}

// ─── Familias vegetales ────────────────────────────────────────────────────────

export type AptitudMes = 'optimo' | 'posible' | 'no_apto';

export interface FamiliaVegetal {
  id:            string;
  nombre:        string;
  ejemplos:      string;
  tmin_opt:      number;   // °C mín crecimiento óptimo
  tmax_opt:      number;   // °C máx crecimiento óptimo
  tmin_limite:   number;   // °C mín absoluto (daño)
  tmax_limite:   number;   // °C máx absoluto (daño)
  tolera_helada: boolean;
  agua:          'bajo' | 'medio' | 'alto';
  color:         string;   // Tailwind bg class para la fila
}

export const FAMILIAS: FamiliaVegetal[] = [
  {
    id: 'hoja', nombre: 'Hortalizas de hoja', ejemplos: 'lechuga, espinaca, acelga, rúcula',
    tmin_opt: 8, tmax_opt: 20, tmin_limite: 2, tmax_limite: 28,
    tolera_helada: false, agua: 'medio', color: 'bg-green-100',
  },
  {
    id: 'cruciferas', nombre: 'Crucíferas', ejemplos: 'brócoli, repollo, coliflor, kale',
    tmin_opt: 7, tmax_opt: 18, tmin_limite: -2, tmax_limite: 25,
    tolera_helada: true, agua: 'medio', color: 'bg-emerald-100',
  },
  {
    id: 'solanaceas', nombre: 'Solanáceas', ejemplos: 'tomate, pimiento, berenjena',
    tmin_opt: 18, tmax_opt: 30, tmin_limite: 10, tmax_limite: 36,
    tolera_helada: false, agua: 'alto', color: 'bg-red-100',
  },
  {
    id: 'cucurbitaceas', nombre: 'Cucurbitáceas', ejemplos: 'zapallo, pepino, sandía, melón',
    tmin_opt: 22, tmax_opt: 32, tmin_limite: 15, tmax_limite: 38,
    tolera_helada: false, agua: 'alto', color: 'bg-yellow-100',
  },
  {
    id: 'leguminosas', nombre: 'Leguminosas', ejemplos: 'poroto, arveja, haba, soja',
    tmin_opt: 12, tmax_opt: 26, tmin_limite: 5, tmax_limite: 32,
    tolera_helada: false, agua: 'medio', color: 'bg-lime-100',
  },
  {
    id: 'raices', nombre: 'Raíces y tubérculos', ejemplos: 'zanahoria, remolacha, ajo, papa',
    tmin_opt: 10, tmax_opt: 20, tmin_limite: 0, tmax_limite: 28,
    tolera_helada: true, agua: 'medio', color: 'bg-orange-100',
  },
  {
    id: 'aromaticas', nombre: 'Aromáticas y medicinales', ejemplos: 'albahaca, perejil, cilantro, orégano',
    tmin_opt: 14, tmax_opt: 28, tmin_limite: 5, tmax_limite: 35,
    tolera_helada: false, agua: 'bajo', color: 'bg-purple-100',
  },
  {
    id: 'cereales', nombre: 'Cereales / gramíneas', ejemplos: 'maíz, trigo, avena, sorgo',
    tmin_opt: 15, tmax_opt: 30, tmin_limite: 5, tmax_limite: 38,
    tolera_helada: false, agua: 'medio', color: 'bg-amber-100',
  },
  {
    id: 'frutales', nombre: 'Frutales menores', ejemplos: 'frutilla, frambuesa, arándano, higo',
    tmin_opt: 12, tmax_opt: 24, tmin_limite: -2, tmax_limite: 32,
    tolera_helada: true, agua: 'medio', color: 'bg-pink-100',
  },
  // ── Familias de clima cálido ───────────────────────────────────────────────
  //
  // Las nueve de arriba son las de una huerta templada, que es donde arrancó la
  // app. Con el catálogo de ecorregiones cubriendo el trópico, un predio en Java
  // o en Kerala recibía una tabla que le hablaba de brócoli y arveja y no
  // nombraba nada de lo que ahí se come. Estas cuatro tapan ese hueco: son las
  // familias sobre las que se sostiene la comida en clima cálido y todas tienen
  // ventana de plantación, así que la tabla de meses les corresponde.
  {
    id: 'raices_trop', nombre: 'Raíces tropicales', ejemplos: 'mandioca, batata, taro, ñame',
    tmin_opt: 22, tmax_opt: 32, tmin_limite: 12, tmax_limite: 38,
    tolera_helada: false, agua: 'medio', color: 'bg-stone-100',
  },
  {
    id: 'musaceas', nombre: 'Musáceas', ejemplos: 'banano, plátano',
    tmin_opt: 24, tmax_opt: 32, tmin_limite: 14, tmax_limite: 38,
    tolera_helada: false, agua: 'alto', color: 'bg-teal-100',
  },
  {
    id: 'frutales_trop', nombre: 'Frutales tropicales', ejemplos: 'papaya, piña, mango, maracuyá',
    tmin_opt: 21, tmax_opt: 33, tmin_limite: 10, tmax_limite: 40,
    tolera_helada: false, agua: 'medio', color: 'bg-orange-50',
  },
  {
    id: 'granos_calidos', nombre: 'Granos de clima cálido', ejemplos: 'arroz, sorgo, mijo, caupí',
    tmin_opt: 22, tmax_opt: 34, tmin_limite: 10, tmax_limite: 42,
    tolera_helada: false, agua: 'medio', color: 'bg-yellow-50',
  },
];

// ─── Aptitud por mes ──────────────────────────────────────────────────────────

/**
 * Qué tan bien le va a esa familia en ese mes.
 *
 * `luz_h` es opcional porque el cálculo de temperatura se sostiene solo y hay
 * tests y llamadas que sólo preguntan por eso. Cuando viene, la luz **sólo
 * puede bajar** el veredicto, nunca subirlo: un mes que la temperatura descarta
 * no se rescata porque haya sol.
 */
export function aptitudMes(m: MesDato, f: FamiliaVegetal, luz_h?: number): AptitudMes {
  const heladaFuerte  = m.tmin_c < -3;
  const heladaReal    = m.tmin_c <= 0;
  const heladaPosible = m.tmin_c <= 2;

  // Helada fuerte mata a casi todo
  if (heladaFuerte && !f.tolera_helada) return 'no_apto';
  if (heladaFuerte) return 'posible';

  // Temperatura fuera de límites absolutos
  if (m.tmean_c < f.tmin_limite || m.tmean_c > f.tmax_limite) return 'no_apto';

  // Helada real
  if (heladaReal && !f.tolera_helada) return 'no_apto';

  // Posible helada
  if (heladaPosible && !f.tolera_helada) return 'posible';

  // Fuera del rango óptimo pero dentro de límites
  const porTemperatura: AptitudMes =
    (m.tmean_c < f.tmin_opt - 2 || m.tmean_c > f.tmax_opt + 3) ? 'posible' : 'optimo';

  return limitarPorLuz(porTemperatura, luz_h);
}

/**
 * El día corto le pone techo al mes.
 *
 * Debajo de 10 h de luz el crecimiento vegetativo se detiene —el período de
 * Perséfone— y debajo de 9 h no hay nada que hacer a cielo abierto. Es una
 * corrección de latitud alta: a menos de ~40° el día no baja nunca de 10 h y
 * esta función devuelve lo que le entra.
 */
export function limitarPorLuz(a: AptitudMes, luz_h?: number): AptitudMes {
  if (luz_h === undefined || a === 'no_apto') return a;
  if (luz_h < LUZ_NULA_H) return 'no_apto';
  if (luz_h < LUZ_MINIMA_H) return 'posible';
  return a;
}

// ─── Resultado completo ───────────────────────────────────────────────────────

export interface CalendarioMes {
  index:       number;
  nombre:      string;
  tmean:       number;
  tmin:        number;
  tmax:        number;
  precip:      number;
  balance:     number;
  helada:      boolean;
  helada_p:    boolean;  // tmin <= 2 (riesgo de helada)
  seco:        boolean;  // balance < -20
  lluvioso:    boolean;  // balance > 20
  luz_h:       number;   // horas de luz a mitad de mes
  aptitud:     Record<string, AptitudMes>;
}

export interface ResumenCalendario {
  meses:                  CalendarioMes[];
  /**
   * Qué se planta en ESTE lugar, y no sólo en qué meses entra cada familia de
   * huerta. Está aparte del resto del calendario porque responde otra pregunta:
   * el calendario dice cuándo, la ecorregión dice qué y con qué se acompaña.
   *
   * `null` cuando no hay clase Köppen —sin clima no hay nada que cruzar— o
   * cuando ni la ficha ni el catálogo tienen especies para ese clima.
   */
  ecorregion:             BloqueEcorregion | null;
  /**
   * El frío invernal acumulado, que es la otra mitad de la pregunta que el
   * período libre de heladas contesta a medias: ése dice cuánto verano hay,
   * éste dice si hubo invierno suficiente para que el caduco despierte.
   *
   * `null` sólo si faltan meses de clima.
   */
  horas_frio:             HorasFrio | null;
  /**
   * Las horas de luz de cada mes. Es la tercera pata de la ventana de siembra,
   * junto con la temperatura y el agua, y la única que no sale del clima sino
   * de la latitud: no depende del año que venga.
   */
  fotoperiodo:            Fotoperiodo;
  periodo_libre_heladas:  { inicio: number; fin: number; duracion: number } | null;
  meses_helada_count:     number;
  meses_secos_count:      number;
  mes_mas_calido:         number;
  mes_mas_frio:           number;
  mes_mas_lluvioso:       number;
  mes_mas_seco:           number;
}

/**
 * El calendario del predio, y —si se le pasa la ficha del ecosistema— también
 * qué cultivar en él.
 *
 * La ficha es opcional a propósito. El calendario de familias se sostiene solo
 * con el clima y no debería dejar de andar porque la ecorregión todavía no esté
 * curada; lo que la ficha agrega es la lista de cultivos de esa ecorregión, con
 * su rol dentro del sistema. Sin ficha, el bloque igual se arma desde el
 * catálogo por clase climática y lo dice en su aviso.
 */
export function calcularCalendario(datos: DatosClima, ficha?: BiomaFicha | null): ResumenCalendario {
  const fotoperiodo = calcularFotoperiodo(datos.lat);

  const meses: CalendarioMes[] = datos.meses.map((m, i) => ({
    index:    i,
    nombre:   MESES[i] ?? '',
    tmean:    m.tmean_c,
    tmin:     m.tmin_c,
    tmax:     m.tmax_c,
    precip:   m.precip_mm,
    balance:  m.balance_mm,
    helada:   m.tmin_c <= 0,
    helada_p: m.tmin_c <= 2,
    seco:     m.balance_mm < -20,
    lluvioso: m.balance_mm > 20,
    luz_h:    fotoperiodo.por_mes[i] ?? 12,
    aptitud:  Object.fromEntries(
      FAMILIAS.map(f => [f.id, aptitudMes(m, f, fotoperiodo.por_mes[i])]),
    ),
  }));

  const frostSet = new Set(meses.filter(m => m.helada).map(m => m.index));

  // Período libre de heladas más largo (búsqueda circular para hemisferio sur)
  let bestStart = 0, bestLen = 0, curStart = 0, curLen = 0;
  for (let i = 0; i < 24; i++) {
    if (!frostSet.has(i % 12)) {
      if (curLen === 0) curStart = i % 12;
      curLen++;
      if (curLen > bestLen) { bestLen = curLen; bestStart = curStart; }
    } else {
      curLen = 0;
    }
    if (bestLen >= 12) break;
  }

  const { meses: ms } = datos;
  const ecorregion = datos.koppen
    ? bloqueEcorregion(datos.meses, datos.koppen.codigo, ficha?.cultivos, ficha?.sinCultivos)
    : null;

  return {
    meses,
    ecorregion,
    horas_frio: calcularHorasFrio(datos.meses),
    fotoperiodo,
    periodo_libre_heladas: bestLen > 0 ? {
      inicio:   bestStart,
      fin:      (bestStart + bestLen - 1) % 12,
      duracion: Math.min(bestLen, 12),
    } : null,
    meses_helada_count: frostSet.size,
    meses_secos_count:  meses.filter(m => m.seco).length,
    mes_mas_calido:     ms.reduce((b, m, i) => m.tmean_c   > ms[b]!.tmean_c   ? i : b, 0),
    mes_mas_frio:       ms.reduce((b, m, i) => m.tmean_c   < ms[b]!.tmean_c   ? i : b, 0),
    mes_mas_lluvioso:   ms.reduce((b, m, i) => m.precip_mm > ms[b]!.precip_mm ? i : b, 0),
    mes_mas_seco:       ms.reduce((b, m, i) => m.precip_mm < ms[b]!.precip_mm ? i : b, 0),
  };
}

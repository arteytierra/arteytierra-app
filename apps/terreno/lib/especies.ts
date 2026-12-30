/**
 * Catálogo de especies productivas, con lo que hace falta para ubicarlas en el
 * calendario de un predio concreto.
 *
 * Por qué existe aparte de `FAMILIAS` en `lib/calendario.ts`. Las familias
 * responden "¿en qué meses se puede sembrar hoja?", que es una pregunta de
 * huerta. No responden "¿qué planto acá y con qué lo asocio?", que es la
 * pregunta de un sistema agroforestal. Para eso hacen falta dos cosas que las
 * familias no tienen: el **rol** de cada especie dentro del sistema —qué planta
 * hace de dosel, cuál da sombra, cuál cubre el suelo, cuál fija nitrógeno— y el
 * requerimiento térmico del ciclo, que es lo que decide si en ese clima la
 * especie llega a cerrar o se queda a mitad de camino.
 *
 * El rol es lo que convierte una lista en un diseño. Un cafetal no es café: es
 * café bajo sombra, con plátano de sombra temporaria mientras el dosel crece, y
 * una leguminosa de cobertura abajo. Las tres especies van en la misma ficha,
 * pero no cumplen la misma función ni se plantan el mismo año.
 *
 * Las fichas de ecosistema (`BiomaFicha.especies`) siguen listando **flora
 * nativa**, que es otra cosa: lo que crece ahí sin que nadie lo plante. Este
 * catálogo lista lo que se cultiva. Se cruzan por clima, no por nombre.
 *
 * Los números son de rango agronómico publicado y sirven para ordenar y
 * descartar, no para programar una siembra: eso se hace con el criterio local.
 *
 * ## Qué de esta tabla es idioma y qué es dato (2d-28)
 *
 * El `nombre` y la `nota` son **rótulos**: viajan al catálogo y la pantalla los
 * cierra con `t()`. El `cientifico` y el `koppen` son **dato** y no se traducen
 * nunca —un binomio es latín y una clase Köppen es una sigla—. La distinción
 * está declarada, no deducida: `tests/unit/estetica/textos.test.ts` exige los
 * dos primeros y saltea los dos segundos con `salvo`.
 *
 * Y una tercera cosa que es idioma y no se ve: **el orden alfabético**. Ver
 * `ordenVisible` y el `ordenar` de `bloqueEcorregion`.
 */
import { formatearDecimales } from '@arteytierra/i18n/numeros';
import type { Aviso } from './aviso';
import type { SinCultivos } from './biomaTipos';
import type { MesDato } from './clima';
import { MESES } from './clima';
import { calcularHorasFrio } from './horasFrio';

const DIAS_MES = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31] as const;

/**
 * Lo que este módulo tiene que decir, una oración por línea.
 *
 * Hasta la 2d-27 el veredicto de cada especie salía armado adentro de los
 * `return` —«El invierno es demasiado duro: 2 °C de mínima media contra 4 °C que
 * tolera.»—, con los números pegados con plantillas de JavaScript. Una oración
 * así no se puede traducir: no hay clave estable que buscar en el catálogo.
 * Ahora el motor devuelve **qué plantilla y con qué valores**, y la pantalla la
 * cierra con `traducirAviso`. Ver `lib/aviso.ts`.
 *
 * Dos cosas que la conversión hizo explícitas y antes estaban escondidas:
 *
 * 1. **El singular y el plural son del idioma.** El paréntesis de la ventana
 *    decía `${n} ${n === 1 ? 'mes' : 'meses'}`, o sea una decisión de idioma
 *    tomada adentro de un motor puro. Son dos plantillas, y qué forma le toca a
 *    cada número lo decide cada idioma en su catálogo.
 * 2. **El veredicto del anual son dos oraciones, no una partida.** «Se siembra
 *    de Oct en adelante (3 meses de ventana).» y «Cierra el ciclo en unos 4
 *    meses con la lluvia sola.» son enteras cada una, con sujeto y punto, así
 *    que se pueden traducir solas: por eso `razon` es un arreglo que el borde
 *    une con `UNION_DE_ORACIONES`, y no una concatenación.
 */
const AVISOS = {
  faltanDatos:    'Faltan datos de clima para evaluarla.',
  inviernoDuro:   'El invierno es demasiado duro: {min} °C de mínima media contra {letal} °C que tolera.',
  sinCalor:       'Sobrevive el invierno pero no junta calor para producir: {gdd} grados-día al año contra {pide} que pide.',
  inviernoTibio:  'El invierno es demasiado tibio para que despierte: {horas} horas de frío contra {pide} que pide la variedad común. Vive, pero no cuaja.',
  frioJusto:      'Justo en el límite de frío: {horas} horas contra {pide} de la variedad común. Va, pero eligiendo variedad de bajo requerimiento.',
  perenneRiego:   'Pasa el invierno y junta el calor. Faltan unos {mm} mm al año que hay que reponer con riego o cosecha de agua.',
  perenneLluvia:  'Pasa el invierno, junta el calor y la lluvia alcanza sin riego.',
  niUnMes:        'No hay ningún mes en que la planta sobreviva a la mínima.',
  ventanaCorta:   'La ventana sin frío no le alcanza: junta {gdd} grados-día y su ciclo pide {pide}.',
  todoElAnio:     'Se puede sembrar en cualquier mes del año.',
  desdeUnMes:     'Se siembra de {mes} en adelante (1 mes de ventana).',
  desdeVarios:    'Se siembra de {mes} en adelante ({n} meses de ventana).',
  cierraConRiego: 'Cierra el ciclo en unos {meses} meses y pide unos {mm} mm de riego.',
  cierraSinRiego: 'Cierra el ciclo en unos {meses} meses con la lluvia sola.',
  // El aviso de la caída al catálogo climático. `{uso}` y `{detalle}` los
  // escribe la ficha del ecosistema: viajan como rótulos, que es lo que
  // corresponde, y todavía salen en castellano porque la prosa de las fichas
  // es la fase 4.
  sinCurar:       'La ecorregión todavía no tiene su lista de cultivos curada: estas especies salen del catálogo por clase climática, que es más grueso. Verificá con quien cultive en tu zona.',
  otroUso:        'En esta ecorregión el sistema productivo documentado es {uso}, no la agricultura de cultivos.',
  noCorresponde:  'En esta ecorregión el uso agrícola no es la pregunta, y por eso la ficha no lleva lista de cultivos.',
  colaDelClima:   '{detalle} Lo que sigue sale del catálogo por clase climática —el clima solo— y se muestra porque el borde de un polígono no es el borde de un sistema productivo: si tu predio está en el sector que sí se trabaja, acá tenés de dónde arrancar.',
} as const;

/** Las dieciocho, para que el test del idioma recorra todas las ramas. */
export const AVISOS_ESPECIES: readonly string[] = Object.values(AVISOS);

/**
 * Lo que se imprime cuando la ficha declara otro uso y no lo nombra.
 *
 * Es una palabra en minúscula, así que para el filtro de prosa del guardia de
 * `tests/unit/estetica/textos.test.ts` es indistinguible de un `id` y nadie la
 * pediría en el catálogo. La nombra el test del idioma de esta rebanada.
 */
export const USO_SIN_NOMBRE = 'otro';

/**
 * Qué función cumple la especie dentro del sistema, no qué es botánicamente.
 *
 * La misma planta puede tener roles distintos en sistemas distintos —el plátano
 * es cultivo principal en un platanal y sombra temporaria en un cafetal— y en
 * ese caso va dos veces, con dos ids, porque el manejo también es distinto.
 */
export type RolEspecie =
  | 'principal'    // de lo que vive el sistema
  | 'sombra'       // regula luz y temperatura para las de abajo
  | 'asociado'     // acompaña al principal en el mismo estrato
  | 'cobertura'    // tapa el suelo, corta la erosión, guarda humedad
  | 'cerco'        // límite vivo, cortina, refugio
  | 'abono_verde'; // se siembra para incorporarla, no para cosecharla

export const LABEL_ROL: Record<RolEspecie, string> = {
  principal:   'Cultivo principal',
  sombra:      'Sombra',
  asociado:    'Asociado',
  cobertura:   'Cobertura de suelo',
  cerco:       'Cerco vivo / cortina',
  abono_verde: 'Abono verde',
};

/** Orden de lectura: primero de lo que se vive, después lo que lo sostiene. */
export const ORDEN_ROL: RolEspecie[] = [
  'principal', 'asociado', 'sombra', 'cobertura', 'abono_verde', 'cerco',
];

export interface Especie {
  id: string;
  /** El nombre común. Es un rótulo: se traduce. */
  nombre: string;
  /** El binomio. No se traduce nunca: es latín, y es con lo que se busca la
   *  especie en cualquier idioma. */
  cientifico: string;
  rol: RolEspecie;
  /** Perenne = el ciclo no se reinicia todos los años; lo que decide es el
   *  invierno, no la ventana de siembra. */
  perenne: boolean;
  /** Temperatura base de acumulación térmica (°C). */
  tbase_c: number;
  /** GDD que necesita para cerrar el ciclo (anuales) o para producir en el año
   *  (perennes). 0 cuando la especie no está limitada por calor. */
  gdd_ciclo: number;
  /** Por debajo de esta mínima media mensual la especie no pasa (°C). */
  tmin_letal_c: number;
  /** Agua del ciclo completo, en mm. Es contra qué se mide el déficit. */
  agua_mm: number;
  /** Kc medio del ciclo (FAO-56 simplificado), para estimar la ETc. */
  kc: number;
  /**
   * Horas de frío que la especie necesita para salir de la dormancia, en el
   * modelo clásico de 0 a 7,2 °C (ver `lib/horasFrio.ts`).
   *
   * Sólo lo llevan las caducas donde el frío es efectivamente el límite y donde
   * el número está publicado en las tablas de pomología. **No es una propiedad
   * de la especie sino de la variedad**: hay durazno de 200 horas y durazno de
   * 900. El número que va acá es el de la variedad común, que es contra el que
   * conviene decidir cuando todavía no se eligió una. Ausente = el frío no es
   * lo que decide, y no hay que inventarle una cifra.
   */
  horas_frio?: number;
  /** Grupos o clases Köppen donde el cultivo está documentado. Un grupo suelto
   *  ('A', 'C') vale para todas sus clases. */
  koppen: string[];
  /**
   * Para qué sirve en el sistema, en una línea.
   *
   * Una oración entera, con sujeto y punto, y sin ninguna marca: por eso es un
   * rótulo del catálogo y no una plantilla. Es también el límite de lo que
   * entra acá: si alguna vez hace falta decir dos cosas distintas según el
   * clima, eso es un `Aviso` y va en `AVISOS`, no en una nota con un ternario
   * adentro.
   */
  nota: string;
}

// ─── El catálogo ──────────────────────────────────────────────────────────────
//
// Agrupado por régimen climático de origen. No pretende ser exhaustivo: son las
// especies con las que se arman los sistemas que la app ya nombra en los
// análogos, para que la lista de técnicas tenga plantas concretas debajo.

export const ESPECIES: Especie[] = [
  // ── Trópico húmedo (A) ────────────────────────────────────────────────────
  {
    id: 'cafe', nombre: 'Café arábigo', cientifico: 'Coffea arabica',
    rol: 'principal', perenne: true, tbase_c: 10, gdd_ciclo: 2500,
    tmin_letal_c: 4, agua_mm: 1600, kc: 0.95, koppen: ['Af', 'Am', 'Aw', 'Cwa', 'Cwb', 'Cfa'],
    nota: 'Quiere sombra: a pleno sol produce más años pero se agota antes.',
  },
  {
    id: 'cacao', nombre: 'Cacao', cientifico: 'Theobroma cacao',
    rol: 'principal', perenne: true, tbase_c: 15, gdd_ciclo: 3600,
    tmin_letal_c: 10, agua_mm: 1800, kc: 1.00, koppen: ['Af', 'Am'],
    nota: 'Sotobosque por naturaleza; no tolera sol directo ni estación seca larga.',
  },
  {
    id: 'platano_sombra', nombre: 'Plátano (sombra temporaria)', cientifico: 'Musa x paradisiaca',
    rol: 'sombra', perenne: true, tbase_c: 14, gdd_ciclo: 3200,
    tmin_letal_c: 8, agua_mm: 1800, kc: 1.10, koppen: ['Af', 'Am', 'Aw'],
    nota: 'Da sombra y cosecha desde el primer año mientras el dosel definitivo crece.',
  },
  {
    id: 'platano', nombre: 'Plátano / banano', cientifico: 'Musa x paradisiaca',
    rol: 'principal', perenne: true, tbase_c: 14, gdd_ciclo: 3200,
    tmin_letal_c: 8, agua_mm: 1800, kc: 1.10, koppen: ['Af', 'Am', 'Aw'],
    nota: 'Exige agua pareja todo el año; el viento le rompe la hoja.',
  },
  {
    id: 'inga', nombre: 'Guaba / pacay', cientifico: 'Inga edulis',
    rol: 'sombra', perenne: true, tbase_c: 15, gdd_ciclo: 3000,
    tmin_letal_c: 8, agua_mm: 1500, kc: 0.90, koppen: ['Af', 'Am', 'Aw'],
    nota: 'Sombra permanente que además fija nitrógeno y se poda para mulch.',
  },
  {
    id: 'yuca', nombre: 'Yuca / mandioca', cientifico: 'Manihot esculenta',
    rol: 'principal', perenne: false, tbase_c: 13, gdd_ciclo: 3400,
    tmin_letal_c: 8, agua_mm: 900, kc: 0.85, koppen: ['Af', 'Am', 'Aw', 'Cfa'],
    nota: 'Aguanta suelos pobres y sequía; se cosecha cuando hace falta, no en fecha.',
  },
  {
    id: 'maiz_tropical', nombre: 'Maíz de ciclo corto', cientifico: 'Zea mays',
    rol: 'asociado', perenne: false, tbase_c: 10, gdd_ciclo: 1400,
    tmin_letal_c: 4, agua_mm: 500, kc: 1.15, koppen: ['A', 'Cfa', 'Cwa', 'Cwb'],
    nota: 'Primer piso de la milpa: da el soporte a la trepadora.',
  },
  {
    id: 'poroto_trepador', nombre: 'Poroto trepador', cientifico: 'Phaseolus vulgaris',
    rol: 'asociado', perenne: false, tbase_c: 10, gdd_ciclo: 1100,
    tmin_letal_c: 4, agua_mm: 400, kc: 1.05, koppen: ['A', 'B', 'C'],
    nota: 'Trepa el maíz y le devuelve nitrógeno; la milpa es un sistema, no dos cultivos.',
  },
  {
    id: 'zapallo_milpa', nombre: 'Zapallo de guía', cientifico: 'Cucurbita moschata',
    rol: 'cobertura', perenne: false, tbase_c: 12, gdd_ciclo: 1500,
    tmin_letal_c: 6, agua_mm: 500, kc: 1.00, koppen: ['A', 'B', 'C'],
    nota: 'Tapa el suelo entre las matas: menos maleza y menos evaporación.',
  },
  {
    id: 'canavalia', nombre: 'Canavalia', cientifico: 'Canavalia ensiformis',
    rol: 'abono_verde', perenne: false, tbase_c: 12, gdd_ciclo: 1600,
    tmin_letal_c: 6, agua_mm: 450, kc: 0.90, koppen: ['A', 'Aw', 'Cfa', 'Cwa'],
    nota: 'Leguminosa de verano para incorporar antes de floración.',
  },
  {
    id: 'cana_azucar', nombre: 'Caña de azúcar', cientifico: 'Saccharum officinarum',
    rol: 'principal', perenne: true, tbase_c: 12, gdd_ciclo: 4000,
    tmin_letal_c: 5, agua_mm: 1600, kc: 1.10, koppen: ['Af', 'Am', 'Aw', 'Cfa', 'Cwa'],
    nota: 'Rebrota de soca varios años; el problema no es plantarla sino que la cosecha quemada deja el suelo desnudo.',
  },
  {
    id: 'arroz', nombre: 'Arroz', cientifico: 'Oryza sativa',
    rol: 'principal', perenne: false, tbase_c: 12, gdd_ciclo: 2200,
    tmin_letal_c: 8, agua_mm: 1200, kc: 1.15, koppen: ['Af', 'Am', 'Aw', 'Cfa', 'Cwa'],
    nota: 'De secano en tierra alta o inundado: el consumo de agua lo decide el sistema, no la planta.',
  },
  {
    id: 'maracuya', nombre: 'Maracuyá', cientifico: 'Passiflora edulis',
    rol: 'principal', perenne: true, tbase_c: 13, gdd_ciclo: 2400,
    tmin_letal_c: 3, agua_mm: 1200, kc: 0.95, koppen: ['Af', 'Am', 'Aw', 'Cfa', 'Cwa'],
    nota: 'Trepadora de vida corta: da tres o cuatro años y se replanta; sin espaldera no hay cosecha.',
  },
  {
    id: 'vainilla', nombre: 'Vainilla', cientifico: 'Vanilla planifolia',
    rol: 'asociado', perenne: true, tbase_c: 15, gdd_ciclo: 3200,
    tmin_letal_c: 10, agua_mm: 2000, kc: 0.90, koppen: ['Af', 'Am'],
    nota: 'Trepa un tutor vivo y se poliniza a mano: es cultivo de sotobosque, no de parcela abierta.',
  },
  {
    id: 'nogal_cafetero', nombre: 'Nogal cafetero / laurel', cientifico: 'Cordia alliodora',
    rol: 'sombra', perenne: true, tbase_c: 15, gdd_ciclo: 0,
    tmin_letal_c: 8, agua_mm: 1500, kc: 0.85, koppen: ['Af', 'Am', 'Aw', 'Cfa', 'Cwa', 'Cwb'],
    nota: 'Sombra del cafetal que además se cosecha como madera; se regenera sola de semilla.',
  },
  {
    id: 'pasto_elefante', nombre: 'Pasto elefante', cientifico: 'Cenchrus purpureus',
    rol: 'cobertura', perenne: true, tbase_c: 15, gdd_ciclo: 0,
    tmin_letal_c: 5, agua_mm: 1200, kc: 1.00, koppen: ['Af', 'Am', 'Aw', 'Cfa', 'Cwa'],
    nota: 'Corte y acarreo: mucha biomasa por hectárea para forraje o mulch, a cambio de exigir fertilidad.',
  },
  {
    id: 'crotalaria', nombre: 'Crotalaria', cientifico: 'Crotalaria juncea',
    rol: 'abono_verde', perenne: false, tbase_c: 12, gdd_ciclo: 1500,
    tmin_letal_c: 6, agua_mm: 500, kc: 0.90, koppen: ['A', 'Cfa', 'Cwa', 'BSh'],
    nota: 'Abono verde de verano que además baja la población de nematodos del suelo.',
  },

  {
    id: 'acai', nombre: 'Açaí', cientifico: 'Euterpe oleracea',
    rol: 'principal', perenne: true, tbase_c: 15, gdd_ciclo: 3600,
    tmin_letal_c: 12, agua_mm: 2200, kc: 1.05, koppen: ['Af', 'Am'],
    nota: 'Palma de várzea: aguanta el pie inundado meses, que es justo lo que mata a casi todo lo demás.',
  },
  {
    id: 'pupunha', nombre: 'Pupunha / chontaduro', cientifico: 'Bactris gasipaes',
    rol: 'principal', perenne: true, tbase_c: 15, gdd_ciclo: 3400,
    tmin_letal_c: 10, agua_mm: 2000, kc: 1.00, koppen: ['Af', 'Am', 'Aw'],
    nota: 'Fruto y palmito del mismo pie, que rebrota: se cosecha sin voltear la planta.',
  },
  {
    id: 'castana_brasil', nombre: 'Castaña de Brasil', cientifico: 'Bertholletia excelsa',
    rol: 'principal', perenne: true, tbase_c: 15, gdd_ciclo: 3600,
    tmin_letal_c: 12, agua_mm: 2000, kc: 0.95, koppen: ['Af', 'Am'],
    nota: 'No se planta en cuadros: da en pie de bosque, con la abeja grande y el dosel alrededor.',
  },
  {
    id: 'coco', nombre: 'Cocotero', cientifico: 'Cocos nucifera',
    rol: 'principal', perenne: true, tbase_c: 15, gdd_ciclo: 3800,
    tmin_letal_c: 12, agua_mm: 1500, kc: 0.90, koppen: ['Af', 'Am', 'Aw'],
    nota: 'Banca arena y salpicadura salina: primera línea de costa donde no entra otra cosa.',
  },
  {
    id: 'name', nombre: 'Ñame', cientifico: 'Dioscorea alata',
    rol: 'principal', perenne: false, tbase_c: 15, gdd_ciclo: 3000,
    tmin_letal_c: 12, agua_mm: 1200, kc: 0.95, koppen: ['Af', 'Am', 'Aw'],
    nota: 'Tubérculo trepador: pide tutor y después guarda meses sin necesidad de frío.',
  },
  {
    id: 'taro', nombre: 'Taro / malanga', cientifico: 'Colocasia esculenta',
    rol: 'principal', perenne: false, tbase_c: 14, gdd_ciclo: 3000,
    tmin_letal_c: 10, agua_mm: 2000, kc: 1.10, koppen: ['Af', 'Am', 'Aw'],
    nota: 'Se cultiva en pileta inundada: es el cultivo del suelo que la huerta descarta por mojado.',
  },
  {
    id: 'arbol_pan', nombre: 'Árbol del pan', cientifico: 'Artocarpus altilis',
    rol: 'principal', perenne: true, tbase_c: 15, gdd_ciclo: 3600,
    tmin_letal_c: 12, agua_mm: 1800, kc: 0.95, koppen: ['Af', 'Am'],
    nota: 'Un árbol adulto da el almidón de una familia: despensa que no se vuelve a sembrar.',
  },
  // ── Trópico y subtrópico con estación seca (Aw, Cw, BSh) ──────────────────
  {
    id: 'agave', nombre: 'Maguey / agave', cientifico: 'Agave salmiana',
    rol: 'cerco', perenne: true, tbase_c: 10, gdd_ciclo: 0,
    tmin_letal_c: -8, agua_mm: 400, kc: 0.40, koppen: ['BSh', 'BSk', 'BWh', 'Cwb', 'Csa'],
    nota: 'Borde vivo del metepantle: corta el viento, frena la erosión y da aguamiel.',
  },
  {
    id: 'nopal', nombre: 'Nopal', cientifico: 'Opuntia ficus-indica',
    rol: 'asociado', perenne: true, tbase_c: 10, gdd_ciclo: 0,
    tmin_letal_c: -6, agua_mm: 350, kc: 0.35, koppen: ['BSh', 'BSk', 'BWh', 'Csa', 'Cwb'],
    nota: 'Verdura, fruta y forraje de reserva en el año seco.',
  },
  {
    id: 'sorgo', nombre: 'Sorgo', cientifico: 'Sorghum bicolor',
    rol: 'principal', perenne: false, tbase_c: 10, gdd_ciclo: 1800,
    tmin_letal_c: 5, agua_mm: 500, kc: 1.00, koppen: ['Aw', 'BSh', 'BSk', 'Cfa', 'Cwa'],
    nota: 'Donde el maíz se corta por seca, el sorgo todavía cierra ciclo.',
  },
  {
    id: 'mijo', nombre: 'Mijo perla', cientifico: 'Pennisetum glaucum',
    rol: 'principal', perenne: false, tbase_c: 12, gdd_ciclo: 1500,
    tmin_letal_c: 8, agua_mm: 350, kc: 0.95, koppen: ['BSh', 'BWh', 'Aw'],
    nota: 'El cereal de las lluvias cortas: ciclo breve y raíz profunda.',
  },
  {
    id: 'gliricidia', nombre: 'Madre de cacao', cientifico: 'Gliricidia sepium',
    rol: 'cerco', perenne: true, tbase_c: 15, gdd_ciclo: 0,
    tmin_letal_c: 6, agua_mm: 900, kc: 0.80, koppen: ['A', 'BSh', 'Cwa'],
    nota: 'Se planta de estaca, rebrota a la poda y el corte va al suelo como abono.',
  },
  {
    id: 'aguacate', nombre: 'Palta / aguacate', cientifico: 'Persea americana',
    rol: 'principal', perenne: true, tbase_c: 10, gdd_ciclo: 2600,
    tmin_letal_c: -2, agua_mm: 1200, kc: 0.85, koppen: ['Cwb', 'Cwa', 'Cfa', 'Csa', 'Csb', 'Am', 'Aw'],
    nota: 'Raíz superficial que se ahoga: el drenaje decide más que la lluvia.',
  },
  {
    id: 'amaranto', nombre: 'Amaranto / kiwicha', cientifico: 'Amaranthus cruentus',
    rol: 'asociado', perenne: false, tbase_c: 10, gdd_ciclo: 1500,
    tmin_letal_c: 3, agua_mm: 400, kc: 0.85, koppen: ['Cwb', 'Cwa', 'BSh', 'BSk', 'Aw'],
    nota: 'Grano de la milpa de altura: cierra ciclo con poca agua y la hoja se come tierna.',
  },
  {
    id: 'chia', nombre: 'Chía', cientifico: 'Salvia hispanica',
    rol: 'asociado', perenne: false, tbase_c: 10, gdd_ciclo: 1400,
    tmin_letal_c: 4, agua_mm: 450, kc: 0.80, koppen: ['Aw', 'Cwa', 'Cwb', 'BSh'],
    nota: 'Florece por día corto: sembrada fuera de fecha crece mucho y no grana.',
  },
  {
    id: 'chile_seco', nombre: 'Chile / ají de secado', cientifico: 'Capsicum annuum',
    rol: 'principal', perenne: false, tbase_c: 12, gdd_ciclo: 1700,
    tmin_letal_c: 5, agua_mm: 600, kc: 1.00, koppen: ['Aw', 'Cwa', 'Cwb', 'BSh', 'BSk', 'Csa'],
    nota: 'Se seca al sol después de cosechar: pide el final del ciclo sin lluvia.',
  },
  {
    id: 'guandul', nombre: 'Guandul / gandul', cientifico: 'Cajanus cajan',
    rol: 'abono_verde', perenne: true, tbase_c: 12, gdd_ciclo: 2200,
    tmin_letal_c: 2, agua_mm: 600, kc: 0.85, koppen: ['Aw', 'Am', 'BSh', 'Cwa', 'Cfa'],
    nota: 'Arbusto leguminoso que da grano y sombra baja; la raíz rompe el piso duro.',
  },
  {
    id: 'mezquite', nombre: 'Mezquite', cientifico: 'Prosopis laevigata',
    rol: 'sombra', perenne: true, tbase_c: 12, gdd_ciclo: 0,
    tmin_letal_c: -10, agua_mm: 350, kc: 0.45, koppen: ['BSh', 'BSk', 'BWh', 'Cwb'],
    nota: 'El algarrobo del altiplano: sombra, vaina de forraje y nitrógeno donde no llueve.',
  },
  {
    id: 'mistol', nombre: 'Mistol', cientifico: 'Ziziphus mistol',
    rol: 'asociado', perenne: true, tbase_c: 13, gdd_ciclo: 0,
    tmin_letal_c: -6, agua_mm: 400, kc: 0.45, koppen: ['BSh', 'BWh', 'Aw', 'Cfa'],
    nota: 'Fruta de secano del monte chaqueño; se aprovecha en arrope y en harina.',
  },
  {
    id: 'chanar', nombre: 'Chañar', cientifico: 'Geoffroea decorticans',
    rol: 'cerco', perenne: true, tbase_c: 12, gdd_ciclo: 0,
    tmin_letal_c: -10, agua_mm: 300, kc: 0.45, koppen: ['BSh', 'BSk', 'BWh', 'BWk', 'Cfa'],
    nota: 'Rebrota de raíz y arma cortina espinosa; el fruto llega en pleno verano seco.',
  },
  {
    id: 'vetiver', nombre: 'Vetiver', cientifico: 'Chrysopogon zizanioides',
    rol: 'cobertura', perenne: true, tbase_c: 12, gdd_ciclo: 0,
    tmin_letal_c: 0, agua_mm: 800, kc: 0.80, koppen: ['A', 'Cfa', 'Cwa', 'Cwb', 'BSh', 'Csa'],
    nota: 'Barrera viva en curva de nivel: raíz vertical de metros que no compite de costado.',
  },

  {
    id: 'umbu', nombre: 'Umbú', cientifico: 'Spondias tuberosa',
    rol: 'principal', perenne: true, tbase_c: 14, gdd_ciclo: 0,
    tmin_letal_c: 2, agua_mm: 500, kc: 0.55, koppen: ['BSh', 'BWh', 'Aw'],
    nota: 'Guarda agua en tubérculos de raíz: da fruta en el año seco en que no da nada más.',
  },
  {
    id: 'sisal', nombre: 'Sisal', cientifico: 'Agave sisalana',
    rol: 'principal', perenne: true, tbase_c: 12, gdd_ciclo: 0,
    tmin_letal_c: -2, agua_mm: 600, kc: 0.40, koppen: ['BSh', 'BWh', 'Aw'],
    nota: 'Fibra sin riego: se corta hoja por hoja durante años antes de que la planta se vaya en flor.',
  },
  {
    id: 'caupi', nombre: 'Caupí / poroto de vaca', cientifico: 'Vigna unguiculata',
    rol: 'principal', perenne: false, tbase_c: 12, gdd_ciclo: 1500,
    tmin_letal_c: 5, agua_mm: 400, kc: 0.85, koppen: ['Aw', 'BSh', 'Cwa', 'BSk'],
    nota: 'Poroto de secano corto: cierra el ciclo con la lluvia que queda y deja nitrógeno.',
  },
  {
    id: 'mani', nombre: 'Maní', cientifico: 'Arachis hypogaea',
    rol: 'principal', perenne: false, tbase_c: 13, gdd_ciclo: 1800,
    tmin_letal_c: 5, agua_mm: 600, kc: 0.90, koppen: ['Aw', 'BSh', 'Cwa', 'Cfa'],
    nota: 'Fructifica bajo tierra: quiere suelo suelto, no el que se compacta con la máquina.',
  },
  /**
   * Las dos que el informe de Niassa nombraba y el catálogo no tenía.
   *
   * Los rangos de temperatura y de lluvia son de las fichas de **Ecocrop**
   * (FAO): lablab, óptimo 18 a 32 °C y 600 a 1.000 mm, absolutos 3 a 38 °C y
   * 200 a 2.500 mm; poroto bambara, óptimo 19 a 30 °C y 750 a 1.400 mm,
   * absolutos 16 a 38 °C y 300 a 3.000 mm, con ciclo publicado de 90 a 180
   * días. `agua_mm` toma el extremo BAJO del óptimo porque las dos son de
   * secano y es contra ese número que se mide el déficit.
   *
   * `tmin_letal_c` es el mínimo absoluto de temperatura de Ecocrop. Es una
   * media anual y el campo pide una mensual, así que el número queda del lado
   * conservador: descarta lugares marginales antes que proponerlos. Y los 16 °C
   * del bambara no son un redondeo: la literatura coincide en que abajo de 16 y
   * arriba de 38 no hay producción de vaina.
   *
   * `tbase_c`, `gdd_ciclo` y `kc` NO están publicados en esas fichas y van por
   * analogía con la especie del catálogo más cercana, que en los dos casos es el
   * caupí —*Vigna unguiculata*, el mismo género que el bambara— con el ciclo
   * corrido según el ciclo publicado de cada una. Queda escrito porque es el
   * único número de estas dos fichas que no se puede leer contra el papel.
   */
  {
    id: 'lablab', nombre: 'Lablab / poroto chaucha', cientifico: 'Lablab purpureus',
    rol: 'abono_verde', perenne: false, tbase_c: 12, gdd_ciclo: 1800,
    tmin_letal_c: 3, agua_mm: 600, kc: 0.85, koppen: ['Aw', 'Am', 'BSh', 'Cwa', 'Cwb', 'Cfa'],
    nota: 'Fija nitrógeno, tapa el suelo y da grano y forraje; una vez prendido aguanta la seca.',
  },
  {
    id: 'bambara', nombre: 'Poroto bambara', cientifico: 'Vigna subterranea',
    rol: 'principal', perenne: false, tbase_c: 12, gdd_ciclo: 1700,
    tmin_letal_c: 16, agua_mm: 750, kc: 0.85, koppen: ['Aw', 'Am', 'BSh'],
    nota: 'Fructifica bajo tierra en suelo arenoso y pobre: da cosecha donde el maní ya no.',
  },
  {
    id: 'batata', nombre: 'Batata / camote', cientifico: 'Ipomoea batatas',
    rol: 'principal', perenne: false, tbase_c: 12, gdd_ciclo: 2000,
    tmin_letal_c: 5, agua_mm: 600, kc: 0.90, koppen: ['A', 'BSh', 'Cwa', 'Cfa'],
    nota: 'Tapa el suelo mientras engorda raíz y se replanta de guía, sin semilla.',
  },
  {
    id: 'sesamo', nombre: 'Sésamo / ajonjolí', cientifico: 'Sesamum indicum',
    rol: 'principal', perenne: false, tbase_c: 15, gdd_ciclo: 1700,
    tmin_letal_c: 8, agua_mm: 400, kc: 0.80, koppen: ['BSh', 'BWh', 'Aw', 'Csa'],
    nota: 'Aceite de cola de temporada: aguanta el calor seco que ya voltea al maíz.',
  },
  {
    id: 'soja', nombre: 'Soja', cientifico: 'Glycine max',
    rol: 'principal', perenne: false, tbase_c: 10, gdd_ciclo: 1400,
    tmin_letal_c: 2, agua_mm: 550, kc: 1.00, koppen: ['Cfa', 'Cwa', 'Aw', 'Dfa'],
    nota: 'Fija nitrógeno, pero sola se lleva el suelo: vale como rotación, no como sistema.',
  },
  {
    id: 'algodon', nombre: 'Algodón', cientifico: 'Gossypium hirsutum',
    rol: 'principal', perenne: false, tbase_c: 15, gdd_ciclo: 2200,
    tmin_letal_c: 5, agua_mm: 700, kc: 0.95, koppen: ['BSh', 'BWh', 'Aw', 'Cfa', 'Csa'],
    nota: 'Ciclo largo de calor; sin manejo de plaga se come todo el margen del año.',
  },
  {
    id: 'moringa', nombre: 'Moringa', cientifico: 'Moringa oleifera',
    rol: 'asociado', perenne: true, tbase_c: 15, gdd_ciclo: 0,
    tmin_letal_c: 2, agua_mm: 500, kc: 0.60, koppen: ['BSh', 'BWh', 'Aw'],
    nota: 'Hoja comestible todo el año y rebrote rápido: se maneja podada, como forraje, no como árbol.',
  },
  {
    id: 'acacia_goma', nombre: 'Acacia de goma arábiga', cientifico: 'Senegalia senegal',
    rol: 'cerco', perenne: true, tbase_c: 14, gdd_ciclo: 0,
    tmin_letal_c: 0, agua_mm: 300, kc: 0.35, koppen: ['BSh', 'BWh'],
    nota: 'Da goma en plena estación seca y fija nitrógeno donde la lluvia no llega a 400 mm.',
  },
  // ── Andes tropicales de altura (Cwb, Cfb de montaña, ET) ──────────────────
  //
  // El piso andino entre 1800 y 4000 m no es "templado" ni "tropical": tiene
  // día parejo todo el año y la estación la marca la lluvia, no la temperatura.
  // Los cultivos de acá responden al fotoperíodo corto y a la helada de
  // madrugada, dos cosas que no le pasan a un cultivo templado de la misma
  // media anual.
  {
    id: 'lulo', nombre: 'Lulo / naranjilla', cientifico: 'Solanum quitoense',
    rol: 'principal', perenne: true, tbase_c: 10, gdd_ciclo: 2000,
    tmin_letal_c: 4, agua_mm: 1500, kc: 0.90, koppen: ['Cfb', 'Cwb', 'Cfa', 'Am'],
    nota: 'Quiere media sombra y humedad pareja: a pleno sol se le quema la hoja.',
  },
  {
    id: 'mora_andina', nombre: 'Mora de Castilla', cientifico: 'Rubus glaucus',
    rol: 'principal', perenne: true, tbase_c: 8, gdd_ciclo: 1800,
    tmin_letal_c: -2, agua_mm: 1400, kc: 0.85, koppen: ['Cfb', 'Cwb'],
    nota: 'Se conduce en espaldera y se poda cada año; sin poda se cierra y deja de producir.',
  },
  {
    id: 'uchuva', nombre: 'Uchuva / aguaymanto', cientifico: 'Physalis peruviana',
    rol: 'principal', perenne: true, tbase_c: 8, gdd_ciclo: 1800,
    tmin_letal_c: 0, agua_mm: 900, kc: 0.90, koppen: ['Cfb', 'Cwb', 'Cfa'],
    nota: 'Perenne que conviene manejar como bienal: rinde dos años y después decae.',
  },
  {
    id: 'tomate_arbol', nombre: 'Tomate de árbol', cientifico: 'Solanum betaceum',
    rol: 'asociado', perenne: true, tbase_c: 8, gdd_ciclo: 2000,
    tmin_letal_c: 0, agua_mm: 1200, kc: 0.90, koppen: ['Cfb', 'Cwb', 'Cfa'],
    nota: 'Raíz superficial y copa pesada: sin cortina de viento se tumba cargado.',
  },
  {
    id: 'arracacha', nombre: 'Arracacha', cientifico: 'Arracacia xanthorrhiza',
    rol: 'principal', perenne: false, tbase_c: 8, gdd_ciclo: 2600,
    tmin_letal_c: 2, agua_mm: 900, kc: 0.90, koppen: ['Cfb', 'Cwb', 'Cfa'],
    nota: 'Ciclo de diez a doce meses: ocupa la parcela el año entero.',
  },
  {
    id: 'oca', nombre: 'Oca', cientifico: 'Oxalis tuberosa',
    rol: 'asociado', perenne: false, tbase_c: 5, gdd_ciclo: 1500,
    tmin_letal_c: -2, agua_mm: 500, kc: 0.90, koppen: ['ET', 'Cwb', 'Cwc', 'BSk'],
    nota: 'Tuberiza por día corto, después de la papa: alarga la cosecha del año andino.',
  },
  {
    id: 'ulluco', nombre: 'Ulluco / papa lisa', cientifico: 'Ullucus tuberosus',
    rol: 'asociado', perenne: false, tbase_c: 5, gdd_ciclo: 1400,
    tmin_letal_c: -2, agua_mm: 500, kc: 0.90, koppen: ['ET', 'Cwb', 'Cwc', 'BSk'],
    nota: 'Aguanta la helada mejor que la papa, pero se guarda bastante menos tiempo.',
  },
  {
    id: 'tarwi', nombre: 'Tarwi / chocho', cientifico: 'Lupinus mutabilis',
    rol: 'abono_verde', perenne: false, tbase_c: 5, gdd_ciclo: 1900,
    tmin_letal_c: -3, agua_mm: 450, kc: 0.85, koppen: ['ET', 'Cwb', 'Cwc', 'BSk'],
    nota: 'Fija nitrógeno en altura y además da grano; el amargor se saca lavando, no cocinando.',
  },

  // ── Mediterráneo (Cs) ─────────────────────────────────────────────────────
  {
    id: 'olivo', nombre: 'Olivo', cientifico: 'Olea europaea',
    rol: 'principal', perenne: true, tbase_c: 12, gdd_ciclo: 1800,
    tmin_letal_c: -8, agua_mm: 600, kc: 0.65, koppen: ['Csa', 'Csb', 'BSk', 'BSh'],
    nota: 'Necesita frío de invierno para florecer y aguanta la seca de verano.',
  },
  {
    id: 'vid', nombre: 'Vid', cientifico: 'Vitis vinifera',
    rol: 'principal', perenne: true, tbase_c: 10, gdd_ciclo: 1400,
    tmin_letal_c: -12, agua_mm: 500, kc: 0.60, koppen: ['Csa', 'Csb', 'BSk', 'Cfa', 'Cfb'],
    horas_frio: 200,
    nota: 'La calidad sale del déficit controlado, no del riego pleno.',
  },
  {
    id: 'almendro', nombre: 'Almendro', cientifico: 'Prunus dulcis',
    rol: 'principal', perenne: true, tbase_c: 7, gdd_ciclo: 1500,
    tmin_letal_c: -10, agua_mm: 700, kc: 0.85, koppen: ['Csa', 'Csb', 'BSk'],
    horas_frio: 300,
    nota: 'Florece temprano: la helada tardía es el riesgo real, no el frío.',
  },
  {
    id: 'higuera', nombre: 'Higuera', cientifico: 'Ficus carica',
    rol: 'asociado', perenne: true, tbase_c: 10, gdd_ciclo: 1600,
    tmin_letal_c: -9, agua_mm: 550, kc: 0.70, koppen: ['Csa', 'Csb', 'BSk', 'Cfa'],
    horas_frio: 100,
    nota: 'Se conforma con poco y da sombra de copa baja al ganado.',
  },
  {
    id: 'algarrobo_es', nombre: 'Algarrobo europeo', cientifico: 'Ceratonia siliqua',
    rol: 'cerco', perenne: true, tbase_c: 12, gdd_ciclo: 0,
    tmin_letal_c: -5, agua_mm: 450, kc: 0.55, koppen: ['Csa', 'Csb', 'BSh'],
    nota: 'Cortina de secano y vaina de forraje para el verano sin pasto.',
  },
  {
    id: 'veza', nombre: 'Veza', cientifico: 'Vicia sativa',
    rol: 'abono_verde', perenne: false, tbase_c: 4, gdd_ciclo: 900,
    tmin_letal_c: -8, agua_mm: 300, kc: 0.90, koppen: ['Csa', 'Csb', 'Cfa', 'Cfb', 'BSk'],
    nota: 'Cobertura de invierno bajo frutales: se siega antes del verano seco.',
  },

  {
    id: 'alcornoque', nombre: 'Alcornoque', cientifico: 'Quercus suber',
    rol: 'principal', perenne: true, tbase_c: 9, gdd_ciclo: 0,
    tmin_letal_c: -8, agua_mm: 600, kc: 0.55, koppen: ['Csa', 'Csb'],
    nota: 'Se saca corcho cada nueve años: la renta no es anual y el árbol queda en pie.',
  },
  {
    id: 'encina', nombre: 'Encina', cientifico: 'Quercus ilex',
    rol: 'sombra', perenne: true, tbase_c: 9, gdd_ciclo: 0,
    tmin_letal_c: -12, agua_mm: 500, kc: 0.50, koppen: ['Csa', 'Csb', 'BSk'],
    nota: 'Dosel de la dehesa: bellota para el cerdo y sombra que le baja el golpe de agosto al pasto.',
  },
  {
    id: 'lavanda', nombre: 'Lavanda', cientifico: 'Lavandula angustifolia',
    rol: 'principal', perenne: true, tbase_c: 8, gdd_ciclo: 1400,
    tmin_letal_c: -15, agua_mm: 400, kc: 0.50, koppen: ['Csa', 'Csb', 'BSk', 'Cfb'],
    nota: 'Renta de secano en suelo pobre y calcáreo, donde el cereal ya no paga la labor.',
  },
  {
    id: 'garbanzo', nombre: 'Garbanzo', cientifico: 'Cicer arietinum',
    rol: 'principal', perenne: false, tbase_c: 6, gdd_ciclo: 1500,
    tmin_letal_c: -5, agua_mm: 350, kc: 0.80, koppen: ['Csa', 'Csb', 'BSk', 'BSh', 'Cwa'],
    nota: 'Legumbre de invierno: vive de la humedad guardada en el perfil, no de la lluvia del ciclo.',
  },
  {
    id: 'lenteja', nombre: 'Lenteja', cientifico: 'Lens culinaris',
    rol: 'principal', perenne: false, tbase_c: 5, gdd_ciclo: 1300,
    tmin_letal_c: -6, agua_mm: 300, kc: 0.75, koppen: ['Csa', 'Csb', 'BSk'],
    nota: 'La más sobria de las legumbres de secano: se cosecha antes del primer golpe de calor.',
  },
  {
    id: 'pistacho', nombre: 'Pistacho', cientifico: 'Pistacia vera',
    rol: 'principal', perenne: true, tbase_c: 10, gdd_ciclo: 3000,
    tmin_letal_c: -20, agua_mm: 500, kc: 0.65, koppen: ['BSk', 'BWk', 'BSh', 'Csa'],
    horas_frio: 800,
    nota: 'Verano largo y seco con invierno frío; la humedad en floración le arruina el año entero.',
  },
  {
    id: 'damasco', nombre: 'Damasco / albaricoque', cientifico: 'Prunus armeniaca',
    rol: 'principal', perenne: true, tbase_c: 7, gdd_ciclo: 1800,
    tmin_letal_c: -20, agua_mm: 600, kc: 0.85, koppen: ['BSk', 'Csa', 'Dsa', 'Cfb'],
    horas_frio: 500,
    nota: 'Florece temprano: en valle con helada tardía se pierde la cosecha, no el árbol.',
  },
  {
    id: 'azafran', nombre: 'Azafrán', cientifico: 'Crocus sativus',
    rol: 'principal', perenne: true, tbase_c: 5, gdd_ciclo: 0,
    tmin_letal_c: -15, agua_mm: 300, kc: 0.50, koppen: ['BSk', 'Csa', 'Dsa'],
    nota: 'Florece en otoño y se junta a mano flor por flor: renta altísima por hectárea, y jornal también.',
  },
  // ── Templado húmedo y oceánico (Cf) ───────────────────────────────────────
  {
    id: 'manzano', nombre: 'Manzano', cientifico: 'Malus domestica',
    rol: 'principal', perenne: true, tbase_c: 6, gdd_ciclo: 1300,
    tmin_letal_c: -25, agua_mm: 700, kc: 0.90, koppen: ['Cfb', 'Cfa', 'Dfb', 'Csb'],
    horas_frio: 800,
    nota: 'Pide horas de frío: en invierno tibio no cuaja aunque el verano sobre.',
  },
  {
    id: 'nogal', nombre: 'Nogal', cientifico: 'Juglans regia',
    rol: 'sombra', perenne: true, tbase_c: 10, gdd_ciclo: 1700,
    tmin_letal_c: -20, agua_mm: 800, kc: 0.85, koppen: ['Cfa', 'Cfb', 'Dfa', 'Dfb', 'Csa'],
    horas_frio: 700,
    nota: 'Dosel de dehesa y madera; su hoja inhibe a la vecina de abajo.',
  },
  {
    id: 'avellano', nombre: 'Avellano', cientifico: 'Corylus avellana',
    rol: 'asociado', perenne: true, tbase_c: 6, gdd_ciclo: 1100,
    tmin_letal_c: -22, agua_mm: 750, kc: 0.85, koppen: ['Cfb', 'Dfb', 'Cfa'],
    horas_frio: 800,
    nota: 'Estrato medio de setos productivos; rebrota de cepa para leña.',
  },
  {
    id: 'trigo', nombre: 'Trigo de invierno', cientifico: 'Triticum aestivum',
    rol: 'principal', perenne: false, tbase_c: 0, gdd_ciclo: 2000,
    tmin_letal_c: -15, agua_mm: 450, kc: 0.90, koppen: ['Cfa', 'Cfb', 'Csa', 'Dfa', 'Dfb', 'BSk'],
    nota: 'Se siembra en otoño y usa el agua del invierno; escapa a la seca de verano.',
  },
  {
    id: 'papa', nombre: 'Papa', cientifico: 'Solanum tuberosum',
    rol: 'principal', perenne: false, tbase_c: 7, gdd_ciclo: 1200,
    tmin_letal_c: 0, agua_mm: 500, kc: 1.10, koppen: ['Cfb', 'Cfa', 'Dfb', 'Cwb', 'ET'],
    nota: 'La helada le quema la planta; el tubérculo aguanta si el suelo no congela.',
  },
  {
    id: 'trebol_blanco', nombre: 'Trébol blanco', cientifico: 'Trifolium repens',
    rol: 'cobertura', perenne: true, tbase_c: 5, gdd_ciclo: 0,
    tmin_letal_c: -18, agua_mm: 550, kc: 0.90, koppen: ['Cfb', 'Cfa', 'Dfb'],
    nota: 'Tapiz permanente entre frutales: fija nitrógeno y aguanta el pisoteo.',
  },
  {
    id: 'sauce_mimbre', nombre: 'Sauce mimbre', cientifico: 'Salix viminalis',
    rol: 'cerco', perenne: true, tbase_c: 5, gdd_ciclo: 0,
    tmin_letal_c: -30, agua_mm: 900, kc: 1.10, koppen: ['Cfb', 'Dfb', 'Dfc', 'Cfa'],
    nota: 'Cortina de bajo húmedo; se corta cada año y la vara se usa.',
  },
  {
    id: 'yerba_mate', nombre: 'Yerba mate', cientifico: 'Ilex paraguariensis',
    rol: 'principal', perenne: true, tbase_c: 10, gdd_ciclo: 2400,
    tmin_letal_c: -3, agua_mm: 1600, kc: 0.90, koppen: ['Cfa', 'Cfb', 'Am'],
    nota: 'Nació de sotobosque: bajo dosel rinde menos por planta y el yerbal dura décadas más.',
  },
  {
    id: 'naranjo', nombre: 'Naranjo', cientifico: 'Citrus sinensis',
    rol: 'principal', perenne: true, tbase_c: 13, gdd_ciclo: 2200,
    tmin_letal_c: -4, agua_mm: 900, kc: 0.70, koppen: ['Cfa', 'Csa', 'Cwa', 'Aw', 'BSh'],
    nota: 'La helada arruina la fruta antes de matar el árbol: el bajo frío es el peor lugar del predio.',
  },
  {
    id: 'durazno', nombre: 'Durazno', cientifico: 'Prunus persica',
    rol: 'principal', perenne: true, tbase_c: 7, gdd_ciclo: 1400,
    tmin_letal_c: -18, agua_mm: 700, kc: 0.90, koppen: ['Cfa', 'Cfb', 'Csa', 'Csb', 'BSk', 'Dfb'],
    horas_frio: 600,
    nota: 'Pide menos frío que el manzano, pero florece antes y por eso se hiela más seguido.',
  },
  {
    id: 'cerezo', nombre: 'Cerezo', cientifico: 'Prunus avium',
    rol: 'principal', perenne: true, tbase_c: 6, gdd_ciclo: 1300,
    tmin_letal_c: -22, agua_mm: 700, kc: 0.90, koppen: ['Csb', 'Cfb', 'Dfb', 'Csa'],
    horas_frio: 900,
    nota: 'La lluvia sobre la fruta madura la parte: el riesgo es la primavera húmeda, no el invierno.',
  },
  {
    id: 'avellano_chileno', nombre: 'Avellano chileno', cientifico: 'Gevuina avellana',
    rol: 'asociado', perenne: true, tbase_c: 6, gdd_ciclo: 1400,
    tmin_letal_c: -8, agua_mm: 1400, kc: 0.90, koppen: ['Cfb', 'Csb'],
    nota: 'Estrato medio del bosque valdiviano: crece a la sombra del renoval y fructifica en otoño.',
  },
  {
    id: 'avena', nombre: 'Avena', cientifico: 'Avena sativa',
    rol: 'cobertura', perenne: false, tbase_c: 2, gdd_ciclo: 1300,
    tmin_letal_c: -12, agua_mm: 400, kc: 0.90, koppen: ['Cfa', 'Cfb', 'Csb', 'Dfb', 'BSk'],
    nota: 'Cobertura de invierno que se pastorea o se rola: tapa el suelo hasta la siembra de verano.',
  },
  {
    id: 'girasol', nombre: 'Girasol', cientifico: 'Helianthus annuus',
    rol: 'principal', perenne: false, tbase_c: 8, gdd_ciclo: 1600,
    tmin_letal_c: 2, agua_mm: 550, kc: 1.00, koppen: ['Cfa', 'Cfb', 'BSk', 'BSh', 'Dfb'],
    nota: 'Raíz pivotante que busca agua profunda: entra donde el maíz ya no cierra el ciclo.',
  },

  {
    id: 'castano', nombre: 'Castaño', cientifico: 'Castanea sativa',
    rol: 'principal', perenne: true, tbase_c: 8, gdd_ciclo: 2200,
    tmin_letal_c: -15, agua_mm: 900, kc: 0.85, koppen: ['Cfb', 'Csb', 'Cfa', 'Dfb'],
    nota: 'Pan de monte: quiere suelo ácido y profundo, y no perdona ni la cal ni el pie encharcado.',
  },
  {
    id: 'colza', nombre: 'Colza', cientifico: 'Brassica napus',
    rol: 'principal', perenne: false, tbase_c: 5, gdd_ciclo: 2000,
    tmin_letal_c: -12, agua_mm: 500, kc: 0.90, koppen: ['Cfb', 'Cfa', 'Dfb'],
    nota: 'Cabeza de rotación de invierno: corta el ciclo de enfermedad que arrastra el cereal.',
  },
  {
    id: 'remolacha_azucarera', nombre: 'Remolacha azucarera', cientifico: 'Beta vulgaris',
    rol: 'principal', perenne: false, tbase_c: 3, gdd_ciclo: 2400,
    tmin_letal_c: -5, agua_mm: 600, kc: 1.00, koppen: ['Cfb', 'Cfa', 'Dfb'],
    nota: 'Raíz de suelo profundo y sin piedra; si se entra a cosechar con lluvia queda compactado.',
  },
  {
    id: 'lupulo', nombre: 'Lúpulo', cientifico: 'Humulus lupulus',
    rol: 'principal', perenne: true, tbase_c: 6, gdd_ciclo: 2000,
    tmin_letal_c: -25, agua_mm: 600, kc: 0.95, koppen: ['Cfb', 'Dfb'],
    nota: 'Trepa seis metros cada temporada sobre estructura fija: la inversión es el emparrado.',
  },
  {
    id: 'lino', nombre: 'Lino', cientifico: 'Linum usitatissimum',
    rol: 'principal', perenne: false, tbase_c: 5, gdd_ciclo: 1400,
    tmin_letal_c: -5, agua_mm: 450, kc: 0.85, koppen: ['Cfb', 'Dfb'],
    nota: 'Fibra o aceite según variedad; el textil se arranca de raíz, no se siega.',
  },
  {
    id: 'raigras', nombre: 'Raigrás perenne', cientifico: 'Lolium perenne',
    rol: 'cobertura', perenne: true, tbase_c: 4, gdd_ciclo: 0,
    tmin_letal_c: -18, agua_mm: 800, kc: 0.95, koppen: ['Cfb', 'Cfc', 'Csb', 'Dfb'],
    nota: 'Pastura de rotación corta: responde al pisoteo y al nitrógeno como pocas, y pide los dos.',
  },
  {
    id: 'pecan', nombre: 'Pecán', cientifico: 'Carya illinoinensis',
    rol: 'principal', perenne: true, tbase_c: 10, gdd_ciclo: 2800,
    tmin_letal_c: -25, agua_mm: 900, kc: 0.90, koppen: ['Cfa', 'Cwa', 'Dfa', 'BSk'],
    horas_frio: 400,
    nota: 'Verano largo y caliente con agua: más al norte cuaja igual, pero no llega a llenar la nuez.',
  },
  {
    id: 'arce_azucarero', nombre: 'Arce azucarero', cientifico: 'Acer saccharum',
    rol: 'principal', perenne: true, tbase_c: 5, gdd_ciclo: 0,
    tmin_letal_c: -35, agua_mm: 900, kc: 0.85, koppen: ['Dfb', 'Dfa', 'Cfb'],
    nota: 'La savia sube cuando la noche hiela y el día deshiela: sin esa alternancia no hay zafra.',
  },
  // ── Continental y frío (D, ET) ────────────────────────────────────────────
  {
    id: 'centeno', nombre: 'Centeno', cientifico: 'Secale cereale',
    rol: 'principal', perenne: false, tbase_c: 0, gdd_ciclo: 1700,
    tmin_letal_c: -25, agua_mm: 400, kc: 0.90, koppen: ['Dfb', 'Dfc', 'Cfb', 'BSk'],
    nota: 'El cereal del suelo pobre y el invierno duro; también cobertura de otoño.',
  },
  {
    id: 'cebada', nombre: 'Cebada', cientifico: 'Hordeum vulgare',
    rol: 'principal', perenne: false, tbase_c: 2, gdd_ciclo: 1400,
    tmin_letal_c: -12, agua_mm: 380, kc: 0.90, koppen: ['Dfb', 'Dfc', 'BSk', 'Csa', 'Cfb', 'ET'],
    nota: 'Ciclo más corto que el trigo: entra donde el verano es breve.',
  },
  {
    id: 'quinoa', nombre: 'Quinoa', cientifico: 'Chenopodium quinoa',
    rol: 'principal', perenne: false, tbase_c: 3, gdd_ciclo: 1300,
    tmin_letal_c: -4, agua_mm: 350, kc: 0.85, koppen: ['ET', 'BSk', 'Cwb', 'Dfb'],
    nota: 'De altura y de salobre: aguanta lo que casi ningún grano aguanta.',
  },
  {
    id: 'arandano', nombre: 'Arándano', cientifico: 'Vaccinium corymbosum',
    rol: 'principal', perenne: true, tbase_c: 6, gdd_ciclo: 1000,
    tmin_letal_c: -25, agua_mm: 700, kc: 0.90, koppen: ['Dfb', 'Cfb', 'Cfa'],
    horas_frio: 700,
    nota: 'Quiere suelo ácido y mucho frío invernal; no se adapta al pH alto.',
  },
  {
    id: 'aliso', nombre: 'Aliso', cientifico: 'Alnus glutinosa',
    rol: 'cerco', perenne: true, tbase_c: 5, gdd_ciclo: 0,
    tmin_letal_c: -30, agua_mm: 900, kc: 1.00, koppen: ['Dfb', 'Dfc', 'Cfb'],
    nota: 'Fija nitrógeno y sostiene la barranca del arroyo con la raíz.',
  },

  {
    id: 'alforfon', nombre: 'Alforfón / trigo sarraceno', cientifico: 'Fagopyrum esculentum',
    rol: 'principal', perenne: false, tbase_c: 7, gdd_ciclo: 1000,
    tmin_letal_c: 0, agua_mm: 400, kc: 0.80, koppen: ['Dfb', 'Dfc', 'Cfb'],
    nota: 'Setenta días en suelo pobre y ácido: tapa el hueco que deja un cultivo perdido.',
  },
  {
    id: 'espino_amarillo', nombre: 'Espino amarillo', cientifico: 'Hippophae rhamnoides',
    rol: 'cerco', perenne: true, tbase_c: 5, gdd_ciclo: 0,
    tmin_letal_c: -40, agua_mm: 400, kc: 0.50, koppen: ['Dfb', 'Dfc', 'Cfb', 'BSk'],
    nota: 'Fija nitrógeno y sujeta duna o talud salino donde ningún frutal se queda parado.',
  },
  {
    id: 'arroz_salvaje', nombre: 'Arroz salvaje / manoomin', cientifico: 'Zizania palustris',
    rol: 'principal', perenne: false, tbase_c: 10, gdd_ciclo: 1800,
    tmin_letal_c: 0, agua_mm: 900, kc: 1.05, koppen: ['Dfb', 'Dfa'],
    nota: 'Crece en lago poco hondo de agua limpia y se cosecha desde canoa: no es cultivo de tierra.',
  },
  // ── Árido y semiárido (B) ─────────────────────────────────────────────────
  {
    id: 'datilera', nombre: 'Palmera datilera', cientifico: 'Phoenix dactylifera',
    rol: 'sombra', perenne: true, tbase_c: 12, gdd_ciclo: 4000,
    tmin_letal_c: -5, agua_mm: 1800, kc: 0.95, koppen: ['BWh', 'BSh'],
    nota: 'Dosel del oasis: los pies en el agua, la cabeza en el fuego del sol.',
  },
  {
    id: 'granado', nombre: 'Granado', cientifico: 'Punica granatum',
    rol: 'asociado', perenne: true, tbase_c: 10, gdd_ciclo: 1700,
    tmin_letal_c: -10, agua_mm: 600, kc: 0.75, koppen: ['BWh', 'BSh', 'BSk', 'Csa'],
    horas_frio: 150,
    nota: 'Segundo estrato del oasis, bajo la palmera y sobre la huerta.',
  },
  {
    id: 'alfalfa', nombre: 'Alfalfa', cientifico: 'Medicago sativa',
    rol: 'cobertura', perenne: true, tbase_c: 5, gdd_ciclo: 0,
    tmin_letal_c: -20, agua_mm: 1000, kc: 0.95, koppen: ['BSk', 'BWk', 'Csa', 'Cfa', 'Dfb'],
    nota: 'Raíz profunda y forraje de corte; en árido sólo cierra con riego.',
  },
  {
    id: 'algarrobo_ar', nombre: 'Algarrobo criollo', cientifico: 'Prosopis alba',
    rol: 'sombra', perenne: true, tbase_c: 12, gdd_ciclo: 0,
    tmin_letal_c: -8, agua_mm: 400, kc: 0.50, koppen: ['BSh', 'BWh', 'BSk', 'Aw'],
    nota: 'Sombra, vaina, madera y nitrógeno en el monte seco.',
  },
  {
    id: 'cebolla', nombre: 'Cebolla', cientifico: 'Allium cepa',
    rol: 'principal', perenne: false, tbase_c: 5, gdd_ciclo: 1400,
    tmin_letal_c: -4, agua_mm: 450, kc: 1.00, koppen: ['BSk', 'BWh', 'Csa', 'Cfa', 'Cfb'],
    nota: 'Bulbifica por largo del día: la variedad tiene que ser de la latitud.',
  },
  {
    id: 'tamarugo', nombre: 'Tamarugo', cientifico: 'Prosopis tamarugo',
    rol: 'sombra', perenne: true, tbase_c: 12, gdd_ciclo: 0,
    tmin_letal_c: -4, agua_mm: 200, kc: 0.35, koppen: ['BWh', 'BWk', 'BSh', 'BSk'],
    nota: 'Vive de la napa salina, no de la lluvia: se planta donde hay agua abajo, no donde llueve.',
  },
  {
    id: 'berseem', nombre: 'Trébol de Alejandría (berseem)', cientifico: 'Trifolium alexandrinum',
    rol: 'cobertura', perenne: false, tbase_c: 5, gdd_ciclo: 1600,
    tmin_letal_c: -3, agua_mm: 700, kc: 1.00, koppen: ['BWh', 'BSh', 'BSk', 'Csa'],
    nota: 'Trébol de invierno bajo riego: cuatro cortes de forraje y nitrógeno antes del cultivo de verano.',
  },
];

/** Índice por id, para resolver las listas de las fichas. */
export const ESPECIES_POR_ID: Record<string, Especie> =
  Object.fromEntries(ESPECIES.map(e => [e.id, e]));

/**
 * Especies documentadas para una clase Köppen.
 *
 * Acepta la clase entera (`Csb`) y también el grupo suelto (`C`): una especie
 * declarada en `['A']` vale para `Af`, `Am` y `Aw`. Es lo que permite que el
 * catálogo cubra el mundo sin escribir las 30 clases en cada entrada.
 */
export function especiesDeKoppen(codigo: string): Especie[] {
  const grupo = codigo[0] ?? '';
  return ESPECIES.filter(e => e.koppen.some(k => k === codigo || k === grupo));
}

/** Resuelve ids de ficha a especies, salteando los que no existen. */
export function resolverEspecies(ids: string[]): Especie[] {
  return ids.map(id => ESPECIES_POR_ID[id]).filter((e): e is Especie => !!e);
}

// ─── Evaluación de una especie contra el clima del predio ────────────────────

export interface EvaluacionEspecie {
  especie: Especie;
  /** Meses en los que se puede iniciar el ciclo y llegar a cerrarlo. Vacío en
   *  perennes: ahí la pregunta no es cuándo sembrar sino si el sitio la banca. */
  siembra: number[];
  /** La especie cierra su ciclo (anual) o pasa el año (perenne) en este clima. */
  viable: boolean;
  /** Meses que tarda el ciclo desde la mejor fecha de inicio. 0 en perennes. */
  duracion_meses: number;
  /** Agua de riego que haría falta sobre la lluvia, en mm del ciclo. */
  riego_mm: number;
  /**
   * Por qué sí o por qué no. Son plantillas más valores y la pantalla las
   * cierra: una o dos oraciones enteras, nunca una partida. Ver `AVISOS`.
   */
  razon: Aviso[];
}

/**
 * Cruza una especie con los doce meses del predio.
 *
 * El criterio es el que usa cualquiera que planifica una temporada, en orden:
 * primero si la planta sobrevive —la mínima del mes contra su letal—, después
 * si junta el calor que su ciclo pide, y recién al final cuánta agua falta. Un
 * cultivo que no sobrevive no se salva con riego, así que el agua se calcula
 * pero no decide.
 */
export function evaluarEspecie(esp: Especie, meses: MesDato[]): EvaluacionEspecie {
  if (meses.length < 12) {
    return { especie: esp, siembra: [], viable: false, duracion_meses: 0, riego_mm: 0,
      razon: [{ clave: AVISOS.faltanDatos }] };
  }

  const deficitMes = (m: MesDato) => Math.max(0, m.etp_mm * esp.kc - m.precip_mm);

  // ── Perennes: manda el mes más frío, no la fecha de siembra ──────────────
  if (esp.perenne) {
    const masFrio = meses.reduce((b, m) => m.tmin_c < b.tmin_c ? m : b, meses[0]!);
    const gddAnual = meses.reduce((a, m, i) => a + Math.max(0, m.tmean_c - esp.tbase_c) * (DIAS_MES[i] ?? 30), 0);
    const deficit = Math.round(meses.reduce((a, m) => a + deficitMes(m), 0));

    if (masFrio.tmin_c < esp.tmin_letal_c) {
      return { especie: esp, siembra: [], viable: false, duracion_meses: 0, riego_mm: deficit,
        razon: [{ clave: AVISOS.inviernoDuro, datos: {
          min: formatearDecimales(masFrio.tmin_c, 0), letal: esp.tmin_letal_c } }] };
    }
    if (esp.gdd_ciclo > 0 && gddAnual < esp.gdd_ciclo) {
      return { especie: esp, siembra: [], viable: false, duracion_meses: 0, riego_mm: deficit,
        razon: [{ clave: AVISOS.sinCalor, datos: {
          gdd: Math.round(gddAnual), pide: esp.gdd_ciclo } }] };
    }

    // La tercera forma de fallar, y la que faltaba: el caduco que pasa el
    // invierno y junta el calor, y aun así no cuaja porque el invierno fue
    // tibio. Un manzano en Miami cumple las dos condiciones de arriba. Éste es
    // el único caso en que sobra clima y falta frío, así que va después.
    if (esp.horas_frio !== undefined) {
      const frio = calcularHorasFrio(meses);
      if (frio && frio.total < esp.horas_frio) {
        const holgado = frio.total >= esp.horas_frio * 0.8;
        if (!holgado) {
          return { especie: esp, siembra: [], viable: false, duracion_meses: 0, riego_mm: deficit,
            razon: [{ clave: AVISOS.inviernoTibio, datos: {
              horas: frio.total, pide: esp.horas_frio } }] };
        }
        return { especie: esp, siembra: [], viable: true, duracion_meses: 0, riego_mm: deficit,
          razon: [{ clave: AVISOS.frioJusto, datos: {
            horas: frio.total, pide: esp.horas_frio } }] };
      }
    }

    return { especie: esp, siembra: [], viable: true, duracion_meses: 0, riego_mm: deficit,
      razon: [deficit > 0
        ? { clave: AVISOS.perenneRiego, datos: { mm: deficit } }
        : { clave: AVISOS.perenneLluvia }] };
  }

  // ── Anuales: buscar de qué meses se puede arrancar y cerrar ──────────────
  let mejorDuracion = 0;
  let mejorRiego = 0;
  const siembra: number[] = [];

  for (let inicio = 0; inicio < 12; inicio++) {
    let gdd = 0, riego = 0, k = 0, muere = false;
    for (; k < 12; k++) {
      const m = meses[(inicio + k) % 12]!;
      if (m.tmin_c < esp.tmin_letal_c) { muere = true; break; }
      gdd += Math.max(0, m.tmean_c - esp.tbase_c) * (DIAS_MES[(inicio + k) % 12] ?? 30);
      riego += deficitMes(m);
      if (gdd >= esp.gdd_ciclo) { k++; break; }
    }
    if (muere || gdd < esp.gdd_ciclo) continue;
    siembra.push(inicio);
    if (mejorDuracion === 0 || k < mejorDuracion) { mejorDuracion = k; mejorRiego = Math.round(riego); }
  }

  if (siembra.length === 0) {
    // Distinguir las dos formas de fallar, que piden decisiones distintas: si
    // sobra frío se cambia la especie, si falta calor se cambia el ciclo.
    const gddLibre = meses.reduce((a, m, i) =>
      m.tmin_c < esp.tmin_letal_c ? a : a + Math.max(0, m.tmean_c - esp.tbase_c) * (DIAS_MES[i] ?? 30), 0);
    return { especie: esp, siembra: [], viable: false, duracion_meses: 0, riego_mm: 0,
      razon: [gddLibre === 0
        ? { clave: AVISOS.niUnMes }
        : { clave: AVISOS.ventanaCorta, datos: {
            gdd: Math.round(gddLibre), pide: esp.gdd_ciclo } }] };
  }

  const nombres = siembra.map(i => MESES[i] ?? '').filter(Boolean);
  const ventana: Aviso = nombres.length >= 11
    ? { clave: AVISOS.todoElAnio }
    : nombres.length === 1
      ? { clave: AVISOS.desdeUnMes, rotulos: { mes: nombres[0] ?? '' } }
      : { clave: AVISOS.desdeVarios,
          rotulos: { mes: nombres[0] ?? '' }, datos: { n: nombres.length } };

  return {
    especie: esp, siembra, viable: true,
    duracion_meses: mejorDuracion, riego_mm: mejorRiego,
    razon: [ventana, mejorRiego > 0
      ? { clave: AVISOS.cierraConRiego, datos: { meses: mejorDuracion, mm: mejorRiego } }
      : { clave: AVISOS.cierraSinRiego, datos: { meses: mejorDuracion } }],
  };
}

// ─── El bloque que se muestra: qué plantar acá ───────────────────────────────

export interface BloqueEcorregion {
  /**
   * De dónde salió la lista, y es lo primero que hay que poder leer.
   *
   * `ficha` es la lista curada de la ecorregión. `koppen` es el catálogo por
   * clase climática, más grueso, para la ecorregión que todavía no la tiene.
   * Los otros dos son el caso que faltaba: la ficha **declara** que no lleva
   * lista, y entonces el catálogo climático se sigue ofreciendo —el predio
   * puede estar en el borde del polígono— pero deja de presentarse como si acá
   * fuera cuestión de tiempo. Ver `SinCultivos` en `lib/biomaTipos.ts`.
   */
  origen: 'ficha' | 'koppen' | 'koppen_no_corresponde' | 'koppen_otro_uso';
  /** Todas las evaluadas, ordenadas por rol y con las viables primero. */
  evaluadas: EvaluacionEspecie[];
  /** Agrupadas por rol, ya ordenadas, para armar el diseño de un vistazo. */
  porRol: Array<{ rol: RolEspecie; especies: EvaluacionEspecie[] }>;
  viables: number;
  /** Plantillas más valores; vacío cuando mandó la ficha. Ver `AVISOS`. */
  aviso: Aviso[];
  /**
   * Especies que la ficha **no** nombra y que el clima del predio sí banca.
   *
   * Existe porque la lista de la ficha era una lista cerrada, y eso tiene una
   * falla que no se ve: el borde de una ecorregión de RESOLVE no es el borde de
   * un sistema productivo. Un cafetal del Quindío puede caer en el polígono del
   * valle seco de al lado, y entonces la respuesta correcta —café— quedaba
   * imposible de alcanzar, no porque el clima no diera sino porque la lista no
   * lo tenía.
   *
   * Va aparte y no mezclado a propósito, porque son dos afirmaciones distintas:
   * la de la ficha es «acá se cultiva esto», documentado para esta ecorregión; y
   * ésta es «el clima de acá lo permite», que es más flojo y más ancho. Fundirlas
   * convertiría nueve cultivos curados en cuarenta genéricos.
   *
   * Vacío cuando la lista salió del clima (ahí ya está todo) y cuando ninguna
   * especie de más da viable.
   */
  tambienPorClima: EvaluacionEspecie[];
}

/**
 * Tope de especies en `tambienPorClima`.
 *
 * Es una lista secundaria: si se muestra entera, en un clima tropical son
 * cuarenta filas debajo de nueve y el bloque curado se pierde de vista. Doce
 * alcanzan para tapar el agujero del polígono mal asignado sin dar vuelta la
 * jerarquía de la pantalla.
 */
export const TOPE_TAMBIEN_POR_CLIMA = 12;

/**
 * Qué se planta en este predio y con qué se acompaña.
 *
 * Recibe los ids que declara la ficha del ecosistema cuando los tiene; si no
 * los tiene, cae al catálogo por clase Köppen. Esa caída importa: sin ella, un
 * predio de una ecorregión todavía sin curar se quedaría con la sección vacía,
 * cuando el clima ya alcanza para decir algo cierto.
 *
 * Cuando la ficha sí tiene lista, además se devuelve en `tambienPorClima` lo que
 * el clima banca y la ficha no nombra. La lista de la ficha dejó de ser una
 * lista cerrada, porque el borde de un polígono de RESOLVE no es el borde de un
 * sistema productivo: ver el comentario de ese campo.
 *
 * Y la caída al clima dejó de tener un solo motivo. Hasta el 22/11/2026 toda
 * ficha sin lista recibía el mismo aviso —«la ecorregión todavía no tiene su
 * lista curada… verificá con quien cultive en tu zona»—, que en un manglar o
 * en el Rub al-Jali es falso en el sentido más tranquilizador: ahí no es que
 * falte curar, es que la pregunta agrícola no corresponde, y no hay a quién
 * preguntarle porque nadie cultiva. Si la ficha declara `sinCultivos`, el aviso
 * lo dice con las palabras de la ficha. Ver `SinCultivos`.
 */
/**
 * El orden con el que se **dibuja** una lista de especies: primero las que
 * cierran en este clima, después alfabético por el nombre ya traducido.
 *
 * Vive acá y no en la pantalla porque es la otra mitad del `ordenar` de
 * `bloqueEcorregion`, y las dos mitades se leen juntas: el motor devuelve un
 * orden estable e igual en todos los idiomas —por `id`— y esto lo vuelve
 * alfabético en el idioma que se esté hablando. «Durazno» y «Pessegueiro» no
 * caen ni cerca en la lista, así que ordenar por la clave castellana deja una
 * lista portuguesa desordenada, con toda la cobertura en verde.
 *
 * `nombre` es el traductor y entra como parámetro para que esta lib no cargue
 * con el catálogo: es el mismo patrón que `interpolar` en las plantillas. El
 * default es la identidad, así que sin traductor ordena el castellano.
 *
 * `locale` es criterio de cotejo y no de idioma: la ñ y la ç no caen en el
 * mismo lugar en castellano y en portugués.
 */
export function ordenVisible(
  nombre: (clave: string) => string = (c) => c,
  locale = 'es',
): (a: EvaluacionEspecie, b: EvaluacionEspecie) => number {
  return (a, b) =>
    Number(b.viable) - Number(a.viable) ||
    nombre(a.especie.nombre).localeCompare(nombre(b.especie.nombre), locale);
}

export function bloqueEcorregion(
  meses: MesDato[],
  koppenCodigo: string,
  idsFicha?: string[],
  sinCultivos?: SinCultivos | null,
): BloqueEcorregion | null {
  const deFicha = idsFicha?.length ? resolverEspecies(idsFicha) : [];
  const lista = deFicha.length ? deFicha : especiesDeKoppen(koppenCodigo);
  if (lista.length === 0) return null;

  const rango = (e: EvaluacionEspecie) => ORDEN_ROL.indexOf(e.especie.rol);
  // El tercer criterio es el `id` y no el nombre, y el cambio es de la 2d-28.
  //
  // Un orden alfabético calculado sobre el castellano es el orden equivocado
  // en cualquier otro idioma: «Durazno» y «Pessegueiro» no caen ni cerca, y
  // una lista que dice estar ordenada y no lo está se lee como un error de la
  // app. Pero un motor puro no puede traducir --no tiene el catálogo ni sabe
  // en qué idioma se va a leer--, así que acá se devuelve el orden que un
  // motor sí puede garantizar: **estable y el mismo en todos los idiomas**. El
  // alfabético lo hace la pantalla sobre el nombre ya traducido, que es la
  // misma regla que la inicial del mes de la 2d-27.
  //
  // Y tiene una consecuencia buena en `tambienPorClima`, que se corta en
  // `TOPE_TAMBIEN_POR_CLIMA`: el corte cae sobre un orden que no depende del
  // idioma, así que la lista muestra **las mismas especies** en castellano y
  // en portugués. Con el orden por nombre, cambiar de idioma podía cambiar
  // qué entraba en el tope.
  const ordenar = (xs: EvaluacionEspecie[]) => xs.sort((a, b) =>
    Number(b.viable) - Number(a.viable) || rango(a) - rango(b) ||
    a.especie.id.localeCompare(b.especie.id));

  const evaluadas = ordenar(lista.map(e => evaluarEspecie(e, meses)));

  const porRol = ORDEN_ROL
    .map(rol => ({ rol, especies: evaluadas.filter(e => e.especie.rol === rol) }))
    .filter(g => g.especies.length > 0);

  const viables = evaluadas.filter(e => e.viable).length;

  // Sólo tiene sentido cuando mandó la ficha: si la lista salió del clima, esto
  // sería la misma lista otra vez. Y sólo entran las viables: una especie que el
  // clima no banca y la ficha no nombra no tiene ningún motivo para estar.
  const enFicha = new Set(lista.map(e => e.id));
  const tambienPorClima = deFicha.length
    ? ordenar(
        especiesDeKoppen(koppenCodigo)
          .filter(e => !enFicha.has(e.id))
          .map(e => evaluarEspecie(e, meses))
          .filter(e => e.viable),
      ).slice(0, TOPE_TAMBIEN_POR_CLIMA)
    : [];

  // El aviso de la caída al clima, que es distinto según por qué se cayó. El
  // texto de `sin_curar` es el original y sigue siendo el correcto para ese
  // caso: ahí sí hay a quién preguntarle.
  const avisoDeLaCaida = (): Aviso[] => {
    if (!sinCultivos || sinCultivos.motivo === 'sin_curar') {
      return [{ clave: AVISOS.sinCurar }];
    }
    const cabeza: Aviso = sinCultivos.motivo === 'otro_uso'
      ? { clave: AVISOS.otroUso,
          rotulos: { uso: sinCultivos.uso ?? USO_SIN_NOMBRE } }
      : { clave: AVISOS.noCorresponde };
    return [cabeza, {
      clave: AVISOS.colaDelClima, rotulos: { detalle: sinCultivos.detalle },
    }];
  };

  const origen: BloqueEcorregion['origen'] = deFicha.length
    ? 'ficha'
    : sinCultivos && sinCultivos.motivo !== 'sin_curar'
      ? (sinCultivos.motivo === 'otro_uso' ? 'koppen_otro_uso' : 'koppen_no_corresponde')
      : 'koppen';

  return {
    origen,
    evaluadas, porRol, viables, tambienPorClima,
    aviso: deFicha.length ? [] : avisoDeLaCaida(),
  };
}

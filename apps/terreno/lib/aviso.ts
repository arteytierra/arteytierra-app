/**
 * El aviso: lo que devuelve un motor que tiene algo que decir.
 *
 * ── Por qué existe ──────────────────────────────────────────────────────────
 *
 * Un motor no escribe oraciones. La regla salió de la 2d-2, con el balance
 * hídrico del suelo, y el argumento vale para cualquiera: una función que
 * devuelve «Las dos lluvias difieren 59 % (595 mm contra 943 mm)» **no se
 * puede traducir**, porque la oración sale armada con los números adentro y no
 * hay clave estable que buscar en el catálogo.
 *
 * Las dos salidas fáciles son peores. Pasarle un traductor al motor lo vuelve
 * impuro y hace que su resultado dependa del idioma de la pantalla, que es
 * justo lo que no puede pasar con algo que se guarda en un proyecto o que sale
 * en un informe. Y partir la oración en pedazos deja fragmentos, que no se
 * traducen: en otro idioma la concordancia cae en otro lugar de la frase.
 *
 * Así que el motor **no termina la oración**: declara sus plantillas en una
 * tabla con nombre, una oración por línea, y devuelve la plantilla más los
 * valores. La pantalla la cierra con `traducirAviso` de `lib/textos/index.ts`.
 *
 * ── Tres clases de valor, y sólo una se traduce ─────────────────────────────
 *
 * Los **números** pasan tal cual. Las **citas** —«FAO Soils Bulletin 52,
 * §A.1.1»— tampoco se traducen, nunca, porque una cita traducida deja de poder
 * buscarse, que es para lo único que está. Los **rótulos** —el nombre de un
 * mes, el nombre de un rumbo— sí. De ahí que `datos` y `rotulos` sean dos
 * campos y no uno.
 *
 * Y un rótulo puede ser **uno o varios**, por eso `rotulos` acepta un arreglo.
 * Una oración como «dos meses del predio quedan afuera (enero, febrero)» trae
 * una lista adentro, y una lista **ya unida** no se traduce: «enero, febrero»
 * no es una entrada de catálogo ni puede serlo, porque las combinaciones son
 * 2^12. Así que el motor manda los rótulos sueltos y el borde traduce cada uno
 * y después une. Es el mismo argumento que el de no partir la oración: unir es
 * una decisión de idioma, y se toma del lado del idioma.
 *
 * ── El modo de falla propio, que el guardia no ve ───────────────────────────
 *
 * Si la plantilla dice `{ciclos}` y el motor no manda `ciclos`, la pantalla
 * imprime `{ciclos}` tal cual. El guardia de cobertura compara las marcas del
 * castellano con las del portugués, que es otra cosa: las dos pueden coincidir
 * y faltar el dato igual. Eso se mira con un test por motor, que recorre todas
 * las ramas y exige que cada aviso devuelto tenga valor para cada marca —y que
 * los avisos **declarados** y los **alcanzables** sean el mismo conjunto—.
 *
 * ── Por qué está acá y no en el motor que lo estrenó ────────────────────────
 *
 * Nació adentro de `balanceHidrico.ts`, que fue el primer motor en necesitarlo.
 * `alero.ts` es el segundo, y un tipo que dos módulos comparten importándolo
 * uno del otro no es un contrato: es una dependencia de más. El segundo uso es
 * donde el patrón se vuelve contrato, así que vive acá. `balanceHidrico.ts` lo
 * re-exporta para no romper a quien ya lo importaba de ahí.
 */
import { interpolar, type Traductor } from '@arteytierra/i18n/catalogo';
import type { Locale } from '@arteytierra/i18n/config';
import { formatearNumero } from '@arteytierra/i18n/numeros';
import { fechaCorta } from './fechaCorta';

export interface Aviso {
  /** El castellano con marcas `{asi}`. Es la clave del catálogo. */
  clave:    string;
  /** Números y citas: van tal cual. */
  datos?:   Readonly<Record<string, string | number>>;
  /**
   * Texto de pantalla metido adentro de la oración: se traduce en el borde.
   * Un arreglo es una lista de rótulos, que el borde traduce uno por uno y
   * une él: ver el encabezado.
   */
  rotulos?: Readonly<Record<string, string | readonly string[]>>;
  /**
   * Con qué se une la lista de rótulos de **esta** oración, escrito en
   * castellano. Por defecto `UNION_DE_LISTA`.
   *
   * Existe porque no toda lista se lee como una enumeración. «Arranca con
   * clima y agua» une con una conjunción, y una conjunción es una palabra:
   * en portugués es «e». El borde la pasa por el traductor como cualquier
   * otro texto de pantalla, así que acá va el castellano y nada más.
   * Para un separador que no es una palabra —`'; '`, `' → '`— el traductor
   * devuelve la clave tal cual, que es lo correcto.
   */
  union?:   string;
}

/** Con qué se unen los rótulos de una lista. Acá y en el borde, el mismo. */
export const UNION_DE_LISTA = ', ';

/** La conjunción, para una lista que se lee como prosa y no como enumeración. */
export const UNION_Y = ' y ';

/**
 * Con qué se unen las oraciones de un párrafo. Acá y en el borde, el mismo.
 *
 * Un párrafo de varias oraciones no es lo mismo que una oración partida, y la
 * diferencia es la que hace que esto no contradiga el encabezado: cada
 * elemento es una oración **entera**, con sujeto y punto final, así que se
 * puede traducir sola. Lo pidió `AvisoCalculo` en la 2d-22, donde un detalle
 * se armaba pegando cuatro pedazos —uno con sus propios números, dos de
 * otros módulos— y ninguno podía ser un rótulo, porque un rótulo vuelve a
 * pasar por el traductor **sin datos**.
 */
export const UNION_DE_ORACIONES = ' ';

/**
 * El aviso en castellano, que es lo que la pantalla imprimía antes.
 *
 * Existe por dos motivos y los dos importan. Uno: las pantallas que todavía no
 * hablan más de un idioma no tienen por qué enterarse de nada —ya no queda
 * ninguna que imprima avisos: el informe dejó de serlo en la 2d-34, el anexo
 * del modelo declarado en la 2d-37 y las tres entregas de papel en la 2d-38—.
 * Dos: es con lo que los tests comprueban que el castellano no se movió ni una
 * letra al volverse plantilla, y para eso va a seguir haciendo falta.
 */
/**
 * Un aviso que puede venir de un proyecto guardado antes de que su motor
 * adoptara este contrato.
 *
 * El caso no es teórico y aparece recién cuando el motor que se convierte
 * guarda su resultado. `ResultadoPatron` viaja en `panel_inputs` del proyecto
 * —con su nota, su lectura, la nota de la banda y los motivos de aptitud— y
 * un patrón guardado antes trae esas oraciones **ya terminadas en
 * castellano**: no hay clave que buscar, porque la oración se armó con los
 * números adentro el día que se calculó.
 *
 * Lo que corresponde con ese texto es imprimirlo tal cual, que es lo que pasa
 * al envolverlo en una clave que el catálogo no tiene. No se traduce ni se
 * recalcula solo: las líneas que están en el plano son del usuario y el
 * veredicto que las acompaña se midió ese día. La pantalla ofrece recalcular,
 * y recién ahí el motor devuelve plantillas.
 */
export function avisoGuardado(x: Aviso | string): Aviso {
  return typeof x === 'string' ? { clave: x } : x;
}

/** Lo mismo para un campo que puede ser uno, varios o ninguno. */
export function avisosGuardados(
  x: Aviso | string | ReadonlyArray<Aviso | string> | null | undefined,
): Aviso[] {
  if (x == null) return [];
  return (Array.isArray(x) ? x : [x as Aviso | string]).map(avisoGuardado);
}

/** El párrafo en castellano, para las pantallas que todavía hablan uno solo. */
export function textoDeParrafo(as: readonly Aviso[]): string {
  return as.map(textoDeAviso).join(UNION_DE_ORACIONES);
}

export function textoDeAviso(a: Aviso): string {
  const rotulos: Record<string, string> = {};
  for (const [k, v] of Object.entries(a.rotulos ?? {})) {
    rotulos[k] = Array.isArray(v) ? v.join(a.union ?? UNION_DE_LISTA) : (v as string);
  }
  return interpolar(a.clave, { ...a.datos, ...rotulos });
}

/**
 * El mismo aviso con los decimales y las fechas escritos para leerlos.
 *
 * Un motor manda `0.45` y `2026-11-02`, que es lo que corresponde: escribir
 * «0,45» y «2 nov 2026» es decisión del idioma y se toma de este lado. Un entero
 * lleva separador de miles recién desde 10.000: abajo de eso puede ser un año, y
 * «2.026» no lo es. `decimales` los fija cuando el número los lleva siempre, como
 * un índice: 0,50 y no 0,5.
 *
 * No está adentro de `textoDeAviso` ni de `traducirAviso` porque varios motores
 * viejos mandan parte de sus números ya escritos con `toFixed`, y corregir sólo
 * la otra parte dejaría los dos signos en la misma oración —«20.0 EV ÷ 0,7»—,
 * que es peor que cualquiera de los dos. La usan las pantallas de los motores
 * que mandan **todos** sus números como número: el pronóstico, el espejo de
 * agua, la vegetación y la regeneración.
 */
export function paraLeer(
  a: Aviso,
  { locale, decimales, t }: { locale?: Locale; decimales?: number; t?: Traductor } = {},
): Aviso {
  if (!a.datos) return a;
  const datos: Record<string, string | number> = {};
  for (const [k, v] of Object.entries(a.datos)) {
    if (typeof v === 'number' && !Number.isInteger(v)) {
      datos[k] = formatearNumero(v, locale, decimales === undefined ? undefined : { decimales });
    } else if (typeof v === 'number' && Math.abs(v) >= 10_000) {
      datos[k] = formatearNumero(v, locale);
    } else if (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v)) {
      datos[k] = fechaCorta(v, t);
    } else {
      datos[k] = v;
    }
  }
  return { ...a, datos };
}

/**
 * La unidad no se separa de su número al cortar el renglón: en un teléfono
 * «46 %» quedaba con el signo solo abajo. Va sobre la oración ya escrita, así que
 * sirve para cualquier idioma.
 */
export const sinPartir = (texto: string): string =>
  texto.replace(/(\d) (?=(?:%|°C|mm|cm|km|ha|m³|m²|m|t|kg)(?![\p{L}\p{N}]))/gu, '$1\u00a0');

/** Un aviso en castellano, listo para leer. En el idioma de la pantalla, `oracionEn`. */
export const oracion = (a: Aviso, opciones: { decimales?: number } = {}): string =>
  sinPartir(textoDeAviso(paraLeer(a, opciones)));

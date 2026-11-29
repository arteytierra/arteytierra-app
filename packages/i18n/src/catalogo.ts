import { DEFAULT_LOCALE, type Locale } from './config';

/**
 * Traducción con el castellano como clave.
 *
 * La decisión de diseño de la fase 2, y la que hace que el refactor sea
 * mecánico en vez de un rebautismo de 4.000 cadenas: **la clave es el texto
 * en castellano**, no un identificador inventado.
 *
 * ```tsx
 * <p>{t('Ingresá para acceder a la herramienta')}</p>
 * ```
 *
 * Tres cosas se siguen de eso, y las tres importan:
 *
 * 1. **El componente se sigue leyendo.** Con claves tipo
 *    `login.subtitulo.ayuda` hay que ir a buscar a otro archivo qué dice la
 *    pantalla, y una clave que deja de describir su texto es la misma clase
 *    de mentira silenciosa que una magnitud escrita dos veces.
 * 2. **Lo que falta degrada a castellano solo.** Sin entrada en el catálogo,
 *    `t()` devuelve la clave, que ya es la oración correcta en el idioma de
 *    la casa. No hay pantalla vacía ni `undefined`, que es lo que pasa con
 *    claves cuando una se escribe mal.
 * 3. **Se puede medir.** El castellano del componente y la clave del
 *    catálogo son la misma cadena, así que un test puede exigir cobertura
 *    del 100 % sobre los archivos ya migrados y gritar si alguien edita el
 *    texto de la pantalla y se olvida del catálogo. Ver
 *    `tests/unit/estetica/textos.test.ts`.
 *
 * El precio es que editar una coma del castellano invalida la traducción:
 * por eso el test de huérfanos existe y es la mitad importante del contrato.
 */
export type Catalogo = Readonly<Record<string, string>>;

/** Valores que se pueden interpolar en `{clave}`. */
export type Valores = Readonly<Record<string, string | number>>;

const MARCA = /\{([a-zA-Z][a-zA-Z0-9_]*)\}/g;

/**
 * Las marcas `{asi}` que tiene una cadena, en orden y sin repetir.
 *
 * Lo usa el guardia: si la traducción perdió una marca, el número que iba
 * ahí **desaparece de la pantalla** sin que nada se ponga rojo. Es el mismo
 * riesgo que la fase 1 sacó de la prosa, una capa más arriba.
 */
export function marcasDe(texto: string): string[] {
  const out: string[] = [];
  for (const m of texto.matchAll(MARCA)) {
    const k = m[1];
    if (k && !out.includes(k)) out.push(k);
  }
  return out;
}

/** Reemplaza `{clave}` por su valor. Una marca sin valor queda como está. */
export function interpolar(texto: string, valores?: Valores): string {
  if (!valores) return texto;
  return texto.replace(MARCA, (crudo, clave: string) => {
    const v = valores[clave];
    return v === undefined ? crudo : String(v);
  });
}

/**
 * Traduce una cadena castellana con el catálogo dado.
 *
 * Sin catálogo, o sin entrada, devuelve el castellano: es la degradación
 * que la casa pide —nunca un hueco, nunca un identificador crudo—.
 */
export function traducir(
  catalogo: Catalogo | null | undefined,
  es: string,
  valores?: Valores,
): string {
  const t = catalogo?.[es];
  return interpolar(t && t.trim() ? t : es, valores);
}

// ─── Énfasis dentro de la oración ───────────────────────────────────────────

/** Un tramo de una oración con énfasis: el texto y si va resaltado. */
export interface Tramo {
  texto: string;
  fuerte: boolean;
}

const ENFASIS = /\*([^*\n]+)\*/g;

/**
 * Parte una oración con énfasis `*así*` en tramos.
 *
 * ## Por qué existe
 *
 * Los paneles de acequia resaltan el término o el número en medio de la
 * oración: «colocalo **a escala real** sobre el mapa», 215 `<b>` repartidos
 * por los paneles técnicos. Eso deja dos salidas malas y hay que evitar las
 * dos. Partir la oración en tres literales —antes, lo resaltado, después— la
 * vuelve intraducible: ningún idioma garantiza ese orden, y el guardia de
 * cobertura no puede encontrar una oración que no existe como literal.
 * Mandar la traducción a `dangerouslySetInnerHTML` es peor: sería inyectar
 * markup desde un archivo de datos.
 *
 * Así que la oración viaja entera, con el énfasis marcado adentro, y se parte
 * al dibujarla. La marca es un asterisco simple porque ninguna prosa de la
 * app usa asteriscos (verificado antes de elegirla).
 *
 * ## Qué pasa con una marca mal cerrada
 *
 * Nada: el asterisco solitario se muestra tal cual, igual que una `{marca}`
 * sin valor. Degradar mostrando un asterisco de más es visible y se arregla;
 * comerse el resto de la oración sería la clase de mentira silenciosa que
 * esta cañería existe para no cometer.
 */
export function partirEnfasis(texto: string): Tramo[] {
  const out: Tramo[] = [];
  let i = 0;
  for (const m of texto.matchAll(ENFASIS)) {
    const antes = texto.slice(i, m.index);
    if (antes) out.push({ texto: antes, fuerte: false });
    out.push({ texto: m[1] ?? '', fuerte: true });
    i = m.index + m[0].length;
  }
  const resto = texto.slice(i);
  if (resto || out.length === 0) out.push({ texto: resto, fuerte: false });
  return out;
}

/** El tipo de la función que recibe cada pantalla. */
export type Traductor = (es: string, valores?: Valores) => string;

/**
 * La función `t` de un idioma.
 *
 * Para el idioma de la casa devuelve una función que sólo interpola, sin
 * tocar ningún catálogo: así el castellano no paga nada por existir la
 * traducción.
 */
export function traductor(
  locale: Locale,
  catalogos: Partial<Record<Locale, Catalogo>>,
): Traductor {
  if (locale === DEFAULT_LOCALE) return (es, valores) => interpolar(es, valores);
  const catalogo = catalogos[locale];
  return (es, valores) => traducir(catalogo, es, valores);
}

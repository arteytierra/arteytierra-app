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

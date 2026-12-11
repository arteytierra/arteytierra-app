/**
 * Una oración traducida con `*lo resaltado*` dibujado donde se le indique.
 *
 * ## Por qué vive en su propio archivo y no en `contextoIdioma.tsx`
 *
 * Nació ahí, al lado de `useTextosRicos()`, y era el lugar natural mientras
 * todo lo que resaltaba algo adentro de una frase fuera un panel del mapa. La
 * 2d-35 rompió ese supuesto: la guía de uso es una **página de servidor** —es
 * texto público y se prerenderiza— y tiene cuatro oraciones con una palabra en
 * negrita o en bastardilla en el medio.
 *
 * `contextoIdioma.tsx` arranca con `'use client'`, así que todo lo que exporta
 * es una referencia de cliente: un componente de servidor que importe `rico`
 * de ahí no recibe la función, recibe el proxy, y revienta al llamarlo. Y la
 * salida fácil —copiar las seis líneas en la página— es la falla que este repo
 * ya cometió tres veces entre el guardia y `medir-cascara.py`: **el mismo
 * criterio escrito en dos archivos se corrige una vez y sigue mal en el
 * otro.**
 *
 * Entonces el archivo no lleva directiva y lo importan los dos lados: en el
 * cliente viaja en el bundle, como antes, y en el servidor corre en el
 * servidor. `contextoIdioma.tsx` lo sigue reexportando para que nada de lo que
 * ya lo usaba tenga que enterarse.
 *
 * El porqué del contrato —una oración entera con el énfasis marcado adentro,
 * en vez de tres literales o de `dangerouslySetInnerHTML`— está en
 * `partirEnfasis`, en `packages/i18n/src/catalogo.ts`.
 */
import { Fragment, type ReactNode } from 'react';
import { partirEnfasis, type Traductor, type Valores } from '@arteytierra/i18n/catalogo';

/** Una oración traducida, con `*lo resaltado*` dibujado como se le indique. */
export type TraductorRico = (
  es: string,
  valores?: Valores,
  /** Cómo se dibuja lo resaltado. Por defecto, `<b>`. */
  fuerte?: (texto: string) => ReactNode,
) => ReactNode;

/**
 * Lo mismo que `useTextosRicos()`, pero con el traductor a la vista.
 *
 * **Lo necesita quien monta el proveedor.** Un componente no puede leer el
 * contexto que él mismo provee: arriba de él no hay ninguno, así que el hook
 * le devolvería castellano siempre, en silencio y sin que nada se ponga rojo.
 * `MapaTerrenoApp` está en ese caso: tiene el `locale` como prop —es de ahí de
 * donde sale el de todos los demás—, arma su `t` con `textos(locale)` y llama
 * a esta función. Los paneles que cuelgan abajo usan el hook.
 *
 * Y lo necesita también quien no tiene contexto porque no tiene navegador: una
 * página de servidor resuelve el idioma, arma su `t` y llama a esto.
 */
export function rico(
  t: Traductor,
  es: string,
  valores?: Valores,
  fuerte?: (texto: string) => ReactNode,
): ReactNode {
  const tramos = partirEnfasis(t(es, valores));
  if (tramos.length === 1) return tramos[0]?.texto ?? '';
  return tramos.map((tr, i) => (
    <Fragment key={i}>
      {tr.fuerte ? (fuerte ? fuerte(tr.texto) : <b>{tr.texto}</b>) : tr.texto}
    </Fragment>
  ));
}

'use client';
/**
 * En qué idioma habla la parte cliente de acequia.
 *
 * Por qué existe: la fase 2a tradujo el camino de la cuenta, donde cada
 * pantalla es un componente de servidor que resuelve el idioma y le pasa
 * `locale` al formulario que cuelga abajo. Un prop, un nivel. El mapa no se
 * parece a eso: son ciento cincuenta paneles que cuelgan de ramas distintas de
 * `MapaTerrenoApp`, a cuatro y cinco niveles de profundidad, y ninguno
 * necesita el idioma para calcular nada —sólo para nombrar lo que muestra—.
 * Pasar un prop `locale` por cada capa intermedia habría sumado ruido en
 * archivos que no tienen nada que ver con idiomas, y el archivo grande ya es
 * demasiado grande.
 *
 * Es el mismo razonamiento, y a propósito la misma forma, que
 * `lib/contextoRelieve.tsx`: un dato que viaja al fondo del árbol y que nadie
 * del medio usa va por contexto.
 *
 * ## El default es el castellano, y es la mitad del punto
 *
 * Un panel que se renderice fuera del proveedor no se rompe ni muestra una
 * clave cruda: muestra la oración en castellano, que es exactamente el texto
 * que tiene escrito en el JSX. Es la misma degradación que la de una entrada
 * que falta en el catálogo (ver `packages/i18n/src/catalogo.ts`), una capa más
 * afuera. Por eso `useTextos()` no tira si no hay proveedor: en esta app
 * olvidarse el proveedor tiene que costar una pantalla en castellano, no una
 * pantalla en blanco.
 *
 * ## Lo que cuesta, dicho antes de que se note
 *
 * El catálogo lo importa código cliente, así que viaja al navegador en el
 * bundle. Hoy son 164 entradas y no se mide; cuando esté traducido todo el
 * mapa van a ser miles, y en ese momento un visitante en castellano va a estar
 * descargando el portugués que no va a leer nunca. La salida es partir
 * `CATALOGOS` por locale con `import()` y no la tomamos hoy, porque un
 * `import()` asincrónico en el camino del primer render pide una frontera de
 * suspensión y trae desajustes de hidratación: cambiarlo cuando el costo se
 * pueda medir es más barato que convivir con eso desde ahora. El disparador
 * concreto: cuando `lib/textos/pt.ts` pase los 100 kB.
 */
import { createContext, useContext, useMemo, Fragment, type ReactNode } from 'react';
import { DEFAULT_LOCALE, type Locale } from '@arteytierra/i18n/config';
import { partirEnfasis, type Traductor, type Valores } from '@arteytierra/i18n/catalogo';
import { textos } from '@/lib/textos';

/** El traductor de castellano: interpola las marcas y no toca ningún catálogo. */
const CASTELLANO: Traductor = textos(DEFAULT_LOCALE);

const Ctx = createContext<Traductor>(CASTELLANO);

/**
 * Y en qué idioma está hablando, que no es lo mismo que la función `t`.
 *
 * Casi ninguna pantalla lo necesita: para traducir alcanza con `t`, y
 * preguntar el idioma para decidir qué decir es, nueve de cada diez veces, la
 * señal de que la oración tenía que haber sido una clave del catálogo.
 *
 * La décima es real y apareció en la 2d-4. El panel de contexto muestra, en la
 * misma pantalla, el marco que escribió acequia —que se traduce— y la ficha
 * de la ecorregión, los saberes y los análogos, que son **contenido** y no se
 * traducen en esta fase. Un lector de portugués abre «Ecosistema» y encuentra
 * tres párrafos en castellano adentro de un panel en portugués: si la pantalla
 * no dice nada, eso se lee como una falla. Para decirlo hay que saber que se
 * está hablando otro idioma.
 *
 * El default es `DEFAULT_LOCALE`, igual que el del traductor, así que una
 * pantalla fuera del proveedor no avisa nada —no hay nada que avisar: está
 * hablando castellano—.
 */
const CtxLocale = createContext<Locale>(DEFAULT_LOCALE);

/**
 * Pone el idioma a disposición de todo lo que cuelgue abajo.
 *
 * Lo monta `MapaTerrenoApp` con el locale que resolvió `/mapa/page.tsx` en el
 * servidor, que es el único lugar donde se puede consultar el perfil.
 */
export function ProveedorIdioma({ locale, children }: { locale: Locale; children: ReactNode }) {
  const t = useMemo(() => textos(locale), [locale]);
  return (
    <CtxLocale.Provider value={locale}>
      <Ctx.Provider value={t}>{children}</Ctx.Provider>
    </CtxLocale.Provider>
  );
}

/**
 * La función `t` de un componente cliente.
 *
 * La clave es la oración en castellano tal cual está escrita en el JSX:
 * `t('Volver al mapa')`. Sin proveedor arriba devuelve el castellano.
 */
export function useTextos(): Traductor {
  return useContext(Ctx);
}

/**
 * En qué idioma está esta pantalla. Ver el comentario de `CtxLocale`.
 *
 * Antes de usarlo: si la respuesta va a ser «entonces muestro otra oración»,
 * la oración va al catálogo y esto no hace falta. Sirve para hablar de un
 * texto que **no** se tradujo, que es otra cosa.
 *
 * Y para un tercer caso, que la 2d-28 agregó: cuando el idioma entra como
 * **criterio de cotejo**. Ordenar alfabéticamente una lista de nombres
 * traducidos pide el locale en el `localeCompare`, porque la ñ y la ç no caen
 * en el mismo lugar en castellano y en portugués. No elige otra oración ni
 * habla de una sin traducir: ordena. Ver `CalendarioPanel`.
 */
export function useLocale(): Locale {
  return useContext(CtxLocale);
}

/** Una oración traducida, con `*lo resaltado*` dibujado como se le indique. */
export type TraductorRico = (
  es: string,
  valores?: Valores,
  /** Cómo se dibuja lo resaltado. Por defecto, `<b>`. */
  fuerte?: (texto: string) => ReactNode,
) => ReactNode;

/**
 * Como `useTextos()`, pero para las oraciones que resaltan algo adentro.
 *
 * ```tsx
 * <p>{tr('Colocalo *a escala real* sobre el mapa.')}</p>
 * ```
 *
 * La oración viaja entera al catálogo —con el énfasis marcado adentro— y se
 * parte al dibujarla. El porqué está en `partirEnfasis`, en
 * `packages/i18n/src/catalogo.ts`: partir la frase en tres literales la
 * volvería intraducible, y mandar la traducción a `dangerouslySetInnerHTML`
 * sería inyectar markup desde un archivo de datos.
 *
 * Una oración sin asteriscos sale igual que con `t()`, así que no hay que
 * elegir el hook según lo que diga el texto: alcanza con usar este donde
 * había un `<b>`.
 *
 * ## Cuando lo resaltado es un botón
 *
 * Las notas de los paneles mandan a otra pestaña desde el medio de la frase:
 * «Calculá primero la *topografía* (grilla densa) para analizar…», donde esa
 * palabra es un `<button>`. El tercer argumento decide cómo se dibuja el
 * tramo marcado, así que una sola marca cubre la negrita y el enlace, y en
 * los dos casos **la oración sigue siendo una**: eso es lo que la hace
 * traducible y lo que permite al guardia encontrarla.
 */
export function useTextosRicos(): TraductorRico {
  const t = useTextos();
  return useMemo<TraductorRico>(
    () => (es, valores, fuerte) => rico(t, es, valores, fuerte),
    [t],
  );
}

/**
 * Lo mismo que `useTextosRicos()`, pero con el traductor a la vista.
 *
 * **Lo necesita quien monta el proveedor.** Un componente no puede leer el
 * contexto que él mismo provee: arriba de él no hay ninguno, así que el hook
 * le devolvería castellano siempre, en silencio y sin que nada se ponga rojo.
 * `MapaTerrenoApp` está en ese caso: tiene el `locale` como prop —es de ahí de
 * donde sale el de todos los demás—, arma su `t` con `textos(locale)` y llama
 * a esta función. Los paneles que cuelgan abajo usan el hook.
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

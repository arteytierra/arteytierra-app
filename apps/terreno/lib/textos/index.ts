/**
 * Los textos de acequia en los idiomas que no son el de la casa.
 *
 * La clave de cada entrada es **la oración en castellano tal cual está en el
 * componente**. El porqué de esa decisión está en
 * `packages/i18n/src/catalogo.ts`; acá va lo que es propio de acequia.
 *
 * ## Dónde está cada cosa
 *
 * - `pt.ts`: el catálogo portugués. Pesa más de un mega y no se importa suelto:
 *   lo traen los dos archivos que siguen.
 * - `en.ts`: el catálogo inglés, a medio escribir y apagado. Lo que le falta sale
 *   en castellano.
 * - `servidor.ts`: `textos(locale)`, para las páginas y las rutas.
 * - `cliente.ts`: `useTextosDe(locale)`, para el componente cliente que recibe
 *   el idioma por prop. Baja el catálogo aparte y sólo si hace falta. De ahí
 *   para abajo el traductor viaja por contexto: ver `lib/contextoIdioma.tsx`.
 * - Este archivo: cómo se cierra en otro idioma lo que escribió un motor. No
 *   trae ningún catálogo, así que lo puede importar cualquiera.
 *
 * ## Qué entra y qué no
 *
 * Entra lo que una persona lee en pantalla. **No entran** los nombres de
 * plan (`Semilla`, `Personal`, `Profesional`, `Estudio`), que salen de
 * `packages/config/src/acequia.ts` y son la única fuente; ni los nombres de
 * fuente, versiones de dataset y referencias legales, que por el §4.2 del
 * plan de idiomas no se traducen nunca. Si una cita entrara al catálogo, lo
 * que saldría sería un «Lei 24.240» que no existe.
 *
 * ## El nombre de la marca no lleva artículo
 *
 * En castellano la marca aparece siempre pelada —«lo que acequia no
 * calcula», nunca «lo que la acequia no calcula»—: es un nombre propio
 * escrito en minúscula. En portugués, donde una marca sí suele llevar uno
 * —«o Instagram», «a Apple»—, el catálogo se lo fue poniendo sin
 * decidirlo: veintinueve «o acequia» y seis «a acequia», que son dos
 * afirmaciones distintas sobre el género de la misma marca. Queda pelada,
 * como en la fuente: el género de una marca en otro idioma es una decisión
 * de marca y no de traducción, y no ponerlo dice exactamente lo que dice el
 * castellano. Lo sostiene el test «LA MARCA NO LLEVA ARTÍCULO» del guardia,
 * que mira también las contracciones: «pela acequia» es un artículo.
 *
 * ## Cobertura
 *
 * Desde el 28/12/2026 el portugués cubre todo lo que escribe acequia: las
 * pantallas, los motores, los avisos y los errores, el informe, las entregas de
 * papel, la guía y las tres páginas legales. Lo que sale en castellano sale así
 * a propósito:
 *
 * - **Las fichas del territorio** —el ecosistema, las prácticas, los saberes,
 *   los pueblos, los análogos, las notas de aptitud—. Son contenido y no
 *   cáscara, llevan la marca «ES» (`components/MarcaCastellano.tsx`) y son un
 *   trabajo aparte.
 * - **Las citas**: la bibliografía, la pregunta de cada censo y el nombre de su
 *   operativo, la atribución legal de Sentinel. Una cita traducida deja de
 *   poder buscarse.
 * - **Los correos**, que salen siempre en castellano.
 * - **Lo que nombró la persona**, y lo que la app nombró en su idioma. Ver el
 *   final de este comentario.
 *
 * El registro de cómo se llegó, rebanada por rebanada, está en
 * `_research/PLAN_IDIOMAS_ACEQUIA.md` y no se repite acá.
 *
 * ## Lo que el guardia no puede ver
 *
 * `tests/unit/estetica/textos.test.ts` exige una traducción para cada oración
 * escrita en un archivo declarado y para cada plantilla de motor. Le queda un
 * punto ciego: `t(x.nombre)` cuando `x` sale de una tabla de `lib/` que nadie
 * declaró en `BLOQUES_INDIRECTOS`. Pasa todas las pruebas y se lee en
 * castellano, porque lo que falta en el catálogo sale con su clave y no avisa.
 * Toda tabla nueva que se muestre va declarada ahí el mismo día.
 *
 * ## Las tablas que son dato y rótulo a la vez
 *
 * La 2c dejó escrita la regla —lo que se muestra se traduce, lo que se guarda
 * o se compara, no—. La 2d-1 encontró el caso en que **el mismo string es
 * las dos cosas**: el nombre del mes se dibuja en un gráfico *y* se guarda en
 * la serie del proyecto *y* se compara con `includes`; la clase de aridez se
 * muestra en el banner *y* elige con un `switch` la banda de la tabla de
 * profundidad útil de una represa.
 *
 * La salida no es elegir: es **traducir lo más tarde posible**. La tabla
 * devuelve castellano siempre y el que dibuja envuelve con `t()`. Las tablas
 * están declaradas como bloques en el guardia, así que cada oración de ellas
 * tiene que estar en el catálogo igual; lo que no pasa es la traducción.
 *
 * Si se hiciera al revés, el `switch` de la represa caería en su rama por
 * defecto y el informe diría «falta la clase de aridez del predio» —que
 * sería mentira: no falta, está en otro idioma— y saldría dimensionada con
 * la banda del medio. Y `factorEvaporacionEspejo`, que pregunta
 * `=== 'Húmedo'`, se volvería `false` sin avisar nada.
 *
 * ## Lo que escribe un motor
 *
 * La 2d-2 fue la primera rebanada que tuvo que traducir **prosa escrita por un
 * motor**, y eso no se resuelve con `t()` solo. Un motor que devuelve
 * `'Las dos lluvias difieren 59 %'` no tiene clave: la oración sale armada con
 * el número adentro y cambia con cada predio.
 *
 * La regla que quedó: **el motor no termina la oración**. Devuelve un aviso
 * —plantilla castellana más valores— y la pantalla lo cierra con
 * `traducirAviso`. El castellano no se mueve: sale de interpolar la misma
 * plantilla, que es lo que `t()` hace cuando no hay traducción.
 *
 * Y adentro de un aviso hay tres clases de valor: **números**, que pasan;
 * **citas**, que no se traducen nunca porque una cita traducida deja de poder
 * buscarse; y **rótulos**, que sí. Por eso `datos` y `rotulos` son dos campos.
 * El modo de falla propio de esto es nuevo y no lo ve el guardia: si la
 * plantilla dice `{ciclos}` y el motor no manda `ciclos`, la pantalla imprime
 * `{ciclos}` tal cual. Lo mira
 * `tests/unit/clima/balanceIdioma.test.ts`, que además exige que los avisos
 * declarados y los alcanzables sean los mismos.
 *
 * La 2d-3 fue el segundo motor —el del alero— y por eso el contrato se mudó
 * a `lib/aviso.ts`: un tipo que dos módulos comparten importándolo uno del
 * otro no es un contrato. Y trajo una cuarta forma de valor, porque un
 * rótulo puede ser **uno o varios**: «dos meses del predio quedan afuera
 * (enero, febrero)» lleva una lista adentro, y una lista ya unida no se
 * traduce —«enero, febrero» no puede ser una entrada de catálogo: las
 * combinaciones de doce meses son 4.096—. Así que el motor manda los rótulos
 * sueltos y `traducirAviso` traduce cada uno y une él: unir es una decisión
 * de idioma y se toma del lado del idioma.
 *
 * ## Una clave que nadie escribió
 *
 * El agujero que encontró la 2d-3, y es el peor de la serie porque no se ve.
 * `nombreDelSolsticio` armaba su rótulo con una concatenación
 * —`Solsticio de ${estacion} (${fecha})`—, así que **la clave no existía
 * hasta que el código corría**, y existía en seis variantes según el
 * hemisferio y el mes. El catálogo tenía las tres del hemisferio sur, que son
 * las que alguien vio en pantalla; las otras tres salían en castellano en
 * Manaos y en Ciudad de México, y el guardia no podía pedirlas porque no
 * había dónde leerlas. Los tests estaban en verde.
 *
 * La regla, entonces, es más ancha que la del motor: **toda oración de
 * pantalla tiene que estar escrita entera en algún lado**, aunque no tenga
 * marcas y aunque sea de tres palabras. Si se arma al correr, no existe para
 * nadie que la tenga que traducir.
 *
 * Y **en un solo literal**. La 2d-34 lo encontró del otro lado: las
 * plantillas de `aspectosInforme.ts` estaban escritas enteras, pero cortadas
 * con `+` para que la línea no pasara de los ochenta caracteres. El guardia
 * lee los literales de uno en uno, así que una oración partida en cuatro le
 * llega como cuatro claves —«El diseño publicado para este suelo es el
 * camellón ancho con el surco a », y así— y ninguna de las cuatro es
 * traducible. La línea larga gana.
 *
 * ## Lo que el guardia aprendió en la 2c
 *
 * `tests/unit/estetica/textos.test.ts` exigía cobertura del 100 % sobre los
 * archivos declarados, y era menos de lo que parecía: preguntaba si el
 * catálogo tiene lo que `t()` le pide, que es preguntarle al catálogo si está
 * de acuerdo consigo mismo. Una oración que **nunca llegó a `t()`** no
 * aparecía en ninguna de las dos direcciones.
 *
 * No era teórico: `MapaTerrenoApp.tsx` estaba declarado traducido con
 * treinta y tres oraciones en castellano adentro —los avisos de cada
 * exportación, los dos carteles de la barra de dibujo, el onboarding entero,
 * los textos de carga, la leyenda del PNG— y los tests decían 100 %. Seis de
 * ellas ya estaban traducidas en el catálogo y nadie las llamaba.
 *
 * Ahora hay una tercera red: ninguna oración de un archivo declarado puede
 * quedarse sin pasar por `t()`, ni escrita como literal —de las dos
 * comillas— ni suelta entre etiquetas JSX. Lo que no pasa por `t()` a
 * propósito se declara una por una, con el motivo.
 *
 * ## Una red que se queda ciega cuando la pantalla se traduce
 *
 * Hay tests que no son del catálogo y leen la pantalla igual: el de
 * `nombreDelRelieve` barre los componentes buscando a alguien que afirme a
 * mano de qué modelo de elevación salen las cotas. Leía el texto suelto del
 * JSX y los props que son rótulos, que era donde estaba el texto… hasta que
 * la pantalla se traduce. En la 2d-34 el anexo del informe entró al catálogo
 * y dejó de ser texto suelto: la red siguió en verde mirando un archivo
 * donde ya no veía nada, y lo acusó de casualidad su propio control de
 * excepciones ociosas. **Toda red que lea la pantalla tiene que leer
 * también lo que pasa por `t()`**; si no, traducir un archivo es la forma
 * más silenciosa de sacarlo de la vigilancia.
 *
 * ## Dos cosas que entran y no parecen texto
 *
 * Las **palabras clave de la paleta de comandos** no se leen en pantalla: son
 * lo que alguien tipea para encontrar un comando. Se traducen igual, porque
 * quien busca «relevo» no encuentra «relieve», y en cada idioma pueden ser los
 * sinónimos que convengan.
 *
 * El **texto del candado de las features pagas** (`BENEFICIO_FEATURE`) es,
 * comercialmente, el más importante de la app: es lo que alguien lee justo
 * antes de decidir si paga. Traducir la cuenta y no la venta no tendría
 * sentido.
 *
 * ## Y una que entra una sola vez
 *
 * Los **nombres de los objetos que la app pone en el plano** —«Swale 3»,
 * «Espejo de agua 2»— nacen en el idioma de quien los pone y desde ahí son del
 * proyecto: se guardan, salen en el DXF y no vuelven a traducirse. Las carpetas,
 * en cambio, se guardan en castellano y se traducen al mostrarlas. Está en el
 * docblock de `components/MapaTerrenoApp.tsx` y en `nombreDeCapa`.
 */

import type { Traductor } from '@arteytierra/i18n/catalogo';
import type { Locale } from '@arteytierra/i18n/config';
import { reescribirNumero } from '@arteytierra/i18n/numeros';
import { paraLeer, sinPartir, UNION_DE_LISTA, UNION_DE_ORACIONES, type Aviso } from '../aviso';

/**
 * Un aviso de un motor: la plantilla en castellano más sus valores.
 *
 * El tipo está escrito por su forma y no importado del motor a propósito:
 * este módulo no tiene por qué conocer el balance hídrico, y el motor no
 * tiene por qué conocer el catálogo. `Aviso` de `lib/balanceHidrico.ts`
 * calza con esta forma, y el que venga después también.
 */
export interface AvisoTraducible {
  clave:    string;
  datos?:   Readonly<Record<string, string | number>>;
  rotulos?: Readonly<Record<string, string | readonly string[]>>;
  /** Con qué se une la lista de rótulos, en castellano. Ver `lib/aviso.ts`. */
  union?:   string;
}

/**
 * Cierra un párrafo: varias oraciones enteras, cada una con su plantilla.
 *
 * Lo necesitó `AvisoCalculo` (2d-22), cuyo `detalle` no es una oración sino un
 * párrafo que antes se armaba pegando pedazos con `+`. Cada elemento se
 * traduce solo —tiene sujeto y punto final— y unir es lo único que queda
 * del lado del idioma.
 */
export function traducirParrafo(
  t: Traductor, as: readonly AvisoTraducible[],
): string {
  return as.map(a => traducirAviso(t, a)).join(UNION_DE_ORACIONES);
}

/**
 * Cierra un aviso en el idioma de `t`.
 *
 * La diferencia entre los dos campos es toda la gracia: `datos` son números y
 * citas y pasan tal cual —una cita traducida deja de poder buscarse—, y
 * `rotulos` son texto de pantalla metido adentro de la oración, así que
 * vuelven a pasar por el traductor.
 *
 * Vive acá y no en el componente porque hay un test que lo mira: con una copia
 * en la pantalla y otra en el test, un error en la de la pantalla no lo acusa
 * nadie.
 */
export function traducirAviso(t: Traductor, a: AvisoTraducible): string {
  return cerrar(t, escritoEn(t.locale, a));
}

/**
 * Los números que el motor ya escribió, con los signos del idioma.
 *
 * Va antes que nada y una sola vez: lo que escribe `paraLeer` ya sale en el
 * idioma, y pasarlo por acá lo daría vuelta. La clave entra sólo si es un número
 * pelado —«3,50 m» en una fila de la planilla—, que no es una oración ni está en
 * ningún catálogo.
 */
function escritoEn<A extends AvisoTraducible>(locale: Locale | undefined, a: A): A {
  if (!locale) return a;
  const datos = a.datos && Object.fromEntries(Object.entries(a.datos).map(
    ([k, v]) => [k, typeof v === 'string' ? reescribirNumero(v, locale) : v],
  ));
  return { ...a, clave: reescribirNumero(a.clave, locale), ...(datos && { datos }) };
}

function cerrar(t: Traductor, a: AvisoTraducible): string {
  const rotulo = (x: string) => t(reescribirNumero(x, t.locale));
  const rotulos: Record<string, string> = {};
  for (const [k, v] of Object.entries(a.rotulos ?? {})) {
    // Una lista se traduce rótulo por rótulo y se une acá: unir es una
    // decisión de idioma. Ver `lib/aviso.ts`.
    rotulos[k] = Array.isArray(v)
      // La unión también pasa por el traductor: «y» es una palabra y en
      // portugués es «e». Un separador que no lo es —`', '`, `'; '`— no está
      // en el catálogo y vuelve tal cual.
      ? v.map(rotulo).join(t(a.union ?? UNION_DE_LISTA))
      : rotulo(v as string);
  }
  return t(a.clave, { ...a.datos, ...rotulos });
}

/**
 * Un aviso listo para la pantalla, en el idioma de `t`.
 *
 * Es `oracion` de `lib/aviso.ts` con traductor: los decimales, las fechas y la
 * unidad pegada a su número. Sirve para los motores que mandan **todos** sus
 * números como número; ver `paraLeer`.
 */
export function oracionEn(
  t: Traductor, a: Aviso, opciones: { locale?: Locale; decimales?: number } = {},
): string {
  return sinPartir(cerrar(t, paraLeer(escritoEn(t.locale, a), { ...opciones, t })));
}

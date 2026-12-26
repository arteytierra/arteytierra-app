/**
 * Los textos de acequia en los idiomas que no son el de la casa.
 *
 * La clave de cada entrada es **la oración en castellano tal cual está en el
 * componente**. El porqué de esa decisión está en
 * `packages/i18n/src/catalogo.ts`; acá va lo que es propio de acequia.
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
 * castellano. Lo sostiene el test «LA MARCA NO LLEVA ARTÍCULO» del guardia.
 *
 * ## Cobertura
 *
 * Hoy están traducidos:
 *
 * - **El camino de la cuenta** (fase 2a): ingreso, registro, recuperar
 *   contraseña, bienvenida, cuenta, completar datos, suscripción y canje.
 * - **El marco de `/mapa`** (fase 2b): el riel de la Escala de Permanencia, la
 *   barra superior, la de estado, la barra de dibujo, la paleta de Ctrl+K, los
 *   menús de Archivo y Ajustes, el onboarding, los avisos que contesta la app
 *   y el candado de las features pagas.
 * - **El panel de capas** (fase 2c): el árbol de capas y carpetas entero, con
 *   la topografía, el plano, las curvas de nivel y sus advertencias, la
 *   erosión, los overlays de diseño y las filas de cada carpeta; más los dos
 *   bloques que comparten todos los paneles: la cautela (`Cautela`) y la salud
 *   del cálculo (`SaludCalculo`). Los avisos que escribe
 *   `lib/saludCalculo.ts` —el texto de cada observación— son 2.342 palabras y
 *   todavía no están: el marco del bloque habla portugués y las
 *   observaciones, en castellano.
 * - **El clima del terreno** (fase 2d-1): el escalón 1 de la Escala entero
 *   —la clase de Köppen con su prosa y su deriva a futuro, el resumen anual,
 *   la corrección por altura, los extremos y el clima de riesgo, los gráficos
 *   mensuales, las heladas y la calibración de la lluvia—, más las tablas que
 *   lo alimentan: las 31 clases de Köppen y sus criterios
 *   (`lib/koppenTexto.ts`), los doce meses y las seis clases de aridez
 *   (`lib/clima.ts`) y las cuatro oraciones de la deriva
 *   (`lib/koppenBeck.ts`). `BalanceHidricoBloque` queda adentro y en
 *   castellano: son 336 palabras más 1.181 de `lib/balanceHidrico.ts`, y es
 *   la rebanada que sigue.
 * - **El balance hídrico del suelo** (fase 2d-2): el bloque que se dibuja
 *   adentro del panel de clima —el déficit y el excedente año por año, la
 *   forma del año promedio, el período de crecimiento, la lluvia con chance
 *   de ocurrencia, las dos reglas publicadas y el agua útil del suelo— y,
 *   con él, **las veintiséis oraciones que escribe su motor**.
 * - **El sol** (fase 2d-3): el recurso solar del predio —el potencial, la
 *   inclinación de panel, las horas de luz mes por mes, el arco solar— y el
 *   control solar de las aberturas: en qué meses hay que dar sombra según la
 *   serie del predio, cuánto alero pide cada uno de los dieciséis rumbos de
 *   pared, qué hace el alero que ya está y el límite que ningún alero fijo
 *   puede pasar. Con las **quince oraciones del motor del alero**, los
 *   nombres largos de la rosa y las seis maneras de nombrar un solsticio.
 * - **El contexto del predio** (fase 2d-4): qué lugar es éste, qué se hizo
 *   acá, quién vive acá y a qué se parece en el mundo —los siete censos
 *   indígenas nacionales con dato local, los once países que entran sólo con
 *   la cifra nacional, los saberes territoriales, los análogos y el clima al
 *   que va el predio—, más la **leyenda del plano que se exporta**
 *   (`lib/leyendaMapa.ts`), que no es una pantalla sino una función pura y
 *   escribe oraciones igual. **La ficha de la ecorregión queda en castellano
 *   y con marca**: es contenido, no cáscara. Las tres clases de texto sin
 *   traducir —nombres propios, citas y contenido pendiente— y por qué sólo
 *   una lleva marca están en el encabezado de `components/ContextoPanel.tsx`.
 *
 * - **El embalse** (fase 2d-5): cuánta agua guarda y cuánta tierra hay que
 *   mover —los cuatro pasos, las seis partidas de obra del muro, el
 *   replanteo, la cuenca de aporte desde el cierre, el balance anual y el
 *   agua del rodeo que bebe de ahí—. Es el panel más largo de la app
 *   después del informe, y el que dejó claro que en este repo `t` es un
 *   nombre tomado: tenía tres variables locales que lo tapaban.
 *
 * - **El corte de pasto** (fase 2d-6): de dónde sale el kilo de forraje —la
 *   medición del campo que reemplaza una escalera sin fuente, el techo del
 *   sitio despejado con Wight y Hanks y ese techo repartido en sesenta
 *   temporadas—, con las cinco preguntas del corte declaradas como bloques.
 *
 * - **El pastoreo rotativo** (fase 2d-7): cuántas parcelas pide la pastura,
 *   cuánto cuesta cada opción de alambre y de agua, el fusible del año seco y
 *   las alturas de entrada y salida, que es lo único que se mide de verdad.
 *
 * - **La reserva de agua del predio** (fase 2d-8): si alcanza el agua y por
 *   qué eso no se contesta dividiendo volumen por consumo —las nueve clases
 *   de fuente con su nota, el veredicto de autonomía en sus cuatro formas, el
 *   vaciado día por día y el balance por trimestre—. Dejó siete entradas
 *   idénticas a su clave, todas declaradas: hay palabras que el portugués
 *   escribe igual, y una entrada ausente no es lo mismo que una que coincide.
 *
 * - **El rodeo y la producción** (fase 2d-9): el balance del cultivo, la
 *   receptividad del campo y cuántos módulos de manejo pide el predio —con
 *   la restricción que obliga a ese número, que es la única que vale la pena
 *   discutir—. Dejó nueve entradas idénticas a su clave, que es el récord:
 *   el vocabulario de la ganadería tiene mucho latín compartido.
 *
 * - **Los criterios publicados de la represa** (fase 2d-10): la cota de la
 *   corona con sus cuatro términos separados, la profundidad de agua
 *   permanente que pide el clima y el factor de evaporación del espejo. Acá
 *   el test de las claves repetidas cazó su primer caso real: «Zanja de
 *   anclaje» estaba escrita dos veces y con dos traducciones distintas.
 *
 * - **La zonificación guiada** (fase 2d-11): lo que el relieve, el suelo y la
 *   lluvia dicen de cada zona dibujada, y el presupuesto de viajes que su
 *   número de zona declara. Dejó seis entradas idénticas a su clave que son
 *   **citas** —las frecuencias de Mollison, textuales en inglés—, y un
 *   bloque indirecto que es una **función** de módulo y no una tabla.
 *
 * - **La bioconstrucción** (fase 2d-12): las ocho técnicas de tierra cruda y
 *   paja, las cinco variables a las que los códigos atan sus cláusulas y la
 *   altura de muro que compra cada espesor. Acá el motor fue el cuarto en
 *   pasar al contrato de `lib/aviso.ts`, con veintiséis plantillas, y dejó
 *   dos plurales que antes se armaban pegando *la palabra* —`mes${'es'}`— y
 *   siete rótulos de una palabra en minúscula que este guardia no puede ver.
 *
 * - **Las ocho técnicas publicadas** (fase 2d-13): el nombre de cada una y
 *   los 29 límites que el código le fija llueva o no. El tapial es «taipa de
 *   pilão» y no «taipa», que nombra otra técnica; y «Cob (adobe
 *   monolítico)» quedó idéntico a su clave a propósito.
 *
 * - **Las zanjas de infiltración** (fase 2d-14): el panel de swales entero,
 *   con la tormenta de diseño, el criterio de separación por ladera, la
 *   sección, el replanteo y las cuatro lecturas del tiempo de vaciado. La
 *   zanja es **vala**.
 *
 * - **Los criterios de obra** (fase 2d-15): las 30 plantillas de
 *   `lib/criterios.ts` —la quinta conversión al contrato `Aviso`— y la
 *   pantalla que las consume, `EscurrimientoTabla.tsx`. Un criterio puede ser
 *   **más de una oración**, así que `criterio` es un arreglo y unir volvió a
 *   ser decisión del borde. La nota que escribe `lib/represaDiseno.ts` pasa
 *   envuelta en una plantilla que es la marca sola —`'{nota}'`— y sale en
 *   castellano en cualquier idioma: es deuda declarada, no traducción que
 *   falta.
 *
 * - **Dónde no va** (fase 2d-16): las exclusiones del emplazamiento. La
 *   tabla de rótulos de las reglas estaba suelta adentro de una función y
 *   subió al módulo para poder declararse; el párrafo de la norma local
 *   estaba partido con `+` en cuatro líneas y se unió en un literal solo.
 *   Pegar una oración con `+` es lo mismo que pegarla con un espacio.
 *
 * - **La red de servicios** (fase 2d-17): los seis servicios, la traza, el
 *   caudal por artefactos, Hazen-Williams, el diámetro comercial mínimo, el
 *   bombeo y las tres simultaneidades. Cuatro subcomponentes con un
 *   `useTextos()` cada uno —un hook no se pasa como prop—, y los títulos de
 *   los tres grupos de artefactos en un `const GRUPOS_ARTEFACTOS` declarado
 *   por nombre, porque viajan como prop y se envuelven en el borde.
 *   `lib/artefactos.ts` y `lib/hidraulica.ts` siguen escribiendo oraciones
 *   enteras y salen en castellano: les falta el contrato `Aviso`.
 *
 * - **El análisis de suelo** (fase 2d-18): los números, la textura, el
 *   perfil, la roca de abajo y el «por qué este suelo es así». Dejó escrito
 *   el límite de esta red: una oración **entera** pero escrita adentro de una
 *   función es, para el guardia, igual a una que no existe, porque
 *   `BLOQUES_INDIRECTOS` declara nombres de módulo. Las siete tablas de
 *   `lib/suelos.ts` vivían así —y la de los grupos hidrológicos estaba
 *   escrita dos veces, una por función—. Los doce nombres del triángulo
 *   textural son los que publica Embrapa; la clave de cada uno sigue siendo
 *   el `id` con el que `lib/usle.ts` indexa la erodabilidad K.
 *
 * - **La cuenca de aporte** (fase 2d-19): el área, el CN compuesto, el
 *   volumen, el caudal de pico, el ancho de vertedero, el archivo de cuencas
 *   y el explicador de la curva número. Dejó dos cosas escritas. Una: una
 *   oración armada con un template literal es tan inexistente para el
 *   catálogo como una escrita adentro de una función, y el patrón para
 *   arreglarlo es la plantilla en una constante más el traductor como
 *   parámetro opcional, con `interpolar` de default —así la lib no carga con
 *   el catálogo y su test sigue leyendo castellano—. Dos: la red de las
 *   plantillas descartaba todo lo que tuviera una barra, y la barra está en
 *   «mm/h» y en «c/u»; ahora descarta lo que no tenga espacios, que es lo
 *   que de verdad distingue una ruta de una oración, y eso destapó un rótulo
 *   que estaba en castellano desde la 2d-6.
 *
 * - **La alcantarilla del cruce** (fase 2d-20): el bloque que cuelga del
 *   caudal de pico. Es la primera vez que una rebanada de traducción hace
 *   adoptar el contrato `Aviso` a un motor que no lo tenía: las ocho
 *   oraciones de `lib/alcantarilla.ts` salían terminadas, y una con los
 *   números adentro, así que no había clave que buscar. Ahora viven en una
 *   tabla `AVISOS` y vuelven como plantilla más valores, con su test por
 *   motor. Y la cita del manual entra por una marca `{fuente}`: la oración se
 *   traduce entera y el nombre de la publicación queda igual.
 *
 * - **La pestaña de Keyline** (fase 2d-21): el keypoint, el patrón de surcos y
 *   la validación surco por surco. Movió la prosa de **tres** motores a la vez
 *   —37 oraciones entre `lib/keylineGeometria.ts`, `lib/keyline.ts` y
 *   `lib/validacionPatron.ts`— y dejó dos cosas escritas. Una: cuando una
 *   oración tiene un ternario adentro o se arma con `join(', ')`, no hay clave
 *   que buscar; la salida no es interpolar mejor sino **reescribirla** como
 *   oraciones enteras, cada una con su sujeto, porque en otro idioma la
 *   concordancia cae en otro lugar de la frase. Dos: `ResultadoPatron` se
 *   **guarda** en el proyecto, así que los proyectos viejos traen prosa
 *   castellana terminada donde el tipo nuevo declara una plantilla; eso se
 *   tolera con `avisoGuardado`/`avisosGuardados` de `lib/aviso.ts`, y la
 *   coerción vive sólo en el borde que imprime, no en el contrato del motor.
 *
 * La lista de arriba se corta en la 2d-21 a propósito: de ahí en adelante el
 * registro por rebanada vive en `_research/PLAN_IDIOMAS_ACEQUIA.md`, que es
 * donde se lleva la cuenta, y repetirlo acá garantiza que las dos versiones
 * se desincronicen. Al cierre de la 2d-38 faltan **5.394 palabras en 91
 * archivos**, que salen en castellano por el fallback de `t()`, sin
 * romperse. Ya no queda ninguna hoja del informe en castellano: las tres
 * entregas de papel fueron las últimas. Lo que queda arriba de la lista son
 * los tres proxies de `app/api` (1.208), donde falta decidir si el idioma del
 * error es el del lector o el de quien mira los registros, y
 * `lib/categorias.ts`, cuyo nombre de categoría sale en castellano adentro de
 * oraciones portuguesas.
 *
 * (El número subió una vez de 22.059 a 28.422 y no porque hubiera
 * más texto: el medidor estaba ciego a toda oración JSX con una
 * interpolación adentro, que eran 7.133 palabras. Ver el §3 del plan.)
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
import { traductor, type Catalogo, type Traductor } from '@arteytierra/i18n/catalogo';
import { DEFAULT_LOCALE, type Locale } from '@arteytierra/i18n/config';
import { pt } from './pt';
import { paraLeer, sinPartir, UNION_DE_LISTA, UNION_DE_ORACIONES, type Aviso } from '../aviso';

export const CATALOGOS: Partial<Record<Locale, Catalogo>> = { pt };

/** La función `t` de una pantalla. Para castellano no toca ningún catálogo. */
export function textos(locale: Locale = DEFAULT_LOCALE): Traductor {
  return traductor(locale, CATALOGOS);
}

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

export function traducirAviso(t: Traductor, a: AvisoTraducible): string {
  const rotulos: Record<string, string> = {};
  for (const [k, v] of Object.entries(a.rotulos ?? {})) {
    // Una lista se traduce rótulo por rótulo y se une acá: unir es una
    // decisión de idioma. Ver `lib/aviso.ts`.
    rotulos[k] = Array.isArray(v)
      // La unión también pasa por el traductor: «y» es una palabra y en
      // portugués es «e». Un separador que no lo es —`', '`, `'; '`— no está
      // en el catálogo y vuelve tal cual.
      ? v.map(x => t(x)).join(t(a.union ?? UNION_DE_LISTA))
      : t(v as string);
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
  return sinPartir(traducirAviso(t, paraLeer(a, { ...opciones, t })));
}

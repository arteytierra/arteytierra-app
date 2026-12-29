# acequia en inglés, francés y portugués — plan

Medido el 29/11/2026 sobre `main`. Todas las cifras de este documento salen de
contar el repositorio, no de estimarlo; los scripts están al final.

---

## 1. Qué abarca «la aplicación»

Son **tres superficies distintas**, en tres estados distintos, y conviene no
mezclarlas porque el trabajo de cada una es de otro tamaño:

| superficie | dónde | estado de i18n |
|---|---|---|
| **acequia, la app** | `apps/terreno` | **cero**. `lang="es-AR"` fijo en el layout |
| el sitio del estudio | `apps/web` | **publicado en `en` y `fr`**, 20 rutas de 123 |
| la landing `acequia.app` | otro repositorio (`arteytierra/acequia-landing`) | sin relevar acá |

Este plan es de la app. El sitio aparece porque **ahí está la mitad del trabajo
ya hecha** y hay que reusarla. La landing es un encargo aparte: vive en otro
repo, ya tiene un `lib/plans.ts` que es copia a mano y ya se desincronizó una
vez, así que sumarle tres idiomas sin resolver eso primero es multiplicar por
tres un problema conocido.

---

## 2. El hallazgo que cambia el plan

**No hay que construir i18n: hay que prenderlo y compartirlo.**

`apps/web/lib/i18n/` ya tiene, escrito y en `main`:

- `config.ts` con `ALL_LOCALES = ['es', 'en', 'fr', 'pt']` — **exactamente los
  cuatro idiomas pedidos**—, el castellano sin prefijo y los otros bajo `/en`,
  `/fr`, `/pt`.
- Detección en tres pasos: prefijo de URL → cookie `NEXT_LOCALE` →
  `Accept-Language`.
- `dictionaries/{es,en,fr,pt}.ts`, los cuatro escritos, ~81 claves cada uno.
- `localize.ts`, el helper de `hreflang`, y `RUTAS_TRADUCIDAS`, que existe
  porque pegarle el prefijo a una ruta sin traducir devuelve un 404 y «un 404
  por apretar EN es peor que leer esa página en castellano».
- Una bandera `ENABLE_LOCALES` para encender idiomas sin tocar código. (Pide
  volver a deployar: la variable le llega sólo a los deployments nuevos.)

Y la base acompaña desde la migración **0001**: `app.profiles.locale` con
default `'es'`, y `cms.pages` / `cms.posts` con `unique (slug, locale)`. Los
certificados ya se emiten en tres idiomas (`?lang=es|en|pt`).

Lo que falta es lo que importa:

- **El inglés y el francés están publicados, no apagados.** La primera versión
  de este plan decía lo contrario porque miró `.env.example`, donde
  `ENABLE_LOCALES` está vacío, en vez de preguntarle a producción. El panel de
  Vercel tiene `ENABLE_LOCALES=en,fr`: `/api/i18n/enabled` devuelve
  `["es","en","fr"]` y `arteytierra.org/en` responde 200. El portugués sí está
  apagado, y además no tendría a dónde ir.
- Hay **20 páginas traducidas de 123** en inglés y en francés, así que apretar
  «EN» en el 83 % del sitio lleva a la portada de ese idioma. En portugués hay
  diccionario y **ninguna página**.
- Que estuvieran publicadas sin que nadie las comparara es lo que encontró la
  auditoría de la fase 0: precios de 2026 vendidos en tres monedas para un
  curso que el catálogo marca «Consultanos», un producto de asesoría que no
  existe, pago en cuotas que el castellano niega, +10.000 personas formadas
  donde el castellano dice +500, y un WhatsApp que no figura en ningún otro
  archivo del repositorio. Ver el commit de la fase 0.
- `apps/terreno` no importa nada de esto. Tiene **381 `toLocaleString('es-AR')`**
  clavados a mano.

---

## 3. La medición

Prosa que ve el usuario, sin comentarios (los comentarios de este repo son
enormes y están en castellano, pero no los lee nadie que use la app):

| zona de `apps/terreno` | caracteres | palabras |
|---|---|---|
| cáscara: interfaz, páginas y API | 51.881 | ~8.600 |
| motores, informe y guía | 306.327 | ~51.000 |
| contenido territorial (fichas, prácticas, saberes, censos) | 948.555 | ~158.000 |
| **total visible, sin tests** | **1.306.763** | **~218.000** |
| tests (no se traducen, pero ver §4) | 241.723 | — |

#### Corrección de la fase 2: la cáscara son 34.625 palabras, no 8.600

Este número se midió **cinco veces y cambió las cinco**: ~8.600 → 23.537 →
15.925 → 26.835 → 34.625. Vale dejar las cinco, porque la diferencia entre
ellas es toda la que hay entre un presupuesto y un deseo.

| medición | literales | palabras | qué le pasó |
|---|---|---|---|
| §3, arriba | — | ~8.600 | sólo lo que *parece* una oración |
| fase 2a | 4.059 | 23.537 | contó genéricos de TypeScript como texto |
| fase 2b | 3.251 | 15.925 | dejó de contar la prosa larga de JSX |
| fase 2c | 3.886 | 26.835 | la primera honesta, y ciega al 26 % |
| **fase 2d-3** | **4.360** | **34.625** | ve la oración que tiene un número adentro |

La primera contó **prosa**: literales de 25 caracteres o más con al menos tres
espacios. Cuenta de menos: se le escapan las etiquetas de un par de palabras
—«Nombre», «Guardando…», «Volver al mapa»— y el texto que vive suelto
entre etiquetas JSX y no es ningún literal, que un traductor también tiene que
tocar.

La segunda arregló eso y **contaba de más**: la expresión que busca texto JSX
suelto —`>...<` entre etiquetas— permitía saltos de línea, así que un
genérico como `useState<Foo>(null)` le parecía texto y se comía bloques
enteros de declaraciones.

La tercera lo arregló prohibiendo el salto de línea, y con eso **cometió el
error exactamente opuesto**: el formateador parte las oraciones largas en
varias líneas, así que toda la prosa larga dejó de contarse —las notas de
método, las citas de fuente y las advertencias, que son justo las oraciones
más caras de traducir—. En `ContextoPanel.tsx` daba 78 palabras de texto JSX
donde hay 906.

El discriminante entre código y texto no era el salto de línea: son el `;`, el
`=` y el paréntesis de JSX. La cuarta medición cruza líneas, pide el tramo más
corto posible y descarta por contenido. Se verificó en las dos direcciones:
mirando los tramos más largos que acepta (prosa) y los que rechaza (código).

Dónde está: `InformeView.tsx` 1.647 —que es fase 3—, `MapaTerrenoApp.tsx`
1.477, `CutFillPanel.tsx` 1.409, `app/api/` 1.205, `ContextoPanel.tsx` 1.118;
de ahí para abajo la cola es larga y pareja: hacen falta **quince renglones
para llegar a la mitad** y cincuenta y siete para el 90 %, de ciento
veintisiete. No hay un atajo donde traducir tres archivos deje la app usable.

##### La quinta: eran 7.133 palabras invisibles, el 26 % de la cáscara

Las cuatro primeras discutieron **qué es código y qué es texto**. La quinta es
de otra clase, y es la peor: el medidor extraía el texto JSX con
`>([^<>{}]{4,}?)<`, y esa clase negada **descarta el nodo entero si tiene una
interpolación adentro**.

Estaba escrito. Al lado del patrón, en la lista de «lo que sigue sin contarse
a propósito», decía: «la prosa con una interpolación en el medio —{dato}—,
porque las llaves cortan el tramo». Y ahí estuvo el error, que no fue de
código sino de criterio: **se declaró un límite sin medirlo**. No era una
palabra suelta por acá y otra por allá. En un panel que dice «son {n}
personas, el {p} % de las {m} que viven ahí» no hay *ninguna* oración sin
marca, así que de `ContextoPanel.tsx` veía 1.118 palabras donde hay **2.499**,
y de `InformeView.tsx` 1.647 donde hay 2.902.

**Y el error se curaba solo al traducir, que es lo que lo escondió dos veces.**
Una oración partida en nodos JSX con un `{dato}` en el medio es invisible; la
misma oración vuelta `t('… {dato} …')` es un literal, y los literales sí se
contaban. Así que cada rebanada traducida «subía» el total —la 2d-1 de 26.835
a 27.062, la 2d-2 a 27.485— y este plan leyó eso como que **el piso estaba
demostrado**: que traducir recuperaba prosa que el medidor no podía ver. La
dirección era correcta y la explicación no. No subía el piso: se curaba la
ceguera, y sólo en los archivos tocados.

El control no deja lugar a dudas. Con el patrón nuevo, los cuatro archivos ya
traducidos miden **+0, +0, +3 y +4**; los 128 que faltaban, **+7.133**. Si el
corpus creciera al traducir, los cuatro primeros tendrían que crecer también.

Lo que sí agrega palabras de verdad es otra cosa, más chica y fácil de
confundir con esto: **partir un condicional en dos oraciones enteras**.
«Faltan 1 año» era una oración con un pedazo pegado y pasó a ser dos —«Falta
un año» y «Faltan {n} años»—, y eso duplica las palabras comunes a las dos.
Se mide: la 2d-3 llevó la cáscara de 34.625 a **34.690**, sesenta y cinco
palabras, que es el orden correcto para una rebanada. La 2d-4 la llevó a
**35.146**, y son cuatrocientas cincuenta y seis: es la rebanada que más
oraciones partió en dos, porque el panel de contexto escribe el singular y el
plural de todo —«Una comunidad registrada, de un pueblo» y sus tres
hermanas— y porque el bloque de los once países tiene tres formas de
contestar según qué publique el organismo. Cada variante es una oración
entera y cada oración entera cuesta palabras. Es el precio de la regla, no un
descuido de la medición.

**Lo que sigue sin contarse, y a propósito:** los rótulos de una sola palabra.
Contar las palabras sueltas con mayúscula sumaría 6.367 apariciones más, y
**eso sí habría sido un error**: la mayoría abrumadora son nombres propios
—Kaqchikel, Mapuche, Diaguita, Valparaíso— que no se traducen nunca. Un
medidor no puede distinguir un rótulo del nombre de un pueblo, así que no se
cuentan, y eso queda escrito al lado del código que no los cuenta. La
diferencia con el caso de arriba es que este límite **se midió antes de
declararlo**: 6.367 apariciones, la enorme mayoría nombres propios.

**Y la cáscara no incluye `lib/`.** El medidor recorre `components/`, `app/` y
`hooks/`, que es la definición de cáscara de este plan; los motores son el
renglón de ~51.000 palabras de la tabla de arriba y el contenido territorial
el de ~158.000, los dos en `lib/`. Vale decirlo porque algunos motores
**escriben texto que sale en un panel de la fase 2**: `lib/saludCalculo.ts`
(2.342 palabras), `lib/planilla.ts` (2.025) y `lib/balanceHidrico.ts` (1.181)
no están en las 35.146 y aun así son la costura visible de cada rebanada —el
marco del bloque habla portugués y lo que el motor escribe adentro, no—. El
`lib/` entero, con el mismo medidor, son 255.322 palabras en 176 archivos.

La lección de la fase 1 era que el número que entra en un renglón de un plan
es siempre el más chico de los que se podían contar. La de acá es la otra
mitad, y vino dos veces: **un medidor se equivoca para arriba igual que para
abajo, y arreglar un error de más es la forma más común de cometer uno de
menos.** Los cuatro se arreglaron de la misma manera, que es mirar lo que el
medidor cuenta en un archivo que uno pueda leer entero.

`apps/web` suma otros 113.674 caracteres (~19.000 palabras).

Son 8.806 literales de prosa. **218.000 palabras es el largo de tres novelas**,
y por tres idiomas serían 654.000 si se tradujera todo a todo. No hace falta:
ver §6.

El contenido territorial son **260 fichas** de ecorregión y **228 bloques de
prácticas históricas**, y se eligen por ECO_ID o por país. Un proyecto en Brasil
nunca carga las fichas de Indomalaya.

---

## 4. Los cuatro riesgos propios de este trabajo

### 4.1 El riesgo que manda: los números adentro del texto

**788 literales (el 8,9 %) llevan una magnitud escrita a mano y sin
interpolar: 343.758 caracteres, el 26 % de toda la prosa.**

El peor párrafo tiene 5.532 caracteres y está en `biomasRegionalesAfrica.ts`,
con `6,5`, `7,3`, `1.418,4 mm`, `33,4 %`, `29,2 %` adentro de la prosa.

Esto es exactamente la forma de fallar que este repo tiene escrita en su propio
`CLAUDE.md`: *acequia no falla estrellándose, falla imprimiendo un número
plausible y equivocado*. Un traductor —persona o máquina— que ve «1.418,4 mm»
en un texto que está pasando al inglés tiene dos salidas y las dos son malas:
lo deja igual, y en inglés eso se lee **mil veces más**; o lo «corrige» a mano,
y entonces hay dos copias de una magnitud que nadie va a volver a comparar.
Ninguna de las dos la ve nunca alguien que lea castellano.

Y no es hipotético. El propio repo lo tiene anotado en
`apps/web/lib/courses/traducciones.ts`: las páginas en inglés y francés
estuvieron **un mes anunciando dos días de curso en vez de cuatro**.

**Conclusión de diseño: las magnitudes tienen que salir de la prosa antes de
traducir una sola palabra.** El texto queda con `{lluviaMm}` y el número lo pone
el código con el formateador del idioma. Esto es refactor con compuerta, no
traducción, y va primero porque después se multiplica por tres.

#### Corrección de la fase 1: los 788 no son una tarea, son tres

La primera versión de este apartado contaba los 788 juntos y los ponía en un
renglón de la fase 1. Al repartirlos por fase
(`_research/i18n-medicion/repartir-magnitudes.py`) resulta que no son el mismo
problema y no se arreglan igual:

| dónde | literales | caracteres |
|---|---|---|
| fase 2 · cáscara (interfaz y páginas) | 24 | 1.888 |
| fase 3 · motores, informe y guía | 249 | 24.233 |
| fase 4 · contenido territorial | **515** | **310.110** |

**El 92 % de los caracteres está en las fichas de ecorregión**, donde el número
no tiene una constante al lado: *es* el dato. «1.418,4 mm» en la ficha del
miombo seco es una precipitación medida, y sacarla a interpolación no es un
refactor de prosa, es mover el dato al modelo de la ficha, 260 veces. Eso es
trabajo de la fase 4 y hay que presupuestarlo ahí, no antes.

Y de los 273 que quedan, **la mayoría son citas**: `Open-Meteo / ERA5
(reanálisis, ~10 km)`, `ERA5-Land, capa de 28 a 100 cm`, `Mapa de 1 km (Beck et
al., 1991–2020)`, `Copernicus GLO-30 (~30 m)`, `ke = 0,9 contra 0,2 de una
campana` del HDS-5, `art. 34 de la Ley 24.240`. Son nombres de fuente,
versiones de dataset, resoluciones y referencias legales, y por el §4.2 **no se
traducen**: el arreglo no es interpolarlas, es que no entren nunca a la capa de
traducción.

Lo que sí es un problema de hoy —y no de traducción— es el subconjunto donde la
magnitud está **dos veces en el mismo archivo**: una como constante y otra
escrita a mano en un texto. Ahí la prosa ya puede estar mintiendo, igual que los
precios que encontró la fase 0. Son 84
(`_research/i18n-medicion/magnitud-duplicada.py`), y la fase 1 arregló los de la
cáscara: el sobrealto por asentamiento, que el panel escribía «5 %» y «10 %» al
lado de las constantes `ASENTAMIENTO_RODILLO_PCT` y
`ASENTAMIENTO_SIN_RODILLO_PCT` que `represaDiseno.ts` ya interpolaba en sus
propias notas; el agua útil asumida de riego, que estaba como `: 120` y como
«120 mm/m» a setenta líneas; y el 0,25 de las aguadas, que estaba **seis veces**
—cuatro literales en `aguadas.ts` y dos a mano en el panel— y que además eran
**dos 0,25 distintos**: el coeficiente de escurrimiento y la fracción de
elevación del keyline. Ese último tenía arriba un comentario que decía «aprox.
1/3 desde abajo» sobre un `0.25`, que es un cuarto: el comentario ya estaba
diciendo otra cosa que el código.

### 4.2 Los nombres comunes no se traducen: se buscan

`especies.ts` tiene `nombre: 'Yuca / mandioca'` y
`cientifico: 'Manihot esculenta'`. Un traductor pasa «yuca» a *yucca*, que es
otro género —*Yucca*, Asparagáceas, ornamental— y no se come. En inglés es
*cassava*; en portugués, *mandioca*; en francés, *manioc*.

El nombre científico es la clave invariante y ya está en el dato. El nombre
común de cada idioma **es una fuente, no una traducción**: sale de GBIF
*vernacular names*, de USDA PLANTS o del servicio de extensión del país, y entra
con la misma disciplina que pide la skill `motor-de-calculo` —la fuente primero,
el código después—. Lo mismo corre para los etnónimos de pueblos originarios,
que tienen exónimos aceptados distintos en cada idioma y mal traducidos ofenden.

**Lo que no se traduce nunca:** las citas bibliográficas, los nombres de las
fuentes (ISRIC, One Earth, RESOLVE), la clasificación WRB y Köppen —que ya son
internacionales—, los nombres científicos y los topónimos.

### 4.3 Los tests fijan el castellano

**1.531 aserciones sobre cadenas en 109 archivos**, y 1.300 números con coma
decimal en los tests. Hay dos caminos y conviene elegir a sabiendas:

- Si la traducción **reemplaza** la fuente, se rompen las 1.531.
- Si la traducción es una **capa paralela** y el castellano queda como fuente, no
  se rompe ninguna — pero entonces **nada vigila la capa nueva**, y una
  traducción que se queda atrás es el mismo problema de la vidriera y de
  `lib/plans.ts` de la landing.

Va la capa paralela, con tests propios: completitud, y que la traducción no
tenga dígitos donde el castellano tiene interpolación.

### 4.4 Los `'es-AR'` · **hecho en la fase 1**

El formateo estaba clavado en 376 llamadas —el plan decía 381, contadas de otra
manera— repartidas en 75 archivos de `apps/terreno`. Mientras eso siguiera así,
la app podía estar perfectamente traducida y seguir escribiendo «1.418,4» a un
lector estadounidense, que lo lee como uno coma cuatro: mil veces menos.

Ahora la etiqueta sale de `etiquetaIntl(locale)` en `@arteytierra/i18n`, y
`apps/terreno/tests/unit/estetica/idioma.test.ts` se pone rojo con dos redes: si
alguien escribe una de las cuatro etiquetas en código, y si alguien le pasa un
literal a `Intl` o a un `toLocale…`. La segunda es más ancha: agarra también un
`'de-DE'` que no esté en la lista.

Quedan los 92 `'es-AR'` de `apps/web`, 67 archivos, y la mayoría están en
`/admin`, que es pantalla de staff y va a seguir en castellano. No entraron en
la fase 1 porque el riesgo que describe el §4.1 es de la app, no del panel
interno; el día que entren, el guardia ya está escrito y se copia.

### 4.5 La marca no lleva artículo · **hecho (08/12/2026)**

En castellano la marca aparece siempre pelada —«lo que acequia no calcula»,
«el ajuste es de acequia», «un puente de acequia»— y no hay un solo
«la acequia» en toda la app: es un nombre propio escrito en minúscula, y eso
es deliberado, porque *la acequia* en castellano es la zanja de riego.

El portugués se lo fue poniendo sin que nadie lo decidiera. Al cierre de la
2d-29 el catálogo tenía **veintinueve «o acequia» y seis «a acequia»**, y una
sola entrada pelada —la de la alcantarilla, 2d-20—. Las dos formas aparecían
en rebanadas que no se ven entre sí, y cada una afirma algo distinto sobre el
género de la marca. El modo de falla no es de traducción: es que la pantalla
le adjudica a la marca una propiedad que la marca no declaró.

**Queda pelada, como en la fuente.** Elegir un género para la marca en
portugués es una decisión de marca —la tomaría también la landing y el
material de prensa, en otro repositorio— y no ponerlo dice exactamente lo que
dice el castellano. Es además la única de las tres opciones que no hay que
mantener sincronizada: el masculino habría que repetirlo en cada rebanada
nueva, y la red no puede adivinar cuál es el bueno.

Que no vuelva lo sostiene el test «LA MARCA NO LLEVA ARTÍCULO» del guardia
(`tests/unit/estetica/textos.test.ts`), que recorre los valores del catálogo
palabra por palabra y nombra al infractor. Va sobre el **valor** y no sobre la
clave por una razón de gramática: en castellano «a acequia le falta» es el
dativo y es correcto, y el portugués usa «a» para lo mismo, así que esa
oración se dice sin «faltar» —«é o número que acequia não tem»— para que la
red pueda distinguir el artículo de la preposición.

Queda una inconsistencia de marca que es de Jonatan y no se tocó: la clave
`'Ingresá para continuar con Acequia'` escribe la marca **con mayúscula**, y
es la única de la app que lo hace. Cambiarla cambia texto impreso en
castellano.

### 4.6 La cobertura del suelo · **hecha (10/12/2026)**

La rebanada 2d-30: `CoberturaPanel.tsx` con su motor, `lib/cobertura.ts`.

**Lo que esta rebanada encontró, y que no estaba en ninguna de las anteriores:
prosa guardada en la base.** `DatosCobertura` viaja entero adentro de
`panel_inputs` del proyecto, y ahí viajaban también `cn_hint` —la nota de
escorrentía— y `interpretacion` —las hasta cinco líneas de lectura de la
composición—, armadas con los números adentro el día del análisis. Dos
problemas en el mismo campo: una oración con el número adentro **no tiene
clave** que buscar en el catálogo, y una oración **guardada** queda en el
idioma del día en que se guardó.

El contrato `Aviso` resuelve el primero y ya tenía una respuesta para el
segundo: `avisoGuardado`, que envuelve la oración vieja en una clave que el
catálogo no tiene y la imprime tal cual. Es la respuesta correcta para
`ResultadoPatron`, donde el veredicto acompaña a unas líneas que el usuario
dibujó y se midió ese día. **Acá no**, y la diferencia vale escribirla: esta
prosa no es el registro de nada, es una función de los porcentajes, y los
porcentajes **sí** se guardan. Así que se dejan de guardar y se derivan de
`items` al mostrarlas, que es exactamente lo que `forrajePorCobertura` hizo el
17/10/2026 por el otro motivo. El resultado es mejor que una migración: un
proyecto analizado en 2026 y abierto en portugués lee la lectura en
portugués, sin tocar una fila de la base.

**La regla, para la rebanada que venga:** antes de convertir un motor, mirar
si su resultado se guarda. Si lo que se guarda es el registro de una decisión
o de una medición de ese día, va `avisoGuardado`; si es una función de datos
que también se guardan, **no se guarda más y se deriva**. Los otros tres
campos de `DatosCobertura` que son prosa —`dominante` y los `nombre` de
`top`— sí se quedan, porque el informe los lee y el informe es la fase 3.

**Una oración cambió de redacción.** La de las clases sin medición decía
«40 % del predio es cultivo y no hay ninguna medición de campo para esas
clases», con los nombres de clase en minúscula y unidos con «y». Las dos
cosas pasaban adentro del motor y las dos son decisiones de idioma: bajarle la
mayúscula a un rótulo traducido es **otra clave** (es lo que la 2d-26 sacó del
motor de la sombra) y la «y» no es la conjunción de todos los idiomas. El
contrato ya sabe traducir una lista rótulo por rótulo y unirla él, así que la
oración se dice con la lista entre paréntesis y la lista viaja en `rotulos`.

**Las once clases de ESA WorldCover entran al catálogo por su nombre**, con la
clave en el `valor` numérico, que es lo que se guarda y lo que tres módulos
indexan. Faltaban tres —«Construido / urbano», «Suelo desnudo / ralo» y
«Humedal herbáceo»— y las otras ocho ya estaban, porque
`lib/hidrologiaPredio.ts` tiene **su propia tabla de las mismas once clases**
con tres nombres más cortos. El catálogo paga catorce entradas para once
clases. Unificarlas cambia lo que imprime el panel de la cuenca, así que es
una decisión propia y no un arreglo de esta rebanada; queda anotada. **Se
cerró el mismo día, en el 4.8.**

**Lo que sigue en castellano acá, y por qué.** `datos.fuente` es la atribución
de ESA WorldCover y del Planetary Computer: viaja como cita y se imprime tal
cual, la misma deuda declarada de `DatosSuelo.fuente`. Y el `e.message` de un
fetch fallado —los dos `throw` del motor y lo que contesta
`app/api/cobertura`—, que es la deuda del idioma del servidor: la pantalla
traduce el reemplazo de cuando lo que vino no es un `Error`, que es lo mismo
que hacen el clima y el suelo desde la 2d y la 2d-18.

La red propia es `tests/unit/diseno/coberturaIdioma.test.ts`: las marcas sin
valor por todas las ramas alcanzables, que los avisos declarados y los
alcanzables sean el mismo conjunto, que el nombre de la clase viaje como
rótulo y no como dato —si alguien lo mueve, la cobertura sigue en verde y la
pantalla portuguesa imprime «Cobertura dominante: Bosque / arbolado»—, que
una lista de clases se traduzca una por una, y que el castellano no se haya
movido una letra al volverse plantilla. Se comprobó que falla: con el rótulo
pasado a dato se pone rojo, y con una plantilla sin su valor nombra la marca
que falta.

Las cuentas. La cáscara baja a **12.432 palabras en 83 archivos** (−257, el
archivo entero). El catálogo portugués pasa a **3.413 entradas, 553 kB**
(566.661 bytes) y el chunk de cliente que lo lleva a **510 kB** (521.996
bytes): +29 entradas, +6 kB de catálogo y +5 kB de chunk.

### 4.7 El agujero del paréntesis · **tapado (10/12/2026)**

La rebanada 2d-31 no agrega una pantalla: arregla el guardia. Y de paso dice
algo incómodo sobre todas las anteriores.

`textoJsxDe`, la red que busca prosa escrita suelta entre etiquetas, descartaba
**cualquier nodo con un paréntesis adentro**. El filtro tenía su razón: lo que
queda de un genérico de TypeScript entre dos `<` se lee igual que texto
—`Math.abs(u - metros80px)`, `, opts: Omit`— y había que sacarlo. El precio
era que una oración de pantalla con un paréntesis era invisible.

Y había un segundo agujero, más ancho, en el rango que captura: admitía una
interpolación `\{[^{}]*\}` **sin llaves adentro**, y una con un literal de
plantilla las tiene —`` {xs.map(x => `${x.a} ${x.b}`)} ``—. Ahí el rango no
podía cruzar la interpolación, partía la oración en pedazos, y los pedazos se
caían por el filtro de `=>`.

**Por los dos juntos se escapaban doce oraciones**, todas en archivos que
`TRADUCIDOS` declara traducidos: seis de `CutFillPanel`, dos de
`PastoreoPanel`, dos de `ReservaPredioPanel`, una de `RepresaCriteriosBloque` y
una de `CorteDeForrajeBloque`. Una de ellas —el párrafo de lo que sale del
plano, en `PastoreoPanel`— es **casi gemela de una que sí está traducida** en
`ProduccionPanel`: la oración quedó atrás en una edición y el guardia no pudo
verla.

Lo que esto dice del presupuesto: **la cáscara que falta no cambia** —esas
doce oraciones vivían en archivos que la cuenta ya daba por hechos—, y eso es
justamente el problema. Un archivo «declarado traducido» valía lo que la red
podía ver de él. De acá sale una regla que vale para la fase 3: **cuando se
afloja un filtro del guardia hay que volver a correrlo sobre todo lo
declarado**, no sobre la rebanada del día.

**El criterio nuevo.** Lo que distingue prosa de resto de genérico no es el
signo: es el castellano. Dos palabras función distintas —`de`, `la`, `que`,
`con`, `para`— y es una oración; `Math.abs(u - metros80px)` no tiene ninguna.
Las palabras van **sin acento** a propósito: el `\b` de JavaScript es ASCII, así
que `\bmás\b` no engancha nunca y ponerla sería engañarse.

**Tres decisiones de la traducción que vale anotar.**

El reemplazo de `useTextoRelieve` es texto de pantalla. El hook devuelve el
nombre de la fuente —«swissALTI3D (~2 m)», que es un dato— pero cuando
todavía no se sabe cuál es devuelve «el modelo de elevación», que es una
oración. Como el hook ya acepta ese reemplazo por parámetro, se traduce en el
borde: `useTextoRelieve(t('el modelo de elevación'))`. El hook no se toca, y
los otros cinco paneles que lo usan entran con su rebanada.

El botón adentro de la oración se resuelve con el énfasis de `tr`. En
`ReservaPredioPanel` la oración tenía un botón «Captación» en el medio, armado
con tres pedazos de JSX. El mecanismo que el repo ya tiene para un tramo con
su propio envoltorio es `*asi*`, y el envoltorio puede ser un botón igual que
un `<b>`: la oración queda entera en una clave y el tramo enfatizado recibe el
`onClick`.

Y lo que viaja como dato, declarado: los `ejemplos` de la tabla `DESCANSOS` de
`lib/manejos.ts` —«pasto ovillo, cebadilla, festuca alta…»—. Son nombres
comunes de forrajeras y traducirlos al portugués de Brasil es una decisión de
contenido con fuente, no una rebanada de cáscara: «cebadilla» no es una palabra
que se adivine. Por ahora la oración está en portugués con la lista en
castellano adentro, que es la misma deuda declarada de `DatosSuelo.fuente`, y
la tabla queda nombrada para cuando se pague.

Las cuentas. La cáscara **no se mueve**: sigue en 12.432 palabras en 83
archivos. El catálogo portugués pasa a **3.427 entradas, 557 kB** (570.346
bytes): +14 entradas y +4 kB.

Y el arreglo de este rango abrió un agujero nuevo el mismo día. Está en el
§4.10, con las siete oraciones que escondió.

### 4.8 Una sola tabla de clases de cobertura · **hecho (10/12/2026)**

La deuda que el 4.6 dejó anotada. `lib/hidrologiaPredio.ts` tenía su propia
copia a mano de las once clases de ESA WorldCover, con tres nombres más
cortos, y `lib/cobertura.ts` tenía la tabla de la clasificación con el color y
el grupo. El catálogo pagaba catorce entradas por once clases, y cada idioma
nuevo iba a pagar lo mismo.

Pero el precio no era sólo el catálogo, y eso recién se vio al medirlo: **la
misma clase salía escrita de dos maneras en la misma app**, según por dónde
hubiera pasado el dato. La línea del CN ponderado decía «Construido» y la de
lo que no es tierra de pastoreo —que indexa `CLASES_WC`— decía «Construido /
urbano». Es el caso de la skill `fuente-unica-de-verdad`: un dato con dos
definiciones a mano se desincronizó en tres de once filas y nadie lo decidió.

`nombreWC` ahora lee de `CLASES_WC` y la copia se borró. No hubo que mover la
tabla a un módulo propio porque no hay circularidad: `cobertura.ts` y su cadena
—`forrajeMedido`, `types`, `aviso`— no tocan `hidrologiaPredio`.

**Cambia texto impreso en castellano, y es el único de las dos rebanadas de
hoy.** Los tres consumidores —`CuencaPanel`, `SwalesPanel` y la nota de
`CutFillPanel`— pasan a decir «Construido / urbano», «Suelo desnudo / ralo» y
«Humedal herbáceo» donde decían el nombre corto. Los tres son `<p>` de 9 px con
`leading-tight` y sin `truncate`, así que el renglón se envuelve y no se corta:
en un predio con tres clases largas la línea del CN ocupa un renglón más.

Del catálogo se fueron dos claves huérfanas, `'Construido'` y `'Humedal'`.
`'Suelo desnudo'` se quedó, y vale decir por qué: es también el rótulo de la
métrica de `CoberturaPanel`, así que se verificó una por una con `git grep`
antes de borrar. Se comprobó que la red las ve: con `'Construido'` repuesta,
«NINGUNA ENTRADA DEL CATÁLOGO QUEDÓ HUÉRFANA» se pone roja y la nombra.

El catálogo queda en **3.425 entradas, 557 kB** (570.286 bytes).

### 4.9 El master plan · **hecho (10/12/2026)**

La rebanada 2d-33: el panel de sugerencias del master plan y su motor. Lo que
tiene de propio es que **el resultado del motor se guarda**. `master_plan`
viaja en los metadatos del proyecto con el nombre de cada elemento ubicado y
los motivos por los que esa celda ganó, así que un plan generado en castellano
iba a seguir diciéndolo en castellano para siempre. Es la misma falla que el
4.6 encontró en `DatosCobertura`, y acá la salida **no puede ser la misma**:
allá la oración se dejó de guardar y se deriva al mostrarla, y acá derivar
quiere decir volver a correr el motor, que movería las sugerencias de lugar.
La ubicación de cada elemento es el resultado de una corrida de ese día sobre
esa topografía y con ese programa; no es una función de datos que también se
guarden. Así que el plan viejo se lee con `avisosGuardados` —que imprime tal
cual lo que no es una plantilla— y lo que se genera de ahora en más son las
treinta y cinco plantillas de `AVISOS`.

La regla que queda escrita, que es la que faltaba al lado del contrato de
`lib/aviso.ts`: **antes de convertir un motor hay que mirar si su resultado se
guarda, y si se guarda hay que decidir cuál de las dos cosas es.** Si es el
registro de una decisión o de una medición de ese día, va `avisoGuardado`. Si
es una función de datos que también se guardan, no se guarda más y se deriva.
El master plan es el primer caso y la cobertura era el segundo.

**Dos mayúsculas cambian en el castellano impreso**, y es todo lo que cambia:
el dimensionado del pastoreo dice «20 cab. Bovino ≈ …» donde decía «bovino», y
el motivo de vecindad «junto a Casa / vivienda» donde decía «casa / vivienda».
Las dos salían de un `.toLowerCase()` adentro del motor, y bajarle la
mayúscula a un rótulo traducido es una decisión de idioma que no va ahí
(4.6/2d-26). La alternativa era tener el rótulo en minúscula como **otra**
clave, y eso pide una segunda copia a mano de los diecisiete rótulos de
`TIPOS_ITEM`: la falla por duplicación otra vez. Es la salida que ya tomó el
4.6 con las clases sin medición —decir la oración de manera que la mayúscula
corresponda— y acá corresponde mejor que antes, porque lo que la oración
nombra es el elemento tal como está escrito en la lista del programa, no la
palabra común.

Tres cosas más que aparecieron:

- **El nombre que escribió el usuario viaja como dato y no como rótulo.** Un
  rótulo vuelve a pasar por el traductor, así que quien le puso «Galpón» a su
  elemento personalizado lo vería convertido en «Galpão». El test lo prueba con
  ese nombre exacto, que está en el catálogo.
- **El cartel del mapa se cierra en `MapaTerrenoApp` y no en `MapLeaflet`**,
  que no habla ningún idioma: el nombre es una plantilla y cerrarla pide un
  traductor. Si no, el plano diría una cosa y el panel otra en la misma
  pantalla. Va como un campo `rotulo` al lado del elemento.
- **La zona que sale de «Crear zona» se nombra en el idioma del día.** Desde
  ese clic el nombre es un dato del usuario —se guarda y se edita—, no una
  oración de pantalla que haya que volver a traducir.

La red propia es `tests/unit/diseno/masterplanIdioma.test.ts`, y corre sobre un
plan de verdad: una grilla sintética de 14×14 con una ladera, un valle y un
programa con un ítem de cada forma de dimensionar. Mira las marcas sin valor,
que todo aviso alcanzable esté declarado, que toda plantilla declarada esté
nombrada en el motor, qué viaja como rótulo y qué como dato, que el castellano
del dimensionado no se haya movido, y que un plan guardado antes se imprima tal
cual. Se comprobó que falla: con el nombre propio del usuario pasado a rótulo
se pone roja.

Los veintitrés motivos del terreno no se pueden alcanzar todos con una grilla
—cada uno pide su combinación de pendiente, acumulación y exposición—, así que
ahí la exigencia es la que se puede sostener barata: que cada plantilla esté
nombrada en el código. Queda dicho porque es más débil que la del 4.6.

### 4.10 El quinto agujero del guardia · **tapado (10/12/2026)**

Lo abrió el 4.7 y lo encontró el medidor de la cáscara, al recibir el mismo
arreglo.

La 2d-31 amplió el rango de `textoJsxDe` para que una interpolación con un
literal de plantilla adentro no partiera la oración, y de paso **le dejó pasar
el `<` y el `>`**. Con eso una interpolación que *abre otro JSX*
—`{cond && <p>Texto</p>}`— también entra en el rango: un nodo de afuera se la
come entera y el borrado de marcas se lleva el texto de adentro.

El agujero se abrió del lado peligroso, que es el que no se nota. **Siete
oraciones de `CutFillPanel.tsx` quedaron invisibles ese día**, en un archivo
declarado traducido desde la 2d-4, y dos de ellas son las notas de cómo se
calcula el muro —lo más caro que dice ese panel—. Ya están traducidas, en esta
misma rebanada.

El arreglo es admitir la anidación **sin ángulos adentro**: un literal de
plantilla pasa y un JSX anidado vuelve a cortar el rango, que es lo que
corresponde porque el nodo de adentro se mide por su cuenta. Medido en el
medidor, que es donde se puede medir: con ángulos pierde 889 palabras de prosa
de verdad y gana 514; sin ángulos pierde 75 y gana 454.

Y la lección se repite por tercera vez, así que vale escribirla como regla:
**el mismo criterio escrito en dos archivos se corrige una vez y sigue mal en
el otro.** La 2d-3 arregló el rango en el medidor y no en el guardia; la 2d-31
lo arregló en el guardia y no en el medidor; y el arreglo de la 2d-31 estaba
mal en los dos. El criterio del texto suelto del JSX vive hoy en
`tests/unit/estetica/textos.test.ts` y en `_research/i18n-medicion/medir-cascara.py`,
y el día que haya un tercero hay que unificarlos.

Las cuentas, y hay que leerlas con cuidado porque **el instrumento cambió en
esta rebanada**:

- La cáscara que falta es **11.970 palabras en 101 archivos**. No es comparable
  con las 12.432 en 83 de ayer, y las dos razones están nombradas: ahora la
  resta se cuenta **por archivo** y no por grupo —un grupo de `app/` junta
  varias páginas y puede tener una traducida y otra no, así que restar grupos
  enteros miente para los dos lados—, y el rango arreglado ve +197 palabras que
  antes se tragaba. Con el instrumento quieto, la rebanada saca 207: el panel
  entero.
- `medir-cascara.py` ahora imprime esa resta él mismo, leyendo la lista
  `TRADUCIDOS` del guardia. Hasta hoy el número se sacaba a mano en cada
  rebanada, que es como se perdió la definición.
- El catálogo portugués pasa a **3.507 entradas, 567 kB** (580.158 bytes) y el
  chunk de cliente que lo lleva a **520 kB** (532.142 bytes): +82 entradas y
  +10 kB de fuente, +8 kB de los que viajan al navegador.

---

### 4.11 El informe · **hecho (11/12/2026)**

La rebanada 2d-34 es la más grande de la serie: `components/InformeView.tsx`
son 2.991 palabras, cinco veces el segundo renglón, y es la **única pantalla
de la app que se comparte con alguien de afuera**. De ahí salen cinco
decisiones que no son de traducción.

**El informe compartido habla el idioma del lector, no el del dueño.**
`/informe/[token]` es público: lo abre un cliente, un contratista, un técnico
del municipio. El orden de resolución es el de siempre menos el perfil
—cookie, `Accept-Language`, castellano—, porque quien lee no tiene perfil en
acequia. Lo que **sigue siendo del dueño** es el plan: la marca de agua y el
permiso de descarga los decide la suscripción de quien generó el informe, y
eso no se toca. Dos atributos de la misma página, dos dueños distintos.

**El contenido del territorio se queda en castellano, y se dice una vez al
pie.** La ficha de la ecorregión, las prácticas fechadas, los saberes, los
análogos y el «lo que no dice» de la cifra nacional son contenido —están
escritos a mano, con fuente y fecha— y no entran al catálogo. En un panel eso
se marca con un distintivo «ES»; en un informe impreso, no: un badge en una
hoja que alguien va a imprimir y llevar a una reunión es ruido. Va **una
oración al pie del capítulo**, y sólo cuando el informe no está en
castellano.

**Quitarle una palabra a un rótulo traducido es la misma falla que bajarle la
mayúscula.** El recuadro del suelo decía
`ROTULO_INTENSIDAD[x].replace('Meteorización ', '')` para no repetir la
palabra que el rótulo de arriba ya dice. En castellano queda «moderada»; en
portugués, `Meteorização moderada` no contiene la cadena que se busca, así
que el `.replace()` no hace nada y el recuadro imprime el rótulo entero
adentro de un rótulo. La forma corta es **otra tabla** —`INTENSIDAD_SOLA`, en
`lib/sueloPorQue.ts`—, y un test fija que las dos digan lo mismo
(`ROTULO_INTENSIDAD[k] === 'Meteorización ' + INTENSIDAD_SOLA[k]`), que es la
única forma de que no se desincronicen.

**Una oración tiene que estar escrita entera y en un solo literal.** La regla
de la 2d-3 decía «entera en algún lado»; faltaba la segunda mitad. Las
plantillas de `aspectosInforme.ts` estaban enteras pero cortadas con `+` para
que la línea no pasara de los ochenta caracteres, y el guardia lee los
literales de uno en uno: una oración partida en cuatro le llega como cuatro
claves que el catálogo no tiene, y ninguna de las cuatro es traducible. La
línea larga gana.

**Y una red que se queda ciega justo cuando el archivo se traduce.** El test
de `nombreDelRelieve` barre los componentes buscando a alguien que afirme a
mano de qué modelo de elevación salen las cotas. Leía el texto suelto del JSX
y los props que son rótulos… que es donde estaba el texto **hasta que la
pantalla entra al catálogo**. El anexo del informe dejó de ser texto suelto y
la red siguió en verde mirando un archivo donde ya no veía nada; lo acusó de
casualidad su propio control de excepciones ociosas, que exige que cada
excepción siga teniendo algo que justificarla. Ahora el detector lee también
lo que pasa por `t()`. **Traducir un archivo es la forma más silenciosa de
sacarlo de la vigilancia**, y hay que revisar toda red que lea la pantalla.

Lo demás de la rebanada, en corto:

- La clase de aridez viaja como **rótulo** y abre la oración, así que el
  resumen ejecutivo pasa de «Clima semiárido: priorizar captación…» a
  «Semiárido: priorizar captación…». **Es el único cambio de castellano
  impreso de la rebanada** y hay que confirmarlo con Jonatan.
- `lib/aspectosInforme.ts` pasó al contrato `Aviso`: 17 plantillas en
  `ASPECTOS`, declaradas en `BLOQUES_INDIRECTOS` como las de los otros
  motores, y `aspectosAConsiderar` devuelve `Aviso[][]` —cada elemento es un
  renglón, y cada renglón un párrafo de oraciones enteras—. Se fueron
  `BANDA`/`BANDA_ENTRE`, que eran fragmentos pre-pegados con la palabra
  «entre» adentro.
- El borrador (`/informe/borrador`) se partió en un componente de servidor
  que resuelve el idioma y un cliente (`InformeBorrador.tsx`) con el
  `useEffect` de siempre; sus tres oraciones de vacío se traducen.
- El guardia aprendió a no pedir traducción de una hoja de estilos: un
  literal con `@media`, `@page` o `!important` no es texto de pantalla, y la
  alternativa era una entrada de 300 caracteres en la lista de excepciones.
- Nueve títulos de capítulo (`TITULOS`) y las ocho clases de actividad de
  `lib/contextoActual.ts` (`ROTULO_CLASE`) entraron como bloques indirectos.
- Deudas declaradas en el código, que son prosa de motor y entran con su
  motor: `lib/suelos.ts` (las cautelas de turba y suelo expansivo),
  `lib/sueloPorQue.ts`, `lib/rocaMadre.ts`, `lib/categorias.ts`,
  `lib/redAgua.ts`, `lib/hidraulica.ts`, `lib/riego.ts`, `lib/carbono.ts`,
  `lib/zonificacion.ts`, `lib/clima.ts` y `lib/contextoActual.ts`.

Las cuentas:

- La cáscara que falta baja a **8.963 palabras en 99 archivos**, desde las
  11.970 en 101. La rebanada saca 3.007 palabras, el 25 % de lo que quedaba.
- El catálogo portugués pasa a **3.928 entradas, 623 kB** (637.632 bytes) y el
  chunk de cliente que lo lleva a **573 kB** (586.655 bytes): +421 entradas y
  +56 kB de fuente, +53 kB de los que viajan al navegador. Es el salto más
  grande desde la 2d-4, y hace la deuda del `import()` por idioma más caro de
  seguir postergando.
- **La próxima es `app/guia/page.tsx`** (923 palabras), que es cáscara de
  verdad: arriba sólo quedan los textos legales —que son del abogado— y
  `app/api/`, que espera la decisión del idioma del servidor. Después,
  `EntregasDePapel.tsx` (515) y `ModeloDeclaradoAnexo.tsx` (355), que **ya
  dejaron de ser fase 3**: ahora el informe habla portugués y esas tres hojas
  son las únicas secciones que saldrían en castellano adentro de él, que es
  justo al revés de lo que la 2d-19 quería evitar.

---

### 4.12 La guía de uso · **hecho (11/12/2026)**

El medidor la tenía primera con 923 palabras, y el medidor mide la cáscara.
`lib/guia.ts` tiene **4.678 más** en 492 literales, así que la rebanada de
verdad eran **5.601 palabras** y traducir sólo la página habría dejado un
marco portugués alrededor de un manual entero en castellano. Es la primera
vez que el renglón del medidor es la quinta parte del trabajo, y la razón es
estructural: el medidor no lee `lib/`, porque `lib/` era «motores» cuando se
escribió.

**Lo primero que hubo que mover: `rico` salió de `contextoIdioma.tsx`.**
`/guia` es un componente de servidor, y un servidor que importa de un módulo
`'use client'` no recibe la función: recibe una referencia de cliente y se
rompe al llamarla. Copiarla era repetir la falla que este repo ya cometió
tres veces —el mismo criterio escrito en dos archivos se corrige una vez y
sigue mal en el otro—, así que `rico` y `TraductorRico` viven ahora en
`lib/enfasis.tsx`, que no declara directiva, y `contextoIdioma` los
re-exporta porque era de ahí de donde los importaba todo el mapa.

**La página se llama `tr` a propósito.** El guardia busca las claves con
`\btr?\(`, de modo que una oración escrita dentro de `rico(t, '…')` queda
fuera de su cobertura. El primer borrador la llamaba así y las cuatro
oraciones con énfasis quedaban invisibles. **El nombre del ayudante es parte
del contrato del guardia**, y eso está ahora escrito en el código.

**`generateMetadata`, la primera de la app, la pidió el guardia.** Las otras
siete páginas traducidas tienen un `metadata` estático en castellano y pasan
porque su título es una palabra —«Ingresar», «Mi cuenta»— y la red que busca
oraciones sueltas arranca en dos. Acá el título tiene tres y la descripción
es un párrafo, así que quedaron acusadas, y con razón: esa descripción es el
texto que aparece cuando alguien pega el enlace de la guía en un chat, que es
el uso que esta página tiene. El resto de la app sigue con el `<title>` en
castellano y eso sigue siendo una deuda del lote.

**El sexto agujero de `textoJsxDe`, y el único que falló del lado bueno.**
`Promise<Metadata>` dejó un `>` que no cierra ninguna etiqueta arriba de un
`const SECCIONES: Array<…>`; el rango los unió, el borrado de llaves se llevó
el cuerpo entero de la función y lo que quedó —`const SECCIONES: Array`— pasó
todos los filtros y se acusó como prosa sin traducir. Lo distingue la llave:
una interpolación de JSX no lleva punto y coma adentro y el cuerpo de una
función siempre lo lleva. Es el primer filtro que **tapa** algo, así que se
verificó antes de ponerlo —replicando la función en los dos estados sobre las
55 pantallas declaradas— y lo único que deja de ver es ese falso positivo.

**Y una red que se quedó mirando una oración que ya no existe.** La
`{paso}` del suelo —«una celda de ~1 km de lado»— era hasta hoy un literal
de plantilla con `${PASO_SUELO_HABITUAL}` adentro, es decir, intraducible.
Pasó a marca, y con eso `tests/unit/suelo/pasoSuelo.test.ts`, que buscaba
`'~1 km'` en el texto de la guía, se habría puesto verde con la marca vacía.
Es el mismo agujero que la 2d-34 encontró en la red del relieve. Ahora mira
las dos mitades: que la oración lleve marca y que lo que la llena sea el paso
del camino principal, que es más fuerte que antes.

Lo demás de la rebanada, en corto:

- Las doce tablas de `lib/guia.ts` entraron como bloques indirectos, con
  `salvo: ['fuente']` en los DEM para importar —el nombre del producto de
  cada instituto no se traduce, §4.2— y `salvo: ['archivo']` en las capturas,
  donde lo que se lee es el `alt`.
- `ROTULO_HERRAMIENTA` no agregó **ni una** entrada al catálogo: son los 35
  rótulos del riel, que ya estaban desde la 2b. Está declarado igual, y eso
  es el punto: si mañana la guía le cambia el nombre a una herramienta, el
  guardia pide la traducción del nombre nuevo en vez de dejar que la guía y
  el mapa digan dos cosas distintas.
- `precioDe()`: la plantilla de precios imprimía «US$ null/año» para el plan
  gratis sin que nada se pusiera rojo, porque TypeScript no estrecha el
  segundo campo cuando el ternario pregunta por el primero. Ahora los dos se
  prueban. No era idioma, era un número plausible y equivocado.
- `SECCIONES_DEL_INFORME` se sacó de adentro del JSX: una tabla de rótulos
  metida en un `.map()` es, para el guardia, doce literales que nadie declaró.
- `tests/unit/diseno/guiaIdioma.test.ts` mira lo que el guardia no puede: va
  por las tablas **importadas**, campo por campo, y le pide catálogo a cada
  valor, porque un literal todo en minúscula y sin acentos —`'mojones'`,
  `'caminos'`— no es prosa para su heurística. Y comprueba que la página no
  imprima ningún campo crudo, que es la forma de que una tabla declarada y
  con catálogo completo igual salga en castellano.

Las cuentas:

- La cáscara que falta baja a **8.040 palabras en 98 archivos**, desde las
  8.963 en 99.
- El catálogo portugués pasa a **4.295 entradas, 695 kB** (711.213 bytes) y
  el chunk de cliente que lo lleva a **640 kB** (656.071 bytes): +367
  entradas, +72 kB de fuente, +67 kB en el navegador.
- **Pero `/guia` no paga ninguno de esos bytes.** Sale `○ (Static)` con 107
  kB de primera carga, igual que antes: es un componente de servidor puro, la
  traducción ocurre al construir y al navegador sólo le llega HTML. Es la
  primera pantalla traducida que no manda el catálogo a nadie. El día que se
  prenda `ENABLE_LOCALES=pt` pasa a dinámica y ahí sí cuesta un renderizado
  por visita; la salida —`/guia` y `/pt/guia` con `generateStaticParams`— es
  una decisión de URL y no se toma adentro de una rebanada de traducción.
- **La próxima es `EntregasDePapel.tsx`** (515) con `ModeloDeclaradoAnexo.tsx`
  (355): son las dos hojas que todavía saldrían en castellano adentro de un
  informe en portugués. Arriba de ellas quedan sólo las tres legales (1.611
  palabras entre `/terminos`, `/privacidad` y `/arrepentimiento`), que son
  decisión de Jonatan, y `app/api/` (1.208), que espera la decisión del
  idioma del servidor. (Las tres legales las decidió al día siguiente y ya
  están hechas: ver la §4.13.)

---

### 4.13 Las tres páginas legales · **hecho (12/12/2026)**

`/terminos` (724 palabras), `/privacidad` (592) y `/arrepentimiento` (295).
Estuvieron fuera de la lista de traducidas desde la 2d-1 y **no por falta de
implementación**: eran una decisión sobre en qué idioma obliga un contrato, y
este plan decía que las traduciría un abogado y no un catálogo. Jonatan la
tomó el 12/12/2026 —se traducen— y con ella la que la traducción sola no
contesta.

**Cuál de las dos versiones rige.** Una traducción de cortesía de un texto
que obliga crea una segunda versión que nadie redactó, y ante una ambigüedad
en un contrato de consumo la lectura que vale es la que favorece al
consumidor: es decir, la de enfrente. La salida habitual es decirlo en la
propia página, y eso no es traducir nada: es **texto legal nuevo**, así que no
lo escribe el agente. Lo eligió él de tres opciones, y las tres páginas
terminan con la misma línea, en los dos idiomas:

> Las traducciones de esta página son de referencia: la versión en castellano
> es la que rige.

Está fijada por un test, porque una línea que nadie reclama se borra sola en
la próxima edición y con ella se pierde la decisión.

#### Lo que no se traduce, y es la regla vieja aplicada a un lugar nuevo

El §4.2 dice que los nombres propios se buscan, no se traducen, y
`lib/aviso.ts` dice lo mismo de las citas: una cita traducida deja de poder
buscarse, que es para lo único que está. **Una norma es una cita.** Así que
`Ley 24.240`, `Ley 11.723`, `Ley 25.326` y la `Resolución 424/2020` se nombran
como se llaman, y lo mismo el `INPI`, el `COPREC` y la `Agencia de Acceso a la
Información Pública`. La oración que las cita sí se traduce: «os arts. 34 e
seguintes da Ley 24.240».

Eso ya estaba escrito en la cabecera de `pt.ts` desde la 2d-1 —para la única
oración que entonces nombraba la ley—, y un criterio escrito en un comentario
no es un criterio: el día que alguien «arregle» la traducción a «Lei 24.240»
nada se pondría rojo. Ahora se pone, con el test «EL NOMBRE DE LAS NORMAS NO
SE TRADUCE», que recorre **el catálogo entero** y no sólo estas páginas.

#### Lo que faltaba en `rico`: dos cosas distintas en la misma oración

Hasta acá, todo lo resaltado adentro de una oración se dibujaba igual —una
negrita, una bastardilla, un botón— y un solo envoltorio alcanzaba. Un
contrato rompe ese supuesto tres veces:

- «Para ejercerlo alcanza con escribir a *info@…* desde el correo de tu
  cuenta, o usar el *botón de arrepentimiento*» — **dos enlaces a destinos
  distintos** en la misma oración.
- «Escribinos a *info@…* y respondemos dentro de los plazos legales: *diez
  (10) días corridos* para el acceso y *cinco (5) días hábiles* para la
  rectificación» — un enlace y dos negritas.
- «Para *cancelar la renovación* … lo más rápido es hacerlo vos en *tu
  cuenta*» — una negrita y un enlace.

Las dos salidas conocidas no sirven y están escritas desde la 2d-2: partir la
oración la vuelve intraducible, y mandar markup desde el catálogo es inyectar
HTML desde un archivo de datos. Así que `fuerte` recibe ahora también **el
orden del énfasis** y decide con eso. Es compatible hacia atrás: quien resalta
una sola cosa ignora el segundo parámetro, y las 215 negritas de los paneles
no se enteraron.

**El riesgo propio que eso abre, nombrado:** si una traducción invierte el
orden de dos énfasis, el enlace queda puesto sobre el texto equivocado, y el
guardia no lo ve —compara *cuántos* énfasis tiene cada lado, no cuál es cuál—.
Por eso las tres oraciones tienen su propio test, que fija qué es cada énfasis
en cada idioma. Es la misma clase de red que el `{paso}` de la 2d-35: el
guardia cuenta, el test de la rebanada dice qué.

#### Tres cosas más que el guardia no podía ver

1. **La fecha de actualización.** Pasa por el traductor —en portugués el mes
   se llama de otra manera— pero la clave es una constante del módulo y no un
   literal adentro de `t()`, así que `clavesDe` no la alcanza. Es la clase de
   hueco que degrada bien y no se nota nunca: una página portuguesa diciendo
   «18 de noviembre de 2026». El test la lee del archivo con una expresión
   regular, así que el día que la fecha cambie va a pedir la nueva.
2. **El correo escrito a mano.** `/terminos` y `/privacidad` lo tenían
   literal —`info@arteytierra.org`, tres veces entre las dos— al lado de
   `PROVEEDOR.email`, que es el mismo dato de `lib/titular.ts`. No es un
   problema de idioma y apareció traduciendo: una oración con el correo
   adentro obliga a mirar de dónde sale. Ahora sale de un solo lugar en los
   cuatro, y hay un test.
3. **`IdentificacionProveedor`.** Son seis rótulos —«Razón social:»,
   «Domicilio:»— y el idioma le llega por prop, como a `PasswordUpdateForm`.
   Sin eso, las tres páginas habrían salido en portugués con la ficha del
   proveedor en castellano adentro, que es justo la asimetría que la 2d-19
   dejó declarada como lo que no se hace.

#### El botón que todavía no habla portugués

La política dice «Si usás «Mi ubicación», el navegador te pide permiso…», y
ese botón está en `MojonForm.tsx`, que **no está traducido**. Escribir el
nombre castellano pegado adentro de la oración portuguesa queda bien hoy y mal
para siempre; traducirlo a mano deja la política nombrando un botón que no
existe. Va por el traductor, con su propia clave, la misma que va a usar
`MojonForm.tsx` el día que se traduzca: hasta ese día el botón dice «Mi
ubicación» y la política «Minha localização», y después quedan iguales **sin
que nadie toque esta oración**.

#### Y de paso: la clase de aridez volvió a «Clima semiárido»

La 2d-34 sacó el `toLowerCase()` del motor —bajarle la mayúscula a un rótulo
que se va a traducir es una decisión de idioma tomada donde no va— y el
castellano impreso quedó «Semiárido: priorizar captación…». Jonatan prefiere
el de antes. La oración vuelve a decir «Clima semiárido: …» y **lo que no
vuelve es el `toLowerCase()`**: la forma en minúscula está escrita en
`CLASE_ARIDEZ_EN_ORACION`, al lado de las seis clases, con un test que las
ata y seis entradas en el catálogo. Es la tabla hermana de `INTENSIDAD_SOLA`
—la forma corta de la meteorización— y el mismo argumento: una clave fabricada
al correr no existe en ningún archivo y nadie la puede traducir.

#### Las cuentas

- La cáscara que falta baja a **6.423 palabras en 94 archivos**, desde las
  8.040 en 98.
- El catálogo portugués pasa a **4.405 entradas, 721 kB** (738.431 bytes):
  +110 entradas, +26 kB.
- **Las tres páginas no pagan ninguno de esos bytes.** Salen `○ (Static)` con
  104 kB de primera carga, exactamente lo mismo que antes: son componentes de
  servidor puros, como `/guia`. Ya son cuatro las páginas traducidas que no le
  mandan el catálogo a nadie, y las cuatro pasan a dinámicas el día que se
  prenda `ENABLE_LOCALES=pt`.
- **La próxima sigue siendo `EntregasDePapel.tsx`** (515) con
  `ModeloDeclaradoAnexo.tsx` (355): las dos hojas que todavía saldrían en
  castellano adentro de un informe en portugués. El anexo se hizo el 12/12
  (§4.14), así que queda `EntregasDePapel.tsx` con sus tres motores. Arriba de
  ella no queda nada más que `app/api/` (1.208), que espera la decisión del
  idioma del servidor.

---

### 4.14 El anexo del modelo declarado · **hecho (12/12/2026)**

El anexo B del informe: la hoja que dice cuánto puede valer cada número, con la
superficie del predio y el desnivel declarados con su intervalo al 95 %, el
pedido de relevamiento ordenado por cuánto baja ese intervalo, y la explicación
de por qué los números vienen con un ±. Era una de las dos pantallas que
seguían imprimiéndose en castellano adentro de una hoja que desde la 2d-34
habla portugués; la otra son las tres entregas de papel.

Cáscara: 24 literales, 355 palabras. Prosa del motor que esa cáscara imprime y
que el medidor no ve: 479 palabras en `lib/modeloDeclarado.ts`. Resultado:
79 entradas nuevas de catálogo (4.405 → 4.484, 721 → 737 kB; el chunk que lo
lleva, 665 → 680 kB) y la cáscara que falta baja de 6.423 a 6.068 palabras en
93 archivos.

**El recorte del guardia no entra en el cuerpo de una función.** Es lo único
nuevo de esta rebanada y vale para todas las que vengan. `BLOQUES_INDIRECTOS`
declara el bloque de una constante con nombre y el recorte va desde la
declaración hasta el `}` que cierra en la primera columna; con
`export function declararDesnivel(params: {`, ese `}` es el que cierra el tipo
de los parámetros, así que el bloque sale con la firma y nada más. El nombre de
la magnitud, el rótulo de cada entrada y qué hay que ir a medir con qué estaban
escritos adentro de las tres funciones `declarar*`: **texto de pantalla que
ninguna red vigilaba**. Ahora son tres tablas —`MAGNITUD`, `ROTULO_ENTRADA`,
`MEDICION`— y el guardia las ve. La regla, entonces: una oración de pantalla
escrita dentro de una función es invisible para el guardia, y si no se puede
sacar afuera hay que declararla de otra manera.

**El `.toLowerCase()` de un rótulo traducido, otra vez.** La tabla del
relevamiento dice «la posición de cada mojón · para superficie del predio», y
esa minúscula salía de un `.toLowerCase()` sobre el nombre de la magnitud. Es
la falla de la clase de aridez de la 2d-34 y la de la forma corta de la
meteorización de la 2d-33, por tercera vez: la cadena que sale no existe en
ningún archivo y nadie la puede traducir. Se arregla igual —`MAGNITUD_EN_ORACION`,
al lado del nombre, con un test que las ata— y además el test exige que la
forma portuguesa también arranque en minúscula, que es para lo que existe.

**La unidad va en `datos`, no en `rotulos`.** «m²» es un símbolo del SI, no una
palabra: un rótulo vuelve a pasar por el traductor y «m³» no es ni puede ser
una entrada de catálogo. La diferencia no es teórica, porque `leerDeclaracion`
manda las dos cosas en el mismo objeto.

**El nombre de un modelo de elevación es un nombre de producto.** Nueve de las
diez etiquetas de `ETIQUETA_RELIEVE` —«Copernicus GLO-30», «swissALTI3D», «IGN
España MDT»— se nombran como se llaman, igual que la `Ley 24.240` de las
páginas legales; la décima, «DEM propio», es prosa y en portugués es «MDE
próprio». La tabla estaba sin declarar desde la 2d-1 y por eso nadie pedía su
portugués: el anexo fue la primera pantalla traducida que la imprime. Las tres
que llegan a tres palabras quedaron en `IGUALES_A_PROPOSITO`.

**El vocabulario del GUM no se traduce con un diccionario.** El VIM del INMETRO
fija `incerteza-padrão` para la incertidumbre típica y `fator de abrangência`
para el factor de cobertura, que son los términos con los que un laboratorio de
calibración lee esta hoja. «Incerteza típica» y «fator de cobertura» se
entienden y no son los términos. Están clavados en el test.

**Lo que el motor no debía traducir.** Las tres citas —el GUM, el manual de
Copernicus, el paper de SRTM— quedan igual en los dos idiomas, y la `nota` de
cada exactitud publicada —la trazabilidad de por qué se eligió ese número, que
cita en inglés la especificación de la misión— se declaró como dato con `salvo`
y no se traduce: no sale impresa en ninguna pantalla.

**Y una falla que encontró la suite.** `lib/planilla.ts` pegaba el motivo de la
exactitud con una oración propia dentro de un `${}`, y cuando el motivo pasó a
ser un aviso la planilla imprimió `[object Object]`. Lo atajó un test que ya
existía. Como esa planilla todavía habla un solo idioma, el arreglo es
`textoDeAviso(inc.motivo)` —su castellano, letra por letra— y las dos mitades
se van a pegar con una plantilla cuando le toque su rebanada. Anotado también:
esa misma planilla filtra sus advertencias por prefijo castellano
(`.startsWith('Sin rasante de diseño')`), que se rompe al traducirla.

### 4.15 Las tres entregas de papel · **hecho (13/12/2026)**

Las tres hojas que salen al lado del plano y no adentro del informe: la
**planilla de replanteo** (dónde va cada estaca, qué mojón la gobierna y cuánto
subir o bajar), la **lista de materiales** (cantidad, base de medición y calidad
exigida, que son las tres cosas con las que se compra) y el **master plan por
etapas** (en qué orden y en qué meses). Eran la última pantalla del informe en
castellano: desde la 2d-34 el informe resuelve el idioma del lector, así que
desde esa fecha una de sus hojas salía en castellano adentro de una hoja
portuguesa.

Fueron dos commits: la planilla primero —con su renderizador, el CSV y el
motor— y la lista de materiales, el plan por etapas y la cáscara de las tres
después. Catálogo: 303 entradas nuevas (4.484 → 4.787, 737 → 806 kB; el chunk
que lo lleva, 680 → 748 kB) y la cáscara que falta baja de 6.068 a **5.394
palabras en 91 archivos**. Ya no queda ninguna hoja del informe en castellano.

El vocabulario es el de la obra en Brasil y no el de un diccionario: replantear
es **locar** y la planilla es una **planilha de locação**, el mojón es el
**marco**, la rasante el **greide**, el estribo del vertedero la **ombreira**,
el poste el **mourão**, la varilla el **balancim**, el claro el **vão**, el
terraplén el **aterro**, el destape la **decapagem**, el préstamo el
**empréstimo**, la zanja de anclaje la **trincheira de vedação**, la escollera
el **enrocamento**, el potrero el **piquete**, el bebedero el **bebedouro**, la
alcantarilla el **bueiro** y la banquina el **acostamento**. Una jornada de
yunta es una **diária de junta de bois**.

**Una pantalla que delega su tabla en un componente que nadie declaró queda
vigilada por la mitad.** `CutFillPanel`, `SwalesPanel` y `KeylinePanel` estaban
declaradas desde la 2d-4 y la 2d-21, y las tres imprimían su tabla a través de
`PlanillaBloque.tsx`, que no estaba en la lista: la tabla salía en castellano
adentro de tres pantallas que el guardia daba por traducidas. La regla: cuando
una pantalla declarada delega el dibujo en otro componente, ese componente entra
a la lista en el mismo movimiento.

**Un filtro por prefijo castellano es una falla de idioma.** La planilla
descartaba sus avisos con `.startsWith('Sin rasante de diseño')`, que no
encuentra nada en portugués; ahora compara la **clave**, que es la misma en
todos los idiomas. Lo mismo vale para cualquier `includes` sobre texto de
pantalla.

**El CSV que se baja es una hoja que alguien lee.** `planillaCSV(p, t)` recibe
el traductor en el borde, igual que la pantalla: el motor sigue puro y el
archivo sale en el idioma en que se lo pidió.

**Una plantilla que ninguna rama alcanza es texto muerto.** Dos esta vez.
`sin_exactitud_publicada`, la oración de repuesto del motivo de la planilla, no
la alcanzaba ninguna rama porque `incertidumbreDeCota` siempre devuelve un
motivo; y `una_obra_en_ciclo`, la advertencia del plan por etapas, no la puede
alcanzar ningún proyecto porque **el mínimo de un ciclo son dos obras**: `deps`
descarta el auto-requisito (`r !== o.id`) y las dependencias que no están en la
lista. Las dos se borraron y el porqué quedó en un test. Una oración que nadie
alcanza es una oración que nadie va a corregir.

**Ninguna fuente publicada llega a la precisión que pide la norma.** De los diez
modelos de elevación que la app declara, sólo glo30 publica su exactitud contra
una base, y es 1,22 m contra los 3 cm que el TR-62 pide para una cota de
replanteo: cuarenta veces. Así que `manda_la_norma` queda declarada en
`TODAVIA_NO_ALCANZABLE`, con un test que fija el motivo en vez de borrarla: el
día que haya una fuente que lo alcance, la oración ya está escrita.

**El dedup por objeto se rompe al pasar a avisos.** Las precedencias se
desduplicaban con `new Map(plan.precedencias.map(p => [p.porque, p]))`, que
juntaba por el texto; con avisos, dos oraciones iguales son dos objetos
distintos y la hoja imprimía la misma dos veces. La clave del `Map` pasó a ser
`p.porque.clave`.

**El `.toLowerCase()` de un rótulo traducido, por cuarta vez.** «Arranca con
clima y agua» bajaba la mayúscula de `FACTOR_PERMANENCIA`. Es la falla de la
clase de aridez de la 2d-34, la de la meteorización de la 2d-33 y la de la
magnitud declarada de la 2d-14. Se arregla igual: `FACTOR_EN_ORACION`, al lado,
con un test que las ata de a pares y que exige que la forma portuguesa también
arranque en minúscula.

**Y la conjunción es una palabra.** Esa misma oración une la lista con « y »,
que en portugués es « e ». La une el borde, así que el separador viaja en el
aviso (`union`, escrito en castellano) y pasa por el traductor como cualquier
otro texto de pantalla. Lo que no es una palabra —el `'; '` de la lista de
obras, el `' → '` de la escala— vuelve tal cual, que es lo correcto.

**Ordenar por un nombre traducido mueve el orden en otro idioma.** El orden
interno de cada etapa se desempataba por el nombre de la obra, que es un
rótulo: en portugués «Barragem» y «Estradas» caen en otro lugar del alfabeto
que «Represa» y «Caminos», así que el cronograma salía en otro orden. Desempata
por `id`, y un test fija el orden del proyecto completo. Es la misma regla de la
2d-30, al revés: ahí la pantalla tenía que reordenar con el traductor puesto
porque el orden alfabético **es** del idioma; acá el orden de ejecución de una
obra no lo es.

**Media docena de oraciones estaban cortadas con `+`.** En `materiales.ts`, para
no pasar los 79 caracteres: al guardia le llegaban como claves intraducibles
—«El rango publicado es de », «ha por jornada de »—. Una oración va entera y en
un solo literal aunque la línea quede larga; el test lo comprueba ahora por el
único rasgo que lo distingue sin ambigüedad.

**El singular y el plural son dos plantillas.** El JSX cosía `no está{…}n
terminada{…}s` con ternarios adentro de la oración. Son dos oraciones enteras,
cada una con su clave, y en portugués no concuerdan igual.

**Un ternario adentro de `tr()` esconde la oración.** El guardia busca las
claves con `\btr?\(` seguido del literal: `tr(cond ? 'una' : 'otra', {...})`
le deja las dos afuera de la vista. El ternario va **afuera** de la llamada.
Es el mismo agujero que el del nombre del ayudante de la 2d-35.

### 4.16 El cierre del portugués · **hecho (28/12/2026)**

Entre el 14 y el 28/12 entró todo lo que faltaba: `app/api/`, las pantallas de
error, los títulos de pestaña, las páginas nuevas (el prediagnóstico, la
bitácora, los asientos, el selector de idioma), los paneles que quedaban y los
motores de `lib/`. El catálogo tiene **7.202 entradas y 92.722
palabras** de castellano, más de dos veces y media la cáscara que midió el §3:
la mayor parte de lo que acequia le dice a una persona lo escribe un motor y no
una pantalla.

**La decisión de `app/api/` fue la primera de las dos, no la segunda.** El plan
prefería que la ruta devolviera un código; se hizo que la ruta sepa el idioma
(`lib/idiomaRuta.ts`). Un mensaje de error no llega siempre al panel que lo
pidió: pasa por un `throw`, un hook y un cartel que ya no sabe si tiene adelante
una clave o lo que contestó la NASA. El idioma se averigua sólo cuando hay algo
que decir, así que la ruta que contesta bien no paga nada. Lo que se guarda en
una caché compartida sale siempre en castellano y lo traduce la pantalla.

**Un motor devuelve un `Aviso`, y lo ya guardado sigue siendo texto.** Los
informes compartidos antes traen la oración armada: la pantalla lee las dos
cosas (`avisoGuardado`). TypeScript no avisa cuando un `Aviso` termina pegado a
un texto —`${aviso}`, `avisos.join(' ')` compilan— y en pantalla sale
«[object Object]». Se buscó con los tipos del compilador en toda la app: no
quedó ninguno, y las tres pruebas que hacían eso fallaron como correspondía.

**Los nombres que pone la app nacen en el idioma de quien los crea** y desde ahí
son un dato del proyecto: no se vuelven a traducir. Es lo mismo que ya valía
para los objetos del plano, ahora también para represas, cuencas y mojones.

**El catálogo se baja aparte** (`lib/textos/cliente.ts`). Pesa 1,16 MB (364 kB
comprimido) y viajaba con toda pantalla traducida, también para quien lee en
castellano. Se compararon las dos salidas que este plan había dejado escritas. Pasarlo como prop
desde el servidor era la barata cuando pesaba 168 kB; con un mega largo lo
habría metido adentro de cada HTML, sin caché. Quedó `import()` con `use`: el
servidor espera el catálogo antes de mandar la página, el navegador muestra ese
HTML mientras baja el archivo, y el service worker lo guarda para el campo.

| pantalla | JavaScript de la primera carga, antes | después |
|---|---|---|
| `/login`, `/registro` | 533 kB | 170 kB |
| `/cuenta` | 541 kB | 179 kB |
| `/bitacora` | 578 kB | 216 kB |
| `/mapa` | 1,76 MB | 1,40 MB |
| `/informe/<token>` | 1,56 MB | 1,19 MB |

Probado en el navegador con el build de producción y la bandera prendida: en
castellano el archivo no se pide; en portugués se pide una vez y la pantalla no
pasa por el castellano; si no llega, abre en castellano; y al cambiar de idioma
con el mapa abierto el panel que estaba abierto sigue abierto. Esa mirada
encontró dos cosas que ninguna prueba veía: `use` no se puede saltear aunque el
catálogo ya esté en memoria (error 467 de React, sólo en el navegador), y el
`lang` del documento quedaba en el idioma anterior al cambiar sin recargar
(`components/EtiquetaIdioma.tsx`).

**Una revisión de las palabras, no de las oraciones.** Ninguna prueba mira si la
palabra elegida es la que se usa en Brasil. Se leyeron enteros el glosario, las
700 entradas que ve primero una cuenta nueva y los 930 rótulos cortos donde hubo
que elegir; el resto, con listas de palabras y por muestras. Se corrigieron 192
entradas, casi la mitad por palabras que existen en los dos idiomas y allá dicen
otra cosa: la planta que «trepa» (una grosería), el «vaso» de la represa (una
maceta), el «sítio» (una chacra), el molino que era «moinho». Lo que es de obra
se confirmó en los manuales de la ANA y de Embrapa («espaldares», «canal
escoadouro vegetado», «reservatório»). Las que no van quedaron en el glosario y
en una prueba (`palabrasPt.test.ts`). Sigue faltando que lo lea alguien del
oficio.

Corregir en bloque también se equivoca: «molino» es «cata-vento» entre las
infraestructuras del predio y «moinho de grãos» entre las industrias del
entorno. Antes de cambiar una palabra en todas partes hay que mirar quién usa
cada clave.

Leer así también encontró un error que venía del castellano: el alero decía
«ojos de buey» donde el catálogo de ONU-Hábitat dice «egg-crate devices», que
son parasoles en cuadrícula. Quedó corregido en los dos idiomas.

**El punto ciego que le queda al guardia.** `t(x.nombre)`, cuando `x` sale de una
tabla de `lib/` que nadie declaró en `BLOQUES_INDIRECTOS`, pasa todas las pruebas
y se lee en castellano. Se encontraron buscando al revés —los textos de `lib/`
que no están en el catálogo, uno por uno— y recorriendo la app en portugués con
los cinco niveles cargados. Toda tabla nueva que se muestre va declarada el mismo
día.

**Sigue en castellano a propósito:** las fichas del territorio (fase 4, con la
marca «ES»), las citas, las preguntas de los censos, los correos y los nombres de
especies cuando son el binomio.

**Nadie que hable portugués lo leyó todavía.** Lo tradujo Claude, con un
glosario fijo: `_research/GLOSARIO_PT_ACEQUIA.md`. Es lo primero que tendría que
mirar una persona del oficio, porque cada término se usó siempre igual y
corregirlo una vez lo corrige en todas las pantallas.

---

## 5. El diseño: el patrón que el repo ya probó

No hay que inventarlo. `apps/web/lib/courses/traducciones.ts` ya lo tiene, y su
encabezado es la especificación:

> Todo lo que es dato —fechas, horario, precios— sale de `data.ts` y no se
> repite acá. Lo que vive en este archivo es únicamente lo que hay que escribir
> en cada idioma. Los módulos y las opciones se referencian por su clave en
> castellano, no por posición. Y si falta una, el test lo marca en rojo.

Las cuatro reglas, llevadas a acequia:

1. **El dato no se repite.** Números, ECO_ID, precios y topes siguen saliendo de
   donde salen hoy (`packages/config/src/acequia.ts` para los planes). La
   traducción lleva palabras y nada más.
2. **Se referencia por clave, no por posición.** Las fichas por `id`, los
   cultivos por `id`, las prácticas por clave de ficha. Si mañana se agrega una
   ficha, la traducción sigue apuntando a la que corresponde.
3. **Lo que falta se ve en rojo.** Un test de completitud por idioma, en la
   compuerta.
4. **Lo que no está traducido se declara, no se disimula.** La app ya tiene la
   maquinaria para esto en `saludCalculo.ts` y en los paneles de fuentes:
   degradar avisando. Una ficha en castellano con un cartel que lo diga es útil;
   una ficha traducida por máquina sin revisar es una trampa.

Y una pieza nueva: **mover `apps/web/lib/i18n` a `packages/i18n`**, para que la
app y el sitio no tengan dos copias de la lista de idiomas. Es el mismo criterio
que `packages/config` para los planes, y la skill `fuente-unica-de-verdad` ya
dice por qué.

---

## 6. Las fases

### Fase 0 — que lo publicado diga la verdad (sólo `apps/web`) · **hecha**

No toca acequia. La auditoría de las 20 páginas en inglés y francés contra el
castellano de hoy, el arreglo de lo que decían mal, y los tests que lo impiden
de nuevo. El guión de la auditoría quedó en
`_research/i18n-medicion/auditar-deriva-paginas.py`.

Lo que no se hizo y sigue abierto:

- **El portugués.** No son veinte páginas de código: son unas siete mil palabras
  de prosa, y esperan la decisión de qué idioma va primero. `LOCALES_CON_PAGINAS`
  lo filtra, así que ponerlo en la bandera no lo enciende ni por accidente.
- **Las 103 rutas sin traducir.** El selector manda a la portada del idioma, que
  es la degradación elegida, pero el 83 % del sitio no tiene versión.
- **El castellano de `/cursos` también está vencido**: sigue ofreciendo la
  formación del 21 de septiembre al 30 de noviembre y el intensivo del 10 de
  octubre. Eso es contenido, no traducción, y es de Jonatan.

### Fase 1 — los cimientos (nada visible, todo medible) · **hecha**

Es la fase que hace que las otras sean posibles, y la única que si se saltea
arruina el resto. No cambia una sola pantalla: los 3.891 tests de acequia y los
251 del sitio pasan sin tocar una aserción, y eso era el punto.

1. **`packages/i18n` compartido.** `config.ts`, `localize.ts` y los cuatro
   diccionarios salieron de `apps/web/lib/i18n` al paquete, con `numeros.ts`,
   `fechas.ts`, `texto.ts` y `deteccion.ts` nuevos. Nada del paquete importa
   `next/headers`: la detección es pura y recibe los valores ya leídos, así que
   cada app pone su adaptador de tres líneas y los tests no necesitan simular
   una request. `apps/web/lib/i18n/config.ts` queda como la puerta del sitio
   —re-exporta el paquete y guarda lo que sólo el sitio sabe, `RUTAS_TRADUCIDAS`
   y `LOCALES_CON_PAGINAS`—, así que los veintidós archivos que lo importan no
   se tocaron.
2. **`formatearNumero(valor, locale)` y los `'es-AR'` adentro.** 357 de los 376
   sitios los reescribió un guión que camina la expresión para atrás desde el
   punto —`Math.round(x * 10).toLocaleString(…)` entra entero, `a + b.toLocale…`
   toma sólo `b`—; los 19 que quedaban no se podían hacer solos y se hicieron a
   mano: dos con `?.` sobre un `number | null`, cinco fechas, dos
   `toLocaleLowerCase`, la constante propia de `unidades.ts` y el `numeroAR` de
   `geometria.ts`, que al dejar de formatear en es-AR dejó de poder llamarse
   así. Ver §4.4.
3. **Sacar las magnitudes de la prosa.** Acá el plan estaba mal planteado y la
   corrección está en el §4.1: los 788 literales son tres problemas distintos
   —515 son contenido territorial de la fase 4, la mayoría del resto son citas
   que por el §4.2 no se traducen, y 84 son duplicaciones que ya pueden estar
   mintiendo hoy—. La fase 1 arregló las duplicaciones de la cáscara y dejó los
   dos guiones que vuelven a sacar el número.
4. **El `locale` del perfil y el `lang` del `<html>`.** `app.profiles.locale`
   viaja ahora en `SessionUser`, en la misma consulta que el nombre: ningún
   viaje más a la base. El `lang` sale de `etiquetaIntl(await
   idiomaDeRenderizado())`, y hoy da `es-AR` igual que antes **a propósito**:
   `LOCALES_CON_INTERFAZ` dice que la interfaz existe en castellano y nada más,
   así que declarar otro idioma sacaría castellano con el `lang` equivocado, que
   es peor que no hacer nada. Mientras haya un solo idioma la función corta
   antes de leer nada, y eso no es una optimización: `cookies()` y
   `auth.getUser()` en el layout raíz saca de prerenderizado **todas** las
   páginas. Verificado en el build: las quince rutas estáticas de acequia
   siguen estáticas.

### Fase 2 — acequia en cuatro idiomas, con el contenido declarado

**35.146 palabras por idioma**, no ~8.600 ni 23.537 ni 15.925 ni 26.835 ni
27.485: el número se midió cinco veces y la quinta encontró 7.133 palabras que
el medidor no podía ver; la historia está en la corrección del §3, que explica
también por qué cada rebanada le suma unas pocas decenas —partir un
condicional en dos oraciones enteras cuesta palabras, y es el precio de la
regla—. Interfaz, páginas, login, registro, cuenta y los avisos del mapa.

Al terminar esta fase **la app se puede vender en tres idiomas**: la interfaz
está en el idioma del usuario, los números salen bien formateados, y el
contenido territorial sale en castellano con el cartel que lo dice. Eso es
degradar avisando, que es la doctrina de la casa.

#### 2a · El camino de la cuenta, en portugués · **hecho** (`bfb4753`)

La parte que una persona ve **antes de pagar**, que es la que decide si el
producto se puede vender afuera: ingreso, registro, recuperar contraseña,
bienvenida, cuenta, completar datos, suscripción y canje de invitación. Más el
selector de idioma de `/cuenta`, sin el cual nada de esto se podía elegir.

**La clave de cada traducción es la oración en castellano**
(`packages/i18n/src/catalogo.ts`). Con claves inventadas —`login.subtitulo`—
hay que ir a otro archivo para saber qué dice la pantalla, y una clave que
deja de describir su texto es la misma mentira silenciosa que una magnitud
escrita dos veces. Además lo que falta degrada a castellano solo, que ya es la
oración correcta. El precio es que editar una coma del castellano deja la
entrada huérfana, y por eso el guardia no es un extra: es la mitad del
contrato.

`tests/unit/estetica/textos.test.ts`, en orden de qué tan caro sale:

1. **Las marcas `{asi}` sobreviven a la traducción.** La única red que tapa
   una mentira y no una degradación: sin la marca, «Seu teste de {dias} dias»
   sale «Seu teste de dias» y el número **desaparece** de la pantalla sin que
   nadie que lea portugués sepa que faltaba algo. Es el riesgo del §4.1 una
   capa más arriba.
2. Cobertura del 100 % sobre las pantallas declaradas traducidas.
3. Sin entradas huérfanas —el rastro de una edición que dejó atrás la
   traducción—.
4. La degradación: sin catálogo, sin entrada, o con un idioma sin catálogo,
   sale castellano.

Más dos que cuidan la fuente única: un nombre de plan no se traduce («Semente»
sería un quinto plan que no existe) y la Ley 24.240 se nombra como se llama.
Verificado inyectando los dos defectos —una traducción que se come el `{dias}`
y una oración nueva sin entrada—: cuatro tests en rojo.

**El `lang` del `<html>` volvió a ser el problema, y por tercera vez.** La fase
1 lo derivaba en el layout raíz y era seguro mientras hubiera un idioma solo.
Con dos, esa línea lee la cookie en el layout y saca de prerenderizado todas
las páginas. Ahora el layout sirve `es-AR` fijo y lo corrige
`components/ScriptIdioma.tsx` antes de pintar, igual que `ScriptArranque` en el
sitio. El script tiene dos formas: en el layout lee la cookie —para las
estáticas—, y en una página dinámica recibe el locale resuelto, estampa el
atributo y escribe la cookie. Esa segunda forma tapa un agujero que encontré
probando con `curl` y no leyendo el código: un visitante brasileño sin cookie y
sin cuenta recibía texto portugués con `lang="es-AR"`, que es exactamente la
mentira que esta fase existe para no decir.

Verificado en el build: **las trece rutas estáticas siguen estáticas**,
`/auth/nueva-password` incluida, porque con la bandera apagada el atajo de
`idiomaDeRenderizado()` sigue cortando. Esa es la única que pasaría a dinámica
el día que se prenda el portugués, y se acepta: se llega con un token de un
correo.

(Desde la 2d-35 son dos, y desde la 2d-36 son cinco: `/guia` y las tres
legales se tradujeron, siguen saliendo `○ (Static)` con la bandera apagada y
pasan a dinámicas el mismo día. Ver la §4.12 y la §4.13.)

**Estar escrito no es estar prendido.** `LOCALES_CON_INTERFAZ` pasa a
`['es', 'pt']` y dice que el portugués está *escrito*; `ENABLE_LOCALES` dice
que se *sirve*, y en producción no está puesta. Hacen falta las dos, y por eso
son dos: mientras tanto el portugués a medio escribir no sale por accidente.
Hoy prenderlo daría una cuenta en portugués y un mapa en castellano. (Acá
decía que el día que se prenda no hay que deployar nada, y era falso: ver la
§4.16.)

#### 2b · El marco de `/mapa`, en portugués · **hecho** (`19145b7`)

Lo que se ve de `/mapa` **antes de abrir un análisis**: el riel de la Escala de
Permanencia, la barra superior, la de estado, la barra de dibujo, la paleta de
Ctrl+K, los menús de Archivo y Ajustes, el onboarding, los avisos que contesta
la app y el candado de las features pagas.

**La maquinaria que la 2a no necesitó.** La 2a era un prop: cada pantalla de
la cuenta es un componente de servidor que resuelve el idioma y se lo pasa al
formulario que cuelga abajo, un nivel. El mapa no se parece: son ~150 paneles
colgados de ramas distintas de `MapaTerrenoApp`, a cuatro y cinco niveles, y
ninguno necesita el idioma para calcular nada. Así que el idioma viaja por
contexto (`lib/contextoIdioma.tsx`), con la misma forma que
`lib/contextoRelieve.tsx`, que ya resolvió este problema acá. El default del
contexto es el castellano: un panel sin proveedor arriba muestra la oración
que tiene escrita en el JSX, que es la misma degradación de una entrada que
falta, una capa más afuera.

Y una trampa: **el componente que monta el proveedor no puede leer su propio
contexto**, porque arriba de él no hay ninguno. Si `MapaTerrenoApp` usara el
hook recibiría castellano siempre, en silencio.

**El énfasis no era un caso de borde.** Los paneles técnicos tienen 215 `<b>`
metidos en medio de la oración: es el estilo de la casa. Partir la frase en
tres literales la vuelve intraducible —ningún idioma garantiza ese orden, y el
guardia no puede encontrar una oración que no existe como literal— y mandar la
traducción a `dangerouslySetInnerHTML` sería inyectar markup desde un archivo
de datos. Así que la oración viaja entera con el énfasis marcado adentro
(`*asi*`) y se parte al dibujarla. El tramo marcado se dibuja como se le
indique, así que la misma marca cubre la negrita y el enlace que manda a otra
pestaña desde el medio de la frase.

**Lo que no se traduce, y no es un olvido:** los nombres de los objetos
dibujados —«Swale 3», «Espejo de agua 2»—. Se guardan en el proyecto y salen
en el DXF: no se vuelven a dibujar desde una clave, así que traducirlos daría
un proyecto donde cada dibujo habla del idioma que tenía puesto quien lo hizo.
Y uno de ellos **se usa como dato**: el espejo de agua se numera contando los
que ya hay con `startsWith('Espejo de agua')`. La regla queda escrita: lo que
se muestra se traduce, lo que se guarda o se compara, no.

**Tres defectos encontrados por el camino**, los tres anteriores a esta
rebanada y los tres de la misma clase —inferir estado o nombre de un texto que
se muestra—: la barra de estado decidía si el punto late comparando el rótulo
con la palabra «Listo»; el banner amarillo interpolaba la clave del
discriminante y ya en castellano decía «Dibujando poligono»; y el onboarding
destructuraba `([n, t, d])`, donde ese `t` tapaba al traductor.

**El guardia pasa de 14 a 23 tests**, con las dos direcciones separadas: la
cobertura va del código al catálogo y se exige sobre lo declarado (19 archivos
de pantalla y 7 bloques de constantes); los huérfanos van al revés, y ahí la
regla es que la clave tiene que estar **escrita, tal cual**, en alguno de esos
archivos. Verificado inyectando cuatro defectos, uno por red. Y hay un test
que monta un componente —el único de esta app— porque que el idioma llegue al
fondo del árbol no se puede comprobar con una función pura.

#### 2c · El panel de capas, en portugués · **hecho**

El árbol entero de capas y carpetas: la topografía, el plano, las curvas de
nivel con sus advertencias, la erosión, los overlays de diseño y las filas de
cada carpeta; más los dos bloques que comparten **todos** los paneles —la
cautela y la salud del cálculo—, que por eso se traducen ahora y no cuando le
toque a cada panel.

**La cobertura del 100 % era menos de lo que parecía.** El guardia preguntaba
si el catálogo tiene lo que `t()` le pide, que es preguntarle al catálogo si
está de acuerdo consigo mismo. Una oración que **nunca llegó a `t()`** no
aparecía en ninguna de las dos direcciones. No era teórico: `MapaTerrenoApp`
estaba declarado traducido con **treinta y tres oraciones en castellano
adentro** —los avisos de cada exportación, los dos carteles de la barra de
dibujo, el onboarding entero, los textos de carga, la leyenda del PNG— y los
tests decían 100 %. Seis de ellas ya estaban traducidas y nadie las llamaba,
que es la otra cara del mismo agujero: el test de huérfanas veía la clave
escrita en el archivo y daba por hecho que alguien la usaba. Y `tr()` —el de
las oraciones con énfasis, las seis más densas del panel— nunca se había
contado: el guardia buscaba `t(`.

Ahora hay una **tercera red**: ninguna oración de un archivo declarado puede
quedarse sin pasar por `t()`, ni escrita como literal —de las dos comillas:
`title="Texto"` es cómo se escribe el texto sin traducir, y
`title={t('Texto')}` cómo se escribe el traducido— ni suelta entre etiquetas
JSX. Lo que queda afuera a propósito se declara una por una con su motivo:
veinte entradas en cinco grupos. Probada inyectando cuatro defectos; uno no
saltó, y así se encontró un error mío —un pipe escapado con dos barras deja
una alternativa vacía, que matchea todo y por lo tanto descartaba cada tramo
de JSX—.

**La regla de la 2b aguantó tres veces más** —lo que se muestra se traduce, lo
que se guarda o se compara, no—: los ocho nombres de carpeta de la Escala se
escriben en el proyecto y se comparan; el orden de los análisis se compara
contra lo persistido; los nombres de los dibujos vienen del proyecto. Y el
caso espejo: el rótulo por defecto de un dibujo sin nombre —«Línea 3»— **sí**
se traduce, porque se calcula al dibujar y nunca se guarda. Para que eso fuera
cierto hubo que arreglar el `Enter` del renombre, que guardaba el rótulo visto
como si lo hubiera tipeado alguien.

La costura que deja: en portugués el riel dice «3 · Água» y la carpeta del
proyecto dice «3 · Agua», porque el tooltip promete los nombres que las
carpetas van a tener de verdad. Unificarlas es una decisión de producto, no un
efecto colateral de traducir un panel: está en el §7.

**Un defecto encontrado por el camino**, de la misma clase que venía
encontrando la traducción —un nombre usado como dato—: las ocho carpetas de la
Escala se creaban con `crypto.randomUUID()` y dos funciones las identifican
por el id estable `keyline-N`. No se veía nada raro —aparecían las ocho con el
nombre correcto— y sin embargo el botón de restaurar nunca se iba y **cada
camino, aguada, zona, sector y pin nuevo caía en «Dibujos»**. Ocho tests
nuevos lo fijan.

Hecho al cerrar la 2c: **691 entradas de catálogo, 3.630 palabras de
castellano**, sobre 22 archivos y 6 bloques de constantes declarados.

#### 2d-1 · El clima del terreno, en portugués · **hecho**

El escalón 1 de la Escala, entero: la clase de Köppen con su prosa y su
deriva a futuro, el resumen anual, la corrección de temperatura por altura,
los extremos y el clima de riesgo, los gráficos mensuales, la rosa de los
vientos, las heladas y la calibración de la lluvia.

**Lo que esta rebanada agrega al patrón: una tabla puede ser dato y rótulo a
la vez.** La 2b dejó escrita la regla —lo que se muestra se traduce, lo que se
guarda o se compara, no— y la 2c la confirmó cuatro veces. Acá apareció el
caso en que **el mismo string es las dos cosas**:

- el nombre del mes se dibuja en el eje de dos gráficos *y* se guarda en la
  serie mensual del proyecto *y* se compara con `includes` para pintar los
  meses sin riesgo de helada;
- la clase de aridez se muestra en el banner *y* elige, con un `switch` sobre
  el string exacto, la banda de la figura 12 de AH-590 que da la lámina de
  agua permanente de una represa.

La salida no es elegir una de las dos: es **traducir lo más tarde posible**.
La tabla devuelve castellano siempre y el que dibuja envuelve con `t()`. Las
ocho tablas de Köppen, los doce meses, las seis clases de aridez y las cuatro
oraciones de la deriva quedan declaradas como bloques en el guardia, así que
cada oración de ellas tiene que estar en el catálogo igual; lo que no pasa por
ahí es la traducción.

Si se hiciera al revés —traducir en el origen— el `switch` de la represa
caería en su rama por defecto, y el informe diría «falta la clase de aridez
del predio», que sería mentira: no falta, está en otro idioma. La represa
saldría dimensionada con la banda del medio de la tabla. Y
`factorEvaporacionEspejo`, que pregunta `claseAridez === 'Húmedo'`, se
volvería `false` **sin avisar nada**. Es el modo típico de falla de esta app:
no se estrella, imprime otro número.

**Una red nueva, que no es de literales sino de clases.** El guardia exige que
cada criterio de Köppen esté en el catálogo, pero la prosa de una clase son
dos o tres criterios unidos: si a uno le falta la traducción, el párrafo sale
mitad portugués y mitad castellano **para esa clase sola**, y las otras treinta
se ven bien. `tests/unit/clima/koppenIdioma.test.ts` recorre las 31 y pide que
ninguna tenga un criterio en castellano. Diez tests, probados inyectando el
defecto.

**Una duplicación menos:** el bloque de calibración tenía los doce meses
escritos otra vez a mano, al lado de `MESES` de `lib/clima.ts`. No mentiía
todavía porque nadie las compara, pero traducir una y no la otra habría dado
una grilla de carga en portugués con la tabla de arriba en castellano. Ahora
las dos leen de `MESES`.

**Lo que no se traduce, y no es un olvido:** los nombres de fuente y de método
—«NASA POWER», «ERA5», «Gumbel sobre máximos anuales»— son citas, y una cita
traducida deja de poder buscarse. Los rumbos de la rosa («NE», «SSO») se
escriben igual en los dos idiomas, pero el motivo para no tocarlos es que
`azimutDeRumbo` los vuelve a leer para orientar un quebra-vento. Y las
oraciones que arma un motor con números adentro —`heladas.periodo_libre`,
`correccion_altura.leyenda`, las advertencias de la calibración de la serie—
viven en `lib/` y son de otra fase.

Hecho hasta acá: **878 entradas de catálogo, 5.122 palabras de castellano**,
sobre 23 archivos y 17 bloques de constantes.

#### 2d-2 · El balance hídrico del suelo · **hecho**

El bloque que se dibuja adentro del panel de clima: el déficit y el excedente
año por año contra el año promedio, la forma del año, el período de
crecimiento con los dos criterios de FAO, la lluvia con chance de ocurrencia,
las dos reglas publicadas de agotamiento y el agua útil del suelo.

**Lo que esta rebanada agrega al patrón: un motor no escribe oraciones.** Es
la primera pantalla que dibuja prosa que escribe un motor, y eso no se
resuelve con `t()`. Un motor que devuelve «Las dos lluvias difieren 59 % (595
mm contra 943 mm)» **no se puede traducir**: la oración sale armada con los
números adentro, así que no hay clave estable que buscar en el catálogo.

Las dos salidas fáciles son peores. Pasarle un traductor al motor lo vuelve
impuro y hace que el resultado dependa del idioma de la pantalla, que es
justo lo que no puede pasar con algo que se guarda en un proyecto. Y partir la
oración en pedazos deja fragmentos, que no se traducen: en otro idioma la
concordancia cae en otro lugar de la frase.

La salida es que **el motor no termine la oración**. `lib/balanceHidrico.ts`
devuelve un `Aviso` —la plantilla en castellano, que es la clave, más los
valores— y la pantalla la cierra con `traducirAviso`. **El castellano no se
movió ni una letra**: sale de interpolar la misma plantilla, que es lo que
`t()` hace cuando no encuentra traducción, y hay un test que lo compara contra
las oraciones que la pantalla imprimía antes.

**Y adentro de un aviso hay tres clases de valor.** Los **números** pasan tal
cual. Las **citas** —«FAO Soils Bulletin 52, §A.1.1»— tampoco se traducen,
nunca, porque una cita traducida deja de poder buscarse. Los **rótulos** —el
nombre de un mes— sí. Por eso `datos` y `rotulos` son dos campos y no uno: es
la distinción de la 2d-1 —dato contra rótulo— metida adentro de una sola
oración.

**Un modo de falla nuevo, que el guardia no ve.** Si la plantilla dice
`{ciclos}` y el motor no manda `ciclos`, la pantalla imprime `{ciclos}` tal
cual. El guardia compara las marcas del castellano con las del portugués, que
es otra cosa: las dos pueden coincidir y faltar el dato igual.
`tests/unit/clima/balanceIdioma.test.ts` lo mira, y además exige que los
avisos **declarados** y los **alcanzables** sean exactamente los mismos: una
plantilla declarada y nunca devuelta es prosa traducida que se paga y no se
usa. Diez tests, las ocho redes probadas inyectando el defecto una por una.

**Y un límite del guardia, que vale escribir.** Los doce meses enteros
(«enero», «febrero») **no se pueden declarar** como bloque: son una palabra en
minúscula y sin acento, y para el filtro de prosa del guardia eso es
indistinguible de un `id`. Los abreviados de la 2d-1 («Ene», «Feb») pasaban
porque van con mayúscula. La regla general: **cuando el guardia no puede ver
un rótulo, hay que nombrarlo en un test.**

**Dos cosas cambiaron en la pantalla, y las dos se declaran.** Tres párrafos
mezclaban dos marcados distintos adentro de la misma oración —`<span
className="font-mono">` en los números y `<b>` en el remate—, y una oración
traducida tiene un solo énfasis: esos números ahora salen en negrita
monoespaciada. No se perdió ninguno. Y «Faltan 1 año», que era un plural
armado con una concatenación, pasó a ser «Falta un año»: dos oraciones
enteras en vez de una con un pedazo pegado. **Ningún número impreso cambió.**

El catálogo portugués quedó en **975 entradas, 6.955 palabras, 105 kB**, sobre
24 archivos y 27 bloques de constantes.

#### 2d-3 · El sol · **hecho**

El recurso solar del predio —el potencial, la inclinación de panel, las horas
de luz mes por mes, el arco solar— y el control solar de sus aberturas: en qué
meses hay que dar sombra según la serie del predio, cuánto alero pide cada uno
de los dieciséis rumbos de pared, qué hace el alero que ya está construido y
el límite que ningún alero fijo puede pasar.

**Lo que esta rebanada encontró, y es lo peor de la serie: una clave que nadie
escribió.** `nombreDelSolsticio` armaba su rótulo con una concatenación
—`Solsticio de ${estacion} (${fecha})`—, así que la clave **no existía hasta
que el código corría**, y existía en seis variantes según el hemisferio y el
mes. El catálogo portugués tenía tres: las del hemisferio sur, que son las que
alguien vio en pantalla. Las otras tres —las que ve alguien en Manaos o en
Ciudad de México— salían en castellano, el guardia no las podía pedir porque
no había dónde leerlas, y los tests estaban en verde.

La regla que queda es más ancha que la de la 2d-2: **toda oración de pantalla
tiene que estar escrita entera en algún lado**, aunque no tenga marcas y
aunque sea de tres palabras. Si se arma al correr, no existe para nadie que la
tenga que traducir. Las seis están declaradas en una tabla de
`lib/estaciones.ts` y `tests/unit/clima/aleroIdioma.test.ts` exige que las seis
estén traducidas **y** que las seis sean alcanzables —tres hemisferios por dos
meses—.

**El segundo motor, y por eso el contrato se mudó.** El `Aviso` nació adentro
de `balanceHidrico.ts`; el alero es el segundo que lo necesita, y un tipo que
dos módulos comparten importándolo uno del otro no es un contrato: es una
dependencia de más. Vive en `lib/aviso.ts`, con el argumento entero escrito
ahí. Son quince oraciones nuevas, declaradas una por línea.

**Y una cuarta forma de valor: un rótulo puede ser uno o varios.** «Dos meses
del predio quedan afuera (enero, febrero)» lleva una lista adentro, y una
lista **ya unida** no se traduce: «enero, febrero» no puede ser una entrada de
catálogo, porque las combinaciones de doce meses son 4.096. Así que el motor
manda los rótulos sueltos y el borde traduce cada uno y une él. Unir es una
decisión de idioma y se toma del lado del idioma.

**Lo que se arregló y no era de idioma.** La leyenda del arco solar tenía las
tres fechas escritas a mano —«Solsticio de verano (21 dic)», «Equinoccios»,
«Solsticio de invierno (21 jun)»— y en el hemisferio norte eso está al revés:
en Ámsterdam el 21 de junio es el día más largo del año, no el más corto. En
el trópico no es ninguna de las dos cosas. `lib/estaciones.ts` ya resolvía
esto para el arco que se dibuja **en el mapa**, pero el panel que explicaba la
leyenda no lo usaba, así que el dibujo y su leyenda decían cosas distintas en
medio planeta. Estaba en el backlog como «arreglar con la rebanada solar», y
esta es. El color sigue atado a la **fecha** y no a la estación —diciembre
naranja, junio azul— porque es lo que hace el que pinta el arco.

**Y se fue una cuarta copia de la rosa de los vientos.** `ORIENTACIONES` tenía
sus dieciséis siglas escritas a mano, idénticas a `RUMBOS` de `lib/viento.ts`
—mismo orden, mismos 22,5° de paso—. El docblock de `viento.ts` cuenta que
había tres copias y que se juntaron porque el mismo azimut salía rotulado
«NE» en un panel y «ENE» en otro; esta se había escapado de esa limpieza.
Ahora la sigla sale de `RUMBOS` y lo único declarado aparte es el nombre
largo, que es lo único que se traduce.

Eso último lo confirma el portugués de una manera linda: **ENE se llama
«Lés-nordeste», cuya sigla sería LNE**, y `azimutDeRumbo` parsea ENE. El
nombre largo se traduce y la sigla no puede, y ahora están en dos tablas
distintas por eso mismo.

El catálogo portugués quedó en **1.098 entradas, 8.423 palabras, 126 kB**,
sobre 39 archivos y 41 bloques de constantes. Nueve defectos inyectados uno
por uno, los nueve acusados.

#### 2d-4 · El contexto del predio · **hecho**

Qué lugar es éste, qué se hizo acá, quién vive acá y a qué se parece en el
mundo: la ficha de la ecorregión, las prácticas fechadas, los **siete censos
indígenas nacionales** con dato local —Argentina, Chile, Paraguay, Perú,
Brasil, México, Guatemala—, los once países que entran sólo con la cifra
nacional, los saberes territoriales, los análogos del mundo y el clima al que
va el predio.

**Primero hubo que arreglar al guardia, porque sólo veía una oración de dos o
más palabras sin ningún valor adentro.** Cuatro maneras de quedar afuera de
esa definición, las cuatro abiertas a la vez: un valor adentro de un nodo JSX
(`textoJsxDe` tenía la misma clase negada que la 2d-3 le arregló al medidor y
no acá: *el mismo criterio escrito en dos archivos se corrige en uno y queda
mal en el otro*), un valor adentro de un literal de plantilla (nadie leía la
comilla invertida), una oración por concatenación y **una sola palabra**
—que entre dos etiquetas no puede ser un `id` ni una clase—. Lo que
escondían, todo en archivos declarados traducidos desde la 2b: el aviso de
trabajo sin guardar y su botón «Restaurar» —sus dos vecinos **sí** estaban
traducidos, así que imprimía la mitad y la mitad—, el toast del trazado por
crestas, ocho rótulos de una palabra de la barra de dibujo y la de estado,
las cuatro sub-pestañas del panel de represas (un bloque que nadie había
declarado), el tooltip de cada barra del gráfico de ETP y **la leyenda entera
del plano que se exporta**.

El repo ya tenía la respuesta escrita: `tests/unit/topografia/
nombreDelRelieve.test.ts` usa el patrón correcto y su comentario lo explica.
Resuelto bien una vez, mal dos, y nada los conectaba.

**La deuda que la 2d-3 dejó sin pagar.** Las tres etiquetas del arco solar de
la leyenda del PNG estaban escritas a mano —«Solsticio de verano (21 dic)»—
con un comentario que decía que se arreglaba «con la rebanada del arco
solar». Esa rebanada fue la 2d-3, que arregló el panel y no esto. Ahora salen
de `nombreDelSolsticio` con la latitud **del arco** y no la del predio,
porque el arco se arrastra: usar la otra dejaría al dibujo contradiciendo a
su leyenda otra vez. Para poder probarlo, la leyenda se mudó a
`lib/leyendaMapa.ts` como función pura —que además era lo que pedía el techo
de líneas de `MapaTerrenoApp.tsx`: mover un bloque, no subir el número— con
catorce tests propios.

**Y después la pregunta de diseño que esta rebanada tenía que contestar: qué
dice la pantalla cuando el marco habla portugués y lo de adentro no.** La
respuesta empieza por no tratar como una sola cosa a tres que son distintas:

1. **Nombres propios.** «Mapuche», «Qom», «Santiago del Estero», el
   `eco_name` de RESOLVE, el nombre de cada organismo y de cada ley. No se
   traducen en ninguna fase y **no llevan marca**: nadie espera leer
   «Mapuche» en portugués, y marcarlo sería ruido.
2. **Citas.** La pregunta que hizo cada censo, el universo con el que la
   publicó, la licencia, y la frase textual que Statistics Canada exige en
   cualquier producto derivado. **Tampoco son una deuda**: traducir la
   pregunta que hizo un censo sería falsificar la fuente. Van entre comillas,
   y las comillas **son** la marca.
3. **Contenido pendiente.** La ficha de la ecorregión, las prácticas, los
   saberes, los análogos y la prosa del clima futuro: prosa nuestra, que se
   va a traducir, del renglón de ~158.000 palabras. **Ésta es la única que
   lleva marca**, porque es la única donde el silencio se lee como una falla.

La marca es un «ES» chico al lado del título de la sección, con la
explicación en su `title`, más una oración en la nota al pie. Sólo aparece
cuando el idioma no es el de la casa, y va **por sección y no por párrafo**
porque en una columna de 300 px que scrollea seis marcas se leen como seis
disculpas. Necesitó un `useLocale()` nuevo, cuyo docblock dice que nueve de
cada diez veces pedir el idioma para decidir *qué decir* es un olor —la
oración debería haber sido una clave—; la décima es ésta: hablar **de** un
texto que no se tradujo.

**Un `t` que tapaba al traductor.** El bloque de Guatemala declaraba
`const t = …` para el territorio del que habla, y eso no da ningún error:
queda un `t` que es un objeto y la oración de adentro deja de poder
traducirse sin que nada se ponga rojo. Se llama `ambito`.

**Y un límite que se midió en vez de suponerse** —la lección del medidor,
cuyo límite estuvo declarado en un comentario dos fases sin que nadie lo
midiera—. La red de una palabra corre sobre el texto JSX y **no** sobre los
literales sueltos: con el mínimo en una palabra sobre los literales aparecen
unos quince rótulos más, a cambio de ~25 declaraciones y tres filtros
nuevos. Vale hacerlo y no entra acá; la medición quedó escrita en el archivo
del guardia y no en una promesa.

**Los números no se tocaron, y es un pendiente de la fase 1.**
`formatearNumero` sin `locale` escribe con reglas de es-AR en 376 llamadas.
Para el portugués no se nota —pt-BR separa igual que el castellano—; el día
que haya inglés, cada cifra de este panel va a estar mal, y por mil.

El catálogo portugués quedó en **1.290 entradas, ~9.200 palabras, 168 kB**,
sobre 40 archivos y 42 bloques de constantes. Ocho defectos inyectados uno por
uno, los ocho acusados.

#### 2d-5 · El embalse · **hecho**

Cuánta agua guarda y cuánta tierra hay que mover: los cuatro pasos del
embalse, las seis partidas de obra del muro, el replanteo con el que se pasa
el plano al suelo, la cuenca de aporte desde el cierre, el balance anual y el
agua del rodeo que bebe de ahí. Es el panel más largo de la app después del
informe.

**Tres `t` más que tapaban al traductor**, la misma forma que el de Guatemala
de la 2d-4: dos acumuladores de `reduce` y el índice de un `map`. Ninguno da
error —el `t` local es otra cosa y la oración de adentro deja de poder
traducirse en silencio—, así que ya van cuatro en dos rebanadas y conviene
leerlo como un patrón y no como un accidente: en este repo `t` es un nombre
tomado.

**Y tres sub-componentes del mismo archivo que escriben sus propias
oraciones** —la sección del balance, el talud explicado y el agua del
rodeo—: cada uno pide el traductor donde lo necesita. Los que reciben el
rótulo por prop —`Stat`, `Partida`, `ParamRow`, `Paso`— no lo piden: el
rótulo llega traducido y traducirlo dos veces no es inocuo, porque la segunda
busca una clave que ya no existe.

**Lo que se arregló y era una oración partida en pedazos**: el `title` del
chip de cada lado (un literal de plantilla con otro anidado adentro), el aviso
del perfil con huecos (dos pedazos opcionales pegados, cuatro combinaciones y
ninguna escrita entera), el factor del espejo sobre la ETP, las dos caras del
talud, el consumo por temperatura y el caudal de pico. Catorce oraciones
reescritas enteras, y por eso la cáscara subió ochenta y tres palabras.

**Lo que no se traduce, y no es un olvido:** «Movimiento de suelo (represa)»
es la clave con la que el panel busca su precio en `CONCEPTOS_SUGERIDOS`
—traducirla haría que el precio por defecto deje de encontrarse, sin que nada
avise—, y el título del manual del NRC es una cita: quien lo vaya a buscar lo
busca por ese nombre.

El catálogo portugués quedó en **1.433 entradas, ~10.800 palabras, 185 kB**.

#### 2d-6 · El corte de pasto · **hecho**

De dónde sale el kilo de forraje: el bloque que reemplaza una escalera por
lluvia anual sin fuente por una medición del campo, despeja el techo del
sitio con el balance de Wight y Hanks y reparte ese techo en las sesenta
temporadas que de verdad pasaron. Con las cinco preguntas del corte —cuándo,
qué se levantó, cómo se pesó, qué había, qué recibió— declaradas como cinco
bloques indirectos: en cada opción el `v` se guarda en el proyecto y se
compara, y el `t` es lo único que se muestra.

**Dos `t` locales más** —el rótulo de un par y el de una tupla de tres—, que
ya hacen seis en tres rebanadas.

**Y un agujero del guardia que encontró `next build` y no `tsc`: una clave
escrita dos veces.** Un objeto literal de TypeScript con dos propiedades del
mismo nombre se queda con la última y la primera desaparece **en silencio**;
`tsc --noEmit` con el tsconfig de la app lo deja pasar. Fue «Riego», que ya
estaba desde la 2d-1 con la misma traducción de los dos lados, así que el
efecto fue nulo y el aviso salió gratis. Lo que no era gratis es que nada lo
buscara: ahora hay un test que lee el archivo **como texto**, porque en el
objeto ya importado la repetición no existe —es justo lo que la hace
invisible—. Defecto inyectado, cazado, árbol restaurado.

El catálogo portugués quedó en **1.515 entradas, ~12.000 palabras, 199 kB**, y
el chunk de cliente que lo lleva en **181 kB**.

#### 2d-7 · El pastoreo rotativo · **hecho**

Cuántas parcelas pide la pastura, cuánto cuesta cada opción de alambre y de
agua, el fusible del año seco y las alturas de entrada y salida, que es lo
único que se mide de verdad. Son 61 entradas nuevas.

**Tres `t` locales más** —dos acumuladores del calendario y el de un `map`—,
que ya hacen nueve en cuatro rebanadas. Dejó de ser un accidente y pasó a ser
un patrón: `t` es un nombre tomado en este repo.

**Y un agujero de la red de una palabra.** Una firma de tipo como
`(l: Layout) => Promise<{ ok: boolean }>` deja un `> Promise<` que el
extractor de texto JSX lee igual que el texto suelto entre dos etiquetas, y
desde que el mínimo es una palabra eso se acusaba. El filtro de `=>` que ya
estaba no lo veía, porque la flecha queda a la **izquierda** del `>` y no
adentro del texto: ahora se mira el carácter anterior, porque una flecha no
cierra ninguna etiqueta.

#### 2d-8 · La reserva de agua del predio · **hecho**

La pregunta más cara del panel —«alcanza el agua?»— y la razón por la que no
se contesta dividiendo: la evaporación y la infiltración son superficie por
lámina y no les importa cuánta agua haya abajo, así que una división da un
número grande y equivocado del lado peligroso. Son 109 entradas nuevas: las
nueve clases de fuente con su nota, el veredicto de autonomía en sus cuatro
formas, el vaciado día por día y el balance por trimestre.

**Las dos tablas de módulo quedaron declaradas**, no traducidas en su lugar:
`TIPOS_FUENTE` de `lib/reservaPredio.ts` —el `tipo` se guarda en el proyecto,
así que la clave del record es el dato— y los tres `GRUPOS` del selector.

**Siete entradas idénticas a su clave, y ninguna es un olvido.** La
ecocisterna y el tanque se escriben igual en portugués; «Evap.» e
«Infiltr.» se cortan en el mismo lugar en los dos idiomas; «consumo» y
«trimestre» son la misma palabra; y `{caudal} L/min` no tiene ninguna palabra
adentro. Están en el catálogo igual y declaradas en el guardia, porque el día
que haya inglés las siete cambian.

Lo que sí cambia, y mucho: la represa es **barragem**, el caudal es
**vazão**, el tajamar no tiene palabra brasileña exacta y queda como
**açude**, la vertiente como **mina de água** y el vaciado día por día como
**rebaixamento**.

El catálogo portugués quedó en **1.678 entradas, ~13.800 palabras, 229 kB**, y
el chunk de cliente que lo lleva en **210 kB**.

#### 2d-9 · El rodeo y la producción · **hecho**

El balance del cultivo, la receptividad del campo y la etapa que decide
cuántos módulos de manejo pide el predio. Son 78 entradas nuevas.

**La oración más larga de la rebanada es la que justifica el número**: el
equivalente vaca pide 15,9 Mcal por día y eso está bien medido —Cocimano,
Lange y Menvielle, 1975—; lo que no se sabe es cuánta energía tiene el pasto
de **este** campo. Estaba escrita en seis pedazos con cinco números
intercalados, y así no se podía traducir: el orden de las partes no es el
mismo en portugués.

**Nueve entradas idénticas a su clave**, la rebanada que más coincidencias
dejó: el vocabulario de la ganadería tiene mucho latín compartido y varios
rótulos son una abreviatura. «Módulos», «Área:», «Déficit anual»,
«Equivalente», «ETc», «Vol. m³», «Aguadas» y las dos plantillas donde no
queda ninguna palabra.

**Y un caso nuevo del borde: una tupla local, no una tabla de módulo.** Las
dos sub-pestañas vivían en un `[[v, rótulo]] as const` **adentro** del
componente, así que no hacía falta declararla como bloque indirecto ni
envolver en el uso: se llama a `t()` en el literal mismo, porque la tupla se
evalúa en cada render. El `v` de la izquierda sigue siendo el dato que elige
la pestaña.

El décimo `t` local de la fase, que ya es un patrón y no un accidente.

El catálogo portugués quedó en **1.756 entradas, ~14.900 palabras, 243 kB**, y
el chunk de cliente que lo lleva en **222 kB**.

#### 2d-10 · Los criterios publicados de la represa · **hecho**

La cota a la que se construye la corona con sus cuatro términos separados, la
profundidad de agua permanente que pide el clima y el factor de evaporación
del espejo. Son 47 entradas nuevas.

**Y una clave escrita dos veces con dos traducciones distintas**, que es el
caso que el guardia de la 2d-6 fue puesto a cazar y la primera vez que caza
uno de verdad: «Zanja de anclaje» estaba desde la 2d-5 como «Vala de
ancoragem», que es la traducción literal del castellano y nombra otra cosa.
En la ingeniería de presas brasileña el *cutoff* de AH-590 es la **trincheira
de vedação**. Quedó la correcta, y la de la 2d-5 es un comentario que explica
por qué no está ahí. Sin ese test, la primera de las dos desaparecía en
silencio y nadie se enteraba de cuál quedó.

#### 2d-11 · La zonificación guiada · **hecho**

Lo que el relieve, el suelo y la lluvia tienen para decir de cada zona
dibujada, y el presupuesto de viajes que su número de zona declara. Son 93
entradas nuevas, la rebanada más larga desde la 2d-4.

**Tres bloques indirectos, y uno es un caso nuevo:** `rumboEnPalabras` es una
**función** de módulo, no una tabla. Entra por lo mismo que `rotuloEstado`
—se evalúa al importar el archivo, mucho antes de que exista una request— y
devuelve el castellano, que el uso envuelve con `t()`.

**Seis entradas idénticas a su clave que son citas, no olvidos.** Las
frecuencias de visita de Mollison se muestran textuales en inglés y entre
comillas —«multiple times each day», «about once a day»—: una cita no se
traduce en ningún idioma, y las comillas son la marca. Es la segunda de las
tres clases de silencio que la 2d-4 dejó escritas, aplicada tal cual.

**Y un pedazo de oración que no era un pedazo cualquiera: un exponente.** El
`<sup>m</sup>` de λᵐ partía la oración al medio y dejaba un segundo tramo que
empezaba con una coma —«, y λ es la dimensión medida…»—, que es intraducible
por construcción. El exponente pasó a ser la letra modificadora Unicode
U+1D50: se dibuja igual de volada y es un carácter de la oración, no una
etiqueta. Es la salida general para un exponente o un subíndice en medio de
una frase.

El catálogo portugués quedó en **1.896 entradas, ~16.800 palabras, 270 kB**, y
el chunk de cliente que lo lleva en **247 kB**.

#### 2d-12 · La bioconstrucción, y un motor que escribía oraciones · **hecho**

Las ocho técnicas de tierra cruda y paja que los códigos publican con el
método a la vista, las cinco variables a las que atan sus cláusulas —dos de
ellas las que acequia no puede calcular— y la tabla 1 de 14.7.4 NMAC, que
dice cuánta altura de muro compra cada espesor cuando el sismo aprieta. Son
96 entradas nuevas.

**La rebanada es la cuarta aplicación del contrato de `lib/aviso.ts`, y la
más grande hasta ahora.** `lib/bioconstruccion.ts` devolvía oraciones
armadas con los números adentro —«En 12 meses la máxima media tampoco pasa
de cero…»—, así que no había clave que buscar en el catálogo. Ahora declara
sus **veintiséis** plantillas en una tabla y devuelve plantilla más valores;
el borde las cierra con `traducirAviso`. El castellano no se movió ni una
letra: los 41 tests del motor pasan sin tocar una sola expectativa de texto,
sólo envueltas en `textoDeAviso`.

**Y dos plurales que eran un pedazo pegado.** `${n} mes${n === 1 ? '' : 'es'}`
armaba *la palabra* con una concatenación, que es un grado peor que partir la
oración: la clave no existía escrita en ningún lado y el guardia no podía
pedirla. Son dos oraciones enteras, y el test de idioma exige que las dos
sean alcanzables.

**Los meses van como rótulos sueltos.** «Abr, May, Jun» no es una entrada de
catálogo ni puede serlo —las combinaciones de doce meses son 4.096—, así que
el motor manda la lista y el borde traduce mes por mes y une él. Es la misma
regla que dejó el alero en la 2d-3.

**Siete rótulos que el guardia no puede ver**, nombrados en
`tests/unit/clima/bioconstruccionIdioma.test.ts`: los tres regímenes de
humedad (`húmeda`, `seca`, `marina`) y las cuatro clases de exposición
(`resguardado`, `moderado`, `alto`, `severo`). Son una palabra en minúscula,
que para el filtro de prosa del guardia es indistinguible de un `id`, y van
adentro de una oración.

**Lo que queda de esta pantalla es una tabla sola:** `TECNICAS`, con el
nombre de cada técnica y los 33 límites que el código fija llueva o no. Los
usos ya pasan por `t()`; falta el catálogo y la declaración. Sale en la
2d-13.

El catálogo portugués quedó en **1.999 entradas, ~17.800 palabras, 293 kB**,
y el chunk de cliente que lo lleva en **269 kB**.

#### 2d-13 · Las ocho técnicas publicadas · **hecho**

El nombre de cada técnica y los **29 límites** que el código le fija llueva
o no: los 300 psi del adobe, las 18 pulgadas del tapial, los 5 perms que el
cob necesita para transpirar, el 20 % de humedad del fardo al revocar. Son 37
entradas nuevas y cierran la pantalla de bioconstrucción.

**El vocabulario técnico fue la mitad del trabajo.** El tapial es **taipa de
pilão** y no «taipa» a secas, porque esa palabra sola también nombra la
*taipa de mão* —entramado de madera relleno de barro—, que es otra técnica y
no está en esta tabla. El hormigón es **concreto**, la mampostería
**alvenaria**, la malla **tela**, la tongada **camada**, el antepecho
**peitoril** y la lechada de cal **nata de cal**.

**Y una entrada idéntica a su clave que no es un olvido:** «Cob (adobe
monolítico)». «Cob» es el nombre inglés con el que el IRC publica la
técnica y con el que se la conoce también en Brasil, y «adobe monolítico» se
escribe igual en portugués. Queda declarada en `IGUALES_A_PROPOSITO`, que es
la forma de decir «esto se queda como está».

Las citas del código en inglés —«may be left unprotected from the
elements»— quedan en inglés y entre comillas: es la segunda de las tres
clases de silencio de la 2d-4.

El catálogo portugués quedó en **2.036 entradas, ~18.200 palabras, 301 kB**,
y el chunk de cliente que lo lleva en **276 kB**.

#### 2d-14 · Las zanjas de infiltración · **hecho**

El panel de swales entero: la tormenta de diseño, el criterio de separación
por ladera, la sección de cada zanja, el replanteo contra el mojón y las
cuatro lecturas del tiempo de vaciado. Son **78 entradas** y **701 palabras**
menos de cáscara —la rebanada que más bajó la cuenta desde la 2d-9—.

**El vocabulario de obra:** la zanja es **vala** (*vala de infiltração* es el
nombre de la obra en Brasil), la ladera **encosta**, la pendiente
**declive**, el desnivel **desnível**, el mojón **marco** —el mismo que ya
usaba el replanteo del muro—, el rebalse **transbordo**, el entibado
**escoramento** y el esparcidor **espalhador**. El deslizador de la interfaz
es **controle deslizante**.

**Una entrada idéntica a su clave, declarada:** «CN ponderado por cobertura:
{lista}». «Ponderado», «por» y «cobertura» se escriben igual en portugués
y «CN» es la sigla del método del SCS, así que no queda nada que traducir.

**Y una deuda acotada a propósito:** `lib/criterios.ts` (662 líneas, prosa
interpolada, cuatro consumidores) escribe el criterio de separación, los
ajustes y el motivo del rechazo. Es la quinta conversión al contrato `Aviso`
y no entra en esta rebanada: el panel ya llama a `t()` sobre esos tres
campos, así que hoy **degradan a castellano** en vez de salir con la clave
cruda, y el día que el motor declare sus plantillas quedan traducidos sin
tocar la pantalla. `CutFillPanel.tsx` y `EscurrimientoTabla.tsx` leen los
mismos campos y se arreglan en el mismo movimiento.

El catálogo portugués quedó en **2.114 entradas, ~19.000 palabras, 311 kB**,
y el chunk de cliente que lo lleva en **285 kB**.

#### 2d-15 · Los criterios de obra dejan de escribir oraciones · **hecho**

La quinta conversión al contrato `Aviso`, después del balance hídrico, el
alero, la reserva y la bioconstrucción. `lib/criterios.ts` escribía en prosa
interpolada el criterio de separación de zanjas, el rango de cada control, los
motivos de la tabla 8.3, el ancho de corona y los taludes: **30 plantillas**
declaradas una por línea en `const AVISOS`, y cuatro pantallas que las cierran
en el borde —`SwalesPanel`, `CutFillPanel`, `EscurrimientoTabla` y lo que pase
por `evaluar`—.

**Una arruga nueva: el criterio puede ser más de una oración.** La separación
vertical dice lo que dice la tabla *y* a cuánto desnivel equivale; el ancho de
corona dice el mínimo publicado *y* hasta dónde se puede ensanchar. Antes se
pegaban con un espacio, y una oración pegada a otra con un espacio es
exactamente lo que no se traduce. Así que `criterio` pasó a ser
`readonly Aviso[]` y **unir volvió a ser decisión del borde**, que es donde se
toman las decisiones de idioma.

**Y una deuda declarada en el tipo, en vez de escondida.**
`lib/represaDiseno.ts` —1.237 líneas, 14 consumidores— todavía escribe sus
notas enteras, y `anchoCorona` y `taludesSugeridos` las necesitan. En vez de
dejarlas sueltas, se envuelven en una plantilla que es **la marca sola**
—`notaDeFuente: '{nota}'`—, con su función `nota(texto)`. El guardia no tiene
nada que pedir ahí, el tipo dice que es un aviso como los otros, y la oración
sale en castellano en cualquier idioma. `criteriosIdioma.test.ts` **exige que
se vea así**, para que nadie la confunda con una traducción que falta; el día
que ese motor se convierta, la entrada y esa aserción se van juntas.

**La pantalla que entró con el motor:** `EscurrimientoTabla.tsx`, la segunda
lectura del agua de ladera, que es el consumidor directo de esas plantillas y
no tenía **ni un `t()`**. Diez oraciones más las cuatro clases de suelo de la
tabla 8.3 con su ayuda (`SUELOS_ESCURRIMIENTO`, que entra a
`BLOQUES_INDIRECTOS` porque el `id` se guarda y el `nombre` es lo único que se
ve). Y dentro de la comparación entre métodos había un ternario
—`por encima` / `por debajo`— en el medio de la oración: dos pedazos que no se
traducen. Ahora son **dos oraciones enteras** y el ternario quedó afuera.

**El vocabulario:** el escurrimiento es **escoamento**, la lámina **lâmina**,
el limo **silte** —de ahí *silto-argiloso*—, el polvoroso **pulverulento**, la
serrapilheira es la hojarasca, los acostamentos son las banquinas y la faixa de
rodagem es la huella. La corona sigue siendo **crista** y la revancha **borda
livre**, como desde la 2d-10.

**47 entradas** nuevas: 29 plantillas del motor, 10 oraciones del panel y 8 de
la tabla de suelos. El catálogo quedó en **2.161 entradas, 322 kB**.

Y una aclaración honesta sobre el medidor: la cuenta de cáscara bajó **122
palabras**, no las que costó la rebanada. Es lo mismo que pasó con la 2d-13:
`lib/criterios.ts` es una lib y el medidor cuenta la cáscara. Las 30 plantillas
de un motor no figuran en ningún renglón, y son las que la pantalla imprime.

#### 2d-16 · Dónde no va · **hecho**

Las exclusiones del emplazamiento: cuánto predio admite construir, qué saca
cada regla, los dos controles que pueden faltar y los siete párrafos del
«por qué». **31 entradas.**

El trabajo real no estuvo en la pantalla sino en `lib/emplazamiento.ts`, que
guardaba los rótulos de las reglas en una tabla **suelta adentro de una
función**: el guardia no puede declarar por nombre lo que no vive en el
módulo. `TITULOS_EXCLUSION` subió a nivel de módulo y entró a
`BLOQUES_INDIRECTOS`. Y el párrafo `LA_NORMA_LOCAL_MANDA` estaba **partido
con `+` en cuatro líneas**, que para `bloque()` son cuatro literales y para
la pantalla una oración: se unió en un literal solo. Es la misma regla de
siempre vista desde el otro lado: una oración se escribe entera **en un
lugar**, y pegarla con `+` cuenta como pegarla con un espacio.

**El vocabulario:** el retiro es **faixa de recuo** —como desde la 2d-11—,
el cauce **curso de água**, la vaguada **talvegue**, la napa **lençol**, la
servidumbre **servidão** y el acoplado **reboque**.

Hay una segunda tabla de títulos en ese archivo que **ninguna pantalla
declarada lee todavía**, y por eso no entró: el día que la lea, entra con
ella.

#### 2d-17 · La red de servicios · **hecho**

El panel más largo que quedó de la fase 2 —~790 líneas— y el último
cálculo hidráulico que hablaba un solo idioma: los seis servicios, la traza
elegida sobre el mapa, el caudal armado con los artefactos, Hazen-Williams,
el diámetro comercial mínimo, el bombeo y las tres simultaneidades.
**95 entradas:** 83 de la pantalla, 11 de `lib/servicios.ts` y una de los
grupos de artefactos.

**Cuatro subcomponentes, cuatro `useTextos()`.** `ListaArtefactos`,
`BloqueConjunto`, `ResumenDemanda` y `PiezometricaChart` viven en el mismo
archivo y cada uno pide el suyo: un hook no se pasa como prop. Es la regla
que ya estaba escrita y que este panel ejerció cuatro veces de una.

**Los tres grupos de la lista son una constante del módulo y no texto del
JSX.** El título de cada grupo —«Uso doméstico», «Producción»,
«Riego»— viaja como prop hasta `ListaArtefactos`, que lo envuelve con
`t()` en el borde: ahí arriba es una **clave**, no lo que se muestra. Suelto
en el JSX el guardia lo ve como prosa olvidada; en un `const
GRUPOS_ARTEFACTOS` declarado por nombre lo ve como lo que es y lo **exige**
en el catálogo. La diferencia no es cosmética: así el grupo de la lista se
traduce, y antes no.

**Y uno que no se traduce, con el motivo escrito.** `demandaConjunto` pide un
nombre para el conjunto de viviendas porque está preparado para varios
grupos distintos; hoy la interfaz arma uno solo y lo llama
«Viviendas iguales». Ninguna pantalla lo imprime: es un rótulo interno y
quedó en `SIN_TRADUCIR_A_PROPOSITO`. El día que la interfaz deje nombrar los
grupos, el nombre lo escribe quien diseña y deja de ser una constante.

**Una fuga de verdad, encontrada de paso:** en el `optgroup` de «Otras trazas
del predio», el nombre del servicio de una traza ajena salía **crudo** del
catálogo de servicios. Ahora pasa por `t()`.

**Una idéntica declarada:** «Perfil insuficiente para calcular.» se escribe
igual en los dos idiomas —las cuatro palabras coinciden— y tiene más de
tres, así que el guardia la sospechaba. Está en `IGUALES_A_PROPOSITO` con el
motivo al lado.

**Lo que sigue en castellano, y está anotado en el código:**
`lib/artefactos.ts` —los nombres de los artefactos, las notas de Hunter, de
Kv y del conjunto, y las tres listas de advertencias— y `lib/hidraulica.ts`
—`MATERIALES`, `DIAMETROS`, `CAUDAL_UNIDADES` y las advertencias del
resultado—. Son dos motores que todavía escriben oraciones enteras y les
falta el contrato `Aviso`: no es traducción que falta, es **conversión
pendiente**, y el panel ya la pide por nombre.

**El vocabulario:** el caño es **tubo**, el caudal **vazão**, la traza
**traçado**, el predio **propriedade**, la vivienda **moradia**, la canilla
**torneira** y la pestaña **aba**. El ariete hidráulico se publica en
portugués como **carneiro hidráulico**, que no tiene nada que ver con el
carnero: es el nombre de la máquina.

El catálogo portugués quedó en **2.287 entradas, 344 kB** (343.777 bytes), y
el chunk de cliente que lo lleva en **309 kB** (316.271 bytes).

#### 2d-18 · El análisis de suelo · **hecho**

El panel más apoyado en sus libs de toda la app: los números del suelo, la
textura, el perfil de 0 a 200 cm, la roca de abajo y la sección «por qué este
suelo es así». **163 entradas:** 74 de la pantalla y 89 de cinco libs.

**Lo que esta rebanada descubrió:** una oración completa escrita *adentro de
una función* es, para esta red, lo mismo que una oración que no existe. No le
falta nada —no interpola, no se arma con `+`, está entera— y aun así el
guardia no la puede pedir, porque `BLOQUES_INDIRECTOS` declara **nombres de
módulo**. `lib/suelos.ts` tenía así las siete lecturas del pH, las cinco del
carbono, las tres de la fertilidad, las tres de la textura, las tres del agua
disponible, las siete recomendaciones y los cuatro grupos hidrológicos: todo
en escaleras de ternarios adentro de `interpretarSuelo`, `resumirAguaUtil` y
`grupoHidrologico`. Subirlas al módulo no es cosmética, es lo que las vuelve
pedibles.

**Y de paso arregló una duplicación de verdad.** La tabla de los cuatro grupos
hidrológicos estaba escrita **dos veces** —una en `grupoHidrologico`, que
deduce el grupo de la Ksat, y otra en `grupoHidroSsurgo`, que lo lee del
relevamiento de campo—, con los mismos cuatro CN y las mismas cuatro
oraciones. Una tabla duplicada se desincroniza: ahora es `GRUPOS_HIDRO`, una
sola, y las dos funciones la comparten.

**Las doce clases del triángulo textural no se traducen a ojo.** Son
nomenclatura publicada, y en portugués la publican Embrapa Solos y el Manual
Técnico de Pedología del IBGE: *areia*, *areia franca*, *franco-arenosa*,
*franca*, *franco-siltosa*, *silte*, *franco-argilo-arenosa*,
*franco-argilosa*, *franco-argilo-siltosa*, *argila arenosa*, *argila
siltosa*, *argila*. Lo que se traduce es el nombre que se muestra; la **clave**
de cada clase sigue siendo el `id` con el que `lib/usle.ts` indexa la
erodabilidad K, y eso no se toca —traducirlo cambiaría un cálculo de
erosión—.

**Un cambio en el guardia, y chico:** la lista de lo que no se traduce a
propósito ahora vale también **adentro de un bloque declarado**. Hasta acá
sólo la miraba la red de las oraciones sueltas, y eso dejaba a
`FUENTES_POR_QUE` sin forma de existir: son ocho temas —que se traducen— al
lado de ocho referencias bibliográficas —que no, porque quien va a buscar el
trabajo lo busca por el nombre con el que se publicó—. La alternativa era
meter las ocho citas en el catálogo idénticas a su clave: mentirle al que lee
el catálogo y mandar bytes de más a toda pantalla traducida.

**El vocabulario:** el suelo es **solo**, la arcilla **argila**, el limo
**silte** —como desde la 2d-15—, la arena **areia**, la capa **camada**, el
agua útil **água disponível**, el anegamiento **encharcamento**, el material
parental **material de origem**, la siembra directa **plantio direto**, el
monte **mata** y la calicata **trincheira**. Dos términos que no son la
palabra parecida: la meteorización se publica como **intemperismo**, y el
encalado como **calagem**.

**Lo que sigue en castellano, anotado en el código y no escondido:**
`CONSECUENCIA` de `lib/rocaMadre.ts` —las once familias de roca con lo que
cada una le hereda al suelo y lo que hay que mirar: treinta y tres párrafos
pegados con `+`—; el `detalle` y el `manejo` de cada régimen biológico y las
cuatro lecturas de `lib/sueloPorQue.ts`, que son el bloque de prosa más grande
que queda; la cautela de `lib/sueloOrganico.ts` y de `lib/sueloExpansivo.ts`; y
`DatosSuelo.fuente`, que se arma interpolando y que **`scripts/datos-informe.ts`
lee con una expresión regular** para sacarle la resolución: convertirla al
contrato `Aviso` cambia el tipo y rompe a ese consumidor, así que es una
decisión aparte.

El catálogo portugués quedó en **2.450 entradas, 355 kB** (363.537 bytes), y el
chunk de cliente que lo lleva en **327 kB** (334.831 bytes).

#### 2d-19 · La cuenca de aporte · **hecho**

La pestaña donde se marca el punto de salida y sale el número con el que se
dimensiona un vertedero: el área, el recorrido, el CN compuesto, el volumen
que escurre, el tiempo de concentración, el caudal de pico y el ancho de
vertedero, más el archivo de cuencas y el explicador de la curva número.
**76 entradas:** 53 de la pantalla y 23 de tres libs.

**Lo que esta rebanada descubrió:** una oración armada con un template
literal —`` `${x} ha · pico ${y} m³/s` ``— es, para el catálogo, tan
inexistente como una escrita adentro de una función. `resumenCuenca` era
exactamente eso: la línea que distingue a cada cuenca archivada, con tres
palabras que cambian de idioma, armada al correr. Ahora la plantilla es una
constante del módulo y la función recibe el traductor como parámetro
**opcional**, con `interpolar` de default: sin traductor sale en castellano
—que es lo que necesita su test— y el panel le pasa su `t`. Es el patrón para
cualquier lib que escriba una línea y no quiera cargar con el catálogo.

**Y de paso dejó la red del guardia mejor de lo que estaba.** La prueba que
exige que ninguna plantilla de una pantalla declarada se quede sin `t()`
descartaba toda plantilla que tuviera una **barra**, para no acusar rutas ni
URLs. El filtro correcto no es la barra: es el espacio. Una ruta no tiene
espacios y una oración sí, y la barra aparece en «mm/h», en «L/s» y en
«c/u». Con el filtro fino aparecieron dos plantillas en pantallas que ya
estaban declaradas traducidas:

- `ProduccionPanel.tsx` imprimía `~{area} ha c/u · {dias} días ocup.` en
  castellano **desde la 2d-6**. Era una fuga de verdad y se arregló.
- `RedServiciosPanel.tsx` arma `0,5 L/s (6 artefactos × 10 viviendas)`, y esa
  **no** es un rótulo de pantalla: no se imprime en la pestaña, viaja en el
  resumen que lee el informe. El informe entero sigue en castellano, así que
  traducirla ahora sería meter una línea en portugués en un papel en
  castellano. Queda declarada, con el motivo escrito.

**«3 · Agua» no se traduce, y es la misma regla de las carpetas.** La oración
que dice dónde queda archivada la cuenca nombra la **carpeta del proyecto**,
que se escribe en el archivo y sale en el DXF. El rótulo del riel sí se
traduce y dice «3 · Água»; la carpeta sigue diciendo «3 · Agua», y la
oración tiene que prometer la que va a quedar. Es lo mismo que el test del
aviso de restaurar carpetas protege un paso más arriba.

**Una pérdida chica, anotada:** el explicador del CN tenía una palabra en
itálica («humedecer la superficie *antes* de que escurra una gota») al lado de
tres en negrita, en la misma oración. El catálogo tiene **una** marca de
énfasis, `*así*`, que `rico()` dibuja con `<b>`. Partir la oración en dos para
salvar la itálica sería devolverla al estado del que la estamos sacando, así
que la itálica pasa a ser negrita: se conserva el énfasis y cambia la
tipografía de una palabra.

**El vocabulario** ya venía fijado por las rebanadas del agua y se respetó: la
cuenca es **bacia**, el vertedero **vertedouro**, la escorrentía
**escoamento**, el caudal **vazão**, la divisoria **o divisor de águas** y
aguas-arriba **a montante**. Dos que aparecen por primera vez: la ráfaga de
diseño es una **rajada**, y la curva número se publica en Brasil como
**Curva-Número (CN)**. Las diez coberturas de la tabla 9-1 del NEH-630 y las
once clases de WorldCover se traducen por el nombre que se muestra; el `id` de
cada una no se toca, porque es con el que la app indexa el CN.

**Lo que sigue en castellano, anotado:** los `Aviso` de
`lib/hidrologiaPredio.ts` —los que dicen que la cuenca excede la grilla
cargada— y la prosa de `lib/saludCalculo.ts`, que es la pendiente grande y
tiene tajada propia.

El catálogo portugués quedó en **2.526 entradas, 365 kB** (374.206 bytes), y el
chunk de cliente que lo lleva en **335 kB** (343.546 bytes).

#### 2d-20 · La alcantarilla del cruce · **hecho**

El bloque que cuelga del caudal de pico de la cuenca y dice qué caño se
compra. Entró inmediatamente después de la 2d-19 y por una razón: es hijo de
`CuencaPanel`, así que al traducir el panel quedó un bloque en castellano
adentro de una pestaña en portugués. **45 entradas:** 21 de la pantalla y 24
de la lib.

**Es la primera vez que una rebanada de traducción hace adoptar el contrato
`Aviso` a un motor que no lo tenía.** `lib/alcantarilla.ts` devolvía ocho
oraciones terminadas, una con los números ya adentro
(«Embalsa 1,8 veces el diámetro arriba del cruce…»), y una oración así no
tiene clave que buscar en el catálogo. Ahora las ocho viven en una tabla
`AVISOS` del módulo y el motor devuelve `{ clave, datos }`; la pantalla las
cierra con `traducirAviso`. Con eso vino lo que el contrato pide: un test por
motor —`tests/unit/aguas/alcantarillaIdioma.test.ts`, siete pruebas— que
barre las ocho bocas por siete casos y exige que cada aviso devuelto tenga
valor para cada marca, que los declarados y los alcanzables sean el mismo
conjunto, y que dos oraciones castellanas no se hayan movido ni un carácter.

**Las ocho bocas de la tabla A.1 son nomenclatura de obra**, así que se
traducen con el término de la ingeniería vial brasileña y no a ojo: el
cabecero es la **cabeceira**, la campana del caño de hormigón es la
**bolsa**, el canto a escuadra es **canto em esquadro**, el anillo biselado es
un **anel chanfrado** y el bisel, el **chanfro**. El `id` de cada boca y sus
coeficientes K, M, c, Y y ke no se tocan: eso cambiaría un diámetro de obra.
Y la alcantarilla es **bueiro**, que el catálogo ya decía desde la 2d-2.

**La cita del manual entra como dato, no como texto.** El pie de método pasa
`FUENTE_HDS5` por una marca `{fuente}`: la oración se traduce entera y el
nombre de la publicación queda igual, porque quien va a buscar HDS-5 lo busca
así. Es la misma regla que las ocho referencias de la sección del «por qué
este suelo es así», resuelta de la otra manera: ahí la cita era una entrada
aparte y se declaró; acá va adentro de la oración y se interpola.

El catálogo portugués quedó en **2.571 entradas, 375 kB** (383.605 bytes), y el
chunk de cliente que lo lleva en **343 kB** (351.680 bytes).

#### 2d-21 · La pestaña de Keyline · **hecho**

El keypoint, el patrón de surcos y la validación surco por surco: el panel
(`KeylinePanel`) y el bloque que valida el patrón (`ValidacionPatronBloque`),
que es su hijo. **112 entradas:** las de las dos pantallas más las 37
plantillas de los tres motores.

**Es la rebanada que más prosa de motor movió: tres módulos a la vez.**
`lib/keylineGeometria.ts` (14 oraciones), `lib/keyline.ts` (3) y
`lib/validacionPatron.ts` (20) devolvían criterios ya escritos, con los
números adentro y, en dos casos, con un ternario en el medio de la oración.
Las 37 viven ahora en una tabla `AVISOS` por módulo y vuelven como
`{ clave, datos }`; la pantalla las cierra con `traducirAviso`. Dos cosas no
se pudieron resolver interpolando y hubo que **reescribir la oración**: el
encharcamiento decía «baja hacia un punto» o «baja hacia 3 puntos» con un
ternario adentro, y son dos plantillas; y la lectura de la validación era una
lista de cláusulas pegadas con `partes.join(', ')`, que no existe en ningún
archivo y por lo tanto no tiene clave que buscar —ahora son cuatro oraciones
enteras, cada una con su sujeto, porque en otro idioma la concordancia cae en
otro lugar de la frase.

**Y apareció algo que ninguna rebanada anterior había tenido: un resultado que
se guarda.** `ResultadoPatron` viaja adentro de `panel_inputs` del proyecto,
así que los proyectos hechos antes de hoy tienen **prosa castellana terminada**
donde el tipo nuevo declara una plantilla. No se tocó el contrato —los motores
siguen devolviendo `Aviso` y nada más— ni se recalculó el patrón de nadie:
`lib/aviso.ts` ganó `avisoGuardado`/`avisosGuardados`, que toleran el string
viejo, y la coerción vive **sólo en el borde**, en el panel que imprime. Es la
misma regla que el resto: mostrar lo que hay, no rellenar.

**Tres trampas de traducción, las tres de vocabulario de método.** La
«vertiente» de Yeomans —el valle por el que el agua baja concentrada— es en
portugués **o vale**, no «vertente», que significa ladera: traducirla literal
habría dado vuelta el método entero, porque el patrón saca el agua *del* eje
del valle y la reparte *en* la ladera. La «fila» de surcos es **fileira**, no
«fila», que es una cola de gente. Y el «estándar» del NRCS es **padrão
normativo**. El resto del vocabulario de obra: surco → sulco, directriz →
diretriz, laboreo en contorno → cultivo em contorno, ladera → encosta, lomo →
crista, replanteo → locação, mojones → marcos.

`tests/unit/diseno/keylineIdioma.test.ts` (ocho pruebas) cierra el ciclo, y
dejó escrita una cosa que vale para las próximas: **las seis oraciones del
veredicto por fila no se alcanzan con un relieve sintético cualquiera.** Sobre
la cuña del test de geometría las seis caen en «no medible», porque un surco de
90 m sobre un modelo que resuelve 2 m de desnivel no dice si sube o baja —que
es exactamente lo que el módulo vino a avisar en vez de imprimir un número que
el dato no sostiene—. Para alcanzarlas hay que declararle al motor un modelo
fino (`resolucion_m`, que existe para el relieve medido con dron) y darle a
cada veredicto el relieve que lo produce: una rampa al 0,4 %, otra al 0,1 %, un
valle con una olla y otro con dos. Con eso la lista de excepciones del test
quedó **vacía**: las 37 plantillas salen de una rama que el test corre de
verdad.

**Lo que queda declarado como deuda, y no es de esta rebanada.**
`CamellonBloque.tsx` (231) es el tercer hijo de la pestaña y no entró acá por
un motivo de contrato: sus avisos no son `Aviso` sino `AvisoCalculo`
—`{ titulo, detalle }`—, que comparten `lib/saludCalculo.ts`,
`lib/hidrologiaPredio.ts`, `lib/cauceEmpastado.ts`, `lib/sueloEnElPapel.ts` y
`EntregasDePapel.tsx`. Cambiar ese tipo es una rebanada propia y cruza la
fase 3; meterla de cola acá habría convertido una traducción en una
refactorización de cinco módulos. Mientras tanto el camellón queda en
castellano adentro de una pestaña en portugués —el agujero que la 2d-20 vino a
tapar—, con la diferencia de que la bandera sigue apagada y no hay pantalla
servida donde se vea. Y `headland().nota` de `lib/keylineGeometria.ts` sigue
siendo prosa: ninguna pantalla la imprime, así que el guardia no la exige.

**Una inconsistencia que este trabajo destapó y no tocó.** En la misma oración
de la banda de deriva convive un «0,2 %» escrito a mano con un «0.2 %» que
sale de `toFixed`, porque el piso y el techo se interpolan sin pasar por el
formateador con locale. Es la deuda de fase 1 —376 llamadas a `formatearNumero`
sin `locale`— y cambiarla mueve un número impreso, así que espera a Jonatan:
no hay staging. El test de idioma fija la oración **tal como se imprime**, con
el punto, para que el día que se arregle el test lo diga en vez de dejarlo
pasar.

El catálogo portugués quedó en **2.683 entradas, 403 kB** (412.776 bytes), y el
chunk de cliente que lo lleva en **371 kB** (379.459 bytes).

#### 2d-22 · El contrato `AvisoCalculo` · **hecho**

La rebanada que la 2d-21 dejó escrita como deuda: **ninguna entrada nueva del
catálogo y 171 oraciones que antes no se podían traducir.** `AvisoCalculo`
—`{ titulo, detalle }`— devolvía prosa castellana terminada, con los números
adentro, desde cinco motores a la vez. Ahora los dos campos son `Aviso`, y por
eso el camellón, el análisis de salud del cálculo, el cauce empastado y las
tres hojas de papel pueden hablar otro idioma el día que el catálogo tenga esas
oraciones. **Escribirlas es la rebanada siguiente, y una por motor:** esta no
traduce nada.

El reparto: `lib/hidrologiaPredio.ts` 33 plantillas, `lib/saludCalculo.ts` 83,
`lib/cauceEmpastado.ts` 16, `lib/sueloEnElPapel.ts` 12 y `lib/camellon.ts` 27.

**`detalle` tuvo que ser una lista, y la razón decide todo lo demás.** Un
detalle no era una oración: era un párrafo armado pegando pedazos, y en cinco
redacciones uno de esos pedazos traía **sus propios números**. Un `rotulos`
vuelve a pasar por el traductor **sin datos**, así que un pedazo con números no
puede ser un rótulo. De ahí sale la forma: `detalle: readonly Aviso[]`, cada
elemento una oración **entera** con sujeto y punto final, y el borde las une.
`lib/aviso.ts` ganó `UNION_DE_ORACIONES`, `textoDeParrafo` y
`traducirParrafo`, hermanos exactos de los de lista.

**Cuatro clases de pedazo pegado, cuatro soluciones, y están escritas en el
código.** El opcional —la oración del método racional cuando también
corresponde— es un elemento más de la lista. El alternativo —un ternario en
el medio de la frase— son dos plantillas enteras, porque en otro idioma la
bifurcación cae en otro lugar. El que viene de otro módulo —la cautela del
suelo expansivo, el mecanismo de la ficha de paisaje— entra como un `Aviso`
cuya clave es su propio castellano: una deuda declarada, que degrada a
castellano y se traduce gratis el día que ese módulo adopte el contrato. Y el
que trae números propios es una plantilla propia, una por redacción.

**La única concesión: un paréntesis que no tiene nada que traducir adentro.**
`' (850 mm)'` viaja en `datos` con el paréntesis ya puesto. La alternativa era
duplicar la oración entera por una lluvia que está o no está.

**Y una regla que el test encontró y vale para lo que venga: una clave armada
no puede ser clave de catálogo.** `bandaCamellon().nota` interpolaba cinco
números en la oración, así que declararla como prosa prestada era declarar una
deuda **imposible de pagar**: esa cadena no existe en ningún archivo y el
catálogo no podía tenerla nunca. Hubo que darle el tratamiento acá mismo, con
sus tres redacciones. Y como `CamellonResumen` viaja adentro del proyecto y del
informe, `banda.nota` es `Aviso | string` y el bloque lo coerciona con
`avisoGuardado`: la tolerancia del dato viejo vive **sólo en el borde que
imprime**, igual que en la 2d-21.

**Ningún número impreso se movió, y hay una prueba que lo dice carácter por
carácter.** `tests/unit/aguas/avisoCalculoIdioma.test.ts` (ocho pruebas) barre
las ramas de los cinco motores y exige que lo declarado sea exactamente lo
alcanzable, que ninguna oración salga con una marca `{sin_valor}` a la vista y
que el párrafo se una con un espacio y nada más. Las 104 aserciones de los
siete tests que fijaban el castellano no se relajaron: ahora miden la oración
**cerrada**, así que una plantilla a la que le falte un dato sigue fallando por
el número. De paso se endurecieron los `?.` en `sueloExpansivo.test.ts`, que
pasaban sin mirar nada cuando el aviso no estaba.

**Dos oraciones del cauce no se alcanzan desde el dimensionador, y está bien
que no se alcancen.** `sueloAguanta` y `pastoAguanta` son exactamente las dos
condiciones de la bisección que elige el ancho, así que una sección devuelta
siempre aguanta: las dos advertencias son para una sección que llegue con el
aguante en falso —una guardada de antes, o un cambio de los números
admisibles—. El barrido se las pide a `avisosCauce` con la sección forzada, que
es la única forma de verlas sin fingir una física. Lo mismo con la nota de la
banda entera: cuando la banda entra completa no hay nada que advertir y ningún
aviso la lleva, así que se la barre pidiéndosela a la banda.

**Y una rama que hoy es imposible y se dejó en pie.** En el vaciado de la
represa, el caso «ni rápido ni lento» pide una conductividad mayor a
50,7 mm/h y menor a 0,32 mm/h al mismo tiempo. Está documentada en el barrido y
no se borró, porque el día que esos dos números medidos cambien deja de ser
imposible.

El catálogo portugués sigue en **2.683 entradas, 403 kB**: esta rebanada no
agregó ninguna.

#### 2d-23 · El camellón ancho con surco a pendiente · **hecho**

El tercer hijo de la pestaña de Keyline, el que faltaba. **53 entradas:** las
26 de la pantalla más las 27 plantillas de `lib/camellon.ts`, que la 2d-22
dejó listas. Con esto la pestaña entera habla portugués y se termina el bloque
en castellano adentro de un marco traducido.

**La rebanada encontró un requisito del guardia que no estaba escrito: una
oración, un literal, una línea.** `literalesDe` lee literal por literal, así
que una plantilla armada con `+` no es una clave sino tres pedazos —y un
pedazo no se traduce—. Peor: una clave concatenada puesta en el catálogo sale
como huérfana, porque no está escrita como literal en ningún archivo. Las 14
plantillas que la 2d-22 había escrito con concatenación se aplanaron a una
línea cada una, que es la misma convención que ya tenían los tres motores de
la 2d-21. Las otras cuatro tablas del contrato se aplanan cuando entre su
rebanada: el guardia no las mira hasta que estén declaradas.

**Dos cosas se reescribieron en vez de traducirse.** El nombre de cada salida
era un ternario —«Desagüe de parcela» o «Cauce empastado de salida»— y
ahora son dos claves enteras, porque en portugués el género del artículo
cambia con el sustantivo: *o dreno* contra *o canal*. Y la oración de la
sección tenía seis números interpolados a mano en el JSX; es una sola clave
con seis marcas.

**Vocabulario de obra, el que decide si el informe se entiende.** Camellón es
**camalhão** y no «camelão»; surco es **sulco**; desagüe de parcela es
**dreno da parcela**; cauce empastado es **canal gramado**, el término del
NRCS brasileño, no «canal empastado»; el esfuerzo cortante es **tensão**;
talud es **talude**; replanteo es **locação** y vertisol es **vertissolo**.
Y una que no es vocabulario sino aritmética del campo: la «yunta» de bueyes
es la **junta**, y la jornada de una junta se abrevia igual, «j», así que el
rótulo de la planilla no cambió de ancho.

**Las citas en inglés quedan en inglés.** Tres plantillas del camellón citan
textual la fuente —«seldom occur on slopes greater than 8%», «with limited
success», «no outside drainage is constructed to take the field water»— y
traducirlas sería inventar una cita que nadie publicó. El test lo fija.

Seis pruebas nuevas en `tests/unit/aguas/avisoCalculoIdioma.test.ts`, y una
de ellas es la que más va a servir después: **`LOS OTROS CUATRO MOTORES
TODAVÍA HABLAN CASTELLANO, A PROPÓSITO`** deja escrita la frontera de la
rebanada. El contrato de la 2d-22 dejó listos los cinco motores; el portugués
entra de a uno, y el día que a `saludCalculo`, `hidrologiaPredio`,
`cauceEmpastado` o `sueloEnElPapel` le toque, ese test lo dice en vez de
dejarlo pasar.

El catálogo portugués quedó en **2.736 entradas, 416 kB** (426.366 bytes), y
el chunk de cliente que lo lleva en **383 kB** (392.484 bytes). De la cáscara
quedan **14.133 palabras en 88 archivos**.

#### 2d-24 · Los cuatro motores del bloque de confianza · **hecho**

Las **147 entradas** que faltaban del contrato `AvisoCalculo`: las 83
plantillas de `lib/saludCalculo.ts` —el renglón de lib más grande que
quedaba— más las 33 de `lib/hidrologiaPredio.ts`, las 16 de
`lib/cauceEmpastado.ts` y las 12 de `lib/sueloEnElPapel.ts`, que son las
oraciones que imprime el mismo bloque de confianza del cálculo. Con esta
rebanada **los cinco motores del contrato hablan portugués**: las 171
oraciones están en el catálogo y el test las cuenta.

Primero se aplanaron las cuatro tablas a un literal por línea —la convención
que la 2d-23 encontró y escribió—: 59 entradas en `saludCalculo`, 19 en
`hidrologiaPredio`, 12 en `cauceEmpastado` y 11 en `sueloEnElPapel`. Recién
después se declararon en `BLOQUES_INDIRECTOS`, porque el guardia no mira un
bloque que no esté declarado y una plantilla armada con `+` no es una clave.

**Y el guardia encontró un agujero que no era de idioma: la marca
`{objeto}`.** El renglón del DEM grueso dice «DEM de {res} m para {objeto} de
{area} ha», y `{objeto}` lo llena la tabla `OBJETO` de `hidrologiaPredio`
—«un predio», «una cuenca», «un espejo de agua»—, que nadie había
declarado. Las tres son de dos o tres palabras en minúscula, así que `esProsa`
no las puede ver: el renglón portugués habría impreso «para un predio» con
todos los tests en verde. Declaradas, traducidas, y nombradas una por una en
un test, que es la regla de la casa para lo que el guardia no alcanza.

**Un marco que no tiene ninguna palabra que cambiar.** «DEM de {res} m para
{objeto} de {area} ha» queda idéntico en portugués —de, m, para y ha se
escriben igual, y lo único con palabras viaja traducido adentro de la marca—,
así que entra en `IGUALES_A_PROPOSITO` y en `IGUAL_EN_LOS_DOS` del test del
contrato, con el motivo escrito. Está en el catálogo igual: el día que haya
inglés, el marco cambia entero.

**Una cita viaja traducida, y hay un test que dice por qué.** La regla de la
casa es que una cita textual en inglés se queda en inglés en todos los
idiomas, y las tres del camellón lo hacen. La de Escobedo 1988 en la lista de
materiales no es ese caso: el original publicado es «not very significant» y
el castellano ya la trae vertida como «no muy significativos», así que
dejarla en castellano adentro del portugués sería citar una traducción ajena
como si fuera el original. Va traducida y el test lo fija.

**Vocabulario de obra que se fija acá,** y decide si el informe se entiende:
el esfuerzo cortante es **tensão**, el tapiz de pasto **tapete**, la cárcava
**voçoroca**, el resguardo **borda livre**, el talud de la orilla **talude da
margem**, la grieta de contracción **fenda**, el mojón **marco**, replantear
**locar**, el barbecho **pousio**, las prácticas de conservación **práticas
conservacionistas**, la erodabilidad **erodibilidade**, el suelo limoso
**siltoso** y la pestaña **aba**. El DEM se queda **DEM** —así estaba desde
la 2d-16— y la pendiente sigue el corte de la 2d-21: **declividade** cuando es
la del terreno o la del cauce, **em declive** cuando es el surco trazado a
grado.

Cinco pruebas nuevas en `tests/unit/aguas/avisoCalculoIdioma.test.ts`, y la
primera es la frontera que la 2d-23 había dejado escrita —«los otros cuatro
motores todavía hablan castellano, a propósito»— dada vuelta: ahora el test
pide las 171. Las otras cuatro barren el contrato entero leído en portugués —una
traducción que se come una marca imprime la llave en la pantalla y el guardia
de textos no puede verlo—, piden un aviso de cada uno de los cuatro motores
con sus números adentro, y dejan anotado que el «0.09 ha» del DEM sale con
punto y no con coma porque `datos` no pasa por `formatearNumero`: es el
pendiente de la fase 1, no algo que esta rebanada invente.

**Lo que queda del borde.** `SaludCalculo.tsx` y `CamellonBloque.tsx` cierran
estas oraciones con `traducirAviso`, así que lo de la pantalla ya sale en
portugués. Quedan dos lugares que las cierran en castellano y está bien que
lo hagan: `EntregasDePapel.tsx` es fase 3 —entra con el informe, no antes— y
el `textoDeAviso` de `MapaTerrenoApp` guarda la nota del keypoint **en el
proyecto**, que es dato y no rótulo.

La cáscara no se movió: sigue en **14.133 palabras en 88 archivos**, porque
esta rebanada fue entera de `lib/`. El catálogo portugués quedó en **2.883
entradas, 467 kB** (478.264 bytes) y el chunk de cliente que lo lleva en
**434 kB** (444.445 bytes): **+51 kB en una sola rebanada**, el segundo salto
más grande de la serie después de la 2d-4, y la razón es que estas 144
oraciones son párrafos de explicación y no rótulos. La deuda de partir el
catálogo con `import()` ya no es cómoda de postergar.

#### 2d-25 · La cortina rompevientos · **hecho**

El panel y su motor juntos, que es lo que vienen haciendo bien las últimas
cinco: las **38 oraciones** de `components/CortinasPanel.tsx` —436 palabras,
el renglón de cáscara más grande que quedaba sin la decisión de `app/api/`
adelante; 36 son nuevas, porque «Cortinas rompevientos» y «Colocar en el
plano» ya estaban— y las **9 de `ESTRATOS_CORTINA`**, la tabla de `lib/cortinas.ts`
que dice de qué alturas está hecha una cortina multiestrato y qué hace cada
una en la barrera. No hubo nada que aplanar: la tabla ya estaba escrita con
un literal por línea.

**Lo que esta rebanada encontró no es una traducción que falta: es una que
habría roto el cálculo.** El `<select>` del panel ofrece las dieciséis puntas
de la rosa —«N», «NNE», «NNO»— y lo que el usuario elige vuelve a entrar al
motor por `azimutDeRumbo`, que lo lee como **dato**. Una entrada «'O': 'W'»
en el catálogo —que es lo que haría cualquiera que viera esas siglas en una
pantalla y las tomara por rótulos— dejaría el selector ofreciendo rumbos que
el motor no reconoce, y la cortina simplemente no se dibujaría. La decisión
ya estaba tomada y escrita en `NOMBRE_ORIENTACION` de `lib/alero.ts` —de la
rosa se traduce el nombre largo, nunca la sigla—, pero nada la vigilaba: ahora
hay un test que recorre las dieciséis y comprueba que `azimutDeRumbo` sigue
leyendo lo mismo en portugués.

**Y un rótulo que viajaba adentro de una marca.** El renglón del viento medido
dice «promedio del trimestre más frío ({meses})», y esos meses son los
abreviados de `MESES` de `lib/clima.ts`, que el catálogo traduce desde la
2d-1. El panel los pegaba con `join(', ')` sin pasarlos por `t()`, así que la
línea portuguesa iba a decir «média do trimestre mais frio (Dic, Ene, Feb)».
Es el mismo agujero que el `{objeto}` de la 2d-24, una capa más afuera: lo que
llena una marca es pantalla también.

**Tres rótulos que el guardia no puede ver.** «m de cortina», «m protegidos» y
«ha resguardadas» son minúscula sin acento, y para su filtro de prosa eso es
indistinguible de un `id`. Pasan por `t()` y están en el catálogo, así que la
cobertura los cuenta; lo que no hay es red para el día que alguien escriba un
cuarto sin `t()`. Van nombrados uno por uno, igual que los doce meses del
balance y los tres objetos del DEM.

**Vocabulario de obra que se fija acá.** La cortina rompevientos es
**quebra-vento** —ya estaba desde la 2b, en los avisos del mapa—, el ancho de
una franja de plantación es **largura** y el largo **comprimento**, las
hileras son **fileiras**, el reparo que da la barrera es **abrigo** —y de ahí
«ha abrigadas» y «hectares abrigados»—, los remolinos de una barrera cerrada
son **turbilhões**, el dosel medio es **dossel médio** y el vivero
**viveiro**. Y «aguas arriba» entra por primera vez al catálogo con el
sentido del viento y no del agua: es **a barlavento**, no «a montante», que es
lo que usan los taludes de la represa y la boca de la alcantarilla. Entra por
el par que la pantalla ya tenía escrito del otro lado, «a sotavento».

**Un arreglo de castellano que vale decir.** La nota de «Sugerir» armaba la
oración con un ternario en el medio —«aguas arriba de {tu casa (zona 0) | el
centro del predio}»— y sin casa marcada eso imprímia **«aguas arriba de el
centro del predio»**. Partirla en dos oraciones enteras, que es lo que la
regla del literal por línea pide de todos modos, lo corrige de paso: ahora
dice «del centro del predio» y el pronombre concuerda.

Seis pruebas nuevas en `tests/unit/diseno/cortinasIdioma.test.ts`: las tres
unidades, los tres estratos —con su rango de altura, que sale igual en los dos
idiomas porque no tiene ninguna palabra que cambiar—, las dieciséis siglas de
la rosa, los doce meses, el renglón de la protección con las dos constantes
adentro, y el del viento medido entero, carácter por carácter.

**Lo que queda pendiente y no es de esta rebanada.** «Colocar en el plano» ya
estaba en el catálogo como «Colocar na planta», y los avisos del mapa dicen
«na prancha» para el mismo plano. Son dos palabras para la misma cosa y la
clave del botón la comparten varios paneles, así que unificarlas es una
rebanada propia y no un efecto de haber traducido este panel.

La cáscara bajó a **13.697 palabras en 87 archivos** —436 menos, exactamente
el renglón que entró—. El catálogo portugués quedó en **2.928 entradas,
475 kB** (486.804 bytes) y el chunk de cliente que lo lleva en **441 kB**
(451.227 bytes).

#### 2d-26 · La sombra para el ganado · **hecho**

La pantalla y su motor, como las últimas seis, pero con una diferencia de
tamaño: acá el motor **no escribía tablas, escribía oraciones armadas con los
números adentro**, repartidas en seis funciones y pegadas con `+` y con
plantillas de JavaScript. `lib/sombraGanado.ts` son 902 líneas y tenía
veintidós avisos, seis reglas de ubicación, cuatro notas de geometría y dos
explicaciones de umbral, ninguna traducible: una función que devuelve «Las
otras dos tablas no coinciden entre sí: 111,5 m² contra 111,5 m²» no tiene
clave que buscar en el catálogo.

Así que el motor pasó al contrato de `lib/aviso.ts` —**34 plantillas**, una
oración por línea, 15 con marcas— y la pantalla las cierra con
`traducirAviso`. Es el séptimo motor que entra por esa puerta y el que mejor
muestra para qué está: **la mitad de lo que este módulo averiguó es que un
número no existe publicado** —no hay radio de uso de la sombra, no hay fila de
oveja, no hay una tabla de superficie sino tres que no coinciden— y eso no se
dice con una cifra, se dice con una oración. Un motor que devuelve números
traducidos y cautelas en castellano cuenta la mitad de lo que sabe.

Con el panel, **81 entradas nuevas**: las 32 oraciones de la pantalla
—368 palabras de cáscara—, las 34 plantillas del motor, las 11 notas de
`MAPA_CATEGORIA` —el juicio de por qué una categoría del rodeo se lee en tal
fila publicada—, los 5 nombres de categoría de umbral y los 2 rótulos de
orientación.

**Lo que esta rebanada encontró y no es de traducción: el panel le dice a
quien tiene caballos que ninguna fuente publica sombra para ellos, y dos de
las tres tablas de este mismo archivo publican 60 y 50 pies².** El reparto por
categoría arranca con `if (!f.filaId || !f.aen99) → sin fila`, y la tabla de
AEN-99 —la fuente de diseño, la que las otras dos citan— tiene cuatro filas:
ternero, novillo, vaca de carne y vaca de tambo. El equino y el cerdo o cabra
existen en la de Virginia (60 y 20) y en la de Arizona (50 y 10), pero no en
AEN-99, así que un lote de equinos o de caprinos cae en la rama de «sin fila
publicada» y sale la oración ««Equino adulto» no tiene fila en ninguna de las
tres tablas». Es falsa, y es del tipo que este repositorio más teme: no se
estrella, imprime.

No se arregla en una rebanada de idioma por dos razones. La primera es la
regla: arreglarlo **cambia un número impreso** —la superficie del rodeo pasa
a incluir los equinos y los caprinos— y eso se confirma con Jonatan. La
segunda es que no hay una sola manera: si AEN-99 no tiene la fila, hay que
decidir qué fuente manda la banda de diseño para esa categoría, y la respuesta
honesta probablemente sea una banda con las dos lecturas que sí existen (50 y
60 para el equino) y no un valor. Queda anotado, con el aviso defensivo que ya
existe para ese caso —`sinFilaNrcs` y `sinFilaArizona`, las dos únicas
plantillas del motor que hoy no se alcanzan— esperando la fila que falta.

**Un rótulo al que el motor le bajaba la mayúscula.** El renglón de los meses
decía `UMBRAL_NOMBRE[tipo].toLowerCase()`, y eso es una decisión de idioma
tomada adentro de un motor puro: el rótulo en minúscula es **otra** clave, que
el catálogo no tiene, y en alemán el sustantivo va en mayúscula siempre. Ahora
el nombre sale como la fuente lo publica, en la oración y en el paréntesis del
panel. Cambia dos letras del castellano impreso —«(umbral 75, bovino de
carne)» pasa a «(umbral 75, Bovino de carne)»— y ninguna cifra.

**Y dos rótulos que el guardia no puede ver, por el motivo inverso al de
siempre.** «norte-sur» y «este-oeste» son minúscula, con guión y sin acento:
para su filtro de prosa son indistinguibles de un `id`, así que no pueden
entrar en un bloque declarado —el guardia exige que un bloque declarado tenga
prosa— y nadie los pediría en el catálogo. Sin entrada, el renglón de la
orientación diría «Eixo maior norte-sur». Van nombrados en el test, igual que
los tres rótulos de la cortina y los doce meses del balance.

**Vocabulario de ganadería, y es el de Brasil.** «Bovino de carne» es **bovino
de corte** y la vaca de tambo es **vaca leiteira**; la vaquillona es
**novilha**, el novillo **novilho**, el ternero **bezerro**, el toro **touro**
y el ave de corral **ave de capoeira**. El rodeo sigue siendo **rebanho** y el
potrero **piquete**, como desde la 2d-9; el pasto es **capim**, el estiércol
**esterco**, el pisoteo **pisoteio** y el sobrepastoreo **sobrepastejo**. El
alambrado es **a cerca**, el arroyo **o córrego** y su ribera **a margem**. Y
dos palabras que en castellano son la misma: el «techo» de una estructura es
**telhado** y el «techo» de un rango es **teto** —la oración «el techo de la
tabla es el piso del óptimo» lleva las dos ideas y ninguna es un tejado—.

Seis pruebas nuevas en `tests/unit/diseno/sombraGanadoIdioma.test.ts`: los dos
rótulos de orientación con el renglón que los lleva adentro, **ninguna marca
sin valor en ningún aviso alcanzable** —la red va por todas las ramas: un mes
sin punto de rocío, un rocío mayor que la máxima, un año que no pasa el umbral
y otro que lo pasa los doce meses, una latitud donde el sol no sale—, que todo
aviso alcanzable esté declarado y tenga portugués, que las dos plantillas que
no se alcanzan son las defensivas, el renglón del umbral entero con la
mayúscula puesta, y el nombre de la categoría del rodeo viajando como rótulo.
Los 56 tests del motor siguen verdes sin tocarles una expectativa: lo único que
cambió es que leen el texto cerrado con `textoDeAviso` en vez del `string`
crudo.

**Lo que queda pendiente y no es de esta rebanada.** `lib/categorias.ts` —los
18 nombres de categoría del rodeo, los 5 de especie y sus 15 notas— no está
traducido, así que el nombre de la categoría viaja como rótulo y sale en
castellano adentro de una oración portuguesa: «Toro: A tabela termina na vaca
adulta…». Es una rebanada propia y va con el panel del rodeo, que tampoco
está. El día que entre, estas oraciones empiezan a hablar portugués solas y
acá no hay que tocar nada; lo nombra el test para que se vea.

La cáscara bajó a **13.329 palabras en 86 archivos** —368 menos, exactamente
el renglón que entró—. El catálogo portugués quedó en **3.009 entradas,
497 kB** (509.004 bytes) y el chunk de cliente que lo lleva en **461 kB**
(471.934 bytes): **+20 kB en una sola rebanada**, el tercer salto más grande de
la serie, y es la consecuencia aritmética de que este motor hable por párrafos
y no por rótulos.

#### 2d-27 · El calendario agroclimático · **hecho**

La pregunta que dejó abierta la rebanada anterior era si el calendario
escribía sus oraciones a mano o si ya tenía un motor con tablas. La respuesta
es que **no tiene uno: tiene cuatro**. `CalendarioPanel.tsx` es la pantalla de
`lib/calendario.ts` (la lista de cultivos y su Kc), `lib/horasFrio.ts` (la
banda de frío invernal y su lectura), `lib/fotoperiodo.ts` (los meses de luz
corta) y `lib/especies.ts` (la ficha de especies de la ecorregión). Los cuatro
escribían oraciones con los números adentro, así que los cuatro pasaron al
contrato de `lib/aviso.ts`: **25 plantillas, 17 con marcas**, una oración por
línea, y la pantalla las cierra con `traducirAviso` y `traducirParrafo`. Son
el octavo, el noveno y el décimo motor que entran por esa puerta
—`horasFrio.ts` no declara avisos: declara una tabla de cuatro lecturas, que
es un rótulo largo y no un aviso—.

**La trampa del mes, que es la misma de la rebanada anterior con otra cara.**
La 2d-26 dejó escrito que bajarle la mayúscula a un rótulo traducido es una
decisión de idioma y no va en el motor. Acá `fotoperiodo.ts` tenía su
**propia copia en minúscula de los doce meses** (`['ene','feb',…]`) para
armar la lista de meses de luz corta: la misma falla, pero por duplicación en
vez de por `toLowerCase()`. Se borró y usa `MESES`. Cambia dos letras del
castellano impreso —«ene» pasa a «Ene»— y **ninguna cifra**.

Y una variante que no estaba pensada: la pantalla imprime **la inicial del
mes** abajo de cada columna del mapa de calor. La inicial de «Enero» es E y
la de «Janeiro» es J, así que tomarla antes de traducir deja la letra del
castellano en la pantalla portuguesa. `t(MESES[i])[0]`, no `MESES[i][0]`. Lo
clava un test propio, porque es invisible: la cobertura queda verde igual.

**El singular y el plural son del catálogo, no del motor.** Donde había
`${n} ${n === 1 ? 'mes' : 'meses'}` ahora hay dos plantillas, y lo mismo en la
pantalla con «1 mes con déficit» contra «{n} meses con déficit». Una
condición en medio de una oración es una oración que no está escrita entera
en ningún lado, y en portugués el quiebre no cae necesariamente en el mismo
lugar. De paso arregla «1 meses con superávit», que salía así en
castellano.

**El vocabulario de la huerta brasileña tiene dos falsos amigos que salían
mal.** `batata` en portugués es la **papa**, así que la batata del castellano
es `batata-doce`; y el `plátano` de freír es `banana-da-terra`, mientras que
`plátano` a secas es el árbol de vereda. Las dos están clavadas en un test,
porque un diccionario automático las erra en los dos sentidos.

Ocho pruebas nuevas en `tests/unit/diseno/calendarioIdioma.test.ts`: la lista
de meses adentro de la oración, la inicial del mes, **ninguna marca sin valor
en ningún aviso alcanzable** —las 25 plantillas se alcanzan a mano, incluida
la del frío justo, que sale de un cálculo: seis meses de invierno con 6,5 °C
de mínima acumulan 750 horas y el cerezo pide 900, que es el 83 %—, que toda
plantilla declarada tenga portugués, la palabra que el guardia no puede ver
porque es minúscula y sin espacios (`'otro'`), las tablas de rótulos de los
cuatro motores completas, y las dos trampas de vocabulario.

**Lo que queda pendiente y es la rebanada siguiente.** Las **109 entradas de
`ESPECIES`** —205 palabras de nombre y 1.555 de nota— no entraron: son un
catálogo de vocabulario botánico, no maquinaria de oraciones, y mezclarlas con
esto habría hecho una rebanada de dos trabajos distintos. Hasta que entren, el
bloque «En esta ecorregión» imprime nombres y notas de planta en castellano
adentro de oraciones portuguesas, y un test lo clava para que se vea. Los
nombres científicos no entran nunca: son latín. Y las notas del calendario de
plan —el criterio de humedad para labranza, §10.5— **no vinieron con esto**:
viven en `lib/planilla.ts` y en el masterplan, que siguen pendientes.

La cáscara bajó a **12.995 palabras en 85 archivos** —334 menos, exactamente
el renglón que entró—. El catálogo portugués quedó en **3.132 entradas,
512 kB** (524.441 bytes) y el chunk de cliente que lo lleva en **474 kB**
(485.389 bytes): +13 kB, la mitad del salto de la 2d-26, porque acá el
vocabulario nuevo son nombres de planta cortos y no párrafos.

#### 2d-28 · Las 109 especies del catálogo productivo · **hecho**

Lo que la 2d-27 dejó afuera a propósito, con la pregunta escrita de si las 109
notas entraban como rótulos del catálogo o si esperaban la fase 4 con el resto
de la prosa de ficha. **Entran como rótulos**, y el criterio es el que ya
estaba en el contrato de `lib/aviso.ts`: una `nota` es una oración entera, con
sujeto y punto y sin ninguna marca —«Quiere sombra: a pleno sol produce más
años pero se agota antes.»—, y eso es un rótulo. La prosa de ficha de la fase
4 es otra cosa: son párrafos pegados con `+` que todavía no existen escritos
enteros en ningún lado. Quedó escrito en el campo, así que la próxima nota que
alguien quiera escribir con un ternario adentro se va a encontrar con el
límite antes de escribirla.

**218 claves, de las cuales 213 nuevas.** Las otras cinco ya estaban
—`Soja`, `Olivo`, `Papa`, `Girasol` y `Alfalfa`, puestas por la lista de
cultivos con Kc de la 2d-27—, porque una clave es una sola entrada venga de
donde venga, y las cinco traducciones que ya tenían son las correctas también
para la ficha de especie.

**El guardia aprendió a saltear un campo, y era eso o romperlo.** Cada entrada
lleva su binomio latino y su lista de clases Köppen —`Coffea arabica`,
`['Af', 'Am', 'Aw']`—. Las dos cosas tienen mayúscula, así que para `esProsa`
son prosa, y ninguna se traduce. La alternativa era nombrar los 109 binomios y
las 31 clases en `SIN_TRADUCIR_A_PROPOSITO`, y eso **falla del lado
peligroso**: agregar una especie rompe el test pidiendo que se traduzca su
binomio, y la salida más corta para quien lo vea es ponerlo en el catálogo.
Declarar el campo —`salvo: ['cientifico', 'koppen']`— falla del lado bueno: el
binomio nuevo no se pide nunca y el `nombre` y la `nota` nuevos sí. Y queda
dicho por qué **no** se puede reconocer un binomio por su forma: «Cultivo
principal» tiene la misma —dos palabras, la primera con mayúscula— y una regla
así se tragaría rótulos de verdad sin que nada avise.

**El pozo de esta rebanada: el orden alfabético.** `bloqueEcorregion` ordenaba
la lista con `a.especie.nombre.localeCompare(b.especie.nombre, 'es')`. Es la
misma falla que la inicial del mes de la 2d-27 —**el orden se calcula sobre el
nombre ya traducido, no sobre la clave**— y no se nota mirando la pantalla: la
lista sale completa, en portugués, con todas las palabras bien, y desordenada.
«Durazno» va antes que «Manzano» y «Macieira» va antes que «Pessegueiro», o
sea al revés.

Pero un motor puro no puede traducir, así que la salida no fue meterle el
idioma al motor: **el motor devuelve el orden que puede garantizar** —estable e
igual en todos los idiomas, por `id`— y el alfabético lo hace la pantalla con
`ordenVisible`, que vive en la lib al lado del `ordenar` del motor y recibe el
traductor como parámetro, igual que `interpolar` en las plantillas. Tiene un
efecto bueno que no estaba buscado: `tambienPorClima` se corta en un tope, y
ahora el corte cae sobre un orden que no depende del idioma, así que la lista
muestra **las mismas especies** en castellano y en portugués. Con el orden por
nombre, cambiar de idioma podía cambiar qué entraba en el tope.

De paso quedó nombrado el tercer uso legítimo de `useLocale()`, que su propio
docblock no contemplaba: el idioma como **criterio de cotejo**. No elige otra
oración ni habla de un texto sin traducir; ordena.

**El vocabulario, que es la otra mitad del trabajo.** No es traducción: es el
nombre con el que la planta se pide en un vivero de Brasil, y cada una de estas
sale mal en un diccionario automático.

- La **papa** es `batata` y la **batata** es `batata-doce`. Ya estaba clavado en
  la 2d-27 y vuelve con las dos especies enteras.
- El **ñame** y el **taro** se dan vuelta por región, y es la peor del lote
  porque **ninguna de las dos opciones es correcta en todo Brasil**: en el
  nordeste `inhame` es la *Dioscorea* y en el sudeste es la *Colocasia*, que ahí
  se llama `taro` o `inhame-coco`. Cada entrada lleva las dos palabras y el
  binomio al lado desempata, que es exactamente para lo que la ficha lo
  imprime.
- El **algarrobo europeo** es `alfarrobeira` y el **criollo** es `algaroba`: una
  letra de diferencia y dos géneros distintos, *Ceratonia* y *Prosopis*.
- El **azafrán** es `açafrão-verdadeiro`, porque `açafrão` a secas en Brasil es
  la cúrcuma. Entre los dos hay tres órdenes de magnitud de precio.
- El **nopal** es `palma forrageira`, que es el nombre con el que se maneja en
  el nordeste; `nopal` no se entiende.
- Y las de oficio: la **canavalia** es `feijão-de-porco`, el **mijo perla**
  `milheto`, el **sésamo** `gergelim`, el **garbanzo** `grão-de-bico`, la
  **veza** `ervilhaca`, el **arándano** `mirtilo`, el **raigrás** `azevém`, el
  **arce** `bordo`, el **aliso** `amieiro`, la **arracacha**
  `mandioquinha-salsa`, el **alcornoque** `sobreiro` y la **encina**
  `azinheira`. La **dehesa** es el `montado` —el mismo sistema con nombre
  portugués— y el **renoval** valdiviano es la `capoeira`.

Trece entradas quedan **igual que su clave** y están nombradas una por una, para
que la lista no pueda crecer sin que alguien lo decida: ocho palabras que son la
misma en los dos idiomas —`Arroz`, `Sorgo`, `Açaí`, `Sisal`, `Moringa`,
`Quinoa`, `Lúpulo`, `Soja`— y cinco nombres propios de plantas que Brasil no
cultiva —`Mistol`, `Chañar`, `Tamarugo`, `Maguey / agave`,
`Lulo / naranjilla`—.

**Doce pruebas nuevas en `tests/unit/diseno/especiesIdioma.test.ts`**: que las
109 tengan nombre y nota en el catálogo, que sólo trece se escriban igual que
su clave, que el binomio y las clases Köppen **no** estén en el catálogo —el
salteo no tiene que poder convertirse en una traducción puesta a mano—, que el
orden alfabético salga del nombre traducido, que las viables sigan primero en
los dos idiomas, y las seis trampas de vocabulario.

**Y lo que no cambió, que es la prueba de que el contrato de la 2d-27 era el
correcto.** `CalendarioPanel` no tocó una línea para que los nombres y las
notas empiecen a hablar portugués: ya los envolvía con `t()`. El clavo que la
2d-27 dejó escrito —«esto todavía sale en castellano, y cuando entre la
expectativa se da vuelta sola»— se dio vuelta sola. Lo único que la pantalla
cambió fue el orden.

**Dos cosas que no toqué porque cambian texto impreso en castellano, y eso lo
decide Jonatan.**

1. La nota del **pecán** dice «más al norte cuaja igual, pero no llega a llenar
   la nuez». Es cierta en el hemisferio norte, de donde sale el cultivo, y al
   revés en la Argentina: más al norte es más cálido. Es la misma clase de
   problema que el «Sol de verano» de `TIPOS_SECTOR`. La traduje fiel, así que
   ahora la afirmación ciega al hemisferio está en dos idiomas.
2. La nota del **café** dice «a pleno sol produce más años pero se agota
   antes», que se contradice: lo que quiere decir es que produce más y se
   agota antes. La traduje por el sentido —«produz mais, mas se esgota
   antes»— y el castellano quedó como estaba.

Las cuentas. La cáscara **no se movió**: sigue en 12.995 palabras en 85
archivos, porque `lib/especies.ts` es una lib y no cuenta en el medidor de
pantallas, y `CalendarioPanel` ya estaba traducido. El catálogo portugués pasó
a **3.345 entradas, 537 kB** (549.853 bytes) y el chunk de cliente que lo lleva
a **495 kB** (506.871 bytes): +25 kB de catálogo, el salto más grande desde la
2d-24, y es lógico —son 109 oraciones de oficio, no rótulos de menú—.

#### 2d-29 · La manguera móvil y las trampas de aire · **hecho**

Los dos hijos de la red de servicios que faltaban, y la rebanada entró con
**los dos motores adentro**: `lib/manguera.ts` y `lib/ventosas.ts` escribían
oraciones terminadas, así que traducir sólo la pantalla habría dejado la mitad
de cada bloque en castellano. 306 palabras de cáscara y 39 entradas nuevas.

**Lo que esta rebanada agrega al contrato del `Aviso`: una oración por fila.**
Hasta acá un motor devolvía avisos del conjunto —cero, uno o varios al final
del cálculo—. El motor de ventosas devuelve además un `detalle` **por
ventosa**: una oración por renglón de la tabla, con la prominencia o los
grados de quiebre adentro («Punto alto de 12,0 m de prominencia…»). Es la
misma clase de texto y entra por el mismo contrato, y vale decir por qué no
alcanzaba con dejarlo como cadena: el `detalle` es lo único de la tabla que
explica **qué hay que hacer ahí**, y armado con el número adentro no tiene
clave que buscar.

El modo de falla propio también es nuevo, y es el que la cobertura no ve: la
plantilla puede estar traducida, el número puede estar bien, y el renglón
decir «Ponto alto de {prominencia} m» igual, porque el dato viaja aparte. Por
eso el test de idioma de esta rebanada clava el renglón **entero** en
portugués, con el número puesto.

**El renglón de la tabla no se pega en el JSX.** El renglón es el rótulo del
motivo —«Punto alto», que es un identificador del motor con tabla aparte— más
el detalle, separados por un guión. Los dos pedazos se traducen cada uno por
su lado, así que unirlos es una decisión de idioma y no una de maquetado: va
por la plantilla `*{motivo}* — {detalle}`, que no tiene ninguna palabra propia
y está en el catálogo igual. Es el mismo caso que `{categoria}: {nota}` de la
2d-26, y la regla ya está escrita en `lib/aviso.ts`: un párrafo de oraciones
enteras se puede unir en el borde; una oración partida, no.

**El vocabulario fue plomería de campo, que es donde un diccionario falla
distinto que en botánica.** En las especies el error era regional —el ñame y
el taro se dan vuelta por región de Brasil—; acá el error es de oficio, y la
palabra plausible existe y significa otra cosa:

- La **tapada** del caño enterrado —el suelo que queda encima— es
  `recobrimento`. «Tapada» existe en portugués y no es eso. Es la peor del
  lote porque con ella se pide la zanja.
- La **canilla** es `torneira`. Un diccionario que vaya por el sonido da
  «canela», que es la pierna.
- Los **acoples** son `conexões` y los **codos** son `joelhos`; la
  **fricción** es `atrito`, no «fricção».
- La **cañería** es `tubulação` y el **caño** suelto es `cano`. Las dos en la
  misma rebanada, porque no son la misma cosa: la línea enterrada y el tubo
  que se compra.
- El **caudal** es `vazão`, el **bebedero** es `bebedouro` y la **trampa de
  aire** es un `bolsão de ar`.

Y una que el diccionario acierta y conviene dejar escrito: **`ventosa` se dice
igual**. En la hidráulica brasileña la válvula de aire es la `válvula
ventosa`, así que la palabra se queda. Las siglas **CAV** y **AVR** tampoco se
tocan —son con las que se compra la válvula— y `m.c.a.` se abrevia igual en
los dos idiomas.

**Una fuente única que apareció de paso.** La pantalla decía «pasar de 150 a
135»: el 150 salía de `C_CATALOGO_PLASTICO` y el **135 estaba escrito a
mano**, al lado de la tabla `C_MEDIDO` que lo publica. No cambia ningún número
impreso —`C_MEDIDO[0].C` es 135— y saca una copia a mano de un valor medido.

**Lo que quedó declarado como dato y no como idioma.** El `pulgadas` de cada
diámetro («1½"») es la medida con la que la manguera se pide en la ferretería;
el `tipo` de cada ventosa son las siglas; y las dos citas de fuente viajan
adentro de una marca, sin traducir. Las tres cosas están dichas en el docblock
de la pantalla, que es donde alguien va a buscar por qué no están traducidas.

**Trece pruebas nuevas** en `tests/unit/aguas/mangueraVentosasIdioma.test.ts`:
que ninguna marca de un aviso devuelto se quede sin valor, que los avisos
declarados y los alcanzables sean el mismo conjunto (8 de la manguera y 9 de
las ventosas), que los dos detalles salgan en portugués **con su número**, los
cinco rótulos de motivo —«Entrada» es el único que se escribe igual—, el
renglón armado por plantilla, el plural de la lista en dos oraciones enteras,
la cita de la norma palabra por palabra, la tapada que es recobrimiento, las
cinco palabras de oficio y dos oraciones castellanas carácter por carácter.

Y una trampa del test que vale anotar, porque costó encontrarla: el perfil que
prueba el quiebre hacia abajo **no puede tener loma**. Si el punto del medio
es más alto que el anterior es un punto alto, el criterio del punto alto corre
primero y el del quiebre se saltea para no duplicar la ventosa; con un perfil
así la plantilla del quiebre no se alcanza nunca y el test pasa sin probarla.
El perfil correcto baja 0,6° y después baja 20°.

Las cuentas. La cáscara baja a **12.689 palabras en 84 archivos** (−306, el
archivo entero). El catálogo portugués pasó a **3.384 entradas, 548 kB**
(560.675 bytes) y el chunk de cliente que lo lleva a **505 kB** (516.700
bytes): +11 kB.

#### Lo que faltaba de la fase 2 · **hecho en portugués (28/12/2026)**

Ver la §4.16: las rutas de `app/api/`, los paneles que quedaban, los títulos de
pestaña, las pantallas de error y el catálogo, que dejó de viajar con todas las
pantallas. Para inglés y francés falta entera.

### Fase 3 — el informe, los motores y la guía · **hecha en portugués (28/12/2026)**

**~51.000 palabras × 3 = ~153.000 palabras.** Es el entregable: `InformeView`,
las tres entregas de papel (planilla, materiales, etapas), los avisos de
`saludCalculo`, la represa, el camellón, el emplazamiento y la guía de uso.

Acá el informe deja de ser bilingüe a medias. Es la fase más larga de las
traducibles y la que más necesita revisor técnico, porque son textos que
explican por qué un número es ese.

### Fase 4 — el contenido territorial, por idioma y por territorio

Acá está el ahorro grande. El contenido se elige por ECO_ID, así que **ningún
idioma necesita las 260 fichas**:

| idioma | territorios | palabras estimadas |
|---|---|---|
| **portugués** | Brasil, Portugal, Angola y Mozambique | **~40.000** |
| **francés** | Francia y la UE, Quebec, norte y oeste de África | **~28.000** |
| **inglés** | EEUU, Canadá, Australasia, Indomalaya, Medio Oriente | **~97.000** |

**~165.000 palabras en total, contra 474.277 si se tradujera todo a todo.** Un
tercio del trabajo, y el ahorro no cuesta nada: es la estructura que el dato ya
tiene.

(La estimación reparte los archivos `biomasRegionales*` y
`practicasHistoricas.ts` por territorio. `saberesTerritoriales`, los censos
indígenas y `forrajeMedido` se parten igual pero no están repartidos todavía, así
que el número real es algo mayor y sigue siendo una fracción del total.)

**El orden que recomiendo: portugués primero.** Es el más chico de los tres
(~40.000 palabras), Brasil está pegado, es el mercado más grande de la región, y
las 47 fichas de Sudamérica son las mejor cubiertas del catálogo. El inglés
—que suena a primera opción obvia— es el **más caro de los tres**, porque la
huella anglófona es la más grande del mundo: 97.000 palabras, dos veces y media
el portugués.

---

## 7. Lo que decide Jonatan

1. **Qué idioma primero.** Decidido: portugués, y está escrito (§4.16). Falta
   prenderlo: `ENABLE_LOCALES=pt` en el proyecto `terreno` de Vercel y volver a
   deployar.
2. **Quién revisa el portugués.** Las fases 2 y 3 salieron de máquina y **la
   revisión no se hizo**. Para la interfaz alcanza con un lector nativo; el
   informe y los motores piden alguien del oficio: son textos con citas,
   agronomía y números, y el error no se ve. Se empieza por el glosario.
3. **Si las fichas se traducen o se declaran.** Mi recomendación: cerrar la fase
   2 declarando, y traducir fichas sólo cuando haya quien las revise en ese
   idioma. Pasar 1,3 millones de caracteres de contenido con fuentes por una
   máquina y publicarlo sin revisión es, en este producto, el peor negocio
   posible.
4. **La plata.** 218.000 palabras por idioma si se hiciera todo; **35.146 por
   idioma** para tener la app usable —**105.438 para los tres**: ver la
   corrección del §3, que corrige también los 70.600, los 47.800, los 80.505,
   los 81.186 y los 82.455 que dijo este renglón antes—; ~179.000 para las
   tres fases traducibles completas en un idioma. El salto de 82.455 a 104.070
   —**21.615 palabras para los tres idiomas**— no fue trabajo nuevo: era trabajo
   que siempre estuvo y que el medidor no veía, porque descartaba toda oración
   con un número adentro. Es el renglón que hay que mirar antes de pedir un
   presupuesto a un traductor. De esas 35.146 ya están hechas **~9.200 en
   portugués** —1.290 entradas de catálogo: el camino de la cuenta, el marco
   del mapa, el panel de capas, el clima, el balance hídrico, el sol y el
   contexto del predio—, y quedan **25.923**.
5. **Si los ocho nombres de la Escala se traducen.** Hoy no: se escriben como
   nombre de carpeta del proyecto y salen en el DXF. El precio es una costura
   visible —el riel dice «3 · Água», la carpeta «3 · Agua»—. Ahora que las
   carpetas se identifican por id y no por nombre, traducirlas es posible; lo
   que falta decidir es si un proyecto hecho en portugués y abierto en
   castellano tiene que mostrar las carpetas en portugués (son suyas) o en
   castellano (es el idioma de quien mira). Y, si se traducen, si los
   proyectos viejos —los que tienen carpetas con id aleatorio— se adoptan
   reescribiendo su id y el `capaId` de cada elemento guardado.
6. **Si la landing entra.** Es otro repositorio y tiene su propia copia a mano
   de los planes. Yo resolvería esa copia antes de darle tres idiomas.

---

## 8. Lo que no haría

- **Duplicar carpetas por idioma.** El sitio ya lo probó: `app/en` y `app/fr`
  con 20 de 123 páginas, publicadas, y ninguna comparada contra el castellano
  desde entonces. No escala y se desfasa callado —la fase 0 contó cuánto—.
- **Traducir antes de sacar los números de la prosa.** Es el orden que convierte
  un refactor de 788 literales en 2.364 errores silenciosos.
- **Tocar `especies.ts` con un traductor.** Eso es trabajo de fuente.
- **Prometer la app completa en tres idiomas en una fase.** Son 654.000 palabras
  si se hace todo a todo. Lo que sí entra en una fase es la app **usable** en
  tres idiomas, con el contenido territorial declarado.

---

## Scripts de la medición

Están en `_research/i18n-medicion/`, para que cualquiera pueda volver a sacar
los números en vez de creerle a este documento:

| script | qué cuenta |
|---|---|
| `medir-prosa-visible.py` | prosa por zona, sacando los comentarios |
| `medir-magnitudes-en-prosa.py` | los 788 literales con un número adentro |
| `repartir-por-fase-e-idioma.py` | el reparto de las fases 2, 3 y 4 |
| `repartir-practicas-historicas.py` | `practicasHistoricas.ts` por territorio |
| `repartir-magnitudes.py` | los 788 literales repartidos por fase (ver §4.1) |
| `magnitud-duplicada.py` | las magnitudes que están dos veces en el mismo archivo |
| `medir-cascara.py` | cuánta prosa castellana hay en la cáscara, por archivo, y cuánta FALTA restando lo declarado (ver la corrección del §3 y el §4.10) |
| `auditar-deriva-paginas.py` | la deriva de las páginas traducidas del sitio (fase 0) |
| `auditar-diccionarios.py` | las claves que le faltan a cada diccionario |

Los dos primeros toman la ruta de la app como argumento; los dos últimos la
tienen adentro. Piden Python 3 y nada más:

```bash
python -I _research/i18n-medicion/medir-prosa-visible.py "C:/Arte y Tierra/0. Claude/apps/terreno"
```

Si alguno de los números de este plan dejara de coincidir, el que vale es el
del script.

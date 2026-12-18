# Los acentos del catálogo de fichas

**18/12/2026.** Encargo: «arreglá los acentos de las cuatro anteriores».

## Qué se arregló

El pedido eran las cuatro fichas del bloque anterior (76, 75, 71, 74).
**Eran tres, no cuatro**: la 75, la sabana inundable costera zambeziana, estaba
bien escrita (9,0 vocales acentuadas por cada 100 palabras, igual que las
fichas nuevas). Las planas eran la **76** (pastizales inundables zambezianos),
la **71** (delta interior del Níger) y la **74** (pastizal inundable del Sudd),
con **exactamente cero** vocales acentuadas en 5.662 palabras de texto de
pantalla.

Al medir el resto del catálogo para escribir la red que lo fije, apareció que
el mismo defecto estaba en **otras siete fichas, todas de Europa** —tres de
ellas también en cero—: la llanura atlántica del noroeste, el bosque templado
de Europa occidental, el atlántico cantábrico, la campiña calcárea inglesa, el
borde atlántico norte, el pinar caledonio, la montaña ibérica y el semiárido
del sureste ibérico. Se arreglaron también, porque la red no podía existir con
siete fichas planas declaradas como excepción.

Total: **once fichas**, más dos erratas sueltas en Medio Oriente y cuatro
palabras que la primera pasada dejó pasar.

## Qué no es un acento de menos

En el Sudd el texto decía **«cada ano»**, **«todo el ano»**, **«en cuatro
anos»**, **«los anos ochenta»**, **«su tamano»**, **«El dano»** y **«los
rebanos»**. Eso no es una tilde que falta: es otra palabra, y sale impresa en
la ficha de una ecorregión que se consulta para decidir dónde poner animales.
También faltaban eñes en el delta del Níger («acompana», «acompanado»,
«dueno») y en la 74 («Espadana» en la lista de especies, «espadana» en el
modificador forestal).

## Por qué pasó

No fue descuido. **La regla ASCII de los mensajes de commit de este repo se
filtró al texto que la app imprime**, que es exactamente donde no rige. Un
mensaje de commit se lee una vez; una ficha la lee cada usuario que abre esa
ecorregión. Las once fichas se escribieron con el teclado puesto en «sin
acentos» y nadie lo vio durante cuatro lotes porque el texto *se entiende*
igual.

## Cómo se hizo, y la garantía

Diccionario de palabras cuya forma plana no existe en castellano, más los
pares mínimos resueltos de a uno leyendo la oración: `solo` lleva tilde en 6
de 9 apariciones (adverbio) y no en 3 («un solo parche», «un solo país», «es
un solo cuerpo»); `si` en 5 de 7; `bajo` en 1 de 10 («bajó a unos 42.000»);
`donde` en 3 de 16, las tres interrogativas indirectas («vale anotar dónde
caen»); `esta` es verbo en 24 casos y demostrativo en 11.

La garantía que cierra: **el texto sin diacríticos tiene que quedar idéntico**.
Si cambiaba una cifra, una palabra o una afirmación, el script abortaba sin
escribir. Por eso el diff es simétrico, 82 líneas y 82 líneas.

## Las cinco cosas que salieron mal y qué enseñan

**1. Un filtro puesto para tapar algo tapa de más.** La primera pasada protegía
las claves del objeto (`razon:`, `vegetacion:`) con un lookahead `(?!:)`. Las
protegió bien —las 12 claves `razon:` siguen planas— pero también tapó la
prosa que termina en dos puntos: «un detalle de geografia: el agua que
define», «acierta con precision: dice que», «alguien se equivocaria: donde el
árbol». Lo que distingue una clave de una palabra no es el signo sino la forma
entera, así que la segunda pasada las guarda con un marcador. **Cuando un
filtro tapa en vez de abrir, hay que medir qué tapa.**

**2. El `\b` de JavaScript es ASCII.** El test, en su primera versión, reportó
46 fichas de Indomalaya diciendo «asi»: era el arranque de **«asiático»**, y
como la `á` no le cuenta como letra, el `\b` ve ahí un fin de palabra. Lo
mismo con «océano» leído como «ano» y «médanos» como «danos». El límite va
escrito a mano con las vocales acentuadas y la eñe adentro. Ya estaba anotado
en este repo para el guardia de i18n y volvió a morder.

**3. Acentuar texto rompió tres ids.** `'castano'` quedó `'castaño'` y
`'arandano'` quedó `'arándano'` en las listas de `cultivos`, porque viven en el
mismo objeto que la prosa, entre comillas, a dos líneas de distancia. **Un id
es una llave para buscar en otra tabla, no una palabra**: acentuado no falla la
ortografía, falla la búsqueda. Lo agarró el test de cultivos por carambola, al
no encontrar la especie; ahora hay una aserción propia.

**4. Una palabra que parece mal escrita puede ser la correcta.** Tres veces:
«vale la **pena**» no es «peña»; «selva **montana**» es un adjetivo castellano
legítimo, del latín *montanus*, y no una «montaña» sin eñe; y «**campina**» es
el tipo de vegetación amazónica que acompaña a la campinarana. Las tres
estaban en mis listas y hacían fallar al test por texto bien escrito. También
*Antilope cervicapra* y *Cinnamomum calcarea*: **un binomio latino es una cita
y no se acentúa** aunque la palabra castellana sí lleve tilde.

**5. El medidor tiene que medir lo mismo que el pedido.** La primera medición
abarcó las cuatro fichas juntas y dio «sin acentos» para el bloque entero,
cuando una de las cuatro estaba bien. Y el detector por densidad usó un piso de
300 palabras, que dejó afuera las siete fichas europeas por ser cortas.

## La red

`apps/terreno/tests/unit/contexto/acentosDelCatalogo.test.ts`, cuatro
aserciones sobre **las 522 fichas del catálogo entero**, no sólo las
corregidas:

1. Ninguna ficha escribe sin tilde una palabra que siempre la lleva. La lista
   son palabras sin forma plana válida, así que no hay falso positivo posible.
   Quedan afuera los pares mínimos, que sólo se deciden leyendo.
2. Ninguna ficha de más de 60 palabras queda con menos de 2 acentos por cada
   100. Es el complemento de la primera: atrapa una ficha nueva escrita entera
   en plano aunque no use ninguna palabra de la lista.
3. La eñe no se pierde donde cambia la palabra (`ano`, `dano`, `tamano`,
   `rebanos`, `dueno`).
4. Ningún id de `cultivos` lleva acento, que es el reverso exacto de las otras
   tres.

No mira `cultivos` como texto, ni el binomio latino de `especies`, ni
`fuentes[].label`, que nombra publicaciones y organismos como se llaman.

## Lo que queda pendiente

**`lib/practicasHistoricas.ts` tiene 35 palabras planas en títulos de
publicaciones** —«procesos de formacion y transformacion del paisaje en las
tierras bajas del Uruguay»—. Un título es una cita y se escribe como se
publicó, así que corregirlo exige **mirar cada publicación**, no deducir la
tilde. No se tocó.

Los topónimos malienses del delta del Níger siguen con su grafía actual
(`Djenne`, `Segou`, `Lere`, `Niafounke`, `Ke-Macina`), que son transcripciones
del francés y no errores de ortografía castellana. Sí se corrigió **Tombuctú**,
que es castellanización asentada. Es una decisión abierta: si se adoptan las
grafías francesas con acento, va en un movimiento propio.

## Compuerta

`tsc` terreno 0 · `tsc` web 0 · lint terreno 0 errores (122 warnings
preexistentes) · **4.387 tests en terreno** (186 archivos) · 257 en web ·
`next build` 0 en las dos apps · CRLF 0 en los cuatro archivos · ningún test
ajeno tocado, porque ninguno anclaba en una palabra acentuable.

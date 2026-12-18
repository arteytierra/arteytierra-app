# Las cuatro salinas que cierran el bioma 9 — ECO_ID 69, 70, 72 y 73

Fecha: 18/12/2026. Pedido: «dale a las cuatro que faltan del bioma 9».

Con estas cuatro fichas quedan cubiertas las ocho ecorregiones
**afrotropicales** del bioma 9. **No son todas las del bioma**, y conviene
dejarlo escrito porque este lote lo afirmó mal primero: RESOLVE tiene 25
ecorregiones en el bioma 9 —ocho afrotropicales, una indomalaya, ocho
neotropicales y ocho paleárticas— y cinco siguen sin ficha, todas paleárticas y
todas del este de Asia: 741 Amur meadow steppe, 742 Bohai Sea saline meadow, 743
Nenjiang River grassland, 746 Suiphun-Khanka meadows y 748 Yellow Sea saline
meadow. Las cuatro anteriores (76, 75, 71, 74) entraron el 17 y el 18 de
diciembre y comparten una ley; estas cuatro no la heredan, y el lote salió de
esa diferencia.

## La diferencia de fondo

Las cuatro inundables anteriores comparten que la superficie inundada es función
de la crecida de un río que nace fuera del polígono: el Zambeze para dos, el
Fouta Djalon de Guinea para el delta interior del Níger, el lago Victoria para
el Sudd. De ahí salía la recta de Scholte, que predice forraje a partir de la
profundidad de la crecida.

En un endorreico el agua que entra no se va aguas abajo: se evapora, y deja la
sal arriba. No hay crecida que medir ni salida que regular, así que ninguna de
estas cuatro cita a Scholte ni puede. La limitante es la costra.

## Lo medido

### Reparto de parches y ajuste contra lo declarado

| ECO_ID | Nombre | Parches | km² medidos | Declarado (ha) | Diferencia |
|---|---|---|---|---|---|
| 69 | East African halophytics | 14 | 3.774 | 380.000 | 0,68 % |
| 70 | Etosha Pan halophytics | 39 (+147 km² de hoyos) | 7.675 | 773.000 | 0,71 % |
| 72 | Lake Chad flooded savanna | 2 | 32.091 | 3.218.000 | 0,28 % |
| 73 | Makgadikgadi halophytics | 1 | 17.650 | 1.768.000 | **0,17 %** |

El 73 es la medición más ajustada de todo el catálogo africano —supera al 0,23 %
del delta interior del Níger— y el único del reino con un solo parche, sin un
solo hoyo y con el centro geométrico adentro. Es el caso más limpio que se midió.

El 69 es el más fragmentado: el mayor parche se lleva el 28,8 % y hacen falta
seis para pasar la mitad. Y es el único donde los ocho centros de parche
consultados cayeron todos adentro, al revés del 71, donde el centro del único
parche caía afuera. La diferencia es la forma: catorce lagos compactos en vez de
una cinta larga y curva. Medido con la caja que contiene a cada parche, el mayor
del 69 llena el 30 % de la suya y los demás entre el 42 y el 62 %.

### RESOLVE: 42 coordenadas, cero errores del servicio

Van 150 consultas seguidas sin un solo error de tasa desde que `resolve-punto.py`
hace el backoff.

- **69**: los 8 centros de parche dan 69. Amboseli devuelve 51 y el lago Jipe 57,
  los dos matorrales de acacia-commiphora. Cero huecos.
- **70**: Etosha centro, los parches de 146 y 141 km², el de 16 km² en 17,07 E y
  Okaukuejo dan 70. **Namutoni, en el borde este, devuelve 34** (mopane
  angoleño), igual que el control del Cuvelai al norte. Okaukuejo se puso como
  control esperando que quedara afuera y está adentro. El borde este está entre
  16,80 (adentro) y 16,93 (afuera).
- **72**: el centro del lago y Baga Kawa dan 72. **Bol da 53**, N'Djamena 53 y
  **el yaéré de Waza también 53**, aunque la fuente lo cuente como propio.
  Hadejia-Nguru da 62. **El parche sur da 72.**
- **73**: centro, Sua Pan, Boteti en Rakops, lago Xau, Ntwetwe sur y Ntwetwe
  centro dan 73. El delta del Nata, Nxai Pan y Gweta dan 65 (mopane zambeziano);
  el borde oeste en 24,5 E da **97**, la sabana xérica del Kalahari, que ya
  tiene ficha.

### El 5,9 % del lago Chad que no está en el lago

El ECO_ID 72 tiene dos parches. El menor mide 1.900 km² —el 5,9 %— y está a unos
**680 km al suroeste** del centro del parche del lago, en una mancha compacta de
64 por 50 km entre 8,18 y 8,77 E y 11,11 y 11,56 N, que llena el 59 % de su caja.
RESOLVE confirma que es 72.

Difiere del lago en todo lo que se midió:

| | Lago (centro) | Parche sur |
|---|---|---|
| Altura | 280 m | 558 m |
| Lluvia anual | 438,4 mm | 726,0 mm |
| Meses < 25 mm | 8 | 5 |
| Suelo dominante | Arenosoles 19 % | Acrisoles 25 % |
| Banda de uso | árido | húmedo |

Las dos áreas protegidas que One Earth nombra además del Parque Nacional de la
Cuenca del Chad —la Reserva de Caza de Falgore y la Reserva Forestal de Rurum—
están por esa zona y no en la orilla. Es el patrón del pinar de Toba otra vez, y
la ficha lo dice en el resumen.

**Nota de método, porque costó**: los primeros cuatro cortes alrededor de ese
parche dieron los cuatro 62, lo que parecía describir una cinta fluvial angosta.
No era así: los cuatro habían caído justo afuera de la caja del parche. La
geometría ya estaba bajada y la caja se calcula sin pedirle nada al servicio;
haberla mirado primero habría ahorrado la tanda. De ahí salió `cajas.py`.

### Física

| | 69 | 70 | 72 | 73 |
|---|---|---|---|---|
| Altura | 602–1.027 m | 1.088–1.177 m | 280–558 m | **904–916 m** |
| Lluvia medida | 571,2–1.275,2 mm | 379,3–425,7 mm | 426,2–726,0 mm | 411,5–459,0 mm |
| Lluvia declarada | ~600 mm | ~430 mm | 320 mm | 450–500 mm |
| Concentración | 62–87 % nov-abr | **95,8–97 % nov-abr** | **99,6 % may-oct** | 93,4–95 % nov-abr |
| Meses < 25 mm | 4 (0 en el parche sur) | 6–7 | 8 | 6–7 |
| Mínima medida | 7,2 °C | **−0,68 °C** | 5,5 °C | 1,4 °C |

El 73 es la planicie más plana que midió este catálogo: **doce metros de
desnivel entre cinco puntos repartidos en 357 km de ancho**. Eso es lo que
sostiene su `huerta −35`: sin salida de drenaje no hay lavado de perfil posible,
y lavar un suelo salino necesita una salida.

El 69 tiene el rango de lluvia más ancho del bloque y el dato incómodo del lote:
la fuente declara unos 600 mm y la medición da 571,2 en Magadi y 599,7 en
Natron, que encajan, pero 775,8 en Burunge, 845,7 en Manyara, 926,0 en Eyasi y
1.275,2 en el parche sur, que además no tiene un solo mes seco. **Dos de seis
puntos quedan dentro de lo declarado.** Por eso lo que cierra la huerta ahí no
es el agua sino el sodio.

### Suelos: el nombre dice sal y la medición la encuentra en uno

| ECO_ID | Dominante medido | Sal |
|---|---|---|
| 69 | mosaico, máximo 16 % | Solonchaks 11 % en Magadi, Solonetz 8 % en Burunge |
| 70 | **Calcisoles 27–54 %** | ninguna, en cuatro puntos |
| 72 | Arenosoles 19 % (orilla), Acrisoles 25 % (sur) | ninguna |
| 73 | **Solonchaks 31 % y 29 %** | sí, dominante |

Tres de las cuatro ecorregiones se llaman «halophytics» y sólo el Makgadikgadi
lo confirma en el suelo medido. Etosha —que el nombre llama halofítica— devuelve
Calcisoles hasta el 54 %, que son suelos de acumulación de carbonato, y ni un
solo Solonchak. El nombre describe la vegetación, no el sustrato.

**Y donde no hay suelo, el servicio no devuelve suelo.** En el centro del pan de
Etosha, en el centro del lago Chad y en dos de los seis puntos del 69, SoilGrids
contestó con la lista de clases y sin una sola probabilidad: clase dominante
nula. No es un error del servicio ni un hueco del dataset: es la respuesta
correcta sobre una lámina de agua o una costra de sal. Lo que haría daño es
rellenarlo con el promedio del borde, y por eso las fichas dicen cuántos puntos
quedaron sin clasificar.

## Lo que decide cada ficha

Composición sobre el bioma 9 (`reserva +20`, `huerta −20`, `pasturas +5`, sin
forestal):

| | reserva | huerta | pasturas | forestal |
|---|---|---|---|---|
| 69 halófitas de África oriental | 25 | **−30** | **0** | −20 |
| 70 Etosha | **30** | −25 | **−15** | −30 |
| 72 lago Chad | **20** | **−10** | **+15** | **+5** |
| 73 Makgadikgadi | **30** | **−35** | +10 | −35 |

Las cuatro huertas son cuatro números distintos saliendo del mismo heredado, lo
que dice que el modificador se calculó por sitio. Y las cuatro agregan el
forestal que el bioma no declara.

Tres cosas que vale la pena anotar:

**El cero explícito de pasturas del 69.** Corrige el +5 del bioma, que vale para
un bajo que escurre y no para un lago cáustico cerrado: el animal no bebe agua
de pH 9 a 10. `componerAptitud` pregunta por el objeto y no por el delta, así que
el cero se respeta; si alguien lo cambiara por un `if (propio.delta)` el cero
caería al +5 heredado y la app recomendaría pastoreo sobre un lago sódico. Es el
riesgo que más silenciosamente se rompe del lote y tiene test propio.

**El veinte del lago Chad que no cambia el número.** Es el primer modificador del
catálogo que repite el delta del bioma y se declara igual porque cambia la razón,
que es lo que el usuario lee. El bioma pone 20 diciendo que el valor está en el
pulso de inundación; acá el pulso ya se perdió casi entero —la fuente declara una
caída del 95 % del volumen entre 1963 y 2008 y una superficie que pasó de 25.000
km² en los sesenta a una décima parte hacia mediados de los ochenta, con
recuperación parcial a 12.700 km² de promedio mensual en la seca de 1989 a
2017—, así que el mismo 20 dice ahora que lo que queda por conservar es de lo que
dependen más de 30 millones de personas.

**Los dos treinta opuestos.** Etosha y el Makgadikgadi llegan los dos al techo de
reserva desde situaciones invertidas: 99 % de objetivo con protección 10 sobre 10
contra 94 % con protección 2 sobre 10, la brecha más ancha del catálogo. Uno
constata y el otro reclama. Que el mismo número salga de los dos extremos es el
recordatorio de qué mide el campo: la aptitud del predio para el uso, no la
urgencia del trámite.

## Cultivos: una lleva lista y tres no, con dos motivos distintos

El lago Chad es la única de las cuatro con agricultura documentada —más de 30
millones de personas dependen de sus recursos y la fuente registra el riego con
pequeñas bombas a nafta— y lleva `['sorgo', 'mijo', 'caupi', 'mani']`. El maní
entra por el parche sur, que está en la zona de Kano.

Las otras tres van declaradas en `lib/sinCultivos.ts`:

- **69 y 70**: `no_corresponde`, el mismo motivo que los chotts y el Rann de
  Kutch.
- **73**: `otro_uso`, uso `pastoril extensivo`, porque la fuente documenta los
  pastizales salinos del entorno de los pans, las cercas de cordón veterinario
  que los separan y el sobrepastoreo del lago Xau y el Boteti.

El motivo no se deduce de la aptitud, y este lote es la prueba: las tres tienen
huerta de −25 para abajo y no comparten motivo.

**El chott ya había escrito la diferencia.** La entrada de `chotts_sebkhas` dice,
desde antes de este bloque, que «la costra del chott no es pastizal inundable: es
sal». Estas tres son pastizales inundables del bioma 9 que son sal. La frase
separaba dos biomas y lo que separa en realidad son dos sustratos que el bioma 9
mete en la misma bolsa: su propio campo de suelos dice «a veces salinos o
sódicos» y no cuantifica ese «a veces». Acá se cuantificó: una de cuatro.

## Los flamencos atan tres de las cuatro

One Earth declara que el flamenco menor se mueve entre los lagos sódicos de
África oriental y los pans de Etosha y Makgadikgadi. Son tres fichas de este
mismo lote, en cuatro países que no se tocan, y la población es una sola: 1,5 a
2,5 millones en el Natron —el 75 % mundial de la especie— y hasta 1,1 millones
registrados en Etosha en años de inundación. Ninguna de las tres puede conservar
su parte sin las otras dos, y eso no sale de ningún modelo: sale de la página de
las tres. Las tres fichas lo declaran y hay test que lo exige.

Dato de catálogo: el emoji del flamenco ya estaba tomado por una ficha de
América, así que ninguna de las tres pudo llevarlo.

## El duodécimo choque con prodForrajera, y es de otro tipo

Los once anteriores fueron por magnitud: el motor daba un número y la fuente
otro. Éste es por **indiferencia**. Tres de las cuatro caen en el mismo escalón
de la escalera —`prodForrajera` devuelve 1.500 kg MS/ha/año para Etosha (379
mm), el lago Chad (438 mm) y el Makgadikgadi (411 mm)—, así que un pan de sal de
Botswana, un pan calcáreo de Namibia y la orilla de un lago saheliano reciben el
mismo kilaje porque llueve parecido. La escalera mira la lluvia y nada más.

Las tres fichas, en cambio, dan tres recomendaciones de pastoreo distintas: −15,
+15 y +10. Esa es exactamente la información que el motor no tiene.

**El motor no se toca desde una ficha.** Queda fijado en el test y anotado acá.

## Las aserciones-aviso sonaron por tercera vez en tres días

Las dos que dejaron los lotes del 75 y del 71+74 se cumplieron al día siguiente,
otra vez:

- `fichaPastizalInundable.test.ts` tenía el bucle `[69, 70, 72, 73]` esperando
  `toBeNull()`, con el motivo escrito: son halofíticos o semisalinos y no
  heredan la ley de Scholte. Se cumplió y **el pronóstico resultó correcto**:
  ninguna de las cuatro cita a Scholte. Lo que no estaba previsto es que de los
  tres que se llaman halofíticos la medición encontrara la sal en uno solo.
- `fichasDeltaNigerYSudd.test.ts` decía «el bioma 9 queda en cuatro de ocho» y
  «el techo de reserva lo tiene una sola ficha». Eran una a la mañana y son tres
  a la tarde.
- `fichaSabanaInundableCostera.test.ts` daba el 73 por pendiente.

Las cuatro se reescribieron para que afirmen la verdad nueva y sigan vigilando
otra cosa, en vez de borrarse. La del 76 ahora vigila que no aparezca un noveno
ECO_ID en el bioma; la del techo de reserva, que los tres que llegan a 30 lo
hagan por caminos que no se parecen.

## La duplicación que el chip tenía anotada, y que este lote hizo fallar

`cultivos.test.ts` mantenía su propia copia de la lista de fichas sin cultivos,
un Set literal con unos noventa ids escritos a mano, mientras
`lib/sinCultivos.ts` ya exporta `SIN_CULTIVOS`. El chip estaba abierto desde
antes. Este lote la hizo fallar exactamente como estaba previsto: tres fichas
nuevas entraron declaradas en el módulo y el test no se enteró, así que exigió
cultivos donde la declaración dice que no corresponde.

Ahora el Set se deriva de la fuente única. Lo que la copia aportaba no se pierde:
el segundo test del bloque recorre las declaradas y exige que ninguna tenga
lista, así que curar una ficha sigue obligando a una decisión a mano, y el lugar
donde se decide es `lib/sinCultivos.ts`, que es donde corresponde.

## El error que este lote se hizo a sí mismo

Las cuatro fichas, el mapeo, el test nuevo y dos tests reescritos salieron
diciendo **«el bioma 9 queda completo»**, en seis lugares a la vez. Es falso: lo
que cierran son las ocho afrotropicales, y el bioma tiene 25 ecorregiones.

Lo encontró el medidor de cobertura, que se corre al final de cada lote por
costumbre y que **cuenta por bioma y no por reino**: imprimió «5 sin ficha» en
Flooded Grasslands & Savannas cuando el texto recién escrito decía que no faltaba
ninguna. Seis textos escritos a mano no lo vieron porque los seis razonaban
dentro del reino, que es el marco en el que se venía trabajando hace nueve lotes.

La corrección mejoró el dato en vez de sólo arreglarlo: ahora las fichas y el
test dicen cuántas hay en el bioma, cuántas faltan y dónde están. Y el test fija
los cinco ECO_ID, así que el próximo que las haga va a romper esta aserción, que
es como corresponde.

La lección es de método y no de contenido: **una cuenta redonda escrita en varios
lugares a la vez no se verifica releyéndola, se verifica con un contador que no
comparta el marco de quien la escribió.**

## Un defecto propio que encontré de paso y no arreglé

**Las cuatro fichas del bloque anterior quedaron sin acentos en el texto que sale
impreso.** El 76, el 75, el 71 y el 74 dicen «kilometros», «medicion»,
«habitat», «antilope», mientras las ocho fichas viejas del mismo archivo dicen
«hectáreas» y «bioregión». La regla ASCII de los mensajes de commit se filtró al
texto de pantalla, que es otra cosa y sí lleva acentos.

Medido: el archivo tiene 3.014 vocales acentuadas, 2.779 en las fichas anteriores
al 76 y 215 desde el 76, casi todas en comentarios. Las pocas que sobrevivieron
en los campos son las que no se podían escribir de otra forma, como «pezuña» y
«Espadaña».

Las cuatro de este lote están escritas con acentos completos. **Las cuatro
anteriores no se tocaron**: corregirlas es reescribir texto publicado en cuatro
fichas y agranda un diff que ya es grande, así que va como paso siguiente
propuesto y no como cambio silencioso. No cambia ninguna cifra ni ninguna
afirmación: sólo ortografía.

## Un método que falló del lado peligroso, y cómo se arregló

Para elegir emoji busqué los candidatos con `git grep` del escape `\u{...}`.
Dieron todos «libre» y cuatro de ellos estaban usados: **los emojis del catálogo
están escritos en dos formas**, unos como carácter literal (`'🦓'`) y otros como
escape (`'\u{1F4A6}'`), y el grep sólo veía una. El flamenco estaba en América,
la cebra en África, el pez en Indomalaya y el salero —que es el emoji correcto
para estas cuatro— en los chotts de Medio Oriente.

Es un filtro por forma donde hacía falta uno por valor, y falla del lado que
parece seguro: contesta «libre» cuando está ocupado. El inventario bueno
normaliza las dos formas a code point y dio 107 emojis en uso. De ahí salieron
los cuatro definitivos, todos verificados contra ese inventario: fuentes
termales para el 69 (las surgencias de 36 a 40 °C), crustáceo para el 70 (lo que
la fuente dice que domina el pan), nutria para el 72 (las dos especies que
nombra) y agua no potable para el 73.

## Lo que no se pudo

- **Ninguna fuente primaria.** Las cuatro fichas se apoyan en las cuatro páginas
  de One Earth más lo medido. One Earth cita trabajos que darían las cifras que
  faltan —Turner et al. 2013 sobre la estacionalidad del ántrax en Etosha,
  Policelli et al. 2018 sobre la superficie de agua del lago Chad, el
  Makgadikgadi Framework Management Plan de 2010, Kadigi et al. 2014 sobre la
  minería de carbonato de sodio en el Natron— y **ninguno se leyó**. Lo que entró
  en las fichas es lo que One Earth afirma, atribuido a One Earth. Es el lote con
  la base documental más delgada de los dos bloques del bioma 9: los cuatro
  anteriores tenían a Scholte, a Lamberts y a PROTA leídos enteros.
- **Ninguna carga ganadera medida.** El `pasturas +15` del Chad y el `+10` del
  Makgadikgadi describen que el sistema pastoril existe y está documentado, no
  cuánto animal entra. Ningún corte publicado para estas cuatro ecorregiones, y
  la razón del Makgadikgadi lo dice de frente.
- **Las temperaturas no se pudieron cotejar.** One Earth dice que en los lagos
  sódicos las máximas pasan «frequently above 40 °C» y que Etosha va de bajo cero
  a más de 45. NASA POWER devuelve máximas mensuales medias de 33,8 a 39,3 y de
  41,3 a 41,5. No se contradicen —la fuente habla del extremo absoluto y la
  medición de la media mensual de la máxima diaria— pero tampoco se confirman. La
  mínima sí se cotejó y coincide.
- **El yaéré de Waza queda afuera del polígono** aunque la fuente lo cuente como
  propio, igual que Bol y N'Djamena. No se resolvió si RESOLVE lo pone en otra
  capa; devuelve 53, la sabana de acacia saheliana.

## Pendientes que deja

- Los saberes de los cuatro sitios: los maasai del Natron y el Magadi, los
  ovambo del Cuvelai, los kanuri y buduma del Chad, los bakalanga y basarwa del
  Makgadikgadi. Nombrados en ningún lado todavía: las cuatro fichas tienen
  `saberes: []`.
- La controversia del carbonato de sodio en el Natron: Tanzania descartó la
  planta en 2018 y la fuente no dice si el proyecto está cerrado.
- El ECO_ID 28, bosques costeros del Swahili austral, que sigue siendo el vecino
  medido de casi todo el borde del 75 y no tiene ficha.
- **La corrección ortográfica de las cuatro fichas del bloque anterior.**

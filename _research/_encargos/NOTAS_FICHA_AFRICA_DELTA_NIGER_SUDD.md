# Fichas del delta interior del Níger (71) y del Sudd (74)

Lote del 18/12/2026. Cierra el grupo de cuatro ecorregiones del bioma 9 que
tienen fuente cerrada, y con eso el bioma pasa a 4 de 8 en el catálogo.

Encargo literal: «segui con 71 y 74», en respuesta a la pregunta de con cuál
seguir. Los dos se propusieron juntos porque son los dos sitios de la recta de
Scholte que la ficha del 76 ya citaba: entraban con la ley de la crecida puesta
y con dos fichas hermanas de precedente.

---

## 1. Qué se midió, y las dos sorpresas de identidad

### El reparto de parches

| ECO_ID | Parches | km² medidos | Declarado (One Earth) | Diferencia |
|---|---|---|---|---|
| 71 | **1** | 46.023 | 4.613.000 ha = 46.130 km² | **0,23 %** |
| 74 | 3 (188.828 + 8 + <1) | 188.837 | 18.933.000 ha = 189.330 km² | **0,26 %** |

Las dos son monolíticas, al revés de las dos anteriores del bioma (85 parches el
76, 3 el 75). El 71 es **la primera ficha del catálogo africano con un solo
parche**, y el 74 tiene el 99,995 % de su superficie en uno.

### Sorpresa 1: el centro del único parche del 71 cae afuera

`resolve-area-por-parche.py 71` da el centro en −3,518 E / 15,521 N, y ese punto
devuelve **53, Sahelian Acacia savanna**. No es un error del servicio: el delta
es largo, curvo y agujereado por lagos y dunas, así que el promedio de sus
vértices no está adentro de él.

Ya había aparecido en el 76 (un centro de parche cayó en el 42) y en el 74 de
este mismo lote (el parche de 8 km² devuelve 43). **Con tres casos, el reparo
deja de ser anecdótico: el centro de un parche no es un punto del parche, y
cualquier muestreo que arranque por ahí tiene que verificar antes.**

### Sorpresa 2: el polígono del Sudd no incluye la salida del sistema

De los quince puntos del 74, diez devuelven 74. Los cinco de afuera son
informativos:

- **lago No** (9,50 / 30,50) → 53. Es donde el Bahr el Jebel se junta con el
  Bahr el Ghazal: el nudo hidrológico del sistema.
- **confluencia del Sobat** (9,37 / 31,55) → 53
- **Malakal** (9,53 / 31,66) → 53. Es la estación donde se mide la salida.
- **Kosti** (13,16 / 32,66) → 53, control del norte, esperado
- **el parche de 8 km²** (8,224 / 34,427) → 43

Es el mismo patrón del 75, donde el polígono de una ecorregión llamada costera
no llegaba al mar: **el polígono cubre el pantano y no cubre por dónde sale el
agua.** Consecuencia práctica igual a la de allá: un predio en Malakal no recibe
esta ficha.

Y al revés: **Juba (4,85 / 31,58) se puso como control del extremo sur y resultó
estar adentro.** El polígono llega mucho más al sur de lo previsto. Juba es
además el punto más alto (509 m, por encima del rango declarado de 380-450) y el
más lluvioso (936,7 mm, dos meses secos), así que la ficha cubre terreno que no
es llanura de inundación.

### Identidad: 29 puntos, cero errores del servicio

Van **108 coordenadas seguidas** sin un solo fallo desde que
`resolve-punto.py` distingue el error del servicio de un vacío verdadero.

| | 71 | 74 |
|---|---|---|
| puntos adentro | 6 de 14 | 10 de 15 |
| vecinos medidos | 53 (N y O), 62 (S) | 53 (N), 43 (E) |
| huecos sin ecorregión | 0 | 0 |

El 71 no tiene huecos: sus catorce puntos caen todos en alguna ecorregión. Es el
primero del bloque donde el borde es un borde y no un vacío.

### Física

| | 71 (6 puntos) | 74 (10 puntos) |
|---|---|---|
| altura SRTM | **259 a 277 m** | **397 a 509 m** |
| lluvia POWER | **334,7 a 660,1 mm** | **783,4 a 936,7 mm** |
| % may-sep | 94,9 a 96,1 | 64,2 a 84,4 |
| meses < 25 mm | 7 u 8 | 2 a 6 |
| temp. media | ~28,5 °C | ~29 °C |
| máxima absoluta | 45,4 °C | 46,7 °C |
| suelo dominante | **mosaico, ≤21 %** | **Vertisoles, hasta 31 %** |

Dieciocho metros de desnivel en 46.000 km² en el 71, coherente con la frase de
One Earth de que el río baja ocho metros en todo su recorrido por el delta.

**El rango de lluvia publicado del 71 contiene a todos los puntos medidos.** One
Earth declara «750 mm to 250 mm» y la medición da 334,7 a 660,1: es la primera
fuente del bloque que no erra por ningún lado. En el 74, en cambio, los 600 mm
que la fuente atribuye al norte no aparecen en ningún punto de adentro, porque
los puntos que los tendrían están fuera del polígono.

**El suelo se parte en dos patrones opuestos.** El 71 repite el mosaico del 75
—Luvisoles 18, Lixisoles 18, Arenosoles 17-21, Vertisoles 15, Gleysoles 14,
ninguno dominante— y el 74 tiene un ganador claro: Vertisoles dominantes en 5 de
10 puntos, con 31 % en los pantanos de Machar y 29 % en el Bahr el Ghazal. Esa
arcilla expansiva es la explicación física de dos cosas que las fuentes
describen sin nombrarla: que el agua se quede meses en superficie en vez de
infiltrar, y que el suelo sea intransitable en húmedo y se agriete en seco.

---

## 2. Las fuentes

### Leídas enteras

- **One Earth 71** — bioregión **AT23** (Sahel Acacia Savannas), objetivo 51 %,
  protección 10/10, un solo país. Superficie inundada de **3.900 km² en seca a
  30.000 en crecida**, factor 7,7. Ramsar 2004 «Delta intérieur du Niger» de
  **41.195 km²**, que reemplazó a tres sitios de 1.620 km² de 1987. Dos millones
  de personas. Más de un millón de aves, con >500.000 cercetas carretonas y hasta
  200.000 patos rabudos. Hipopótamos **reducidos a 40-60 individuos**. Erratas:
  «bourgeou» por bourgou, «Okavanga» por Okavango, «at rise of extinction» por
  risk.

  **La frase del lote:** «The local rainfall over the delta varies from 750 mm to
  250 mm, **but has a negligible impact on the flooding**». Es la tesis que las
  tres fichas anteriores del bioma tuvieron que deducir, acá declarada por la
  fuente. El agua cae sobre el Fouta Djalon, en Guinea, de mayo a septiembre, y
  la onda llega al delta en octubre.

- **One Earth 74** — bioregión **AT20** (West Sudanian Savanna), objetivo **27 %**
  (el más bajo de las cuatro del bioma), protección 8/10. ~600 km de largo,
  380-450 m. Fauna: >400 especies de ave y **>2,5 millones de individuos al año**,
  >90 de mamífero, **picozapato ~6.400 (la mayor población mundial)**, **kob de
  orejas blancas 758.000** y **tiang 155.000** en los censos de 2007 —contra un
  millón y medio millón respectivamente en el pasado—, **lechwe del Nilo endémico
  30.000-40.000**. Ramsar 57.000 km², Shambe 620, Ez Zeraf 8.000, Fanyikang 480.
  Errata: «Echinochloa pyramidals».

  Y el cambio que va en dirección contraria a la del delta del Zambeze: «Since
  1961, inflow to the Sudd has increased substantially, presumably due to
  increased rainfall around Lake Victoria».

- **Lamberts 2009** (64 págs., tesis de maestría de Twente, bajada y leída) —
  reconstruye el balance mensual del Sudd de 1961 a 2000 con el modelo de
  Sutcliffe y Parks (1987). **El pantano creció «by almost 300 % from 15 Gm2 to
  around 60 Gm2»** entre 1961 y 1964, bajó a ~42.000 y después a 35.000 hasta
  1978, volvió a subir entre 1979 y 1981, y hasta 2000 fluctuó alrededor de
  **30.000 km²**: el doble del punto de partida, nunca el cuádruple.

  Escenarios del canal de Jonglei: **16-26 % del pantano permanente, 13-22 % del
  estacional, 15-25 % del total**; para dejar 4,8 Gm³/año aguas abajo hace falta
  un caudal de **18 Mm³/día**.

  Sobre el *toich*: lo produce la inundación estacional y sostiene los rebaños
  «from about January until April»; el pantano permanente es «less economically
  valuable» aunque sea refugio de fauna; y «there is no alternative to the
  toichs in a grazing economy without recourse to irrigated grassland».

  **La frase que resume el contrato de este bioma entero**, escrita y no
  deducida: «the natural production of river-flooded grasses being **a function
  of the annual fluctuation in river discharge** and thus of the annual variation
  in area flooded».

- **PROTA / Brink 2006** (versión Pl@ntUse del 26/08/2015) — la ficha del
  bourgou, *Echinochloa stagnina*. Se citó por tres cosas:

  1. **La biomasa CON su base de medición**, que es justo lo que omiten las cinco
     fuentes que la citan de segunda mano: «In the central Niger delta the
     biomass accumulated in the flooding season can be as high as 15-30(-40) t
     dry matter per ha». Es biomasa **acumulada durante la crecida**, no
     cosechable ni de fin de temporada, y PROTA no convierte una en otra.
     Nutrición en floración media (Níger): proteína cruda 11,3 %, fibra 32,5 %,
     y 10 % de sacarosa en la médula del tallo.
  2. **El colapso de la superficie**: de unas **250.000 ha hace un siglo a
     8.000-10.000 hacia 1970**, reemplazadas sobre todo por arrozales y después
     erosionadas por menor lluvia, menor nivel del río, sobrecosecha y
     sobrepastoreo. Queda el 3,2-4 %. «Will be difficult to reverse».
  3. **La receta de replantación**, que es lo que convierte la ficha en algo
     accionable: plantines o esquejes enraizados a **10.000-16.000 plantas/ha**;
     la semilla guardada bajo agua a 20 °C germina casi al 100 % y seca entra en
     6-7 meses de dormancia; la planta llega a 2,5 m erguida y 10 m flotando,
     tolera 4 m de agua y acompaña un ascenso de 4 cm/día.

### No se pudieron leer

- **El PDF del IUCN Wetlands Programme** sobre el delta
  (`portals.iucn.org/library/.../WTL-005.pdf`): **excede los 10 MB** del lector y
  es un fallo permanente para esa URL. Traería la biomasa de fin de temporada
  comparada con el pastizal saheliano circundante (una búsqueda la cita en ~25
  t/ha y «5-10 veces»), la superficie de bourgoutières perdida alrededor del lago
  Débo (más de 30.000 ha desde los 60 según esa misma cita), la cantidad de
  cabezas que entran en seca, y las reglas de acceso al pastoreo, incluido qué es
  un *harima*. **Ninguna de esas cifras entró en la ficha.**
- **Los rangos de biomasa de bourgou de FAO/Boudet (6-17 t/ha), CIRAD (6-20) e
  IUCN (~25)**: se conocen por citas de buscador, no por lectura directa, y
  **ninguno entró en la ficha**. La ficha nombra sólo el de PROTA, que es el
  único leído en su fuente y el único que declara su base de medición.
- **Mefit-Babtie 1983**, la fuente del Sudd en la recta de Scholte: citada de
  segunda mano.

---

## 3. Las dos fichas

### 71 · `sahel_delta_interior_niger` · 💦 · `#4A7C7E`

| uso | bioma | ficha | movimiento |
|---|---|---|---|
| reserva | +20 | **+25** | sube |
| pasturas | +5 | **+20** | sube (el más alto del bioma) |
| huerta | −20 | **−10** | **afloja** |
| forestal | — | **−10** | agrega |

- **reserva +25**: Ramsar que cubre el 89 % de la ecorregión, objetivo 51 %,
  protección 10/10, más de un millón de aves y dos de las mayores colonias de
  cría de garzas de África. No llega a 30 porque **acá conservar no puede querer
  decir vaciar**: dos millones de personas viven del delta, y la amenaza
  principal —las represas aguas arriba— no está adentro de ningún predio.
- **pasturas +20**: el bourgou es la mejor pastura de África occidental y está
  medida. Pero el número describe **lo que el sitio puede dar, no lo que hay**:
  queda el 3-4 % de la superficie histórica. Por eso la razón trae la receta de
  replantación y las dos cosas que hay que averiguar antes: de quién es el acceso
  al pastoreo (lo fijan reglas comunitarias, no el título) y si el arroz ya ocupó
  la cota.
- **huerta −10**: afloja, al revés que el 75. La crecida satura, pero la bajante
  deja una llanura húmeda y fértil con siete u ocho meses secos por delante, y la
  agricultura de recesión es una práctica establecida.
- **forestal −10**: número chico y deliberado. Acá el árbol **sí** es del sistema
  (el acacial inundado de *Acacia kirkii*, con las colonias de garzas adentro),
  así que no se parece al Sudd. Es negativo porque lo que falta para que ese
  bosque vuelva no es plantarlo sino que vuelva la inundación que lo regenera.

### 74 · `sudd_pastizal_inundable` · 🦢 · `#1E8A5F`

| uso | bioma | ficha | movimiento |
|---|---|---|---|
| reserva | +20 | **+25** | sube |
| pasturas | +5 | **+15** | sube |
| huerta | −20 | **−25** | endurece |
| forestal | — | **−30** | agrega (el más duro del bioma) |

- **reserva +25**: por **la brecha más ancha del reino entre lo que un sitio vale
  y lo que tiene declarado** — objetivo del 27 %, el más bajo de las cuatro
  fichas del bioma y menos de la mitad del 70 de la costera, contra la fauna más
  grande del catálogo. No llega a 30 porque el riesgo principal no se mide en
  hectáreas convertidas sino en una obra modelada y no ejecutada.
- **pasturas +15**: cinco puntos por debajo del Níger. A favor, que el toich no
  tiene reemplazo. En contra, tres cosas medidas: la ventana es corta y fija
  (enero a abril), buena parte de la superficie es pantano permanente que la
  propia fuente llama de menor valor económico, y el recurso es el blanco directo
  de la obra (13-22 % del pantano estacional, que **es** el toich).
- **huerta −25**: el mismo número que la costera **por un mecanismo distinto** —
  allá sal, acá arcilla expansiva medida (Vertisoles hasta 31 %).
- **forestal −30**: el más duro de las cuatro. No por la inundación, sino por
  dónde está la parte plantable: **donde el árbol prosperaría es la franja del
  toich**, el único pastizal del que depende la ganadería de más de un millón de
  personas. Plantar en la parte plantable es ocupar el recurso escaso con lo que
  sobra.

### Lo que el par enseña

**Tres de los cuatro modificadores del Níger y del Sudd van en direcciones
distintas entre sí**, y los dos salen del mismo bioma. Dos fichas pueden
compartir un número sin compartir el argumento: ya pasó con el `forestal −20`
del 75 y el 76, y vuelve a pasar acá dos veces (los dos `reserva +25`, y el
`huerta −25` del Sudd contra el de la costera). Por eso el test compara **las
razones** y no sólo los deltas.

---

## 4. El choque con `prodForrajera`: el primero que falla por abajo

Con estos dos van **once choques documentados**, y el del 71 es de una clase
nueva.

| punto | lluvia | `prodForrajera` | lo que mide la fuente |
|---|---|---|---|
| Niafounké (71) | 334,7 mm | **1.500 kg/ha** | |
| Djenné (71) | 660,1 mm | **3.000 kg/ha** | bourgou: **15.000-30.000 kg MS/ha** acumulados en la crecida |
| Bahr el Zeraf (74) | 783,4 mm | 5.000 kg/ha | |
| Juba (74) | 936,7 mm | 7.000 kg/ha | |

**El techo entero de la escalera —7.000 kg/ha— está por debajo del piso de lo
que la fuente mide en el delta.** Los ocho choques anteriores eran por valor
(sobreestimaba) y el noveno, el del 76, era por variable (la lluvia no gobierna).
Éste es el primero **por abajo**, y por un factor de 4 a 20.

Importa no leerlo como una corrección pendiente de la escalera: son **bases de
medición distintas** —biomasa acumulada en la crecida contra forraje anual— y la
ficha lo dice explícitamente en vez de convertir una en otra. Lo que el choque
demuestra es lo de siempre, con el caso más extremo hasta ahora: **un motor cuya
única entrada es la lluvia local no puede describir un sistema cuya agua viene
de otra cuenca.** Acá la fuente misma lo escribe: el impacto de la lluvia local
sobre la inundación es despreciable.

El Sudd aporta el matiz contrario y útil: ahí un estudio de 2024 sostiene que el
canal tendría efecto hidrológico despreciable **porque la lluvia directa domina
el balance del humedal**, mientras Lamberts modela una pérdida del 15 al 25 %
del pantano. **La controversia está viva y la ficha no la cierra**: cita los
números de Lamberts, que son los que están medidos sobre cuarenta años, y no
afirma cuál de las dos lecturas gana.

`prodForrajera` **no se toca desde una ficha.**

---

## 5. Otras cuentas

- `bandaUso`: **el 71 es el primer polígono del bloque que se parte en dos
  bandas** (Niafounké 334,7 → árido 0,40; Djenné 660,1 → húmedo 0,50), con el
  corte de 635 mm pasando por adentro. El 74 cae entero en húmedo, como el 75.
- El pantano del Sudd: 60.000 / 15.000 = **4**, y 30.000 / 15.000 = **2**. La
  fuente dice «casi 300 %» porque el 60.000 es aproximado.
- Las bourgoutières: 10.000 / 250.000 = **4,0 %**; 8.000 / 250.000 = **3,2 %**.
- El caudal del canal: 18 Mm³/día × 365 = **6,57 Gm³/año**, contra los 4,8 Gm³
  que llegan aguas abajo. La tesis no desglosa la diferencia y la ficha no la
  afirma.

---

## 6. Compuerta y publicación

| | |
|---|---|
| test nuevo | `fichasDeltaNigerYSudd.test.ts`, **21 casos** |
| tests ajenos tocados | 6 archivos, **12 cambios** (2 sustantivos) |
| vitest terreno | **184 archivos, 4.365 passed** |
| vitest web | 22 archivos, **257 passed** |
| typecheck | 0 y 0 |
| lint terreno | 0 (122 warnings preexistentes) |
| build terreno / web | 0 y 0 |
| CRLF | **0 en los 9 archivos** |
| cobertura | Afrotropic **22/116**, total **518/846** |

### Los dos cambios sustantivos, y por qué importan

Las dos aserciones-aviso que el lote anterior había dejado plantadas **sonaron
el mismo día que se cumplieron**:

- `fichaPastizalInundable.test.ts` decía «quedan seis del bioma 9» con un bucle
  sobre `[69, 70, 71, 72, 73, 74]`, y anotaba que dos de ellos eran sitios de la
  recta de Scholte que entrarían con la ley puesta. Ahora afirma que entraron, y
  el bucle quedó en `[69, 70, 72, 73]` con el motivo escrito: **los cuatro que
  quedan son halofíticos o semisalinos, así que ninguno hereda la ley de
  Scholte** — ahí la limitante es la sal y no la profundidad de la crecida.
- `fichaSabanaInundableCostera.test.ts` decía «deja señalado el vecino del bioma
  9 que sigue sin ficha». Ahora dice que los dos que señaló ya tienen la suya.

Es la segunda vez en dos días que una aserción de ese tipo cumple su función.
**No se borran al resolverse: se reescriben para que afirmen la verdad nueva y
sigan vigilando.**

### Un desfasaje arrastrado que apareció de paso

`fichasSaberes.test.ts` tenía el título diciendo «22 de 330» y la aserción
diciendo `toBe(331)`: el número está escrito en dos lugares del mismo archivo y
en el lote del 75 se corrigió uno solo. Quedaron los dos en 333 y el comentario
lo deja anotado. Es la cuarta vez que **el mismo número escrito en dos lugares
se corrige en uno y sigue mal en el otro**.

### Una aserción mal pensada, encontrada por el propio test

La primera corrida del test nuevo falló en un caso: yo había escrito
`expect(razon(SUDD, 'huerta')).not.toContain('sal')` para verificar que el
mecanismo del Sudd no fuera la sal. Pero la razón **nombra** la sal, porque
empieza diciendo que no es la sal. **Un filtro por palabra donde hacía falta uno
por mecanismo, y falla del lado que parece seguro.** Quedó reemplazado por tres
aserciones que verifican que cada ficha declare su propio mecanismo y que el
Sudd marque el contraste explícito, con el porqué escrito en el comentario.

### Deploy

Commit, push a `main` y verificación en los dos dominios: ver el final de esta
sesión.

---

## 7. Lo que queda abierto

- **El PDF del IUCN** (>10 MB): el acceso al pastoreo del delta, el *harima*, las
  cabezas que entran en seca y la biomasa de fin de temporada comparada con el
  Sahel circundante.
- **Mefit-Babtie 1983** y **Hiernaux y Diarra 1984a**: las dos fuentes primarias
  de los dos sitios en la recta de Scholte, citadas de segunda mano.
- **La controversia del canal de Jonglei**: Lamberts 2009 (15-25 % del pantano)
  contra el estudio de 2024 que lo llama hidrológicamente despreciable. Resolverla
  requiere leer los dos enteros.
- **Los saberes**: los peul y bozo del delta y los dinka, nuer y shilluk del Sudd
  están nombrados en las fuentes y en el cuerpo de las fichas, pero **nombrar un
  pueblo no es curar su saber**. Siguen con `saberes: []`, como los lozi del 76.
- **Los cuatro que faltan del bioma 9**: 69 (halófitas de África oriental), 70
  (Etosha), 72 (lago Chad), 73 (Makgadikgadi). Todos afrotropicales y todos
  halofíticos o semisalinos: **es un subgrupo distinto**, donde la limitante es la
  sal y no la crecida, así que no heredan nada de estas cuatro fichas.
- **El 28**, bosques costeros del Swahili austral: el vecino medido de casi todo
  el borde del 75, todavía sin ficha.
- **El hueco costero del 75 y el hueco de salida del 74**: si RESOLVE pone esas
  zonas en otra capa, convendría averiguar si se pueden resolver a una ficha en
  vez de caer al bioma global.

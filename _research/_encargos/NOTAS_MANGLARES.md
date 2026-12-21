# Los seis manglares que cierran el bioma 14 — 18/12/2026

Las seis fichas se escribieron el 18/12/2026 (commit del lote). Con ellas el
bioma 14 queda completo en el mundo: **19 ecorregiones, 19 fichas**, ninguna
cayendo al bioma global. Es el primer bioma que este catálogo cierra entero.

| ECO_ID | Ficha | Países | Reino |
|---|---|---|---|
| 111 | `manglares_africa_central` | GH→AO | Afrotropic |
| 112 | `manglares_africa_oriental` | SO→MZ | Afrotropic |
| 113 | `manglares_guineanos` | SN→CI | Afrotropic |
| 114 | `manglares_madagascar` | MG | Afrotropic |
| 116 | `manglares_africa_austral` | ZA, MZ | Afrotropic |
| 217 | `manglares_nueva_guinea` | ID, PG | Australasia |

## Por qué se eligió este bioma

El medidor daba doce biomas con faltantes. Manglares tenía seis, cerraba el
bioma entero, movía los dos reinos peor cubiertos (Afrotropic 26→31,
Australasia 2→3) y toca de lleno lo que acequia calcula: costa, sal, agua
salobre. La alternativa era coníferas tropicales, con **una sola** ficha
faltante (325 Bermuda), que no es «varias a la vez» — queda como el próximo
bioma que se cierra con una ficha.

## Áreas medidas por parche

| ECO_ID | medido km² | declarado | dif | parches | el mayor |
|---|---|---|---|---|---|
| 111 | 30.932 | 30.990 | 0,19 % | 42 | 19.455 (62,9 %) = delta del Níger |
| 112 | 2.115 | 2.210 | **4,3 %** | **1.853** | 134 (6,3 %) |
| 113 | 23.504 | 23.570 | 0,28 % | 30 | 6.530 (27,8 %) |
| 114 | 5.186 | 5.220 | 0,65 % | 13 | 1.341 (25,9 %) |
| 116 | 977 | 1.000 | **2,3 %** | 6 | 261 (26,7 %) |
| 217 | 26.675 | 26.880 | 0,76 % | 143 | 4.978 (18,7 %) |

**Hallazgo de método.** Los manglares son franjas costeras y cierran peor que
cualquier bioma medido hasta ahora. El patrón es claro: el error relativo crece
con la fragmentación (112, con 1.853 parches, es el récord absoluto del
catálogo y el que peor cierra) y con la pequeñez (116, con 977 km², cierra en
2,3 % aunque tiene sólo 6 parches). Los pastizales paleárticos del lote
anterior cerraban en 0,02-0,36 % con 1-2 parches. El 112 es además el único
donde el medidor avisó que **los hoyos descuentan 22 km²**: sin restarlos daría
2.137.

## RESOLVE: 11 de 36 puntos candidatos cayeron afuera (31 %)

Contra el 8 % del lote paleártico. En una franja intermareal de 300 m de ancho
el centro geométrico está en el agua. **Para un manglar el centroide no es un
punto de muestreo válido**, y por eso las seis fichas se escribieron sólo con
puntos verificados uno por uno.

Dos de esos «afuera» no son errores sino el borde del sistema, y dicen lo
mismo en lados opuestos del planeta:

- **111, delta del Níger (el parche mayor, 62,9 %) → 22**, Niger Delta swamp
  forests, bioma 1.
- **217, Merauke → 154**, Southern New Guinea freshwater swamp forests, bioma 1.

Río arriba de un manglar hay bosque pantanoso de agua dulce, y el polígono del
manglar termina donde termina la cuña salina.

Los otros dos con ECO_ID ajeno:

- **113, delta del río Senegal → 53**, sabana de acacias saheliana. Esto
  **corrige a la fuente**: One Earth publica un rango de lluvia de «95 mm en el
  delta del río Senegal a 9.000 en Sierra Leona», y el extremo seco de ese rango
  viene de un punto que no es de la ecorregión. Medido adentro, el más seco es
  el Saloum con 669 mm.
- **112, Lamu → 25**, Northern Swahili coastal forests, bioma 1. Mismo patrón:
  el manglar linda con bosque costero.

Fuera de todo polígono: Douala y el estuario camerunés (dos intentos), Mida
Creek, el parche 3 de Madagascar, Mngazana, y tres de Nueva Guinea (Bintuni,
Purari, Sepik) antes de encontrar cinco centros válidos.

## Física: 24 puntos, cero errores de servicio

| ECO_ID | altura m | lluvia mm | media °C | régimen | meses secos |
|---|---|---|---|---|---|
| 111 | 1–23 | 907–2.316 | 25,8–26,9 | **opuesto adentro** | 2–4 |
| 112 | 6–22 | 664–1.361 | 26,8–27,4 | **opuesto adentro** | 4 |
| 113 | 0–23 | 669–2.009 | 25,5–27,2 | may-oct 91–99,2 % | 4–7 |
| 114 | 5–40 | 799–1.520 | 26,3–26,9 | nov-abr 92,5–95,5 % | 5–6 |
| 116 | 17–**109** | 681–891 | **21,3–23,7** | nov-abr 65–79 % | 0–3 |
| 217 | 0–27 | **1.603–4.246** | 25,9–27,4 | sin estación seca | **0** |

- **Tres de los seis tienen dos regímenes opuestos adentro del mismo polígono.**
  En el 111, Keta llueve el 71,6 % entre mayo y octubre y Angola el 81 % entre
  noviembre y abril; en el 112, Somalia y el Rufiji hacen lo mismo. Cruzan el
  ecuador: pedirle una estación de lluvia a esas fichas es pedirles algo que no
  tienen.
- **El 113 tiene el régimen más concentrado de todo el catálogo**: 99,2 % de la
  lluvia en may-oct en Bijagós, con siete meses bajo 25 mm.
- **El 116 es el más frío por lejos** (21,3–23,7 contra 25,5–27,4 en los otros
  cinco), que es exactamente lo que la fuente explica con la corriente de
  Agulhas: los manglares llegan 20 grados más al sur en la costa este que en la
  oeste. East London, a 109 m y 21,3 °C, es el límite austral del manglar
  africano y el punto más alto de los 24: el polígono incluye la ladera.
- **El 217 no tiene estación seca en ninguno de sus seis puntos.**

### Suelos: tres hallazgos

1. **Turba en Nueva Guinea.** Cinco de los seis puntos del 217 devuelven
   Histosoles dominantes (36, 32, 19, 19, 18 %) y el sexto los tiene en 11.
   **La fuente no habla de suelos.** Eso cambia cuál es el riesgo de una obra:
   en los africanos drenar mata el bosque, acá además oxida un depósito de
   carbono milenario y hunde la superficie, y la excavación sigue bajando años
   después. Coincide con la física: 1.603–4.246 mm sin mes seco es el régimen
   que acumula turba.
2. **Arena, no fango, en Madagascar y Sudáfrica.** Arenosoles dominan 3 de 4
   puntos en cada uno (22/22/17 % y 33/30/22 %). Para una obra cambia todo: una
   arena salina drena rápido y colapsa al excavar, un Gleysol aguanta la pared.
3. **Tres puntos sin clase** (Angola, norte de Mozambique, Saloum): el servicio
   devolvió cuatro clases sin probabilidad asociada, combinaciones que no
   describen una costa tropical (Criosoles, Albeluvisoles, Chernozems). Se
   declaran y no se rellenan.

El único Solonchak de los seis está en el norte de Guinea-Bissau, con 11 %.
Ninguno de los africanos devuelve Solonchak donde uno lo esperaría, y eso
necesita una advertencia y no una conclusión: los suelos tiónicos —los
sulfatados ácidos, que es lo que suele haber debajo de un manglar— son un
cualificador de la WRB y no un grupo de referencia, así que la capa que se
consulta no los puede nombrar. Que no aparezcan no significa que no estén.

## El techo de reserva no se tocó

Cuatro de las seis se escribieron con `reserva +35` y **las cuatro bajaron a
+30 antes de entrar.** Tres tests independientes del catálogo afirman que el
techo es 30, y ese techo es una decisión de escala de todo el catálogo porque
los deltas se suman en `componerAptitud`. Subirlo desde un lote de fichas lo
cambiaría para todos sin que nadie lo decida.

Lo que eso cuesta, dicho sin adornos: **Madagascar tiene nivel de protección 1
sobre 10 y perdió el 21 % de su manglar entre 1990 y 2010, y no puede decirlo
con un número más alto que el de un manglar bien protegido.** La urgencia va
escrita en la razón, que es el texto que llega a la pantalla.

Los manglares llegan al techo de forma distinta de las tres fichas que ya
estaban ahí: las tres subieron desde el +20 del bioma 9, mientras que el bioma
14 ya vale +30, así que los cinco africanos no subieron nada, nacieron en el
techo. Son ocho fichas en el techo y el test lo fija.

~~**Queda para Jonatan:** si el catálogo quiere distinguir «proteger» de
«proteger urgente», hace falta decidir un techo nuevo. No se decide desde una
ficha.~~ **Decidido el 21/12/2026: el techo se queda en +30 y no se agrega
«proteger urgente».** El delta modifica un puntaje de 0 a 100 y un +30 ya domina
cualquier relieve, así que esto es el tope de una escala de aptitud y no una
escala de urgencia; lo que un caso extremo tiene de más se dice en la `razon`,
que es el texto que llega a la pantalla. El porqué quedó escrito en el docblock
de `ModificadorAptitud` de `apps/terreno/lib/biomaTipos.ts`.

## Fuentes

Las seis páginas de One Earth, leídas (HTTP 200 las seis), más la física
medida: NASA POWER, OpenTopoData SRTM 30 m, SoilGrids WRB MostProbable ~250 m,
WRB 2022, RESOLVE 2017.

**No hay ninguna fuente primaria en este lote.** El borrador citaba ocho
trabajos secundarios (Feka y Ajonina sobre declive de manglar, Kadafa sobre el
petróleo del delta del Níger, Mangora sobre Tanzania, Benson sobre carbono
malgache, Naidoo sobre ecofisiología sudafricana, Traynor, Chevallier, Burgess
et al.) y **se sacaron todos antes de commitear porque no se leyeron**. Es
deuda anotada, no fuente citada.

### Las erratas de binomios de One Earth son sistemáticas

Conviene saberlo porque un nombre leído ahí no se puede usar como criterio sin
verificarlo: escribe «racemose» por *racemosa* al menos cuatro veces y en tres
géneros distintos (*Rhizophora*, *Laguncularia*, *Lumnitzera*), más
«R. harrisoniiII», «Avicennia germinanas», «Bruguiera gymmorrhiza»,
«Sonneratia abla», «Avicenniaeceae», «Lunmitzera», «Instia bijuga» (por
*Intsia*), «Macrophtalmus», «sesmarid crabs» y «four regional endemic general»
(por *genera*).

Las fichas corrigen lo evidente —la concordancia latina es gramática, no
taxonomía— pero **tres casos quedaron sin verificar y por eso no se afirman**:

1. ***Bruguiera gymnorrhiza* vs *gymnorhiza***: cuál grafía acepta POWO hoy.
2. ***Avicennia africana***: la fuente del 113 la nombra como si fuera distinta
   de *A. germinans* en la misma región. Si son la misma especie con dos
   nombres, no se pueden escribir como dos. **Por eso la ficha del 113 no la
   incluye en `especies` y lo dice en `vegetacion`.**
3. ***Rhizophora harrisonii***: si es especie aceptada o híbrido de *R. mangle*
   × *R. racemosa*, y cómo se escribe si lo es.

POWO (`powo.science.kew.org`) y World Flora Online devuelven **HTTP 403 a
cualquier consulta automática**, las dos, en las cuatro búsquedas que se
intentaron. Es un bloqueo del servidor y es permanente: hay que abrirlas en un
navegador. **Queda pendiente.**

## El hallazgo transversal: la misma palmera, plaga y nativa

*Nypa fruticans* es **introducida** en África occidental —la fuente la nombra
como tal en el 111 y el 113, y describe su invasión junto con el jacinto de
agua en el delta del Níger y Camerún— y en Nueva Guinea aparece **como parte
del sistema**, en las zonas de agua más dulce, sin que la fuente la llame
introducida. Las dos afirmaciones son compatibles y juntas cuentan la historia:
es nativa del Indo-Pacífico e introducida en el golfo de Guinea.

Las tres fichas dicen cuál de las dos les toca, y hay un test que lo fija,
porque el riesgo es concreto: alguien lee una ficha y aplica el criterio en la
otra punta del mundo. En Nueva Guinea la nipa además sirve leída al revés:
donde hay nipa, el agua es menos salada.

## Otras dos cosas que las fichas tienen que decir

- **El 114 no es manglar en más de la mitad de su polígono.** Mide 5.186 km² y
  la propia fuente cifra el remanente en 2.433 km² en 2005, con 21 % de pérdida
  entre 1990 y 2010. El polígono es la envolvente histórica.
- **El 116 zonifica por latitud y el 112 y el 113 por cota.** En el austral,
  cuanto más al sur menos especies, hasta quedar sólo *Avicennia marina*;
  *Bruguiera* aparece desde el Mbashe, *Rhizophora* desde Mngazana, y *Ceriops*
  y *Lumnitzera* recién en Kosi Bay. Son dos lecturas distintas de la palabra
  zonación y confundirlas hace buscar en el predio equivocado.

## Saberes

Los seis quedan con `saberes: []`. No se relevó conocimiento local de ninguno.
Una lista armada desde la página de la ecorregión diría que hay un saber donde
sólo hay una descripción de bosque.

## Qué quedó medido y no usado

- Las coordenadas de los 36 puntos candidatos y los 24 con física completa.
- El reparto de los 42 parches del 111 y los 143 del 217, que podría servir
  para decidir dónde vale la pena relevar.
- Que *Avicennia marina* es la única especie de mangle que llega al extremo
  austral: es el leñoso de manglar más tolerante al frío y eso no está usado en
  ningún motor.

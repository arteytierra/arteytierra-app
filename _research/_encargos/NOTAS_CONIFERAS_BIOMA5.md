# Relevamiento de las cuatro coníferas de Asia interior (bioma 5)

Medido y escrito el 21/12/2026. Las cuatro fichas viven en
`apps/terreno/lib/biomasRegionalesPalearticoAsia.ts` y los ECO_ID entraron en
`ecorregionesPalearticoAsia.ts`, cuya tabla pasó de 14 a 18.

El bioma 5 —bosque templado de coníferas— tiene 48 ecorregiones en RESOLVE y
catorce seguían sin ficha. **Las catorce son paleárticas y las catorce son
asiáticas**: lo neártico (24 ecorregiones) está cubierto por las tablas de
América y de Canadá, lo europeo por las de Europa, y las dos indomalayas del
Himalaya ya tenían ficha. Este lote tomó las cuatro de Asia interior —Altái
(690), Khangai (700), Sayán (707) y Tian Shan (709)— y quedan diez, listadas al
final.

## Superficie medida contra la declarada

El `%` es la diferencia entre lo que mide el polígono de RESOLVE y lo que
declara One Earth. Las cuatro cierran bien.

| ECO_ID | Nombre | Medido km² | Declarado km² | Dif. | Parches |
|---|---|---|---|---|---|
| 690 | Altai montane forest and forest steppe | 143.733 | 142.770 | 0,67 % | 8 (57,5 % / 24,8 % / …) |
| 700 | Khangai Mountains conifer forests | 2.892 | 2.900 | 0,28 % | 1 |
| 707 | Sayan montane conifer forests | 359.444 | 358.210 | 0,34 % | 3 (98,1 %) |
| 709 | Tian Shan montane conifer forests | 27.501 | 27.580 | 0,29 % | 19 (32,6 % el mayor) |

**El 707 es la ecorregión más grande del bioma 5 en el mundo, y está medido.**
Ordenadas por superficie en el dataset, las dos que le siguen son el 361,
Northern Rockies conifer forests, con 288.654 km² medidos, y el 693, Da
Hinggan-Dzhagdy, con 254.190. El 700, con 2.892 km², es la ficha más chica de la
tabla del Paleártico asiático.

Los hoyos importan en dos de las cuatro: descuentan 11.156 km² en el 690 y
37.355 en el 707, y en los dos casos el hoyo es la alta montaña que el bosque
rodea.

## El hallazgo de método: el centro del parche no está adentro

De los doce centros de parche que se midieron primero, **cuatro cayeron en otra
ecorregión**:

| Punto | Devuelve | Qué es |
|---|---|---|
| centro del parche ruso del 690 (84,323 E / 50,372 N) | 749 | Altai alpine meadow and tundra, bioma 10 |
| centro del parche 4 del 690 (91,459 E / 49,704 N) | 749 | ídem |
| centro del parche 2 del 709 (78,016 E / 42,813 N) | 740 | Tian Shan foothill arid steppe, bioma 8 |
| centro del parche 3 del 709 (88,573 E / 43,977 N) | 767 | Tian Shan montane steppe and meadows, bioma 10 |

No es azar: **en una ecorregión de piso altitudinal el parche es un anillo
alrededor de la alta montaña, y su centro geométrico cae en el hoyo.** Es el
mismo problema que el centroide del 712 (el volcán Klyuchevskaya) pero por otra
causa geométrica, y acá afecta al 33 % de los puntos en vez de a uno.

La solución quedó en código, en
`_research/fuentes-suelo-clima/global/punto-interior.py`: lee el geojson que
deja `resolve-area-por-parche.py`, reconstruye los parches —la orientación de
los exteriores la marca el anillo más grande, suponer positivo mide hoyos— y
para cada uno devuelve el punto de una grilla que maximiza la distancia al
contorno, descartando los hoyos. **Los ocho puntos interiores que eligió dieron
su propia ecorregión: 8 de 8.**

## Los puntos verificados contra RESOLVE

27 consultas en total, cero errores de servicio. Además de los centros de
arriba:

- **El lago Khoton, cabecera del río Khovd**, que la fuente nombra como el
  extremo mongol del alerce del Altái, devuelve 690. Adentro.
- **Sheregesh y Chadan**, las dos localidades cuyo clima publica la fuente del
  707, devuelven las dos 707. Adentro, y por eso sirven de calibración.
- **El centro de la reserva nacional de Tomur** (42,00 N / 80,50 E, BirdLife)
  devuelve 767, y **el de Aksu-Zhabagly** (42,3333 N / 70,5833 E) devuelve 730,
  Gissaro-Alai open woodlands, bioma 8. Las dos áreas protegidas más grandes
  que la fuente atribuye al Tian Shan caen, medidas, fuera del polígono.
- **El bosque de ladera sobre Almaty** (43,15 N / 76,95 E) devuelve 709, y
  veinte kilómetros al este (43,05 N / 77,30 E) ya devuelve 767.
- Un punto veinte kilómetros al norte del parche del Khangai (48,60 N /
  98,90 E) devuelve 737, Selenge-Orkhon forest steppe, bioma 8.

## Clima medido (NASA POWER, climatología 1991-2020)

Los puntos son los interiores verificados. GD5 = grados-día sobre base 5.

| Punto | Cota GLO-30 | T media | Lluvia | Meses <0 | Meses <25 mm | GD5 |
|---|---|---|---|---|---|---|
| 690 parche mongol (89,30 E / 48,36 N) | 2.587 m | −5,1 °C | 189 mm | 7 | 9 | 430 |
| 690 Altái ruso (85,06 E / 51,03 N) | 1.626 m | −1,2 °C | 481 mm | 6 | 4 | 861 |
| 690 parche 3 (91,46 E / 50,02 N) | 1.838 m | −2,9 °C | 252 mm | 7 | 9 | 696 |
| 700 Khangai (98,61 E / 48,41 N) | 2.463 m | −3,0 °C | 282 mm | 7 | 9 | 682 |
| 707 Sayán, parche grande (96,66 E / 51,77 N) | 1.789 m | −3,4 °C | 482 mm | 7 | 4 | 805 |
| 707 parche noroeste (95,87 E / 53,93 N) | 1.913 m | −4,1 °C | 952 mm | 7 | 0 | 672 |
| 707 parche este (101,59 E / 52,72 N) | 987 m | −1,7 °C | 631 mm | 7 | 5 | 895 |
| 709 Kyrgyz Ala-Too (73,35 E / 42,49 N) | 3.269 m | 0,7 °C | 312 mm | 5 | 6 | 751 |
| 709 Terskey (78,40 E / 42,49 N) | 1.758 m | 5,0 °C | 333 mm | 4 | 6 | 1.389 |
| 709 Bogda Shan (89,12 E / 43,95 N) | 911 m | 10,6 °C | 189 mm | 3 | 11 | 2.964 |
| 709 parche del Tomur (80,05 E / 42,72 N) | 1.919 m | −1,6 °C | 227 mm | 7 | 8 | 337 |
| Sheregesh (87,98 E / 52,92 N) | 623 m | 0,6 °C | 813 mm | 5 | 0 | 1.263 |
| Chadan (91,58 E / 51,28 N) | 819 m | 0,9 °C | 317 mm | 5 | 7 | 1.376 |

**La altura se midió con la cadena real de `lib/elevacion/`** —Copernicus GLO-30
por los COGs de AWS— y no con OpenTopoData, que es el error de método que el
lote del bioma 6 cometió y que se corrigió el 20/12/2026 (`ef13557`,
`720d709`). Las diecisiete cotas vinieron de GLO-30, ninguna de los respaldos.
Por eso las cuatro fichas citan GLO-30 y ninguna cita SRTM, y hay un test que lo
fija.

### Calibración contra lo que la fuente publica

- **Chadan**: la fuente declara 301 mm y mensuales de −25,6 a 18,4 °C. Medido:
  317 mm (5 % de diferencia) y −18,7 a 18,4. El máximo coincide exacto.
- **Sheregesh**: la fuente declara 509 mm y −17,2 a 18,4 °C. Medido: 813 mm
  (+60 %) y −16,8 a 17,8. **La temperatura coincide y la lluvia no.** En montaña
  una celda de medio grado promedia laderas de otra altura, y eso pega en la
  lluvia mucho antes que en la temperatura. Regla para el próximo lote: la
  temperatura de reanálisis en montaña se puede contrastar con una estación; la
  lluvia, no.
- **Khangai**: la fuente declara −5,8 °C de media, mensuales de −31,2 a 14,8 y
  224 mm. Medido −3,0 °C, −21,4 a 14,0 y 282 mm. Otra vez el máximo mensual
  coincide y el mínimo se queda diez grados corto.
- **Altái**: la fuente declara «unos −5 °C y menos de 500 mm» para los pisos
  forestados. El punto interior del parche mongol da −5,1 °C, y el del Altái
  ruso, −1,2. La cifra de la fuente describe la mitad seca.
- **709, parche del Tomur**: la celda de POWER se sitúa a 3.203 m y la cota real
  del punto es 1.919 m. 1.284 metros de diferencia: esos 337 GD5 describen una
  cresta, no un rodal, y la ficha lo dice.

## Suelo medido (SoilGrids WRB, clasificación por punto)

| Punto | Más probable | Resto del reparto |
|---|---|---|
| 690 parche mongol | Cryosols 26 % | Cambisols 15, Leptosols 13, Regosols 11 |
| 690 Altái ruso | Cambisols 23 % | Luvisols 21, Gleysols 12 |
| 700 Khangai | **Cryosols 57 %** | Cambisols 16, Podzols 6 |
| 707 parche grande | Cambisols 38 % | **Podzols 19**, Leptosols 9 |
| 707 parche noroeste | Cryosols 26 % | Leptosols 25, Cambisols 15 |
| 709 Kyrgyz Ala-Too | Cambisols 29 % | Luvisols 12, Chernozems 10 |
| 709 Terskey | Kastanozems 23 % | Cambisols 13, Chernozems 11 |
| 709 Bogda Shan | Calcisols y Cambisols empatados en 16 % | Solonetz 11 |
| 709 parche del Tomur | Chernozems 32 % | Kastanozems 23 |

El 57 % de Criosoles del Khangai es la probabilidad de permafrost más alta del
lote y es la explicación de por qué ese bosque está sólo en laderas de umbría:
con 282 mm al año, el hielo del suelo es lo que le guarda el agua al alerce. La
fuente mide la fragilidad por el otro lado: +1,73 °C en la temperatura de la
temporada de crecimiento en treinta años, con mortandad en los bordes.

## El bioma global miente acá, y por eso el lote vale

`resolve_bosque_coniferas_templado` está escrito sobre la costa del Pacífico:
«buena disponibilidad de humedad», «suelos ácidos con horizonte orgánico
grueso», «conservar la hojarasca es más importante acá que en casi cualquier
otro bioma», forestal +15 y huerta −12.

Medido en estas cuatro: de 189 a 482 mm en los puntos interiores, y primeros en
el reparto Criosoles, Kastanozems, Chernozems y Calcisoles. **El podzol que el
bioma supone aparece en un solo punto de los nueve**, el del Sayán. Las cuatro
pisan forestal —0, −10, +5 y −5— y tres de las cuatro bajan huerta. Sin ficha
regional, un usuario con predio en el Gobi-Altái recibía el texto de Cascadia.

## Lo que la fuente dice y la medición matiza

1. **El 7 sobre 10 del Tian Shan no cubre el bosque.** La fuente declara un
   nivel de protección de 7 y nombra tres áreas; de las dos más grandes, Tomur
   devuelve 767 y Aksu-Zhabagly, 730, medidas contra el polígono, y de Tomur la
   propia fuente dice que protege sobre todo roca y hielo. Es el patrón de
   Zhalong en el 743: la protección declarada está en otro lado.
2. **Aksu-Zhabagly: 131 km² declarados contra 1.319 reportados por Protected
   Planet** (WDPA 1671; BirdLife da 1.319,34 reportados y 1.218,43 por SIG).
   Parece un cero perdido, y es el mismo tipo de errata que el «minimum yearly
   average of 129.0 ºC» del 741.
3. **El nombre del 690 pesa del lado que no describe.** Se llama Altái y el
   57,5 % de su superficie está en el Altái mongol semiárido, con 189 mm; la
   taiga de picea que la fuente describe primero es el parche ruso, el 24,8 %.

## Decisiones de este lote

- **Las cuatro llevan `cultivos`**, por el mismo criterio que las nueve de la
  taiga: ponerlas en `SIN_CULTIVOS` afirmaría que ahí no se cultiva nada y es
  falso —hay cebada y papa en los valles del Altái y del Sayán—. El límite real
  se dice en la razón de huerta, negativa en tres de las cuatro.
- **El Tian Shan sube frutales a +5**, el único delta positivo de frutales del
  lote, y no sale de One Earth sino de la genética del manzano: Cornille et al.
  2012 (PLoS Genetics, DOI 10.1371/journal.pgen.1002703) sitúa la domesticación
  en los bosques del Tian Shan con un aporte posterior grande del manzano
  silvestre europeo, y Duan et al. 2017 (Nature Communications 8:249, DOI
  10.1038/s41467-017-00336-7) ubica el linaje en Kazajistán y deja afuera a la
  población de Xinjiang, que resultó un ecotipo antiguo aislado. Las dos citas
  están en la ficha.
- **Ninguna llega al techo de reserva de 30.** El Khangai sube sólo +15 porque
  su protección declarada es 10 sobre 10. (Las que llegan al techo son 31,
  recontadas el 21/12/2026 sobre el catálogo entero; los lotes anteriores venían
  contando subconjuntos.)
- **El 748 dejó de ser el único 10 del catálogo.** Decía serlo en dos lugares y
  el Khangai también lo es; se corrigió el texto y hay un test que vigila que la
  afirmación de unicidad no vuelva. Una afirmación de superlativo se vence sola
  cuando el catálogo crece.
- **Saberes vacíos en las cuatro.** No se relevó capa 2. La fuente del 707 dice
  que el Sayán oriental es el hogar de la forma más antigua de pastoreo de
  renos y no nombra ningún pueblo; nombrarlo habría requerido otra fuente.
- **Los árboles van sin binomio** salvo los que la fuente publica con binomio,
  igual que en el bioma 6.

## Las redes que este lote movió

- Tres contadores: 368 → 372 fichas regionales (en `ecorregiones.test.ts` y en
  `fichasSaberes.test.ts`) y 444 → 448 ECO_ID del resto del mundo.
- Test nuevo: `tests/unit/contexto/fichasConiferasBioma5.test.ts`, 12 casos, con
  la lista de las diez que faltan y una verificación de que las diez siguen sin
  ficha. Se probó al revés: repuesto el «único 10» y agregado SRTM a las fuentes
  del 690, fallan dos casos.

## Lo que queda abierto

- **Las diez del bioma 5 que faltan**, todas paleárticas: 693 Da Hinggan, 694
  montano afgano oriental, 696 Helanshan, 697 Hengduan, 698 Hokkaido, 699
  Honshu, 702 Himalaya nororiental, 704 garganta del Nujiang-Lancang, 705
  Qilian, 706 Qionglai-Minshan. Agrupan solas: cuatro del suroeste de China
  (697, 702, 704, 706, que son el hotspot del panda), dos japonesas (698, 699),
  dos secas del norte de China (696, 705), el Da Hinggan y Afganistán.
- **La lluvia de reanálisis en montaña.** Sheregesh salió +60 % contra la
  estación. Mientras no haya una fuente de estaciones, la lluvia de POWER en
  cordillera se publica como lo que es: el promedio de una celda de medio grado.
- **El clima del 709 no describe el bosque.** Sus parches bajan hasta el
  piedemonte árido —el punto del Bogda Shan está a 911 m y mide 189 mm con once
  meses secos— y la picea vive entre 1.500 y 2.700. Para decir el clima del
  rodal haría falta muestrear por banda de altura, no por punto interior.
- ~~**El techo de reserva**~~ **decidido el 21/12/2026.** Jonatan resolvió que
  el techo se queda en +30 y que no se agrega un nivel de «proteger urgente»:
  para esas fichas alcanza con «proteger». El porqué quedó escrito donde vive la
  escala, en el docblock de `ModificadorAptitud` de
  `apps/terreno/lib/biomaTipos.ts`: el delta modifica un puntaje de 0 a 100 y un +30 ya domina
  cualquier relieve, así que esto es el tope de una escala de aptitud y no una
  escala de urgencia; la urgencia se dice en la `razon`, que es el texto que
  llega a la pantalla. **De paso se recontó, porque las cuentas de los lotes
  anteriores iban por subconjunto y no por catálogo: las fichas en el techo son
  31** —29 regionales y dos biomas globales, el manglar y roca y hielo—, no doce
  ni dieciséis.

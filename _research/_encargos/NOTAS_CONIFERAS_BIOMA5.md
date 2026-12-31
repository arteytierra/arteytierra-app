# Relevamiento de las cuatro coníferas de Asia interior (bioma 5)

Medido y escrito el 21/12/2026. Las cuatro fichas viven en
`apps/terreno/lib/biomasRegionalesPalearticoAsia.ts` y los ECO_ID entraron en
`ecorregionesPalearticoAsia.ts`, cuya tabla pasó de 14 a 18.

El bioma 5 —bosque templado de coníferas— tiene 47 ecorregiones en RESOLVE y
catorce seguían sin ficha. **Las catorce son paleárticas y las catorce son
asiáticas**: lo neártico (24 ecorregiones) está cubierto por las tablas de
América y de Canadá, lo europeo por las de Europa, y las dos indomalayas del
Himalaya ya tenían ficha. Este lote tomó las cuatro de Asia interior —Altái
(690), Khangai (700), Sayán (707) y Tian Shan (709)—. Las otras diez entraron el
31/12/2026 y están en la segunda mitad de este archivo.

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
Hinggan-Dzhagdy, con 248.844 (acá decía 254.190, de la cuenta plana). El 700, con 2.892 km², es la ficha más chica de la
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

- ~~**Las diez del bioma 5 que faltan**~~ **cerrado el 31/12/2026**, ver abajo.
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

---

# Las diez que cierran el bioma, 30 y 31/12/2026

Con estas diez el bioma 5 queda **completo: 47 de 47**. (Arriba decía 48; el
índice de RESOLVE tiene 47, y ahora hay un test que los cuenta contra el
archivo en vez de contra un comentario.) La tabla de ECO_ID del Paleártico
asiático pasó de 18 a 28.

## Superficie y altura, medidas por píxel

La superficie se midió píxel por píxel sobre Copernicus GLO-30 en vez de con la
cuenta plana del polígono. En el 693, que llega a 53° de latitud, la cuenta
plana daba un 2,1 % de más (254.190 contra 248.844), y es el número que había
quedado escrito en la ficha del Sayán y en su prueba.

| ECO_ID | Ficha | Medido km² | Declarado km² | Parches |
|---|---|---|---|---|
| 693 | Gran Khingan | 248.844 | 248.880 | 4 (99,2 %) |
| 694 | Este afgano | 20.105 | 20.130 | 5 (53,8 / 33,7 / 9,8 …); 36,4 % en Pakistán |
| 696 | Helan | 24.748 | 24.740 | 1 |
| 697 | Hengduan | 99.640 | 99.640 | 1 |
| 698 | Hokkaido | 45.861 | 45.870 | 7 (91,7 %) |
| 699 | Honshu | 11.475 | 11.520 | 29; seis en Oshima, 15,7 % |
| 702 | Himalaya nororiental | 46.375 | 46.380 | 5 (81,6 / 12,4 / 5,5 …) |
| 704 | Nujiang-Lancang | 82.993 | 82.990 | 2 (97,9 %) |
| 705 | Qilian | 16.668 | 16.690 | 8; Gannan 53,7 %, Qilian 28,2 % |
| 706 | Qionglai-Minshan | 80.388 | 80.390 | 2 (98,1 %) |

Reparto de altura, en porcentaje de la superficie:

| ECO_ID | Franjas |
|---|---|
| 693 | <500 m: 35,7 · 500–1.000: 55,8 · >1.000: 8,5 |
| 694 | <2.100: 18,4 · 2.100–2.500: 37,0 · 2.500–3.300: 36,3 · >3.300: 8,3 |
| 696 | <1.200: 29,8 · 1.200–1.700: 60,8 · 1.700–2.000: 5,1 · >2.000: 4,4 |
| 697 | <2.800: 18,2 · 2.800–4.500: 66,6 · >4.500: 15,2 |
| 698 | <300: 46,2 · 300–600: 31,1 · 600–1.000: 16,9 · >1.000: 5,9 |
| 699 | <1.000: 58,9 · 1.000–1.500: 25,3 · >1.500: 15,8 · >2.500: 0,4 |
| 702 | <2.500: 7,5 · 2.500–4.200: 49,6 · >4.200: 42,9 |
| 704 | <2.000: 4,9 · 2.000–3.000: 22,2 · 3.000–4.000: 28,9 · >4.000: 44,0 |
| 705 | <2.400: 5,4 · 2.400–3.200: 41,0 · 3.200–3.300: 9,0 · >3.300: 44,6 |
| 706 | <2.500: 46,7 · 2.500–4.000: 41,7 · >4.000: 11,6 |

**El hallazgo del lote es ése: el nombre no dice qué hay adentro.** El bosque
del Helan es el 4,4 % de un polígono que es llanura regada del Hetao; la mitad
de «las coníferas de montaña de Hokkaido» está por debajo de los 300 metros.

## Lo que cae afuera, medido

| Lugar | Devuelve | Lo atribuye la fuente a |
|---|---|---|
| Arxan | 734 | 693 |
| Montes Dzhagdy (dos puntos) | 782 y 710 | 693, que los lleva en el nombre |
| Safed Koh / Parun / Kamdesh | 766 / 753 / 814 | 694 |
| Baima | 704 | 697 |
| Obihiro | 666 | 698 |
| Kamikochi, Norikura, Shirouma, Hakusan | 671 | 699 |
| Tawang / Namcha Barwa | 309 / 751 | 702 |
| Centro de la reserva Qilianshan, Pailugou | 763 | 705 |
| Jiuzhaigou, Huanglong, Wanglang | 765 | 706 |

Tres de las diez (697, 705 y 706) tienen un nivel de protección declarado que
se apoya, en parte, en un área que está en la ecorregión de al lado. Es el
patrón de Zhalong (743) y del Tomur (709).

## Clima medido (NASA POWER, climatología 1991-2020)

`cota/celda` es la altura del punto según GLO-30 y la de la celda de POWER.
Donde se separan mucho, la ficha publica las dos.

| Punto | Cota/celda m | Lluvia mm | Meses <25 mm | Meses <0 | T °C | GD5 |
|---|---|---|---|---|---|---|
| 693 interior | 1.086/759 | 571 | 5 | 7 | −3,5 | 1.201 |
| 693 Mohe | 437/570 | 548 | 5 | 7 | −3,1 | 1.344 |
| 693 Genhe | 721/940 | 512 | 5 | 7 | −3,2 | 1.181 |
| 693 Hanma | 909/938 | 568 | 5 | 7 | −3,7 | 1.120 |
| 693 Huzhong | 946/876 | 606 | 5 | 7 | −3,8 | 1.083 |
| 694 interior | 2.703/2.276 | 439 | 4 | 1 | 11,6 | 2.789 |
| 694 Pakistán | 2.625/2.085 | 186 | 10 | 0 | 14,2 | 3.483 |
| 694 norte | 4.056/2.422 | 448 | 3 | 2 | 9,9 | 2.381 |
| 696 interior | 2.981/1.445 | 169 | 9 | 4 | 8,5 | 2.573 |
| 696 Yinchuan | 1.112/1.353 | 202 | 8 | 3 | 9,5 | 2.739 |
| 697 interior | 3.392/3.254 | 786 | 4 | 1 | 7,6 | 1.475 |
| 697 Pudacuo | 3.632/3.552 | 716 | 4 | 3 | 5,8 | 1.107 |
| 698 Daisetsu | 931/872 | 1.063 | 0 | 6 | 1,9 | 1.184 |
| 698 Shikotsu | 704/279 | 1.266 | 0 | 4 | 6,1 | 1.790 |
| 698 Kushiro | 5/54 | 1.052 | 0 | 4 | 6,6 | 1.671 |
| 699 parche 1 | 611/875 | 1.435 | 0 | 3 | 9,1 | 2.349 |
| 699 Kusatsu | 1.352/784 | 1.816 | 0 | 4 | 8,9 | 2.255 |
| 699 Oshima | 636/112 | 1.276 | 0 | 3 | 8,8 | 2.108 |
| 702 interior | 4.706/4.090 | 810 | 5 | 5 | 2,5 | 451 |
| 702 parche 3 | 4.437/4.605 | 504 | 6 | 6 | −0,2 | 158 |
| 702 Medog | 1.073/3.290 | 718 | 5 | 2 | 6,6 | 1.213 |
| 704 interior | 3.835/3.310 | 775 | 3 | 3 | 6,7 | 1.256 |
| 704 Gaoligong | 2.595/1.980 | 1.033 | 4 | 0 | 15,1 | 3.697 |
| 704 Deqin | 3.533/3.880 | 654 | 4 | 5 | 3,8 | 744 |
| 705 Gannan | 3.593/3.441 | 564 | 5 | 5 | 1,5 | 602 |
| 705 Menyuan-Huzhu | 3.531/2.976 | 474 | 7 | 5 | 3,1 | 1.000 |
| 705 Sunan | — | 289 | 7 | 7 | −3,3 | 194 |
| 706 Daliang | 1.834/1.949 | 1.052 | 4 | 0 | 10,4 | 2.318 |
| 706 parche 2 | 2.934/3.301 | 645 | 5 | 5 | 3,4 | 805 |
| 706 Wenchuan | 1.323/2.348 | 843 | 4 | 3 | 7,2 | 1.586 |

## Suelo medido (SoilGrids WRB)

693 Criosoles 31 y 44 % · 694 Calcisoles 26 y 27, Cambisoles 38 en el norte ·
696 Cambisoles 22 en la cumbre, Fluvisoles 24 en la llanura, Calcisoles 30 en
los viñedos · 697 Luvisoles 49 y 30 · 698 Podzoles 39 y 37 · 699 Cambisoles 31
a 35, Podzoles 35 en Hachimantai · 702 sin dato en el interior, Cambisoles 18 y
27 en los valles · 704 Cambisoles 27, Luvisoles 35 y 41 · 705 Leptosoles 31 y
27, Chernozems 17 y 18 · 706 Luvisoles 39, 37 y 42, Cambisoles 37 en Wenchuan.

El podzol que el bioma global da por hecho aparece sólo en las dos japonesas.
Son también las únicas con forestal positivo (+10 y +5).

## Lo que se corrigió antes de publicar

Cada afirmación se cotejó con su página de origen. Una era **falsa**: el
borrador decía que el parque nacional de Nuristán «se propuso en 1981 y no se
creó», porque la fuente sólo cuenta la propuesta. Se nombró en 2020 (Pajhwok,
6/8/2024). Otras doce eran más de lo que la fuente dice y se ajustaron.

**No se escribió por no estar confirmado:** el umbral de 25° de Grain for Green,
la fracción de cultivo en pendiente del Nujiang, los frutales de Ziarat, la
superficie regada de Ningxia, las hectáreas salinas de Pingluo, los espesores de
capa activa del Gran Khingan y la superficie de humedales de Hanma.

## Las frases que se habían vencido

Al buscar superlativos para no repetir el error del «único 10», aparecieron unas
cuarenta afirmaciones viejas del tipo «el más alto de las nueve fichas del
reino» que ya eran falsas, y varias que se contradecían entre sí: el objetivo de
conservación más alto de África figuraba en 91, 94 y 99 %. Se sacaron todas, con
sus parecidas, de las tablas de África, Australasia, Indomalaya, Paleártico
asiático y Sudamérica. **No se tocó ningún dato: sólo la comparación.** Hay una
guardia, `fichasSinRanking.test.ts`: una ficha describe su lugar, y si compara,
compara con un vecino nombrado y con los dos números a la vista.

De ese barrido salió además un error de otra clase, en el 748 (mar Amarillo).
Está anotado en `NOTAS_PALEARTICAS_BIOMA9.md`.

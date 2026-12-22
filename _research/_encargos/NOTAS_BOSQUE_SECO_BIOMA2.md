# El bioma 2 cerrado — diez fichas de bosque seco tropical · 19/12/2026

RESOLVE tiene diez ecorregiones de bosque seco tropical y subtropical y ninguna
tenía ficha. Son las diez de este lote, y con ellas el bioma 2 queda completo en
el mundo: el cuarto, tras el 3 (coníferas tropicales), el 6 (boreal) y el 14
(manglares). El catálogo pasó de 543 a 553 de 846.

| ECO_ID | ficha | reino |
|---|---|---|
| 31 | `cabo_verde_bosque_seco` | Afrotropic |
| 32 | `madagascar_bosque_seco_caducifolio` | Afrotropic |
| 33 | `zambeziano_bosque_seco_siempreverde` | Afrotropic |
| 163 | `sondas_menores_caducifolio` | Australasia |
| 164 | `nueva_caledonia_bosque_seco` | Australasia |
| 165 | `sumba_caducifolio` | Australasia |
| 166 | `timor_wetar_caducifolio` | Australasia |
| 635 | `fiji_bosque_seco` | Oceania |
| 637 | `marianas_bosque_seco` | Oceania |
| 638 | `yap_bosque_seco` | Oceania |

Australasia pasó de 3 a 7 fichas sobre 83 y Oceanía de 6 a 9 sobre 24, que eran
los dos reinos peor cubiertos con cobertura real.

## 1. Las áreas: nueve cierran y una está 8,8 veces afuera

Tres cifras por ecorregión — medida por parche con `resolve-area-por-parche.py`,
el campo `Shape__Area` del propio FeatureServer de RESOLVE (en grados cuadrados,
convertidos con `grados² × 111,32² × cos(lat)`), y el `Ecoregion Size (1000 ha)`
que publica One Earth:

| ECO | medido km² | dataset km² | One Earth km² | vs dataset | vs One Earth |
|---|---|---|---|---|---|
| 31 | 4.543 | 4.573 | 4.570 | −0,7 % | −0,6 % |
| 32 | 152.359 | 152.627 | 152.410 | −0,2 % | **−0,03 %** |
| 33 | 31.713 | 31.697 | 31.770 | +0,05 % | −0,2 % |
| 163 | 39.442 | 39.548 | 39.530 | −0,3 % | −0,2 % |
| 164 | 4.407 | 4.435 | 4.430 | −0,6 % | −0,5 % |
| 165 | 10.761 | 10.788 | 10.790 | −0,25 % | −0,3 % |
| **166** | **33.528** | **33.591** | **296.020** | **−0,2 %** | **−88,7 %** |
| 635 | 6.905 | 6.933 | 6.930 | −0,4 % | −0,4 % |
| 637 | 1.031 | 1.027 | 1.040 | +0,4 % | −0,9 % |
| 638 | 101 | 102 | 100 | −1,0 % | +1,0 % |

Total del bioma: **284.790 km²**.

**La medición propia coincide con el dataset dentro del ±1 % en las diez**, así
que el script lee bien el polígono. Donde One Earth difiere, el número que no
cierra es el publicado.

**El 166 declara 29.602 miles de hectáreas, o sea 296.020 km², contra 33.528
medidos: 8,8 veces.** Es la segunda anomalía de superficie del catálogo tras el
ECO_ID 718 de la taiga, que iba 7,4 veces para el otro lado. No hay tercera
fuente accesible que arbitre y **no se explica**: que parezca un dígito de más
es una hipótesis que ni siquiera cierra (2.960 miles de ha darían 29.600 km², un
−12 % contra lo medido, cuando las otras nueve cierran dentro del 1 %). La regla
que dejó el 718 vale igual acá: **la cifra publicada no es una verificación.**

Un reparo más, menor y del 31: One Earth dice que la superficie terrestre del
archipiélago de Cabo Verde son 4.030 km² repartidos sobre 58.000 de océano,
mientras el polígono mide 4.543. Son unos 500 km² de diferencia y la app resuelve
por el polígono. Está dicho en la ficha sin explicar la causa.

## 2. Los puntos: 34 candidatos, 31 confirmados, y los tres rechazos enseñan

Validados con `resolve-punto.py`, que maneja el 429 que el servicio devuelve con
HTTP 200.

**Rechazo 1 — el centroide de un polígono con forma de banda cae en lo que la
banda rodea.** El parche que concentra el **90,5 %** del ECO_ID 164 tiene su
centro geométrico en (165,365 E / 21,432 S), y ese punto devuelve el **146, New
Caledonia rain forests, bioma 1**. El bosque seco de Nueva Caledonia es una
franja sobre la costa oeste y su centroide cae en la cadena central. Verificado
con un control explícito en la segunda tanda. Es el mismo mecanismo que el script
de áreas ya documenta para los hoyos del ECO_ID 423 en California, visto ahora
desde el lado de los puntos.

**Rechazo 2 — el centroide del parche mayor de las Sondas cae en el mar.** El
parche de 14.489 km² de Sumbawa tiene su centro en la bahía de Saleh, el golfo
que parte la isla al medio. Se reemplazó por tres puntos en tierra: Sumbawa
Besar, Dompu y Bima.

**Rechazo 3 — el Menabe no está en el bosque seco caducifolio de Madagascar.**
Kirindy (−20,07 / 44,66), la avenida de los baobabs (−20,25 / 44,42) y Morondava
costa (−20,28 / 44,30) devuelven los tres el **ECO_ID 100, Madagascar succulent
woodlands, bioma 13**. No es una rareza de RESOLVE: la propia ficha de One Earth
del 32 acota el bloque occidental «to Belo-sur-Tsiribihina and Maromandia in the
south», y Belo-sur-Tsiribihina está a −19,70, al **norte** de los tres. Es el
cuarto sitio emblemático del catálogo fuera de la ecorregión que lleva su fama,
tras Nonsuch Island (325), el yaéré de Waza (72) y el delta del Níger (111).

**Y un reparo de método que no es un rechazo: dos puntos de una isla chica pueden
ser una sola medición de clima.** Los dos de Sumba —centro y este, a medio grado
de distancia— devuelven valores mensuales **idénticos**, porque la celda de NASA
POWER es de 0,5° × 0,625° y los dos caen adentro. Las alturas sí difieren (295 y
639 m) porque vienen de SRTM a 30 m. En un archipiélago, antes de contar «dos
puntos» hay que verificar que sean dos celdas.

## 3. La física de los 31 puntos: cero errores de servicio

NASA POWER climatología 1991-2020, OpenTopoData SRTM 30 m, SoilGrids v2.0 WRB.
Tres puntos sin dato de suelo —Lombok, Rote y Yap— porque SoilGrids no tiene
píxel en islas chicas: **no se rellenaron** y las tres fichas lo dicen.

| ECO | lluvia mm | meses <60 | mes seco mm | T media | amplitud | suelo dominante |
|---|---|---|---|---|---|---|
| 31 | 241–342 | **11–12** | 3,6–6,6 | 23,1–24,3 | 4,8–5,0 | Leptosol 27-28 %, Regosol, Arenosol |
| 32 | 1.087–1.585 | 6–7 | 8,7–14,4 | 22,6–26,2 | 3,9–6,6 | Ferralsol 49 % (norte), Lixisol, Fluvisol |
| 33 | 889–1.034 | 7 | **0,0** | 22,3–22,5 | 8,9–10,1 | Ferralsol 28-36 % + Arenosol 16-18 % |
| 163 | 1.087–1.576 | **4–6** | 4,0–12,1 | 26,3–27,9 | 2,5–3,1 | Acrisol 20 %, Cambisol 26 % |
| 164 | 1.029–1.274 | **2–5** | 35,4–48,9 | 22,8–24,6 | 5,7–6,4 | Ferralsol 23-31 % |
| 165 | 1.037 | 6 | 6,8 | 26,4 | 3,5 | Ferralsol 26 % / Acrisol 19 % |
| 166 | 884–1.340 | 6–7 | 2,8–8,4 | 22,8–27,8 | 3,2–4,2 | Lixisol 23 %, Cambisol 23 % |
| 635 | 1.779–1.904 | **1** | 56,7–58,3 | 26,1 | 2,9–3,4 | Ferralsol 19-21 %, **Nitisol 14 %** |
| 637 | 1.110–1.484 | 4–6 | 24,6–36,9 | 27,6–28,0 | **1,5–3,0** | Acrisol 17-23 %, Cambisol (Pagán) |
| 638 | 2.578 | **0** | **122,1** | 28,1 | **0,9** | sin dato |

### El hallazgo central: tres de las diez no son bosque seco

Murphy y Lugo (1986, *Annual Review of Ecology and Systematics* 17:67-88) acotan
el bosque seco tropical entre **4 y 6 meses secos**. Por la física medida:

- **Cabo Verde (31) tiene once o doce meses por debajo de 60 mm y 241 a 342 mm
  al año.** Es desierto. Y la propia fuente lo dice sin decirlo: la vegetación
  original que describe es «savanna or steppe vegetation ... with an arid
  shrubland at higher altitudes», no bosque. Agrega además que el régimen no es
  una seca estacional sino una alternancia: «Some places have an annual rainfall
  around 1,200 mm, whereas others have basically no rainfall for years at a
  time», así que el promedio de treinta años no describe ningún año.
- **Yap (638) no tiene ningún mes por debajo de 100 mm**: 2.578 mm al año, el más
  seco con 122, amplitud térmica anual de **0,9 °C**. Es perhúmedo. La fuente
  habla de «a distinct dry season lasting from January through March» y no se la
  contradice: hay tres meses menos lluviosos, de 122 a 140 mm, y eso alcanza para
  que el fuego corra. Lo que no hay es déficit hídrico.
- **Fiji (635) tiene un solo mes por debajo de 60**, con 1.779 y 1.904 mm. Es
  seco respecto de la costa de barlovento de las mismas islas, no en absoluto.

Esto importa porque el bioma 2 reparte dos modificadores con razones escritas
sobre el arquetipo: `pasturas +10` «el pulso estacional favorece el pastoreo» y
`huerta −10` «sin riego o cosecha de agua, la huerta queda parada varios meses
del año». **En Cabo Verde no hay pulso estacional y en Yap no hay ningún mes
parado**: las dos frases son números plausibles y equivocados en los extremos del
bioma. El test del lote ata la física al número: las tres entradas fuera de rango
son exactamente las tres que más corrigen el −10 de huerta, y en las dos
direcciones (−25 en Cabo Verde, +5 en Fiji, +10 en Yap; las otras siete se mueven
10 puntos o menos).

### Lo demás que midieron los 31 puntos

- **Cero milímetros en el 33.** Junio y julio dan 0,0 mm en los tres puntos del
  bosque siempreverde zambeziano, con el 95 al 98 % de la lluvia en el semestre
  de octubre a abril. Un bosque siempreverde de dosel cerrado con cinco meses de
  lluvia nula: lo sostiene la arena Kalahari profunda, no el clima.
- **La helada que la fuente no declara, también en el 33.** One Earth publica
  mínimas de 7 a 8 °C; los tres puntos miden mínimas absolutas del mes más frío
  de **1,5, 3,5 y 3,7 °C**, entre cuatro y seis grados por debajo. A 1.150 m,
  sobre arena y en noches despejadas de la seca fresca, la helada de radiación es
  posible. No se afirma que hiele: se afirma que la fuente no alcanza para
  descartarlo, y la ficha pone `frutales −15` por eso.
- **El 32 valida una punta del rango publicado y desmiente el gradiente.** La
  fuente da mínimas medias de 8 a 21 °C y el punto del Bongolava mide 8,2, que es
  el extremo bajo exacto; las máximas medidas (39,8 y 41,5) superan el techo
  declarado de 33. Pero el gradiente de lluvia que describe —1.500 mm en el norte
  cayendo a 1.000 en el sur— **sale al revés**: el extremo norte mide 1.087 y el
  centro-oeste 1.568 y 1.585. Cuatro celdas de 0,5° no describen 152.000 km² y la
  discrepancia queda **anotada, no resuelta**.
- **El dato que más cambia una obra, y es de la fuente y no de la medición.**
  Moa, en las islas Leti (ECO_ID 166), recibe 1.329 mm «spread over just
  sixty-six days of the year». Son **veinte milímetros por día de lluvia**. Eso
  vuelve del revés la cuenta habitual del bioma: el problema no es sólo que falte
  agua siete meses, es que la que llega lo hace con una energía que se lleva el
  suelo si el suelo está desnudo, y en un paisaje de sabana quemada lo está justo
  al final de la seca.
- **Una afirmación de la fuente que se cita sin usar como número.** El 165 dice
  que «The wet season is believed to be contracted from six months to three
  months due to widespread forest loss». Va escrita en potencial y atribuida,
  porque la fuente no la publica como medición. Lo que sí se sigue de ella, y la
  ficha lo dice: **la serie de 1991-2020 que esta app consulta ya es la del
  paisaje deforestado**, así que no hay un promedio histórico más generoso al que
  volver.
- **El 164 es el menos estacional del bioma**: mes más seco de 35 a 49 mm y
  semestre húmedo de apenas 66 a 72 %. Lo seco de ese bosque no es la cantidad de
  lluvia sino la sombra orográfica y el suelo.
- **El 637 tiene la amplitud térmica más baja de este lote después de Yap** (1,5
  a 3,0 °C) repartida en siete grados de latitud y dos geologías: Guam de caliza
  alzada con 30 millones de años, y las islas del norte volcánicas activas. La
  restricción que manda ahí no es la lluvia: son los tifones, y la fuente ya
  describe qué estructura de bosque resulta de eso —denso, con lianas y pocos
  emergentes—.
- **La única nota buena de suelo del lote**: Nitisoles con 14 % de probabilidad
  en Vanua Levu (635), que son de los suelos más fértiles del trópico. Al lado
  hay Ferralsoles lavados con probabilidad parecida: es un mosaico y el número lo
  da la calicata, no el mapa.

## 4. Los deltas: ninguna de las diez deja en pie el +10 de pasturas

Recordar que **el delta regional PISA al del bioma, no se le suma**. Estos son
los valores que la app imprime.

| ECO | pasturas | huerta | reserva | forestal | frutales |
|---|---|---|---|---|---|
| 31 | −20 | −25 | 25 | −15 | −25 |
| 32 | −10 | −5 | **30** | −15 | — |
| 33 | −15 | −20 | **30** | −20 | −15 |
| 163 | **0** | −5 | 25 | −10 | — |
| 164 | −25 | −5 | **30** | −20 | — |
| 165 | −10 | −10 | 25 | −10 | — |
| 166 | −10 | −5 | 25 | −15 | — |
| 635 | −10 | **+5** | **30** | −15 | — |
| 637 | −20 | **0** | **30** | −10 | — |
| 638 | −15 | **+10** | **30** | −10 | — |

**Las diez dan vuelta o cancelan el +10 de pasturas del bioma**, y no por una
opinión sobre el pastoreo: en nueve de las diez la fuente nombra al pastoreo, a
la quema para pastura o a los herbívoros introducidos entre las causas
documentadas de la pérdida del bosque. El caso más duro es el 164, donde queda
«less than two percent» y la primera causa que la fuente enumera es el desmonte
para ganadería. El 163 **cancela** en vez de invertir (`delta: 0` con razón, que
el catálogo ya usa como afirmación explícita): ahí el pastoreo sobre sabana de
*Borassus* es real y lo que no se sostiene es el mecanismo del bioma, porque la
herramienta de renovación es el fuego.

**Seis llegan al techo de reserva de 30.** Van **dieciséis fichas** en el techo
en todo el catálogo. *(Corregido el 21/12/2026: ese recuento era de un
subconjunto. Medidas sobre el catálogo entero son 31.)* El techo sigue sin poder decir «proteger urgente», sólo
«proteger», y las seis de este lote lo muestran de nuevo: Yap tiene objetivo de
conservación 92 % y nivel de protección **0**, Fiji tiene 1 sobre 10 con el 36 %
de su flora exclusiva del bosque seco, y Nueva Caledonia conserva menos del 2 %
del ecosistema. Las tres dicen lo mismo con el mismo número. **Decisión de
Jonatan.**

## 5. Las redes del catálogo que este lote movió

Siete archivos de test fallaron y los siete tenían razón:

1. **`sinCultivos.ts` es una compuerta real que este lote no conocía**: toda
   ficha regional declara `cultivos` o declara por qué no, con motivo y detalle.
   Las diez entraron como `sin_curar` con una constante compartida. La distinción
   importa más acá que en otros lotes: en las diez hay agricultura real y la
   fuente la nombra entre las causas de la pérdida de bosque, así que la ausencia
   de lista **no dice que no se cultive, dice que no se relevó qué**. Van 66
   esperando.
2. **Dos tests afirman cuál es la primera ficha de su record** —el Pilbara en
   Australasia, el miombo húmedo en África— y es cierto: son las que abrieron
   cada bloque. Las diez nuevas se movieron al final en vez de tocar los tests.
3. Cuatro contadores subieron: 358 → 368 fichas regionales, 434 → 444 ECO_ID del
   resto del mundo, 22 → 25 fichas africanas, 3 → 10 de Australasia, 8 → 10
   africanas en el techo de reserva, 56 → 66 esperando cultivos.
4. **El guardia de acentos tenía razón una vez y le faltaba una categoría la
   otra.** «Peninsula» venía dentro de una cita en inglés más larga de lo que el
   argumento necesitaba y la cita se recortó al límite sur, que es lo que la
   ficha afirma. «Nino Konis Santana» es el nombre del parque nacional de Timor
   Oriental y se escribe así: un nombre propio es una cita. Se le agregó al
   guardia la categoría `NOMBRES_PROPIOS` con el criterio escrito, en vez de
   sacar «nino» de la lista de palabras peligrosas, porque «nino» por «niño» es
   real y ya apareció.

**Y una corrección de paso, que es la misma falla de la taiga escrita en un
comentario ajeno:** `fichasDeltaNigerYSudd.test.ts` afirmaba que subir el techo
«cambiaría la escala de todo el catálogo, porque los deltas se suman en
componerAptitud». No se suman: el regional **pisa** al del bioma, verificado
contra la función. Un criterio escrito mal en un comentario es el próximo error
de alguien, así que se corrigió ahí mismo.

## 6. Lo que queda abierto

- **La superficie del 166**, 8,8 veces por encima del polígono, sin explicar y
  sin tercera fuente. Igual que el 718.
- **El gradiente de lluvia del 32**, que la fuente describe cayendo de norte a
  sur y los cuatro puntos miden al revés. Cuatro celdas no son un relevamiento.
- **La helada del 33**: la fuente dice 7-8 °C de mínima y la medición da 1,5.
  Para resolverlo haría falta una estación de superficie, no una reanálisis.
- **Los cultivos de las diez**: hay agricultura y no se relevó la estadística de
  superficie sembrada. La fuente nombra caña de azúcar y pino en Fiji, arrozal en
  Madagascar y el árbol del pan nativo en las Marianas, pero eso no es una lista
  curada contra `lib/especies.ts`.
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
- **Los biomas que siguen con faltantes**: 78 bosque húmedo tropical, 40
  desiertos, 33 pastizal montano, 33 bosque templado mixto, 32 tundra, 31 sabana
  tropical, 19 pastizal templado, **14 conífera templada** (todas paleárticas, el
  más chico que queda), 13 mediterráneo (3 del Cabo + 10 australianas).
- **Reinos sin cubrir**: Palearctic 108/205, Afrotropic 34/116, Australasia 7/83,
  Oceania 9/24, Antarctica 0/18.

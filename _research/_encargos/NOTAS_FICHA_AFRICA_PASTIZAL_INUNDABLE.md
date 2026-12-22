# Ficha de ecorregión: pastizales inundables zambezianos (ECO_ID 76)

Lote del 17/12/2026. Décima ficha del reino Afrotropic y **primera del bioma 9**
(Flooded Grasslands & Savannas) en el catálogo africano.

---

## 0. El hallazgo que condicionó todo el lote

**El FeatureServer de RESOLVE devuelve sus errores con HTTP 200.** Cuando limita
por exceso de consultas contesta un cuerpo

```json
{"error": {"code": 429, "message": "Unable to perform query. Too many requests."}}
```

con código HTTP 200. El script de relevamiento leía la respuesta con un
`d.get('features') or []`, de modo que un fallo del servidor se convertía en
«este punto no cae en ninguna ecorregión».

En la primera tanda, **ocho de veintiuna coordenadas salieron «SIN POLIGONO»**.
Parecía geografía: la llanura de Barotse entera, Liuwa Plain, Senanga, Namwala,
Lukanga y el pantano de Bangweulu quedaban fuera del polígono. Lo que lo
desmintió fue una prueba de reproducibilidad: los mismos ocho puntos, tres
veces, con pausa. Siete de los ocho cambiaron de respuesta entre corridas, y al
imprimir el cuerpo de la respuesta apareció el mensaje de límite de tasa.

Los valores reales:

| punto | primera lectura | real |
|---|---|---|
| Mongu (ZM) | sin polígono | **64** Baikiaea |
| Liuwa Plain (ZM) | sin polígono | **76** |
| Senanga (ZM) | sin polígono | **64** Baikiaea |
| Namwala (ZM) | sin polígono | **66** zambeziano-Limpopo |
| Lukanga (ZM) | sin polígono | **76** |
| Bangweulu pantano (ZM) | sin polígono | **76** |
| Barotse centro (ZM) | sin polígono | **76** |
| Usangu (TZ) | sin polígono | **76** |

### Lo que esto dice de los lotes anteriores

El registro del 97 ya lo había diagnosticado y lo dejó escrito:

> «Twee Rivieren y Van Zylsrus dieron "SIN POLIGONO" en la primera tanda y
> resolvieron al reintentar con espera. Es límite de tasa, no ausencia: el
> mismo comportamiento que el lote del 47 ya había documentado. Una coordenada
> sin polígono se reintenta antes de creerle.»

O sea: **los lotes 47 y 97 ya lo sabían, lo escribieron en su registro de
`_research`, y el lote del 48 volvió a tropezar con ello** (reportó «Vhembe
(Makuya) → SIN POLIGONO» sin reintentar). La regla estaba escrita donde nadie
la ejecuta.

Es el mismo patrón que el catálogo ya conoce de otra forma: **un criterio
escrito en un comentario no es un criterio**. Acá es peor, porque un registro de
`_research` ni siquiera es un comentario del código.

Ninguna afirmación publicada de los lotes 47, 48 y 97 depende de un «sin
polígono»: en los tres, las exclusiones se decidieron por ECO_ID distinto, no
por ausencia. El único «sin polígono» que llegó a un reporte fue Vhembe en el
48, y no sostiene nada de esa ficha.

### El arreglo

`_research/fuentes-suelo-clima/global/resolve-punto.py`, escrito en este lote:

- Trata `error` en el cuerpo como error, no como vacío.
- Reintenta con espera creciente (4, 8, 16, 32, 60 s) y pausa 2 s entre puntos.
- **Distingue las dos respuestas**: un punto realmente fuera de todo polígono
  devuelve `features` vacío *sin* campo `error`, y eso se informa como
  `FUERA DE TODO POLIGONO (verificado)`, que es una afirmación; un error que no
  cede se informa como `ERROR`, que no afirma nada.

Con el consultor arreglado, el relevamiento de 46 coordenadas de este lote dio
**cero errores y cero huecos**.

---

## 1. Identidad

| dato | valor |
|---|---|
| ECO_ID | 76 |
| Nombre RESOLVE | Zambezian flooded grasslands |
| Bioma | 9 — Flooded Grasslands & Savannas |
| Reino | Afrotropic |
| Bioregión (One Earth) | AT11, Greater African Subequatorial Savannas & Mixed Woodlands |
| Superficie declarada | 20.315.000 ha (≈203.150 km²) |
| **Superficie medida** | **202.778 km² en 85 parches** (0,18 % menos) |
| Países | Angola, Botsuana, RD Congo, Malawi, Mozambique, Tanzania, Zambia |
| Objetivo de conservación | **53 %** (el más alto del reino) |
| Nivel de protección | 9 sobre 10 |
| Primera publicación de la fuente | 23/09/2020 |

La coincidencia de superficie es la más ajustada de las diez fichas del reino.

### 1.1 El reparto, que es el dato

`resolve-area-por-parche.py 76`. Los hoyos descuentan 13.485 km²: sin restarlos
daría 216.263.

| % | km² | centro | atribución |
|---|---|---|---|
| **48,1** | 97.515 | 23,071 E / 14,511 S | Zambeze alto: Barotse y las llanuras del oeste de Zambia y el este de Angola |
| **13,0** | 26.410 | 23,895 E / 18,242 S | **delta del Okavango** |
| 8,4 | 16.999 | 30,263 E / 11,608 S | Bangweulu |
| 5,0 | 10.195 | 31,116 E / 4,738 S | sistema Moyowosi-Malagarasi |
| 3,7 | 7.451 | 26,998 E / 15,696 S | Kafue Flats |
| 3,4 | 6.924 | 32,170 E / 9,821 S | lago Rukwa |
| 2,6 | 5.291 | 32,002 E / 7,825 S | Ugalla |
| 2,5 | 5.153 | 27,636 E / 14,282 S | Lukanga |
| 2,4 | 4.861 | 34,520 E / 4,030 S | Wembere (ver reparo abajo) |
| 2,0 | 4.011 | 35,650 E / 15,422 S | lago Chilwa |
| 1,7 | 3.397 | 36,146 E / 8,615 S | Kilombero |
| 1,0 | 2.097 | 34,289 E / 8,460 S | Usangu |

Los 21 parches más chicos miden **menos de 1 km² cada uno**.

**Reparo de método:** once de los doce centros, consultados como punto, dieron
76. El del parche de 2,4 % dio **42** (dry miombo). No es un error del dataset
ni de la medición: el «centro» que calcula el script es el promedio de los
vértices del anillo, y en un parche cóncavo o sinuoso ese promedio puede caer
afuera. Un centro de parche no es un punto interior garantizado.

### 1.2 El nombre nombra una cuenca y el polígono cruza cinco

| sistema | % | desagüe |
|---|---|---|
| Barotse / Zambeze alto, Kafue Flats, Lukanga | ~54 | **Zambeze** → Índico |
| Bangweulu | 8,4 | Luapula → Mweru → **Congo** |
| Moyowosi-Malagarasi | 5,0 | Tanganica → **Congo** |
| Okavango | 13,0 | **endorreico** (Kalahari) |
| Rukwa, Chilwa | 5,4 | **endorreicos** |
| Kilombero | 1,7 | Rufiji → **Índico** |

No es un detalle de geografía: **el agua que define cada parche tiene origen
distinto y por lo tanto calendario distinto**, y el pulso del agua es lo que
define el bioma.

Alcance latitudinal: de **3,9 S a más de 19 S**, más de quince grados.

### 1.3 Tres atribuciones de la fuente que la medición corrige

| lo que atribuye One Earth | medido |
|---|---|
| Parque Nacional **Lochinvar** (le adjudica >35.000 lechwes de Kafue) | centro **66**, mitad norte **66**; sólo la franja ribereña del Kafue da 76 |
| llanura de **Silowana** | **64** Baikiaea |
| llanura de **Mulonga** | **64** Baikiaea |

Mismo patrón que el 48 con los Springbok Flats: la prosa suma paisajes que el
polígono no contiene. **La confianza en una fuente se califica por tipo de
afirmación**: los números de One Earth para esta ecorregión son los más exactos
del reino y su prosa de atribución hay que medirla.

**Y tres errores de tipeo en nombres científicos**: «Acrocera» por *Acroceras*,
«Echinochloar» por *Echinochloa* y «Cyperus papyus» por *Cyperus papyrus*. Un
binomio es una cita: la ficha los escribe bien.

---

## 2. Lo medido

### 2.1 Identidad: 46 coordenadas

**Adentro (12 de la primera tanda + confirmaciones):** Barotse centro, Barotse
Lukulu, Liuwa Plain, Kafue Blue Lagoon, Kafue Chunga, Kafue Itezhi-Tezhi,
Lochinvar ribera, Lukanga, Bangweulu Chikuni, Bangweulu pantano, Okavango delta,
Okavango brazo de entrada, lago Chilwa, Usangu, lago Rukwa, Zambeze Angola.

**Afuera:** Mongu 64 · Kalabo 64 · Senanga 64 · Silowana 64 · Mulonga 64 ·
Lochinvar centro 66 · Lochinvar norte 66 · Namwala 66 · Mazabuka 66 · Busanga
(dos puntos) 39 · Bangweulu Lavushi 39 · Chambeshi 39 · Mweru Wantipa 46 ·
Linyanti 65 · Elephant Marsh 42 · Kilombero centro de parche 42.

Dos lecturas operativas:

1. **Las tres ciudades de la llanura de Barotse —Mongu, Kalabo y Senanga— dan
   64**, el bosque de teca. El polígono es la llanura inundable estricta y las
   ciudades están en el borde arenoso. Un usuario con un predio en Mongu **no
   recibe esta ficha**.
2. **Las llanuras de Busanga, el humedal insignia del Parque Nacional Kafue, dan
   39** (miombo húmedo), no 76.

### 2.2 Altura (OpenTopoData, SRTM 30 m)

De **265 m** (Kilombero) a **1.219 m** (lago Rukwa). El Zambeze alto está
parejo en 1.021-1.100 m; el Okavango en 963-994; las Kafue Flats en 982-994.

### 2.3 Clima (NASA POWER, climatología)

17 puntos, **16 climatologías únicas**: Bangweulu Chikuni (−11,430/30,230) y
Bangweulu pantano (−11,500/30,000) devolvieron lluvia, temperatura y
estacionalidad **idénticas hasta el decimal**. Están a ~26 km y caen en la misma
celda de la grilla. Es el mismo caso que Hluhluwe/Manyoni en el lote del 48:
**dos puntos con resultados idénticos hasta el decimal no son coincidencia, son
una celda**, y contarlos dos veces infla el promedio.

| punto | mm/año | Tmed | nov-mar | meses <25 mm |
|---|---|---|---|---|
| Okavango delta | **531,7** | 24,27 | 90,7 % | 6 |
| Okavango brazo | 590,2 | 24,03 | 91,9 % | 6 |
| Kafue Blue Lagoon | 768,5 | 23,13 | 95,1 % | 7 |
| Kafue Chunga | 811,2 | 22,83 | 95,1 % | 7 |
| Barotse Lukulu | 853,3 | 23,55 | 93,7 % | 6 |
| Liuwa Plain | 862,6 | 23,50 | 93,2 % | 6 |
| Barotse centro | 889,5 | 23,42 | 93,6 % | 6 |
| Zambeze Angola | 893,5 | 23,04 | 91,4 % | 5 |
| Lukanga | 931,6 | 21,73 | 95,2 % | 6 |
| Moyowosi-Malagarasi | 1.017,0 | 23,81 | **77,6 %** | 4 |
| Usangu | 1.018,6 | 22,86 | 87,0 % | 6 |
| Bangweulu (×2) | 1.028,3 | 22,03 | 94,5 % | 6 |
| lago Rukwa | 1.098,7 | 20,84 | 90,7 % | 6 |
| Ugalla | 1.202,5 | 20,69 | 85,7 % | 5 |
| lago Chilwa | 1.244,8 | 22,79 | 87,6 % | 5 |
| Kilombero | **1.415,5** | 24,27 | **73,1 %** | 2 |

**Rango de lluvia: factor 2,7 dentro del mismo polígono.**

Contra la fuente:

- Okavango: declara «450 a 600 mm»; medido **531,7**. Acierta.
- **Bangweulu: declara «más de 1.400 mm»; medido 1.028,3 en los dos puntos del
  pantano. Un 27 % menos.** Es la discrepancia a anotar. (El máximo medido de
  toda la ecorregión, 1.415,5, está en Kilombero, no en Bangweulu.)
- Estacionalidad: declara «noviembre a marzo en el sur y hasta fines de mayo en
  el norte». Medido: 93-95 % entre nov y mar en Barotse, Kafue y Lukanga contra
  **73,1 % en Kilombero y 77,6 % en el Moyowosi**, donde nov-may llega a 93,6 y
  92,5 %. **Acierta con precisión.**

### 2.4 Suelo (SoilGrids WRB, 4 clases)

| punto | clase dominante |
|---|---|
| Kafue Blue Lagoon | **Vertisols 44 %**, Luvisols 15 % |
| Kafue Chunga | **Vertisols 40 %**, Gleysols 14 % |
| Bangweulu pantano | **Gleysols 34 %**, Vertisols 13 % |
| Lukanga | **Gleysols 29 %**, Vertisols 14 % |
| Barotse centro | **Gleysols 28 %**, Arenosols 10 % |
| Liuwa Plain | Gleysols 15 %, Arenosols 14 % |
| Barotse Lukulu | Arenosols 19 %, Podzols 15 % |
| Okavango delta | **Arenosols 34 %**, Gleysols 16 % |
| Okavango brazo | **Arenosols 42 %**, Luvisols 13 % |
| Zambeze Angola | Arenosols 24 %, Ferralsols 19 % |
| Moyowosi-Malagarasi | **Ferralsols 47 %**, Acrisols 12 % |
| lago Rukwa | Gleysols 13 %, Cambisols 12 % |
| Usangu | Cambisols 14 %, Luvisols 13 % |
| Kilombero | Ferralsols 15 %, Cambisols 10 % |
| **Ugalla** | **sin clasificación** |
| **lago Chilwa** | **sin clasificación** |

**Dos de los diecisiete puntos devuelven `wrb_class_name: null` y todas las
probabilidades en `null`**, con una leyenda vieja (Cryosols, Albeluvisols) en
el lugar de las clases. SoilGrids no tiene suelo que informar ahí porque el
punto cae sobre lámina de agua. **No es una falla del dato: es la firma del
bioma.** Para la app es un caso real: un usuario que ponga el punto ahí recibe
`null` del panel de suelo.

**Confirmación cruzada en las Kafue Flats:** SoilGrids da Vertisoles al 44 y
40 %, y Scholte, Ellenbroek y Rees clasifican independientemente los suelos de
las Flats como **Vertisoles éutricos con materia orgánica alta y pH asociado
bajo** —más alta y más bajo de lo habitual en un Vertisol—. El dato teledetectado
y el de campo coinciden.

**Esta ficha no aplica la regla del número** (−25 × fracción de suelos con
limitante severa) porque el modificador de huerta del bioma 9 no sale del
reparto de suelos sino del anegamiento. Es el octavo lote seguido sin aplicarla,
pero por un motivo distinto a los siete anteriores: acá no falta el reparto, la
regla no corresponde.

---

## 3. La ley del bioma

**Scholte, P. (2007)**, «Maximum flood depth characterizes above-ground biomass
in African seasonally shallowly flooded grasslands», *Journal of Tropical
Ecology* 23:63-72, DOI 10.1017/S026646740600366X. Cambridge University Press.
Leído completo desde una copia abierta.

### 3.1 La recta

```
biomasa aérea (g MS/m²) = 14,8 × profundidad máxima (cm) + 274
R² = 0,68   P < 0,0001   válida hasta 1 m de profundidad máxima
```

Es decir **148 kg MS/ha por cada centímetro de agua**, que es el «c. 150 kg DM
ha⁻¹» del resumen.

**Los sitios de la recta son cuatro y uno es esta ecorregión**: Logone (Camerún,
trabajo de campo propio), Sudd (Sudán, Mefit-Babtie 1983), **Kafue Flats
(Zambia, Ellenbroek 1987)** y delta interior del Níger (Mali, Hiernaux y Diarra
1984a). No es extrapolación: la ecorregión está adentro de la muestra.

Las muestras son de 1 m² tomadas al final de la temporada de inundación: 10 en
el Sudd, 24 en el delta del Níger, número desconocido en Kafue. La propia fuente
advierte que en los otros sitios la profundidad se midió a menudo sólo dos veces
por temporada, «probablemente subestimando su valor máximo».

### 3.2 Validación cruzada de la recta en Kafue

Ellenbroek midió **1.747,6 g MS/m²** de biomasa en pie en las Kafue Flats, con
máximo en abril. La recta evaluada en el límite de validez (100 cm) da
**1.754 g MS/m²**. Diferencia: **0,4 %**.

### 3.3 Los dos reparos del autor, que importan más que la recta

**El rebrote de estación seca no sigue esta ley.** Medido: 10 g MS/m² (1995) y
27 g MS/m² (1996) en Logone; ≤17 g MS/m² en el Sudd. El rebrote sustancial
—arriba de 90 g MS/m²— sólo aparece con profundidad máxima de más de 50-100 cm
**y quema temprana de la seca**. No se correlaciona ni con la biomasa de fin de
crecida ni con la subterránea. La ecuación de Breman y de Ridder (1991) predecía
42-147 g MS/m² para esas profundidades, cuatro a cinco veces lo observado.

El crecimiento de temporada húmeda está **limitado por nitrógeno** (casi ninguna
muestra pasó el umbral fisiológico de 0,5 % N) y el rebrote de seca **por agua**.
Los herbívoros seleccionan las partes nutritivas y apuntan al rebrote,
sosteniendo 0,66 % de N en la dieta.

**Y la profundidad máxima no sólo predice mejor que la duración de la crecida:
es más práctica de medir**, porque la duración exige presencia prolongada en un
campo inundado. Para una app que planifica a distancia, esa frase decide cuál de
las dos variables pedirle al usuario.

### 3.4 Composición por profundidad

| profundidad | Kafue Flats | delta del Níger |
|---|---|---|
| ~50 cm | otra composición, *Oryza longistaminata* ocasional | *O. longistaminata* domina |
| >1 m | *Echinochloa stagnina* y *Vossia cuspidata* | las mismas dos, de 1 a 2,8 m, ocasionalmente 5 |

---

## 4. La hidrología y la ingeniería del agua

**van Steenbergen, Kool, Vuik y van den Pol (2015)**, «Floodplains in Zambia:
The Scope for Shallow Well Development», Overview Paper 16, Spate Irrigation
Network Foundation, febrero de 2015. 16 páginas, leído completo.

Sus cifras vienen de fuentes primarias que cita: Emerton 2003 (Barotse, IUCN),
Haller 2007 (Kafue), McCartney 2007 y 2011 (Lukanga), Kolding 2011 (Bangweulu),
Seyam et al. 2001 (valor del ganado), JICA-MEWD 1995 (acuíferos), UNICEF 2011
(perforación manual), Armstrong 2009.

### 4.1 Barotse

- Humedal de **9.000 km²** en la Provincia Occidental, sobre arenas del Kalahari,
  con fondo de río de arena móvil.
- **El pico de la crecida llega unos tres meses después del pico de la lluvia**:
  la lluvia pica en enero-febrero y la crecida en **abril**.
- **Sobre las cabeceras del Zambeze caen hasta 1.500 mm al año.**
- El centro se inunda a **1,5-3 m**; la crecida se retira de mayo a julio,
  «cuando los pastos crecen rápido en la llanura expuesta»; para septiembre casi
  todo está seco; en noviembre, aguas mínimas, **quedan 537 km²** de lagunas,
  pantanos y canales.
- Canal principal en estiaje: **25-50 m de ancho, 3-6 m de profundidad**.
- **Mecanismo de fertilidad:** la crecida deja un suelo gris a negro sobre la
  arena, enriquecido por el limo depositado, por el humus de la vegetación que
  la propia crecida mató y por las plantas acuáticas que se secan en el barro.
  «Provee un buen suelo, pero en la seca tardía se endurece al sol.»
- **28.000 ha de cultivo sostienen ~27.500 hogares** (2,34 M USD).
- **265.000 cabezas de ganado** pastorean la llanura (~3 M USD).
- Juncos y papiro: 373.000 USD/año.
- **Napa a 0,1-1 m de profundidad en plena estación seca.**
- Napas colgadas dispersas, usadas para cultivo de invierno con humedad del
  subsuelo. Pans circulares someros de <1 a 5 km de circunferencia, algunos
  conectados por canales de derrame naturales y artificiales.

#### Los seis sistemas de huerta en lozi

| nombre | posición |
|---|---|
| **lizulu** | cantero elevado |
| **litongo** | secano, junto a la aldea |
| **litongo húmedo** | de filtración |
| **sishango** | de filtración con drenaje |
| **sitapa** | de laguna |
| **litunda** | de ribera |

Es una tipología nativa de huerta ordenada por posición en el gradiente de
inundación. Es el argumento que sostiene el aflojamiento del modificador de
huerta.

### 4.2 Kafue Flats

- **353 km de largo, 6.500 km²**, elevación mínima 1.065 m.
- **El desnivel entre Itezhi-Tezhi y Kafue Gorge es de 15 m en 353 km**: 4,2 cm
  por kilómetro, una pendiente de 0,0042 %.
- Evaporación de tanque anual: **2.203 mm**.
- **La lluvia anual del norte de la cuenca es el doble que la de las Flats**, y
  los afluentes mayores entran arriba, de modo que **el 80 % de la lluvia de la
  cuenca pasa por Itezhi-Tezhi**.
- **«La inundación anual de las Kafue Flats está determinada en gran medida por
  estos aportes del norte de la cuenca... La lluvia local y el eflujo son
  limitados.»**
- Capacidad del canal: **~170 m³/s**. Pico normal de entrada: **1.410 m³/s**,
  siete u ocho veces más. **La inundación es lo que pasa cuando el agua no
  cabe.**
- **250.000 cabezas pastorean en la estación seca** cada año (4 M USD/año).
- Busanga actúa como almacenamiento: la salida al Kafue es lenta y la mayoría
  del agua se pierde por evaporación.

#### Ciclo de inundación (Haller 2007)

| estación | meses | patrón |
|---|---|---|
| inicio de lluvias | nov-ene | inundación menor de lluvias locales y afluentes |
| fin de lluvias y crecida mayor | feb-abr/may | **poca lluvia local, descarga masiva del Kafue; toda la llanura inundada (3.000-5.000 km²)** |
| retiro / seca temprana | may-jul | el río baja, quedan pozas, meandros y lagunas |
| seca | ago-oct | agua retirada, área seca, **vientos fuertes** |

### 4.3 Lukanga y Bangweulu

- **Lukanga:** 2.590 km², profundidad que no excede 6,1 m ni en el pico húmedo;
  2.100 km² de pantano permanente y agua abierta; cuenca de 14.245 km²; 95 %
  palustre (pantano permanente, pastizal de termitero y dambos), 5 % lacustre.
  Pesca ~1.710 t/año = **al menos 15 kg/ha**. Agricultura de recesión en el
  borde. ~60.000 personas.
- **Bangweulu:** el gran pantano al sur y sureste del lago mide ~5.000 km² al
  final de la lluvia. Sistema **oligotrófico**, fluctuante pero predecible.
  Entra el Chambeshi desde el este y sale por el Luapula hacia el Mweru y el
  Congo. Aporta el **20 % de la producción pesquera de Zambia** (15.000 t/año).

### 4.4 Dambos del norte

- pH del suelo **por debajo de 5,5** («sour dambos»).
- **Hasta tres cosechas por año.**
- **El 70 % de los hogares de la región tiene un campo de dambo de 0,2 a
  1,25 ha.**
- Manejo: canal de drenaje simple o **siembra sobre camellón alto, para esquivar
  el anegamiento y usar la humedad residual que sube por capilaridad**, con
  especies tolerantes. (acequia ya calcula la geometría del camellón.)

### 4.5 Pozos

- Acuífero intergranular (Formación Aluvial, Grupo Kalahari, Grupo Karoo):
  **0,1-15 l/s**. Alrededor del Chambeshi y el lago Bangweulu, el mismo tipo.
- Perforación mecánica en Zambia: ~60 m de media, <100 m, acuíferos entre 24 y
  85 m.
- **Límite de la perforación manual: 30-50 m.** Zonas muy aptas: nivel estático
  **<10 m**; aptas, 10-25 m. (Mapa sobre 8.569 puntos de agua, UNICEF 2011.)
- **El 30 % del territorio de Zambia, sobre todo la Provincia Occidental, tiene
  arenas del Kalahari de grano muy fino**, difíciles de perforar y encamisar.
  «Numerosos pozos han fallado en las arenas del Kalahari de la Provincia
  Occidental por mal diseño de pozo.» La perforación manual cuesta 2-4 veces
  menos y el jetting (agua con polímeros) funciona ahí.
- Costos: DWA cobra 3.000-3.500 USD por 100 m; privados en la Provincia
  Occidental hasta 6.000-7.000 USD; 120 pozos manuales comunales costaron
  2.500 USD de media con bomba; **un pozo de crecida para riego estaría por
  debajo de 500 USD**.

#### Aptitud para perforación manual, por sistema

| sistema | aptitud | por qué |
|---|---|---|
| Barotse | **moderada** | fácil de perforar, pero hay arcilla y limo a poca profundidad |
| Kafue | **muy variable** | geología heterogénea, sedimentos lacustres con arcilla impermeable gruesa; «el conocimiento geográfico local es esencial» |
| Lukanga y Bangweulu | **limitada** | agua estática sobre capas impermeables gruesas: impide la extracción y da pozos de bajo rendimiento |
| dambos del norte | **media** | condiciones parecidas a Barotse |

En Lukanga y Bangweulu la recomendación no es perforar sino **usar el agua
superficial abundante**: arroz, o regar campos de hortaliza situados más alto
con bombas de bajo costo.

---

## 5. El noveno choque con el motor de forraje

Los ocho choques anteriores discutían **el valor** que da `prodForrajera`. Éste
dice que la escalera **mira la variable equivocada**, y por eso no se arregla
recalibrando.

### 5.1 La variable

`prodForrajera(precip_mm)` es función de la lluvia del punto. La biomasa de este
bioma la gobierna la profundidad máxima de la crecida, y **la crecida la produce
lluvia que cae en otra cuenca**: hasta 1.500 mm sobre las cabeceras del Zambeze
contra 889,5 medidos en el centro de Barotse; el 80 % de la lluvia de la cuenca
del Kafue pasando por Itezhi-Tezhi; el pico de la crecida tres meses después del
pico de lluvia.

### 5.2 La traducción entre los dos modelos, y el error que cometí al hacerla

Primero calculé que el techo de la escalera (7.000 kg MS/ha) equivalía a
**47 cm** de crecida, dividiendo 7.000 / 148. **Está mal: la recta no pasa por
el origen.** Tiene una intersección de 274 g MS/m², o sea 2.740 kg/ha a
profundidad nula. La cuenta correcta:

```
(7000/10 − 274) / 14,8 = 28,78 cm
```

**El techo de la escalera se alcanza con 28,8 cm de crecida**, no 47. El error
iba en la dirección que suaviza el problema, y llegó a quedar escrito en la
razón de aptitud de la ficha. Lo encontró el test, que calculaba el mismo número
desde los dos extremos. Quedó corregido en la ficha antes del commit.

### 5.3 El cuadro

| referencia | kg MS/ha |
|---|---|
| recta de Scholte a profundidad 0 | 2.740 |
| techo de `prodForrajera` | 7.000 (= 28,8 cm de crecida) |
| recta en el límite de validez (100 cm) | 17.540 |
| medido en pie en Kafue Flats (Ellenbroek) | **17.476** |
| **rebrote medido de estación seca** | **100 a 270** |
| rebrote sustancial (>50-100 cm + quema temprana) | >900 |
| lo que la app ofrecería en Barotse (5.000 × 0,50) | **2.500** |

**El pico de biomasa no es forraje**: ocurre en abril, bajo 1,5-3 m de agua,
cuando ningún animal puede entrar. Lo que el animal come cuando la llanura se
abre es el rebrote. Entre un techo de 17.000 y un rebrote de 200, **el número
que imprime la app no corresponde a ninguno de los dos**.

### 5.4 La escalera satura adentro del polígono

| punto | mm | `prodForrajera` |
|---|---|---|
| Okavango delta | 531,7 | 3.000 |
| Kafue Blue Lagoon | 768,5 | 5.000 |
| Barotse centro | 889,5 | 5.000 |
| Bangweulu | 1.028,3 | **7.000** |
| Kilombero | 1.415,5 | **7.000** |

Los dos extremos húmedos reciben el mismo número pese a 387 mm de diferencia. Y
el polígono cruza dos bandas de `bandaUso`: árido (0,40) en el Okavango, húmedo
(0,50) de Barotse en adelante.

### 5.5 Lo que no se puede afirmar

No tengo profundidad de crecida medida por punto: sólo Barotse (1,5-3 m), la
superficie inundada de las Kafue Flats (3.000-5.000 km²) y la profundidad de
Lukanga (≤6,1 m). **No puedo afirmar que el orden se invierta punto por punto**
—que el Okavango, el humedal más grande y el de menos lluvia, produzca más que
Kilombero, el de más lluvia—, aunque sea lo que la ley de Scholte sugiere. Lo
afirmable es que la escalera no puede ver la variable que manda.

`prodForrajera` **no se toca desde una ficha.** Con éste van nueve choques
documentados.

---

## 6. Las decisiones de aptitud

El bioma 9 declara `reserva +20`, `huerta −20`, `pasturas +5`, y no declara
`forestal`.

### 6.1 `pasturas` de +5 a +10

El bioma dice lo correcto («admite pastoreo estacional, en la ventana en que el
bajo escurre»): acá no se corrige una dirección sino que se agrega la magnitud.

| sistema | cabezas | superficie | ha/cabeza |
|---|---|---|---|
| Barotse | 265.000 | 9.000 km² | **3,4** |
| Kafue Flats | 250.000 (seca) | 6.500 km² | **2,6** |

**Es la carga más alta de las diez fichas del reino.** Y hay confirmación
cruzada: la tabla que el catálogo ya cita en la ficha del miombo pone el miombo
en 15 ha/UA, la sabana de *Urochloa* en 6-8 y **el pastizal aluvial inundable en
3 a 4**, que es justo donde cae la carga observada.

Lo que impide subir más: **la llanura es inaccesible al menos de cuatro a seis
meses al año**, y las dos cargas son **estacionales**, no anuales, así que no se
comparan de frente con una receptividad calculada para doce meses.

### 6.2 `huerta` de −20 a −10 — el único aflojamiento del reino

Es la única ficha del catálogo africano que **afloja** una restricción del
bioma. El anegamiento sigue siendo real, pero acá **la huerta no es imposible:
es posicional**, y la posición tiene seis nombres propios en lozi (§4.1), más
tres cosechas al año en los dambos del norte, el 70 % de los hogares con campo
de humedal, la agricultura de recesión, y la napa a 0,1-1 m en plena seca.

No se afloja más allá de −10 porque la agricultura de recesión ocupa **el borde,
no el centro**, y el centro está bajo 1,5-3 m de agua cuando pica la crecida.

### 6.3 `forestal −20` — el delta nuevo

El bioma no lo declara, así que sin esta ficha un predio del polígono no
recibiría ninguna advertencia. El argumento no es de preferencia sino de
ecología: **el pastizal es edáfico** —lo mantiene abierto el agua y el suelo— y
la leñosa queda confinada a albardones y termiteros. Forestar no sólo cancela el
pulso: la plantación tampoco prospera, porque el anegamiento estacional es
justamente lo que impidió que hubiera bosque. El límite entre este pastizal y el
bosque de teca lo dibuja el agua, y por eso Mongu, Kalabo y Senanga dan 64.

No baja más porque en el albardón y la terraza alta el árbol sí va, y la leñosa
de ribera sujeta la margen de un canal que corre de 3 a 6 m de profundidad.

### 6.4 `reserva` de +20 a +25

Tres razones que se suman: el objetivo de conservación del **53 %** con nivel 9;
cuatro sitios Ramsar adentro (Okavango, Bangweulu, Kilombero 7.967 km²,
Malagarasi-Muyovozi 32.500 km²); y que **el daño que el bioma describe en
abstracto ya está consumado adentro del polígono**: Itezhi-Tezhi cambió el
régimen del Kafue y produjo crecidas fuera de temporada que amenazan los sitios
de cría de la grulla caruncular. +25 es el escalón más usado del catálogo (11
usos) y el más alto del reino.

### 6.5 Cultivos

`['arroz', 'maiz_tropical', 'batata', 'yuca']`, los cuatro verificados contra
`especies.ts`. El arroz porque es el cultivo de la crecida y porque el género
nativo dominante es el del arroz silvestre (*Oryza longistaminata*); los otros
tres porque las fuentes los nombran repetidamente para Barotse, Lukanga y los
dambos. No va a `sinCultivos`.

---

## 7. La compuerta

| control | resultado |
|---|---|
| `tsc --noEmit` terreno | 0 |
| `tsc --noEmit` web | 0 |
| `vitest run` terreno | **182 archivos, 4.326 tests** |
| `vitest run` web | 22 archivos, 257 tests |
| `next lint` terreno | 0 errores (4 warnings preexistentes) |
| `next build` terreno | 0 |
| `next build` web | 0, 141/141 estáticas |
| CRLF | 0 en los 8 archivos |

### 7.1 Seis cuentas movidas, ninguna un error de la ficha

- `ecorregiones.test.ts`: `BIOMAS_REGIONALES` 329→330; comentario «405 del
  resto»→406; `ECO_ID_RESTO_DEL_MUNDO` 405→406; título «once ECO_ID y nueve
  fichas»→«doce ECO_ID y diez fichas»; `fichaDeEcorregion(76)` de `toBeNull()`
  a la ficha, con la nueva vecina **75**.
- `aptitudMiombo.test.ts` y `fichasLote2AustralasiaAfrica.test.ts`: 9→10.
- `fichasSaberes.test.ts`: 329→330.

**Ni `sinCultivos.test.ts` ni `cultivos.test.ts` se movieron**, lo que confirma
que declarar cultivos es coherente con los tests existentes.

### 7.2 El test de la ficha encontró un error de la ficha

`fichaPastizalInundable.test.ts`, 13 tests. Uno de ellos recalcula la
equivalencia entre el techo de la escalera y la profundidad de crecida desde los
dos extremos, y por eso detectó los 47 cm equivocados (§5.2). **El test sirvió
para lo que está: atrapó un número plausible y equivocado antes de que se
imprimiera.**

### 7.3 Un criterio de verificación que no verificaba

Para comprobar los finales de línea venía usando:

```bash
grep -c $'\r' archivo
```

En Git Bash **ese patrón se expande a vacío**, así que `grep` cuenta todas las
líneas o ninguna según el contexto, y el resultado no dice nada sobre los CR.
Los «CRLF: 0» de los lotes anteriores se apoyaban en ese comando. La
verificación correcta, usada en este lote:

```python
b = io.open(f, 'rb').read(); b.count(b'\r\n')
```

Los ocho archivos de este lote dieron 0 CRLF con el método bueno.

---

## 8. Pendientes

### De este lote

- **Springer 2024** — «Ecosystem Changes Caused by Hydrological Change are
  Associated with Population Decline in a Formerly-Common Grazing Herbivore»,
  *Ecosystems*, DOI 10.1007/s10021-024-00951-8. Cerrado (HTTP 303 a login de
  Springer). Traería el censo de ganado de 2022 (~84.000 cabezas en las Kafue
  Flats, según una cita secundaria) y la serie de lechwe. **La cifra de 84.000
  contra las 250.000 del informe de 2015 es una diferencia de factor 3 sin
  explicar.**
- **Ellenbroek, G. A. (1987)** — «Ecology and productivity of an African wetland
  system: the Kafue Flats, Zambia», Geobotany 9, Dr W. Junk. Es la fuente
  primaria de los 1.747,6 g MS/m², del reparto de vegetación por profundidad y
  de los Vertisoles. **Es la fuente que esta ficha más necesita y la cita de
  segunda mano.**
- **Rees, W. A. (1978a y 1978b)** — «The ecology of the Kafue lechwe: the food
  supply» y «...: soils, water levels and flooding», *Journal of Applied
  Ecology*. «The food supply» sería la primera entrada posible de
  `forrajeMedido` para África.
- **Mefit-Babtie (1983)** y **Hiernaux y Diarra (1984a)**, los otros dos sitios
  de la recta de Scholte.
- **La profundidad máxima de crecida por parche.** Es el dato que la ficha
  identifica como gobernante y el único que no pudo medir. Hay serie
  altimétrica satelital pública (Hydroweb, DAHITI) para el Zambeze y el Kafue.
  Sin esto, la ley de Scholte queda citada pero no aplicable.
- **El tamaño real del delta del Okavango dentro del polígono.** One Earth
  declara 68.640 km² para el delta y el parche mide 26.410: el resto es mopane
  y Baikiaea. Conviene saber cuál de los dos números usa cada afirmación.
- Verificar la atribución de los parches de 2,6 % (Ugalla) y 2,4 % (Wembere),
  que quedaron nombrados por posición y no por fuente.

### Heredados

- El valor de carga del polígono del 48 en el portal AGIS sudafricano.
- Gertenbach 1983, Zambatis et al. 2006, Mokolobate et al. 2017.
- La entrada de Sandveld en `forrajeMedido.ts` (falta resolver `clase_wc`).
- Faltantes del catálogo de especies: sandía (*Citrullus lanatus*), mijo
  africano (*Eleusine coracana*), tabaco (*Nicotiana tabacum*).
- `cultivos.test.ts` duplica la lista de `sinCultivos` en un Set propio.

### El resto del bloque de África

Del bioma 9 quedan siete sin ficha, todas afrotropicales: **75** (sabana
inundable costera zambeziana, la nueva vecina que el test señala), 69 (halofitas
de África oriental), 70 (Etosha), 71 (delta interior del Níger), 72 (lago Chad),
73 (Makgadikgadi), 74 (Sudd). Dos de ellas —el Sudd y el delta del Níger— son
sitios de la recta de Scholte, así que entrarían con la ley ya citada.

De sabana y bosque: 40/41 Drakensberg, 53 Sahelian Acacia, 43/62 Sudanian, 44
Guinean, 52/58/63 Congolian forest-savanna, 61 Victoria Basin, 51/57/55
Acacia-Commiphora, 54 Serengeti volcanic, 50 Masai, 45 Horn of Africa, 35
Angolan scarp, 49 Mandara, 46 Itigi-Sumbu, 37/60 (islas).

### Cobertura

Afrotropic **19/116**. Palearctic 94/205, Australasia 2/83, Oceania 6/24,
Antarctica 0/18. Neotropic y Nearctic a 5 y 1 fichas de cerrarse.

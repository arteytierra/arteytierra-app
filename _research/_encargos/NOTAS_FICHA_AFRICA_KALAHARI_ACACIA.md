# Ficha de ecorregión: ECO_ID 47 — Kalahari Acacia woodlands

Lote del 16/12/2026. Séptima ficha del reino afrotropical, segunda del día.
Id de ficha: `kalahari_acacia`. Nombre: «Bosque de acacias del Kalahari».

Es la ficha con más material medido de las siete del reino y la única que mueve
**cuatro** modificadores: conserva el `pasturas +20` cambiándole la razón, sube
el `forestal −10` a 0, y agrega `huerta −20` y `reserva +15`.

---

## 1. Lo que define el lote

Tres cosas que no estaban en ninguna ficha anterior:

1. **La primera medición de suelo adentro de un polígono africano.** Siete
   puntos verificados contra SoilGrids WRB, y el resultado corrige lo que el
   nombre «Kalahari» hace esperar: en tres de los siete la clase más probable
   es **Calcisol**, no Arenosol.
2. **Días de helada contados**, que es exactamente lo que al 64 le quedó
   colgando. El relevamiento namibio publica 8 días al año en el sur del área y
   2 en el norte, y NASA POWER da **dos medias mensuales bajo cero** en el
   polígono. En el 64 el argumento era «la media no confirma un extremo»; acá la
   media misma es negativa.
3. **El sexto choque con `prodForrajera`, y el primero que mide la pendiente de
   la curva** en vez de un punto suelto.

---

## 2. Identidad (One Earth 47)

| Campo | Valor |
|---|---|
| Superficie | 10.696 mil ha = **10,70 Mha** |
| Bioregión | **AT9, Greater Karoo & Kalahari Drylands** (primera de AT9 en el catálogo) |
| Reino | Afrotropics |
| Objetivo de conservación | **91 %** (el más alto del reino en este catálogo) |
| Nivel de protección | 6 de 10 |
| Países | **Botsuana y Namibia** (sólo dos) |
| Especie bandera | tordo charlatán de lores negros (casi endémico) |
| Publicada | 23/09/2020 |

Comparación de objetivos de conservación del reino: bushveld central 26 %, teca
del Zambeze 49 %, **acacias del Kalahari 91 %**.

---

## 3. Lo medido por la app

### 3.1 RESOLVE — dieciocho coordenadas

Adentro del 47 (cinco):

| Punto | lon | lat | ECO_ID |
|---|---|---|---|
| Tsumkwe, Namibia | 20,46 | −19,59 | **47** |
| Nyae Nyae pan, Namibia | 20,55 | −19,75 | **47** |
| Gam, Namibia | 20,00 | −20,00 | **47** |
| Eiseb, Namibia | 20,20 | −20,60 | **47** |
| Sehithwa, Botsuana | 22,72 | −20,47 | **47** |
| Otjituuo, Namibia | 17,80 | −20,00 | **47** |
| Duna Mangetti, Namibia | 19,00 | −19,70 | **47** |

Descartes, y cada uno enseña algo:

| Punto | lon | lat | ECO_ID | Qué enseña |
|---|---|---|---|---|
| Khaudum NP (centro) | 20,75 | −18,85 | 64 | One Earth dice que el 47 se conserva en «parte del» Khaudum. Es literal: el centro del parque está en la teca |
| Grootfontein | 18,12 | −19,57 | 34 | mopane angoleño |
| Otjinene | 18,70 | −21,18 | 97 | Strohbach lo pone en el 47 según WWF; RESOLVE lo pone en el 97 |
| Gumare / Nokaneng | 22,16 / 22,19 | −19,37 / −19,67 | 76 | pastizal inundable del Okavango |
| Maun | 23,42 | −19,98 | 65 | mopane zambeziano |
| Ghanzi | 21,70 | −21,70 | 97 | **el distrito ganadero por excelencia de Botsuana NO es esta ecorregión** |
| **Sandveld Research Station** | 19,117 | −22,033 | **97** | **el dato de forraje de la ficha es del vecino** |
| Gobabis | 18,97 | −22,45 | 97 | idem |
| 60 y 92 km NE de Gobabis | 19,37 / 19,56 | −22,07 / −21,88 | 97 | idem |
| Epukiro | 19,13 | −21,67 | 97 | área de estudio de Strohbach |
| Okondjatu | 18,00 | −20,57 | 97 | idem |
| Rietfontein | 20,00 | −21,80 | 97 | idem |
| Okakarara | 17,43 | −20,59 | 97 | idem |

**Hallazgo geográfico:** de los nueve sitios del área de estudio de Strohbach,
RESOLVE 2017 pone **dos** en el 47 (Otjituuo y la duna Mangetti, más Gam y Nyae
Nyae que el artículo también cubre) y **cinco** en el 97. El autor declara su
correspondencia con la ecorregión del **WWF 2001** («Kalahari Acacia–Baikiaea
Woodlands», AT0709), que RESOLVE redibujó. Eso no invalida el artículo: dice
qué parte de él usar.

### 3.2 SRTM 30 m — cinco puntos

| Punto | m.s.n.m. |
|---|---|
| Sehithwa, Botsuana | 929 |
| Tsumkwe | 1.153 |
| Nyae Nyae pan | 1.159 |
| Eiseb | 1.178 |
| Gam | 1.189 |

**Rango 929 a 1.189 m.** One Earth dice «alrededor de 1.000 m»: los cuatro
puntos namibios están todos por arriba de 1.150, casi 200 m más alto. Tercer
desajuste seguido de altura en One Earth, pero el más leve de los tres: la
palabra «about» lo cubre. Lo que importa es la consecuencia, no el error — esos
200 metros son lo que explica la helada.

Corrobora el primario: Strohbach ubica la asociación de Nyae Nyae entre 1.110 y
1.130 m.

### 3.3 NASA POWER — cuatro puntos

| Punto | mm/año | Tmín media más baja | mes | Tmáx más alta |
|---|---|---|---|---|
| Eiseb (sur) | **405,4** | **−0,4 °C** | junio (jul −0,1) | 41,5 |
| Gam (centro) | **435,6** | **−0,3 °C** | junio | 41,6 |
| Tsumkwe (norte) | **512,7** | +0,3 °C | junio | 41,7 |
| Sehithwa (este) | **519,6** | +1,5 °C | junio | 42,9 |

One Earth publica 300 mm en el suroeste a 600 en el norte: las cuatro
mediciones caen adentro. **Y dos de las cuatro medias mensuales del mínimo
diario están bajo cero.**

### 3.4 SoilGrids WRB MostProbable — siete puntos

| Punto | Clase más probable | Reparto |
|---|---|---|
| Tsumkwe | **Calcisol 62 %** | Arenosol 17, Cambisol 5, Fluvisol 5 |
| Nyae Nyae pan | **Calcisol 38 %** | Arenosol 18, Cambisol 13, Luvisol 9 |
| Otjituuo | **Calcisol 32 %** | Luvisol 23, Cambisol 20, Regosol 11 |
| Gam | Arenosol 45 % | Calcisol 20, Cambisol 7, Fluvisol 6 |
| Duna Mangetti | Arenosol 41 % | Calcisol 29, Cambisol 10, Regosol 7 |
| Eiseb | Arenosol 34 % | Calcisol 22, Luvisol 15, Regosol 9 |
| Sehithwa | Arenosol 25 % | **Gleysol 24**, Luvisol 17, Vertisol 5 |

Esto es un mosaico, no una arena. Y corrobora exactamente la geología del
primario: las omiramba tienen calcretas y crestas de caliza expuestas o
subyacentes, y la asociación de Nyae Nyae está sobre lomas bajas de caliza con
arena somera encima.

**El sandveld y el hardveld son medibles**, y la app los puede ver.

---

## 4. El sexto choque con `prodForrajera`

### 4.1 Lo medido (Spotlights 70, 72, 74 — Estación de Sandveld)

Ensayo iniciado en 1985, con tres períodos de medición hasta 2002. Cuatro cargas
en kg de peso vivo por hectárea (15, 25, 35, 45), dos tipos de animal (Sanga y
Afrikaner × Simmental), sistema rotativo de seis potreros por tratamiento, 40
cuadrados de 1 m² cosechados a ras de suelo en 48 potreros al final de cada
estación. *Aristida* excluida.

Lluvia media por período:

| Período | mm/año |
|---|---|
| 1985-1992 | 322 |
| 1985-1996 | **282** |
| 1996-2002 | **502** |
| pico 1999/2000 | **907** |

Rinde aprovechable de materia seca (kg/ha), por carga:

| Período | 15 kg/ha | 35 kg/ha | 45 kg/ha |
|---|---|---|---|
| 1985-1992 (Kruger) | 644 | 694 | 621 |
| 1998-2002 | 888 | 897 | 703 |
| máximo del período | 1.000 | **1.228** | 831 |
| últimas dos temporadas | 831 | 649 | 653 |

Por año (1998 a 2002, promedio de todos los tratamientos): **858, 957, 910, 701,
720 kg/ha.**

### 4.2 Contra la escalera de la app

| Lluvia | `prodForrajera` | Medido (aprovechable) | Factor |
|---|---|---|---|
| 282 mm | **700** | 621 a 694 | **≈1,0 — acierta** |
| 502 mm | **3.000** | 703 a 897 | 3,4 a 4,3 |
| 907 mm | **7.000** | 1.228 (máximo) | 5,7 |

**Lo nuevo de este lote: la pendiente.** De 282 a 502 mm la escalera multiplica
el forraje por **4,3**; el mismo sitio, los mismos potreros, se movió por
**1,3**.

Honestidad sobre magnitudes: lo medido es rinde **aprovechable** al final de la
estación, con el animal adentro todo el año; la escalera devuelve producción
anual bruta. Aun duplicando lo medido para pasar de aprovechable a bruto, los
escalones húmedos quedan con un factor 3 de distancia, y va para el lado
peligroso.

### 4.3 El escalón adentro del polígono

| Punto | mm | `prodForrajera` | `bandaUso` |
|---|---|---|---|
| Eiseb | 405 | 1.500 | árido, 0,40 |
| Gam | 436 | 1.500 | árido, 0,40 |
| Tsumkwe | 513 | **3.000** | árido, 0,40 |
| Sehithwa | 520 | **3.000** | árido, 0,40 |

Cien milímetros de diferencia entre dos puntos de la misma ecorregión y el motor
duplica el pasto. A diferencia del 64, acá **no** cruza bandas de uso: las
cuatro caen en árido.

### 4.4 Lo que el motor no puede ver (y es lo más grave)

Producción aprovechable por grupo de especies, por carga (kg/ha):

| Grupo | 15 kg/ha | 35 kg/ha | 45 kg/ha |
|---|---|---|---|
| Altamente deseables | **14,88** | 0,90 | 0,80 |
| *Schmidtia pappophoroides* | 128,03 | 85,28 | 25,23 |
| *Stipagrostis uniplumis* | 217,89 | 277,04 | 234,91 |
| *Eragrostis rigidior* | 34,26 | 115,23 | 54,90 |
| Anuales | 15,00 | 19,29 | 16,09 |
| **TOTAL** | **443** | **536** | **383** |
| Capacidad calculada (kg PV/ha) | 41 | 49 | 35 |

Índices de distribución a lo largo de la diagonal desde el aguada (Spotlight 74):

| Especie | % de la población | 15 | 35 | 45 |
|---|---|---|---|---|
| *Anthephora pubescens* (muy deseable) | 4,64 | **18** | 5 | 5 |
| *S. pappophoroides* (indica condición excelente) | 33,65 | 71 | 71 | 67 |
| *S. uniplumis* | 15,46 | 60 | 71 | **75** |
| *E. rigidior* | 6,87 | 18 | 36 | 31 |
| *E. lehmanniana* | 6,40 | 16 | 22 | 21 |
| *Aristida stipitata* (pionera) | — | 17 | 28 | **38** |

**El kilo total casi no se mueve (443/536/383) y las especies buenas caen por un
factor de 18.** La carga pesada no se lleva el kilo: se lleva la especie. Un
motor que sólo cuenta kilos no puede ver esta degradación, porque el mismo rinde
sale de un pastizal excelente y de uno arruinado.

Para esta app es una crítica más profunda que un número mal calibrado. No dice
«el número está mal»: dice **«el número correcto no alcanza»**.

### 4.5 La conversión de la carga, y por qué cierra

Capacidad de pastoreo calculada: promedio **42 kg de peso vivo/ha**, para
sostener al animal **desde el final de la estación de crecimiento hasta la
lluvia siguiente**, de junio a enero: **ocho meses, no doce**.

- Vaca de 450 kg → 450 / 42 = **10,7 ha por animal**
- Consumo EV de la app: 3.618,6 kg MS/año → 2.412 kg en ocho meses
- 2.412 / 10,7 = **225 kg MS/ha consumidos**
- Producción aprovechable medida: 454 kg/ha → utilización **50 %**

Y el 50 % es exactamente el criterio declarado del ensayo: que ninguna especie se
pastoree más del 50 % del volumen durante la estación de crecimiento. **La cuenta
cierra**, lo que valida la conversión.

### 4.6 La crítica namibia al concepto, textual

Del primario de vegetación: el mapa de capacidad de pastoreo de 1979, basado en
opinión experta, se considera desactualizado, «mainly because the concept of
carrying capacity has since changed from a fixed rate per area to a biomass
concept, which is an (annually changing) estimate of the amount of fodder
produced during the previous season's rainfall».

Eso es una crítica directa a `prodForrajera`, que deriva el forraje de la lluvia
**media** y no de la del año. Queda anotado; el motor no se tocó.

---

## 5. Las tres decisiones de aptitud, y la cuarta

### `pasturas: 20` — conservado, razón nueva

Es la cuarta ficha del reino que conserva el número del bioma, pero la primera
que lo conserva **por la razón del bioma y no sólo por una vecina**: esto es
sabana de verdad, el pastoreo extensivo es el sistema nativo, la ruta de
migración de los grandes herbívoros pasaba por acá, y la primera de las tres
acciones prioritarias de One Earth nombra el **pastoreo rotativo**.

Por qué no baja pese a todo lo de arriba: el delta expresa si el uso es
apropiado, y lo es. Lo que está mal es la **cantidad** de animales, y la cantidad
no es lo que este número dice. Mezclarlas sería confundir el modificador de
aptitud con el motor de forraje.

Tres cosas concretas antes de cargar, que la razón escribe: 45 kg PV/ha ya es
demasiado y el ensayo lo dice; la capacidad calculada son 42 kg PV/ha por ocho
meses (≈10,7 ha/vaca); y en Namibia la carga fija por hectárea se considera un
concepto superado.

### `huerta: -20` — agregado

Analogía declarada con el 64, el miombo seco y el mopane. La evidencia de acá es
**más dura** que la de los tres, pero no hay base cuantitativa para separarla, y
no se inventa un −25 sin la regla del número. Cuatro mecanismos:

1. **La helada, contada.** 8 días/año en el sur del área y 2 en el norte según el
   primario; dos medias mensuales bajo cero medidas por la app. La mitad de las
   noches de junio de un año promedio hielan en Gam y en Eiseb.
2. **Dos suelos, dos problemas.** Sobre Arenosol, lo de FAO: CIC y retención
   bajas, materia orgánica que no se estabiliza. Sobre Calcisol, la calcreta a
   poca profundidad: un piso duro para la raíz y para la pala.
3. **La lluvia decide el cultivo, no la textura.** Con 405 a 520 mm, el maní
   (600 mm en el catálogo) y el bambara (750) no entran, y son justo los dos
   cultivos de arena por excelencia que el 64 declara. Entran el mijo perla
   (350) y el caupí (400), que es lo que el Atlas de Namibia documenta en estas
   arenas.
4. **El barbecho forzado.** Nutrientes agotados en 3-4 temporadas, desmonte de
   monte virgen para la chacra nueva, 20.000 km² desmontados contra 3.000
   cultivados en un año cualquiera, y «es casi imposible» que las plantas
   indígenas vuelvan.

### `forestal: 0` — sube desde −10, por un motivo nuevo

El −10 está escrito sobre forestar un pastizal, y acá la cobertura nativa incluye
árboles: la fuente la llama bosque, los dominantes están nombrados uno por uno,
hay doseles de 6-8 m al 12 % en el hardveld y de 40-60 % en los bosques cerrados
de *Terminalia prunioides*, y **hay un uso forestal con mercado**: la cosecha de
postes de alambrado de *Terminalia sericea* como ingreso extra.

**Por qué no sube a +5 como el miombo seco, y acá el motivo es nuevo en el
catálogo:** el problema de esta ecorregión no es que falten leñosas, es que
sobran. El espesamiento arbustivo se considera **alto** y está listado junto con
el sobrepastoreo y los fuegos como una de las tres amenazas. Premiar la
forestación donde el avance leñoso ya es el problema sería recomendar más de lo
que está fallando.

El 0 dice las dos cosas: cosechar madera nativa es legítimo, y plantar leñosas
para ganar cobertura es la herramienta equivocada acá. La cobertura que falta es
la del pasto.

### `reserva: 15` — agregado

**Primera vez que este catálogo agrega un `reserva` positivo sobre una base
económica y no normativa.** Tres sostenes:

1. El objetivo de conservación del 91 %, el más alto del reino.
2. Vegetación mayormente intacta y ya bajo figuras que funcionan: áreas
   protegidas, conservancies de Eiseb y Omuramba Ua, bosques comunitarios de
   Nyae Nyae y Ondjou, Ramsar del Okavango en Botsuana. La segunda acción
   prioritaria de One Earth es desarrollar más de eso.
3. **El número que lo vuelve una decisión y no una declaración:** cerca de 700
   establecimientos sobre más de 3,5 Mha registrados para caza de trofeo en
   Namibia, y conservancies que manejan más de 10 Mha de tierra comunal
   obteniendo ingreso de la caza, con el valor del animal de trofeo excediendo
   por mucho el de la carne local. La caza de trofeo remueve menos del 1 % del
   stock nacional por año, menos que la tasa normal de crecimiento poblacional.

Por qué no sube más que 15: el pastoreo extensivo también es nativo y también es
legítimo acá. La reserva es un uso excelente, no el único que la ecorregión
banca.

---

## 6. La regla de manejo que sale de la ficha

Del primario, textual, y es lo más claro de todo el lote:

> para asegurar el uso sostenible de la tierra en el área es esencial que se
> mantenga una buena cobertura vegetal, sea dominada por pasto, por arbusto o por
> árbol

**No importa qué cubre. Importa que cubra.** Y el motivo está en el ciclo que la
fuente describe: sobrepastoreo + sobreuso leñoso + fuegos → suelo expuesto →
erosión eólica **y desnitrificación** (la superficie descubierta se calienta más
de día) → menos nutrientes → menos cobertura. Retroalimentación biológica hacia
la desertificación, en un ecosistema que se predice que se va a aridizar y a
convertirse en un mar de arena móvil en medio siglo.

---

## 7. Lo que la ficha dice de obra

El agua superficial es escasa, y el drenaje del sandveld está restringido a pans
y valles secos, presentes sólo después de la lluvia.

Un **omuramba** es «a shallow watercourse with no visible gradient» (King 1963),
y esos valles tienen calcretas y crestas de caliza expuestas o subyacentes. Las
**pans** que forma el escurrimiento limitado tienen arcillas grises a arenas
grises.

O sea: las dos únicas formas de juntar agua en la superficie están las dos
asociadas a que abajo haya algo que no sea arena. **Caer sobre Calcisol o sobre
Arenosol cambia la obra**, y acequia mide eso en el punto.

---

## 8. Las dos arenas, otra vez y por otro autor

Leser (1972), citado por el primario: arenas **amarillas de grano grueso** en las
planicies y arenas **rojizas de grano más fino** sobre las dunas fósiles.

Es la misma distinción por tamaño de grano que Martin hizo en 1939 para el 64
(20 % vs 50 % de arena fina en los primeros 30 cm), encontrada por un autor
independiente treinta años después y en la ecorregión de al lado. Dos fuentes
que no se citan entre sí llegan al mismo criterio: **el tamaño de grano del
primer palmo es lo que separa dos suelos.**

---

## 9. Los alambrados veterinarios

El hecho central de la ficha, y es una decisión humana y no un proceso natural.
Los brotes de fiebre aftosa de los años cincuenta llevaron a levantar cientos de
kilómetros de cordón veterinario, muchos cruzando la ecorregión, para aislar el
ganado del búfalo salvaje, que se creía el portador principal. Siguen hoy. Cortan
la migración del ñu y del hartebeest del Kalahari al Okavango y **por eso sus
poblaciones colapsaron**. Las redes que cruzan Botsuana desorganizaron además las
de cebra y búfalo.

Guepardo: **296 individuos** estimados en toda la ecorregión.

La tercera acción prioritaria de One Earth es directamente una decisión de
alambrado: reevaluar los cordones, sacar los que no hagan falta, y donde haga
falta usar diseños que dejen pasar al elefante sin dejar pasar al búfalo.

Para un predio: cualquier cosa que se alambre acá se suma a esa red.

---

## 10. Fuentes verificadas

| Constante | Qué aporta | https |
|---|---|---|
| `ONE_EARTH_47` | identidad, clima, vegetación, fauna, amenazas, acciones | ✓ |
| `STROHBACH_KALAHARI` | 451 relevés, 13 asociaciones, sandveld/hardveld, días de helada, geología, degradación, crítica al concepto de carga | ✓ |
| `SPOTLIGHT_70` | rinde contra lluvia media de tres períodos | ✓ |
| `SPOTLIGHT_72` | capacidad de pastoreo y producción por especie | ✓ |
| `SPOTLIGHT_74` | distribución por especie a lo largo de la diagonal desde el aguada | ✓ |
| `ATLAS_NAMIBIA` (reusada) | cultivos, barbecho forzado, caza de trofeo | ✓ |
| `FAO_ARENOSOLES` (reusada) | química del Arenosol | ✓ |
| `SOILGRIDS` (reusada) | las siete mediciones de clase WRB | ✓ |
| `RESOLVE` (reusada) | los polígonos | ✓ |

El protocolo de cada URL se verificó **antes** de escribir, que es la lección que
el lote del 64 pagó cara.

Nota sobre `the-eis.com`: el primer intento de `curl` devolvió **HTTP 525** (fallo
de handshake TLS entre Cloudflare y el origen). El navegador in-app sí cargó el
PDF, y el reintento de `curl` bajó los cuatro folletos completos. Es un fallo
intermitente del servidor, no del protocolo: la URL es https y el recurso es
público.

---

## 11. Lo que quedó sin verificar, y por qué

- **El reparto de clases de suelo del polígono** (HWSD v2 / SoilGrids por área).
  Quinto lote seguido sin extraerlo. Esta vez hay siete puntos, que es más que
  nada, pero siete puntos no son un reparto y la regla del número se abstiene.
- **El rinde del 47 propiamente dicho.** Todo el dato de forraje es del 97. Lo
  que haría falta es una medición de producción herbácea en el sandveld del norte
  (Nyae Nyae, Otjituuo, Mangetti). El primario de vegetación tiene los relevés
  pero publica cobertura, no biomasa.
- **La carga de Nyae Nyae.** Un capítulo de libro de WCS da 20 ha/LSU
  extrapolados a 45.150 LSU sobre 903.000 ha, pero es una extrapolación teórica y
  no se leyó el primario completo. Sería la primera cifra de carga del polígono.
- **Botsuana.** Un estudio de un establecimiento de 10.000 ha en el sureste de
  Ngamiland da 12 ha/LSU recomendadas y 12,9 reales sobre «northern Kalahari tree
  savanna», que suena exactamente a esto, pero está tras pago en Taylor &
  Francis. Un informe de AHEAD estima 25 ha/LSU para Ngamiland entero por
  regresión NDVI calibrada contra el mapa sudafricano, que es un método indirecto.
- **El piósfero con sus distancias.** El Spotlight 74 mide la diagonal desde el
  aguada pero publica índices, no metros. La literatura secundaria da zona de
  sacrificio de 0 a 400 m, espesamiento arbustivo de 400 a 2.000 y reserva de
  pastoreo más allá de 2.000, pero el primario (Perkins y Thomas 1993) no se
  consiguió abierto y las distancias varían por sitio. No se escribió ningún
  número de distancia en la ficha.
- **El libro «Farming systems in Namibia»**, que según una búsqueda da 14,8
  ha/LSU para Otjozondjupa. Su PDF está en el mismo servidor que los Spotlight y
  el `curl` devolvió 525 las tres veces que se intentó; no se reintentó después
  de que los Spotlight salieran, porque los Spotlight ya daban mejor dato.

---

## 12. Faltantes del catálogo de especies, otra vez

Sin cambios respecto del lote anterior: siguen faltando **mijo africano**
(*Eleusine coracana*), **poroto de hábito arbustivo** (*Phaseolus vulgaris*) y
**tabaco** (*Nicotiana tabacum*). Este lote no agrega ninguno nuevo a la lista:
los dos cultivos que la fuente namibia nombra (mijo perla y los porotos
intercalados) ya existen en `ESPECIES`.

# Ficha del bosque mixto zambeziano-Limpopo (ECO_ID 66) — 16/12/2026

Quinta ficha del reino afrotropical y sexta ecorregión cubierta. Lote de una
ficha, como el encargo manda.

Lo que la distingue de las cuatro anteriores: **acá la carga ganadera no hay que
estimarla**. La publica el organismo nacional, para todo el país y por región
agroecológica, y hay además dos ensayos adentro del polígono medido.

---

## 1. Lo que la ecorregión es, leído por mí en One Earth

Abrí la página con el navegador de la app y la leí entera
(`https://www.oneearth.org/ecoregions/zambezian-limpopo-mixed-woodlands/`).

| Dato | Valor |
|---|---|
| Superficie | 18.342 mil ha |
| Bioregión | AT11, Greater African Subequatorial Savannas & Mixed Woodlands |
| Países | Botsuana, Malawi, Zambia, Mozambique, Zimbabue |
| Objetivo de conservación | 21 % |
| Nivel de protección | 9 (el más alto de las cinco fichas africanas) |
| Lluvia | 450 a 710 mm, de noviembre a abril |
| Temperatura media anual | 18 a 24 °C |
| Elevación media **según la fuente** | 200 a 600 m |

Textual, lo que importó:

- «Elephant browsing activity and fire are the two major natural factors shaping
  the vegetation and associated fauna».
- «The steep population declines in elephants and other browsing herbivores due
  to uncontrolled hunting and ivory poaching during the Mozambique civil war in
  the 1970s resulted in 35 years of woodland expansion in Gorongosa National
  Park.»
- «mopane soils generally possess an impervious zone of accumulation».
- «Vegetation grows on fertile, well-drained, and slightly basic soils at
  elevations intermediate to the river valleys and uplands.»
- «one of the most important areas for large mammal diversity and biomass in
  southern Africa».
- 11.120 elefantes en Gonarezhou y 777 en Liwonde, en 2014.

**No publica capacidad de carga, ni producción de forraje, ni cultivos.**

## 2. El desajuste entre la prosa de la fuente y su propio polígono

Es lo primero que la ficha declara y la primera cosa que estos tests fijan.

| Punto | Coordenada | ECO_ID medido | Altura (SRTM 30 m) |
|---|---|---|---|
| Estación de Investigación de Matopos | 28,50 E / 20,40 S | **66** | 1.343 m |
| Gweru, Midlands, Zimbabue | 29,82 E / 19,45 S | **66** | 1.412 m |
| Nyimba, Zambia | 30,82 E / 14,55 S | **66** | 721 m |
| Makoholi, Masvingo | 30,78 E / 19,84 S | 42 | — |
| Marondera (Grasslands) | 31,48 E / 18,19 S | 42 | — |
| Harare | 31,05 E / 17,82 S | 42 | — |

One Earth describe los pisos de los valles, de 200 a 600 m. El polígono abarca
también el middleveld de Zimbabue, a más de 1.300. Quien complete la ficha
leyendo la fuente le va a describir a un predio de 1.400 m un paisaje de valle.
Es el mismo tipo de hallazgo que el del lote del miombo, donde la prosa de One
Earth pisaba «over central Zimbabwe» y Gweru daba 66 mientras Harare daba 42.

## 3. La carga, que es lo nuevo del lote

### 3.1 La escalera oficial, verificada en el primario

Ministerio de Tierras, Agricultura, Pesca, Agua y Reasentamiento Rural de
Zimbabue, «Livestock Production Manual for Zimbabwean Farmers» (2021), compilado
por la rama de Capacitación e Información de Agritex. Bajé el PDF (102 páginas)
y extraje el texto con `pypdf`. **Página 7 de 102**, textual:

> «Carrying capacity of veld being grazed is based on agro-ecological regions and
> veld type. A general guide is given below based on natural regions»

| Región Natural | Capacidad de carga (ha/LU) |
|---|---|
| I | 3 |
| II | 4 |
| III | 5 |
| IV | 8 |
| V | 12 |

Con la nota: «1 Livestock Unit (L.U) is equivalent to 500kg» y «Stocking rates
should be managed to maximize production per head».

### 3.2 Lo que cuesta pasarse, medido en Matopos entre 1978 y 1982

ILCA, «Livestock systems research manual», vol. 1, Working Paper 1, diciembre de
1990, Addis Abeba. Sección 1, Módulo 5, **Tabla 1A**, que el servidor de la FAO
sirve en `https://www.fao.org/4/x5469e/x5469e08.htm`. El dato original es de
Zimbabwe Government (1984), «South Matabeleland: Provincial background
information on agricultural human and water resources», ARDA, Harare.

| Indicador | 3,6 ha/cabeza | 8,1 ha/cabeza |
|---|---|---|
| Tasa de concepción | 57 % | 73 % |
| Peso del ternero a 270 días | 145 kg | 180 kg |
| Mortalidad de vacas | 2,9 % | 1,7 % |
| Mortalidad de terneros pre-destete | 8,6 % | 4,5 % |

**Lo que el ensayo enseña y la ficha dice:** el costo de la sobrecarga no es que
se mueran los animales —la mortalidad de vacas sube de 1,7 a 2,9 %, que es
poco—, es que **nace menos de la mitad del ternero que podría nacer y el que
nace sale treinta y cinco kilos más liviano**. Esa es la forma en que un error
de carga se paga, y es invisible en el primer año.

La misma tabla publica un «Total milk yield (kg)» de 1.548 contra 752, que va
para el lado contrario que todo el resto. La fuente no aclara si es por vaca o
por lote, y por vaca no cerraría. **No se usa.**

### 3.3 El ensayo de diez años, y la advertencia que corrobora

Moyo, Dube, Moyo y Nesamvuni (2020), «Heavily stocked 5-paddock rotational
grazing effect on cross-bred Afrikaner steer performance and herbaceous
vegetation dynamics in a semiarid veld of Zimbabwe», International Journal of
Agricultural Sciences 10(11):1-9. Leí el resumen en la página del editor; el
texto completo está sólo en un PDF que el sitio no entrega (tres rutas probadas,
las tres devuelven la SPA en HTML).

Del resumen: diez años en Matopos, dos áreas de 45 ha con 30 animales cada una,
una dividida en cinco potreros de 9 ha, carga **0,4 LU/ha** (= 2,5 ha/LU),
presentada por los autores como carga alta que imita las áreas comunales.
Biomasa, cobertura basal y abundancia de decrecientes no difirieron entre
sistemas salvo en *Themeda triandra*, *Setaria incrassata* y *Panicum
novemnerve*; sí difirieron entre años. **La ganancia máxima media de los novillos
fue mayor bajo pastoreo continuo.**

Esto no es un choque: es una **corroboración local de una advertencia que la app
ya hace con una fuente del hemisferio norte**. `lib/manejos.ts` abre con Holechek,
Gomez, Molinar y Galt (1999) —«research shows stocking rate reductions from heavy
to conservative, have much higher probability of increasing grazing capacity»— y
concluye que acertarle a la carga rinde más que rotar. Hasta hoy ese argumento
venía prestado de pastizal norteamericano. Ahora está medido en África austral,
con bovinos Afrikaner y diez temporadas.

## 4. El cuarto choque con `prodForrajera`, y el más duro

La cuenta, con todo atado al código y declarada como composición propia:

1. NASA POWER (climatología, `PRECTOTCORR`) sobre 28,50 E / 20,40 S:
   **585 mm/año**. Coherente con los 450-710 de One Earth.
2. `prodForrajera(585)` → **3.000 kg MS/ha/año** (escalón `< 700`).
3. `bandaUso(585)` → banda **árida** (585 < 635 mm = 25"), uso inicial **0,40**.
4. 3.000 × 0,40 = **1.200 kg/ha aprovechables**.
5. `consumoEV_kgMS_dia(1,87)` = 18,54 / 1,87 = 9,914 kg/día → **3.618,6 kg/año**.
6. 1.200 / 3.618,6 = 0,3316 EV/ha → **3,02 ha por animal**.

**Tres hectáreas por unidad es lo que el ministerio publica para la Región
Natural I**, la de más lluvia y mejor suelo del país, sobre un sitio de 585 mm.
Está por debajo de las 8 de la Región IV y a un paso de las 2,5 que el ensayo de
diez años usó como tratamiento de sobrecarga declarada.

Dos honestidades que van escritas en la ficha:

- **La composición es mía**, no un resultado publicado. Lo publicado son los
  tres insumos.
- **Las unidades no son la misma**: la LU del manual son 500 kg de animal y el
  equivalente vaca de acequia está definido en energía (18,54 Mcal EM/día),
  sobre una vaca de 400 kg con su ternero. Pero **la diferencia va en contra de
  la app**: su unidad come menos y aun así pide menos hectáreas. No convertí
  entre las dos, porque el requerimiento no escala lineal con el peso y una
  conversión inventada sería exactamente el número plausible que la casa prohíbe.
- **En qué región natural está Matopos no lo verifiqué**, así que la ficha no lo
  afirma. Lo que afirma es más fuerte y no lo necesita: 3 ha es el valor de la
  Región I, sea cual sea la región de Matopos.

Van cuatro choques documentados: miombo húmedo, miombo seco, bushveld central y
éste. **El motor no se toca desde una formación.**

## 5. Los cultivos, que son lo otro nuevo

Primera ecorregión del reino con rendimientos agrícolas medidos por hectárea.
Fuente: Chavula, Feyissa, Sileshi y Shepande (2025), «Factors Influencing
Climate-Smart Agriculture Practices Adoption and Crop Productivity among
Smallholder Farmers in Nyimba District, Zambia», F1000Research 13:815 versión 3
(PMC12371323). La constante `NYIMBA` ya estaba en el archivo, citada **prestada**
por las fichas del miombo; acá se usa por derecho propio.

194 hogares, 12 aldeas, 339 parcelas, temporada 2021-2022.

| Cultivo | Parcelas | Rendimiento medio (kg/ha) | Desv. | Mín | Máx |
|---|---|---|---|---|---|
| Todos | 339 | 1.316,60 | 1.214,13 | 106,67 | 11.630,67 |
| Maíz | 173 | **1.682,54** | 1.325,87 | 119,00 | 11.630,67 |
| Maní | 85 | 822,90 | 547,88 | 106,67 | 2.500 |
| Girasol | 61 | 962,79 | 437,38 | 300 | 2.000 |
| Soja | 14 | 808,40 | 426,74 | 200 | 1.740 |

Frecuencia de siembra (387 registros): maíz 194 (50,13 %), maní 99 (25,58 %),
girasol 69 (17,83 %), soja 16 (4,13 %), batata 3, caupí 2, bambara 2, algodón 1,
mijo 1.

Prácticas (339 parcelas): pozo de siembra 61 (17,99 %), policultivo 50 (14,75 %),
labranza cero 34 (10,03 %), subsolado en línea 32 (9,44 %), rotación 18 (5,31 %),
estiércol 11 (3,24 %), callejones 9 (2,65 %), contorno 6 (1,77 %), compost 5
(1,47 %), rastrojo 2, bordos 2. **El 49,26 % de las parcelas no usa ninguna.**

Efecto medido por emparejamiento de puntajes de propensión: **+20,2 %** en el
conjunto (p = 0,027) y **+21,5 %** en maíz (p = 0,035).

Finca media 3,40 ha, cultivada 1,83 ha, 100 % tenencia consuetudinaria.

### 5.1 El reparo que la fuente obliga a declarar

El trabajo publica el rango de coordenadas del distrito —13°30′ a 14°55′ S,
30°48′ a 31°48′ E— y **no la posición de cada aldea**. Medí el rango:

| Punto | ECO_ID |
|---|---|
| Centro del rango (31,30 E / 14,21 S) | **66** |
| Centro administrativo (30,82 E / 14,55 S) | **66** |
| Esquina NO (30,81 / −13,51) | 65, mopane |
| Esquina NE (31,79 / −13,51) | 65, mopane |
| Esquina SO (30,81 / −14,92) | 42, miombo seco |
| Esquina SE (31,79 / −14,92) | 39, miombo húmedo |

El distrito cruza cuatro ecorregiones. Eso **explica** la descripción de la
fuente, que nombra cuatro formaciones juntas (miombo seco, mopane, munga y
ripario) y no una. La atribución al 66 es de la mayor parte del distrito, no una
certeza aldea por aldea, y así está escrita.

### 5.2 Los ocho que entraron y los tres que no

Entraron: `maiz_tropical`, `mani`, `girasol`, `soja`, `batata`, `caupi`,
`bambara`, `algodon`.

Quedaron afuera, con el motivo:

- **`mijo` (mijo perla, *Pennisetum glaucum*).** La fuente nombra *Eleusine
  coracana*, el mijo africano, que es otra especie con otro ciclo y otro
  requerimiento de agua. Es la misma decisión que tomó la ficha del miombo
  húmedo, y acá queda fijada por test. El mijo africano **sigue faltando en
  `lib/especies.ts`**.
- **Banana (*Musa* sp.).** La prosa la lista entre «the major crops grown», y la
  tabla de 387 registros **no tiene una sola parcela de banana**. Es una
  contradicción interna de la fuente y se resuelve del lado de lo medido.
- **Poroto (*Phaseolus vulgaris*).** La prosa lo nombra como «haricot bean» y la
  tabla no lo registra; además el catálogo sólo lo tiene como `poroto_trepador`
  de milpa. El poroto de hábito arbustivo sigue faltando, igual que después del
  lote del miombo.

## 6. Las tres decisiones de aptitud

1. **`pasturas +20`, conservado, razón nueva.** Tercera vez seguida que el
   número del bioma no se mueve. Es la misma clase de movimiento que el bushveld
   —razón verdadera a la que le falta la magnitud—, con la diferencia de que acá
   la magnitud la publica un ministerio.
2. **`forestal −10`, conservado, razón nueva.** El bioma dice que forestar una
   sabana le cambia el régimen de fuego y agua. Acá el argumento va al revés de
   la intuición y está medido: la leñosa **no falta**, avanza sola cuando se saca
   el ramoneador, y los 35 años de expansión del bosque en Gorongosa son el caso.
   Un predio no tiene elefantes.
3. **Sin modificador de `huerta`, a propósito, y por una razón distinta de la del
   bushveld.** En el bushveld eran dos suelos opuestos a 150 km. Acá el motivo es
   que el rango de lluvia de la propia ecorregión —450 mm en la fuente
   continental, 600 a 900 en el extremo zambiano— cruza dos de las tres bandas de
   uso de la app, y acequia ya le mide la lluvia y el suelo al predio. Un número
   único afirmaría para los 450 lo mismo que para los 900.

Y una cuarta que es una no-decisión y conviene dejar escrita: **no se declaró
`reserva`**, pese a que la ecorregión está a 9 % de protección contra un objetivo
de 21 % y es de las más importantes del continente para mamíferos grandes. El
patrón del catálogo es claro: los 56 deltas de `reserva` que existen se
justifican con un **mecanismo del predio** —la costra que se rompe con una
pasada, el pulso de inundación que un canal cancela, la turba que suelta su
carbono—, no con el estatus de conservación de la ecorregión. El déficit de
protección del 66 es una política de conservación, no un mecanismo del predio, y
meterlo en un motor de aptitud sería cambiarle el significado al campo.

## 7. Las fuentes, verificadas una por una

| Fuente | Estado | Qué dio |
|---|---|---|
| One Earth 66 | 200, leída entera por mí | tamaño, países, bioregión, clima, protección, elefantes y fuego, Gorongosa, el horizonte impermeable, fauna, amenazas |
| Manual del Ministerio de Zimbabue 2021 | 200, PDF de 102 pág., extraído | **la escalera de carga de 3 a 12 ha/LU, pág. 7, con la LU en 500 kg** |
| ILCA 1990, Módulo 5, Tabla 1A | 200 en la ruta canónica de FAO | **las dos cargas de Matopos 1978-82 y lo que costó pasarse** |
| Moyo et al. 2020 (Mahiye) | resumen servido; **texto completo no entregado** | diez años, 0,4 LU/ha, el rotativo que no mejora nada, las tres decrecientes |
| Nyimba (PMC12371323) | 200, leída por mí | rendimientos por hectárea, frecuencias de siembra, once prácticas, +20,2 %, suelos del distrito |
| RESOLVE FeatureServer | 200 | las doce coordenadas resueltas de este lote |
| NASA POWER | 200 | los 585 mm de Matopos |
| OpenTopoData SRTM 30 m | 200 | las tres alturas |

## 8. Lo que quedó sin verificar, y por qué

- **El texto completo del ensayo de diez años de Matopos.** Tres rutas probadas
  en el sitio del editor y las tres devuelven la aplicación de página en HTML en
  vez del PDF. Del resumen salió todo lo que la ficha afirma; lo que falta es la
  **biomasa en kg MS/ha**, que sería la primera medición de forraje del reino
  apta para `forrajeMedido.ts` y la que convertiría el choque de composición
  propia en un contraste directo. Es el pendiente más valioso de este lote.
- **En qué Región Natural está Matopos.** El manual publica la escalera pero no
  define las regiones por lluvia ni trae el mapa en texto. La ficha no lo
  afirma.
- **El reparto de clases de suelo del polígono** (HWSD v2 / SoilGrids), que
  destrabaría la regla del número. Tercer lote seguido en que se abstiene.
- **La magnitud de la pérdida de capacidad por densificación leñosa** en esta
  ecorregión. Está publicado el hecho, no el número.
- **El original del manual en un dominio del gobierno de Zimbabue.** El ejemplar
  que abre es un espejo en un sitio de noticias del país. El documento es del
  Ministerio y lo dice en su portada; la URL es la que efectivamente entrega el
  PDF.

## 9. Lo que sigue del bloque 1

64 Baikiaea (el bosque de teca sobre arena del Kalahari, que es la otra formación
zambeziana grande sin cubrir y la que el test ahora señala), 48 Limpopo lowveld,
47 Kalahari Acacia, 40 y 41 Drakensberg, 53 Sahel, 43 y 62 Sudanian, 44 Guinean,
52, 58 y 63 Congolian forest-savanna, 61 Victoria Basin, 51, 57 y 55
Acacia-Commiphora, 54 Serengeti volcanic, 50 Masai, 45 Horn of Africa, 35 Angolan
scarp, 49 Mandara, 46 Itigi-Sumbu, y 37 y 60 (islas).

Y un pendiente propio de este lote, fuera de la ficha: **las once prácticas de
Nyimba con sus frecuencias y su +20,2 % son material de
`lib/practicasHistoricas.ts`**, fechado (encuesta 2021-2022) y sin dueño
declarado, que es exactamente la forma que ese catálogo pide. Quedó afuera para
no pasarse del lote de una ficha.

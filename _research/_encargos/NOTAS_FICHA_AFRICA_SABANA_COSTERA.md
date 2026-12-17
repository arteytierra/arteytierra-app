# Ficha de ecorregión: sabana inundable costera zambeziana (ECO_ID 75)

Lote del 17/12/2026, el segundo del día. Undécima ficha del reino Afrotropic y
**segunda del bioma 9**, tomada inmediatamente después de su vecina, el 76,
porque el test de aquélla la señalaba como el hueco contiguo.

La conclusión del lote, en una línea: **son la misma familia, el mismo río y
biomas idénticos, y casi todo lo demás es distinto.** Tomarlas juntas fue la
decisión correcta, no por eficiencia sino porque cada una explica a la otra.

---

## 1. Identidad

| dato | valor |
|---|---|
| ECO_ID | 75 |
| Nombre RESOLVE | Zambezian coastal flooded savanna |
| Bioma | 9 — Flooded Grasslands & Savannas |
| Reino | Afrotropic |
| **Bioregión (One Earth)** | **AT7, East African Coastal Forests** (la del 76 es AT11) |
| Superficie declarada | 1.947.000 ha (19.470 km²) |
| **Superficie medida** | **19.429 km² en 3 parches** (0,21 % menos) |
| Países | Mozambique, uno solo |
| **Objetivo de conservación** | **70 %** — el más alto del catálogo |
| **Nivel de protección** | **10 sobre 10** — el máximo de la escala |
| Primera publicación de la fuente | 23/09/2020 |

### 1.1 Tres parches, un país

| % | km² | centro | sistema |
|---|---|---|---|
| **72,6** | 14.112 | 36,238 E / 18,207 S | delta del Zambeze |
| 18,6 | 3.619 | 34,538 E / 19,488 S | Pungwe y Buzi (el sistema de Beira) |
| 8,7 | 1.698 | 34,717 E / 21,143 S | Save y Govuro |

Los tres centros, consultados como punto, devolvieron **75**. Es la primera vez
en ocho lotes que los centros de parche aciertan todos: en el 76, uno de doce
cayó afuera de su propio parche.

### 1.2 El contraste con la vecina, que es el dato

| | 75 | 76 |
|---|---|---|
| parches | **3** | **85** |
| superficie | 19.429 km² | 202.778 km² |
| países | 1 | 7 |
| **altura** | **2 a 31 m** | **265 a 1.219 m** |
| bioregión | AT7 (bosques costeros) | AT11 (sabanas subecuatoriales) |
| vecino medido | **28** (bosque costero, bioma 1) | 64, 66, 39, 42 (arbolado seco) |
| lluvia | 702 a 1.198,5 mm (×1,7) | 531,7 a 1.415,5 mm (×2,7) |
| bandas de `bandaUso` | **una** (húmedo) | dos (árido y húmedo) |
| objetivo de conservación | 70 % | 53 % |
| protección | 10/10 | 9/10 |
| huerta | **−25 (endurece)** | **−10 (afloja)** |
| pasturas | **0 (baja)** | **+10 (sube)** |
| reserva | +30 | +25 |

La bioregión declarada no era un detalle administrativo: **la medición le da la
razón**. El vecino de casi todo el borde es el 28, bosque y arbolado costero del
Swahili austral, un bioma 1. El 76 limita con arbolado seco; el 75 limita con
selva costera.

### 1.3 Una afirmación geométrica de la fuente que resiste

One Earth dice que el delta penetra «up to 120 km inland». Suena a redondeo. Un
punto a esa distancia de la costa, pasado Caia (−18,100 / 35,400), **devuelve
75**; otro apenas más al norte (−17,820 / 35,330) devuelve 66. **La fuente
acierta el dato que parecía más blando.**

### 1.4 Lo que no resiste: el polígono no llega al mar

**Diez de los treinta y tres puntos relevados caen en un hueco sin ecorregión
ninguna**, y no están repartidos al azar: son todos los de la boca del Zambeze
y la franja costera.

| punto | altura SRTM | suelo |
|---|---|---|
| Zambeze Chinde | 5 m | Gleysoles 17 % |
| Chinde +0,1 tierra adentro | — | — |
| Chinde margen oeste | — | — |
| Zambeze boca media | — | — |
| Pungwe estuario | 24 m | Arenosoles 21 % |
| Beira ciudad | 6 m | Planosoles 15 % |
| Beira +0,05 tierra adentro | — | — |
| Save boca | 2 m | **sin clasificación** |
| Save margen norte | — | — |
| Machanga | 3 m | Gleysoles 15 % |

**No es el consultor fallando**: el script arreglado en el lote anterior
distingue el error del servicio de un vacío verdadero, y los diez vinieron como
`FUERA DE TODO POLIGONO (verificado)`, con `features` presente y vacío. Y no es
mar abierto: cuatro de cinco devuelven suelo y tienen altura SRTM positiva.

Lo que queda es un hecho del dataset: **una ecorregión llamada costera cuyo
polígono se detiene antes de la costa.** La explicación probable es que RESOLVE
trate el manglar y la zona intermareal en otra capa —el catálogo ya tiene un
bioma de manglar, con sus propios modificadores—, pero eso no lo verifiqué y por
eso la ficha afirma lo medido y no la explicación.

**Consecuencia práctica, que es lo que importa:** un predio en Chinde, en Beira
o en la boca del Save no recibe esta ficha ni ninguna otra. Cae al bioma global.

### 1.5 El parche austral está embebido en otra ecorregión

El del Save y el Govuro, 8,7 %, tiene su centro en 75 y **todo lo que lo rodea
devuelve otra cosa**: Save delta 28, Govuro 28, Machanga interior 28, Inhassoro
28, Save interior 42, Save río arriba 42, y la boca y la margen norte en el
hueco. Es un parche chico metido dentro del bosque costero.

### 1.6 El relevamiento

**33 coordenadas, cero errores del servicio.** Es la segunda tanda con el
consultor robusto (`resolve-punto.py`, escrito en el lote del 76) y van 79
coordenadas seguidas sin un solo falso negativo. Antes de ese arreglo, ocho de
veintiuna salían mal.

**Adentro (14):** los tres centros, Marromeu reserva, Zambeze Luabo, Zambeze
boca norte, Marromeu norte, Zambeze Mopeia, Quelimane, Pungwe medio, Pungwe
margen norte, Beira norte (Dondo), Caia a 120 km, vértice oeste del delta.

**Otras ecorregiones (9):** Caia control 66 · Gorongosa 66 · Buzi bajo 28 ·
Save delta 28 · Govuro 28 · Inhassoro 28 · Machanga interior 28 · Save río
arriba 42 · Save interior 42.

**Hueco (10):** los de §1.4.

---

## 2. Lo medido

### 2.1 Altura (OpenTopoData, SRTM 30 m)

**De 2 a 31 m.** No hay un solo punto por encima de 31. El ápice del delta
(Mopeia) está a 31 m, Marromeu a 12, el centro del delta a 6, el Pungwe a 5-6,
la boca del Save a 2.

Es **la ficha más baja y más plana del catálogo africano**, y explica sola por
qué la marea entra en la ecuación: con esa pendiente, el mar no necesita subir
mucho para entrar lejos.

### 2.2 Clima (NASA POWER, climatología)

| punto | mm/año | Tmed | oct-mar | meses <25 mm |
|---|---|---|---|---|
| **Save-Govuro** | **702,0** | 25,39 | 80,4 % | 4 |
| Machanga | 767,3 | 25,44 | 79,6 % | 4 |
| Beira | 894,8 | 25,47 | 78,8 % | 2 |
| delta (Marromeu, Luabo, boca N, Chinde) | 989,6 | 25,87 | 80,9 % | 3 |
| Pungwe estuario | 1.019,5 | 25,53 | 78,2 % | 2 |
| Pungwe (centro y medio) | 1.065,6 | 25,38 | 82,3 % | 3 |
| Quelimane | 1.118,5 | 25,88 | 80,6 % | 2 |
| delta centro y Marromeu norte | 1.180,6 | 25,79 | 82,1 % | 2 |
| **Zambeze Mopeia (ápice)** | **1.198,5** | 25,63 | 82,9 % | 2 |

**Rango: factor 1,7**, bastante más parejo que el 2,7 de la vecina. Extremos
térmicos: máximos de 46,6 y 47,4 °C, mínimos de 7,3 (Pungwe) y 9,7 (Mopeia).

**Quince puntos cayeron en nueve celdas de la grilla.** Cuatro puntos del delta
—Marromeu reserva, Luabo, boca norte y Chinde— devolvieron 989,6 mm idénticos, y
otros dos 1.180,6. Es el mismo fenómeno que Bangweulu en el 76 y que
Hluhluwe/Manyoni en el 48, pero mucho más marcado, y la razón es el tamaño:
**en una ecorregión de 19.429 km² la celda de POWER ya es del orden del rasgo
que se quiere medir.** Dato metodológico para los parches chicos que vienen.

**Contra las dos fuentes:**

- One Earth declara «800 a 1.400 mm». El Save mide **702**, por debajo del piso,
  y el máximo medido, 1.198,5, no llega al techo. **El intervalo erra por los
  dos lados a la vez**, que es lo que pasa cuando se escribe para una región y
  se aplica a un polígono.
- Beilfuss declara «1.000 mm en el ápice del delta a más de 1.400 mm en la
  costa». Medido: **ápice 1.198,5 y costa 989,6**. El gradiente va al revés del
  publicado. Son dos celdas distintas, así que la comparación es legítima, pero
  son sólo dos celdas: queda anotado como discrepancia, no como refutación.

### 2.3 Suelo (SoilGrids WRB, 4 clases)

| punto | clase dominante | prob. |
|---|---|---|
| Pungwe-Buzi centro | Gleysoles | 18 % |
| Marromeu norte | Vertisoles | 17 % |
| Zambeze Mopeia | Arenosoles | 17 % |
| Pungwe estuario | Arenosoles | 21 % |
| centro del delta | Lixisoles | 15 % |
| Quelimane | Arenosoles | 15 % |
| Beira | Planosoles | 15 % |
| Pungwe medio | **Fluvisoles** | 14 % |
| Save-Govuro | Cambisoles | 14 % |
| Marromeu reserva | Ferralsoles | 12 % |
| Zambeze Luabo | Gleysoles | 12 % |
| **Save boca** | **sin clasificación** | — |

**Ninguna clase dominante pasa del 21 %**, contra el 44 % de Vertisoles que
devuelve la vecina en Blue Lagoon. **El reparto sin ganador es la
información**: un sistema que deposita no se parece a sí mismo a dos
kilómetros, porque cada brazo y cada crecida dejaron su material.

Primera vez que **Fluvisoles** —el suelo aluvial por antonomasia— sale dominante
en el catálogo africano, y es coherente que sea acá.

Y un punto, la boca del Save, devuelve `wrb_class_name: null` con la leyenda
vieja (Durisols, Albeluvisols, Cryosols) en lugar de las clases, a 2 m de
altura: cae sobre lámina de agua. Es el tercer caso del catálogo, tras los dos
del 76.

**Esta ficha no aplica la regla del reparto de suelos**, y por el mismo motivo
que la vecina pero con un agregado: la limitante no la pone el grupo de suelo
sino el anegamiento **y la sal**.

---

## 3. La ley de este delta: la crecida que ya no viene

**Beilfuss, R. (2001)**, «Prescribed flooding and restoration potential in the
Zambezi Delta, Mozambique», Program for the Sustainable Management of Cahora
Bassa Dam and the Lower Zambezi Valley, International Crane Foundation. 78
páginas, leído completo.

**Nota de citado:** la portada dice `WORKING PAPER #3`, el cuerpo cita «Working
Paper #3» como *otro* documento, y la biblioteca que lo publica lo archiva como
el #4. El documento se contradice a sí mismo en su número de serie, así que la
ficha lo cita por autor, año y título.

### 3.1 La Tabla 4-10, que es el dato duro

Porcentaje de meses en que el caudal del Zambeze supera cada umbral, sobre un
modelo de 91 años:

| umbral | sin regular | regulado | factor |
|---|---|---|---|
| >12.000 m³/s | 0,5 % | 0,1 % | **5,0** |
| >10.000 m³/s | 0,9 % | 0,1 % | 9,0 |
| >9.000 m³/s | 1,6 % | 0,4 % | 4,0 |
| >8.000 m³/s | 2,6 % | 1,0 % | **2,6** |
| >7.000 m³/s | 4,4 % | 1,7 % | 2,6 |
| >6.000 m³/s | 6,9 % | 3,8 % | 1,8 |
| >5.000 m³/s | 11,9 % | 7,0 % | 1,7 |
| >4.000 m³/s | 19,1 % | 11,4 % | 1,7 |
| >3.000 m³/s | 31,0 % | 20,8 % | 1,5 |
| >2.000 m³/s | 45,5 % | 38,2 % | 1,2 |

**La crecida grande no desapareció: se volvió entre dos y cinco veces más
rara**, y cuanto más grande, más rara. Los caudales bajos casi no cambiaron, y
los de estiaje **se duplicaron**. Máximo no regulado: 13.698 m³/s en febrero de
1958. Kariba es de 1959 y Cahora Bassa de 1974; cerca del 90 % de la cuenca está
regulada.

La ficha afirma «entre dos y cinco veces» y el test lo verifica sobre los
umbrales altos, que son los que inundan el pastizal; el de 4.000 queda en 1,7 y
por eso la afirmación se limita explícitamente a la crecida grande.

### 3.2 El diagnóstico, que es la razón de los cuatro modificadores

Textual, de la introducción:

> «La productividad de la agricultura de recesión, la pesca y las tierras de
> pastoreo ha declinado. Invasión generalizada de especies leñosas en los
> pastizales del delta, retroceso de los manglares costeros, desplazamiento de
> la vegetación de humedal por especies de pasto macolloso de tierra alta menos
> palatables, y terrestrialización de los cauces abandonados.»

Cinco procesos, todos en curso, todos atribuidos a lo mismo.

### 3.3 El mecanismo de la sal

**La crecida grande lavaba las sales acumuladas.** Al espaciarse el lavado, la
sucesión va de vegetación de agua dulce a vegetación tolerante a la sal. Es el
mecanismo que esta ficha necesita y que el bioma 9 no contempla: el bioma
castiga la huerta porque la raíz no respira, no porque el suelo se salinice.

### 3.4 La prueba de que es reversible

Tras la crecida de 1978 —45 muertos, 200.000 desplazados, 60.000 ha de cultivo
destruidas— se observaron **aumentos marcados de búfalo del Cabo y de cobo sobre
el pastizal, y la leñosa invasora retrocedió del valle** (Chande y Dutton 1997).

Es la observación más valiosa del trabajo: **el deterioro se revierte, y se sabe
con qué se revierte.** Sin esto, la ficha diría que el pastizal está perdido;
con esto dice que está deprimido y que responde.

### 3.5 La cuenta económica

| concepto | valor |
|---|---|
| plantel de herbívoros mayores del Complejo de Marromeu | **>13 M USD** |
| camarón costero recuperable con más caudal | **+20 %, ~1.500 t/año, ~10 M USD/año** |
| valor conservador de la crecida restaurada | **~20 M USD/año** |
| venta de energía de Cahora Bassa | ~200 M USD/año |
| costo de un 10 % menos de generación | 20 M USD/año |

Las grandes crecidas vuelven cada ~20 años igual, porque el embalse no alcanza
para controlar las cabeceras.

---

## 4. Por qué el delta todavía funciona: el juncal

**Bento, Beilfuss y Hockey (2007)**, «Distribution, structure and simulation
modelling of the Wattled Crane population in the Marromeu Complex of the Zambezi
Delta, Mozambique», *Ostrich* 78(2):185-193, DOI
10.2989/OSTRICH.2007.78.2.12.92. Seis relevamientos aéreos, 1995-2001.

### 4.1 El hallazgo

La grulla caruncular (*Grus carunculatus*, vulnerable) come una sola cosa: los
tubérculos subterráneos de ***Eleocharis acutangula***, que **sólo se producen
después de que la planicie atraviesa un ciclo de inundación y bajante**. No
alcanza con que haya agua: hace falta el ciclo entero, porque el tubérculo se
forma en la bajante y porque el suelo tiene que quedar lo bastante penetrable
para que el ave lo saque.

De los **900 km² de camas de Eleocharis** del delta:

| | km² | % | agua que las inunda |
|---|---|---|---|
| al pie del **escarpe de Cheringoma** | **650** | **72** | **arroyos sin regular**, todos los años |
| sobre la planicie del **Zambeze** | 250 | 28 | el río regulado |

En las segundas, la producción de tubérculos y la penetrabilidad del suelo son,
textualmente, «extremadamente bajas». La densidad de grullas lo confirma con un
orden de magnitud:

| año | Cheringoma | Zambeze |
|---|---|---|
| 1999 | 0,12 aves/km² | 0,06 |
| 2000 | 0,15 | — |
| 2001 | **0,31** | — |

**El río que le da el nombre a la ecorregión dejó de ser el que la sostiene.**
La parte que todavía funciona es la que no depende de él.

Esto tiene una consecuencia operativa directa, y quedó escrita en la razón de
pasturas: **lo que hay que averiguar en el predio no es la lluvia, es de qué
depende el agua que lo inunda.**

### 4.2 La cifra más citada del lugar, bien leída

En 1990 se contaron **2.570 grullas, más del 30 % de la población mundial**. Es
el número que One Earth repite y el que haría de ésta una ecorregión
excepcional.

Los que la midieron advierten que era «likely an occasional flock from elsewhere
in southern Africa»: una sequía regional había dejado sin crecida a los demás
humedales y las aves se refugiaron acá. **La población residente son unas 120
parejas reproductoras.** One Earth lo dice bien —«a critical refuge... during
periods of drought»— pero la diferencia entre refugio de sequía y población
residente se pierde si uno cita sólo el porcentaje.

Las parejas crían cuando el agua sube y levantan los pichones mientras baja, de
modo que en un año sin crecida casi no hay intentos de cría.

### 4.3 Geografía del complejo

- **Complejo de Marromeu: 14.000 km²**, humedal Ramsar de importancia
  internacional. Reúne la Reserva Especial de Marromeu (reserva de búfalos), las
  coutadas 10, 11, 12 y 14, y las dunas y manglares de la costa.
- Cuenca del escarpe de Cheringoma que drena al complejo: **8.300 km²**. El
  escarpe llega a 394 m y es el lado oriental del Valle del Rift.
- Cuenca del Zambeze: 1.390.000 km² sobre ocho países.
- Delta: 18°00'–19°00' S, 35°00'–36°05' E.
- Sitio Ramsar del delta: **31.712 km²**, más grande que la ecorregión entera
  (One Earth). Marromeu Complex GMA: 1.500 km² (One Earth). Las tres cifras
  —1.500, 14.000 y 31.712— nombran cosas distintas y conviene no mezclarlas.

---

## 5. Las decisiones de aptitud

El bioma 9 da `reserva +20`, `huerta −20`, `pasturas +5`, y no declara
`forestal`. Las cuatro se declaran, y **tres de las cuatro van en dirección
contraria a las de la ficha vecina**.

### 5.1 `reserva` de +20 a **+30** — el techo del catálogo

Objetivo de conservación del **70 %** y protección **10 sobre 10**: los dos
valores más altos de las veinte fichas del reino, y el segundo es el máximo que
la escala admite. Más el Ramsar de 14.000 km² y el del delta, de 31.712.

Pero lo que decide el escalón es que **acá el daño que el bioma describe en
abstracto está medido, fechado y en curso**, con objetivos de restauración
publicados —20 % menos de cobertura leñosa, 10 % menos de acuática flotante, 5 %
más de manglar costero interior en cinco años—, que son la prueba de que alguien
ya cuantificó lo perdido.

El escalón no se inventó: **+30 tiene diez usos previos**, y el precedente
temático es el manglar, que lo tiene por ser «defensa de costa y guardería de la
pesca». Acá esa misma cuenta está hecha en dinero: 1.500 t/año de camarón.

### 5.2 `pasturas` de +5 a **0** — el contraste exacto con la vecina

El bioma da +5 porque «admite pastoreo estacional, en la ventana en que el bajo
escurre», y acá esa ventana **dejó de ser un hecho del clima para pasar a ser
una decisión de operación tomada a cientos de kilómetros**.

Tres hechos se suman: la Tabla 4-10; el reemplazo de la vegetación de humedal
por macollo expresamente menos palatable; y el búfalo del Cabo diezmado por la
caza ilegal tras la desecación de la planicie.

Es el contraste exacto con el 76, donde el mismo bioma sostiene **la carga más
alta del reino**, 3,4 y 2,6 ha/cabeza.

**No baja de cero** por §3.4: después de 1978 el recurso respondió rápido. Está
deprimido, no perdido.

**`pasturas: 0` es un valor, no una ausencia**, y es la parte más frágil de la
ficha: si alguien borra la entrada por parecer vacía, la ficha vuelve a heredar
el +5 y nada falla. Hay dos tests, uno de ellos sobre `componerAptitud` misma,
que hoy respeta el cero sólo porque pregunta por el objeto (`if (propio)`) y no
por el delta — un `if (propio?.delta)` se lo comería en silencio.

### 5.3 `huerta` de −20 a **−25** — endurece donde la vecina afloja

Es la primera ficha del catálogo que **endurece** una restricción del bioma, y
la vecina, del mismo bioma, es la única que la afloja. La diferencia no es de
criterio: es un factor que el bioma no contempla y que acá está documentado.

El suelo saturado ya está en la cuenta del bioma. Lo que se agrega es **la
sal**: el lavado se espació (§3.3) y la marea empuja agua salada tierra adentro
sobre una llanura de 2 a 31 m. Reducir la salinidad del suelo figura entre los
objetivos de restauración.

No baja más porque la agricultura de recesión existe y da de comer. La ficha no
dice que no haya huerta: dice que **el riesgo no se ve el primer año y no se
arregla drenando**, porque drenar en un delta regulado acelera la entrada de
sal.

### 5.4 `forestal −20` — el mismo número por el motivo contrario

El bioma no lo declara. El número coincide con el de la vecina y **la razón es
casi la opuesta**:

- En el 76: el árbol **no** prospera, porque el anegamiento estacional es lo que
  impidió que hubiera bosque.
- Acá: el árbol **sí** prospera, y eso es el problema. La invasión leñosa es el
  primer síntoma que la fuente enumera, y la prueba de que la gobierna el agua
  es que en 1978 retrocedió sola.

Plantar acá no cancela un pulso que el árbol no tolera: **acelera exactamente el
proceso que hay que revertir**, contra un objetivo publicado de reducir la
cobertura leñosa un 20 %.

No baja más porque dos leñosas de acá no son invasoras sino propias: la sabana
de palmera (*Borassus aethiopum*, *Hyphaene coriacea*) y el manglar costero,
cuya recuperación es uno de los objetivos del mismo programa.

### 5.5 Cultivos: los cuatro que van y el que no

`['arroz', 'coco', 'batata', 'yuca']`, verificados contra `especies.ts`.

**La caña de azúcar no se declara, y es deliberado.** Existe en el catálogo
(`cana_azucar`) y la fuente la nombra con todas las letras: sostiene «la
plantación de azúcar más grande de Mozambique», que «ha avanzado sobre áreas de
humedal afectando la calidad del agua». Es lo que avanzó sobre el humedal, no
una recomendación. Hay un test que verifica las dos cosas: que la especie existe
y que la ficha no la declara.

---

## 6. Dónde choca con el motor de forraje

Menos que en la vecina, y por un motivo que conviene no celebrar.

One Earth dice: «Flooding of the Zambezi has reduced since the construction of
the dams; **consequently, productivity of the alluvial plain is now largely
determined by rainfall**».

O sea: acá `prodForrajera(precip_mm)`, que es función de la lluvia del punto,
**mira la variable que efectivamente manda hoy** — y es exactamente lo contrario
de lo que pasa en el 76, donde la crecida gobierna y viene de otra cuenca. Pero
la razón de que la lluvia mande es que el sistema perdió su motor. El modelo
acierta porque el territorio se degradó hasta parecerse al modelo.

Los números dentro del polígono:

| punto | mm | `prodForrajera` | banda |
|---|---|---|---|
| Save-Govuro | 702,0 | 5.000 | húmedo (0,50) |
| delta (boca) | 989,6 | **7.000** | húmedo |
| Zambeze Mopeia | 1.198,5 | **7.000** | húmedo |

Dos observaciones:

1. **Toda la ecorregión cae en una sola banda de uso**, porque el mínimo medido
   (702) está por encima del corte árido/húmedo de 635 mm. La vecina cruza dos.
   Es el primer polígono del reino que no se parte en bandas.
2. **La escalera satura igual**: el ápice y la boca reciben los dos 7.000 con
   209 mm de diferencia.

Y hay un problema que ningún número de la app ve: los 7.000 kg/ha que imprimiría
en el delta son para un pastizal que la fuente describe **invadido por leñosas y
reemplazado por macollo menos palatable**. El número puede ser correcto como
materia seca y estar equivocado como forraje. Eso no se arregla desde una ficha:
quedó escrito en la razón de pasturas y en este registro.

`prodForrajera` **no se toca desde una ficha**. Con éste van diez choques
documentados.

---

## 7. La compuerta

| control | resultado |
|---|---|
| `tsc --noEmit` terreno | 0 |
| `tsc --noEmit` web | 0 |
| `vitest run` terreno | **183 archivos, 4.344 tests** |
| `vitest run` web | 22 archivos, 257 tests |
| `next lint` terreno | 0 errores (122 warnings preexistentes) |
| `next build` terreno | 0 |
| `next build` web | 0, 141/141 estáticas |
| CRLF | 0 en los 8 archivos, medido con Python |

### 7.1 El test nuevo: 18 casos, todos en verde de entrada

A diferencia del lote del 76 —donde el test atrapó un error aritmético mío antes
del commit—, acá las dieciocho aserciones pasaron en la primera corrida una vez
resueltos dos errores de importación míos (`BIOMAS_GLOBALES` es un `Record`, no
un array; `fichaDeEcorregion` vive en `ecorregiones`, no en `contexto`).

### 7.2 Ocho cuentas movidas, y dos de ellas no eran cuentas

Seis son aritmética del catálogo: 330→331 en dos tests, 406→407, 10→11 en dos, y
el título de la lista blanca.

**Las otras dos estaban en el test de la ficha vecina, escrito horas antes, y
eran afirmaciones sobre el estado del catálogo que esta ficha invalidó:**

1. `'el reserva +25 es el más alto del reino africano'` → ya no lo es. El test
   ahora dice que lo pasó el 75, con el motivo, y verifica las dos cifras.
2. `'la vecina del bioma 9 sigue sin ficha'` → la tiene. El test ahora lo afirma
   y pasa a señalar los seis que quedan del bioma 9 (69, 70, 71, 72, 73, 74).

**Es exactamente para esto que esas aserciones estaban escritas.** Un test que
afirma «esto es lo más alto que hay» o «este vecino todavía no existe» no es
redundante: es un aviso programado para el día en que deje de ser cierto. Las
dos sonaron el mismo día.

---

## 8. Pendientes

### De este lote

- **La ficha informativa Ramsar del delta** (MZ1391RIS): HTTP 502 en dos
  intentos. Traería la superficie por tipo de vegetación, el censo de fauna y la
  delimitación exacta del sitio de 31.712 km².
- **La página de WWF (AT0906)**: HTTP 403. Traería la cifra de superficie
  protegida que Wikipedia atribuye a un relevamiento de 2017 (6.212 km², 32 %),
  que **contradice** el «the majority of the ecoregion's habitat is protected» de
  One Earth. La contradicción quedó sin resolver y por eso ninguna de las dos
  cifras entró en la ficha.
- **Chande y Dutton 1997**, «Impacts of hydrological changes on the Marromeu
  complex»: es la fuente primaria del censo de búfalo y de la observación de
  1978. Citada sólo de segunda mano.
- **Doddema y Manjate 2000**, valuación de los manglares de Dondo, Marromeu y el
  norte de Beira: es la fuente del manglar, que esta ficha nombra sin
  cuantificar.
- **Tinley 1977 y 1994** (Gorongosa-Marromeu), **Hoguane 1997** (camarón),
  **Ellenbroek 1987** — el último sigue pendiente del lote anterior.
- **Working Paper #2** de la misma serie, «Patterns of hydrological change in
  the Zambezi Delta»: es el que trae las superficies inundadas por caudal, que
  es el dato que falta para cerrar la cadena entre m³/s y hectáreas.
- **Verificar qué hay en el hueco costero** (§1.4): si RESOLVE pone el manglar
  en otra capa, la app podría resolverlo al bioma de manglar, que ya existe y
  tiene modificadores propios. Hoy esos predios caen al bioma global.

### Heredados

Springer 2024 sobre las Kafue Flats (censo de ~84.000 cabezas contra 250.000, un
factor de 3 sin explicar) · Ellenbroek 1987 · Rees 1978a/b · la profundidad de
crecida por parche del 76 (Hydroweb, DAHITI) · AGIS para el 48 · Gertenbach
1983 · Zambatis et al. 2006 · la entrada de Sandveld en `forrajeMedido.ts` ·
faltantes de especies: sandía, mijo africano, tabaco · `cultivos.test.ts`
duplica la lista de `sinCultivos`.

### El bioma 9, que ya va por dos de ocho

Quedan seis, **todos afrotropicales**: 69 (halofitas de África oriental), 70
(Etosha), 71 (delta interior del Níger), 72 (lago Chad), 73 (Makgadikgadi), 74
(Sudd).

**Dos de ellos —el Sudd y el delta interior del Níger— son sitios de la recta de
Scholte** que la ficha del 76 ya cita, así que entrarían con la ley puesta y con
el precedente de las dos fichas hermanas para decidir en qué dirección mover cada
modificador. Es el bloque más preparado que tiene el catálogo.

### Cobertura

Afrotropic **20/116**. Palearctic 94/205, Australasia 2/83, Oceania 6/24,
Antarctica 0/18. El vecino medido de casi todo el borde de esta ficha, el 28
(bosques costeros del Swahili austral), tampoco tiene ficha.

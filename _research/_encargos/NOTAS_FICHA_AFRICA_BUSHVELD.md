# La ficha del bushveld central (ECO_ID 38) — 15/12/2026

Cuarta ficha del reino afrotropical, cuarto lote del bloque 1 del encargo de la
fase 5, y **la primera de todo el reino con mediciones propias adentro del
polígono**: tres, las tres verificadas contra RESOLVE sobre la coordenada que
publica cada fuente. Con esto Afrotropic pasa de 12 a **13 de 116** y el
catálogo entero de 508 a **509 de 846**.

El encargo pedía, textual, que «una ficha que nombra el miombo, el mopane y el
bushveld **con su carga publicada** es lo único que hace útil el +20». El miombo
la tenía de segunda mano (15 ha/UA por una estimación visual del informe de
Gorongosa), el mopane directamente no la tiene. **Acá está, y es oficial.**

## Las tres mediciones, y por qué las tres son del 38

Esto es la regla de la casa aplicada: el bioma se consulta sobre la coordenada
que la fuente publica, no sobre una que la represente. Las tres consultas al
FeatureServer de RESOLVE dieron `ECO_ID` 38, `Central bushveld`, bioma 7,
Afrotropic:

| sitio | coordenada publicada | qué aporta |
|---|---|---|
| Estación Mara, Makhado | 29°25′ E, 23°05′ S | **10 ha/LSU**, lluvia 452,25 mm |
| Estación Towoomba, Bela-Bela | 28°21′ E, 24°54′ S | 1.370 kg MS/ha/año, 645 mm |
| Nylsvley | 28,70 E / 24,65 S, 1.100 m | 76 g/m²/año comible; suelo medido |

Towoomba ya estaba en `forrajeMedido.ts` desde el lote 16 de forraje, y la ficha
del mopane la usaba como «la referencia medida más cercana, que es de otra
ecorregión». Ahora es propia.

## La carga publicada

Mashiloane, Bothma, Madia, Sebei y Nephawe (2012), Open Journal of Animal
Sciences 2(4), DOI 10.4236/ojas.2012.24036. Los cuatro primeros autores son de
la Estación de Investigación de Mara y del Departamento de Agricultura de
Limpopo, así que es la propia administración provincial la que publica:

> «located in the summer rainfall area of the Limpopo bushveld 23°05′S and
> 29°25′E. The natural grazing type (veld type) at Mara Research Station is
> described as the arid sweet bushveld of the South Africa and has **an estimated
> carrying capacity of 10 ha/LSU**»

Lluvia media del período de ensayos: 452,25 mm.

## El choque con `prodForrajera`, el tercero del archivo y el más limpio

Los dos anteriores dependían de material prestado: el del miombo húmedo, de una
estimación visual que el informe de Gorongosa declara como tal; el del miombo
seco, de una composición mía de dos regresiones publicadas. **Éste no: es un
sitio medido 27 temporadas adentro del polígono contra una carga publicada por
el organismo provincial.**

- `prodForrajera(645)` = **3.000** kg MS/ha/año · medido en Towoomba: **1.370**.
- `prodForrajera(452)` = **1.500** kg MS/ha/año, banda árida, uso admisible 40 %
  → 600 kg aprovechables → con los 9,9 kg/día del equivalente vaca de acequia,
  unas **6 ha por animal** donde Mara publica **10**.

La segunda cuenta es composición mía y la ficha lo declara. La comparación es
aproximada porque el EV de acequia está definido en energía (18,54 Mcal EM/día)
y la LSU de la fuente es una vaca de 450 kg, igual que ya está dicho para el
miombo. El error va para el lado peligroso en los dos casos.

**El motor no se toca**, por el mismo motivo que en las tres fichas anteriores y
que en el vertisol del Decán: una escalera global no se reemplaza desde una
formación. Lo que corresponde es que deje de ser monótona en la lluvia.

## Las tres decisiones de aptitud

1. **`pasturas 20`, el número del bioma, razón nueva.** Es la segunda ficha
   seguida que conserva el número y cambia la razón, y **no es el mismo
   movimiento que el mopane**: ahí la razón del bioma era falsa (dice «bioma de
   gramíneas» y las gramíneas están casi ausentes); acá es verdadera y está
   incompleta. Esta es la sabana arquetípica sobre la que está escrito el +20. Lo
   que falta es la magnitud, y la magnitud desmiente a la propia app.
2. **`huerta`: ningún modificador, a propósito.** Es la primera abstención
   deliberada del catálogo y el motivo es que la ecorregión **no es homogénea en
   lo que ese delta mide**: sobre los Springbok Flats hay arcilla vértica negra o
   roja derivada de basalto que la fuente llama ideal para cultivo, y a unos 150
   km, en Nylsvley, hay un arenal con 85 % de arena, pH 5,2 y la propia ficha del
   ORNL llamándolo «deep, sandy, and infertile». Un delta único afirmaría sobre
   el predio algo que el predio contesta mejor, porque acequia le mide el suelo
   con SoilGrids. El bioma global tampoco nombra la huerta, así que omitirla la
   deja neutral, que es lo correcto.
3. **`forestal −10`, el número del bioma, razón nueva.** El global castiga
   «forestar una sabana» por el régimen de fuego y de agua, que es cierto y
   general. Acá el argumento es más directo y está publicado: los fuegos
   intencionales son esenciales para reducir la invasión de leñosas, y la
   invasión de leñosas es una consecuencia nombrada de la ganadería. El problema
   documentado no es que falten árboles: es que sobran. No baja de −10 porque la
   magnitud (Richter, Snyman y Smit 2001, con cargas de 15, 13 y 10 ha/LSU para
   sitios densificados) es de **otros tipos de veld** —Molopo Thornveld, Mixed
   Vaalbos Thornveld, Eastern Grass and Bushveld— y no se leyó en el primario.

## La fuente de la ecorregión tiene adentro otra ecorregión

**La página de One Earth del Central Bushveld abre afirmando que la ecorregión
está dominada por rodales monoespecíficos de mopane**, *Colophospermum mopane*,
que es la descripción de las dos ecorregiones vecinas (65 y 34) y no de ésta. Lo
verifiqué leyendo la página entera, no un resumen. El resto de su texto sí es
del bushveld —Waterberg, Springbok Flats, *Burkea*, las tres acacias,
*Terminalia sericea*— y es consistente con la demás bibliografía. La página
tiene además varias erratas («winder deciduous», «H. dissolute», «Acacia
tortillis», «Afircan beachwood», «do not supports»), que es lo que hizo sospechar
y mirar.

La frase no se usa en la ficha, **la ficha declara el error** y hay un test que
lo fija, porque el riesgo real es que alguien venga a «completar» la ficha
copiando su fuente principal.

## Lo que quedó sin verificar, y por qué

- **Dos servidores oficiales caídos.** El informe del gobierno de Limpopo sobre
  pastoreo rotativo de largo plazo en el Sourish Mixed Bushveld
  (`policyresearch.limpopo.gov.za`) devuelve `ECONNREFUSED` y después 503, y la
  guía «Beef Cattle on Veld» del Departamento de Agricultura de KwaZulu-Natal
  da 404. El primero era el mejor candidato que quedaba: es del veld type de
  esta ecorregión y es oficial. **Vale reintentarlo en otro momento.**
- **El plan de manejo de Pilanesberg** que One Earth cita con URL da 404 en
  `tourismnorthwest.co.za`. Habría dado la carga de un parque adentro del
  polígono.
- **El «157 g/m²/año de pasto comible» de Nylsvley** que devolvió una búsqueda
  **no está en la ficha del ORNL**: la ficha publica 76, con 60 de gramínea, más
  482 de total herbáceo con raíces y 951 de herbáceo más leñoso. El 157 sale de
  otra fuente (un capítulo de Springer) que no se leyó, así que no entró. Es el
  mismo tipo de error que casi entra en el mopane con el 75/25 de mijo y sorgo:
  **una cifra de un resumen de búsqueda no es una cifra leída.**
- **La definición de sweetveld y sourveld**, que es la distinción agronómica
  que de verdad explica los dos suelos de esta ecorregión, quedó afuera porque
  las fuentes que la traen con números son de KwaZulu-Natal y del Karoo, no de
  acá. Una tesis de UKZN sostiene además que ni el clima ni la fertilidad del
  suelo tienen relación consistente con la calidad del veld, lo que la vuelve
  una definición de calidad invernal y no de suelo. **Si aparece una fuente del
  bushveld con los meses de pastoreo aprovechable de cada uno, es lo que más
  valor agregaría a esta ficha.**
- **Los cultivos de los Springbok Flats.** Hay agricultura documentada y sobre el
  mejor suelo; ninguna fuente leída nombra las especies. Por eso la ficha va a
  `SIN_CULTIVOS` con motivo `sin_curar` y no `otro_uso`: `otro_uso` diría que la
  pregunta agrícola no corresponde, y corresponde.
- **El reparto de suelo del polígono** (HWSD v2 y SoilGrids), que destrabaría la
  regla del número. Sin él la regla se abstiene, igual que en el mopane.

## Lo que sigue del bloque 1

66 Zambezian-Limpopo mixed woodlands (donde cae Nyimba, que dos fuentes del
bloque ya citan), 64 Baikiaea, 48 Limpopo lowveld, 47 Kalahari Acacia, 40 y 41
Drakensberg, 53 Sahel, 43 y 62 Sudanian, 44 Guinean, 52, 58 y 63 Congolian
forest-savanna, 61 Victoria Basin, 51, 57 y 55 Acacia-Commiphora, 54 Serengeti
volcanic, 50 Masai, 45 Horn of Africa, 35 Angolan scarp, 49 Mandara, 46
Itigi-Sumbu, y 37 y 60 (islas).

# La ficha del mopane (ECO_ID 65 y 34) — 15/12/2026

Tercera ficha del reino afrotropical, después del miombo húmedo y del seco, y la
primera del reino que **no corrige ningún número**. Sigue el orden del bloque 1
del `ENCARGO_FASE_5_FICHAS_AFRICA.md`, que pone el mopane justo después del
miombo y pide «agrupar generosamente»: las dos ecorregiones son una sola
formación de la bioregión AT11 y van a una sola ficha, igual que el miombo húmedo
cubre la 39 y la 36.

## Lo que este lote decidió, y por qué

**El `pasturas +20` se queda y la razón cambia.** Es la decisión de fondo. El
bioma de sabana suma 20 porque «es un bioma de gramíneas y pastoreo: el sistema
pastoril es el nativo, no un reemplazo», y en el mopane la conclusión acierta
mientras el argumento no: One Earth dice que las gramíneas están *casi
completamente ausentes* sobre las arcillas alcalinas pesadas e impermeables, y
que el tapiz denso aparece sólo en los claros del dosel sobre suelos favorables.
Lo que sostiene al herbívoro acá es el ramoneo, no el pasto.

Eso abre una pregunta de diseño que vale anotar: si el delta no cambia, ¿para qué
el modificador? Porque `componerAptitud` reemplaza el modificador global por el
regional para ese uso, y lo que se reemplaza es **el argumento que el usuario
lee**. Un número que acierta por el motivo equivocado es el que se cae cuando
alguien lo lleva a un predio: el que compra hacienda mirando el +20 y la lluvia,
y no el dosel y el suelo, se equivoca aunque el número esté bien. El test
`conserva el +20 de pasturas del bioma y le cambia la razón` fija las dos cosas a
la vez, para que nadie «limpie» el modificador por redundante.

**La huerta entra en −20 y no sale de la regla del número.** El reparto de clases
de suelo adentro de los dos polígonos no se extrajo —ni HWSD v2 ni SoilGrids—, así
que la regla se abstiene, igual que en el miombo seco. El −20 se apoya en tres
cosas publicadas: el orden de suelo medido en bushveld mixto de mopane (Lixisol
háplico sódico y arcilloso, FAO 1991, con fósforo bajo que la fuente atribuye a
los suelos del Kalahari en general), la duración (el suelo del centro-norte de
Namibia se agota después de tres o cuatro temporadas de cultivo, Atlas 2022) y
los rindes comunales de la campaña 2008/09 (mijo y sorgo de 0 a 0,45 t/ha, maíz
0,5 a 0,55 contra 3,87 del maíz comercial del mismo país y la misma campaña).

**El forestal se cancela en 0 y no sube a +5.** El castigo de −10 del bioma está
escrito sobre un pastizal y acá la cobertura nativa es un bosque que en muchos
lugares domina un solo árbol hasta excluir a los demás. Pero el miombo seco pudo
ir a +5 porque tenía el incremento medio anual de biomasa en parcelas de rebrote
publicado (1,2 a 2,0 Mg/ha/año, CIFOR) y para el mopane este lote no lo encontró.
Sin esa cifra se puede afirmar que el castigo no corresponde y no se puede
afirmar que el uso rinda. Si aparece, ésta es la entrada a volver a mirar.

## El agujero que el encargo pedía tapar y quedó abierto

El encargo dice que «una ficha que nombra el *miombo*, el *mopane* y el *bushveld*
con su carga publicada es lo único que hace útil el `+20`». Para el mopane **esa
carga no está publicada**, y el lote lo verificó en vez de estimarla:

- El Atlas of Namibia (2022), cap. 8, no trae ninguna cifra de ha/LSU, kg MS/ha ni
  UA/ha, ni por zona ni por tipo de vegetación. Sólo dice que gran parte del país
  se presta a ganadería a cargas bajas. La palabra «mopane» no aparece en ese
  capítulo.
- La evaluación de FAO y PMA (2009) describe sobrepastoreo «por un número de
  animales muy superior a la capacidad de carga de la tierra» **sin publicar esa
  capacidad**. O sea: se sabe que está excedida y no cuánto es.
- Las tablas por región agroecológica de Zimbabue (3, 4, 5, 8 y 12 ha/UA para las
  regiones I a V) existen, pero **ninguna fuente leída asigna el mopane a una
  región**. Hacerlo era inferencia y quedó afuera.
- `forrajeMedido.ts` tampoco tiene nada del mopane: las mediciones vecinas de
  Kruger quedaron fuera del catálogo porque miden la biomasa parada y no la que
  creció (el mayor cuadrante cosechado de 50 × 50 cm, 12.006 kg/ha, es una muestra
  suelta en un trabajo cuyo tema es comparar LiDAR contra campo). Y hay un detalle
  de polígono ya registrado en ese archivo: el ancla regional de Kruger da mopane
  (65) y el sitio publicado da Limpopo lowveld (48).

Lo que sí hay medido, y es de donde sale el número, es el valor nutritivo del
ramoneo: hoja vieja de mopane al final de la seca con 13,4 % de proteína bruta,
69,0 % de digestibilidad in vitro, 1,15 % de calcio y 0,16 % de fósforo sobre
materia seca, contra el 7,8 % de proteína bruta que una vaca adulta necesita para
mantenimiento (Dambe et al. 2015, Impala Ranch, Botsuana). Es lo contrario del
miombo, donde la gramínea cae a 3 % en la seca. Con dos reparos de la misma
fuente: las hojas frescas *rara vez se consumen* comparadas con las viejas caídas
—el recurso es la hoja en el suelo—, y el fósforo no alcanza para un bovino de
carne en crecimiento (0,16 contra 0,2 %), que se corrige suplementando fósforo y
no cargando más animales.

## La referencia de forraje que sí entró, y por qué no es del mopane

La escalera de forraje de la app termina en 7.000 kg MS/ha/año para 900 mm o más.
La única medición cercana del bioma 7 en el catálogo es la Estación Towoomba de
Bela-Bela (Limpopo), **bushveld central, ECO_ID 38**: 1.370 kg MS/ha/año con
645 mm de lluvia normal publicada, sobre 27 temporadas. Esos 645 mm caen adentro
del rango de lluvia del mopane zambeziano (450 a 710 mm), así que la cifra sirve
para decir en qué orden de magnitud conviene desconfiar —y la ficha la cita
diciendo que es de otra ecorregión y que no se puede atribuir al mopane.

## El número que casi entra equivocado

La primera lectura de la proporción entre mijo perla y sorgo fue «75 % y 25 %»,
que es lo que devuelve una búsqueda y se atribuye a la sección 6.2.1 de la
evaluación de FAO y PMA. **No se pudo verificar en el texto y las cifras del
propio documento lo contradicen**: la superficie comunal de 2008/09 da 258.981 ha
de mijo contra 21.762 de sorgo, o sea 92 % y 8 %; por producción, 63.324 t contra
6.758, o sea 90 % y 10 %. La ficha usa las cifras verbatim. El Atlas, por su lado,
dice que cerca del 70 % de la superficie cerealera está con mijo perla y sorgo
juntos, y mezcla en la misma oración base de superficie con base de producción
(«maize and wheat make up 25 per cent and 5 per cent of production»), así que ese
70 % se cita como lo que es.

## Lo que queda pendiente de esta ficha

1. **Los cultivos de la mitad zambeziana.** La lista tiene tres ids —mijo, sorgo y
   maíz— y describe el lado namibio, que es el único del que este lote leyó
   fuente. La 65 es el doble de grande que la 34 y cubre el lowveld del Limpopo y
   los valles del Zambeze y del Luangwa; la bibliografía de esa región nombra el
   algodón bajo contrato como su cultivo comercial y no entró porque no se
   verificó. El Atlas nombra además melones, porotos y nueces intercalados con el
   mahangu y el maíz, sin precisar especie.
2. **El reparto de suelo de los dos polígonos**, que es lo que destrabaría la regla
   del número y permitiría cruzar HWSD v2 contra SoilGrids como pide el contrato
   del reino.
3. **El incremento de biomasa del mopane**, que es lo que decidiría si el forestal
   pasa de 0 a positivo.
4. **La carga animal**, si alguna vez aparece publicada por tipo de veld y no por
   región agroecológica.

## Fuentes abiertas que usó la ficha

- One Earth, *Zambezian Mopane Woodlands* y *Angolan Mopane Woodlands* (2020), el
  primario de cada ecorregión.
- Dambe, Mogotsi, Odubeng y Kgosikoma (2015), «Nutritive value of some important
  indigenous livestock browse species in semi-arid mixed Mopane bushveld,
  Botswana», *Livestock Research for Rural Development* 27(10). Muestreo en Impala
  Ranch, septiembre y octubre de 2011, análisis propios.
- Atlas of Namibia Team (2022), *Atlas of Namibia*, cap. 8 «Farming», Namibia
  Nature Foundation, Windhoek.
- FAO y PMA (2009), *Crop, Livestock and Food Security Assessment Mission to
  Namibia*, 14/07/2009.

Una fuente quedó afuera por no poder leerse: el PDF *High value plant (HVPS)
Colophospermum mopane* del Environmental Information Service de Namibia devuelve
el flujo comprimido sin capa de texto. Si aparece una versión con texto, es el
documento que más probablemente cierre los puntos 3 y 4 de arriba.

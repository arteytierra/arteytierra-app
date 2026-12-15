# Indomalaya — las 33 ecorregiones que corrigen un número

Relevamiento pedido el **26/09/2026** con el encargo de
`_research/_encargos/` y entregado en tres tandas. Transcripto al repo el
**26/09/2026**. **No es código y no se monta desde acá**: el montaje vive en
`apps/terreno/lib/biomasRegionalesIndomalaya.ts` y
`apps/terreno/lib/ecorregionesIndomalaya.ts`, y este directorio es la
trazabilidad de dónde salió cada número.

| Archivo | Qué trae |
|---|---|
| `tanda-1-volcanicas.json` | 13 fichas · 14 ECO_ID · Java, Bali, Sumatra, Filipinas |
| `tanda-2-aluviales.json` | 12 fichas · 12 ECO_ID · Ganges, Brahmaputra, Irrawaddy, Chao Phraya, Mekong, río Rojo, turberas |
| `tanda-3-ghats-sri-lanka.json` | 7 fichas · 7 ECO_ID · Ghats occidentales y Sri Lanka |
| `asignacion-eco-id.json` | el mapeo ECO_ID → ficha y la lista de las que no proponen modificador |

**32 fichas para 33 ECO_ID**: `java_bali_montano` cubre 229 y 288.

## De qué se trataba

El bioma global `resolve_bosque_tropical_humedo` penaliza la huerta en −25 con
esta razón: «en los suelos lixiviados que dominan el bioma la fertilidad está en
la biomasa viva y no en el suelo». 216 ecorregiones heredaban eso sin pisarlo y
145 no tenían ninguna ficha regional. La sospecha con la que se armó el encargo
era que media Indomalaya se sostiene sobre andisoles volcánicos, que son lo
contrario de un suelo lixiviado.

**La sospecha era falsa en su mitad volcánica y verdadera, más grande, en la
aluvial.**

- **Grupo A (volcánicas).** Los andisoles están en los conos, no repartidos por
  la ecorregión. De 13 fichas, sólo 6 proponen modificador, y son chicos.
  `sumatra_bajo` confirma que ahí el −25 era casi correcto: −20.
- **Grupo B (aluviales).** 11 de 12 proponen modificador. Las dos llanuras
  gangéticas —516.000 km² de aluvión fértil— pasan de −25 a **0**.
- **Grupo C (Ghats y Sri Lanka).** 6 de 7 proponen modificador. Sri Lanka
  húmedo es el otro caso donde el −25 acertaba.

## La regla del número, que es nuestra y no de HWSD

Cada ficha calcula su delta con esta regla, escrita por el relevamiento:

> `valor = −25 × fracción de suelos con limitante severa, redondeado a 5`

Con la fracción tomada de HWSD v2 (y contrastada con SoilGrids WRB). En el
grupo A la fracción son los lixiviados y ácidos; en el grupo B se suman los
tiónicos (sulfatados ácidos), los salinos o sódicos y la turba de PEATMAP. Se
propone un valor sólo si las dos bases quedan a ≤5 puntos, o si una tercera
fuente que nombre el suelo desempata; si no, la ficha se abstiene, y nueve lo
hacen.

**Dos cosas hay que decir de esta regla y quedan dichas también en el código:**

1. **Es una regla de acequia, no un resultado publicado.** HWSD y SoilGrids son
   la fuente de las *fracciones de suelo*; el −25 de referencia y el
   multiplicador son decisión nuestra. El campo `fuente` de cada
   `modificadores_propuestos` dice las bases de suelo, y eso se lee como si el
   delta saliera de ellas. No sale.
2. **No puede dar un número positivo por construcción.** El multiplicador es
   −25 y la fracción va de 0 a 1, así que el techo es 0. La hipótesis original
   —que el andisol de Java merece un bono— nunca podía confirmarse con esta
   regla. El relevamiento lo justifica con pendiente y retención de fósforo
   (>90 % en Lembang), y el argumento es bueno, pero es una decisión, no un
   hallazgo.

El texto completo de la regla se repite palabra por palabra en el campo
`notas` de cada ficha. Es redundante y se dejó así a propósito: la
transcripción es fiel a lo entregado.

## Qué se cambió al montar, y por qué

**Las 23 que proponen modificador se montaron, menos una.**

`sri_lanka_zona_seca` (301) propone `huerta: 0` con `pisa_global: null`, porque
el relevamiento no tenía el valor global de su bioma. Lo tenemos: el bioma
`resolve_bosque_tropical_seco` penaliza la huerta en −10, y su razón es
**«sin riego o cosecha de agua, la huerta queda parada varios meses del año»**
—es decir, agua, no suelo—. La ficha dice exactamente lo mismo: «lo que limita
la huerta acá es el agua, no el suelo». Como `componerAptitud` hace que el
delta regional *reemplace* al global, montar un 0 habría cancelado una
advertencia hídrica con un argumento de fertilidad. **No se montó el
modificador**: la ficha hereda el −10 del bioma, que es correcto, y su texto de
suelos explica que los Reddish Brown Earths no son el límite.

**`java_bali_montano` quedó fusionada (229 + 288), como se entregó.** Las notas
del relevamiento muestran dos subzonas con datos distintos —229 con 62 % de
Andosols y 0 % de Acrisols; 288 con 29 % y 28 %— y deltas distintos según la
base. Partirla obligaría a escribir dos textos que el relevamiento no escribió.
Una ficha que cubre varios ECO_ID es el caso normal del catálogo. Queda
anotado como deuda si aparece el mapa nacional de BBSDLP.

**Las razones se reescribieron** para que digan de dónde sale el número: la
regla es de acequia y las bases de suelo son el insumo. El contenido técnico y
los porcentajes son los del relevamiento.

**Se corrigió el bioma global.** La razón de huerta de
`resolve_bosque_tropical_humedo` decía que la restricción «no aplica» donde el
suelo es volcánico joven y nombraba «Java, Bali, Luzón, buena parte de Nueva
Guinea». Eso es lo que este relevamiento desmiente: en Java occidental bajo, en
Luzón montano y en Luzón bajo los andisoles son minoría en las dos bases. La
frase ahora dice que la excepción es el cono volcánico, no la isla.

## Lo que quedó afuera, y es una decisión aparte

- **PEATMAP** (Xu et al. 2018, archivo de Leeds) se **cita** como fuente de la
  fracción de turba de cuatro fichas. La licencia se verificó el 26/09/2026 y
  **cierra: CC BY 4.0**, uso comercial y redistribución con atribución.

  Aun así **los polígonos no se montaron**, y no por derechos sino por peso: se
  publica como shapefile por continente (Europa 170 MB, Sudamérica 83 MB, Asia
  27 MB; unos 350 MB), sin versión ráster ni consulta por punto. Rasterizar eso
  a mano produce un mapa plausible y corrido, que es el peor resultado para una
  capa cuya única función es decir «tu predio está sobre turba».

  La cautela sí se montó, y sale del punto en vez del polígono:
  `lib/sueloOrganico.ts` detecta turba con el criterio de Histosol de WRB 2022
  —≥ 20 % de carbono orgánico en ≥ 40 cm— sobre el carbono que SoilGrids ya trae
  en cada consulta, con un segundo escalón en el 12 % del USDA para lo que la
  celda de 1 km diluye. Validado contra seis puntos medidos. Si algún día
  conviene dibujar las turberas en el mapa, la licencia ya está verificada y la
  decisión pasa a ser de peso, no de derechos.
- **HWSD v2**: la página de FAO no declara licencia. Alcanza para citarla, no
  para montar la tabla.
- **Las páginas de ecorregión de WWF** se autodeclaran «no longer being
  updated… for historical reference only». Se usan igual, porque son la
  descripción publicada de los polígonos RESOLVE que la app ya usa, pero
  conviene saberlo.
- **Los enclaves ultramáficos** de Dinagat, Samar y Zambales, y los **parches
  sódicos (usar)** de la llanura gangética, son limitantes reales que ningún
  promedio de ecorregión representa. El relevamiento propone tratarlos como
  capa aparte o alerta puntual. No hecho.
- **`saberes: []` en las 32**, como en todo el catálogo regional: sin geometría
  con procedencia, licencia y acuerdo, no se atribuye una práctica a un pueblo.

## Addenda — el bloque de Indochina (14/12/2026): 18 fichas que no corrigen nada

Este relevamiento se recortó al revés que los demás: buscó las ecorregiones
donde el bioma global decía un número equivocado. Eso dejó Indomalaya con 44 de
106 ecorregiones con ficha, y el resto cayendo al texto del bioma, que a escala
de bioma no puede decir que el macizo del Kontum es granito y las mesetas de Dac
Lac basalto.

El 14/12/2026 entraron las 18 de Indochina continental para cubrir ese vacío:
223 Cardamom, 226 Chin-Arakan, 237 Kayah-Karen, 239 Luang Prabang, 250 costa de
Myanmar, 255 Annamitas del norte, 256 norte de Indochina, 257 norte de Khorat,
258 Tailandia-Laos, 259 Triángulo Norte, 260 Vietnam norte, 272 Annamitas del
sur, 284 Tenasserim, 291 Indochina central seco, 299 Indochina sureste
siempreverde seco, 300 Vietnam sur seco, 319 manglares de Indochina y 321
manglares de la costa de Myanmar. Indomalaya queda en 62 de 106, y el catálogo
regional entero en 462 de 846.

Tres cosas de este lote que importan más que las fichas:

1. **Ninguna propone modificador de aptitud, y es una decisión.** La regla del
   −25 necesita la fracción de suelo con limitante severa adentro del polígono,
   y para estos 18 no se extrajo ni HWSD v2 ni SoilGrids. Un delta sin esa
   fracción sería inventarla. La abstención no es silencio: cada ficha dice en
   `suelos` qué sustrato tiene según la fuente y que el reparto no se relevó, que
   es lo que la convierte en una indicación de dónde ir a medir. Están
   declaradas en `DE_COBERTURA`, en `aptitudIndomalaya.test.ts`, que es una
   tercera categoría al lado de las dos que ya había.

2. **La candidata a corregir ya está identificada: 272.** La ficha de WWF dice
   que los basaltos meteorizados de Dac Lac, Pleiku y los Bolovens producen
   suelos muy fértiles con buen potencial agrícola, que es exactamente lo
   contrario del argumento con el que el bioma húmedo penaliza la huerta. Pero el
   mismo polígono tiene el macizo granítico del Kontum, donde el bioma tiene
   razón, y sin el reparto de las dos mitades el número no se mueve. Un test fija
   que el −25 sigue en pie y que la contradicción está escrita.

3. **El código de WWF no se deduce del ECO_ID.** El desfase entre el ECO_ID de
   RESOLVE y el `IM0xxx` de la ficha cambia a lo largo de la lista, así que los
   18 se verificaron página por página contra el título y el `SCIENTIFIC CODE`.
   Los manglares no están en la serie `IM01xx`/`IM02xx` sino en `IM14xx`: 319 es
   `IM1402` y 321 es `IM1404`.

Y lo que este lote **no** trajo: la lista de cultivos. Escribió la descripción
del territorio y no la estadística de superficie sembrada, que es otro
relevamiento. Las 16 de tierra firme quedan declaradas con motivo `sin_curar` en
`lib/sinCultivos.ts` —que es el inventario de ese pendiente, y la cuenta sólo
sube si alguien lo declara a mano— y las dos de manglar con el `no_corresponde`
que comparten los otros ocho manglares del catálogo.

## 15/12/2026: entran las 44 que faltaban y el reino queda cubierto

Con este lote las 105 ECO_ID de Indomalaya tienen ficha (la 106, el 320, es de
Medio Oriente y vive en otro mapa), y el catálogo regional pasa a 506 de 846.
Entran el Himalaya entero, el Decán que faltaba, el noroeste seco de la India y
Pakistán, Taiwán, el sur de China, la península malaya, Borneo de tierra firme y
las islas chicas. Cada ficha sale de su página de WWF, verificada contra el
`SCIENTIFIC CODE`; la única que no tiene página encontrable, el 322 (manglares de
la plataforma de la Sonda), sale de One Earth.

Valen las dos decisiones del lote de Indochina: ninguna propone modificador de
aptitud, porque tampoco acá se extrajo el reparto de suelo del polígono, y todas
están en `DE_COBERTURA`. Tres cosas para quien vuelva a tocarlas:

1. **El kerangas (281) es la candidata a un modificador negativo.** Es la única
   donde la fuente dice que el suelo es peor que el del bioma: arena blanca de
   pH menor a 4, sin arcilla, cuya capa de turba se pierde con el desmonte.
2. **La lluvia del desierto del valle del Indo (317) no se usa.** WWF da 640 a
   760 mm, que no cuadra con un desierto ni con su propia descripción.
3. **El 316, manglar del Godavari y el Krishna, es bioma 13 en RESOLVE**, no 14.

Cuatro de las 44 van sin `cultivos` por `no_corresponde` (los dos manglares, el
Rann de Kutch y las islas de coral del mar de China Meridional) y las otras 40
con `sin_curar`. El mismo día una de las 16 de Indochina salió de ese pendiente:
el detalle está en `_research/CULTIVOS_SIN_CURAR.md`.

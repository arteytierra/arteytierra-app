/**
 * Fichas regionales del África tropical y austral: 25 fichas para 27 ECO_ID.
 *
 * El alcance y el porqué del recorte están en `ecorregionesAfrica.ts`. Acá va lo
 * que hay que saber para tocar los números.
 *
 * ## Esta ficha corrige el modificador del bioma, y no era lo esperado
 *
 * El encargo de la fase 5 decía que en África el modificador global
 * probablemente acierte, porque este reino es el arquetipo del que salió. En el
 * miombo húmedo no acierta. El bioma de sabana le pone `pasturas +20` con la
 * razón «el sistema pastoril es el nativo, no un reemplazo», y acá el sistema
 * nativo es un bosque: las fuentes de las dos ecorregiones dicen que la densidad
 * de herbívoros está limitada por una vegetación de bajo contenido de nutrientes
 * y que la tsetsé afecta al ganado doméstico. Queda en **0**, con la razón
 * reescrita. No se baja a negativo porque el pastoreo existe: está en los
 * parches, sobre ríos y humedales.
 *
 * Y se **agrega** `huerta −20`, que el bioma de sabana no nombra. El mecanismo es
 * el chitemene: el sistema agrícola de este bosque importa la fertilidad como
 * ceniza de una superficie de monte mucho mayor que la chacra, porque el suelo
 * del lugar no la tiene. `componerAptitud` reemplaza por uso y agrega los usos
 * que el global no nombra, así que una ficha puede sumar un modificador nuevo;
 * es el mismo patrón que el `forestal +15` del Decán central.
 *
 * ## Las cargas publicadas, que son el corazón del lote
 *
 * De Tinley (1977), citando a Myre y Antão (1972), en el informe de paisajes de
 * Gorongosa (2008):
 *
 * | formación | hectáreas por unidad animal |
 * |---|---|
 * | miombo | **15** |
 * | sabana de Urochloa (tipo Combretum-Acacia) | 6 a 8 |
 * | pastizal aluvial inundable | 3 a 4 |
 * | bajos herbáceos sobre suelo pesado, Chokwe, 656 mm (Timberlake y Reddy 1986) | 2,3 |
 *
 * Y el relevamiento de campo del mismo informe, 139 parcelas, ordena 24
 * comunidades por carga: el miombo húmedo alto y cerrado queda **último**, con 18
 * ha/LSU, contra 6 del Acacia-Combretum, 2 del pastizal corto de Cynodon y 1 del
 * pastizal de inundación de Echinochloa. Ese ordenamiento es una estimación
 * visual y el informe lo declara: vale como corroboración, no como medición.
 *
 * ## El mecanismo, y el problema que le abre al motor de la app
 *
 * El mismo informe da la razón, y es contraintuitiva: la correlación entre lluvia
 * y biomasa de herbívoros (Coe et al. 1977) **se deteriora por encima de 800 a
 * 900 mm**, en particular sobre sustrato pobre, y la carga puede incluso caer en
 * zonas muy húmedas por lixiviación de nutrientes y el pasto de baja calidad que
 * resulta. Fritz y Duncan (1994) refinaron el enfoque incorporando la fertilidad
 * del sustrato. **Los dos trabajos originales no se leyeron: lo que está
 * verificado es que el informe de Gorongosa lo dice y los cita.**
 *
 * Esto choca de frente con `prodForrajera` de `produccion.ts`, que es una
 * escalera creciente por lluvia anual y cuyo último escalón es `≥ 900 mm → 7.000
 * kg MS/ha/año`. El miombo húmedo recibe 1.000 a 1.400 mm, así que cae en el
 * escalón más alto, y `bandaUso` lo clasifica como pastizal húmedo con 50 % de
 * uso admisible. La cuenta que hace la app, con sus propios números:
 *
 *     7.000 kg/ha × 0,50 = 3.500 kg MS/ha/año aprovechables
 *     1 EV con forraje natural (1,87 Mcal EM/kg) come 9,9 kg/día = 3.619 kg/año
 *     → 0,97 EV/ha, o sea 1,03 ha por EV (1,25 con forraje grosero)
 *
 * **La app dice una hectárea por animal y la cifra publicada para el miombo son
 * quince.** La comparación es aproximada porque el EV de acequia está definido en
 * energía (18,54 Mcal EM/día) y la unidad animal de la fuente es una vaca de 450
 * kg, pero el orden de magnitud no depende de eso. El error va para arriba, que
 * es el lado peligroso: promete pasto que no existe, y de ahí salen la carga
 * objetivo, el tamaño del rodeo y el agua de bebida que dimensiona la represa.
 *
 * **El motor no se toca en este commit**, por la misma razón que no se tocó con
 * el vertisol del Decán: una tabla global no se reemplaza desde una formación.
 * Lo que corresponde es que la escalera deje de ser monótona en la lluvia, y eso
 * necesita el reemplazo que vienen armando los 24 lotes de forraje. Mientras no
 * exista, la única advertencia que recibe el usuario es el texto de esta ficha, y
 * sólo si su predio cae en estas dos ecorregiones.
 *
 * ## Lo que esta ficha no trae
 *
 * No hay reparto porcentual de HWSD v2 ni de SoilGrids por ecorregión: no se
 * extrajo. Lo que hay es la cartografía continental del Soil Atlas of Africa del
 * JRC, que está derivada de HWSD, reclasificada a WRB y corrigió el 13 % del dato
 * de suelos del continente, a escala 1:3.000.000. A esa escala el nombre del
 * orden sirve y el porcentaje por ecorregión no.
 *
 * ## El miombo seco, del 06/11/2026: la misma conclusión con pruebas propias
 *
 * El ECO_ID 42 son 119,26 millones de hectáreas en seis países y es la hermana
 * seca de las dos de arriba: 600 a 1.000 mm contra 1.000 a 1.600, hasta seis
 * meses de seca, y heladas en altura. El encargo avisaba la trampa simétrica del
 * lote anterior —ahora que el miombo húmedo quedó en `pasturas 0`, lo fácil es
 * copiar ese cero— y el cero vuelve a corresponder, pero por un camino distinto
 * y, esta vez, con el primario abierto en la mano.
 *
 * ## Lo que el primario dice y la ficha del miombo húmedo tuvo que citar de
 * segunda mano
 *
 * *The Miombo in Transition* (Campbell, ed., CIFOR, 1996) abre: 5,9 MB, 273
 * páginas. El capítulo 2, de Peter Frost, publica en su tabla 2.5 la regresión
 * que resuelve el problema que la ficha de arriba sólo podía insinuar a través
 * del informe de Gorongosa:
 *
 * | variable dependiente | contra | regresión | r | p |
 * |---|---|---|---|---|
 * | biomasa leñosa (Mg/ha) | lluvia anual (mm) | Y = 0,14·X − 56,21 | 0,833 | <0,05 |
 * | área basal leñosa (m²/ha) | lluvia anual (mm) | Y = 0,01·X + 4,14 | 0,605 | <0,01 |
 * | **rinde herbáceo** | lluvia anual (mm) | **Y = 2,43 − 0,001·X** | **0,147** | **NS** |
 *
 * **A escala regional la lluvia anual no predice el estrato herbáceo del
 * miombo, y la pendiente ajustada es negativa.** Lo que sí predice es la leñosa:
 * más lluvia, más área basal. Y el rinde herbáceo cae con el área basal leñosa,
 * exponencialmente, por la figura 2.7 (Robertson 1984, Malaui):
 *
 *     Y = 1878,4 · A^(−0,45)      F₁,₁₀ = 6,570   p = 0,028
 *
 * **La unidad declarada en el epígrafe está mal**: dice Mg/ha, y con esa lectura
 * un área basal de 10 m²/ha daría 666 Mg/ha de pasto. Son kg/ha, y se comprueba
 * porque sólo esa lectura cae dentro del rango de biomasa herbácea que el propio
 * libro publica, 0,1 a 4,0 Mg/ha. El dosel se cierra alrededor de 10 m²/ha de
 * área basal, y ése es el punto por debajo del cual el rinde de pasto empieza a
 * subir con fuerza: la sombra es el factor principal que lo suprime.
 *
 * Compuestas las dos regresiones sobre el rango de lluvia de esta ecorregión
 * —composición mía, no un resultado publicado—:
 *
 * | lluvia | área basal | rinde herbáceo |
 * |---|---|---|
 * | 600 mm | 10,1 m²/ha | ~660 kg/ha |
 * | 1.000 mm | 14,1 m²/ha | ~570 kg/ha |
 *
 * Más lluvia hace más madera y la madera le hace sombra al pasto. Todo el rango
 * de esta ecorregión está en o arriba del cierre del dosel, así que el pasto
 * está en la rama suprimida de la curva de punta a punta.
 *
 * ## Y acá vuelve a chocar con `prodForrajera`, ahora con dos lecturas
 *
 * La escalera de `produccion.ts` da 7.000 kg MS/ha/año desde 900 mm. La
 * composición publicada da 589 kg/ha a 900 mm. Son **doce veces**. Si se corrige
 * el rinde de fin de temporada a producción anual con el factor que el propio
 * libro publica —el pico de rinde es sólo el 25 a 35 % de la producción aérea
 * anual medida a lo largo de la temporada—, quedan unos 1.960 kg/ha y la app
 * sigue leyendo **unas 3,6 veces alto**. El error va para el lado peligroso, como
 * en el miombo húmedo, y el motor sigue sin tocarse por el mismo motivo.
 *
 * Ese factor del 25 a 35 % es, además, un aviso para el trabajo de `Yp` que
 * quedó abierto de este lado: **un corte de fin de temporada no es la producción
 * anual.**
 *
 * ## El canje entre árbol y pasto, cuantificado y con su trampa
 *
 * Descepar o anillar los árboles da un aumento medio del 260 % en el rinde
 * herbáceo, con desvío estándar de 419 % sobre n = 22: el desvío es más grande
 * que la media, así que es una dirección y no un coeficiente. El desmonte de
 * arbustos llega a 400 % (Barnes 1979). Se midieron 3 a 5 Mg/ha en parcelas
 * descepadas de miombo seco en Zimbabue, según el régimen de fuego y de
 * pastoreo. **Pero** el desmonte en un sitio de miombo seco del centro de
 * Zimbabue reemplazó *Panicum maximum*, palatable, por especies no palatables; y
 * en miombo seco sacar los árboles puede reducir el forraje disponible en los
 * años de sequía, porque el árbol tolera la seca mejor que la hierba. El mismo
 * capítulo aclara que en miombo **húmedo** ese perjuicio no se espera. Es la
 * diferencia entre las dos fichas, medida.
 *
 * ## Dos correcciones de polígono, y una es a la ficha de arriba
 *
 * **1. La meseta de Makonde no es esta ecorregión.** La entrega construyó todo
 * su párrafo de suelos sobre una exposición de Soilscapes del altiplano de
 * Makonde —Ferralsoles y Acrisoles arenosos, los camellones para retener lluvia,
 * los cultivos tras el desmonte— y de ahí sacó dos de sus ids de cultivo, el
 * arroz de secano y el sésamo. Dos puntos medidos en la meseta dan **ECO_ID 28,
 * Southern Swahili coastal forests and woodlands, bioma 1**: bosque húmedo
 * tropical, no sabana. Nada de Makonde entra. El arroz se cae; el sésamo se
 * sostiene por otra fuente, que está adentro.
 *
 * **2. Nyimba está en el 66 y no en el 42, y eso lo dije mal yo.** El comentario
 * de la constante `NYIMBA`, acá arriba, afirmaba que el distrito de Nyimba «está
 * en el miombo SECO, que es el ECO_ID 42». Medido: Nyimba da **ECO_ID 66,
 * Zambezian-Limpopo mixed woodlands**. La conclusión del comentario seguía
 * siendo la correcta —no atribuirle nada al 39 ni al 36—, pero nombraba la
 * ecorregión equivocada. Corregido en el mismo movimiento.
 *
 * Y un aviso de lectura: One Earth dice que la ecorregión se extiende «over
 * central Zimbabwe», y Gweru, en el centro de Zimbabue, da 66. Harare, en el
 * noreste, sí da 42. La prosa de la ficha pisa más que su propio polígono.
 *
 * ## Lo que sí está adentro, y es lo mejor del lote
 *
 * El análisis de suelos de Mbamba, Nkuti y Mariri, en la Reserva Nacional de
 * Niassa, Mozambique: dos puntos medidos dan 42. Son catorce muestras a dos
 * profundidades en siete sitios más cinco perfiles descriptos, y traen lo que
 * ninguna fuente continental puede dar: la capacidad de intercambio catiónico
 * efectiva baja de 3,84 a 1,52 meq/100 g en los primeros 20 cm según sea chacra
 * activa, chacra abandonada o monte, y a 1,96 / 0,67 / 0,86 entre 40 y 60 cm.
 * **Y el pH va de 6,5 a 7,3.** Eso contradice de frente el perfil lixiviado y
 * ácido con aluminio de la ficha del miombo húmedo: acá el límite es químico y
 * biológico, no de acidez ni de estructura —el informe describe buena condición
 * física, estructura, drenaje interno, permeabilidad y porosidad— y por eso el
 * maní y la soja, que allá quedaban castigados por el aluminio, acá están en la
 * lista.
 *
 * El informe también nombra la trampa que ninguna otra fuente del circuito
 * trajo: **la Striga**, *S. asiatica* y *S. hermonthica*, que se vuelve severa
 * después de dos o tres años seguidos de cereal y es, junto con la caída de
 * fertilidad, lo que hace abandonar la chacra. En Mbamba la superficie de
 * chacras activas y abandonadas pasó de 1.084 ha en 2006 a más de 2.215 ha
 * acumuladas en 2016, y lo abandonado nunca se reusó. La salida que el propio
 * informe propone es una «capa arable» armada con fijadores —soja, guandul,
 * lablab, girasol— más sésamo, y reforestación con *Faidherbia albida*, que tira
 * la hoja en la estación de lluvias en vez de en la seca.
 *
 * ## El modificador que el encargo pedía mal, y es culpa del encargo
 *
 * El encargo del lote 2 decía que el bioma 7 hereda «`pasturas +20`, `huerta
 * −10`». El bioma 7 hereda `pasturas +20` y **`forestal −10`**: no tiene huerta,
 * como esta misma cabecera ya decía dos secciones más arriba. La entrega
 * contestó con honestidad a una premisa falsa y propuso «conservar el −10» de
 * una huerta que no existía. Queda en **−20**, igual que el miombo húmedo pero
 * por un mecanismo propio, y declarado como lo que es: un agregado y no una
 * confirmación.
 *
 * ## Y la tasa de rebrote, que era el encargo extra y entró
 *
 * Tabla 2.7 del libro, verificada entrada por entrada. Incremento medio anual de
 * biomasa en parcelas de rebrote de miombo seco, en Mg/ha/año, con desvío
 * estándar y n:
 *
 * | conjunto | <10 años | 11-20 | 21-50 |
 * |---|---|---|---|
 * | de incremento volumétrico | 1,52 (0,61) **4** | 1,45 (0,44) **8** | 1,56 (0,67) **5** |
 * | Chidumayo 1991a | 1,41 (–) **1** | 1,95 (0,47) **5** | |
 * | Chidumayo 1993a | 1,17 (0,94) **4** | 1,48 (0,48) **4** | |
 *
 * El texto lo resume en 1,2 a 2,0 Mg/ha/año para miombo seco contra 2,2 a 3,4
 * para húmedo. La primera fila **no es biomasa medida**: el libro aclara en su
 * nota que la calculó del incremento de volumen suponiendo una densidad de
 * madera de 0,778 Mg/m³. La entrega lo dijo y hay que reconocerlo.
 *
 * La curva de la figura 2.9, también verbatim: B = 84,20/(1+28,76·0,82^t), con
 * r² = 0,886 **y la línea de regresión excluyendo sus dos puntos más altos**, lo
 * que la entrega no trajo y cambia cómo se lee la asíntota.
 *
 * **Y acá está el error aritmético del lote.** La entrega tabuló la curva con
 * las edades corridas: sus filas dicen 30, 40 y 50 años y los valores que trae
 * son los de 25, 30 y 35.
 *
 * | edad | la entrega dice | la ecuación da |
 * |---|---|---|
 * | 10 | 17,0 | 17,0 ✓ |
 * | 20 | 54,5 | 54,6 ✓ |
 * | 30 | 70,1 | **78,3** |
 * | 40 | 78,4 | **83,3** |
 * | 50 | 82,0 | **84,1** |
 *
 * Tres de cinco filas mal, y para el lado que importa: hace ver el rebrote más
 * lento de lo que el modelo publicado dice, o sea pediría una rotación más larga
 * que la necesaria. Es exactamente la falla que este repositorio vigila —un
 * número plausible y equivocado— y sólo se detecta recalculando. Lo que la
 * entrega sí no trajo y es el número que un diseño necesita: la producción de
 * biomasa en rebrote **hace pico a los 18 a 20 años**, mientras el incremento
 * relativo cae monótonamente desde el inicio.
 *
 * Con una salvedad que conviene anotar porque la encontré recalculando: el pico
 * de 18 a 20 años sale del texto, leído de la figura 2.10, y la figura declara
 * que la estimó de esta misma regresión; pero el incremento anual de una
 * logística se maximiza donde el término exponencial vale uno, que para esta
 * ecuación es a los **16,9 años**. La fuente no coincide del todo consigo misma.
 * La ficha dice las dos cosas en vez de elegir una, que es lo que corresponde
 * cuando la discrepancia es del primario y no de la lectura.
 */

import type { BiomaFicha } from './biomaTipos';

const RESOLVE = { label: 'Dinerstein et al. 2017 — RESOLVE Ecoregions 2017 (polígonos)', url: 'https://storage.googleapis.com/teow2016/Ecoregions2017.zip' };

const ONE_EARTH_39 = { label: 'Central Zambezian Wet Miombo Woodlands | One Earth', url: 'https://www.oneearth.org/ecoregions/central-zambezian-wet-miombo-woodlands/' };

/** La entrega de GPT citó esta misma página en `stage.oneearth.org`, que es el
 *  servidor de pruebas de One Earth. Devuelve exactamente el mismo contenido y el
 *  mismo tamaño que el de producción, así que el dato era bueno, pero la URL no
 *  entra: un host de staging no es una fuente citable y puede desaparecer. */
const ONE_EARTH_36 = { label: 'Angolan Wet Miombo Woodlands | One Earth', url: 'https://www.oneearth.org/ecoregions/angolan-wet-miombo-woodlands/' };

const ATLAS_AFRICA = { label: 'Soil Atlas of Africa - ESDAC - European Commission', url: 'https://esdac.jrc.ec.europa.eu/content/soil-map-soil-atlas-africa' };

/** Andrew Ker, IDRC, 1995. De acá salen los órdenes de suelo de la zona de sabana
 *  subhúmeda y los números de fósforo, capacidad de intercambio y aluminio. */
const KER_SABANA = { label: 'Farming Systems of the African Savanna', url: 'https://idrc-crdi.ca/sites/default/files/openebooks/280-5/index.html' };

/** Aviso de alcance, corregido el 06/11/2026: el distrito de Nyimba, en la
 *  provincia Oriental de Zambia, no está en ninguna de estas dos —el propio
 *  trabajo lo ubica «in the arid ecozone» y describe miombo seco, mopane y
 *  munga—, pero tampoco está en el ECO_ID 42, como decía este comentario.
 *  Medido contra RESOLVE, Nyimba da **ECO_ID 66, Zambezian-Limpopo mixed
 *  woodlands**. La conclusión no cambia y la ecorregión nombrada sí. Se
 *  cita sólo por el repertorio de cultivos del miombo zambiano, no por el suelo
 *  ni por la carga. La entrega de GPT lo usó como fuente de cultivos sin notar
 *  eso.
 *
 *  Y desde el 16/12/2026 el 66 tiene su propia ficha, así que acá hay que
 *  leer dos cosas distintas: para las fichas del miombo esta fuente sigue
 *  siendo prestada y con aviso de alcance, y para `zambezian_limpopo` es la
 *  fuente de su propia ecorregión, con los rendimientos por hectárea y las
 *  prácticas medidas que esa ficha publica. */
const NYIMBA = { label: 'Factors Influencing Climate-Smart Agriculture Practices Adoption and Crop Productivity among Smallholder Farmers in Nyimba District, Zambia', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12371323/' };

/** Mismo aviso y más fuerte: Gorongosa está en Mozambique y no en estas dos
 *  ecorregiones. Se cita por las cargas de la FORMACIÓN miombo, que es a lo que
 *  se refiere la tabla de Myre y Antão, y por el mecanismo de los 800 a 900 mm.
 *  No hay carga publicada que se haya podido verificar adentro del 39 ni del 36. */
const GORONGOSA = { label: 'Landscapes of Gorongosa National Park Condensed version July 2008', url: 'https://gorongosa.org/wp-content/uploads/2020/11/GorongosaLandscapesJuly2008_condensed-1.pdf' };

const ONE_EARTH_42 = { label: 'Dry Miombo Woodlands | One Earth', url: 'https://www.oneearth.org/ecoregions/dry-miombo-woodlands/' };

/** Campbell, B. (ed.), CIFOR, 1996, 273 páginas. El primario del miombo, y el
 *  que esta ficha necesitaba: el capítulo 2 de Peter Frost trae la tabla 2.5 con
 *  la regresión entre lluvia y rinde herbáceo —no significativa y de pendiente
 *  negativa—, la figura 2.7 con la caída exponencial del pasto contra el área
 *  basal leñosa, la tabla 2.7 con el incremento de biomasa en rebrote y la
 *  figura 2.9 con la curva logística del rodal. El capítulo 7 de Chidumayo,
 *  Gambiza y Grundy trae el canje entre árbol y pasto y la estacionalidad de la
 *  proteína. Aviso de ruta: el encargo decía que `cifor-icraf.org/publications/`
 *  devuelve 403 y que hay que entrar por `/knowledge/publication/`. Eso vale
 *  para el buscador; **este PDF se sirve directo desde `/publications/`** y abre
 *  con curl pelado. */
const CIFOR_MIOMBO = { label: 'Campbell (ed.) 1996 — The Miombo in Transition: Woodlands and Welfare in Africa, CIFOR', url: 'https://www.cifor-icraf.org/publications/pdf_files/Books/Miombo.pdf' };

/** El único dato de suelo medido adentro del polígono: Mbamba, Nkuti y Mariri,
 *  en la Reserva Nacional de Niassa, Mozambique, los dos puntos resueltos como
 *  ECO_ID 42. Catorce muestras a dos profundidades en siete sitios, cinco
 *  perfiles descriptos, cuatro de estiércol y una de ceniza. De acá sale la
 *  ECEC, el pH, la textura, el clima del sitio, la Striga y el repertorio de
 *  cultivos. El sitio llueve 1.418,4 mm, muy por encima del rango ecorregional:
 *  es un rincón húmedo de un polígono seco y nada de acá es un promedio
 *  regional. */
const SOILGRIDS = { label: 'ISRIC — SoilGrids WRB MostProbable (~250 m), muestreado dentro del polígono', url: 'https://files.isric.org/soilgrids/latest/data/wrb/' };
const WRB = { label: 'IUSS Working Group WRB 2022 — World Reference Base for Soil Resources, 4.ª ed. (Lixisoles y Acrisoles se separan por saturación de bases)', url: 'https://wrb.isric.org/system.html' };
const NIASSA_SUELOS = { label: 'Mariri / Niassa 2017 — Soil Analysis for Fertility Decline Assessment and its Recovering for Sustainable & Permanent Food Crops Production in Mbamba', url: 'https://biblioteca.biofund.org.mz/wp-content/uploads/2021/02/1614239147-2017_Mariri%20Soil%20Analysis.pdf' };

// Las cinco del mopane (14/12/2026). Las dos de One Earth son el primario de
// cada ecorregion; Dambe et al. es la única medición de valor nutritivo de hoja
// de mopane adentro de un bushveld mixto de la formación; el Atlas of Namibia y
// la evaluacion de FAO y PMA son las dos que traen cultivo, rinde y rodeo del
// lado namibio, que es el único lado del que esta ficha leyó fuente.
const ONE_EARTH_65 = { label: 'Zambezian Mopane Woodlands | One Earth', url: 'https://www.oneearth.org/ecoregions/zambezian-mopane-woodlands/' };
const ONE_EARTH_34 = { label: 'Angolan Mopane Woodlands | One Earth', url: 'https://www.oneearth.org/ecoregions/angolan-mopane-woodlands/' };
const DAMBE_MOPANE = { label: 'Dambe, Mogotsi, Odubeng y Kgosikoma 2015 — «Nutritive value of some important indigenous livestock browse species in semi-arid mixed Mopane bushveld, Botswana», Livestock Research for Rural Development 27(10)', url: 'https://lrrd.cipav.org.co/lrrd27/10/mogo27209.htm' };
const ATLAS_NAMIBIA = { label: 'Atlas of Namibia Team 2022 — Atlas of Namibia, cap. 8 «Farming», Namibia Nature Foundation, Windhoek', url: 'https://atlasofnamibia.online/chapter-8/farming' };
const FAO_WFP_NAMIBIA = { label: 'FAO y PMA 2009 — Crop, Livestock and Food Security Assessment Mission to Namibia, 14/07/2009', url: 'https://www.fao.org/4/ak334e/ak334e00.htm' };

// El bushveld central, ECO_ID 38 — el lote del 15/12/2026. Es la primera
// ecorregion de este reino con mediciones propias adentro del poligono: tres,
// las tres verificadas contra RESOLVE sobre la coordenada que publica cada
// fuente. Mara da la carga publicada que el encargo pedia; Towoomba, la
// produccion medida que ya estaba en `forrajeMedido.ts`; Nylsvley, el reparto
// entre lo que crece y lo que se come.
const ONE_EARTH_38 = { label: 'Central Bushveld | One Earth', url: 'https://www.oneearth.org/ecoregions/central-bushveld/' };
const ORNL_NYLSVLEY = { label: 'Scholes, R. J. 2015 — «NPP Grassland: Nylsvley, South Africa, 1974-1989, R1», ORNL DAAC, revisión del 27/05/2015 (DOI 10.3334/ORNLDAAC/194)', url: 'https://daac.ornl.gov/NPP/guides/NPP_NLS.html' };
const MARA_LIMPOPO = { label: 'Mashiloane, Bothma, Madia, Sebei y Nephawe 2012 — «Growth and feed efficiency of range performance tested beef bulls in the arid sweet bushveld of South Africa», Open Journal of Animal Sciences 2(4) (DOI 10.4236/ojas.2012.24036); los autores son de la Estación de Investigación de Mara y del Departamento de Agricultura de Limpopo', url: 'https://file.scirp.org/Html/8-1400097_23977.htm' };
const SWEMMER_TOWOOMBA = { label: 'Swemmer, A. M. 2007 — «The effect of intra-seasonal variation in precipitation on the productivity of grasses and grasslands», tesis doctoral, Colorado State University, cap. 2, Tablas 2.1 y 2.2; publicado como Swemmer, Knapp y Snyman 2007, Journal of Ecology 95:780-788', url: 'https://api.mountainscholar.org/server/api/core/bitstreams/26dfcae9-01ab-497a-ad1d-fde592c064de/content' };

/** El lote del 16/12/2026: el bosque mixto zambeziano-Limpopo, ECO_ID 66.
 *
 *  Es la ecorregión donde cae Nyimba, así que la constante `NYIMBA` de más
 *  arriba —citada por las fichas del miombo con aviso de alcance— acá se usa
 *  por derecho propio y con su coordenada medida. */
const ONE_EARTH_66 = { label: 'Zambezian-Limpopo Mixed Woodlands | One Earth', url: 'https://www.oneearth.org/ecoregions/zambezian-limpopo-mixed-woodlands/' };

/** La carga oficial, por región agroecológica y para todo el país. La pág. 7
 *  publica la escalera entera, de 3 ha/LU en la Región Natural I a 12 en la V,
 *  con la LU definida en 500 kg. El ejemplar que abre es el espejo de un sitio
 *  de noticias de Zimbabue; el documento es del Ministerio. */
const MANUAL_ZW = { label: 'Ministerio de Tierras, Agricultura, Pesca, Agua y Reasentamiento Rural de Zimbabue 2021 — «Livestock Production Manual for Zimbabwean Farmers», compilado por la rama de Capacitación e Información del Departamento de Agritex, pág. 7 de 102', url: 'https://news.pindula.co.zw/wp-content/uploads/2023/02/Livestock_production_Manual_for_Zimbabwean_farmers.pdf' };

/** Lo que cuesta pasarse de carga, medido en esta ecorregión: la Tabla 1A de la
 *  Sección 1, Módulo 5 compara 3,6 contra 8,1 hectáreas por cabeza en la
 *  Estación de Investigación de Matopos entre 1978 y 1982. El dato original es
 *  de Zimbabwe Government (1984), «South Matabeleland: Provincial background
 *  information on agricultural human and water resources», ARDA, Harare. */
const ILCA_MATOPOS = { label: 'ILCA 1990 — «Livestock systems research manual», vol. 1, Working Paper 1, International Livestock Centre for Africa, Addis Abeba; Sección 1, Módulo 5, Tabla 1A', url: 'https://www.fao.org/4/x5469e/x5469e08.htm' };

/** Diez años de pastoreo rotativo contra continuo a carga alta en Matopos. Lo
 *  que se usa acá es el resumen, que es lo que el editor sirve: el texto
 *  completo está sólo en un PDF que el sitio no entrega. */
const MAHIYE_MATOPOS = { label: 'Moyo, Dube, Moyo y Nesamvuni 2020 — «Heavily stocked 5-paddock rotational grazing effect on cross-bred Afrikaner steer performance and herbaceous vegetation dynamics in a semiarid veld of Zimbabwe», International Journal of Agricultural Sciences 10(11):1-9', url: 'https://www.conferenceseries.com/articles/154750/heavily-stocked-5-paddock-rotational-grazing-effect-on-cross-bred-afrikaner-steer-performance-and-herbaceous-vegetation' };

/**
 * La ficha de One Earth del 64. No publica carga, ni forraje, ni rendimiento
 * de cultivo: publica la lluvia, la altura, el régimen de fuego y la lista de
 * flora. Lo que sí trae y ninguna otra ficha de sabana de este catálogo tenía
 * es una helada: declara que en la mitad sur hiela, a veces por debajo de los
 * 5 grados bajo cero, y que eso mata el crecimiento joven de los árboles.
 */
const ONE_EARTH_64 = { label: 'Zambezian Baikiaea Woodlands | One Earth', url: 'https://www.oneearth.org/ecoregions/zambezian-baikiaea-woodlands/' };

/**
 * El primario del bosque de teca, y el que resuelve la contradicción sobre la
 * arena. Griffith condensa para la FAO el capítulo africano de una monografía,
 * y en la sección de los bosques de teca de Rhodesia cita a Martin (1939, 1940)
 * y al plan de ordenación de Watson (1950). Es de 1961: vieja, y por eso se usa
 * para lo que no envejece —el reparto de arena fina del perfil, la estructura
 * del rodal, el crecimiento de la plántula, el mecanismo de dispersión— y no
 * para cifras de producción o de superficie, que sí envejecen. Su clima y su
 * altura, además, le aciertan mejor a la medición de la app que los de One
 * Earth, sesenta años más nueva.
 */
const FAO_BAIKIAEA = { label: 'Griffith, A. L. 1961 — «Dry woodlands of Africa South of the Sahara», Unasylva 15(1), FAO; sección «Rhodesian teak woodlands (Baikiaea plurijuga)», que cita a Martin (1939 y 1940) y al plan de ordenación de Watson (1950)', url: 'https://www.fao.org/4/x5398e/x5398e04.htm' };

/**
 * La primera fitomasa herbácea medida adentro de una ecorregión de este reino,
 * y la que convierte el choque con el motor de forraje en un contraste directo.
 * Es un ensayo de carga y estación de pastoreo en bosque de Baikiaea del
 * noroeste de Zimbabue, hecho para estudiar el combustible del fuego y no la
 * capacidad de carga: sus tres cargas son altísimas a propósito y no se pueden
 * leer como cargas sostenibles. Lo que se usa son los gramos de materia seca
 * por metro cuadrado, que son una medición del lugar.
 */
const GAMBIZA_BAIKIAEA = { label: 'Gambiza, Campbell, Moe y Mapaure 2008 — «Season of grazing and stocking rate interactively affect fuel loads in a Baikiaea plurijuga Harms woodland in northwestern Zimbabwe», African Journal of Ecology 46:637-645 (DOI 10.1111/j.1365-2028.2008.00951.x); leído en el resumen que publica el editor', url: 'https://www.cifor-icraf.org/knowledge/publication/2620/' };

/**
 * El suelo de esta ecorregión con número, y la fuente más incómoda del lote:
 * un trabajo de FAO sobre los Arenosoles del sur y el este de África armado
 * sobre las bases SOTER. De acá salen los dos cultivos que la ficha declara,
 * el reparto de pH por país y la advertencia de que en este suelo la práctica
 * de conservación paga una penalidad de rendimiento, que es lo contrario de lo
 * que esta app recomienda en casi todos los demás lugares.
 *
 * Reemplazó a un informe nacional de Zambia que había servido para el primer
 * borrador de esta ficha y que no se puede citar: su PDF se sirve sólo por
 * http y el test de fuentes del catálogo exige https, con razón. Lo que ese
 * informe aportaba y acá quedó afuera está anotado en las notas del encargo.
 */
const FAO_ARENOSOLES = { label: 'Hartemink y Huting 2005 — «Sandy soils in Southern and Eastern Africa: extent, properties and management», en «Management of tropical sandy soils for sustainable agriculture», FAO, Bangkok; resumen e introducción', url: 'https://www.fao.org/4/ag125e/AG125E08.htm' };

/**
 * La ficha de One Earth del ECO_ID 47. Es la que da la superficie, la
 * bioregión —AT9, «Greater Karoo & Kalahari Drylands», la primera de esa
 * bioregión en este catálogo—, el objetivo de conservación del 91 % (el más
 * alto que este catálogo encontró en el reino) y los dos mecanismos que
 * definen la ecorregión para quien va a trabajarla: los alambrados
 * veterinarios que cortaron la migración y los pozos que habilitaron el
 * sobrepastoreo. También es la que nombra la distinción entre sandveld y
 * hardveld, que resultó ser lo más útil de todo el lote.
 */
const ONE_EARTH_47 = { label: 'Kalahari Acacia Woodlands | One Earth', url: 'https://www.oneearth.org/ecoregions/kalahari-acacia-woodlands/' };

/**
 * El primario de vegetación de esta ecorregión, y el único relevamiento
 * ecológico que existe del área: 451 relevés sobre 57.414 km² del este de
 * Namibia, muestreados en 2004 y clasificados con TWINSPAN. Es abierto
 * (Creative Commons Attribution) y el autor es el botánico del relevamiento
 * de vegetación de Namibia.
 *
 * Tres cosas que sólo están acá. La primera: la primera división del conjunto
 * de datos es exactamente sandveld contra hardeveld, así que esa distinción no
 * es descriptiva sino que sale de los datos. La segunda: los días de helada
 * contados, que es lo que a la ficha del 64 le faltó. Y la tercera: la crítica
 * namibia al concepto de capacidad de carga fija por hectárea, que es
 * directamente una crítica al motor de forraje de esta app.
 *
 * Ojo con la geografía: el artículo declara su correspondencia con la
 * ecorregión del WWF de 2001, que RESOLVE redibujó en 2017. Siete coordenadas
 * del área de estudio se verificaron contra RESOLVE y cinco caen hoy en el 97,
 * la sabana xérica del Kalahari. Las que sí están en el 47 son Otjituuo, la
 * duna Mangetti, Gam y la Nyae Nyae.
 */
const STROHBACH_KALAHARI = { label: 'Strohbach, B. J. 2014 — «Vegetation of the eastern communal conservancies in Namibia: I. Phytosociological descriptions», Koedoe 56(1), Art. #1116, 18 págs. (DOI 10.4102/koedoe.v56i1.1116); relevamiento del Desert Margins Programme, Polytechnic of Namibia', url: 'https://koedoe.co.za/index.php/koedoe/article/view/1116/1669' };

/**
 * Los tres folletos del ministerio namibio que publican el ensayo de carga de
 * la Estación de Investigación de Sandveld: diecisiete años de serie de lluvia,
 * cinco años de rinde de pasto medido con 40 cuadrados de un metro cuadrado en
 * 48 potreros, y la composición de especies a lo largo de la diagonal desde el
 * aguada. Es, de lejos, el mejor dato de forraje que este reino le dio a la app.
 *
 * **No está adentro del polígono y eso hay que decirlo.** La estación está en
 * 22°02' S, 19°07' E; esa coordenada se verificó contra RESOLVE y da ECO_ID 97,
 * la sabana xérica del Kalahari. Gobabis y los dos puntos a 60 y 92 km al
 * noreste dan lo mismo. Lo que justifica usarla igual es la vecindad: la misma
 * arena del sistema Kalahari, la misma formación de Acacia erioloba que One
 * Earth nombra como dominante del núcleo del 47, y una lluvia de 282 a 502
 * milímetros de media por período que se solapa con los 405 a 520 que la app
 * midió adentro del polígono. Se cita como analogía declarada del vecino
 * inmediato, igual que el miombo seco y el mopane sostienen la huerta del 64.
 *
 * El 70 es el que trae la comparación que importa: el rinde contra la lluvia
 * media de tres períodos distintos del mismo sitio.
 */
const SPOTLIGHT_70 = { label: 'Bester, Van Eck, Kolling y Van Rooyen 2003 — «The influence of stocking rate on the grass yield in the Camel Thorn Savanna», Spotlight on Agriculture 70, Ministerio de Agricultura, Agua y Desarrollo Rural de Namibia, Dirección de Investigación y Capacitación Agrícola, Windhoek (ISSN 1562-5192)', url: 'https://the-eis.com/elibrary/sites/default/files/downloads/literature/Spotlight_070.pdf' };

/** El 72: la capacidad de pastoreo calculada y la producción por especie. */
const SPOTLIGHT_72 = { label: 'Bester, Van Eck, Kolling y Van Rooyen 2003 — «Grazing capacity in the Sandveld Camel Thorn Savanna of Namibia», Spotlight on Agriculture 72, octubre de 2003, Ministerio de Agricultura, Agua y Desarrollo Rural de Namibia, Windhoek (ISSN 1562-5192)', url: 'https://the-eis.com/elibrary/sites/default/files/downloads/literature/Spotlight_072.pdf' };

/**
 * El 74: la distribución de seis gramíneas a lo largo de la diagonal que va del
 * aguada al punto más lejano del potrero. Es el folleto que cierra el argumento
 * del lote, porque muestra que la carga pesada no se lleva el kilo: se lleva la
 * especie. Y de paso mide el piósfero, que es el gradiente de degradación en
 * anillos alrededor del pozo.
 */
const SPOTLIGHT_74 = { label: 'Bester, Van Eck, Kolling y Van Rooyen 2003 — «The influence of stocking rate on the distribution of individual grass species in the sward», Spotlight on Agriculture 74, Ministerio de Agricultura, Agua y Desarrollo Rural de Namibia, Windhoek (ISSN 1562-5192)', url: 'https://the-eis.com/elibrary/sites/default/files/downloads/literature/Spotlight_074.pdf' };

const ONE_EARTH_97 = { label: 'Kalahari Xeric Savanna | One Earth', url: 'https://www.oneearth.org/ecoregions/kalahari-xeric-savanna/' };

/**
 * El capítulo de Sudáfrica del compendio de pastizales de la FAO, que es de
 * donde sale la única capacidad de carga publicada para esta sabana árida: 30 a
 * 40 hectáreas por unidad de ganado mayor.
 *
 * Lo que lo vuelve utilizable para acequia no es el número sino que **publica la
 * conversión**: «production may be converted to carrying capacity for cattle by
 * assuming a daily requirement of 11.25 kg DM/LSU and a use factor of 0.4 (Le
 * Houérou, pers. comm.)», con la advertencia de que el factor puede bajar a 0,2
 * en pastizales mésicos ácidos de alta relación C:N. Las cinco fichas africanas
 * anteriores tuvieron que derivar esa conversión a mano; ésta la cita.
 *
 * Y el marco conceptual es el mismo que `prodForrajera` intenta ser, lo que
 * hace que el choque de este lote sea el más directo de los siete: «production
 * relationships can be simplified to straightforward expressions of kilograms of
 * annual dry matter production of forage per millimetre of annual rainfall (Le
 * Houérou, 1984)».
 */
const FAO_SUDAFRICA = { label: 'Palmer, A. R. y Ainslie, A. M. 2005 — «Grasslands of South Africa», cap. 3 de «Grasslands of the world», Suttie, Reynolds y Batello (eds.), FAO Plant Production and Protection Series 34', url: 'https://www.fao.org/4/y8344e/y8344e08.htm' };

/**
 * El relevamiento de doble escala del Kalahari del sur, y la fuente que cierra
 * el pendiente que la ficha del 47 dejó anotado: **el piósfero con sus
 * distancias**, que Perkins y Thomas 1993 no daba abierto.
 *
 * Diez sitios, transectos de cinco kilómetros con siete puntos de muestreo a 50,
 * 200, 400 y 800 metros y a 1,5, 3 y 5 kilómetros de la aguada; parcela de
 * 30 × 30 m para las leñosas y nueve cuadrantes de 1 × 1 m para las herbáceas.
 * Marzo de 2014, con permiso de investigación del gobierno de Botsuana y
 * licencia Creative Commons Attribution.
 */
const DOUGILL_KALAHARI = { label: 'Dougill, Akanyang, Perkins, Eckardt, Stringer, Favretto, Atlhopheng y Mulale 2016 — «Land use, rangeland degradation and ecological changes in the southern Kalahari, Botswana», African Journal of Ecology 54(1):59-67 (DOI 10.1111/aje.12265), acceso abierto', url: 'https://onlinelibrary.wiley.com/doi/full/10.1111/aje.12265' };

/**
 * El estudio de caso de la Iniciativa ELD sobre el distrito sur de Kgalagadi, de
 * donde salen las cargas reales por tipo de tenencia y la única cuenta económica
 * por hectárea que este catálogo tiene para una ecorregión africana.
 *
 * La fila de las Áreas de Manejo de Fauna de su Tabla 3 **no se cita**: el rango
 * y la media que la tabla imprime no son consistentes entre sí, y de una tabla
 * que no cierra no se toma un número.
 */
const ELD_KGALAGADI = { label: 'ELD Initiative y UNEP 2015 — «The Economics of Land Degradation in Africa: A Case Study of Botswana\'s Kalahari», Tabla 3 y Tabla 4', url: 'https://www.eld-initiative.org/fileadmin/ELD_Filter_Tool/Case_Study_Botswana_2014/Botswana_Kalahari_2015_Ecosystem_Services_ELD_Case_Study_Report_EN.pdf' };

/**
 * La ficha de One Earth del 48 es la primera de este catálogo a la que hubo
 * que corregirle el contenido, y la corrección la hizo la medición y no una
 * sospecha. Su párrafo de vegetación describe el «clay thorn bushveld de los
 * Springbok Flats», y los Springbok Flats, medidos contra RESOLVE, caen en el
 * bushveld central, que es otra ecorregión y ya tiene su propia ficha acá.
 * Lo mismo con la Reserva de Biosfera Kruger to Canyons, que el texto lista
 * entre las áreas protegidas del 48 y que también da bushveld central.
 *
 * La misma verificación corrigió en la dirección opuesta: Hluhluwe-Imfolozi,
 * Mkuzi, Manyoni y Mkhaya parecían estar fuera del polígono por latitud
 * —están en KwaZulu-Natal y en Esuatini, cinco grados al sur del Kruger— y
 * las cuatro dieron 48. El polígono baja hasta los 28 grados sur. La sospecha
 * falla en los dos sentidos; lo único que decide es preguntarle al polígono.
 *
 * Y lo que no falla en esta fuente son los números: la lluvia media de los
 * ocho puntos del norte da 628,9 mm contra los «aproximadamente 630» que
 * declara, la temperatura media 22,8 grados contra 22, y el 93 % de la lluvia
 * cae en la ventana de octubre a mayo que la fuente nombra. Es la coincidencia
 * más exacta de las nueve fichas del reino, en la misma página cuya prosa hay
 * que corregir.
 */
const ONE_EARTH_48 = { label: 'Limpopo Lowveld | One Earth', url: 'https://www.oneearth.org/ecoregions/limpopo-lowveld/' };

/**
 * En Sudáfrica la capacidad de pastoreo no es una recomendación técnica: es
 * una norma. El mapa de largo plazo se publica bajo la Regulación 10 de la
 * Ley de Conservación de Recursos Agrícolas 43 de 1983, y la versión vigente
 * se gazeteó el 8 de septiembre de 2017 en el Government Gazette 41100, aviso
 * 971, firmada por el ministro de Agricultura, Silvicultura y Pesca. El aviso
 * publica el rango nacional —de 1,5 a 140 hectáreas por unidad de ganado
 * mayor— y remite al sitio del departamento por el mapa.
 *
 * Por eso esta ficha no declara una carga para el lowveld. El valor del
 * polígono vive en ese mapa como una capa, no como una tabla, y las cifras de
 * fuentes secundarias que lo citan difieren por un factor de diez: hay 3 a 4
 * hectáreas por unidad atribuidas a Mpumalanga, 12 atribuidas al lowveld y 30
 * a 40 atribuidas a la sabana árida, que es el valor del Kalahari y no el de
 * acá. Es la regla que esta app ya aplicó a la tabla del ELD en el Kalahari,
 * un escalón más arriba: de una tabla que no cierra no se toma un número, y
 * acá ni siquiera hay tabla.
 *
 * Lo que sí cambia por existir esta norma es el riesgo. En este país un
 * número de carga impreso por acequia puede contradecir una cifra con fuerza
 * legal, y no sólo estar equivocado.
 */
const CARA_PASTOREO = { label: 'República de Sudáfrica 2017 — «New Long-Term Grazing Capacity Map for South Africa 2017», aviso 971 del 08/09/2017, Government Gazette 41100, bajo la Regulación 10 de la Conservation of Agricultural Resources Act 43 de 1983', url: 'https://cer.org.za/wp-content/uploads/1984/06/conservation-of-agricultural-resources-act-43-1983-new-long-term-grazing-capacity-map-for-south-africa-2017-notice-for-public_20170908-GGN-41100-00971.pdf' };

/**
 * Revisión de más de sesenta años de parcelas de exclusión del Kruger, abierta
 * y con licencia Creative Commons. Las parcelas van de un metro cuadrado a
 * casi 900 hectáreas, cruzan geologías y un gradiente de lluvia, y algunas
 * llevan seis décadas.
 *
 * Dos resultados entran en esta ficha. El primero cierra la puerta a un
 * argumento optimista: bajo pastoreo la producción primaria neta aérea se
 * compensa pero no se sobrecompensa, con fuego o sin fuego y con un solo
 * herbívoro o con muchos. El segundo es el que más le importa a una app que
 * calcula carga: la capa herbácea tiene baja resistencia y alta resiliencia a
 * la sequía y se normaliza un año después cuando se excluyen los herbívoros,
 * pero con herbivoría intensa los pastos amacollados quemados tuvieron
 * mortalidad significativa durante la sequía. La sequía sola no mata la
 * macolla; la sequía con carga y fuego sí.
 */
const WIGLEY_KRUGER = { label: 'Wigley-Coetsee et al. 2022 — «Reflecting on research produced after more than 60 years of exclosures in the Kruger National Park», Koedoe 64(1) a1674 (DOI 10.4102/koedoe.v64i1.1674), acceso abierto CC-BY', url: 'https://koedoe.co.za/index.php/koedoe/article/view/1674' };

/**
 * La ficha de identidad del 76. Declara 20.315.000 hectareas y siete paises,
 * y el total resiste la medicion: el poligono de RESOLVE da 202.778 km2 en 85
 * parches, 0,18 % menos que los 203.150 que se desprenden de esa cifra. Es la
 * coincidencia mas ajustada de las diez fichas del reino.
 *
 * Lo que no resiste es el reparto, y por eso esta ficha lo publica medido. El
 * nombre dice «zambeziana» y el poligono cruza cinco cuencas: el 48,1 % de la
 * superficie esta en un solo parche del Zambeze alto -la llanura de Barotse y
 * las planicies del oeste de Zambia y el este de Angola-, pero el segundo, con
 * el 13,0 %, es el delta del Okavango, que es endorreico y no llega al mar; el
 * 8,4 % es Bangweulu, que drena al Luapula y de ahi al Congo; el 5,0 % es el
 * sistema Moyowosi-Malagarasi, que va al Tanganica; y Chilwa y Rukwa tambien
 * son cerradas. Las Kafue Flats, que la fuente trata como nucleo, son el 3,7 %.
 *
 * Tres atribuciones de la fuente no sobreviven a la medicion. El Parque
 * Nacional Lochinvar, al que le adjudica mas de 35.000 lechwes de Kafue, mide
 * 66 en su centro y en su mitad norte: solo la franja ribereña del Kafue cae
 * en el 76, asi que el parque insignia de la ecorregion esta en su mayor parte
 * afuera. Y las llanuras de Silowana y Mulonga, que la fuente nombra entre los
 * pastizales de la ecorregion, miden las dos 64, el bosque de teca. Lo mismo
 * paso en el 48 con los Springbok Flats: la prosa de One Earth suma paisajes
 * que el poligono no contiene, y hay que medirla antes de citarla.
 *
 * La fuente tambien tiene tres errores de tipeo en nombres cientificos
 * -«Acrocera», «Echinochloar» y «Cyperus papyus»- que esta ficha no copia,
 * porque un binomio es una cita y se escribe como lo publico su autor.
 */
const ONE_EARTH_76 = { label: 'Zambezian Flooded Grasslands | One Earth', url: 'https://www.oneearth.org/ecoregions/zambezian-flooded-grasslands/' };

/**
 * La ley de este bioma, y el motivo por el que acequia no puede calcularlo con
 * lo que mide hoy. Scholte relaciona la biomasa aerea con la profundidad
 * maxima de la crecida y publica la recta:
 *
 *   biomasa aerea (g MS/m2) = 14,8 x profundidad maxima (cm) + 274
 *   R2 = 0,68, P < 0,0001, valida hasta 1 metro de profundidad maxima
 *
 * Es decir unos 150 kg MS/ha por cada centimetro de agua. La recta se ajusto
 * con datos de las tres grandes regiones de Africa y **uno de los cuatro
 * sitios son las Kafue Flats de Zambia**, que son un parche de esta misma
 * ecorregion: no es una extrapolacion, es la ecorregion adentro de la muestra.
 * El trabajo de campo propio es de la llanura del Logone, en Camerun.
 *
 * Dos reparos que el propio autor deja escritos y que importan mas que la
 * recta. El primero: **el rebrote de estacion seca no sigue esta ley**. Midio
 * 10 y 27 g MS/m2 en dos años, el Sudd no paso de 17, y el rebrote sustancial
 * -arriba de 90 g MS/m2- solo aparece con profundidad maxima de mas de 50 a
 * 100 cm y quema temprana de la seca; no se correlaciona ni con la biomasa de
 * fin de crecida ni con la subterranea. El crecimiento de la temporada humeda
 * esta limitado por nitrogeno y el rebrote por agua. Y el rebrote es
 * justamente lo que el animal come cuando la llanura se abre.
 *
 * El segundo: la profundidad maxima no es solo mejor predictor que la
 * duracion de la crecida, es **mas practico de medir**, porque la duracion
 * exige estar presente en un campo que esta inundado. Para una app que
 * planifica a distancia, esa frase decide cual de las dos variables pedir.
 */
const SCHOLTE_CRECIDA = { label: 'Scholte, P. 2007 — «Maximum flood depth characterizes above-ground biomass in African seasonally shallowly flooded grasslands», Journal of Tropical Ecology 23:63-72 (DOI 10.1017/S026646740600366X); los datos de las Kafue Flats que entran en la recta son de Ellenbroek 1987', url: 'https://doi.org/10.1017/S026646740600366X' };

/**
 * El relevamiento de ingenieria de las llanuras zambezianas de Zambia, hecho
 * para evaluar pozos someros de riego. Es la fuente de casi todo lo que esta
 * ficha dice sobre el agua, y trae tres cosas que ninguna otra fuente del
 * catalogo africano tenia.
 *
 * La primera es el calendario del agua con su desfase: en Barotse el pico de
 * la crecida llega unos tres meses despues del pico de la lluvia, en abril, y
 * se retira entre mayo y julio, «cuando los pastos crecen rapido en la llanura
 * expuesta». Para septiembre casi todo esta seco, y en noviembre todavia
 * quedan 537 km2 de lagunas y canales.
 *
 * La segunda es de donde viene el agua, y es el nucleo del problema de
 * calculo: sobre las cabeceras del Zambeze caen hasta 1.500 mm al año, y en
 * la cuenca del Kafue la lluvia del norte es el doble que la de las Flats, de
 * modo que **el 80 % de la lluvia de la cuenca pasa por Itezhi-Tezhi**. La
 * inundacion anual, dice el informe, esta determinada en gran medida por esos
 * aportes del norte, y la lluvia local es limitada.
 *
 * La tercera es la napa: en la llanura de Barotse el agua subterranea esta
 * entre 0,1 y 1 m de profundidad en plena estacion seca. El limite de la
 * perforacion manual es de 30 a 50 m y las zonas muy aptas tienen nivel
 * estatico por debajo de 10 m, asi que aca el agua esta dos ordenes de
 * magnitud mas arriba de lo que haria falta. Lo que falla es el pozo: en
 * terreno arenoso se derrumba.
 *
 * Los numeros de cada llanura vienen de fuentes primarias que el informe cita
 * y que conviene nombrar: Emerton 2003 para Barotse, Haller 2007 para el ciclo
 * de las Kafue Flats, McCartney 2007 y 2011 para Lukanga, Kolding 2011 para
 * Bangweulu y Seyam et al. 2001 para el valor del ganado.
 */
const POZOS_LLANURAS_ZM = { label: 'van Steenbergen, Kool, Vuik y van den Pol 2015 — «Floodplains in Zambia: The Scope for Shallow Well Development», Overview Paper 16, Spate Irrigation Network Foundation, febrero de 2015', url: 'https://www.practica.org/wp-content/uploads/OP16_Flood-Wells-Zambia.pdf' };

/**
 * La ficha de One Earth para el 75 es, en numeros, la mas exacta del reino:
 * declara 1.947.000 hectareas y la medicion del poligono da 19.429 km2, un
 * 0,21 % de diferencia. Y acierta una afirmacion geometrica que suena a
 * redondeo y no lo es: dice que el delta penetra «up to 120 km inland», y un
 * punto a 120 km de la costa, pasado Caia, devuelve 75.
 *
 * Donde no acierta es en el clima de detalle. Declara 800 a 1.400 mm y el
 * parche austral del Save mide 702, por debajo del piso; el maximo medido en
 * los quince puntos es 1.198,5 y no llega al techo. El rango declarado erra
 * por los dos lados a la vez, que es lo que pasa cuando un intervalo se
 * escribe para una region y se aplica a un poligono.
 *
 * Tiene ademas tres erratas en nombres cientificos que esta ficha no copia:
 * «Hypeprthelia dissolute» por Hyperthelia dissoluta y «Vossia cuspidate»
 * por Vossia cuspidata. Es el mismo patron que en el 76 y en el 48: la prosa
 * de esta fuente se mide, sus numeros se usan.
 *
 * El dato que cambia el eje de la ficha esta en dos frases suyas. Una: «they
 * are also influenced by oceanic tides», la unica ecorregion del catalogo
 * donde la marea entra en la ecuacion del agua. La otra: «Flooding of the
 * Zambezi has reduced since the construction of the dams; consequently,
 * productivity of the alluvial plain is now largely determined by rainfall».
 */
const ONE_EARTH_75 = { label: 'Zambezian Coastal Flooded Savanna | One Earth', url: 'https://oneearth.org/ecoregions/zambezian-coastal-flooded-savanna/' };
/**
 * Beilfuss modelo noventa y un anios de caudales del Zambeze para contestar
 * si Cahora Bassa puede soltar crecidas a proposito sin perder la potencia
 * firme. De ahi sale la Tabla 4-10, que es el dato duro de esta ficha: el
 * porcentaje de meses en que el caudal supera cada umbral, sin regulacion y
 * regulado.
 *
 *   umbral        sin regular   regulado
 *   >12.000 m3/s      0,5 %       0,1 %
 *   >8.000  m3/s      2,6 %       1,0 %
 *   >6.000  m3/s      6,9 %       3,8 %
 *   >5.000  m3/s     11,9 %       7,0 %
 *   >4.000  m3/s     19,1 %      11,4 %
 *   >3.000  m3/s     31,0 %      20,8 %
 *   >2.000  m3/s     45,5 %      38,2 %
 *
 * La crecida grande no desaparecio: se volvio entre dos y cinco veces mas
 * rara. El maximo no regulado fue de 13.698 m3/s en febrero de 1958.
 *
 * El diagnostico que abre el trabajo es la razon de los cuatro modificadores
 * de esta ficha: «La productividad de la agricultura de recesion, la pesca y
 * las tierras de pastoreo ha declinado. Invasion generalizada de especies
 * lenosas en los pastizales del delta, retroceso de los manglares costeros,
 * desplazamiento de la vegetacion de humedal por especies de pasto macolloso
 * de tierra alta menos palatables, y terrestrializacion de los cauces
 * abandonados.»
 *
 * Y trae el mecanismo, que es lo que hace util al dato: la crecida lava las
 * sales acumuladas, de modo que sin crecida la vegetacion pasa de dulce a
 * halofila. Despues de la crecida de 1978 el bufalo y el cobo aumentaron y
 * «encroaching upland vegetation receded from the floodplain»: el proceso es
 * reversible y se sabe con que se revierte.
 *
 * La serie tiene un problema de citado que conviene anotar: la portada dice
 * WORKING PAPER #3 y el cuerpo cita «Working Paper #3» como otro documento,
 * mientras la biblioteca que lo publica lo archiva como el #4. Por eso aca
 * se cita por autor, anio y titulo, que es lo inequivoco.
 */
const BEILFUSS_DELTA = { label: 'Beilfuss, R. 2001 - «Prescribed flooding and restoration potential in the Zambezi Delta, Mozambique», Program for the Sustainable Management of Cahora Bassa Dam and the Lower Zambezi Valley, International Crane Foundation, 78 pags.; Tabla 4-10', url: 'https://biblioteca.biofund.org.mz/wp-content/uploads/2018/12/1544826852-F2282._%20PRESCRIBED%20FLOODING%20AND%20RESTORATION%20POTENTIAL%20IN%20THE%20ZAMBEZI%20DELTA_MOZAMBIQUE__Zambezi_Modeling_Working_Paper4.Pdf' };
/**
 * Seis relevamientos aereos sobre el Complejo de Marromeu entre 1995 y 2001.
 * Es la fuente que convierte el deterioro hidrologico en una cifra biologica
 * y, de paso, la que explica por que el delta todavia funciona.
 *
 * La grulla caruncular come una sola cosa: los tuberculos subterraneos de
 * Eleocharis acutangula, que «solo se producen despues de que la planicie
 * atraviesa un ciclo de inundacion y bajante». No alcanza con que haya agua:
 * hace falta el ciclo entero, porque el tuberculo se forma en la bajante y
 * porque el suelo tiene que quedar lo bastante penetrable para que el ave lo
 * saque.
 *
 * Y aca esta el hallazgo: de los 900 km2 de camas de Eleocharis del delta,
 * 650 -el 72 %- estan al pie del escarpe de Cheringoma, donde desembocan
 * arroyos SIN REGULAR, y solo 250 -el 28 %- sobre la planicie del Zambeze.
 * Los primeros se inundan todos los anios; en los segundos la produccion de
 * tuberculos y la penetrabilidad del suelo son «extremadamente bajas». La
 * densidad de grullas lo confirma con un orden de magnitud de diferencia:
 * 0,12, 0,15 y 0,31 aves/km2 en Cheringoma contra un maximo de 0,06 en el
 * Zambeze. El rio que le da el nombre a la ecorregion dejo de ser el que la
 * sostiene.
 *
 * Tambien corrige la lectura del numero mas citado de la ecorregion. En 1990
 * se contaron 2.570 grullas, mas del 30 % de la poblacion mundial, pero los
 * autores advierten que era «likely an occasional flock from elsewhere in
 * southern Africa»: una bandada de refugio, no poblacion residente. La
 * residente son unas 120 parejas reproductoras.
 */
const BENTO_GRULLA = { label: 'Bento, Beilfuss y Hockey 2007 - «Distribution, structure and simulation modelling of the Wattled Crane population in the Marromeu Complex of the Zambezi Delta, Mozambique», Ostrich 78(2):185-193 (DOI 10.2989/OSTRICH.2007.78.2.12.92)', url: 'https://biblioteca.biofund.org.mz/wp-content/uploads/2019/02/1549380908-F.0824Distribution,%20structure%20and%20simulation%20modelling%20of%20the%20Wattled%20Crane%20population%20in%20the%20Marromeu%20Complex.pdf' };
/**
 * El delta interior del Niger segun One Earth. Es la fuente mas exacta del
 * reino en superficie -4.613.000 ha declaradas contra 46.023 km2 medidos, un
 * 0,23 %- y la unica del bioma 9 que declara por escrito lo que las otras tres
 * fichas tuvieron que deducir: «The local rainfall over the delta varies from
 * 750 mm to 250 mm, but has a negligible impact on the flooding». El rango de
 * lluvia local, ademas, contiene a los seis puntos medidos (334,7 a 660,1 mm),
 * y es el primero del bloque que no erra por ningun lado.
 *
 * Lo que aporta y la ficha usa: bioregion AT23 (Sahel Acacia Savannas, no una
 * del agua), objetivo de conservacion 51 %, nivel de proteccion 10 sobre 10, un
 * solo pais. La superficie inundada va de 3.900 km2 en seca a 30.000 km2 en
 * crecida, un factor de 7,7. El agua que la inunda cae sobre el Fouta Djalon,
 * en Guinea, de mayo a septiembre, y la onda llega al delta en octubre. El rio
 * baja «only 8 m over its course». Represas: Selingue (1981) y Markala, con el
 * Fomi propuesto. Ramsar de 2004 «Delta interieur du Niger», 41.195 km2, que
 * reemplazo a tres sitios de 1.620 km2 de 1987. Dos millones de personas
 * dependen del delta. Mas de un millon de aves, con mas de 500.000 cercetas
 * carretonas y hasta 200.000 patos rabudos. Hipopotamos reducidos a 40-60
 * individuos. Dos de las mayores colonias de cria de garzas y cormoranes de
 * Africa, en bosque inundado de Acacia kirkii, «a characteristic, but
 * dwindling, type of vegetation».
 *
 * El conflicto que la fuente nombra y la ficha hereda: «rice farmers move their
 * production to lower elevations during periods of low flooding, usually
 * encroaching on bourgeou pastures», y los ganaderos vuelven en diciembre.
 * Escribe «bourgeou» por bourgou y «Okavanga» por Okavango; la ficha no copia
 * ninguna de las dos.
 */
const ONE_EARTH_71 = { label: 'Inner Niger Delta Flooded Savanna | One Earth', url: 'https://oneearth.org/ecoregions/inner-niger-delta-flooded-savanna/' };

/**
 * La ficha PROTA del bourgou, que es la planta de la que vive el delta. Se cita
 * por tres cosas que ninguna otra fuente del bloque da.
 *
 * La primera es la biomasa CON SU BASE DE MEDICION, que es justo lo que las
 * fuentes que la citan omiten: «In the central Niger delta the biomass
 * accumulated in the flooding season can be as high as 15-30(-40) t dry matter
 * per ha». Es biomasa ACUMULADA DURANTE LA CRECIDA, no cosechable ni de fin de
 * temporada, y PROTA no convierte una en otra. Por eso la ficha nombra el
 * numero y nombra su base, y no lo compara con una cifra de forraje: los 6 a 20
 * t/ha que circulan en otras fuentes pueden ser la misma planta medida de otro
 * modo. Valor nutritivo en floracion media (Niger): proteina cruda 11,3 %,
 * fibra cruda 32,5 %. La medula del tallo tiene 10 % de sacarosa.
 *
 * La segunda es el colapso de la superficie, que es el dato mas fuerte de la
 * ficha: hace un siglo el bourgou del delta central se estimaba en unas 250.000
 * ha, y hacia 1970 en 8.000-10.000 ha. Lo reemplazo el arroz, y despues
 * siguieron la menor lluvia, el menor nivel del rio, la sobrecosecha y el
 * sobrepastoreo. PROTA dice que la tendencia «will be difficult to reverse».
 *
 * La tercera es operativa y por eso entra en la razon de pasturas: en los
 * programas de regeneracion de Mali se plantan plantines o esquejes enraizados
 * a 10.000-16.000 plantas por hectarea. Se propaga por semilla, esqueje de
 * tallo y division. La semilla no tiene dormancia si se guarda bajo agua a 20
 * grados (casi 100 % de germinacion) y tiene 6-7 meses de dormancia si se
 * guarda seca. La planta llega a 2,5 m erguida y hasta 10 m flotando, tolera
 * hasta 4 m de agua y acompana un ascenso de 4 cm por dia.
 */
const PROTA_BOURGOU = { label: 'Brink, M. 2006 - «Echinochloa stagnina (Retz.) P.Beauv.», en Brink y Belay (eds.), PROTA 1: Cereals and pulses, Wageningen; version de Pl@ntUse del 26/08/2015', url: 'https://plantuse.plantnet.org/en/Echinochloa_stagnina_(PROTA)' };

/**
 * El Sudd segun One Earth. Superficie declarada 18.933.000 ha contra 188.837
 * km2 medidos: 0,26 %. Bioregion AT20 (West Sudanian Savanna), Sudan del Sur y
 * marginalmente Etiopia, objetivo de conservacion 27 % -el mas bajo de las
 * cuatro fichas del bioma 9- y nivel de proteccion 8 sobre 10.
 *
 * Lo que la ficha usa: unos 600 km de largo y otro tanto de ancho, a 380-450 m
 * sobre el mar, con planicies estacionales de hasta 25 km de ancho a los dos
 * lados del pantano principal. Lluvia de unos 800 mm en el sur y 600 en el
 * norte, de abril a septiembre, gobernada por la ZCIT. Y una frase que fecha el
 * cambio en direccion contraria a la del delta del Zambeze: «Since 1961, inflow
 * to the Sudd has increased substantially, presumably due to increased rainfall
 * around Lake Victoria».
 *
 * Fauna con cifras, que es lo que sostiene el modificador de reserva: mas de
 * 400 especies de ave y mas de 2,5 millones de individuos usando las planicies
 * cada ano; mas de 90 de mamifero; la mayor poblacion mundial de picozapato,
 * «estimated at around 6,400 individuals»; 758.000 cobos de orejas blancas y
 * 155.000 tiangs en los censos de 2007, contra un millon y medio millon
 * respectivamente en el pasado; y el lechwe del Nilo, endemico, en 30.000 a
 * 40.000. Protegidas: Ramsar del Sudd 57.000 km2, Parque Nacional de Shambe 620
 * km2, Reserva de Caza de Ez Zeraf 8.000 km2, Fanyikang 480 km2, mas parte de
 * Boma y Badingilo.
 *
 * Sobre el canal de Jonglei: planes desde 1902, obra empezada en 1978 y parada
 * en 1984 por la segunda guerra civil. Y el dano que ya hizo sin agua adentro:
 * «the empty canals block the annual movement of the tiang southwest to their
 * wet season grazing area, and many thousands have been shot as they try to
 * find crossing points».
 *
 * Escribe «Echinochloa pyramidals» por Echinochloa pyramidalis; la ficha no
 * copia la errata.
 */
const ONE_EARTH_74 = { label: 'Sudd Flooded Grasslands | One Earth', url: 'https://oneearth.org/ecoregions/sudd-flooded-grasslands/' };

/**
 * La tesis de Lamberts sobre el canal de Jonglei, que es de donde salen los
 * unicos numeros del bloque que miden una superficie inundada a lo largo de
 * cuarenta anos. Reconstruye el balance mensual del Sudd de 1961 a 2000 con el
 * modelo de Sutcliffe y Parks (1987), alimentado con lluvia del GPCC,
 * evapotranspiracion de Penman-Monteith calculada con datos de Juba y Malakal,
 * entrada en Mongalla y salida como Malakal menos Doleib Hill.
 *
 * El resultado que la ficha cita: entre 1961 y 1964 el pantano crecio «by
 * almost 300 % from 15 Gm2 to around 60 Gm2» -de 15.000 a 60.000 km2-, bajo a
 * unos 42.000 y despues a 35.000 hasta 1978, volvio a subir entre 1979 y 1981
 * por un aumento de la lluvia, y hasta 2000 fluctuo alrededor de 30.000 km2. Es
 * un humedal que cuadruplico su tamano en cuatro anos y no volvio.
 *
 * Y los escenarios del canal, que es lo que sostiene la razon de reserva: con
 * caudales fijos la reduccion es del 16 al 26 % del pantano permanente, del 13
 * al 22 % del estacional y del 15 al 25 % del total; para dejar 4,8 Gm3 al ano
 * aguas abajo el canal tiene que llevar 18 Mm3 por dia, y el escenario de 10
 * Mm3/dia en seca y 26 en humeda se lleva casi el 26 % del pantano total.
 *
 * Sobre el toich, que es el pastizal de ribera del que vive el ganado: lo
 * produce la inundacion estacional y sostiene los rebanos «from about January
 * until April»; los pantanos permanentes, inundados todo el ano, son «less
 * economically valuable» aunque sean refugio de fauna; y no hay con que
 * reemplazarlo, «there is no alternative to the toichs in a grazing economy
 * without recourse to irrigated grassland». Los Dinka, Nuer y Shilluk conviven
 * ahi con decenas de miles de grandes herbivoros.
 *
 * La frase que resume por que el motor de forraje por lluvia no sirve en este
 * bioma, y que esta escrita en la tesis y no deducida: «the natural production
 * of river-flooded grasses being a function of the annual fluctuation in river
 * discharge and thus of the annual variation in area flooded».
 */
const LAMBERTS_SUDD = { label: 'Lamberts, E. 2009 - «The effects of Jonglei Canal operation scenarios on the Sudd swamps in Southern Sudan», tesis de maestria, Twente University, agosto de 2009, 64 pags.', url: 'https://essay.utwente.nl/fileshare/file/59163/scriptie_E_Lamberts.pdf' };

const ONE_EARTH_69 = { label: 'East African Halophytics | One Earth', url: 'https://www.oneearth.org/ecoregions/east-african-halophytics/' };
const ONE_EARTH_70 = { label: 'Etosha Pan Halophytics | One Earth', url: 'https://www.oneearth.org/ecoregions/etosha-pan-halophytics/' };
const ONE_EARTH_72 = { label: 'Lake Chad Flooded Savanna | One Earth', url: 'https://www.oneearth.org/ecoregions/lake-chad-flooded-savanna/' };
const ONE_EARTH_73 = { label: 'Makgadikgadi Halophytics | One Earth', url: 'https://www.oneearth.org/ecoregions/makgadikgadi-halophytics/' };
/**
 * Las cuatro salinas del bioma 9, y por que no heredan nada de las cuatro
 * anteriores.
 *
 * Las fichas del 76, el 75, el 71 y el 74 comparten una ley: la superficie
 * inundada es funcion de la crecida de un rio, y el rio nace afuera del
 * poligono. Estas cuatro estan en el mismo bioma y la limitante es otra. El
 * agua que llega a un pan endorreico no se va aguas abajo: se evapora, y deja
 * la sal arriba. Por eso aca no hay una recta de Scholte que prediga el forraje
 * a partir de la profundidad de la crecida; hay una costra.
 *
 * Lo que este bloque midio y no esperaba:
 *
 * 1. DE LOS CUATRO HALOFITICOS, UNO SOLO LO CONFIRMA EN EL SUELO. El nombre de
 *    tres de las cuatro ecorregiones dice «halophytics», y SoilGrids devuelve
 *    Solonchaks dominantes unicamente en el Makgadikgadi: 31 % en el centro y
 *    29 % en Ntwetwe. Etosha da Calcisoles hasta el 54 %, las halofitas de
 *    Africa oriental dan un mosaico con Solonchaks al 11 % en un solo punto, y
 *    el lago Chad -que no se llama halofitico- da Arenosoles. El nombre
 *    describe la vegetacion, no el suelo medido, y las dos cosas no coinciden.
 *
 * 2. DONDE NO HAY SUELO, EL SERVICIO NO DEVUELVE SUELO. En el centro del pan de
 *    Etosha, en el centro del lago Chad y en dos de los seis puntos de los
 *    lagos sodicos, SoilGrids contesto con la lista de clases y sin una sola
 *    probabilidad: clase dominante nula. No es un error del servicio ni un
 *    hueco del dataset, es la respuesta correcta sobre una lamina de agua o una
 *    costra de sal. Lo que haria dano es rellenarlo con el promedio del borde,
 *    y por eso las cuatro fichas dicen cuantos puntos quedaron sin clasificar
 *    en vez de inventar un reparto.
 *
 * 3. EL CHOTT YA HABIA ESCRITO LA DIFERENCIA. La entrada de `chotts_sebkhas` en
 *    lib/sinCultivos.ts dice, desde antes de este bloque, que «la costra del
 *    chott no es pastizal inundable: es sal». Estas tres son pastizales
 *    inundables del bioma 9 que son sal. La frase separaba dos biomas y lo que
 *    separa en realidad son dos sustratos que el bioma 9 mete en la misma
 *    bolsa: su propio campo de suelos dice «a veces salinos o sodicos» y no
 *    cuantifica ese «a veces». Aca se cuantifica: una de cuatro.
 *
 * 4. EL 5,9 % DEL LAGO CHAD NO ESTA EN EL LAGO. El ECO_ID 72 tiene dos parches
 *    y el menor, de 1.900 kilometros cuadrados, esta a unos 680 kilometros al
 *    suroeste, en una mancha compacta de 64 por 50 kilometros entre 8,18 y 8,77
 *    de longitud este y 11,11 y 11,56 de latitud norte. RESOLVE confirma que es
 *    72, y difiere del lago en todo lo que se midio: 558 metros de altura
 *    contra 280, 726 milimetros de lluvia contra 438, cinco meses secos contra
 *    ocho y Acrisoles al 25 % contra Arenosoles. Es el patron del pinar de Toba
 *    otra vez, y la ficha lo dice en el resumen en vez de dejar que el nombre
 *    hable por el polígono entero.
 *
 * 5. LOS FLAMENCOS ATAN TRES DE LAS CUATRO. One Earth declara que el flamenco
 *    menor se mueve entre los lagos sodicos de Africa oriental y los pans de
 *    Etosha y Makgadikgadi. Son tres fichas de este mismo lote, en tres paises
 *    que no se tocan, y la poblacion es una sola. Ninguna de las tres puede
 *    conservar su parte sin las otras dos, y eso no sale de ningun modelo: sale
 *    de la pagina de las tres.
 *
 * Una advertencia sobre las temperaturas. One Earth dice que en los lagos
 * sodicos las maximas pasan «frequently above 40°C» y que en Etosha van «from
 * below zero in winter to over 45 °C in summer». NASA POWER devuelve maximas
 * mensuales medias de 33,8 a 39,3 en el 69 y de 41,3 a 41,5 en el 70. No se
 * contradicen: la fuente habla del extremo absoluto y la medicion de la media
 * mensual de la maxima diaria, que son dos magnitudes distintas. La minima si
 * se puede cotejar y coincide: el parche oeste de Etosha da -0,68 grados.
 */

// ── Los cinco manglares africanos, 18/12/2026 ─────────────────────────────
// Con estos y el de Nueva Guinea el bioma 14 queda completo en el mundo.
// La fisica de los seis se midio por punto porque One Earth da clima de
// escala de ecorregion y en una franja intermareal eso no sirve: la lluvia
// cambia miles de milimetros entre dos puntas del mismo poligono.
const ONE_EARTH_111 = { label: 'Central African Mangroves | One Earth', url: 'https://www.oneearth.org/ecoregions/central-african-mangroves/' };
const ONE_EARTH_112 = { label: 'East African Mangroves | One Earth', url: 'https://www.oneearth.org/ecoregions/east-african-mangroves/' };
const ONE_EARTH_113 = { label: 'Guinean Mangroves | One Earth', url: 'https://www.oneearth.org/ecoregions/guinean-mangroves/' };
const ONE_EARTH_114 = { label: 'Madagascar Mangroves | One Earth', url: 'https://www.oneearth.org/ecoregions/madagascar-mangroves/' };
const ONE_EARTH_116 = { label: 'Southern Africa Mangroves | One Earth', url: 'https://www.oneearth.org/ecoregions/southern-africa-mangroves/' };
const NASA_POWER = { label: 'NASA POWER — climatología mensual 1991-2020 (resolución 0,5° × 0,625°), consultada por punto', url: 'https://power.larc.nasa.gov/' };
const SRTM = { label: 'OpenTopoData — SRTM 30 m, consultado por punto', url: 'https://www.opentopodata.org/datasets/srtm/' };

const ONE_EARTH_31 = { label: 'Cape Verde Islands Dry Forests | One Earth', url: 'https://www.oneearth.org/ecoregions/cape-verde-islands-dry-forests/' };
const ONE_EARTH_32 = { label: 'Madagascar Dry Deciduous Forests | One Earth', url: 'https://www.oneearth.org/ecoregions/madagascar-dry-deciduous-forests/' };
const ONE_EARTH_33 = { label: 'Zambezian Evergreen Dry Forests | One Earth', url: 'https://www.oneearth.org/ecoregions/zambezian-evergreen-dry-forests/' };
// El rango de validez del bioma 2: un bosque seco tropical tiene 4 a 6 meses
// secos. Es la referencia contra la que tres de las diez entradas de este
// bioma -Cabo Verde, Fiji y Yap- quedan afuera por la física medida.
const MURPHY_LUGO = { label: 'Murphy y Lugo (1986) — Ecology of Tropical Dry Forest, Annual Review of Ecology and Systematics 17:67-88', url: 'https://doi.org/10.1146/annurev.es.17.110186.000435' };

export const BIOMAS_REGIONALES_AFRICA: Record<string, BiomaFicha> = {
  // AO, BI, CD, MW, MZ, TZ, ZM · ECO_ID 39 y 36 · bioma 7 · confianza media
  miombo_humedo_zambeziano: {
    id: 'miombo_humedo_zambeziano',
    nombre: 'Miombo húmedo zambeziano',
    emoji: '🌳',
    color: '#689F38',
    resumen: 'Una sola formación partida en dos ecorregiones de la meseta centroafricana: la central, de 102,4 millones de hectáreas, que cubre cerca del 70 % del centro y norte de Zambia, el tercio sudeste de la República Democrática del Congo, el oeste de Malaui, buena parte del oeste de Tanzania y partes de Burundi y del noreste de Angola; y la angoleña, de 45,0 millones, que ocupa todo el centro de Angola con las tierras altas de Huíla, Huambo y Bié. Juntas son 147,4 millones de hectáreas entre 1.000 y 1.600 metros, sobre una peneplanicie erosionada durante decenas de millones de años con inselbergs asomando. Del hábitat original no hay cifra publicada para el conjunto: la fuente dice que rodales de miombo prístino fueron talados o muy modificados en el pasado y después regeneraron. La red de áreas protegidas de la mitad central es extensa, con Kafue en Zambia y Upemba en el Congo, y no tiene ni una sola en Angola; las de la mitad angoleña están todas en Angola y son Luando, Cangandala y Mupa.',
    vegetacion: 'Lo que distingue al miombo de cualquier otra sabana, bosque o selva africana es el dominio de leguminosas de la subfamilia Caesalpinioideae, sobre todo de los géneros Brachystegia, Julbernardia e Isoberlinia. Los dominantes del dosel que nombran las fuentes son Brachystegia floribunda, B. glaberrima, B. taxifolia, Julbernardia globiflora, J. paniculata e Isoberlinia angolensis en la mitad central, y Brachystegia spiciformis, J. paniculata, Copaifera baumiana, B. boehmii, B. gossweilerii y B. wangermeeana en la angoleña. Casi todas las leñosas pierden la hoja en la seca y vuelven a brotar unas pocas semanas antes de que empiecen las lluvias, y muchas florecen en ese momento: el monte se adelanta a la lluvia en vez de esperarla. La lluvia es unimodal y se concentra en los meses más calurosos, de noviembre a marzo o abril, con una seca pronunciada en la estación fresca que llega a durar siete meses; en la mitad central son 1.000 a 1.200 mm y hasta 1.400 en altura, y en la angoleña va de menos de 800 mm en el sur a unos 1.400 en el norte y el oeste. Es parte del centro de endemismo zambeziano y tiene la riqueza florística más alta de todas las ecorregiones de miombo de África, con un pico en Zambia: puede sostener más de 3.000 especies de plantas y quizá varios cientos de endemismos.',
    fauna: 'La fuente de la mitad angoleña registra más de 170 especies de mamíferos, con cuatro casi endémicas chicas y una estricta, el ratón trepador de Vernay; la de la mitad central no da totales y nombra tres endemismos estrictos de mamífero, el ratón rayado de Rosevear y dos musarañas, la de Ansell y la de Upemba. La densidad de grandes herbívoros es baja, y la fuente lo atribuye a la estación seca dura, las sequías largas y los suelos pobres, que dan una vegetación de bajo contenido de nutrientes: eso sesga la comunidad hacia animales grandes y generalistas, el elefante y el búfalo africano (Syncerus caffer), que es la especie emblema de la mitad central. El antílope sable gigante (Hippotragus niger variani) es endémico de la mitad angoleña y estuvo diez años dado por extinto hasta que se lo redescubrió en 2005; quedan unos 40 individuos en Cangandala y menos de 50 en Luando, y la falta de machos maduros tras la caza de la guerra civil dejó como amenaza la hibridación con el antílope ruano. De aves no hay totales publicados y la fuente nombra como únicos endemismos estrictos al tejedor de Ruwet y al estrilda de cara negra (Estrilda erythronotos).',
    suelos: 'Acá no hay reparto de HWSD ni de SoilGrids por ecorregión: no se extrajo, y a la escala del dato que existe tampoco tendría sentido. El Soil Atlas of Africa del JRC es la base continental, está derivada de HWSD, fue reclasificada al sistema WRB y en el camino corrigió el 13 % del dato de suelos del continente, pero se publica a 1:3.000.000. Los órdenes, entonces: en la zona de sabana subhúmeda la mayor parte de los suelos de altura se clasifican como alfisoles, con oxisoles en Angola, la República Centroafricana y el Congo, y los oxisoles además son extensos en las zonas de alta lluvia de la cuenca del Congo y se prolongan por Zambia y Mozambique. La fuente de la mitad angoleña los describe muy lixiviados, tendientes a ácidos y pobres en materia orgánica, con drenaje restringido y anegamiento estacional en algunos sectores. Los números que importan para trabajarlos: el fósforo de superficie de estos suelos de sabana va de 80 a 150 ppm contra 1.500 a 3.000 ppm de un suelo templado, el fósforo orgánico queda entre 15 y 60 ppm, la capacidad de intercambio es tan baja que el calcio y el magnesio intercambiables suman 0,3 a 3,0 meq por 100 g, son arenosos, muchas veces someros sobre grava ferruginosa o plintita, y la acidez con aluminio castiga al maní y a la soja mientras la yuca y el café la toleran. Lo fértil está en parches y son dos: los montículos de termita, que concentran materia orgánica y nutrientes en un paisaje que no los tiene, y el borde del dambo, el bajo herbáceo estacional. Y una advertencia sobre el número que calcula esta misma app: su escalera de forraje crece con la lluvia anual y termina en 7.000 kg de materia seca por hectárea y por año para 900 mm o más, lo que acá da alrededor de una hectárea por equivalente vaca, mientras la carga publicada para el miombo son quince hectáreas por unidad animal. El motivo está en la literatura de la región: por encima de 800 a 900 mm, y sobre sustrato pobre, la relación entre lluvia y carga se deteriora y la carga puede incluso bajar, porque la lixiviación deja un pasto de baja calidad. Si vas a dimensionar un rodeo o el agua de bebida acá, la cifra de forraje de la app es la que hay que desconfiar.',
    saberes: [],
    especies: [
      'Miombo (Brachystegia spiciformis)',
      'Brachystegia floribunda',
      'Brachystegia boehmii',
      'Brachystegia taxifolia',
      'Julbernardia globiflora',
      'Julbernardia paniculata',
      'Isoberlinia angolensis',
      'Copaifera baumiana',
    ],
    // Los cuatro primeros son los que nombra la fuente de la propia ecorregión
    // 39 (maíz, yuca, sorgo y mijo; el tabaco, que es el cuarto que nombra, no
    // existe en el catálogo). Los otros cuatro salen del trabajo de Nyimba, que
    // es miombo zambiano pero seco: valen como repertorio regional de cultivos y
    // no como dato de esta ecorregión.
    cultivos: ['maiz_tropical', 'yuca', 'sorgo', 'mani', 'soja', 'caupi', 'girasol', 'batata'],
    aptitud: [
      { uso: 'pasturas', delta: 0, razon: 'El bioma suma 20 porque «el sistema pastoril es el nativo», y en el miombo el sistema nativo es un bosque. Las fuentes de las dos ecorregiones dicen que la densidad de grandes herbívoros está limitada por una vegetación de bajo contenido de nutrientes, y que la población humana es baja por los suelos pobres y por la mosca tsetsé, vector de la tripanosomiasis, que afecta tanto a las personas como al ganado doméstico. Las cargas publicadas para la formación ponen al miombo en el piso de su propio bioma y no en el techo: 15 hectáreas por unidad animal, contra 6 a 8 en sabana de Urochloa y 3 a 4 en pastizal aluvial inundable. El pasto bueno está en parches asociados a ríos y humedales, el dambo, no en el monte. Por eso el modificador queda en cero en vez de sumar, y no baja a negativo porque el pastoreo extensivo existe y es el de esos parches. Mirá la lluvia del punto antes de decidir: en el borde sur angoleño, por debajo de 800 mm, la relación entre lluvia y carga todavía no se da vuelta y ahí el premio del bioma se sostiene mejor.' },
      { uso: 'huerta', delta: -20, razon: 'El bioma de sabana no dice nada de la huerta y acá hay que decirlo, porque el sistema agrícola de este bosque no encuentra la fertilidad: la importa. El chitemene corta y quema la rama de una superficie de monte mucho mayor que la chacra para fertilizarla con la ceniza, y la fuente de la ecorregión avisa que con la población actual eso ya dejó de ser sostenible. El suelo es lixiviado y ácido, con 80 a 150 ppm de fósforo de superficie contra 1.500 a 3.000 de un suelo templado, con 0,3 a 3,0 meq por 100 g de calcio y magnesio intercambiables, muchas veces somero sobre grava ferruginosa o plintita, y con aluminio que castiga al maní y a la soja mientras la yuca lo tolera. Una huerta acá se planta en el parche fértil, que es el montículo de termita o el borde del dambo, y se sostiene con materia orgánica traída, no con el suelo del lugar.' },
    ],
    fuentes: [ONE_EARTH_39, ONE_EARTH_36, ATLAS_AFRICA, KER_SABANA, GORONGOSA, NYIMBA, RESOLVE],
  },

  // AO, MW, MZ, TZ, ZM, ZW · ECO_ID 42 · bioma 7 · confianza media
  miombo_seco: {
    id: 'miombo_seco',
    nombre: 'Miombo seco',
    emoji: '🪵',
    color: '#8D6E3A',
    resumen: 'La hermana seca del miombo: 119,26 millones de hectáreas repartidas entre el centro de Tanzania, Mozambique, el sudeste de Malaui, la meseta centroafricana sobre el noreste de Zimbabue y el sur de Zambia, y un área grande del suroeste de Angola. Llueven 600 a 1.000 mm, casi todo entre noviembre y marzo, y la seca fresca puede durar seis meses; las máximas medias van de 18 a 30 °C y las mínimas de 9 a 21 según la altura, con heladas en los sectores altos. El relieve es variable, de planicies llanas u onduladas a terreno quebrado, con granitos y gneises intrusivos asomando sobre el bosque como cerros redondeados —los dwalas— o inselbergs. Es parte del centro de endemismo zambeziano pero la mayoría de sus plantas son de amplia distribución y el endemismo local es bajo. El objetivo de conservación es el 37 % de la superficie y el nivel de protección es 7 en una escala de 0 a 10, que mide el porcentaje de esa meta ya protegido y no el porcentaje protegido. Afuera de las áreas protegidas, gran parte del hábitat fue convertida a lo que la fuente llama farmland de baja calidad, o está degradada por corta y fuego.',
    vegetacion: 'Lo mismo que define al miombo en general, el dominio de leguminosas Caesalpinioideae, con Brachystegia spiciformis y Julbernardia globiflora como los dominantes del dosel y Uapaca kirkiana, Brachystegia boehmii, Monotes glaber, Faurea saligna y Combretum molle como las otras comunes; en el miombo angoleño se vuelven localmente dominantes J. paniculata, Copaifera baumiana, B. gossweilerii, B. wangermeeana, Guibourtia coleosperma e Isoberlinia angolensis. Los géneros asociados son Afzelia, Burkea, Erythrophleum, Ficus, Monotes, Pterocarpus, Swartzia, Uapaca y Xeroderris, y la especie emblema de la ecorregión es la teca africana (Baikiaea plurijuga). Lo que importa para el uso es el estrato herbáceo, y está medido: la biomasa herbácea aérea de rodales mixtos relativamente poco disturbados va de 0,1 a 4,0 Mg/ha, que es el 2 a 5 % de la biomasa aérea total, con la mayoría de los valores registrados por debajo de 2,0; las hierbas de hoja ancha son cerca del 30 % de eso. La producción herbácea anual, medida siguiendo la biomasa y la necromasa a lo largo de la temporada, da 1,5 Mg/ha/año en miombo más seco de Zimbabue —57 % gramíneas, 43 % hierbas— contra 3,3 en Zaire. Y un aviso de método que vale para cualquier medición de pasto: el pico de rinde es sólo el 25 a 35 % de la producción aérea anual medida a lo largo de la temporada, así que un corte de fin de temporada subestima la producción tres o cuatro veces. La calidad es estacional y decide el año: la proteína bruta de las gramíneas baja de alrededor del 10 % en la temporada de crecimiento a cerca del 3 % en la seca, con la fibra subiendo, y el animal que vive de pasto engorda en la húmeda y pierde peso en la seca. El ramoneo de las especies del miombo, en cambio, mantiene más del 10 % de proteína bruta todo el año, aunque algunas especies tienen taninos condensados que reducen la disponibilidad de nitrógeno para el rumiante. El fuego es natural —las tormentas del comienzo de las lluvias lo prendían— y lo que cambió es la frecuencia y la estación en que se prende.',
    fauna: 'La diversidad de mamíferos es alta y el endemismo bajo. Los característicos del miombo son el antílope sable (Hippotragus niger), el alcéfalo de Lichtenstein (Alcelaphus lichtensteinii) y el duiker común, y además hay búfalo africano, kudú mayor, elefante, eland, grysbok de Sharpe, rinoceronte negro y cebra de Burchell, con león, leopardo, hiena manchada y perro salvaje africano entre los carnívoros grandes. Por las sequías anuales y los fuegos frecuentes, muchas especies dependen al menos estacionalmente de vegetación que no es miombo, adentro o al lado de la ecorregión, para comida, agua o refugio. De aves la riqueza es alta y el único casi endémico es el carpintero de Stierling. La caza furtiva de marfil es el proceso que más pesa: en el ecosistema Selous-Mikumi los elefantes bajaron de 70.406 en 2006 a 15.217 en 2014, y en la Reserva de Niassa de 20.364 a 4.441 entre 2009 y 2014. Y hay un insecto que decide el uso de la tierra más que cualquier mamífero: la mosca tsetsé, Glossina morsitans en el miombo, con G. palpalis y G. pallidipes más locales en ambientes ribereños y de monte cerrado, vector de Trypanosoma rhodesiense, que da la enfermedad del sueño en las personas, y de T. brucei, que da nagana en el ganado. Es benigna en la fauna silvestre trypanotolerante, que funciona como reservorio, y algunas razas bovinas indígenas son trypanotolerantes pero fueron reemplazadas en gran medida por razas exóticas susceptibles. Lo que separa al miombo seco del húmedo está acá: el desmonte puede erradicar la tsetsé localmente, y donde eso funcionó fue en las zonas más secas y de suelos relativamente someros, donde el rebrote leñoso es subóptimo y la tierra desmontada resultó fácil de mantener abierta; en las zonas más húmedas, sobre suelos profundos y bien drenados, el bosque vuelve y la mosca persiste.',
    suelos: 'Por zona de lluvia, la síntesis de CIFOR separa dos repartos: en el miombo de menor lluvia, Cambisoles ferrálicos y crómicos, Luvisoles crómicos y plínticos y Arenosoles; en el de mayor lluvia, Ferralsoles, Acrisoles, Luvisoles y Nitisoles. La base continental sigue siendo el Soil Atlas of Africa del JRC, derivado de HWSD y reclasificado a WRB, a escala 1:3.000.000: a esa escala el nombre del orden sirve y el porcentaje por ecorregión no, y de ahí no salió ninguno. El porcentaje lo da ahora el zonal de SoilGrids, más abajo. Lo que sí hay es medición adentro del polígono, en Mbamba, Nkuti y Mariri, en la Reserva Nacional de Niassa: catorce muestras a dos profundidades en siete sitios más cinco perfiles descriptos. La textura va de arena a arena franca en los primeros 20 cm y de franco arenoso a arcillo-arenoso por debajo de 60. La condición física es buena —estructura, drenaje interno, permeabilidad y porosidad—, con muy poca actividad biológica en la chacra abandonada y relativamente alta en el monte. La capacidad de intercambio catiónico efectiva es muy baja y cae con la profundidad: 3,84, 1,53 y 1,52 meq/100 g en los primeros 20 cm de chacra activa, chacra abandonada y monte, y 1,96, 0,67 y 0,86 entre 40 y 60 cm. Lo que falta es materia orgánica, nitrógeno total, fósforo disponible y potasio intercambiable, en todo el perfil; el calcio y el magnesio intercambiables están de moderadamente altos a muy altos en el suelo superficial de la chacra activa y del monte, y bajos en la abandonada. Y el pH va de 6,5 a 7,3, o sea de ligeramente ácido a muy ligeramente alcalino: acá el suelo no es ácido, al contrario del perfil lixiviado con aluminio del miombo húmedo, así que el límite es químico y biológico y no de acidez ni de estructura. El clima medido en ese sitio —1.418,4 mm de lluvia, 1.345,3 mm de evapotranspiración potencial, 69,6 % de humedad relativa media y 24,5 °C de media anual— está muy por encima del rango de la ecorregión: es un rincón húmedo de un polígono seco y ninguno de esos valores es un promedio regional. Y desde el 27/11/2026 hay reparto de superficie, que es lo que faltaba. El resumen zonal de SoilGrids contra el polígono, sobre 22.856.920 píxeles de 232 m, da Lixisoles 33,4 %, Ferralsoles 29,2 %, Arenosoles 13,9 %, Luvisoles 12,0 %, Acrisoles 4,3 % y Cambisoles 4,2 %, más Leptosoles 1,1 % y restos de otros catorce grupos. Hubo que medirlo por mosaico de quince tiles a resolución nativa, porque es el polígono más grande del catálogo —118 Mpx por capa— y no entra en un solo pedido, y submuestrearlo habría inventado clases. El recorte queda controlado contra el primario: la superficie recortada da 119,26 Mha, la misma cifra que cita One Earth. Y el reparto dice dos cosas que conviene no mezclar. La primera: el 67,2 % del polígono cae en el grupo lixiviado de la regla de acequia, pero ese grupo junta dos suelos que acá hay que distinguir, porque en la WRB el Lixisol y el Acrisol comparten la arcilla de baja actividad —menos de 24 cmolc por kg de arcilla en el horizonte árgico— y lo que los separa es la saturación de bases, del 50 % o más entre 25 y 100 cm en el Lixisol y por debajo en el Acrisol. La clase dominante de este polígono es justamente la saturada en bases, así que ese 67 % no desmiente el pH de 6,5 a 7,3 medido en Niassa: lo que dice es que el 80,9 % de la superficie —Lixisoles, Ferralsoles, Acrisoles y Arenosoles juntos— está sobre suelos cuya definición incluye poca capacidad de retener nutrientes, que es exactamente la limitante que esas catorce muestras midieron como ECEC. El zonal no cambia el mecanismo de esta ficha: le pone superficie y lo saca de un rincón. La segunda es el matiz que sí hace falta: que acá el suelo no sea ácido vale para Niassa y para los dos tercios del polígono que no son ni Ferralsol ni Acrisol, pero esos dos grupos suman el 33,5 %, o sea un tercio sobre suelo fuertemente meteorizado y de base pobre. Contra la síntesis de CIFOR el reparto coincide en Arenosoles, Luvisoles, Ferralsoles y Acrisoles, no devuelve Nitisoles —185 píxeles en todo el polígono—, deja a los Cambisoles en 4,2 % cuando CIFOR los pone primeros del miombo de menor lluvia, y pone como dominante un grupo que la lista de CIFOR no nombra. El zonal de HWSD v2 sigue sin extraerse, así que la comparación entre las dos bases que pide la regla de acequia todavía no se puede hacer: con una sola base la regla se abstiene y no propone ningún delta, y el −20 de la huerta no sale de ella sino de la ECEC, de los nutrientes que faltan, de la seca y de la Striga. Y el aviso sobre el forraje que calcula esta misma app, que acá tiene primario: su escalera crece con la lluvia anual y termina en 7.000 kg de materia seca por hectárea y por año para 900 mm o más, pero a escala regional la lluvia anual no predice el estrato herbáceo del miombo —la regresión publicada da r de 0,147, no significativa, y de pendiente negativa— mientras sí predice la biomasa leñosa y el área basal leñosa, y el rinde herbáceo cae exponencialmente con el área basal. Compuestas las dos relaciones publicadas sobre el rango de esta ecorregión, el rinde herbáceo baja de unos 660 kg/ha con 600 mm a unos 570 kg/ha con 1.000 mm: más lluvia hace más madera y la madera le hace sombra al pasto. Contra los 7.000 kg de la app son doce veces, o unas 3,6 veces si se corrige el rinde a producción anual con el factor de 25 a 35 % que publica la misma fuente. Si vas a dimensionar un rodeo o el agua de bebida acá, la cifra de forraje de la app es la que hay que desconfiar.',
    saberes: [],
    especies: [
      'Miombo (Brachystegia spiciformis)',
      'Julbernardia globiflora',
      'Brachystegia boehmii',
      'Uapaca kirkiana',
      'Monotes glaber',
      'Combretum molle',
      'Teca africana (Baikiaea plurijuga)',
      'Mninga (Pterocarpus angolensis)',
    ],
    // Los trece salen del informe de Niassa, que es el único dato agronómico
    // medido adentro del polígono: los cereales de base (maíz, sorgo, mijo), las
    // raíces (yuca, batata) y las leguminosas que la gente ya cultiva (maní,
    // caupí, guandul), más las que el propio informe propone introducir para
    // armar la capa arable (soja, guandul, girasol, sésamo, lablab y poroto
    // bambara). El arroz de secano salió de la lista: venía de la meseta de
    // Makonde, que da ECO_ID 28 y bioma 1.
    //
    // El lablab y el bambara entraron el 21/11/2026, cuando el catálogo de
    // `lib/especies.ts` los tuvo: hasta entonces el informe los nombraba, la
    // ficha no los podía listar y no se sustituyeron por nada parecido.
    cultivos: ['maiz_tropical', 'sorgo', 'mijo', 'yuca', 'batata', 'mani', 'caupi', 'guandul', 'soja', 'girasol', 'sesamo', 'lablab', 'bambara'],
    aptitud: [
      { uso: 'pasturas', delta: 0, razon: 'El bioma suma 20 porque «el sistema pastoril es el nativo», y acá el nativo es un bosque, igual que en el miombo húmedo pero con el primario abierto. El estrato herbáceo es el 2 a 5 % de la biomasa aérea: 0,1 a 4,0 Mg/ha, con la mayoría de los registros por debajo de 2,0. La lluvia anual no lo predice —la regresión publicada a escala regional da r de 0,147, no significativa, y de pendiente negativa— y lo que sí sube con la lluvia es el área basal leñosa, mientras el rinde herbáceo cae exponencialmente contra ella: el dosel se cierra alrededor de 10 m²/ha y todo el rango de lluvia de esta ecorregión está en o arriba de ese cierre. La calidad decide el resto: la proteína bruta de las gramíneas baja de 10 % a 3 % en la seca, que acá dura hasta seis meses, y el animal pierde peso en la mitad del año que importa; el ramoneo mantiene más de 10 % todo el año pero trae taninos condensados. Y la tsetsé restringe dónde se puede tener ganado, con el agravante de que las razas indígenas trypanotolerantes fueron reemplazadas por exóticas susceptibles. No baja a negativo porque el pastoreo es real y porque el miombo seco es justamente donde el desmonte queda abierto: pero el pasto que se compra desmontando es más pasto de peor especie —en el centro de Zimbabue el desmonte reemplazó Panicum maximum por no palatables— y menos confiable en los años de sequía, porque el árbol tolera la seca mejor que la hierba. Mirá la cobertura leñosa del punto antes de decidir, no la lluvia: acá la variable es el dosel, y nadie publicó todavía la densidad de árboles que optimiza el forraje.' },
      { uso: 'huerta', delta: -20, razon: 'El bioma de sabana no nombra la huerta, así que esto es un agregado y no una confirmación. El mecanismo no es el chitemene del miombo húmedo: acá el suelo medido no es ácido —el pH va de 6,5 a 7,3— y la condición física es buena, con estructura, drenaje y porosidad sanos. Lo que falta es capacidad de retener nutrientes y los nutrientes mismos: la capacidad de intercambio catiónico efectiva es de 3,84 a 1,52 meq/100 g en los primeros 20 cm y baja a 0,67 entre 40 y 60, y lo deficitario en todo el perfil es materia orgánica, nitrógeno, fósforo y potasio. A eso se le suma una seca de hasta seis meses y una trampa biológica que ninguna otra fuente del catálogo trajo: la Striga, asiatica y hermonthica, se vuelve severa después de dos o tres años seguidos de cereal y es, junto con la caída de fertilidad, lo que hace abandonar la chacra; en Mbamba la superficie de chacras pasó de 1.084 ha en 2006 a más de 2.215 acumuladas en 2016 y lo abandonado nunca se reusó. La salida que propone la propia fuente es construir la capa arable con fijadores de nitrógeno —soja, guandul, lablab, girasol— y con Faidherbia albida, que tira la hoja en la estación de lluvias; no es cal lo que falta, es carbono y nitrógeno.' },
      { uso: 'forestal', delta: 5, razon: 'El bioma castiga el forestal en −10 porque «forestar una sabana no es restaurarla», y esa razón no aplica acá: no hay pastizal que forestar, la cobertura nativa es el bosque y una rotación de monte bajo con sus propias especies es el sistema indígena, no una conversión. Pero paga poco y conviene decir cuánto. El incremento medio anual de biomasa en parcelas de rebrote de miombo seco es de 1,2 a 2,0 Mg/ha/año según tres conjuntos de parcelas —1,52 ± 0,61 sobre 4 parcelas, 1,45 ± 0,44 sobre 8 y 1,56 ± 0,67 sobre 5 para rodales de menos de 10, de 11 a 20 y de 21 a 50 años, más 1,41 y 1,95 de un trabajo y 1,17 y 1,48 de otro—, contra 2,2 a 3,4 en miombo húmedo, y la primera serie no es biomasa medida sino calculada del incremento de volumen suponiendo 0,778 Mg/m³ de densidad de madera. La biomasa en pie del rodal sigue una logística ajustada con r² de 0,886 excluyendo sus dos puntos más altos, que da unos 17 Mg/ha a los diez años, 55 a los veinte y 78 a los treinta, y la producción hace pico, según el texto del libro, a los 18 a 20 años: ésa es la rotación. La ecuación publicada pone ese pico un poco antes —el incremento anual de una logística se maximiza donde el término exponencial vale uno, acá a los 17 años—, así que la fuente no coincide del todo consigo misma y la rotación razonable es esa década larga, no un año exacto. La existencia en pie de madera aserrable es baja y dominada por fustes chicos, con alto potencial de regeneración bajo manejo. Y el uso compite de frente con la pastura por la sombra: descepar o anillar sube el rinde herbáceo un 260 % en promedio, con desvío de 419 % sobre 22 casos, así que es una dirección y no un coeficiente. El +5 dice que el uso es legítimo y nativo, no que rinda.' },
    ],
    fuentes: [ONE_EARTH_42, CIFOR_MIOMBO, NIASSA_SUELOS, ATLAS_AFRICA, SOILGRIDS, WRB, RESOLVE],
  },
  // BW, MW, MZ, NA, ZA, ZM, ZW + AO · ECO_ID 65 y 34 · bioma 7 · confianza media
  mopane: {
    id: 'mopane',
    nombre: 'Mopane',
    emoji: '🍂',
    color: '#A0522D',
    resumen: 'Un solo árbol define dos ecorregiones de la misma bioregión que el miombo, la AT11: la zambeziana, de 38,96 millones de hectáreas repartidas por las partes bajas del este del África austral entre Botsuana, Malaui, Mozambique, Namibia, Sudáfrica, Zambia y Zimbabue, y la angoleña, de 19,27 millones, que ocupa la cuenca de Owambo alrededor de las halófitas del Etosha a unos 1.000 metros, entre Angola y Namibia. Juntas son 58,23 millones de hectáreas. La zambeziana es una de las áreas más importantes del África austral por diversidad y biomasa de grandes mamíferos —cerca de la mitad de los elefantes y los rinocerontes que le quedan a África están ahí— y lo que moldea su vegetación son dos factores naturales que la fuente nombra juntos: el ramoneo del elefante y el fuego. El objetivo de conservación es el 52 % de la superficie en la zambeziana y el 65 % en la angoleña, con niveles de protección 7 y 6 en una escala de 0 a 10, que miden el porcentaje de esa meta ya protegido y no el porcentaje protegido. Lo que explica esa red de parques es lo mismo que decide el uso del suelo: la fuente lo dice sin rodeos, el potencial agrícola de la ecorregión es bajo y eso favoreció que se protegiera.',
    vegetacion: 'El mopane (Colophospermum mopane) domina las partes bajas y en muchos lugares lo hace hasta excluir a las demás especies arbóreas, y aparece como arbusto o como árbol según las condiciones locales: en la mitad angoleña crece en un bushveld bajo y espinoso. Las plantas características que acompañan son Acacia spp., Albizia spp., Combretum spp., Adansonia digitata y Xeroderris stuhlmannii en la zambeziana, y Acacia kirkii, A. nilotica, A. erubescens, Combretum apiculatum, Commiphora spp., Dichanthium papillosum, Indigofera schimperi, Peltophorum africanum y Spirostachys africana en la angoleña, donde conviven además matorrales de mopane, bosques del Kalahari occidental, la parte occidental del karstveld y el Cuvelai. La lluvia es de verano y estacional: 450 a 710 mm en la zambeziana, concentrados entre noviembre y abril, con media anual de 18 a 24 °C, y 350 a 500 mm en la angoleña, entre agosto y abril, con febrero como el mes de máxima y unos 110 mm. Y acá está lo que hay que entender antes de planificar un rodeo: el estrato herbáceo no depende de la lluvia sino del suelo y de la estructura del dosel. La fuente lo dice en una sola oración: hay tapices densos debajo de los claros del dosel de mopane sobre suelos favorables, y las gramíneas están casi completamente ausentes sobre las arcillas alcalinas pesadas e impermeables. El elefante entra en esa ecuación como un agente de apertura: derriba los árboles grandes, el claro que deja lo ocupa el pasto, y eso aumenta la frecuencia y la intensidad del fuego. Lo contraintuitivo, y es de la fuente, es que la vegetación de acá es más nutritiva que la de las ecorregiones de más lluvia que la rodean, y por eso la zona es conocida por sostener grandes concentraciones de ungulados.',
    fauna: 'La mitad zambeziana sostiene algunas de las poblaciones más importantes que quedan de rinoceronte negro (Diceros bicornis) y elefante, más rinoceronte blanco, hipopótamo —la especie emblema de la ecorregión—, búfalo africano, ñu azul, jirafa, kudú mayor y nyala, con león, guepardo, perro salvaje africano, hiena manchada y leopardo bien representados en varias áreas protegidas, y el grysbok de Sharpe entre los antílopes chicos. Dos subespecies endémicas de ungulado están confinadas al valle del Luangwa, el ñu de Cookson y la jirafa de Thornicroft, y entre las aves casi endémicas están el inseparable de Lilian, el inseparable cariblanco y el barbudo de Chaplin. La presión que más pesa es la caza furtiva: en Kruger había unos 384 rinocerontes negros en 2015 y en 2017 se mataron 504 rinocerontes en ese solo parque, el número más alto de Sudáfrica pese a que recibe mucho financiamiento. En la mitad angoleña los mamíferos más numerosos son la cebra de Damara, el ñu azul, el springbok y la jirafa, con el impala de cara negra como casi endémico, diez aves casi endémicas compartidas en su mayoría con el escarpe del Namib, el gecko endémico Afrogecko ansorgii y la segunda riqueza de arañas más alta de Namibia con 115 especies; ahí el ántrax se volvió una enfermedad importante dentro del Etosha. En esa mitad las poblaciones grandes quedaron reducidas tras la disolución de la Reserva de Caza N.º 2 en 1968 y la guerra civil angoleña, con el león, el rinoceronte negro y la jirafa localmente extintos en partes.',
    suelos: 'El orden de suelo que hay medido adentro de un bushveld mixto de mopane viene de Impala Ranch, en Botsuana: haplic Lixisol, de tipo sódico típico y caracterizado por la arcilla, clasificado según la FAO de 1991. El fósforo es bajo, y el trabajo lo atribuye a algo más general que ese predio, lo bajo que es el fósforo en los suelos del Kalahari. En la mitad angoleña el material de origen es la Secuencia Karoo —arena, limo, arcilla, carbón de bajo grado y tillita, de 300 a 130 millones de años—, y millones de años de depositación y de erosión por viento y agua produjeron una variedad compleja de suelos y de vegetación, que es la razón por la que ahí conviven cuatro formaciones distintas en una sola ecorregión. Cómo se comporta ese suelo es lo que importa y la fuente primaria lo afirma de los dos lados: las arcillas alcalinas pesadas son impermeables, y sobre ellas las gramíneas están casi completamente ausentes mientras que en los claros sobre suelos favorables hay tapiz denso. Lo que eso implica para quien lo trabaja está medido del lado namibio: en el centro-norte del país, que es donde está la mayor superficie desmontada para cultivo de toda Namibia, el suelo se agota después de tres o cuatro temporadas de cultivo, y el desmonte siguió avanzando a cerca del 2 % por año en las zonas más densamente pobladas y al 9 % anual en las periféricas menos pobladas desde 1996. El reparto de clases adentro de los dos polígonos no se extrajo —ni HWSD v2 ni SoilGrids—, así que la regla del número de acequia se abstiene y ningún delta de esta ficha sale de ella; el cruce de las dos bases que pide el contrato de este reino tampoco se puede hacer todavía. Y hay un aviso sobre el forraje que calcula esta misma app, porque acá es donde más puede equivocarse: su escalera crece con la lluvia anual y termina en 7.000 kg de materia seca por hectárea y por año para 900 mm o más, pero para el mopane la app no tiene ninguna medición de forraje —las dos mediciones vecinas de Kruger quedaron afuera del catálogo porque miden la biomasa parada y no la que creció— y la referencia medida más cercana que sí entró es la del bushveld central de al lado, la Estación Towoomba de Bela-Bela en Limpopo, que sobre 27 temporadas da 1.370 kg de materia seca por hectárea y por año con 645 mm de lluvia normal publicada, o sea con una lluvia que está adentro del rango de esta ecorregión. Esa cifra es de otra ecorregión, el bushveld central, y no se puede atribuir al mopane: lo que dice es en qué orden de magnitud conviene desconfiar.',
    saberes: [],
    especies: [
      'Mopane (Colophospermum mopane)',
      'Baobab (Adansonia digitata)',
      'Xeroderris stuhlmannii',
      'Combretum apiculatum',
      'Tamboti (Spirostachys africana)',
      'Acacia nilotica',
      'Peltophorum africanum',
      'Dichanthium papillosum',
    ],
    // Son tres y no quince a propósito, y el motivo es de qué lado del polígono
    // hay fuente leída. Los tres cereales los nombran las dos fuentes namibias:
    // el Atlas of Namibia dice que en las zonas comunales del norte se siembra
    // mijo perla —el mahangu— y maíz o sorgo para consumo doméstico, y que cerca
    // del 70 % de la superficie cultivada con cereales está con mijo perla y
    // sorgo. La evaluación de FAO y PMA da la superficie comunal de la campaña
    // 2008/09 medida: 258.981 ha de mijo contra 21.762 de sorgo, o sea que el
    // mijo es el 92 % de la superficie de los dos, y 63.324 t de mijo contra
    // 6.758 de sorgo y 7.357 de maíz de producción.
    //
    // Lo que falta, y conviene que esté escrito: esas dos fuentes describen la
    // cuenca de Owambo, que es el ECO_ID 34 y 19,27 Mha. La mitad zambeziana es
    // el doble de grande y cubre el lowveld del Limpopo y los valles del Zambeze
    // y del Luangwa, de los que esta ficha no leyó ninguna fuente. La
    // bibliografía de esa región nombra el algodón bajo contrato como el cultivo
    // comercial del valle del Luangwa, y no entró acá porque no se verificó.
    // El Atlas también nombra melones, porotos y nueces intercalados con el
    // mahangu y el maíz, sin precisar especie, así que tampoco entraron.
    cultivos: ['mijo', 'sorgo', 'maiz_tropical'],
    aptitud: [
      { uso: 'pasturas', delta: 20, razon: 'El número no se mueve y la razón sí, que es justamente el punto. El bioma suma 20 porque «es un bioma de gramíneas y pastoreo: el sistema pastoril es el nativo, no un reemplazo», y acá la conclusión es correcta pero el mecanismo que la justifica es otro: el mopane no es un bioma de gramíneas. Sobre las arcillas alcalinas pesadas e impermeables las gramíneas están casi completamente ausentes, y el tapiz denso aparece sólo en los claros del dosel sobre suelos favorables, así que lo que decide el pasto es el suelo y la estructura del monte, no la lluvia. Lo que sostiene al herbívoro es el ramoneo, y está medido: al final de la estación seca la hoja vieja de mopane da 13,4 % de proteína bruta, 69,0 % de digestibilidad in vitro, 1,15 % de calcio y 0,16 % de fósforo sobre materia seca, contra el 7,8 % de proteína bruta que una vaca adulta necesita para mantenimiento según la misma fuente. Eso es lo contrario del miombo, donde la gramínea cae a 3 % de proteína en la seca; acá la fuente primaria dice que la vegetación es más nutritiva que la de las ecorregiones de más lluvia de alrededor y que por eso la zona sostiene grandes concentraciones de ungulados. Pero hay tres cosas que el +20 no dice y conviene saber antes de comprar hacienda. La primera es que el recurso es la hoja caída y no la planta en pie: la fuente observa que las hojas frescas rara vez se consumen comparadas con las viejas caídas, y lo atribuye a posibles factores antinutricionales. La segunda es que el fósforo no alcanza —0,16 % contra el 0,2 % que pide un bovino de carne en crecimiento— y que la corrección es suplementar fósforo, no cargar más animales. Y la tercera es que la carga publicada que haría útil este número no existe: ni el Atlas of Namibia ni la evaluación de FAO y PMA dan una cifra de hectáreas por unidad animal para el mopane, el Atlas sólo dice que gran parte del país se presta a ganadería a cargas bajas, y la evaluación describe sobrepastoreo «por un número de animales muy superior a la capacidad de carga de la tierra» sin publicar esa capacidad. Es decir que se sabe que está excedida y no cuánto es. Mientras tanto el rodeo bovino de los cuatro distritos veterinarios comunales del norte de Namibia llegó a cerca de 1,6 millones de cabezas hacia 2018, unas tres veces más que en los años ochenta y principios de los noventa, con una extracción de apenas el 5 a 8 %.' },
      { uso: 'huerta', delta: -20, razon: 'El bioma de sabana no nombra la huerta, así que esto es un agregado y no una confirmación, y no sale de la regla del número: el reparto de suelo del polígono no se extrajo. Sale de tres cosas publicadas. La primera es el suelo: el orden medido en bushveld mixto de mopane es un Lixisol háplico de tipo sódico y arcilloso, con fósforo bajo que la fuente atribuye a los suelos del Kalahari en general, y la fuente primaria describe las arcillas alcalinas de la ecorregión como pesadas e impermeables. La segunda es la duración: en el centro-norte de Namibia el suelo se agota después de tres o cuatro temporadas de cultivo, que es el dato que convierte una huerta en una chacra itinerante. Y la tercera son los rindes, medidos en el sector comunal de la campaña 2008/09: el mijo y el sorgo rindieron entre 0 y 0,45 t/ha y el maíz comunal entre 0,5 y 0,55 t/ha, contra 3,87 t/ha de promedio del maíz comercial del mismo país y la misma campaña, con la familia cultivando de 1 a 5 hectáreas. Hay que ser justo con esa comparación: esa campaña venía de inundaciones en febrero y marzo de 2009, así que el rinde del año es piso y no media. Pero el sentido de la brecha no lo discute la fuente, que la atribuye al menor uso de semilla mejorada y de fertilizante del sector comunal por falta de capital de trabajo, y la propia evaluación afirma que con agricultura de conservación el rinde se puede multiplicar por dos o más. El −20 dice que acá la huerta arranca cuesta arriba, no que no se pueda: lo que la fuente del vecino bushveld sugiere es que el límite es de nutrientes y de agua, los dos manejables, y no de estructura.' },
      { uso: 'forestal', delta: 0, razon: 'Cancelación explícita del −10 del bioma, que está escrito sobre otra cosa: «forestar una sabana no es restaurarla, le cambia el régimen de fuego y de agua que la sostiene». Acá no hay pastizal que forestar. La cobertura nativa es un bosque que en muchos lugares domina un solo árbol hasta excluir a los demás, y la fuente lo llama woodland de punta a punta; el régimen de fuego que el bioma quiere proteger es, en esta ecorregión, consecuencia de que el elefante abra el dosel y entre el pasto, no la causa del sistema. Pero el cero se queda en cero y no sube, al revés de lo que se hizo en el miombo seco, porque ahí había con qué: el incremento medio anual de biomasa en parcelas de rebrote está publicado para el miombo y para el mopane esta ficha no lo encontró. Sin esa cifra se puede afirmar que el castigo no corresponde y no se puede afirmar que el uso rinda, y el mopane tiene fama de crecer despacio. Si aparece el incremento publicado, ésta es la entrada que hay que volver a mirar.' },
    ],
    fuentes: [ONE_EARTH_65, ONE_EARTH_34, DAMBE_MOPANE, ATLAS_NAMIBIA, FAO_WFP_NAMIBIA, ATLAS_AFRICA, RESOLVE],
  },
  // BW, ZA · ECO_ID 38 · bioma 7 · confianza alta
  bushveld_central: {
    id: 'bushveld_central',
    nombre: 'Bushveld central',
    emoji: '🦒',
    color: '#B5A642',
    resumen: '15,64 millones de hectáreas entre el sureste de Botsuana y el norte de Sudáfrica, en la bioregión de los pastizales subtropicales del sureste africano, la AT8, que es otra que la del miombo y la del mopane. Su límite sur está bien definido y es el pastizal del Highveld, más alto y más frío, de 1.500 a 2.000 metros; el rasgo de relieve que la caracteriza son las montañas Waterberg, que se levantan de la meseta ondulada hasta los 1.200 a 1.500 metros. La lluvia es de verano, con veranos calurosos y húmedos e inviernos frescos y secos: de 350 a 750 milímetros al año, y algo más en el Waterberg, de 650 a 900. La temperatura va de 3 grados bajo cero a 40, con media de 21, y es más alta que en el Highveld de al lado porque la cresta del altiplano le hace de reparo contra las masas de aire frío. El objetivo de conservación es el 26 % de la superficie, con nivel de protección 3 en una escala de 0 a 10. Y lo que define a esta ecorregión para quien va a trabajarla es que el uso dominante está publicado y es doble: en la provincia de Limpopo las prácticas principales de uso del suelo son la cría de fauna silvestre y la de ganado. Es, de las tres fichas africanas escritas hasta ahora, la única donde la app tiene mediciones propias adentro del polígono, y son tres.',
    vegetacion: 'Hay que leer la fuente de esta ecorregión con un reparo declarado: la ficha de One Earth del Central Bushveld abre afirmando que la ecorregión está dominada por rodales monoespecíficos de mopane, Colophospermum mopane, que es la descripción de las dos ecorregiones vecinas del mopane y no de ésta. Esa frase no se usa acá. El resto de su descripción sí es del bushveld y es consistente con el resto de la bibliografía. Hacia el norte la vegetación pasa a sabana arbolada, con Hyparrhenia filipendula e H. dissoluta como las gramíneas más comunes y el silver clusterleaf, Terminalia sericea, como árbol dominante, mezclado con poblaciones variables de Burkea africana. Hacia el sur, sobre los Springbok Flats, aparece el clay thorn bushveld, una sabana abierta dominada por especies de Acacia: A. tortilis, A. nilotica y A. nigrescens. Alrededor del Waterberg la sabana la caracterizan Terminalia sericea y Peltophorum africanum. La riqueza de plantas no es excepcional y hay pocos endemismos, salvo en el Waterberg. El dato de estructura que importa para planificar viene del sitio medido: en Nylsvley, la sabana de hoja ancha de Burkea tiene un componente de gramíneas sustancial, del 60 al 70 % de la cobertura, y lo que sostiene al animal es ese estrato de los claros entre árboles, no el dosel. Y el fuego no es una amenaza sino la herramienta: la fuente dice que los fuegos intencionales son esenciales acá para mantener la diversidad de plantas y para reducir la invasión de leñosas, y que los no controlados son una amenaza grande, sobre todo en las condiciones calurosas y secas de agosto y septiembre.',
    fauna: 'La riqueza de fauna es alta aunque sin endemismos entre los grandes mamíferos, y varias especies están amenazadas: rinoceronte negro, guepardo y elefante, con una población de elefantes estimada en 211 individuos en 2013 en el Parque Nacional de Pilanesberg, un parque de 503 kilómetros cuadrados montado sobre un complejo anular de colinas volcánicas. Hay comunidades diversas de ungulados: jirafa, cebra de Burchell, ñu azul y kudú mayor, con carnívoros como la hiena parda, el chacal de lomo negro y el caracal. Las poblaciones de leopardo son altas tanto dentro como fuera de las áreas protegidas, y el aumento reciente en la Reserva de la Biosfera del Waterberg podría deberse al crecimiento del número de campos de caza. Los endemismos estrictos son de reptiles y casi todos del Waterberg: el lagarto de collar del Waterberg, el gecko enano del Waterberg y el lagarto chato del Waterberg, más la tortuga de bisagra de Lobatse, el gecko de terciopelo de Muller y el lagarto chato enano. La especie emblema de la ecorregión es el topo dorado de Juliana, casi endémico, igual que el boulder chat. En Limpopo hay una tendencia reciente a repoblar con herbívoros indígenas las áreas de sabana de propiedad privada, y los campos de caza privados contribuyen de manera significativa a la conservación de especies como el rinoceronte blanco reintroducido. El contrapeso está publicado y conviene saberlo antes de instalar un rodeo: la fauna depredadora y carroñera del bushveld es percibida como plaga por los productores y se la extermina de rutina, con el chacal de lomo negro, el caracal y el buitre del Cabo como blancos habituales, y con especies que no son blanco, como el zorro orejudo, el protel y el cerdo hormiguero, muriendo seguido en el intento.',
    suelos: 'Esta ecorregión no tiene un suelo: tiene dos, opuestos, y cuál de los dos tenga el predio decide más que cualquier promedio de la ecorregión. Sobre los Springbok Flats, al sur, el tipo de suelo es inusual y la fuente lo nombra así: arcilla vértica negra o roja derivada de basalto. Es fértil, y por eso mismo los Springbok Flats son el hábitat más amenazado de la ecorregión: la pérdida directa de hábitat por avance de la agricultura es frecuente ahí porque, dice la fuente, esos suelos arcillosos fértiles son ideales para cultivo. El otro suelo está medido con análisis en el sitio de Nylsvley, 200 kilómetros al norte de Johannesburgo y adentro de esta misma ecorregión: suelos en general profundos, arenosos e infértiles, sobre arenisca a entre 55 y 145 centímetros de profundidad, con el tipo principal clasificado como ustoxic quartzipsamment y un reparto de arena, limo y arcilla de 0,85, 0,10 y 0,05. El pH es 5,2, el carbono del suelo 6.784 gramos por metro cuadrado y el nitrógeno 306. Es decir que en la misma ecorregión conviven un arenal ácido e infértil con 85 % de arena y una arcilla vértica fértil, y están a unos 150 kilómetros uno del otro. Esa es la razón por la que esta ficha no declara ningún modificador de huerta: el bioma global tampoco lo nombra, y poner un número único sería afirmar sobre el predio algo que el predio contesta mejor, porque acequia le mide el suelo con SoilGrids. El reparto de clases de suelo adentro del polígono tampoco se extrajo, ni de HWSD v2 ni de SoilGrids, así que la regla del número de acequia se abstiene y ningún delta de esta ficha sale de ella. Y hay una advertencia de obra que sigue de la arcilla vértica: un vertisol se agrieta en seco y se sella en húmedo, así que conviene revisar lo que la app dice sobre suelo expansivo y sobre escurrimiento en vertisol antes de dimensionar una represa o una zanja a nivel sobre los Springbok Flats.',
    saberes: [],
    especies: [
      'Silver clusterleaf (Terminalia sericea)',
      'Burkea africana',
      'Acacia tortilis',
      'Acacia nilotica',
      'Acacia nigrescens',
      'Peltophorum africanum',
      'Hyparrhenia filipendula',
      'Hyparrhenia dissoluta',
    ],
    aptitud: [
      { uso: 'pasturas', delta: 20, razon: 'El número del bioma no se mueve y la razón del bioma tampoco es falsa: esta es la sabana sobre la que está escrito ese +20, el sistema pastoril es efectivamente el nativo y el uso dominante publicado de la ecorregión es la cría de ganado y de fauna silvestre. Lo que el +20 no dice es cuánto, y acá por primera vez en este reino hay con qué decirlo, porque las tres mediciones caen adentro del polígono y las tres se verificaron contra RESOLVE sobre la coordenada que publica cada fuente. La carga publicada: la Estación de Investigación de Mara, del Departamento de Agricultura de Limpopo, a 29°25′ este y 23°05′ sur, declara una capacidad de carga estimada de 10 hectáreas por unidad animal de 450 kilos para su tipo de veld, el arid sweet bushveld, con 452,25 milímetros de lluvia media en el período de los ensayos. La producción medida: la Estación Towoomba, en Bela-Bela, da 1.370 kilos de materia seca por hectárea y por año de media de 27 temporadas entre 1949 y 1981, con 645 milímetros de lluvia normal publicada; esa cifra tiene su propio reparo, porque el sitio fue desmontado de todas las leñosas en 1949 y se mantuvo segado desde entonces, así que describe un pastizal manejado adentro de un paisaje de bushveld. Y la tercera, la más incómoda y la más honesta: en Nylsvley, el sitio del programa sudafricano del bioma de sabana, lo que se publica como material vegetal comible del estrato de gramíneas en los claros entre árboles son 76 gramos por metro cuadrado y por año, o sea 760 kilos por hectárea, de los cuales la gramínea aporta 60; pero la mejor estimación del total herbáceo con raíces del mismo sitio es 482, y el total herbáceo más leñoso 951, y la propia fuente avisa que el cálculo de 76 pudo subestimar sustancialmente la productividad y que las tres estimaciones no coinciden porque se calcularon con métodos distintos. No se restan entre sí: miden cosas distintas. Lo que las tres dicen juntas es que lo comible es una fracción de lo que crece, y que en esta ecorregión una unidad animal necesita del orden de diez hectáreas. Eso choca con el forraje que calcula esta misma app, y acá el choque es más grave que en el miombo porque no sale de una estimación visual ni de una composición de regresiones sino de un sitio medido y de una carga oficial: su escalera da 3.000 kilos por hectárea y por año para los 645 milímetros de Towoomba, contra los 1.370 medidos ahí, y 1.500 para los 452 de Mara. Compuesta con el uso admisible del 40 % que la app aplica a esa banda de lluvia y con los 9,9 kilos diarios de su equivalente vaca —composición mía, no un resultado publicado—, la app termina prometiendo unas 6 hectáreas por animal donde el organismo provincial publica 10. El error va para el lado peligroso, que es el que promete pasto que no existe, y de ahí salen la carga objetivo, el tamaño del rodeo y el agua de bebida que dimensiona la represa. Mientras el motor no se corrija, el +20 de esta ecorregión hay que leerlo como lo que dice: que el pastoreo es el uso legítimo y nativo acá, no que el pasto alcance para la carga que la app sugiere.' },
      { uso: 'forestal', delta: -10, razon: 'El número del bioma se conserva y la razón se reemplaza por una más fuerte y publicada para esta ecorregión. El bioma castiga el forestal en −10 porque «forestar una sabana no es restaurarla: le cambia el régimen de fuego y de agua que la sostiene», que es cierto y general. Acá el argumento es más directo: la fuente de la ecorregión dice que los fuegos intencionales son esenciales para mantener la diversidad de plantas y para reducir la invasión de leñosas, y nombra la invasión leñosa como una de las consecuencias de la ganadería, junto con la erosión y la alteración de la frecuencia de fuego. Es decir que acá el problema documentado no es que falten árboles sino que sobran, y que la herramienta de manejo del sistema es exactamente la que una plantación cancela. Plantar leñosas en un bushveld que ya se está densificando no es sumar cobertura: es acelerar el proceso que le baja la capacidad de pastoreo y después pedir que no se queme lo que hay que quemar. El −10 se queda en −10 y no baja más porque la magnitud de esa pérdida no se verificó en el primario para esta ecorregión: hay cifras publicadas de cuánto cae la capacidad de pastoreo con la densidad leñosa, pero son de otros tipos de veld del país y no se leyeron en su fuente original, así que no se usan.' },
    ],
    fuentes: [ONE_EARTH_38, ORNL_NYLSVLEY, MARA_LIMPOPO, SWEMMER_TOWOOMBA, ATLAS_AFRICA, RESOLVE],
  },

  zambezian_limpopo: {
    id: 'zambezian_limpopo',
    nombre: 'Bosque mixto zambeziano-Limpopo',
    emoji: '🦛',
    color: '#7F8C5A',
    resumen: '18,34 millones de hectáreas repartidas en cinco países —Botsuana, Malawi, Zambia, Mozambique y Zimbabue—, en la bioregión AT11, que es la misma del miombo. No es un bloque continuo: son parches que rodean los pastizales inundables zambezianos, bajan por el sur de Malawi y el sur de Zimbabue y siguen por el medio del sur de Mozambique, siempre sobre las zonas más bajas del este de África austral. La lluvia es de verano y va de 450 a 710 milímetros al año, concentrada entre noviembre y abril, con temperatura media anual de 18 a 24 grados. El objetivo de conservación es el 21 % de la superficie y el nivel de protección es 9 en una escala de 0 a 10, el más alto de las cinco fichas africanas escritas hasta ahora. Hay un reparo de lectura que conviene saber antes de creerle a la fuente sobre el predio: One Earth describe la ecorregión como de relieve plano a suavemente ondulado en los pisos de los valles, con elevaciones medias de 200 a 600 metros, y eso no cubre todo lo que el polígono contiene. Medidas contra RESOLVE, la Estación de Investigación de Matopos y la ciudad de Gweru, las dos en Zimbabue, caen adentro de esta ecorregión y están a 1.343 y 1.412 metros según el modelo de elevación. La prosa de la fuente describe los valles; el polígono abarca también el escalón de arriba. Y lo que hace a esta ficha distinta de las cuatro africanas anteriores es que acá la carga ganadera no hay que estimarla: está publicada por el organismo nacional, para todo el país y por región agroecológica, y hay además un ensayo de diez años adentro del polígono. Es también la primera ecorregión del reino con rendimientos agrícolas medidos por hectárea, y conviene tenerlos a mano porque son el orden de magnitud real de la agricultura de secano de acá: en una encuesta de 194 hogares y 339 parcelas del distrito de Nyimba, en la temporada 2021-2022, el maíz rindió 1.683 kilos por hectárea de media sobre 173 parcelas, con una dispersión enorme que va de 119 a 11.631; el maní 823 sobre 85 parcelas, el girasol 963 sobre 61 y la soja 808 sobre 14. La finca media era de 3,4 hectáreas con 1,83 cultivadas, toda la tierra bajo tenencia consuetudinaria. El mismo trabajo mide lo que cambia el manejo: casi la mitad de las parcelas, el 49,26 %, no usaba ninguna práctica de agricultura adaptada al clima, y las que sí usaban al menos una rindieron un 20,2 % más en el conjunto de los cultivos y un 21,5 % más en maíz, las dos diferencias significativas por emparejamiento de puntajes de propensión. Las prácticas que el trabajo encontró, en orden de frecuencia, son el pozo de siembra, el policultivo, la labranza cero, el subsolado en línea, la rotación, el estiércol, el cultivo en callejones, la arada en contorno, el compost, el manejo de rastrojo y los bordos. Esas cifras entran acá con un reparo que la fuente obliga a declarar: el trabajo publica el rango de coordenadas del distrito y no la posición de cada una de las doce aldeas, y ese rango cruza cuatro ecorregiones. El centro del distrito cae en ésta y las esquinas en el mopane y en los dos miombos, así que la atribución es de la mayor parte del distrito y no una certeza aldea por aldea.',
    vegetacion: 'Los dos factores naturales que le dan forma a la vegetación están nombrados por la fuente y son el ramoneo de los elefantes y el fuego. El elefante voltea los árboles grandes y abre claros que la gramínea ocupa, y con más pasto el fuego entra más seguido y más fuerte; el resultado normal de ese ida y vuelta es una sabana abierta de dos estratos, árboles grandes salpicados entre arbustos en distintos estados de crecimiento. Lo que pasa cuando se corta esa dinámica también está documentado y es el dato que más le sirve a quien planifica: la caída fuerte de los elefantes y de los demás ramoneadores por la caza descontrolada y el marfil durante la guerra civil de Mozambique en los años setenta dio treinta y cinco años de expansión del bosque en el Parque Nacional de Gorongosa. O sea que acá la leñosa avanza sola cuando falta el herbívoro que la frena, y ningún predio tiene elefantes. La composición cambia adentro del polígono y no hay una lista única. En el extremo zambiano, el distrito de Nyimba, cuyo centro cae en esta ecorregión, está descripto con cuatro formaciones juntas: miombo seco de Brachystegia spiciformis, B. boehmii y Julbernardia globiflora; bosque de mopane, Colophospermum mopane; bosque de munga, con Vachellia, Senegalia y Combretum; y bosque ripario de especies mezcladas. Esa mezcla no es una imprecisión de la fuente: medidas una por una, las esquinas del rango de coordenadas que el trabajo publica para el distrito caen en cuatro ecorregiones distintas, el mopane al norte y los dos miombos al sur, así que el distrito efectivamente las cruza y la descripción le corresponde. En el extremo zimbabuense hay gramíneas con nombre y medidas en el campo: el ensayo de diez años de Matopos siguió la abundancia de las especies decrecientes y las tres que se movieron entre sistemas de pastoreo son Themeda triandra, Setaria incrassata y Panicum novemnerve.',
    fauna: 'Es una de las áreas más importantes de África austral para la diversidad y la biomasa de mamíferos grandes, dentro del centro de endemismo zambeziano, aunque con pocos endemismos estrictos pese a la riqueza de vertebrados. El elenco de herbívoros grandes es largo: elefante africano, hipopótamo, búfalo africano, jirafa, cebra de Burchell, antílope acuático, antílope ruano, antílope sable y ñu azul, con leones, leopardos e hienas manchadas como carnívoros grandes. La especie emblema es el grysbok de Sharpe, Raphicerus sharpei, un antílope chico, tímido y solitario que es común acá. Las cifras de elefante que la fuente publica son de 2014 y dan 11.120 individuos en el Parque Nacional de Gonarezhou y 777 en el de Liwonde. Entre las aves casi endémicas están el inseparable de Lilian, el inseparable cachetinegro y el barbudo de Chaplin, y entre los reptiles el eslizón excavador de dos dedos, la lagartija de matorral de cola azul y la culebra de hocico de pluma del Sabi. La mayor parte de la ecorregión está en zonas de baja densidad de población humana y por eso buena parte del hábitat sigue en buen estado. La amenaza principal es la caza furtiva y la explotación de fauna, con carne de monte para venta, para consumo doméstico o para uso medicinal, y con animales muertos en represalia por el conflicto con la gente; los más cazados son el impala, el kudú, la cebra de Burchell y el búfalo, y también se mata hiena manchada, leopardo y león. Las otras amenazas que la fuente nombra son la pérdida de hábitat por agricultura de tala y quema para cultivos comerciales y la producción ganadera.',
    suelos: 'La fuente de la ecorregión dice poco y lo poco que dice importa en obra: las condiciones de suelo varían, pero los suelos de mopane tienen en general una zona de acumulación impermeable, y la vegetación crece sobre suelos fértiles, bien drenados y ligeramente básicos en las elevaciones intermedias entre los valles de los ríos y las tierras altas. Un horizonte impermeable a media profundidad cambia dos cosas que acequia calcula: el agua que infiltra deja de bajar donde ese horizonte empieza, así que el perfil se satura desde ahí hacia arriba y el escurrimiento aparece antes de lo que haría pensar la textura de la superficie, y una excavación que lo perfore puede perder la poca retención que ese horizonte daba. Lo que está mejor descripto está en el extremo zambiano y sale del trabajo del distrito de Nyimba: en las colinas y mesetas los suelos se clasifican como Litosoles y Cambisoles, y en los valles como Fluvisoles y Vertisoles, con el relieve pasando de 450 a 1.000 metros en el fondo del valle del Luangwa hasta la meseta y más arriba en las cumbres del oeste del distrito. Un Litosol es un suelo somero sobre roca y un Cambisol apenas tiene horizontes desarrollados, así que la parte alta ofrece poco espesor; el Fluvisol y el Vertisol del valle son lo contrario, profundos y pesados, y el Vertisol trae su propio pliego de condiciones, porque se agrieta en seco y se sella en húmedo. Antes de dimensionar una represa o una zanja a nivel en la parte baja conviene leer lo que la app dice sobre suelo expansivo y sobre escurrimiento en vertisol. Esta ficha no declara modificador de huerta, y la razón es distinta de la que llevó a la misma decisión en el bushveld. Acá no son dos suelos opuestos a ciento cincuenta kilómetros: es que el rango de lluvia que la propia ecorregión abarca, de 450 milímetros en la fuente continental a los 600 u 900 del extremo zambiano, cruza dos de las tres bandas de uso del forraje que la app aplica, y acequia ya le mide la lluvia y el suelo al predio con sus propias fuentes. Un número único de huerta afirmaría para los 450 lo mismo que para los 900. La regla del número de acequia tampoco participa: el reparto de clases de suelo adentro del polígono no se extrajo ni de HWSD v2 ni de SoilGrids, así que se abstiene, igual que en el mopane y en el bushveld, y ningún delta de esta ficha sale de ella.',
    saberes: [],
    especies: [
      'Rooigras (Themeda triandra)',
      'Setaria incrassata',
      'Panicum novemnerve',
      'Brachystegia spiciformis',
      'Brachystegia boehmii',
      'Julbernardia globiflora',
      'Mopane (Colophospermum mopane)',
      'Combretum sp.',
    ],
    cultivos: ['maiz_tropical', 'mani', 'girasol', 'soja', 'batata', 'caupi', 'bambara', 'algodon'],
    aptitud: [
      { uso: 'pasturas', delta: 20, razon: 'El número del bioma se conserva y la razón se reemplaza, por tercera vez en este reino y por el motivo más fuerte de las tres: acá la magnitud existe, la publica un ministerio y es para todo el país. El Ministerio de Tierras, Agricultura, Pesca, Agua y Reasentamiento Rural de Zimbabue publica la capacidad de carga del veld por región agroecológica, con la unidad ganadera definida en 500 kilos: 3 hectáreas por unidad en la Región Natural I, 4 en la II, 5 en la III, 8 en la IV y 12 en la V. Y adentro del polígono hay un ensayo que mide lo que cuesta pasarse. En la Estación de Investigación de Matopos, en Zimbabue, medida contra RESOLVE y adentro de esta ecorregión, el manual de investigación de sistemas ganaderos del ILCA publica la comparación de dos cargas entre 1978 y 1982: a 3,6 hectáreas por cabeza la tasa de concepción fue del 57 % y a 8,1 del 73 %, el ternero pesó 145 kilos a los 270 días contra 180, la mortalidad de vacas fue del 2,9 % contra 1,7 y la de terneros antes del destete del 8,6 % contra 4,5. El costo de la sobrecarga no es que se mueran los animales: es que nace menos de la mitad del ternero que podría nacer y el que nace sale treinta y cinco kilos más liviano. El segundo ensayo de Matopos, diez años sobre dos áreas de 45 hectáreas con treinta animales cada una, corrió a 0,4 unidades ganaderas por hectárea, que son 2,5 hectáreas por unidad, y sus autores lo presentan como carga alta que imita la de las áreas comunales. Su conclusión le da respaldo local a una advertencia que esta app ya hace con una fuente del hemisferio norte: armar esquemas rígidos de pastoreo rotativo sin haber determinado antes la carga correcta no mejora ni la producción animal ni la biomasa ni la cobertura basal, y en ese ensayo la ganancia máxima media de los novillos fue mayor con pastoreo continuo. Es exactamente lo que dice Holechek y lo que el módulo de manejos de acequia pone en su primera advertencia, ahora medido en África austral con bovinos Afrikaner y diez temporadas. Y de ahí sale el choque, que es el cuarto que esta app acumula con su propio motor de forraje y el más duro de todos. Sobre la coordenada de Matopos la climatología de NASA POWER da 585 milímetros anuales; la escalera de la app devuelve 3.000 kilos de materia seca por hectárea y por año para esa lluvia, le aplica el 40 % de uso admisible de su banda árida y, con los 9,9 kilos diarios de su equivalente vaca, termina en unas 3 hectáreas por animal. Tres hectáreas por unidad es lo que el ministerio publica para la Región Natural I, la de más lluvia y mejor suelo del país, y está por debajo de las 8 de la Región IV y a un paso de las 2,5 que el ensayo de diez años usó como tratamiento de sobrecarga declarada. La composición de esa cuenta es mía y no un resultado publicado, y las unidades no son la misma —la unidad ganadera del manual son 500 kilos de animal y el equivalente vaca de acequia está definido en energía, sobre una vaca de 400 kilos con su ternero—, pero esa diferencia va en contra de la app y no a favor: su unidad come menos y aun así pide menos hectáreas. Mientras el motor no se corrija, el +20 de esta ecorregión hay que leerlo como lo que dice: que el pastoreo extensivo es el uso legítimo y nativo acá, no que el pasto alcance para la carga que la app sugiere.' },
      { uso: 'forestal', delta: -10, razon: 'El número del bioma se conserva y la razón se cambia por la de la propia ecorregión, que es más concreta. El bioma castiga el forestal en −10 porque forestar una sabana le cambia el régimen de fuego y de agua que la sostiene. Acá hay un caso medido de lo que pasa cuando ese régimen se interrumpe, y va para el lado contrario al que haría pensar la intuición: la fuente de la ecorregión dice que el ramoneo de los elefantes y el fuego son los dos factores naturales que le dan forma a la vegetación, y que el desplome de los elefantes y de los demás ramoneadores durante la guerra civil de Mozambique dio treinta y cinco años de expansión del bosque en Gorongosa. Es decir que en esta ecorregión la cobertura leñosa no es lo que falta: es lo que avanza cuando se saca el herbívoro que la contenía, y un predio no tiene elefantes. Plantar leñosas acá se suma a un proceso que ya corre solo, y la herramienta de manejo que lo frenaba —el fuego— es la que una plantación cancela. El −10 no baja más porque la pérdida de capacidad de pastoreo por densificación leñosa no está cuantificada en el primario para esta ecorregión: lo que está publicado es el hecho, no la magnitud.' },
    ],
    fuentes: [ONE_EARTH_66, MANUAL_ZW, ILCA_MATOPOS, MAHIYE_MATOPOS, NYIMBA, ATLAS_AFRICA, RESOLVE],
  },
  // AO, NA, BW, ZM, ZW · ECO_ID 64 · bioma 7 · confianza alta
  zambezian_baikiaea: {
    id: 'zambezian_baikiaea',
    nombre: 'Bosque de teca del Zambeze',
    emoji: '🦓',
    color: '#C9A86A',
    resumen: '36,05 millones de hectáreas sobre arena profunda del Kalahari, en una faja ancha que va del límite entre Angola y Namibia hasta Zimbabue, repartida en cinco países: Angola, Namibia, Botsuana, Zambia y Zimbabue. Es la ecorregión más grande que este catálogo cubrió en el reino afrotropical, el doble que la del Limpopo. Pertenece a la bioregión AT11, la misma que el mopane y el Limpopo, con un objetivo de conservación del 49 % de la superficie y nivel de protección 6 en una escala de 0 a 10. Es una planicie drenada por el Okavango, el Cuando y el Zambeze superior. Y lo que la define para quien va a trabajarla no es el clima ni la fauna: es el suelo. Arena eólica profunda, casi sin arcilla ni limo, que es a la vez la razón por la que el bosque de teca existe acá y la razón por la que la agricultura no se expandió: la fuente de la ecorregión dice que las condiciones desfavorables, los suelos pobres en nutrientes y la alta variabilidad de la lluvia impidieron la expansión agrícola y por eso dejaron gran parte del hábitat intacto. Dos cosas que esta ficha mide y las fuentes no coinciden entre sí. La altura publicada es una planicie de 800 a 1.000 metros según One Earth y de 900 a 1.200 según la FAO; la app midió siete puntos del polígono contra SRTM de 30 metros y dio de 905 a 1.112, así que la fuente de 1961 le acierta mejor que la de 2020. Y la lluvia publicada va de menos de 400 milímetros en el suroeste seco a unos 800 en el extremo norte angoleño y zambiano; la climatología de NASA POWER sobre tres puntos del polígono dio 591 milímetros en el bosque de teca de Gwayi, 764 en Sesheke y 890 en Mongu, el último por arriba del techo publicado. Ese rango no es un detalle: adentro de una sola ecorregión, la lluvia cruza dos de las tres bandas de uso de acequia y tres escalones de su escalera de forraje.',
    vegetacion: 'El árbol que le da el nombre es la teca del Zambeze o mukusi, Baikiaea plurijuga, que no tiene nada que ver con la teca asiática salvo la madera: pertenece a las Caesalpinioideae y está casi restringida a la arena del Kalahari. La ecorregión es un mosaico de bosque dominado por esa especie, monte, matorral y pastizales secundarios, y gran parte cae dentro del subcentro de endemismo vegetal de Barotse, aunque la fauna tiene endemismo bajo. Hacia el norte pasa gradualmente al bosque seco siempreverde de Cryptosepalum y al miombo húmedo; sobre la llanura inundable de Barotse el anegamiento estacional suprime el crecimiento de los árboles y el bosque de teca deja lugar al pastizal, que es otra ecorregión. La estructura del rodal está publicada y es lo que más importa para planificar: en las mejores áreas hay hasta 20 fustes por hectárea, con fustes limpios y casi cilíndricos de hasta 11 metros sobre una altura total de 18 a 20, un sotobosque leñoso denso de trepadoras y enredaderas, y la frase que decide todo lo demás: el crecimiento de gramíneas y hierbas está casi ausente. El pasto de esta ecorregión no es un estrato del bosque, es lo que aparece cuando el bosque se saca. La misma fuente describe el mecanismo: la explotación por corta selectiva rompe o remueve el dosel, deja el desecho de copa y rama en el suelo, y entonces entra una cosecha pesada de pasto todos los años, que es exactamente lo que después obliga a una protección intensiva contra el fuego. El fuego penetra con facilidad, sobre todo en la seca tardía, y tras fuegos frecuentes se desarrolla un estrato arbustivo denso; muchas especies se adaptaron con corteza corchosa o que se desprende, y rebrotan de cepa con facilidad. Pero la especie dominante no: cuando el daño por fuego es severo, o después de un cultivo, Baikiaea plurijuga puede desaparecer por completo, porque no regenera con facilidad en sitios que se queman seguido.',
    fauna: 'Sostiene muchos mamíferos grandes y amenazados: rinoceronte negro, león, perro salvaje africano, guepardo y elefante, con manadas de cebra de Burchell y ñu azul. La lista de ungulados es larga y de sabana amplia: antílope ruano, antílope sable, bosbok, kudú mayor, impala, duiker, oribí, steenbok, eland común, ñu azul, búfalo, jirafa, tsessebe y cobo de agua. La avifauna tiene riqueza moderadamente alta por la variedad de hábitats y endemismo bajo; el bosque de Baikiaea es el hábitat preferido del cálao de Bradfield y de la garza pizarra, las dos casi endémicas, y hay una variedad rica de rapaces, con el serpentario, el buitre dorsiblanco, el buitre orejudo y el águila-azor africana. La ecorregión está poco poblada y por eso buena parte del hábitat no se modificó, con áreas protegidas bastante extendidas en los cinco países. Lo que sí está documentado como problema y conviene saber antes de alambrar: la caza furtiva es amplia, incluso dentro de algunas áreas protegidas, las rutas de migración anuales de los mamíferos grandes están seguido bloqueadas, y ninguno de los parques cubre el rango migratorio completo de animales como el ñu y el elefante. Y la fuente nombra un mecanismo que es directamente una decisión de predio: los alambrados de ganado aumentan la mortalidad cuando le cortan al animal el acceso al pastoreo y al agua. En Hwange el movimiento estacional del elefante está determinado por la seca y la lluvia, y una de las tres acciones prioritarias que la fuente propone para la década es la gestión regional del agua justamente ahí.',
    suelos: 'Acá la app encontró dos fuentes que parecían contradecirse sobre lo más importante que se puede saber de este suelo —si la arena del Kalahari retiene agua o no la retiene— y resultó que no se contradicen: describen dos suelos distintos, y cuál de los dos tenga el predio lo decide un dato que se puede medir. Martin, en el análisis que recoge la FAO, dividió estas arenas en dos. Las arenas superiores del Kalahari son gruesas y relativamente no erosionadas, tienen alrededor del 20 % de arena fina en los primeros 30 centímetros, y con eso poca capacidad de retención de agua, poca capilaridad y napa baja: sostienen nada más que un monte abierto y pobre. Las arenas inferiores están erosionadas, llegan hasta el 50 % de arena fina en esos mismos 30 centímetros, y con eso alta retención, alta capilaridad y napa alta: sostienen un bosque cerrado y bien desarrollado. Es decir que el porcentaje de arena fina del primer palmo es lo que separa un monte raquítico de un bosque, y es una medición que un productor puede hacer. La química la publica un trabajo de FAO sobre los Arenosoles del sur y el este de África, y lo primero que dice es que acá no hay un solo número: el pH medio del horizonte superficial de los Arenosoles está por debajo de 6 en Angola, Zimbabue y Tanzania, y es alcalino, por encima de 7, en Namibia y Sudáfrica. Esta ecorregión cruza los dos regímenes, así que el pH del predio hay que medirlo y no deducirlo de la ecorregión. Lo que sí es parejo es lo demás: el carbono orgánico es uniformemente bajo y rara vez pasa los 10 gramos por kilo, la capacidad de intercambio catiónico es baja, y un Arenosol es por definición más del 70 % de arena y menos del 15 % de arcilla. La misma fuente resume las propiedades características así: alta permeabilidad al agua, baja capacidad de retención de agua, bajo calor específico y contenidos de nutrientes muchas veces mínimos; dice que estos suelos tienen un número grande de atributos desfavorables para la agricultura sostenible, y que lo mejor es mantenerlos cubiertos de vegetación. Para dimensionar la escala: el 51 % de los Arenosoles del mundo están en África, y en Angola y Botsuana los suelos arenosos pasan la mitad del territorio nacional. Y hay un dato de agua que explica por qué el sistema funciona igual: la plántula de teca manda una raíz pivotante que llega a 1,8 metros al final de las primeras lluvias y a 9 metros o más en el árbol maduro, mientras gasta muy poco arriba. Esa es la estrategia de la arena: el agua no se queda en la superficie, se va hacia abajo, y la vegetación que prospera es la que la va a buscar. Para obra eso significa lo contrario de casi todo el resto del catálogo: sobre arena profunda el escurrimiento superficial es mínimo y una represa tiene poco que juntar y mucho por donde perder, mientras que lo que sí puede tener sentido es almacenar en el perfil. Conviene mirar lo que acequia mide del suelo en el punto antes de dimensionar cualquier cosa. La regla del número de esta app se abstiene en esta ficha: el reparto de clases de suelo adentro del polígono no se extrajo, ni de HWSD v2 ni de SoilGrids, así que ningún delta de abajo sale de ella.',
    saberes: [],
    especies: [
      'Teca del Zambeze o mukusi (Baikiaea plurijuga)',
      'Guibourtia coleosperma',
      'Pterocarpus angolensis',
      'Burkea africana',
      'Mongongo (Ricinodendron rautanenii)',
      'Baphia massaiensis',
      'Dialium englerianum',
      'Bauhinia petersiana',
    ],
    cultivos: ['yuca', 'mani'],
    aptitud: [
      { uso: 'pasturas', delta: 0, razon: 'El bioma suma 20 porque «es un bioma de gramíneas y pastoreo: el sistema pastoril es el nativo, no un reemplazo», y acá el nativo es un bosque donde el primario dice que el crecimiento de gramíneas y hierbas está casi ausente. Esta es la tercera ecorregión de este reino donde ese premio queda en cero, y la primera en la que hay fitomasa herbácea medida adentro del polígono. Un ensayo de carga y estación de pastoreo en bosque de Baikiaea del noroeste de Zimbabue publica la fitomasa herbácea en gramos de materia seca por metro cuadrado: fue más alta en los potreros pastoreados temprano en la estación de crecimiento, 53,5, y más baja en los pastoreados tarde, 27,8; por carga fue de 40,4 en los potreros de carga liviana y 32,7 en los de carga pesada. Son de 278 a 535 kilos de materia seca por hectárea. El mantillo acumulado dio 160,8 gramos por metro cuadrado en los pastoreados temprano y 205,4 en los no pastoreados y en los de estación media o tardía, o sea de 1.608 a 2.054 kilos por hectárea. Y de ahí sale el quinto choque de esta app con su propio motor de forraje, que es el más grande de los cinco: sobre el punto del bosque de teca de Gwayi la climatología de NASA POWER da 591 milímetros, y para esa lluvia la escalera de la app devuelve 3.000 kilos de materia seca por hectárea y por año. No son la misma magnitud y hay que decirlo: lo medido es fitomasa en pie después del animal, no producción anual, y el mantillo es acumulación de más de una temporada. Pero si la producción fuera de 3.000 kilos por año, el mantillo de un solo año sin pastorear ya pasaría los 2.054 que se midieron, así que la distancia es de un orden de magnitud y va para el lado peligroso, que es el que promete pasto que no existe. La razón física la nombra el otro primario y no es la lluvia: es el dosel y es la arena. Con la arena casi sin arcilla ni limo y el agua yéndose al perfil, el pasto aparece cuando se rompe el bosque, y el precio de romperlo es el fuego. Tres aclaraciones para que este número no se lea mal. La primera: las tres cargas de ese ensayo —tres vacas y cuatro cabras por hectárea la liviana, seis y ocho la media, once y dieciséis la pesada— son altísimas a propósito porque el ensayo estudiaba combustible de fuego, y no se pueden leer como capacidad de carga; su recomendación de pastorear a más de 0,1 unidades ganaderas por hectárea es un piso para quemar combustible, no un techo de sostenibilidad. La segunda: el cero no baja a negativo porque el pastoreo extensivo acá existe y es real, y porque la ecorregión cruza casi 500 milímetros de rango de lluvia. Y la tercera: mirá el dosel del punto antes de decidir, no la lluvia, igual que en el miombo seco.' },
      { uso: 'huerta', delta: -20, razon: 'El bioma de sabana no nombra la huerta, así que esto es un agregado y no una confirmación, y tampoco sale de la regla del número: el reparto de suelo del polígono no se extrajo. El valor es el mismo que llevan el miombo seco y el mopane, y se pone por analogía declarada con esos dos antecedentes del catálogo, no por una medición propia de la magnitud. Lo que sí es de esta ecorregión es el mecanismo, y son cuatro cosas publicadas. La primera es el suelo, y la fuente de FAO sobre los Arenosoles del sur y el este de África es tajante: tienen un número grande de atributos desfavorables para la agricultura sostenible, y lo mejor es mantenerlos cubiertos de vegetación. Los dos cultivos anuales que esa fuente nombra como mejor adaptados a un Arenosol son justamente los dos que esta ficha declara, el maní y la mandioca; también se cultiva tabaco, que el catálogo de especies de esta app todavía no tiene. La segunda es la más incómoda del lote y hay que decirla aunque vaya contra lo que esta app recomienda en casi todos los demás lugares: según esa misma fuente, en estos suelos las prácticas de conservación producen penalidades de rendimiento importantes aun cuando se agreguen cantidades grandes de nutrientes, porque la capacidad del suelo para estabilizar materia orgánica está limitada por los contenidos muy bajos de arcilla y de limo. La baja capacidad de intercambio y la baja retención de agua piden abono orgánico, pero las cantidades disponibles son mínimas y la materia orgánica se descompone rápido; el manejo que la fuente considera más apropiado son dosis frecuentes y chicas de fertilizante inorgánico. Es decir que acá la receta de traer materia orgánica tiene un techo físico, y que ese techo lo pone la textura. No es una razón para no cubrir el suelo, que la fuente pide expresamente: es una razón para no prometer que la cobertura sola va a construir la capa arable. La tercera es de dónde sale la fertilidad que sí hay: el plan de ordenación citado por la FAO dice que la dependencia de los barotse de sus bosques es muy considerable no sólo para cubrir sus necesidades sino también para mantener la fertilidad del suelo de las arenas donde cultivan sus alimentos. Acá el bosque no le compite a la chacra: la financia, y el sistema es cortar y quemar monte para fertilizar con la ceniza, cultivar unos pocos años y dejar el lote en barbecho. Desmontar para cultivar no libera tierra, le quita a la chacra la fuente de lo que la hace rendir. Y la cuarta es una helada, que ninguna otra ficha de sabana tropical de este catálogo tuvo que declarar. One Earth afirma que en la mitad sur de la ecorregión hiela, que la helada es ocasionalmente severa, por debajo de los 5 grados bajo cero, y que mata el crecimiento joven de los árboles; el primario de 1961 dice, por su lado, que en invierno pueden ocurrir heladas severas localmente, y esa palabra, localmente, es la que importa. La app midió tres puntos del polígono: la media mensual de la temperatura mínima diaria toca 2,1 grados en julio en el bosque de teca de Gwayi, 1,7 en junio en Sesheke y 3,2 en Mongu. Una media mensual no puede confirmar un extremo, así que esa medición no prueba la helada de 5 bajo cero; lo que sí muestra es que el mínimo típico de una noche de invierno está a dos grados del cero en una ecorregión tropical, y con eso la lectura que concilia las dos fuentes es que la helada acá es de radiación y es local: pasa en la noche despejada y en la hondonada donde se junta el aire frío, no en toda la región ni todos los años. Para una huerta eso es lo peor de los dos mundos, porque es un riesgo que el promedio de la región no muestra y que el emplazamiento decide. Si el predio está en la mitad sur, conviene mirar lo que acequia dice de los extremos de temperatura y del emplazamiento antes de elegir dónde va el plantel, y no poner lo sensible en el bajo.' },
      { uso: 'forestal', delta: 0, razon: 'Cancelación explícita del −10 del bioma, que está escrito sobre otra cosa: «forestar una sabana no es restaurarla, le cambia el régimen de fuego y de agua que la sostiene». Acá no hay pastizal que forestar. La cobertura nativa es el bosque, la fuente lo llama bosque y monte de punta a punta, y las especies rebrotan de cepa con facilidad, así que una rotación de monte bajo con sus propias especies es el sistema del lugar y no una conversión. Pero el cero se queda en cero y no sube a 5 como en el miombo seco, y acá el motivo no es que falte la cifra: es que la cifra que hay desaconseja prometer rendimiento. El crecimiento aéreo de la teca del Zambeze es de 13 centímetros el primer año y 30 en tres años, mientras la raíz pivotante llega a 1,8 metros al final de las primeras lluvias; el árbol recién empieza a dar semilla a los 30 años; los tocones de menos de 30 centímetros de diámetro rebrotan y suckerean, pero el rebrote es de calidad inferior; la vaina revienta y tira la semilla a unos 32 metros y no se le conoce otro medio de dispersión, porque no flota y se destruye si la come un ave o un animal; la regeneración suele ser profusa y después los roedores comen semilla y plántulas, lo que sumado a las bajas de la estación seca deja supervivencias pobres al año. El rendimiento maderero publicado es de 0,5 a 1 metro cúbico por hectárea como cifra normal, con hasta 5 en áreas buenas y extensas. Y el riesgo mayor está declarado por las dos fuentes: cuando el daño por fuego es severo, o después de un cultivo, la especie dominante puede desaparecer por completo, porque no regenera con facilidad donde se quema seguido. El cero dice que el uso forestal es legítimo y nativo acá, y que plantar la especie de la bandera es una decisión a treinta años. Si alguien busca madera de ciclo corto en esta ecorregión, la respuesta de este bosque es que no la tiene.' },
    ],
    fuentes: [ONE_EARTH_64, FAO_BAIKIAEA, GAMBIZA_BAIKIAEA, FAO_ARENOSOLES, ATLAS_AFRICA, RESOLVE],
  },

  kalahari_acacia: {
    id: 'kalahari_acacia',
    nombre: 'Bosque de acacias del Kalahari',
    emoji: '🪶',
    color: '#D4A373',
    resumen: '10,70 millones de hectáreas en una faja ancha que va del norte de Namibia hasta Botsuana, justo al este del delta del Okavango, repartida en sólo dos países. Es la primera ficha de este catálogo en la bioregión AT9, la de las tierras secas del Gran Karoo y el Kalahari, que es otra que la del miombo, la del mopane y la de la teca. Trae el objetivo de conservación más alto que este catálogo encontró en el reino afrotropical, el 91 % de la superficie, con nivel de protección 6 en una escala de 0 a 10. One Earth la ubica en el centro de la Gran Meseta Africana a una elevación de alrededor de 1.000 metros; la app midió cinco puntos del polígono contra SRTM de 30 metros y dio de 929 a 1.189, con los cuatro puntos namibios todos por arriba de 1.150, así que la parte namibia está casi 200 metros más alta que la cifra redonda publicada. Y esos 200 metros se notan: acá hiela. El clima es semiárido, con sequías en un ciclo aproximado de siete años, lluvia de verano de octubre a marzo y nada o casi nada entre mayo y agosto. La lluvia publicada va de unos 300 milímetros en el suroeste a 600 en el norte; la climatología de NASA POWER sobre cuatro puntos dio 405 en Eiseb, 436 en Gam, 513 en Tsumkwe y 520 en Sehithwa. El agua superficial es escasa y el drenaje de las áreas de sandveld está restringido a pans y valles secos, presentes sólo después de la lluvia. Pero lo que define a esta ecorregión para quien va a trabajarla es que son dos suelos con dos vegetaciones y dos manejos, y la fuente los nombra con las palabras que usa el productor: el sandveld, de arena, y el hardveld, de suelo más pesado con roca somera. Esa distinción no es descriptiva. El relevamiento de vegetación del área la encontró en los datos: la primera división de su clasificación de 451 parcelas separó exactamente esas dos cosas. Y la app midió los dos con SoilGrids.',
    vegetacion: 'Los árboles dominantes del núcleo son Lonchocarpus nelsii, Terminalia sericea, Burkea africana, varias especies de Combretum y dos acacias, Acacia erioloba, el espino camello, y Acacia luederitzii. En el sandveld los árboles altos están confinados sobre todo a lomas bajas de arena, donde dominan además Peltophorum africanum, Croton gratissimus, Acacia fleckii y Combretum zeyheri. En el hardveld los patrones de vegetación son complejos, resultado de los cambios de tipo de suelo ligados a cambios de la topografía subyacente, y ahí aparecen Colophospermum mopane, que es el mopane de la ecorregión vecina, Cenchrus ciliaris, Acacia nigrescens, Combretum apiculatum y Combretum imberbe. El único relevamiento ecológico que existe del área, con 451 parcelas levantadas en 2004 sobre 57.414 kilómetros cuadrados del este de Namibia, describió trece asociaciones vegetales y puso números a la diferencia: el sandveld dio 265 parcelas con 305 especies y son sabanas de hoja ancha, el hardveld dio 186 parcelas con 402 especies y son sabanas de hoja chica sobre suelos de ligera a muy francos, a veces sobre sustratos rocosos someros. Es decir que el hardveld tiene más especies en menos superficie muestreada. La asociación más extendida y la que domina el paisaje es la de Combretum collinum y Terminalia sericea. Y la que más le importa a quien trabaje el norte de la ecorregión es la de Acacia fleckii y Terminalia prunioides, que ocurre extensamente dentro de la Nyae Nyae y se muestreó al norte de Gam, sobre lomas bajas de caliza cubiertas por depósitos someros de arena, entre 1.110 y 1.130 metros. Ahí Terminalia prunioides domina el estrato arbóreo entre el 40 y el 60 % y el sotobosque arbustivo queda por debajo del 10 %: es un bosque cerrado y alto. La cobertura de pasto es variable y está dominada por gramíneas anuales, y se observaron apenas dos gramíneas perennes, Panicum maximum y Cenchrus ciliaris, lo que la fuente lee como indicativo del pobre recurso de pastoreo que estos bosques representan. El propio autor aclara que eso podría atribuirse al sobrepastoreo del área, pero que el sombreado pesado del dosel también impediría el crecimiento de buen pastoreo. Es el mismo mecanismo que el bosque de teca vecino y que el miombo seco, encontrado por tercera fuente independiente. Lo que amenaza a esta vegetación está medido y es triple: grandes partes están sobreutilizadas, sujetas a fuegos pesados regulares, o invadidas por arbustos, y el espesamiento leñoso en estas áreas se considera alto. Muchos productores recurren a cosechar postes de alambrado de Terminalia sericea como ingreso extra, que es un uso forestal real y de mercado.',
    fauna: 'La ecorregión fue parte de una ruta de migración estacional importante para grandes herbívoros, sobre todo durante las sequías: ñu azul, eland, cebra de Burchell, búfalo y hartebeest. Lo que pasó después es el hecho central de esta ficha y es una decisión humana, no un proceso natural. Los brotes de fiebre aftosa de los años cincuenta llevaron a levantar cientos de kilómetros de alambrados veterinarios, muchos de ellos cruzando la ecorregión, para aislar el ganado del búfalo salvaje, que se creía el portador principal de la enfermedad. Los alambrados siguen hoy y siguen interrumpiendo la migración del ñu y del hartebeest desde el Kalahari hacia el delta del Okavango, y por eso sus poblaciones en el Kalahari colapsaron. Las redes de alambrados que cruzan buena parte de Botsuana desorganizaron los patrones migratorios de varios mamíferos grandes y causaron una declinación masiva de las poblaciones de ñu, hartebeest, cebra y búfalo. Todavía hay mucho de la fauna carismática de sabana africana: ñu azul, hartebeest, kudú mayor y eland, y animales de ambientes más áridos como el gemsbok y el springbok. También hay mamíferos grandes amenazados, con elefante, león, perro salvaje africano y guepardo, de cuya población se estiman apenas 296 individuos en toda la ecorregión. La avifauna es rica: el tordo charlatán de lores negros es casi endémico, se encuentra al oeste del delta del Okavango y se extiende hacia Namibia, y es la especie bandera; el buitre orejudo, amenazado, aparece en toda la ecorregión. Buena parte de la vegetación natural sigue intacta y se conserva en áreas protegidas, en conservancies comunitarias como Eiseb y Omuramba Ua y en bosques comunitarios como Nyae Nyae y Ondjou; en Botsuana la ecorregión se extiende hasta el sitio Ramsar del delta del Okavango. One Earth dice que la ecorregión se conserva en parte del parque nacional de Khaudum, y la app verificó que es exactamente eso, una parte: la coordenada del centro del parque cae en la ecorregión vecina del bosque de teca y no en esta. La tercera de las tres acciones prioritarias que la fuente propone para la década es directamente una decisión de alambrado: reevaluar la necesidad de los cordones veterinarios, sacar los que ya no hacen falta, y donde haga falta controlar enfermedad, usar diseños que dejen pasar al elefante y a los otros migratorios sin dejar pasar al búfalo.',
    suelos: 'Esta ficha trae la primera medición de suelo que este catálogo hace adentro de un polígono africano, y lo que encontró corrige lo que uno esperaría de un nombre que dice Kalahari. La clase más probable de SoilGrids en siete puntos verificados da Calcisol en Tsumkwe con el 62 % de probabilidad, en la pan de Nyae Nyae con el 38, en Otjituuo con el 32, y da Arenosol en Gam con el 45 %, en la duna Mangetti con el 41, en Eiseb con el 34 y en Sehithwa con el 25. Es decir que esto no es la arena profunda y pareja de la ecorregión vecina: es un mosaico donde la caliza aflora o está somera en buena parte del área, y donde en el borde del Okavango aparece además Gleysol, con el 24 % en Sehithwa, o sea suelo con agua. Eso es exactamente lo que el relevamiento de vegetación describe por el lado de la geología: el área está sobre el sistema Kalahari, una cuenca antigua rellenada con limos, arcillas y arenas eólicas entre el Terciario y el Cuaternario, las arenas eólicas dominan la superficie, pero afloran ocasionalmente areniscas, calizas, esquistos y dolomitas de las secuencias mucho más viejas del Karoo y del Damara. Y adentro de la arena hay dos arenas, separadas por tamaño de grano, igual que en el bosque de teca pero por otro autor: arenas amarillas de grano grueso en las planicies y arenas rojizas de grano más fino sobre las dunas fósiles. Los paisajes arenosos son planos a ondulados, con pendientes de 6 a 9 grados, incisos por valles de omuramba o alternados con dunas fósiles ya vegetadas y sin movimiento. Un omuramba es un curso de agua somero sin gradiente visible, y es la pieza de relieve que decide la obra: esos valles tienen calcretas y crestas de caliza expuestas o subyacentes, y las pans que forma el escurrimiento limitado del área tienen arcillas grises a arenas grises. O sea que las dos únicas formas de juntar agua en la superficie están las dos asociadas a que abajo haya algo que no sea arena. Para la química hay que ir al trabajo de FAO sobre los Arenosoles del sur y el este de África, que vale para la mitad arenosa: más del 70 % de arena y menos del 15 % de arcilla por definición, carbono orgánico uniformemente bajo que rara vez pasa los 10 gramos por kilo, capacidad de intercambio catiónico baja, alta permeabilidad al agua y baja capacidad de retención, y un pH que en Namibia es alcalino, por encima de 7. Y hay un ciclo publicado que conviene entender antes de desmontar cualquier cosa, porque explica por qué acá el error no se corrige solo. El sobrepastoreo, sobre todo combinado con el sobreuso del recurso leñoso o con fuegos frecuentes, aumenta la exposición de la superficie del suelo tanto a la erosión eólica como a la desnitrificación, esta última porque la superficie descubierta se calienta más durante el día. Las arenas del Kalahari ya son de por sí extremadamente pobres en nutrientes, así que ese ciclo de desnitrificación reduce todavía más el estado de nutrientes y con eso reduce todavía más la cobertura vegetal, que era lo que protegía la superficie. La fuente lo llama un ejemplo clásico de retroalimentación biológica hacia la desertificación, en un ecosistema que de todos modos se predice que se va a aridizar y a convertirse en un mar de arena móvil en el próximo medio siglo. Y de ahí sale la regla de manejo más clara de toda esta ficha, que la fuente escribe así: para asegurar el uso sostenible de la tierra en el área es esencial que se mantenga una buena cobertura vegetal, sea dominada por pasto, por arbusto o por árbol. No importa qué cubre. Importa que cubra. La regla del número de esta app se abstiene igual que en el bosque de teca: siete puntos no son un reparto de clases de suelo del polígono, y sin ese reparto ningún delta de abajo sale de ella. Lo que sí puede hacer quien trabaje acá es mirar lo que acequia mide del suelo en su punto, porque la diferencia entre caer sobre Calcisol o sobre Arenosol cambia la obra, el cultivo y la carga.',
    saberes: [],
    especies: [
      'Espino camello (Acacia erioloba)',
      'Acacia luederitzii',
      'Acacia fleckii',
      'Lonchocarpus nelsii',
      'Terminalia sericea',
      'Terminalia prunioides',
      'Burkea africana',
      'Combretum collinum',
      'Combretum imberbe',
      'Peltophorum africanum',
      'Pasto buffel (Cenchrus ciliaris)',
      'Schmidtia pappophoroides',
    ],
    cultivos: ['mijo', 'caupi'],
    aptitud: [
      { uso: 'pasturas', delta: 20, razon: 'El número del bioma se conserva, y acá sí se conserva por la razón del bioma y no sólo por una vecina: esto es sabana, el pastoreo extensivo es el sistema nativo, la ruta de migración de los grandes herbívoros pasaba por acá, y la primera de las tres acciones prioritarias que la fuente propone para la década es promover prácticas sostenibles de agricultura y de manejo de pastizal, nombrando el pastoreo rotativo. Lo que esta ficha agrega no es un cambio de número: es la magnitud, y es la mejor que este reino le dio a la app. La Estación de Investigación de Sandveld del ministerio namibio corrió un ensayo de carga en sabana de espino camello desde 1985, con cuatro cargas expresadas en kilos de peso vivo por hectárea y 40 cuadrados de un metro cuadrado cosechados a ras de suelo en 48 potreros al final de cada estación de crecimiento. Hay que decir de entrada dónde está: la estación queda en 22 grados 2 minutos sur y 19 grados 7 minutos este, y esa coordenada, verificada contra RESOLVE, cae en la sabana xérica del Kalahari y no en esta ecorregión. Se usa igual, como analogía declarada del vecino inmediato, porque es la misma arena del sistema Kalahari, la misma formación de Acacia erioloba que la fuente nombra como dominante del núcleo de acá, y una lluvia media por período de 282 a 502 milímetros que se solapa con los 405 a 520 que la app midió adentro del polígono. Lo que el ensayo publica es el rinde de materia seca aprovechable contra la lluvia media de tres períodos distintos del mismo sitio, y ahí está el sexto choque de esta app con su propio motor de forraje, que es el primero que mide la pendiente de la curva y no un punto suelto. Con una lluvia media de 282 milímetros el rinde aprovechable fue de 621 a 694 kilos por hectárea según la carga. Con una media de 502 fue de 703 a 897. Y el pico de lluvia de la serie, 907 milímetros en la temporada 1999 a 2000, dio como máximo 1.228 kilos por hectárea en el tratamiento de carga media. La escalera de esta app, para esas tres lluvias, devuelve 700, 3.000 y 7.000. Acierta el escalón seco y se dispara en los húmedos: de 282 a 502 milímetros la escalera multiplica el forraje por 4,3 y lo medido en el mismo sitio, con los mismos potreros, se movió por 1,3. No son exactamente la misma magnitud y hay que decirlo: lo medido es el rinde aprovechable al final de la estación, con el animal adentro todo el año, y la escalera devuelve producción anual bruta. Pero aun duplicando lo medido para pasar de aprovechable a bruto, la distancia en los escalones húmedos sigue siendo de un factor 3, y va para el lado peligroso. Y dentro del polígono el problema tiene una forma más incómoda todavía: el escalón de los 500 milímetros de la escalera cae adentro de la ecorregión. Eiseb, con 405, y Gam, con 436, reciben 1.500 kilos por hectárea; Tsumkwe, con 513, y Sehithwa, con 520, reciben 3.000. Cien milímetros de diferencia y el motor duplica el pasto. Hay una segunda cosa medida que importa tanto o más que los kilos, y es lo que el ensayo encontró cuando miró la composición en vez del total. Al pasar de 15 a 35 a 45 kilos de peso vivo por hectárea, la producción aprovechable de las especies altamente deseables cayó de 14,88 a 0,90 y a 0,80 kilos por hectárea, un factor de dieciocho, y la de Schmidtia pappophoroides, cuya presencia la fuente lee como un pastizal en condición excelente, cayó de 128 a 85 y a 25. Mientras tanto el total apenas se movió: 443, 536 y 383 kilos por hectárea. El kilo se mantuvo porque las especies malas reemplazaron a las buenas. El tercer folleto del ensayo lo muestra especie por especie y a lo largo de la diagonal que va del aguada al punto más lejano del potrero: el índice de Anthephora pubescens, altamente deseable, pasó de 18 a 5; el de Stipagrostis uniplumis subió de 60 a 75 y el de la pionera Aristida stipitata subió de 17 a 38. La carga pesada no se lleva el kilo: se lleva la especie, y deja un pastizal que en composición parece de un lugar más seco aunque la lluvia no haya cambiado. Para esta app eso es más grave que un número mal calibrado, porque significa que un motor que sólo cuenta kilos no puede ver esta degradación: el mismo rinde sale de un pastizal excelente y de uno arruinado. Por eso el número de acá no baja de 20. El uso es el correcto y es el nativo. Lo que está mal es la cantidad de animales, y la cantidad no es lo que este número expresa. Tres cosas concretas antes de cargar. La primera: 45 kilos de peso vivo por hectárea resultó demasiado pesado para esta formación y el propio ensayo lo dice. La segunda: la capacidad de pastoreo calculada promedió 42 kilos de peso vivo por hectárea para sostener al animal desde el final de la estación de crecimiento hasta la lluvia siguiente, que son ocho meses y no doce, y con una vaca de 450 kilos eso da alrededor de 10,7 hectáreas por animal. La tercera, y es la que el relevamiento de vegetación namibio le dice de frente a esta app: en Namibia el concepto de capacidad de carga dejó de expresarse como una tasa fija por unidad de área y pasó a un concepto de biomasa, que es una estimación, que cambia todos los años, de cuánto forraje produjo la lluvia de la temporada anterior. El mapa oficial de capacidad de pastoreo de 1979, hecho por opinión experta, se considera desactualizado justamente por eso.' },
      { uso: 'huerta', delta: -20, razon: 'El bioma de sabana no nombra la huerta, así que esto es un agregado, y tampoco sale de la regla del número, que se abstiene por falta de reparto de suelo del polígono. El valor es el mismo que llevan el bosque de teca, el miombo seco y el mopane, y se pone por analogía declarada con esos antecedentes. La evidencia de acá es más dura que la de cualquiera de los tres, pero no hay base cuantitativa para separarla, así que no se inventa un escalón: se escribe el motivo. Son cuatro cosas y la primera es nueva en este catálogo. Acá hiela, y a diferencia del bosque de teca vecino no hay que deducirlo. One Earth dice que en junio y julio las temperaturas pueden bajar del punto de congelación; el relevamiento de vegetación del área publica días de helada contados, ocho al año en las partes más al sur y dos en las del norte; y la climatología de NASA POWER sobre cuatro puntos da la media mensual de la temperatura mínima diaria en 0,3 grados en junio en Tsumkwe, 1,5 en Sehithwa, y por debajo de cero en los otros dos, 0,3 bajo cero en Gam y 0,4 bajo cero en Eiseb, con julio también negativo ahí. Que la media del mes esté bajo cero es otra afirmación que la del bosque de teca, donde el mínimo típico quedaba a dos grados del cero: acá la mitad de las noches de junio de un año promedio hielan. Y es la cuarta ficha de sabana tropical del catálogo que declara helada, pero la primera donde el dato no es un extremo sino un conteo. La segunda cosa es el suelo, y tiene dos caras porque son dos suelos: sobre Arenosol vale todo lo que la fuente de FAO dice de estos suelos, con la capacidad de intercambio y la retención de agua bajas y la materia orgánica que no se estabiliza por falta de arcilla y de limo; sobre Calcisol, que es la clase más probable en tres de los siete puntos medidos, el problema es otro y es la calcreta, que a poca profundidad le pone un piso duro a la raíz y a la pala. La tercera es la lluvia y es la que decide los cultivos. Con 405 a 520 milímetros medidos adentro del polígono, los dos cultivos anuales que la ficha vecina del bosque de teca declara, el maní y la mandioca, ya no entran: el catálogo de esta app les pide 600 y más, y acá no los hay. Lo que sí entra, y además es lo que el Atlas de Namibia documenta que se cultiva en estas arenas, es el mijo perla, que acá se llama mahangu, con los porotos y las nueces que se intercalan con él. Es un contraste útil con la ficha de al lado: la arena es la misma y los cultivos son otros, porque lo que decide no es la textura sino los milímetros. La cuarta es el barbecho forzado y está medido en el Atlas de Namibia: los pequeños productores de estas áreas rara vez aplican fertilizante o estiércol, los nutrientes del suelo se agotan después de tres o cuatro temporadas de cultivo, y entonces hay que desmontar monte virgen para abrir una chacra nueva. El resultado nacional de ese ciclo son unos 20.000 kilómetros cuadrados desmontados contra 3.000 efectivamente cultivados en un año cualquiera, y la advertencia que lo acompaña es que sin esfuerzos concertados es casi imposible que las plantas indígenas, de crecimiento lento, vuelvan a establecerse en la tierra desmontada. En una huerta eso se traduce en una decisión simple: el costo real de abrir una chacra nueva acá no es el desmonte sino que el monte no vuelve, y por eso conviene dimensionar chico, con riego y con cobertura, antes que grande y de secano.' },
      { uso: 'forestal', delta: 0, razon: 'Cancelación del 10 negativo del bioma, que está escrito sobre otra cosa: forestar una sabana no es restaurarla, le cambia el régimen de fuego y de agua que la sostiene. Acá la cobertura nativa incluye árboles y la fuente la llama bosque: el nombre de la ecorregión dice bosque de acacias, los árboles dominantes están nombrados uno por uno, el relevamiento de vegetación midió doseles de 6 a 8 metros con cobertura alrededor del 12 % en el hardveld y hasta 40 a 60 % de cobertura arbórea en los bosques cerrados de Terminalia prunioides del norte, y hay un uso forestal que ya existe y tiene mercado: muchos productores cosechan postes de alambrado de Terminalia sericea como ingreso extra. Y el criterio de manejo de la fuente es explícito en que el árbol sirve: para asegurar el uso sostenible es esencial mantener una buena cobertura vegetal, sea dominada por pasto, por arbusto o por árbol. Pero el cero no sube a 5 como en el miombo seco, y el motivo acá es nuevo en este catálogo: el problema de esta ecorregión no es que falten leñosas, es que sobran. El espesamiento arbustivo se considera alto en estas áreas y está listado junto con el sobrepastoreo y los fuegos pesados como una de las tres amenazas que degradan la vegetación, porque el arbusto que avanza se come el recurso forrajero. Premiar la forestación donde el avance leñoso ya es el problema sería recomendar más de lo que está fallando. El cero dice entonces las dos cosas a la vez: cosechar madera y postes de las especies nativas es legítimo y es del lugar, y plantar leñosas nuevas para ganar cobertura es la herramienta equivocada acá, porque la cobertura que falta es la del pasto y la que sobra es la del arbusto. Si lo que se busca es cubrir el suelo, en esta ecorregión eso se hace bajando la carga y manejando el fuego, no plantando.' },
      { uso: 'reserva', delta: 15, razon: 'Agregado, porque el bioma de sabana tampoco nombra la reserva, y agregado con un número alto porque acá la reserva no es una renuncia productiva: es un uso con mercado documentado. Tres cosas lo sostienen. La primera es el objetivo de conservación de la propia ecorregión, el 91 % de la superficie, que es el más alto que este catálogo encontró en el reino afrotropical, más del doble que el de la ecorregión vecina del bosque de teca y tres veces y media el del bushveld central. La segunda es que buena parte de la vegetación natural sigue intacta y ya está bajo figuras que funcionan: áreas protegidas, las conservancies comunitarias de Eiseb y Omuramba Ua, y los bosques comunitarios de Nyae Nyae y Ondjou, con la ecorregión extendiéndose en Botsuana hasta el sitio Ramsar del delta del Okavango. La segunda de las tres acciones prioritarias que la fuente propone para la década es justamente promover el desarrollo de bosques comunitarios y conservancies para que las comunidades locales manejen sus recursos y generen medios de vida alternativos. Y la tercera es el número que convierte eso en una decisión económica y no en una declaración: en Namibia hay cerca de 700 establecimientos cubriendo más de 3,5 millones de hectáreas registrados para caza de trofeo, y las conservancies que manejan más de 10 millones de hectáreas de tierra comunal obtienen ingreso de la caza en sociedad con operadores, con el valor de los animales vendidos para trofeo excediendo por mucho el de los faenados para carne local y cuero. El mismo Atlas estima que la caza de trofeo remueve menos del 1 % del stock nacional de fauna por año, que es menos que la tasa normal de crecimiento poblacional. Dicho de otro modo: en esta ecorregión dejar monte y fauna rinde, y la ganadería compite con eso y no al revés. El número no sube más que 15 por una razón honesta: el pastoreo extensivo también es nativo acá y también es legítimo, así que la reserva es un uso excelente pero no el único que la ecorregión banca. Lo que sí conviene saber antes de decidir el alambrado, y está en la ficha de fauna, es que los cordones veterinarios de los años cincuenta cortaron la migración y colapsaron las poblaciones de ñu y hartebeest: cualquier cosa que se alambre acá se suma a esa red.' },
    ],
    fuentes: [ONE_EARTH_47, STROHBACH_KALAHARI, SPOTLIGHT_70, SPOTLIGHT_72, SPOTLIGHT_74, ATLAS_NAMIBIA, FAO_ARENOSOLES, SOILGRIDS, RESOLVE],
  },

  // La primera ficha africana de este catálogo que NO es de sabana: el ECO_ID 97
  // cae en el bioma 13 de RESOLVE, desierto y matorral xerófilo, así que el
  // bioma global que compone con ella no es `resolve_sabana_tropical` sino
  // `resolve_desierto_matorral_xerofilo`, que trae huerta −25, pasturas −15 y
  // reserva +15. Y es la primera del reino que **no mueve ningún número
  // heredado**: conserva los tres y les cambia la razón, y agrega el forestal
  // que el bioma no nombra. Que el bioma global le haya acertado los tres es,
  // en sí, el resultado del lote.
  kalahari_xerica: {
    id: 'kalahari_xerica',
    nombre: 'Sabana xérica del Kalahari',
    emoji: '🐾',
    color: '#C1683C',
    resumen: '68,86 millones de hectáreas entre Botsuana, Namibia y Sudáfrica: la ecorregión más grande que este catálogo cubrió en el reino afrotropical, casi el doble que la segunda. Pertenece a la bioregión AT9, igual que el bosque de acacias vecino, pero no al mismo bioma: RESOLVE la clasifica como desierto y matorral xerófilo, y es la primera ficha africana de este catálogo fuera de la sabana. El objetivo de conservación es del 52 % y el nivel de protección, 3. De las veintiuna coordenadas que se midieron contra el polígono, diecinueve caen adentro, desde Okakarara a los 20 grados 35 minutos sur hasta Kuruman a los 27 grados 28 minutos: casi siete grados de latitud. La altura medida va de 850 m en Askham a 1.526 m en la Estación de Sandveld, con siete de nueve puntos por arriba de los 960, que es lo que la fuente dice. Y la lluvia confirma el gradiente que la fuente declara, punto por punto: 450 mm en Ghanzi al noreste contra 238 en Askham y 240 en Aranos al suroeste. Es también la ficha con el frío más severo del reino.',
    vegetacion: 'Sabana abierta de gramíneas con leñosas espaciadas, y en las zonas más secas los árboles grandes quedan confinados a los cauces antiguos mientras las dunas rojas sostienen arbustos chicos, escobas y cañas de duna. Las gramíneas son de cuatro géneros: Schmidtia, Stipagrostis, Aristida y Eragrostis. La riqueza de plantas por unidad de área está entre las más bajas de todas las ecorregiones del sur de África y menos del 3 % de las plantas son endémicas. La degradación dominante no es la pérdida de cobertura sino el espesamiento leñoso, y tiene dos caras según la aridez: en los sitios semiáridos avanzan Acacia mellifera, Acacia karroo, Grewia flava y Dichrostachys cinerea, y en el suroeste árido lo hace Rhigozum trichotomum sobre los suelos calcáreos. Hay una trampa de lectura que conviene saber antes de identificar un pastizal acá: las dos Schmidtia dicen cosas opuestas. La perenne Schmidtia pappophoroides indica condición excelente, y la anual Schmidtia kalahariensis es la que domina lo que se pastorea fuerte. Cerca del río Molopo aparece además la exótica Prosopis glandulosa, a la que se responsabiliza del descenso del nivel de agua en las perforaciones de pueblo y de ganado.',
    fauna: 'La especie insignia es el gemsbok, un antílope grande de cuernos rectos muy adaptado a la aridez, y el león del Kalahari es el ejemplo de manual de adaptación al extremo: manadas más chicas y ámbitos más grandes que los de zonas más húmedas, más alto de cruz, más liviano y con muchos machos de melena negra. La diversidad de mamíferos grandes es notable para un sistema tan oligotrófico y árido, con león, guepardo, leopardo, hiena manchada y parda y licaón, más una variedad alta de carnívoros chicos. El nido comunal del tejedor sociable llega a seis metros de largo por dos de alto, pesa hasta mil kilos y aloja trescientos individuos, y está tan bien aislado que amortigua los extremos de temperatura de afuera. La historia que importa para el manejo es la de los que no están adaptados a la aridez: el ñu azul y el hartebeest tienen que moverse para comer y beber, y los alambrados de campo, veterinarios y de frontera son los principales responsables del desplome de sus números desde los años sesenta. Lo que se cortó fueron las migraciones estacionales hacia zonas más húmedas como el río Boteti y hacia el Schwelle, el cinturón de pans ricos en minerales que es área de parición en estación húmeda. El alambrado a prueba de leones de cien kilómetros que se levantó a fines de los noventa en el límite sureste del parque transfronterizo fracasó en su objetivo, porque chacales e hienas cavan debajo y los leones pasan, pero sí funciona como barrera para los ungulados silvestres en unos 2.000 kilómetros cuadrados.',
    suelos: 'Arenas del Kalahari de espesor variable, a veces de más de doscientos metros, pobres en nutrientes y de color pardo rojizo salvo donde el agua las lavó. La medición propia en nueve puntos del polígono encontró Arenosol como clase más probable en cinco, con 72 % en Khutse y 62 % en Aranos, que son los dos valores de arena más altos de todo el catálogo africano; Calcisol en tres, con 36 % en Askham y 35 % en Tsabong; y Luvisol en Kuruman, el borde este, donde además aparece Vertisol con 11 %. Los tres puntos que dieron Calcisol son los tres del suroeste, y eso corrobora el sustrato que la fuente nombra para la forma árida de degradación: el espesamiento de Rhigozum trichotomum ocurre sobre suelos calcáreos. Nueve puntos no son un reparto de superficie, así que de esta ficha no sale ninguna corrección de aptitud por limitante de suelo. Hay dos cosas más que conviene saber antes de proyectar una obra. La primera es que la arena se mueve: el pastoreo intensivo hace caer la perenne Stipagrostis amabilis, que es la que fija la duna, hasta 1,2 kilómetros de la perforación, y ahí las dunas se reactivan aunque la cobertura arbustiva siga alta. La segunda es que el agua subterránea existe y es lo que hizo posible el poblamiento ganadero permanente, pero su calidad decide dónde se puede vivir: entre el alambrado del parque y la cuenca del Molopo hay unos 2.000 kilómetros cuadrados sin agua potable de perforación por la salinidad.',
    saberes: [],
    especies: [
      'Espino camello (Acacia erioloba)',
      'Espino camello gris (Acacia haematoxylon)',
      'Espino negro (Acacia mellifera)',
      'Acacia hebeclada',
      'Árbol del pastor (Boscia albitrunca)',
      'Terminalia sericea',
      'Grewia flava',
      'Ziziphus mucronata',
      'Rhigozum trichotomum',
      'Schmidtia pappophoroides',
      'Stipagrostis amabilis',
      'Eragrostis pallens',
      'Anthephora pubescens',
    ],
    aptitud: [
      { uso: 'pasturas', delta: -15, razon: 'El número del bioma no se mueve, porque el bioma ya dice lo correcto: la carga que aguanta es baja y el error se paga con desertificación y no con menos kilos. Lo que esta ficha agrega es cuánto, medido en dos países y por dos métodos distintos. La FAO publica para esta sabana árida una capacidad de carga de 30 a 40 hectáreas por unidad de ganado mayor, y con la conversión que esa misma fuente cita —11,25 kg de materia seca por unidad y por día, con factor de uso 0,4— eso equivale a producir de 257 a 342 kg de materia seca por hectárea y por año. La escalera de la app devuelve 700 para los 238 a 287 mm del suroeste y 1.500 para los 400 a 450 del noreste: de dos a seis veces más, y el error va para el lado peligroso. Y acá el gradiente cruza los dos escalones a la vez, que es la primera vez que le pasa a una ecorregión de este catálogo: entre Tsabong con 287 mm y Okakarara con 400 hay ciento trece milímetros, y en el medio quedan tanto el escalón de forraje como el umbral que separa la banda desértica de la árida, así que la oferta aprovechable que la app calcula salta de 210 a 600 kg por hectárea, casi el triple, entre dos puntos del mismo polígono. Las cargas reales del distrito sur de Kgalagadi son de 9 a 20 hectáreas por unidad, con 11 de media en el pastoreo comunal, 14 en las estancias privadas y 9,5 en los cotos de caza, o sea de dos a cuatro veces más pesadas que la capacidad publicada. La consecuencia está relevada: en diez sitios con transectos de cinco kilómetros desde la aguada se encontró de 70 a 90 % de suelo desnudo bajo todos los usos, y el espesamiento por Acacia mellifera avanza igual en tierra comunal que en estancia privada, así que cuarenta años de cambio de tenencia no lo evitaron. La seña temprana no es el kilo sino la especie: donde se pastorea fuerte domina la anual Schmidtia kalahariensis, donde se pastorea moderado la perenne Eragrostis lehmanniana, y las perennes nutritivas quedan en las áreas de manejo de fauna. Y lo que más pesa del relevamiento es otra cosa: entre 2000 y 2013 la variabilidad del índice de vegetación de un año a otro fue mayor que cualquier efecto del uso de la tierra o del manejo, así que acá el año manda más que la decisión, y una carga fija es la forma de equivocarse todos los años.' },
      { uso: 'huerta', delta: -25, razon: 'El número se queda y el motivo cambia, y el motivo cambia qué hay que medir antes de invertir. El bioma dice que sin agua traída de otro lado no hay huerta y que el sistema histórico es el oasis; acá el agua traída existe, porque la perforación profunda es justamente lo que permitió que el ganadero comercial se estableciera de forma permanente, y el problema es que puede no servir. Entre el alambrado del parque y la cuenca del Molopo hay unos 2.000 kilómetros cuadrados sin agua potable de perforación por la salinidad del agua subterránea, y una de las tres acciones prioritarias que la fuente pide para la ecorregión es desalinizar o sacar de servicio las fuentes de pésima calidad. Así que lo primero que hay que medir acá no es la lluvia sino la conductividad del agua del pozo. La lluvia igual manda: 238 mm en Askham y 240 en Aranos contra 450 en Ghanzi, y la propia fuente la describe como notablemente parchada. Y el frío es el más severo de las siete fichas del reino: hay media mensual del mínimo diario bajo cero en ocho de los nueve puntos medidos, con cinco meses seguidos en Kuruman y hasta 3,7 grados bajo cero de media, mientras la fuente publica noches de invierno de catorce bajo cero. Esta ecorregión no lleva lista de cultivos, y el motivo está escrito aparte: lo que le corresponde es forraje y no hortaliza.' },
      { uso: 'forestal', delta: -20, razon: 'El bioma no nombra el uso forestal y acá hay que nombrarlo, porque el espesamiento leñoso no es una consecuencia lejana sino la forma dominante de degradación. En los sitios semiáridos avanzan Acacia mellifera, Acacia karroo, Grewia flava y Dichrostachys cinerea, y en el suroeste árido Rhigozum trichotomum sobre los suelos calcáreos, que son los mismos tres puntos donde la medición propia dio Calcisol. El avance es a expensas de la capa de pasto y está documentado por igual en tierra comunal y en estancia privada. Plantar leñosas acá es acelerar el proceso que está arruinando el pastizal, y el gasto que la región ya hace en sentido contrario lo confirma: la FAO estima diez millones de rand al año en herbicidas para controlar el avance leñoso en el bioma de sabana sudafricano. Lo que falta acá no es árbol: es cobertura de pasto.' },
      { uso: 'reserva', delta: 15, razon: 'El número se queda y la razón es otra. El bioma lo apoya en la costra biológica del suelo, que se rompe en una pasada y tarda décadas; acá lo que está en juego es la conectividad, porque la amenaza que la fuente pone primera son los alambrados de campo, veterinarios y de frontera, y una de las tres acciones prioritarias es reevaluarlos y removerlos donde se pueda. Hay superficie protegida de verdad: el parque transfronterizo de Kgalagadi, proclamado en 1931, la Reserva Central del Kalahari junto con la de Khutse, y varias conservancies comunales namibias. Pero el objetivo de conservación es del 52 %, el más bajo de las siete fichas del reino, y el nivel de protección es 3. Y acá no corre el argumento económico que sostiene el mismo número en la ecorregión vecina: la veda nacional de caza de Botsuana, vigente desde principios de 2014, eliminó enteramente el ingreso por licencias, y los cotos de caza privados del distrito dan una pérdida media de 2,07 dólares por hectárea y por año contra una ganancia de 1,21 en las estancias ganaderas. Por eso el número no sube: lo que sostiene el 15 es la función ecológica y no un mercado.' },
    ],
    fuentes: [ONE_EARTH_97, FAO_SUDAFRICA, DOUGILL_KALAHARI, ELD_KGALAGADI, SPOTLIGHT_70, SPOTLIGHT_74, STROHBACH_KALAHARI, ATLAS_NAMIBIA, FAO_ARENOSOLES, SOILGRIDS, RESOLVE],
  },

  // MZ, SZ, ZA · ECO_ID 48 · bioma 7 · confianza alta
  limpopo_lowveld: {
    id: 'limpopo_lowveld',
    nombre: 'Lowveld del Limpopo',
    emoji: '\u{1F3DE}\uFE0F',
    color: '#5A7D3A',
    resumen: '8,24 millones de hectáreas entre Mozambique, Esuatini y Sudáfrica, en la bioregión AT8, que es nueva en este catálogo. Es la ecorregión más chica de las nueve escritas en el reino —una octava parte de la sabana xérica del Kalahari— y la más protegida: el nivel de protección es 6 en una escala de 0 a 10, el más alto de las nueve, aunque el objetivo de conservación sea el 30 % de la superficie, que es el más bajo. Acá vuelve el bioma de sabana tropical después del paréntesis del Kalahari xérico, y con él el pasturas +20 y el forestal −10 que esa ficha no tenía. Lo que la distingue es la geometría: es un lowveld de verdad y se nota en la medición. Las ocho alturas del norte bajan de forma monótona de oeste a este sin una sola inversión, de 709 metros en Tzaneen a 29 en Chokwé, que es el piedemonte del Gran Escarpe del Drakensberg desaguando en la planicie costera de Mozambique. Es también la ficha más cálida y más baja del reino: 349 metros de media, 22,8 grados de temperatura media anual y ni un solo mes con la media del mínimo diario bajo cero en ninguno de los once puntos medidos, contra los ocho de nueve puntos con heladas de la sabana xérica. El mes más caluroso no es enero sino octubre, con 47,1 grados de máxima media en Skukuza: el pico térmico cae al final de la seca, justo antes de que entren las primeras lluvias. Hay dos reparos de lectura y los dos importan antes de creerle a la fuente sobre un predio. El primero es que el Parque Kruger está partido entre dos ecorregiones y el límite anda por el río Olifants: medidos contra RESOLVE, Pafuri, Shingwedzi y Olifants dan bosque de mopane, mientras que Punda Maria, Orpen, Satara, Skukuza, Lower Sabie, Pretoriuskop y Malelane dan 48. Eso valida la afirmación insignia de la fuente, que ubica a la mayoría de los 8.875 rinocerontes blancos del parque al sur del Olifants, o sea justo en la mitad que es esta ecorregión. El segundo es que el polígono llega mucho más al sur de lo que sugiere su nombre: Hluhluwe-Imfolozi, Mkuzi y Manyoni, en KwaZulu-Natal, y Mkhaya, en Esuatini, caen todas adentro, cinco grados de latitud al sur del Kruger. Y esa mitad sur es la más lluviosa: 835 milímetros en Mkuzi y 814 en Hluhluwe-Imfolozi contra los 528 de Punda Maria. Los 630 milímetros que publica la fuente describen el norte con exactitud y le quedan cortos al sur por unos doscientos.',
    vegetacion: 'La fuente nombra los dos factores que le dan forma y son los mismos que en el bosque mixto zambeziano-Limpopo: el ramoneo de los elefantes y el fuego, más la lluvia, la topografía y el sustrato geológico. El resultado es una capa herbácea continua con estrato leñoso intercalado, dominada por el mopane de hoja caduca en invierno junto con Vachellia tortilis y Senegalia mellifera. Hay que leer esa lista con el reparo del párrafo de la fuente: el mismo texto atribuye a esta ecorregión el matorral espinoso sobre arcilla de los Springbok Flats, que medidos contra RESOLVE caen en el bushveld central y no acá. Lo que la medición propia sí sostiene es el eje que de verdad organiza este polígono, y no es la lista de especies sino la calidad del forraje. La fuente de la ecorregión lo dice en una frase que es la más importante de toda su página: la vegetación de acá es más nutritiva que la de las ecorregiones circundantes que reciben más lluvia, y por eso esta es un área conocida por sostener grandes concentraciones de ungulados. Esa frase es el concepto sudafricano de veld dulce y veld agrio, que el capítulo de pastizales de Sudáfrica de la FAO define con nombre y con umbral: los términos se refieren a la palatabilidad de los pastos, los arbustos enanos y los árboles para el ganado doméstico, el veld dulce aparece sobre suelos de alto estado nutricional en condiciones áridas y semiáridas, y el veld agrio se asocia a suelos ácidos y ocurre en zonas de más de 600 milímetros de precipitación y más de 1.400 metros de elevación. Este polígono cumple una de las dos condiciones y no la otra: la lluvia cruza los 600 milímetros en la mitad sur, pero la elevación no llega a 1.400 metros en ningún punto, y por eso la ecorregión mantiene carácter dulce donde otra con la misma lluvia ya no lo tendría. La medición de suelo encuentra el mismo eje adentro del polígono: Luvisol, que es un suelo saturado en bases, en seis de los ocho puntos del norte seco, y Acrisol, que es su opuesto lixiviado y ácido, en Hluhluwe-Imfolozi, el punto de 814 milímetros. Lo que la fuente del propio parque agrega es qué pasa cuando se combina la sequía con la carga: en más de sesenta años de parcelas de exclusión del Kruger la capa herbácea mostró baja resistencia y alta resiliencia, normalizándose un año después de la sequía de 2015-2016 cuando se excluían los herbívoros, pero con herbivoría intensa los pastos amacollados quemados tuvieron mortalidad significativa durante esa misma sequía. Y bajo pastoreo la producción primaria neta aérea se compensa pero no se sobrecompensa, con fuego o sin fuego y con un solo herbívoro grande o con muchos.',
    fauna: 'Es uno de los bastiones mundiales del rinoceronte blanco meridional y del rinoceronte negro centro-sur. La fuente publica las cifras de 2015 para el Parque Kruger: 384 rinocerontes negros centro-sur, que son más de la mitad de la población total de esa subespecie, y 8.875 rinocerontes blancos, la mayoría de ellos al sur del río Olifants, que medido contra RESOLVE es la mitad del parque que pertenece a esta ecorregión. La especie emblema es el rinoceronte blanco meridional. Es además una de las áreas más importantes de África austral para la diversidad y la biomasa de mamíferos grandes, con poblaciones significativas de elefante, hipopótamo, búfalo, ñu azul, jirafa, kudú mayor y nyala, y con león, guepardo, licaón, hiena manchada y leopardo entre los carnívoros grandes. No hay prácticamente mamíferos endémicos: hay uno casi endémico, el topo dorado de Juliana, y varios reptiles casi endémicos como el eslizón excavador de dos dedos, la lagartija de matorral de cola azul y la culebra de hocico de pluma del Sabi. La amenaza más extendida es la caza furtiva y la explotación de fauna, y la fuente es explícita en algo que conviene no suavizar: el furtivismo es común tanto en parques mal financiados como en parques bien financiados, y nombra en particular al Kruger. Los licaones, que están en peligro, los matan los productores como plaga. Las otras amenazas son la agricultura de secano de subsistencia en aumento cerca de asentamientos en expansión, la ganadería extendida junto a esos asentamientos —que la fuente vincula con sobrepastoreo y, por esa vía, con erosión y acidificación del suelo— y la extracción excesiva de madera para construcción y leña.',
    suelos: 'La geología dominante es granito y gneis con intrusiones locales de gabro, y esa frase de la fuente tiene consecuencia directa en el perfil. El capítulo de pastizales de Sudáfrica de la FAO explica las dos mitades de ese par para las sabanas del lowveld de Mpumalanga: los granitos dan suelos arenosos de estado nutricional moderado y los gabros dan un complejo rocoso Mispah rico en nutrientes. Medidos punto por punto con SoilGrids, los once puntos del polígono reparten cinco clases distintas. Luvisol es la más probable en ocho de los once, con 33 % en Punda Maria, 26 en Hoedspruit y 24 en Komatipoort; Vertisol encabeza en Satara con 21 %, que es el centro del Kruger y donde el gabro aflora; Fluvisol encabeza en Chokwé con 20 %, que es el punto más bajo y más al este, sobre el aluvión del Limpopo; Cambisol en Mkuzi y Acrisol en Hluhluwe-Imfolozi, los dos del extremo sur lluvioso. Y aunque Vertisol encabece en un solo punto, aparece entre las cuatro clases más probables en siete de los once, con valores del 7 al 14 %, así que la arcilla expansiva no es una rareza local de Satara: es una posibilidad razonable en buena parte del polígono. Antes de dimensionar una represa o una zanja a nivel acá conviene leer lo que la app dice sobre suelo expansivo y sobre escurrimiento en vertisol. La distinción entre Luvisol y Acrisol no es un detalle de nomenclatura: los dos son suelos con arcilla acumulada en profundidad y se separan justamente por la saturación de bases, que es la misma variable que separa el veld dulce del agrio, así que el reparto medido y el concepto de manejo hablan de lo mismo. Once puntos no son un reparto de superficie, así que la regla del número de acequia se abstiene por séptimo lote seguido y ningún delta de esta ficha sale de ella. Esta ficha tampoco declara modificador de huerta, y la razón es la misma que en el bosque mixto zambeziano-Limpopo, ahora con la medición que allá faltaba: el polígono abarca de 528 a 835 milímetros de lluvia anual y cinco clases de suelo distintas, así que un número único de huerta afirmaría para el Acrisol de 814 milímetros lo mismo que para el Luvisol de 528, y acequia ya le mide la lluvia y el suelo al predio con sus propias fuentes.',
    saberes: [],
    especies: [
      'Mopane (Colophospermum mopane)',
      'Espino paraguas (Vachellia tortilis)',
      'Espino negro (Senegalia mellifera)',
      'Vachellia nilotica',
      'Senegalia nigrescens',
      'Vachellia gerrardii',
      'Vachellia karroo',
    ],
    cultivos: ['maiz_tropical', 'mani', 'bambara'],
    aptitud: [
      { uso: 'pasturas', delta: 20, razon: 'El número del bioma se conserva por cuarta vez en este reino y la razón se reemplaza, y acá la razón nueva no agrega una magnitud: agrega una advertencia sobre el signo. Es el octavo choque de esta app con su propio motor de forraje y el único de los ocho en el que lo que está invertido no es el valor sino la dirección de la corrección. El capítulo de pastizales de Sudáfrica de la FAO publica que el factor de uso con el que se convierte producción en carga, 0,4 en condiciones normales, puede bajar a 0,2 en pastizales mésicos agrios de alta relación carbono-nitrógeno, y el mismo capítulo define el veld agrio como el que se asocia a suelos ácidos y ocurre arriba de los 600 milímetros de precipitación. O sea que la propia fuente dice que pasada cierta lluvia el forraje rinde la mitad por kilo producido. La banda de uso de acequia hace exactamente lo contrario: su umbral está en 635 milímetros y al cruzarlo sube la fracción aprovechable de 0,40 a 0,50. Y el umbral cae adentro del polígono de una manera que no deja margen de interpretación: Tzaneen mide 634,6 milímetros y Skukuza 635,0, cuatro décimas de milímetro de diferencia entre dos puntos separados por ciento cincuenta kilómetros, y la app les asigna fracciones de uso distintas. La media de 630 milímetros que la fuente publica para toda la ecorregión está cinco milímetros abajo de ese escalón. El resultado compuesto son tres escalones de oferta aprovechable adentro de un mismo polígono: 1.200 kilos de materia seca por hectárea en Punda Maria con 528 milímetros, 1.500 en Skukuza con 635 y 2.500 en Mkuzi con 835, porque el otro umbral de la app, el de los 700 milímetros de la escalera de producción, también cae adentro y en otro punto. El forraje empeora en invierno justo donde la app se vuelve más generosa. Lo que esta ecorregión agrega como atenuante es que el polígono cumple una sola de las dos condiciones del veld agrio: la lluvia cruza los 600 milímetros en la mitad sur pero la elevación no llega a los 1.400 metros en ningún punto, y la fuente de la ecorregión afirma justamente que acá la vegetación es más nutritiva que en ecorregiones circundantes con más lluvia. Aun así, la medición propia encuentra la condición de suelo cumplida donde la de lluvia también lo está: Acrisol, ácido y lixiviado, en Hluhluwe-Imfolozi con sus 814 milímetros, contra Luvisol, saturado en bases, en seis de los ocho puntos del norte seco. Y la carga que correspondería no se puede poner acá, porque en Sudáfrica ese número tiene fuerza legal: el mapa de capacidad de pastoreo de largo plazo se publica bajo la Regulación 10 de la Ley 43 de 1983 y se gazeteó en 2017 con un rango nacional de 1,5 a 140 hectáreas por unidad de ganado mayor, pero el valor del polígono vive en una capa y no en una tabla, y las cifras secundarias que lo citan difieren por un factor de diez. El +20 dice lo que dice: que el pastoreo extensivo es el uso nativo y legítimo acá, no que la fracción de uso que la app aplica sea la correcta.' },
      { uso: 'forestal', delta: -10, razon: 'El número del bioma se conserva y la razón se cambia por la de la propia ecorregión. El bioma castiga el forestal en −10 porque forestar una sabana le cambia el régimen de fuego y de agua que la sostiene, y acá los dos factores que la fuente nombra como determinantes de la distribución de la vegetación leñosa son precisamente el fuego y el ramoneo de los elefantes. Una plantación cancela el primero y ningún predio tiene lo segundo. El −10 no baja más, a diferencia del −20 de la sabana xérica del Kalahari, porque acá la densificación leñosa no está documentada como la forma dominante de degradación: lo que la fuente nombra como amenaza es lo contrario, la extracción excesiva de madera para construcción y leña, junto con el sobrepastoreo y la erosión que lo sigue. O sea que acá la leñosa se está sacando, no avanzando, y eso cambia qué significa plantar. Lo que no cambia es el régimen: la capa herbácea de este polígono se sostiene sobre fuego, y el dato que lo subraya viene de las parcelas de exclusión del Kruger, donde sacar los herbívoros grandes en general disminuyó la diversidad de la capa herbácea en vez de aumentarla. Esta no es una vegetación que se recupere sola al dejarla quieta.' },
      { uso: 'reserva', delta: 20, razon: 'Es el delta nuevo de esta ficha, el tercero de reserva del reino y el primero de la mitad este, y es el caso más fuerte de los tres. Los dos del Kalahari se apoyan en superficie protegida y en función ecológica; acá hay además lo que a la sabana xérica le faltaba, que es un pedido explícito de la fuente y un mercado medido. La tercera acción prioritaria que One Earth lista para la próxima década es involucrar a los sectores público y privado para coordinar campañas de conservación de mayor escala, nombrando específicamente los cotos de caza privados y las conservancies, o sea que la fuente pide que la tierra privada se sume. Y el país lo tiene andando: el capítulo de pastizales de Sudáfrica de la FAO publica que para 1997 se habían establecido unos 8.000 cotos de caza privados sobre unos 15 millones de hectáreas, con la cifra en aumento desde entonces, y que muchos productores ganaderos derivan parte o todo su ingreso de la caza o del ecoturismo. El modelo de contigüidad sin alambrado con el parque nacional es el que ya funciona en el borde oeste del Kruger. El nivel de protección de esta ecorregión es 6, el más alto de las nueve fichas del reino. Y el +20 viene con el reparo que la fuente obliga a declarar: la amenaza principal es la caza furtiva y es común tanto en parques mal financiados como bien financiados, con el Kruger nombrado en particular, así que lo que este número premia es la función que el predio puede cumplir, no una garantía que el estatus de reserva traiga puesta. El objetivo de conservación es apenas el 30 % de la superficie, el más bajo de las nueve, y aun así la ecorregión es uno de los bastiones mundiales de las dos especies de rinoceronte: lo que falta no es categoría, es superficie sumada.' },
    ],
    fuentes: [ONE_EARTH_48, FAO_SUDAFRICA, WIGLEY_KRUGER, CARA_PASTOREO, ATLAS_AFRICA, WRB, SOILGRIDS, RESOLVE],
  },
  // AO, BW, CD, MW, MZ, TZ, ZM · ECO_ID 76 · bioma 9 · confianza alta
  zambezian_pastizal_inundable: {
    id: 'zambezian_pastizal_inundable',
    nombre: 'Pastizales inundables zambezianos',
    emoji: '\u{1FAB7}',
    color: '#4F7A6A',
    resumen: '20,32 millones de hectáreas repartidas en siete países -Angola, Botsuana, la República Democrática del Congo, Malawi, Mozambique, Tanzania y Zambia-, en la bioregión AT11, la misma del miombo. Es la décima ficha del reino y la primera de un bioma nuevo: hasta acá las nueve anteriores eran sabana, monte o matorral, y esta es pastizal y sabana inundable, donde el pulso del agua manda sobre todo lo demás. Es también la más grande de las diez y la más dispersa: 85 parches, de los cuales el mayor concentra el 48,1 % de la superficie y los veintiuno más chicos miden menos de un kilómetro cuadrado cada uno. El objetivo de conservación es el 53 % de la superficie, el más alto de las diez fichas por bastante, y el nivel de protección es 9 sobre 10, que empata el máximo del catálogo africano. Lo primero que hay que saber antes de usarla es que el nombre nombra una cuenca y el polígono cruza cinco: el 48,1 % está en el Zambeze alto, pero el 13,0 % es el delta del Okavango, que es endorreico; el 8,4 % es Bangweulu, que drena al Luapula y termina en el Congo; el 5,0 % es el sistema Moyowosi-Malagarasi, que va al Tanganica; y los lagos Chilwa y Rukwa, que suman otro 5,4 %, son cerrados. Las Kafue Flats, que la fuente trata como núcleo, son el 3,7 %. Eso no es un detalle de geografía: el agua que define a cada parche tiene origen distinto, y por lo tanto calendario distinto. La ecorregión se extiende además desde los 3,9 grados sur hasta pasados los 19, más de quince grados de latitud, y eso se nota en todo lo medido. La lluvia va de 531,7 milímetros medidos en el delta del Okavango a 1.415,5 en el valle del Kilombero, un factor de 2,7 dentro del mismo polígono, y la altura de 265 metros en Kilombero a 1.219 en el lago Rukwa. La estacionalidad también se da vuelta con la latitud, y ahí la fuente acierta con precisión: dice que la lluvia va de noviembre a marzo en el sur y hasta fines de mayo en el norte, y la medición da 93 a 95 % de la lluvia entre noviembre y marzo en Barotse, las Kafue Flats y Lukanga, contra 73,1 % en Kilombero y 77,6 % en el Moyowosi. Donde la fuente no coincide es en Bangweulu: declara más de 1.400 milímetros anuales y los dos puntos medidos adentro del pantano dan 1.028,3, un 27 % menos.',
    vegetacion: 'El mosaico es de pastizal edáfico y vegetación semiacuática, y la palabra edáfico es la que decide la aptitud: lo que mantiene abierto este pastizal no es el clima ni el fuego sino el suelo y el agua, de modo que la leñosa no está ausente por manejo sino porque no prospera. Los árboles quedan en los albardones y en los termiteros. La composición se ordena por profundidad de inundación y eso está medido: en las Kafue Flats el pasto hipopótamo, Vossia cuspidata, y el pasto burgu, Echinochloa stagnina, dominan las partes inundadas a más de un metro, igual que en la llanura del Logone en Camerún, mientras que la franja de menos de un metro tiene otra composición, con el arroz silvestre africano, Oryza longistaminata, apenas ocasional. En el delta interior del Níger el mismo arroz silvestre domina alrededor de los 50 centímetros y las dos especies de agua profunda aparecen entre 1 y 2,8 metros, ocasionalmente hasta 5. Conviene tener presente que la fuente de identidad publica siete géneros de gramíneas y el papiro con tres errores de tipeo, y que los nombres correctos son Acroceras, Echinochloa, Leersia, Oryza, Phragmites, Typha, Vossia y Cyperus papyrus. El lago Chilwa tiene además vegetación halofítica. Y hay un número que conviene no leer como forraje: la biomasa en pie de estos pastos llega a 1.747,6 gramos de materia seca por metro cuadrado en las Kafue Flats, unos 17.476 kilos por hectárea, con el máximo en abril, que es exactamente el mes en que la llanura está bajo un metro y medio a tres metros de agua y ningún animal puede entrar.',
    fauna: 'La especie insignia es el lechwe, el antílope de pezuña larga que vive la crecida como hábitat y no como obstáculo. Las concentraciones publicadas son grandes y vale anotar dónde caen respecto del polígono: más de 35.000 lechwes de Kafue, que son una subespecie endémica, en el Parque Nacional Lochinvar, que medido contra RESOLVE está en su mayor parte afuera de esta ecorregión y entra sólo por su franja ribereña; unos 30.000 ñus azules migratorios en las llanuras de Liuwa, la manada más grande de Zambia, que sí están adentro; más de 20.000 lechwes en el Parque Moremi del delta del Okavango, también adentro; y más de 20.000 bufalos del Cabo en el delta del Moyowosi. Acompañan el antílope acuático, la cebra de Burchell, el antílope sable, el redunca meridional, el tsessebe, el oribí, el sitatunga, el hipopótamo, el león, el licaón y el guepardo. La riqueza más alta es de aves: más de 650 especies en el Okavango y más de 400 en Bangweulu, los dos sitios Ramsar. La grulla caruncular y el guion de codornices están amenazados a nivel global, y el tejedor de Kilombero es endémico estricto de la ecorregión. Entre los anfibios y reptiles hay dos endémicas de rango mínimo: el sapo de Merera, que sólo vive en la llanura del Kilombero, y la culebra de agua de Barotse, que sólo vive en la llanura de Kalabo. El cocodrilo del Nilo es común. La pesca no es un detalle de fauna sino la primera economía de varios parches: Bangweulu aporta el 20 % de la producción pesquera de Zambia, unas 15.000 toneladas al año, y Lukanga rinde unas 1.710 toneladas, que son al menos 15 kilos por hectárea.',
    suelos: 'El suelo cambia de grupo según el parche, y esta es la primera ficha del reino donde eso no es una imprecisión sino el dato. En las Kafue Flats SoilGrids da Vertisoles con 44 % en Blue Lagoon y 40 % en Chunga, y eso coincide con la literatura de campo: tanto el relevamiento de Scholte como los trabajos de Ellenbroek y de Rees clasifican los suelos de las Flats como Vertisoles eutricos con materia orgánica alta y pH asociado bajo, más alta y más bajo de lo que suele verse en un Vertisol. En el Zambeze alto y en los pantanos mandan los Gleysoles: 28 % en el centro de Barotse, 34 % en el pantano de Bangweulu, 29 % en Lukanga. En el Okavango manda la arena del Kalahari, con Arenosoles al 34 % en el delta y al 42 % en el brazo de entrada. Y en el Moyowosi aparecen Ferralsoles al 47 %, que es otro mundo pedológico. Dos de los diecisiete puntos medidos, en el Ugalla y en el lago Chilwa, no devolvieron clasificación ninguna: SoilGrids no tiene suelo que informar ahí porque el punto cae sobre lámina de agua, y esa es la firma del bioma más que una falla del dato. Lo que une a todos los parches no es el grupo sino el mecanismo de fertilidad, y en Barotse está descripto: la crecida deja un suelo gris a negro sobre la arena del Kalahari, enriquecido por el limo que deposita y por el humus de la vegetación que la propia crecida mató y de las plantas acuáticas que se secan en el barro. Es suelo bueno, con una advertencia de la misma fuente: en la seca tardía se endurece al sol. En los dambos del norte el pH está por debajo de 5,5. Esta ficha no declara modificador de huerta por la regla del reparto de suelos, porque en este bioma la limitante no la pone el grupo de suelo sino el anegamiento, y por eso el modificador se discute con el calendario del agua y no con el perfil.',
    saberes: [],
    especies: [
      'Pasto hipopótamo (Vossia cuspidata)',
      'Pasto burgu (Echinochloa stagnina)',
      'Arroz silvestre africano (Oryza longistaminata)',
      'Echinochloa pyramidalis',
      'Papiro (Cyperus papyrus)',
      'Vetiver africano (Vetiveria nigritana)',
      'Pasto jaragua (Hyparrhenia rufa)',
      'Carrizo (Phragmites)',
      'Espadaña (Typha)',
    ],
    cultivos: ['arroz', 'maiz_tropical', 'batata', 'yuca'],
    aptitud: [
      { uso: 'pasturas', delta: 10, razon: 'El bioma suma 5 y dice lo correcto -admite pastoreo estacional, en la ventana en que el bajo escurre-, así que acá no se corrige una dirección sino que se agrega la magnitud, que resulta ser la carga más alta de las diez fichas del reino. En la llanura de Barotse pastorean 265.000 cabezas sobre un humedal de 9.000 kilómetros cuadrados, que son 3,4 hectáreas por cabeza, y en las Kafue Flats 250.000 cabezas sobre 6.500 kilómetros cuadrados, que son 2,6. Para comparar: el miombo de este mismo catálogo está en 15 hectáreas por unidad animal y la sabana de Urochloa en 6 a 8, y la tabla que da esas cifras pone al pastizal aluvial inundable en 3 a 4, que es justo donde cae la carga observada. Es confirmación cruzada, no coincidencia. Lo que impide subir más es la ventana: la llanura es inaccesible al menos de cuatro a seis meses al año, y las dos cargas de arriba son estacionales, de la seca, no anuales, así que no se pueden comparar de frente con una receptividad calculada para doce meses. Y hay un reparo de seguridad que vale más que el número. La oferta que calcula acequia sale de la lluvia del punto, y en este bioma la biomasa la determina la profundidad máxima de la crecida: la recta publicada da 148 kilos de materia seca por hectárea por cada centímetro de agua y no arranca en cero, porque a profundidad nula ya ofrece 2.740 kilos, de modo que el techo de la escalera de la app, 7.000 kilos, se alcanza con 28,8 centímetros de crecida, cuando el centro de Barotse se inunda a metro y medio o tres metros. La recta vale hasta un metro de profundidad máxima, así que ni siquiera se puede usar para estimar cuánto produce Barotse: lo único que dice con certeza es que la escalera se queda sin escalones antes de los treinta centímetros. Pero el error no es sólo de magnitud ni va siempre en la misma dirección, porque el pico de biomasa ocurre bajo el agua y lo que el animal come cuando la llanura se abre es el rebrote, que el mismo trabajo midió en 10 y 27 gramos por metro cuadrado, o sea 100 y 270 kilos por hectárea, y que no sigue la ley de la profundidad sino la quema y la humedad del suelo. Entre un techo de 17.000 y un rebrote de 200, el número que imprime la app no corresponde a ninguno de los dos. Antes de cargar animales acá hay que medir el calendario de la crecida en el predio, no la lluvia.' },
      { uso: 'huerta', delta: -10, razon: 'El bioma castiga la huerta en 20 porque el suelo está saturado buena parte del año y la raíz no respira, y eso sigue siendo cierto. Se afloja a 10 porque en esta ecorregión la huerta no es imposible sino posicional, y la posición está documentada con nombre propio. En la llanura de Barotse hay seis sistemas de huerta distintos según dónde caigan respecto del agua: el lizulu es el cantero elevado, el litongo es el de secano junto a la aldea, el litongo húmedo es el de filtracion, el sishango es el de filtracion con drenaje, el sitapa es el de laguna y el litunda es el de ribera. Sobre esa tipología, 28.000 hectáreas de cultivo sostienen unos 27.500 hogares. En los dambos del norte se sacan hasta tres cosechas al año y el 70 % de los hogares tiene un campo de humedal de 0,2 a 1,25 hectáreas, con un manejo que acequia debería reconocer porque ya calcula la pieza: canal de drenaje simple o siembra sobre camellón alto, para esquivar el anegamiento y usar la humedad residual que sube por capilaridad, con especies tolerantes. Y el agua para regar está a mano de un modo que no tiene ninguna otra ficha del reino: en Barotse la napa está entre 0,1 y 1 metro de profundidad en plena seca. Lo que no se afloja más allá de 10 es el riesgo de leer esto como una llanura cultivable en conjunto: la agricultura de recesión ocupa el borde, no el centro, y el centro está bajo metro y medio a tres metros de agua cuando pica la crecida.' },
      { uso: 'forestal', delta: -20, razon: 'Es el delta nuevo de esta ficha y el bioma no lo declara, así que sin ella un predio de este polígono no recibiría ninguna advertencia sobre plantar árboles. El argumento no es de preferencia sino de ecología: el pastizal de esta ecorregión es edáfico, lo mantiene abierto el agua y el suelo, y la leñosa queda confinada a los albardones y los termiteros. Forestar acá no sólo cancela el pulso de inundación que le da el valor al sistema, que es lo que ya dice el bioma sobre la reserva; es que la plantación tampoco prospera, porque el anegamiento estacional es justamente lo que impidió que hubiera bosque. La ecorregión está inserta en miombo y mopane, y el límite entre el pastizal y esos bosques lo dibuja el agua: en el borde de Barotse el bosque de teca empieza donde termina el alcance de la crecida, y por eso Mongu, Kalabo y Senanga, las tres ciudades de la llanura, miden 64 y no 76. El valor no baja más porque en el albardón y en la terraza alta el árbol sí va, y porque la leñosa de ribera cumple una función real sujetando la margen de un canal que en Barotse corre de 3 a 6 metros de profundidad.' },
      { uso: 'reserva', delta: 25, razon: 'El bioma ya suma 20 porque el valor está en el pulso de inundación y cualquier drenaje lo cancela. Sube a 25, que es el escalón más usado del catálogo, por tres razones que se suman. La primera es que el objetivo de conservación que declara la fuente es el 53 % de la superficie, más del doble del de cualquier otra ficha del reino, con nivel de protección 9 sobre 10. La segunda es la cantidad de humedal de importancia internacional que contiene: el delta del Okavango, Bangweulu, la llanura del Kilombero con 7.967 kilómetros cuadrados y el sistema Malagarasi-Muyovozi con 32.500, todos sitios Ramsar. Y la tercera es que acá el daño que el bioma describe en abstracto ya está consumado y medido adentro del polígono: la represa de Itezhi-Tezhi, sobre el Kafue, cambió el régimen de inundación y produjo crecidas fuera de temporada que amenazan los sitios de cría de la grulla caruncular. El mecanismo es fácil de ver en los números del canal: el cauce del Kafue pasa unos 170 metros cúbicos por segundo y el pico normal de entrada es de 1.410, siete u ocho veces más, de modo que la inundación es lo que ocurre cuando el agua no cabe. Quien regula esa diferencia decide la ecorregión entera, y por eso la restauración de los regímenes naturales de crecida en la operación de las represas es la acción que la fuente pone primero.' },
    ],
    fuentes: [ONE_EARTH_76, SCHOLTE_CRECIDA, POZOS_LLANURAS_ZM, CIFOR_MIOMBO, ATLAS_AFRICA, WRB, SOILGRIDS, RESOLVE],
  },

  // MZ · ECO_ID 75 · bioma 9 · confianza alta
  zambezian_sabana_inundable_costera: {
    id: 'zambezian_sabana_inundable_costera',
    nombre: 'Sabana inundable costera zambeziana',
    emoji: '\u{1F305}',        // 🌅, verificado libre
    color: '#3E7E8C',          // verificado libre
    resumen: 'Undécima ficha del reino y segunda del bioma 9, pero de un bioma que acá funciona al revés que en su vecina. Son 19.429 kilómetros cuadrados medidos contra 1.947.000 hectáreas declaradas, un 0,21 % de diferencia, en tres parches y un solo país: Mozambique. El mayor, con el 72,6 %, es el delta del Zambeze; el segundo, 18,6 %, el sistema del Pungwe y el Buzi; el tercero, 8,7 %, el del Save y el Govuro, y es tan chico que todo lo que lo rodea devuelve otra ecorregión. La bioregión declarada no es la de las sabanas subecuatoriales sino AT7, la de los bosques costeros, y la medición le da la razón: el vecino de casi todo el borde es el 28, bosque y arbolado costero del Swahili austral, no el arbolado zambeziano. El objetivo de conservación es del 70 % y el nivel de protección es 10 sobre 10, los dos más altos del catálogo. Es además la ficha más baja y más plana de todas: los treinta y tres puntos relevados van de 2 a 31 metros sobre el mar, contra los 265 a 1.219 de la vecina. La fuente dice que el delta penetra hasta 120 kilómetros tierra adentro y un punto a esa distancia devuelve 75, así que acierta. Pero diez de los treinta y tres puntos caen en un hueco sin ecorregión ninguna, y son todos los de la boca del Zambeze y la franja costera: el polígono de una ecorregión que se llama costera no llega al mar. La lluvia va de 702 milímetros en el Save a 1.198,5 en el ápice del delta, un factor de 1,7, y los quince puntos de clima cayeron en nueve celdas de la grilla: en una ecorregión de este tamaño el dato climatológico global ya no resuelve el gradiente interno.',
    vegetacion: 'Cuatro comunidades sobre un mismo plano: sabana de palmera, pastizal inundable, papiral y cañaveral. Las palmeras son Borassus aethiopum y Hyphaene coriacea, y las leñosas dispersas, Acacia sieberiana y Acacia polyacantha. En los cauces y las orillas crecen el papiro, el carrizo y el pasto hipopótamo, Vossia cuspidata, que la fuente escribe «Vossia cuspidate». Sobre antiguas plantaciones de azúcar quedó pastizal secundario de Pennisetum polystachion, Hyperthelia dissoluta -«Hypeprthelia dissolute» en el original- e Hyparrhenia. Pero la especie que define a esta ecorregión no es un pasto sino un junco: Eleocharis acutangula, cuyos tubérculos subterráneos son el alimento del ave insignia del lugar. Hay unos 900 kilómetros cuadrados de camas de Eleocharis, y el reparto es el dato: 650, el 72 %, están al pie del escarpe de Cheringoma, donde bajan arroyos sin represar, y solo 250, el 28 %, sobre la planicie del Zambeze. El tubérculo no se forma con agua: se forma con el ciclo completo de inundación y bajante, y además el suelo tiene que quedar lo bastante blando para que el ave lo saque. Donde la crecida ya no llega con regularidad, las dos cosas son, textualmente, extremadamente bajas. El resto del diagnóstico va en la misma dirección y está medido: invasión generalizada de leñosas en el pastizal, desplazamiento de la vegetación de humedal por macollo de tierra alta menos palatable, retroceso del manglar costero y terrestrialización de los cauces abandonados. En el agua se instalaron el jacinto, Eichhornia crassipes, la salvinia, Salvinia molesta, y el helecho de agua, Azolla filiculoides, y la propia fuente duda de que eso sea reversible.',
    fauna: 'El ave de la ecorregión es la grulla caruncular, Grus carunculatus, catalogada como vulnerable, y su historia acá es la de la ecorregión entera. En 1990 se contaron 2.570 en el delta, más del 30 % de la población mundial, y esa cifra es la más citada del lugar; pero los que la midieron advierten que era probablemente una bandada venida de otra parte del sur de África, porque una sequía regional había dejado sin crecida a todos los demás humedales. La población que vive acá son unas 120 parejas reproductoras, contadas en relevamientos anuales entre 1995 y 2002. Las parejas se ponen a criar cuando el agua sube y levantan los pichones mientras baja, de modo que en un año sin crecida casi no hay intentos de cría. La densidad separa las dos mitades del delta con una claridad incómoda: 0,12, 0,15 y 0,31 aves por kilómetro cuadrado en los juncales del escarpe en 1999, 2000 y 2001, contra un máximo de 0,06 en los de la planicie del Zambeze. El herbívoro grande es el búfalo del Cabo, que da nombre a la Reserva Especial de Marromeu y que fue diezmado por la caza ilegal después de que la planicie se secó bajo la represa; el valor de capital del plantel de herbívoros mayores del complejo se estimó en más de 13 millones de dólares. Tras la gran crecida de 1978 se observaron aumentos marcados de búfalo y de cobo sobre el pastizal, junto con el retroceso de la leñosa invasora: la evidencia de que el deterioro se revierte y de con qué se revierte. Quedan elefante, hipopótamo, león y leopardo. La caída del hipopótamo tuvo una consecuencia que no es obvia: sin su tránsito, los canales se taparon de vegetación. Hay también pelícanos, picotenazas, jabirus africanos, agachadiza mayor, rayador africano y flamenco chico, y una serpiente endémica, la culebrilla ciega del Pungwe.',
    suelos: 'El reparto de suelos de esta ficha no tiene ganador, y esa es la información. En diecisiete puntos medidos, ninguna clase dominante pasa del 21 % de probabilidad, contra el 44 % de Vertisoles que devuelve la vecina en las llanuras del Kafue. Aparecen Gleysoles entre el 12 y el 18 % en Luabo, en la boca norte y en el Pungwe; Fluvisoles al 14 % en el Pungwe medio, que es la primera vez que el suelo aluvial por antonomasia sale dominante en el catálogo africano; Vertisoles al 17 % en Marromeu norte; Arenosoles entre el 17 y el 21 % en Mopeia, Quelimane y el estuario del Pungwe; Lixisoles al 15 % en el centro del delta; Planosoles al 15 % en Beira y Cambisoles al 14 % en el Save. Un mosaico así es lo que cabe esperar de un sistema que deposita: cada brazo y cada crecida dejó su material y el resultado no se parece a sí mismo a dos kilómetros. Un punto, en la boca del Save, no devuelve clasificación ninguna, con 2 metros de altura: cae sobre lámina de agua, igual que dos puntos de la ficha vecina. Lo que importa para el uso no es el grupo sino la sal. La crecida grande lavaba las sales acumuladas, y al hacerse entre dos y cinco veces más rara, el lavado se espació; en el mismo movimiento la marea empuja agua salada hacia adentro desde una costa que está a 6 metros sobre el mar y a nada de distancia. La sucesión documentada va de vegetación de agua dulce a vegetación tolerante a la sal, y el objetivo de restauración publicado incluye reducir la salinidad del suelo. Esta ficha no aplica la regla del reparto de suelos, no porque falte el reparto sino porque la limitante no la pone el grupo: la ponen el anegamiento y la sal.',
    saberes: [],
    especies: [
      'Junco de los tubérculos (Eleocharis acutangula)',
      'Palmera de Borassus (Borassus aethiopum)',
      'Palmera enana africana (Hyphaene coriacea)',
      'Pasto hipopótamo (Vossia cuspidata)',
      'Papiro (Cyperus papyrus)',
      'Carrizo (Phragmites)',
      'Acacia de corteza clara (Acacia sieberiana)',
      'Acacia blanca (Acacia polyacantha)',
      'Hyperthelia dissoluta',
      'Pasto elefante anual (Pennisetum polystachion)',
    ],
    cultivos: ['arroz', 'coco', 'batata', 'yuca'],
    aptitud: [
      { uso: 'reserva', delta: 30, razon: 'Sube de 20 a 30, el escalón más alto que usa el catálogo, y los tres argumentos se suman. El objetivo de conservación declarado es del 70 % y el nivel de protección es 10 sobre 10: los dos valores más altos de las veinte fichas del reino, y el segundo es el máximo que la escala admite. El Complejo de Marromeu, 14.000 kilómetros cuadrados que reúnen la Reserva Especial de Marromeu, cuatro concesiones de caza y las dunas y manglares de la costa, está declarado humedal de importancia internacional, y el sitio Ramsar del delta, con 31.712 kilómetros cuadrados, es más grande que la ecorregión entera. Pero lo que decide el escalón es que acá el daño que el bioma describe en abstracto está medido, fechado y en curso: la crecida grande se volvió entre dos y cinco veces más rara desde las represas, y hay objetivos de restauración publicados -20 % menos de cobertura leñosa, 10 % menos de acuática flotante, 5 % más de manglar costero interior en cinco años- que son la prueba de que alguien ya cuantificó lo que se perdió. El precedente del escalón es el manglar, que lo tiene por ser defensa de costa y guardería de la pesca, y acá esa misma cuenta está hecha: una reducción leve de la generación de Cahora Bassa devolvería cerca de un 20 %, unas 1.500 toneladas al año, de camarón costero.' },
      { uso: 'pasturas', delta: 0, razon: 'El bioma da 5 porque admite pastoreo estacional en la ventana en que el bajo escurre, y acá esa ventana dejó de ser un hecho del clima para pasar a ser una decisión de operación tomada a cientos de kilómetros. Los números son de un modelo de noventa y un años de caudales: los meses con más de 8.000 metros cúbicos por segundo pasaron del 2,6 % al 1,0 %, los de más de 6.000 del 6,9 % al 3,8 % y los de más de 4.000 del 19,1 % al 11,4 %. Y el recurso no solo mengua: cambia de calidad, porque la vegetación de humedal la reemplaza macollo de tierra alta expresamente menos palatable, y el búfalo del Cabo fue diezmado por la caza ilegal después de que la planicie se secó bajo la represa. Es el contraste exacto con la ficha vecina, donde el mismo bioma sostiene la carga más alta del reino con 3,4 y 2,6 hectáreas por cabeza. No baja de cero por una razón documentada: después de la crecida de 1978 el búfalo y el cobo aumentaron de forma marcada sobre el pastizal y la leñosa invasora retrocedió, así que el recurso está deprimido, no perdido, y responde rápido cuando el agua vuelve. Lo que hay que averiguar en el predio no es la lluvia sino de qué depende el agua que lo inunda: en la mitad del delta que da al escarpe de Cheringoma baja por arroyos sin represar y llega todos los años.' },
      { uso: 'huerta', delta: -25, razon: 'Endurece el 20 del bioma en vez de aflojarlo, que es lo contrario de lo que hizo la ficha vecina, y el motivo es un factor que el bioma no contempla: la sal. El suelo saturado ya está en la cuenta del bioma -la raíz no respira-, pero acá encima la crecida grande era lo que lavaba las sales acumuladas, y al espaciarse el lavado la sucesión documentada va de vegetación de agua dulce a vegetación tolerante a la sal. Al mismo tiempo la marea empuja agua salada tierra adentro, sobre una llanura cuyos treinta y tres puntos relevados están entre 2 y 31 metros sobre el nivel del mar: es la única ecorregión del catálogo donde la fuente mete la marea dentro de la ecuación del agua, y reducir la salinidad del suelo figura entre los objetivos de restauración. La agricultura de recesión existe, da de comer y es el primer sistema que la fuente nombra entre los que declinaron, así que esto no dice que no haya huerta: dice que el riesgo que la amenaza no se ve el primer año y no se arregla drenando, porque drenar en un delta regulado acelera justamente la entrada de sal.' },
      { uso: 'forestal', delta: -20, razon: 'El bioma no declara forestal, así que sin este delta un predio del polígono no recibiría ninguna advertencia, y la razón es casi la contraria a la que lleva el mismo número en la ficha vecina. Allá el árbol no prospera porque el anegamiento estacional es lo que impidió que hubiera bosque. Acá el árbol sí prospera, y eso es el problema: la invasión generalizada de leñosas sobre el pastizal es el primer síntoma que la fuente enumera del régimen alterado, y la prueba de que es el agua la que lo gobierna es que después de la crecida de 1978 esa leñosa retrocedió sola. Plantar acá no cancela un pulso que el árbol no tolera: acelera exactamente el proceso que hay que revertir, y lo hace contra un objetivo de restauración publicado que pide reducir la cobertura leñosa un 20 %. No baja más porque dos leñosas de acá no son invasoras sino propias: la sabana de palmera de Borassus aethiopum y Hyphaene coriacea, y el manglar costero, cuya recuperación es uno de los objetivos del mismo programa.' },
    ],
    fuentes: [ONE_EARTH_75, BEILFUSS_DELTA, BENTO_GRULLA, GORONGOSA, ATLAS_AFRICA, WRB, SOILGRIDS, RESOLVE],
  },
  // ML - ECO_ID 71 - bioma 9 - confianza alta
  sahel_delta_interior_niger: {
    id: 'sahel_delta_interior_niger',
    nombre: 'Delta interior del Níger',
    emoji: '\u{1F4A6}',       // gotas, verificado libre
    color: '#4A7C7E',          // verificado libre
    resumen: 'Duodécima ficha del reino y tercera del bioma 9. Un solo parche de 46.023 kilómetros cuadrados medidos contra 4.613.000 hectáreas declaradas, un 0,23 por ciento: la medición más ajustada del reino. Un solo país, Mali. El centro geométrico de ese único parche cae afuera, en la sabana de acacias saheliana, porque el delta es largo, curvo y agujereado por lagos y dunas, así que su promedio no está adentro de él. Seis de los catorce puntos relevados devuelven 71; los bordes devuelven 53 al norte y al oeste -Tombuctú, el lago Faguibine, Lere- y 62 al sur -Ke-Macina, Segou, San-. La bioregión declarada no es una del agua sino AT23, las sabanas de acacia del Sahel, y la medición le da la razón. El objetivo de conservación es del 51 por ciento y el nivel de protección es 10 sobre 10. Los seis puntos van de 259 a 277 metros sobre el mar: dieciocho metros de desnivel en 46.000 kilómetros cuadrados, coherente con un río que, dice la fuente, baja ocho metros en todo su recorrido por el delta. La lluvia medida va de 334,7 milímetros en Niafounke a 660,1 en Djenne, y por primera vez en el bloque el rango publicado -250 a 750- contiene a todos los puntos medidos. Pero esa lluvia casi no cuenta, y la fuente lo dice con todas las letras: el agua que inunda el delta cae sobre el Fouta Djalon, en Guinea, a más de mil kilómetros, de mayo a septiembre, y la onda llega acá en octubre. La superficie inundada va de 3.900 kilómetros cuadrados en seca a 30.000 en crecida: un factor de 7,7. Entre el 94,9 y el 96,1 por ciento de la lluvia local cae de mayo a septiembre, y hay siete u ocho meses con menos de 25 milímetros. Dos millones de personas viven de este delta.',
    vegetacion: 'La planta de la que vive el delta es el bourgou, Echinochloa stagnina, un pasto acuático perenne que llega a 2,5 metros erguido y hasta 10 flotando, tolera cuatro metros de agua y acompaña un ascenso de cuatro centímetros por día. Su biomasa acumulada durante la crecida llega, en el delta central, a entre 15 y 30 -y excepcionalmente 40- toneladas de materia seca por hectárea; conviene retener que esa cifra es biomasa acumulada en la inundación y no forraje cosechable, porque la fuente no convierte una en otra. En floración media tiene 11,3 por ciento de proteína cruda y 32,5 de fibra, y la médula del tallo guarda un 10 por ciento de sacarosa, que es por lo que se lo considera un forraje excelente y por lo que también se lo usa para azúcar y bebidas. El dato que ordena toda la ficha es el de su superficie: hace un siglo las bourgoutieres del delta central se estimaban en unas 250.000 hectáreas y hacia 1970 en entre 8.000 y 10.000, reemplazadas sobre todo por arrozales y después erosionadas por la menor lluvia, el menor nivel del río, la sobrecosecha y el sobrepastoreo. Queda del orden del tres al cuatro por ciento de lo que había, y la fuente dice que la tendencia será difícil de revertir. La otra formación propia es el bosque inundado de Acacia kirkii, que la fuente llama una vegetación característica pero en retroceso, acompañado de Ziziphus mauritiana, de Diospyros y de Kigelia africana. En las partes altas hay palmeras Hyphaene thebaica y Borassus aethiopum, y en los bajos arroz salvaje, Oryza longistaminata, que es la especie que domina los pastizales de inundación somera de la región.',
    fauna: 'Más de un millón de aves acuáticas en los años suficientemente húmedos, con más de 500.000 cercetas carretonas y hasta 200.000 patos rabudos pasando el invierno boreal, además de porrón pardo, fumarel aliblanco, combatiente y aguja colinegra. En el acacial inundado están dos de las mayores colonias de cría de garzas y cormoranes de África, lo que ata la población de aves al árbol y el árbol a la crecida. De los mamíferos grandes queda poco: los hipopotamos están reducidos a entre 40 y 60 individuos, el cocodrilo del Nilo está, según la fuente, al borde de la extinción local, y del manatí africano occidental se dice que la población es importante pero decreciente. Una población chica de elefantes migra entre Burkina Faso y el sur de Mali. También hay facochero, mangosta rayada del Sahara, chacal de flancos rayados, mono patas, zorro pálido y gato montes africano, y entre los reptiles varano del Nilo y pitón de roca africana. El delta es además la guardería de los juveniles de pez de toda la cuenca alta.',
    suelos: 'El reparto de SoilGrids vuelve a ser un mosaico sin ganador: ninguna clase dominante pasa del 21 por ciento de probabilidad. Salen Luvisoles al 18 y Lixisoles al 18, Arenosoles entre 17 y 21, Vertisoles al 15 y Gleysoles al 14. El patrón tiene sentido leído contra el mapa: los Vertisoles aparecen donde el agua se queda -el lago Debo y Youvarou, los dos puntos más bajos y más secos de lluvia local-, los Arenosoles donde el delta rodea dunas antiguas que no se inundan, y los Luvisoles y Lixisoles en los bordes de transición hacia la sabana. Esta ficha tampoco aplica la regla del reparto de suelos, y por el mismo motivo que su vecina costera: la limitante no la pone el grupo de suelo sino el calendario del agua, que acá es además un calendario decidido en otro país.',
    saberes: [],
    especies: [
      'Bourgou (Echinochloa stagnina)',
      'Arroz salvaje africano (Oryza longistaminata)',
      'Acacia de Kirk (Acacia kirkii)',
      'Azufaifo (Ziziphus mauritiana)',
      'Palmera dum (Hyphaene thebaica)',
      'Palmera de Borassus (Borassus aethiopum)',
      'Árbol de las salchichas (Kigelia africana)',
      'Pasto hipopótamo (Vossia cuspidata)',
      'Papiro (Cyperus papyrus)',
      'Ebano africano (Diospyros)',
    ],
    cultivos: ['arroz', 'mijo', 'sorgo', 'caupi'],
    aptitud: [
      { uso: 'reserva', delta: 25, razon: 'Sube de 20 a 25, un escalón por debajo del 30 que tomó la sabana costera. Lo sostienen el sitio Ramsar de 41.195 kilómetros cuadrados declarado en 2004, que cubre cerca del 89 por ciento de la ecorregión y reemplazó a tres sitios chicos de 1.620 kilómetros cuadrados de 1987; un objetivo de conservación del 51 por ciento y un nivel de protección de 10 sobre 10; y más de un millón de aves acuáticas con dos de las mayores colonias de cría de garzas y cormoranes de África. No llega a 30 por una razón y no por falta de valor: el objetivo declarado es del 51 por ciento contra el 70 de la costera, y sobre todo porque acá conservar no puede querer decir vaciar. Dos millones de personas viven del delta y la propiedad es del Estado con uso de los residentes y de los pastores nómades, así que lo que se protege es un sistema habitado. La amenaza principal, además, no está adentro del predio: son las represas aguas arriba -Selingue desde 1981, Markala, y el Fomi propuesto- que recortan el alcance de la inundación. Un dueño de campo acá no decide si el delta se inunda.' },
      { uso: 'pasturas', delta: 20, razon: 'Sube de 5 a 20, y es el modificador de pastura más alto que da una ficha de este bioma, porque el bourgou es la mejor pastura de África occidental y está medida: de 15 a 30 toneladas de materia seca por hectárea acumuladas durante la crecida, con 11,3 por ciento de proteína cruda en floración media y un 10 por ciento de sacarosa en la médula del tallo. Pero el número alto describe lo que el sitio puede dar, no lo que hay: de unas 250.000 hectáreas de bourgoutieres hace un siglo quedaban entre 8.000 y 10.000 hacia 1970, del orden del tres al cuatro por ciento, reemplazadas sobre todo por arroz. Por eso acá la pastura es sobre todo una obra de restauración y no una existencia que se cosecha, y por suerte es una obra con receta publicada: se replanta con plantines o esquejes enraizados a entre 10.000 y 16.000 plantas por hectárea, y la semilla guardada bajo agua a 20 grados germina casi al 100 por ciento mientras que seca entra en seis o siete meses de dormancia. Las dos cosas que hay que averiguar antes son de quién es el acceso al pastoreo, que lo fijan reglas comunitarias y no el titulo, y si el arroz ya ocupó la cota: cuando la crecida viene baja los arroceros bajan a cotas menores y entran justo sobre el bourgou, y los ganaderos vuelven en diciembre y encuentran el conflicto armado ahí.' },
      { uso: 'huerta', delta: -10, razon: 'Afloja el -20 del bioma hasta -10, al revés que la sabana costera, que lo endureció. El bioma castiga la huerta porque el suelo saturado no deja respirar la raíz, y eso acá vale en la temporada de crecida pero no después: la bajante deja una llanura húmeda y fértil sobre la que la agricultura de recesión es una práctica establecida y antigua, con siete u ocho meses secos por delante para usarla. No afloja más porque el agua de riego depende del mismo calendario ajeno que todo lo demás, y porque la huerta compite por la misma cota baja que el bourgou y el arroz: el problema no es agronómico sino de a quién le toca ese pedazo.' },
      { uso: 'forestal', delta: -10, razon: 'El bioma no declara forestal y esta ficha lo declara en -10, que es un número chico y deliberado. Acá hay un bosque propio y en retroceso -el acacial inundado de Acacia kirkii, que la fuente llama característico pero decreciente- y en el están dos de las mayores colonias de cría de garzas y cormoranes de África, así que el árbol no es ajeno al sistema como lo es en el Sudd. La razón del número negativo es otra: lo que hace falta para que ese bosque vuelva no es plantarlo sino que vuelva la inundación que lo regenera, de modo que una plantación sobre la cota inundable es trabajo puesto donde no está el cuello de botella. Restaurar el acacial donde todavía queda semillero es otra cosa y vale la pena, y por eso el modificador no baja más.' },
    ],
    fuentes: [ONE_EARTH_71, PROTA_BOURGOU, SCHOLTE_CRECIDA, ATLAS_AFRICA, WRB, SOILGRIDS, RESOLVE],
  },

  // SS - ECO_ID 74 - bioma 9 - confianza alta
  sudd_pastizal_inundable: {
    id: 'sudd_pastizal_inundable',
    nombre: 'Pastizal inundable del Sudd',
    emoji: '\u{1F9A2}',       // ave acuática, verificado libre
    color: '#1E8A5F',          // verificado libre
    resumen: 'Decimotercera ficha del reino y cuarta y última del bioma 9 que tiene fuente cerrada. Son 188.837 kilómetros cuadrados en tres parches, pero el mayor se lleva 188.828 y los otros dos suman nueve, así que a los efectos es un solo cuerpo; contra 18.933.000 hectáreas declaradas, la diferencia es del 0,26 por ciento. El parche de ocho kilómetros cuadrados tiene su centro en la sabana sudanesa oriental, que es el mismo reparo metodológico que ya había aparecido: el centro de un parche no siempre cae adentro del parche. Diez de los quince puntos relevados devuelven 74, y uno de ellos es Juba, que se había puesto como control del extremo sur y resultó estar adentro. Lo más informativo está en el otro extremo: el lago No -donde el Bahr el Jebel se junta con el Bahr el Ghazal-, la confluencia del Sobat y Malakal devuelven 53, sabana de acacias saheliana. El polígono no incluye la salida del sistema, que es justo donde se mide cuánta agua sale del pantano. La bioregión declarada es AT20, sabana sudanesa occidental, y tampoco es una del agua. El objetivo de conservación es del 27 por ciento, el más bajo de las cuatro fichas del bioma, y el nivel de protección es 8 sobre 10. Los quince puntos van de 397 a 509 metros sobre el mar, con el pantano entre 397 y 428 y Juba arriba del rango declarado de 380 a 450. La lluvia medida va de 783,4 milímetros en el Bahr el Zeraf a 936,7 en Juba, con entre dos y seis meses secos; los 600 milímetros que la fuente atribuye al norte no aparecen en ningún punto de adentro, porque los puntos que los tendrían están fuera del polígono. Y a diferencia del delta del Zambeze, acá la entrada de agua aumentó: desde 1961, dice la fuente, por más lluvia sobre el lago Victoria.',
    vegetacion: 'Cyperus papyrus domina las orillas y los pantanos más húmedos, con Phragmites y Typha, y las planicies de inundación estacional las dominan el arroz salvaje y Echinochloa pyramidalis, que la fuente escribe «Echinochloa pyramidals». La distinción que importa para cualquier decisión de manejo no es botánica sino hidrológica, y está medida: el pantano permanente, inundado todo el año, es según la fuente de menor valor económico aunque sea refugio de fauna, mientras que el toich -el pastizal de ribera que produce la inundación estacional- es el que sostiene los rebaños, y lo hace en una ventana precisa, de enero a abril. Las planicies estacionales llegan a veinticinco kilómetros de ancho a cada lado del pantano principal. La superficie total del sistema no es un dato fijo: el pantano creció casi un 300 por ciento entre 1961 y 1964, de 15.000 a unos 60.000 kilómetros cuadrados, bajó a unos 42.000 y después a 35.000 hasta 1978, volvió a subir entre 1979 y 1981 por más lluvia, y hasta 2000 fluctuó alrededor de 30.000. Es un humedal que cuadruplicó su tamaño en cuatro años y nunca volvió al anterior.',
    fauna: 'Es la fauna más grande que cita una ficha de este catálogo y por eso sostiene sola el modificador de reserva. Más de 400 especies de ave y más de 2,5 millones de individuos usando las planicies cada año, en su mayoría migratorias; más de 90 especies de mamífero; la mayor población mundial de picozapato, estimada en unos 6.400 individuos; 758.000 cobos de orejas blancas y 155.000 tiangs en los censos de 2007; y el lechwe del Nilo, endémico, entre 30.000 y 40.000. Las cifras históricas son la otra mitad del dato: el cobo de orejas blancas llegaba al millón y hacia una migración de 1.500 kilómetros, y el tiang se estimaba en medio millón en los años ochenta. También hay pelícano blanco grande, porrón pardo y grulla coronada negra, y la culebra de liga de Werner es casi endémica. Los Dinka, Nuer y Shilluk conviven en el Sudd con decenas de miles de grandes herbívoros. El daño que la fuente documenta no es futuro: los tramos de canal excavados y vacíos cortan el movimiento anual del tiang hacia su pastoreo de estación húmeda, y muchos miles fueron baleados mientras buscaban por dónde cruzar.',
    suelos: 'A diferencia de las dos fichas vecinas, acá el reparto de SoilGrids sí tiene un ganador claro: Vertisoles salen dominantes en cinco de los diez puntos de adentro, con 31 por ciento en los pantanos de Machar, 29 en el Bahr el Ghazal y 22 en Ganyliel. El resto se reparte entre Luvisoles -dominantes en cuatro puntos, hasta el 22 por ciento- y Gleysoles entre 10 y 14. Juba, el punto más alto y más lluvioso, devuelve Leptosoles, que es coherente con estar fuera de la llanura de inundación aunque adentro del polígono. La arcilla expansiva en esta proporción es la explicación física de dos cosas que la fuente describe sin nombrarla: que el agua se quede meses en superficie en vez de infiltrar, y que el suelo sea intransitable en húmedo y se agriete en seco. Es también lo que hace que el pantano permanente valga poco en producción y el toich valga todo.',
    saberes: [],
    especies: [
      'Papiro (Cyperus papyrus)',
      'Pasto de los pantanos (Echinochloa pyramidalis)',
      'Arroz salvaje africano (Oryza longistaminata)',
      'Carrizo (Phragmites)',
      'Espadaña (Typha)',
      'Pasto hipopótamo (Vossia cuspidata)',
      'Bourgou (Echinochloa stagnina)',
      'Palmera dum (Hyphaene thebaica)',
    ],
    cultivos: ['sorgo', 'mijo', 'maiz_tropical', 'caupi'],
    aptitud: [
      { uso: 'reserva', delta: 25, razon: 'Sube de 20 a 25 por la brecha más ancha del reino entre lo que un sitio vale y lo que tiene declarado: el objetivo de conservación es del 27 por ciento, el más bajo de las cuatro fichas de este bioma y menos de la mitad del 70 de la sabana costera, mientras que la fauna medida es la más grande del catálogo -la mayor población mundial de picozapato con unos 6.400 individuos, 758.000 cobos de orejas blancas, 155.000 tiangs, el lechwe del Nilo endémico entre 30.000 y 40.000 y más de 2,5 millones de aves al año-. Hay sitio Ramsar de 57.000 kilómetros cuadrados, que es casi un tercio de la ecorregión, más Shambe, Ez Zeraf, Fanyikang y parte de Boma y Badingilo. No llega a 30 porque el riesgo principal no se mide en hectáreas convertidas sino en una obra hidráulica cuyo efecto está modelado pero no ejecutado: los escenarios del canal de Jonglei quitan entre el 15 y el 25 por ciento del pantano total y entre el 16 y el 26 del permanente, la obra se paró en 1984 y los tramos vacíos ya matan tiang en los cruces. Conservar acá es sobre todo una decisión de cuenca, tomada río arriba y entre Estados.' },
      { uso: 'pasturas', delta: 15, razon: 'Sube de 5 a 15, cinco puntos por debajo del delta del Níger, y la diferencia es deliberada. A favor: el toich sostiene los rebaños de más de un millón de personas y de decenas de miles de grandes herbívoros, y la fuente dice que no hay con que reemplazarlo, que en una economía de pastoreo sin pastizal irrigado no existe alternativa al toich. En contra, tres cosas medidas: la ventana es corta y fija -de enero a abril, cuando la bajante deja el pasto accesible-, buena parte de la superficie es pantano permanente que la propia fuente llama de menor valor económico, y el recurso es el blanco directo de la obra, porque los escenarios del canal se llevan entre el 13 y el 22 por ciento del pantano estacional, que es exactamente el toich. Lo que hay que averiguar en el predio es de qué lado de la cota está: el pantano permanente y el toich se ven parecidos en una foto satelital de la estación húmeda y valen cosas distintas el resto del año.' },
      { uso: 'huerta', delta: -25, razon: 'Endurece el -20 del bioma hasta -25, el mismo número que puso la sabana costera pero por una razón que no tiene nada que ver con la de allá. En la costa el problema es la sal; acá es la arcilla, y está medida: Vertisoles dominantes en cinco de los diez puntos de adentro, con hasta 31 por ciento de probabilidad, que es el reparto más dominante del bioma después del 44 por ciento de la vecina zambeziana. Una arcilla expansiva en esa proporción no infiltra, deja el agua meses en superficie, se vuelve intransitable en húmedo y se agrieta en seco, y eso ocurre sobre una llanura donde la inundación dura meses y la crecida creció de golpe en los años sesenta sin volver. No baja más porque los bordes altos -Juba devuelve Leptosoles y 936,7 milímetros con sólo dos meses secos- sí admiten huerta, y la ficha cubre a los dos.' },
      { uso: 'forestal', delta: -30, razon: 'El bioma no declara forestal y esta ficha lo declara en -30, el más duro de las cuatro del bioma 9, por dos motivos que se suman. El primero es que acá el árbol no es parte del sistema: la vegetación que la fuente describe es papiro, carrizo, espadaña, arroz salvaje y Echinochloa, y un pantano con metros de agua durante meses sobre Vertisol no es sitio para una plantación. El segundo es el que importa, porque es donde alguien se equivocaría: donde el árbol sí prosperaría es en la franja de borde, y esa franja es exactamente el toich, el único pastizal del que depende la ganadería de más de un millón de personas entre enero y abril. Plantar en la parte plantable es ocupar el recurso escaso con lo que sobra.' },
    ],
    fuentes: [ONE_EARTH_74, LAMBERTS_SUDD, SCHOLTE_CRECIDA, ATLAS_AFRICA, WRB, SOILGRIDS, RESOLVE],
  },
  // TZ KE - ECO_ID 69 - bioma 9 - confianza alta
  halofitas_africa_oriental: {
    id: 'halofitas_africa_oriental',
    nombre: 'Halófitas de África oriental',
    emoji: '\u{2668}\uFE0F',   // fuentes termales, verificado libre
    color: '#C86B85',           // verificado libre
    resumen: 'Decimocuarta ficha del reino y quinta del bioma 9 en el Afrotropic, la primera de las cuatro salinas. 3.774 kilómetros cuadrados medidos contra 380.000 hectáreas declaradas, un 0,7 por ciento de diferencia, repartidos en catorce parches sin ninguno dominante: el mayor se lleva el 28,8 por ciento y hacen falta seis para pasar la mitad. Es la más fragmentada del bloque y la única donde los ocho centros de parche consultados cayeron todos adentro del polígono, al revés del delta interior del Níger, donde el centro del único parche caía afuera. La diferencia es la forma: catorce lagos compactos en vez de una cinta curva. La bioregión declarada es AT11, las sabanas y bosques mixtos subecuatoriales, con un objetivo de conservación del 46 por ciento y un nivel de protección de 9 sobre 10, el segundo más alto del catálogo africano. Los puntos de adentro van de 602 metros sobre el mar en Magadi a 1.027 en Eyasi. Y la lluvia es el dato incómodo: la fuente declara unos 600 milímetros y la medición da 571,2 en Magadi y 599,7 en Natron, que encajan, pero 775,8 en Burunge, 845,7 en Manyara, 926,0 en Eyasi y 1.275,2 en el parche sur, que además no tiene un solo mes seco. Dos de seis puntos quedan dentro de lo declarado. Los dos controles que se pusieron afuera confirmaron el borde: Amboseli devuelve 51 y el lago Jipe 57, los dos matorrales de acacia y commiphora.',
    vegetacion: 'Es la ficha del catálogo donde la vegetación superior casi no participa. La fuente habla de unas pocas especies halófitas sin nombrarlas y pone el peso productivo en otro lado: la cianobacteria Spirulina, que florece en el agua alcalina y es la base de toda la cadena. El agua de estos lagos tiene un pH de 9 a 10, llega a 41 grados cerca de las surgencias minerales, y las fuentes termales que los alimentan entran entre 36 y 40 grados. Conviene retener qué significa eso para un predio: no es un pastizal inundable con sal encima, es un cuerpo de agua cáustico y caliente cuya productividad está en el plancton. El pastizal que un visitante ve alrededor está, en buena parte, fuera del polígono, y los dos controles medidos lo confirman.',
    fauna: 'La cifra que define la ecorregión es de aves y es la más concentrada del catálogo: el lago Natron sostiene entre 1,5 y 2,5 millones de flamencos menores, el 75 por ciento de la población mundial de la especie, y es su sitio de cría regular en África oriental. Lo acompaña el flamenco mayor. En el agua hay una tilapia alcalina endémica, que la fuente nombra sin binomio. Y alrededor de los lagos la fuente registra elefante africano, búfalo, león, órice, eland y caracal. El dato que ata este lote con los otros dos: la fuente declara que los flamencos se mueven entre estos lagos sódicos y los pans de Etosha y Makgadikgadi, que son otras dos fichas de este mismo bloque, en países que no se tocan. La población es una sola y está repartida en tres fichas; ninguna puede conservar su parte sin las otras dos.',
    suelos: 'El reparto no tiene ganador en ningún punto: la clase dominante más alta de los seis medidos llega al 15 por ciento. Natron da Luvisoles al 15 y Vertisoles al 15 empatados, con Fluvisoles y Gleysoles al 10; Magadi da Vertisoles al 13, Leptosoles al 12 y Solonchaks al 11, que es la única aparición de la sal en el suelo medido de esta ficha; Burunge da Cambisoles al 16 con Solonetz al 8. Y dos de los seis puntos, Eyasi y Manyara, devolvieron la lista de clases sin una sola probabilidad: el servicio no clasifica ahí, que es la respuesta correcta sobre una lámina de agua. Esta ficha tampoco aplica la regla del reparto de suelos, por la misma razón que los dos deltas: sin clase dominante no hay reparto que declarar.',
    saberes: [],
    especies: [
      'Espirulina (Spirulina)',
      'Flamenco menor (Phoeniconaias minor)',
      'Flamenco mayor',
      'Tilapia alcalina',
      'Elefante africano',
      'Búfalo cafre',
      'León',
      'Órice',
      'Eland común',
      'Caracal',
    ],
    aptitud: [
      { uso: 'reserva', delta: 25, razon: 'El 75 por ciento de la población mundial de flamenco menor cría acá, y el parche mayor de la ecorregión -el lago Eyasi, el 28,8 por ciento de la superficie- es el único de los tres grandes que la fuente declara sin protección: Natron es sitio Ramsar y Manyara es parque nacional. No llega a 30 porque el nivel de protección declarado ya es 9 sobre 10, así que la brecha no está en cuánto falta proteger sino en cuál parche quedó afuera, y es justo el más grande. Las dos amenazas que la fuente nombra vienen de la cuenca y no del predio: la hidroeléctrica proyectada sobre el Ewaso Ngiro, que es la entrada principal de agua del Natron, y una planta de carbonato de sodio propuesta desde 1951 que Tanzania descartó en 2018 pero que no desapareció del mapa.' },
      { uso: 'huerta', delta: -30, razon: 'Endurece el -20 del bioma hasta -30 y no por falta de agua: cuatro de los seis puntos medidos pasan los 775 milímetros y uno llega a 1.275 sin un solo mes seco. Lo que cierra la huerta es el sodio. El agua tiene un pH de 9 a 10 y llega a 41 grados, aparecen Solonchaks al 11 por ciento en Magadi y Solonetz al 8 en Burunge, y con esa agua no se riega nada. El predio con huerta posible de esta zona está en la ladera de arriba, fuera del polígono, y es exactamente lo que devolvieron los dos controles.' },
      { uso: 'pasturas', delta: 0, razon: 'Corrige a cero el +5 que suma el bioma, que vale para un bajo que escurre y no para un lago cáustico cerrado. El animal no bebe agua de pH 9 a 10 y en la costra no hay forraje; el pastizal que rodea estos lagos y que sí se pastorea está, en buena parte, afuera del polígono. El cero no dice que el pastoreo sea dañino acá, dice que la superficie de esta ficha no es la que lo sostiene, y por eso no se declara un negativo que castigaría un predio de borde que en los hechos vive del pasto de al lado.' },
      { uso: 'forestal', delta: -20, razon: 'Es un uso que el bioma no declara, así que sin esto un predio de este polígono no recibiría ninguna corrección forestal. Va negativo por el sodio y el pH, no por el clima. Y hay una vuelta que conviene no perder: la única amenaza forestal que la fuente registra es la tala en la cuenca del Mau, que está fuera del polígono y aguas arriba. El bosque que le importa a esta ecorregión no se planta adentro, se deja de cortar afuera, igual que el agua del delta interior del Níger cae en Guinea.' },
    ],
    fuentes: [ONE_EARTH_69, ATLAS_AFRICA, WRB, SOILGRIDS, RESOLVE],
  },

  // NA - ECO_ID 70 - bioma 9 - confianza alta
  etosha_halofitas: {
    id: 'etosha_halofitas',
    nombre: 'Halófitas del pan de Etosha',
    emoji: '\u{1F990}',        // crustáceo, verificado libre
    color: '#C4A77D',           // verificado libre
    resumen: 'Decimoquinta ficha del reino y sexta del bioma 9 en el Afrotropic. 7.675 kilómetros cuadrados medidos contra 773.000 hectáreas declaradas, un 0,7 por ciento, pero el reparto es el inverso del anterior: de 39 parches, el mayor se lleva el 92,8 por ciento y los 38 restantes suman 554 kilómetros cuadrados. Es además el primero del bloque con hoyos en el polígono, 147 kilómetros cuadrados de islas que hay que restar y no sumar. El pan propiamente dicho, dice la fuente, mide unos 4.850 kilómetros cuadrados, así que la ecorregión es bastante más ancha que el pan y conviene no mezclar las dos cifras. La bioregión es AT11 y los dos números de conservación son los más altos del catálogo: objetivo del 99 por ciento y nivel de protección de 10 sobre 10, porque el pan está entero dentro del Parque Nacional de Etosha. Es un pan alto, de 1.088 a 1.177 metros sobre el mar. Llueven de 379,3 a 425,7 milímetros, contra los 430 que la fuente da para el parque, y la concentración estacional es la más extrema del bloque: entre el 95,8 y el 97 por ciento cae de noviembre a abril, con seis o siete meses por debajo de 25 milímetros. Namutoni, en el borde este, devuelve 34, el mopane angoleño, y ahí está el límite del polígono; Okaukuejo, que se puso como control esperando que quedara afuera, resultó estar adentro.',
    vegetacion: 'La fuente lo dice en tres palabras: la vegetación es escasa. Lo que domina el pan no es una planta sino un conjunto de crustáceos, que es un caso único en este catálogo: la productividad de la ecorregión está en invertebrados que completan su ciclo en el agua temporaria y sostienen la llegada masiva de aves. En los bordes húmedos hay marisma. Para un predio eso significa que la superficie dominante no produce biomasa aprovechable en ninguna de las formas que la app calcula, y que lo que sí produce depende de que el pan se inunde, cosa que no decide la lluvia local.',
    fauna: 'En los años de inundación se han registrado hasta 1,1 millones de flamencos, mayores y menores, y la fuente declara que esos mismos flamencos se mueven entre este pan, el de Makgadikgadi y los lagos sódicos de África oriental, las otras dos fichas salinas de este bloque. También cría acá el pelícano blanco, y el pan sostiene la única población reproductora de grulla azul fuera de Sudáfrica. En los pastizales del entorno la fuente registra cebra de Burchell, ñu azul, springbok, elefante, jirafa, rinoceronte negro, gemsbok, eland, kudú mayor, steenbok, dik dik de Damara, impala de cara negra, rinoceronte blanco introducido, león, leopardo, guepardo, hiena manchada e hiena parda. Y una amenaza sanitaria que la fuente nombra con nombre propio: el ántrax, con brotes en la temporada húmeda.',
    suelos: 'Es el único de los cuatro con una clase claramente dominante, y no es la que el nombre de la ecorregión haría esperar: Calcisoles, al 54 por ciento en el parche oeste, al 36 en Okaukuejo y al 27 en el parche de 146 kilómetros cuadrados. Son suelos de acumulación de carbonato, no de sal soluble, y no apareció un solo Solonchak en los cuatro puntos medidos. El centro del pan, en cambio, devolvió la lista de clases sin una sola probabilidad: el servicio no clasifica la costra, que es la respuesta correcta y no un hueco. De manera que la ecorregión se llama halofítica, el suelo medido del borde es calcáreo y el del centro no está clasificado; las tres cosas son verdad a la vez y la ficha no elige una.',
    saberes: [],
    especies: [
      'Flamenco mayor',
      'Flamenco menor',
      'Pelícano blanco',
      'Grulla azul',
      'Cebra de Burchell',
      'Ñu azul',
      'Springbok',
      'Gemsbok',
      'Kudú mayor',
      'Dik dik de Damara',
      'Impala de cara negra',
      'Rinoceronte negro',
    ],
    aptitud: [
      { uso: 'reserva', delta: 30, razon: 'Es el techo, y es la única ficha del catálogo donde la fuente declara a la vez un objetivo de conservación del 99 por ciento y un nivel de protección de 10 sobre 10: el pan está entero dentro del Parque Nacional de Etosha. No hay brecha que cerrar y por eso el 30 no mide una urgencia sino una constatación, que es un uso distinto del mismo número. Lo que sí queda afuera, y la fuente lo marca, es el sistema de drenaje del Cuvelai, al norte, que es de donde viene el agua que inunda el pan y que no está en ninguna red de áreas protegidas. Un desvío de caudales allá cancela la inundación acá, y es la misma dependencia de afuera que tienen las cuatro fichas inundables anteriores con sus ríos.' },
      { uso: 'huerta', delta: -25, razon: 'Endurece el -20 del bioma hasta -25 por tres cosas medidas que se suman: Calcisoles hasta el 54 por ciento, que son suelos de costra calcárea; seis o siete meses por debajo de 25 milímetros con el 95,8 al 97 por ciento de la lluvia apretada en noviembre-abril; y heladas, porque el parche oeste mide una mínima de -0,68 grados y Okaukuejo y el centro quedan a medio grado del cero, que es lo que la fuente describe al decir que el invierno baja de cero. No llega a los -30 de los lagos sódicos porque acá la limitante es el calcáreo y la estación, no el sodio, y eso es menos irreversible. Lo que de todas formas decide el caso no está en estos números: el pan entero es parque nacional.' },
      { uso: 'pasturas', delta: -15, razon: 'Corrige el +5 del bioma a -15 y es la única de las cuatro que va negativa en pastoreo. Dos motivos, y los dos los nombra la fuente. El primero es sanitario y tiene nombre: el ántrax, con brotes en la temporada húmeda, que es justamente cuando el pan atrae a los herbívoros. El segundo es que no hay forraje en la superficie dominante, porque la vegetación es escasa y lo que produce el pan son crustáceos. El pastoreo de esta zona vive de los pastizales del entorno, y Namutoni, en el borde este, ya devuelve otra ecorregión.' },
      { uso: 'forestal', delta: -30, razon: 'Es un uso que el bioma no declara y acá va al fondo. Sobre costra calcárea con seis o siete meses secos y heladas, el árbol no cierra el ciclo; y donde el suelo lo permitiría, en el borde, la inundación periódica lo ahoga. Es el mismo -30 que lleva el Sudd y por un motivo que no se parece: allá la franja plantable es exactamente el toich del que vive el ganado, acá no hay franja plantable que disputar, hay un pan dentro de un parque nacional.' },
    ],
    fuentes: [ONE_EARTH_70, ATLAS_AFRICA, WRB, SOILGRIDS, RESOLVE],
  },

  // TD NG CM NE - ECO_ID 72 - bioma 9 - confianza alta
  lago_chad_sabana_inundable: {
    id: 'lago_chad_sabana_inundable',
    nombre: 'Sabana inundable del lago Chad',
    emoji: '\u{1F9A6}',        // nutria, verificado libre
    color: '#5D7B8A',           // verificado libre
    resumen: 'Decimosexta ficha del reino y séptima del bioma 9 en el Afrotropic, y la única de las cuatro salinas donde hay agricultura. 32.091 kilómetros cuadrados medidos contra 3.218.000 hectáreas declaradas, un 0,28 por ciento. Son dos parches, y el menor es el hallazgo de la ficha: 1.900 kilómetros cuadrados, el 5,9 por ciento, en una mancha compacta de 64 por 50 kilómetros a unos 680 kilómetros al suroeste del lago, entre 8,18 y 8,77 de longitud este y 11,11 y 11,56 de latitud norte. RESOLVE confirma que es 72 y la medición lo separa del lago en todo: 558 metros sobre el mar contra 280, 726 milímetros de lluvia contra 438, cinco meses secos contra ocho y Acrisoles al 25 por ciento contra Arenosoles. No está en el lago y el nombre de la ficha no lo describe; las dos áreas protegidas que la fuente nombra junto al Parque Nacional de la Cuenca del Chad, la Reserva de Caza de Falgore y la Reserva Forestal de Rurum, están por ahí y no en la orilla. La bioregión es AT23, las sabanas de acacia del Sahel, con objetivo del 65 por ciento y nivel de protección 9 sobre 10; el sitio Ramsar del lago, en Nigeria y Camerún, cubre 8.225 kilómetros cuadrados. El régimen de lluvia es el más concentrado de todo el catálogo africano: el 99,6 por ciento cae de mayo a octubre, con pico en agosto y ocho meses por debajo de 25 milímetros. Y el borde del polígono deja afuera cosas que la fuente cuenta como propias: Bol y Yamena devuelven 53 y el yaéré de Waza también.',
    vegetacion: 'La fuente es la más generosa del bloque en nombres y da nueve binomios. En los juncales y las orillas, Cyperus papyrus, Phragmites mauritianus y Vossia cuspidata; hacia el norte, donde el agua es más salina, Phragmites australis y Typha australis; y en el pastizal inundable Echinochloa pyramidalis, Vetiveria nigritana, Oryza longistaminata e Hyparrhenia rufa. Aparecen también la lechuga del Nilo, flotante, y el yaéré, el pastizal estacional que da nombre a la llanura camerunesa. Tres de esos nombres -el papiro, el pasto hipopótamo y el arroz salvaje africano- son los mismos que sostienen el delta interior del Níger y el Sudd: es la misma flora de humedal saheliano, y lo que cambia entre las tres fichas es de dónde viene el agua y cuánta se evapora.',
    fauna: 'La fuente nombra al mensajero sagitario como especie insignia y registra 17 especies de anátidas y 49 más de aves de humedal, con más de un millón de combatientes contabilizados en el lago. Entre las aves casi endémicas, la prinia de río y la alondra herrumbrosa; de paso, el águila esteparia y el águila calzada. En mamíferos, un roedor casi endémico con binomio, Mastomys verheyeni, más gerbo del lago Chad, gacela de frente roja, gacela dama, mono patas, hiena rayada, guepardo, caracal, elefante africano, dos especies de nutria, sitatunga y kob. En el agua, cocodrilo del Nilo, perca del Nilo y carácidos. Y una frase de la fuente que conviene leer entera: los grandes mamíferos fueron cazados hasta desaparecer y reemplazados por gran cantidad de ganado. Lo que sostiene a la ecorregión ya no es su fauna.',
    suelos: 'En la orilla, Baga Kawa da Arenosoles al 19 por ciento, Cambisoles al 15, Vertisoles al 11 y Luvisoles al 10: un mosaico sin dominante, igual que los dos deltas del bloque anterior. El centro del lago devolvió la lista de clases sin probabilidades, que sobre una lámina de agua es la respuesta correcta. Y el parche sur, a 680 kilómetros, da Acrisoles al 25 por ciento con Lixisoles al 12: suelos ácidos y lixiviados de una zona bastante más lluviosa, que no tienen nada que ver con los del lago. Es la diferencia más clara de las que separan a los dos parches de esta ficha, y la que explica por qué un solo juego de recomendaciones no sirve para los dos.',
    saberes: [],
    especies: [
      'Papiro (Cyperus papyrus)',
      'Carrizo de Mauricio (Phragmites mauritianus)',
      'Pasto hipopótamo (Vossia cuspidata)',
      'Carrizo común (Phragmites australis)',
      'Espadaña australiana (Typha australis)',
      'Pasto de los pantanos (Echinochloa pyramidalis)',
      'Vetiver africano (Vetiveria nigritana)',
      'Arroz salvaje africano (Oryza longistaminata)',
      'Jaragua (Hyparrhenia rufa)',
      'Rata de Verheyen (Mastomys verheyeni)',
      'Mensajero sagitario',
      'Sitatunga',
    ],
    cultivos: ['sorgo', 'mijo', 'caupi', 'mani'],
    aptitud: [
      { uso: 'reserva', delta: 20, razon: 'Es el único modificador de este bloque que no cambia el número del bioma, y se declara igual porque cambia la razón, que es lo que el usuario lee. El bioma pone 20 diciendo que el valor está en el pulso de inundación y que cualquier drenaje lo cancela. Acá el pulso ya se perdió casi entero: la fuente declara que el volumen del lago cayó un 95 por ciento entre 1963 y 2008 y que la superficie pasó de 25.000 kilómetros cuadrados en los años sesenta a una décima parte hacia mediados de los ochenta, con una recuperación parcial a un promedio mensual de 12.700 en la seca de 1989 a 2017. El mismo 20 dice ahora otra cosa: lo que queda por conservar es de lo que dependen más de 30 millones de personas, así que acá conservar es compatibilizar usos y no excluirlos, y el sitio Ramsar cubre 8.225 de los 32.091 kilómetros cuadrados medidos contra un objetivo declarado del 65 por ciento.' },
      { uso: 'huerta', delta: -10, razon: 'Afloja el -20 del bioma hasta -10 y es el único de las cuatro salinas que lo hace, porque es el único con agricultura documentada: más de 30 millones de personas dependen de los recursos del lago y la fuente registra el riego con pequeñas bombas a nafta como una práctica extendida, al punto de nombrarlo entre las amenazas. No llega a cero por dos cosas medidas: ocho meses por debajo de 25 milímetros con el 99,6 por ciento de la lluvia entre mayo y octubre, y una evaporación que la fuente pone en 2.300 milímetros al año, 5,2 veces los 438 que se midieron de lluvia en el centro. La huerta acá existe y depende del agua de recesión, no de la lluvia; en el parche sur, con 726 milímetros y cinco meses secos, la cuenta es otra.' },
      { uso: 'pasturas', delta: 15, razon: 'Sube el +5 del bioma a 15 apoyándose en una frase que la fuente escribe como diagnóstico y no como elogio: los grandes mamíferos fueron cazados hasta desaparecer y reemplazados por gran cantidad de ganado. El pastoreo acá no es una posibilidad a evaluar, es lo que ya pasó y lo que sostiene la economía de la orilla, sobre un pastizal inundable que rebrota con la bajante. No sube más porque la superficie que rebrota depende del nivel del lago, que es exactamente lo que viene cayendo, y porque la ficha no tiene ninguna medición de carga: ningún número de este catálogo dice cuántos animales entran acá.' },
      { uso: 'forestal', delta: 5, razon: 'Es el único positivo forestal de las cuatro y el único caso del bloque donde la fuente pide plantar: entre sus tres acciones prioritarias para la próxima década está la forestación y reforestación de la cuenca. Pero dice cuenca, no llanura inundable, y la diferencia es justamente la que esta ficha tiene adentro: el 5,9 por ciento de su superficie está a 680 kilómetros del lago, en la cuenca alta, con 726 milímetros, cinco meses secos y Acrisoles al 25 por ciento, y es ahí donde el árbol cierra. En la orilla del lago no, porque ahí el árbol compite con el pulso que produce el pastizal. Es un +5 chico a propósito: dice que el uso es posible en una parte identificada del polígono y no en todo él.' },
    ],
    fuentes: [ONE_EARTH_72, ATLAS_AFRICA, WRB, SOILGRIDS, RESOLVE],
  },

  // BW - ECO_ID 73 - bioma 9 - confianza alta
  makgadikgadi_halofitas: {
    id: 'makgadikgadi_halofitas',
    nombre: 'Halófitas del Makgadikgadi',
    emoji: '\u{1F6B1}',        // agua no potable, verificado libre
    color: '#A3927C',           // verificado libre
    resumen: 'Decimoséptima ficha del reino y octava y última del bioma 9 en el Afrotropic: con esta quedan cubiertas las ocho ecorregiones afrotropicales del bioma, que no son todas las del bioma. RESOLVE tiene 25 en el mundo -ocho acá, una en Indomalaya, ocho en el Neotropic y ocho en el Paleártico- y las cinco que siguen sin ficha son todas paleárticas del este de Asia. 17.650 kilómetros cuadrados medidos contra 1.768.000 hectáreas declaradas, un 0,17 por ciento, la medición más ajustada de todo el catálogo africano. Y es la única del reino con un solo parche y sin un solo hoyo, lo que la vuelve el caso más limpio que se midió: el centro geométrico cae adentro y no hay nada que repartir. Los pans cubren más de 12.000 de esos kilómetros cuadrados. La bioregión es AT11 y la brecha de conservación es la más ancha del catálogo: un objetivo declarado del 94 por ciento contra un nivel de protección de 2 sobre 10, con el Parque Nacional de Makgadikgadi y Nxai Pan cubriendo unos 7.478 kilómetros cuadrados. Es también la planicie más plana que este catálogo midió: cinco puntos repartidos en 357 kilómetros de ancho devuelven alturas de 904 a 916 metros, doce metros de desnivel. Llueven de 411,5 a 459,0 milímetros contra los 450 a 500 que declara la fuente, con el 93,4 al 95 por ciento entre noviembre y abril y pico en enero. Un aviso sobre el borde: Ntwetwe Pan apareció primero como afuera y era un error de coordenada, porque dos puntos más al sur del mismo pan dan 73; el delta del Nata, Nxai Pan y Gweta sí están afuera, en el mopane zambeziano, y el extremo oeste limita con la sabana xérica del Kalahari.',
    vegetacion: 'La fuente describe una capa fina de algas verdeazuladas -cianobacterias- que cubre los pans en la estación de lluvia, marismas en los bordes húmedos y suelos solonetz casi sin vegetación macrofítica. Es la misma base de cadena que los lagos sódicos de África oriental, donde el papel lo cumple la espirulina, y la misma conclusión práctica: la productividad de la superficie dominante no está en plantas que se puedan cosechar ni pastorear. Lo que sí hay, y la fuente lo nombra, son pastizales salinos en el entorno de los pans, que es donde entra el ganado y donde están las cercas.',
    fauna: 'La especie insignia es el flamenco mayor, acompañado por el menor, y tras las buenas lluvias llegan de a miles junto con pelícanos blancos y otras aves acuáticas; la fuente declara que esos flamencos se mueven entre este sistema, el pan de Etosha y los lagos sódicos de África oriental, las otras dos fichas salinas de este bloque. En los pans viven invertebrados muy especializados, de forma permanente. En los pastizales, hartebeest, springbok, kudú mayor, jirafa, ñu azul, hiena manchada, león, guepardo y elefante a lo largo del río Boteti; en Nxai Pan, impala con springbok. Entre las aves, avestruz, chorlito de bandas castañas, chorlito de Kittlitz, avutarda kori, mensajero sagitario, ganga de Burchell, ganga gorgiamarilla, buitre orejudo y pelícano blanco, con el chacal de lomo negro depredando los nidos de avestruz. La amenaza que la fuente cuenta con más detalle no es la caza: son las cercas de cordón veterinario, que separan los pans de los pastizales salinos, matan flamencos adultos en Sua Pan todos los años y bloquean la migración de ñus y hartebeest hacia el Kalahari central, con sobrepastoreo resultante en el lago Xau y el Boteti.',
    suelos: 'Es el único de los cuatro halofíticos donde la medición encuentra la sal: Solonchaks dominantes al 31 por ciento en el centro y al 29 en Ntwetwe, y al 21 en Sua Pan, donde los Arenosoles los pasan apenas por un punto. En los bordes manda la arena: Arenosoles al 57 por ciento en el Boteti a la altura de Rakops y al 34 en el lago Xau. De manera que la ficha tiene las dos cosas medidas y separadas, sal en el centro y arena en el borde, que es exactamente el gradiente que describe la fuente. Vale la pena anotar el contraste con las otras tres de este bloque, porque sostiene todo lo demás: Etosha devolvió Calcisoles hasta el 54 por ciento sin un solo Solonchak, los lagos sódicos un mosaico con Solonchaks al 11 en un punto, y el lago Chad Arenosoles. Tres se llaman halofíticas y una sola lo confirma en el suelo.',
    saberes: [],
    especies: [
      'Flamenco mayor',
      'Flamenco menor',
      'Pelícano blanco',
      'Avestruz',
      'Avutarda kori',
      'Chorlito de bandas castañas',
      'Ganga de Burchell',
      'Buitre orejudo',
      'Hartebeest',
      'Springbok',
      'Ñu azul',
      'Chacal de lomo negro',
    ],
    aptitud: [
      { uso: 'reserva', delta: 30, razon: 'Es el techo y mide la brecha más ancha que este catálogo encontró entre lo que un sitio vale y lo que tiene: un objetivo de conservación declarado del 94 por ciento contra un nivel de protección de 2 sobre 10. Es el mismo 30 que lleva el pan de Etosha en este mismo bloque y sale de la situación exactamente opuesta: allá el 99 por ciento de objetivo está cubierto por un 10 sobre 10 y el número constata; acá el 94 está cubierto por un 2 y el número reclama. Que dos fichas del mismo bioma lleguen al mismo techo desde los dos extremos es un recordatorio de qué mide este campo: la aptitud del predio para el uso, no la urgencia del trámite. Lo que está en juego lo nombra la fuente: una planta de carbonato de sodio en el borde noreste de Sua Pan que ya bajó la freática, el represamiento posible del río Mosetse, y las cercas.' },
      { uso: 'huerta', delta: -35, razon: 'Es el más duro de las cuatro y el único que baja de -30, porque acá se suman tres cosas que en las otras aparecen sueltas. La sal está medida y es dominante, Solonchaks al 31 por ciento en el centro y al 29 en Ntwetwe, no inferida del nombre. La estación es corta y concentrada: seis o siete meses por debajo de 25 milímetros, con el 93,4 al 95 por ciento de la lluvia entre noviembre y abril y sequías en ciclos de unos siete años. Y no hay a dónde drenar, que es lo que define un endorreico: doce metros de desnivel en 357 kilómetros de ancho, así que el agua de lavado no se va a ninguna parte y la sal que se moviliza vuelve a la superficie al evaporarse. Lavar un suelo salino necesita una salida, y acá la salida no existe.' },
      { uso: 'pasturas', delta: 10, razon: 'Sube el +5 del bioma a 10 por los pastizales salinos del entorno de los pans, que la fuente nombra como el sistema que sostiene al ganado y que las cercas de cordón veterinario separan de los pans. No sube más, y la razón está en la misma frase de la fuente: el bloqueo de la migración de ñus y hartebeest viene con sobrepastoreo documentado en el lago Xau y en el Boteti, que son los dos lugares donde el agua permanece. Un predio acá no tiene el problema de si el pastoreo es posible sino el de dónde se concentra el animal cuando el pan se seca, y eso no lo resuelve la carga sino el acceso al agua. Este número no se apoya en ninguna medición de forraje: no hay corte publicado para esta ecorregión.' },
      { uso: 'forestal', delta: -35, razon: 'Es el fondo de la tabla forestal de este bloque. Sobre Solonchaks dominantes el árbol se cierra por sodio antes que por sequía, que es el mismo mecanismo que la ficha de los chotts y las sebkhas ya tenía escrito, y acá sin salida de drenaje no hay forma de lavar el perfil. Donde la arena domina, en el Boteti con Arenosoles al 57 por ciento, el agua no se retiene. Y queda la franja de ribera del Boteti, que es lo único donde el árbol prosperaría y es también por donde pasa el elefante y donde se concentra el ganado cuando el pan se seca: plantar ahí es ocupar el recurso escaso con lo que sobra, que es el mismo argumento con el que el Sudd llegó a -30 por el toich.' },
    ],
    fuentes: [ONE_EARTH_73, ATLAS_AFRICA, WRB, SOILGRIDS, RESOLVE],
  },
  // GH NG CM GQ GA CD AO · ECO_ID 111 · bioma 14 · confianza alta
  manglares_africa_central: {
    id: 'manglares_africa_central',
    nombre: 'Manglares de África central',
    emoji: '🌊',
    color: '#1F6F5C',
    resumen: 'El manglar más grande de África y el tercero del mundo, con 30.932 kilómetros cuadrados medidos contra 30.990 declarados -0,19 por ciento- repartidos en 42 parches desde Ghana hasta Angola, de los cuales el mayor se lleva el 62,9 por ciento y es el delta del Níger. La fuente le asigna dos bioregiones a la vez, AT17 y AT19, con objetivo de conservación del 45 por ciento y nivel de protección 4 sobre 10. Acá hay un reparo de método que conviene leer antes que cualquier otra cosa: el centro de ese parche mayor, consultado contra RESOLVE, devuelve 22, bosque pantanoso del delta del Níger, que es bioma 1. No es un error de la fuente ni del polígono: río arriba del manglar hay bosque pantanoso de agua dulce, y el polígono del manglar termina donde termina la cuña salina. En un manglar el centroide de un parche cae afuera seguido, y por eso los puntos de esta ficha son los que se verificaron adentro uno por uno. Tres puntos dan la física: Pongara en Gabón con 2.316 milímetros, la laguna de Keta en Ghana con 1.091 y el extremo angoleño con 907, todos entre 1 y 23 metros sobre el mar y con medias de 25,8 a 26,9 grados. Y la ecorregión cruza el ecuador, así que adentro conviven dos regímenes opuestos: Keta llueve el 71,6 por ciento entre mayo y octubre y Angola el 81 por ciento entre noviembre y abril. Pedirle a esta ficha una sola estación de lluvia es pedirle algo que no tiene.',
    vegetacion: 'La fuente cuenta cinco especies de mangle más una introducida, y no da zonación por franja, que es la información que normalmente decide una intervención en un manglar: hay que medirla en el predio. Los mangles rojos son Rhizophora racemosa, R. mangle y R. harrisonii, y los blancos Avicennia germinans y Laguncularia racemosa. La sexta es Nypa fruticans, la palma nipa, y acá es introducida: la fuente la nombra como especie introducida y además describe su invasión junto con el jacinto de agua, sobre todo en el delta del Níger y en Camerún. Vale cruzarlo con la ficha de Nueva Guinea, donde la misma palmera aparece como parte del sistema en las zonas de agua más dulce: es nativa del Indo-Pacífico e introducida en el golfo de Guinea, de modo que las dos fichas dicen cosas distintas de la misma planta y las dos son ciertas. El tipo de manglar cambia con la costa: en Ghana y el oeste de Nigeria es de laguna, con bocas que el sedimento cierra parte del año, y en el resto es de desembocadura. Sobre la grafía de los binomios hay que avisar algo: la fuente escribe «Rhizophora racemose», «Laguncularia racemose» y «R. harrisoniiII»; acá van corregidos por concordancia latina, pero el estatus taxonómico de R. harrisonii -que podría ser un híbrido- no se pudo verificar contra una base botánica y queda pendiente.',
    fauna: 'La fuente dice que no hay especies estrictamente endémicas, y lo que sí hay es volumen: 48 especies de peces pelágicos en 38 familias, sitios de importancia internacional para aves migratorias en Ghana, Gabón y el delta del Níger, y cría de charrán caspio. Entre los mamíferos está el manatí africano, amenazado, y en el delta del Níger quedan poblaciones aisladas de hipopótamo pigmeo; el cercopiteco de Sclater y el talapoin son casi endémicos. También hay hipopótamo y cocodrilo del Nilo, y las cinco especies de tortuga marina del Atlántico: laúd, boba, golfina, carey y verde. Lo que define el riesgo de esta ficha no es biológico sino industrial, y está cuantificado: la fuente contabiliza alrededor de 1,5 millones de toneladas de petróleo derramadas en cincuenta años, que son unas cincuenta veces el volumen del Exxon Valdez, sobre un delta donde vive cerca del 25 por ciento de la población de Nigeria. A eso se suman hundimiento costero por extracción, quema de gas, pesca con veneno y dinamita, canalización, dragado de arena y diques.',
    suelos: 'Los tres puntos devuelven cosas distintas y uno no devuelve nada, así que no hay un reparto único que describa la ecorregión. En Pongara dominan Ferralsoles con 21 por ciento, seguidos de Acrisoles con 14 e Histosoles con 12, y ese 12 por ciento de turba es el dato que más pesa para cualquier obra: un Histosol drenado oxida el carbono que acumuló y se hunde. En la laguna de Keta dominan Luvisoles con 40 por ciento, con Vertisoles en 19 y Cambisoles en 18, que es un perfil de laguna cerrada y no de estuario abierto. El punto angoleño devolvió las cuatro clases sin probabilidad asociada -el servicio nombra Criosoles, Andosoles, Albeluvisoles y Durisoles, que para una costa tropical no describen nada- y se declara sin clase en vez de rellenarlo. Hay además un rasgo oceanográfico que la fuente describe y que vale como advertencia de cota: la convergencia de la corriente de Guinea, la de Benguela y una subsuperficial ecuatorial apila agua y eleva el nivel medio del mar 1,2 metros, lo que cambia dónde llega la marea respecto de lo que diría una carta general.',
    saberes: [],
    especies: [
      'Mangle rojo africano (Rhizophora racemosa)',
      'Mangle rojo (Rhizophora mangle)',
      'Mangle negro (Avicennia germinans)',
      'Mangle blanco (Laguncularia racemosa)',
      'Palma nipa (Nypa fruticans)',
      'Manatí africano (Trichechus senegalensis)',
    ],
    aptitud: [
      { uso: 'reserva', delta: 30, razon: 'Mantiene el +30 del bioma, que es el techo de reserva del catálogo, y deja escrita la brecha entre lo que el sitio es y lo que tiene: es el manglar más grande de África y el tercero del mundo, y el nivel de protección declarado es 4 sobre 10 contra un objetivo del 45 por ciento. Lo que lo amenaza no se revierte con figura legal sola -1,5 millones de toneladas de petróleo derramadas en cincuenta años, unas cincuenta veces el Exxon Valdez, más hundimiento por extracción y quema de gas-, pero sin figura legal no se revierte nada. La fuente pide alternativas energéticas para bajar la demanda de leña, ingresos alternativos y políticas con participación comunitaria, en ese orden.' },
      { uso: 'forestal', delta: -30, razon: 'Endurece el -25 del bioma hasta -30 por una razón que esta ficha tiene y las otras cinco no con la misma fuerza: acá ya hay una especie leñosa ocupando el nicho, y es introducida. La fuente describe la invasión de la palma nipa junto con el jacinto de agua, sobre todo en el delta del Níger y en Camerún, de modo que cualquier plantación entra en un sistema que ya está perdiendo composición. A eso se suma que la leña y los postes son el uso que explica buena parte de la pérdida, y que la propia fuente propone como acción plantaciones de árboles de leña de crecimiento rápido: esa es la respuesta correcta, y va afuera del manglar, no adentro.' },
      { uso: 'huerta', delta: -35, razon: 'Mantiene el -35 del bioma sin aflojarlo ni endurecerlo, porque el argumento del bioma ya es el correcto y esta ficha no agrega nada que lo cambie: lodo salino y anóxico que la marea inunda y drena todos los días, donde abrir drenajes mata el bosque en pie. Lo que sí agrega es una precisión de cota: la convergencia de corrientes eleva el nivel medio del mar 1,2 metros, así que el límite de la marea está más arriba de lo que indicaría una carta general y una huerta planificada contra esa carta queda adentro del alcance del agua salada.' },
      { uso: 'pasturas', delta: -30, razon: 'Mantiene el -30 del bioma. El sustrato intermareal no sostiene carga y el pisoteo compacta un suelo sin oxígeno, que es el mecanismo por el que el bosque muere sin que nadie lo corte. No se endurece porque, a diferencia de lo que pasa en la ficha austral, acá la fuente no documenta pastoreo de ganado dentro del manglar como una presión en curso.' },
      { uso: 'frutales', delta: -35, razon: 'Mantiene el -35 del bioma: ningún frutal tolera a la vez la sal y la anoxia del intermareal, y plantarlo exige drenar. La única leñosa que prospera acá sin drenaje es la palma nipa, y es precisamente la introducida que está invadiendo, así que el ejemplo de que algo crezca no es un argumento de que convenga.' },
    ],
    fuentes: [ONE_EARTH_111, NASA_POWER, SRTM, WRB, SOILGRIDS, RESOLVE],
  },

  // SO KE TZ MZ · ECO_ID 112 · bioma 14 · confianza alta
  manglares_africa_oriental: {
    id: 'manglares_africa_oriental',
    nombre: 'Manglares de África oriental',
    emoji: '🌊',
    color: '#2A7D6A',
    resumen: 'Son 2.115 kilómetros cuadrados medidos contra 2.210 declarados, y acá la diferencia -4,3 por ciento- es la mayor del catálogo, con una explicación que es el dato más interesante de la ficha: 1.853 parches, el número más alto que midió este catálogo, donde el mayor apenas llega a 134 kilómetros cuadrados y al 6,3 por ciento del total. Un manglar de franja repartido a lo largo de miles de kilómetros de costa se fragmenta en pedazos pequeños, y cada pedazo chico aporta su propio error de borde, así que una ecorregión así nunca va a cerrar como cierra una llanura de dos parches. La bioregión es AT7, el objetivo de conservación es del 56 por ciento y el nivel de protección es 9 sobre 10, el más alto de los seis manglares de este bloque. La fuente llama a los manglares el ecosistema más críticamente amenazado del mundo y proyecta una suba del nivel del mar de 18 a 59 centímetros hasta 2100. Tres puntos dan la física, entre 6 y 22 metros, con 664 milímetros en el extremo somalí, 1.115 en el delta del Rufiji y 1.361 en el norte de Mozambique, y medias de 26,8 a 27,4 grados. Igual que la ficha de África central, cruza el ecuador: Somalia llueve el 65,2 por ciento entre mayo y octubre y Rufiji y Mozambique el 79 y el 84 por ciento entre noviembre y abril, lo que es coherente con los dos monzones que la fuente nombra.',
    vegetacion: 'Es de las pocas fichas de manglar cuya fuente da zonación, y por eso vale citarla con precisión: Sonneratia alba es la especie pionera en costa abierta, con Heritiera littoralis y Bruguiera gymnorrhiza detrás. Las otras siete de las diez que cuenta la fuente aparecen listadas sin posición en la franja: Avicennia marina, Rhizophora mucronata, Ceriops tagal, Lumnitzera racemosa y Xylocarpus granatum. Lo que la fuente dice sobre qué ordena esa distribución es tan útil como la lista: el gradiente de salinidad, la profundidad de la capa freática y el pH y el oxígeno del suelo, que son las cuatro variables a medir antes de intervenir. Hay dos tipos de manglar adentro y no se manejan igual: el de franja sobre costa abierta, que indica descarga de agua subterránea que baja la salinidad -Mida Creek y el archipiélago de Lamu-, y el estuarino, que aparece donde la energía de marea es baja y el sustrato va de fango a arena. La fuente escribe «Lumnitzera racemose»; acá va con la terminación latina correcta.',
    fauna: 'Las aves migratorias usan el Rufiji y el Zambeze: correlimos zarapitín, correlimos menudo, charrán rosado y charrán caspio. Río arriba hay cocodrilo del Nilo, hipopótamo, cercopiteco azul y nutria de cuello manchado. Los deltas del Tana y del Rufiji son zona de cría y alimentación de tortuga golfina, carey y verde. El delta del Rufiji es, según la fuente, el bloque continuo de manglar estuarino más grande de África, y eso le da a esta ficha un rasgo que las otras no tienen: casi toda su superficie está fragmentada en 1.853 pedazos, pero su valor se concentra en los pocos bloques que todavía son continuos. La presión es vieja y documentada: tala desde hace miles de años para madera y leña, aprovechando que es resistente a las termitas, más taninos, medicinas y repelente. Lo que cambió es la escala de la conversión -arrozales, salinas, acuicultura y urbanización- y la carga de aguas residuales, contaminación industrial, sedimento de erosión y dragado y pesticidas de escorrentía, cuyos efectos la fuente sigue hasta el arrecife y las praderas marinas vecinas.',
    suelos: 'Los tres puntos no coinciden y uno no devuelve nada, que en un bioma intermareal es el resultado esperable y no una falla. En el extremo somalí dominan Vertisoles con 17 por ciento, con Fluvisoles en 15: arcilla expansiva sobre sedimento, el perfil más difícil de drenar de los tres. En el delta del Rufiji dominan Arenosoles con 16 por ciento seguidos de Gleysoles con 15, casi empatados, y esa combinación de arena con saturación permanente describe bien un delta de baja energía. El punto del norte de Mozambique devolvió Calcisoles, Alisoles, Fluvisoles y Durisoles sin probabilidad asociada y se declara sin clase. Ninguno de los tres devuelve Solonchaks, que es el suelo salino por definición, y eso merece una advertencia de lectura antes que una conclusión: los suelos tiónicos -los sulfatados ácidos, que son lo que suele haber debajo de un manglar- son un cualificador de la WRB y no un grupo de referencia, así que la capa que se consulta no los puede nombrar. Que no aparezcan no significa que no estén.',
    saberes: [],
    especies: [
      'Mangle blanco (Sonneratia alba)',
      'Mangle gris (Avicennia marina)',
      'Mangle rojo (Rhizophora mucronata)',
      'Mangle de Ceriops (Ceriops tagal)',
      'Mangle de Bruguiera (Bruguiera gymnorrhiza)',
      'Xilocarpo (Xylocarpus granatum)',
      'Almendro de playa (Heritiera littoralis)',
    ],
    aptitud: [
      { uso: 'reserva', delta: 30, razon: 'Mantiene el +30 del bioma y no lo sube, que es una decisión y no un descuido: el nivel de protección declarado es 9 sobre 10, el más alto de los seis manglares de este bloque, con un objetivo del 56 por ciento, y la red de áreas existe y está nombrada de los tres lados -Rufiji-Mafia-Kilwa como sitio Ramsar, Mafia, Jozani-Chwaka y Saadani en Tanzania, Kiunga y Watamu en Kenia, Bazaruto y Quirimbas en Mozambique-. Subirlo serviría para marcar una brecha y la brecha de figura legal no es el problema principal. Hay sí un hueco concreto que la ficha tiene que nombrar: la fuente dice que en Somalia no hay ninguna área protegida, y el extremo somalí es uno de los tres puntos medidos adentro.' },
      { uso: 'forestal', delta: -30, razon: 'Endurece el -25 del bioma hasta -30 porque acá la extracción no es una amenaza futura sino un uso de miles de años que la fuente documenta, y que tiene una causa física concreta: la madera de estos mangles resiste a las termitas, lo que la vuelve el material de postes de la región y hace que la demanda no se desplace sola a otra especie. La fuente propone manejo forestal comunitario como alternativa al control estatal, y eso es una forma de gobernanza, no una habilitación de rodal manejado; el mismo documento pide concienciar sobre el valor pesquero del manglar, que es el que se pierde cuando se corta.' },
      { uso: 'huerta', delta: -35, razon: 'Mantiene el -35 del bioma. Lo que esta ficha agrega es cuál es la conversión real y cómo se ve: la fuente nombra arrozales, salinas y acuicultura como los destinos del manglar convertido, y las tres empiezan con la misma obra, que es cortar el flujo de marea. Hay además un detalle de sustrato que importa para quien mire el suelo y no el agua: el extremo somalí devuelve Vertisoles dominantes, y una arcilla expansiva en el intermareal junta los dos problemas, porque no infiltra y además está salada.' },
      { uso: 'pasturas', delta: -30, razon: 'Mantiene el -30 del bioma, por el mismo motivo que en África central: el sustrato intermareal no sostiene carga y el pisoteo compacta un suelo anóxico. En el delta del Rufiji el reparto da Arenosoles y Gleysoles casi empatados, que es arena saturada: pisarla la vuelve impermeable sin que haga falta maquinaria.' },
      { uso: 'frutales', delta: -35, razon: 'Mantiene el -35 del bioma. Ninguna de las diez especies que la fuente cuenta acá da fruto aprovechable y ningún frutal tolera la combinación de sal, anoxia y marea diaria. El aprovechamiento histórico de este manglar fue de taninos, madera y medicina, nunca de fruta, y eso es un dato sobre el sistema y no sobre la técnica.' },
    ],
    fuentes: [ONE_EARTH_112, NASA_POWER, SRTM, WRB, SOILGRIDS, RESOLVE],
  },

  // SN GM GW GN SL LR CI · ECO_ID 113 · bioma 14 · confianza alta
  manglares_guineanos: {
    id: 'manglares_guineanos',
    nombre: 'Manglares guineanos',
    emoji: '🌊',
    color: '#2E8B6F',
    resumen: 'Son 23.504 kilómetros cuadrados medidos contra 23.570 declarados -0,28 por ciento- en 30 parches de Senegal a Costa de Marfil, con el mayor en el archipiélago de los Bijagós llevándose el 27,8 por ciento. La bioregión es AT19, el objetivo de conservación es del 35 por ciento y el nivel de protección es 7 sobre 10. Acá hay que corregir a la fuente en un punto que cambia cómo se lee su propio dato: publica un rango de lluvia de 95 milímetros en el delta del río Senegal a unos 9.000 en Sierra Leona, y el delta del río Senegal, consultado contra RESOLVE, devuelve 53, sabana de acacias saheliana. El extremo seco del rango publicado viene de un punto que no es de esta ecorregión. Medido adentro, el punto más seco de los cuatro es el delta del Saloum con 669 milímetros y el más húmedo Sierra Leona con 2.009, sobre alturas de 0 a 23 metros y medias de 25,5 a 27,2 grados. Y el régimen es el más concentrado de todo el catálogo: entre el 90,8 y el 99,2 por ciento de la lluvia cae entre mayo y octubre, con los Bijagós en 99,2 y el Saloum en 97,2, los dos con siete meses por debajo de 25 milímetros. Un manglar que recibe toda su agua dulce en cinco meses y pasa siete sin nada es un sistema donde la salinidad de la estación seca es el factor que manda, y la fuente lo dice de otro modo: en la seca la influencia marina llega más lejos tierra adentro.',
    vegetacion: 'La fuente da zonación y conviene leerla junto con la geografía: en Senegal el manglar es de pantanos dominados por Avicennia, y donde las Rhizophora son las primeras colonizadoras, la Avicennia aparece hacia el interior. Las especies que nombra son Rhizophora racemosa, R. mangle, R. harrisonii, Avicennia germinans, Conocarpus erectus y Laguncularia racemosa, más una introducida, Nypa fruticans. Hay un punto taxonómico que esta ficha no puede resolver y por eso no lo afirma: la fuente nombra «Avicennia africana» como si fuera distinta de Avicennia germinans en la misma región, y no fue posible verificar contra una base botánica si son dos especies o una con dos nombres, así que la lista de abajo no la incluye y el pendiente queda escrito. La fuente agrega una observación biogeográfica que explica por qué esta ficha se parece tan poco a la de África oriental: la composición de los manglares de África occidental se asemeja más a la del Atlántico occidental que a la de la costa índica. Las erratas de la fuente en los binomios son sistemáticas -escribe «racemose» por racemosa y «germinanas» por germinans- y acá van corregidas.',
    fauna: 'La especie emblemática es el manatí de África occidental, que la fuente llama el sirenio olvidado y del que una de las mayores poblaciones de África está en Guinea-Bissau. Hay además cervatillo acuático, cocodrilo enano, varano del Nilo y cocodrilo del Nilo; entre los primates, colobo rojo de Temminck, colobo blanco y negro occidental y mona de Campbell; y en el fango, el saltarín del fango atlántico, Periophthalmus barbarus, que es un pez que sale del agua. Ninguna ave está restringida a la ecorregión y muchas son migratorias entre el Paleártico y el Afrotrópico. Anidan tortuga golfina, boba y verde. Lo que más pérdida causa, según la fuente, son los arrozales, y después la expansión urbana, los caminos y la acuicultura de camarón; eso convierte a esta ficha en la que tiene el conflicto más directo entre el manglar y un cultivo concreto. Hay también una presión que viene de río arriba y no de la costa: la represa de Diama en el estuario del Senegal, y en Costa de Marfil la menor descarga de agua dulce deja que el oleaje deposite arena y bloquee la conexión entre lagunas y mar.',
    suelos: 'De los cuatro puntos, tres devuelven reparto y uno no. En los Bijagós dominan Fluvisoles con 27 por ciento, con Gleysoles y Leptosoles en 12: sedimento fluvial sobre un archipiélago, que es lo que el sitio predice. En el norte de Guinea-Bissau el reparto es más repartido y aparece el único Solonchak de los seis manglares de este bloque, con 11 por ciento detrás de Fluvisoles con 14, y un Solonchak es el suelo salino por definición. En Sierra Leona, el punto más húmedo con 2.009 milímetros, dominan Acrisoles con 23 por ciento, que son suelos lavados y ácidos coherentes con esa lluvia. El delta del Saloum devolvió Albeluvisoles, Chernozems, Andosoles y Acrisoles sin probabilidad asociada -una combinación que no describe una costa tropical- y se declara sin clase. La lectura conjunta es que este manglar va de sedimento fluvial en el sur húmedo a suelo salino en el norte seco, lo que es consistente con el régimen: siete meses sin lluvia concentran sal donde llueve poco, y 2.000 milímetros la lavan donde llueve mucho.',
    saberes: [],
    especies: [
      'Mangle rojo africano (Rhizophora racemosa)',
      'Mangle rojo (Rhizophora mangle)',
      'Mangle negro (Avicennia germinans)',
      'Mangle blanco (Laguncularia racemosa)',
      'Mangle botón (Conocarpus erectus)',
      'Palma nipa (Nypa fruticans)',
      'Saltarín del fango (Periophthalmus barbarus)',
    ],
    aptitud: [
      { uso: 'reserva', delta: 30, razon: 'Mantiene el +30 del bioma, que es el techo del catálogo, y lo que impide que esa cifra alcance es una razón de gobernanza que la fuente nombra sin rodeos: la gestión del manglar cae dentro de la legislación ambiental general y eso impide una protección efectiva, de modo que el 7 sobre 10 de protección declarada descansa en instrumentos que no fueron escritos para este ecosistema. Lo que hay adentro justifica el esfuerzo: una de las mayores poblaciones africanas de manatí de África occidental en Guinea-Bissau, el archipiélago de los Bijagós como reserva de biosfera, y una red de sitios Ramsar repartida en siete países. La fuente pide participación comunitaria en rehabilitación, teledetección para monitorear y priorizar, e incentivos económicos con mejor cumplimiento.' },
      { uso: 'huerta', delta: -35, razon: 'Mantiene el -35 del bioma y acá el argumento no es abstracto, porque el cultivo que compite tiene nombre: la fuente dice que la mayor pérdida de manglar de esta ecorregión es por arrozales. El arroz de marea es técnicamente posible en el borde salino, y eso es justamente lo que lo vuelve peligroso: funciona lo suficiente como para justificar la conversión y deja un suelo que, una vez drenado y oxidado, no vuelve a ser manglar. A favor del dato medido: siete meses sin lluvia en el norte concentran sal, y el único Solonchak del bloque está en Guinea-Bissau, así que incluso para el arroz el margen es corto donde más se lo intenta.' },
      { uso: 'forestal', delta: -25, razon: 'Mantiene el -25 del bioma sin endurecerlo, que lo diferencia de las fichas central y oriental. La fuente describe aprovechamiento de madera por troncos rectos y resistencia a las termitas, más carbón y leña, pero no documenta ni invasión de una leñosa introducida como en África central ni una tradición de tala milenaria como en África oriental: lo que domina acá es la conversión agrícola, no la extracción forestal. El número se queda donde está para no decir que el problema es el hacha cuando está medido que es el arrozal.' },
      { uso: 'pasturas', delta: -30, razon: 'Mantiene el -30 del bioma. No hay forraje en la franja intermareal y el pisoteo compacta el sustrato anóxico. En los Bijagós el reparto da Fluvisoles dominantes al 27 por ciento, sedimento fresco y blando, que es donde una pezuña hace más daño por paso.' },
      { uso: 'frutales', delta: -35, razon: 'Mantiene el -35 del bioma: la combinación de sal, anoxia y marea diaria no la tolera ningún frutal. La única palmera que prospera acá es la nipa, y es la introducida que la fuente señala; que una palmera crezca en el fango no habilita a plantar un frutal al lado.' },
    ],
    fuentes: [ONE_EARTH_113, NASA_POWER, SRTM, WRB, SOILGRIDS, RESOLVE],
  },

  // MG · ECO_ID 114 · bioma 14 · confianza alta
  manglares_madagascar: {
    id: 'manglares_madagascar',
    nombre: 'Manglares de Madagascar',
    emoji: '🌊',
    color: '#3A8A6E',
    resumen: 'Son 5.186 kilómetros cuadrados medidos contra 5.220 declarados -0,65 por ciento- en 13 parches sobre la costa oeste, donde los cuatro mayores juntan el 89 por ciento. La bioregión es AT6, el objetivo de conservación es del 45 por ciento y el nivel de protección es 1 sobre 10, el más bajo de los seis manglares de este bloque y uno de los más bajos de todo el catálogo. Hay dos cifras que conviene poner juntas porque dicen algo que ninguna dice sola: la fuente declara una pérdida del 21 por ciento de manglar entre 1990 y 2010, y cifra la superficie remanente en 2.433 kilómetros cuadrados en 2005. El polígono mide 5.186. Es decir que más de la mitad de lo que RESOLVE delimita como manglar ya no tenía manglar hace veinte años, y la ficha describe un contorno dentro del cual el bosque es minoría. Cuatro puntos dan la física, de 5 a 40 metros, con 799 milímetros en el sur de Toliara, 1.132 en Mahajamba, 1.156 en Bombetoka y 1.520 en el parche del noroeste, con medias de 26,3 a 26,9 grados. El régimen es el más uniforme de los seis: entre el 92,5 y el 95,5 por ciento de la lluvia cae de noviembre a abril, con enero como mes pico en los cuatro puntos y entre cinco y seis meses secos.',
    vegetacion: 'La fuente registra hasta nueve especies y dice que la mayoría de los rodales tiene seis, en cuatro familias: Rhizophora mucronata, Bruguiera gymnorrhiza y Ceriops tagal entre las Rhizophoraceae, Avicennia marina, Sonneratia alba y Lumnitzera racemosa. La zonación que da es mínima y sólo nombra a Sonneratia y Avicennia como colonizadoras primarias, sin decir cuál va al borde de mar y cuál al interior, así que esa franja hay que medirla en el predio. Lo que sí explica bien es la geografía: la costa oeste tiene plataforma baja, marea alta, aporte constante de agua dulce de muchos ríos cargados de sedimento, y arrecifes de coral que amortiguan el oleaje, mientras que el sur tiene poco manglar por clima seco, oleaje fuerte y falta de aluvión, y la costa este también carece de sedimento y sólo tiene parches pequeños. La fuente escribe «Bruguiera gymmorrhiza», «Sonneratia abla», «Lumnitzera racemose» y «Avicenniaeceae»; acá van corregidas las erratas evidentes, aunque la grafía aceptada de Bruguiera -con una o dos erres- no se pudo verificar contra una base botánica y queda pendiente.',
    fauna: 'Es la ficha con más endemismo de las seis, porque Madagascar lo es: usan estos manglares la garza malgache, el pato malgache, el chorlito malgache y el pigargo malgache, y la mayor parte de la población de pato malgache pasa su vida en manglar y anida en huecos de árbol, lo que lo ata al bosque maduro y no sólo al humedal. Entre las migratorias hay chorlitejo grande, chorlo cangrejero y espátula africana. Anidan tortuga verde y carey, y hay cocodrilo del Nilo. La especie emblemática es el dugongo, vulnerable, cuyo núcleo son las praderas marinas protegidas del noroeste; la fuente agrega un dato que cambia el valor de esa población: es genéticamente distinta de las otras del oeste del océano Índico. Los peces se agrupan en seis familias que la fuente lista, y entre los crustáceos nombra los géneros Uca, Scylla, Macrophthalmus y Sesarma. La presión es de dos frentes: desde el mar, acuicultura desde los años noventa con destrucción de manglar para granjas y degradación de zonas de desove, conversión a arrozales y producción de sal, y tala para leña, carbón y madera sobre todo en Mahajanga y Toliara; desde tierra, quemas de matorral en las tierras altas que producen erosión y un exceso de sedimento que llega hasta acá.',
    suelos: 'Los cuatro puntos devolvieron reparto, que es la cobertura más completa de los seis manglares, y el resultado sorprende para un manglar: dominan Arenosoles en tres de los cuatro, con 22 por ciento en Toliara, 22 en Bombetoka -donde los Ferralsoles salen primeros, también con 22- y 17 en el parche del noroeste. Sólo Mahajamba devuelve Gleysoles dominantes, con 23 por ciento, que es la firma de saturación permanente que uno esperaría en todos. Un manglar sobre arena no es una anomalía sino un tipo: la fuente describe una costa con aporte fluvial grande pero también con arrecifes y oleaje, y el Arenosol es lo que queda cuando la fracción fina se va y la gruesa se queda. Para una obra el dato cambia todo, porque una arena salina drena rápido y colapsa al excavar, mientras que un Gleysol aguanta la pared y no deja pasar el agua. Y hay un argumento de carbono que la fuente cuantifica y que vale más que el reparto: estos manglares secuestran carbono entre 10 y 50 veces más rápido que otros ecosistemas terrestres, sobre todo en el lodo, de modo que lo que se pierde al excavar no es la superficie sino el depósito.',
    saberes: [],
    especies: [
      'Mangle rojo (Rhizophora mucronata)',
      'Mangle gris (Avicennia marina)',
      'Mangle blanco (Sonneratia alba)',
      'Mangle de Ceriops (Ceriops tagal)',
      'Mangle de Bruguiera (Bruguiera gymnorrhiza)',
      'Pato malgache (Anas bernieri)',
      'Pigargo malgache (Haliaeetus vociferoides)',
    ],
    aptitud: [
      { uso: 'reserva', delta: 30, razon: 'Mantiene el +30 del bioma porque es el techo del catálogo, y es la ficha que más lo tensiona de las seis, por la combinación de un nivel de protección de 1 sobre 10 -el más bajo del bloque- con un objetivo declarado del 45 por ciento y una pérdida medida del 21 por ciento entre 1990 y 2010. A eso se suma que el polígono mide 5.186 kilómetros cuadrados y la superficie con manglar era de 2.433 en 2005: no se trata de proteger lo que hay sino de decidir qué parte de lo que falta se recupera. Lo que está adentro es irreemplazable en un sentido literal: aves endémicas de Madagascar que dependen de este bosque, el pato malgache que anida en huecos de árbol de manglar, y una población de dugongo genéticamente distinta de las demás del océano Índico occidental.' },
      { uso: 'forestal', delta: -25, razon: 'Mantiene el -25 del bioma. La extracción para leña, carbón y madera está documentada y concentrada en Mahajanga y Toliara, pero la fuente propone algo que esta ficha quiere registrar con precisión porque es la única de las seis donde aparece: restauración ecológica en conjunto con acuicultura, agricultura y forestería, y generación de ingresos a partir del valor del carbono almacenado. Eso no es plantar en el manglar, es financiar el manglar con lo que ya almacena, y el número que lo sostiene -de 10 a 50 veces más rápido que otros ecosistemas terrestres- es de la propia fuente.' },
      { uso: 'huerta', delta: -35, razon: 'Mantiene el -35 del bioma, con un agregado de sustrato que acá es propio: tres de los cuatro puntos devuelven Arenosoles dominantes, y una arena salina es el peor de los dos mundos para una huerta, porque no retiene agua ni nutrientes y sí retiene sal. La conversión que la fuente documenta -arrozales y producción de sal- usa la misma superficie y empieza por el mismo movimiento, que es cortar el flujo de marea.' },
      { uso: 'pasturas', delta: -30, razon: 'Mantiene el -30 del bioma. Sobre Arenosol salino no hay forraje y el pisoteo desestructura una arena que ya es inestable. La presión de pastoreo que la fuente documenta para esta isla viene de las tierras altas y llega acá en forma de sedimento por erosión, no de ganado dentro del manglar.' },
      { uso: 'frutales', delta: -35, razon: 'Mantiene el -35 del bioma. Ninguna de las seis especies de este manglar da fruto aprovechable y ningún frutal tolera sal más anoxia más marea. En el sur, además, el clima ya es limitante por sí solo: Toliara mide 799 milímetros con seis meses secos.' },
    ],
    fuentes: [ONE_EARTH_114, NASA_POWER, SRTM, WRB, SOILGRIDS, RESOLVE],
  },

  // ZA MZ · ECO_ID 116 · bioma 14 · confianza alta
  manglares_africa_austral: {
    id: 'manglares_africa_austral',
    nombre: 'Manglares de África austral',
    emoji: '🌊',
    color: '#45937A',
    resumen: 'Es el manglar más chico de los seis y el más austral de África: 977 kilómetros cuadrados medidos contra 1.000 declarados -2,3 por ciento, la segunda diferencia más grande del bloque, consistente con que un error absoluto pequeño pesa más cuanto menor es la superficie- en 6 parches entre Sudáfrica y el sur de Mozambique. La bioregión es AT7, la misma de África oriental, el objetivo de conservación es del 34 por ciento y el nivel de protección es 7 sobre 10. Lo que explica su existencia es una corriente: la fuente dice que los manglares llegan 20 grados más al sur en la costa este que en la oeste por el efecto de calentamiento de la corriente de Agulhas, de modo que esta ficha describe un ecosistema tropical sostenido por transporte de calor. Los cuatro puntos lo confirman: son los más fríos de los seis manglares, con medias de 21,3 a 23,7 grados contra 25,5 a 27,4 en los otros cinco, y el mes más frío baja a 18,8 grados en East London. La lluvia va de 681 a 891 milímetros, y Durban y Nahoon no tienen ningún mes por debajo de 25 milímetros. Un dato de altura que vale declarar: Nahoon devuelve 109 metros, el punto más alto de los 24 medidos en este bloque, lo que indica que el polígono incluye la ladera del estuario y no sólo la franja de marea.',
    vegetacion: 'Es la única de las seis cuya zonación no es por cota sino por latitud, y eso cambia cómo se lee: en los sitios más australes la única especie es Avicennia marina, acompañada de vegetación de marisma salada; Bruguiera gymnorrhiza aparece recién desde el estuario del Mbashe; Rhizophora mucronata desde el de Mngazana; y en Kosi Bay, el sitio más septentrional de Sudáfrica, se suman Ceriops tagal y Lumnitzera racemosa. Dicho de otro modo, cuanto más al sur, menos especies, hasta quedar una sola. El manglar empieza justo al norte de East London, en la desembocadura del río Nahoon, y el primer bosque bien desarrollado está en el estuario de Mngazana. En los fangos y aguas someras hay además Potamogeton, Ruppia y Zostera, que son plantas acuáticas y no mangles. La fuente escribe «Lumnitzera racemose» y tiene una errata reveladora -«four regional endemic general» por genera- al enumerar los cuatro géneros endémicos regionales; acá va corregido lo evidente.',
    fauna: 'La fauna marina es la más detallada de las seis: hasta 200 especies bentónicas, dominadas por cangrejos -sesármidos y violinistas-, más gasterópodos, cirrípedos y peces como la lisa y el sargo del Cabo, y el sistema de St. Lucia funciona como vivero de camarones peneidos. Entre las aves hay flamenco enano, pelícano blanco y pelícano pardo, gaviota cabecigrís, pato cuchara del Cabo, pato de pico amarillo, avoceta común, jabirú africano, tántalo africano y charrán caspio; el martín pescador de manglar es casi endémico. La especie emblemática es la nutria africana sin garras, y hay también nutria de cuello manchado, civeta africana, gineta, mangosta de agua, cercopiteco verde, gálago de cola gruesa y ardilla roja de matorral, con redunca austral en los bordes. Anidan tortuga boba y laúd en playas cercanas. La protección legal es la más fuerte de las seis y conviene decirlo con el verbo que corresponde: en Sudáfrica las especies de manglar están especialmente protegidas y no pueden retirarse sin evaluación de impacto ambiental. Lo que las amenaza es por eso distinto: destrucción física del hábitat por puertos, marinas e infraestructura turística, más cambios de hidrología, salinidad y sedimento que llegan desde la cuenca de arriba.',
    suelos: 'Tres de los cuatro puntos devuelven Arenosoles dominantes -33 por ciento en Kosi Bay, 30 en el parche 4 y 22 en Durban-, el reparto más consistente de los seis manglares, y el cuarto, East London, devuelve Acrisoles con 15 por ciento seguidos de Faeozems con 12. La arena es coherente con lo que describe la fuente: manglares en desembocaduras de ríos perennes, estuarios y lagunas, a menudo protegidos por grandes barras de arena y dunas, es decir un sistema construido sobre arena costera y no sobre fango deltaico. El punto de East London es el que más se aparta en todo sentido -109 metros de altura, Acrisol dominante, la media más fría con 21,3 grados- y eso no es ruido sino el límite mismo de la ecorregión: es donde el manglar empieza, en el extremo sur de su distribución africana, y donde el polígono necesariamente incluye más ladera que marisma. Lo que la fuente agrega y el reparto no puede mostrar es el riesgo de cota: con el nivel del mar subiendo, un manglar que no puede migrar tierra adentro porque tiene desarrollo costero, cultivos o acantilados rocosos detrás, se pierde; y esta ficha es la que más desarrollo costero tiene atrás.',
    saberes: [],
    especies: [
      'Mangle gris (Avicennia marina)',
      'Mangle rojo (Rhizophora mucronata)',
      'Mangle de Bruguiera (Bruguiera gymnorrhiza)',
      'Mangle de Ceriops (Ceriops tagal)',
      'Nutria africana sin garras (Aonyx capensis)',
      'Martín pescador de manglar (Halcyon senegaloides)',
    ],
    aptitud: [
      { uso: 'reserva', delta: 30, razon: 'Mantiene el +30 del bioma y no lo sube, porque acá la protección legal ya es la más fuerte de las seis y está escrita con el verbo correcto: en Sudáfrica las especies de manglar están especialmente protegidas y no pueden retirarse sin evaluación de impacto ambiental, además de las playas de Tongaland como sitio Ramsar y de iSimangaliso como Patrimonio de la Humanidad. Lo que no resuelve ninguna figura legal es el problema que la fuente plantea y que esta ficha hereda: con el nivel del mar subiendo, el manglar necesita migrar tierra adentro, y detrás tiene desarrollo costero, cultivos o acantilado. Proteger lo que hay no alcanza si no hay a dónde moverse.' },
      { uso: 'forestal', delta: -25, razon: 'Mantiene el -25 del bioma. Hay extracción documentada para carbón, leña, material de construcción y trampas de pesca, pero la escala no es la de África oriental ni hay leñosa invasora como en África central, y además la ley sudafricana ya restringe el retiro de árboles. La propuesta que la fuente hace es de sustitución de material y no de manejo de rodal -nombra bloques de arena como alternativa constructiva-, que es la respuesta correcta a una demanda de madera y pasa por afuera del bosque.' },
      { uso: 'huerta', delta: -35, razon: 'Mantiene el -35 del bioma, con dos agregados propios. El primero es el sustrato: tres de cuatro puntos devuelven Arenosol dominante, hasta el 33 por ciento, y una arena costera salina no retiene ni agua ni nutrientes. El segundo es de cuenca, y es el que no se ve desde el predio: la fuente documenta que los cambios de hidrología, salinidad y sedimentación que afectan a este manglar vienen de la agricultura de aguas arriba y de la mala gestión de cuenca, así que una huerta nueva en el borde suma al mismo mecanismo que ya lo está degradando.' },
      { uso: 'pasturas', delta: -35, razon: 'Endurece el -30 del bioma hasta -35, y es la única de las seis que lo hace, porque es la única donde la fuente documenta pastoreo de ganado como presión real sobre el sistema, en las tierras interiores asociadas al manglar. Cuando una presión está medida en el lugar en vez de ser deducida del tipo de sustrato, el número lo tiene que decir. Se suma el Arenosol dominante, que es el suelo donde el pisoteo desestructura más rápido.' },
      { uso: 'frutales', delta: -35, razon: 'Mantiene el -35 del bioma. En el extremo sur de la ecorregión queda una sola especie de mangle en pie, Avicennia marina, lo que marca hasta dónde llega la tolerancia de un leñoso a esta combinación de sal, anoxia y frío relativo; un frutal está muy lejos de eso. La media de 21,3 grados en East London, además, ya es baja para los frutales tropicales y alta para los templados.' },
    ],
    fuentes: [ONE_EARTH_116, NASA_POWER, SRTM, WRB, SOILGRIDS, RESOLVE],
  },

  // CV · ECO_ID 31 · bioma 2 · confianza alta
  cabo_verde_bosque_seco: {
    id: 'cabo_verde_bosque_seco',
    nombre: 'Bosque seco de Cabo Verde',
    emoji: '🏜️',
    color: '#A1887F',
    resumen: 'Diez islas y cinco islotes en el Atlántico oriental, a unos 500 kilómetros de Senegal, que RESOLVE clasifica como bosque seco tropical y que la física mide como desierto. El polígono da 4.543 kilómetros cuadrados medidos contra 4.573 del propio dataset y 4.570 declarados por la fuente, que cierran dentro del 0,7 por ciento; la misma fuente dice además que la superficie terrestre del archipiélago son 4.030 kilómetros cuadrados repartidos sobre 58.000 de océano, así que el polígono es unos 500 kilómetros cuadrados más grande que la tierra que describe y esta app resuelve la ecorregión por el polígono. Cuatro puntos verificados adentro -Santiago, Santo Antão, Boa Vista y Fogo- miden de 241 a 342 milímetros de lluvia al año, con once o doce meses por debajo de los 60 milímetros y el 72 a 82 por ciento de la lluvia concentrada entre agosto y octubre. El rango publicado que define un bosque seco tropical son 4 a 6 meses secos; acá son doce. Lo que la fuente describe como vegetación original tampoco es bosque: «These islands once supported savanna or steppe vegetation on the lower parts of the islands, with an arid shrubland at higher altitudes». El objetivo de conservación es 11 por ciento y el nivel de protección 3 sobre 10.',
    vegetacion: 'De unas 180 especies de plantas nativas que cuenta la fuente, cerca de la mitad son endémicas, y hay 441 especies más introducidas por la gente: la flora introducida supera a la nativa por más del doble. La vegetación nativa que queda está confinada a barrancos y laderas rocosas en las islas montañosas -Fogo, Santo Antão, Santiago y São Nicolau, que pasan los 2.000 metros, con el volcán Fogo en 2.829- y a parches en las islas bajas y llanas, Maio, Sal y Boa Vista. El punto medido en Fogo dio 1.811 metros y los otros tres entre 32 y 683, que es el contraste de relieve del archipiélago en cuatro números. Casi toda la vegetación nativa es resistente a la sequía, y la fuente aclara que el régimen no es una seca estacional sino una alternancia entre sequías prolongadas y escasez grave de agua: «Some places have an annual rainfall around 1,200 mm, whereas others have basically no rainfall for years at a time». Esa es la clave de lectura de los 241 a 342 milímetros medidos: no son una media representativa de nada, son el promedio de treinta años de una serie que alterna años sin lluvia con años de aguacero.',
    fauna: 'Cuatro de las 171 especies de aves son aves terrestres endémicas, entre ellas el gorrión de Iago y el vencejo de Alexander, presentes en al menos nueve de las diez islas mayores; las otras dos endémicas tienen distribución estrecha y una, la alondra de Raso, está en peligro crítico y vivía sólo en el islote Raso hasta que en 2018 un equipo reintrodujo treinta individuos en Santa Luzia, quinientos años después de la colonización. De quince especies de lagartijas, trece son endémicas. No hay mamíferos endémicos, pero sí cinco murciélagos. Las playas son zona de nidificación de importancia mundial para la tortuga boba. Las amenazas que la fuente nombra, en su orden, son el turismo, el sobrepastoreo del ganado, la sobrepesca, el uso impropio de la tierra con la erosión que produce, y la demanda de leña, «that has resulted in deforestation and desertification»; los mamíferos introducidos -ratas, ovejas, cabras, monos verdes y vacunos- tuvieron efectos devastadores sobre la flora y la fauna nativas, y las sequías se agravaron en los últimos veinte años.',
    suelos: 'La fuente dice que los suelos volcánicos son fértiles y que «most parts of the islands are too arid for agriculture», que es la frase que decide esta ficha: lo que falta no es suelo, es agua. Los cuatro puntos medidos lo confirman por el lado del perfil: Leptosoles con 27 y 28 por ciento de probabilidad en Santiago y en Fogo, Regosoles con 27 en Santo Antão y Arenosoles con 19 en Boa Vista. Las tres clases dicen lo mismo con palabras distintas: Leptosol es suelo somero sobre roca, Regosol es material suelto sin horizontes desarrollados y Arenosol es arena. Ninguna de las tres almacena agua, y en las tres la reserva útil de un perfil es de centímetros y no de metros. A eso se suma que la fuente nombra la erosión extensiva del suelo entre las amenazas principales: en un archipiélago donde el 80 por ciento de la lluvia cae en tres meses sobre laderas volcánicas jóvenes, el agua que no se infiltra no se pierde sola, se lleva el perfil. La combinación -suelo somero, lluvia concentrada, pendiente fuerte- es exactamente el caso en que la cosecha de agua y la contención de suelo dejan de ser una mejora y pasan a ser la condición de que haya algo que regar.',
    saberes: [],
    especies: [
      'Alondra de Raso (Alauda razae)',
      'Pardela de Cabo Verde (Calonectris edwardsii)',
      'Gorrión de Iago (Passer iagoensis)',
      'Vencejo de Alexander (Apus alexandri)',
      'Tortuga boba (Caretta caretta)',
    ],
    aptitud: [
      { uso: 'pasturas', delta: -20, razon: 'Da vuelta el +10 del bioma y es el motivo por el que esta ficha existe. El bioma razona sobre un pulso estacional que favorece el pastoreo con descanso; acá no hay pulso estacional, hay once o doce meses por debajo de 60 milímetros y un repunte de tres meses que concentra el 72 a 82 por ciento del año. La fuente nombra el sobrepastoreo del ganado entre las amenazas principales del archipiélago y atribuye a la demanda de leña una desertificación ya ocurrida, y los herbívoros introducidos -ovejas, cabras y vacunos- figuran entre las causas del colapso de la flora nativa. Con 241 a 342 milímetros sobre Leptosoles y Arenosoles, el error de carga no se paga con menos kilos: se paga con la ladera.' },
      { uso: 'huerta', delta: -25, razon: 'Endurece el -10 del bioma. La frase de la fuente es literal: la mayor parte de las islas es demasiado árida para la agricultura, y eso no lo arregla la fertilidad del suelo volcánico, que la misma fuente llama fértil. Sin agua traída o cosechada no hay huerta ningún mes del año, y la serie no permite planificar con la media: la fuente describe lugares con 1.200 milímetros y lugares sin lluvia durante años seguidos, de modo que un cálculo hecho sobre el promedio de treinta años miente en los dos sentidos. Lo que sí se puede dimensionar acá es el aljibe, y se dimensiona contra el año seco y no contra la media.' },
      { uso: 'reserva', delta: 25, razon: 'El bioma no declara reserva y acá hace falta. Trece de quince lagartijas son endémicas, cuatro aves terrestres también, la alondra de Raso está en peligro crítico y la mitad de las 180 plantas nativas no existe en ningún otro lado, contra 441 especies introducidas que ya son mayoría. El hábitat natural que queda está acorralado en barrancos y laderas rocosas tras quinientos años de pérdida severa, y hay siete áreas protegidas y cuatro sitios Ramsar. No llega al techo del catálogo porque la amenaza principal que la fuente identifica para la fauna -mamíferos introducidos, sobre todo en las colonias de aves marinas y las playas de tortuga- se combate con control de invasoras y vigilancia, no con figura de protección sobre la tierra.' },
      { uso: 'forestal', delta: -15, razon: 'El bioma no declara forestal y acá la fuente obliga a declararlo en negativo. La demanda de madera es una de las amenazas listadas y su resultado está escrito como hecho consumado, deforestación y desertificación. Plantar para cortar en un archipiélago con 241 a 342 milímetros, suelo somero y sequías que se agravaron en los últimos veinte años compite por el agua con todo lo demás; lo que sí tiene sentido acá es el árbol como obra -cortina, sombra, sujeción de ladera- y ese es otro cálculo.' },
      { uso: 'frutales', delta: -25, razon: 'El bioma no declara frutales. Un frutal es un compromiso de riego por años, y acá el agua del año seco es la restricción que manda: la fuente describe sequías prolongadas y escasez grave de agua como régimen, no como excepción. La excepción conocida es la altura: el punto de Fogo dio 1.811 metros y en los cráteres de las islas montañosas hay cultivo bajo niebla, pero eso depende de la captación de la nube y no de la lluvia que mide esta serie, así que no se puede leer desde el mapa. Antes de plantar, acá se mide el agua disponible en el peor año de la serie, no en la media.' },
    ],
    fuentes: [ONE_EARTH_31, MURPHY_LUGO, NASA_POWER, SRTM, SOILGRIDS, WRB, RESOLVE],
  },

  // MG · ECO_ID 32 · bioma 2 · confianza alta
  madagascar_bosque_seco_caducifolio: {
    id: 'madagascar_bosque_seco_caducifolio',
    nombre: 'Bosque seco caducifolio de Madagascar',
    emoji: '🌾',
    color: '#8D6E63',
    resumen: 'Son 152.359 kilómetros cuadrados medidos contra 152.410 que declara la fuente -0,03 por ciento de diferencia, la coincidencia más ajustada de este lote- repartidos en dos bloques: el oeste de Madagascar, con el 91,2 por ciento en un solo parche, y el norte de la isla. Setenta por ciento de las plantas de esta ecorregión no existen en ningún otro lado. Y hay un reparo que conviene saber antes de abrir un proyecto: el bosque seco más fotografiado de Madagascar no está acá. La fuente acota el bloque occidental hasta «Belo-sur-Tsiribihina and Maromandia in the south», y Morondava, Kirindy y la avenida de los baobabs quedan al sur de ese límite; los tres puntos probados ahí devuelven el ECO_ID 100, bosques suculentos de Madagascar, que es bioma 13 y no éste. Es el cuarto sitio emblemático del catálogo que cae fuera de la ecorregión que lleva su fama. Cuatro puntos verificados adentro miden 1.087 a 1.585 milímetros con seis o siete meses por debajo de 60, dentro del rango publicado del bioma; el objetivo de conservación es 18 por ciento y el nivel de protección 2 sobre 10.',
    vegetacion: 'El bosque es esencialmente caducifolio y la mayoría de los árboles pierde la hoja en la seca, de mayo a octubre. La fuente nombra el flamboyán, varias especies de baobab y Pachypodium sobre los suelos calcáreos más secos del oeste; los macizos de tsingy sostienen Dalbergia y Cassia, Ficus y Adansonia madagascariensis, con lianas de Asclepiadaceae y arbustos de leguminosas y rubiáceas en el estrato bajo, y un estrato herbáceo escaso que en algunos bosques se vuelve una alfombra de orquídeas Lissochilus. La diversidad de plantas es menor que en los bosques húmedos del este, pero el endemismo es más alto: la fuente estima que el 70 por ciento de las especies vegetales es exclusivo de esta ecorregión, y entre ellas hay árboles pachicaules de Adansonia, Moringa y Delonix hildebrandtii. Dos de los seis baobabs endémicos de Madagascar están amenazados de extinción. Las mesetas de tsingy son además hábitat de suculentas adaptadas a la sequía, con Pachypodium decaryi, Adenia neohumbertii y varias Euphorbia en Ankarana. Las áreas más cercanas a las tierras altas centrales ya son pastizal secundario.',
    fauna: 'La fosa es el mayor depredador de la isla y recorre estos bosques cazando lémures y jabalíes con garras semirretráctiles. Entre los mamíferos endémicos de la ecorregión están el sifaka de corona dorada, el lémur mangosta, la rata forestal occidental y el lémur ratón pardo dorado. La ecorregión concentra hábitat importante para aves terrestres de Madagascar, varias ligadas a los lagos y ríos: el pato de Bernier, el pigargo malgache, la garza de Humblot y el rascón de Sakalava, algunas de las cuales usan también los bordes del manglar de la costa oeste. Hay varios camaleones endémicos, entre ellos el camaleón hoja de Namoroka y el de Decary, y se describieron hace poco dos lagartos de placas nuevos, Zonosaurus bemaraha en la porción sur y Z. tsingy en la norte. Los ríos y lagos sostienen la tortuga de cuello lateral malgache, y el matorral y los bosques de bambú la tortuga angonoka. La amenaza principal que la fuente identifica es la destrucción y fragmentación por quema intencional para abrir tierra de pastoreo y de cultivo, más los incendios que entran desde el pastizal secundario vecino; se suman la tala selectiva de árboles grandes, la caza de lémures diurnos -que puede afectar la regeneración del bosque, porque son los que dispersan la semilla-, la destrucción de humedales por arrozal y, más recientemente, la exploración petrolera a gran escala, que ocurre también dentro de áreas protegidas.',
    suelos: 'La fuente habla de suelos calcáreos secos en el oeste y de los macizos de piedra caliza de Ankarana, Namoroka y Bemaraha, el relieve de tsingy, más el cono volcánico de la Montaña de Ámbar; la elevación sube despacio desde el nivel del mar en el borde oeste hasta unos 600 metros en el borde este, donde empieza la meseta central. Los cuatro puntos medidos devuelven cuatro clases distintas, que es lo que corresponde a 152.000 kilómetros cuadrados: Fluvisoles con 20 por ciento en Boeny, sobre la costa; Lixisoles con 15 en Melaky; Cambisoles, Lixisoles y Luvisoles empatados en 12 en el Bongolava; y Ferralsoles con 49 por ciento en el extremo norte, la probabilidad más alta del lote africano. La diferencia manda en el diseño: un Lixisol o un Luvisol tiene arcilla acumulada en el subsuelo y saturación de bases alta, así que la fertilidad está y lo que falta es agua en la seca; un Ferralsol del norte está lavado y la fertilidad vive en la biomasa, como en la selva húmeda. Hay dos datos de temperatura que cierran bien y uno que no. La fuente da máximas medias de 30 a 33 grados y mínimas de 8 a 21: el punto del Bongolava mide 8,2 grados de mínima en el mes más frío, que es exactamente el extremo bajo del rango publicado, y las máximas medidas llegan a 39,8 y 41,5 grados en el Bongolava y en Melaky, por encima del techo declarado. El que no cierra es el gradiente de lluvia: la fuente lo describe cayendo de unos 1.500 milímetros en el norte a unos 1.000 en el sur, y los cuatro puntos medidos dan 1.087 en el extremo norte contra 1.568 y 1.585 en el centro-oeste, o sea al revés. Cuatro celdas de 0,5 grados no describen 152.000 kilómetros cuadrados y la discrepancia queda anotada, no resuelta: lo que sí se sigue de ella es que el agua de un predio concreto de esta ecorregión se mide en el predio.',
    saberes: [],
    especies: [
      'Baobab de Madagascar (Adansonia madagascariensis)',
      'Flamboyán de Hildebrandt (Delonix hildebrandtii)',
      'Palo de rosa malgache (Dalbergia spp.)',
      'Fosa (Cryptoprocta ferox)',
      'Sifaka de corona dorada (Propithecus tattersalli)',
      'Tortuga angonoka (Astrochelys yniphora)',
    ],
    aptitud: [
      { uso: 'pasturas', delta: -10, razon: 'Da vuelta el +10 del bioma. No porque el pastoreo sea imposible -lo es y de hecho ocupa buena parte de la ecorregión- sino porque acá es la causa documentada de la pérdida: la amenaza que la fuente pone primero es la quema intencional para abrir tierra de pastoreo, y las áreas más cercanas a las tierras altas centrales ya se convirtieron en pastizal secundario, que a su vez es desde donde el fuego vuelve a entrar al bosque. El mecanismo es un trinquete: cada quema corre el borde un poco más y el pastizal resultante hace más probable la quema siguiente. Un rodeo acá no se dimensiona sólo por carga, se dimensiona por si necesita fuego para existir.' },
      { uso: 'huerta', delta: -5, razon: 'Afloja el -10 del bioma, y sólo en la parte que corresponde. Con 1.087 a 1.585 milímetros concentrados de octubre a abril -el semestre húmedo se lleva del 87 al 93 por ciento- hay cinco o seis meses en que la huerta anda sola, y sobre Lixisoles y Luvisoles con saturación de bases alta la fertilidad no es el problema. Lo que queda del -10 es la otra mitad del año, que son seis o siete meses por debajo de 60 milímetros y con máximas medidas de hasta 41,5 grados: la huerta de la seca depende por completo de reserva de agua, y el cálculo que importa no es el de la lluvia anual sino el del volumen que hay que guardar de abril a noviembre. En el extremo norte, sobre Ferralsoles lavados al 49 por ciento, además hay que reponer fertilidad con materia orgánica y no contar con el perfil.' },
      { uso: 'reserva', delta: 30, razon: 'El bioma no declara reserva y acá va el techo del catálogo. El 70 por ciento de las plantas de esta ecorregión no existe en ningún otro lugar del mundo, dos de los seis baobabs endémicos de Madagascar están amenazados de extinción, y los bloques de bosque primario que quedan son en su mayoría fragmentos de 35 kilómetros cuadrados o menos, lo que significa que cada uno es una muestra distinta y no una repetición. Hay áreas protegidas grandes -Ankarafantsika con 1.350 kilómetros cuadrados, el sitio del Patrimonio Mundial de los tsingy de Bemaraha con 1.520, Namoroka con 221, más Ankarana, Analamerana, Bemarivo y Bora-, y aun así el objetivo de conservación de la fuente es 18 por ciento con un nivel de protección de 2 sobre 10. La fuente agrega una razón de plazo: se prevé que el cambio climático corra y reduzca los rangos de las especies, de modo que el solapamiento entre las áreas protegidas de hoy y el hábitat de mañana va a ser menor, y la prioridad que propone es mantener y restaurar la conectividad entre las áreas que ya existen.' },
      { uso: 'forestal', delta: -15, razon: 'El bioma no declara forestal. La tala selectiva y la extracción de los árboles grandes están entre las amenazas que la fuente nombra, y acá eso tiene un agravante que no está en otros bosques secos: los árboles grandes son los baobabs y los pachicaules, que crecen en siglos y de los que dos especies ya están amenazadas. La caza de lémures diurnos entra en la misma cuenta, porque son los dispersores de semilla y sin ellos el bosque no se repone solo. Plantar para cortar no es lo que este paisaje pide; lo que sí rinde es el árbol en función de sombra, borde y cortafuego, que es justo lo contrario de abrir el bosque.' },
    ],
    fuentes: [ONE_EARTH_32, MURPHY_LUGO, NASA_POWER, SRTM, SOILGRIDS, WRB, RESOLVE],
  },

  // ZM AO · ECO_ID 33 · bioma 2 · confianza alta
  zambeziano_bosque_seco_siempreverde: {
    id: 'zambeziano_bosque_seco_siempreverde',
    nombre: 'Bosque seco siempreverde zambeziano',
    emoji: '🌳',
    color: '#4E7A3E',
    resumen: 'El mayor bosque siempreverde tropical fuera de la franja ecuatorial, y es un bosque siempreverde en un clima con siete meses secos: 31.713 kilómetros cuadrados medidos contra 31.770 declarados, sobre las arenas Kalahari del norte de Barotselandia, en el oeste de Zambia y entrando en Angola. Lo domina el género Cryptosepalum, que acá llaman «mavunda», con un dosel bastante continuo de 15 a 18 metros y un sotobosque discontinuo de arbustos y lianas. Los dos bloques principales están al norte y al sur del río Kabompo, en la cuenca del alto Zambeze. Tres puntos verificados adentro miden 889 a 1.034 milímetros, siete meses por debajo de 60 y -el dato que define el lugar- cero milímetros en junio y julio en los tres, con el 95 al 98 por ciento de la lluvia en el semestre de octubre a abril. Las tres alturas medidas, 1.135, 1.151 y 1.156 metros, caen dentro de los 1.100 a 1.200 que publica la fuente. El objetivo de conservación es 22 por ciento y el nivel de protección 9 sobre 10, el más alto del lote.',
    vegetacion: 'La fuente es explícita en que esta ecorregión no se distingue por su flora sino por su estructura: no tiene plantas endémicas y comparte casi toda la fauna con el bosque de Brachystegia que la rodea. Lo que la hace única es que un bosque siempreverde de dosel cerrado exista con cinco meses de lluvia prácticamente nula, y eso lo sostiene el sustrato: arena Kalahari profunda, donde la raíz alcanza agua que la superficie ya no tiene. La fuente nombra los cuatro factores que deciden la composición -profundidad del suelo, almacenamiento de humedad, presencia de calcio y presencia de hardpans- y con eso describe un mosaico fino: al oeste la ecorregión limita con pastizal dominado por Loudetia simplex, donde el anegamiento estacional impide el crecimiento del árbol; al suroeste con la llanura de inundación de Barotse; y al norte, este y oeste pasa gradualmente a miombo. El Cryptosepalum es «highly intolerant» al fuego según la fuente, que lo pone entre las amenazas, y esa es la restricción de manejo más dura del lugar: el fuego es la herramienta habitual del pastoreo en todo el Zambeze y acá mata el bosque que define la ecorregión.',
    fauna: 'La riqueza de vertebrados es baja y ninguno de los mamíferos conocidos es endémico del hábitat; el único casi endémico es el ratón rayado de Rosevear, conocido de dos localidades, en el distrito de Zambezi y en Solwezi. El bosque da refugio a mamíferos grandes -el duiker de lomo amarillo, el duiker azul, el potamoquero rojo y el gran kudú- y cobertura al elefante y al búfalo que vienen de la zona de Kabompo y Mwinilunga. La avifauna sí es relativamente rica: quince especies son representativas de estos bosques, entre ellas el cuco colilargo oliva, el turaco de Ross, el barbudito culigualdo y el bulbul de Cabanis. Hay un detalle que la fuente usa para leer la historia del paisaje: varias aves conviven con especies muy emparentadas -el batis de pecho manchado junto al de Boulton, más el carpintero colidorado- y eso sugiere que los fragmentos de bosque de Cryptosepalum estuvieron aislados durante climas más secos y se volvieron a juntar hace relativamente poco. El parque nacional de West Lunga cae dentro de la ecorregión, rodeado al este, norte y oeste por áreas de manejo cinegético que protegen a los mamíferos grandes con restricciones de caza y de paso mantienen el hábitat; hay reservas forestales en Ndembo, Lukwakwa, Dongwe y Nabowa. La porción angoleña no tiene ninguna área protegida.',
    suelos: 'Arena Kalahari, y los tres puntos medidos la muestran con la mezcla que corresponde: Ferralsoles con 36 y 28 por ciento de probabilidad en Kabompo y en el oeste del Zambeze, Acrisoles con 18 en Kaoma, y Arenosoles presentes en los tres con 16 a 18 por ciento. Ferralsol y Acrisol son los dos suelos tropicales muy lavados, con la diferencia de que el Acrisol conserva una acumulación de arcilla en el subsuelo y saturación de bases baja; sobre arena, los dos significan lo mismo para quien va a plantar: la fertilidad química es escasa y la reserva de agua de los primeros centímetros es mínima. La propia fuente pone el calcio y los hardpans entre los cuatro factores que deciden qué crece dónde, lo que confirma que la variación de este paisaje es edáfica y no climática. Y hay una discrepancia de temperatura que no se puede pasar por alto, porque decide si acá hiela: la fuente publica mínimas de 7 a 8 grados y los tres puntos miden mínimas absolutas del mes más frío de 1,5, 3,5 y 3,7 grados, entre cuatro y seis grados por debajo. A 1.150 metros, en noches despejadas de la seca fresca de mayo a julio y sobre arena -que pierde calor rápido y no tiene inercia térmica-, la helada de radiación es posible, y esta app no puede afirmar que no la hay. Las tres estaciones que distingue la fuente ordenan el año de manera útil para el diseño: seca caliente de agosto a octubre, húmeda caliente de noviembre a abril, seca fresca de mayo a julio; la medición coincide, con el máximo térmico en octubre, 27,4 a 27,7 grados, justo antes de que empiece a llover.',
    saberes: [],
    especies: [
      'Mavunda (Cryptosepalum exfoliatum)',
      'Duiker de lomo amarillo (Cephalophus silvicultor)',
      'Duiker azul (Philantomba monticola)',
      'Gran kudú (Tragelaphus strepsiceros)',
      'Potamoquero rojo (Potamochoerus porcus)',
      'Turaco de Ross (Tauraco rossae)',
    ],
    aptitud: [
      { uso: 'pasturas', delta: -15, razon: 'Da vuelta el +10 del bioma por dos razones que se suman. La primera es que acá no hay de qué: el sotobosque que describe la fuente es «a discontinuous shrub layer comprising a tangle of shrubs and lianas», arbustos y lianas, y el pastizal está afuera de la ecorregión, al oeste, donde el anegamiento estacional impide el árbol. La segunda es la que importa: el fuego, que en todo el Zambeze es la herramienta con la que se renueva la pastura, mata este bosque. La fuente llama al Cryptosepalum «highly intolerant» al fuego y lo pone entre las amenazas principales junto con los incendios grandes. Son cinco meses de lluvia casi nula sobre un dosel siempreverde de 15 a 18 metros que no rebrota: una quema de manejo acá no es un manejo, es una conversión.' },
      { uso: 'huerta', delta: -20, razon: 'Endurece el -10 del bioma, y el motivo está en el suelo más que en el clima. Son arenas Kalahari con Ferralsoles y Acrisoles muy lavados y Arenosoles presentes en los tres puntos: la capacidad de retención de agua de los primeros centímetros es mínima, de modo que una lluvia de 220 milímetros en enero no queda en la zona radicular de una hortaliza, se va hacia abajo. Y por abajo hay un bosque que vive justamente de esa agua profunda, con lo cual la competencia no es con el clima sino con la raíz del vecino. Sumale junio y julio con cero milímetros medidos en los tres puntos: la huerta de la seca depende por completo de agua guardada, y guardarla en arena pide impermeabilizar, no excavar y esperar.' },
      { uso: 'reserva', delta: 30, razon: 'El bioma no declara reserva y acá va el techo del catálogo, por un motivo que no es el endemismo: la fuente dice que esta ecorregión no tiene plantas endémicas y que casi toda su fauna la comparte con el miombo vecino. Lo irremplazable es la estructura. Es el mayor bosque siempreverde tropical fuera de la zona ecuatorial, una formación que existe por una combinación precisa de arena profunda, lluvia de 800 a 1.200 milímetros y ausencia de fuego, y que no se puede replantar porque la especie que la define no tolera que se queme. Buena parte del hábitat sigue en estado natural y poco disturbado, que es la otra mitad del argumento: proteger lo que está entero cuesta menos que restaurar lo perdido. El objetivo de conservación es 22 por ciento, el nivel de protección 9 sobre 10 -el más alto de este lote- y la porción angoleña no tiene ni un área protegida.' },
      { uso: 'forestal', delta: -20, razon: 'El bioma no declara forestal. La fuente registra que las partes del sur del bosque se usan para leña y madera desde la llanura de Barotse, que está casi sin árboles, y aclara que el impacto parece limitado a unos pocos bordes; el problema no es la escala actual sino el mecanismo. Cryptosepalum no tolera el fuego y la fuente no describe rebrote: un dosel cerrado de 15 a 18 metros sobre arena, abierto en claros, es un dosel que deja entrar el pasto, y donde entra el pasto entra el fuego. Lo que este paisaje puede dar es leña de manejo muy cuidado en el borde, no producción, y la diferencia entre las dos cosas se mide en si el dosel vuelve a cerrar.' },
      { uso: 'frutales', delta: -15, razon: 'El bioma no declara frutales, y acá el número lo decide un dato que la fuente no publica. Ella da mínimas de 7 a 8 grados; los tres puntos medidos dan mínimas absolutas del mes más frío de 1,5, 3,5 y 3,7. A 1.150 metros, sobre arena y en las noches despejadas de la seca fresca, la helada de radiación es posible, y un frutal subtropical elegido sobre la premisa de que acá no hiela es un error que se cobra recién el invierno en que hiela. No se afirma que hiele: se afirma que la fuente no alcanza para descartarlo y que antes de plantar hay que medir en el sitio, en la hondonada y no en la loma.' },
    ],
    fuentes: [ONE_EARTH_33, MURPHY_LUGO, NASA_POWER, SRTM, SOILGRIDS, WRB, RESOLVE],
  },
};

/**
 * Fichas regionales de Indomalaya: 104 fichas para 105 ECO_ID.
 *
 * El alcance y el porqué del recorte están en `ecorregionesIndomalaya.ts`. Acá
 * va lo que hay que saber para tocar los números.
 *
 * ## Treinta y dos salieron de una regla; las tres del Decán, no
 *
 * Las 32 primeras son todas de bioma 1 —tropical húmedo— y salieron de la regla
 * que se explica abajo. Las tres del Decán —`decan_central_hardwickia`
 * (ECO_ID 290), agregada el 23/10/2026, y `decan_norte_sal` (297) y
 * `decan_sur_elefantes` (298), el 04/11/2026— son **de bioma 2**, el bosque
 * tropical seco, y por eso no salen de esa regla ni podrían: la regla escala el
 * −25 de huerta del bioma húmedo, y el bioma seco pone −10 de huerta y +10 de
 * pasturas por motivos que no tienen nada que ver con la lixiviación.
 *
 * Esas tres rompen a propósito cuatro invariantes que valen para las otras 32,
 * y están declaradas como excepción en
 * `tests/unit/contexto/aptitudIndomalaya.test.ts`: tocan usos que no son
 * huerta, proponen números **positivos**, sus razones no dicen «regla de
 * acequia» porque no vienen de ninguna regla nuestra, y no traen reparto de
 * HWSD ni de SoilGrids —no se extrajo para esos polígonos y no se inventó—. Lo
 * que las sostiene es otra cosa, y distinta en cada una: en el Decán central,
 * escurrimiento y pérdida de suelo medidos durante décadas en microcuencas del
 * ICRISAT que están adentro de la ecorregión; en el norte, índices de
 * pedogénesis medidos en catenas de Sambalpur, el distrito de una de sus cuatro
 * áreas protegidas; en el sur, el corredor de elefantes y las acciones
 * prioritarias publicadas, que están dirigidas a la tierra privada. Sus tests
 * propios viven en `aptitudDecan.test.ts`.
 *
 * Las tres sin `cultivos`, y es una decisión: las dos fuentes de cultivos que
 * trajo la entrega para el norte y el sur —el proyecto FOLUR de Odisha y el
 * plan distrital de Tiruchirappalli— no abren desde esta máquina, y no se cita
 * lo que no se pudo leer. Sin esa lista, la ficha cae al catálogo por clase
 * Köppen, que es más grueso y sí tiene fuente. El Decán central sí los trae,
 * con el MPKV al lado.
 *
 * ## Y las tres del 05/11/2026 son de tres biomas distintos
 *
 * `manglares_sundarbans` (ECO_ID 323), `bosques_secos_irrawaddy` (294) y
 * `matorral_espinoso_decan` (315) entraron porque cada una tenía una práctica
 * fechada del territorio ya verificada que no se podía montar sin ficha. Son
 * **bioma 14, bioma 2 y bioma 13**, y las dos puntas son biomas nuevos para este
 * bloque. Igual que las tres del Decán, están declaradas como excepción en
 * `tests/unit/contexto/aptitudIndomalaya.test.ts`: no salen de la regla del −25
 * y no traen reparto de HWSD ni de SoilGrids.
 *
 * Las tres **confirman** todos los deltas que heredan en vez de corregirlos, y
 * eso no es una abstención: confirmar convierte un delta heredado en un delta
 * respaldado, y en los tres casos lo que cambia es *la variable que hay que
 * mirar en el predio*, que es lo que el usuario necesita. En el manglar, si la
 * parcela está detrás de un terraplén. En Myanmar, si está adentro de un área de
 * riego. En el matorral espinoso, si cae en el área de mando de un phad.
 *
 * Tres advertencias sobre lo que estas fichas no dicen, que importan porque la
 * entrega sí lo decía:
 *
 * 1. **El informe del Banco Mundial sobre el Sundarbans se cita por su
 *    documento real.** La entrega lo citaba por un PDF alojado en
 *    `sundarbanaffairswb.in`, que devuelve **200 con la página de error** del
 *    propio departamento. Las cifras eran correctas; la URL no servía el
 *    documento. Es el mismo 200 engañoso que el encargo ya había encontrado en
 *    EUDASM, y confirma que la forma de verificar es leer el contenido.
 * 2. **El «nivel de protección» de One Earth no es el porcentaje protegido.** Es
 *    el porcentaje de la meta de la Red de Seguridad Global en una escala de 0 a
 *    10, y la propia página lo aclara arriba de la tabla. El 294 tiene nivel 1 y
 *    la entrega lo leyó como «menos del 1 % está protegido». Para el 315, en
 *    cambio, el 1 % sí está escrito en el texto de la página: son dos cosas
 *    distintas que se parecen.
 * 3. **El matorral espinoso entra con seis especies y no con siete.** Las siete
 *    con binomial que traía la entrega salen de `era-india.org`, que contesta con
 *    una verificación anti-bot, así que no se citan; las seis que quedan son las
 *    que nombran One Earth y la clasificación de formaciones leñosas de la FAO.
 *    De esa última sale algo que la entrega no tenía: las dos series que le
 *    corresponden al polígono —Albizia amara en el sur de la India, Acacia
 *    catechu y Acacia arabica en la llanura del Decán— y la advertencia de que
 *    parte de estos matorrales son series de reemplazo de las series más
 *    húmedas, o sea que encontrar matorral no prueba que el sitio no dé más.
 *
 * ## Y las 18 del 14/12/2026 no corrigen ningún número: son cobertura
 *
 * El bloque de Indochina continental —18 ecorregiones, de las montañas Cardamom
 * al delta del Irrawaddy— entró por un motivo distinto de todos los anteriores:
 * **no corrige un número, cubre un vacío**. Indomalaya tenía 44 de 106
 * ecorregiones con ficha y el resto caía al texto del bioma global, que a escala
 * de bioma no puede decir que el Kontum es granito y Dac Lac basalto.
 *
 * Por eso **ninguna de las 18 propone modificador de aptitud**, y eso también es
 * una decisión y no un olvido: la regla del −25 necesita la fracción de suelo
 * con limitante severa adentro del polígono, y para estos 18 polígonos no se
 * extrajo ni HWSD v2 ni SoilGrids. Proponer un delta sin esa fracción sería
 * inventarla. Cada ficha lo dice en su propio campo `suelos`, con lo que la
 * fuente sí afirma del sustrato —karst calizo, arenisca mesozoica, basalto
 * meteorizado, arena roja sobre granito, aluvión de delta— y con dónde hay que
 * ir a mirar en el predio. Están declaradas en `DE_COBERTURA`, en
 * `tests/unit/contexto/aptitudIndomalaya.test.ts`, que es una tercera categoría
 * al lado de las dos que ya había: ni salieron de la regla ni la rompieron a
 * propósito, no entraron por ella.
 *
 * La candidata más clara a corregirse el día que se extraiga el reparto es
 * `annamitas_sur_montano` (272): la ficha de WWF dice de los basaltos
 * meteorizados de Dac Lac, Pleiku y los Bolovens que producen suelos muy
 * fértiles con buen potencial agrícola, que es exactamente lo contrario de lo
 * que el bioma húmedo afirma para penalizar la huerta. Pero el mismo polígono
 * tiene el macizo granítico del Kontum, donde el bioma tiene razón, y sin saber
 * cuánto pesa cada mitad el número no se mueve.
 *
 * Las dos de manglar —319 Indochina y 321 costa de Myanmar— van además sin
 * `cultivos` por el motivo `no_corresponde` que comparten los otros ocho
 * manglares del catálogo, y las otras 16 con `sin_curar`: la cobertura escribió
 * la descripción del territorio, no la estadística de superficie sembrada. Ver
 * `lib/sinCultivos.ts`, que es el inventario de ese pendiente.
 *
 * ## Y las 44 del 15/12/2026 cierran el reino, con la misma regla
 *
 * Con éstas, las 105 ECO_ID de Indomalaya tienen ficha —la 106, el 320, es de
 * Medio Oriente y vive en otro archivo—. Son el Himalaya entero, el Decán que
 * faltaba, el noroeste seco de la India y Pakistán, Taiwán, el sur de China, la
 * península malaya, Borneo de tierra firme y las islas chicas. Valen las mismas
 * dos decisiones que para las 18 de Indochina: **ninguna propone modificador**,
 * porque tampoco acá se extrajo el reparto de suelo del polígono, y todas están
 * en `DE_COBERTURA`. Lo que cambia es la amplitud de biomas: entran el 3 y el 4,
 * el 5, el 7, el 9 y el 10, que en Indomalaya no tenían ninguna ficha.
 *
 * Tres cosas para quien vuelva a tocarlas:
 *
 * 1. **El kerangas (281) es la única donde la fuente afirma que el suelo es
 *    peor que el del bioma**: arena blanca de pH menor a 4, sin arcilla, cuya
 *    capa de turba se pierde con el desmonte. Es la candidata a un modificador
 *    negativo el día que se mida la fracción.
 * 2. **El dato de lluvia del desierto del valle del Indo (317) no se usa.** La
 *    página de WWF da 640 a 760 mm, que no cuadra con un desierto ni con su
 *    propia descripción, y la ficha lo dice en vez de copiarlo.
 * 3. **El 322, manglar de la plataforma de la Sonda, no tiene página de WWF**
 *    que se haya podido encontrar; su fuente es One Earth. Y el 316, el manglar
 *    del Godavari y el Krishna, RESOLVE lo clasifica bioma 13 y no 14.
 *
 * Cuatro de las 44 van sin `cultivos` por `no_corresponde`: los dos manglares,
 * el Rann de Kutch, que es barro salino que se inunda, y las islas de coral del
 * mar de China Meridional, que según la fuente no tienen suelo. Las otras 40,
 * con `sin_curar`. Ver `lib/sinCultivos.ts`. El mismo día una de las 16 de
 * Indochina salió de ese pendiente: `indochina_sureste_siempreverde_seco` (299)
 * tiene lista, sacada del anuario de una sola provincia, y la ficha dice cuál.
 *
 * ## La regla que produjo los otros modificadores es nuestra, no de HWSD
 *
 * Cada `aptitud` de huerta sale de escalar el −25 del bioma global por la
 * fracción de suelo con limitante severa dentro del polígono:
 *
 *     valor = −25 × fracción con limitante severa, redondeado a 5
 *
 * La fracción se lee de HWSD v2 y se contrasta con SoilGrids WRB. En las
 * ecorregiones volcánicas y de los Ghats esa fracción son los suelos lixiviados
 * y ácidos (Acrisols, Ferralsols, Alisols, Plinthosols, Podzols, Umbrisols
 * ácricos); en las aluviales se le suman los tiónicos —sulfatados ácidos—, los
 * salinos o sódicos y la turba de PEATMAP. Si las dos bases quedan a más de 5
 * puntos y ninguna tercera fuente que nombre el suelo desempata, la ficha **no
 * propone modificador** y hereda el del bioma: nueve de las 32 están así, y es
 * una decisión, no un olvido.
 *
 * Dos cosas de esa regla, que es lo que exige `motor-de-calculo`:
 *
 * 1. **El delta es una decisión de acequia.** HWSD y SoilGrids son la fuente de
 *    las *fracciones de suelo*; el −25 de referencia y el multiplicador salen de
 *    este proyecto. Por eso las razones dicen «regla de acequia» y no atribuyen
 *    el número a las bases de suelo.
 * 2. **No puede dar un valor positivo, por construcción.** El techo es 0. La
 *    hipótesis con la que arrancó el lote —que el andisol de Java merece un
 *    bono— nunca podía confirmarse con esta regla, y eso hay que tenerlo
 *    presente si algún día se revisa: la abstención de dar positivo se
 *    justifica en pendiente y retención de fósforo (más del 90 % en los
 *    perfiles de Lembang), no en ausencia de evidencia.
 *
 * ## Cómo compone con el bioma global
 *
 * `componerAptitud` en `lib/contexto.ts` hace que el delta regional **reemplace**
 * al global para ese uso y herede el resto. Por eso un `delta: 0` con razón es
 * una cancelación explícita —las dos llanuras gangéticas la usan— y por eso
 * omitir el modificador no es neutro: deja vivo el del bioma.
 *
 * Ahí está el único cambio de fondo sobre lo entregado: la ficha de la zona seca
 * de Sri Lanka propone `huerta: 0` sin conocer el valor de su bioma, que es
 * `resolve_bosque_tropical_seco` con −10 **por falta de agua**, justo lo que la
 * ficha misma dice que es el límite. Montar el 0 habría borrado una advertencia
 * hídrica con un argumento de fertilidad, así que esa ficha no lleva
 * modificador. Ver el README del relevamiento.
 *
 * ## Lo demás
 *
 * `saberes` va vacío en las 33, como en todo el catálogo regional: sin geometría
 * con procedencia, licencia y acuerdo, `lib/saberes.ts` no activa nada. Que un
 * predio caiga en Java no autoriza a atribuirle el subak balinés ni el manejo de
 * los pastizales de Benguet.
 *
 * `chao_phraya_deciduo` es la única ficha del catálogo con `especies: []`. No es
 * un olvido: la ficha de WWF de IM0108 no nombra ninguna planta con nombre
 * científico, y las dos vistas ya esconden la sección cuando está vacía. Poner
 * una especie deducida de las ecorregiones vecinas sería inventar.
 *
 * ESCRITO A MANO desde `_research/ecosistemas-saberes-indomalaya/` (26/09/2026).
 */

import type { BiomaFicha } from './biomaTipos';

/** Cartografías y referencias compartidas por casi todas las fichas. */
const RESOLVE = { label: 'Dinerstein et al. 2017 — RESOLVE Ecoregions 2017 (polígonos)', url: 'https://storage.googleapis.com/teow2016/Ecoregions2017.zip' };
const HWSD = { label: 'FAO/IIASA — Harmonized World Soil Database v2.0 (2023), clases WRB ponderadas por SHARE dentro del polígono', url: 'https://www.fao.org/soils-portal/data-hub/soil-maps-and-databases/harmonized-world-soil-database-v20/en/' };
const SOILGRIDS = { label: 'ISRIC — SoilGrids WRB MostProbable (~250 m), muestreado dentro del polígono', url: 'https://files.isric.org/soilgrids/latest/data/wrb/' };
const HENGL = { label: 'Hengl et al. 2017 — SoilGrids250m, PLoS ONE, doi:10.1371/journal.pone.0169748 (precisión y sesgos del mapa WRB)', url: 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0169748' };
const WRB = { label: 'IUSS Working Group WRB 2022 — World Reference Base for Soil Resources, 4.ª ed.', url: 'https://files.isric.org/public/documents/WRB_fourth_edition_2022-12-18.pdf' };
const FAO_SUELOS = { label: 'FAO 2001 — Lecture notes on the major soils of the world (Nitisols y Acrisols)', url: 'https://www.fao.org/docrep/003/y1899e/y1899e08a.htm' };
const PEATMAP = { label: 'Xu, Morris, Liu y Holden 2018 — PEATMAP, Catena, doi:10.1016/j.catena.2017.09.010 (datos doi:10.5518/252)', url: 'https://archive.researchdata.leeds.ac.uk/251/' };
const HOOIJER = { label: 'Hooijer et al. 2012 — Subsidence and carbon loss in drained tropical peatlands, Biogeosciences 9:1053', url: 'https://bg.copernicus.org/articles/9/1053/2012/' };
const RONDA = { label: 'Ronda 2005 — Soil, water and climatic resources of the Philippines, JIRCAS Int. Symp. Series 13:41-52', url: 'https://www.jircas.go.jp/sites/default/files/publication/intlsymp/intlsymp-13_41-52.pdf' };
const SUKARMAN = { label: 'Sukarman, Dariah y Suratman 2020 — Tanah vulkanik di lahan kering berlereng, J. Penelitian dan Pengembangan Pertanian 39(1):21-34', url: 'https://www.academia.edu/105632055/TANAH_VULKANIK_DI_LAHAN_KERING_BERLERENG_DAN_POTENSINYA_UNTUK_PERTANIAN_DI_INDONESIA_Volcanic_Soils_in_Sloping_Dry_Land_and_Its_Potential_for_Agriculture_in_Indonesia' };
const SUPRAYOGO = { label: 'Suprayogo et al. 2020 — Infiltration-friendly land uses, cuenca del Rejoso, Java oriental, HESSD doi:10.5194/hess-2020-2', url: 'https://hess.copernicus.org/preprints/hess-2020-2/' };
const WIDDOWSON = { label: 'Widdowson y Cox 1996 — Uplift and erosional history of the Deccan Traps: evidence from laterites, EPSL 137:57-69', url: 'https://www.sciencedirect.com/science/article/abs/pii/0012821X9500211T' };
const INDRARATNE = { label: 'Indraratne 2020 — Soil mineralogy of Sri Lanka, en Mapa (ed.) The Soils of Sri Lanka, Springer doi:10.1007/978-3-030-44144-9_4', url: 'https://link.springer.com/chapter/10.1007/978-3-030-44144-9_4' };
const CHAKRABORTY = { label: 'Chakraborty, Mukherjee y Ahmed 2015 — A review of groundwater arsenic in the Bengal Basin, Current Pollution Reports 1:220-247', url: 'https://link.springer.com/article/10.1007/s40726-015-0022-0' };
const POWO_PIMIENTA = { label: 'Kew POWO — Piper nigrum, área nativa', url: 'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:682369-1' };
const POWO_CARDAMOMO = { label: 'Kew POWO — Elettaria cardamomum, área nativa', url: 'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:796556-1/general-information' };

// ─── Sólo las usa la ficha del Decán central (290) ───────────────────────────

const ONE_EARTH_290 = { label: 'One Earth — ecorregión 290 «Central Deccan Plateau Dry Deciduous Forests»', url: 'https://www.oneearth.org/ecoregions/central-deccan-plateau-dry-deciduous-forests/' };
const FAO_VERTISOLES = { label: 'FAO — Developing, testing and transferring improved Vertisol technology: the Indian experience', url: 'https://www.fao.org/4/x5493e/x5493e03.htm' };
const FAO_FORMACIONES = { label: 'FAO — Diversity of woody-vegetation formations (las series de bosque seco de la India)', url: 'https://www.fao.org/4/w4442E/w4442e05.htm' };

/** Aviso de alcance, porque de estos dos se leyó **el resumen y no el trabajo**.
 *  Los dos son de Elsevier y están detrás de pago; la copia de acceso abierto de
 *  Pathak en el repositorio del ICRISAT devuelve 403 incluso desde un navegador
 *  real. Todos los números que esta ficha les atribuye —los coeficientes de
 *  escorrentía, la reducción por camellón— están textualmente en el resumen
 *  publicado, y ninguno sale del cuerpo del trabajo. Si alguien consigue los PDF,
 *  lo que falta es el reparto del suelo perdido en toneladas por hectárea. */
const PATHAK = { label: 'Pathak, Sudi, Wani y Sahrawat 2013 — Hydrological behavior of Alfisols and Vertisols in the semi-arid zone, Agricultural Water Management 118:12-21, doi:10.1016/j.agwat.2012.11.012 (leído el resumen)', url: 'https://doi.org/10.1016/j.agwat.2012.11.012' };
const GARG = { label: 'Garg et al. 2021 — Impact of raised beds on surface runoff and soil loss in Alfisols and Vertisols, Catena 211:105972, doi:10.1016/j.catena.2021.105972 (leído el resumen)', url: 'https://doi.org/10.1016/j.catena.2021.105972' };

/** Universidad agraria de Maharashtra, citada **sólo** por el repertorio de
 *  cultivos del Decán semiárido. Su jurisdicción son los diez distritos de
 *  Maharashtra occidental —Nashik, Ahmednagar, Pune, Solapur, Satara, Sangli y
 *  demás—, que están a sotavento de los Ghats y caen en la ecorregión vecina de
 *  matorral espinoso (IM1301), no en ésta. La entrega de GPT la usó como fuente
 *  de los cultivos sin notar eso. La lista sobrevive porque el documento de la
 *  FAO cubre la zona que sí corresponde, de Hyderabad a Gwalior y Maharashtra y
 *  el norte de Karnataka, y nombra los mismos cultivos. */
const ICAR_KONDAGAON = { label: 'ICAR-CRIDA 2014 — Plan de contingencia agrícola del distrito de Kondagaon, Chhattisgarh (meseta de Bastar): suelos mayores, riego y superficie por cultivo, estadística agrícola 2013', url: 'https://icar-crida.res.in/CP/Chattisgarh/CHH24-Kondagaon-30.08.2014.pdf' };
const ICAR_SUNDARGARH = { label: 'ICAR-CRIDA 2011 — Plan de contingencia agrícola del distrito de Sundargarh, Odisha: suelos mayores y superficie por cultivo, estadística 2009-10', url: 'https://www.icar-crida.res.in/CP/Orissa/OUAT,%20Bhubaneswar/Orissa%209-%20Sundargarh%2031.05.2011.pdf' };
const ICAR_CHAMARAJANAGAR = { label: 'ICAR-CRIDA 2011 — Plan de contingencia agrícola del distrito de Chamarajanagar, Karnataka (Bandipur y BRT): suelos, agua subterránea y superficie por cultivo, estadística 2008-09', url: 'https://icar-crida.res.in/CP/Karnataka/GKVK,%20Bangalore/KAR18-CHAMARAJANAGAR%2031.03.2011.pdf' };
const MPKV = { label: 'Mahatma Phule Krishi Vidyapeeth — zonas agroclimáticas y cultivos de Maharashtra occidental', url: 'https://mpkv.ac.in/Home/MpkvAtaGlance' };
const ONE_EARTH_297 = { label: 'One Earth — ecorregión 297 «North Deccan Dry Deciduous Forests»', url: 'https://www.oneearth.org/ecoregions/north-deccan-dry-deciduous-forests/' };
const ONE_EARTH_298 = { label: 'One Earth — ecorregión 298 «South Deccan Plateau Dry Deciduous Forests»', url: 'https://www.oneearth.org/ecoregions/south-deccan-plateau-dry-deciduous-forests/' };

// ─── Las tres del 05/11/2026: manglar de Sundarbans, Irrawaddy y matorral del Decán ──

const ONE_EARTH_323 = { label: 'One Earth — ecorregión 323 «Sundarbans Mangroves»', url: 'https://www.oneearth.org/ecoregions/sundarbans-mangroves/' };
const ONE_EARTH_294 = { label: 'One Earth — ecorregión 294 «Irrawaddy Dry Forests»', url: 'https://www.oneearth.org/ecoregions/irrawaddy-dry-forests/' };
const ONE_EARTH_280 = { label: 'One Earth — ecorregión 280 «Sumatran Peat Swamp Forests»', url: 'https://www.oneearth.org/ecoregions/sumatran-peat-swamp-forests/' };
const ONE_EARTH_286 = { label: 'One Earth — ecorregión 286 «Tonle Sap-Mekong Peat Swamp Forests»', url: 'https://www.oneearth.org/ecoregions/tonle-sap-mekong-peat-swamp-forests/' };
const IMANUDIN = { label: 'Imanudin et al. 2024 — Variability of hydro-physical properties in drained peat soil (Perigi, Ogan Komering Ilir, Sumatra del Sur): napa a 45-47 cm en agosto-septiembre, pasado el límite crítico de 40 cm del reglamento indonesio PP 57/2016', url: 'https://repository.unsri.ac.id/161155/' };
const CAHYA = { label: 'Cahya, Suwignyo et al. 2022 — Increasing rice productivity in degraded peatlands, BIOVALENTIA 8(1):69: el sonor tradicional promedia 1-2 t/ha y el ensayo de Jajar Legowo llegó a 3,7', url: 'https://www.cifor-icraf.org/publications/pdf_files/articles/ABaral2206.pdf' };
const KEW_MELALEUCA = { label: 'Plants of the World Online (Kew) — Melaleuca cajuputi Maton & Sm. ex R.Powell, nativa de Camboya y Vietnam', url: 'https://powo.science.kew.org/taxon/115161-3' };
const TONLE_SAP_ARROZ = { label: 'Rice production in Tonle Sap floodplains in response to anthropogenic changes (Univ. of Washington): el arroz de recesión se siembra tras la bajante', url: 'https://digital.lib.washington.edu/bitstreams/bd67d9e6-9d59-485d-959b-93a2718c389f/download' };
const ONE_EARTH_315 = { label: 'One Earth — ecorregión 315 «Deccan Thorn Scrub Forests»', url: 'https://www.oneearth.org/ecoregions/deccan-thorn-scrub-forests/' };

// ─── Las dos turberas del 12/11/2026: Borneo (221) y la península malaya (264) ──

const ONE_EARTH_221 = { label: 'One Earth — ecorregión 221 «Borneo Peat Swamp Forests»', url: 'https://www.oneearth.org/ecoregions/borneo-peat-swamp-forests/' };
const ONE_EARTH_264 = { label: 'One Earth — ecorregión 264 «Peninsular Malaysian Peat Swamp Forests»', url: 'https://www.oneearth.org/ecoregions/peninsular-malaysian-peat-swamp-forests/' };
const ONE_EARTH_251 = { label: 'One Earth — ecorregión 251 «Nansei Islands Subtropical Evergreen Forests»', url: 'https://www.oneearth.org/ecoregions/nansei-islands-subtropical-evergreen-forests' };
const ONE_EARTH_322 = { label: 'One Earth — ecorregión 322 «Sunda Shelf Mangroves»', url: 'https://oneearth.org/ecoregions/sunda-shelf-mangroves' };

/** El espesor de la turba del Kapuas, medido en los dos extremos del gradiente
 *  y los dos adentro del polígono 221: la cúpula al sur de Putussibau y el
 *  delta en Rasau Jaya. Acceso abierto CC BY. De acá salen los 18 m barrenados,
 *  la media modelada de 5,16 ± 2,66 m sobre 3.833 km², los 2.790 ± 1.440 Mg C/ha
 *  y el dato de agua que importa para diseño: la mitad de la cúpula está debajo
 *  del lecho del río y el humedal guarda el doble de agua que el propio Kapuas. */
const RUWAIMANA = { label: 'Ruwaimana, Anshari, Silva y Gavin 2020 — The oldest extant tropical peatland in the world: a major carbon reservoir for at least 47 000 years, Environmental Research Letters 15:114027, doi:10.1088/1748-9326/abb853 (acceso abierto, CC BY)', url: 'https://doi.org/10.1088/1748-9326/abb853' };

/** Quince perfiles de Kalimantan con 55 fechados: de acá salen el promedio de
 *  444 cm en turba costera contra 774 cm en la interior y —lo que más sirve— el
 *  rango de napa, 5-50 cm en turba sin drenar y 60-90 cm en turba drenada.
 *  Aviso de alcance: de sus cuatro regiones, Sentarum y el lago Siran caen
 *  adentro del 221 y Mempawah no, así que el promedio mezcla adentro y afuera. */
const ANSHARI_2026 = { label: 'Anshari, Ruwaimana, Ritonga, Gangga, Loisel, Galego-Sala, van der Kaars y Novita 2026 — Peatland inception and development across Kalimantan, Indonesia, Scientific Reports 16:5496, doi:10.1038/s41598-026-35152-x (acceso abierto, CC BY)', url: 'https://doi.org/10.1038/s41598-026-35152-x' };

/** Fisonomía de una cúpula intacta del noroeste de Borneo con LiDAR aéreo. Está
 *  **cerrado**: todo lo que la ficha le atribuye está en el resumen publicado y
 *  nada sale del cuerpo del trabajo. Lo que falta, si alguien consigue el PDF,
 *  es qué cúpula es: el resumen dice «noroeste de Borneo» y no la nombra, así
 *  que no se puede resolver el sitio contra el polígono. */
const NGUYEN_LIDAR = { label: 'Nguyen, Hutyra, Hardiman y Raciti 2016 — Characterizing forest structure variations across an intact tropical peat dome using field samplings and airborne LiDAR, Ecological Applications 26(2):587-601, doi:10.1890/15-0017 (leído el resumen)', url: 'https://doi.org/10.1890/15-0017' };

/** La única evidencia de rendimiento paludícola que está medida **adentro** de
 *  una de estas ecorregiones: los tres jardines de sagú están en Mukah,
 *  Sarawak, y Mukah da 221. Acceso libre en J-Stage. Las tres condiciones son
 *  turba profunda con drenaje mínimo, turba profunda con inundación estacional
 *  y turba somera sin drenaje, y la tercera es la que funciona. */
const JONG_SAGU = { label: 'Jong, Watanabe, Hirabayashi, Matsuda, Purwanto, Kakuda y Ando 2006 — Growth performance of sago palms (Metroxylon sagu Rottb.) in peat of different depth and soil water table, Sago Palm 14(2):59-64, doi:10.57418/sagopalm.14.2_59 (acceso libre)', url: 'https://doi.org/10.57418/sagopalm.14.2_59' };

/** Jelutong. El estudio es de Jambi y Jambi da **280**, la turbera de Sumatra,
 *  no éstas: acá se cita por dos cosas que sí valen para los dos polígonos, que
 *  el área nativa de la especie cubre la península malaya, Sumatra y Borneo, y
 *  que la plantación creció bien sobre turba sin drenar. Y por una tercera que
 *  es la advertencia: de las 1.769 ha plantadas quedan unas 200, porque el fuego
 *  se llevó 7.000 ha de la concesión en 1997 y otras 5.000 en 2003. */
const TATA_JELUTONG = { label: 'Tata, van Noordwijk, Jasnari y Widayati 2016 — Domestication of Dyera polyphylla (Miq.) Steenis in peatland agroforestry systems in Jambi, Indonesia, Agroforestry Systems 90(4):617-630, doi:10.1007/s10457-015-9837-3 (acceso abierto, CC BY)', url: 'https://doi.org/10.1007/s10457-015-9837-3' };

/** Nomenclatura. Se cita GBIF y no Kew POWO porque POWO contesta **403 incluso
 *  desde un navegador real** —se probó el 12/11/2026, con la verificación
 *  anti-bot de Cloudflare—, y un link que no abre no sirve de cita aunque sea el
 *  canónico. Acá se verificaron seis binomios contra el backbone de GBIF y dos
 *  nombres vulgares contra ITIS. */
const GBIF_NOMBRES = { label: 'GBIF Secretariat 2023 — GBIF Backbone Taxonomy, doi:10.15468/39omei (nombres aceptados y sinónimos)', url: 'https://www.gbif.org/dataset/d7dddbf4-2cf0-4f39-9b2a-bb099caae36c' };

/** El informe que contesta cuánto del polígono 323 es manglar y cuánto es isla
 *  habitada con terraplén. **La entrega lo citó por una URL que no lo sirve**:
 *  `sundarbanaffairswb.in` devuelve 200 con la página de error del propio
 *  Departamento de Asuntos del Sundarban. Las cifras que la entrega le
 *  atribuía son correctas y están textualmente acá, en el documento real del
 *  repositorio del Banco Mundial, que es el que se cita. */
const BANCO_MUNDIAL_SUNDARBANS = { label: 'Banco Mundial 2014 — Building Resilience for Sustainable Development of the Sundarbans: Strategy Report (informe 88061-IN)', url: 'https://documents.worldbank.org/curated/en/879351468259748207/pdf/880610REVISED00ns000Strategy0Report.pdf' };
const UNESCO_SUNDARBANS = { label: 'UNESCO MAB — reserva de biosfera Sunderban (lado indio)', url: 'https://www.unesco.org/en/mab/sunderban' };
/** Programa de Humedales de la UICN, volumen del lado de Bangladesh, que es el
 *  60 % del bosque de la ecorregión. De acá sale el presupuesto de
 *  precipitación menos evapotranspiración, que es el dato que decide el diseño.
 *  Aviso: la entrega lo citaba como respaldo del modificador de pasturas y el
 *  volumen **no habla de pastoreo de ganado**; su única mención de pastoreo es
 *  a los ciervos. */
const UICN_SUNDARBANS = { label: 'Hussain y Acharya (eds.) — Mangroves of the Sundarbans, vol. 2: Bangladesh, Programa de Humedales de la UICN', url: 'https://portals.iucn.org/library/sites/library/files/documents/WTL-013-v2.pdf' };

/** Perfil hídrico nacional de la FAO para Myanmar: de acá sale el rango de
 *  lluvia de la zona seca —que el encargo pedía y la entrega declaró no
 *  encontrado, estando en este mismo PDF que la entrega citó dos veces— y la
 *  historia del riego desde el siglo XI. */
const FAO_MYANMAR_AGUA = { label: 'FAO 2012 — Irrigation in Southern and Eastern Asia in figures, AQUASTAT Water Report 37, capítulo de Myanmar', url: 'https://www.fao.org/fileadmin/user_upload/faowater/docs/WR_37_web.pdf' };
const FAO_MYANMAR_SUELOS = { label: 'FAO — Improving plant nutrient management for better farmer livelihoods (tabla nacional de tipos de suelo de Myanmar y cultivos adecuados)', url: 'https://www.fao.org/4/ag120e/ag120e15.htm' };
/** Anuario estadístico de la provincia de Binh Phuoc, capítulo agrícola, con
 *  superficie sembrada de 2020 (preliminar) en hectáreas. La provincia cae
 *  entera adentro del ECO_ID 299, y es la única de las dieciséis de Indochina
 *  para la que se consiguió la tabla completa de cultivos. Trae también caucho
 *  (246.659 ha), cajú (139.868), pimienta (15.890) y durián (2.827), que son lo
 *  que más ocupa y no están en `lib/especies.ts`. */
const NGTK_BINH_PHUOC = { label: 'Oficina de Estadística de Binh Phuoc — Anuario estadístico 2020, capítulo 9: agricultura (superficie sembrada por cultivo)', url: 'https://new.dongnai.gov.vn/uploads/binhphuoc/ctk/2021_08/ngtk/9.nong-nghiep.pdf' };

/** Agencia de aguas subterráneas de Maharashtra, ficha del distrito de Dhule,
 *  que está adentro del polígono 315: de acá salen el reparto de basalto, los
 *  niveles de agua por división geológica y los 36 phad bandharas. */
const GSDA_DHULE = { label: 'GSDA Maharashtra — ficha hidrogeológica del distrito de Dhule', url: 'https://gsda.maharashtra.gov.in/en-dhule-district/' };
/** Comisionado divisional de Nashik, mismo distrito: da 674 mm donde el GSDA da
 *  512, y es la que trae el gradiente interno y los cultivos. */
const DIVCOM_NASHIK = { label: 'Comisionado Divisional de Nashik, Gobierno de Maharashtra — perfil del distrito de Dhule', url: 'https://divcomnashik.maharashtra.gov.in/en/dhule-district-2/' };
/** Catenas de Sambalpur y Koraput, Odisha: adentro del polígono 297. Licencia
 *  de la Sociedad India de Ciencia del Suelo: uso académico y no comercial del
 *  material, así que de acá sale el hallazgo citado y nunca el texto ni la tabla. */
const BANDYOPADHYAY = { label: 'Bandyopadhyay et al. 2025 — Quantitative pedogenesis to assess soil maturity vis-à-vis impact on soil quality in Easternghats of Odisha, J. Indian Soc. Soil Sci. 73(2):129-147', url: 'https://epubs.icar.org.in/index.php/JISSS/article/view/172097' };
const KALAM = { label: 'Kalam et al. 2025 — Tropical dry woodland loss in India since 1880 and its relation to current megafauna distributions, Ecological Applications 35(5):e70054, doi:10.1002/eap.70054 (acceso abierto CC-BY)', url: 'https://edepot.wur.nl/698015' };

/** Ficha de ecorregión de WWF, que es la descripción publicada del polígono.
 *  Aviso de calidad: esas páginas se autodeclaran «no longer being updated…
 *  for historical reference only». Se usan igual porque describen los mismos
 *  polígonos que la app consulta, pero conviene saberlo antes de citarlas
 *  como estado actual de nada. */
const wwf = (im: string, nombre: string) => ({
  label: `WWF — ecorregión ${im.toUpperCase()} «${nombre}»`,
  url: `https://ecoregions.worldwildlife.org/ecoregions/${im}`,
});

export const BIOMAS_REGIONALES_INDOMALAYA: Record<string, BiomaFicha> = {
  // ─────────────────────────────────────────────────────────────────────────
  // India — los Ghats occidentales
  // ─────────────────────────────────────────────────────────────────────────

  // IN · ECO_ID 253 · bioma 1 · confianza media
  ghats_norte_deciduo: {
    id: 'ghats_norte_deciduo',
    nombre: 'Bosques húmedos deciduos de los Ghats del norte',
    emoji: '🌳',
    color: '#6D8B3A',
    resumen: 'Franja de bosque húmedo deciduo que rodea las selvas montanas en el tramo norte de los Ghats occidentales, en Maharashtra y Karnataka: unos 48.000 km². Llueven entre 1.500 y 2.000 mm con 4 a 5 meses secos, la media anual es de 24 a 27 °C y tierra adentro la máxima pasa de 40 °C. Más de tres cuartos del hábitat natural fue desmontado o convertido.',
    vegetacion: 'Tecales (Tectona grandis) con Grewia tiliifolia, Lagerstroemia lanceolata, Dillenia pentagyna, Pterocarpus marsupium, Xylia xylocarpa, Adina cordifolia y palisandro (Dalbergia latifolia). Sobre la laterita el sotobosque típico es de Cleistanthus collinus, Holarrhena antidysenterica, Bauhinia racemosa y Kydia calycina. La pimienta negra, que se cultiva en toda la región, no es nativa de acá: POWO le da a Sri Lanka como área nativa única.',
    fauna: 'Tigre, elefante asiático, gaur, loris esbelto (Loris tardigradus) y oso bezudo. Más de 345 aves, entre ellas el cálao gris de Malabar (Ocyceros griseus) y el gran cálao (Buceros bicornis).',
    suelos: 'El sustrato es el basalto del Deccan. Sobre las mesetas residuales de la escarpa hay una coraza laterítica formada a partir de los basaltos de la Formación Panhala, y en la planicie del Konkan otra laterita más joven. HWSD v2 da Nitisols 59 % —de los suelos más productivos del trópico húmedo según FAO—, Plinthosols dístricos 12 % (la laterita), Luvisols crómicos 11 % y Vertisols 9 %; SoilGrids da Leptosols 29 %, Luvisols 29 % y Vertisols 25 %. Lo que manda en el diseño es la estacionalidad: 4 a 5 meses secos después de un monzón concentrado, y una infiltración que depende de si la coraza laterítica está intacta o rota.',
    saberes: [],
    especies: [
      'Teca (Tectona grandis)',
      'Palisandro de la India (Dalbergia latifolia)',
      'Vengai o kino de Malabar (Pterocarpus marsupium)',
      'Irul (Xylia xylocarpa)',
      'Cleistanthus collinus',
    ],
    cultivos: ['arroz', 'mijo', 'sorgo', 'mani', 'caupi', 'garbanzo', 'cana_azucar', 'algodon', 'sesamo', 'coco', 'granado', 'vetiver'],
    aptitud: [
      { uso: 'huerta', delta: -5, razon: 'Regla de acequia: el −25 del bioma se escala por la fracción de suelo con limitante severa, y acá esa fracción es chica. El suelo derivado de basalto es mayormente de base alta —Nitisols 59 %, más Luvisols y Vertisols en HWSD v2— y la laterita lixiviada es el 12 %; SoilGrids tampoco ve lixiviación importante. El texto del bioma exagera la limitación de fertilidad.' },
    ],
    fuentes: [wwf('im0134', 'North Western Ghats moist deciduous forests'), WIDDOWSON, HWSD, SOILGRIDS, HENGL, FAO_SUELOS, POWO_PIMIENTA, RESOLVE],
  },

  // IN · ECO_ID 254 · bioma 1 · confianza media
  ghats_norte_montano: {
    id: 'ghats_norte_montano',
    nombre: 'Selvas montanas de los Ghats del norte',
    emoji: '⛰️',
    color: '#2E5D34',
    resumen: 'Selvas siempreverdes del tramo norte de los Ghats occidentales: unos 30.800 km². La cordillera sube de golpe desde casi el nivel del mar por el oeste y baja a unos 500 m sobre la meseta del Deccan por el este. Las laderas de barlovento reciben más de 2.500 mm y hacia el este hay sombra de lluvia. Queda un 42 % del hábitat y un 13 % está protegido.',
    vegetacion: 'Dipterocarpáceas, Clusiáceas, Anacardiáceas, Sapotáceas y Meliáceas, con Lauráceas por encima de 900 m. Aparecen Syzygium spp., Rhododendron nilgiricum, Myristica malabarica y Diospyros sylvatica.',
    fauna: 'Murciélago de cola libre de Wroughton (Otomops wroughtoni), civeta de Malabar (Viverra civettina), tigre y elefante. Más de 325 aves, entre ellas la paloma de los Nilgiri (Columba elphinstonii) y el cálao gris de Malabar.',
    suelos: 'Las cumbres y mesetas de la escarpa conservan una coraza laterítica desarrollada sobre los basaltos de la Formación Panhala, la más joven de la secuencia del Deccan. HWSD v2 da Plinthosols dístricos 43 % —esa laterita— y Nitisols 50 %; SoilGrids da Cambisols 28 %, Luvisols 25 %, Acrisols 21 % y Leptosols 19 %. La minería de hierro y manganeso de la región está ligada a estas mismas lateritas, lo que da una pista de dónde la coraza está expuesta.',
    saberes: [],
    especies: [
      'Nuez moscada silvestre de Malabar (Myristica malabarica)',
      'Rododendro de los Nilgiri (Rhododendron nilgiricum)',
      'Ébano de montaña (Diospyros sylvatica)',
      'Jambos (Syzygium spp.)',
    ],
    cultivos: ['arroz', 'cafe', 'mijo', 'batata', 'taro', 'zapallo_milpa', 'poroto_trepador', 'mani', 'vetiver', 'pasto_elefante'],
    aptitud: [
      { uso: 'huerta', delta: -10, razon: 'Regla de acequia: el perfil es de coraza laterítica sobre basalto y esa laterita sí es pobre y lixiviada, pero no domina el polígono. HWSD v2 da 43 % de Plinthosols dístricos contra 50 % de Nitisols, y SoilGrids 21 % de Acrisols. Queda a mitad de camino del −25 del bioma.' },
    ],
    fuentes: [wwf('im0135', 'North Western Ghats montane rain forests'), WIDDOWSON, HWSD, SOILGRIDS, HENGL, RESOLVE],
  },

  // IN · ECO_ID 270 · bioma 1 · confianza media
  ghats_sur_deciduo: {
    id: 'ghats_sur_deciduo',
    nombre: 'Bosques húmedos deciduos de los Ghats del sur',
    emoji: '🐘',
    color: '#7CB342',
    resumen: 'Franja de bosque húmedo deciduo que rodea las selvas montanas del tramo sur de los Ghats, en Kerala y Tamil Nadu: unos 23.700 km². Por la sombra de lluvia, algunos sectores de sotavento reciben menos de un quinto de los 3.000 mm o más que caen arriba. Queda alrededor de un cuarto del hábitat.',
    vegetacion: 'Adina cordifolia, Albizia odoratissima, A. procera, Alstonia scholaris, Bombax ceiba, cedro rojo (Toona ciliata), palisandro (Dalbergia latifolia), Lagerstroemia, Pterocarpus marsupium, teca, Terminalia y Xylia xylocarpa.',
    fauna: 'Tigre, elefante, gaur, langur de los Nilgiri (Semnopithecus johnii), oso bezudo, cuón y loris esbelto. Hay 322 aves, entre ellas el florícano menor.',
    suelos: 'El basamento es precámbrico, del terreno granulítico del sur de la India: charnockitas y gneises. Los suelos lateríticos de referencia de Kerala son Ultisols de pH y CIC bajos, con arcillas 1:1 y gibbsita. HWSD v2 da Nitisols 40 %, Luvisols crómicos 31 %, Plinthosols 16 % y Umbrisols ácricos 7 %; SoilGrids da Cambisols 43 %, Acrisols 20 % y Luvisols 18 %. En los sectores de sotavento el limitante es el agua antes que el suelo, y la amenaza principal que registra WWF es el pastoreo con quema.',
    saberes: [],
    especies: [
      'Cedro rojo de la India (Toona ciliata)',
      'Árbol del diablo (Alstonia scholaris)',
      'Teca (Tectona grandis)',
      'Ceibo de la India (Bombax ceiba)',
      'Palisandro de la India (Dalbergia latifolia)',
    ],
    cultivos: ['arroz', 'coco', 'mijo', 'mani', 'caupi', 'sesamo', 'cana_azucar', 'platano', 'batata', 'chile_seco', 'vetiver'],
    aptitud: [
      { uso: 'huerta', delta: -5, razon: 'Regla de acequia: mosaico sobre charnockita y gneis, con suelo dominante de base alta. HWSD v2 da Nitisols y Luvisols con 24 % de laterita y Umbrisols ácricos, y SoilGrids da 23 % de Acrisols: las dos bases coinciden en una fracción lixiviada chica. El −25 del bioma no describe esta ficha.' },
    ],
    fuentes: [
      wwf('im0150', 'South Western Ghats moist deciduous forests'),
      { label: 'Chandran et al. 2005 — Lateritic soils of Kerala: mineralogy, genesis and taxonomy, Aust. J. Soil Res. 43(7):839-852', url: 'https://connectsci.au/sr/article-abstract/43/7/839/45941/Lateritic-soils-of-Kerala-India-their-mineralogy?redirectedFrom=fulltext' },
      { label: 'Raith et al. 1990 — The granulite terrane of the Nilgiri Hills (Southern India), Springer doi:10.1007/978-94-009-2055-2_17', url: 'https://link.springer.com/content/pdf/10.1007/978-94-009-2055-2_17.pdf' },
      HWSD, SOILGRIDS, HENGL, RESOLVE,
    ],
  },

  // IN · ECO_ID 271 · bioma 1 · confianza baja · sin modificador
  ghats_sur_montano: {
    id: 'ghats_sur_montano',
    nombre: 'Selvas montanas y sholas de los Ghats del sur',
    emoji: '☁️',
    color: '#1B5E20',
    resumen: 'Selvas montanas por encima de 1.000 m en el tramo sur de los Ghats, con varios picos de más de 2.000 m: unos 22.500 km². El monzón del suroeste deja más de 2.500 mm, y en algunos sectores más de 8.000 mm al año. Casi dos tercios del bosque natural fue desmontado, sobre todo para té, café, cardamomo y teca.',
    vegetacion: 'Selva montana siempreverde con Cullenia exarillata, Mesua ferrea, Palaquium ellipticum y Podocarpus wallichianus. Entre 1.900 y 2.220 m está el complejo shola-pastizal: manchones de bosque —Pygeum gardneri, Schefflera racemosa, Rhododendron nilgiricum— en una matriz de pastizal de Chrysopogon zeylanicus y Themeda tremula. El cardamomo es nativo de acá y se cultiva bajo el dosel.',
    fauna: 'Tigre, elefante, tahr de los Nilgiri (Nilgiritragus hylocrius) y macaco de cola de león (Macaca silenus). Tiene tres aves endémicas estrictas, entre ellas el bisbita de los Nilgiri (Anthus nilghiriensis).',
    suelos: 'El basamento son granulitas enderbíticas y charnockitas arcaicas: el macizo de los Nilgiri expone corteza inferior metamorfizada hace unos 2.500 millones de años. HWSD v2 da Plinthosols dístricos 43 %, Nitisols 41 %, Umbrisols ácricos 11 % y Luvisols 6 %; SoilGrids da Cambisols 68 %, Acrisols 21 % y Luvisols 9 %. Las dos bases discrepan por más de 30 puntos en la fracción lixiviada, así que esta ficha no corrige el modificador del bioma: hace falta la cartografía de NBSS&LUP de los distritos de montaña. El dato que sí sirve para diseñar es hídrico: el mosaico shola-pastizal funciona como esponja de cabecera.',
    saberes: [],
    especies: [
      'Cardamomo (Elettaria cardamomum)',
      'Nahor (Mesua ferrea)',
      'Cullenia exarillata',
      'Podocarpo (Podocarpus wallichianus)',
      'Rododendro de los Nilgiri (Rhododendron nilgiricum)',
    ],
    cultivos: ['cafe', 'taro', 'batata', 'zapallo_milpa', 'papa', 'poroto_trepador', 'platano', 'vetiver', 'trebol_blanco'],
    fuentes: [
      wwf('im0151', 'South Western Ghats montane rain forests'),
      { label: 'Raith et al. 1990 — The granulite terrane of the Nilgiri Hills (Southern India), Springer doi:10.1007/978-94-009-2055-2_17', url: 'https://link.springer.com/content/pdf/10.1007/978-94-009-2055-2_17.pdf' },
      { label: 'Kerala Soil Survey — Soils of Kerala, agrupamiento taxonómico', url: 'https://www.keralasoils.gov.in/en/taxanomic-grouping-soils' },
      HWSD, SOILGRIDS, HENGL, POWO_CARDAMOMO, RESOLVE,
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // Sri Lanka — las tres zonas de la isla
  // ─────────────────────────────────────────────────────────────────────────

  // LK · ECO_ID 274 · bioma 1 · confianza media
  sri_lanka_humedo_bajo: {
    id: 'sri_lanka_humedo_bajo',
    nombre: 'Selvas bajas de la zona húmeda de Sri Lanka',
    emoji: '🐸',
    color: '#2E7D32',
    resumen: 'Selvas por debajo de 1.000 m en el cuarto suroeste de Sri Lanka: unos 12.500 km². El monzón del suroeste, extendido por los períodos intermonzónicos, deja más de 5.000 mm, y la temperatura casi no varía en el año (27 a 30 °C). Queda alrededor del 8 % de la selva original. Tiene más de 250 ranas endémicas.',
    vegetacion: 'Selva de dipterocarpáceas con Dipterocarpus zeylanicus, D. hispidus, Shorea affinis, Vitex altissima, Mesua ferrea y Syzygium rubicundum. La pimienta negra tiene acá su única área nativa según POWO, aunque no se pudo verificar en qué zona de la isla crece silvestre.',
    fauna: 'Leopardo de Sri Lanka (Panthera pardus kotiya), elefante asiático, cucal de pico verde (Centropus chlororhynchos) y tordo silbador de Sri Lanka (Myophonus blighi).',
    suelos: 'WWF los describe como «podzólicos rojo-amarillos», que es la designación local de los suelos ácidos lixiviados. La zona húmeda tiene Ultisols, Inceptisols, Histosols y Entisols, con meteorización avanzada: caolinita y gibbsita, sin esmectitas. HWSD v2 da Acrisols 45 %, Plinthosols 16 %, Cambisols flúvicos 15 %, Umbrisols ácricos 12 % y Luvisols 9 %; SoilGrids da Acrisols 55 %, Cambisols 23 % y Ferralsols 19 %. Es uno de los pocos lugares del lote donde el −25 del bioma casi acierta, y el motor es la lluvia: más de 5.000 mm lavando el perfil.',
    saberes: [],
    especies: [
      'Hora (Dipterocarpus zeylanicus)',
      'Shorea affinis',
      'Na o palo de hierro (Mesua ferrea)',
      'Milla (Vitex altissima)',
      'Pimienta negra (Piper nigrum)',
    ],
    cultivos: ['arroz', 'coco', 'cacao', 'platano', 'taro', 'name', 'yuca', 'batata', 'caupi', 'arbol_pan', 'gliricidia', 'vetiver'],
    aptitud: [
      { uso: 'huerta', delta: -20, razon: 'Regla de acequia: acá el −25 del bioma casi acierta y el modificador apenas lo matiza. Tres fuentes coinciden —WWF con suelos podzólicos rojo-amarillos, HWSD v2 con 45 % de Acrisols y SoilGrids con 55 %, más laterita y Ferralsols—, y la mineralogía de caolinita y gibbsita confirma la meteorización avanzada. Queda −20 y no −25 por los Cambisols flúvicos de los valles, que no sufren esa limitación.' },
    ],
    fuentes: [wwf('im0154', 'Sri Lanka lowland rain forests'), INDRARATNE, HWSD, SOILGRIDS, HENGL, FAO_SUELOS, POWO_PIMIENTA, RESOLVE],
  },

  // LK · ECO_ID 275 · bioma 1 · confianza media
  sri_lanka_montano: {
    id: 'sri_lanka_montano',
    nombre: 'Selvas montanas de Sri Lanka',
    emoji: '🌫️',
    color: '#33691E',
    resumen: 'Selvas montanas y submontanas por encima de 1.000 m en el macizo central, con picos de más de 2.500 m, y en la cordillera de Knuckles: unos 3.100 km² en el polígono. Llueven de 2.500 a 5.000 mm, la mayor parte con el monzón del suroeste y un aporte del noreste entre diciembre y marzo. La temperatura baja unos 0,5 °C cada 100 m.',
    vegetacion: 'Dipterocarpus, Shorea gardneri, Calophyllum y Syzygium, con Rhododendron en el bosque nuboso de altura. El reemplazo por plantaciones de té es la amenaza principal.',
    fauna: 'Mamíferos endémicos como Srilankamys ohiensis y la musaraña Feroculus feroculus. Aves endémicas como el tordo silbador de Sri Lanka y el lorito colgante (Loriculus beryllinus). También vive el leopardo de Sri Lanka.',
    suelos: 'WWF dice que el tipo predominante son los suelos podzólicos rojo-amarillos, y la mineralogía de la zona húmeda confirma una meteorización avanzada. HWSD v2 da Acrisols 79 % y Luvisols crómicos 21 %. SoilGrids no ve lixiviación —Cambisols 73 %— pero predice 17 % de Andosols en una isla sin vulcanismo, así que acá esa base es poco confiable y desempata WWF. Es cabecera de la isla, en pendiente, con el té reemplazando bosque: la erosión es el problema que se agrava.',
    saberes: [],
    especies: [
      'Shorea gardneri',
      'Keena (Calophyllum spp.)',
      'Rododendro (Rhododendron sp.)',
      'Jambos (Syzygium spp.)',
    ],
    cultivos: ['cafe', 'papa', 'zapallo_milpa', 'cebolla', 'poroto_trepador', 'taro', 'batata', 'trebol_blanco', 'vetiver'],
    aptitud: [
      { uso: 'huerta', delta: -20, razon: 'Regla de acequia, con desempate por la fuente que nombra el suelo: WWF describe podzólicos rojo-amarillos y HWSD v2 da 79 % de Acrisols. SoilGrids daría 0, pero predice Andosols en una isla sin volcanes, lo que la descalifica acá. El −25 del bioma casi acierta; el matiz viene del 21 % de Luvisols.' },
    ],
    fuentes: [wwf('im0155', 'Sri Lanka montane rain forests'), INDRARATNE, HWSD, SOILGRIDS, HENGL, POWO_CARDAMOMO, RESOLVE],
  },

  // LK · ECO_ID 301 · bioma 2 (bosque tropical seco) · confianza baja
  // Sin modificador a propósito: el bioma ya penaliza la huerta en −10 por falta
  // de agua, que es justo lo que esta ficha dice que es el límite. Ver el
  // encabezado y el README del relevamiento.
  sri_lanka_zona_seca: {
    id: 'sri_lanka_zona_seca',
    nombre: 'Bosques secos siempreverdes de la zona seca de Sri Lanka',
    emoji: '🐘',
    color: '#A1887F',
    resumen: 'La mayor parte de Sri Lanka, salvo el cuarto suroeste, el macizo central y la península de Jaffna: unos 48.200 km². Es llana, con inselbergs y colinas aisladas; el punto más alto es Ritigala, con 766 m. Llueven de 1.500 a 2.000 mm con el monzón del noreste, de diciembre a marzo, y el resto del año es mayormente seco. La recorren numerosos reservorios antiguos que formaban parte de un extenso sistema de riego. Alrededor del 75 % está deforestado y un 17 % protegido.',
    vegetacion: 'Bosque seco siempreverde con Manilkara hexandra, Chloroxylon swietenia, Drypetes sepiaria, Limonia acidissima, Vitex altissima, Syzygium spp. y Chukrasia tabularis. Hay sabanas talawa con Terminalia y Pterocarpus marsupium, y pastizales villu con Cymbopogon y Themeda.',
    fauna: 'Elefante asiático —entre 2.500 y 4.000 individuos—, leopardo de Sri Lanka, oso bezudo y loris esbelto. Hay 270 aves, entre ellas la gallina de Sri Lanka (Gallus lafayettii) y el pelícano oriental (Pelecanus philippensis). En los reservorios viven cocodrilos de las marismas y marinos, y varanos acuáticos (Varanus salvator).',
    suelos: 'Acá la meteorización es menor que en la zona húmeda: caolinita, esmectita, vermiculita y mica, sin minerales muy meteorizados. Los «Reddish Brown Earths» de la zona seca se clasifican como Alfisols, y HWSD v2 lo confirma con Luvisols 76 %, de base alta, más Fluvisols éutricos 9 %. SoilGrids da 53 % de Acrisols, pero la mineralogía descrita no es la de un Ultisol. La fertilidad no es el límite acá: el agua sí, con una sola estación de lluvias. Los reservorios antiguos que recorren la zona son la infraestructura de cosecha de agua que responde a eso, y son el antecedente de diseño más útil de la región.',
    saberes: [],
    especies: [
      'Palu (Manilkara hexandra)',
      'Satinwood de Ceilán (Chloroxylon swietenia)',
      'Manzana de madera (Limonia acidissima)',
      'Hulanhik (Chukrasia tabularis)',
      'Gammalu (Pterocarpus marsupium)',
    ],
    cultivos: ['arroz', 'mijo', 'sorgo', 'sesamo', 'caupi', 'mani', 'coco', 'granado', 'batata', 'chile_seco', 'cebolla', 'vetiver', 'moringa'],
    fuentes: [
      wwf('im0212', 'Sri Lanka dry-zone dry evergreen forests'),
      INDRARATNE,
      { label: 'Dassanayake, De Silva y Mapa 2020 — Major soils of the Dry Zone and their classification, doi:10.1007/978-3-030-44144-9_5', url: 'https://link.springer.com/chapter/10.1007/978-3-030-44144-9_5' },
      { label: 'Mapa y Yapa 1992 — Gravel horizon in reddish brown earth soils (alfisols), Tropical Agriculturist 148:53-61 (registro AGRIS)', url: 'https://agris.fao.org/search/en/records/64722fc653aa8c896301c0e9' },
      HWSD, SOILGRIDS, HENGL, RESOLVE,
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // La llanura indogangética y el Brahmaputra
  // ─────────────────────────────────────────────────────────────────────────

  // IN, BT · ECO_ID 222 · bioma 1 · confianza baja · sin modificador
  valle_brahmaputra: {
    id: 'valle_brahmaputra',
    nombre: 'Bosques semisiempreverdes del valle del Brahmaputra',
    emoji: '🦏',
    color: '#2E7D32',
    resumen: 'Llanura aluvial del Brahmaputra, casi toda en Assam, con bordes en Arunachal Pradesh, Nagaland y las tierras bajas de Bután: unos 56.700 km². El monzón del suroeste entra encajonado entre el Himalaya y las colinas Mizo y descarga entre 1.500 y 3.000 mm. Queda alrededor de un cuarto del bosque y un 5 % está protegido.',
    vegetacion: 'Dosel de 20 a 30 m con Syzygium, Cinnamomum, Artocarpus, magnoliáceas, Terminalia myriocarpa, T. citrina, T. tomentosa, Tetrameles, Stereospermum y sal (Shorea robusta). En el sotobosque hay Phoebe, Machilus, Actinodaphne, Polyalthia, Mesua ferrea y bambúes (Dendrocalamus hamiltonii, Melocanna bambusoides).',
    fauna: '122 mamíferos, entre ellos el rinoceronte indio (Rhinoceros unicornis), el elefante asiático, el tigre, el jabalí pigmeo (Sus salvanius), la liebre híspida (Caprolagus hispidus), el langur dorado (Semnopithecus geei) y la pantera nebulosa. Más de 370 aves, y en el río el delfín del Ganges (Platanista gangetica).',
    suelos: 'Aluviones profundos del Brahmaputra y de afluentes como el Manas y el Subansiri. Los suelos de Assam son ácidos, de pH 4,5 a 5,8, en todas las zonas agroclimáticas salvo la de colinas. Las bases globales no coinciden en el grupo: HWSD v2 da Acrisols 71 %, Cambisols éutricos 17 % y Regosols dístricos 6 %, y SoilGrids da Cambisols 83 % con Fluvisols, Vertisols y Acrisols cerca del 4-5 % cada uno. La acidez medida no resuelve la diferencia, porque no dice si el perfil es un Acrisol lixiviado o un Cambisol dístrico aluvial, así que esta ficha no corrige el modificador del bioma. El agua pesa en las dos direcciones: unas 250.000 ha crónicamente inundables y, de diciembre a febrero, humedad de suelo muy baja que obliga a regar.',
    saberes: [],
    especies: [
      'Sal (Shorea robusta)',
      'Nahor o palo de hierro (Mesua ferrea)',
      'Hollock (Terminalia myriocarpa)',
      'Binong (Tetrameles nudiflora)',
      'Bambú (Dendrocalamus hamiltonii)',
    ],
    cultivos: ['arroz', 'colza', 'papa', 'cana_azucar', 'batata', 'taro', 'name', 'lenteja', 'sesamo', 'guandul', 'platano', 'vetiver'],
    fuentes: [
      wwf('im0105', 'Brahmaputra Valley semi-evergreen forests'),
      { label: 'Baishya et al. 2009 — Constraints and opportunities of crop diversification in Assam, Indian J. Agronomy 54(2):200-205', url: 'https://pub.isa-india.in/index.php/ija/article/view/4781' },
      HWSD, SOILGRIDS, HENGL, RESOLVE,
    ],
  },

  // IN, BD · ECO_ID 238 · bioma 1 · confianza media
  gangetica_inferior: {
    id: 'gangetica_inferior',
    nombre: 'Llanura gangética inferior',
    emoji: '🌾',
    color: '#9CCC65',
    resumen: 'Llanura baja del Ganges y el Brahmaputra en Bihar, Bengala Occidental, Assam, Uttar Pradesh, Odisha y la mayor parte de Bangladesh: unos 253.500 km². El monzón deja más de 3.500 mm entre junio y septiembre, y los ciclones del golfo de Bengala causan inundaciones extensas. Queda alrededor del 3 % bajo bosque natural: es una de las llanuras rurales más densamente poblarizadas del planeta.',
    vegetacion: 'Bombax ceiba, Albizia procera, Duabanga sonneratioides, Sterculia villosa, sal (Shorea robusta), Acacia catechu, sisu (Dalbergia sissoo) y Pterospermum acerifolium. Las especies adaptadas al fuego son Ziziphus mauritiana, Madhuca longifolia y Butea monosperma.',
    fauna: 'Tigre, rinoceronte indio, elefante asiático, gaur, oso bezudo (Melursus ursinus) y nutria lisa (Lutrogale perspicillata). Aves: florícano de Bengala (Houbaropsis bengalensis), florícano menor (Sypheotides indicus) y pigargo de Pallas (Haliaeetus leucoryphus).',
    suelos: 'Aluvión arcilloso de drenaje pobre y, en los bajos ribereños más estables pero inundables, suelos más arenosos con parches de arcilla. HWSD v2 da Gleysols 36 %, Cambisols 26 %, Fluvisols 16 % —mayormente calcáricos— y Luvisols 10 %; los lixiviados suman 7 % y la turba 1,5 %. SoilGrids coincide: Fluvisols 45 %, Cambisols 38 %, 6 % lixiviado. El límite acá no es la fertilidad, es el agua, y en un sentido que conviene decir antes de perforar: el acuífero de la cuenca de Bengala tiene arsénico geogénico. En Bangladesh hay entre 30 y 35 millones de personas expuestas a más de 50 µg/L, y desde los años setenta esa agua riega el arroz de estación seca, que es la principal vía dietaria donde el agua de bebida está limpia. Para la huerta de un predio conviene cosecha de lluvia y agua superficial antes que pozo.',
    saberes: [],
    especies: [
      'Ceibo de la India (Bombax ceiba)',
      'Sal (Shorea robusta)',
      'Sisu (Dalbergia sissoo)',
      'Mahua (Madhuca longifolia)',
      'Llama del bosque (Butea monosperma)',
    ],
    cultivos: ['arroz', 'colza', 'lenteja', 'cana_azucar', 'papa', 'batata', 'taro', 'name', 'mijo', 'sesamo', 'guandul', 'platano', 'cebolla', 'vetiver'],
    aptitud: [
      { uso: 'huerta', delta: 0, razon: 'Se cancela la penalización del bioma, con razón: es aluvión reciente y fértil, no suelo lixiviado. HWSD v2 y SoilGrids coinciden en Gleysols, Cambisols y Fluvisols con sólo 6-7 % lixiviado, así que la frase del bioma —«la fertilidad está en la biomasa viva y no en el suelo»— es falsa acá. Lo que sí limita es el agua: drenaje pobre, ciclones y arsénico geogénico en el acuífero, que van en el texto de suelos porque no son atributos de fertilidad.' },
    ],
    fuentes: [wwf('im0120', 'Lower Gangetic Plains moist deciduous forests'), CHAKRABORTY, HWSD, SOILGRIDS, HENGL, PEATMAP, RESOLVE],
  },

  // IN · ECO_ID 287 · bioma 1 · confianza media
  gangetica_superior: {
    id: 'gangetica_superior',
    nombre: 'Llanura gangética superior',
    emoji: '🌾',
    color: '#AFB42B',
    resumen: 'Curso superior del Ganges en Uttar Pradesh, Haryana y Bihar: unos 262.600 km². La lluvia viene del monzón del golfo de Bengala y decrece de este a oeste. Queda menos del 5 % del hábitat y menos del 1 % está protegido.',
    vegetacion: 'Sal (Shorea robusta) de 25 a 35 m, con Terminalia tomentosa, T. bellirica, Lagerstroemia parviflora, Adina cordifolia, Dillenia pentagyna, Stereospermum suaveolens y Ficus. Hay parches de pastizal con Saccharum spontaneum, S. narenga, S. bengalense y vetiver (Chrysopogon zizanioides).',
    fauna: 'Tigre, rinoceronte indio, elefante, gaur, barasinga (Rucervus duvaucelii), oso bezudo y antílope de cuatro cuernos (Tetracerus quadricornis). Aves: avutarda india (Ardeotis nigriceps), florícano menor, cálao gris indio (Ocyceros birostris) y cálao pío oriental (Anthracoceros albirostris). También el delfín del Ganges, el cocodrilo de las marismas (Crocodylus palustris) y el gavial.',
    suelos: 'Aluviones profundos depositados por el Ganges. HWSD v2 da Cambisols éutricos 50 %, Luvisols 37 % y Fluvisols calcáricos 5 %, sin suelos lixiviados, y SoilGrids coincide con Cambisols 93 %. Lo que ninguna de las dos bases registra a esta escala son los suelos sódicos («usar»), que sí son reales: de los 2,35 millones de ha salinas o sódicas de la llanura indogangética, 1,79 millones son sódicas, con pH de 8,5 a 10, PSI mayor a 15 y baja permeabilidad, y Uttar Pradesh tiene 1,37 millones de ha afectadas por sales. Sobre los 26 millones de ha de la ecorregión eso es menos del 7 %, pero en un predio concreto lo cambia todo: costra blanca, pH arriba de 8,5 o un suelo que no infiltra indican «usar», y ahí la huerta no arranca hasta la enmienda con 10 a 15 t/ha de yeso.',
    saberes: [],
    especies: [
      'Sal (Shorea robusta)',
      'Kans (Saccharum spontaneum)',
      'Vetiver (Chrysopogon zizanioides)',
      'Jarul (Lagerstroemia parviflora)',
      'Haldu (Haldina cordifolia)',
    ],
    cultivos: ['trigo', 'arroz', 'cana_azucar', 'colza', 'mijo', 'lenteja', 'garbanzo', 'papa', 'cebolla', 'sesamo', 'guandul', 'batata', 'vetiver'],
    aptitud: [
      { uso: 'huerta', delta: 0, razon: 'Se cancela la penalización del bioma, con razón: es aluvión gangético maduro y de base alta. HWSD v2 da 87 % entre Cambisols éutricos y Luvisols, sin ningún suelo lixiviado, y SoilGrids coincide. Los parches sódicos (usar) son el limitante real a escala de predio —y muy fuerte donde caen— pero son menos del 7 % del área y ninguna base los mapea acá: van como advertencia en el texto de suelos, no como número.' },
    ],
    fuentes: [
      wwf('im0166', 'Upper Gangetic Plains moist deciduous forests'),
      { label: 'Kumar y Sharma 2020 — Soil salinity and food security in India, Front. Sustain. Food Syst. doi:10.3389/fsufs.2020.533781', url: 'https://www.frontiersin.org/journals/sustainable-food-systems/articles/10.3389/fsufs.2020.533781/full' },
      HWSD, SOILGRIDS, HENGL, RESOLVE,
    ],
  },

  // BD, IN · ECO_ID 282 · bioma 1 · confianza baja
  pantanos_sundarbans: {
    id: 'pantanos_sundarbans',
    nombre: 'Pantanos salobres de los Sundarbans',
    emoji: '🐅',
    color: '#26A69A',
    resumen: 'Pantanos detrás del manglar de los Sundarbans, a caballo entre Bangladesh y Bengala Occidental: unos 14.500 km². El agua es apenas salobre y se vuelve dulce en la estación lluviosa, cuando las plumas del Ganges y el Brahmaputra empujan fuera la intrusión salina. Llueven más de 3.500 mm y los ciclones son frecuentes y devastadores. Sólo 130 km² están protegidos.',
    vegetacion: 'Heritiera fomes (sundri), Xylocarpus moluccensis, Bruguiera conjugata, Sonneratia apetala, Avicennia officinalis y Sonneratia caseolaris.',
    fauna: 'Tigre, leopardo, delfín del Ganges (Platanista gangetica) y gavial (Gavialis gangeticus).',
    suelos: 'Recibe aluvión cada año del Ganges y el Brahmaputra. HWSD v2 da Gleysols 59 %, Histosols 25 %, Fluvisols 6 %, Solonchaks 5 % y un 3,5 % de tiónicos; PEATMAP marca 7 % de turba y SoilGrids ve casi sólo Fluvisols (98 %). El riesgo que crece es hídrico y viene de aguas arriba: el desvío de caudal del Ganges en la represa de Farakka reduce el empuje de agua dulce que expulsa la cuña salina, así que la salinidad estacional es una variable que se mueve. A eso se suma el arsénico geogénico del acuífero del delta de Bengala, que hace preferible la cosecha de lluvia al pozo.',
    saberes: [],
    especies: [
      'Sundri (Heritiera fomes)',
      'Keora (Sonneratia apetala)',
      'Mangle negro (Avicennia officinalis)',
      'Pasur (Xylocarpus moluccensis)',
    ],
    cultivos: ['arroz', 'coco', 'batata', 'taro', 'caupi', 'sesamo', 'chile_seco', 'platano', 'vetiver'],
    aptitud: [
      { uso: 'huerta', delta: -5, razon: 'Regla de acequia: aluvión deltaico sin lixiviación —Gleysols y Fluvisols en las dos bases—, así que el −25 del bioma no aplica. Lo que queda negativo son las fracciones menores con limitante severa: Solonchaks 5 %, Gleysols tiónicos 3,5 % y turba 7 % según PEATMAP. La salinidad estacional sí limita, y no está en este número.' },
    ],
    fuentes: [wwf('im0162', 'Sundarbans freshwater swamp forests'), CHAKRABORTY, HWSD, SOILGRIDS, HENGL, PEATMAP, RESOLVE],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // Indochina — Irrawaddy, Chao Phraya, Mekong y río Rojo
  // ─────────────────────────────────────────────────────────────────────────

  // MM · ECO_ID 234 · bioma 1 · confianza baja
  pantanos_irrawaddy: {
    id: 'pantanos_irrawaddy',
    nombre: 'Pantanos del delta del Irrawaddy',
    emoji: '🌊',
    color: '#00796B',
    resumen: 'Delta del Irrawaddy sobre el golfo de Bengala, con manglares y pantanos de agua dulce: unos 15.100 km², casi todo llano. Por el oeste lo limita la cordillera de Rakhine, que baja de 1.287 m al norte a 428 m al sur. No tiene áreas protegidas.',
    vegetacion: 'En el norte, teca, Xylia xylocarpa var. kerrii, Bombax malabaricum, Millettia pendula, Dalbergia kurzii, Spondias pinnata, Terminalia bellirica, T. tomentosa y Vitex. En el sur, Xylia, Bombax, Dalbergia kurzii, T. bellirica, Adina cordifolia y Spondias. El bambú Melocanna bambusoides es extenso, y también hay Bambusa tulda y Dendrocalamus longispathus.',
    fauna: 'Elefante asiático, sambar (Cervus unicolor), ciervo porcino (C. porcinus), jabalí, tigre, leopardo y cocodrilo marino (Crocodylus porosus). Es un paso importante de aves migratorias: chorlos, playeros, agujas, cigüeñas, garzas y patos.',
    suelos: 'Al oeste hay lutitas y rocas sedimentarias con suelos pardo amarillentos a gley, y al este suelos franco arenosos y calcáreos. HWSD v2 da Gleysols éutricos 93 %, con Solonchaks gleicos 3 % y Nitisols 3 %; SoilGrids da Fluvisols 81 % y Gleysols 11 %, y PEATMAP registra 8 % de turba. Es aluvión fértil: lo que manda en la huerta del delta es el anegamiento, y eso no entra en el número porque se resuelve con obra de agua —camellones y bordos—, no con enmienda.',
    saberes: [],
    especies: [
      'Pyinkado (Xylia xylocarpa var. kerrii)',
      'Palisandro de Birmania (Dalbergia kurzii)',
      'Ciruelo jobo de monte (Spondias pinnata)',
      'Teca (Tectona grandis)',
      'Bambú (Melocanna bambusoides)',
    ],
    cultivos: ['arroz', 'coco', 'platano', 'batata', 'taro', 'name', 'caupi', 'sesamo', 'chile_seco', 'vetiver'],
    aptitud: [
      { uso: 'huerta', delta: -5, razon: 'Regla de acequia: aluvión deltaico fértil y sin lixiviación —Gleysols éutricos 93 % en HWSD v2, Fluvisols 81 % en SoilGrids—, así que el −25 del bioma no aplica. Quedan −5 por los parches salinos (alrededor de 3 %) y la turba (8 % según PEATMAP). Atención: si el predio está en la llanura inundable, el límite real es el anegamiento y este número lo subestima.' },
    ],
    fuentes: [wwf('im0116', 'Irrawaddy freshwater swamp forests'), HWSD, SOILGRIDS, HENGL, PEATMAP, RESOLVE],
  },

  // MM · ECO_ID 235 · bioma 1 · confianza media
  irrawaddy_deciduo: {
    id: 'irrawaddy_deciduo',
    nombre: 'Bosques húmedos deciduos del Irrawaddy',
    emoji: '🌳',
    color: '#6D8B3A',
    resumen: 'Cuenca del Irrawaddy, cuencas del Bago Yoma y piedemonte del Rakhine Yoma: unos 138.000 km². Llueven más de 1.500 mm con períodos secos marcados. El bosque ocupa tierras bien drenadas, onduladas o de colina, de hasta 1.000 m: no es la llanura de inundación.',
    vegetacion: 'Teca (Tectona grandis), pyinkado (Xylia xylocarpa var. kerrii), Terminalia tomentosa, T. bellirica, T. pyrifolia, padauk (Pterocarpus macrocarpus) y Mitragyna rotundifolia. Bambúes: Bambusa polymorpha, Cephalostachyum pergracile y Dendrocalamus hamiltonii.',
    fauna: 'Elefante, tigre, gaur (Bos gaurus), sambar, oso malayo (Helarctos malayanus) y cuón. Unas 350 aves, entre ellas el casi endémico charlatán de garganta blanca (Turdoides gularis).',
    suelos: 'WWF los adscribe a la «serie Irrawaddian»: arenas fluviales con fósiles de vertebrados terrestres y acuáticos. HWSD v2 da un mosaico —Acrisols 31 %, Gleysols 17 %, Nitisols 13 %, Cambisols flúvicos 12 %, Luvisols crómicos 12 % y Vertisols 7 %—, o sea alrededor de 60 % no lixiviado; SoilGrids ve más Acrisols (56 %), Luvisols 15 % y Vertisols 9 %. Las dos quedan dentro de 5 puntos de corrección, así que el valor se propone.',
    saberes: [],
    especies: [
      'Teca (Tectona grandis)',
      'Pyinkado (Xylia xylocarpa var. kerrii)',
      'Padauk (Pterocarpus macrocarpus)',
      'Terminalia (Terminalia bellirica)',
      'Bambú (Cephalostachyum pergracile)',
    ],
    cultivos: ['arroz', 'mijo', 'sorgo', 'sesamo', 'mani', 'caupi', 'garbanzo', 'lenteja', 'cana_azucar', 'maiz_tropical', 'algodon', 'vetiver'],
    aptitud: [
      { uso: 'huerta', delta: -10, razon: 'Regla de acequia: mosaico con mayoría no lixiviada. HWSD v2 da 31 % de Acrisols contra Nitisols, Luvisols, Vertisols y Gleysols aluviales; SoilGrids da 56 % de Acrisols, que daría −15. El −25 del bioma exagera, pero la fracción ácida es real.' },
    ],
    fuentes: [wwf('im0117', 'Irrawaddy moist deciduous forests'), HWSD, SOILGRIDS, HENGL, RESOLVE],
  },

  // TH · ECO_ID 224 · bioma 1 · confianza baja
  pantanos_chao_phraya: {
    id: 'pantanos_chao_phraya',
    nombre: 'Pantanos del Chao Phraya',
    emoji: '🌾',
    color: '#558B2F',
    resumen: 'Llanura aluvial del Chao Phraya en el centro de Tailandia, unos 400 km de largo por 180 de ancho: alrededor de 38.900 km². Clima monzónico húmedo con unos 1.400 mm al año. La llanura central baja fue una gran bahía del mar de la China Meridional hace 6.000 a 8.000 años; la alta, a más de 20 m sobre el nivel del mar, nunca tuvo inundación mareal. Casi no queda vegetación original: la reemplazaron el arrozal, la ciudad, los camarones y las hortalizas.',
    vegetacion: 'Pantano boscoso con Dipterocarpus alatus y formaciones de Typha, Phragmites y Pandanus, que pasaban a manglar hacia la costa. Hoy es casi todo arrozal y área urbana.',
    fauna: 'Mamíferos endémicos: Niviventer hinpoon, Leopoldamys neilli e Hipposideros halophyllus. En el pasado vivían acá el tigre, el elefante y el rinoceronte de Java. Aves: cigüeña picoabierta asiática (Anastomus oscitans) y la golondrina de río de ojos blancos (Pseudochelidon sirintarae).',
    suelos: 'En la llanura central baja hay limos cuaternarios de 15 a 30 m sobre arcillas marinas blandas, y en esas arcillas se formó pirita a partir de raíces de manglar. El resultado es suelo sulfatado ácido: Tailandia tiene unos 8.800 km² concentrados en esta llanura de unos 36.000 km², con pH de campo de 4,6 a 5,1 que cae a 3,5-3,7 cuando el suelo se seca al aire. HWSD v2 da Gleysols 37 % —30 % tiónicos—, Acrisols gleicos 28 %, Fluvisols éutricos 22 % en los albardones y Vertisols 5 %; SoilGrids da Fluvisols 57 % y Gleysols 15 %, pero no distingue los tiónicos. La regla de diseño que sigue de esto es concreta y es la versión local de «el agua manda»: no bajar el nivel freático por debajo de la capa pirítica y no exponer material sulfídico en excavaciones, porque drenarlo o removerlo libera ácido sulfúrico.',
    saberes: [],
    especies: [
      'Yang (Dipterocarpus alatus)',
      'Totora (Typha sp.)',
      'Carrizo (Phragmites sp.)',
      'Pandanos (Pandanus spp.)',
    ],
    cultivos: ['arroz', 'coco', 'platano', 'cana_azucar', 'batata', 'taro', 'caupi', 'chile_seco', 'cebolla', 'vetiver'],
    aptitud: [
      { uso: 'huerta', delta: -10, razon: 'Regla de acequia: el −25 del bioma acierta en el signo y se equivoca en la causa. No es lixiviación: es suelo sulfatado ácido, 30 % de Gleysols tiónicos en HWSD v2 y alrededor de 24 % según el mapeo tailandés, con pH de 3,5 a 3,7 en seco. La fracción de Acrisols gleicos es discutida —28 % contra 5 %—, así que el total honesto queda entre −7 y −15. Drenar para hacer huerta oxida la pirita.' },
    ],
    fuentes: [
      wwf('im0107', 'Chao Phraya freshwater swamp forests'),
      { label: 'Janjirawuttikul, Umitsu y Vijarnsorn 2010 — Paleoenvironment of acid sulfate soil formation in the Lower Central Plain of Thailand, Res. J. Environ. Sci. 4(4):336-358', url: 'https://scialert.net/fulltext/?doi=rjes.2010.336.358' },
      HWSD, SOILGRIDS, HENGL, PEATMAP, RESOLVE,
    ],
  },

  // TH · ECO_ID 225 · bioma 1 · confianza media
  // Única ficha del catálogo con `especies: []`: WWF no nombra ninguna planta
  // con nombre científico para IM0108. Ver el encabezado.
  chao_phraya_deciduo: {
    id: 'chao_phraya_deciduo',
    nombre: 'Bosques deciduos de la llanura del Chao Phraya',
    emoji: '🍂',
    color: '#8D6E63',
    resumen: 'Mosaico de parches de bosque húmedo deciduo a los dos lados del Chao Phraya, con afinidades florísticas con varias ecorregiones vecinas: unos 20.300 km². Llueven entre 1.000 y 1.100 mm al oeste y unos 1.300 mm al este, y el 80 % cae con el monzón del suroeste, de mayo a octubre. Hay karst calizo en las llanuras de Ratchaburi y Phetchaburi. Un 7 % está protegido.',
    vegetacion: 'Bosque húmedo deciduo en parches; sobre el karst de Ratchaburi y Phetchaburi persiste bosque más seco. La ficha de WWF de esta ecorregión no nombra especies dominantes, y por eso la lista de especies nativas va vacía en vez de con nombres deducidos de las ecorregiones vecinas. Las conversiones que WWF cuenta como amenaza principal son mandioca y caña de azúcar.',
    fauna: 'Elefante asiático, banteng, gibón de gorro (Hylobates pileatus), cocodrilo siamés (Crocodylus siamensis), faisán siamés (Lophura diardi), urraca de Indochina (Cissa hypoleuca), cigüeña lanuda (Ciconia episcopus), serau y el murciélago endémico Myotis rosseti.',
    suelos: 'Acá la premisa del nombre engaña: la ecorregión ocupa las terrazas y colinas lixiviadas que bordean la llanura, no el aluvión de creciente. HWSD v2 da Acrisols 62 %, Luvisols crómicos 12 %, Leptosols 10 % sobre el karst y Nitisols 7 %; SoilGrids coincide con Acrisols 66 %, Cambisols 19 % y Luvisols 7 %. Según FAO, en Acrisols la agricultura de bajos insumos rinde poco y prosperan los cultivos tolerantes a la acidez, que es exactamente la mandioca que se expandió acá.',
    saberes: [],
    especies: [],
    cultivos: ['yuca', 'cana_azucar', 'maiz_tropical', 'mijo', 'sorgo', 'mani', 'caupi', 'sesamo', 'batata', 'guandul', 'gliricidia', 'vetiver'],
    aptitud: [
      { uso: 'huerta', delta: -15, razon: 'Regla de acequia: las dos bases coinciden en que dominan los Acrisols —62 % en HWSD v2 y 66 % en SoilGrids—, suelos ácidos lixiviados de terraza y colina. El −25 del bioma exagera poco; el 20 % de Luvisols y Nitisols es lo que modera el valor.' },
    ],
    fuentes: [wwf('im0108', 'Chao Phraya lowland moist deciduous forests'), HWSD, SOILGRIDS, HENGL, FAO_SUELOS, RESOLVE],
  },

  // KH · ECO_ID 285 · bioma 1 · confianza media
  pantanos_tonle_sap: {
    id: 'pantanos_tonle_sap',
    nombre: 'Bosques inundables del Tonlé Sap',
    emoji: '🐟',
    color: '#4DB6AC',
    resumen: 'Llanura de inundación del Tonlé Sap, en Camboya: unos 25.900 km², de los cuales un 17 % es agua libre del lago. La mayor parte queda bajo agua al menos seis meses, de agosto a enero o febrero, y el bosque enano pantanoso, de seis a ocho meses. La estructura de la vegetación depende sobre todo de la microvariación de humedad del suelo y del pulso de inundación. Queda muy poco bosque en estado prístino.',
    vegetacion: 'Matorral de árboles bajos con euforbiáceas, fabáceas y combretáceas, Barringtonia acutangula y Terminalia cambodiana, endémica local. El bosque enano pantanoso lo dominan Barringtonia acutangula y Diospyros cambodiana. Tiene la invasora Mimosa pigra.',
    fauna: 'Gibón de gorro, tigre, cuón, oso malayo, pantera nebulosa, leopardo y banteng. Aves: grulla sarus oriental (Grus antigone), ibis de hombros blancos (Pseudibis davisoni) e ibis gigante (Thaumatibis gigantea).',
    suelos: 'Aluvión lacustre-fluvial. HWSD v2 da Gleysols 71 % —58 % éutricos y 12 % tiónicos— con Fluvisols éutricos 25 % y Acrisols 3 %; SoilGrids da Fluvisols 78 %, Acrisols 12 % y Cambisols 5 %, y PEATMAP no registra turba. La fertilidad no es el problema: el limitante es la inundación de seis a ocho meses. La huerta cabe en la ventana de bajante o sobre bordos altos, y ese diseño con el pulso del agua es lo que hay que resolver acá, no la enmienda.',
    saberes: [],
    especies: [
      'Barringtonia de río (Barringtonia acutangula)',
      'Ébano de Camboya (Diospyros cambodiana)',
      'Terminalia cambodiana',
    ],
    cultivos: ['arroz', 'maiz_tropical', 'batata', 'sesamo', 'caupi', 'mani', 'chile_seco', 'cebolla', 'platano', 'vetiver'],
    aptitud: [
      { uso: 'huerta', delta: -5, razon: 'Regla de acequia: aluvión lacustre-fluvial casi sin lixiviación, así que el −25 del bioma no aplica. Las dos bases coinciden y lo que queda negativo es el 12 % de Gleysols tiónicos de HWSD v2. El limitante real es la inundación de seis a ocho meses, que no es fertilidad y por eso no está en este número.' },
    ],
    fuentes: [wwf('im0164', 'Tonle Sap freshwater swamp forests'), HWSD, SOILGRIDS, HENGL, PEATMAP, RESOLVE],
  },

  // VN · ECO_ID 266 · bioma 1 · confianza media
  pantanos_rio_rojo: {
    id: 'pantanos_rio_rojo',
    nombre: 'Pantanos del río Rojo',
    emoji: '🌾',
    color: '#7CB342',
    resumen: 'Pantanos de agua dulce del curso inferior del río Rojo, en el norte de Vietnam: unos 10.700 km². El pantano boscoso crecía sobre suelos minerales inundados de forma permanente o estacional, en franjas de hasta 5 km a lo largo de los ríos o alrededor de lagos. Está casi totalmente desmontado para agricultura y asentamientos, y no tiene áreas protegidas.',
    vegetacion: 'Según los registros históricos que cita WWF, la comunidad original pudo haber estado dominada por Melaleuca, sin especie confirmada. Casi no queda bosque pantanoso en pie.',
    fauna: 'Sin aves ni mamíferos endémicos. Históricamente sostenía gran diversidad de peces de agua dulce, aves y mamíferos.',
    suelos: 'HWSD v2 da Gleysols 51 % —46 % éutricos y 6 % tiónicos—, Fluvisols éutricos 31 %, Technosols 8 % (suelo urbano) y Acrisols 8 %; SoilGrids da Cambisols 64 %, Acrisols 28 % y Fluvisols 8 %, y PEATMAP no registra turba. Es aluvión deltaico fértil, con la misma cautela que el Chao Phraya por el 6 % de Gleysols tiónicos: al excavar o bajar la napa, ojo con exponer material sulfídico.',
    saberes: [],
    especies: [
      'Melaleuca (Melaleuca sp.)',
    ],
    cultivos: ['arroz', 'maiz_tropical', 'batata', 'taro', 'cebolla', 'chile_seco', 'caupi', 'sesamo', 'platano', 'vetiver'],
    aptitud: [
      { uso: 'huerta', delta: -5, razon: 'Regla de acequia: aluvión deltaico con Gleysols y Fluvisols éutricos dominantes, así que el −25 del bioma no aplica. Las dos bases coinciden en −5: sólo 8 % de Acrisols y 6 % de Gleysols tiónicos entran como limitante severa.' },
    ],
    fuentes: [wwf('im0147', 'Red River freshwater swamp forests'), HWSD, SOILGRIDS, HENGL, PEATMAP, RESOLVE],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // La Sonda — Sumatra, Java, Bali y el suroeste de Borneo
  // ─────────────────────────────────────────────────────────────────────────

  // ID · ECO_ID 278 · bioma 1 · confianza media
  sumatra_bajo: {
    id: 'sumatra_bajo',
    nombre: 'Selvas bajas de Sumatra',
    emoji: '🌳',
    color: '#1B5E20',
    resumen: 'Tierras bajas de Sumatra, con Simeulue, Nias y casi toda Bangka: unos 260.000 km². Clima tropical húmedo, con cerca de 6.000 mm al oeste de Barisan y más de 2.500 mm al este, y casi nunca más de tres meses secos seguidos. Hacia 1997 quedaba alrededor del 40 %, con una pérdida de unos 2.800 km² por año entre 1985 y 1997.',
    vegetacion: 'Selva de dipterocarpáceas con emergentes de hasta 70 m: Dipterocarpus, Parashorea, Shorea y Dryobalanops, con 111 especies de la familia, 6 de ellas endémicas. También hay bosques de ulin (Eusideroxylon zwageri) y más de 100 especies de Ficus. Crecen acá Rafflesia arnoldii, la flor más grande del mundo, y Amorphophallus titanum.',
    fauna: 'Rinoceronte de Sumatra (Dicerorhinus sumatrensis), tapir malayo (Tapirus indicus), elefante asiático (Elephas maximus), tigre de Sumatra (Panthera tigris), orangután, siamang (Hylobates syndactylus) y pantera nebulosa. Más de 450 aves, entre ellas 10 cálaos y el argos real (Argusianus argus).',
    suelos: 'WWF describe como predominantes los suelos podzólicos, asociados con litosoles, y rendzinas sobre las calizas del norte; en la nomenclatura indonesia antigua, «podzólico» es un suelo ácido lixiviado, aproximadamente Ultisol. HWSD v2 lo confirma: Acrisols 47 %, Umbrisols ácricos 17 %, Fluvisols 7,5 %, Ferralsols 6 % e Histosols 2,6 %; SoilGrids da Ferralsols 49 %, Histosols 19 %, Nitisols 15 % y Acrisols 9 %. Lo importante para este lote es lo que no hay: los Andosols son el 0,1 % en SoilGrids y no figuran entre los grupos principales de HWSD. La fertilidad volcánica de Sumatra está en Barisan y no baja a estas tierras bajas. Según FAO, en Acrisols la agricultura de bajos insumos rinde poco y prosperan los cultivos tolerantes a la acidez.',
    saberes: [],
    especies: [
      'Keruing (Dipterocarpus spp.)',
      'Meranti (Shorea spp.)',
      'Alcanforero de Borneo (Dryobalanops spp.)',
      'Ulin (Eusideroxylon zwageri)',
      'Rafflesia (Rafflesia arnoldii)',
      'Aro gigante (Amorphophallus titanum)',
    ],
    cultivos: ['arroz', 'coco', 'platano', 'cacao', 'cana_azucar', 'taro', 'name', 'yuca', 'caupi', 'guandul', 'gliricidia', 'crotalaria', 'vetiver', 'pasto_elefante'],
    aptitud: [
      { uso: 'huerta', delta: -20, razon: 'Regla de acequia, y acá el −25 del bioma es casi correcto: la premisa volcánica del lote no se sostiene en esta ecorregión. Tres fuentes coinciden en suelos lixiviados —WWF con podzólicos, HWSD v2 con 72 % entre Acrisols, Umbrisols ácricos y Ferralsols, SoilGrids con 58 %—. Queda −20 y no −25 por el 7-8 % de Fluvisols de las vegas.' },
    ],
    fuentes: [wwf('im0158', 'Sumatran lowland rain forests'), HWSD, SOILGRIDS, HENGL, WRB, FAO_SUELOS, SUKARMAN, RESOLVE],
  },

  // ID · ECO_ID 279 · bioma 1 · confianza baja
  sumatra_montano: {
    id: 'sumatra_montano',
    nombre: 'Selvas montanas de Barisan',
    emoji: '⛰️',
    color: '#33691E',
    resumen: 'Bosques por encima de 1.000 m a lo largo de la cordillera de Barisan, que recorre toda la costa oeste de Sumatra: unos 73.000 km². Llueven más de 2.500 mm al año y casi nunca hay más de tres meses secos seguidos. Es la ecorregión mejor conservada del lote, con alrededor de 40 % protegido, incluido Kerinci-Seblat. Por su posición sobre la divisoria de la isla es cabecera de las cuencas de las dos vertientes.',
    vegetacion: 'El montano bajo tiene fagáceas y lauráceas: Lithocarpus, Quercus, Castanea y Cinnamomum. El montano alto es un bosque enano o élfico con coníferas como Dacrycarpus imbricatus y ericáceas (Rhododendron, Vaccinium). En el piso subalpino hay árboles bajos con gramíneas (Agrostis, Festuca), juncos y ciperáceas.',
    fauna: 'Siete mamíferos endémicos, entre ellos el langur de Thomas (Presbytis thomasi), el conejo de Sumatra (Nesolagus netscheri) y Mus crociduroides, además del tigre y el rinoceronte de Sumatra y el serau (Capricornis sumatraensis). Ocho aves endémicas, como el faisán de Sumatra (Lophura hoogerwerfi), el cuco terrestre de Sumatra (Carpococcyx viridis) y Cochoa beccarii.',
    suelos: 'Barisan es un cinturón de plegamiento con vulcanismo de los últimos 25 millones de años, y aun así WWF describe como predominantes los suelos podzólicos, o sea lixiviados. HWSD v2 da Umbrisols 65 % —40 % ácricos y 22 % cámbicos—, Andosols 18 % y Acrisols 5 %; SoilGrids da Cambisols 37 %, Andosols 32 % y Ferralsols 28 %. Los Andosols son reales pero no dominan: están en los conos activos. Sumatra concentra el 48 % de los Andosols de Indonesia, unos 2,6 millones de ha, y el 62 % de los suelos volcánicos del país está sobre pendientes de más del 30 %. Advertencia de escala: esta ficha promedia conos fértiles con laderas de Umbrisols ácricos, y donde el predio caiga sobre un cono activo el valor real está más cerca de 0.',
    saberes: [],
    especies: [
      'Podocarpo (Dacrycarpus imbricatus)',
      'Robles tropicales (Lithocarpus spp., Quercus spp.)',
      'Canelos (Cinnamomum spp.)',
      'Rododendros (Rhododendron spp.)',
      'Rafflesia (Rafflesia arnoldii)',
    ],
    cultivos: ['cafe', 'papa', 'cebolla', 'zapallo_milpa', 'taro', 'batata', 'maiz_tropical', 'poroto_trepador', 'vetiver', 'trebol_blanco'],
    aptitud: [
      { uso: 'huerta', delta: -15, razon: 'Regla de acequia, con desempate por WWF, que nombra suelos podzólicos: la cordillera volcánica no es un bloque andosólico. HWSD v2 da 50 % lixiviado —Umbrisols ácricos sobre todo— contra 18 % de Andosols; SoilGrids daría −5 con 28 %. Confianza baja a propósito: el promedio de esta ficha borra la diferencia entre el cono y la ladera, y la pendiente agrava el límite.' },
    ],
    fuentes: [wwf('im0159', 'Sumatran montane rain forests'), HWSD, SOILGRIDS, HENGL, WRB, SUKARMAN, RESOLVE],
  },

  // ID · ECO_ID 277 · bioma 1 · confianza baja
  /**
   * El 280 es la turbera de Sumatra, y no es el 277.
   *
   * Dos polígonos vecinos con nombre casi igual —«Sumatran freshwater swamp» y
   * «Sumatran peat swamp»— y el agua en lugares distintos: en el 277 viene del
   * río y de la lluvia, en el 280 está en el suelo. Lo que decide el uso acá no es
   * la fertilidad: es la napa.
   */
  pantanos_turba_sumatra: {
    id: 'pantanos_turba_sumatra',
    nombre: 'Turberas de Sumatra',
    emoji: '\u{1F33F}',
    color: '#47765A',
    resumen: '87.710 km² sobre la costa sudoriental de Sumatra. Bosque pantanoso mixto y bosque de bintangur sobre turba de varios metros, localmente de más de 30.000 años, con el dosel más bajo y los árboles más finos hacia el interior de las cúpulas. El drenaje, la tala y la quema para palma aceitera transformaron grandes áreas y alimentaron los incendios de turba que en 2015 cerraron escuelas y aeropuertos de toda la región.',
    vegetacion: 'El bosque permanece anegado gran parte del año sobre arcillas ácidas y turba de hojarasca que se descompone lentamente. En el bosque mixto, Koompassia malaccensis, Durio lowianus, Gonystylus bancanus, Shorea teysmanniana, Tetramerista glabra y Swintonia glauca; los bosques de bintangur, dominados por Calophyllum lowii, ocupan la turba más profunda y alejada de los ríos. Koompassia y Durio arman el dosel ribereño, y Shorea, Palaquium y Swintonia el del interior. One Earth no publica un rango de lluvia ni un calendario de meses secos para la ecorregión.',
    fauna: 'Más de 220 especies de aves, entre ellas la cigüeña de Storm, el pato de alas blancas y la cigüeña lechosa. Gibón de manos blancas, siamang, tigre de Sumatra en baja densidad, oso malayo y varias nutrias; las arborícolas, los carnívoros grandes y las nutrias dependen de que el bosque siga inundado.',
    suelos: 'Orgánicos y ácidos, saturados la mayor parte del año, con turba de varios metros. La fuente distingue turba ribereña de turba interior más profunda pero no dice qué proporción del polígono es cada una, y no se pudo resumir HWSD v2, SoilGrids ni PEATMAP sobre el 280: no se hereda el reparto del 277, que es muy distinto. Lo que sí hay es el número que decide: el límite crítico de napa en turba es de 40 cm por reglamento indonesio (PP 57/2016), y el estudio de campo de Perigi midió 45-47 cm en agosto-septiembre —ya pasado el límite— sin bloqueo de canales, con la napa bajando más cuanto más lejos del canal. Esa medición es de un lote piloto de unas 10 ha y no representa la ecorregión.',
    saberes: [],
    especies: [
      'Tualang (Koompassia malaccensis)',
      'Durio de Low (Durio lowianus)',
      'Ramin (Gonystylus bancanus)',
      'Bintangur (Calophyllum lowii)',
      'Meranti de turbera (Shorea teysmanniana)',
      'Tetramerista (Tetramerista glabra)',
      'Swintonia (Swintonia glauca)',
    ],
    cultivos: ['arroz'],
    aptitud: [
      { uso: 'huerta', delta: -25, razon: 'Se confirma el −25 del bioma húmedo pero por otro mecanismo: acá la limitante no es la pérdida de bases por lixiviación sino que una huerta convencional pide bajar la napa, y airear turba la oxida. Medido en plantaciones drenadas del Sudeste Asiático: 142 cm de hundimiento en los primeros cinco años y unos 5 cm por año después, con el 92 % del acumulado por oxidación a los dieciocho años. El número no se extrapola a un predio sin suelo orgánico ni a cultivos paludícolas sin drenaje.' },
      { uso: 'forestal', delta: 0, razon: 'Se cancela el +20 del bioma húmedo. Ese +20 dice que el sistema que sostiene el bioma es agroforestal de varios estratos, y en turba eso sigue siendo cierto sólo si la napa no baja: el límite crítico son 40 cm y el reglamento indonesio lo fija. Lo que se cancela es la lectura de que el puntaje habilita el camino habitual para llegar ahí, que es drenar: Hooijer et al. miden que el hundimiento y la pérdida de carbono siguen siendo considerables incluso con la napa más alta que una plantación puede sostener. La versión que funciona es paludícola —sagú y jelutong, que todavía no tienen id en el catálogo—, y el jelutong tiene su evidencia adentro de este mismo polígono: la concesión de Jambi que plantó 1.769 ha de Dyera polyphylla sobre turba sin drenar está al lado del Parque Nacional de Berbak, que da 280, y creció bien; de esas 1.769 ha quedan unas 200, porque el fuego se llevó 7.000 ha de la concesión en 1997 y otras 5.000 en 2003, o sea que lo que decide no es la tolerancia de la especie sino el fuego del paisaje de alrededor— y la app no tiene cómo saber si el predio va a drenar, así que no regala el positivo.' },
    ],
    fuentes: [ONE_EARTH_280, IMANUDIN, CAHYA, HOOIJER, TATA_JELUTONG, RESOLVE],
  },

  /**
   * El 286 es la turbera del Tonlé Sap, y tampoco es el 285.
   *
   * Y acá hay una vuelta más: la propia fuente dice que el polígono es un
   * **mosaico** y no una turbera continua —hay humedales de gramíneas sobre
   * arcillas aluviales fértiles—, así que ninguno de los dos números se puede
   * leer como si todo el polígono fuera Histosol.
   */
  pantanos_tonle_sap_mekong_turba: {
    id: 'pantanos_tonle_sap_mekong_turba',
    nombre: 'Turberas del Tonlé Sap y el Mekong',
    emoji: '\u{1F33F}',
    color: '#47765A',
    resumen: '29.450 km² en Camboya y Vietnam, alrededor del Tonlé Sap y a lo largo de sus conexiones con el Mekong, con extensiones hacia Haut Chhlong y Blao. Mezcla bosque pantanoso de agua dulce somera, humedales de gramíneas sobre arcillas aluviales y sectores de bosque de turbera. One Earth la describe como un remanente muy transformado: grandes áreas fueron drenadas y convertidas.',
    vegetacion: 'En el anillo exterior, con drenaje deficiente y agua somera estancada, la anoxia acumula materia orgánica; la formación boscosa más extendida la dominan Livistona cochinchinensis y árboles de Eugenia, Elaeocarpus y Calophyllum. En el mosaico hay áreas extensas de ciperáceas y gramíneas altas —Phragmites karka, Saccharum arundinaceum, Coix gigantea— sobre arcillas aluviales fértiles. Detrás de los manglares del delta, los bosques de Melaleuca retienen agua y frenan la acidificación. One Earth los cita como Melaleuca leucadendron, pero esa identificación para Indochina es dudosa: Kew acepta Melaleuca cajuputi como nativa de Camboya y Vietnam. El régimen sigue el pulso monzónico del sistema Tonlé Sap-Mekong y la fuente no da serie local de lluvia ni calendario de meses secos.',
    fauna: 'One Earth no da un total de mamíferos ni de aves. Señala desaparecidos localmente el búfalo de agua silvestre, el ciervo de Eld, el ciervo porcino indochino y el banteng, y que la nutria de nariz peluda persiste; los carrizales son hábitat de grulla sarus oriental, ibis gigante, ibis de hombros blancos e ibis cabecinegro.',
    suelos: 'Es un mosaico y no una turbera continua, y eso cambia cómo se lee todo lo demás: la fuente vincula la turba al anegamiento somero, al drenaje pobre y a la descomposición lenta, pero identifica también humedales de gramíneas asentados sobre arcillas aluviales fértiles. No se pudo verificar un porcentaje de Histosols en HWSD v2 ni en SoilGrids, ni de turba en PEATMAP, para el polígono 286: no se sustituye por el del vecino 285 ni por dato nacional, y tampoco hay cuantificación de suelos tiónicos ni del cambio de pH que provocan las zanjas. La evidencia de arroz de recesión es de campos del área de Krong Stueng Saen, no una prueba de que todo el 286 se cultive sin drenar.',
    saberes: [],
    especies: [
      'Palma de abanico indochina (Livistona cochinchinensis)',
      'Carrizo gigante (Phragmites karka)',
      'Caña silvestre (Saccharum arundinaceum)',
      'Coix gigante (Coix gigantea)',
      'Melaleuca de hoja estrecha (Melaleuca cajuputi)',
      'Elaeocarpus de Griffith (Elaeocarpus griffithii)',
      'Barringtonia de frutos agudos (Barringtonia acutangula)',
    ],
    cultivos: ['arroz'],
    aptitud: [
      { uso: 'huerta', delta: -25, razon: 'Se confirma el −25 del bioma húmedo pero por el mosaico hidrológico y no por lixiviación: el arroz de recesión se puede sembrar tras la bajante en las llanuras aluviales, mientras que habilitar huerta en el sector de turba con zanjas airea el perfil orgánico y arranca una subsidencia que no se revierte —142 cm en cinco años y unos 5 cm por año después en plantaciones drenadas de la región—. El puntaje no convierte el polígono entero en Histosol: el predio se evalúa por su suelo y su napa medidos.' },
      { uso: 'forestal', delta: 0, razon: 'Se cancela el +20 del bioma húmedo, con la misma razón que en la turbera de Sumatra y una salvedad propia. El +20 dice que el sistema del bioma es agroforestal de varios estratos, y sobre turba eso vale sólo sin bajar la napa; lo que no se puede regalar es el positivo, porque la app no sabe si el predio cae en el sector de turba o en las arcillas aluviales, y en el primero el camino habitual para plantar es drenar. En las arcillas del mosaico el +20 sería correcto, así que acá el cero es una abstención por no poder distinguir dónde cae el predio, no un veredicto sobre todo el polígono.' },
    ],
    fuentes: [ONE_EARTH_286, TONLE_SAP_ARROZ, KEW_MELALEUCA, HOOIJER, RESOLVE],
  },

  /**
   * El 221 es la turbera de Borneo, y lo primero de la ficha es **dónde no
   * está**.
   *
   * El nombre invita a leerlo como «las turberas de Borneo», y el polígono no
   * es eso: son veintinueve parches de la franja costera de toda la isla más
   * los dos complejos de lagos interiores, el del Mahakam y el del Kapuas. Las
   * cúpulas grandes de Kalimantan central —Sebangau, Mawas— caen en el 273 y en
   * el 281, y el Parque Nacional Tanjung Puting está repartido entre cuatro
   * ecorregiones, con sólo su sector sur acá. Eso importa en los dos sentidos:
   * un predio sobre turba profunda de Kalimantan central no recibe esta ficha, y
   * las cifras que las fuentes dan «de Tanjung Puting» no son de este polígono.
   *
   * La otra mitad de la ficha es el espesor, porque es lo que decide si la
   * alternativa paludícola rinde o no, y está medido adentro del polígono.
   */
  pantanos_turba_borneo: {
    id: 'pantanos_turba_borneo',
    nombre: 'Turberas de Borneo',
    emoji: '\u{1F33F}',
    color: '#47765A',
    resumen: '67.620 km² repartidos en veintinueve parches: la franja costera de Borneo —Indonesia, Malasia y Brunéi, los tres confirmados contra el polígono— y los complejos de lagos interiores del Mahakam y del Kapuas. One Earth dice que la turba puede pasar de 20 m, que alrededor del 14 % de la ecorregión está protegido y que la mayor parte de las turberas fue drenada y quemada. El polígono no es la suma de las turberas de la isla: las cúpulas grandes de Kalimantan central —Sebangau, Mawas— dan 273 y 281, y el Parque Nacional Tanjung Puting está repartido entre cuatro ecorregiones, con sólo su sector sur acá.',
    vegetacion: 'Bosque anegado la mayor parte del año sobre arcillas ácidas, donde la anoxia frena la descomposición de la hojarasca. El dosel lo dominan Gonystylus bancanus, Dactylocladus stenostachys, Copaifera palustris y seis especies de Shorea, con Shorea albida formando a veces rodales puros; en el norte de la isla Shorea se reemplaza por Dacrydium beccarii y Casuarina. En los estratos medio e inferior, Alangium havilandii, Blumeodendron tokbrai, Ctenolophon parvifolius, dos Diospyros, Kokoona ovatolanceolata y Palaquium cochleariifolium. Pandanus ridleyi y Pandanus brevifolius aparecen donde la turba es más somera, y crecen más de treinta especies de palmera. De la fisonomía lo único medido viene de una cúpula intacta del noroeste de Borneo relevada con LiDAR aéreo: sobre un gradiente de 4 m de altura de cúpula, hacia el interior sube la densidad de tallos y bajan la altura del dosel, el área de copa y su rugosidad, con 217,7 ± 28,3 Mg C/ha de biomasa aérea medida en el terreno y 222,4 ± 24,4 estimados para toda la cúpula, más de lo publicado antes para turbera y para selva tropical en general. Ese gradiente es de altura de cúpula y no de espesor de turba, y los propios autores avisan que acá la altura de dosel que ve el LiDAR no predice bien la biomasa: su coeficiente de variación es 0,08, tres veces menor que el del diámetro de los tallos.',
    fauna: 'One Earth señala densidades muy altas de primates endémicos donde la turbera sigue intacta: orangután de Borneo (Pongo pygmaeus), mono narigudo (Nasalis larvatus), langur bandeado de Borneo (Presbytis chrysomelas), langur rojo y un gibón que la página llama «southern Bornean gibbon». A ese nombre la ficha no le pone binomial, porque los dos candidatos son especies distintas: Hylobates albibarbis, que ITIS llama gibón de barba blanca de Borneo y cuyos registros con coordenada en GBIF se centran en el sur de la isla, e Hylobates muelleri, el gibón de Müller, cuyos registros se centran en el este. También varios félidos, entre ellos la pantera nebulosa de la Sonda (Neofelis diardi), endémica, y el gato cabeciplano. La diversidad de aves es más baja que en la selva de tierra firme, y el número que suele citarse —más de 200 especies— es del Parque Nacional Tanjung Puting, que está repartido entre cuatro ecorregiones. En los ríos y caños, arowana asiático (Scleropages formosus), nutrias, falso gavial y cocodrilos.',
    suelos: 'Histosols: turba ácida, saturada y pobre en oxígeno sobre arcillas, y el espesor es el dato que decide todo lo demás. Está medido adentro del polígono y en los dos extremos del gradiente. Tierra adentro, en la cúpula al sur de Putussibau, Kapuas superior: 2-4 m en el borde y unos 17-18 m en el centro, con un máximo barrenado de 18 m y una media modelada de 5,16 ± 2,66 m sobre 3.833 km², que dan 2.790 ± 1.440 Mg C/ha —más del doble que la turba indonesia promedio y más que la boreal, de 600 a 700, o que la turba forestada más densa del Amazonas, 1.390—. En la costa, en Rasau Jaya, delta del Kapuas: 4-6 m donde la cúpula quedó intacta, con más del 90 % de materia orgánica, y menos de 1 m con apenas 20-30 % de orgánico —técnicamente ya no es turba— en los seis kilómetros del sur que el programa de transmigración de los años setenta cultivó y quemó. Una síntesis de quince perfiles de Kalimantan promedia 444 cm en la turba costera contra 774 cm en la interior; de sus cuatro regiones, Sentarum y el lago Siran caen adentro del 221 y Mempawah no, así que ese promedio mezcla adentro y afuera del polígono. No se pudo resumir HWSD v2, SoilGrids ni PEATMAP sobre el 221: no se afirma un porcentaje de Histosols y no se hereda el reparto del 219 ni del 273. Lo que sí hay es el rango de napa que publica esa misma síntesis: en turba tropical sin drenar la napa va de 5 a 50 cm y en turba drenada de 60 a 90 cm, contra el límite crítico de 40 cm que el reglamento indonesio PP 57/2016 fija para la turba. O sea que una turba drenada está pasada del límite por definición y no por accidente. Y hay un dato de agua que no es de suelo y vale para el diseño: la mitad de la cúpula de Putussibau está por debajo del lecho del Kapuas, y el humedal del Kapuas superior guarda alrededor del doble del volumen de agua que el propio río y sus lagos de planicie. La turba no está al lado del agua: es el almacenamiento.',
    saberes: [],
    especies: [
      'Ramin (Gonystylus bancanus)',
      'Shorea de turbera (Shorea albida)',
      'Dactiloclado (Dactylocladus stenostachys)',
      'Copaifera de turbera (Copaifera palustris)',
      'Alangio de Borneo (Alangium havilandii)',
      'Kokoona (Kokoona ovatolanceolata)',
      'Pandano de turba somera (Pandanus ridleyi)',
      'Dacrydium de Borneo (Dacrydium beccarii)',
    ],
    aptitud: [
      { uso: 'huerta', delta: -25, razon: 'Se confirma el −25 del bioma húmedo pero por el mismo mecanismo que en la turbera de Sumatra y no por lixiviación: la limitante no es la pérdida de bases sino que una huerta convencional pide bajar la napa, y airear turba la oxida. Medido en plantaciones drenadas del Sudeste Asiático: 142 cm de hundimiento en los primeros cinco años y unos 5 cm por año después, con el 92 % del acumulado por oxidación a los dieciocho años. Acá se le puede poner número a la napa: sin drenar la turba tropical está entre 5 y 50 cm y drenada entre 60 y 90, contra un límite crítico reglamentario de 40 cm, así que el drenaje de huerta no se acerca al límite, lo pasa. Y la pérdida no termina en el predio: cada hectárea de turba perdida libera unos 2.800 Mg C, y la caída de captura de las turberas drenadas de Kalimantan es de 32,4 Mt C por año, unas 47,5 veces la caída natural de los últimos cuatro mil años. El número no se extrapola a un predio sin suelo orgánico ni a cultivos paludícolas sin drenaje.' },
      { uso: 'forestal', delta: 0, razon: 'Se cancela el +20 del bioma húmedo, y acá por primera vez con la alternativa medida adentro del mismo polígono. El +20 dice que el sistema que sostiene el bioma es agroforestal de varios estratos, y sobre turba eso vale sólo si la napa no baja; lo que se cancela es la lectura de que el puntaje habilita el camino habitual para llegar ahí, que es drenar. La versión paludícola existe y está medida en Mukah, Sarawak, adentro de esta ecorregión: en turba somera —de 0,5 a 1,5 m según la definición de Sarawak—, sin drenaje artificial y con la napa unos 10 cm abajo de la superficie, más del 80 % de las palmas de sagú formó tronco a los 5-6 años y maduró a los 10-11, con 8 m de tronco y 45 cm de diámetro, sin una sola aplicación de fertilizante. En turba profunda no: con drenaje mínimo y la napa alta todo el año, apenas un 20 % formó tronco a los 10-15 años y ninguna maduró; con inundación estacional de más de 1 m, menos del 10 % a los ocho años. Lo que separa los dos resultados es el espesor y no el agua, porque en turba somera la raíz llega al subsuelo mineral y come de ahí mientras la turba profunda es extremadamente pobre en macro y micronutrientes. Por eso el cero y no un positivo: la app no sabe si el predio cae en el borde somero o en la cúpula, y en la cúpula no hay versión que funcione sin drenar.' },
    ],
    fuentes: [ONE_EARTH_221, RUWAIMANA, ANSHARI_2026, NGUYEN_LIDAR, JONG_SAGU, TATA_JELUTONG, HOOIJER, GBIF_NOMBRES, RESOLVE],
  },

  /**
   * El 264 es la cuarta turbera del conjunto, y la que se distingue por lo que
   * tiene **abajo**: arcilla marina sulfídica.
   *
   * Eso corta para los dos lados y las dos puntas están en la ficha. Drenar acá
   * no sólo oxida la turba: acerca el aire a los sulfuros de la arcilla, que es
   * la receta de un suelo sulfatado ácido. Y al mismo tiempo, el sagú está
   * reportado creciendo sano justamente sobre suelos minerales sulfídicos de pH
   * extremadamente bajo.
   *
   * Dos cosas de nomenclatura que la fuente trae mal y que acá quedan escritas
   * para que nadie las copie de nuevo: One Earth escribe «S. teysmaniana» con
   * una n de menos —es *teysmanniana*, y Kew la pasó al género *Rubroshorea*
   * mientras el backbone de GBIF la sigue aceptando en *Shorea*— y
   * «Crytostachys renda» por *Cyrtostachys renda*. Y una que no es grafía:
   * *Pandanus atrocarpus*, que la página cita como pandano de la turbera, es
   * **sinónimo**; el nombre aceptado es *Benstonea atrocarpa*.
   */
  pantanos_turba_malaca: {
    id: 'pantanos_turba_malaca',
    nombre: 'Turberas de la península malaya',
    emoji: '\u{1F33F}',
    color: '#47765A',
    resumen: '3.630 km² en siete parches sobre las dos costas de la península malaya, todos en Malasia: el mayor en la costa oriental, en Pahang, y el segundo en la occidental, en el norte de Selangor, los dos confirmados contra el polígono. One Earth dice que casi todos los remanentes están talados o degradados y que queda muy poco bosque prístino, y le pone nivel de protección 1 sobre 10 —que es el porcentaje de la meta de la Red de Seguridad Global y no el porcentaje protegido—. Lo que distingue a esta turbera de las otras tres del conjunto es lo que hay abajo: arcilla marina sulfídica.',
    vegetacion: 'Bosque de tierras bajas permanentemente anegado sobre turba de hojarasca semidescompuesta, con árboles de raíces zancudas, contrafuertes y neumatóforos, y dosel en tres estratos. Comparte la mayoría de sus especies con la selva baja vecina —Koompassia malaccensis, Durio carinatus, Bhesa paniculata, Shorea platycarpa, Shorea teysmanniana, Shorea uliginosa, Stemonurus scorpioides y otras—, y las que One Earth da como restringidas a la turbera son siete: Gonystylus bancanus, Macaranga pruinosa, Campnosperma coriaceum, Blumeodendron tokbrai, Parartocarpus venenosus, Ixora grandiflora y Pternandra galeata. Son comunes la palma lacre Cyrtostachys renda y los rodales del pandano Benstonea atrocarpa, y los Ficus estranguladores del borde dan fruto a aves, mamíferos y hasta a peces cuando cae al agua. Donde se taló quedan rodales puros de Macaranga pruinosa y Cratoxylum arborescens. One Earth no publica rango de lluvia ni calendario de meses secos para la ecorregión.',
    fauna: 'Casi toda fauna de selva baja que también entra acá: tigre —al que la página nombra sin subespecie—, tapir malayo (Tapirus indicus), leopardo (Panthera pardus) y pantera nebulosa, más tres nutrias, la de nariz peluda (Lutra sumatrana), la lisa y la de uñas chicas, y el binturong, el civeta arborícola grande que casi no baja al suelo y al que por eso mismo la tala amenaza. Los relevamientos contaron 194 especies de aves en turbera talada, de ellas 15 de humedal y 29 migratorias, y la propia página avisa que en bosque intacto el número sería mayor.',
    suelos: 'Histosols orgánicos, ácidos y pobres en nutrientes, con agua negra de taninos a pH 2,9-4,5, y abajo arcilla marina sulfídica o aluvión fluvial. Ese sustrato es lo propio de esta ficha y corta para los dos lados. Drenar turba la oxida y la hunde —142 cm en cinco años y unos 5 cm por año después en plantaciones drenadas de la región, con el 92 % del hundimiento por oxidación a los dieciocho años—, y acá el drenaje además acerca el aire a los sulfuros de la arcilla, que es como se fabrica un suelo sulfatado ácido. One Earth describe la acidez natural del agua pero no cuantifica cuánto baja el pH al oxidarse los sulfuros, ni en cuánto tiempo, ni con qué se corrige, y no se traslada acá el 12 % de Gleysols tiónicos que HWSD v2 da para el 285, que es otro polígono y otra cuenca. Tampoco se pudo resumir HWSD v2, SoilGrids ni PEATMAP sobre el 264: no hay porcentaje de Histosols ni medición de espesor para este polígono, y no se hereda el reparto del 265. Del otro lado, el mismo sustrato es donde una de las dos especies paludícolas anda bien: el sagú crece sano sobre suelos minerales sulfídicos de pH extremadamente bajo en Batu Pahat y en la estación de Rampangi, sobre suelo sulfatado ácido, aunque eso los autores lo reportan como observación propia y no como ensayo.',
    saberes: [],
    especies: [
      'Ramin (Gonystylus bancanus)',
      'Macaranga de turbera (Macaranga pruinosa)',
      'Campnosperma de turbera (Campnosperma coriaceum)',
      'Blumeodendron (Blumeodendron tokbrai)',
      'Parartocarpus (Parartocarpus venenosus)',
      'Ixora de turbera (Ixora grandiflora)',
      'Pternandra (Pternandra galeata)',
      'Palma lacre (Cyrtostachys renda)',
      'Pandano de turbera (Benstonea atrocarpa)',
    ],
    aptitud: [
      { uso: 'huerta', delta: -25, razon: 'Se confirma el −25 del bioma húmedo pero por dos mecanismos encadenados, y ninguno es la lixiviación. El primero es el de todas las turberas: una huerta convencional pide bajar la napa, airear turba la oxida, y eso está medido en 142 cm de hundimiento en los primeros cinco años y unos 5 cm por año después, con el 92 % del acumulado por oxidación a los dieciocho años. El segundo es propio de acá: debajo de la turba hay arcilla marina sulfídica, así que el mismo drenaje que oxida la turba expone los sulfuros y arranca la acidificación de un suelo sulfatado ácido. Cuánto baja el pH, en cuánto tiempo y con qué se corrige no está en las fuentes abiertas que se pudieron leer para este polígono, y no se rellena con el dato tiónico de otra cuenca: lo que se afirma es la dirección del proceso, no su magnitud. El número no se extrapola a un predio sin suelo orgánico.' },
      { uso: 'forestal', delta: 0, razon: 'Se cancela el +20 del bioma húmedo, con la misma razón que en las otras tres turberas: el +20 dice que el sistema que sostiene el bioma es agroforestal de varios estratos, y sobre turba eso vale sólo si la napa no baja, así que lo que se cancela es la lectura de que el puntaje habilita el camino habitual para llegar ahí, que es drenar. La alternativa paludícola es la misma y acá está peor documentada que en Borneo: no hay ensayo de sagú ni de jelutong adentro de este polígono. Lo que sí hay son dos cosas. Que el área nativa del jelutong de pantano (Dyera polyphylla) cubre la península malaya, y que la plantación de 1.769 ha que se hizo con él sobre turba sin drenar, en Jambi, creció bien y hoy son unas 200 ha porque el fuego se llevó 7.000 ha de la concesión en 1997 y otras 5.000 en 2003: o sea que lo que decide no es la tolerancia de la especie sino el fuego y el drenaje del paisaje de alrededor. Y que el sagú está reportado creciendo sano sobre suelos minerales sulfídicos de pH extremadamente bajo, que es exactamente lo que hay debajo de esta turba. Ninguno de los dos tiene id en el catálogo de cultivos, y no por olvido: de ninguno se encontró temperatura base, GDD de ciclo, temperatura letal ni Kc, y un perenne que madura a los diez años no entra en el motor de cultivos sin esos campos.' },
    ],
    fuentes: [ONE_EARTH_264, JONG_SAGU, TATA_JELUTONG, HOOIJER, GBIF_NOMBRES, RESOLVE],
  },

  pantanos_sumatra: {
    id: 'pantanos_sumatra',
    nombre: 'Pantanos de agua dulce de Sumatra',
    emoji: '🐊',
    color: '#00897B',
    resumen: 'Parches disjuntos de pantano de agua dulce en la llanura aluvial del este de Sumatra: unos 18.000 km². Clima tropical húmedo. Los árboles soportan inundaciones prolongadas que vuelven anaeróbico el suelo, y el agua viene del río y de la lluvia, no de la turba. Queda menos de un quinto del hábitat natural.',
    vegetacion: 'Adina, Alstonia, Campnosperma, Dillenia, Dyera, Erythrina, Eugenia, Ficus, Gluta, Lophopetalum, Memecylon, Metroxylon, Pandanus, Pentaspadon, Shorea y Vatica. En el sur, Melaleuca cubre áreas extensas: WWF la cita como M. leucadendron, pero esa especie es nativa de Maluku a Australia, así que la especie queda sin confirmar.',
    fauna: 'Elefante asiático, tapir malayo, tigre de Sumatra, pantera nebulosa, cocodrilo marino, falso gavial (Tomistoma schlegelii) y pato de alas blancas (Asarcornis scutulata).',
    suelos: 'WWF describe suelos aluviales fértiles y muy variados, pero los mapas ven turba. HWSD v2 da Fluvisols dístricos 42 %, Acrisols férricos 18 %, Histosols 17 % y Gleysols úmbricos 16 %; PEATMAP marca 25 % de turba y SoilGrids llega a 88 % de Histosols, lo que probablemente signifique que el polígono incluye bordes de las turberas vecinas. Donde hay turba, la cautela no es de fertilidad sino de nivel de agua: drenarla la hunde unos 5 cm por año de forma sostenida, y más del 90 % de ese hundimiento es oxidación, no compactación.',
    saberes: [],
    especies: [
      'Melaleuca o cayeputi (Melaleuca sp.)',
      'Sagú de pantano (Metroxylon sagu)',
      'Jelutong (Dyera sp.)',
      'Meranti (Shorea sp.)',
    ],
    cultivos: ['arroz', 'coco', 'platano', 'taro', 'name', 'yuca', 'caupi', 'cacao', 'gliricidia', 'vetiver'],
    aptitud: [
      { uso: 'huerta', delta: -10, razon: 'Regla de acequia: el valor es negativo por turba y lixiviación parcial, no por lo que dice el bioma. Sobre Fluvisols dominantes (42 % en HWSD v2) hay 25 % de turba según PEATMAP y 18 % de Acrisols. SoilGrids, con 88 % de Histosols, daría −25. Confianza baja: donde caiga turba, la regla de diseño es no drenar, porque el hundimiento es de unos 5 cm/año y no se revierte.' },
    ],
    fuentes: [wwf('im0157', 'Sumatran freshwater swamp forests'), HWSD, SOILGRIDS, HENGL, PEATMAP, HOOIJER, RESOLVE],
  },

  // ID · ECO_ID 305 · bioma 3 (coníferas tropicales) · confianza baja · sin modificador
  pinar_sumatra: {
    id: 'pinar_sumatra',
    nombre: 'Pinares tropicales de Sumatra',
    emoji: '🌲',
    color: '#4E6E3A',
    resumen: 'Pinares de Pinus merkusii repartidos en cinco parches sobre la cordillera de Barisan, unos 2.800 km² en total, y conviene saber dónde están porque el nombre viejo de esta ficha mandaba al lugar equivocado: medido contra el polígono, el 56 % de la superficie está en Aceh —dos parches de 896 y 635 km², a 286 y 391 km del lago Toba—, el 28 % al sur del ecuador en Barisan cerca del Kerinci, y sólo el 16 % a menos de 120 km del lago. El parche austral es el de los únicos rodales naturales de esta especie al sur del ecuador. Ocupan los sectores más secos de la cordillera, sobre todo las laderas del este, a la sombra de lluvia, y se queman con frecuencia por causas naturales y humanas.',
    vegetacion: 'Pinar de Pinus merkusii en mosaico con selva montana. La lista de especies es corta a propósito: la ficha de WWF sólo nombra al pino como flora, y completarla con especies de las ecorregiones vecinas sería inventar.',
    fauna: 'Doce aves casi endémicas, entre ellas el pavón bronceado (Polyplectron chalcurum), el minivet de la Sonda (Pericrocotus miniatus) y el niltava de Sumatra (Niltava sumatrana). No tiene mamíferos endémicos ni casi endémicos.',
    suelos: 'Las fuentes no concuerdan y no se encontró ninguna regional abierta que nombre el suelo de estos pinares. HWSD v2 da Umbrisols ácricos 49 %, Cambisols dístricos 17 %, Acrisols 16 % y Andosols 10 %, o sea 66 % con limitante severa; SoilGrids da Andosols 54 %, Ferralsols 26 % y Cambisols 17 %, o sea 26 %. Cuarenta puntos de diferencia es mucho más de lo que la regla admite, así que esta ficha no corrige el modificador del bioma. Y la cartografía que haría falta no es la que decía acá hasta el 22/11/2026: el campo pedía la de BBSDLP de Sumatra Utara, que es la provincia del lago y cubre apenas el 16 % de la ecorregión. Con el reparto medido, la que hace falta primero es la de Aceh, que cubre el 56 %, y después la de Jambi y Sumatra Occidental por el parche austral.',
    saberes: [],
    especies: [
      'Pino de Sumatra o tusam (Pinus merkusii)',
    ],
    cultivos: ['cafe', 'papa', 'maiz_tropical', 'mani', 'cebolla', 'batata', 'poroto_trepador', 'vetiver', 'pasto_elefante'],
    fuentes: [wwf('im0304', 'Sumatran tropical pine forests'), HWSD, SOILGRIDS, HENGL, RESOLVE],
  },

  // ID · ECO_ID 289 · bioma 1 · confianza baja
  java_occidental_bajo: {
    id: 'java_occidental_bajo',
    nombre: 'Selvas bajas de Java occidental',
    emoji: '🌾',
    color: '#558B2F',
    resumen: 'Tierras por debajo de 1.000 m que rodean la cordillera volcánica del oeste de Java: una franja de unos 500 km de largo y nunca más de 60 km de ancho. Es la parte más húmeda y más rica en especies de Java, y queda sólo un 5 % del hábitat original. Alberga al rinoceronte de Java.',
    vegetacion: 'Selva siempreverde y semisiempreverde con Artocarpus elasticus, Dysoxylum caulostachyum, langsat (Lansium domesticum) y Planchonia valida. Hacia el este aparecen bosque húmedo deciduo y seco deciduo, con 1.500 a 4.000 mm y 4 a 6 meses secos. También hay bosques sobre caliza y pantanos de agua dulce. En total más de 3.800 especies de plantas, entre ellas dos Rafflesia.',
    fauna: '101 mamíferos y más de 350 aves. Vive acá el rinoceronte de Java (Rhinoceros sondaicus), en peligro crítico, con el gibón de Java (Hylobates moloch), el surili (Presbytis comata) y el águila-azor de Java (Spizaetus bartelsi).',
    suelos: 'El sustrato son volcanitas terciarias y cuaternarias, aluviones y calizas coralinas levantadas, pero eso no se traduce en suelo volcánico joven: ninguna de las dos bases muestra dominio andosólico en la franja baja, que es lo contrario de la premisa con la que arrancó este lote. Los Andosols quedan en los conos, que corresponden a la ficha montana. HWSD v2 da un mosaico —Acrisols 24 %, Fluvisols 22 %, Leptosols 12 %, Nitisols 10 %, Luvisols 10 % y Technosols 9,5 % de suelo urbano—; SoilGrids da Cambisols 48 % y Ferralsols 31 %. Según FAO, los Nitisols están entre los suelos más productivos del trópico húmedo.',
    saberes: [],
    especies: [
      'Terap (Artocarpus elasticus)',
      'Langsat (Lansium domesticum)',
      'Dysoxylum caulostachyum',
      'Planchonia valida',
    ],
    cultivos: ['arroz', 'coco', 'platano', 'cana_azucar', 'cacao', 'taro', 'name', 'batata', 'yuca', 'arbol_pan', 'caupi', 'gliricidia', 'vetiver'],
    aptitud: [
      { uso: 'huerta', delta: -5, razon: 'Regla de acequia: sólo el 24 % de HWSD v2 son Acrisols lixiviados; el resto es mosaico de Fluvisols, Nitisols y Luvisols de base alta. SoilGrids da una fracción mayor (37 %), que daría −10, así que el valor queda con confianza baja hasta abrir el mapa nacional de BBSDLP. El −25 del bioma sobreestima la limitación de fertilidad.' },
    ],
    fuentes: [wwf('im0168', 'Western Java rain forests'), HWSD, SOILGRIDS, HENGL, WRB, FAO_SUELOS, RESOLVE],
  },

  // ID · ECO_ID 230 · bioma 1 · confianza baja · sin modificador
  java_oriental_bali_bajo: {
    id: 'java_oriental_bali_bajo',
    nombre: 'Bosques bajos estacionales de Java oriental y Bali',
    emoji: '🌿',
    color: '#7CB342',
    resumen: 'Tierras bajas de la mitad este de Java y de Bali: unos 54.000 km², más secos y menos diversos que los del oeste. Hay bosque húmedo deciduo con 1.500 a 4.000 mm y 4 a 6 meses secos, y bosque seco deciduo con menos de 1.500 mm y más de 6 meses secos. Quedan fragmentos mínimos de bosque natural y menos del 4 % está protegido. Acá la cuestión del agua es la estación seca, no el exceso de lluvia.',
    vegetacion: 'Bosque húmedo deciduo, selva semisiempreverde en la costa sur, bosque seco deciduo y bosque sobre caliza en laderas de suelo somero. Los árboles comunes de tierras bajas son Homalium tomentosum, Albizia lebbekoides, Cassia fistula, Tetrameles nudiflora y Artocarpus elasticus. Los incendios antrópicos dejan rodales monoespecíficos. El clavo de olor, que es la base de los sistemas agroforestales de la zona media, no es nativo: POWO le da como área nativa sólo Maluku, al este de la línea de Wallace.',
    fauna: 'Endemismos como el ciervo de Bawean (Axis kuhlii) y el cerdo verrugoso de Java (Sus verrucosus), además de banteng (Bos javanicus) y marta de garganta amarilla (Martes flavigula robinsoni). El estornino de Bali (Leucopsar rothschildi) está en peligro crítico. Los tigres de Java y de Bali se extinguieron. Hay presión fuerte de caza, sobre todo de murciélagos frugívoros.',
    suelos: 'Volcanitas terciarias y cuaternarias, aluviones y calizas coralinas levantadas, con suelos someros en las laderas calcáreas. Las dos bases globales se contradicen de plano: HWSD v2 da Luvisols 34 %, Vertisols 20 %, Fluvisols 15 %, Andosols 8 %, Leptosols 8 % y Nitisols 5 %, sin suelos lixiviados, y SoilGrids da Ferralsols 60 % y Acrisols 20 %, o sea 82 % lixiviado. SoilGrids WRB tiene sesgos documentados en el trópico y su mapa se volvió a correr por distorsiones en latitudes bajas, pero HWSD también es de escala gruesa, así que esta ficha no corrige el modificador del bioma hasta abrir el mapa de BBSDLP. El dato hídrico que sí sirve viene de la cuenca del Rejoso: en la zona media, de 400 a 800 m, los sistemas agroforestales necesitaron más de 80 % de cobertura arbórea para sostener la infiltración.',
    saberes: [],
    especies: [
      'Binong (Tetrameles nudiflora)',
      'Caña fístula (Cassia fistula)',
      'Albizia lebbekoides',
      'Homalium tomentosum',
      'Terap (Artocarpus elasticus)',
    ],
    cultivos: ['arroz', 'maiz_tropical', 'cana_azucar', 'coco', 'mijo', 'sorgo', 'mani', 'caupi', 'batata', 'yuca', 'chile_seco', 'cafe', 'vetiver', 'pasto_elefante'],
    fuentes: [
      wwf('im0113', 'Eastern Java-Bali rain forests'),
      SUPRAYOGO, HWSD, SOILGRIDS, HENGL, WRB,
      { label: 'Kew POWO — Syzygium aromaticum, área nativa', url: 'https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:601421-1' },
      RESOLVE,
    ],
  },

  // ID · ECO_ID 229 y 288 · bioma 1 · confianza media
  // Fusionada como se entregó. Las notas del relevamiento muestran dos subzonas
  // con datos distintos (229: 62 % Andosols y 0 % Acrisols; 288: 29 % y 28 %);
  // partirla obligaría a escribir dos textos que el relevamiento no escribió.
  java_bali_montano: {
    id: 'java_bali_montano',
    nombre: 'Selvas montanas volcánicas de Java y Bali',
    emoji: '🌋',
    color: '#2E7D32',
    resumen: 'Bosques por encima de unos 1.000 m sobre los conos volcánicos de Java y del centro de Bali, una de las islas más activas del planeta, con veinte volcanes con actividad histórica. Húmedo y casi sin estación seca al oeste; al este y en Bali el clima pasa a tropical con estación seca. Queda poco bosque —una quinta parte al oeste y alrededor de un cuarto al este— y en fragmentos aislados, cumbre por cumbre.',
    vegetacion: 'Por debajo de unos 1.200 m hay selva siempreverde y semisiempreverde. El montano bajo lo dominan fagáceas y lauráceas (Lithocarpus, Quercus, Castanopsis), con emergentes escasos como Altingia excelsa y podocarpáceas, y abundantes helechos arborescentes. Desde unos 1.800 m empieza el bosque montano alto, cargado de musgo, con Dacrycarpus y ericáceas (Rhododendron, Vaccinium, Gaultheria). Por encima de 3.000 m queda un bosque subalpino de un solo estrato arbóreo, con edelweiss de Java. Entre 1.000 y 1.200 m hay un recambio florístico real, con géneros templados como Primula, Ranunculus, Viola y Berberis.',
    fauna: 'Al oeste viven 64 mamíferos, 14 de ellos endémicos o casi endémicos, entre ellos el gibón de Java (Hylobates moloch) y el surili (Presbytis comata), los primates más amenazados de Indonesia. Más de 230 aves con 30 endemismos, como el águila-azor de Java (Spizaetus bartelsi) y la salangana de los volcanes (Aerodramus vulcanorum). El leopardo de Java (Panthera pardus melas) y el cuón (Cuon alpinus) persisten en el sector oriental.',
    suelos: 'Acá sí hay suelo volcánico joven, y es el caso que motivó todo el lote. HWSD v2 da Andosols 41 %, Luvisols 21 % y Acrisols 18 %, más Leptosols, Cambisols y Regosols; SoilGrids ve sobre todo Cambisols (75 %) con 14 % de Andosols, y discrepa en el grupo pero coincide en que lo lixiviado es minoría. El reparto no es parejo: el sector este y Bali tiene 62 % de Andosols y 0 % de Acrisols, y el oeste 29 % y 28 %. En Lembang, en Java occidental, los perfiles son Typic Hapludands con solum de 150 cm o más, densidad aparente de 0,40 a 0,68 g/cm³ y retención de fósforo mayor al 90 %: ahí está el límite real, no en la fertilidad de base. El otro límite es la pendiente: el 62 % de los suelos volcánicos de Indonesia está sobre más del 30 %, y en el Dieng los andisoles de ladera bajo papa pasaron de unas 30 t/ha a 12-15 t/ha por desbalance de nutrientes y erosión. El dato hídrico más útil viene del Rejoso, en las laderas del Bromo: hicieron falta más de 55 % de cobertura arbórea arriba y más de 80 % en la zona media para mantener la infiltración y la erosión en niveles aceptables. Y hay algo que apareció al medir cada polígono por separado, el 22/11/2026, y que conviene saber antes de usar el modificador de abajo: el zonal de SoilGrids recortado a cada polígono reparte los suelos al revés que HWSD. Lo lixiviado le da 4,1 % al oeste y 19,9 % al este y Bali, cuando HWSD da 28 % y 0 %; los andosoles le dan 17,8 % al oeste contra 9,1 % al este, cuando HWSD da 29 % y 62 %. Cada base dice que el sector lixiviado es el que la otra da por limpio.',
    saberes: [],
    especies: [
      'Altingia (Altingia excelsa)',
      'Podocarpo de Java (Dacrycarpus imbricatus)',
      'Edelweiss de Java (Anaphalis javanica)',
      'Robles tropicales (Lithocarpus spp., Quercus spp., Castanopsis spp.)',
      'Rododendros y arándanos de montaña (Rhododendron spp., Vaccinium spp.)',
    ],
    cultivos: ['papa', 'cafe', 'cebolla', 'zapallo_milpa', 'taro', 'batata', 'maiz_tropical', 'poroto_trepador', 'trebol_blanco', 'vetiver'],
    aptitud: [
      { uso: 'huerta', delta: -5, razon: 'Regla de acequia: el texto del bioma —«suelos lixiviados, la fertilidad está en la biomasa viva»— no describe esta ficha. HWSD v2 da 41 % de Andosols y 21 % de Luvisols contra 18 % de Acrisols, y SoilGrids también ve minoría lixiviada (9,1 % medido por zonal, 10 % en el relevamiento), así que las dos bases dan −5. Pero el acuerdo es del promedio y no de las fuentes: esta ficha cubre dos ecorregiones, y al medir cada una por separado las dos bases reparten lo lixiviado al revés —SoilGrids 3,5 % al oeste y 18,4 % al este, HWSD 28 % y 0 %—, así que el delta por sector cambia de signo según a qué base se le crea. Las dos quedan a 5 puntos, justo en el límite que la regla tolera, y por eso el agregado parece sólido. Mientras una tercera fuente no desempate cuál sector es el lixiviado, este −5 vale para la ficha entera y no se puede desagregar: ver _research/fuentes-suelo-clima/global/soilgrids-zonal-por-poligono.md. El límite real es otro: pendiente, erosión y retención de fósforo mayor al 90 % en los perfiles de Lembang. Si algún día acequia penaliza la pendiente por separado, la fracción andosólica podría valer positivo; la regla actual no puede darlo.' },
    ],
    fuentes: [
      wwf('im0112', 'Eastern Java-Bali montane rain forests'),
      wwf('im0167', 'Western Java montane rain forests'),
      { label: 'Hati et al. 2021 — Differences in Andisols properties, Lembang, Java occidental, IOP Conf. Ser. EES 648:012009', url: 'https://iopscience.iop.org/article/10.1088/1755-1315/648/1/012009' },
      { label: 'Tamad, Soesanto y Karim 2023 — Potato cultivation in slope Andisols (Dieng), BIOTROPIA 30(2)', url: 'https://journal.biotrop.org/index.php/biotropia/article/download/1902/742' },
      SUPRAYOGO, SUKARMAN, HWSD, SOILGRIDS, HENGL, WRB, RESOLVE,
    ],
  },

  // ID · ECO_ID 273 · bioma 1 · confianza baja
  pantanos_borneo_suroeste: {
    id: 'pantanos_borneo_suroeste',
    nombre: 'Pantanos del suroeste de Borneo',
    emoji: '🌴',
    color: '#00695C',
    resumen: 'Pantanos de agua dulce sobre llanuras aluviales bajas, justo tierra adentro de la costa suroeste de Borneo, con algunos parches hacia el centro: unos 36.600 km². Clima tropical húmedo. Se inundan periódicamente con agua dulce rica en minerales, de pH mayor a 6. Queda boscoso sólo alrededor del 1,4 % del área original.',
    vegetacion: 'Adina, Alstonia, Campnosperma, Dillenia, Dyera, Erythrina, Eugenia, Ficus, Gluta, Lophopetalum, Memecylon, Metroxylon, Pandanus, Pentaspadon, Shorea y Vatica, con leguminosas altas (Koompassia), Calophyllum, Melanorrhoea y sagú de pantano (Metroxylon sagu).',
    fauna: 'Macaco cangrejero (Macaca fascicularis), orangután de Borneo (Pongo pygmaeus) y más de 360 aves.',
    suelos: 'WWF define esta ecorregión como pantano mineral: terrazas aluviales profundas, fértiles y bien regadas, sin cantidades importantes de turba. Los mapas no le dan la razón. HWSD v2 da Histosols 28 %, Fluvisols dístricos 27 %, Gleysols 23 % y Podzols gleicos 16 % —arenas blancas muy pobres—; PEATMAP marca 41 % del polígono como turbera y SoilGrids llega a 96 % de Histosols, lo que sugiere que el polígono incluye bordes de las turberas vecinas. La consecuencia de diseño es dura y no es de fertilidad: sobre turba, hacer huerta exige drenar, y drenar hunde y quema la turba —unos 142 cm en los primeros cinco años y después alrededor de 5 cm por año, con más del 90 % por oxidación—. En la parte mineral, con pH mayor a 6, la huerta es viable con manejo del agua.',
    saberes: [],
    especies: [
      'Sagú de pantano (Metroxylon sagu)',
      'Jelutong (Dyera sp.)',
      'Terentang (Campnosperma sp.)',
      'Kempas (Koompassia sp.)',
    ],
    cultivos: ['arroz', 'coco', 'platano', 'taro', 'name', 'yuca', 'caupi', 'gliricidia', 'vetiver'],
    aptitud: [
      { uso: 'huerta', delta: -15, razon: 'Regla de acequia: el número es negativo por turba, no por lixiviación. Con HWSD v2 más PEATMAP la fracción con limitante severa es 62 % —41 % de turba, 19 % de lixiviados sobre todo Podzols y 2 % de tiónicos—; SoilGrids, con 96 % de Histosols, daría −25. Confianza baja por esa horquilla. Donde caiga turba la regla no es enmendar sino no drenar: el hundimiento es de unos 5 cm/año y no se revierte.' },
    ],
    fuentes: [wwf('im0153', 'Southwest Borneo freshwater swamp forests'), HWSD, SOILGRIDS, HENGL, PEATMAP, HOOIJER, RESOLVE],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // Filipinas
  // ─────────────────────────────────────────────────────────────────────────

  // PH · ECO_ID 241 · bioma 1 · confianza baja
  luzon_bajo: {
    id: 'luzon_bajo',
    nombre: 'Selvas bajas de Luzón',
    emoji: '🌾',
    color: '#689F38',
    resumen: 'Tierras bajas de Luzón por debajo de unos 1.000 m: unos 95.600 km², con la llanura central, el valle del Cagayán y el arco de Bicol. Las temperaturas van de 25 a 28 °C y el régimen de lluvia cambia por sector: el suroeste recibe lluvia todo el año, el valle del Cagayán es seco de noviembre a abril, el sureste es más lluvioso de mayo a enero y el noroeste tiene estación lluviosa de mayo a octubre. Queda un 24 % de cobertura forestal.',
    vegetacion: 'Selva de dipterocarpáceas de hasta 60 m de altura, con troncos de 1 a 2 m de diámetro. Hay manglares, bosque de playa con Casuarina y Barringtonia, y pastizales.',
    fauna: 'El águila filipina (Pithecophaga jefferyi) tiene entre 52 y 104 individuos en Luzón. Viven acá el zorro volador de corona dorada (Acerodon jubatus), la musaraña-ratón de Isarog (Archboldomys luzonensis) y la oropéndola de Isabela (Oriolus isabellae).',
    suelos: 'HWSD v2 da Nitisols 43 % —de los más productivos del trópico húmedo según FAO, aunque con alta sorción de fósforo—, Acrisols 16 %, Vertisols 10 %, Cambisols gleicos 10 %, Luvisols 8 % y Andosols 7 %; SoilGrids da Cambisols 41 %, Acrisols 23 %, Gleysols 11 %, Ferralsols 11 % y Vertisols 7 %. Esta ficha promedia la llanura aluvial central, el valle del Cagayán y el arco volcánico de Bicol, así que el número es grueso. Los Gleysols y Cambisols gleicos —alrededor del 10 %— señalan drenaje impedido en la llanura: es un problema de agua, no de fertilidad.',
    saberes: [],
    especies: [
      'Dipterocarpáceas (Dipterocarpaceae)',
      'Casuarina (Casuarina spp.)',
      'Barringtonia (Barringtonia spp.)',
    ],
    cultivos: ['arroz', 'coco', 'maiz_tropical', 'cana_azucar', 'platano', 'batata', 'taro', 'name', 'caupi', 'mani', 'yuca', 'chile_seco', 'cebolla', 'vetiver'],
    aptitud: [
      { uso: 'huerta', delta: -5, razon: 'Regla de acequia: el texto del bioma no describe esta ficha. HWSD v2 da 43 % de Nitisols más Vertisols y Luvisols de base alta, con sólo 16 % de Acrisols; SoilGrids da 33 % lixiviado, que daría −10. Lo que limita en la llanura es el drenaje impedido, que no entra en este número.' },
    ],
    fuentes: [wwf('im0123', 'Luzon rain forests'), HWSD, SOILGRIDS, HENGL, WRB, FAO_SUELOS, RONDA, RESOLVE],
  },

  // PH · ECO_ID 240 · bioma 1 · confianza baja · sin modificador
  luzon_montano: {
    id: 'luzon_montano',
    nombre: 'Selvas montanas de Luzón',
    emoji: '🏔️',
    color: '#2E5D34',
    resumen: 'Bosques por encima de unos 1.000 m en la Sierra Madre norte y sur, los montes Sapocoy, Magnas y Agnamala, y los montes de Zambales: unos 8.300 km². En algunos sectores llueven hasta 10.000 mm al año, el cuádruple que en las tierras bajas. La Sierra Madre tiene poca estacionalidad; el norte de la Cordillera Central y Zambales son más estacionales. Luzón es oceánica: nunca estuvo unida al continente.',
    vegetacion: 'Desde unos 1.000 m los robles y laureles reemplazan a las dipterocarpáceas de abajo. Abundan las epífitas y los pandanos trepadores (Freycinetia), y en las cumbres hay bosque montano alto o élfico. El frío frena la descomposición y el suelo acumula un mantillo grueso de humus.',
    fauna: 'Archboldomys musseri es endémico estricto. Entre los casi endémicos están Otopteropus cartilagonodus, Tryphomys adustus y Apomys sacobianus. Hay aves como la pita de Koch (Pitta kochi), Ptilinopus marchei y el cálao de Luzón (Penelopides manillae), y mamíferos grandes como el macaco cangrejero, el cerdo verrugoso filipino (Sus philippensis) y el ciervo filipino (Cervus mariannus).',
    suelos: 'Pese al nombre del lote, acá no hay andisoles dominantes: son el 1 % en las dos bases. HWSD v2 da Acrisols 71 % y Nitisols 26 %, y SoilGrids da Cambisols 69 %, Acrisols 19 % y Ferralsols 11 %: 20 puntos de diferencia en la fracción lixiviada, así que esta ficha no corrige el modificador del bioma. A escala nacional los Ultisols son el orden más extenso de Filipinas, con 41,5 % del territorio, pero eso es un dato de país y no desempata un polígono. Haría falta la cartografía de BSWM de la Sierra Madre y Zambales; en Zambales hay además un complejo ofiolítico ultramáfico que no se verificó para esta ficha.',
    saberes: [],
    especies: [
      'Pandanos trepadores (Freycinetia spp.)',
      'Robles y laureles (Fagaceae, Lauraceae)',
    ],
    cultivos: ['taro', 'batata', 'cafe', 'papa', 'zapallo_milpa', 'name', 'maiz_tropical', 'poroto_trepador', 'vetiver'],
    fuentes: [wwf('im0122', 'Luzon montane rain forests'), HWSD, SOILGRIDS, HENGL, FAO_SUELOS, RONDA, RESOLVE],
  },

  // PH · ECO_ID 303 · bioma 3 (coníferas tropicales) · confianza baja · sin modificador
  pinar_luzon: {
    id: 'pinar_luzon',
    nombre: 'Pinares de la Cordillera Central de Luzón',
    emoji: '🌲',
    color: '#5D7B3A',
    resumen: 'Pinares de Benguet (Pinus kesiya) por encima de 1.000 m en la Cordillera Central, al noroeste de Luzón: unos 7.000 km². Llueven alrededor de 2.500 mm al año, y más de 4.000 mm algunos años en el monte Pulog. La estacionalidad es marcada —seco de noviembre a abril, lluvias máximas de mayo a agosto—, las temperaturas rondan los 20 °C y rara vez pasan de 26 °C. Los tifones golpean las laderas del oeste.',
    vegetacion: 'Pinar de Pinus kesiya, que WWF también cita como P. insularis, entre 1.000 y 2.500 m. Forma un paisaje de pastizal con árboles, intercalado con bosque montano.',
    fauna: 'Las ratas de las nubes (Crateromys, Phloeomys) son mamíferos endémicos. Hay 23 aves casi endémicas, y el piquituerto (Loxia curvirostra) vive en el pinar.',
    suelos: 'HWSD v2 da Acrisols 72 % y Nitisols 27 %; SoilGrids da Cambisols 83 % y Acrisols 10 %. Son 15 puntos de diferencia, y esta ficha no corrige el modificador del bioma: haría falta la cartografía de BSWM de Benguet y Mountain Province. Lo que sí está medido y pesa más que el grupo de suelo es la erosión: sin medidas de conservación, la pérdida en Benguet es de unas 62 t/ha/año. Sea cual sea el suelo, la ladera es el límite dominante para la huerta acá.',
    saberes: [],
    especies: [
      'Pino de Benguet (Pinus kesiya)',
    ],
    cultivos: ['papa', 'cebolla', 'zapallo_milpa', 'maiz_tropical', 'poroto_trepador', 'batata', 'taro', 'cafe', 'trebol_blanco', 'vetiver'],
    fuentes: [wwf('im0302', 'Luzon tropical pine forests'), HWSD, SOILGRIDS, HENGL, RONDA, FAO_SUELOS, RESOLVE],
  },

  // PH · ECO_ID 248 · bioma 1 · confianza baja · sin modificador
  mindoro: {
    id: 'mindoro',
    nombre: 'Selvas de Mindoro',
    emoji: '🐃',
    color: '#4C8C4A',
    resumen: 'La isla de Mindoro y las islas Semirara: unos 10.100 km². La costa oeste tiene estación lluviosa con el monzón del suroeste, de junio a octubre, y seca con el del noreste, de noviembre a febrero. En 1988 quedaba un 8,5 % de bosque.',
    vegetacion: 'Selva siempreverde de tierras bajas hasta unos 400 m o más, bosque abierto entre 650 y 1.000 m y bosque musgoso por encima. Históricamente hubo selva de dipterocarpáceas y bosque semicaducifolio, y quedan restos de Pinus merkusii a baja altura.',
    fauna: 'Tamaraw (Bubalus mindorensis), cerdo verrugoso filipino, cocodrilo filipino y paloma apuñalada de Mindoro (Gallicolumba platenae).',
    suelos: 'Mindoro no es un arco volcánico joven: junto con Palawan y las Calamianes se separó del continente asiático hace unos 32 millones de años, bajo el mar, y emergió hace 5 a 10 millones. Eso confirma la sospecha del lote, pero no alcanza para dar un número: HWSD v2 da Acrisols 50 %, Nitisols 29 %, Cambisols gleicos 16 % y Andosols 2 %, y SoilGrids da Cambisols 53 %, Acrisols 22 %, Gleysols 11 % y Andosols 9,5 %. Son 25 puntos de diferencia en la fracción lixiviada, así que esta ficha no corrige el modificador del bioma. Haría falta la cartografía de BSWM de Mindoro.',
    saberes: [],
    especies: [
      'Pino de Mindoro (Pinus merkusii)',
      'Dipterocarpáceas (Dipterocarpaceae)',
    ],
    cultivos: ['arroz', 'coco', 'maiz_tropical', 'batata', 'yuca', 'caupi', 'mani', 'platano', 'taro', 'vetiver'],
    fuentes: [wwf('im0130', 'Mindoro rain forests'), HWSD, SOILGRIDS, HENGL, FAO_SUELOS, RESOLVE],
  },

  // PH · ECO_ID 231 · bioma 1 · confianza baja · sin modificador
  negros_panay: {
    id: 'negros_panay',
    nombre: 'Selvas de Negros, Panay y Cebú',
    emoji: '🌋',
    color: '#43A047',
    resumen: 'Negros, Panay, Cebú, Masbate, Ticao y Guimaras: unos 35.000 km². Clima tropical húmedo con unos 2.419 mm al año, y julio y agosto como los meses más lluviosos. Las costas oeste de Panay y Negros tienen estación seca de noviembre a febrero. En 1988 Negros tenía 4 % de bosque, Panay 8 % y Cebú un 0,3 % del original.',
    vegetacion: 'Selva de dipterocarpáceas de 45 a 65 m (Dipterocarpus, Shorea, Hopea, con narra, Pterocarpus indicus), bosque de dipterocarpáceas de colina alto y bosque montano con robles, laureles y castaños.',
    fauna: 'Ciervo moteado filipino (Cervus alfredi), cerdo verrugoso de las Visayas (Sus cebifrons), cocodrilo filipino, paloma apuñalada de Negros (Gallicolumba keayi), cálao tarictic (Penelopides panini) y pájaro-flor de Cebú (Dicaeum quadricolor).',
    suelos: 'La geología varía isla por isla y casi todas emergieron hace 6 millones de años o menos: Negros tiene una cadena de volcanes y Cebú un espinazo abrupto de calizas, margas y karst con pendientes de más del 18 %. HWSD v2 da Nitisols 39 %, Luvisols 19 %, Acrisols 14 %, Andosols 9 % y Vertisols 8 %, y SoilGrids da Acrisols 58 %, Cambisols 30 % y Andosols 5 %: casi 50 puntos de diferencia. Esta ficha no corrige el modificador del bioma, y el motivo de fondo es que junta una isla volcánica, una de calizas y una tercera sin separar sus suelos. Haría falta la cartografía de BSWM por provincia.',
    saberes: [],
    especies: [
      'Narra (Pterocarpus indicus)',
      'Apitong y afines (Dipterocarpus spp.)',
      'Lauán (Shorea spp.)',
      'Yakal y afines (Hopea spp.)',
    ],
    cultivos: ['cana_azucar', 'arroz', 'coco', 'maiz_tropical', 'platano', 'batata', 'yuca', 'mani', 'caupi', 'chile_seco', 'vetiver'],
    fuentes: [wwf('im0114', 'Greater Negros-Panay rain forests'), HWSD, SOILGRIDS, HENGL, FAO_SUELOS, RESOLVE],
  },

  // PH · ECO_ID 246 · bioma 1 · confianza media
  mindanao_montano: {
    id: 'mindanao_montano',
    nombre: 'Selvas montanas de Mindanao',
    emoji: '🦅',
    color: '#2F6B3A',
    resumen: 'Bosques montanos de Mindanao hasta 2.700 m —Kitanglad, Apo y los altos de Bukidnon—: unos 18.100 km². Clima tropical húmedo modificado por la altura: en Malaybalay llueven 2.569 mm y a 1.500 m, 2.825 mm. Hacia 1988 quedaba alrededor del 29 % del bosque de Mindanao. Es el hábitat del águila filipina.',
    vegetacion: 'Bosque de dipterocarpáceas de colina (Hopea, Shorea, Dipterocarpus), bosque montano bajo y alto (Lithocarpus, Cinnamomum, Agathis), bosque musgoso élfico y pastizales de cumbre. Abundan los helechos arborescentes (Cyathea) y las orquídeas epífitas.',
    fauna: 'Águila filipina (Pithecophaga jefferyi), en peligro crítico; martín pescador de gorro azul (Actenoides hombroni); cerdo verrugoso filipino (Sus philippensis); ciervo filipino (Cervus mariannus nigricans); tupaya filipina (Urogale everetti); rata lunar de Mindanao (Podogymnura truei).',
    suelos: 'Casi toda Bukidnon es de origen volcánico, salvo el sur, que es sedimentario, y esa es justamente la trampa: son suelos volcánicos ya meteorizados, no andisoles jóvenes, porque el Andisol pierde sus propiedades al meteorizarse. La revisión regional los clasifica como Inceptisols, Ultisols y Alfisols, y nombra el limitante principal: la fijación de fósforo, entre 85 y 90 % del P inorgánico agregado queda no disponible; un pH menor a 5,5 agrega riesgo de toxicidad por aluminio. HWSD v2 da Nitisols 45 %, Acrisols 35 % y Andosols 18 %; SoilGrids da Ferralsols 44 %, Cambisols 39 % y Acrisols 12 %. Todos los suelos de altura de Bukidnon son deficientes en nitrógeno y fósforo.',
    saberes: [],
    especies: [
      'Almácigas (Agathis spp.)',
      'Lauán y afines (Shorea spp., Hopea spp., Dipterocarpus spp.)',
      'Helechos arborescentes (Cyathea spp.)',
      'Canelos (Cinnamomum spp.)',
    ],
    cultivos: ['cafe', 'cacao', 'platano', 'taro', 'batata', 'maiz_tropical', 'zapallo_milpa', 'papa', 'cebolla', 'gliricidia', 'vetiver'],
    aptitud: [
      { uso: 'huerta', delta: -10, razon: 'Regla de acequia, con la revisión regional de Bukidnon como tercera fuente: no son andisoles jóvenes sino suelos volcánicos meteorizados —Inceptisols, Ultisols y Alfisols—. HWSD v2 da 35 % de Acrisols contra 45 % de Nitisols y SoilGrids 55 % lixiviado, dentro de los 5 puntos. El −25 del bioma exagera, pero el límite existe y tiene nombre: fijación de fósforo del 85-90 %, acidez y pendiente.' },
    ],
    fuentes: [
      wwf('im0128', 'Mindanao montane rain forests'),
      { label: 'Dejarme-Calalang y Colinet 2014 — A review of soils and crops in the Bukidnon Highlands, BASE 18(4):544-557', url: 'https://popups.uliege.be/1780-4507/index.php?id=11691' },
      HWSD, SOILGRIDS, HENGL, FAO_SUELOS, RONDA, RESOLVE,
    ],
  },

  // PH · ECO_ID 247 · bioma 1 · confianza baja · sin modificador
  mindanao_visayas_oriental: {
    id: 'mindanao_visayas_oriental',
    nombre: 'Selvas bajas de Mindanao y las Visayas orientales',
    emoji: '🌧️',
    color: '#388E3C',
    resumen: 'Tierras bajas de Mindanao, Samar, Leyte, Bohol y sus islas satélite, por debajo de 1.000 m: unos 105.000 km². Durante el Pleistoceno fueron una sola isla, el «Gran Mindanao». Clima tropical húmedo. En el norte los tifones, de julio a noviembre, pueden aportar hasta un tercio de la lluvia anual; Mindanao queda al sur de la trayectoria principal.',
    vegetacion: 'El bosque dominante era de dipterocarpáceas —caoba filipina— desde el nivel del mar hasta más de 400 m, de 45 a 65 m de altura y con tres estratos. En el bosque de colina alto aparecen Shorea polysperma, robles, castaños y Elaeocarpus. Hay manglar y bosque de playa.',
    fauna: 'Cerdo verrugoso filipino, ciervo filipino, tarsero filipino (Tarsius syrichta), colugo filipino (Cynocephalus volans), tupaya filipina, águila filipina y cocodrilo filipino (Crocodylus mindorensis).',
    suelos: 'Geología heterogénea: Mindanao y las Visayas llegaron a su posición actual en los últimos 25 millones de años, y el borde oriental tiene ofiolitas mesozoicas en Samar, Tacloban, Malitbog, el sureste de Bohol, Dinagat y Pujada. HWSD v2 da Nitisols 46 %, Acrisols 20 %, Luvisols 11 %, Cambisols 9 %, Gleysols 7 % y Andosols 4,5 %; SoilGrids da Acrisols 38 %, Ferralsols 31 % y Cambisols 27 %, o sea 68 % lixiviado contra 20 %. Esta ficha no corrige el modificador del bioma, y hay una razón más: sobre las unidades ultramáficas de Dinagat se forman lateritas niquelíferas, pobres en nutrientes, que ningún promedio de ecorregión representa. Eso pide una capa geológica aparte, no un número.',
    saberes: [],
    especies: [
      'Lauán (Shorea polysperma)',
      'Dipterocarpáceas (Dipterocarpaceae)',
      'Elaeocarpos (Elaeocarpus spp.)',
    ],
    cultivos: ['coco', 'arroz', 'cacao', 'platano', 'name', 'taro', 'batata', 'yuca', 'caupi', 'arbol_pan', 'gliricidia', 'vetiver'],
    fuentes: [
      wwf('im0129', 'Mindanao-Eastern Visayas rain forests'),
      { label: 'Dimalanta et al. 2020 — Proto-Philippine Sea Plate ophiolites, Geoscience Frontiers doi:10.1016/j.gsf.2019.01.005', url: 'https://www.sciencedirect.com/science/article/pii/S1674987119300349' },
      { label: 'Barrientos et al. 2024 — Cagdianao nickel laterite, Dinagat, IOP Conf. Ser. EES 1373:012041', url: 'https://ouci.dntb.gov.ua/en/works/4YEdKGR4/' },
      HWSD, SOILGRIDS, HENGL, FAO_SUELOS, RESOLVE,
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // El Decán central — la única del bloque que no es bioma húmedo
  // ─────────────────────────────────────────────────────────────────────────

  // IN · ECO_ID 290 · bioma 2 · confianza media
  decan_central_hardwickia: {
    id: 'decan_central_hardwickia',
    nombre: 'Bosques secos del Decán central',
    emoji: '🐅',
    color: '#8C7B52',
    resumen: 'Centro de la meseta del Decán, en India: unos 240.000 km² repartidos entre Madhya Pradesh, Maharashtra, Karnataka y Andhra Pradesh, con el Godavari cruzándola y el extremo occidental de la cordillera de Satpura en el norte. Es la ecorregión de los bosques de Hardwickia, un tipo de vegetación que WWF separó a propósito de los bosques secos de teca y de sal que cubren el resto de la meseta. Se perdió alrededor del 80 % del hábitat natural según la evaluación de WWF de 2002, y hay una segunda medición que va al lado y no en lugar de ésa: Kalam y otros (2025), que reconstruyeron el monte seco de la India desde 1880 con mapas satelitales empalmados con mapas históricos, miden para esta ecorregión 4,7 millones de hectáreas perdidas, el 66,2 %, entre 1880 y 2020, y 1,03 millones, el 30 %, entre 1995 y 2020. No son la misma cuenta: una es fracción de hábitat natural y la otra superficie de monte seco. Lo que queda, en todo caso, no está pulverizado: hay bloques de más de 5.000 km² sobre los bordes sur y este, y por eso la ecorregión pesa en la estrategia continental del tigre. Dieciséis áreas protegidas cubren cerca del 3 %, y la mayor es la reserva de tigres de Nagarjunasagar, de más de 3.500 km². Estado declarado: crítico o en peligro.',
    vegetacion: 'La asociación característica es el monte de Hardwickia binata con Albizia amara. Dosel superior de 15 a 25 m sobre un estrato de 10 a 15 m, con lianas en el bosque maduro y sotobosque escaso. El acompañamiento cambia de norte a sur: en el norte teca, incienso de la India, Lannea coromandelica, Anogeissus latifolia, Albizia lebbeck, Lagerstroemia parviflora, Diospyros tomentosa y khair; en el sur sándalo rojo, palo de kino, Chloroxylon swietenia, Terminalia chebula, T. tomentosa y Dalbergia latifolia. Donde no hay teca, Hardwickia domina sola: en los distritos de Chittoor, Cuddapah y Kurnool forma un bosque de dos pisos, un estrato de unos 20 m casi puro que emerge sobre otro de unos 15 m con las especies comunes de la serie seca. La teca, en cambio, se queda en los mejores sitios, porque sólo arraiga en suelo bien drenado. Y conviene saber que el árbol que define a esta ecorregión de bosque seco deciduo es de hoja perenne, de copa liviana, hecho para la seca y para el fuego, con raíz pivotante profunda que alcanza la reserva de agua subterránea; se lo encuentra más seguido en suelos muy superficiales o esqueléticos, rebrota de tocón y los plantines se recuperan después de quemarse. Una flora fósil del Mioceno, con géneros de selva húmeda perennifolia como Dipterocarpus, Hopea y Mesua, dice que el clima de acá fue otro. El matorral espinoso que la rodea no es siempre un estado natural distinto: la fuente advierte que parte de esas formaciones son probablemente series de reemplazo que hoy ocupan superficie de las series más húmedas.',
    fauna: 'Ochenta y dos especies de mamíferos, ninguna endémica de la ecorregión: tigre (Panthera tigris), búfalo salvaje (Bubalus arnee), cuón (Cuon alpinus), oso bezudo (Melursus ursinus), antílope de cuatro cuernos o chousingha (Tetracerus quadricornis), gaur (Bos gaurus), antílope negro (Antilope cervicapra), chinkara (Gazella bennettii) y la ardilla gigante de la India (Ratufa indica). Las aves son más ricas: casi 300 especies, y una sola casi endémica, la corredora de Jerdon (Rhinoptilus bitorquatus), nocturna, redescubierta en 1986 después de que el último registro fuera de 1900. La única población conocida se reparte entre esta ecorregión y la del matorral espinoso del Decán, y dos santuarios se crearon para protegerla: Sri Lankamaleswara, de 464 km², y Sri Penusila Narasimha, de 1.031 km².',
    suelos: 'Tres cuartas partes de esta ecorregión son suelo negro, y eso ahora es un número: el resumen zonal de SoilGrids contra el polígono, sobre 2.389.695 píxeles de 323 m, da Vertisols 74,3 %, Luvisols 17,2 %, Leptosols 3,2 % y Cambisols 3,0 %. Es la fracción más alta de las fichas del Decán deciduo —el sur tiene 42,4 % y el norte 32,5 %— y confirma con superficie lo que el resto de este campo venía diciendo con una medición de campo: acá el suelo que importa es el que se agrieta. HWSD v2 sigue sin extraerse, así que la comparación entre las dos bases que pide la regla de acequia todavía no se puede hacer. Y lo que sigue es lo mejor que tiene esta ficha, porque está medido adentro de la ecorregión. En Patancheru, al lado de Hyderabad, el ICRISAT tiene microcuencas de 2 a 5 ha sobre vertisol profundo, vertisol de profundidad media y alfisol, con escurrimiento y pérdida de suelo medidos de 8 a 12 años y una serie hidrológica de 1976 a 2010. El resultado va contra la intuición de cualquier tabla por textura: en años normales, de 600 a 900 mm, el vertisol arcilloso con cultivo escurre del 7 al 11 % de la lluvia y el alfisol arenoso, que tiene conductividad saturada más alta, escurre del 16 al 17 %. El motivo que dan los autores es doble: el alfisol se encostra y se sella, y el vertisol se agrieta al principio de la temporada y además guarda muchísima agua. Esa es la clave del lugar. La infiltración de un vertisol no es un número sino una curva que se derrumba: 76 mm por hora en la primera media hora, 34 en la segunda, 4 mm por hora ya en la segunda hora y 0,21 después de 144 horas. Y la capacidad de agua útil es de unos 230 mm en el vertisol profundo contra unos 120 en el somero, que es lo que decide si hay cosecha después de las lluvias. De ahí sale la práctica tradicional y su costo: más de la mitad de la superficie de vertisol se deja en barbecho durante toda la temporada de lluvia para llenar el perfil, y un vertisol profundo en barbecho escurre 17 %, tanto como la arena, porque le queda menos almacenamiento libre. En Sholapur, sobre pendiente del 1 al 2 %, eso midió 50 cm de suelo perdidos en cien años. Tres cosas para el diseño. La primera: la obra publicada para este suelo es un camellón ancho con surco a pendiente del 0,4 al 0,8 %, o sea un drenaje con desagües y cauces empastados, no una zanja de infiltración a nivel; el limitante del monzón acá es el exceso de agua y el anegamiento, no la falta. La segunda: ese camellón bajó el escurrimiento de 35 a 40 mm en vertisol y de 15 a 20 en alfisol, y la pérdida de suelo del 30 al 60 %, pero no en los eventos de alta intensidad, y entre una y dos tormentas grandes se llevan la mayor parte del total anual en los dos suelos. La tercera, sobre el número que da esta misma app: el grupo hidrológico se deriva de la conductividad saturada, así que un vertisol cae en grupo D, con la leyenda de poca infiltración y alta escorrentía, y el coeficiente anual que sale de ahí queda muy por encima del 7 al 11 % medido con cultivo y del 17 % en barbecho. Si vas a dimensionar una represa en este suelo, el número medido es el que vale.',
    saberes: [],
    especies: [
      'Anjan (Hardwickia binata)',
      'Albizia amara',
      'Sándalo rojo (Pterocarpus santalinus)',
      'Incienso de la India (Boswellia serrata)',
      'Teca (Tectona grandis)',
      'Dhaura (Anogeissus latifolia)',
      'Khair (Senegalia catechu)',
      'Palo de kino (Pterocarpus marsupium)',
    ],
    cultivos: ['sorgo', 'mijo', 'maiz_tropical', 'trigo', 'garbanzo', 'guandul', 'mani', 'girasol', 'algodon', 'soja'],
    aptitud: [
      { uso: 'huerta', delta: -10, razon: 'Se mantiene el número del bioma y se cambia la variable que lo decide. El bioma dice que sin riego ni cosecha de agua la huerta queda parada varios meses del año, y acá lo que manda no es el total de lluvia sino la profundidad del perfil: un vertisol profundo guarda unos 230 mm de agua útil y uno somero unos 120, y con esa diferencia se cosecha o no se cosecha después de las lluvias, sin una gota de riego. Más de la mitad de la superficie de vertisol se maneja así, con barbecho en la temporada de lluvia para llenar el perfil. Así que antes que la lluvia anual, mirá la reserva de agua útil en el panel de suelo: con reserva alta la ventana de la huerta se corre al post-monzón y este castigo sobra, y con reserva baja el ciclo se corta en cuanto paran las lluvias y el límite es más duro que lo que dice este número. Un solo delta no puede decir las dos cosas, y por eso queda el del bioma.' },
      { uso: 'forestal', delta: 15, razon: 'El bioma no dice nada del uso forestal y acá es lo que la tierra degradada acepta. Se perdió cerca del 80 % del hábitat natural, y la especie que define la ecorregión vuelve igual: Hardwickia binata es de hoja perenne y copa liviana, aguanta la seca y el fuego, rebrota de tocón, los plantines se recuperan después de quemarse, tiene raíz pivotante profunda que alcanza la reserva de agua subterránea y se la encuentra más seguido en suelos muy superficiales o esqueléticos. La fuente agrega lo que cierra el caso: regenera incluso en suelos compactados por el ganado, que es justo la condición de la que habría que partir. El contrapeso está escrito en la misma fuente y hay que decirlo: su madera es la más dura y pesada de la India y resistente a las termitas, y por eso se la extrae en todas partes. Este número vale para rearmar el monte, no para cosechar el que queda en pie.' },
    ],
    fuentes: [wwf('im0201', 'Central Deccan Plateau dry deciduous forests'), ONE_EARTH_290, FAO_FORMACIONES, FAO_VERTISOLES, PATHAK, GARG, KALAM, MPKV, SOILGRIDS, HENGL, RESOLVE],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // Las otras dos del Decán — el norte y el sur de la misma meseta seca
  // ─────────────────────────────────────────────────────────────────────────

  // IN · ECO_ID 297 · bioma 2 · confianza media
  decan_norte_sal: {
    id: 'decan_norte_sal',
    nombre: 'Bosques secos del Decán norte',
    emoji: '🦌',
    color: '#9B784A',
    resumen: 'El extremo norte de los bosques secos deciduos de la India: unos 58.000 km² —5.845.000 ha— en una isla seca a sombra de lluvia de los Ghats orientales, rodeada por completo de bosque deciduo húmedo. Hoy esa isla cae en Odisha, Chhattisgarh y Jharkhand, y hay que decirlo porque las dos fuentes la describen con los estados de antes del año 2000, Bihar, Orissa y Madhya Pradesh: Jharkhand y Chhattisgarh se separaron en noviembre de 2000 y Orissa se llama Odisha desde 2011. Las cuatro áreas protegidas de la propia tabla de WWF lo confirman —Sunabeda y Debrigarh en Odisha, Kanger Ghati y Gomarda en Chhattisgarh— y su justificación de delineación nombra la provincia biótica de Chhota-Nagpur, que es la meseta de Jharkhand. Cuánto queda lo contestan dos evaluaciones distintas y van las dos: WWF (2002) dice más de tres cuartas partes del hábitat aclarado o degradado, con unos pocos bloques intactos de más de 2.000 km², y One Earth (2020) dice cerca del 90 %. Las cuatro protegidas suman 1.460 km² en la tabla del WCMC de 1997 —unos 1.600 km² para One Earth—, alrededor del 2,5 % de la ecorregión, y sólo una pasa los 500 km². No es rica ni endémica: no hay mamíferos endémicos de la ecorregión y ninguna de las 261 aves lo es. Lo que la hace pesar es otra cosa: es un eslabón del programa del tigre de la India. Estado declarado: crítico o en peligro.',
    vegetacion: 'El tipo forestal corresponde a las vegetaciones Shorea-Buchanania-Cleistanthus y Shorea-Cleistanthus-Croton que mapearon Gaussen y otros en 1973. La original era un bosque multiestrato dominado por el sal (Shorea robusta), y en buena parte quedó reemplazada por teca (Tectona grandis), que prefiere las condiciones más secas; lo que hay hoy es mayormente matorral abierto, convertido a matorral y sabana arbolada por el pastoreo intensivo, el fuego y la extracción de productos no madereros. Las asociaciones que la fuente enumera son Anogeissus latifolia, Dalbergia latifolia, Pterocarpus marsupium, Stereospermum suaveolens, Spondias pinnata, Cleistanthus collinus, Acacia lenticularis, Flacourtia indica, Boswellia serrata, Butea monosperma, Sterculia urens, Cochlospermum religiosum y Euphorbia nivulia, con manchones gregarios de bambú macizo (Dendrocalamus strictus) en los sectores más húmedos. Hay un dato de esa lista que sirve para plantar y conviene no pasar de largo: Cleistanthus collinus puede liberar sustancias tóxicas para otras especies, y por eso aparecen rodales monoespecíficos. Un manchón puro de esa especie no es un buen sitio de arranque para una mezcla. Y sobre el pastoreo: la fuente dice que el fuego se prende con regularidad para favorecer tierra de pastoreo. Eso mide la presión que hay, no la aptitud del sitio, así que el +10 de pasturas del bioma queda como está, con su advertencia de descanso, y no se mueve con ese argumento.',
    fauna: 'Sesenta y ocho especies de mamíferos, ninguna endémica de la ecorregión. Entre las amenazadas, el tigre (Panthera tigris), el cuón o dhole (Cuon alpinus), el oso bezudo (Melursus ursinus) y el antílope de cuatro cuernos o chousingha (Tetracerus quadricornis), que es la especie emblema que elige One Earth: unos 60 cm a la cruz, uno de los antílopes más chicos que se conocen, con dos pares de cuernos —uno detrás de las orejas y otro en la frente—, solitario o en grupos de tres a cinco, que vive en bosque seco con sotobosque o cobertura de pasto densa y se corre de donde hay actividad humana. Las 261 aves no incluyen ninguna endémica. Dos son cálaos, el gris indio (Ocyceros birostris) y el oriental de pico blanco (Anthracoceros albirostris), y las dos necesitan árboles altos y maduros para anidar, por lo que las fuentes las proponen como especies focales del manejo forestal: si el monte que queda no tiene árboles grandes, los cálaos no están, y eso se puede mirar sin ser biólogo.',
    suelos: 'Ahora sí hay reparto de SoilGrids, medido contra el polígono sobre 1.138.984 píxeles de 232 m: Luvisols 39,1 %, Vertisols 32,5 %, Leptosols 9,7 %, Cambisols 8,4 % y Acrisols 7,8 %. HWSD v2 sigue sin extraerse. Y ese reparto corrige lo que esta ficha afirmaba. Decía que la ecorregión está afuera de la traza basáltica del Decán y que por eso el vertisol negro del encabezado del bloque no se hereda: lo primero es cierto, lo segundo no. Un tercio largo del polígono es vertisol, y no está arrinconado —por tercios de superficie va de 24 % en el oeste a 48 % en el centro y 25 % en el este, y de 26 % en el norte a 31 % en el sur—, así que un predio cualquiera tiene alrededor de una chance en tres de caer sobre suelo que se agrieta. Esto importa porque la app ya lo detecta sola en el punto, por arcilla y CEC, y marcaba «posible suelo expansivo» en un tercio de la ecorregión mientras esta ficha decía que acá no hay: eran dos partes del mismo programa contradiciéndose. Qué cambia un vertisol está escrito en la ficha del Decán central, medido en el ICRISAT: la infiltración no es un número sino una curva que se derrumba, y el coeficiente anual de escorrentía que sale del grupo hidrológico lo sobreestima al doble o al triple. Bandyopadhyay y otros (2025) midieron índices de pedogénesis en catenas de los distritos de Sambalpur y Koraput, en Odisha, y Sambalpur es justamente donde está Debrigarh, una de las cuatro áreas protegidas de la ecorregión. Lo que encontraron: en piedemontes y tierras altas de granito-gneis, cuarcita y khondalita, alfisoles rojos ferruginosos (Typic Rhodustalfs), y Rhodic Paleustalfs en las tierras altas de charnockita, con alta rojez y alto desarrollo relativo del perfil, o sea perfiles maduros y relictuales. En los valles entre cerros, los valles y las planicies la pedogénesis está estancada y con gleyización —Aquic Rhodustalfs, Aquic Haplustalfs, Oxyaquic Haplustalfs y Typic Endoaqualfs— bajo condiciones reducidas. La consecuencia de diseño está en el propio trabajo, porque el índice de calidad de suelo les sale inverso al de pedogénesis: los valles y las planicies, con calidad alta, son los que aguantan diversificación de cultivos, y las tierras altas y los piedemontes, al revés, los promueven para agrihorticultura, agroforestería y horti-silvicultura. Ese trabajo sigue en pie y ahora se entiende dónde encaja: los alfisoles rojos que midieron se corresponden, en línea gruesa, con el 39 % de Luvisols del zonal, que es el orden dominante, y los dos distritos que muestrearon quedan en los bordes del polígono —Sambalpur al nordeste, Koraput al sudoeste—, no en el centro, que es justamente el tercio más vertisólico. Son catenas de dos distritos y no un porcentaje del polígono, así que lo que aportan no es el reparto sino la regla de ladera: en el fondo de valle el sitio da más, con el contrapeso de la gleyización, y en la media loma manda el perfil maduro. Y la estadística agrícola de distrito agrega el tercer dato, que es el más práctico: Kondagaon, en la meseta de Bastar, nombra entre sus cinco suelos mayores el vertisol con su nombre vernáculo, kanhar, mientras Sundargarh, en el borde norte, le da sólo el 3,3 % de suelo negro. El vertisol está, y dónde está cambia distrito a distrito.',
    saberes: [],
    especies: [
      'Sal (Shorea robusta)',
      'Teca (Tectona grandis)',
      'Dhaura (Anogeissus latifolia)',
      'Palo de rosa de la India (Dalbergia latifolia)',
      'Palo de kino (Pterocarpus marsupium)',
      'Incienso de la India (Boswellia serrata)',
      'Cleistanthus collinus',
      'Bambú macizo (Dendrocalamus strictus)',
    ],
    cultivos: ['arroz', 'maiz_tropical', 'guandul', 'mani', 'sesamo', 'garbanzo', 'batata', 'chile_seco', 'cebolla', 'papa', 'platano', 'vetiver'],
    aptitud: [
      { uso: 'huerta', delta: -10, razon: 'Se mantiene el número del bioma y se cambia la variable. El bioma penaliza porque sin riego ni cosecha de agua la huerta queda parada varios meses del año, y eso sigue valiendo. Lo que agrega el lugar es dónde cae el predio en la ladera: el trabajo de pedogénesis hecho en catenas de esta misma ecorregión encuentra el índice de calidad de suelo invertido respecto del de madurez, y de ahí saca que los valles y las planicies son los que aguantan diversificación de cultivos, mientras las tierras altas y los piedemontes de alfisol rojo maduro los promueve para agrihorticultura y agroforestería. Así que antes que la lluvia, mirá la pendiente y la posición en el relieve: en el fondo de valle el sitio da más de lo que este número dice, y en la media loma la huerta es la menos indicada de las opciones que el lugar acepta. Un solo delta no puede decir las dos cosas, y por eso queda el del bioma. El contrapeso del valle está en el mismo trabajo y hay que decirlo: esa calidad alta viene con gleyización, o sea con agua estancada parte del año.' },
      { uso: 'forestal', delta: 10, razon: 'El bioma seco no nombra el uso forestal, y acá hay con qué nombrarlo. Entre tres cuartas partes y el 90 % del hábitat ya está aclarado o degradado, así que lo probable es que el predio esté sobre tierra alta o de piedemonte y no sobre monte en pie, y el trabajo de catenas de esta ecorregión promueve para esas posiciones, textualmente, agrihorticultura, agroforestería y horti-silvicultura: sistemas con árbol, sobre el suelo que ya hay. El contrapeso es lo que impide leer esto como una autorización para cortar: los dos cálaos de la ecorregión necesitan árboles altos y maduros para anidar, y lo que queda de monte grande es justamente lo escaso. Este número vale para armar monte nuevo, no para carnear el que está en pie. Y una advertencia de plantación: Cleistanthus collinus, que está en la lista de la fuente, puede liberar sustancias tóxicas para otras especies, y un rodal puro de esa especie no es un buen punto de partida para una mezcla.' },
      { uso: 'reserva', delta: 15, razon: 'Las acciones de conservación prioritarias que publica la ficha de esta ecorregión no hablan sólo de las reservas: la segunda pide asegurar los bosques y los montes poco degradados que dan conectividad o están pegados a las reservas existentes, como hábitat protegido adicional. Eso está dirigido a la tierra de afuera, que es donde está el predio. Cuatro áreas protegidas sobre alrededor del 2,5 % de la ecorregión, una sola de más de 500 km², y bloques de más de 2.000 km² todavía en pie: lo escaso acá no son las especies —no hay endemismos y la propia fuente dice que no es excepcionalmente rica— es la superficie conectada. Si una parte del predio es monte o monte poco degradado y linda con lo que queda, dejarla es la decisión que la evaluación pide.' },
    ],
    fuentes: [wwf('im0208', 'Northern Dry Deciduous Forests'), ONE_EARTH_297, BANDYOPADHYAY, SOILGRIDS, HENGL, ICAR_KONDAGAON, ICAR_SUNDARGARH, RESOLVE],
  },

  // IN · ECO_ID 298 · bioma 2 · confianza media
  decan_sur_elefantes: {
    id: 'decan_sur_elefantes',
    nombre: 'Bosques secos del Decán sur',
    emoji: '🐘',
    color: '#A77B45',
    resumen: 'La mitad sur de la meseta del Decán, a sotavento de los Ghats occidentales, repartida entre Karnataka y Tamil Nadu: unos 82.000 km² —8.243.000 ha— de bosque seco alto. Acá vive la población de elefante asiático más grande del mundo. One Earth describe el rango de elefantes Brahmagiri-Nilgiri-Ghats orientales, 12.000 km² que entran desde el bosque deciduo húmedo de los piedemontes hasta el corazón de esta ecorregión, con unos 6.300 animales; WWF, citando a Sukumar (1989), estima más de 6.000 para la población de los Nilgiris a los Ghats orientales y la llama la mayor población única de elefantes de la India. Más del 80 % del bosque natural está aclarado, con dos bloques contiguos grandes que aguantan en el norte, y las siete áreas protegidas suman unos 1.110 km², poco más del 1 % de la ecorregión, ninguna de más de 500 km²: la propia evaluación llama a esa cobertura lamentablemente inadecuada. El estado pasó de en peligro a crítico por la presión de la población humana sobre los bloques que quedan. Y hay una segunda medición, de otro tipo y con otra ventana, que va al lado y no en lugar de la primera: Kalam y otros (2025) reconstruyeron el monte seco de la India desde 1880 y para esta ecorregión miden una pérdida de 1,7 millones de hectáreas, el 62 %, entre 1880 y 2020, y de 0,5 millones, el 34,6 %, entre 1995 y 2020. No son la misma cuenta: una es la fracción de bosque natural aclarada según la evaluación de WWF y la otra es superficie de monte seco de un conjunto de mapas satelitales empalmado con mapas históricos.',
    vegetacion: 'Champion y Seth (1968) los clasifican como bosques deciduos mixtos secos del sur, donde la teca no es conspicua. La estructura es de tres pisos: dosel superior de 15 a 25 m, estrato intermedio de 10 a 15 y sotobosque de 3 a 5, con lianas en el bosque maduro y denso. La vegetación se caracteriza por Boswellia serrata, Anogeissus latifolia, Acacia catechu, Terminalia tomentosa, Terminalia paniculata, Terminalia bellirica, Chloroxylon swietenia, Albizia amara, Cassia fistula, Hardwickia binata, Dalbergia latifolia, Stereospermum personatum, Pterocarpus marsupium, Diospyros montana y Shorea talura. El sándalo indio (Santalum album) es una de las especies importantes de este bosque y fue extraído selectivamente de casi todos los bosques de la ecorregión: es la madera considerada la segunda más cara del mundo. La lluvia anual va de 900 a 1.500 mm, porque la cordillera intercepta la humedad del monzón del suroeste y el relieve ondulado modula cuánta sombra de lluvia le toca a cada sector, con veranos de más de 40 °C. Al oeste la flanquea bosque deciduo húmedo y al este matorral espinoso, así que la ecorregión es probablemente una transición de humedad de oeste a este. Hay un dato que explica qué pasa si se pastorea sin descanso, y está visto en el paisaje y no deducido: las plantas espinosas se vuelven más comunes donde la presión de pastoreo es alta, y la mayor parte de estos bosques secos ya está degradada a matorral espinoso. Por eso el +10 de pasturas del bioma queda como está, con su advertencia de descanso: el dato dice qué cuesta ignorarla, no que el sitio no sirva. Y una abstención, que también es una decisión: el bioma seco no nombra el uso forestal y acá no se le agrega, al revés de lo que se hizo en el Decán central. El único árbol de alto valor que la fuente destaca ya fue extraído selectivamente de casi todos los bosques, y eso habla de la presión de extracción y no de si el sitio cría monte; y las prioridades publicadas para esta ecorregión son de conservar lo que está en pie y de conectar, no de plantar. Si aparece un trabajo de restauración de bosque seco del sur del Decán, el número sale de ahí.',
    fauna: 'Setenta y cinco especies de mamíferos, una casi endémica: el murciélago frugívoro de Salim Ali (Latidens salimalii), en peligro crítico. Entre las amenazadas, el elefante asiático (Elephas maximus), el cuón (Cuon alpinus), el oso bezudo (Melursus ursinus), el chousingha (Tetracerus quadricornis), el gaur (Bos gaurus) y la ardilla gigante grisácea (Ratufa macroura). Unas 260 aves, con dos casi endémicas: el charlatán rufo (Turdoides subrufus) y el bulbul de garganta amarilla (Pycnonotus xantholaemus). Dos más están amenazadas a escala global y la fuente pide atención para ellas, la avutarda india (Ardeotis nigriceps) y el florican menor (Eupodotis indica). Dos unidades de conservación del tigre de prioridad alta, Periyar-Kalakad y Dandeli-Bandipur, se pisan con partes de la ecorregión. Y una advertencia que la fuente da sobre los errores de planificación, que vale para el diseño de un predio: acá la conservación mal planificada introdujo especies exóticas y convirtió pastizal y matorral abierto, que son justamente los hábitats que la avutarda y el florican necesitan. El claro no es automáticamente tierra disponible.',
    suelos: 'Ya hay reparto de SoilGrids medido contra el polígono, sobre 1.552.535 píxeles de 232 m, y es el que más corrige a su propia ficha de todo el bloque: Vertisols 42,4 %, Luvisols 26,3 %, Cambisols 17,2 %, Lixisols 9,5 %, Leptosols 2,8 % y Acrisols 1,6 %. Esta ficha decía que el vertisol negro del encabezado del bloque no se hereda tampoco acá. Se hereda, y es el orden dominante. HWSD v2 sigue sin extraerse, así que la comparación entre las dos bases, que es la que la regla de acequia pide, todavía no se puede hacer. Lo segundo, y pesa más que el promedio: el vertisol no está repartido parejo. Por tercios de superficie en latitud es el 75,1 % del tercio sur, el 37,3 % del centro y el 14,9 % del norte, mientras el Luvisol hace el camino inverso — 2,6 %, 28,9 % y 47,5 %. El polígono junta dos provincias de suelo: la llanura de suelo negro algodonero del extremo meridional de la península, que baja hasta los 8,5º de latitud, y la meseta roja del norte. Dentro de esta misma ecorregión, mudarse trescientos kilómetros al norte cambia el suelo entero, y un solo número no puede decirlo. La estadística agrícola de Chamarajanagar —el distrito de Bandipur y BRT, que cae en el tercio central— da suelos negros medios en el 16,0 % del distrito contra rojo franco 14,2 % y rojo franco arenoso 4,8 %; esas tres filas suman el 35 % y el resto, que es bosque, queda sin clasificar, así que renormalizado sobre lo que sí clasificó el negro es el 46 %: el mismo orden que el 37,3 % que SoilGrids da para ese tercio. Lo que sigue valiendo del primario es la frase que decidía el diseño, las laderas onduladas tienen suelos muy someros, y con lluvia de 900 a 1.500 mm un perfil somero deja poca reserva útil por más que llueva. Pero ahora hay que leerla junto con el vertisol, porque en el Decán central está medido que un vertisol profundo guarda unos 230 mm de agua útil y uno somero unos 120: acá la pregunta por la profundidad del perfil vale el doble.',
    saberes: [],
    especies: [
      'Sándalo indio (Santalum album)',
      'Incienso de la India (Boswellia serrata)',
      'Dhaura (Anogeissus latifolia)',
      'Anjan (Hardwickia binata)',
      'Palo de rosa de la India (Dalbergia latifolia)',
      'Chloroxylon swietenia',
      'Albizia amara',
      'Terminalia tomentosa',
    ],
    cultivos: ['maiz_tropical', 'arroz', 'sorgo', 'mani', 'cana_azucar', 'girasol', 'algodon', 'guandul', 'caupi', 'platano', 'cebolla', 'chile_seco', 'vetiver'],
    aptitud: [
      { uso: 'huerta', delta: -10, razon: 'Se confirma el número del bioma y se nombran las dos variables que lo mueven adentro de la ecorregión, porque acequia las mide las dos. La primera es la lluvia anual, que va de 900 a 1.500 mm según cuánta sombra de lluvia le toque al sector: al oeste la flanquea bosque deciduo húmedo y al este matorral espinoso, así que el extremo seco de esta ecorregión ya es vecino de la estepa espinosa y el húmedo no. La segunda es la profundidad del perfil: la fuente dice que las laderas onduladas tienen suelos muy someros, y un perfil somero deja poca reserva de agua útil por más que llueva. Mirá los dos campos juntos: con lluvia alta y perfil profundo este castigo es más duro que el sitio, y con cualquiera de las dos cosas en contra —900 mm, o media loma somera— es más suave que el sitio. El bioma penaliza por falta de agua y eso no se cancela con un argumento de suelo: queda el −10 y lo que cambia es dónde mirar.' },
      { uso: 'reserva', delta: 20, razon: 'Las acciones prioritarias que publica la ficha de esta ecorregión son tres y dos están dirigidas a la tierra de afuera de las reservas: planificar el uso del suelo para evitar el desmonte no regulado y recuperar conectividad, e integrar al sistema de áreas protegidas los bosques y las áreas de conservación no tradicionales. Siete áreas protegidas sobre poco más del 1 % de la ecorregión, ninguna de más de 500 km², con la propia evaluación llamando a eso lamentablemente inadecuado, y todo adentro de un rango de 12.000 km² que sostiene la población de elefante asiático más grande del mundo. Un predio ahí comparte terreno con ese corredor, se lo planifique o no, y dejar en reserva lo que queda de monte es la pieza que el sistema público no tiene. Lo que este número no dice es dónde pasa el corredor: la ecorregión entera lo contiene, el trazado fino no está en estas fuentes y se verifica en el terreno.' },
    ],
    fuentes: [wwf('im0209', 'South Deccan Plateau dry deciduous forests'), ONE_EARTH_298, KALAM, SOILGRIDS, HENGL, ICAR_CHAMARAJANAGAR, RESOLVE],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // Las tres del 05/11/2026 — cada una destraba una práctica ya escrita
  // ─────────────────────────────────────────────────────────────────────────

  // IN/BD · ECO_ID 323 · bioma 14 · confianza media
  manglares_sundarbans: {
    id: 'manglares_sundarbans',
    nombre: 'Manglares del Sundarbans',
    emoji: '🌊',
    color: '#2F6B57',
    resumen: 'El manglar más grande del mundo, en el delta que forman juntos el Ganges, el Hooghly, el Padma, el Brahmaputra y el Meghna: 2.048.000 ha repartidas entre Bangladesh y la India, sobre un delta de más de 10.000 km². El nombre es el del árbol que lo domina, Heritiera fomes, que en bengalí se llama sundri. Y hay algo que el nombre de la ficha esconde y que decide todo lo demás: el polígono no es sólo manglar. El Banco Mundial cuenta, del lado indio, unos 4.200 km² de bosque de reserva y unos 5.400 km² de área no forestada sobre el borde norte y noroeste, que es la parte habitada: 54 islas con más de 4,4 millones de personas, repartidas en 19 bloques administrativos de North y South 24 Parganas. Eso no está afuera de la ecorregión: Gosaba, Basanti, Sagar e Hingalganj —cuatro de esos bloques— dan los cuatro 323 contra RESOLVE. Del bosque total, unos 10.200 km², cerca del 40 % cae en Bengala Occidental y el resto en Bangladesh. El 40 % del bosque de reserva indio está declarado área protegida, y la reserva de tigres del Sundarbans suma 2.585 km², de los cuales 1.600 son tierra y 985 son agua. One Earth le pone meta de conservación del 35 % y nivel de protección 9 sobre 10, el más alto de las fichas de este bloque. La mitad del manglar, en cambio, ya se cortó para leña.',
    vegetacion: 'Comunidad dominada por Heritiera fomes, con Avicennia, Xylocarpus, Sonneratia, Bruguiera, Ceriops, Aegiceras y Rhizophora, y nipa —una palma adaptada a estuarios— bordeando los canales. El bosque sin disturbar tiene dosel denso y un sotobosque de plantines y renovales de las mismas especies del dosel. UNESCO cuenta 81 especies de plantas de manglar, la mayor diversidad de manglar del planeta. Y acá hay que detenerse en la lluvia, porque las tres fuentes no dicen lo mismo y la diferencia es grande: One Earth da más de 3.500 mm anuales para la ecorregión; UNESCO da 1.920 mm de media anual para la reserva de biosfera india; y el volumen de la UICN para el lado de Bangladesh mide, adentro del bosque, de 1.600 mm en el oeste a 2.000 mm en el este, con el 80 a 85 % cayendo entre mayo y septiembre. Dos mediciones independientes caen entre 1.600 y 2.000 y la cifra de escala de ecorregión casi la duplica. No se elige una: acequia lee la lluvia en el punto y el panel de clima es el que manda. Lo que sí hay que leer de esas fuentes es el balance, que es el dato que diseña: el presupuesto de precipitación de la UICN da una estación seca severa de seis meses en la que la lluvia queda por debajo de la demanda de evapotranspiración por unos 500 mm, con el peor momento entre febrero y abril, cuando la humedad del suelo está en su mínimo anual y el único agua disponible para transpirar es la superficial de los ríos y los caños. En el invierno seco las mareas se quedan bajas y áreas grandes del manglar pasan un período expuesto, sin inundación mareal. Los ciclones violentos aparecen de mediados de mayo a mediados de junio y otra vez en octubre y principios de noviembre; los de otoño duran más, traen lluvia y vienen con marea de tormenta.',
    fauna: 'Es el único manglar que sostiene una población viable de tigre (Panthera tigris), que vive y nada entre las islas y caza chital, jabalí y hasta macacos; la gente que entra a juntar miel, pescar y hacer carbón también cae de vez en cuando. Más de 170 especies de aves, con 12 rapaces coexistiendo. Entre los mamíferos amenazados, el gato pescador (Prionailurus viverrinus), que se mete al agua a cazar peces y cangrejos sobre el borde de los canales, el gato selvático, pangolines y zorros voladores. En el agua, el cocodrilo de pantano y el marino (Crocodylus porosus), el varano acuático —el segundo lagarto más grande del mundo—, tiburones y delfines del Ganges (Platanista gangetica). Y los saltarines del fango, peces que respiran aire, salen del agua a los bancos de barro y trepan a los árboles. UNESCO cuenta para la reserva india 1.586 especies animales: más de 40 mamíferos, 163 aves, 56 reptiles, 165 peces, 23 moluscos, 15 langostinos y 67 cangrejos.',
    suelos: 'Aluvión deltaico reciente, fino, bajo mareas. El resumen zonal de SoilGrids contra el polígono, sobre 343.237 píxeles de 232 m, da Fluvisols 96,7 %, Gleysols 1,5 % y Solonchaks 1,4 %: aluvión casi puro, que es lo que el delta predice. HWSD v2 sigue sin extraerse. Y ese reparto tiene un límite que pega justo acá: los suelos tiónicos —los sulfatados ácidos— son un cualificador de la WRB y no un grupo de referencia, así que la capa que se usa no los puede distinguir y ese 1,4 % de salinos es un piso, no el total. En un manglar es probable que el perfil sea tiónico y el reparto no lo diga. El trabajo sobre suelos sulfatados ácidos del delta del Ganges, que es de licencia CC-BY, sigue sin citarse porque su editorial contesta con una verificación anti-bot y no se pudo leer. Lo que sí hay es el mecanismo completo, medido y publicado, y es más útil que cualquier porcentaje. El terraplén que protege también hunde. Los terraplenes del Sundarbans —3.500 km en total, de los cuales 800 km son vulnerables a romperse, y construidos desde mediados del siglo XIX— se levantaron para dejar afuera la marea, y al hacerlo cortaron por completo la deposición de sedimento adentro de las áreas protegidas: la tierra ya no tiene cómo subir sola. El resultado es tierra baja, típicamente por debajo de la línea de marea alta, que se inunda con lluvia fuerte y pasa períodos largos de agua estancada durante el kharif, y eso condiciona qué se puede sembrar, con qué variedad y cuánto se cosecha. De ahí el predominio del arroz aman de monzón: el informe lo dice sin vueltas, para el agricultor no hay elección efectiva. La sal entra por dos caminos distintos, y conviene saber cuál es cuál porque se corrigen distinto: por inundación mareal cuando el terraplén se rompe, y por ascenso capilar desde las capas de abajo durante el rabi, el invierno. Para cultivar hay que lavar esas sales hacia abajo con agua dulce, y agua dulce casi no hay: los acuíferos dulces están, en promedio, entre 160 y 400 m de profundidad. Un análisis de más de 10.000 muestras de suelo de ocho bloques encontró el 32,4 % con salinidad alta —conductividad eléctrica por encima de 3 mmho/cm— y cerca del 40 % del área bruta cultivada de los bloques de North 24 Parganas está afectada por sal. Después de un ciclón la sal se suele lavar con unas pocas lluvias fuertes y la tierra vuelve a servir; después del Aila el suelo tardó más de un año de lluvias, y el mecanismo de la casa fue migrar a Calcuta y volver cuando el suelo se recuperó. Dos números de escala, para no diseñar sobre una finca imaginaria: la tenencia media entre quienes cultivan es de 0,36 ha, el 55,5 % de los que tienen tierra propia tienen entre 0,01 y 0,20 ha, y sólo el 16,3 % hace policultivo. El arroz es la producción principal; el informe nombra además frutas, verduras, sésamo, algodón, legumbres y hoja de betel, y el girasol, el algodón y el poroto mungo entran por programas de fomento. La hoja de betel y el mungo no tienen id en el catálogo de cultivos y van nombrados acá.',
    saberes: [],
    especies: [
      'Sundri (Heritiera fomes)',
      'Mangle gris (Avicennia marina)',
      'Mangle rojo (Rhizophora apiculata)',
      'Keora (Sonneratia apetala)',
      'Mangle de flores grandes (Bruguiera gymnorhiza)',
      'Goran (Ceriops decandra)',
      'Nipa (Nypa fruticans)',
    ],
    cultivos: ['arroz', 'sesamo', 'algodon', 'girasol'],
    aptitud: [
      { uso: 'huerta', delta: -35, razon: 'Se confirma el número del bioma y se cambia la variable que lo decide. El bioma castiga por suelo salino y anegado, y para el manglar intermareal eso basta; pero el polígono incluye 54 islas con 4,4 millones de personas que cultivan, así que la pregunta no se puede contestar con la lluvia anual. La variable es si la parcela está detrás de un terraplén y cuánta sal sube en el rabi. Y la respuesta medida no es buena para la huerta: adentro del terraplén la deposición de sedimento se cortó, la tierra no sube, queda por debajo de la marea alta y se anega largo en el kharif, y el informe del Banco Mundial dice que la tierra intermareal ganada sólo sirve para un solo cultivo de arroz, porque el riego de invierno es imposible por la salinidad de la marea. La restricción principal que declaran los propios productores es la falta de riego: el 42 % depende de la lluvia y sólo el 6 % tiene pozo o estanque. Así que antes que el total de lluvia, mirá el agua dulce disponible y la época: si hay forma de lavar sal con agua dulce en el rabi, este castigo es más duro que el sitio; si no la hay, es exactamente el sitio.' },
      { uso: 'frutales', delta: -35, razon: 'Se confirma, y por un motivo que es propio de lo perenne y no aparece en el número de la huerta. El bioma ya dice que ningún frutal tolera la salinidad y la falta de oxígeno del suelo intermareal, y que plantar exige drenar. Lo que agrega el lugar es el riesgo que corre una inversión de varios años: la sal entra cuando el terraplén se rompe, y hay 800 km de terraplén vulnerable sobre 3.500. Un cultivo anual pierde una temporada y vuelve a sembrar cuando unas lluvias fuertes lavaron la sal; después del ciclón Aila el suelo tardó más de un año de lluvias en recuperarse, y eso es lo que mata un monte frutal recién plantado. Si igual se planta, el criterio no es la especie sino la cota y la distancia al terraplén.' },
      { uso: 'pasturas', delta: -30, razon: 'Se confirma. Sobre el manglar intermareal el número es del bioma y no hace falta discutirlo. Detrás del terraplén el límite es otro y conviene nombrarlo: no hay base forrajera que sostener, porque la tierra baja y anegada va al único cultivo posible, el arroz de monzón, y la tenencia media entre quienes cultivan es de 0,36 ha. Lo que se mide después del ciclón dice cuánto cuesta ignorarlo —el 80 % de los hogares encuestados tenía menos animales que el año anterior, el 40 % por inundación, el 30 % por enfermedad y el 15 % por falta de forraje—, pero eso mide lo que pasó y no la aptitud del sitio: el delta queda por lo primero.' },
      { uso: 'reserva', delta: 30, razon: 'Se confirma el número del bioma con el mecanismo del lugar, que es defensa de costa y es cuantificable. Los bosques del Sundarbans forman la barrera natural que protege de los ciclones y de la marea a los cerca de 14 millones de habitantes de la región metropolitana de Calcuta y a los asentamientos del delta. Y hay una lectura más chica y más directa para quien tiene un predio acá: el manglar que queda por delante del terraplén es lo que sostiene al terraplén, de cuyos 3.500 km ya hay 800 vulnerables. Dejar el manglar en pie no es una concesión al paisaje, es la obra de protección más barata que hay en el predio. One Earth le pone meta de conservación del 35 % con nivel de protección 9 sobre 10, y el 40 % del bosque de reserva indio ya está declarado área protegida.' },
    ],
    fuentes: [ONE_EARTH_323, BANCO_MUNDIAL_SUNDARBANS, UNESCO_SUNDARBANS, UICN_SUNDARBANS, SOILGRIDS, HENGL, RESOLVE],
  },

  // MM · ECO_ID 294 · bioma 2 · confianza media
  bosques_secos_irrawaddy: {
    id: 'bosques_secos_irrawaddy',
    nombre: 'Bosques secos del Irrawaddy',
    emoji: '🐢',
    color: '#A8753F',
    resumen: 'Varios manchones de bosque seco en las cuencas del Irrawaddy, el Sittaung y el Salween, en el centro de Myanmar: 3.516.000 ha —unos 35.160 km²— en el único país que la ecorregión toca. Es la zona seca del país, a sombra de lluvia, y es además una de las regiones más pobladas y más cultivadas de Myanmar: casi todo el bosque ya fue convertido y lo que queda está degradado. Tiene uno de los tres refugios importantes de la tortuga estrellada birmana, en peligro crítico, y el santuario de vida silvestre de Minzontaung —22,6 km², chico— sostiene una población globalmente importante de esa especie, protegida por la creencia local de que matarla o juntarla trae mala suerte. Una corrección de lectura, porque es fácil de repetir: One Earth le pone meta de conservación del 9 % y nivel de protección 1, y ese nivel no es la fracción protegida sino el porcentaje de la meta de la Red de Seguridad Global en una escala de 0 a 10; la página no publica qué porcentaje de la ecorregión está protegido. La mayoría de los mamíferos grandes que vivían acá fue extirpada.',
    vegetacion: 'Árboles espinosos, achaparrados y de poca altura —Terminalia oliveri, Tectona hamiltoniana, Senegalia catechu y Bauhinia racemosa— y los bosques de dipterocarpáceas que localmente se llaman Indaing, que se clasifican en Indaing alto y bajo por la estructura: el alto tiene dipterocarpáceas grandes y altas, y el bajo son los mismos bosques achaparrados, en buena medida por corte y quema repetidos del alto. Los dos tipos están extendidos y se caracterizan por Dipterocarpus tuberculatus, Shorea oblongifolia, Shorea siamensis y teca (Tectona grandis), la madera por la que Birmania fue famosa. También son comunes los bambúes altos: Dendrocalamus strictus, Bambusa polymorpha y B. tulda. La lluvia es el dato que ordena todo lo demás, y hay que leerlo entero: son unos 650 mm anuales, que empiezan alrededor de mediados de julio y caen de forma esporádica y torrencial hasta octubre, y la frase que explica el diseño es que rara vez hay más de quince días de lluvia en el año. La FAO encuadra la zona seca central entre 500 y 1.000 mm en su perfil hídrico y entre 728 y 849 mm en su documento de suelos, contra una media nacional de 2.341 mm; el extremo húmedo del país, en la costa de Rakhine y Tanintharyi, llega a 4.000 o 6.000 mm. Dos cosas más que esta ecorregión tiene y que no son la lluvia: los vientos del sur del verano erosionan los sustratos blandos de arenisca y arcilla, y el rango térmico amplio meteoriza esas rocas blandas; y la recarga subterránea es casi nula, por lo que la escasez de agua es extrema.',
    fauna: 'Más de 300 especies de aves, con dos casi endémicas que lo son de los bosques secos de Myanmar: la urraca arbórea encapuchada de cola de raqueta (Crypsirina cucullata) y el charlatán de garganta blanca (Turdoides gularis). La urraca está restringida a la zona seca del centro del país, en especial a las planicies de inundación del Irrawaddy y el Sittaung, y sus poblaciones cayeron fuerte en los últimos años. La ecorregión se pisa con el Área de Aves Endémicas de las Planicies del Irrawaddy justamente por esas dos especies de rango restringido, y contiene varias Áreas Clave de Biodiversidad, sobre todo en tramos del río. La fauna que queda en las áreas protegidas es mayormente de talla media y chica: muntíaco, ciervo de Eld, sambar, leopardo común, gato selvático y chacal dorado. La especie emblema es la tortuga estrellada birmana.',
    suelos: 'Ya hay reparto de SoilGrids medido contra el polígono, sobre 681.743 píxeles de 232 m: Vertisols 34,6 %, Luvisols 30,4 %, Acrisols 21,5 %, Fluvisols 5,2 %, Cambisols 3,6 % y Gleysols 3,5 %. HWSD v2 sigue sin extraerse. Y ese 34,6 % no se puede tomar sin discutirlo, porque la otra fuente que esta ficha ya citaba dice otra cosa y la diferencia no es de matiz: la tabla nacional de la FAO le da a Myanmar entero 0,48 millones de hectáreas de vertisol, y el 34,6 % de este polígono son 1,22 millones, o sea dos veces y media el total del país adentro de una sola ecorregión. Con el luvisol pasa al revés y cierra bien: la FAO da 1,78 millones de ha de catena de luvisoles en el país y el 30,4 % de acá son 1,07 millones, el grueso de esa catena, que es justo lo que uno esperaría de la zona seca central. Así que la clase en duda es una sola, y esta ficha no la resuelve: dice cuánto puede estar errada y cómo se verifica. Un horizonte vértico se confirma en una calicata y no en un ráster, y la WRB pide tres cosas visibles: grietas de contracción de medio centímetro o más que abren y cierran con el agua, agregados en cuña inclinados entre 10º y 60º, y caras de deslizamiento en al menos el 10 % de las caras de los agregados. La advertencia vieja queda, con una corrección: el vertisol no se hereda de la traza basáltica del Decán —acá el sustrato son areniscas y arcillas blandas, erosionadas por el viento del verano y meteorizadas por el rango térmico, que no es basalto—, pero que no se herede no significa que no haya. Lo que sí se puede citar es la tabla nacional de tipos de suelo de la FAO, con el aviso de que es nacional y no una estadística del polígono: la catena de luvisoles ocupa 1,78 millones de ha —el 2,6 % del país— y la FAO le asigna como cultivos adecuados arroz, chile, maní, sésamo, algodón, legumbres, caña de azúcar, forraje, girasol, sorgo y hortalizas; el vertisol ocupa 0,48 millones de ha —el 0,7 %— con una lista parecida. Los luvisoles pueden tener un horizonte arcilloso compacto y poca reserva útil arriba; el vertisol guarda humedad pero se fisura y se anega por temporada. Cuál de los dos le toca al predio no lo contesta esta ficha: lo contesta el panel de suelo.',
    saberes: [],
    especies: [
      'Teca de hojas chicas (Tectona hamiltoniana)',
      'Terminalia oliveri',
      'Khair (Senegalia catechu)',
      'Bauhinia racemosa',
      'Dipterocarpo del Indaing (Dipterocarpus tuberculatus)',
      'Shorea siamensis',
      'Teca (Tectona grandis)',
      'Bambú macizo (Dendrocalamus strictus)',
    ],
    cultivos: ['arroz', 'mani', 'sesamo', 'chile_seco', 'algodon', 'sorgo', 'cana_azucar', 'girasol', 'maiz_tropical'],
    aptitud: [
      { uso: 'huerta', delta: -10, razon: 'Se confirma el número del bioma y se afila el motivo, que es más duro de lo que el bioma supone. El bioma dice que sin riego ni cosecha de agua la huerta queda parada varios meses del año. Acá la FAO dice algo peor: en Mandalay, Sagaing y Magway, que son la zona seca central, hace falta riego suplementario para el arroz de la temporada de lluvia, porque la lluvia no alcanza a cubrir la demanda del cultivo. No es que falte agua en la seca: falta también cuando llueve. Y el agua que hay es traída, con una historia larga: las primeras obras se hicieron cerca de Bagan en los siglos XI y XII, eran desvíos sobre tributarios del Irrawaddy medio y se construyeron justamente para darle seguridad al cultivo de la temporada principal. Hoy, de 1.841.000 ha regadas en el país en 2000, el 46 % se riega con bomba, el 31 % por canal, el 11 % por tanque y el 4 % por pozo entubado; todo el riego de Myanmar es por superficie y la expansión del bombeo eléctrico está limitada por el suministro de electricidad. Así que la variable es si el predio está adentro de un área de riego o tiene un pozo cavado a mano, y no cuánto llueve. Y una consecuencia de diseño que sale de los quince días de lluvia al año: con esa distribución el que decide es el almacenamiento, no repartir la infiltración a lo largo de la temporada.' },
      { uso: 'pasturas', delta: 10, razon: 'Se confirma el número del bioma con su advertencia, que acá tiene una razón extra y visible. El bioma dice que el pulso estacional favorece el pastoreo pero sólo con descanso, porque al final de la seca el suelo queda expuesto justo cuando llegan las primeras lluvias fuertes. En esta ecorregión las primeras lluvias son torrenciales y esporádicas desde mediados de julio, y el suelo descubierto tiene además dos agentes que el bioma no nombra: los vientos del sur del verano, que erosionan los sustratos blandos de arenisca y arcilla, y el rango térmico, que los meteoriza. La cobertura al final de la seca no es un detalle estético acá, es lo que impide que el perfil se vaya con la primera tormenta.' },
      { uso: 'reserva', delta: 15, razon: 'El bioma seco no nombra el uso de reserva y acá hay con qué nombrarlo, porque la tercera acción prioritaria que publica la ficha de la ecorregión está dirigida a la tierra de afuera de las áreas protegidas: traer los bosques que quedan, en especial los de las Áreas Clave de Biodiversidad que no están protegidas, bajo un paraguas de protección. La escala dice por qué: el único área protegida que la ficha nombra son 22,6 km² sobre 35.160, casi todo el bosque ya fue convertido y lo que queda está degradado. Dos aves de rango restringido dependen de eso —la urraca encapuchada está confinada a la zona seca y a las planicies de inundación del Irrawaddy y el Sittaung, y viene cayendo— y las Áreas Clave de Biodiversidad están sobre tramos del río. Si una parte del predio es monte en pie y linda con el río, dejarla es la pieza que el sistema público no tiene.' },
    ],
    fuentes: [ONE_EARTH_294, FAO_MYANMAR_AGUA, FAO_MYANMAR_SUELOS, SOILGRIDS, HENGL, WRB, RESOLVE],
  },

  // IN/LK · ECO_ID 315 · bioma 13 · confianza media
  matorral_espinoso_decan: {
    id: 'matorral_espinoso_decan',
    nombre: 'Matorral espinoso del Decán',
    emoji: '🌵',
    color: '#9B754A',
    resumen: 'El matorral espinoso bajo y ralo de las partes áridas de la meseta del Decán: 34.100.000 ha —341.000 km²— que se extienden por varios estados de la India y llegan hasta la península de Jaffna, en el norte de Sri Lanka. Lo primero, porque ya costó una entrada de otro lote: el 315 no es el 290. Dhule, Sakri, Shindkheda, Malegaon y Jalgaon dan los cinco 315, y Jaffna también; el Decán central de Hardwickia es otro polígono. Llueve menos de 750 mm, con casi todo entre mayo y octubre, y el verano pasa de 40 °C. Esas condiciones más siglos de influencia humana dieron el matorral de dosel bajo con árboles espinosos cortos y ralos que la ecorregión representa; hay manchones de bosque seco deciduo repartidos que bien pueden haber sido la vegetación original, antes de que la actividad humana empujara la transición al matorral. Once áreas protegidas apenas cubren el 1 % de la superficie. Acá vive la única población conocida de la corredora de Jerdon, un ave nocturna y terrestre descripta en 1848, redescubierta en 1986 después de que el último registro fuera de 1900. Y los manchones de bosque seco de las sierras de Tirupathi, que siguen bien forestadas, son conocidos por su flora medicinal y por una cícada endémica y amenazada, Cycas beddomei, restringida a esas sierras.',
    vegetacion: 'Dominan las acacias espinosas, que pasan a matorral de Euphorbia donde la lluvia es más baja y el sustrato queda expuesto y rocoso. La FAO ubica a esta formación dentro de las de matorral espinoso seco de la India, que van de bosque bajo a estepa desértica y aparecen desde el extremo sureste de la península por la faja semiárida del Decán a sotavento de los Ghats hasta Rajastán: vegetación xerófila, predominantemente espinosa, sobre suelos generalmente erosionados, pobres en nutrientes o fisiológicamente secos, con flora pobre y muy marcada por factores de degradación biótica. De esa clasificación salen las dos series que le corresponden a este polígono, Albizia amara en el sur de la India y Acacia catechu con Acacia arabica —hoy Vachellia nilotica— en la llanura del Decán y Gujarat. La misma fuente agrega una advertencia que conviene no saltear: parte de estos matorrales espinosos son probablemente series de reemplazo que hoy ocupan superficie de las series más húmedas, así que encontrar matorral no prueba que el sitio no dé más. La falta de un dosel cerrado deja pasar el sol y permite que crezcan pastos abajo, y esos pastos con las acacias sostienen varios mamíferos pastadores y ramoneadores y aves especialistas de pastizal: la avutarda india, el florican menor y la corredora de Jerdon. Prosopis juliflora, exótica y espinosa, está invadiendo las áreas degradadas junto con otras exóticas y empuja al ganado hacia las reservas forestales a buscar pastoreo. Y una distinción que decide un número: la fuente dice que el pastoralismo es un motor principal de la degradación, del pastoreo intenso con vacunos a la extracción de recursos del monte. Eso mide lo que hace la gente, no lo que el sitio aguanta, así que el −15 de pasturas del bioma queda con su propio argumento y no se mueve con ése.',
    fauna: 'Los herbívoros van del chousingha o antílope de cuatro cuernos, que es chico, al antílope negro y el ciervo manchado, y de ahí al sambar, el nilgai y el gaur. Entre los carnívoros grandes, tigre, leopardo común, chacal dorado, hiena rayada y jaurías de cuón; entre los chicos, gato selvático y zorro indio. Puede que queden poblaciones chicas de lobo indio en las áreas más remotas, pero se cree que la mayoría fue eliminada por una combinación de envenenamiento en represalia por la depredación de ganado y de falta de presas. El oso bezudo está pero no es común. La especie emblema es la corredora de Jerdon (Rhinoptilus bitorquatus), y la ecorregión comparte su única población con la del Decán central.',
    suelos: 'El reparto zonal de SoilGrids contra el polígono, sobre 1.649.131 píxeles de 460 m, da Vertisols 76,6 %, Luvisols 8,0 %, Cambisols 5,6 %, Lixisols 4,6 % y Leptosols 3,9 %: es la fracción de vertisol más alta de todo el bloque, por encima del 74,3 % del Decán central, y era de esperarse, porque la propia ficha dice que el 93 % del distrito de Dhule está sobre basalto de la traza. HWSD v2 sigue sin extraerse. Y hay algo mejor que un porcentaje, porque está medido adentro. La agencia de aguas subterráneas de Maharashtra, en su ficha del distrito de Dhule, que da 315, reporta el 93 % del distrito sobre basalto de la traza del Decán y el 7 % sobre aluvión del Tapi, y nombra los basaltos presentes: masivo, porfídico, amigdaloidal y zeolítico. Y da el dato que hay que mirar antes de contar con un pozo: el nivel del agua por división geológica. En las sierras del norte, sobre basalto amigdaloidal negro, está entre 2 y 5 m en la temporada de lluvia y entre 8 y 12 m en verano; en la sierra de Satmala, sobre basalto vesicular fracturado y zeolítico, entre 5 y 8 m contra 10 y 12 m. Esa distancia entre las dos columnas es la advertencia: el nivel que hay cuando llueve no es el nivel que hay cuando el cultivo lo necesita. Tres de los cuatro tahsils del distrito están declarados propensos a sequía. Y la lluvia anual no tiene un solo valor ni adentro de un mismo distrito: el GSDA da 512 mm para Dhule y el comisionado divisional de Nashik da 674 mm para el mismo Dhule, un 32 % de diferencia entre dos oficinas del mismo estado. La segunda agrega el gradiente interno, que es lo que de verdad sirve: el 88 % de la lluvia cae en el monzón del suroeste, julio es el mes más lluvioso, y Navapur, sobre el borde occidental contra los Ghats y el Satpuda, llega a 1.097,1 mm. Así que no se toma un anual de tabla: acequia lo lee en el punto. Lo que no se hace acá, y es una decisión: no se transfiere el escurrimiento medido del Decán central. En las microcuencas del ICRISAT, que están adentro del 290, el vertisol arcilloso con cultivo escurre del 7 al 11 % de la lluvia y el alfisol arenoso del 16 al 17 %, al revés de lo que dice cualquier tabla por textura. Es la misma provincia basáltica, pero es otro polígono, otra lluvia y otras pendientes, y no se encontró una medición comparable para el 315. Si aparece una, el número sale de ahí y no de acá.',
    saberes: [],
    especies: [
      'Albizia amara',
      'Khair (Senegalia catechu)',
      'Babul (Vachellia nilotica)',
      'Acacias espinosas (Acacia spp.)',
      'Euphorbias arborescentes (Euphorbia spp.)',
      'Cícada de Beddome (Cycas beddomei)',
    ],
    cultivos: ['trigo', 'mijo', 'sorgo', 'cebolla', 'algodon'],
    aptitud: [
      { uso: 'huerta', delta: -25, razon: 'Se confirma el número del bioma y se le corrige el ejemplo, que acá está mal elegido. El bioma dice que sin agua traída de otro lado no hay huerta y que el sistema histórico es el oasis; es cierto lo primero y no lo segundo. El sistema histórico del noroeste de Maharashtra es el phad: un desvío comunitario que saca agua del río con un bandhara, la pasa por canal a través de bloques de parcelas y la devuelve al río. No es un oasis, que concentra agua propia en un punto, sino un reparto en tránsito, con turnos. El GSDA cuenta 36 phad bandharas en el solo distrito de Dhule, muchos en buen estado y funcionando, y el registro le atribuye más de mil años. Que exista y sea viejo no levanta el castigo, y esto es lo que decide: la misma administración dice que la mayor parte del distrito no está bajo riego y que el cultivo depende fuertemente del monzón. Así que la variable es si el predio cae en el área de mando de un phad o abajo de un bandhara. Si cae, este número es más duro que el sitio; si no cae, es el sitio, y lo que define la ventana de la huerta es la profundidad del nivel de agua en verano, que acá se va a 8 o 12 m sobre basalto.' },
      { uso: 'pasturas', delta: -15, razon: 'Se confirma, y como límite de carga y de recuperación, que es lo que el bioma quiso decir: la carga que aguanta es baja y el error se paga con desertificación. Lo que agrega el lugar son las dos condiciones físicas que lo explican: lluvia por debajo de 750 mm concentrada entre mayo y octubre, con el resto del año seco, y sectores con el sustrato expuesto y rocoso, donde el matorral de acacias ya pasó a matorral de Euphorbia. Que acá el pastoralismo sea un motor principal de la degradación, con pastoreo intenso de vacunos, no se usa para este número: mide lo que está pasando y no lo que el sitio puede. Hay una consecuencia de manejo que sí sale de eso y vale decirla: Prosopis juliflora está invadiendo lo degradado y empuja al ganado hacia las reservas, así que el costo de sobrecargar no se paga sólo en kilos sino en una invasora que ocupa el lugar del pasto.' },
      { uso: 'reserva', delta: 15, razon: 'Se confirma el número del bioma, y acá el argumento es de superficie y no de costra biológica. Once áreas protegidas apenas cubren el 1 % de la ecorregión, y la propia evaluación dice que todavía quedan manchones dispersos del hábitat original que pueden y deberían conservarse. Lo que depende de esos manchones tiene nombre: la única población conocida de la corredora de Jerdon, la avutarda india, el florican menor y la cícada endémica Cycas beddomei. Y la primera acción recomendada está dirigida a la tierra de afuera de las reservas: evitar más conversión y degradación de los manchones que quedan, incluido el control de las invasoras. Si una parte del predio es matorral o bosque seco en pie, dejarla y controlar Prosopis es exactamente lo que la evaluación pide, y es también lo que evita que el pastoreo se corra a la reserva de al lado.' },
    ],
    fuentes: [ONE_EARTH_315, GSDA_DHULE, DIVCOM_NASHIK, FAO_FORMACIONES, SOILGRIDS, HENGL, RESOLVE],
  },
  // ─────────────────────────────────────────────────────────────────────────
  // Indochina continental — las 18 del 14/12/2026, que entraron por cobertura
  // ─────────────────────────────────────────────────────────────────────────
  // Ninguna de estas propone modificador de aptitud: ver el encabezado y
  // `DE_COBERTURA` en `tests/unit/contexto/aptitudIndomalaya.test.ts`.

  // KH/TH · ECO_ID 223 · bioma 1 · confianza media
  cardamomo_camboya: {
    id: 'cardamomo_camboya',
    nombre: 'Selvas de las montañas Cardamom',
    emoji: '🌿',
    color: '#2F6B4F',
    resumen: 'Selvas siempreverdes húmedas sobre las montañas Cardamom —Kravanh— y la cordillera del Elefante —Dom Rei— en el suroeste de Camboya, con un tramo en el sureste de Tailandia y la isla de Phu Quoc: 17.100 millas cuadradas, unos 44.300 km², y uno de los pocos bloques de Indochina que WWF todavía clasifica como relativamente estable e intacto. La cordillera sube del nivel del mar a más de 1.500 m y corta el monzón: las laderas del suroeste reciben de 3.000 a 4.000 mm con una estación seca corta, el valle Esmeralda cerca de Bokor pasa de 5.000 mm y Kirirom, más adentro de la misma cordillera, apenas 2.000. Es también de las menos exploradas: aislamiento, humedad estable y relieve quebrado son los ingredientes de la especiación, así que es de esperar que todavía aparezcan especies nuevas.',
    vegetacion: 'Una de las dominantes del dosel es Hopea pierrei, un árbol chico de distribución acotada fuera de esta zona. En la franja costera el dosel alto siempreverde era de dipterocarpáceas —Shorea hypochra, Anisoptera costata, Dipterocarpus costatus, Hopea odorata— con Parkia streptocarpa, Heritiera javanica, Swintonia pierrei y Syzygium cinereum, y ese bosque hoy casi desapareció. En las depresiones mal drenadas de la cordillera del Elefante hay una selva enana que no pasa los 12 m, dominada por las coníferas Dacrydium elatum y Podocarpus neriifolius. Arriba de los 700 m manda la selva montana, con dosel cerrado de hasta 30 m, Fagáceas dominantes —Lithocarpus cambodiensis, Castanopsis cambodiana—, Lauráceas y Mirtáceas, sotobosque de palmas y helechos arborescentes y orquídeas epífitas donde entra la niebla. Y sobre la meseta de arenisca del sur hay otro bosque enano, de 5 a 10 m, sobre suelos ácidos y esqueléticos.',
    fauna: 'Más de 100 especies de mamíferos, sin endemismos conocidos, pero con los regímenes de disturbio natural y la dinámica depredador-presa todavía funcionando, que es lo que vuelve única a esta ecorregión en Indochina: tigre (Panthera tigris), elefante asiático (Elephas maximus), pantera nebulosa (Pardofelis nebulosa), cuón (Cuon alpinus), gaur (Bos gaurus), banteng (Bos javanicus), gibón de cresta (Hylobates pileatus) y serau (Capricornis sumatraensis). La población de elefantes de la Cardamom y la cordillera del Elefante está considerada la más importante de Camboya y de las mayores de Indochina, aunque hace falta censarla para confirmarlo.',
    suelos: 'Las dos cordilleras son de arenisca mesozoica con manchones de caliza y de roca volcánica; los basaltos más jóvenes son los que dan las gemas de la región —rubíes, zafiros y circones— y el sector noreste son crestas de granito que llegan a 1.813 m en el Phnom Aural, el punto más alto de Camboya. La advertencia de diseño está escrita en la vegetación antes que en el perfil: sobre la meseta de arenisca del sur de la cordillera del Elefante el bosque es enano, de 5 a 10 m, y la propia ficha de WWF lo atribuye a suelos ácidos y esqueléticos. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no mueve el modificador de huerta del bioma: entre el pie de la escarpa y la meseta de arenisca hay dos suelos distintos y lo que corresponde es medir el perfil en el predio.',
    saberes: [],
    especies: [
      'Hopea pierrei',
      'Dipterocarpus costatus',
      'Dacrydium elatum',
      'Lithocarpus cambodiensis',
      'Castanopsis cambodiana',
    ],
    fuentes: [wwf('im0106', 'Cardamom Mountains rain forests'), RESOLVE],
  },

  // MM/IN · ECO_ID 226 · bioma 1 · confianza media
  chin_arakan_montano: {
    id: 'chin_arakan_montano',
    nombre: 'Selvas montanas de las sierras Chin y el Arakan Yoma',
    emoji: '⛰️',
    color: '#4A6B52',
    resumen: 'Selvas montanas del oeste de Myanmar, con un tramo en el este de la India: 11.500 millas cuadradas, unos 29.800 km², y estado relativamente estable. La cumbre del Natma Taung —monte Victoria, en el noroeste de Myanmar— es un enclave austral de flora templada paleártica a latitud tropical y un refugio, con muchos endemismos arriba de 1.800 m. El área protegida de Natma Taung son 300 km², alrededor del 1 % de la ecorregión. La presión principal es el taunggya, la agricultura de roza y quema de ladera.',
    vegetacion: 'Abajo, bosque con Bauhinia y Lagerstroemia; entre 1.000 y 2.100 m, Quercus y Castanopsis; arriba, rododendros y comunidades de hierbas alpinas que cubren superficies grandes. En las laderas del Natma Taung hay lirios como Lilium wallichianum y endemismos de altura —Rhododendron burmanicum, R. cuffeanum, Agapetes unwinii, Viola unwinii, Roscoea australis—, y ahí sobrevive Tetracentron sinense, incluida en CITES. El sur de la ecorregión está poco estudiado botánicamente; la sierra de Rongklang es el único sitio conocido de Myanmar para Trichodesma khasianum y Pyrus khasiana.',
    fauna: 'Gibón hoolock (Hylobates hoolock), tigre (Panthera tigris), pantera nebulosa (Pardofelis nebulosa), leopardo (Panthera pardus), oso malayo (Ursus malayanus) y el thamin o ciervo de Eld. La ecorregión se superpone con una unidad de conservación del tigre de nivel I y con el área de aves endémicas del Himalaya oriental.',
    suelos: 'La ficha de WWF no describe el perfil de suelo de la ecorregión, y el reparto de clases adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador de aptitud y hereda el del bioma. Lo que sí está documentado es la presión, y es de manejo: el taunggya deja la ladera larga sin cobertura permanente después del desmonte, que en un relieve que va de 1.000 a más de 3.000 m es el mecanismo de pérdida de suelo que hay que mirar primero.',
    saberes: [],
    especies: [
      'Tetracentron sinense',
      'Rhododendron burmanicum',
      'Agapetes unwinii',
      'Lilium wallichianum',
      'Castanopsis spp.',
    ],
    fuentes: [wwf('im0109', 'Chin Hills-Arakan Yoma montane forests'), RESOLVE],
  },

  // MM/TH · ECO_ID 237 · bioma 1 · confianza media
  kayah_karen_montano: {
    id: 'kayah_karen_montano',
    nombre: 'Selvas montanas de Kayah-Karen',
    emoji: '🦇',
    color: '#3F7A4F',
    resumen: 'La divisoria montañosa entre el este de Myanmar y el oeste de Tailandia: 46.100 millas cuadradas, unos 119.400 km², y estado relativamente estable. Llueven de 1.500 a 2.000 mm. Buena parte del relieve son sierras de caliza paleozoica con formas kársticas, y la teca aparece acá como especie de clímax y no como plantación. Junto con la cordillera de Tenasserim forma uno de los mejores paisajes que quedan en Indochina para el elefante asiático.',
    vegetacion: 'Bosque de teca (Tectona grandis) de clímax en las laderas, con bosque siempreverde húmedo en las quebradas y bosque deciduo por sequía sobre la caliza, donde la roca drena rápido y la estación seca se siente más. Los suelos derivados de granito retienen más agua que los de caliza, y esa diferencia se lee en el tipo de bosque antes que en el perfil.',
    fauna: 'Unas 168 especies de mamíferos. Acá vive el murciélago moscardón (Craseonycteris thonglongyai), el mamífero más chico del mundo, ligado a las cuevas de caliza de esta misma formación.',
    suelos: 'Sierras de caliza paleozoica con relieve kárstico y sectores de granito. La ficha de WWF registra dos cosas que deciden dónde se pone una huerta: los suelos derivados de granito retienen más agua que los de caliza —donde el bosque se vuelve deciduo por sequía edáfica— y los fondos de valle son angostos pero fértiles. El reparto de clases de suelo adentro del polígono no se relevó, así que esta ficha no mueve el modificador del bioma; lo que agrega es dónde mirar, que es el fondo de valle y no la ladera kárstica.',
    saberes: [],
    especies: [
      'Teca (Tectona grandis)',
      'Dipterocarpus spp.',
      'Shorea spp.',
      'Lagerstroemia spp.',
    ],
    fuentes: [wwf('im0119', 'Kayah-Karen montane rain forests'), RESOLVE],
  },

  // LA/TH/VN · ECO_ID 239 · bioma 1 · confianza media
  luang_prabang_montano: {
    id: 'luang_prabang_montano',
    nombre: 'Selvas montanas de Luang Prabang',
    emoji: '🌲',
    color: '#55774A',
    resumen: 'Las montañas de más de 800 m del norte de Laos, con tramos en Tailandia y Vietnam: 27.700 millas cuadradas, unos 71.700 km², y estado vulnerable. Llueven de 2.000 a 3.000 mm, pero con una estación seca larga. Doce áreas protegidas suman 9.300 km², alrededor del 13 % de la ecorregión.',
    vegetacion: 'Selva siempreverde con Castanopsis hystrix entre las dominantes, y sobre los suelos delgados y graníticos un clímax edáfico de pino de Khasi (Pinus kesiya) que se sostiene en el suelo esquelético de esquisto arcilloso o arenisca y en el fuego recurrente, no en el clima.',
    fauna: 'Sin mamíferos ni aves endémicos, aunque eso puede deberse a lo inaccesible de la región y a la falta de relevamientos. Están el langur de François (Semnopithecus francoisi), el langur plateado (S. cristatus), el douc (Pygathrix nemaeus), el tigre (Panthera tigris), el elefante asiático (Elephas maximus), el cuón (Cuon alpinus), el oso negro del Himalaya (Ursus thibetanus), el oso malayo (Ursus malayanus), la pantera nebulosa (Pardofelis nebulosa), el leopardo (Panthera pardus), el thamin (Cervus eldii) y el gaur (Bos gaurus). Más de 540 especies de aves llegan hasta acá, entre ellas el pavo real cuelliverde (Pavo muticus).',
    suelos: 'Los suelos son delgados y graníticos, y donde el perfil es esquelético —esquisto arcilloso o arenisca— el bosque pasa a pinar, que es el modo en que el suelo se hace ver en esta ecorregión. El reparto de clases adentro del polígono no se relevó, así que esta ficha no propone modificador y hereda el del bioma. Con 2.000 a 3.000 mm y una estación seca larga sobre perfiles delgados, la variable a medir en el predio es la profundidad útil: es lo que separa el sitio que atraviesa la seca del que no.',
    saberes: [],
    especies: [
      'Pino de Khasi (Pinus kesiya)',
      'Castanopsis hystrix',
      'Lithocarpus spp.',
      'Schima wallichii',
    ],
    fuentes: [wwf('im0121', 'Luang Prabang montane rain forests'), RESOLVE],
  },

  // MM/BD · ECO_ID 250 · bioma 1 · confianza media
  myanmar_costero: {
    id: 'myanmar_costero',
    nombre: 'Selvas costeras de Myanmar',
    emoji: '🌴',
    color: '#2E7D5B',
    resumen: 'La franja de selva húmeda de la costa oeste de Myanmar, que entra en Bangladesh: 25.700 millas cuadradas, unos 66.600 km², y estado vulnerable. Tiene poco endemismo y mucha riqueza, y el motivo es su posición: es el corredor entre las subregiones sundaica, indochina e india, con un gradiente de hábitats que va del manglar a la montaña. Cinco áreas protegidas propuestas cubrirían cerca del 4 %.',
    vegetacion: 'Selva húmeda dominada por dipterocarpáceas, en un gradiente continuo desde el manglar de la costa hasta el bosque de ladera de las sierras del Arakan.',
    fauna: 'Tigre (Panthera tigris), elefante asiático (Elephas maximus), tapir malayo (Tapirus indicus), cuón (Cuon alpinus), oso malayo (Ursus malayanus), pantera nebulosa (Pardofelis nebulosa), leopardo (Panthera pardus), gato dorado asiático (Felis temmincki) y gaur (Bos gaurus). Hay un mamífero casi endémico, el murciélago Eudiscopus denticulus, y uno endémico, el pipistrelo Pipistrellus lophurus, y más de 350 especies de aves. El rinoceronte de Sumatra formaba parte de este ecosistema y se extinguió acá: el último se capturó en 1984 en el Arakan Yoma.',
    suelos: 'La ficha de WWF no describe el perfil de suelo de la ecorregión y el reparto de clases adentro del polígono no se relevó, así que esta ficha no propone modificador de aptitud y hereda el del bioma. Lo que define el sitio acá es el gradiente: el mismo polígono va del manglar costero —planicie de marea, salina y anóxica— al bosque de ladera de las sierras, y son dos problemas de diseño distintos que no se resuelven con el mismo número.',
    saberes: [],
    especies: [
      'Dipterocarpus spp.',
      'Hopea odorata',
      'Shorea spp.',
      'Artocarpus spp.',
    ],
    fuentes: [wwf('im0132', 'Myanmar coastal rain forests'), RESOLVE],
  },

  // VN/LA · ECO_ID 255 · bioma 1 · confianza media
  annamitas_norte: {
    id: 'annamitas_norte',
    nombre: 'Selvas de los Annamitas del norte',
    emoji: '🦌',
    color: '#39614A',
    resumen: 'La cordillera Annamita del centro de Laos y Vietnam: 18.200 millas cuadradas, unos 47.100 km², y estado relativamente estable. Llueven de 1.500 a 2.500 mm sobre un relieve en buena parte de karst calizo, y es ese karst de difícil acceso el que explica que queden bloques grandes de hábitat. Es la ecorregión que todavía está mostrando lo que tiene: cada relevamiento nuevo devuelve especies nuevas de mamíferos, aves, peces, reptiles, mariposas y plantas.',
    vegetacion: 'Selva siempreverde húmeda, con la conífera Fokienia hodginsii entre las especies notables del dosel alto. En los sitios menos húmedos, sobre suelos delgados y ácidos, el bosque cambia de fisonomía.',
    fauna: 'De los 134 mamíferos conocidos, cuatro son endémicos y tres casi endémicos, y más de la mitad de esa lista son especies descriptas hace poco: el saola (Pseudoryx nghetinhensis), el muntjac gigante (Megamuntiacus vuquangensis) y el muntjac de Truong Son (Muntiacus truongsonensis) están entre ellas. También están el douc (Pygathrix nemaeus), el gibón de mejillas amarillas (Hylobates gabriellae), el langur de François (Semnopithecus francoisi) y el tigre (Panthera tigris).',
    suelos: 'Karst calizo en buena parte del relieve, que es lo que manda en el agua: la caliza drena por conducto y no por perfil, así que la lluvia alta no garantiza humedad en la zona de raíces. La ficha de WWF registra que los sitios menos húmedos tienen suelos delgados y ácidos. El reparto de clases adentro del polígono no se relevó, así que esta ficha no propone modificador y hereda el del bioma.',
    saberes: [],
    especies: [
      'Fokienia hodginsii',
      'Castanopsis spp.',
      'Lithocarpus spp.',
      'Dipterocarpus spp.',
    ],
    fuentes: [wwf('im0136', 'Northern Annamites rain forests'), RESOLVE],
  },

  // CN/LA/MM/TH/VN · ECO_ID 256 · bioma 1 · confianza media
  indochina_norte_subtropical: {
    id: 'indochina_norte_subtropical',
    nombre: 'Bosques subtropicales del norte de Indochina',
    emoji: '🏔️',
    color: '#4E7249',
    resumen: 'La ecorregión más grande de este bloque: 168.700 millas cuadradas, unos 436.900 km², repartidos entre el sur de China, Laos, Myanmar, Tailandia y Vietnam, con estado vulnerable. Llueven de 1.200 a 2.500 mm. Es la franja subtropical donde la flora de Indochina se encuentra con la del sur de China, y de ahí sale parte de su rareza botánica.',
    vegetacion: 'Bosque subtropical con Schima, Michelia y Quercus entre las dominantes. La familia Rhoipteleaceae, monotípica, es endémica de esta franja.',
    fauna: 'Más de 183 especies de mamíferos, cuatro endémicas y cinco casi endémicas. Entre las amenazadas, el mono chato de Tonkín (Rhinopithecus avunculus), en peligro crítico, y el tigre (Panthera tigris); también el elefante asiático (Elephas maximus), el gaur (Bos gaurus), el serau meridional (Capricornis sumatraensis), el banteng (Bos javanicus), el panda rojo (Ailurus fulgens), el loris pigmeo (Nycticebus pygmaeus), tres especies de macaco (Macaca nemestrina, M. assamensis y M. arctoides), el cuón (Cuon alpinus), el oso negro asiático (Ursus thibetanus) y la pantera nebulosa (Pardofelis nebulosa).',
    suelos: 'La ficha de WWF no describe el perfil de suelo, y con 436.900 km² repartidos en cinco países cualquier número único sería falso de todos modos: el polígono cruza mesetas de caliza, sierras de arenisca y valles aluviales. El reparto de clases adentro del polígono no se relevó, así que esta ficha no propone modificador de aptitud y hereda el del bioma. Es de las que más conviene resolver en el punto y no en la ficha.',
    saberes: [],
    especies: [
      'Rhoiptelea chiliantha',
      'Schima wallichii',
      'Michelia spp.',
      'Quercus spp.',
    ],
    fuentes: [wwf('im0137', 'Northern Indochina subtropical forests'), RESOLVE],
  },

  // TH/LA · ECO_ID 257 · bioma 1 · confianza media
  khorat_norte_deciduo: {
    id: 'khorat_norte_deciduo',
    nombre: 'Bosques húmedos deciduos del norte de Khorat',
    emoji: '🍂',
    color: '#8A7A3C',
    resumen: 'El borde norte de la meseta de Khorat, sobre el Mekong, entre el noreste de Tailandia y Laos: 6.500 millas cuadradas, unos 16.800 km², y estado crítico o en peligro. En Nong Khai llueven 1.629 mm. Cinco áreas protegidas suman 1.965 km², alrededor del 12 % de la ecorregión. Hay un detalle del Mekong que vale para cualquier diseño en la orilla: la comunidad de aves de bosque de la margen laosiana y la de la tailandesa no son la misma.',
    vegetacion: 'Bosque húmedo deciduo con Lagerstroemia, Afzelia y Xylia entre las dominantes, en mosaico con bosque siempreverde seco. Esa distinción no es decorativa: en el bosque siempreverde seco hay mucha más diversidad de mamíferos que en el deciduo, porque casi ningún mamífero arborícola come fruto ni follaje de dipterocarpácea, con la excepción de Shorea platyclados.',
    fauna: 'Gibón de cresta (Hylobates pileatus) y elefante asiático (Elephas maximus) entre las especies en peligro, y cuón (Cuon alpinus), oso negro del Himalaya (Ursus thibetanus), oso malayo (Ursus malayanus), pantera nebulosa (Pardofelis nebulosa) y leopardo (Panthera pardus) entre las amenazadas. El tigre (Panthera tigris), el gaur (Bos gaurus) y el banteng (Bos javanicus) probablemente ya desaparecieron del lado tailandés. El carpintero de collar rojo (Picus rabieri), endémico de Indochina, se encontró en Sangthong, en Laos, y no tan al sur en la margen tailandesa.',
    suelos: 'La ficha de WWF no describe el perfil de suelo de la ecorregión y el reparto de clases adentro del polígono no se relevó, así que esta ficha no propone modificador de aptitud y hereda el del bioma. Lo que está documentado es la escala del problema: es una de las ecorregiones más chicas del bloque, en estado crítico, con el 12 % protegido, así que la pregunta en el predio es menos de fertilidad que de qué queda en pie alrededor.',
    saberes: [],
    especies: [
      'Lagerstroemia spp.',
      'Afzelia xylocarpa',
      'Xylia xylocarpa',
      'Shorea platyclados',
    ],
    fuentes: [wwf('im0138', 'Northern Khorat Plateau moist deciduous forests'), RESOLVE],
  },

  // TH/LA · ECO_ID 258 · bioma 1 · confianza media
  tailandia_laos_deciduo: {
    id: 'tailandia_laos_deciduo',
    nombre: 'Bosques húmedos deciduos del norte de Tailandia y Laos',
    emoji: '🪵',
    color: '#9A8441',
    resumen: 'Los valles y lomadas del norte de Tailandia y el borde laosiano: 16.300 millas cuadradas, unos 42.200 km², y estado vulnerable. Llueven de 1.000 a 1.200 mm, el mínimo del bloque húmedo. Es bosque de teca de verdad: en el parque Mae Yom la teca es el 27,2 % de los individuos censados.',
    vegetacion: 'Bosque húmedo deciduo dominado por teca (Tectona grandis), con las demás caducifolias de valle acompañándola. Lo que define la fisonomía es la estación seca marcada sobre una lluvia anual baja para un bosque húmedo.',
    fauna: 'La mayoría de los mamíferos grandes se extinguió acá entre los años sesenta y setenta, y lo que queda son poblaciones chicas en unos pocos sitios: al menos cinco banteng (Bos javanicus) en el parque Sri Satchanalai y unos pocos gaur (Bos gaurus) en Thung Saleng Luang, más algunos elefantes. Del tigre casi no hay información y es concebible que ya esté extirpado. El río Ping sostenía comunidades ribereñas de aves ligadas a rápidos, bancos de arena e islas —milano brahmán, avefría fluvial, charrán de río—, y el que posiblemente era el mayor tramo de rápidos de la región quedó bajo el embalse de la represa Bhumibol a principios de los sesenta. El pavo real cuelliverde (Pavo muticus) sobrevive en poblaciones chicas, la mayor en el borde norte del parque Mae Yom.',
    suelos: 'La ficha de WWF no describe el perfil de suelo y el reparto de clases adentro del polígono no se relevó, así que esta ficha no propone modificador de aptitud y hereda el del bioma. El dato que sí decide un diseño está en el agua y no en el suelo: con 1.000 a 1.200 mm y estación seca marcada, y con el antecedente de un embalse que borró el tramo de rápidos más grande de la región, el río de acá no es una fuente que se pueda dar por dada.',
    saberes: [],
    especies: [
      'Teca (Tectona grandis)',
      'Lagerstroemia spp.',
      'Dipterocarpus tuberculatus',
      'Shorea obtusa',
    ],
    fuentes: [wwf('im0139', 'Northern Thailand-Laos moist deciduous forests'), RESOLVE],
  },

  // MM · ECO_ID 259 · bioma 1 · confianza media
  triangulo_norte_subtropical: {
    id: 'triangulo_norte_subtropical',
    nombre: 'Bosques subtropicales del Triángulo Norte',
    emoji: '🗻',
    color: '#3C6B57',
    resumen: 'El extremo norte de Myanmar, en Kachin: 20.800 millas cuadradas, unos 53.900 km², y estado relativamente estable. Está casi todo arriba de 1.500 m, con picos de más de 3.000, y es de las zonas peor relevadas del continente: uno de sus mamíferos endémicos, Muntiacus putaoensis, se descubrió en 1997 durante la última expedición científica a la región.',
    vegetacion: 'Magnoliáceas y Lauráceas en las cotas bajas y Fagáceas arriba, en el gradiente subtropical a templado que la altura impone.',
    fauna: 'Casi 140 especies de mamíferos, seis endémicas y tres casi endémicas, varias de ellas topos y musarañas de montaña (Talpa grandis, Scaptonyx fusicauda, Chimarrogale styani). Entre las amenazadas están el tigre (Panthera tigris), el panda rojo (Ailurus fulgens), el elefante asiático (Elephas maximus), el takín (Budorcas taxicolor), el serau meridional (Naemorhedus sumatraensis), tres macacos (Macaca nemestrina, M. assamensis y M. arctoides), el langur capuchino (Semnopithecus pileatus) y el gibón hoolock.',
    suelos: 'La ficha de WWF no describe el perfil de suelo y el reparto de clases adentro del polígono no se relevó, así que esta ficha no propone modificador de aptitud y hereda el del bioma. A esta altura y con este relieve, lo que condiciona el diseño antes que la fertilidad es la pendiente y la temperatura: el polígono está casi todo arriba de 1.500 m.',
    saberes: [],
    especies: [
      'Magnolia spp.',
      'Lithocarpus spp.',
      'Castanopsis spp.',
      'Rhododendron spp.',
    ],
    fuentes: [wwf('im0140', 'Northern Triangle subtropical forests'), RESOLVE],
  },

  // VN · ECO_ID 260 · bioma 1 · confianza media
  vietnam_norte_bajo: {
    id: 'vietnam_norte_bajo',
    nombre: 'Selvas bajas del norte de Vietnam',
    emoji: '🌾',
    color: '#6B8E4E',
    resumen: 'Las tierras bajas del norte de Vietnam: 8.700 millas cuadradas, unos 22.500 km², y estado crítico o en peligro. Queda menos del 10 % de la vegetación nativa, y buena parte de lo que sobrevive está en Cuc Phuong y Pu Mat. Llueven de 1.800 a 3.000 mm.',
    vegetacion: 'Lo que queda del dosel es de Hopea, Castanopsis hystrix y Madhuca pasquieri, en manchones sobre un paisaje que hoy es agrícola.',
    fauna: 'La mayor parte de la biodiversidad se perdió con el hábitat, pero todavía están la civeta de Owston (Hemigalus owstoni), el gibón de mejillas blancas (Hylobates leucogenys), el douc de patas rojas (Pygathrix nemaeus) y el langur de François (Semnopithecus francoisi), más un murciélago endémico (Paracoelops megalotis). Hay más de 300 especies de aves, con la perdiz de Annam (Arborophila merlini) y el faisán de Edwards entre las endémicas y casi endémicas.',
    suelos: 'La ficha de WWF no describe el perfil de suelo y el reparto de clases adentro del polígono no se relevó, así que esta ficha no propone modificador de aptitud y hereda el del bioma. Acá la advertencia es otra y es de interpretación: con menos del 10 % de vegetación nativa en pie, lo que se encuentra en el predio es un suelo con siglos de uso agrícola encima, y la referencia del bosque original no está disponible para compararlo.',
    saberes: [],
    especies: [
      'Madhuca pasquieri',
      'Castanopsis hystrix',
      'Hopea spp.',
      'Lithocarpus spp.',
    ],
    fuentes: [wwf('im0141', 'Northern Vietnam lowland rain forests'), RESOLVE],
  },

  // VN/LA/KH · ECO_ID 272 · bioma 1 · confianza media
  annamitas_sur_montano: {
    id: 'annamitas_sur_montano',
    nombre: 'Selvas montanas de los Annamitas del sur',
    emoji: '☕',
    color: '#4F7A3F',
    resumen: 'El tramo sur de la cordillera Annamita, entre Vietnam, Laos y Camboya: 18.000 millas cuadradas, unos 46.600 km², y estado vulnerable. Llueven de 1.500 a 2.500 mm. El relieve son dos cosas distintas: el macizo granítico del Kontum y las mesetas de basalto de Dac Lac, Pleiku y los Bolovens.',
    vegetacion: 'Selva montana siempreverde, con coníferas en las cotas altas y bosque de Fagáceas y Lauráceas en el gradiente medio.',
    fauna: 'De las 122 especies de mamíferos conocidas, dos son endémicas y tres casi endémicas, entre ellas el gibón de mejillas amarillas (Hylobates gabriellae) y el douc (Pygathrix nemaeus). Están también el tigre, el elefante asiático, el gaur, el banteng, el ciervo de Eld, el serau, la pantera nebulosa, el loris pigmeo (Nycticebus pygmaeus), el macaco cola de cerdo (Macaca nemestrina), el cuón, el oso malayo y la nutria lisa (Lutrogale perspicillata). Hay más de 410 especies de aves, cinco endémicas y cinco casi endémicas. Los bloques grandes de hábitat entraron en una unidad de conservación del tigre de nivel I, pero la caza para el comercio de fauna dejó al tigre y a sus presas muy reducidos.',
    suelos: 'Es la ficha del bloque donde el suelo más contradice al bioma, y por eso vale decirlo con cuidado. El polígono tiene dos sustratos que no se parecen: el macizo del Kontum es granítico, y las mesetas de Dac Lac, Pleiku y los Bolovens son basálticas. De esos basaltos meteorizados la ficha de WWF dice que producen suelos muy fértiles, con buen potencial agrícola. Eso contradice de frente el argumento con el que el bioma húmedo penaliza la huerta —que en los suelos lixiviados que dominan el bioma la fertilidad está en la biomasa viva y no en el suelo—, pero lo contradice sólo en la parte basáltica: sobre el granito del Kontum el argumento del bioma se sostiene. Cuánto pesa cada mitad adentro del polígono no se relevó, ni en HWSD v2 ni en SoilGrids, así que esta ficha no mueve el número y deja anotado dónde mirar. Es la candidata más clara del bloque a una corrección el día que se extraiga el reparto.',
    saberes: [],
    especies: [
      'Fokienia hodginsii',
      'Pinus dalatensis',
      'Lithocarpus spp.',
      'Castanopsis spp.',
    ],
    fuentes: [wwf('im0152', 'Southern Annamites montane rain forests'), RESOLVE],
  },

  // MM/TH/MY · ECO_ID 284 · bioma 1 · confianza media
  tenasserim_tailandia_sur: {
    id: 'tenasserim_tailandia_sur',
    nombre: 'Selvas semiperennifolias de Tenasserim y el sur de Tailandia',
    emoji: '🦜',
    color: '#2F7A52',
    resumen: 'La península, de Myanmar al norte de Malasia: 37.600 millas cuadradas, unos 97.400 km², y estado relativamente estable. Acá pasa el límite florístico de Kangar-Pattani, donde la flora sundaica reemplaza a la indochina, así que la ecorregión tiene características de las islas del archipiélago malayo y de las montañas de China y la India a la vez. Tiene una de las faunas de vertebrados más íntegras de Indochina y uno de los conjuntos de mamíferos más ricos de Asia.',
    vegetacion: 'Selva semiperennifolia dominada por dipterocarpáceas, con el karst de Ao Phangnga aportando paredones y cuevas de caliza que el bosque de tierra firme no tiene.',
    fauna: 'El hábitat de lomada y montaña, relativamente íntegro y continuo, alcanza para sostener poblaciones viables de tigre (Panthera tigris) y elefante asiático (Elephas maximus), y junto con las montañas de Kayah-Karen forma uno de los mejores paisajes de Indochina para el elefante. El muntjac de Fea (Muntiacus feae) es endémico, y acá está la única población de tapir malayo (Tapirus indicus) de esta parte del continente. La pita de Gurney (Pitta gurneyi) es la otra especie emblema.',
    suelos: 'La ficha de WWF no describe el perfil de suelo de la ecorregión y el reparto de clases adentro del polígono no se relevó, así que esta ficha no propone modificador de aptitud y hereda el del bioma. Lo que sí hay es un aviso de interpretación: sobre el karst de caliza el suelo es somero y discontinuo aunque el bosque de al lado sea alto, y en la península los dos sustratos se alternan a pocos kilómetros.',
    saberes: [],
    especies: [
      'Dipterocarpus spp.',
      'Shorea spp.',
      'Hopea odorata',
      'Parashorea stellata',
    ],
    fuentes: [wwf('im0163', 'Tenasserim-South Thailand semi-evergreen rain forests'), RESOLVE],
  },

  // TH/KH/LA/VN · ECO_ID 291 · bioma 2 · confianza media
  indochina_central_seco: {
    id: 'indochina_central_seco',
    nombre: 'Bosques secos del centro de Indochina',
    emoji: '🐃',
    color: '#A08844',
    resumen: 'El bosque seco deciduo del centro de Indochina, entre Tailandia, Camboya, Laos y Vietnam: 123.600 millas cuadradas, unos 320.100 km², y estado vulnerable. Llueven de 1.000 a 1.500 mm con cinco a siete meses de sequía, que es lo que define todo lo demás.',
    vegetacion: 'Bosque deciduo de dipterocarpáceas, con Shorea siamensis, Shorea obtusa, Dipterocarpus obtusifolius y Dipterocarpus tuberculatus como dominantes, dosel abierto y pastos abajo. Es el tipo de bosque que el fuego de estación seca mantiene.',
    fauna: 'Las 167 especies de mamíferos incluyen un conjunto notable de vertebrados grandes amenazados: el kouprey (Bos sauveli) y el ciervo de Eld, en peligro crítico; el tigre, el elefante asiático, el gaur, el banteng, el búfalo de agua salvaje y el serau, en peligro; y el gibón de cresta, dos langures (Semnopithecus cristatus y S. phayrei), el cuón, el oso malayo, la pantera nebulosa y el leopardo. Hay dos murciélagos endémicos (Myotis altarium y Pipistrellus pulveratus). Los bloques grandes de hábitat que quedan se superponen con seis unidades de conservación del tigre de nivel I.',
    suelos: 'La ficha de WWF no describe el perfil de suelo y el reparto de clases adentro del polígono no se relevó, así que esta ficha no propone modificador de aptitud y hereda el del bioma seco. Lo que manda acá está escrito en el clima: cinco a siete meses de sequía sobre 1.000 a 1.500 mm anuales, con un dosel abierto que deja entrar el sol y un régimen de fuego de estación seca. En ese contexto la pregunta del predio no es de fertilidad sino de reserva de agua y de cortafuegos.',
    saberes: [],
    especies: [
      'Shorea siamensis',
      'Shorea obtusa',
      'Dipterocarpus obtusifolius',
      'Dipterocarpus tuberculatus',
    ],
    fuentes: [wwf('im0202', 'Central Indochina dry forests'), RESOLVE],
  },

  // VN/KH/LA/TH · ECO_ID 299 · bioma 2 · confianza media
  indochina_sureste_siempreverde_seco: {
    id: 'indochina_sureste_siempreverde_seco',
    nombre: 'Bosques siempreverdes secos del sureste de Indochina',
    emoji: '🐅',
    color: '#7D8B45',
    resumen: 'El bosque siempreverde seco del sureste de Indochina, repartido entre Vietnam, Camboya, Laos y Tailandia: 48.000 millas cuadradas, unos 124.300 km², y estado crítico o en peligro. Llueven de 1.200 a 2.000 mm con tres a seis meses secos. Es globalmente sobresaliente por riqueza de especies, sobre todo por su conjunto de vertebrados grandes y los procesos ecológicos que los sostienen.',
    vegetacion: 'Bosque semiperennifolio y siempreverde seco. Lo que decide dónde se da no es la roca: según la propia ficha, el material parental es indistinto y lo que manda es la humedad que el perfil puede almacenar.',
    fauna: 'Las 160 especies de mamíferos incluyen tigre, elefante asiático, douc (Pygathrix nemaeus), gibón de mejillas rojas (Hylobates gabriellae), gibón de cresta (Hylobates pileatus), cuón, oso malayo, pantera nebulosa, leopardo, gaur, banteng, rinoceronte de Java, ciervo de Eld y serau meridional (Naemorhedus sumatraensis). La tupaya de cola lisa (Dendrogale murina) es endémica, y el douc y el múrido Maxomys moi son casi endémicos.',
    suelos: 'Lo que la ficha de WWF dice del suelo acá no es una clase sino una función: estos bosques se dan sobre perfiles profundos con buena capacidad de almacenar humedad, y el material parental es indistinto. Es justo el dato que acequia usa en el balance hídrico y a la vez el que no se puede dar por hecho en un predio: la profundidad y el agua útil se miden. El reparto de clases de suelo del polígono no se relevó, así que esta ficha no propone modificador de aptitud y hereda el del bioma seco.',
    saberes: [],
    especies: [
      'Dipterocarpus alatus',
      'Hopea odorata',
      'Shorea guiso',
      'Lagerstroemia calyculata',
    ],
    // Lista de una sola provincia del lado vietnamita, Binh Phuoc, que cae entera
    // adentro del polígono; en orden de superficie sembrada 2020: café 14.616 ha,
    // arroz 11.276, yuca 5.920, maíz 3.198 y batata 482. Lo que más ocupa ahí
    // —caucho, cajú, pimienta— no está en el catálogo y por eso no figura.
    // Camboya, Laos y Tailandia no se relevaron.
    cultivos: ['cafe', 'arroz', 'yuca', 'maiz_tropical', 'batata'],
    fuentes: [wwf('im0210', 'Southeastern Indochina dry evergreen forests'), NGTK_BINH_PHUOC, RESOLVE],
  },

  // VN · ECO_ID 300 · bioma 2 · confianza media
  vietnam_sur_seco: {
    id: 'vietnam_sur_seco',
    nombre: 'Bosques secos bajos del sur de Vietnam',
    emoji: '🏜️',
    color: '#B08A4E',
    resumen: 'La franja seca del sur de Vietnam, a sotavento de los Annamitas: 13.500 millas cuadradas, unos 35.000 km², y estado crítico o en peligro. Es el bosque seco más degradado fuera de la India: queda menos del 10 % de bosque y el 2 % está protegido. La sombra de lluvia deja menos de 1.500 mm, y en el cabo Padaran menos de 800, el registro más seco de Vietnam.',
    vegetacion: 'Bosque seco bajo sobre dunas de arena roja estabilizadas y sobre granito, con dos dipterocarpáceas endémicas: Hopea cordata y Shorea falcata. Donde la duna no está estabilizada no hay bosque.',
    fauna: 'Quedan varios mamíferos grandes de valor de conservación: el douc (Pygathrix nemaeus), el gibón de mejillas rojas (Hylobates gabriellae) y el gibón de cresta (Hylobates pileatus), en peligro, y posiblemente el tigre (Panthera tigris). La ecorregión se superpone con el área de aves endémicas de las tierras bajas del sur de Vietnam y tiene dos aves casi endémicas, el espolonero de Germain (Polyplectron germaini) y el timalí Macronous kelleyi.',
    suelos: 'Acá el suelo sí está descripto, y es arena: dunas de arena roja estabilizadas apoyadas sobre granito, con sectores de duna sin estabilizar. Una arena cuarzosa sobre granito no tiene ni reserva de nutrientes ni capacidad de retener agua, y con menos de 1.500 mm —menos de 800 en el cabo Padaran— el límite es doble. El reparto de clases de suelo del polígono no se relevó, así que esta ficha no propone modificador de aptitud y hereda el del bioma seco, cuyo argumento es el agua y es el correcto. Lo que agrega el lugar es la advertencia de la duna: fijarla es obra, no producción, y el bosque que queda en pie es lo que la mantiene quieta.',
    saberes: [],
    especies: [
      'Hopea cordata',
      'Shorea falcata',
      'Dipterocarpus spp.',
      'Shorea roxburghii',
    ],
    fuentes: [wwf('im0211', 'Southern Vietnam lowland dry forests'), RESOLVE],
  },

  // VN/KH/TH · ECO_ID 319 · bioma 14 · confianza media
  manglares_indochina: {
    id: 'manglares_indochina',
    nombre: 'Manglares de Indochina',
    emoji: '🌊',
    color: '#2F6B6B',
    resumen: 'Los manglares de la costa de Tailandia, Camboya y Vietnam: 10.400 millas cuadradas, unos 26.900 km², y estado crítico o en peligro. Están entre los manglares más diversos y extensos del mundo: tienen cerca del 60 % de las especies de mangle conocidas del sur y el sudeste de Asia, y son hábitat de algunas de las aves acuáticas más raras del planeta. El bloque más grande, en el delta del Mekong, perdió buena parte de su superficie por los defoliantes de la guerra de Vietnam entre 1962 y 1972, y se está recuperando con reforestación. En Camboya casi no hay manglar extenso, y el motivo es físico: costa rocosa y sin grandes estuarios ni deltas.',
    vegetacion: 'El manglar está zonado y la zonación es la que ordena cualquier intervención. En la costa abierta la pionera es Avicennia alba; detrás, a medida que baja la exposición y la sumersión, se instalan Rhizophora apiculata y Bruguiera parviflora, que a los cinco o seis años se establecen y a los veinte reemplazan a Avicennia; en la tierra más alta, con agua salobre en vez de agua de mar, dominan Avicennia officinalis, Sonneratia caseolaris, la palma nipa (Nypa fruticans) y Phoenix paludosa. Las comunidades más diversas son las que la marea alta inunda pero que por lo demás reciben agua dulce.',
    fauna: 'No hay mamíferos endémicos, pero el manglar lo usan el tigre (Panthera tigris), el tapir (Tapirus indicus) y el siamang (Hylobates syndactylus). Las aves acuáticas son lo notable: marabú menor (Leptoptilos javanicus), cigüeña de Storm (Ciconia stormi), pato de alas blancas (Cairina scutulata) y pelícano picotado (Pelecanus philippensis), varias de ellas en peligro. Entre los reptiles, el varano acuático (Varanus salvator), el falso gavial (Tomistoma schlegeli) y el cocodrilo de estuario (Crocodylus porosus). El delta del Mekong sostiene una pesquería valiosa, sobre todo de camarón.',
    suelos: 'Gleysoles salinos: el manglar se desarrolla donde la marea inunda y drena todos los días con agua salada o salobre, así que el perfil es anóxico y la salinidad la fija la marea y no la lluvia. La diversidad del manglar es más alta donde al agua de mar se le suma un aporte de agua dulce, que es el mismo factor que cualquier obra de drenaje o de relleno corta primero. La ecorregión está amenazada en casi todos los sitios donde aparece.',
    saberes: [],
    especies: [
      'Mangle rojo (Rhizophora apiculata)',
      'Avicennia alba',
      'Bruguiera parviflora',
      'Palma nipa (Nypa fruticans)',
      'Phoenix paludosa',
    ],
    fuentes: [wwf('im1402', 'Indochina mangroves'), RESOLVE],
  },

  // MM · ECO_ID 321 · bioma 14 · confianza media
  manglares_costa_myanmar: {
    id: 'manglares_costa_myanmar',
    nombre: 'Manglares de la costa de Myanmar',
    emoji: '🛶',
    color: '#35616B',
    resumen: 'Los manglares del delta del Irrawaddy y la costa de Myanmar: 8.200 millas cuadradas, unos 21.200 km², y estado crítico o en peligro. Son de los sistemas de manglar más degradados o destruidos del Indopacífico, por tala, agricultura, acuicultura y obras. La tasa de sedimentación del Irrawaddy es la quinta más alta del mundo, y eso no es un rasgo del delta sino una consecuencia de la deforestación del centro de Myanmar: lo que el río trae es el suelo que se fue de la cuenca.',
    vegetacion: 'La flora de mangle se reparte en tres regiones. La de Rakhine es sobre todo Rhizophora mucronata, R. candelaria, Sonneratia spp., Kandelia rheedii, Bruguiera spp., Xylocarpus granatum, X. moluccensis, Nypa fruticans y Phoenix paludosa. La del Irrawaddy suma Heritiera fomes, Sonneratia apetala, S. griffithii, Ceriops roxburghiana, Avicennia officinalis y Excoecaria agallocha. La de Taninthayi es más pobre: Rhizophora spp., Sonneratia caseolaris, Ceriops tagal, Xylocarpus granatum, Avicennia officinalis y Bruguiera spp.',
    fauna: 'Quedan elefantes salvajes (Elephas maximus) en poblaciones chicas, del orden de 150 animales, y Rakhine es una de las últimas regiones donde el elefante asiático todavía anda suelto: en el verano seco bajan de la montaña al manglar a tomar agua salada. El tigre, que hace cuarenta años era abundante en todo el país, quedó reducido a lo sumo a unos 150 individuos en Myanmar y no se sabe cuántos usan el manglar, si es que alguno. En cambio son abundantes en las reservas las presas: sambar (Cervus unicolor), ciervo porcino (Cervus porcinus), ciervo ratón (Tragulus javanicus), muntjac (Muntiacus muntjak), tapir (Tapirus indicus) y jabalí (Sus scrofa). Las aves son ricas en migratorias y en acuáticas residentes, del anhinga oriental (Anhinga melanogaster) al archibebe moteado (Tringa guttifer).',
    suelos: 'El delta está compuesto en su mayor parte por aluvión, con un área grande ocupada por rocas volcánicas, y en las islas de Twante, Myaungmya y Bassein hay lomas lateríticas que quedaron por encima del agua. Esa es la geografía que importa para el diseño: en el delta la tierra firme son las lomas lateríticas y los albardones, y el resto es planicie de marea. La boca del Irrawaddy estuvo unos 270 km tierra adentro, cerca de Prome, hace 300.000 años, así que todo el delta es material transportado y en movimiento.',
    saberes: [],
    especies: [
      'Heritiera fomes',
      'Rhizophora mucronata',
      'Sonneratia apetala',
      'Xylocarpus granatum',
      'Excoecaria agallocha',
    ],
    fuentes: [wwf('im1404', 'Myanmar Coast mangroves'), RESOLVE],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // El resto de Indomalaya — las 44 del 15/12/2026, también por cobertura
  // ─────────────────────────────────────────────────────────────────────────
  // Con éstas, las 105 ECO_ID de Indomalaya tienen ficha. Ninguna propone
  // modificador de aptitud, por la misma razón que las 18 de Indochina: ver el
  // encabezado y `DE_COBERTURA` en `tests/unit/contexto/aptitudIndomalaya.test.ts`.

  // IN/MM · ECO_ID 218 · bioma 1 · confianza media
  andaman_selvas: {
    id: 'andaman_selvas',
    nombre: 'Selvas de las islas Andamán',
    emoji: '🏝️',
    color: '#2E6B5A',
    resumen: 'Selvas de las 204 islas Andamán, en el golfo de Bengala: casi todas de la India, con unas pocas islas chicas del norte —Table, Great Coco y Little Coco— que son de Myanmar. Son 2.200 millas cuadradas, unos 5.700 km², en estado vulnerable. Clima cálido y tropical, de 22 a 30 °C, con 3.000 a 3.800 mm al año que traen dos monzones: el del suroeste de mayo a septiembre y el del noreste de octubre a diciembre. El punto más alto es el Saddle Peak, con 720 m. La presión principal es la inmigración desde el continente, que trae tala, avance agrícola y caza.',
    vegetacion: 'Cuatro formaciones: costera, manglar, siempreverde y caducifolia del interior. El manglar ocupa cerca del 15 % de la superficie de tierra, con Rizoforáceas de 6 a 24 m. La siempreverde llega a 40 a 60 m, con Dipterocarpus griffithii, D. turbinatus, Sideroxylon longipetiolatum, Hopea odorata, Endospermum malaccense y Planchonia andamanica. La caducifolia —sobre todo en las islas North, Middle y Baratang y parte de South Andaman— llega a 40 a 50 m, con Terminalia procera, T. bialata, T. manii, Canarium euphyllum, Parishia insignis, Diploknema butyracea, Albizia lebbek, Tetrameles nudiflora y Pterocymbium tinctorium.',
    fauna: 'Cinco mamíferos endémicos, los cinco amenazados: las musarañas Crocidura hispida, C. andamanensis y C. jenkinsi, el murciélago Rhinolophus cognatus y la rata Rattus stoicus. Ocho aves endémicas estrictas, entre ellas el águila culebrera de Andamán (Spilornis elgini), el rascón de Andamán (Rallina canningi), el carpintero de Andamán (Dryocopus hodgei) y el cálao de Narcondam (Aceros narcondami), que vive sólo en esa isla. 45 reptiles, 13 endémicos, y 12 anfibios, 7 endémicos. El chital (Axis axis), el caracol gigante africano (Achatina fulica) y el elefante asiático (Elephas maximus) son introducidos.',
    suelos: 'Las islas son el arco que va del Arakan Yoma a las Mentawai, levantado por la subducción de la placa indoaustraliana. En las partes altas hay serpentina y gabro; abajo, sedimentos del Eoceno —arenisca, lutita y limolita— con intrusiones ultrabásicas. La ficha de WWF dice que el bosque siempreverde crece sobre franco arcilloso con poco humus, encima de areniscas micáceas, y eso es lo que hay que esperar en el predio: un suelo que se sostiene por la cubierta y no por su reserva. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador de aptitud y hereda el del bioma; sobre serpentina, además, el níquel y el magnesio altos son una limitante aparte que conviene medir.',
    saberes: [],
    especies: [
      'Dipterocarpus griffithii',
      'Planchonia andamanica',
      'Terminalia procera',
      'Pterocymbium tinctorium',
      'Tetrameles nudiflora',
    ],
    fuentes: [wwf('im0101', 'Andaman Islands rain forests'), RESOLVE],
  },

  // ID/MY/BN · ECO_ID 219 · bioma 1 · confianza media
  borneo_tierras_bajas: {
    id: 'borneo_tierras_bajas',
    nombre: 'Selvas de tierras bajas de Borneo',
    emoji: '🌳',
    color: '#1F5C3A',
    resumen: 'Las selvas de dipterocarpáceas de las tierras bajas de Borneo —Kalimantan, Sabah, Sarawak y Brunéi— por debajo de la cota de 1.000 m, que es donde WWF corta para separar la ecorregión montana: 165.100 millas cuadradas, unos 427.600 km², en estado vulnerable. Clima tropical húmedo sin estación seca: más de 200 mm todos los meses y una temperatura que casi no varía más de 10 °C. En los últimos diez años de la ficha la selva se convirtió a palma aceitera o se taló a un ritmo sin precedentes, y en los incendios de 1997-1998 ardieron más de 23.750 km² sólo en Kalimantan. Las reservas cubren casi el 12 % de la región.',
    vegetacion: 'Selva tropical de tierras bajas con dosel de 24 a 36 m y emergentes de hasta 65 m. Las dipterocarpáceas mandan: Dipterocarpus, Dryobalanops y Shorea son emergentes, y Hopea y Vatica forman el dosel principal. Está el ulin o madera de hierro de Borneo (Eusideroxylon zwageri), el durián de monte (Durio testudinarum) y Rafflesia arnoldii, la flor más grande del mundo, de hasta un metro. En las colinas de Labi hay dos palmas endémicas, Livistona exigua y Pinanga yassinii, sobre podzoles y arenas amarillas.',
    fauna: 'Orangután de Borneo (Pongo pygmaeus), gibón de Borneo (Hylobates muelleri), mono narigudo (Nasalis larvatus), pantera nebulosa (Neofelis nebulosa), oso malayo (Helarctos malayanus), nutria civeta (Cynogale bennettii), elefante asiático (Elephas maximus), rinoceronte de Sumatra (Dicerorhinus sumatrensis), banteng (Bos javanicus), sambar (Cervus unicolor), pangolín (Manis javanica) y el zorro volador grande (Pteropus vampyrus). Dos aves endémicas, el tordo de ceja negra (Malacocincla perspicillata) y el shama de corona blanca (Copsychus stricklandii), y cálaos como Rhinoplax vigil y Buceros rhinoceros. El lagarto sin orejas (Lanthonotus borneensis) es de acá.',
    suelos: 'La ficha de WWF da la geología —calizas, rocas volcánicas, complejos de esquisto y gneis y rocas sedimentarias— y los suelos: sobre todo ultisoles e inceptisoles, que describe como viejos e infértiles. Hay calizas extensas, como la península de Sangkulirang y las colinas calcáreas de Sarawak, y en Labi podzoles y arenas amarillas. Es el mismo argumento por el que el bioma húmedo penaliza la huerta: la fertilidad está en la biomasa y no en el suelo, y se va con el desmonte. La turba no es de esta ecorregión, es de la de bosques de turbera, pero los bordes de los polígonos se tocan. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador y hereda el del bioma.',
    saberes: [],
    especies: [
      'Eusideroxylon zwageri',
      'Durio testudinarum',
      'Dryobalanops spp.',
      'Shorea spp.',
      'Livistona exigua',
    ],
    fuentes: [wwf('im0102', 'Borneo lowland rain forests'), RESOLVE],
  },

  // MY/ID/BN · ECO_ID 220 · bioma 1 · confianza media
  borneo_montano: {
    id: 'borneo_montano',
    nombre: 'Selvas montanas de Borneo',
    emoji: '⛰️',
    color: '#3E6E58',
    resumen: 'La parte central de Borneo por encima de la cota de 1.000 m, en Malasia, Indonesia y Brunéi: 44.600 millas cuadradas, unos 115.500 km², y una de las pocas que WWF clasifica como relativamente estable e intacta, con cerca del 8 % desmontado o convertido. Llueve más que en las tierras bajas y parte del bosque recibe además agua de las nubes; la temperatura baja unos 5 °C cada 1.000 m. Las áreas protegidas cubren cerca del 25 %, con Kayan Mentarang como la más grande. Más de 250 especies de aves.',
    vegetacion: 'La selva montana baja arranca hacia los 1.000 a 1.200 m; arriba de 1.500 m pasa a un cinturón de ericáceas y a pradera alpina en las cumbres más altas. El dosel es de 10 a 20 m, con árboles delgados de hoja chica y casi sin contrafuertes. Familias: Araucariáceas, Fagáceas —Quercus, Lithocarpus, Castanopsis—, Lauráceas, Mirtáceas, Podocarpáceas, Teáceas, Ericáceas con rododendros vireya y Clethráceas. Plantas jarro (Nepenthes) y Monophyllea. La ficha no da binomiales de plantas, sólo géneros. Hay además bosque montano sobre caliza, como el del Gunung Api.',
    fauna: 'Orangután (Pongo pygmaeus) y rinoceronte de Sumatra (Dicerorhinus sumatrensis). Mamíferos endémicos o casi: la civeta de Hose (Diplogale hosei) y las ardillas Callosciurus baluensis, C. orestes y Sundasciurus brookei. Veintitrés aves endémicas o casi, dos estrictas de esta ecorregión —el pico ancho de Hose (Calyptomena hosii) y la oropéndola negra (Oriolus hosii)—, más el águila culebrera de Kinabalu (Spilornis kinabaluensis), el pico ancho de Whitehead (Calyptomena whiteheadi) y Chlamydochaera jefferyi.',
    suelos: 'Rocas volcánicas viejas y melange —fragmentos de roca en matriz de arcilla— de origen continental, con inceptisoles y ultisoles que, dice la ficha de WWF, se vuelven más ácidos y pobres en nutrientes a medida que sube la altura. Eso es lo que hay que esperar en el predio: el gradiente va en contra, y la pendiente se suma. Hay también caliza montana. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador de aptitud y hereda el del bioma.',
    saberes: [],
    especies: [
      'Lithocarpus spp.',
      'Castanopsis spp.',
      'Quercus spp.',
      'Nepenthes spp.',
      'Rhododendron sect. Vireya',
    ],
    fuentes: [wwf('im0103', 'Borneo montane rain forests'), RESOLVE],
  },

  // AU (CX/CC) · ECO_ID 227 · bioma 1 · confianza media
  christmas_cocos: {
    id: 'christmas_cocos',
    nombre: 'Bosques tropicales de las islas Christmas y Cocos',
    emoji: '🦀',
    color: '#3A7A5E',
    resumen: 'Dos grupos de islas del océano Índico al suroeste de Java: Christmas, a 360 km al sur de Yakarta, con 137 km², y Cocos o Keeling, a 1.000 km al suroeste de Java occidental, atolones de coral; en total 50 millas cuadradas, unos 130 km², en estado crítico. En Christmas llueven más de 2.000 mm, sobre todo con el monzón del noroeste de diciembre a abril; en Cocos, más de 2.100 mm, de enero a septiembre, que es también la temporada de ciclones. El parque nacional cubre el 63 % de Christmas. La amenaza principal ahí es la minería de fosfato; en North Keeling, la caza furtiva de aves marinas.',
    vegetacion: 'En Christmas, selva de dosel de 30 a 40 m con emergentes de 50: Planchonella nitida, Syzygium nervosum, Tristiropsis acutangula, Inocarpus fagifer y Hernandia ovigera, con la palma endémica Arenga listeri y el pandano endémico Pandanus elatus abajo. En North Keeling, bosque de Pisonia grandis de hasta 25 m en lo reparado; en lo expuesto, bosque de playa con cocotero (Cocos nucifera), Calophyllum inophyllum, Cordia subcordata y una subespecie endémica de Pandanus tectorius, y matorral de Scaevola taccada e Hibiscus tiliaceus.',
    fauna: 'Lo más llamativo del bosque son los cangrejos rojos de Christmas (Gecarcoidea natalis), unos cien millones. Endémicos de Christmas: el halcón búho (Ninox natalis), uno de los búhos más raros del mundo, la fragata de Christmas (Fregata andrewsi), el piquero de Abbott (Papasula abbotti), en peligro, y la paloma imperial (Ducula whartoni). La rata endémica Rattus macleari se extinguió hacia 1900 por hibridación con la rata negra introducida. El cangrejo de los cocoteros (Birgus latro) está en los dos grupos.',
    suelos: 'Christmas es la cumbre de un volcán que sube 5.000 m desde el fondo del mar, tapada por una costra gruesa de caliza coralina porosa y suelo rico en fosfato; el basalto aflora en pocos puntos, y ahí es donde se junta el agua. La meseta interior está a 250-300 m. Cocos es coral de medio a un kilómetro de espesor sobre un monte submarino volcánico, con suelos de coral, guano y piedra pómez traída por el mar, y el punto más alto es una duna de 9 m. Que el fosfato sea justamente lo que se mina dice dónde está la tensión. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador y hereda el del bioma.',
    saberes: [],
    especies: [
      'Planchonella nitida',
      'Arenga listeri',
      'Pandanus elatus',
      'Pisonia grandis',
      'Inocarpus fagifer',
    ],
    fuentes: [wwf('im0110', 'Christmas and Cocos Islands tropical forests'), RESOLVE],
  },

  // IN · ECO_ID 228 · bioma 1 · confianza media
  decan_este_humedo: {
    id: 'decan_este_humedo',
    nombre: 'Bosques húmedos caducifolios del Decán oriental',
    emoji: '🍂',
    color: '#5C7A3A',
    resumen: 'Las colinas bajas del norte de los Ghats orientales en Andhra Pradesh y el este de la cordillera de Satpura en Madhya Pradesh, con tramos en Bihar y Odisha: 131.700 millas cuadradas, unos 341.100 km², en estado crítico. WWF la publica con el nombre viejo de «Eastern Highlands»; RESOLVE la llama del Decán oriental y es el mismo polígono. Llueven unos 1.000 mm con el monzón del golfo de Bengala, cuatro veces lo de las zonas secas del oeste, y las colinas pasan los 1.300 m. Cerca de tres cuartos del bosque natural se desmontó; quedan unos 84.000 km² intactos, un cuarto del área, en bloques de más de 5.000 km². Hay 31 áreas protegidas, con Kanha y Simlipal entre las grandes.',
    vegetacion: 'Gaussen y colaboradores (1969) describieron cuatro series: Shorea-Terminalia-Adina, Shorea-Syzygium operculatum-Toona, Shorea-Buchanania-Cleistanthus y Terminalia-Anogeissus-Cleistanthus. Dominan el sal (Shorea robusta), el jambolán (Syzygium cumini), el bambú macho (Dendrocalamus strictus), Terminalia tomentosa, Anogeissus latifolia, Pterocarpus marsupium, el mahua (Madhuca indica) y Lagerstroemia parviflora, con Phoenix acaulis y Themeda quadrivalvis abajo. Hay elementos del Himalaya y de los Ghats occidentales —Gnetum ula, Calamus rotang—, y dos endémicas, Leucas mukerjiana y Phlebophyllum jeyporensis.',
    fauna: 'Tigre (Panthera tigris), lobo (Canis lupus), gaur (Bos gaurus), oso bezudo (Melursus ursinus), cuón (Cuon alpinus), antílope de cuatro cuernos (Tetracerus quadricornis), antílope negro (Antilope cervicapra) y chinkara (Gazella bennettii). El búfalo de agua salvaje (Bubalus arnee) quizás sobreviva en Bastar; el elefante asiático se extinguió acá. 313 aves, entre ellas el bengalí verde (Amandava formosa) y el pigargo de Pallas (Haliaeetus leucoryphus). El único mamífero endémico es el murciélago Hipposideros durgadasi; la ecorregión no es rica en endemismos.',
    suelos: 'De origen gondwánico y edad cretácica, los bosques crecen sobre sustratos lateríticos y de roca cristalina a lo largo de las colinas, y la ficha de WWF no dice más del suelo. Laterita quiere decir un horizonte endurecido de hierro y aluminio que, una vez expuesto y seco, no se ablanda, así que conviene ubicarlo en el perfil antes de diseñar. La presión documentada es de manejo y es fuerte: canteras, minas de carbón, desmonte para agricultura, represas y la roza podu en el norte de Andhra Pradesh. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador de aptitud y hereda el del bioma.',
    saberes: [],
    especies: [
      'Shorea robusta',
      'Madhuca indica',
      'Pterocarpus marsupium',
      'Dendrocalamus strictus',
      'Syzygium cumini',
    ],
    fuentes: [wwf('im0111', 'Eastern Highlands moist deciduous forests'), RESOLVE],
  },

  // CN · ECO_ID 232 · bioma 1 · confianza media
  hainan_monzonico: {
    id: 'hainan_monzonico',
    nombre: 'Selvas monzónicas de la isla de Hainan',
    emoji: '🌴',
    color: '#4B7A3E',
    resumen: 'La isla de Hainan, en el mar de la China Meridional, frente a la península de Leizhou: 6.000 millas cuadradas, unos 15.500 km², en estado crítico. Clima tropical monzónico: unos 2.000 mm en la costa este y cerca de 1.000 en la oeste, lluvia de verano con aire ecuatorial y un invierno claro, fresco y seco en el que las masas de aire del continente pueden bajar la temperatura de los 3 °C. Pegan tifones. La cubierta de bosque bajó de cerca del 25 % en 1949 al 7,2 % en 1981, y caucho, palma aceitera y café ocupan buena parte de la isla. Las reservas son muchas y chicas, degradadas y sin conexión entre sí.',
    vegetacion: 'En las montañas en domo del interior, entre 500 y 1.000 m, el bosque monzónico es caducifolio por sequía: los árboles pierden la hoja antes del monzón y el sotobosque es de pastos, con Kleinhovia hospita, Spondias pinnata y Tilia hainanensis, y una sabana de Albizia procera en lo más seco. En las laderas sombreadas, siempreverdes como Diospyros potingensis y Meyna hainanensis. De 1.000 a 1.600 m, bosque montano de Castanopsis, Lithocarpus, Lauráceas y Schima, y arriba bosque de niebla. Hay coníferas amenazadas: Dacrydium pierrei, Cephalotaxus hainanensis, Keteleeria evelyniana, Pinus fenzeliana y P. latteri.',
    fauna: 'El gimnuro de Hainan (Neohylomys hainanensis), endémico y en peligro, la ardilla voladora de Hainan (Hylopetes electilis), endémica, la subespecie de ciervo de Eld de la isla (Cervus eldi hainanus), el gibón negro (Hylobates concolor), el oso negro asiático (Ursus thibetanus) y el topo de Hainan (Talpa insularis). Aves endémicas: el mosquitero de Hainan (Phylloscopus hainanus) y la perdiz de Hainan (Arborophila ardens), en peligro por la caza. Hay unas 46 subespecies de aves endémicas de la isla.',
    suelos: 'La ficha de WWF da poco del sustrato: Hainan es isla sólo desde el Cuaternario y su interior son montañas en domo. Lo que sí dice importa para el predio. Las laderas sombreadas tienen suelos más retentivos y por eso ahí hay siempreverdes; y el fuego, frecuente y discutido entre natural y humano, se lleva los nutrientes de la superficie e impide que se forme una capa de humus, lo que mantiene al bosque caducifolio. Es decir que la quema repetida, también la de la roza, degrada justo la capa que sostiene la fertilidad. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador y hereda el del bioma.',
    saberes: [],
    especies: [
      'Dacrydium pierrei',
      'Spondias pinnata',
      'Kleinhovia hospita',
      'Tilia hainanensis',
      'Keteleeria evelyniana',
    ],
    fuentes: [wwf('im0169', 'Hainan Island monsoon rain forests'), RESOLVE],
  },

  // IN/NP/BT · ECO_ID 233 · bioma 1 · confianza media
  himalaya_subtropical_latifoliado: {
    id: 'himalaya_subtropical_latifoliado',
    nombre: 'Bosques subtropicales latifoliados del Himalaya',
    emoji: '🏔️',
    color: '#4E7350',
    resumen: 'Una franja angosta de este a oeste sobre los Siwalik, la cordillera exterior del Himalaya, que se ensancha en las colinas medias del centro de Nepal y sigue por Darjeeling hasta Bután y por Uttar Pradesh: 14.700 millas cuadradas, unos 38.100 km², en estado crítico. Está entre 500 y 1.000 m. La lluvia puede llegar a 2.000 mm y baja de este a oeste, porque el monzón del golfo de Bengala descarga sobre todo en el Himalaya oriental. Más del 70 % del bosque natural se desmontó o degradó. Las áreas protegidas suman 2.710 km², cerca del 7 %, con Chitwan, Bardia, Parsa y Manas.',
    vegetacion: 'Muchos tipos de bosque en poco ancho: matorral de Dodonaea, bosque seco siempreverde de olivo silvestre (Olea cuspidata), bosques secos y húmedos mixtos caducifolios, sal seco de los Siwalik, selva de colina húmeda y bosque semisiempreverde y siempreverde del norte. Llegan a 30 m y a 50 en los mejores sitios. Sal (Shorea robusta), Terminalia tomentosa, Anogeissus latifolia, Mallotus philippinensis, Bauhinia variegata, Schima wallichii, Castanopsis indica, Terminalia bellerica, Engelhardtia spicata y el aliso de Nepal (Alnus nepalensis), con Cycas pectinata, el helecho arborescente Cyathea spinulosa, Rauvolfia serpentina y la palmera Phoenix sylvestris.',
    fauna: '97 mamíferos, con un endémico compartido con el Himalaya oriental: el langur dorado (Trachypithecus geei). Tigre (Panthera tigris), elefante asiático (Elephas maximus), nutria lisa (Lutrogale perspicillata), pantera nebulosa (Pardofelis nebulosa), gaur (Bos gaurus) y serau (Capricornis sumatraensis). Más de 340 aves, entre ellas la perdiz de pecho castaño (Arborophila mandellii), el pato de alas blancas (Asarcornis scutulata), amenazado, y cinco especies de cálaos.',
    suelos: 'Los Siwalik son aluvión depositado por los ríos que bajan de una cordillera joven, levantada por el choque de la placa india con Eurasia hace unos 50 millones de años. La ficha de WWF marca dos suelos y la diferencia es la que hay que mirar en el predio: en los valles, suelos aluviales ricos, que es justamente donde se concentra el cultivo; en los bosques de colina por encima de 1.000 m, suelos someros y propensos a la erosión. Las presiones son de manejo: leña, pastoreo intensivo que se come el sotobosque y los renuevos, y la quema anual de los pastores. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador y hereda el del bioma.',
    saberes: [],
    especies: [
      'Shorea robusta',
      'Schima wallichii',
      'Alnus nepalensis',
      'Engelhardtia spicata',
      'Olea cuspidata',
    ],
    fuentes: [wwf('im0115', 'Himalayan subtropical broadleaf forests'), RESOLVE],
  },

  // CN · ECO_ID 236 · bioma 1 · confianza media
  jiangnan_siempreverde: {
    id: 'jiangnan_siempreverde',
    nombre: 'Bosques siempreverdes subtropicales de Jiangnan',
    emoji: '🍃',
    color: '#3F7048',
    resumen: 'El país de colinas al sur de la cuenca baja del Yangtsé y al norte de las planicies costeras tropicales del sureste de China, de la costa hasta las mesetas de Guizhou y Yunnan, con el suroeste de Guangxi: 256.200 millas cuadradas, unos 663.500 km², en estado crítico. Los ríos drenan al norte, al Yangtsé, o al sur, al río de las Perlas. Clima templado con lluvia de monzón: el verano es la estación lluviosa, la primavera es calurosa y la influencia de la China central trae más lluvia de invierno que en el suroeste. Pegan tifones a fines del verano y en otoño. La ficha de WWF no da montos de lluvia ni nombra áreas protegidas.',
    vegetacion: 'Bosque siempreverde latifoliado de Castanopsis, Quercus, Cyclobalanopsis, Schima, Fagus, Phoebe, Persea y Cinnamomum. Sobre caliza, por debajo de 1.000 m, otra comunidad adaptada a la sequía estacional: Cyclobalanopsis glauca, Cinnamomum calcarea, el olmo chino (Ulmus parvifolia), Bridelia fordii, Celtis, Cornus fordii y Sapium rotundifolium. En el suroeste de Guangxi entran dipterocarpáceas, con la endémica Parashorea chinensis y Hopea chinensis. Hay también Camellia chrysantha, la conífera relicta Cathaya argyrophylla, el tulipanero chino (Liriodendron chinense), el pino de Masson (Pinus massoniana) y el abeto chino (Cunninghamia lanceolata).',
    fauna: 'El langur de cabeza blanca (Trachypithecus leucocephalus) y el langur de François (Trachypithecus francoisi), monos de la caliza; el serau (Capricornis sumatraensis) y el pangolín chino (Manis pentadactyla). Aves: el tragopán de Cabot (Tragopan caboti), la cigüeña negra (Ciconia nigra) y la oropéndola carmesí (Oriolus traillii). La salamandra gigante china (Andrias davidianus) y, en la costa, la tortuga verde (Chelonia mydas).',
    suelos: 'La geología es un mosaico que la ficha de WWF describe bien: granito intruido en mesetas extensas de caliza paleozoica, con lutita y arenisca intercaladas. La sierra granítica de Nanling llega a 500-1.500 m, y la caliza forma karst de agujas y cerros en pan de azúcar. Lo que importa en el predio es la diferencia que la propia ficha marca: los suelos de silicato —sobre granito y arenisca— retienen mejor el agua que la caliza porosa, y por eso crecen plantas distintas en cada roca. En karst el agua se va para abajo y el suelo es delgado y discontinuo. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador de aptitud y hereda el del bioma.',
    saberes: [],
    especies: [
      'Cyclobalanopsis glauca',
      'Camellia chrysantha',
      'Parashorea chinensis',
      'Liriodendron chinense',
      'Cunninghamia lanceolata',
    ],
    fuentes: [wwf('im0118', 'Jian Nan subtropical evergreen forests'), RESOLVE],
  },

  // IN · ECO_ID 242 · bioma 1 · confianza media
  costa_malabar_humedo: {
    id: 'costa_malabar_humedo',
    nombre: 'Bosques húmedos de la costa de Malabar',
    emoji: '🥥',
    color: '#4E7A44',
    resumen: 'Una franja sobre la costa de Malabar, en Kerala, Karnataka y Maharashtra, entre el océano Índico y la cota de 250 m de los Ghats occidentales: 13.700 millas cuadradas, unos 35.500 km², en estado crítico. Llueven más de 2.500 mm con el monzón del suroeste. Es de las más transformadas de la India: el bosque se convirtió a teca, cocotero, areca, arroz, caucho y palo de rosa, y lo que queda está entre asentamientos, fuego para agricultura y pastoreo y represas. Las áreas protegidas son apenas 300 km² en tres áreas chicas, menos del 1 %.',
    vegetacion: 'Era selva tropical siempreverde y hoy es semisiempreverde o semicaducifolia. Las plantaciones de teca (Tectona grandis) son comunes y la ficha de WWF las toma como señal de sucesión secundaria o de plantación. Especies características: Tetrameles nudiflora, el palo de rosa indio (Dalbergia latifolia), Terminalia bellerica y mangos silvestres (Mangifera).',
    fauna: 'El tigre, el elefante asiático, el cuón, el oso bezudo y el gaur vivieron en estos bosques o están amenazados. El único endémico estricto es la rata Rattus ranjiniae. Casi endémicos: la musaraña Suncus dayi, el langur de los Nilgiri (Semnopithecus johnii), la civeta de Malabar (Viverra civettina), la civeta de las palmeras de Jerdon (Paradoxurus jerdoni) y la ardilla voladora Petinomys fuscocapillus, además del loris esbelto (Loris tardigradus), la ardilla gigante gris (Ratufa macroura) y el cálao gris de Malabar (Ocyceros griseus).',
    suelos: 'La ficha de WWF da sólo la geología gruesa —el origen gondwánico de la placa del Decán y el levantamiento que formó los Ghats occidentales— y no describe sustrato ni suelos. Lo que sí documenta es la presión de manejo, que en esta franja es lo que hay que mirar: pastoreo y pisoteo, sobreexplotación de los árboles forrajeros y fuego para habilitar tierra. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador de aptitud y hereda el del bioma.',
    saberes: [],
    especies: [
      'Tetrameles nudiflora',
      'Dalbergia latifolia',
      'Terminalia bellerica',
      'Tectona grandis',
      'Mangifera spp.',
    ],
    fuentes: [wwf('im0124', 'Malabar Coast moist forests'), RESOLVE],
  },

  // MV/IN/IO · ECO_ID 243 · bioma 1 · confianza media
  maldivas_laquedivas_chagos: {
    id: 'maldivas_laquedivas_chagos',
    nombre: 'Bosques húmedos de Maldivas, Laquedivas y Chagos',
    emoji: '🏝️',
    color: '#5A8A6A',
    resumen: 'Atolones del océano Índico: Laquedivas, territorio de la India; Maldivas, país; y Chagos, del Territorio Británico del Océano Índico, reclamado por Seychelles. Son 100 millas cuadradas, unos 260 km², en estado crítico, y las islas más altas no pasan los 5 m sobre el mar. Llueven unos 1.600 mm en las Laquedivas y más de 3.800 en el sur de Maldivas, con estación seca de diciembre a marzo bajo el monzón del noreste y lluvias de abril a octubre con el del suroeste. Las amenazas son turismo, minería de coral, contaminación, agotamiento del agua dulce y el ascenso del mar. Sólo algunas islas de Chagos son reserva estricta.',
    vegetacion: 'La cobertura natural era selva tropical, y queda muy poco sin tocar. El manglar nativo Bruguiera parviflora sobrevive en Minicoy. Lo demás es vegetación de playa y de isla baja —Scaevola, Argusia, Ficus, Morinda, Terminalia, Casuarina y ciperáceas— y cultivos: cocotero (Cocos nucifera), mango (Mangifera indica) y zapote (Pouteria sapota).',
    fauna: 'Dos murciélagos frugívoros, Pteropus giganteus ariel y Pteropus hypomelanus maris, descritos como endémicos y sacrificados porque se los considera plaga de los cultivos. La garcita de Maldivas (Ardeola grayii phillipsi), subespecie endémica, y dos mariposas endémicas, Hypolimnas bolina euphorioides y Junonia villida chagoensis. Aves marinas como el charrán blanco (Gygis alba), la fragata chica (Fregata ariel) y el piquero de patas rojas (Sula sula). Es sitio importante de anidación de la tortuga verde (Chelonia mydas), en peligro.',
    suelos: 'Todo el archipiélago son atolones bajos, estructuras coralinas e islas de arena, sin roca antigua. El coral expuesto se erosiona a una arena blanca que la ficha de WWF describe como somera, alcalina, pobre en nutrientes y de baja retención de agua, y el agua dulce está a 1-3 m de profundidad como lente sobre el agua de mar. Eso es lo que define el manejo: bombear de más o fertilizar de más estropea la lente, y la ficha nombra las dos cosas como amenaza. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador y hereda el del bioma.',
    saberes: [],
    especies: [
      'Bruguiera parviflora',
      'Cocos nucifera',
      'Scaevola spp.',
      'Morinda spp.',
      'Terminalia spp.',
    ],
    fuentes: [wwf('im0125', 'Maldives-Lakshadweep-Chagos Archipelago tropical moist forests'), RESOLVE],
  },

  // IN · ECO_ID 244 · bioma 1 · confianza media
  meghalaya_subtropical: {
    id: 'meghalaya_subtropical',
    nombre: 'Bosques subtropicales de Meghalaya',
    emoji: '🌧️',
    color: '#356B4C',
    resumen: 'Las colinas de Meghalaya y parte de Assam, en el noreste de la India: 16.100 millas cuadradas, unos 41.700 km², en estado vulnerable. Partes de la ecorregión reciben más de 11 m de lluvia al año, entre las más lluviosas del mundo; el bosque semisiempreverde llega hasta 1.200 m con 1.500 a 2.000 mm, el caducifolio aparece donde llueve menos de 1.500, y las colinas pasan los 1.800 m. Las amenazas son el desmonte, sobre todo por agricultura itinerante, la caza de tigre y elefante, y la minería de carbón y caliza sobre las rutas de migración de los elefantes. Siete áreas protegidas suman 154 km², menos del 1 %.',
    vegetacion: 'Siempreverde y semisiempreverde con Bischofia javanica, el árbol de hierro de Ceilán (Mesua ferrea), Castanopsis indica, Dillenia indica y Lithocarpus fenestratus. En lo caducifolio, sal (Shorea robusta), teca (Tectona grandis) y Terminalia myriocarpa. En la meseta de Shillong, pino khasi (Pinus kesiya). El bambú Dendrocalamus hamiltonii es común en el bosque maduro, y la planta jarro Nepenthes khasiana es endémica de las colinas Khasi.',
    fauna: 'Más de 110 mamíferos, ninguno endémico: tigre (Panthera tigris), pantera nebulosa (Pardofelis nebulosa), elefante asiático (Elephas maximus), cuón (Cuon alpinus), oso malayo (Helarctos malayanus), oso bezudo (Melursus ursinus) y gibón hoolock (Hoolock hoolock). Más de 450 aves, con cinco casi endémicas: la codorniz de Manipur (Perdicula manipurensis), el turdino de pantano (Pellorneum palustre), el charlatán de Austen (Garrulax austeni), Spelaeornis longicaudatus y Sphenocichla humei.',
    suelos: 'Las colinas fueron geológicamente parte de la meseta del Decán y tienen origen gondwánico. La ficha de WWF lo dice en una frase que alcanza: el sustrato dominante es un acrisol pobre en nutrientes. Con 11 m de lluvia en los sectores más húmedos, eso es lavado puro: la base que queda está en la materia orgánica, y la roza con barbecho corto la agota. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador de aptitud y hereda el del bioma, que va en la misma dirección que lo que la fuente dice del acrisol.',
    saberes: [],
    especies: [
      'Mesua ferrea',
      'Dillenia indica',
      'Pinus kesiya',
      'Dendrocalamus hamiltonii',
      'Nepenthes khasiana',
    ],
    fuentes: [wwf('im0126', 'Meghalaya subtropical forests'), RESOLVE],
  },

  // ID · ECO_ID 245 · bioma 1 · confianza media
  mentawai_selvas: {
    id: 'mentawai_selvas',
    nombre: 'Selvas de las islas Mentawai',
    emoji: '🐒',
    color: '#2A6644',
    resumen: 'Las islas Mentawai y la isla Enggano, frente a la costa oeste del centro de Sumatra, en Indonesia: 2.500 millas cuadradas, unos 6.500 km², en estado crítico. Clima tropical húmedo con unos 4.500 mm al año. Las Mentawai se separaron de Sumatra por las islas Batu hace más de medio millón de años, y ese aislamiento es la razón de que 17 de sus 44 mamíferos, el 39 %, sean endémicos. Las amenazas: colonos de Sumatra que alteraron el manejo tradicional, desmonte para cultivos comerciales y tala. Tres áreas protegidas cubren 1.090 km², el 18 %.',
    vegetacion: 'Selva tropical de tierras bajas con árboles grandes de contrafuerte, dosel de 24 a 36 m y emergentes de más de 45: Dipterocarpus, Parashorea, Shorea, Dryobalanops, Koompassia, Sindora y Dialium. Poca vegetación de suelo y estrato herbáceo raro. La ficha de WWF no da binomiales de plantas, sólo géneros.',
    fauna: 'Cuatro primates endémicos, los cuatro amenazados por la tala: el gibón de Kloss (Hylobates klossii), el macaco de Pagai (Macaca pagensis), el langur de Mentawai (Presbytis potenziani) y el mono de nariz chata (Simias concolor). Otros endémicos: la civeta Paradoxurus lignicolor, las ardillas Callosciurus melanogaster y Lariscus obscurus y la ardilla voladora Hylopetes sipora. En Enggano, el autillo de Enggano (Otus enganensis) y el anteojitos Zosterops salvadorii; el autillo de Mentawai (Otus mentawi) es de las Mentawai.',
    suelos: 'La ficha de WWF cuenta la historia geológica —el empuje que levantó los montes Barisan de Sumatra y abrió un canal profundo al oeste, y la separación de las Mentawai por las islas Batu— y no describe sustrato ni suelos. Con 4.500 mm al año y selva sin estación seca, lo que corresponde es el argumento del bioma húmedo: la fertilidad está en la biomasa y el suelo desnudo se lava. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador de aptitud y hereda el del bioma.',
    saberes: [],
    especies: [
      'Dipterocarpus spp.',
      'Shorea spp.',
      'Koompassia spp.',
      'Dryobalanops spp.',
      'Sindora spp.',
    ],
    fuentes: [wwf('im0127', 'Mentawai Islands rain forests'), RESOLVE],
  },

  // MM/IN/BD · ECO_ID 249 · bioma 1 · confianza media
  mizoram_manipur_kachin: {
    id: 'mizoram_manipur_kachin',
    nombre: 'Selvas de Mizoram, Manipur y Kachin',
    emoji: '🎋',
    color: '#3B6E46',
    resumen: 'Selvas submontanas semisiempreverdes que van por el Arakan Yoma y las sierras Chin, las colinas de Chittagong en Bangladés, las colinas Mizo y Naga sobre la frontera entre Myanmar y la India, y el norte de Myanmar: 52.400 millas cuadradas, unos 135.700 km², en estado vulnerable. El borde de arriba sigue la cota de 1.000 m. Algunas zonas reciben más de 2.000 mm con el monzón del golfo de Bengala. La agricultura itinerante es la causa principal del desmonte, con tala ilegal, corte de leña y forraje, quema, sobrepastoreo y la demanda de fauna de los mercados chinos. Quince áreas protegidas cubren unos 3.700 km², el 3 %.',
    vegetacion: 'Dipterocarpáceas —Dipterocarpus alatus, D. turbinatus, D. griffithii, Parashorea stellata, Hopea odorata, Shorea burmanica, Anisoptera scaphula— con Swintonia floribunda, Xylia xylocarpa, la gmelina (Gmelina arborea), Bombax ceiba, Albizia procera y Castanopsis. Abajo, bambúes: Cephalostachyum pergracile, Gigantochloa nigrociliata, Dendrocalamus hamiltonii y el muli (Melocanna baccifera), con Lagerstroemia speciosa.',
    fauna: 'Panda rojo (Ailurus fulgens), elefante asiático (Elephas maximus), pantera nebulosa (Pardofelis nebulosa), gaur (Bos gaurus), goral (Naemorhedus goral), civeta grande de la India (Viverra zibetha), macaco de Assam (Macaca assamensis), langur de capucha (Trachypithecus pileatus), gibón hoolock (Hoolock hoolock), nutria lisa (Lutrogale perspicillata), tigre (Panthera tigris) y ciervo de Eld (Rucervus eldii). 580 aves, seis casi endémicas, entre ellas la codorniz de Manipur (Perdicula manipurensis) y el charlatán de Austen (Garrulax austeni).',
    suelos: 'La cordillera se formó hace 40 a 50 millones de años, cuando el continente laurásico se plegó contra la placa del Decán que venía del sur, y la ficha de WWF no describe suelos ni sustrato. Lo que sí documenta es el mecanismo de pérdida, que es de manejo: la agricultura itinerante con quema y el sobrepastoreo dejan la ladera sin cubierta en un relieve quebrado y con más de 2.000 mm de lluvia. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador de aptitud y hereda el del bioma.',
    saberes: [],
    especies: [
      'Dipterocarpus turbinatus',
      'Hopea odorata',
      'Xylia xylocarpa',
      'Gmelina arborea',
      'Melocanna baccifera',
    ],
    fuentes: [wwf('im0131', 'Mizoram-Manipur-Kachin rain forests'), RESOLVE],
  },

  // IN · ECO_ID 252 · bioma 1 · confianza media
  nicobar_selvas: {
    id: 'nicobar_selvas',
    nombre: 'Selvas de las islas Nicobar',
    emoji: '🦜',
    color: '#2F7055',
    resumen: 'Veintidós islas del golfo de Bengala, de la India, a 150 km de las Andamán y 189 de Sumatra: 700 millas cuadradas, unos 1.800 km², en estado crítico. De 3.000 a 3.800 mm al año con temperaturas de 22 a 30 °C, bajo el monzón del suroeste de mayo a septiembre y el del noreste de octubre a diciembre; el punto más alto es el monte Thullier, con 670 m. La amenaza mayor es la conversión de hábitat: turismo, un puerto franco propuesto en Gran Nicobar, más presencia militar, caminos y cultivos comerciales de caucho y anacardo. Las áreas protegidas cubren cerca del 30 %.',
    vegetacion: 'Pastizales de Imperata cylindrica, Saccharum spontaneum, Heteropogon contortus y Chrysopogon aciculatus. Bosque siempreverde con Calophyllum soulattri, Sideroxylon longipetiolatum, Garcinia xanthochymus, Pisonia excelsa, el mango silvestre Mangifera sylvatica, Artocarpus, Symplocos y la palma endémica Bentinckia nicobarica. Bosque caducifolio con Terminalia procera y T. bialata.',
    fauna: '25 mamíferos nativos, cuatro endémicos estrictos: la musaraña Crocidura nicobarica, la tupaya de Nicobar (Tupaia nicobarica), el zorro volador Pteropus faunulus y la rata Rattus palmarum, además del macaco cangrejero de Nicobar (Macaca fascicularis umbrosus). 82 aves terrestres, nueve endémicas, entre ellas el águila culebrera de Nicobar (Spilornis minimus), el gavilán de Nicobar (Accipiter butleri), el megápodo de Nicobar (Megapodius nicobariensis) y la cotorra de Nicobar (Psittacula caniceps). 43 reptiles, 11 endémicos.',
    suelos: 'Igual que en las Andamán: en las partes altas, serpentina y gabro; abajo, sedimentos del Eoceno —arenisca, lutita y limolita— con intrusiones ultrabásicas. La ficha de WWF agrega una diferencia: Gran Nicobar tiene sustratos terciarios más jóvenes, con suelos más parecidos a los de partes de Sumatra que a los de las otras islas. Sobre serpentina, el níquel y el magnesio altos son una limitante propia que conviene medir antes de plantar. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador de aptitud y hereda el del bioma.',
    saberes: [],
    especies: [
      'Calophyllum soulattri',
      'Garcinia xanthochymus',
      'Bentinckia nicobarica',
      'Mangifera sylvatica',
      'Terminalia procera',
    ],
    fuentes: [wwf('im0133', 'Nicobar Islands rain forests'), RESOLVE],
  },

  // IN · ECO_ID 261 · bioma 1 · confianza media
  odisha_semisiempreverde: {
    id: 'odisha_semisiempreverde',
    nombre: 'Bosques semisiempreverdes de Odisha',
    emoji: '🌺',
    color: '#4A7646',
    resumen: 'Colinas bajas del noreste del estado de Odisha, en la India, expuestas al monzón del suroeste que entra por el golfo de Bengala y por eso más húmedas que el resto de la península del Decán: 8.600 millas cuadradas, unos 22.300 km², en estado crítico. La ficha de WWF no da montos de lluvia ni alturas. Más del 95 % del hábitat se desmontó, por cultivo, asentamientos y pastoreo de ganado. Tres áreas protegidas cubren 1.102 km², el 5 %.',
    vegetacion: 'Estrato alto de Artocarpus lakoocha, el champak (Magnolia champaca), Celtis tetrandra, Bridelia tomentosa, Dillenia pentagyna, el asoka (Saraca asoca) y mango (Mangifera indica). Segundo estrato de Aphanamixis polystachya, el árbol de hierro (Mesua ferrea), Phoebe lanceolata, Macaranga peltata y Litsea nitida. En las colinas lateríticas, otra comunidad: Xylia xylocarpa, Pterocarpus marsupium, Anogeissus latifolia, Terminalia tomentosa y Terminalia bellirica.',
    fauna: 'Tigre (Panthera tigris), elefante asiático (Elephas maximus), gaur (Bos gaurus), cuón (Cuon alpinus), oso bezudo (Melursus ursinus) y antílope de cuatro cuernos (Tetracerus quadricornis). Aves: el sisón bengalí chico (Sypheotides indicus), amenazado, el anhinga oriental (Anhinga melanogaster), flamencos y el pigargo de vientre blanco (Haliaeetus leucogaster). La ficha de WWF dice que ningún mamífero ni ave es endémico de la ecorregión.',
    suelos: 'De linaje gondwánico antiguo. En las colinas, la ficha de WWF da suelos lateríticos, que describe como el producto residual de la descomposición de la roca, y ahí cambia la vegetación: Xylia, Pterocarpus y Anogeissus en vez del bosque semisiempreverde. Eso es lo que hay que mirar en el predio, porque la laterita expuesta y seca se endurece y no se recupera. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador de aptitud y hereda el del bioma.',
    saberes: [],
    especies: [
      'Artocarpus lakoocha',
      'Mesua ferrea',
      'Dillenia pentagyna',
      'Saraca asoca',
      'Xylia xylocarpa',
    ],
    fuentes: [wwf('im0142', 'Orissa semi-evergreen forests'), RESOLVE],
  },

  // PH · ECO_ID 262 · bioma 1 · confianza media
  palawan_selvas: {
    id: 'palawan_selvas',
    nombre: 'Selvas de Palawan',
    emoji: '🦚',
    color: '#2E6A4A',
    resumen: 'Palawan, Balabac, la isla Ursula y el grupo Calamian, en Filipinas: 5.500 millas cuadradas, unos 14.200 km², en estado crítico. Clima tropical húmedo con estaciones que cambian dentro de la isla: el noroeste tiene seca de noviembre a mayo y lluvias de junio a octubre; el resto, una seca corta de uno a tres meses; la mitad este está en sombra de lluvia y se seca de norte a sur. El punto más alto es el monte Mantalingajan, con 2.085 m. Toda Palawan es reserva de cuenca de fauna y flora; en 1988 quedaban 7.410 km² de bosque, el 54 %, y la ficha registra que hacia 2000 la tala grande se había frenado.',
    vegetacion: 'Selva siempreverde de dipterocarpáceas en las tierras bajas, con Dipterocarpus gracilis y D. grandiflorus; bosque semicaducifolio con Pterocymbium tinctorium, Pterospermum diversifolium y Garuga floribunda; bosque montano de 800 a 1.500 m con el almáciga (Agathis philippinensis), Dacrydium pectinatum, Podocarpus polystachyus y Cycas wadei. Sobre caliza, Euphorbia trigona y Aglaia argentea; sobre ultramáficas, Scaevola micrantha y Brackenridgea palustris; en la playa, Calophyllum inophyllum y Pometia pinnata.',
    fauna: '25 mamíferos terrestres, 11 endémicos de Palawan, y casi todos los géneros, el 96 %, también están en Borneo: el ciervo de Calamian (Axis calamianensis), la rata de Palawan (Palawanomys furvus), la ardilla Sundasciurus juvencus, la tupaya de Palawan (Tupaia palawanensis) y el ciervo ratón de Balabac (Tragulus nigricans), que vive sólo en esa isla. Veinte aves endémicas o casi, entre ellas el pavo real de Palawan (Polyplectron napoleonis) y el lorito de cola de raqueta (Prioniturus platenae). En Busuanga queda una de las pocas poblaciones del cocodrilo filipino (Crocodylus mindorensis).',
    suelos: 'La geología cambia a lo largo de la isla y la ficha de WWF la da por tramos: metamórficas al norte del monte St. Paul, volcánicas cerca de Cleopatra\'s Needle, karst en el monte St. Paul y los acantilados de El Nido, ultramáficas mezcladas con volcánicas y caliza terciaria en el tercio sur, y areniscas y lutitas terciarias en la costa suroeste. De suelo dice una sola cosa: son delgados en las laderas empinadas de la mitad este. Sobre ultramáficas, el níquel y el magnesio son una limitante propia, y la propia vegetación lo marca. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador y hereda el del bioma.',
    saberes: [],
    especies: [
      'Dipterocarpus grandiflorus',
      'Agathis philippinensis',
      'Pterocymbium tinctorium',
      'Cycas wadei',
      'Calophyllum inophyllum',
    ],
    fuentes: [wwf('im0143', 'Palawan rain forests'), RESOLVE],
  },

  // MY/TH · ECO_ID 263 · bioma 1 · confianza media
  malasia_peninsular_montano: {
    id: 'malasia_peninsular_montano',
    nombre: 'Selvas montanas de Malasia peninsular',
    emoji: '⛰️',
    color: '#3D6C55',
    resumen: 'Los bosques montanos húmedos de la Malasia peninsular y el extremo sur de Tailandia, por encima de unos 1.000 m: 6.600 millas cuadradas, unos 17.100 km², en estado relativamente estable e intacto. Llueve todo el año sin estaciones marcadas; el monzón del noreste suma lluvia al este de octubre a marzo y el del suroeste, más fuerte, al oeste de abril a agosto. La cordillera Principal llega a unos 2.180 m cerca de Cameron Highlands y el Gunung Tahan a 2.187. Las amenazas: tala en las laderas bajas, complejos turísticos y un camino planeado sobre la cordillera. Cuatro áreas protegidas cubren 5.120 km², el 30 %.',
    vegetacion: 'Donde termina el dominio de las dipterocarpáceas, en lo montano bajo, mandan los robles —Quercus y Lithocarpus— y los castaños —Castanopsis—, con Agathis, Dacrydium, Baeckea, Leptospermum, Podocarpus y Styphelia. Los rododendros son característicos de lo montano alto. El dosel es de 10 a 20 m, con muchas epífitas: orquídeas, helechos y musgos. La ficha de WWF da sólo géneros.',
    fauna: 'Tigre (Panthera tigris), elefante asiático (Elephas maximus), gaur (Bos gaurus), tapir malayo (Tapirus indicus), rinoceronte de Sumatra (Dicerorhinus sumatrensis), siamang (Symphalangus syndactylus), oso malayo (Helarctos malayanus) y pantera nebulosa (Neofelis nebulosa). Más de 250 aves. El único mamífero endémico es la rata Maxomys inas; entre las aves casi endémicas, el argos crestado (Rheinardia ocellata) y el faisán pavo real de montaña (Polyplectron inopinatum).',
    suelos: 'La ficha de WWF no describe la geología; de suelo da un solo dato, que los rododendros crecen sobre suelos ácidos y de turba en lo montano alto. Es lo que hay que esperar con la altura: más acidez, más materia orgánica sin descomponer y menos base. Cameron Highlands, que la ficha nombra como reserva desafectada en 1962, es el ejemplo de lo que pasa cuando esa ladera se abre. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador de aptitud y hereda el del bioma.',
    saberes: [],
    especies: [
      'Lithocarpus spp.',
      'Castanopsis spp.',
      'Agathis spp.',
      'Dacrydium spp.',
      'Leptospermum spp.',
    ],
    fuentes: [wwf('im0144', 'Peninsular Malaysian montane rain forests'), RESOLVE],
  },

  // MY/TH/ID · ECO_ID 265 · bioma 1 · confianza media
  malasia_peninsular_selvas: {
    id: 'malasia_peninsular_selvas',
    nombre: 'Selvas de Malasia peninsular',
    emoji: '🌳',
    color: '#24603D',
    resumen: 'Las selvas húmedas de tierras bajas de la Malasia peninsular y el extremo sur de Tailandia, con las islas Anambas de Indonesia: 48.500 millas cuadradas, unos 125.600 km², en estado vulnerable. Llueve mucho todo el año sin estaciones claras, con el monzón del noreste de octubre a marzo y el del suroeste de abril a agosto; lo que está por encima de 1.000 m es otra ecorregión. Las dos causas de la pérdida son el hábitat y la caza: conversión a arrozales, caucho, palma aceitera y huertos frutales, con la tala como paso previo, represas, riego, canteras en la caliza y expansión urbana. Las áreas protegidas suman 3.875 km², el 3 %.',
    vegetacion: 'Dominan las dipterocarpáceas —Anisoptera, Dipterocarpus, Dryobalanops, Hopea y Shorea—, en una flora de unas 6.000 especies de árboles, con dosel de 24 a 36 m y emergentes de más de 45. El árbol más alto es el tualang (Koompassia excelsa), de hasta 76 m. En la ribera, Dipterocarpus oblongifolius, la higuera de racimo (Ficus racemosa) y Syzygium grande. Los cerros de caliza tienen más de 1.200 plantas vasculares, al menos 129 endémicas de ese hábitat.',
    fauna: 'Tigre (Panthera tigris), tapir malayo (Tapirus indicus), rinoceronte de Sumatra (Dicerorhinus sumatrensis), elefante asiático (Elephas maximus), gaur (Bos gaurus), oso malayo (Helarctos malayanus) y pantera nebulosa (Neofelis nebulosa). Faisanes: Lophura erythrophthalma, Lophura ignita, el faisán pavo real malayo (Polyplectron malacense), el argos (Argusianus argus) y el argos crestado (Rheinardia ocellata). La ficha no nombra endémicos animales.',
    suelos: 'La ficha de WWF no da información de suelos; sólo marca los cerros de caliza kárstica como lo más rico en flora, y como el lugar donde canteras y caminos están haciendo el daño. Sin estación seca y con selva de dipterocarpáceas, vale el argumento del bioma húmedo: la fertilidad está en la biomasa y el suelo desnudo se lava. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador de aptitud y hereda el del bioma.',
    saberes: [],
    especies: [
      'Koompassia excelsa',
      'Dipterocarpus oblongifolius',
      'Ficus racemosa',
      'Shorea spp.',
      'Dryobalanops spp.',
    ],
    fuentes: [wwf('im0146', 'Peninsular Malaysian rain forests'), RESOLVE],
  },

  // JP · ECO_ID 251 · bioma 1 · confianza media
  nansei_islas: {
    id: 'nansei_islas',
    nombre: 'Bosques siempreverdes subtropicales de las islas Nansei',
    emoji: '🐈',
    color: '#357257',
    resumen: 'Más de cien islas en una cadena de unos 1.050 km entre Kyushu y Taiwán, en Japón, con Yakushima y Tanegashima: 1.600 millas cuadradas, unos 4.100 km², en estado crítico según WWF. Clima subtropical al norte y monzónico tropical al sur, con 2.000 a 3.500 mm al año, unos 18 °C en invierno y 28 en verano, y tifones frecuentes en agosto y septiembre. El punto más alto, 1.935 m, está en Yakushima. Es el límite norte de los manglares y el límite sur de los bosques templados cálidos. One Earth da más del 45 % del bosque en pie y el 23 % protegido; la pérdida viene del desmonte, la infraestructura y la caza.',
    vegetacion: 'Bosque siempreverde de hoja ancha que cambia de norte a sur. Al norte, Castanopsis cuspidata, Quercus salicina, Quercus acuta y Lithocarpus edulis, con coníferas en altura: el sugi (Cryptomeria japonica), Tsuga sieboldii y Abies firma. En las islas del medio, Castanopsis sieboldii, Schima wallichii y Cinnamomum doederleinii. Al sur, Distylium racemosum, Osmanthus marginatus y Camellia lutchuensis. Endémicas citadas: Quercus miyagii, Adinandra yaeyamensis y Eurya sakishimensis.',
    fauna: 'Isla por isla, mucho endemismo. Mamíferos: el gato de Iriomote (Prionailurus bengalensis iriomotensis), la especie bandera, con unos cien individuos y en baja, y el zorro volador de las Ryukyu (Pteropus dasymallus). Aves: la becada de Amami (Scolopax mira), el rascón de Okinawa (Hypotaenidia okinawae) y el petirrojo de las Ryukyu (Larvivora komadori). Cerca de la mitad de los anfibios son endémicos. La paloma torcaz de las Ryukyu (Columba jouyi) se extinguió: el último registro es de 1936, por desmonte y caza.',
    suelos: 'Dos sustratos según la latitud: las islas del norte son volcánicas, de roca ígnea; las del sur, caliza kárstica del Mesozoico y Cenozoico. El relieve es quebrado y empinado, y ninguna de las dos fuentes describe los suelos. En caliza el agua se infiltra rápido y el suelo suele ser poco profundo; sobre roca volcánica cambia el cuadro, así que lo primero es saber en qué isla se está. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador de aptitud y hereda el del bioma.',
    saberes: [],
    especies: [
      'Castanopsis sieboldii',
      'Quercus miyagii',
      'Distylium racemosum',
      'Schima wallichii',
      'Cinnamomum doederleinii',
    ],
    fuentes: [wwf('im0170', 'Nansei Islands subtropical evergreen forests'), ONE_EARTH_251, RESOLVE],
  },

  // CN/VN/PH/TW/MY · ECO_ID 267 · bioma 1 · confianza baja
  mar_china_islas: {
    id: 'mar_china_islas',
    nombre: 'Islas del mar de China Meridional',
    emoji: '🐢',
    color: '#5B8E86',
    resumen: 'Tres archipiélagos de coral en el mar de China Meridional —Pratas, Paracelso y Spratly—, casi todo rocas, arrecifes y bancos de arena, a veces bajo el agua: 50 millas cuadradas, unos 130 km², en estado crítico. La isla más grande de las Spratly, Taiping, tiene menos de medio kilómetro cuadrado y menos de 5 m de altura. Paracelso es subtropical marino, con 1.132,5 mm al año; las Spratly, tropicales, con 27 °C de media y 1.800 a 2.200 mm. Ninguna cifra de protección: hay un solo área propuesta, del lado vietnamita.',
    vegetacion: 'Bosque siempreverde de isla coralina, matorral y pastos costeros, de especies pantropicales; muchas islitas no tienen vegetación porque no tienen suelo. En Paracelso se registraron 340 especies de 89 familias, 312 de ellas angiospermas. La ficha de WWF no nombra especies nativas; sí cuenta lo plantado por la gente: ananá, papaya, banana y coco.',
    fauna: 'Lo que importa acá son las tortugas y las aves marinas. Desovan la tortuga verde (Chelonia mydas) y la carey (Eretmochelys imbricata). Anidan la pardela listada (Calonectris leucomelas), el piquero pardo (Sula leucogaster), el piquero patirrojo (Sula sula), el charrán piquigualdo (Thalasseus bergii) y la gaviotita blanca (Gygis alba). No se citan endémicos.',
    suelos: 'Sin suelo, en sentido estricto. La ficha de WWF dice de Pratas que toda la isla es arena, sin suelo, y del conjunto que muchas islitas no tienen vegetación porque tienen poco o nada de suelo. El sustrato es coral y arena calcárea; la región tiene actividad volcánica que puede levantar islotes nuevos. Lo poco orgánico que hay viene del guano de las colonias de aves, que también se explotó. Sobre esto no hay modificador de aptitud que proponer: el reparto de clases no se relevó —ni HWSD v2 ni SoilGrids—, y la ficha hereda el del bioma sólo por forma.',
    saberes: [],
    especies: [
      'Cocos nucifera',
      'Chelonia mydas',
      'Eretmochelys imbricata',
      'Sula sula',
      'Gygis alba',
    ],
    fuentes: [wwf('im0148', 'South China Sea Islands'), RESOLVE],
  },

  // TW · ECO_ID 269 · bioma 1 · confianza media
  taiwan_sur_monzonico: {
    id: 'taiwan_sur_monzonico',
    nombre: 'Selvas monzónicas del sur de Taiwán',
    emoji: '🐒',
    color: '#2F6E50',
    resumen: 'La punta sur de Taiwán, dentro del trópico de Cáncer, con tierras bajas costeras y algunas montañas del interior: 1.000 millas cuadradas, unos 2.600 km², en estado crítico. Lo que la separa del resto de la isla es la fuerza del monzón, que vuelve la montaña del sur más variable en temperatura y lluvia que la selva baja. Las amenazas que da WWF: agricultura, minería, caminos y la contaminación térmica de una central nuclear cercana al parque Kenting. Dos áreas grandes: el parque nacional Kenting, de 326 km², y la reserva de Tawu Shan, de 470.',
    vegetacion: 'Selva baja con Myristica cagayanensis, Pterospermum niveum y Artocarpus lanceolatus. En la montaña, bosque siempreverde con la higuera Ficus microcarpa, Cryptocarya chinensis y Schefflera octophylla, y bosque caducifolio con el algodonero rojo (Bombax ceiba) y Albizia procera. Coníferas de distribución chica: Amentotaxus formosana y Keteleeria formosana. En la costa, manglar de Rhizophora mucronata, Kandelia obovata y Bruguiera.',
    fauna: 'El ciervo sika de Formosa (Cervus nippon taiouanus), el macaco de Formosa (Macaca cyclopis), el sambar (Rusa unicolor), el oso negro de Formosa (Ursus thibetanus formosanus) y el faisán de Swinhoe (Lophura swinhoei). La pantera nebulosa (Neofelis nebulosa) y la nutria (Lutra lutra) tal vez ya no estén en Tawu Shan. En la costa pasan aves migratorias raras: el martinete japonés (Gorsachius goisagi), el archibebe moteado (Tringa guttifer) y el correlimos cuchareta (Calidris pygmaea).',
    suelos: 'La ficha de WWF no tiene información de suelos y de la roca dice sólo que Taiwán son montañas empinadas de granito. Con monzón fuerte, temporada de tifones y pendiente, lo primero en un predio es la erosión: la costa llana ya está ocupada por agricultura y el bosque que queda en pie es, en buena parte, plantación de especies que no son de acá. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador de aptitud y hereda el del bioma.',
    saberes: [],
    especies: [
      'Cryptocarya chinensis',
      'Ficus microcarpa',
      'Bombax ceiba',
      'Keteleeria formosana',
      'Kandelia obovata',
    ],
    fuentes: [wwf('im0171', 'South Taiwan monsoon rain forests'), RESOLVE],
  },

  // PH · ECO_ID 276 · bioma 1 · confianza media
  sulu_selvas: {
    id: 'sulu_selvas',
    nombre: 'Selvas del archipiélago de Sulu',
    emoji: '🦜',
    color: '#2C6B47',
    resumen: 'Jolo, Tawitawi y las islas chicas de alrededor, desde Sibutu hasta Basilan sin incluirla, en el sur de Filipinas: 900 millas cuadradas, unos 2.300 km², en estado crítico. Clima tropical húmedo, con cortas secas en enero y mayo en Tawitawi. Islas bajas: el pico Bongao llega a 300 m y el Sibangkok, en la sierra central de Tawitawi, a 532. La pérdida de hábitat es la amenaza principal, con caza, tala chica, obra costera y la inestabilidad política; hubo planes de palma aceitera. Un área protegida, el monte Dajo, de 40 km².',
    vegetacion: 'Originalmente, cuatro tipos: bosque de playa con Barringtonia, Caesalpinia y Terminalia; selva baja de dipterocarpáceas con Anisoptera, Dipterocarpus, Hopea y Shorea; matorral; y manglar con Rhizophora, Ceriops, Bruguiera, Sonneratia, Avicennia y la palma nipa (Nypa fruticans). La ficha de WWF da sólo géneros.',
    fauna: 'El único mamífero endémico es la rata de Tawitawi (Rattus tawitawiensis), vulnerable; de origen sundaico, el loris perezoso (Nycticebus coucang) y el jabalí barbudo (Sus barbatus). Diez aves endémicas o casi, tres en peligro crítico y de distribución limitada a la ecorregión: la paloma apuñalada de Sulu (Gallicolumba menagei), el vinago de Tawitawi (Phapitreron cinereiceps) y el cálao de Sulu (Anthracoceros montani). También la cacatúa filipina (Cacatua haematuropygia). El cocodrilo filipino (Crocodylus mindorensis) ya no está en Jolo.',
    suelos: 'De sustrato, la ficha de WWF da una línea: islas bajas y coralinas, de caliza. De suelos no dice nada. Sobre caliza coralina el agua se va rápido y el suelo suele ser delgado y con pH alto, así que conviene revisar profundidad y retención antes que nada. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador de aptitud y hereda el del bioma.',
    saberes: [],
    especies: [
      'Shorea spp.',
      'Dipterocarpus spp.',
      'Barringtonia spp.',
      'Nypa fruticans',
      'Anthracoceros montani',
    ],
    fuentes: [wwf('im0156', 'Sulu Archipelago rain forests'), RESOLVE],
  },

  // TW · ECO_ID 283 · bioma 1 · confianza media
  taiwan_subtropical: {
    id: 'taiwan_subtropical',
    nombre: 'Bosques siempreverdes subtropicales de Taiwán',
    emoji: '🏔️',
    color: '#386E52',
    resumen: 'Casi toda la isla de Taiwán, menos la punta sur: la ficha de WWF da 12.900 millas cuadradas, unos 33.400 km², en estado vulnerable. Clima monzónico tropical, con 22 °C de media y unos 10 de variación entre estaciones; la lluvia va de unos 1.500 mm en la llanura del oeste a 6.000 en las laderas del este, con tifones fuertes. Montañas de casi 4.000 m, el Yushan, con nieve en invierno por encima de 3.000. La llanura costera del oeste está densamente poblada y cultivada. Parques nombrados: Yushan, 1.055 km²; Shei-Pa, 769; Taroko, 920.',
    vegetacion: 'Escalonada con la altura. Abajo, bosque monzónico siempreverde de hoja ancha con Castanopsis hystrix y Cryptocarya chinensis, y pinar subtropical de Pinus massoniana; más arriba, Quercus glauca. En lo templado alto y lo subalpino, Alnus cremastogyne, arces y Tsuga chinensis; arriba de todo, coníferas de Tsuga, Picea y Abies. Otras especies que nombra: el alcanforero (Cinnamomum camphora), Keteleeria fortunei, los cipreses Chamaecyparis obtusa y C. formosensis, y el helecho arborescente Cyathea spinulosa.',
    fauna: '48 mamíferos, 7 endémicos, entre ellos el goral de Formosa (Naemorhedus swinhoei) y el macaco de Formosa (Macaca cyclopis); también el muntjac de Reeves (Muntiacus reevesi micrurus) y el oso negro de Formosa (Ursus thibetanus formosanus). 338 aves, 10 endémicas: el faisán mikado (Syrmaticus mikado) y el de Swinhoe (Lophura swinhoei), cazados como ornamento y comida. El salmón de Formosa (Oncorhynchus masou formosanus) quedó encerrado en arroyos de montaña.',
    suelos: 'La ficha de WWF no tiene información de suelos; de la roca dice que Taiwán son montañas empinadas de granito. Con 4.000 m de desnivel, la aptitud depende primero de la altura y la pendiente, y con lluvias de hasta 6.000 mm y tifones, de la erosión. El bosque en pie, un 52 % de la isla, es en buena parte plantación de especies que no son de acá. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador de aptitud y hereda el del bioma.',
    saberes: [],
    especies: [
      'Castanopsis hystrix',
      'Cinnamomum camphora',
      'Chamaecyparis formosensis',
      'Quercus glauca',
      'Pinus massoniana',
    ],
    fuentes: [wwf('im0172', 'Taiwan subtropical evergreen forests'), RESOLVE],
  },

  // IN · ECO_ID 292 · bioma 2 · confianza media
  chota_nagpur_seco: {
    id: 'chota_nagpur_seco',
    nombre: 'Bosques secos caducifolios de Chota Nagpur',
    emoji: '🐘',
    color: '#8A7A3E',
    resumen: 'La meseta de Chota Nagpur, en el este de la India, que la ficha de WWF ubica en Bihar, Madhya Pradesh y Bengala Occidental, con los límites de estados de entonces: 47.300 millas cuadradas, unos 122.500 km², en estado crítico. Llueve menos que en las ecorregiones vecinas, y por eso el bosque es más seco. Más de la mitad del bosque natural se desmontó; el pastoreo cambió mucho la vegetación, y las minas de hierro y de carbón a cielo abierto cortan los pasos de elefantes y tigres. Trece áreas protegidas suman 6.720 km², el 6 %.',
    vegetacion: 'Domina el sal (Shorea robusta), con Anogeissus latifolia, Terminalia alata, Lagerstroemia parviflora, Pterocarpus marsupium, el bael (Aegle marmelos) y Symplocos racemosa. En el matorral, bambú, Holarrhena y Dodonaea; en altura, la palmera Phoenix loureiroi y Pterospermum acerifolium; en manchones húmedos, el jambolán (Syzygium cumini) y Manilkara hexandra. Árboles de uso: el tendu (Diospyros melanoxylon), el mahua (Madhuca longifolia), el palash (Butea monosperma) y el kusum (Schleichera oleosa).',
    fauna: '77 mamíferos y casi 280 aves, ningún endémico. Tigre (Panthera tigris), elefante asiático (Elephas maximus), cuón (Cuon alpinus), oso bezudo (Melursus ursinus), antílope de cuatro cuernos (Tetracerus quadricornis), antílope negro (Antilope cervicapra) y chinkara (Gazella bennettii). Aves de interés: el sisón bengalí chico (Sypheotides indicus), el cálao gris indio (Ocyceros birostris) y el cálao cariblanco (Anthracoceros albirostris).',
    suelos: 'De linaje gondwánico: la meseta es parte de la placa del Decán, separada del continente del sur en el Cretácico. La ficha de WWF no da información de suelos ni de altura. Con lluvia menor que la de los vecinos y bosque caducifolio seco, el agua es lo que marca la aptitud, y la minería abierta es una presión propia de esta meseta. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador de aptitud y hereda el del bioma.',
    saberes: [],
    especies: [
      'Shorea robusta',
      'Madhuca longifolia',
      'Butea monosperma',
      'Diospyros melanoxylon',
      'Aegle marmelos',
    ],
    fuentes: [wwf('im0203', 'Chhota-Nagpur dry deciduous forests'), RESOLVE],
  },

  // IN · ECO_ID 293 · bioma 2 · confianza media
  decan_este_siempreverde_seco: {
    id: 'decan_este_siempreverde_seco',
    nombre: 'Bosques siempreverdes secos del Decán oriental',
    emoji: '🌵',
    color: '#8C8043',
    resumen: 'Una franja angosta sobre la costa sur de Andhra Pradesh y Tamil Nadu, en la India: 9.800 millas cuadradas, unos 25.400 km², en estado crítico. Llueven unos 800 mm al año, casi todo en el monzón corto del noreste, de octubre a diciembre; en la seca larga las máximas llegan a 44 °C. Más del 95 % está desmontado, con pastoreo fuerte y cultivo itinerante (podu) comiendo lo que queda del sal. El Prosopis plantado en reforestaciones se volvió invasor. Dos áreas protegidas, Vettangudi y Nelapattu, suman menos de 200 km², menos del 1 %.',
    vegetacion: 'Bosque bajo siempreverde, de hasta 10 m, con Manilkara hexandra, el bakul (Mimusops elengi), el ébano de Ceilán (Diospyros ebenum), la nuez vómica (Strychnos nux-vomica), Drypetes sepiaria y Flacourtia indica. Las emergentes caducifolias originales eran Albizia amara y Chloroxylon. Degradado, queda matorral de Ziziphus glaberrima, Dichrostachys cinerea, Catunaregam spinosa y el karanda (Carissa spinarum). Sin bambúes; quedan restos de sal (Shorea robusta).',
    fauna: '66 mamíferos y 230 aves, ningún endémico. Cuón (Cuon alpinus), oso bezudo (Melursus ursinus), leopardo (Panthera pardus), gato de la jungla (Felis chaus), antílope negro (Antilope cervicapra), chinkara (Gazella bennettii), el ciervo ratón indio (Moschiola meminna) y la ardilla gigante gris (Ratufa macroura). El ave más amenazada es la corredora de Jerdon (Rhinoptilus bitorquatus), cuyo hábitat ocupa el Prosopis; también el pelícano oriental (Pelecanus philippensis) y el sisón bengalí chico (Sypheotides indicus).',
    suelos: 'De linaje gondwánico; la ficha de WWF no da información de suelos. Con 800 mm concentrados en tres meses y una seca de nueve que llega a 44 °C, el factor que manda es el agua: hay que cosechar la del monzón del noreste, y el pastoreo y el desmonte dejaron el suelo expuesto. El Prosopis, que se plantó para reforestar, ahora compite con lo nativo. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador de aptitud y hereda el del bioma.',
    saberes: [],
    especies: [
      'Manilkara hexandra',
      'Mimusops elengi',
      'Albizia amara',
      'Strychnos nux-vomica',
      'Flacourtia indica',
    ],
    fuentes: [wwf('im0204', 'East Deccan dry-evergreen forests'), RESOLVE],
  },

  // IN · ECO_ID 295 · bioma 2 · confianza media
  kathiawar_gir_seco: {
    id: 'kathiawar_gir_seco',
    nombre: 'Bosques secos caducifolios de Kathiawar y Gir',
    emoji: '🦁',
    color: '#9A8240',
    resumen: 'Gujarat, Rajasthan y Madhya Pradesh, en el noroeste de la India: 103.100 millas cuadradas, unos 267.000 km², en estado crítico. Llueven unos 550 a 700 mm al año; es árido más de ocho meses y las temperaturas pasan seguido los 40 °C. Incluye la sierra Aravalli, de las más viejas del mundo, del Precámbrico, que llega a 1.721 m en el monte Abu. Lo más grave es el pastoreo, la quema y el corte de leña, con minería grande de mármol y minerales. Veintiuna áreas protegidas suman algo más de 8.900 km², el 3 %.',
    vegetacion: 'Teca (Tectona grandis) donde es menos seco; en lo más seco, Anogeissus pendula con el catechu (Senegalia catechu). También el incienso indio (Boswellia serrata), el bael (Aegle marmelos), Euphorbia caducifolia, el guggul (Commiphora wightii), la palmera datilera silvestre (Phoenix sylvestris) y, en la ribera, Ficus racemosa. Endémicas citadas: Dicliptera abuensis y Strobilanthes halbergii.',
    fauna: 'Unos 80 mamíferos: el león asiático (Panthera leo), cuya única población está en el parque nacional Gir, el leopardo (Panthera pardus), el lobo (Canis lupus), la hiena rayada (Hyaena hyaena), el antílope de cuatro cuernos (Tetracerus quadricornis), el antílope negro (Antilope cervicapra) y la chinkara (Gazella bennettii). Casi 300 aves, entre ellas el carbonero nuquiblanco (Machlolophus nuchalis), casi endémico, la avutarda india (Ardeotis nigriceps) y el sisón bengalí chico (Sypheotides indicus).',
    suelos: 'Roca muy vieja: crestas de cuarcita y lomas de gneis de la Aravalli, del Precámbrico. La ficha de WWF no habla de suelos. Con 550 a 700 mm y más de ocho meses secos, esto es secano duro: el agua y la cobertura del suelo frente al pastoreo y la quema son lo primero. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador de aptitud y hereda el del bioma.',
    saberes: [],
    especies: [
      'Tectona grandis',
      'Anogeissus pendula',
      'Senegalia catechu',
      'Boswellia serrata',
      'Commiphora wightii',
    ],
    fuentes: [wwf('im0206', 'Khathiar-Gir dry deciduous forests'), RESOLVE],
  },

  // MM · ECO_ID 307 · bioma 4 · confianza baja
  triangulo_norte_templado: {
    id: 'triangulo_norte_templado',
    nombre: 'Bosques templados del Triángulo Norte',
    emoji: '🌲',
    color: '#3E6B4E',
    resumen: 'El extremo norte de Myanmar, en el Himalaya oriental, donde nacen el Chindwin, el Mali Hka y el N\'mai Hka, que se juntan en el Irrawaddy: 4.100 millas cuadradas, unos 10.600 km², relativamente estable e intacto, aunque sin ninguna protección formal. La humedad la trae el monzón del suroeste desde el golfo de Bengala; la ficha no da montos. El bosque templado va de 1.830 a 2.700 m y los picos pasan los 3.000. Los datos biológicos de WWF son viejos, de exploraciones de 1921 a 1952. La amenaza: cultivo itinerante y de amapola que sube a laderas más empinadas.',
    vegetacion: 'En lo templado bajo, el aliso de Nepal (Alnus nepalensis), Betula cylindrostachya, Castanopsis, Schima, Michelia y Exbucklandia populnea. Más arriba dominan los rododendros: Rhododendron decorum, R. magnificum, R. bullatum, R. crinitum y R. neriiflorum. Sobre 2.100 m, bosque mixto de Quercus, Magnolia, Acer, Prunus e Ilex con coníferas: Picea brachytyla, Tsuga dumosa, Larix griffithii y Taiwania cryptomerioides.',
    fauna: '91 mamíferos y 365 aves. Endémicos de la ecorregión: el muntjac de Gongshan (Muntiacus gongshanensis) y el colicorto ventrirrufo (Brachypteryx hyperythra). Amenazados: tigre (Panthera tigris), panda rojo (Ailurus fulgens), oso negro asiático (Ursus thibetanus) y cuón (Cuon alpinus). Aves prioritarias: el tragopán de Blyth (Tragopan blythii) y el lofóforo de Sclater (Lophophorus sclateri).',
    suelos: 'Montañas jóvenes y poco meteorizadas, levantadas hace más de 40 millones de años por el choque de la placa del Decán con Laurasia. La ficha de WWF no tiene información de suelos y advierte que el desmonte para cultivo itinerante en laderas empinadas va a traer erosión severa: en este relieve, la pendiente decide antes que el suelo. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador de aptitud y hereda el del bioma.',
    saberes: [],
    especies: [
      'Alnus nepalensis',
      'Rhododendron decorum',
      'Tsuga dumosa',
      'Taiwania cryptomerioides',
      'Exbucklandia populnea',
    ],
    fuentes: [wwf('im0402', 'Northern Triangle temperate forests'), RESOLVE],
  },

  // NP/BT/IN · ECO_ID 309 · bioma 5 · confianza media
  himalaya_este_subalpino: {
    id: 'himalaya_este_subalpino',
    nombre: 'Bosques subalpinos de coníferas del Himalaya oriental',
    emoji: '🏔️',
    color: '#2E5848',
    resumen: 'El cinturón de coníferas al este del río Kali Gandaki, en Nepal, que sigue por Bután hasta Arunachal Pradesh, en la India: 10.600 millas cuadradas, unos 27.500 km², vulnerable. Va de 3.000 a 4.000 m; el límite del bosque baja de unos 4.500 m en el este a 3.600 en el oeste. Por estar más cerca del monzón del golfo de Bengala, llueve más que en el Himalaya occidental. Amenazas: leña para la gente, los trekkings y las expediciones, quema de enebrales para pastoreo, y caza de ciervo almizclero y oso. Catorce áreas protegidas suman 6.160 km², un 22 %.',
    vegetacion: 'Dominan el abeto del Himalaya (Abies spectabilis), el alerce Larix griffithii, Tsuga dumosa y los enebros Juniperus recurva y J. indica. Debajo, varios rododendros, el abedul del Himalaya (Betula utilis) y tejo. En los valles interiores más secos, el pino azul (Pinus wallichiana).',
    fauna: '89 mamíferos: endémico estricto el ratón Apodemus gurkha; casi endémicas las ardillas voladoras Petaurista magnificus y P. nobilis. Amenazados: el panda rojo (Ailurus fulgens), el takín (Budorcas taxicolor), el serow (Capricornis sumatraensis) y el ciervo almizclero (Moschus chrysogaster). Más de 200 aves, seis endémicas, como el faisán perdiz de Szechenyi (Tetraophasis szechenyii) y la cotorra de Derby (Psittacula derbiana).',
    suelos: 'El Himalaya nació del choque de la placa del Decán con Eurasia; la ficha de WWF no da información de suelos. Entre 3.000 y 4.000 m, el frío y la estación corta limitan más que el suelo, y el bosque, una vez cortado, se regenera muy despacio. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador de aptitud y hereda el del bioma.',
    saberes: [],
    especies: [
      'Abies spectabilis',
      'Larix griffithii',
      'Tsuga dumosa',
      'Juniperus recurva',
      'Betula utilis',
    ],
    fuentes: [wwf('im0501', 'Eastern Himalayan subalpine conifer forests'), RESOLVE],
  },

  // IN/NP/PK · ECO_ID 310 · bioma 5 · confianza media
  himalaya_oeste_subalpino: {
    id: 'himalaya_oeste_subalpino',
    nombre: 'Bosques subalpinos de coníferas del Himalaya occidental',
    emoji: '🌨️',
    color: '#3A5E50',
    resumen: 'Las coníferas subalpinas al oeste del río Kali Gandaki, del centro de Nepal al norte de la India y el este de Pakistán: 15.300 millas cuadradas, unos 39.600 km², vulnerable. Va de 3.000 a 3.500 m; el límite del bosque baja de 4.000 m en el este a unos 3.300 en el oeste. El monzón se descarga antes, en el Himalaya oriental, así que este extremo es más seco. Más del 70 % del hábitat natural está desmontado o degradado: laderas abiertas para cultivo, aunque el aterrazado redujo la erosión, leña y recolección de morillas para exportar. Once áreas protegidas suman 2.400 km², un 6 %.',
    vegetacion: 'El abeto del Himalaya (Abies spectabilis), puro o mezclado, con el roble Quercus semecarpifolia, el abedul del Himalaya (Betula utilis) y Rhododendron campanulatum. También Abies pindrow, el pino azul (Pinus wallichiana), el pino chilgoza (Pinus gerardiana), Picea smithiana, Cupressus torulosa, el deodar (Cedrus deodara), Daphne bholua y bambúes de altura.',
    fauna: '58 mamíferos, con el oso pardo (Ursus arctos); amenazados el serow (Capricornis sumatraensis), el tahr del Himalaya (Hemitragus jemlahicus) y el markhor (Capra falconeri); casi endémico el topillo Hyperacrius wynnei. 285 aves, nueve endémicas de la ecorregión: la codorniz del Himalaya (Ophrysia superciliosa), el tragopán occidental (Tragopan melanocephalus), el trepador de Cachemira (Sitta cashmirensis) y el camachuelo anaranjado (Pyrrhula aurantiaca).',
    suelos: 'Montaña joven, del choque de la placa del Decán con Eurasia hace más de 50 millones de años; la ficha de WWF no da información de suelos. Lo que sí dice importa para un predio: las laderas empinadas desmontadas se erosionan, el aterrazado lo frenó, y el bosque de altura se regenera muy despacio. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador de aptitud y hereda el del bioma.',
    saberes: [],
    especies: [
      'Abies spectabilis',
      'Quercus semecarpifolia',
      'Cedrus deodara',
      'Pinus gerardiana',
      'Betula utilis',
    ],
    fuentes: [wwf('im0502', 'Western Himalayan subalpine conifer forests'), RESOLVE],
  },

  // IN · ECO_ID 296 · bioma 2 · confianza media
  narmada_seco: {
    id: 'narmada_seco',
    nombre: 'Bosques secos caducifolios del valle del Narmada',
    emoji: '🐅',
    color: '#8E7C3C',
    resumen: 'Madhya Pradesh y Maharashtra, en el centro de la India, con sierras de más de 1.300 m que marcan el borde norte de la península: 65.600 millas cuadradas, unos 169.900 km², en estado crítico. Siete u ocho meses secos, que corta el monzón del suroeste con 1.200 a 1.500 mm al año. Casi dos tercios del bosque natural ya se desmontaron; las represas sobre el Narmada van a inundar hábitat y desplazar a comunidades tribales y locales. Diecisiete áreas protegidas suman 7.600 km², casi el 5 %.',
    vegetacion: 'Domina la teca (Tectona grandis), con el tendu (Diospyros melanoxylon), Anogeissus latifolia, Lagerstroemia parviflora, Terminalia tomentosa, Lannea coromandelica, Hardwickia binata y el incienso indio (Boswellia serrata). En la ribera, el arjun (Terminalia arjuna), el jambolán (Syzygium cumini), Syzygium heyneanum, Salix tetrasperma, Homonoia riparia y el sauzgatillo chino (Vitex negundo).',
    fauna: '76 mamíferos y 276 aves, ningún endémico. Tigre (Panthera tigris), gaur (Bos gaurus), cuón (Cuon alpinus), oso bezudo (Melursus ursinus), antílope de cuatro cuernos (Tetracerus quadricornis) y antílope negro (Antilope cervicapra). Aves amenazadas: el sisón bengalí chico (Sypheotides indicus) y la avutarda india (Ardeotis nigriceps).',
    suelos: 'De linaje gondwánico; la ficha de WWF no da información de suelos. Con 1.200 a 1.500 mm en cuatro o cinco meses y una seca de siete u ocho, el manejo pasa por guardar el agua del monzón en el suelo y en la cuenca. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador de aptitud y hereda el del bioma.',
    saberes: [],
    especies: [
      'Tectona grandis',
      'Hardwickia binata',
      'Terminalia arjuna',
      'Lannea coromandelica',
      'Diospyros melanoxylon',
    ],
    fuentes: [wwf('im0207', 'Narmada Valley dry deciduous forests'), RESOLVE],
  },

  // IN/NP/PK · ECO_ID 308 · bioma 4 · confianza media
  himalaya_oeste_latifoliado: {
    id: 'himalaya_oeste_latifoliado',
    nombre: 'Bosques latifoliados del Himalaya occidental',
    emoji: '🌰',
    color: '#4A6B44',
    resumen: 'La franja de bosque latifoliado entre 1.500 y 2.600 m al oeste de la garganta del Kali Gandaki, en Nepal, que sigue por Uttarakhand e Himachal Pradesh hasta Jammu y Cachemira, con pedazos en Pakistán: 21.600 millas cuadradas, unos 55.900 km², en estado crítico. La humedad la trae el monzón del suroeste, que al oeste llega más débil; la ficha no da montos. Casi dos tercios están desmontados o degradados; el pastoreo y el fuego frenan la regeneración, y los caminos, el sobrepastoreo y la leña traen erosión. Veinte áreas protegidas suman 2.770 km², un 5 %.',
    vegetacion: 'Bosque siempreverde de robles —Quercus semecarpifolia, Q. dilatata, Q. lamellosa y el ban (Quercus leucotrichophora)— con lauráceas como Machilus odoratissima y Litsea umbrosa. En lo más seco, encinar mezclado con abetos, píceas, cedros y pinos. En la ribera, bosque caducifolio con el castaño de Indias del Himalaya (Aesculus indica), el nogal (Juglans regia) y alisos (Alnus nepalensis, Alnus nitida).',
    fauna: '76 mamíferos: el oso negro asiático (Ursus thibetanus), el leopardo (Panthera pardus), el tahr del Himalaya (Hemitragus jemlahicus) y el serow (Capricornis sumatraensis); endémico el murciélago Myotis longipes. Unas 315 aves, diez casi endémicas, como el tragopán occidental (Tragopan melanocephalus), el faisán cheer (Catreus wallichii) y el mito cariblanco (Aegithalos leucogenys). La codorniz del Himalaya (Ophrysia superciliosa) se da por extinta.',
    suelos: 'Montaña joven, del choque de la placa del Decán con Eurasia hace unos 50 millones de años; la ficha de WWF no da información de suelos. Lo que sí dice es que la erosión viene de caminos, sobrepastoreo y leña: en ladera, mantener la cobertura y frenar el agua importa más que la clase de suelo. El nogal, que crece silvestre en la ribera, es parte del paisaje. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador de aptitud y hereda el del bioma.',
    saberes: [],
    especies: [
      'Quercus leucotrichophora',
      'Quercus semecarpifolia',
      'Juglans regia',
      'Aesculus indica',
      'Alnus nitida',
    ],
    fuentes: [wwf('im0403', 'Western Himalayan broadleaf forests'), RESOLVE],
  },

  // NP/IN/BT · ECO_ID 311 · bioma 7 · confianza media
  terai_duar: {
    id: 'terai_duar',
    nombre: 'Sabanas y pastizales del Terai y los Duars',
    emoji: '🦏',
    color: '#9C9A4C',
    resumen: 'Una faja de unos 25 km de ancho al pie del Himalaya, en el sur de Nepal, con un pedazo en Bután y las puntas en Uttar Pradesh y Bihar, en la India: 13.400 millas cuadradas, unos 34.700 km², en estado crítico. Tierra baja con crecidas de monzón todos los años y máximas de 40 °C al final de la seca; la ficha no da montos de lluvia. La mayor parte de los pastizales se convirtió en agricultura y casi todo el Terai del sur está cultivado; también pesan la tala, la leña, el riego, el sobrepastoreo y la quema. Diez áreas protegidas suman 4.592 km².',
    vegetacion: 'Pastizales altos de inundación, de los más altos del mundo: Saccharum spontaneum, Saccharum bengalense, Phragmites karka, la caña común (Arundo donax), el cogón (Imperata cylindrica), Chrysopogon aciculatus y Cymbopogon. En los bordes, bosque de sal (Shorea robusta) con Terminalia tomentosa, el kamala (Mallotus philippensis), el algodonero rojo (Bombax ceiba) y el champak (Magnolia champaca); más arriba, el pino chir (Pinus roxburghii).',
    fauna: 'El rinoceronte indio (Rhinoceros unicornis), el tigre (Panthera tigris), el elefante, el gaur, el nilgó y cinco ciervos; endémico estricto el jabalí pigmeo (Porcula salvania) y casi endémica la liebre híspida (Caprolagus hispidus). Aves de pastizal: el sisón bengalí (Houbaropsis bengalensis), el sisón bengalí chico (Sypheotides indicus), la grulla sarus (Antigone antigone) y el carricero bengalí (Graminicola bengalensis). En los ríos, el gavial y el cocodrilo de los pantanos.',
    suelos: 'Llanura aluvial: según la ficha de WWF, las crecidas del monzón le dejan limo todos los años. Arriba, contra el pie de monte, está el bhabar, seco, de suelo de grava bajado de las sierras, que deja pasar el agua. Son dos tierras distintas en pocos kilómetros: la aluvial es fértil y por eso se cultivó casi toda; quedaría intacto apenas un 2 % de los pastizales aluviales del Ganges. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador y hereda el del bioma.',
    saberes: [],
    especies: [
      'Saccharum spontaneum',
      'Imperata cylindrica',
      'Shorea robusta',
      'Bombax ceiba',
      'Mallotus philippensis',
    ],
    fuentes: [wwf('im0701', 'Terai-Duar savanna and grasslands'), RESOLVE],
  },

  // IN/PK · ECO_ID 312 · bioma 9 · confianza media
  rann_kutch: {
    id: 'rann_kutch',
    nombre: 'Marisma salina estacional del Rann de Kutch',
    emoji: '🫏',
    color: '#C2B48A',
    resumen: 'El Rann de Kutch, en Gujarat (India) y el desierto de Sind (Pakistán), sobre el trópico de Cáncer: 10.800 millas cuadradas, unos 28.000 km², relativamente estable e intacto. Fue mar Arábigo hasta que un levantamiento lo cortó, y el limo lo volvió una inmensa llanura de barro salino. En el monzón, de julio a septiembre, se inunda con unos 0,5 m de agua; el verano promedia 44 °C con picos de 50, y en invierno se acerca a la helada. Se extrae sal a escala comercial. Tres áreas protegidas cubren más de tres cuartos.',
    vegetacion: 'Pastos y matorral espinoso seco: Apluda aristata, Cenchrus, Pennisetum, Cymbopogon, Eragrostis y Elionurus. Hay pocos árboles grandes, casi todos en los bet, islotes de arena sin sal que quedan 2 a 3 m sobre la crecida, y ahí se expande el Prosopis juliflora, que no es de acá. En el Rann chico, matorral de Salvadora y de Euphorbia.',
    fauna: 'Unos 50 mamíferos; el único endémico estricto es el asno salvaje asiático (Equus hemionus khur), amenazado. También la chinkara (Gazella bennettii), el nilgó (Boselaphus tragocamelus), el lobo (Canis lupus), el antílope negro (Antilope cervicapra), la hiena rayada (Hyaena hyaena) y el caracal (Caracal caracal). Más de 200 aves: el sisón bengalí chico (Sypheotides indicus), la hubara (Chlamydotis macqueenii), la grulla damisela (Grus virgo) y las dos especies de flamenco.',
    suelos: 'Barro salino. La ficha de WWF dice que el limo formó una inmensa llanura de barro salino, que se inunda unos meses y después se seca con una de las evaporaciones más altas de la región, dejando sal en la superficie. Los únicos lugares sin sal son los bet, de arena, apenas por encima del agua. No es suelo de cultivo; los usos que nombra la ficha son la sal, el pastoreo y el carbón. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador y hereda el del bioma.',
    saberes: [],
    especies: [
      'Salvadora persica',
      'Apluda aristata',
      'Equus hemionus',
      'Antilope cervicapra',
      'Phoeniconaias minor',
    ],
    fuentes: [wwf('im0901', 'Rann of Kutch seasonal salt marsh'), RESOLVE],
  },

  // IN/NP/PK/BT · ECO_ID 302 · bioma 3 · confianza media
  himalaya_pinar_subtropical: {
    id: 'himalaya_pinar_subtropical',
    nombre: 'Pinares subtropicales del Himalaya',
    emoji: '🌲',
    color: '#5E7344',
    resumen: 'Una franja larga y cortada desde Pakistán, por Jammu y Cachemira, Himachal Pradesh y Uttarakhand, hasta Nepal y Bután, partida por el valle del Kali Gandaki: 29.400 millas cuadradas, unos 76.100 km², vulnerable. En el centro y el este de Nepal ocupa las laderas al sur entre 1.000 y 2.000 m. La lluvia viene del monzón del suroeste y baja hacia el oeste. Más de la mitad del hábitat está desmontado o degradado: sobrepastoreo, leña y forraje, cultivo itinerante, canteras y erosión. Veintiséis áreas protegidas suman 3.112 km², un 4 %.',
    vegetacion: 'Domina el pino chir (Pinus roxburghii). Con fuego frecuente, el pinar casi no tiene sotobosque: en las laderas quemadas crecen pastos como Arundinella setosa, el cogón (Imperata cylindrica), Themeda anathera y Cymbopogon distans, con arbustos de Berberis y Rubus. Asociados dispersos: el sal (Shorea robusta), Anogeissus latifolia y Cordia vestita. La ficha registra que el pino chir avanza sobre robledales degradados.',
    fauna: 'Unos 120 mamíferos, pocos herbívoros y por eso pocos carnívoros: el goral (Naemorhedus goral), el muntjac (Muntiacus muntjak) y la marta de cuello amarillo (Martes flavigula). 480 aves, once compartidas con las ecorregiones vecinas y ninguna endémica estricta, entre ellas la perdiz arbórea de Mandelli (Arborophila mandellii), el faisán cheer (Catreus wallichii) y el tragopán occidental (Tragopan melanocephalus).',
    suelos: 'Montaña joven, del choque de la placa del Decán con Eurasia hace unos 50 millones de años; la ficha de WWF no da información de suelos. Lo que pesa acá es el fuego y la pendiente: el pinar quemado queda sin sotobosque, y con pastoreo y leña la ladera se erosiona. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador de aptitud y hereda el del bioma.',
    saberes: [],
    especies: [
      'Pinus roxburghii',
      'Shorea robusta',
      'Anogeissus latifolia',
      'Imperata cylindrica',
      'Berberis spp.',
    ],
    fuentes: [wwf('im0301', 'Himalayan subtropical pine forests'), RESOLVE],
  },

  // IN/MM · ECO_ID 304 · bioma 3 · confianza baja
  pinar_noreste_india_myanmar: {
    id: 'pinar_noreste_india_myanmar',
    nombre: 'Pinares del noreste de la India y Myanmar',
    emoji: '🌲',
    color: '#4F6B47',
    resumen: 'Los pinares de altura sobre el arco birmano, que corre de norte a sur por las sierras de Patkai, Lushai, Naga, Manipur y Chin, con el borde suroeste en el Arakan Yoma: 3.700 millas cuadradas, unos 9.600 km², en estado crítico. Va de 1.500 a 2.500 m; la ficha de WWF no da lluvias. La amenaza principal es el cultivo itinerante, que desnuda las laderas, sube la erosión y llena de sedimento los ríos. Hay una sola área protegida que la toca, Fakim, de 4 km².',
    vegetacion: 'Abajo domina el pino de Merkus (Pinus merkusii), a veces con dipterocarpáceas; más arriba, el pino de Khasi (Pinus kesiya) y el pino azul (Pinus wallichiana), con Tsuga, Picea, arces y robles. En el sotobosque, rododendros, Ilex, Prunus y bambúes de altura.',
    fauna: 'El sambar (Rusa unicolor), el muntjac (Muntiacus muntjak), el jabalí (Sus scrofa), el oso negro asiático (Ursus thibetanus) y el serow (Capricornis sumatraensis). La ficha dice que no hay mamíferos endémicos; casi endémicas son dos charlatanas, Garrulax virgatus y Garrulax austeni.',
    suelos: 'La ficha de WWF da de geología una línea, pizarras negras y suelos de tipo gley, y nada más sobre suelos. Con laderas de 1.500 a 2.500 m abiertas por cultivo itinerante, el riesgo que nombra es la erosión y el sedimento en los ríos: el manejo de la ladera va antes que cualquier otra cosa. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador de aptitud y hereda el del bioma.',
    saberes: [],
    especies: [
      'Pinus kesiya',
      'Pinus merkusii',
      'Pinus wallichiana',
      'Tsuga spp.',
      'Rhododendron spp.',
    ],
    fuentes: [wwf('im0303', 'Northeast India-Myanmar pine forests'), RESOLVE],
  },

  // NP/BT/IN · ECO_ID 306 · bioma 4 · confianza media
  himalaya_este_latifoliado: {
    id: 'himalaya_este_latifoliado',
    nombre: 'Bosques latifoliados del Himalaya oriental',
    emoji: '🐼',
    color: '#3F6A49',
    resumen: 'Una banda de bosque templado de hoja ancha desde la garganta del Kali Gandaki, en el centro de Nepal, por Bután hasta Arunachal Pradesh y Nagaland, en la India, más o menos entre 2.000 y 3.000 m: 32.100 millas cuadradas, unos 83.100 km², relativamente estable e intacta. El monzón trae unos 2.000 mm de mayo a septiembre, más al este que al oeste. La amenaza principal es el desmonte para agricultura, plantaciones y asentamientos, con pastoreo y corte de leña y follaje. Quince áreas protegidas suman unos 5.800 km², el 7 %.',
    vegetacion: 'Robledal de Quercus lamellosa con Lithocarpus pachyphyllus, el rododendro arbóreo (Rhododendron arboreum) y Magnolia doltsopa. En el bosque caducifolio, Acer campbellii, el nogal (Juglans regia), el aliso de Nepal (Alnus nepalensis) y el abedul del Himalaya (Betula utilis). En los bosques húmedos del este de Nepal, Magnolia campbellii, Osmanthus suavis y el avellano Corylus ferox.',
    fauna: 'Endémicos: la ardilla voladora de Namdapha (Biswamoyopterus biswasi), estricta, el langur dorado (Trachypithecus geei), la ardilla voladora Petaurista magnificus y la rata Niviventer brahma; y el ave Spelaeornis caudatus. Amenazados: tigre (Panthera tigris), panda rojo (Ailurus fulgens), takín (Budorcas taxicolor) y serow (Capricornis sumatraensis); en aves, el cálao de Nepal (Aceros nipalensis), la garza ventriblanca (Ardea insignis) y el tragopán de Blyth (Tragopan blythii).',
    suelos: 'La ficha de WWF no tiene información de suelos; de la geología dice que los Siwaliks, la sierra exterior, son depósitos aluviales bajados del norte. Con 2.000 mm concentrados en cinco meses y laderas entre 2.000 y 3.000 m, lo que decide es la pendiente y la cobertura. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador de aptitud y hereda el del bioma.',
    saberes: [],
    especies: [
      'Quercus lamellosa',
      'Rhododendron arboreum',
      'Magnolia campbellii',
      'Acer campbellii',
      'Alnus nepalensis',
    ],
    fuentes: [wwf('im0401', 'Eastern Himalayan broadleaf forests'), RESOLVE],
  },

  // CN/VN · ECO_ID 268 · bioma 1 · confianza baja
  sur_china_vietnam_subtropical: {
    id: 'sur_china_vietnam_subtropical',
    nombre: 'Bosques siempreverdes subtropicales del sur de China y Vietnam',
    emoji: '🐒',
    color: '#336B4C',
    resumen: 'El norte de Vietnam al noreste del río Rojo y el sureste de China: 86.600 millas cuadradas, unos 224.300 km², en estado crítico. La ficha de WWF analiza sólo la parte vietnamita. Llueven unos 1.800 mm en la cuenca del río Rojo y hasta 2.850 cerca de la frontera china, con inviernos frescos y veranos cálidos y húmedos. El relieve es moderado; el pico más alto del lado vietnamita, el Tsi Con Ling, tiene 2.531 m. Queda muy poco hábitat natural, por desmonte histórico, cultivo itinerante y tala, y la caza para el comercio de fauna pesa mucho. Del lado vietnamita, 16 áreas protegidas suman 1.450 km².',
    vegetacion: 'Selva baja sobre caliza de 15 a 20 m de alto, que llega a 30 o 35 m en los mejores sitios, dominada por lauráceas, fagáceas y meliáceas. La ficha de WWF no nombra especies, y por eso las de abajo van por género.',
    fauna: 'Casi endémicos: el langur de François (Trachypithecus francoisi), el rinopiteco de Tonkín (Rhinopithecus avunculus), una de las especies de primate más amenazadas, la civeta nutria de Lowe (Cynogale lowei) y la ardilla Dremomys gularis.',
    suelos: 'Paisaje kárstico extenso, de calizas levantadas y meteorizadas, con relieve empinado; la ficha de WWF no tiene información de suelos. En karst el suelo suele quedar en bolsones entre la roca y el agua se va por abajo: en un predio hay que buscar dónde se acumula tierra y no contar con agua de superficie. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador de aptitud y hereda el del bioma.',
    saberes: [],
    especies: [
      'Castanopsis spp.',
      'Lithocarpus spp.',
      'Cinnamomum spp.',
      'Trachypithecus francoisi',
      'Rhinopithecus avunculus',
    ],
    fuentes: [wwf('im0149', 'South China-Vietnam subtropical evergreen forests'), RESOLVE],
  },

  // ID/MY/BN · ECO_ID 281 · bioma 1 · confianza media
  sundaland_kerangas: {
    id: 'sundaland_kerangas',
    nombre: 'Bosques de brezal de Sundaland (kerangas)',
    emoji: '🫙',
    color: '#5C7A4E',
    resumen: 'El kerangas, el bosque de arena blanca de Borneo, repartido en playas levantadas, mesetas de arenisca y filos, más las islas Belitung y Bangka: 29.600 millas cuadradas, unos 76.700 km², vulnerable. Clima tropical húmedo. Más de la mitad está desmontado; la tala y el fuego lo vuelven sabana abierta, el padang. El incendio de 1982-1983 quemó 33.000 km², casi todo en Kalimantan Oriental, y el fuego volvió en 1997-1998. Siete áreas protegidas suman 4.440 km², el 6 %.',
    vegetacion: 'Dipterocarpáceas propias del sitio —Shorea albida, S. pachyphylla, S. scabrida, Hopea— con Gonystylus y coníferas de Agathis, Podocarpus y Dacrydium elatum. La casuarina Casuarina nobilis fija nitrógeno. Abundan las carnívoras, porque el suelo no da nutrientes: la planta jarro Nepenthes bicalcarata, rocíos de sol (Drosera) y utricularias; y las plantas hormiguero Myrmecodia e Hydnophytum.',
    fauna: 'El orangután de Borneo (Pongo pygmaeus) lo usa menos que otros bosques. Endémicos o casi: el langur de Hose (Presbytis hosei) y el anteojitos pigmeo (Oculocincta squamifrons). No hay tortugas, y ranas, lagartijas y serpientes son menos que en el resto de Borneo.',
    suelos: 'Arena blanca. La ficha de WWF da suelos bien drenados y ácidos, con pH menor a 4, poca arcilla y pobres en nutrientes, que vienen de playas viejas de arenisca erosionadas. Arriba suele haber una capa de turba o humus, y es lo único que sostiene el bosque: cuando se saca la vegetación se pierde y el suelo se degrada muy rápido a arena lavada. Por eso se aprende de este bosque más que de ningún otro que no hay que desmontarlo. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador numérico y hereda el del bioma, aunque la fuente dice que es de lo menos apto del bioma.',
    saberes: [],
    especies: [
      'Shorea albida',
      'Casuarina nobilis',
      'Dacrydium elatum',
      'Nepenthes bicalcarata',
      'Agathis spp.',
    ],
    fuentes: [wwf('im0161', 'Sundaland heath forests'), RESOLVE],
  },

  // MY · ECO_ID 313 · bioma 10 · confianza media
  kinabalu_alpino: {
    id: 'kinabalu_alpino',
    nombre: 'Praderas alpinas y montanas del Kinabalu',
    emoji: '🗻',
    color: '#6F7E6A',
    resumen: 'El monte Kinabalu, la sierra Crocker y las tierras altas de alrededor, en Sabah (Malasia, Borneo): 1.700 millas cuadradas, unos 4.400 km², relativamente estable e intacto. El Kinabalu, de 13.455 pies, unos 4.100 m, es el pico más alto entre el Himalaya y Nueva Guinea; clima tropical húmedo. Un tercio está desmontado o degradado, casi todo para agricultura, y fuera del parque las laderas se abren sobre todo para hortalizas. Dos parques, Kinabalu (590 km²) y Crocker Range (850 km²), suman 1.440 km², el 33 %.',
    vegetacion: 'Unas 4.500 especies, más de 750 orquídeas. En lo montano, de 1.000 a unos 2.600 m, Podocarpus, Agathis, Phyllocladus, Shorea monticola y Rafflesia tengku-adlinii; en la banda ultrabásica, Dacrydium gibbsiae, de hasta 10 m. Plantas jarro: la más común es Nepenthes lowii, y hay endémicas como N. rajah, N. villosa, N. edwardsiana y N. burbidgeae. Arriba de 3.200 m, Leptospermum recurvum, Coprosma hookeri, Rhododendron buxifolium y Ranunculus lowii.',
    fauna: '114 mamíferos, cuatro endémicos, como la musaraña Suncus ater, el tejón turón Melogale everetti y la rata del Kinabalu (Rattus baluensis); también la comadreja de patas desnudas (Mustela nudipes), la nutria de uñas cortas (Aonyx cinereus), el tarsero (Cephalopachus bancanus) y el binturong (Arctictis binturong). Más de 180 aves; el endémico es el arañero Arachnothera everetti, y casi endémicos el águila culebrera del Kinabalu (Spilornis kinabaluensis) y el trogón de Whitehead (Harpactes whiteheadi).',
    suelos: 'Tres pisos de roca. El Kinabalu es un plutón de adamelita, un granito, levantado hace unos 15 millones de años; la sierra Crocker son restos de sedimentos marinos. Entre 2.600 y 3.200 m hay una banda de rocas ultrabásicas que da otra vegetación, y arriba de 3.200 m, dice la ficha de WWF, el suelo desaparece pronto y queda el granito. Sobre ultrabásicas, el níquel y el magnesio limitan lo que crece. Lo cultivable son las laderas bajas, donde ya se hacen hortalizas. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador y hereda el del bioma.',
    saberes: [],
    especies: [
      'Dacrydium gibbsiae',
      'Leptospermum recurvum',
      'Nepenthes rajah',
      'Rhododendron buxifolium',
      'Phyllocladus spp.',
    ],
    fuentes: [wwf('im1001', 'Kinabalu montane alpine meadows'), RESOLVE],
  },

  // IN/PK · ECO_ID 314 · bioma 13 · confianza media
  aravalli_matorral_espinoso: {
    id: 'aravalli_matorral_espinoso',
    nombre: 'Matorral espinoso del oeste del Aravalli',
    emoji: '🌾',
    color: '#B09A5C',
    resumen: 'A ambos lados de la frontera entre la India y Pakistán: Gujarat, Rajasthan, Haryana, Punjab y la parte baja de Jammu y Cachemira, del lado indio. WWF la llamaba matorral espinoso del noroeste: 188.500 millas cuadradas, unos 488.200 km², en estado crítico. Llueven menos de 750 mm al año, el calor pasa los 45 °C y el invierno baja de cero. Más del 90 % del hábitat natural está convertido. Pesan el pastoreo intensivo, la leña, las quemas para pastura y las canteras de mármol del Aravalli. Sesenta áreas protegidas suman unos 11.000 km², poco más del 2 %.',
    vegetacion: 'Matorral espinoso bajo y abierto: dominan la goma arábiga (Senegalia senegal) y Vachellia leucophloea, con el khejri (Prosopis cineraria), Capparis zeylanica, Salvadora y matorral de Euphorbia en lo más seco. También el azufaifo silvestre (Ziziphus nummularia), Anogeissus pendula y Tamarix cerca de la costa. En los tramos rocosos de suelo pobre crece una comunidad de Cassia y palash (Butea monosperma).',
    fauna: 'Unos noventa mamíferos: el leopardo (Panthera pardus), el caracal (Caracal caracal), la chinkara (Gazella bennettii), el antílope de cuatro cuernos (Tetracerus quadricornis) y el antílope negro (Antilope cervicapra). Endémicos estrictos: los murciélagos Triaenops persicus y Rhinopoma muscatellum. Más de 400 aves, con la prinia de Burnes (Prinia burnesii), endémica, y la avutarda india (Ardeotis nigriceps) y el sisón bengalí chico (Sypheotides indicus), amenazados.',
    suelos: 'Tierras bajas aluviales y planas que suben a cerros bajos. La ficha de WWF da dos datos de suelo: hay manchones muy salinos que suelen quedar pelados, y los tramos rocosos tienen suelo pobre. Con menos de 750 mm y calor extremo, el agua y la sal son las dos cosas a medir en un predio antes de decidir qué sembrar. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador de aptitud y hereda el del bioma.',
    saberes: [],
    especies: [
      'Senegalia senegal',
      'Prosopis cineraria',
      'Vachellia leucophloea',
      'Ziziphus nummularia',
      'Salvadora persica',
    ],
    fuentes: [wwf('im1303', 'Northwestern thorn scrub forests'), RESOLVE],
  },

  // IN · ECO_ID 316 · bioma 13 (así lo clasifica RESOLVE) · confianza media
  manglares_godavari_krishna: {
    id: 'manglares_godavari_krishna',
    nombre: 'Manglares del Godavari y el Krishna',
    emoji: '🦩',
    color: '#3A6670',
    resumen: 'Parches angostos y dispersos sobre la costa este de la India, con los bloques grandes en los estuarios del Godavari y el Krishna: 2.700 millas cuadradas, unos 7.000 km², en estado crítico, al que WWF lo subió desde en peligro por las amenazas que siguen. Se desmonta para camaroneras y agricultura, el agua dulce se desvía para riego y la escorrentía agrícola contamina; también pesan las plantaciones, la ciudad y los puertos. Tres áreas protegidas, casi todas degradadas, suman 930 km², un 14 %.',
    vegetacion: 'Mangle negro (Avicennia marina y A. officinalis), Rhizophora, Bruguiera, Ceriops, Aegiceras corniculatum, Lumnitzera racemosa, Excoecaria agallocha, Sonneratia apetala y Xylocarpus mekongensis, con Derris trifoliata, Dalbergia spinosa y el acanto de mar (Acanthus ilicifolius). En el salitral, Suaeda, Salicornia brachiata, Arthrocnemum indicum y la verdolaga de playa (Sesuvium portulacastrum).',
    fauna: 'Cocodrilos y varanos; aves acuáticas como el pelícano oriental (Pelecanus philippensis), espátulas, flamencos y la cigüeña pintada (Mycteria leucocephala); y el sisón bengalí chico (Sypheotides indicus) en los bordes. Abajo, cangrejos violinistas, ermitaños y saltarines del barro.',
    suelos: 'La ficha de WWF no tiene información de clima ni de suelos. Es planicie intermareal de estuario: barro salino que la marea inunda y drena, con salitrales de Salicornia y Suaeda hacia tierra. Lo que la ficha registra es que desmontarlo para camaroneras o cultivo, o quitarle el agua dulce, lo destruye. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador de aptitud y hereda el del bioma.',
    saberes: [],
    especies: [
      'Avicennia marina',
      'Sonneratia apetala',
      'Excoecaria agallocha',
      'Xylocarpus mekongensis',
      'Aegiceras corniculatum',
    ],
    fuentes: [wwf('im1401', 'Godavari-Krishna mangroves'), RESOLVE],
  },

  // PK · ECO_ID 317 · bioma 13 · confianza baja
  desierto_valle_indo: {
    id: 'desierto_valle_indo',
    nombre: 'Desierto del valle del Indo',
    emoji: '🐏',
    color: '#C4A86E',
    resumen: 'El valle del Indo en Pakistán, entre el pie de la sierra de Sulaimán al oeste y el río Chenab al este: 7.500 millas cuadradas, unos 19.400 km², vulnerable. Calor de más de 45 °C en verano y casi helada en invierno. La ficha de WWF da para lluvia 640 a 760 mm al año, un número que no cuadra con un desierto ni con su propia descripción del clima, así que esta ficha no lo usa. Según WWF el clima no sirve para asentarse, cultivar ni pastorear, y por eso las amenazas directas pesan menos. Una sola área protegida, Thal, de 13.290 km², casi el 70 %.',
    vegetacion: 'Matorral espinoso de desierto con manchones aislados de Prosopis, el jal (Salvadora oleoides) y Capparis. En los matorrales espinosos más altos, acacias, tamariscos, el siris (Albizia lebbeck) y la morera blanca (Morus alba).',
    fauna: '32 mamíferos y 190 aves, ningún endémico. Especies foco: el lobo (Canis lupus), la hiena rayada (Hyaena hyaena), el caracal (Caracal caracal), el leopardo (Panthera pardus) y el urial del Punjab (Ovis vignei punjabiensis).',
    suelos: 'La ficha de WWF no tiene información de suelos ni de geología, y su dato de lluvia no es confiable. Lo que se sabe de cierto por la fuente es el calor extremo y que es desierto de matorral espinoso; sin datos de agua y de suelo, esta ficha no se anima a más. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que no propone modificador de aptitud y hereda el del bioma.',
    saberes: [],
    especies: [
      'Salvadora oleoides',
      'Prosopis cineraria',
      'Capparis decidua',
      'Albizia lebbeck',
      'Tamarix aphylla',
    ],
    fuentes: [wwf('im1302', 'Indus Valley desert'), RESOLVE],
  },

  // IN/PK · ECO_ID 318 · bioma 13 · confianza media
  desierto_thar: {
    id: 'desierto_thar',
    nombre: 'Desierto de Thar',
    emoji: '🐪',
    color: '#CDB078',
    resumen: 'El desierto al oeste de la sierra Aravalli: Gujarat, Rajasthan y Punjab del lado indio, Punjab y Sind del lado pakistaní: 92.200 millas cuadradas, unos 238.800 km², vulnerable. Toda la lluvia cae con el monzón del suroeste, de julio a septiembre: 100 a 500 mm. Va de casi helada en invierno a más de 50 °C en verano. El pastoreo intensivo de ovejas y cabras baja la fertilidad del suelo y cambia pastos perennes por anuales que no se comen; el canal Indira Gandhi trajo riego a lo que era desierto no cultivable. Once áreas protegidas suman casi 44.000 km², un 18 %.',
    vegetacion: 'Pastos: Eragrostis, Aristida adscensionis, Cenchrus biflorus, Cymbopogon, Lasiurus scindicus, Aeluropus lagopoides, Panicum y Sporobolus. Árboles y arbustos de matorral: la acacia arábiga (Vachellia nilotica), el khejri (Prosopis cineraria), Prosopis juliflora, el tamarisco (Tamarix aphylla), el azufaifo (Ziziphus mauritiana), el ker (Capparis decidua), el phog (Calligonum polygonoides), Calotropis, Aerva, Crotalaria y Haloxylon salicornicum.',
    fauna: '41 mamíferos, ningún endémico: el antílope negro (Antilope cervicapra), la chinkara (Gazella bennettii), el caracal (Caracal caracal) y el zorro bengalí (Vulpes bengalensis). 141 aves, con la avutarda india (Ardeotis nigriceps), amenazada. Por el desierto pasa una ruta migratoria de grullas (Grus grus, Grus virgo) y flamencos.',
    suelos: 'La ficha de WWF dice que sólo un 10 % son médanos; el 90 % restante son formas rocosas, fondos compactados de lagos salados y áreas entre médanos y de médanos fijos. Con 100 a 500 mm en tres meses, todo depende del agua; la fuente marca dos cosas para el manejo: el sobrepastoreo ya bajó la fertilidad, y el riego por canal está cambiando el paisaje. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador de aptitud y hereda el del bioma.',
    saberes: [],
    especies: [
      'Prosopis cineraria',
      'Capparis decidua',
      'Calligonum polygonoides',
      'Lasiurus scindicus',
      'Ziziphus mauritiana',
    ],
    fuentes: [wwf('im1304', 'Thar desert'), RESOLVE],
  },

  // ID/MY/BN · ECO_ID 322 · bioma 14 · confianza baja
  manglares_plataforma_sonda: {
    id: 'manglares_plataforma_sonda',
    nombre: 'Manglares de la plataforma de la Sonda',
    emoji: '🐒',
    color: '#356770',
    resumen: 'Los manglares de las costas de Borneo y Sumatra, en Indonesia, Malasia y Brunéi: One Earth da 3.753 miles de hectáreas, unos 37.500 km². Costa de ciclones frecuentes, oleaje fuerte y mareas muy amplias, sobre el Cinturón de Fuego, con sismos, volcanes y a veces tsunamis. Queda más o menos la mitad del manglar, casi todo degradado: tala para leña, carbón y madera, camaroneras y conversión agrícola. No se encontró ficha de WWF para esta ecorregión; la fuente es One Earth.',
    vegetacion: 'Cinco asociaciones, dominadas por Avicennia, Rhizophora, Sonneratia, Bruguiera o la palma nipa, con unas 28 especies en total: Avicennia marina, Rhizophora mucronata, Sonneratia alba, Bruguiera gymnorrhiza, Ceriops tagal y Nypa fruticans.',
    fauna: 'El mono narigudo (Nasalis larvatus), en Borneo pero no en Sumatra; también el gato leopardo (Prionailurus bengalensis), el gato cabeza plana (Prionailurus planiceps), la nutria lisa (Lutrogale perspicillata) y el milano brahmán (Haliastur indus). One Earth no menciona endémicos.',
    suelos: 'One Earth da el reparto por tipo de barro: hacia el mar, sedimento donde crecen Avicennia y Sonneratia; más adentro, barro blando y profundo con Rhizophora y Bruguiera; y más adentro todavía, suelo más firme con más agua dulce, donde domina la nipa. Es planicie intermareal: lo que mata el manglar es drenarlo, rellenarlo o cortarle la marea. El reparto de clases de suelo adentro del polígono no se relevó —ni HWSD v2 ni SoilGrids—, así que esta ficha no propone modificador de aptitud y hereda el del bioma.',
    saberes: [],
    especies: [
      'Rhizophora mucronata',
      'Avicennia marina',
      'Sonneratia alba',
      'Bruguiera gymnorrhiza',
      'Nypa fruticans',
    ],
    fuentes: [ONE_EARTH_322, RESOLVE],
  },
};

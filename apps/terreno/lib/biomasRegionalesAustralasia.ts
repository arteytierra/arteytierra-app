/**
 * Fichas regionales de Australasia y Oceanía: 10 fichas para 10 ECO_ID.
 *
 * El alcance y el porqué del recorte están en `ecorregionesAustralasia.ts`. Acá
 * va lo que hay que saber para tocar los números.
 *
 * ## Esta ficha confirma el modificador del bioma en vez de corregirlo
 *
 * Las 32 fichas húmedas de Indomalaya existen para corregir un número. Esta existe para
 * **confirmarlo**, y eso es un resultado, no un lote fallido: el bioma global de
 * desierto le pone `pasturas −15` al Pilbara con la razón «la carga que aguanta
 * es baja y el error se paga con desertificación», y el relevamiento oficial de
 * la región dice exactamente eso con números.
 *
 * Lo que cambia es la razón, y la diferencia importa porque la razón viaja hasta
 * la pantalla. La del bioma describe un desierto sin ganado. Acá hay 44
 * estaciones ganaderas sobre 105.240 km² —el 58 % de la superficie relevada— y
 * el mecanismo del castigo es otro: un mosaico, no un promedio.
 *
 * Van Vreeswyk, Payne, Leighton y Hennig (2004), sobre 12.445 evaluaciones de
 * traverse en 181.723 km²:
 *
 * | | |
 * |---|---|
 * | vegetación en estado bueno o muy bueno | 77 % |
 * | regular | 11 % |
 * | pobre o muy pobre | 12 % |
 * | promedio de los rangelands de WA ya relevados | 39 / 34 / 27 |
 *
 * El Pilbara está en mejor estado que cualquier otra región relevada de
 * Australia Occidental, y el informe explica por qué sin dejar lugar a dudas:
 * «The relatively low overall impact of pastoralism is due to the large areas of
 * vegetation of moderate to very low pastoral value, i.e. the spinifex hummock
 * grasslands». El 52 % de la superficie son superficies erosionales —sierras,
 * pedimentos, planicies pedregosas— y un 18 % más son arenales con espinifex:
 * nada de eso se come. El forraje está en las planicies aluviales (4 %) y las
 * llanuras de inundación (7,5 %), o sea en un octavo de la superficie, y es
 * justo ahí donde el informe mide el daño: las praderas de tussock y los
 * matorrales de quenopodiáceas son las formaciones «most extensively and
 * substantially altered», sobre suelos duplex sin manto pedregoso que son
 * «highly susceptible to erosion».
 *
 * Por eso la lectura correcta del 77 % no es «el sistema aguanta». Es «la mayor
 * parte no se pastorea». Leerlo al revés era lo que proponía la entrega de GPT
 * —que pedía bajar el castigo a 0— y es el error más costoso que podía cometerse
 * acá: `componerAptitud` hace que el delta regional **reemplace** al global, así
 * que un 0 no suma, borra.
 *
 * ## Por qué esto no es un caso de gradiente
 *
 * La regla del encargo dice que cuando media ecorregión es apta y la otra mitad
 * no, un delta único miente en una de las dos mitades y el arreglo es de texto.
 * Acá hay mosaico pero **las dos mitades empujan para el mismo lado**, por
 * motivos distintos: el espinifex de los cerros no alimenta, y la planicie
 * aluvial que sí alimenta es la que se erosiona. No hay ninguna fracción del
 * Pilbara donde el `−15` sobre pasturas sea optimista de más.
 *
 * ## Lo que no se usó, con ruta nombrada
 *
 * La carga animal por sistema de tierras y tipo de pastura —en hectáreas por
 * unidad vacuna— está publicada en el informe complementario del mismo
 * relevamiento: Van Vreeswyk, Payne y Leighton (2004), «Pastoral resources and
 * their management in the Pilbara region of Western Australia», Miscellaneous
 * Publication 21/2004, 162 páginas. La página del repositorio abre
 * (library.dpird.wa.gov.au/misc_pbns/15/) y **el PDF pesa 108,3 MB**, así que no
 * se bajó: ningún número de esta ficha sale de ahí y ninguno se le atribuye. Es
 * la ruta para el día en que haga falta una carga en kilos y no un modificador.
 *
 * ## Lo demás
 *
 * `saberes` va vacío, como en todo el catálogo regional generado: sin geometría
 * con procedencia, licencia y acuerdo, `lib/saberes.ts` no activa nada. El
 * estudio de ecología del fuego nombra a dieciséis pueblos cuyos territorios
 * cubren el Pilbara y documenta que el corrimiento del manejo tradicional del
 * fuego engrosó el mosaico de edades de quema; eso está en el texto como lo dice
 * la fuente, y no como una práctica atribuida a nadie desde un mapa.
 *
 * `cultivos` queda sin declarar a propósito, no vacío por olvido: el catálogo de
 * `lib/especies.ts` no tiene ni una especie que el Pilbara produzca, y la
 * producción de la región es carne sobre pastura nativa. Sin el campo, la ficha
 * cae al catálogo por clase Köppen, que es más grueso pero no miente con una
 * lista inventada.
 *
 * ## Y la del Murchison, del 06/11/2026, confirma tres y por motivos nuevos
 *
 * El ECO_ID 216 son 46,38 millones de hectáreas: diez veces el Pilbara y todo
 * el interior árido de Australia Occidental. El relevamiento oficial que lo
 * describe —Technical Bulletin 84, Curry, Payne, Leighton, Hennig y Blood sobre
 * la campaña de 1985 a 1988— cubre 88.360 km², o sea **un quinto del polígono**,
 * y eso hay que decirlo porque el polígono no tiene un solo relevamiento sino
 * tres, de los diez del mismo programa estatal, y el del Murchison es el extremo
 * degradado:
 *
 * | relevamiento | km² | bueno / regular / pobre |
 * |---|---|---|
 * | **Murchison (1985)** | 88.360 | **21 / 37 / 42** |
 * | Sandstone–Yalgoo–Paynes Find (1992) | 94.710 | 45 / 32 / 23 |
 * | Goldfields del noreste (1988) | 100.570 | 39 / 32 / 29 |
 * | los diez relevamientos juntos | 843.576 | 46 / 30 / 24 |
 *
 * El Murchison es **el peor de los diez** en la clase pobre y el peor en la
 * clase buena, y los porcentajes son de evaluaciones de traverse, tomadas cada
 * kilómetro, no de superficie: el boletín usa superficie y da 42 / 37 / 21, la
 * auditoría nacional usa evaluaciones y da los mismos tres números. Que
 * coincidan es suerte de redondeo, no identidad, y por eso el texto dice cuál es
 * cuál.
 *
 * ## Tres correcciones de polígono, y dos de ellas al encargo que yo escribí
 *
 * **1. El bajo Murchison no es esta ecorregión.** El encargo invitaba a usar el
 * relevamiento de la cuenca baja si aparecía, y la entrega lo encontró —2002 a
 * 2003, unos 13.000 km², 78 % bueno contra el 21 % de acá— y lo presentó con su
 * alcance declarado. Seis puntos medidos contra RESOLVE dentro de esa área
 * —Kalbarri, los acantilados de Zuytdorp, dos puntos interiores, el sur de Shark
 * Bay y el norte de Geraldton— dan **ECO_ID 205, Southwest Australia savanna,
 * bioma 12**. No es un subárea del 216 ni un segundo muestreo del mismo sistema:
 * es otra ecorregión en otro bioma, mediterránea y de arenales con brezal. El
 * contraste 21 contra 78 no mide una recuperación ni un cambio de escala: mide
 * dos lugares distintos. **Ninguna cifra de ese informe entra acá.**
 *
 * **2. El propio relevamiento del Murchison se sale del polígono por el
 * suroeste.** Yalgoo y Mullewa, que están dentro del área relevada, dan 205. El
 * boletín ya lo avisaba sin saberlo: describe el clima como árido «with the
 * exception of the moister far south-western corner». Ese rincón es el que cae
 * afuera.
 *
 * **3. One Earth se equivoca de clima en su propia página.** Dice que la
 * ecorregión «remains one of the largest landscapes of relatively intact
 * temperate Mediterranean-climate woodland left in the world», sobre un matorral
 * árido de 190 a 240 mm. Es la segunda errata que esta fase le encuentra a One
 * Earth en Australasia, después del snappy gum presentado como acacia en la
 * página del Pilbara. Las determinaciones y el clima salen del relevamiento.
 *
 * ## Lo que decide el modificador de pasturas, y no es lo del Pilbara
 *
 * En el Pilbara el mecanismo es que **la mayor parte no se puede pastorear**: el
 * forraje vive en un octavo de la superficie. Acá no: los 74 sistemas de tierras
 * tienen capacidad asignada, incluso los cerros. Lo que pasa es otra cosa, y es
 * la escalera de capacidades que el boletín publica sistema por sistema, en
 * hectáreas por equivalente oveja seca (ha/dse) para condición buena, estimada
 * sobre el verano de noviembre a abril y suponiendo un invierno efectivo previo.
 * Contados los 66 sistemas cuyo encabezado se puede leer, que son el 90 % del
 * área relevada:
 *
 * | capacidad | superficie | sistemas |
 * |---|---|---|
 * | 5 ha/dse | **0,09 %** | 1 |
 * | 7 ha/dse | 8,9 % | 14 |
 * | 12 ha/dse | 39,1 % | 20 |
 * | 20 ha/dse | 39,8 % | 22 |
 * | 30 ha/dse | 2,0 % | 8 |
 *
 * Es un reparto, no un promedio, y el reparto es la información: **la mejor
 * tierra del relevamiento entero son 76 km²**. El sistema Merbla, el único con
 * «Pastoral potential: very high», son planicies aluviales con gilgai bajo
 * cerros de gabro «found very locally in far south-east», y el boletín mismo
 * aclara que su extensión restringida obliga a un control estricto del pastoreo.
 * El 79 % de la superficie está en 12 o 20 ha/dse, que para una oveja seca es
 * mucho, y encima esas cifras son para condición buena, que es el 21 % del área.
 *
 * Y hay un dato medido que cambia la aritmética de cualquiera que planifique
 * carga acá: el censo aéreo de canguros, cabras y otros animales grandes hecho
 * durante el relevamiento indica que **la presión de pastoreo del ganado
 * doméstico era menos del 50 % de la presión total**. Bajar el rodeo a la mitad
 * no baja la presión a la mitad.
 *
 * ## El agua, que es donde la ficha se separa del bioma
 *
 * El bioma de desierto castiga la huerta en −25 con la razón «sin agua traída de
 * otro lado no hay huerta; el sistema histórico acá es el oasis». Agua hay: el
 * boletín describe acuíferos somero extensos debajo del hardpan, que son el agua
 * con la que se desarrollaron la ganadería y la minería, y dice que el consumo
 * pastoril es chico frente al almacenamiento estimado. El problema es la
 * calidad, y su geografía está dada vuelta respecto de la intuición de diseño:
 * la salinidad **crece hacia las líneas de drenaje** y el agua menos salina está
 * en las divisorias, donde la roca está más cerca de la superficie, la napa es
 * profunda y el tiempo de residencia es corto. En el drenaje interno del lago
 * Austin pasa los 50.000 mg/L de sólidos disueltos. Más el nitrato, que supera
 * el estándar de la OMS para consumo humano en toda el área y su origen probable
 * no es contaminación sino fijación por la vegetación o las termitas.
 *
 * O sea: el −25 se confirma, pero no por falta de agua. Por una pregunta que se
 * contesta pozo por pozo y que en el lugar donde la app pondría la obra se
 * contesta peor.
 *
 * ## Y la lámina, que acá se vuelve a medir desde el otro lado
 *
 * El encargo preguntaba si el boletín trata bancos de contención, difusión de
 * agua o encauzamiento del escurrimiento laminar. **No los trata**: en 406
 * páginas no aparece ni un contour bank, ni un water spreading, ni un ponding
 * bank. La entrega contestó eso y es correcto. Lo que sí hay es mejor: el
 * boletín describe la obra que el paisaje ya tiene —los mulga groves elípticos y
 * a menudo interconectados que interceptan la lámina en las partes altas y son
 * «highly productive because of flow interception and deep soils», y los bancos
 * eólicos de wanderrie, transversales a la dirección del flujo— y registra que
 * el suelo más susceptible a la erosión son los duplex rojos con algo de
 * pendiente «subject to concentrated sheet flows after major rainfall events».
 * Concentrar la lámina es el mecanismo de la erosión, no el de la cosecha de
 * agua. Es lo mismo que midió el caso Jurrawarinna del Pilbara, por el otro
 * lado.
 *
 * ESCRITO A MANO desde los primarios (23/10/2026 el Pilbara, 06/11/2026 el
 * Murchison). El veredicto de cada lote, con lo que la entrega trajo y lo que se
 * corrigió, está en `_research/_encargos/RESPUESTAS_FICHAS_AUSTRALASIA.md`.
 */

import type { BiomaFicha } from './biomaTipos';

const RESOLVE = { label: 'Dinerstein et al. 2017 — RESOLVE Ecoregions 2017 (polígonos)', url: 'https://storage.googleapis.com/teow2016/Ecoregions2017.zip' };

/** Ficha de ecorregión de One Earth, escrita por David Olson (WWF-Hong Kong)
 *  sobre los mismos polígonos de RESOLVE que la app consulta. Aviso de calidad:
 *  la página del Pilbara trae una errata botánica —presenta el snappy gum,
 *  Eucalyptus leucophloia, como «one of many acacia species»—, así que las
 *  determinaciones se tomaron del relevamiento oficial y no de ahí. */
const ONE_EARTH = { label: 'Pilbara Shrublands | One Earth', url: 'https://www.oneearth.org/ecoregions/pilbara-shrublands/' };

/** El relevamiento oficial de la región: 181.723 km², cuatro campañas de campo
 *  entre 1995 y 1999, 12.445 evaluaciones de traverse, más de 720 perfiles de
 *  suelo y 102 sistemas de tierras. Es la fuente de todos los números de esta
 *  ficha. */
const TB92 = { label: 'Technical bulletin 92 : Inventory and condition survey of the Pilbara region, Western Australia', url: 'https://library.dbca.wa.gov.au/Journals/082156/082156-92.pdf' };

/** Fuego y mamíferos: el único de los cuatro que es literatura revisada y
 *  reciente, y el que trae el régimen de lluvia del bioregión completo. */
const FUEGO = { label: 'The influence of fire mosaics on mammal occurrence in north-western Australia', url: 'https://link.springer.com/article/10.1186/s42408-024-00317-4' };

/** Aviso de calidad, el segundo que esta fase le encuentra a One Earth en
 *  Australasia: la página del 216 dice que la ecorregión «remains one of the
 *  largest landscapes of relatively intact temperate Mediterranean-climate
 *  woodland left in the world», sobre un matorral árido de 190 a 240 mm. El
 *  clima y las determinaciones de esta ficha salen del relevamiento oficial. Lo
 *  que sí se cita de acá son las especies destacadas, las amenazas y los
 *  conteos de especies amenazadas. */
const ONE_EARTH_216 = { label: 'Western Australian Mulga Shrublands | One Earth', url: 'https://www.oneearth.org/ecoregions/western-australian-mulga-shrublands/' };

/** El relevamiento oficial del Murchison: 88.360 km², campaña de campo de 1985 a
 *  1988, 13.621 km de traverse, 679 sitios de inventario, 1.256 sitios de
 *  condición sobre 14 de los 23 tipos de vegetación, 19 tipos de tierra y 74
 *  sistemas. Es la fuente de casi todos los números de esta ficha. Abre con
 *  descarga directa y pesa 20,5 MB en 406 páginas. Ojo con la ruta: el host
 *  sirve el mismo PDF con y sin el segmento `/static/`, con tamaños distintos;
 *  la que se cita es la que la entrega midió. */
const TB84 = { label: 'Technical bulletin 84 : An inventory and condition survey of the Murchison River catchment, Western Australia', url: 'https://library.dbca.wa.gov.au/static/Journals/082156/082156-84.pdf' };

/** La ficha del mismo boletín en el repositorio de DPIRD, con resumen y partes.
 *  Se cita porque trae el aviso institucional de que el contenido puede estar
 *  desactualizado y en revisión, que es lo que convierte las capacidades de
 *  carga del boletín en referencias históricas y no en recomendaciones de hoy. */
const DPIRD_TB84 = { label: 'An inventory and condition survey of the Murchison River catchment, Western Australia — registro de la biblioteca de DPIRD', url: 'https://library.dpird.wa.gov.au/tech_bull/4/' };

/** Schoknecht y Pathan (2013), Resource Management Technical Report 380, 4.ª
 *  edición. De acá sale la ficha del grupo de suelo 523, que es el dominante del
 *  paisaje: sus atributos medidos —permeabilidad, reserva de agua, fertilidad
 *  inherente, declive de la estructura superficial— son los que importan para
 *  cualquier obra de agua. */
const SUELOS_WA = { label: 'Schoknecht y Pathan 2013 — Soil groups of Western Australia: a simple guide to the main soils of Western Australia (4.ª ed.), informe 380', url: 'https://library.dbca.wa.gov.au/Journals/080316/080316-380.pdf' };

/** La auditoría nacional que pone al Murchison en la fila de los diez
 *  relevamientos del Range Survey Program (tabla A4): 88.360 km², 13.441
 *  evaluaciones de traverse, 1.560 km² severamente degradados y erosionados
 *  (1,8 %), y clases de condición 21 / 37 / 42 **sobre evaluaciones**, contra
 *  46 / 30 / 24 de los diez juntos. Las evaluaciones se tomaron cada kilómetro y
 *  fueron casi 75.000 en 843.576 km². El PDF pesa 67 MB y hubo que bajarlo en
 *  dos tramos con `curl -C -`. */
const AUDITORIA_RANGELANDS = { label: 'National Land and Water Resources Audit — Rangelands: Tracking Changes, Australian Collaborative Rangeland Information System', url: 'https://library.dbca.wa.gov.au/static/FullTextFiles/621427.pdf' };


// ── El manglar de Nueva Guinea, 18/12/2026: el que cierra el bioma 14 ─────
// La fuente no da clima, ni marea, ni suelo, asi que todo lo fisico de esa
// ficha sale de los seis puntos medidos. El suelo es lo que mas cambia: cinco
// de los seis devuelven turba, que la fuente no menciona.
const ONE_EARTH_217 = { label: 'New Guinea Mangroves | One Earth', url: 'https://www.oneearth.org/ecoregions/new-guinea-mangroves/' };
const NASA_POWER = { label: 'NASA POWER — climatología mensual 1991-2020 (resolución 0,5° × 0,625°), consultada por punto', url: 'https://power.larc.nasa.gov/' };
const SRTM = { label: 'OpenTopoData — SRTM 30 m, consultado por punto', url: 'https://www.opentopodata.org/datasets/srtm/' };
const SOILGRIDS = { label: 'ISRIC — SoilGrids WRB MostProbable (~250 m), consultado por punto', url: 'https://files.isric.org/soilgrids/latest/data/wrb/' };
const WRB = { label: 'IUSS Working Group WRB 2022 — World Reference Base for Soil Resources, 4.ª ed. (un Histosol es suelo organico saturado: turba)', url: 'https://wrb.isric.org/system.html' };

const ONE_EARTH_163 = { label: 'Lesser Sundas Deciduous Forests | One Earth', url: 'https://www.oneearth.org/ecoregions/lesser-sundas-deciduous-forests/' };
const ONE_EARTH_164 = { label: 'New Caledonia Dry Forests | One Earth', url: 'https://www.oneearth.org/ecoregions/new-caledonia-dry-forests/' };
const ONE_EARTH_165 = { label: 'Sumba Deciduous Forests | One Earth', url: 'https://www.oneearth.org/ecoregions/sumba-deciduous-forests/' };
const ONE_EARTH_166 = { label: 'Timor and Wetar Deciduous Forests | One Earth', url: 'https://www.oneearth.org/ecoregions/timor-and-wetar-deciduous-forests/' };
const ONE_EARTH_635 = { label: 'Fiji Tropical Dry Forests | One Earth', url: 'https://www.oneearth.org/ecoregions/fiji-tropical-dry-forests/' };
const ONE_EARTH_637 = { label: 'Marianas Tropical Dry Forests | One Earth', url: 'https://www.oneearth.org/ecoregions/marianas-tropical-dry-forests/' };
const ONE_EARTH_638 = { label: 'Yap Tropical Dry Forests | One Earth', url: 'https://www.oneearth.org/ecoregions/yap-tropical-dry-forests/' };
// El rango de validez del bioma 2, el mismo que cita el lote africano: 4 a 6
// meses secos. Fiji mide 1 y Yap mide 0, y por eso las dos fichas dan vuelta
// el castigo que el bioma le pone a la huerta.
const MURPHY_LUGO = { label: 'Murphy y Lugo (1986) — Ecology of Tropical Dry Forest, Annual Review of Ecology and Systematics 17:67-88', url: 'https://doi.org/10.1146/annurev.es.17.110186.000435' };

export const BIOMAS_REGIONALES_AUSTRALASIA: Record<string, BiomaFicha> = {
  // AU · ECO_ID 213 · bioma 13 · confianza alta
  pilbara_matorral: {
    id: 'pilbara_matorral',
    nombre: 'Matorrales y espinifex del Pilbara',
    emoji: '🏜️',
    color: '#A65E3B',
    resumen: 'El noroeste árido de Australia, entre la costa del Índico y el interior de Australia Occidental: 17,91 millones de hectáreas sobre uno de los relieves más antiguos del planeta, con sierras de hierro bandeado de más de tres mil millones de años. Llueven menos de 450 mm y caen casi todos entre diciembre y marzo, en tormenta o ciclón. Queda en estado natural o casi natural la mayor parte de la superficie y cerca del 6 % está en áreas protegidas, pero el 58 % de lo relevado son 44 estaciones ganaderas: es un sistema pastoril con siglo y medio de manejo documentado, no un desierto vacío.',
    vegetacion: 'Manda el espinifex, el pastizal de montículos del género Triodia: Triodia wiseana en los cerros y las planicies de caliza, Triodia pungens en los arenales y las costas, con Triodia lanigera, T. basedowii y T. melvillei repartidas. Encima, arbustos y árboles dispersos de Acacia y Grevillea, con snappy gum (Eucalyptus leucophloia) en las sierras y matorral de kanji (Acacia inaequilatera) en los valles. Al sur aparecen los bosques de mulga; en las quebradas y los cauces, coolibah occidental (Eucalyptus victrix), eucalipto de río (E. camaldulensis) y melaleuca de río (Melaleuca argentea). Dos hábitats raros y chicos valen la mención: los pastizales de Themeda sobre arcillas agrietadas y los palmares endémicos de Livistona alfredii en Millstream. La flora relevada son 1.137 especies vasculares, 1.094 nativas. El fuego es parte del sistema y su régimen cambió: un tercio de los sitios de condición se había quemado en los tres años previos, y la literatura de fuego atribuye el engrosamiento del mosaico de edades de quema al corrimiento del manejo tradicional aborigen, con el espinifex maduro y largamente sin quemar como el hábitat que más pesa para los mamíferos chicos.',
    fauna: 'Es uno de los conjuntos de reptiles más ricos del mundo: más de 140 especies, con gecos crípticos, dragones que imitan guijarros y escincos que nadan en la arena, más la pitón oliva del Pilbara (Liasis olivaceus barroni). Se registran 325 aves, 13 anfibios, 245 especies de hormigas y más de 36 mamíferos nativos históricos —entre ellos el quoll septentrional (Dasyurus hallucatus), el bilby mayor (Macrotis lagotis), la mulgara de cola en pincel (Dasycercus blythi) y dos endémicos, el ningaui del Pilbara (Ningaui timealeyi) y la kaluta (Dasykaluta rosamondae)— más 23 murciélagos. Y una rareza que decide cosas: la fauna acuática subterránea del acuífero, con más de 3.000 especies de invertebrados documentadas y más del 90 % endémicas de la ecorregión, según la ficha de One Earth.',
    suelos: 'El relevamiento describió más de 720 perfiles y los agrupó en 21 Soil Groups de Australia Occidental, cada uno con su clase de la Australian Soil Classification (Isbell 1996), así que no corresponde asignarle un orden único a la ecorregión. Lo que sí es general: el color rojo, el manto pedregoso y la poca profundidad. Los más extensos son suelos pedregosos muy someros sobre las sierras y arenas profundas en los arenales; al sur, tierras rojas sobre un hardpan pardo rojizo casi continuo (Duric Red Kandosol) que corta el perfil a 25 o 50 cm; en las llanuras bajas, arcillas agrietadas y no agrietadas; y en manchones de planicie aluvial salina, suelos duplex —de contraste textural— que el informe define con una frase que es toda la ficha: sostienen la vegetación que el ganado prefiere y son altamente susceptibles a la erosión. Medido: el 6,5 % de los puntos tenía erosión acelerada y el 1,2 % severa o extrema; se cartografiaron 310 km² de degradación severa, el 0,2 % del área, concentrados en 25 de los 102 sistemas de tierras, y el informe recomienda sacarlos del uso ganadero. Y hay un hecho de diseño que conviene leer dos veces antes de mover tierra acá: en la planicie de hardpan del sistema Jurrawarinna el escurrimiento laminar fue interrumpido y encauzado, y el resultado que el informe registra no es más agua abajo sino lo contrario, muerte de mulga por falta de agua y erosión. En estos paisajes el agua y los nutrientes se retienen en montículos de planta y pequeños focos de drenaje —el parche fértil de Tongway—, y concentrar la lámina en un canal desarma el mecanismo. La costra de criptógamas, en cambio, se rompe con el pisoteo pero vuelve sola si el horizonte superficial quedó entero: lo irreversible no es la costra, es perder los 30 cm que hay arriba del hardpan.',
    saberes: [],
    especies: [
      'Espinifex de caliza (Triodia wiseana)',
      'Espinifex blando (Triodia pungens)',
      'Pasto cinta (Chrysopogon fallax)',
      'Cachiyuyo plateado (Atriplex bunburyana)',
      'Mulga (Acacia aneura)',
      'Coolibah occidental (Eucalyptus victrix)',
      'Palmera de Millstream (Livistona alfredii)',
    ],
    // El caso que invierte la premisa de los swales, las líneas clave y el
    // camellón. Se declara acá y no se infiere del clima: lo que lo habilita es
    // que el relevamiento oficial registre el mecanismo en ESTE paisaje.
    flujoLaminar: {
      mecanismo: 'En la planicie casi plana de hardpan del sistema de tierras Jurrawarinna el escurrimiento laminar fue interrumpido y encauzado, y el resultado medido no es más agua abajo: es muerte de mulga por falta de agua, más erosión. El agua y los nutrientes de estos paisajes no viajan hasta un punto bajo, se retienen en montículos de planta y focos chicos de drenaje —el parche fértil de Tongway—, y concentrar la lámina en un canal desarma el circuito: el agua pasa de largo y los montículos se dispersan.',
      cita: '«Overland sheet flow processes on this near level hardpan plain of the Jurrawarinna land system have been disrupted and channelised. The result has been water starvation, death of mulga shrubs and soil erosion.»',
      fuente: 'Van Vreeswyk, Payne, Leighton y Hennig (2004), Technical Bulletin 92, «Inventory and condition survey of the Pilbara region, Western Australia», p. 85. Jurrawarinna es uno de los tres sistemas de tierras con mayor proporción cartografiada como severamente degradada (5,0 %).',
      obras: ['swales', 'keyline', 'camellon', 'curvas'],
      enCambio: 'Lo irreversible acá no es la costra de criptógamas —que vuelve sola si el horizonte superficial quedó entero— sino perder los 30 cm que hay arriba del hardpan. El objetivo de diseño es no interrumpir la lámina y no perder suelo: manejo de la carga y del fuego antes que movimiento de tierra.',
    },
    aptitud: [
      { uso: 'pasturas', delta: -15, razon: 'El castigo del bioma se confirma, pero por otro motivo: no es que todo el Pilbara sea frágil, es que el forraje está en un octavo de la superficie. El 52 % son sierras y planicies pedregosas y otro 18 % arenales de espinifex, que el ganado no come; lo comestible son las praderas de tussock y los matorrales de quenopodiáceas de la planicie aluvial y la llanura de inundación, que son las formaciones más alteradas del relevamiento y están sobre suelos duplex sin manto pedregoso. La vegetación regional da 77 % en buen estado contra 39 % del promedio de los rangelands de Australia Occidental, y eso mide cuánto no se pastorea, no cuánto aguanta.' },
      { uso: 'reserva', delta: 15, razon: 'Se mantiene el valor, con una corrección al mecanismo: acá la costra de criptógamas se rompe con una pasada de ganado pero se rearma sola si el horizonte superficial no se alteró. Lo que no vuelve es el suelo mismo, porque abajo hay hardpan o roca a 25 o 50 cm, y lo que está en juego además de la superficie es el acuífero, donde vive una fauna subterránea con más del 90 % de endemismo.' },
    ],
    fuentes: [ONE_EARTH, TB92, FUEGO, RESOLVE],
  },

  // AU · ECO_ID 216 · bioma 13 · confianza media
  mulga_australia_occidental: {
    id: 'mulga_australia_occidental',
    nombre: 'Matorrales de mulga de Australia Occidental',
    emoji: '🌵',
    color: '#9B573A',
    resumen: 'El interior árido de Australia Occidental: 46,38 millones de hectáreas de matorral y bosque bajo de mulga sobre el cratón de Yilgarn, diez veces la superficie del Pilbara. Llueven 190 a 240 mm y lo que decide el crecimiento es la lluvia de invierno, con 55 a 80 % de probabilidad de ser efectiva, mientras la de verano es muy poco confiable: menos del 20 %. Queda mucha superficie relativamente intacta, y la razón que da la fuente no es la conservación sino la aridez: la lluvia variable y la falta de agua subterránea confiable frenaron la agricultura. Entre 1992 y 2001 hubo conversión a uso pastoril con degradación severa y una sequía posterior bajó la intensidad. El objetivo de conservación es el 66 % de la superficie y el nivel de protección es 1 en una escala de 0 a 10, que es el porcentaje de esa meta ya protegido y no el porcentaje protegido. El relevamiento oficial que describe este paisaje cubre 88.360 km², un quinto del polígono, y es el extremo degradado de tres relevamientos que lo pisan.',
    vegetacion: 'Manda la mulga (Acacia aneura), en matorral y bosque bajo, con el algodonero del desierto (Ptilotus obovatus) como la otra perenne ubicua; alrededor, pastizal de Eriachne, espinifex del género Triodia, otras acacias y Eremophila. El relevamiento clasificó 23 tipos mayores de vegetación y todos menos tres son matorrales o bosques bajos, «the majority are naturally depauperate in grasses»: la escasez de gramíneas es del sistema y no del manejo. La flora relevada son unas 830 especies vasculares, 97 % nativas y cerca del 4,5 % endémicas o casi endémicas, sin ninguna que se considere extinta. La lluvia mensual media va de unos 5 mm en noviembre a unos 26 mm en enero y febrero, con muy baja confiabilidad en cualquier mes: el verano trae o lluvias generales raras o lluvias locales chicas que pueden ser muy intensas sobre poca superficie. Lo que está peor son los tipos que el ganado prefiere: los matorrales halofíticos de cachiyuyo y bluebush, los matorrales de mulga sobre hardpan y los pastizales arbustivos sobre calcrete, pastoreados preferentemente desde hace 80 a 110 años. Sobre las superficies disturbadas o desinfladas, casi siempre en las planicies aluviales del río y sus tributarios con suelos duplex, avanzan dos nativas no palatables: la acacia espinosa (Acacia victoriae) y la needle bush (Hakea preissii). Y el fuego acá no es aliado: la ficha de ecorregión avisa que quemas demasiado frecuentes degradan la mulga e impiden que el bosque se regenere.',
    fauna: 'La ficha de ecorregión registra 12 mamíferos, cuatro aves, cuatro reptiles y cuatro plantas amenazadas, y destaca la serpiente de mulga moteada (Pseudechis butleri), que vive sólo en los bosques y matorrales de mulga de Australia Occidental, el eslizón del Gran Desierto (Egernia kintorei), el talégalo mallee (Leipoa ocellata), el perico de Alexandra (Polytelis alexandrae) y la mulgara (Dasycercus cristicauda), más los emúes y las avutardas australianas que forrajean en el matorral. Las amenazas que nombra son el pisoteo y el ramoneo de herbívoros introducidos —cabras y conejos asilvestrados—, la depredación por dingos, perros y gatos asilvestrados, y tres malezas: el boxthorn africano (Lycium ferocissimum), la viborera (Echium plantagineum) y el mezquite (Prosopis spp.); la pérdida de los bettongs, canguros rata que cavan madrigueras, cambió la ecología en algunas zonas. Y hay un dato del relevamiento que decide cuentas de manejo: el censo aéreo de canguros, cabras y otros animales grandes hecho en la época de la campaña indica que la presión de pastoreo del ganado doméstico era menos del 50 % de la presión total de todos los animales que pastorean. El informe concluye que sin control de canguros y cabras no hay regeneración posible de la vegetación.',
    suelos: 'Geología de granito y rocas verdes del cratón arqueano de Yilgarn, con las sierras muy separadas entre sí por planicies muy llanas de coluvio y aluvión. Los suelos son «mainly shallow, sandy and infertile» y en la mayor parte de las áreas bajas están sobre un hardpan silíceo rojo pardo, y el grupo dominante del paisaje tiene ficha propia: el 523, red-brown hardpan shallow loam, cuyos nombres locales son Murchison cement loam y mulga loam, con Duric Red Kandosol como clase típica de la Australian Soil Classification. Es un franco rojo sobre hardpan a menos de 50 cm, y sus atributos medidos son los que mandan en cualquier obra de agua: fertilidad inherente moderada —no baja, al revés de lo que sugiere la generalidad regional—, permeabilidad de 0 a 50 cm muy lenta, reserva de agua del suelo baja, profundidad de enraizamiento moderadamente somera, carbono orgánico superficial bajo, declive de la estructura superficial alto y, como calificador más restrictivo de los tres que admite, el subsuelo salino. La erosión acelerada está extendida: por dos métodos distintos el relevamiento la estima en 15 a 17 % del área en grado al menos leve, y las formas más comunes son el escaldado y el laminado superficial sobre 10 a 50 % de la superficie. Lo más susceptible son los duplex rojos con algo de pendiente y sujetos a «concentrated sheet flows after major rainfall events», y como el suelo tiene menos de 50 cm sobre hardpan o roca la erosión no se nota en cárcavas espectaculares: se nota en planicies desinfladas, con el horizonte superficial ido y el subsuelo salino o el hardpan inerte quedando como superficie del terreno. Se cartografiaron 1.561 km² de degradación y erosión severas en manchas de más de 40 ha, el 1,8 % del área relevada, concentrados en los sistemas Beringarra, Ero y Sherwood, y el informe dice que la mayor parte de esas planicies duplex va a seguir irreversiblemente desinflada hasta que se investiguen soluciones prácticas. La obra de agua que este paisaje ya tiene, y que conviene leer antes de dibujar otra: la lámina escurre sobre enormes planicies de wash, los mulga groves elípticos y a menudo interconectados la interceptan en las partes altas y son «highly productive because of flow interception and deep soils», y los bancos eólicos de wanderrie se acomodan transversales a la dirección del flujo; entre los groves, el intergrove tiene menos de un metro de suelo sobre el hardpan y es, junto con los pisos de drenaje, lo que el sobrepastoreo preferencial degradó. En 406 páginas el boletín no propone ni un banco de contención ni una difusión de agua ni un encauzamiento: lo que registra es que concentrar la lámina es el mecanismo de la erosión. Y el agua subterránea, que es la parte que invierte una intuición de diseño: hay acuíferos somero extensos debajo del hardpan, son el agua con la que se desarrollaron la ganadería y la minería, y el consumo pastoril es chico frente al almacenamiento estimado, pero el agua es de tipo cloruro de sodio —sales cíclicas de la lluvia más sales lixiviadas de la roca y del perfil laterítico— y la salinidad crece hacia las líneas de drenaje: la menos salina está en las divisorias, donde la roca está más cerca de la superficie, la napa es profunda y el tiempo de residencia es corto, y aguas abajo se concentra por evaporación y por la transpiración de la vegetación freatófita. En el drenaje interno del lago Austin pasa los 50.000 mg/L de sólidos disueltos, y los análisis puntuales que publica el informe van de 620 a 7.680 mg/L. El nitrato supera el estándar de la OMS para consumo humano, 45 mg/L como NO₃, en toda el área y más allá, y su origen probable no es contaminación sino fijación de nitrógeno por la vegetación o por las termitas.',
    saberes: [],
    especies: [
      'Mulga (Acacia aneura)',
      'Algodonero del desierto (Ptilotus obovatus)',
      'Pasto wanderrie (Monachather paradoxa)',
      'Pasto wanderrie lanudo (Eragrostis eriopoda)',
      'Rhagodia del desierto (Rhagodia eremaea)',
      'Cachiyuyo negro (Maireana pyramidata)',
      'Acacia espinosa (Acacia victoriae)',
    ],
    // `cultivos` no se declara, por el mismo motivo que en el Pilbara: el
    // catálogo de lib/especies.ts no tiene ninguna especie que esta región
    // produzca y la producción es carne y lana sobre pastura nativa. La entrega
    // lo dejó vacío y explicado, que es la decisión correcta.
    // El mismo mecanismo, en el paisaje donde la obra ya existe y es natural:
    // los mulga groves interceptan la lámina y son la parte productiva del
    // sistema. Acá la fuente además calla, y el silencio se lee: en 406 páginas
    // no propone ni un banco de contención ni una difusión de agua.
    flujoLaminar: {
      mecanismo: 'La lámina escurre sobre enormes planicies de wash y la obra de intercepción ya existe: los mulga groves elípticos, a menudo interconectados, la cortan en las partes altas y son la parte productiva del sistema, con los bancos eólicos de wanderrie acomodados transversales a la dirección del flujo. Lo más susceptible a la erosión son los duplex rojos con algo de pendiente sujetos a láminas concentradas después de las lluvias grandes: acá concentrar la lámina ES el mecanismo de la erosión, no su remedio.',
      cita: '«highly productive because of flow interception and deep soils» (los groves) y, sobre los suelos más susceptibles, «concentrated sheet flows after major rainfall events».',
      fuente: 'Technical Bulletin 84, «An inventory and condition survey of the Murchison River catchment, Western Australia». En 406 páginas el boletín no propone ningún banco de contención, ninguna difusión de agua y ningún encauzamiento; sí registra 1.561 km² de degradación y erosión severas y que la mayor parte de las planicies duplex erosionadas va a seguir irreversiblemente desinflada.',
      obras: ['swales', 'keyline', 'camellon', 'curvas'],
      enCambio: 'El patrón de intercepción que funciona acá es el que ya está: los groves y los bancos de wanderrie. Lo que el informe sí dice que decide la regeneración es la presión de pastoreo total —el ganado doméstico era menos de la mitad— y el control de canguros y cabras.',
    },
    aptitud: [
      { uso: 'pasturas', delta: -15, razon: 'El castigo del bioma se confirma, y el mecanismo es distinto del Pilbara: acá no es que la mayor parte no se pueda pastorear, es que todo se pastorea flaco y lo bueno es diminuto. El relevamiento publica la capacidad sistema por sistema, en hectáreas por equivalente oveja seca para condición buena, estimada sobre el verano de noviembre a abril y suponiendo un invierno efectivo previo, y el reparto sobre los 66 sistemas legibles —el 90 % del área— es 0,09 % de la superficie a 5 ha/dse, 8,9 % a 7, 39,1 % a 12, 39,8 % a 20 y 2,0 % a 30. La mejor tierra del relevamiento entero, el único sistema con potencial pastoril muy alto, son 76 km², planicies aluviales con gilgai bajo cerros de gabro, y el propio informe avisa que su extensión restringida obliga a un control estricto del pastoreo. Encima esas capacidades son para condición buena, y la condición buena es el 21 % del área: el Murchison es el peor de los diez relevamientos de rangeland de Australia Occidental, con 42 % de las evaluaciones en estado pobre contra 24 % de los diez juntos. Y una cuenta que conviene hacer antes de dimensionar un rodeo: el censo aéreo de la época del relevamiento indica que el ganado doméstico ejercía menos del 50 % de la presión de pastoreo total, así que bajar el rodeo a la mitad no baja la presión a la mitad.' },
      { uso: 'huerta', delta: -25, razon: 'El valor del bioma se confirma y la razón cambia entera. El bioma dice «sin agua traída de otro lado no hay huerta»; agua hay, y mucha: acuíferos somero extensos debajo del hardpan, que son con lo que se desarrollaron la ganadería y la minería, y el consumo pastoril es chico frente al almacenamiento estimado. El problema es la calidad y su geografía está dada vuelta respecto de la intuición: el agua es cloruro de sodio y la salinidad crece hacia las líneas de drenaje, así que la menos salina está en las divisorias —roca cerca de la superficie, napa profunda, tiempo de residencia corto— y el lugar donde uno pondría la obra es el que la tiene peor. En el drenaje interno del lago Austin pasa los 50.000 mg/L de sólidos disueltos y los análisis publicados van de 620 a 7.680; el nitrato supera el estándar de la OMS para consumo humano en toda el área, por fijación de la vegetación o de las termitas y no por contaminación. Sumale 190 a 240 mm de lluvia con lo efectivo en invierno y menos del 20 % de confiabilidad en verano. El −25 queda, pero como una pregunta que se contesta pozo por pozo.' },
      { uso: 'reserva', delta: 15, razon: 'Se mantiene el valor, con un mecanismo más duro que el del bioma. El bioma habla de la costra biológica que tarda décadas en formarse; acá lo medido es que el suelo mismo no vuelve. La erosión acelerada al menos leve cubre 15 a 17 % del área por dos métodos independientes, se cartografiaron 1.561 km² de degradación y erosión severas en manchas de más de 40 ha, y el informe dice que la mayor parte de las planicies duplex erosionadas va a seguir irreversiblemente desinflada. El perfil tiene menos de 50 cm sobre hardpan o roca, así que no hay nada abajo hacia donde erosionar: lo que queda como superficie del terreno es el subsuelo salino o el hardpan inerte. Y el suelo dominante del paisaje trae medido un declive alto de la estructura superficial, que es el camino por el que eso empieza.' },
    ],
    fuentes: [ONE_EARTH_216, TB84, DPIRD_TB84, SUELOS_WA, AUDITORIA_RANGELANDS, RESOLVE],
  },
  // ID PG · ECO_ID 217 · bioma 14 · confianza alta
  manglares_nueva_guinea: {
    id: 'manglares_nueva_guinea',
    nombre: 'Manglares de Nueva Guinea',
    emoji: '🌊',
    color: '#1E7A66',
    resumen: 'Son 26.675 kilómetros cuadrados medidos contra 26.880 declarados -0,76 por ciento- en 143 parches repartidos entre Indonesia y Papúa Nueva Guinea, con el mayor en 4.978 y el 18,7 por ciento del total. La bioregión es AU13 y la fuente le pone el objetivo de conservación más alto de los seis manglares de este lote, 75 por ciento, con un nivel de protección de 3 sobre 10; los llama los manglares más ricos en especies del mundo y los cuenta entre los humedales más intactos que quedan. Lo que la fuente no da es física: ni clima, ni marea, ni suelo. Seis puntos verificados adentro la miden, y es el conjunto más húmedo de los seis manglares por lejos, de 1.603 milímetros en el delta del Purari a 4.246 en el Fly y el Otakwa, con medias de 25,9 a 27,4 grados y, en los seis, ningún mes por debajo de 25 milímetros de lluvia. Un manglar sin estación seca se comporta distinto a los cinco africanos: la cuña salina no se mete tierra adentro en la seca porque no hay seca, y el agua dulce de río es una entrada permanente y no estacional. Hay además el mismo reparo de método que en las otras fichas de este bioma: cuatro de los diez centros de parche que se probaron cayeron afuera del polígono, y uno de ellos, el de Merauke, devolvió 154, bosque pantanoso de agua dulce del sur de Nueva Guinea, que es bioma 1. El delta del Níger, en la otra punta del mundo, devolvió lo mismo: río arriba de un manglar hay bosque pantanoso dulce, y el polígono del manglar termina donde termina la sal.',
    vegetacion: 'La fuente nombra rodales monoespecíficos de Xylocarpus granatum y la presencia de Nypa fruticans en las zonas de agua más dulce, sin llamarla introducida; en África occidental, donde es introducida, está invadiendo. La misma palmera es nativa acá y plaga allá, y las dos fichas lo dicen. Es la única de las seis en la que la fuente no da ni lista de especies de mangle ni zonación por franja, pese a describirlos como los más ricos en especies del mundo, así que la composición concreta de un predio hay que relevarla y no deducirla. De las erratas de binomios de esta fuente conviene saber que son sistemáticas -escribe «racemose» por racemosa en tres géneros distintos, más «Instia bijuga» por Intsia bijuga y «Macrophtalmus» por Macrophthalmus-, y que por lo tanto un nombre leído ahí hay que verificarlo antes de usarlo como criterio.',
    fauna: 'La fuente describe este complejo como uno de los humedales más intactos del planeta, con los deltas del Fly, el Purari y el Kikori formando un sistema continuo de manglar, bosque pantanoso y pradera de marea. El valor pesquero es grande y está ligado al barramundi y al langostino, que usan el manglar como vivero antes de salir al golfo de Papúa. Entre los cangrejos nombra los géneros Uca, Scylla, Macrophthalmus y Sesarma, y en el agua cocodrilo marino, Crocodylus porosus. Lo que amenaza a este sistema no es la conversión directa a estanque, que es lo que domina en el sudeste asiático, sino lo que llega desde la cuenca: la fuente señala la minería y el sedimento, más la tala y el desarrollo costero, y todo eso baja por los mismos ríos que mantienen el manglar. Esa es la diferencia operativa con las fichas africanas, donde la presión se ejerce sobre el manglar; acá se ejerce sobre el río.',
    suelos: 'Este es el hallazgo del lote y no está en la fuente, que no habla de suelos: cinco de los seis puntos devuelven Histosoles como clase dominante -36 por ciento en el parche 4 del sur, 32 en Vogelkop, 19 en el Fly y en el Purari, 18 en Bintuni-, y el sexto, el parche 5 del sur, devuelve Gleysoles con 16 e Histosoles en 11. Un Histosol es suelo de turba, materia orgánica acumulada bajo agua que nunca terminó de descomponerse, y eso cambia por completo cuál es el riesgo de una obra. En los manglares africanos el argumento es que drenar mata el bosque; acá el argumento es que drenar oxida un depósito de carbono que tardó milenios en formarse y hunde la superficie del terreno al hacerlo, porque el volumen de la turba está sostenido por el agua que la satura. La diferencia es de otro orden de magnitud y tiene consecuencias de cota: una excavación en turba drenada sigue bajando años después de terminada. Esto coincide con lo que la física mide: 1.603 a 4.246 milímetros de lluvia sin ningún mes seco es el régimen que acumula turba, y es el mismo mecanismo que acequia ya describe en otros suelos orgánicos. Las alturas van de 0 a 27 metros, consistentes con un intermareal.',
    saberes: [],
    especies: [
      'Xilocarpo (Xylocarpus granatum)',
      'Palma nipa (Nypa fruticans)',
      'Cocodrilo marino (Crocodylus porosus)',
      'Cangrejo de manglar (Scylla serrata)',
    ],
    aptitud: [
      { uso: 'reserva', delta: 30, razon: 'Mantiene el +30 del bioma, el techo del catálogo, sobre la combinación que ninguna de las otras cinco tiene: la fuente le pone el objetivo de conservación más alto del lote, 75 por ciento, contra un nivel de protección de 3 sobre 10, y lo que hay para proteger está casi entero. Proteger un sistema intacto cuesta menos y rinde más que restaurar uno perdido, y acá se suma un argumento de suelo que la fuente no menciona: cinco de los seis puntos medidos devuelven turba dominante, así que lo que está en juego no es sólo el bosque sino el depósito de carbono que tiene debajo. La amenaza que la fuente nombra -minería, sedimento, tala y desarrollo costero- llega por los ríos, de modo que la figura de protección útil es de cuenca y no de franja costera.' },
      { uso: 'huerta', delta: -35, razon: 'Mantiene el -35 del bioma y acá el motivo pesa más que en las otras cinco. Al lodo salino y anóxico se suma que el sustrato es turba en cinco de los seis puntos: una huerta en turba drenada empieza bien, porque la materia orgánica es mucha, y después el suelo se hunde y se acidifica a medida que esa materia se oxida. Es el caso en que el resultado del primer año miente sobre el del quinto, que es exactamente el tipo de error que acequia existe para no cometer.' },
      { uso: 'forestal', delta: -25, razon: 'Mantiene el -25 del bioma. La fuente describe rodales monoespecíficos de Xylocarpus granatum, que es madera aprovechable y es justamente lo que vuelve tentador medir este bosque como recurso maderero; el bioma ya advierte que ese es el camino por el que estos bosques se perdieron. No se endurece el número porque la presión documentada acá no es la extracción del manglar sino la tala y la minería de la cuenca de arriba, que es otro problema y se trata en otro lado.' },
      { uso: 'pasturas', delta: -30, razon: 'Mantiene el -30 del bioma. Sobre turba saturada no hay carga posible y el pisoteo de un Histosol lo compacta de forma que no se revierte: la estructura de un suelo orgánico es el propio tejido vegetal sin descomponer, y una vez aplastado no se vuelve a armar.' },
      { uso: 'frutales', delta: -35, razon: 'Mantiene el -35 del bioma. Ningún frutal tolera sal más anoxia, y la nipa, que sí prospera, es una palma de estuario y no un frutal. Lo que la fuente agrega para esta ficha es dónde está la nipa -en las zonas de agua más dulce-, que es un indicador útil leído al revés: donde hay nipa, el agua es menos salada, y eso dice más sobre el sitio que cualquier intento de plantar.' },
    ],
    fuentes: [ONE_EARTH_217, NASA_POWER, SRTM, WRB, SOILGRIDS, RESOLVE],
  },

  // ID · ECO_ID 163 · bioma 2 · confianza alta
  sondas_menores_caducifolio: {
    id: 'sondas_menores_caducifolio',
    nombre: 'Bosque caducifolio de las Sondas menores',
    emoji: '🐉',
    color: '#A87C4F',
    resumen: 'El arco volcánico interior de las Sondas menores, de Lombok y Sumbawa a Flores y Alor: 39.442 kilómetros cuadrados medidos contra 39.530 declarados, repartidos en 42 parches de los que los dos mayores -Sumbawa y Flores- se llevan el 72 por ciento. Es la región más seca y a la vez la más estacional de Indonesia, y acá la fuente y la medición cierran de manera poco común: la fuente publica 1.349 milímetros de media anual y los cuatro puntos verificados adentro promedian 1.341, seis décimas de por ciento de diferencia. Los meses por debajo de 60 milímetros van de cuatro en Lombok a seis en Sumbawa y Alor, que es exactamente el rango que Murphy y Lugo publican para un bosque seco tropical: de las diez entradas de este bioma en el mundo, ésta es la que mejor responde a la definición. Hospeda al dragón de Komodo y a 29 aves endémicas o casi endémicas. El objetivo de conservación es 54 por ciento y el nivel de protección 2 sobre 10; 28 áreas protegidas cubren cerca del 10 por ciento, casi todas chicas.',
    vegetacion: 'Dominan el bosque monzónico y la sabana arbolada, y la fuente separa cuatro formaciones dentro del bosque monzónico que conviene no mezclar: bosque caducifolio húmedo, con Tamarindus indica y Sterculia foetida; bosque caducifolio seco, dominado por Protium javanicum, Tabernaemontana floribunda, Schleichera oleosa y Schoutenia ovata; bosque espinoso seco; y bosque siempreverde seco, que aparece por encima del caducifolio y por debajo del bosque montano verdadero, alrededor de los 1.000 metros, con Albizia chinensis, Chionanthus, Prunus y Cryptocarya. Los bosques más húmedos quedan en las cumbres y en las galerías de los ríos. Las formaciones no forestales son sabana de Borassus flabellifer y de Ziziphus mauritiana. El punto medido en Alor dio 1.002 metros y los otros tres entre 75 y 392, de modo que los cuatro caen en la franja del bosque caducifolio y ninguno en la del siempreverde seco. La historia reciente está escrita en una sola especie: la casuarina, resistente al fuego, se estableció sobre áreas extensas por efecto de la quema regular. Más de la mitad del hábitat natural de la ecorregión fue despejado o degradado por fuego, con lo que queda en fragmentos; Sumbawa conserva los bloques más grandes.',
    fauna: 'Esto es Wallacea, con fauna asiática y australiana mezclada y mucho aislamiento acumulado. Hay 51 mamíferos, cinco endémicos, entre ellos la musaraña de Flores en peligro crítico y la rata de Komodo; y 273 aves, de las que 29 son endémicas o casi endémicas, como el monarca de Flores, el loro colgante de Wallace y el cuervo de Flores. El dragón de Komodo, el lagarto más grande del mundo, es endémico de esta ecorregión y ocupa cinco islas -Komodo, Padar, Rinca, Gili Motang y Flores-, con unos 4.000 individuos protegidos en el parque nacional de Komodo, que es sitio del Patrimonio Mundial y una de las dos únicas reservas de más de 500 kilómetros cuadrados de toda la ecorregión. Se identificaron más de 30 áreas clave para la biodiversidad. La fuente señala un sesgo de la red de protección que importa para leer el mapa: la mayoría de las áreas son chicas y los hábitats de tierras bajas, que son los más favorables para varias de las especies endémicas, están mal representados. La tala y el cultivo destruyeron buena parte de la cobertura forestal de Lombok, el este de Flores y las islas chicas de Adonara, Solor, Lomblen, Pantar y Alor, sobre todo durante la Segunda Guerra.',
    suelos: 'Arco volcánico interior, formado por la subducción y fusión parcial de la placa australiana bajo la euroasiática; el Rinjani, en Lombok, llega a 3.726 metros y es la montaña más alta de la ecorregión. Los cuatro puntos devuelven suelos de lavado tropical con probabilidades bajas y repartidas, que es lo que corresponde a un mosaico volcánico: Ferralsoles con 14 por ciento en Sumbawa -con Arenosoles y Acrisoles pisándole los talones en 13-, Acrisoles con 20 en Flores, Cambisoles con 26 en Alor, y Lombok sin dato, porque SoilGrids no tiene píxel ahí. Ese «sin dato» no se rellena: en islas chicas el mosaico de ~250 metros de la fuente de suelo se queda sin cobertura y la app lo dice en vez de poner el promedio de la vecina. El Cambisol de Alor es el más joven de los tres y el que más promete, porque todavía conserva minerales meteorizables; el Ferralsol y el Acrisol están lavados y su fertilidad vive en el ciclo de la hojarasca, que es justo lo que se corta al quemar. La amplitud térmica medida es de 2,5 a 3,1 grados -el régimen ecuatorial de isla- con mínimas absolutas del mes más frío de 18,5 a 22,8 grados: no hiela en ninguno de los cuatro puntos y no hay que diseñar para el frío. Lo que sí hay que diseñar es para el agua de agosto y septiembre, que en Alor miden 4 y 5 milímetros.',
    saberes: [],
    especies: [
      'Tamarindo (Tamarindus indica)',
      'Azufaifo de la India (Ziziphus mauritiana)',
      'Palma de Palmira (Borassus flabellifer)',
      'Kusum (Schleichera oleosa)',
      'Dragón de Komodo (Varanus komodoensis)',
      'Cuervo de Flores (Corvus florensis)',
    ],
    aptitud: [
      { uso: 'pasturas', delta: 0, razon: 'Cancela explícitamente el +10 del bioma en vez de invertirlo, y la diferencia es deliberada. El pastoreo acá existe y tiene base real: la sabana de Borassus flabellifer y de Ziziphus mauritiana es la formación no forestal de la ecorregión y el búfalo de agua es parte del paisaje. Lo que no sostiene el +10 es el mecanismo con que el bioma lo justifica: el pulso estacional favorece el pastoreo «sólo con descanso», y acá la herramienta con que se renueva el pasto es el fuego. Más de la mitad del hábitat natural fue despejado o degradado por quema, y el resultado está firmado por una especie: la casuarina resistente al fuego se extendió sobre áreas amplias. Cero significa que el pastoreo no suma ni resta por sí mismo y que lo que decide es si viene con fuego: con fuego anual esto se convierte, con descanso y sin fuego se puede pastorear.' },
      { uso: 'huerta', delta: -5, razon: 'Afloja el -10 del bioma. Con 1.087 a 1.576 milímetros y un semestre húmedo que concentra del 83 al 91 por ciento, hay cinco o seis meses de huerta sin riego, que es más de lo que el bioma supone. Lo que queda del castigo es el extremo seco, y conviene mirarlo en el peor punto y no en el promedio: Alor mide 4 milímetros en agosto y 5 en septiembre, o sea nada. La cuenta útil acá es cuántos meses de consumo hay que guardar, y la respuesta cambia mucho entre Lombok -cuatro meses por debajo de 60- y Alor, con seis y dos de ellos en cero práctico. En los suelos lavados, Ferralsoles y Acrisoles, hay que reponer materia orgánica y no contar con el perfil.' },
      { uso: 'reserva', delta: 25, razon: 'El bioma no declara reserva. Acá hay 29 aves endémicas o casi endémicas, cinco mamíferos endémicos y el dragón de Komodo, que no existe en ningún otro lugar del planeta y ocupa cinco islas; la fuente pone el objetivo de conservación en 54 por ciento contra un nivel de protección de 2 sobre 10, y las 28 áreas protegidas cubren cerca del 10 por ciento. No llega al techo porque, a diferencia de las ecorregiones insulares de este lote donde queda menos del dos por ciento, Sumbawa todavía tiene bloques grandes de hábitat y hay más de 30 áreas clave para la biodiversidad identificadas, o sea que hay con qué trabajar. La prioridad que la fuente señala es específica y vale leerla antes de elegir dónde: lo que falta proteger son las tierras bajas, porque las áreas existentes están sesgadas al terreno accidentado.' },
      { uso: 'forestal', delta: -10, razon: 'El bioma no declara forestal. La tala y el cultivo ya destruyeron la cobertura forestal de Lombok, del este de Flores y de cinco islas chicas, y lo que gobierna hoy la dinámica del bosque no es el hacha sino el fuego: la quema regular instaló casuarina en áreas extensas y la segunda prioridad de conservación que la fuente enumera es manejar el régimen de fuego. Plantar un rodal en un paisaje donde el fuego entra todos los años es plantar combustible. Lo que sí rinde es el árbol dentro del sistema -sombra, borde, cortafuego vivo- y la restauración con nativas en los fragmentos, que es la tercera prioridad de la fuente.' },
    ],
    fuentes: [ONE_EARTH_163, MURPHY_LUGO, NASA_POWER, SRTM, SOILGRIDS, WRB, RESOLVE],
  },

  // NC · ECO_ID 164 · bioma 2 · confianza alta
  nueva_caledonia_bosque_seco: {
    id: 'nueva_caledonia_bosque_seco',
    nombre: 'Bosque seco de Nueva Caledonia',
    emoji: '🍃',
    color: '#7E9A6B',
    resumen: 'La banda de sotavento de la costa oeste de Grande Terre, a la sombra de la cordillera central: 4.407 kilómetros cuadrados medidos contra 4.430 declarados, con el 90,5 por ciento en un solo parche. Lo primero que hay que saber es que el mapa y el bosque ya no coinciden: la fuente dice que fuera de las áreas protegidas se perdió casi todo el bosque seco de Nueva Caledonia y que queda «less than two percent remaining in scattered patches», mientras el nivel de protección que publica es 10 sobre 10 y el dataset la clasifica como «Half Protected». Las dos cosas son ciertas y no se contradicen: la clasificación mide cuánto de la meta de conservación está cubierto, no cuánto bosque queda. Lo segundo es un reparo de método propio de este polígono: el centro geométrico del parche que concentra el 90 por ciento cae en la cadena central y devuelve el ECO_ID 146, selvas húmedas de Nueva Caledonia, que es bioma 1. El polígono es una franja alrededor de la montaña y su centroide cae en el agujero. Tres puntos verificados adentro miden 1.029 a 1.274 milímetros, y acá la estacionalidad es la más floja de las diez entradas del bioma: sólo dos a cinco meses por debajo de 60 milímetros y un semestre húmedo de apenas 66 a 72 por ciento. Lo seco de este bosque no es la cantidad de lluvia sino el reparto, la sombra orográfica y el suelo.',
    vegetacion: 'Nueva Caledonia es un fragmento antiguo de Gondwana aislado millones de años, y el bosque seco es denso, lleno de lianas y de 5 a 15 metros de alto. La fuente nombra a Acacia spirorbis como dominante frecuente, con Canthium, Gardenia, Pittosporum, Dodonaea y Premna, y señala dos ausencias que describen el lugar mejor que una lista: no hay palmeras ni pandanos, los dos grupos comunes en las zonas húmedas vecinas, y la única gimnosperma típica es la cícada Cycas circinalis, cuando los bosques húmedos de al lado están entre los más ricos del mundo en ese grupo. Hay 379 especies de plantas nativas y 59 de ellas sólo viven en el bosque seco; la fuente estima que el 50 por ciento de las plantas del bosque seco puede estar amenazado de extinción y que es probable que varios taxones ya se hayan perdido. Como las distribuciones acá son muy localizadas, cada fragmento que queda tiene valor de conservación propio y no es una repetición del de al lado. En lo que queda, la leucena invasora ya es componente dominante de muchos parches.',
    fauna: 'El endemismo animal no es tan alto como en las selvas húmedas de la misma isla, pero algunos grupos de invertebrados -caracoles terrestres entre ellos- tienen especies restringidas sólo al bosque seco. La fuente ilustra la ecorregión con la paloma frutera de vientre rojo, el oruguero de Nueva Caledonia y el mielero pardo oscuro. Las causas de pérdida y degradación que enumera están en un orden que importa para esta ficha: el desmonte para ganadería, los incendios de origen humano que entran desde afuera, el ramoneo del ganado vacuno y del ciervo rusa introducido, y las plantas y animales invasores. La hormiga de fuego pequeña, Wasmannia auropunctata, se extendió por muchos de los parches de bosque seco y produjo pérdida generalizada de invertebrados nativos, interrupción de la polinización y riesgo para las aves que anidan. Fuera de un área protegida en Numea, la mayor parte de los fragmentos que quedan está en manos privadas, y algunos propietarios trabajan con el programa de conservación La Forêt Sèche para proteger y restaurar los parches.',
    suelos: 'Los tres puntos medidos devuelven Ferralsoles como clase más probable, con 31, 24 y 23 por ciento, y Acrisoles pisando con 22 por ciento en Bourail: suelos tropicales muy lavados, con la fertilidad química en el mínimo y la biológica en la hojarasca. La fuente atribuye la singularidad de la flora de la isla a la combinación de aislamiento, relieve complejo y suelos, sin detallar qué suelos, y esta app no completa el detalle con lo que se sabe de otras partes de la isla: el carácter ultramáfico de los macizos del sur de Grande Terre es conocido y no está verificado para esta banda occidental en particular, así que no se afirma acá. Lo que sí se mide es un régimen de lluvia que cambia el diseño respecto de los otros bosques secos del bioma: el mes más seco tiene de 35 a 49 milímetros, no cero, y la cuenta de meses por debajo de 60 da dos en Bourail, tres en Numea y cinco en Koné. No hay un período sin agua que haya que atravesar; hay un déficit suave y largo de agosto a noviembre, con la lluvia máxima en marzo, que es la firma del ciclón. Las alturas medidas, 21, 22 y 133 metros, son de la planicie costera, con lo cual la cordillera que produce la sombra no está en la muestra: el gradiente desde la costa hasta el pie de la sierra es el que habría que relevar en un predio concreto.',
    saberes: [],
    especies: [
      'Gaïac (Acacia spirorbis)',
      'Cícada de Nueva Caledonia (Cycas circinalis)',
      'Ixora de Margaret (Ixora margaretae)',
      'Paloma frutera de vientre rojo (Ptilinopus greyi)',
      'Oruguero de Nueva Caledonia (Analisoma anale)',
    ],
    aptitud: [
      { uso: 'pasturas', delta: -25, razon: 'El vuelco más fuerte de este lote, y no es una opinión sobre el pastoreo: es lo que la fuente identifica como primera causa de que de este ecosistema quede menos del dos por ciento. Enumera el desmonte para ganadería, el ramoneo del ganado y del ciervo rusa introducido, y los incendios de origen humano, que en un paisaje ganadero son la herramienta de renovación del pasto. Sobre Ferralsoles lavados, el pasto que queda después de abrir el bosque es lo único que el suelo sostiene, de modo que la conversión es de ida. Y hay un agravante que no está en los otros bosques secos: las distribuciones de las plantas acá son muy localizadas y el 50 por ciento de la flora del bosque seco puede estar amenazada, así que cada hectárea convertida puede llevarse una especie entera y no una fracción de población.' },
      { uso: 'huerta', delta: -5, razon: 'Afloja el -10 del bioma porque acá la premisa del bioma no se cumple. El bioma dice que sin riego o cosecha de agua la huerta queda parada varios meses del año; en los tres puntos medidos el mes más seco tiene de 35 a 49 milímetros y los meses por debajo de 60 son dos en Bourail y tres en Numea, con un semestre húmedo de apenas 66 a 72 por ciento, el reparto más parejo de las diez entradas del bioma. Lo que sí hay es un déficit suave y prolongado de agosto a noviembre, que se resuelve con reserva chica y buen mulch antes que con obra grande. El límite real no es el agua sino el suelo: Ferralsoles y Acrisoles muy lavados, donde la huerta se construye con materia orgánica y no se hereda del perfil.' },
      { uso: 'reserva', delta: 30, razon: 'El bioma no declara reserva y acá va el techo del catálogo, con el argumento más directo de todo el lote: queda menos del dos por ciento del ecosistema, 59 especies de plantas no viven en ningún otro lado, el 50 por ciento de la flora del bosque seco puede estar amenazada de extinción y es probable que ya se hayan perdido taxones. La fuente lo cierra con una frase que es también una regla de diseño: dado que las distribuciones son muy localizadas, cada fragmento de bosque seco que queda tiene valor de conservación. Eso cambia qué significa proteger: no es reservar un área grande representativa, es no perder ninguno de los parches chicos, y la mayoría están en manos privadas. El programa La Forêt Sèche es la vía que la fuente nombra para hacerlo con los propietarios.' },
      { uso: 'forestal', delta: -20, razon: 'El bioma no declara forestal. Un bosque de 5 a 15 metros sobre Ferralsoles lavados, del que queda menos del dos por ciento y cuya flora está la mitad amenazada, no es un recurso maderero: es un remanente. Y el riesgo específico de plantar acá es la invasión, que ya ocurrió: la leucena es hoy componente dominante de muchos parches, así que introducir una leñosa de rápido crecimiento en este paisaje tiene antecedente documentado de en qué termina. Lo que la fuente propone es lo contrario de un rodal: restaurar hábitat nativo trabajando con los propietarios privados y reintroducir especies raras donde se pueda.' },
    ],
    fuentes: [ONE_EARTH_164, MURPHY_LUGO, NASA_POWER, SRTM, SOILGRIDS, WRB, RESOLVE],
  },

  // ID · ECO_ID 165 · bioma 2 · confianza alta
  sumba_caducifolio: {
    id: 'sumba_caducifolio',
    nombre: 'Bosque caducifolio de Sumba',
    emoji: '🦜',
    color: '#B08A52',
    resumen: 'Una sola isla, 10.761 kilómetros cuadrados medidos contra 10.790 declarados, con el 99,96 por ciento en un parche único: es la entrada más compacta del bioma. Sumba es un fragmento de corteza continental australiana de unos veinte millones de años, separado del continente con su biota adentro, y eso explica que una isla chica tenga doce aves endémicas o casi endémicas sobre 180. Los dos puntos verificados adentro miden 1.037 milímetros con seis meses por debajo de 60, dentro del rango publicado del bioma, y traen de regalo una advertencia de método: los dos devuelven exactamente los mismos valores mensuales, porque la celda de NASA POWER es de 0,5 por 0,625 grados y los dos caen adentro de la misma. En una isla de este tamaño, dos coordenadas distintas pueden ser una sola medición de clima; las alturas sí difieren -295 y 639 metros- porque ésas vienen de un modelo de 30 metros. El objetivo de conservación es 29 por ciento y el nivel de protección 3 sobre 10.',
    vegetacion: 'El bosque monzónico caducifolio cubría la mayor parte de la isla, con selva lluviosa siempreverde de tierras bajas en las laderas más húmedas de la costa sur, que es donde todavía queda. El sándalo, Santalum, fue un elemento común de estos bosques y hoy no lo es. Los bosques espinosos secos fueron eliminados en gran medida por el fuego. Hoy dominan la sabana y el pastizal, con los bosques remanentes en las quebradas y en la costa sur, y lo que mantiene el estado actual es una combinación de dos cosas que la fuente nombra juntas: los fuegos encendidos y el pastoreo sostienen las sabanas de casuarina y de eucalipto resistentes al fuego. La fuente agrega una afirmación que, si se confirmara, sería de las más importantes que este catálogo puede trasladar a un diseño: «The wet season is believed to be contracted from six months to three months due to widespread forest loss». Va escrita como la fuente la escribe, en potencial y atribuida -es una creencia que la fuente recoge, no una medición que publique-, y hay que leerla junto con lo que esta app sí midió: la climatología de 1991 a 2020 ya es la del paisaje deforestado, no la del bosque.',
    fauna: 'Diecisiete mamíferos, sobre todo murciélagos y roedores, y ninguno exclusivo de la isla. La avifauna, en cambio, es muy distintiva, con influencias asiáticas y australianas: 180 aves de las que 12 son endémicas o casi endémicas, un nivel alto para el tamaño de la isla, entre ellas el torillo de Sumba, la paloma frutera de nuca roja, el ninox de Sumba, el suimanga pechialbaricoque y el cálao de Sumba, que la fuente elige como especie emblema por su garganta azul abultada. La mayoría de las endémicas depende fuertemente del hábitat forestal que queda, que es el dato que convierte a los fragmentos en algo más que paisaje. Dos bloques mayores de bosque están protegidos en los parques nacionales Manupeu Tanadaru y Laiwangi Wanggameti, los dos sobre terreno escarpado de la costa sur, y los parches chicos repartidos por la isla fueron identificados en 18 áreas clave para la biodiversidad que conservan valor para las poblaciones de varias endémicas y para otra biota de bosque húmedo. La prioridad que la fuente pone primero es incorporar los bloques grandes de bosque costero del sur, al sur de Kabanda, a la red de áreas protegidas.',
    suelos: 'Los dos puntos devuelven suelos de lavado tropical con probabilidades parejas y bajas: Ferralsoles con 26 por ciento en el centro, y en el este un empate casi exacto entre Acrisoles con 19 y Cambisoles y Ferralsoles con 18. Ese empate es informativo en sí mismo: significa que la fuente de suelo no distingue, y que en un predio concreto de Sumba la clase hay que verla en el perfil. Para el diseño las tres convergen en lo mismo -fertilidad química baja, ciclo en la hojarasca- con una diferencia que vale: el Cambisol conserva minerales meteorizables y el Ferralsol no. El régimen térmico es el de isla tropical, con amplitud de 3,5 grados y mínima absoluta del mes más frío de 19,2: no hay frío que diseñar. Lo que hay que diseñar es la seca de julio a septiembre, con 12, 7 y 12 milímetros medidos, y la intensidad de la lluvia de enero y febrero, 198 y 191 milímetros sobre un paisaje de sabana quemada donde el suelo queda expuesto justo antes de que empiece a llover. Esa secuencia -seca larga, suelo desnudo por fuego, lluvia concentrada- es el mecanismo por el que una isla de sabana pierde perfil, y es el que hay que cortar antes que cualquier otra cosa.',
    saberes: [],
    especies: [
      'Sándalo (Santalum album)',
      'Cálao de Sumba (Rhyticeros everetti)',
      'Ninox de Sumba (Ninox rudolfi)',
      'Torillo de Sumba (Turnix everetti)',
      'Suimanga pechialbaricoque (Cinnyris buettikoferi)',
    ],
    aptitud: [
      { uso: 'pasturas', delta: -10, razon: 'Da vuelta el +10 del bioma. El pastoreo acá no es una actividad sobre el paisaje: es, junto con el fuego, lo que mantiene el paisaje actual. La fuente lo dice en una sola frase -los fuegos encendidos y el pastoreo sostienen las sabanas de casuarina y eucalipto resistentes al fuego- y nombra el manejo activo de las quemas como segunda prioridad de conservación de la isla. La sabana que se pastorea es el resultado de haber quemado el bosque, y cada ciclo de quema la hace más estable. El número no baja más porque el pastoreo es la economía del lugar y porque, a diferencia de Nueva Caledonia, acá lo que está en juego no es el dos por ciento final: hay dos parques nacionales con bloques grandes y 18 áreas clave identificadas. Lo que decide es si el rodeo necesita fuego.' },
      { uso: 'huerta', delta: -10, razon: 'Mantiene el -10 del bioma, y la razón es la que el bioma da: con 1.037 milímetros y seis meses por debajo de 60 -julio, agosto y septiembre con 12, 7 y 12 milímetros medidos-, sin agua guardada la huerta queda parada un tercio del año. Lo que esta ficha agrega es un dato de contexto que cambia cómo se planifica: la fuente recoge la afirmación de que la estación húmeda se habría contraído de seis meses a tres por la pérdida masiva de bosque. No se usa como número, porque la fuente no lo publica como medición, pero sí como advertencia de dirección: la serie climática de 1991 a 2020 que esta app consulta ya es la del paisaje deforestado, de modo que no hay un promedio histórico más generoso al que volver y el dimensionado de la reserva se hace sobre lo medido.' },
      { uso: 'reserva', delta: 25, razon: 'El bioma no declara reserva. Doce aves endémicas o casi endémicas sobre 180 es un nivel alto para una isla de 10.761 kilómetros cuadrados, y la fuente aclara que la mayoría depende fuertemente del hábitat forestal remanente, que es lo que convierte a cada parche en hábitat y no en paisaje. El objetivo de conservación es 29 por ciento contra un nivel de protección de 3 sobre 10. No llega al techo porque hay con qué trabajar: dos parques nacionales con los bloques grandes del sur y 18 áreas clave identificadas que la fuente considera que retienen valor. La acción concreta que señala es incorporar los bosques costeros del sur de Kabanda, que son los que todavía están afuera.' },
      { uso: 'forestal', delta: -10, razon: 'El bioma no declara forestal. Acá hay un antecedente que vale más que cualquier proyección: el sándalo era un componente común de los bosques de Sumba y dejó de serlo. Un recurso de alto valor y crecimiento lento, en una isla, se extrae una vez. Hoy lo que gobierna la dinámica es el fuego -los bosques espinosos secos fueron eliminados en gran medida por quema y la casuarina resistente al fuego ocupó el lugar-, de modo que plantar un rodal sin resolver primero el régimen de quemas es plantar para que se queme. Lo que la fuente propone es restaurar hábitat natural para ampliar y conectar los parches de bosque húmedo que quedan.' },
    ],
    fuentes: [ONE_EARTH_165, MURPHY_LUGO, NASA_POWER, SRTM, SOILGRIDS, WRB, RESOLVE],
  },

  // ID TL · ECO_ID 166 · bioma 2 · confianza alta
  timor_wetar_caducifolio: {
    id: 'timor_wetar_caducifolio',
    nombre: 'Bosque caducifolio de Timor y Wetar',
    emoji: '🪶',
    color: '#9C7A4A',
    resumen: 'Timor, Wetar y varias islas menores de Nusa Tenggara y Maluku: 33.528 kilómetros cuadrados medidos, con el 85,8 por ciento en el parche de Timor. Acá la superficie que publica la fuente no sirve para verificar nada, y es la segunda vez que este catálogo lo encuentra: declara 29.602 miles de hectáreas, o sea 296.020 kilómetros cuadrados, 8,8 veces el polígono, mientras la medición propia coincide con el campo de área del propio dataset de RESOLVE dentro del 0,2 por ciento y las otras nueve entradas de este bioma cierran todas dentro del uno por ciento. La anomalía se informa y no se explica: no hay tercera fuente accesible que arbitre, y el caso simétrico -el ECO_ID 718, que declaraba 7,4 veces menos- enseñó que la cifra publicada no es una verificación. Cuatro puntos adentro miden 884 a 1.340 milímetros con seis o siete meses por debajo de 60. La fuente aporta el número que mejor describe el régimen de lluvia de la región, y no es un total: Moa, en las islas Leti, recibe una media de 1.329 milímetros repartidos en sólo sesenta y seis días del año. Son veinte milímetros por día de lluvia. Es la ecorregión con más aves de cualquier bosque seco tropical del Indo-Pacífico: 229.',
    vegetacion: 'El clima es seco y lo más xérico son las montañas de Timor. En las áreas de menor lluvia hay bosque caducifolio seco, bosque siempreverde seco y bosque espinoso; por debajo de los 1.000 metros aparecen Sterculia foetida, Calophyllum teysmannii y Aleurites moluccana, y los bosques monzónicos de tierras bajas están dominados por Pterocarpus indicus. La selva semisiempreverde ocurre en las laderas del sur y en las islas Damar. En el estrato arbustivo hay verbenáceas, rubiáceas y euforbiáceas, y entre las hierbas Tacca palmata, el parásito de raíz Balanophora fungosa y orquídeas terrestres como Corymborkis. Hay rodales naturales de Eucalyptus urophylla y de sándalo, Santalum album, y ese «naturales» importa: el eucalipto acá es nativo, no una plantación. Las sabanas, en cambio, son en gran medida antrópicas y sostienen palma, eucalipto, acacia y casuarina. La tala histórica de sándalo y la roza y quema para agricultura y pastura removieron la mayor parte del bosque original; los bosques monzónicos y más secos quedan sólo en parches dispersos, con algo de bosque más húmedo en las cumbres, y buena parte de lo que queda está degradado bajo sabanas y pastizales de casuarina y eucalipto resistentes al fuego.',
    fauna: 'Doscientas veintinueve especies de aves, el número más alto de cualquier ecorregión de bosque seco tropical del Indo-Pacífico, y 35 endémicas o casi endémicas, de las que 23 son exclusivas de la ecorregión y tres viven sólo en Wetar, más un género endémico entero, Buettikoferella. La mayoría de esas aves prefiere bosque monzónico y semisiempreverde intacto, que es la razón por la que la degradación pesa más que la superficie. Hay 38 mamíferos, cinco endémicos o casi, entre ellos el zorro volador de las Molucas y el murciélago de herradura de Canut, y la pitón de Timor, manchada de castaño sobre tostado, es exclusiva de la isla. La fuente ilustra la ecorregión con el lorito iris y el higuero de Timor, de ojo rojo, y anota que Wetar tiene su propio higuero. Hay 24 áreas protegidas, todas relativamente chicas y puestas sobre terreno accidentado: las mayores son la reserva natural de Bekau Huhun en Wetar y, en Timor, el parque nacional Nino Konis Santana -que lleva el nombre del comandante timorense y se escribe sin eñe-, la reserva natural de Mutis Timau y las áreas silvestres protegidas de los montes Matebian y Tatamailau. Hay 23 áreas clave para la biodiversidad, relativamente chicas, que reflejan lo fragmentado del hábitat original.',
    suelos: 'Los cuatro puntos devuelven Lixisoles con 23 por ciento en el oeste de Timor, Cambisoles con 23 en el este, Ferralsoles con 20 en Wetar y ningún dato en Rote, donde SoilGrids no tiene píxel; ese vacío no se rellena. La diferencia entre el Lixisol del oeste y el Ferralsol de Wetar manda en el diseño: el Lixisol tiene arcilla acumulada en el subsuelo con saturación de bases alta, de modo que la fertilidad está y lo que falta es agua; el Ferralsol está lavado y la fertilidad vive en la hojarasca. El dato que más cambia un cálculo de obra en esta ecorregión es el de Moa: 1.329 milímetros en sesenta y seis días significa veinte milímetros por día de lluvia, y una lluvia de esa intensidad sobre suelo descubierto no se infiltra, escurre. Eso vuelve del revés la cuenta habitual: el problema de esta ecorregión no es sólo que falte agua siete meses, es que la que llega lo hace con una energía que se lleva el suelo si el suelo está desnudo, y en un paisaje de sabana quemada lo está justo al final de la seca. Las alturas medidas van de 79 metros en Rote a 1.348 en el este de Timor, y la fuente confirma que lo más xérico son las montañas, no la costa: el punto más alto, a 1.348 metros, mide 968 milímetros, y el de 1.115 metros mide 1.340, así que el gradiente de altura no predice la lluvia acá y el relieve hay que leerlo por exposición y no por cota. La amplitud térmica es de 3,2 a 4,2 grados y la mínima absoluta del mes más frío baja a 12,7 en el este de Timor, a 1.348 metros, que es el único punto del lote insular donde el frío empieza a contar.',
    saberes: [],
    especies: [
      'Sándalo (Santalum album)',
      'Eucalipto de Timor (Eucalyptus urophylla)',
      'Narra (Pterocarpus indicus)',
      'Nuez de la India (Aleurites moluccana)',
      'Lorito iris (Psitteuteles iris)',
      'Pitón de Timor (Malayopython timoriensis)',
    ],
    aptitud: [
      { uso: 'pasturas', delta: -10, razon: 'Da vuelta el +10 del bioma. La fuente pone la quema para pastura entre las causas que removieron la mayor parte del bosque original, junto con la tala de sándalo y la roza para agricultura, y describe el estado resultante: sabanas y pastizales de casuarina y eucalipto resistentes al fuego cubren hoy la mayor parte del paisaje. El motivo por el que el castigo no es más duro es que acá el eucalipto es nativo y hay rodales naturales, de modo que la sabana arbolada no es toda conversión; el motivo por el que no se sostiene el +10 es el dato de Moa. Con la lluvia concentrada en sesenta y seis días, el suelo descubierto al final de la seca recibe veinte milímetros por día: el error de carga no se paga en kilos de carne, se paga en perfil, y se paga en la primera lluvia.' },
      { uso: 'huerta', delta: -5, razon: 'Afloja el -10 del bioma. Hay cinco meses de lluvia fuerte -el semestre húmedo concentra del 88 al 94 por ciento- y sobre los Lixisoles del oeste de Timor, con saturación de bases alta, la fertilidad acompaña. Lo que queda del castigo son los seis o siete meses por debajo de 60 milímetros, con agosto y septiembre en 3 a 11 milímetros según el punto: la huerta de la seca es huerta de reserva, y la reserva hay que dimensionarla contra esos dos meses y no contra el promedio. El dato de Moa cambia además cómo se capta esa agua: con veinte milímetros por día de lluvia, la captación de techo rinde mucho en poco tiempo y el problema pasa a ser el volumen de almacenamiento, no la superficie de captación.' },
      { uso: 'reserva', delta: 25, razon: 'El bioma no declara reserva. Son 229 especies de aves -el número más alto de cualquier bosque seco tropical del Indo-Pacífico- con 35 endémicas o casi, 23 de ellas exclusivas de la ecorregión, tres sólo en Wetar y un género endémico completo; hay además cinco mamíferos endémicos y una pitón exclusiva de Timor. El objetivo de conservación es 37 por ciento y el nivel de protección 3 sobre 10. Lo que define el número es un sesgo que la fuente describe con claridad: las 24 áreas protegidas son todas chicas y están puestas sobre terreno accidentado, mientras la mayoría de las aves prefiere bosque monzónico y semisiempreverde intacto, que es el de abajo. Las 23 áreas clave identificadas son la vía que la fuente propone, y pide priorizar las que representan tipos de hábitat distintos y ofrecen dosel cerrado.' },
      { uso: 'forestal', delta: -15, razon: 'El bioma no declara forestal, y acá el antecedente está escrito: la tala histórica de sándalo es una de las tres causas de que el bosque original ya no esté. Santalum album crece lento, vale mucho y se extrae una vez; es el caso de libro de un recurso que no vuelve. Lo que hace a esta ecorregión distinta de las otras del lote es que tiene rodales naturales de Eucalyptus urophylla, y eso abre una posibilidad y una trampa a la vez: el eucalipto nativo puede manejarse, pero la mayor parte de la sabana de eucalipto y casuarina que hoy cubre el paisaje es producto del fuego, no un bosque. La diferencia entre manejar un rodal natural y legitimar una sabana quemada se mide en si el dosel cierra, y la prioridad que la fuente pone primero es el control del fuego.' },
    ],
    fuentes: [ONE_EARTH_166, MURPHY_LUGO, NASA_POWER, SRTM, SOILGRIDS, WRB, RESOLVE],
  },

  // FJ · ECO_ID 635 · bioma 2 · confianza alta
  fiji_bosque_seco: {
    id: 'fiji_bosque_seco',
    nombre: 'Bosque seco de Fiji',
    emoji: '🦎',
    color: '#8FA06B',
    resumen: 'Las tierras bajas del noroeste de Viti Levu y de Vanua Levu, a sotavento de las montañas, más islas chicas de los grupos Yasawa y Lau: 6.905 kilómetros cuadrados medidos contra 6.930 declarados. Acá «seco» es un adjetivo relativo y conviene decirlo antes que nada, porque el bioma supone otra cosa: los dos puntos verificados adentro miden 1.779 y 1.904 milímetros, con un solo mes por debajo de 60 y cuatro por debajo de 100, y el mes más seco tiene 57 y 58 milímetros. En el rango publicado que define un bosque seco tropical -4 a 6 meses secos- esta ecorregión no entra; es seca comparada con la costa de barlovento de las mismas islas, que recibe mucho más. Lo que sí la define es la historia: la fuente la cuenta entre los bosques más amenazados del Pacífico, con el nivel de protección más bajo de este lote, 1 sobre 10, y una sola isla chica -Yadua Taba- con algún grado de protección. De 310 especies de plantas registradas en el bosque seco, el 96 por ciento es endémico del archipiélago y el 36 por ciento vive sólo en el bosque seco.',
    vegetacion: 'El bosque seco fijiano tiene el dosel más bajo que los bosques húmedos vecinos, los árboles más retorcidos y mucha liana. El dosel suele estar dominado por Dacrydium nidulum y Fagraea gracilipes, y en los bosques más secos mandan Garuga floribunda y Gyrocarpus americanus. Las cícadas antiguas de Fiji están en buena medida restringidas a estos bosques, con Cycas seemannii, y aparecen gimnospermas poco comunes como Podocarpus neriifolius y Gymnostoma vitiense. El sándalo endémico, Santalum yasi, crece en los hábitats más secos. La fuente insiste en un punto que no es obvio: las plantas y los animales del bosque seco no son un subconjunto empobrecido de los del bosque húmedo de al lado, hay especies que sólo viven en la zona seca, y el 36 por ciento de endemismo de bosque seco lo cuantifica. La mayor parte se convirtió hace mucho en sabanas de «talasiga» por quema de estación seca y desmonte, y lo que ocupó el lugar del bosque está nombrado con precisión: caña de azúcar, plantaciones de pino, estancias ganaderas, agricultura de pequeña escala y asentamientos.',
    fauna: 'La iguana crestada de Fiji, verde y crema, es la especie emblema y vive en estos bosques; la iguana bandeada fijiana está en buena medida restringida a los bosques más secos, y el patrón de color de estos lagartos herbívoros varía bastante entre poblaciones de islas distintas. Algunos invertebrados, como ciertos caracoles terrestres del género Placostylus, viven sólo en la zona seca. Quedan unos pocos parches chicos de bosque seco en Vanua Levu, Viti Levu, la isla Yadua Taba, las islas Yadua y algunas islas chicas de los grupos Mamanuca y Yasawa. La fuente advierte que la mayoría de las áreas de bosque seco que quedan sigue sin protección y que hay peligro de que se destruyan por completo, por fuego o por desmonte, antes de que se las releve o se intente salvarlas. Las invasoras -cabras, gatos, ratas, mangostas, cerdos y mainás- degradan el hábitat y depredan sobre las especies nativas, y las aves que anidan en el suelo y los lagartos nativos son los más vulnerables. Las acciones prioritarias que propone son concretas y de escala de isla: proteger la isla Macuata por compra y manejo comunitario, erradicar cabras y ratas de Yadua Taba y cerdos y cabras de Saw-i-Lau y Monu, y asegurar protección comunitaria con control de fuego y de cabras en la península de Vatia, en Viti Levu.',
    suelos: 'Los dos puntos devuelven Ferralsoles como clase más probable -19 por ciento en Viti Levu y 21 en Vanua Levu- con Cambisoles en 14 y 18 y Nitisoles en 14 en Vanua Levu. El Nitisol es la nota buena del lote: es un suelo arcilloso profundo, bien estructurado, de los más fértiles de los trópicos, y su aparición en Vanua Levu con 14 por ciento de probabilidad dice que ahí hay perfiles que sostienen agricultura sin depender de la hojarasca. El Ferralsol de al lado dice lo contrario. Con probabilidades de ese orden, lo que la fuente de suelo está informando es un mosaico, y en un predio concreto la clase se decide con una calicata. El clima medido es el que separa a esta ficha del resto del bioma: 1.779 y 1.904 milímetros, mes más seco de 57 y 58 milímetros, amplitud térmica de 2,9 a 3,4 grados y mínima absoluta del mes más frío de 19 grados. No hay estación sin agua y no hay frío. El déficit que existe es de junio a agosto y es suave. Lo que sí hay, y la historia de la ecorregión lo demuestra, es una estación seca lo bastante marcada como para que el fuego corra: la conversión a talasiga se hizo con quema de estación seca, y eso ocurre con 57 milímetros en el mes más seco igual que con cero.',
    saberes: [],
    especies: [
      'Sándalo de Fiji (Santalum yasi)',
      'Cícada de Seemann (Cycas seemannii)',
      'Yaka (Dacrydium nidulum)',
      'Buabua (Fagraea gracilipes)',
      'Iguana crestada de Fiji (Brachylophus vitiensis)',
      'Iguana bandeada de Fiji (Brachylophus fasciatus)',
    ],
    aptitud: [
      { uso: 'huerta', delta: 5, razon: 'Da vuelta el -10 del bioma, y es el motivo principal por el que esta ficha existe. El bioma dice que sin riego o cosecha de agua la huerta queda parada varios meses del año; acá los dos puntos miden 1.779 y 1.904 milímetros con un solo mes por debajo de 60 y el más seco en 57 y 58, de modo que no hay ningún mes sin agua. El +5 no es entusiasmo: es que al clima favorable se le suma una nota de suelo concreta, la aparición de Nitisoles con 14 por ciento de probabilidad en Vanua Levu, que son de los suelos más fértiles del trópico. Lo que hay que mirar antes de confiarse es el mosaico: al lado del Nitisol hay Ferralsoles lavados con probabilidad parecida, así que el número que importa lo da la calicata y no el mapa. Y la temporada de ciclones -la lluvia máxima es de noviembre a abril- decide el calendario tanto como la lluvia total.' },
      { uso: 'pasturas', delta: -10, razon: 'Da vuelta el +10 del bioma. Las estancias ganaderas están en la lista de lo que reemplazó al bosque seco, junto con la caña de azúcar y las plantaciones de pino, y el mecanismo de la conversión está nombrado: quema de estación seca. Que el mes más seco tenga 57 milímetros no protege de nada, porque para que el fuego corra alcanza con tres o cuatro meses por debajo de 100 y ésos están. A eso se suma la cabra, que aparece en las tres acciones prioritarias que la fuente propone -erradicarla de Yadua Taba, de Saw-i-Lau y de Monu, controlarla en la península de Vatia-, lo que dice qué tan central es el herbívoro introducido en el problema de esta ecorregión. Con 1.800 milímetros hay pasto; lo que no hay es margen para que el pasto se mantenga con fuego.' },
      { uso: 'reserva', delta: 30, razon: 'El bioma no declara reserva y acá va el techo del catálogo por una combinación que no tiene ninguna otra entrada de este lote: de 310 plantas registradas en el bosque seco, el 96 por ciento es endémico del archipiélago y el 36 por ciento vive sólo en el bosque seco; el nivel de protección es 1 sobre 10, el más bajo de las diez; y sólo una isla chica, Yadua Taba, tiene algún grado de protección. La fuente cierra con la frase que fija el número: hay peligro de que estas áreas se destruyan por completo, por fuego o por desmonte, antes de que alguien las releve o intente salvarlas. Proteger acá no es trazar un área grande, es asegurar parches e islas una por una, y la fuente nombra cuáles. El objetivo de conservación que publica es 44 por ciento.' },
      { uso: 'forestal', delta: -15, razon: 'El bioma no declara forestal, y acá el negativo no es por el bosque nativo sino por lo que la plantación ya hizo: las plantaciones de pino están en la lista de lo que reemplazó al bosque seco fijiano, junto con la caña y la ganadería. O sea que en esta ecorregión la forestación no es una alternativa al desmonte, es una de sus formas. El bosque nativo, además, no es material de producción: dosel bajo, árboles retorcidos, mucha liana, y el único árbol de valor comercial real es el sándalo endémico Santalum yasi, que crece en los hábitats más secos, crece lento y es exactamente el tipo de especie que se extrae una vez. Lo que sí tiene sentido es plantar nativas para restaurar parches, que es la dirección de las tres prioridades que la fuente enumera.' },
    ],
    fuentes: [ONE_EARTH_635, MURPHY_LUGO, NASA_POWER, SRTM, SOILGRIDS, WRB, RESOLVE],
  },

  // GU MP · ECO_ID 637 · bioma 2 · confianza alta
  marianas_bosque_seco: {
    id: 'marianas_bosque_seco',
    nombre: 'Bosque seco de las Marianas',
    emoji: '🌀',
    color: '#7D9AA8',
    resumen: 'Un arco de 900 kilómetros en el Pacífico occidental, repartido en 17 parches que suman 1.031 kilómetros cuadrados medidos contra 1.040 declarados: Guam se lleva el 54,5 por ciento y el resto se reparte entre Saipán, Tinián, Rota y las islas volcánicas del norte, hasta Maug a 20,5 grados. Son siete grados de latitud y dos geologías distintas: Guam, la más austral, es la más antigua con 30 millones de años y es caliza alzada, mientras en el norte hay islas volcánicas activas. Cuatro puntos verificados adentro miden 1.110 a 1.484 milímetros con cuatro a seis meses por debajo de 60, dentro del rango publicado del bioma, y con una particularidad de calendario: la seca es de enero a mayo y el máximo de agosto, al revés que en el hemisferio sur y distinto del monzón de las Sondas. La amplitud térmica es de 1,5 a 3,0 grados, de las más bajas que mide este catálogo. El objetivo de conservación es 90 por ciento, el más alto de este lote, con un nivel de protección de 2 sobre 10. Y el factor que ordena todo el diseño no es la lluvia: la fuente dice que las islas experimentan tifones fuertes con regularidad y que eso determina la estructura del bosque.',
    vegetacion: 'Las nueve islas mayores del norte tienen poco bosque por la actividad volcánica reciente, con pastizales y parches de bosque sobre las coladas más viejas; ahí son comunes la casuarina Casuarina equisetifolia, Pisonia grandis, pandanos y el helecho Nephrolepis hirsutula, con parches de bosque de altura con Aglaia mariannensis, Terminalia y Elaeocarpus joga. En las islas del sur, más antiguas, hay bosque sobre caliza -arrecife alzado, makatea- con Pisonia grandis, el árbol del pan nativo Artocarpus mariannensis, el baniano Ficus prolixa, Mammea odorata, Cordia subcordata y Merrilliodendron megacarpus, más Dendrocnide latifolia, Cynometra ramiflora, Intsia bijuga y Erythrina variegata; el género endémico Guamia, con una sola especie, es común en el sotobosque. Sobre los suelos volcánicos del sur, el bosque primario de hoja ancha lo dominan Aglaia mariannensis y Elaeocarpus joga, un endemismo de Micronesia de bayas azules que las aves buscan, y hay pastizales con parches de bosque en las quebradas. Cincuenta y cinco plantas son endémicas de las Marianas. La fuente describe el efecto del tifón sobre la estructura con una frase que es una instrucción de diseño: el bosque es denso, con muchas lianas y pocos árboles emergentes.',
    fauna: 'Veinticinco aves terrestres nativas, 16 exclusivas de las islas y seis de ésas ya extintas: el cuervo de las Marianas, el anteojitos bridado de Rota, el megápodo de Micronesia, el estornino de Micronesia, la salangana de Guam, el carricero ruiseñor, el monarca de Tinián y el anteojitos dorado. El zorro volador de las Marianas es endémico y el de Guam se extinguió. Once gecos y eslizones son nativos. La causa está nombrada sin ambigüedad: la culebra arbórea café llegó y está implicada en la extinción de tres especies de aves en Guam desde su arribo, y se la considera la principal amenaza para la fauna de las Marianas. Los bosques de las islas mayores del sur llevan mucho tiempo modificados por asentamiento, agricultura, quema, las batallas de la Segunda Guerra y la introducción de ganado y de plantas y animales invasores; la mayor parte está cubierta de sabanas de pasto y bosque secundario con muchas especies introducidas, entre ellas Triphasia trifolia, Jatropha gossypifolia, Pithecellobium dulce, Muntingia calabura, Cananga odorata y sobre todo Leucaena leucocephala. Quedan parches de bosque original en Saipán y Rota; en Guam casi todo se eliminó. Hay más de doce áreas protegidas, incluidas las islas del norte Asunción, Maug, Uracas y Guguan completas.',
    suelos: 'Los cuatro puntos devuelven Acrisoles con 17 a 23 por ciento en Guam, Saipán y Rota, y Cambisoles con 15 en Pagán, que es la más joven y volcánicamente activa de las cuatro; aparecen además Histosoles con 8 a 11 por ciento en las tres del sur, que es la firma de materia orgánica acumulada en bolsones. Esa diferencia norte-sur en el suelo acompaña la diferencia de edad geológica que describe la fuente, aunque las probabilidades son bajas y lo que informan es un mosaico. Sobre la caliza alzada, la fuente dice algo que un mapa de suelo no captura: en la roca expuesta las comunidades de plantas crecen en bolsones de suelo dentro de la piedra dura, con muchas especies endémicas. Un predio sobre makatea no tiene un perfil continuo que se pueda arar: tiene cavidades con suelo y roca en el medio, y el diseño se hace sobre eso. El clima medido es notablemente parejo -amplitud térmica de 1,5 a 3,0 grados, mínima absoluta del mes más frío de 22 a 24,4- y la estacionalidad es de lluvia y no de temperatura: la seca de enero a mayo deja marzo en 28 a 37 milímetros según la isla, y agosto llega a 243 a 292. La restricción que manda, sin embargo, no está en esos números: con tifones fuertes regulares, lo que decide si una obra sobrevive es el viento y no la lluvia, y la fuente ya describe qué estructura de bosque resulta de eso.',
    saberes: [],
    especies: [
      'Árbol del pan de las Marianas (Artocarpus mariannensis)',
      'Ifil (Intsia bijuga)',
      'Yoga (Elaeocarpus joga)',
      'Mapunyao (Aglaia mariannensis)',
      'Baniano de Micronesia (Ficus prolixa)',
      'Zorro volador de las Marianas (Pteropus mariannus)',
    ],
    aptitud: [
      { uso: 'pasturas', delta: -20, razon: 'Da vuelta el +10 del bioma. La fuente lo dice sin matices: el ganado vacuno, los cerdos, el ciervo filipino y las cabras introducidos degradan la vegetación en la mayor parte de las islas. En un archipiélago de 1.031 kilómetros cuadrados repartidos en 17 parches, con 55 plantas endémicas y una flora de bolsones sobre caliza, el herbívoro introducido no produce un gradiente de condición como en un continente: produce la pérdida de poblaciones enteras, porque no hay a dónde retroceder. Y la quema está entre las causas históricas de que las islas del sur estén hoy cubiertas de sabana de pasto y bosque secundario. El número no baja más porque las islas mayores del sur ya tienen sabana establecida y ahí el pastoreo no destruye bosque que no existe; lo que no se puede es llevarlo al parche de bosque original, que es lo poco que queda en Saipán y Rota.' },
      { uso: 'huerta', delta: 0, razon: 'Cancela el -10 del bioma en vez de invertirlo, y la cancelación tiene dos mitades. La primera es que la premisa del bioma se cumple a medias: hay 1.110 a 1.484 milímetros, pero la seca de enero a mayo deja marzo en 28 a 37 milímetros, así que sin reserva hay meses parados; eso ya lo dice el bioma y no hace falta repetirlo con otro número. La segunda es la que lo compensa: el suelo. El árbol del pan de las Marianas es nativo y las islas tienen una agricultura de subsistencia antigua sobre estos mismos suelos, con un régimen térmico sin frío -mínima absoluta de 22 a 24,4 grados- y una amplitud de un grado y medio a tres, que permite producir todo el año si hay agua. Cero significa que acá la huerta se decide por el agua guardada y por el reparo del viento, no por el clima medio, y que el tifón es parte del cálculo: una huerta de ciclo largo en esta latitud tiene que poder perderse y volver.' },
      { uso: 'reserva', delta: 30, razon: 'El bioma no declara reserva y acá va el techo del catálogo. El objetivo de conservación que publica la fuente es 90 por ciento, el más alto de las diez entradas del bioma, contra un nivel de protección de 2 sobre 10; de 16 aves terrestres exclusivas de las islas, seis ya están extintas, y el zorro volador de Guam también. La amenaza principal, además, no se maneja con tenencia de tierra: es la culebra arbórea café, implicada en la extinción de tres aves de Guam desde que llegó, y lo que la fuente describe en marcha son programas de control de invasoras y de translocación de especies amenazadas. Eso cambia qué significa proteger acá: la reserva es el envase, pero lo que decide es la bioseguridad entre islas, y por eso las cuatro islas del norte -Asunción, Maug, Uracas y Guguan- están protegidas enteras.' },
      { uso: 'forestal', delta: -10, razon: 'El bioma no declara forestal. Hay maderas valiosas nativas, con el ifil Intsia bijuga a la cabeza, pero el régimen de disturbio no sostiene un turno forestal: la fuente dice que los tifones fuertes son regulares y que la estructura resultante es un bosque denso con muchas lianas y pocos árboles emergentes, o sea que el fuste alto y aislado no es lo que este clima produce ni lo que deja en pie. A eso se suma lo que ya pasó: la mayor parte del bosque de las islas del sur es hoy secundario con muchas introducidas, y una de ellas -Leucaena leucocephala, que la fuente destaca sobre las demás- es precisamente una leñosa de rápido crecimiento. Plantar una especie así acá tiene antecedente de en qué termina. Lo que corresponde es restauración con nativas en los parches que quedan.' },
    ],
    fuentes: [ONE_EARTH_637, MURPHY_LUGO, NASA_POWER, SRTM, SOILGRIDS, WRB, RESOLVE],
  },

  // FM · ECO_ID 638 · bioma 2 · confianza alta
  yap_bosque_seco: {
    id: 'yap_bosque_seco',
    nombre: 'Bosque seco de Yap',
    emoji: '🌴',
    color: '#5E8C6A',
    resumen: 'La entrada más chica del bioma en todo el mundo: 101 kilómetros cuadrados medidos contra 100 declarados, en cuatro parches, con el 97,9 por ciento en el grupo principal de Yap y el resto en islotes al este. Y es la que más se aparta de su propio nombre. El punto verificado adentro mide 2.578 milímetros de lluvia al año, ningún mes por debajo de 100 milímetros -el más seco es marzo con 122-, y una amplitud térmica anual de 0,9 grados, la más baja de este catálogo. Por el rango publicado que define un bosque seco tropical, esto no es uno: es un clima perhúmedo sin déficit. La fuente sí habla de estación seca -«a distinct dry season lasting from January through March»- y no se la contradice: hay tres meses menos lluviosos, de 122 a 140 milímetros, y eso alcanza para que el fuego corra y para que la regeneración del bosque se retrase, que es lo que la fuente observa. Lo que no hay es falta de agua. El objetivo de conservación es 92 por ciento, el más alto de las diez, y el nivel de protección es 0: no hay áreas protegidas legalmente en las islas Yap, y la razón que la fuente da no es desidia sino tenencia, «All land is traditionally owned».',
    vegetacion: 'Queda poco bosque original después de milenios de asentamiento y agricultura de subsistencia: hoy el bosque secundario y muy degradado cubre el 40 por ciento de la superficie terrestre, y las sabanas antrópicas ocupan áreas extensas. La fuente reconstruye el hábitat original como bosque caducifolio de hoja ancha, pantanos, manglares y algunas sabanas naturales limitadas. Los bosques de altura tenían Celtis, Buchanania engleriana, Campnosperma brevipetiolata, Trichospermum ikutai, Garcinia rumiyo, Pentaphalangium volkensii, Terminalia catappa, Pouteria obovata, Pangium edule, Aidia cochinchinensis y Eurya japonica, con arbustos de Psychotria, Crateva, Streblus, Glochidion, Leea, Hibiscus, Polyscias e Ixora. Los bosques sobre caliza expuesta -arrecife alzado erosionado en karst- tienen comunidades propias con muchas endémicas que crecen en bolsones de suelo dentro de la roca dura. El manglar bordea las islas en muchos tramos, con quince especies de árbol y una flora parecida a la de Palaos. Y hay una comunidad que vale nombrar porque es natural y no antrópica: una sabana propia con el arbusto de porte cúbico Myrtella bennigseniana, restringido a las sabanas de Yap y de Guam.',
    fauna: 'Dos aves endémicas -el monarca de Yap, blanco y negro nítido, y el anteojitos oliva de Yap- más cuatro especies de rango restringido compartidas con islas vecinas; el oruguero de Yap podría pasar de subespecie a especie endémica y la gallineta común de Yap podría ser una subespecie amenazada. El zorro volador de Yap es exclusivo de la isla, emparentado de cerca con el de las Marianas, y en el estado de Yap hay dos subespecies endémicas más de murciélago frugívoro, Pteropus mariannensis yapensis y P. m. ulithiensis. Hay eslizones y gecos de amplia distribución, y un geco gigante de Micronesia, Perochirus scutellatus, que sólo está en Ulithi y Kapingamarangi. Pese a su tamaño, Yap tiene varias plantas endémicas: Drypetes yapensis, D. carolinensis, Trichospermum ikutai, Hedyotis fruticosa, Timonius albus, Casearia cauliflora, Serianthes kanehirae variedad yapensis, Garcinia rumiyo, Buchanania engleriana y la Hedyotis falanruwae de flores lavanda. Las amenazas que la fuente nombra son ratas, ratones y gatos asilvestrados, enfermedades exóticas de aves traídas por el gorrión introducido, y la caza de las palomas grandes -como la paloma imperial de Micronesia- y del zorro volador. No hay áreas legalmente protegidas; se nombraron 32 áreas de significación especial para la biodiversidad y cuatro se propusieron como protegidas, de las que la única terrestre es el bosque escolar de Dalipebinau.',
    suelos: 'SoilGrids no tiene dato para el punto medido y no se rellena: en una ecorregión de 101 kilómetros cuadrados el mosaico de ~250 metros se queda sin cobertura, y poner acá la clase de la isla vecina sería inventar. Lo que sí describe la fuente es la distinción que manda en el diseño, y no es una clase de suelo sino un sustrato: por un lado los suelos de las lomas, de topografía suave que llega a unos 175 metros de altura máxima; por otro los bosques sobre caliza expuesta erosionada en karst, donde no hay perfil sino bolsones de suelo dentro de la roca, con comunidades de plantas propias y muchas endémicas. En el karst no se ara ni se nivela: se trabaja cavidad por cavidad, y ésa es también la razón por la que esas comunidades sobrevivieron. El clima medido es perhúmedo y sin ninguna estación de déficit: 2.578 milímetros, mínimo mensual de 122, máximo de 338 en agosto, media de 28,1 grados con amplitud anual de 0,9 y mínima absoluta del mes más frío de 25,1. La restricción no es el agua ni el frío: es el viento. La fuente dice que ocurren tifones fuertes con regularidad, y en una isla de 175 metros de altura máxima eso significa que no hay sotavento donde esconderse.',
    saberes: [],
    especies: [
      'Almendro de playa (Terminalia catappa)',
      'Pangi (Pangium edule)',
      'Garcinia de Yap (Garcinia rumiyo)',
      'Monarca de Yap (Monarcha godeffroyi)',
      'Zorro volador de Yap (Pteropus yapensis)',
    ],
    aptitud: [
      { uso: 'huerta', delta: 10, razon: 'Da vuelta el -10 del bioma, y es el vuelco más grande del lote. El bioma dice que sin riego o cosecha de agua la huerta queda parada varios meses del año; en Yap llueven 2.578 milímetros, el mes más seco tiene 122 y no hay ni uno por debajo de 100. No hay déficit hídrico que atravesar. A eso se suma un régimen térmico que permite producir los doce meses -media de 28,1 grados, amplitud anual de 0,9, mínima absoluta de 25,1- y una agricultura de subsistencia de milenios sobre estas mismas tierras, que es la mejor prueba de aptitud que existe. El +10 no es más alto por dos motivos concretos: el tifón, que puede llevarse un ciclo entero y contra el que no hay sotavento en una isla de 175 metros, y la mitad de la isla que es karst, donde no hay perfil sino bolsones de suelo en la roca. Y falta el dato de suelo: SoilGrids no cubre esta ecorregión, así que la clase hay que verla en el sitio.' },
      { uso: 'pasturas', delta: -15, razon: 'Da vuelta el +10 del bioma y por el motivo contrario al habitual en este bioma: acá no sobra seca, falta. El +10 del bioma se apoya en que el pulso estacional favorece el pastoreo con descanso, y en Yap no hay pulso: con 2.578 milímetros repartidos en doce meses sin déficit, el pastoreo sobre 101 kilómetros cuadrados de isla volcánica y karst significa pisoteo permanente sobre suelo siempre húmedo, que es cómo se compacta un perfil sin que medie sequía. Las sabanas antrópicas que hoy cubren áreas extensas vienen de la quema, y la fuente observa que la seca de tres meses retrasa la regeneración del bosque: el ciclo quema-pasto-quema es el que mantiene esa superficie sin árboles. Y en una isla de este tamaño no hay potrero de descanso que no sea la mitad del territorio de alguien.' },
      { uso: 'reserva', delta: 30, razon: 'El bioma no declara reserva y acá va el techo del catálogo, con la combinación más extrema de las diez: el objetivo de conservación es 92 por ciento y el nivel de protección es 0, porque no hay ni un área legalmente protegida en las islas Yap. La razón que la fuente da es la que cambia la recomendación: toda la tierra es de propiedad tradicional. Entonces la figura que sirve acá no es el parque sino el acuerdo comunitario, y la propia fuente muestra el camino en marcha: 32 áreas de significación especial para la biodiversidad nombradas, cuatro propuestas como protegidas, y la única terrestre entre ellas es un bosque escolar. Lo que hay para cuidar justifica el número por sí solo: diez plantas endémicas y dos aves en 101 kilómetros cuadrados, un zorro volador exclusivo, y comunidades propias en los bolsones de suelo del karst.' },
      { uso: 'forestal', delta: -10, razon: 'El bioma no declara forestal. La lluvia da de sobra para que un árbol crezca rápido, y por eso conviene decir qué es lo que no cierra: los tifones fuertes son regulares y en una isla de 175 metros de altura máxima no hay reparo topográfico, de modo que un rodal de fuste alto es una apuesta a que no pase un tifón en veinte años. Lo segundo es la escala: 101 kilómetros cuadrados con el 40 por ciento ya en bosque secundario degradado no dejan lugar para separar producción de restauración, y lo que la fuente pide es establecer áreas protegidas de base comunitaria. El árbol acá rinde dentro del sistema -el almendro de playa, el pangi, el manglar de quince especies que bordea la isla- y no como rodal aparte.' },
    ],
    fuentes: [ONE_EARTH_638, MURPHY_LUGO, NASA_POWER, SRTM, SOILGRIDS, WRB, RESOLVE],
  },
};

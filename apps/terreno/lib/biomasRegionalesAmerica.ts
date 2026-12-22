/**
 * Fichas regionales de Norteamérica, México, Centroamérica y el Caribe.
 *
 * Salió una vez de _research/ecosistemas-saberes-mesoamerica-norteamerica/
 * fase-1-ecologia/fichas-ecologicas-nuevas.json, que es donde vive la
 * trazabilidad (fuentes, puntos verificados por consulta espacial y nivel de
 * confianza por ficha). Pero **hoy se mantiene a mano**: no quedó ningún script
 * que lo vuelva a escribir, y `cultivos` y `aptitud` se agregaron después del
 * montaje y no existen en el JSON. El encabezado decía "ARCHIVO GENERADO, no
 * editar a mano" y eso ya no era cierto: quien lo respetara no podía corregir
 * nada, y quien intentara regenerarlo no tenía con qué.
 *
 * Si algún día vuelve a haber generador, tiene que arrastrar `cultivos` y
 * `aptitud` desde el paquete, como ya hace el de Sudamérica.
 *
 * `saberes` va vacío a propósito en todas. Los saberes de estas regiones son
 * subnacionales y necesitan geometría propia con procedencia y licencia; viven
 * en la fase 2 del paquete y se montan aparte, en `lib/saberes.ts`, donde no se
 * activan sin geometría con procedencia y licencia. Dejar
 * la lista vacía es la garantía de que no atribuimos prácticas a un pueblo por
 * el solo hecho de que su territorio caiga adentro de una ecorregión.
 */

import type { BiomaFicha } from './biomaTipos';

/**
 * Las fuentes que comparten las cinco fichas de California.
 *
 * Las descripciones oficiales de serie (OSD) son del National Cooperative Soil
 * Survey; el enlace va por SoilWeb de UC Davis porque el sitio propio de la
 * NRCS respondía 404 el 23/11/2026 y SoilWeb sirve una copia con la fecha de
 * revisión a la vista. Son el mejor dato de suelo disponible para estos cinco
 * polígonos: más fino que cualquier ráster global y con la química adentro de
 * la clasificación. Ver `_research/fuentes-suelo-clima/global/`.
 */
const RESOLVE_AMERICA = { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' };
const SOILGRIDS = { label: 'ISRIC — SoilGrids WRB MostProbable (~250 m), muestreado dentro del polígono', url: 'https://files.isric.org/soilgrids/latest/data/wrb/' };
const HENGL = { label: 'Hengl et al. 2017 — SoilGrids250m, PLoS ONE, doi:10.1371/journal.pone.0169748 (precisión y sesgos del mapa WRB)', url: 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0169748' };
const SERIE_SAN_JOAQUIN = { label: 'NRCS — descripción oficial de la serie San Joaquín, suelo oficial de California (duripán de 51 a 102 cm, Abruptic Durixeralf), vía SoilWeb de UC Davis', url: 'https://casoilresource.lawr.ucdavis.edu/sde/?series=san+joaquin' };
const SERIE_DUBAKELLA = { label: 'NRCS — descripción oficial de la serie Dubakella, el suelo serpentínico del Klamath (clase mineralógica magnesic), vía SoilWeb de UC Davis', url: 'https://casoilresource.lawr.ucdavis.edu/sde/?series=dubakella' };
const SERIE_SHAVER = { label: 'NRCS — descripción oficial de la serie Shaver, granítica de la Sierra Nevada (epipedón úmbrico de 50 a 90 cm), vía SoilWeb de UC Davis', url: 'https://casoilresource.lawr.ucdavis.edu/sde/?series=shaver' };
const SERIE_HOLLAND = { label: 'NRCS — descripción oficial de la serie Holland, granítica muy profunda de la Sierra Nevada, vía SoilWeb de UC Davis', url: 'https://casoilresource.lawr.ucdavis.edu/sde/?series=holland' };
const SERIE_AUBURN = { label: 'NRCS — descripción oficial de la serie Auburn, somera del pie de la Sierra (roca de 25 a 70 cm y variación en menos de 3,5 m), vía SoilWeb de UC Davis', url: 'https://casoilresource.lawr.ucdavis.edu/sde/?series=auburn' };
const SERIE_SUR = { label: 'NRCS — descripción oficial de la serie Sur, del rango de Santa Lucía (pendientes de 30 a 85 % y movimiento gravitacional del suelo), vía SoilWeb de UC Davis', url: 'https://casoilresource.lawr.ucdavis.edu/sde/?series=sur' };

const ONE_EARTH_325 = { label: 'One Earth — Bermuda subtropical conifer forests (ecorregión 325, bioregión NA26)', url: 'https://www.oneearth.org/ecoregions/bermuda-subtropical-conifer-forests/' };
const CONIFERS_BERMUDIANA = { label: 'The Gymnosperm Database — Juniperus bermudiana L. (1753): binomio, escamas introducidas, hibridación y reservas', url: 'https://www.conifers.org/cu/Juniperus_bermudiana.php' };
const NORMA_AGUA_BERMUDA = { label: 'Bermuda — Public Health (Water Storage) Regulations 1951 (SR&O 69/1951, revisión de 1989), reglas 3 y 4: captación de techo y capacidad de aljibe, vía FAOLEX de la FAO', url: 'https://faolex.fao.org/docs/pdf/ber49598.pdf' };
const NASA_POWER = { label: 'NASA POWER — climatología mensual 1991-2020, celda de 0,5° × 0,625°, consultada por punto dentro del polígono', url: 'https://power.larc.nasa.gov/' };
const SRTM = { label: 'OpenTopoData — SRTM 30 m, altura consultada por punto', url: 'https://www.opentopodata.org/datasets/srtm/' };

export const BIOMAS_REGIONALES_AMERICA: Record<string, BiomaFicha> = {
  // US · confianza alta
  alaska_costa_taiga: {
    id: 'alaska_costa_taiga',
    nombre: 'Alaska: bosque costero y taiga',
    emoji: '🌲',
    color: '#315E52',
    resumen: 'Desde selva templada lluviosa del sureste y costas del Pacífico hasta taiga interior, turberas, grandes ríos y bosques discontinuos sobre permafrost.',
    vegetacion: 'Sitka spruce, western hemlock, cedros, white y black spruce, abedul, álamo, sauces y tundra arbustiva en transición.',
    fauna: 'Salmón, oso pardo y negro, alce, caribú, castor, águila calva y aves migratorias.',
    suelos: 'Spodosoles muy lavados bajo la selva costera, con un manto orgánico grueso y a veces una capa de hierro cementada que estanca el agua: sin perturbación el bosque se va convirtiendo en turbera solo. Tierra adentro son Gelisoles, y ahí el musgo no es adorno sino el aislante que mantiene el permafrost abajo; si se raspa o se compacta con maquinaria, el hielo se derrite y el terreno se hunde. Lo que manda la temporada no es la temperatura del aire sino la del suelo, que tarda semanas más en despertar.',
    saberes: [],
    especies: [
      'Sitka spruce (Picea sitchensis)',
      'Tsuga occidental (Tsuga heterophylla)',
      'Cedro amarillo (Callitropsis nootkatensis)',
      'Black spruce (Picea mariana)',
      'Abedul de Alaska (Betula neoalaskana)',
      'Álamo balsámico (Populus balsamifera)',
      'Salmón rojo (Oncorhynchus nerka)',
    ],
    cultivos: ['papa', 'cebada', 'avena', 'arandano', 'raigras', 'trebol_blanco'],
    fuentes: [
      { label: 'NOAA — Multiple Knowledge Systems and Subsistence', url: 'https://www.fisheries.noaa.gov/alaska/socioeconomics/multiple-knowledge-systems-and-subsistence' },
      { label: 'ADF&G — Local knowledge of Mulchatna caribou', url: 'https://www.adfg.alaska.gov/index.cfm?adfg=wildlifenews.view_article&articles_id=864' },
      { label: 'USGS — Alaska ecoregions', url: 'https://www.usgs.gov/media/files/ecomap-ecoregions-and-subregions-alaska' },
    ],
  },

  // US · confianza alta
  alaska_tundra_hielo_beringia: {
    id: 'alaska_tundra_hielo_beringia',
    nombre: 'Alaska: tundra, Beringia e hielos de montaña',
    emoji: '❄️',
    color: '#75939A',
    resumen: 'Tundras costeras, llanuras de Beringia, montañas, Aleutianas e icefields donde permafrost, nieve, viento, humedales y hielo marino controlan la vida.',
    vegetacion: 'Cárices, cotton grass, musgos, líquenes, sauces enanos, Dryas y praderas de gramíneas/forbs en Aleutianas.',
    fauna: 'Caribú, buey almizclero, zorro ártico, osos, aves acuáticas y marinas; costa e hielo conectan ecosistemas terrestres y marinos.',
    suelos: 'Gelisoles con una capa activa de treinta a sesenta centímetros sobre permafrost, revuelta por crioturbación: el hielo mezcla los horizontes cada año, y por eso la materia orgánica aparece enterrada en profundidad en vez de arriba. Hay stock de nutrientes, lo que falta es temperatura para liberarlos. La huella de un vehículo en verano rompe el aislante y se vuelve un canal que sigue ensanchándose por décadas. En las Aleutianas no hay permafrost sino ceniza volcánica, y ahí sí hay pradera productiva.',
    saberes: [],
    especies: [
      'Cottongrass (Eriophorum spp.)',
      'Sauce ártico (Salix arctica)',
      'Dryas de ocho pétalos (Dryas octopetala)',
      'Abedul enano (Betula nana)',
      'Caribú (Rangifer tarandus)',
      'Buey almizclero (Ovibos moschatus)',
      'Zorro ártico (Vulpes lagopus)',
    ],
    fuentes: [
      { label: 'NOAA — Multiple Knowledge Systems and Subsistence', url: 'https://www.fisheries.noaa.gov/alaska/socioeconomics/multiple-knowledge-systems-and-subsistence' },
      { label: 'NOAA — Sea ice and Alaska Native community', url: 'https://www.pmel.noaa.gov/arctic-zone/workshop_summary.html' },
      { label: 'USGS — Alaska ecoregions', url: 'https://www.usgs.gov/media/files/ecomap-ecoregions-and-subregions-alaska' },
    ],
  },

  // MX · confianza media
  altiplano_mexicano_matorral: {
    id: 'altiplano_mexicano_matorral',
    nombre: 'Matorrales del Altiplano y Meseta Central',
    emoji: '🌾',
    color: '#9A8B55',
    resumen: 'Cuencas interiores semiáridas del centro-norte de México con matorral xerófilo, pastizal y parches de mezquital entre sierras.',
    vegetacion: 'Nopales, magueyes, mezquites, huizaches, gobernadora, candelilla, yucas y pastos de temporal.',
    fauna: 'Águila real, zorra del desierto, venado, liebres, roedores, reptiles y polinizadores de agaves y cactáceas.',
    suelos: 'Calcisoles con caliche y, sobre todo, tepetate: una capa endurecida de origen volcánico que hace de piso y que en media meseta quedó a la vista cuando se fue el suelo de arriba. Sobre tepetate desnudo no crece nada hasta que se rompe y se le mete materia orgánica, y eso es trabajo de años, no de una campaña. El pH alto deja el hierro y el zinc trabados aunque estén, y en las cuencas cerradas sin salida la sal se acumula. La lluvia es poca y violenta: lo que define el año es dónde se la frena, no cuánto guarda el perfil.',
    saberes: [],
    especies: [
      'Nopal (Opuntia spp.)',
      'Maguey (Agave spp.)',
      'Mezquite (Prosopis spp.)',
      'Huizache (Vachellia farnesiana)',
      'Gobernadora (Larrea tridentata)',
      'Palma china (Yucca filifera)',
      'Candelilla (Euphorbia antisyphilitica)',
    ],
    cultivos: ['maiz_tropical', 'poroto_trepador', 'zapallo_milpa', 'amaranto', 'chile_seco', 'nopal', 'agave', 'mezquite'],
    fuentes: [
      { label: 'FAO — recursos no maderables de zonas áridas mexicanas', url: 'https://www.fao.org/4/j2215s/j2215s08.htm' },
      { label: 'CONABIO — Ecosistemas de México', url: 'https://www.biodiversidad.gob.mx/ecosistemas/ecosismex.html' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // AI, AG, BB, BQ, DM, GD, GP, KN, LC, MF, MQ, MS, BL, SX, VC, VG, VI · confianza alta
  antillas_menores_bosques_humedos_secos: {
    id: 'antillas_menores_bosques_humedos_secos',
    nombre: 'Bosques húmedos y secos de las Antillas Menores',
    emoji: '🌋',
    color: '#397054',
    resumen: 'Arco de islas volcánicas y calizas donde las laderas de barlovento sostienen selvas húmedas y bosque montano, mientras sotaventos y costas tienen bosque seco y matorral.',
    vegetacion: 'Gommier, palmas, helechos arborescentes y epífitas en montañas húmedas; gumbo-limbo, acacias, cactáceas y matorral costero en zonas secas.',
    fauna: 'Loros insulares, murciélagos, ranas, lagartijas y aves marinas muestran alto endemismo y gran vulnerabilidad a invasoras y pérdida de hábitat.',
    suelos: 'Andisoles jóvenes y erosionables en islas volcánicas; calizas someras en islas bajas. Huracanes, pendientes y lluvias intensas favorecen deslizamientos cuando falta cobertura.',
    saberes: [],
    especies: [
      'Gommier (Dacryodes excelsa)',
      'Cacao (Theobroma cacao)',
      'Árbol del pan (Artocarpus altilis)',
      'Coco (Cocos nucifera)',
      'Larouman (Ischnosiphon arouma)',
    ],
    cultivos: ['coco', 'platano', 'name', 'taro', 'arbol_pan', 'cacao', 'cafe', 'batata'],
    fuentes: [
      { label: 'FAO — sistemas agroforestales tradicionales de Dominica', url: 'https://www.fao.org/4/x5656e/x5656e05.htm' },
      { label: 'FAO — recursos forestales y conocimiento Kalinago', url: 'https://www.fao.org/4/x6689e/X6689E13.htm' },
      { label: 'CEPF — Caribbean Islands Ecosystem Profile', url: 'https://www.cepf.net/sites/default/files/cepf-caribbean-islands-ecosystem-profile-december-2020-english.pdf' },
    ],
  },

  // US · confianza alta
  apalaches_bosques_y_rivercane: {
    id: 'apalaches_bosques_y_rivercane',
    nombre: 'Bosques de los Apalaches y Piedmont',
    emoji: '🌳',
    color: '#476B3D',
    resumen: 'Cordillera y piedemonte de bosques templados muy diversos, barrancos húmedos, cumbres frías, ríos y antiguos claros mantenidos por perturbaciones y uso humano.',
    vegetacion: 'Robles, nogales, arces, tulípero, castaño rebrotante, hemlock y rododendros; canebrakes de rivercane ocupan planicies aluviales y riberas abiertas.',
    fauna: 'Oso negro, venado, pavo silvestre, salamandras, peces y mejillones de agua dulce; la conectividad altitudinal ayuda frente al calentamiento.',
    suelos: 'Ultisoles ácidos donde lo que corta la raíz en profundidad es el aluminio, más que la falta de nutrientes: encalar es la primera medida y la que más cambia el resultado. En el Piedmont el algodón del siglo XIX se llevó quince o veinte centímetros de suelo, y lo que hoy se ara es en muchos lotes el horizonte B, esa arcilla roja que compacta y escurre. La riqueza está en las cañadas, donde el coluvio bajado de la ladera es profundo y fresco: ahí está el bosque más diverso y también la mejor tierra.',
    saberes: [],
    especies: [
      'Robles (Quercus spp.)',
      'Tulípero (Liriodendron tulipifera)',
      'Arce azucarero (Acer saccharum)',
      'Castaño americano (Castanea dentata)',
      'Tsuga (Tsuga canadensis)',
      'Poro silvestre (Allium tricoccum)',
      'Rivercane (Arundinaria gigantea)',
    ],
    cultivos: ['arce_azucarero', 'manzano', 'castano', 'maiz_tropical', 'poroto_trepador', 'zapallo_milpa', 'arandano', 'avena'],
    fuentes: [
      { label: 'NPS — Rivercane', url: 'https://home.nps.gov/articles/000/rivercane.htm' },
      { label: 'NPS — Native influence on Blue Ridge', url: 'https://www.nps.gov/blri/learn/historyculture/native-american-culture-and-influence.htm' },
      { label: 'EPA — Ecoregions of North America', url: 'https://www.epa.gov/eco-research/ecoregions-north-america' },
    ],
  },

  // BS, TC · confianza base_ecologica
  bahamas_pinares_manglares: {
    id: 'bahamas_pinares_manglares',
    nombre: 'Pinares y manglares de Bahamas',
    emoji: '🏝️',
    color: '#4E8063',
    resumen: 'Islas calizas bajas con pinares abiertos en las islas mayores, monte bajo, humedales de marea y manglares muy expuestos a huracanes y salinidad.',
    vegetacion: 'Pino caribeño var. bahamensis, palmas, matorral de coppice y cuatro especies principales de mangle según elevación e hidroperiodo.',
    fauna: 'Loro de Bahamas, reptiles, murciélagos, aves migratorias, peces juveniles, langostas y caracoles marinos dependen del vínculo tierra-humedal-arrecife.',
    suelos: 'Extremadamente someros sobre caliza, alcalinos y con poca agua dulce almacenada. El tránsito y el fuego severo dañan raíces; en manglar, cualquier cambio de flujo tiene efectos rápidos.',
    saberes: [],
    especies: [
      'Pino de Bahamas (Pinus caribaea var. bahamensis)',
      'Palma de sabal (Sabal palmetto)',
      'Mangle rojo (Rhizophora mangle)',
      'Mangle negro (Avicennia germinans)',
      'Cocoplum (Chrysobalanus icaco)',
    ],
    cultivos: ['coco', 'batata', 'name', 'guandul', 'chile_seco', 'maiz_tropical', 'sisal'],
    fuentes: [
      { label: 'CEPF — Caribbean Islands Ecosystem Profile', url: 'https://www.cepf.net/sites/default/files/cepf-caribbean-islands-ecosystem-profile-december-2020-english.pdf' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // MX · confianza base_ecologica
  baja_california_desiertos_y_sierras: {
    id: 'baja_california_desiertos_y_sierras',
    nombre: 'Desiertos, oasis y sierras de Baja California',
    emoji: '🌵',
    color: '#B38A54',
    resumen: 'Península árida con planicies pedregosas, dunas, oasis, costas del golfo y sierras que sostienen bosques secos o pino-encino como islas biogeográficas.',
    vegetacion: 'Cardones, cirios, torotes, agaves, yucas y gobernadora; en oasis aparecen palmas y vegetación riparia, y en Sierra de la Laguna bosques secos y pinares aislados.',
    fauna: 'Borrego cimarrón, berrendo peninsular, venado bura, reptiles y aves endémicas; oasis y aguadas concentran biodiversidad y son extremadamente vulnerables.',
    suelos: 'Aridisoles y arenas sin desarrollo sobre abanicos aluviales, muchos de ellos salinos cerca de la costa, y una costra biológica viva que es lo único que sostiene la superficie entre planta y planta: se rompe de una pasada y tarda décadas en rehacerse. El suelo profundo está sólo en los oasis del fondo de los arroyos, y ahí está toda la agricultura de la península; depende de una napa somera que el bombeo baja sin que se note hasta que la palmera se seca. En la Sierra de la Laguna el granito da un suelo grueso que sostiene un pinar aislado.',
    saberes: [],
    especies: [
      'Cardón (Pachycereus pringlei)',
      'Cirio (Fouquieria columnaris)',
      'Torote (Bursera microphylla)',
      'Gobernadora (Larrea tridentata)',
      'Palma de taco (Washingtonia robusta)',
      'Damiana (Turnera diffusa)',
      'Pino piñonero (Pinus cembroides)',
    ],
    cultivos: ['datilera', 'granado', 'olivo', 'vid', 'cebolla', 'nopal', 'agave', 'mezquite'],
    fuentes: [
      { label: 'CONABIO — Ecosistemas de México', url: 'https://www.biodiversidad.gob.mx/ecosistemas/ecosismex.html' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // MX · confianza media
  balsas_jalisco_bosques_secos: {
    id: 'balsas_jalisco_bosques_secos',
    nombre: 'Bosques secos de Balsas y Jalisco',
    emoji: '🍂',
    color: '#9B7443',
    resumen: 'Selvas bajas caducifolias de valles y costa del Pacífico con estación seca marcada y fuerte recambio florístico entre cuencas.',
    vegetacion: 'Copales y cuajiotes, pochote, parota, cactáceas columnares y leguminosas; gran parte pierde hojas durante la sequía.',
    fauna: 'Jaguar, ocelote, venado, iguana negra, murciélagos y aves endémicas del Pacífico mexicano.',
    suelos: 'Leptosoles y Regosoles pedregosos en ladera, con Vertisoles y aluviales en los valles. Son suelos de poco perfil que dependen por completo de la hojarasca: la selva baja pasa medio año sin hojas y lo que la sostiene es esa manta seca, que amortigua el primer aguacero del temporal. Si se junta o se quema, la lluvia de junio se lleva el suelo de un año en una tarde. En el Balsas se suman pendientes largas sin quiebre, que es la peor geometría posible.',
    saberes: [],
    especies: [
      'Copales y cuajiotes (Bursera spp.)',
      'Parota (Enterolobium cyclocarpum)',
      'Pochote (Ceiba aesculifolia)',
      'Cuachalalate (Amphipterygium adstringens)',
      'Tepehuaje (Lysiloma acapulcense)',
      'Amate (Ficus insipida)',
      'Pitaya (Stenocereus spp.)',
    ],
    cultivos: ['maiz_tropical', 'poroto_trepador', 'zapallo_milpa', 'chile_seco', 'cana_azucar', 'agave', 'gliricidia', 'vetiver'],
    fuentes: [
      { label: 'CONABIO — La milpa', url: 'https://www.biodiversidad.gob.mx/diversidad/sistemas-productivos/milpa' },
      { label: 'CONABIO — Ecosistemas de México', url: 'https://www.biodiversidad.gob.mx/ecosistemas/ecosismex.html' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // BZ, GT, HN, NI, CO · confianza media
  // UK · Bermuda · confianza media
  bermuda_cedro_subtropical: {
    id: 'bermuda_cedro_subtropical',
    nombre: 'Bosque subtropical de cedro de Bermuda',
    emoji: '🌲',
    color: '#4E7A5C',
    resumen: 'Más de 150 islas de caliza en media luna a 1.070 km de Cabo Hatteras, con el bosque de cedro endémico reducido a restos y una superficie más chica que la celda de las fuentes globales que la describen.',
    vegetacion: 'El dosel original era cedro de Bermuda —un enebro endémico— con palmito y olivillo, también endémicos. Hoy queda cerca del 10 por ciento de la vegetación nativa: de unas mil plantas vasculares sólo 165 son nativas y quince endémicas. Entre 1946 y 1951, dos insectos escama llegados del continente norteamericano antes de 1942 mataron el grueso de los cedros que quedaban, y la reforestación con una cepa resistente devolvió la especie a cerca del diez por ciento de su abundancia anterior. Cuánto murió exactamente es una pregunta con dos respuestas publicadas que nadie concilió: la fuente de la ecorregión da el 95 por ciento entre 1946 y 1951, y la fuente botánica cita además un 90 por ciento ya en 1955 y un 99 en 1978, de modo que la cifra que se use depende de cuál se cite y conviene no promediarlas. La fuente de la ecorregión no publica un solo nombre latino, así que acá sólo lleva binomio lo que se pudo verificar en una fuente botánica: el palmito, el olivillo y los mangles se nombran como ella los nombra. El mangle blanco no está presente; sí el negro, el rojo y el botoncillo, en parches chicos y dispersos.',
    fauna: 'Dos aves endémicas, un reptil, cinco murciélagos nativos y ningún anfibio nativo. El petrel de Bermuda, la cahow, se dio por extinto a mediados del siglo XVII por la caza y por los cerdos introducidos, y se lo redescubrió en 1951; su recuperación viene con retrocesos por marejadas de tormenta. Los endemismos que casi nadie cuenta son los chicos: cuarenta musgos, diez líquenes, al menos cuarenta y un insectos y más de una docena de otros invertebrados, y de esos insectos ya se extinguieron al menos dieciséis en el último siglo.',
    suelos: 'Caliza coralina porosa formada de arena calcárea arrastrada por el viento, sobre un pedestal volcánico de la dorsal medioatlántica; el suelo es somero, alcalino y derivado de esa caliza, en laderas. Lo que hay que saber antes de excavar acá no es el perfil: es que la isla es más chica que la resolución de las fuentes globales que esta app consulta. Los seis puntos medidos adentro del polígono caen en sólo dos celdas de NASA POWER, así que el clima no distingue un extremo de la isla del otro; SoilGrids devuelve su clase más probable con 12 a 21 por ciento de probabilidad —Luvisoles en Devonshire, Cambisoles en los otros tres— sobre píxeles de 250 metros cuya mayoría es océano, y en los dos puntos del noreste devuelve las clases sin ninguna probabilidad asociada, que es el caso de no haber dato y no una predicción; y la fuente publica la superficie redondeada a miles de hectáreas, de modo que para una ecorregión de este tamaño su propia cifra viene con un redondeo de más o menos el doce por ciento. Medimos 37 kilómetros cuadrados en tres parches contra los 40 declarados, y esa diferencia cae adentro del redondeo de la fuente, no en nuestra medición. Queda una cosa que no es del suelo mineral: las turberas del interior pasaron de 1,16 kilómetros cuadrados en 1900 a unos 0,48.',
    saberes: [],
    especies: [
      'Cedro de Bermuda (Juniperus bermudiana)',
      'Cedro rojo del este, introducido e hibridante (Juniperus virginiana)',
      'Palmito de Bermuda, endémico',
      'Olivillo de Bermuda, endémico',
      'Mangle negro, mangle rojo y botoncillo',
      'Casuarina, introducida',
    ],
    cultivos: ['cebolla', 'papa', 'batata', 'platano', 'naranjo', 'higuera'],
    aptitud: [
      { uso: 'reserva', delta: 30, razon: 'Mantiene el +30, que es el techo del catálogo, y lo pide el recuento: queda cerca del 10 por ciento de la vegetación nativa, el árbol que le da nombre al bioma está en peligro crítico, las turberas interiores se redujeron a 0,48 de 1,16 kilómetros cuadrados y ya se extinguieron al menos dieciséis insectos endémicos. La fuente no publica porcentaje protegido; describe las áreas protegidas como limitadas en superficie pero completas y bien gestionadas, y la fuente botánica cuenta doce reservas naturales que suman unas 48 hectáreas.' },
      { uso: 'forestal', delta: -30, razon: 'Baja el +15 del bioma a un neto negativo porque ese +15 supone pinares de montaña con fuego recurrente y manejo de combustible, y acá no hay ni una cosa ni la otra: hay 40 kilómetros cuadrados de isla y la especie dominante en peligro crítico. Plantar cedro acá es restauración, no producción, y tiene un riesgo propio que la fuente de la ecorregión no menciona: el cedro rojo del este, introducido, hibrida con el endémico, así que el material de plantación sin procedencia verificada mete el híbrido en el único lugar del mundo donde vive la especie.' },
      { uso: 'huerta', delta: -5, razon: 'El clima no es el límite y conviene decirlo al revés de como suena: cero meses por debajo de 25 milímetros, mes más frío en 18,1 grados y ninguna helada registrada, así que la huerta puede producir el año entero. El límite es el agua, y es legal antes que agronómico: no hay río ni lago de agua dulce, y la norma de almacenamiento de 1951 exige encanalar no menos de cuatro quintos del techo —medido en proyección horizontal, no en superficie real— y guardar cien galones por cada diez pies cuadrados de esa área prescrita. Son unos 490 litros por metro cuadrado de captación si el galón es el imperial, cerca del 39 por ciento de lo que esa misma superficie cosecha en un año. La norma no dice de qué galón habla, y con el estadounidense serían 408: un veinte por ciento menos de aljibe. Lo que decide la huerta es que ese aljibe es el agua de beber, así que acá el riego se descuenta del consumo de la casa y no de una red.' },
      { uso: 'frutales', delta: -10, razon: 'El frutal perenne aguanta mejor que la hortaliza anual un suelo somero sobre caliza, pero paga el sitio: el viento a diez metros promedia 6,6 metros por segundo todo el año y llega a 8,3 en el mes más ventoso, con el spray salino que eso arrastra, y en una isla de dos kilómetros de ancho no hay interior de donde sacar reparo. La cortina rompevientos acá no se diseña contra una dirección dominante sino contra el mar, que está de los dos lados.' },
      { uso: 'pasturas', delta: -25, razon: 'No es un problema de forraje sino de superficie: la ecorregión entera mide 40 kilómetros cuadrados declarados y 37 medidos, sobre uno de los territorios más densamente poblados del mundo, que además recibe más de medio millón de turistas al año. Cualquier hectárea que se destine a pastoreo sale de la que la fuente pide para ampliar la vegetación nativa y la red de áreas protegidas.' },
    ],
    fuentes: [
      ONE_EARTH_325,
      CONIFERS_BERMUDIANA,
      NORMA_AGUA_BERMUDA,
      NASA_POWER,
      SRTM,
      SOILGRIDS,
      RESOLVE_AMERICA,
    ],
  },

  bosque_atlantico_mosquitia: {
    id: 'bosque_atlantico_mosquitia',
    nombre: 'Bosques húmedos del Caribe centroamericano y la Mosquitia',
    emoji: '🌧️',
    color: '#146B57',
    resumen: 'Llanuras cálidas y muy húmedas de Belice, Guatemala, Honduras y Nicaragua, con selvas siempreverdes, ríos, pantanos, lagunas y bosques costeros.',
    vegetacion: 'Caoba, cedro, santa maría, palmas, heliconias, lianas y bosques pantanosos; hacia la costa se enlazan con manglares y sabanas inundables.',
    fauna: 'Jaguar, tapir, manatí antillano, águila harpía, monos y gran diversidad de peces y tortugas conectan cuencas, bosque y litoral.',
    suelos: 'Muy meteorizados y lixiviados en terrazas, aluviales o hidromorfos en bajos. La fertilidad se concentra en biomasa y mantillo; drenarlos o dejarlos desnudos degrada rápido el sistema.',
    saberes: [],
    especies: [
      'Caoba (Swietenia macrophylla)',
      'Santa María (Calophyllum brasiliense)',
      'Palma yolillo (Raphia taedigera)',
      'Cacao (Theobroma cacao)',
      'Mangle rojo (Rhizophora mangle)',
    ],
    cultivos: ['cacao', 'coco', 'yuca', 'platano', 'arroz', 'caupi', 'pupunha', 'inga'],
    fuentes: [
      { label: 'UNESCO — transmisión del conocimiento Mayangna', url: 'https://ich.unesco.org/en/project-education/reinforcing-the-transmission-of-mayangna-knowledge-and-culture-in-the-classroom-00493' },
      { label: 'UNESCO — programa LINKS en América Latina y el Caribe', url: 'https://www.unesco.org/es/links/lac' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // PA · confianza base_ecologica
  bosque_seco_panameno: {
    id: 'bosque_seco_panameno',
    nombre: 'Bosque seco panameño',
    emoji: '🍂',
    color: '#9A8146',
    resumen: 'Remanentes de bosque tropical seco del arco pacífico de Panamá, con estación seca marcada y fuerte transformación histórica por agricultura y ganadería.',
    vegetacion: 'Dosel bajo o mediano de especies caducifolias, árboles espinosos, guanacaste, indio desnudo y pastizales secundarios.',
    fauna: 'Venado cola blanca, ñeque, iguanas, murciélagos y aves frugívoras usan riberas, cercas vivas y fragmentos de bosque.',
    suelos: 'Arcillosos a pedregosos, con déficit hídrico estacional. Cobertura seca, árboles dispersos y franjas ribereñas reducen temperatura y erosión al inicio de las lluvias.',
    saberes: [],
    especies: [
      'Guanacaste (Enterolobium cyclocarpum)',
      'Indio desnudo (Bursera simaruba)',
      'Espavé (Anacardium excelsum)',
      'Guácimo (Guazuma ulmifolia)',
      'Jobo (Spondias mombin)',
    ],
    cultivos: ['maiz_tropical', 'poroto_trepador', 'sorgo', 'sesamo', 'cana_azucar', 'guandul', 'gliricidia', 'vetiver'],
    fuentes: [
      { label: 'FAO Panamá — sistemas alimentarios y semillas', url: 'https://www.fao.org/panama/noticias/detail-events/fr/c/1145785/' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // US · confianza alta
  california_matorral_interior: {
    id: 'california_matorral_interior',
    nombre: 'Matorral y robledal del interior de California',
    emoji: '🌿',
    color: '#8A8C4F',
    resumen: 'El anillo de lomas que rodea el Valle Central -pie de la Sierra y Coast Ranges interiores-, con robledal abierto de roble azul, pino de pie de monte y chaparral de chamiso.',
    vegetacion: 'Roble azul, roble interior de hoja perenne, pino de pie de monte, chamiso, ceanothus y manzanita, sobre un tapiz de pastos anuales introducidos.',
    fauna: 'Venado bura, coyote, pájaro carpintero bellotero, codorniz de California, águila real y reptiles de ladera seca.',
    suelos: 'Poco suelo, y lo peor es que no se sabe cuánto sin cavar. La serie Auburn, extensiva en el pie de la Sierra y en el norte de las Coast Ranges, es un Lithic Haploxerept somero a moderadamente profundo formado sobre esquisto anfibolítico, greenstone o diabasa -roca metabásica y metasedimentaria, no granito-, con la roca entre 25 y 70 cm y afloramientos frecuentes. El dato que decide el diseño está en la propia descripción oficial: la profundidad hasta la roca pasa de menos de 50 cm a más de 50 cm en menos de 3,5 metros de distancia horizontal, y sobre el 50 a 90 % de la superficie el suelo tiene de 25 a 50 cm. Ningún mapa de suelo puede decir qué hay abajo del punto donde uno está parado: eso lo dice una calicata, y acá hay que hacer varias. El uso declarado es pastizal anual de secano con manchas de pastura bajo riego. Y hay algo que esta ecorregión le manda cuesta abajo a la vecina: las rocas sedimentarias marinas de su flanco occidental son la fuente del selenio que aparece en el drenaje del Valle Central. SoilGrids medido contra el polígono da Luvisols 49,9 %, Kastanozems 36,7 %, Vertisols 6,3 % y Regosols 3,3 %, sin nada lixiviado. Y el desacuerdo con la descripción de serie no es acá culpa del producto sino de la escala: el zonal da Luvisols, que son suelos con horizonte argílico, sobre un paisaje cuya serie extensiva tiene un cámbico de 15 a 45 cm apoyado en la roca. Un píxel de 232 metros de lado no puede resolver una propiedad que cambia al doble en 3,5 metros, y eso no se arregla con un ráster mejor: se arregla cavando. El zonal de HWSD v2 sigue sin extraerse.',
    saberes: [],
    especies: [
      'Roble azul (Quercus douglasii)',
      'Roble interior (Quercus wislizeni)',
      'Pino de pie de monte (Pinus sabiniana)',
      'Chamiso (Adenostoma fasciculatum)',
      'Manzanita (Arctostaphylos spp.)',
      'Ceanothus (Ceanothus cuneatus)',
      'Avellano de California (Corylus cornuta var. californica)',
    ],
    cultivos: ['vid', 'olivo', 'higuera', 'granado', 'lavanda', 'avena', 'veza', 'trebol_blanco'],
    aptitud: [
      { uso: 'pasturas', delta: 5, razon: 'Es el uso que la descripción oficial de la serie Auburn declara: pastizal anual de secano, con manchas de pastura bajo riego. El robledal abierto de roble azul funciona como silvopastoril desde antes de que existiera la palabra.' },
      { uso: 'huerta', delta: -15, razon: 'La roca está entre 25 y 50 cm sobre la mitad o más de la superficie, y la profundidad cambia de un lado al otro de un cantero: menos de 3,5 metros horizontales separan los 50 cm de los 25. Sin calicata no hay bancal que se pueda planificar en un mapa.' },
    ],
    fuentes: [
      SERIE_AUBURN,
      { label: 'USGS — Linking selenium sources to ecosystems: irrigation (las Coast Ranges como roca de origen del selenio)', url: 'https://www.usgs.gov/mission-areas/water-resources/science/linking-selenium-sources-ecosystems-irrigation' },
      SOILGRIDS,
      HENGL,
      RESOLVE_AMERICA,
    ],
  },

  // MX, US · confianza media
  californias_chaparral_costero: {
    id: 'californias_chaparral_costero',
    nombre: 'Chaparral costero y montano de las Californias',
    emoji: '🌿',
    color: '#7A8050',
    resumen: 'Mosaico mediterráneo binacional de matorral costero, chaparral, encinares y bosques abiertos, con inviernos lluviosos, veranos secos y fuegos de recurrencia variable.',
    vegetacion: 'Salvias, artemisias, chamise, manzanitas, ceanothus y encinos; en altura se agregan coníferas. El matorral costero no responde igual al fuego que todo el chaparral.',
    fauna: 'Venado bura, puma, coyote, codornices, reptiles y polinizadores; numerosas especies tienen distribución restringida por islas de relieve y urbanización.',
    suelos: 'Suelos someros sobre granito, lutita o arenisca, en pendiente y con poca reserva de agua. Lo que define el manejo es lo que pasa después del fuego: las ceras de los arbustos se volatilizan y condensan unos centímetros abajo, y dejan una capa que repele el agua, así que la primera lluvia fuerte del invierno escurre entera y baja como flujo de detritos. La ventana para estabilizar es ese primer invierno. Sembrar pasto encima no ayuda y compite con el rebrote. Y si el fuego vuelve cada pocos años, el chaparral no alcanza a semillar y queda pastizal anual para siempre.',
    saberes: [],
    especies: [
      'Chamise (Adenostoma fasciculatum)',
      'Encinos (Quercus spp.)',
      'Manzanitas (Arctostaphylos spp.)',
      'Salvia negra (Salvia mellifera)',
      'Artemisia costera (Artemisia californica)',
      'Ceanothus (Ceanothus spp.)',
      'Toyon (Heteromeles arbutifolia)',
    ],
    cultivos: ['olivo', 'vid', 'almendro', 'aguacate', 'naranjo', 'cerezo', 'higuera', 'veza'],
    aptitud: [
      { uso: 'reserva', delta: 15, razon: 'Después del incendio la costra hidrofóbica dispara flujos de detritos: la ladera de chaparral quemada es un riesgo aguas abajo, no una oportunidad de uso.' },
      { uso: 'forestal', delta: -10, razon: 'Forestar el chaparral no lo restaura. Es un matorral adaptado al fuego, no un bosque que falta.' },
    ],
    fuentes: [
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
      { label: 'USFS — Indigenous fire stewardship', url: 'https://research.fs.usda.gov/treesearch/62060' },
    ],
  },

  // MX · confianza alta
  centro_mexico_volcanes_bajio: {
    id: 'centro_mexico_volcanes_bajio',
    nombre: 'Eje Volcánico, altiplanos del centro y Bajío',
    emoji: '🌋',
    color: '#657545',
    resumen: 'Montañas volcánicas de pino-encino y oyamel rodeadas por valles templados, bosques secos del Bajío, humedales y una larga historia agrícola.',
    vegetacion: 'Pinos, encinos, oyamel, aile, zacatonales de altura y selva baja en cuencas cálidas; humedales sobreviven en depresiones y riberas.',
    fauna: 'Mariposa monarca, teporingo, ajolotes, venado cola blanca, aves rapaces y polinizadores.',
    suelos: 'Andosoles de ceniza en los volcanes —livianos, con retención altísima y fijación fuerte de fósforo— y Vertisoles profundos en el Bajío, que es de las mejores tierras agrícolas del país. Entremedio, el tepetate: la capa endurecida que aparece apenas se pierde el suelo de encima y que hay que romper y enmendar para recuperar, con años de por medio. Y un problema que no es de suelo sino de agua y termina siéndolo: extraer más de lo que entra hunde el terreno y abre grietas que parten canales, caminos y casas.',
    saberes: [],
    especies: [
      'Oyamel (Abies religiosa)',
      'Encinos (Quercus spp.)',
      'Aile (Alnus acuminata)',
      'Ahuejote (Salix bonplandiana)',
      'Zacatón (Muhlenbergia macroura)',
      'Maguey (Agave spp.)',
      'Maíz (Zea mays)',
    ],
    cultivos: ['maiz_tropical', 'poroto_trepador', 'zapallo_milpa', 'amaranto', 'chia', 'aguacate', 'durazno', 'nopal', 'agave'],
    aptitud: [
      { uso: 'huerta', delta: 10, razon: 'Los andosoles de ceniza están entre los mejores suelos de huerta del continente, y la milpa lleva milenios probándolo. El límite del Bajío es el agua: se extrae más de lo que recarga.' },
    ],
    fuentes: [
      { label: 'FAO — Chinampas', url: 'https://www.fao.org/giahs/giahs-around-the-world/mexico-chinampas-agricultural-system/en' },
      { label: 'FAO — Metepantle', url: 'https://www.fao.org/giahs/giahs-around-the-world/mexico-meteplante/en' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // MX · confianza media
  chiapas_bosques_montanos: {
    id: 'chiapas_bosques_montanos',
    nombre: 'Bosques montanos de Chiapas y Chimalapas',
    emoji: '🌧️',
    color: '#2F6D51',
    resumen: 'Sierras húmedas con bosque mesófilo, pino-encino y selvas de montaña que conectan Oaxaca, Chiapas y Guatemala.',
    vegetacion: 'Liquidámbar, encinos, pinos, magnolias, helechos arborescentes, bromelias y orquídeas; el dosel intercepta niebla.',
    fauna: 'Quetzal, pavón, tapir, jaguar, ocelote y anfibios endémicos sensibles a temperatura y humedad.',
    suelos: 'Perfiles ácidos y húmedos con un mantillo orgánico grueso que es casi toda la fertilidad del sistema: Andosoles donde hay ceniza, Acrisoles y Cambisoles en el resto. Bajo dosel cerrado esa esponja de hojarasca amortigua un temporal entero; desmontada, se mineraliza en dos o tres años y lo que queda es un subsuelo arcilloso, pobre y en pendiente. La niebla que el dosel intercepta agrega agua que ningún pluviómetro registra, y es lo primero que se pierde al abrir.',
    saberes: [],
    especies: [
      'Liquidámbar (Liquidambar styraciflua)',
      'Encinos (Quercus spp.)',
      'Pinos (Pinus spp.)',
      'Magnolias (Magnolia spp.)',
      'Ciprés de Guatemala (Cupressus lusitanica)',
      'Helechos arborescentes (Cyathea spp.)',
      'Cacao (Theobroma cacao)',
    ],
    cultivos: ['cafe', 'aguacate', 'maiz_tropical', 'poroto_trepador', 'platano_sombra', 'inga', 'nogal_cafetero', 'vetiver'],
    fuentes: [
      { label: 'FAO — traditional agrifood systems in Mexico', url: 'https://www.fao.org/newsroom/story/traditional-agrifood-systems-conserve-biodiversity-and-support-nutrition-in-mexico/en' },
      { label: 'CONAFOR — política forestal con pertinencia cultural', url: 'https://www.gob.mx/conafor/prensa/conafor-emite-las-reglas-de-operacion-del-programa-desarrollo-forestal-sustentable-para-el-bienestar-2025?idiom=es-MX' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // GT, HN, SV, NI, CR · confianza alta
  corredor_seco_centroamericano: {
    id: 'corredor_seco_centroamericano',
    nombre: 'Bosque seco y corredor seco centroamericano',
    emoji: '🌵',
    color: '#A07B43',
    resumen: 'Vertiente pacífica y valles interiores con estación seca prolongada, lluvias irregulares y parches de bosque caducifolio. Incluye el singular matorral espinoso del valle del Motagua.',
    vegetacion: 'Árboles caducifolios, acacias, jiote, guanacaste, madre cacao, cactáceas y pastos estacionales; el dosel se abre marcadamente durante la seca.',
    fauna: 'Venado cola blanca, iguanas, murciélagos polinizadores, loras y mamíferos medianos dependen de remanentes, cercas vivas y riberas.',
    suelos: 'Frecuentemente someros y erosionables, con pulsos intensos de lluvia después de meses secos. Rastrojo, raíces vivas y mínima quema mejoran infiltración y amortiguan temperatura.',
    saberes: [],
    especies: [
      'Madre cacao (Gliricidia sepium)',
      'Jiote (Bursera simaruba)',
      'Guanacaste (Enterolobium cyclocarpum)',
      'Maíz (Zea mays)',
      'Frijol común (Phaseolus vulgaris)',
    ],
    cultivos: ['maiz_tropical', 'sorgo', 'caupi', 'guandul', 'sesamo', 'gliricidia', 'nopal', 'vetiver'],
    fuentes: [
      { label: 'FAO — sistema agroforestal Quesungual', url: 'https://www.fao.org/4/Y5030E/y5030e19.htm' },
      { label: 'FAO Guatemala — Kuxur Rum', url: 'https://www.fao.org/guatemala/detalle/historia-de-inter%C3%A9s-humano/detail/combatir-la-sequ%C3%ADa-con-t%C3%A9cnicas-ancestrales/es' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // CR, NI, PA · confianza media
  costa_rica_bosques_humedos_estacionales: {
    id: 'costa_rica_bosques_humedos_estacionales',
    nombre: 'Bosques húmedos y estacionales de Costa Rica',
    emoji: '🦥',
    color: '#2B7A4B',
    resumen: 'Desde selvas lluviosas caribeñas hasta bosques estacionales del Pacífico, Costa Rica concentra fuertes gradientes de lluvia, relieve y exposición en poca distancia.',
    vegetacion: 'Bosques altos con palmas, lianas y epífitas en el Caribe; en el Pacífico aparece mayor caducidad, guanacaste, pochote y parches de sabana.',
    fauna: 'Jaguar, danta, perezosos, monos, lapas y anfibios dependen de corredores entre áreas protegidas, fincas y riberas.',
    suelos: 'Volcánicos, muy meteorizados o aluviales según la zona. Pendientes y lluvias intensas exigen cobertura, raíces profundas y protección de nacientes y cauces.',
    saberes: [],
    especies: [
      'Guanacaste (Enterolobium cyclocarpum)',
      'Pochote (Pachira quinata)',
      'Guarumo (Cecropia spp.)',
      'Cacao (Theobroma cacao)',
      'Laurel (Cordia alliodora)',
    ],
    cultivos: ['cafe', 'cacao', 'cana_azucar', 'yuca', 'vainilla', 'pupunha', 'platano_sombra', 'inga'],
    fuentes: [
      { label: 'SINAC — Área de Conservación Guanacaste', url: 'https://sinac.go.cr/ES/ac/acg/Paginas/default.aspx' },
      { label: 'SINAC — Área de Conservación Tortuguero', url: 'https://www.sinac.go.cr/ES/ac/acto/pnt/Paginas/default.aspx' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // CU · confianza alta
  cuba_bosques_karst_y_pinares: {
    id: 'cuba_bosques_karst_y_pinares',
    nombre: 'Bosques, karst y pinares de Cuba',
    emoji: '🇨🇺',
    color: '#3B744B',
    resumen: 'Mosaico insular excepcionalmente diverso: bosques húmedos y secos, pinares sobre sustratos pobres, mogotes calizos, matorral xeromorfo y humedales costeros.',
    vegetacion: 'Palmas, bosques semideciduos, pinos cubanos, encinares, cuabales y cactáceas; los mogotes conservan flora muy especializada y endémica.',
    fauna: 'Tocororo, zunzuncito, jutías, almiquí, iguanas y numerosos moluscos terrestres; humedales y costas sostienen cocodrilos, aves y tortugas marinas.',
    suelos: 'Muy variables: calizas someras, serpentinas pobres, arenas ácidas y turbas. En laderas de mogote y pinares la alteración del drenaje o del mantillo produce pérdidas difíciles de revertir.',
    saberes: [],
    especies: [
      'Palma real (Roystonea regia)',
      'Pino cubano (Pinus cubensis)',
      'Júcaro (Bucida buceras)',
      'Caguairán (Guibourtia hymenaeifolia)',
      'Ceiba (Ceiba pentandra)',
    ],
    cultivos: ['cafe', 'cacao', 'platano', 'yuca', 'name', 'batata', 'coco', 'cana_azucar', 'inga'],
    fuentes: [
      { label: 'UNESCO — Valle de Viñales', url: 'https://whc.unesco.org/en/list/840/' },
      { label: 'UNESCO — Guanahacabibes', url: 'https://www.unesco.org/en/mab/peninsula-de-guanahacabibes' },
      { label: 'FAO — conuco cubano', url: 'https://www.fao.org/4/w8801e/w8801e03.htm' },
    ],
  },

  // PA, CO · confianza alta
  darien_humedo_panama: {
    id: 'darien_humedo_panama',
    nombre: 'Bosques húmedos del Darién y Panamá oriental',
    emoji: '🌿',
    color: '#175E45',
    resumen: 'Selvas de tierras bajas y montañas aisladas en el oriente panameño, atravesadas por grandes ríos y conectadas ecológicamente con el Chocó colombiano.',
    vegetacion: 'Bosque siempreverde alto, palmas, lianas, cativales y bosques inundables; la composición cambia con relieve, drenaje y cercanía al litoral.',
    fauna: 'Águila harpía, jaguar, tapir, pecaríes y primates; ríos y estuarios sostienen peces, reptiles y aves acuáticas.',
    suelos: 'Muy húmedos y meteorizados, con aluviones fértiles a orillas de ríos y pendientes frágiles en serranías. La cobertura forestal regula caudales y protege suelos.',
    saberes: [],
    especies: [
      'Cativo (Prioria copaifera)',
      'Chunga (Astrocaryum standleyanum)',
      'Cacao (Theobroma cacao)',
      'Yuca (Manihot esculenta)',
      'Plátano (Musa spp.)',
    ],
    cultivos: ['cacao', 'platano', 'yuca', 'arroz', 'name', 'coco', 'pupunha', 'inga'],
    fuentes: [
      { label: 'FAO — agricultura nainu en Panamá', url: 'https://www.fao.org/fileadmin/templates/esw/esw_new/documents/SARD/good_practices_Latin_America/13_Nainu_agriculture_Panama1.pdf' },
      { label: 'FAO Panamá — sistemas alimentarios indígenas', url: 'https://www.fao.org/panama/noticias/detail-events/fr/c/1145785/' },
      { label: 'UNESCO — Darién', url: 'https://www.unesco.org/en/mab/darien' },
    ],
  },

  // US · confianza alta
  everglades_manglares_sur_florida: {
    id: 'everglades_manglares_sur_florida',
    nombre: 'Everglades y manglares del sur de Florida',
    emoji: '🐊',
    color: '#3E8066',
    resumen: 'Río somero de pastos, sloughs, islas de árboles, cipresales, pineland y manglares gobernado por el pulso estacional de agua y fuego.',
    vegetacion: 'Sawgrass, nenúfares, ciprés calvo, pino slash, hardwood hammocks y mangles rojo, negro y blanco.',
    fauna: 'Caimán, cocodrilo americano, pantera de Florida, manatí, caracolero y aves zancudas.',
    suelos: 'Marl calcáreo y turbas poco profundas sobre caliza; drenaje provoca oxidación, subsidencia y fuegos de suelo, mientras exceso de nutrientes cambia la vegetación.',
    saberes: [],
    especies: [
      'Sawgrass (Cladium jamaicense)',
      'Ciprés calvo (Taxodium distichum)',
      'Mangle rojo (Rhizophora mangle)',
      'Pino slash del sur de Florida (Pinus elliottii var. densa)',
    ],
    cultivos: ['coco', 'naranjo', 'aguacate', 'arbol_pan', 'batata', 'cana_azucar'],
    aptitud: [
      { uso: 'huerta', delta: -30, razon: 'El problema no es la fertilidad sino el drenaje: la turba sobre caliza se oxida y el suelo se hunde apenas se baja el agua, y después arde bajo tierra. Lo que se cultiva en el sur de Florida se cultiva sobre lo ya drenado hace un siglo, y esa deuda todavía se está pagando.' },
      { uso: 'forestal', delta: -20, razon: 'Pinelands, cipresales y manglares se manejan con fuego y con el pulso de agua, no como rodal.' },
      { uso: 'reserva', delta: 25, razon: 'El pulso estacional de agua es el sistema entero. Cada canal que lo corta se paga aguas abajo, en la bahía.' },
    ],
    fuentes: [
      { label: 'NPS — Everglades ecosystems and people', url: 'https://www.nps.gov/articles/everglades.htm' },
      { label: 'NPS — Big Cypress foundation', url: 'https://www.nps.gov/bicy/learn/management/foundation-overview.htm' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // US · confianza media
  gran_cuenca_meseta_colorado: {
    id: 'gran_cuenca_meseta_colorado',
    nombre: 'Gran Cuenca, Meseta del Colorado y estepas de Wyoming',
    emoji: '🏜️',
    color: '#8A8458',
    resumen: 'Cuencas frías, mesetas, cañones y montañas interiores con sagebrush, salares, bosques de piñón-enebro y coníferas en altura.',
    vegetacion: 'Big sagebrush, saltbush, greasewood, bunchgrasses, pino piñonero, enebros y bristlecone en cumbres.',
    fauna: 'Urogallo de las artemisias, berrendo, venado mulo, conejo pigmeo, borrego cimarrón y reptiles.',
    suelos: 'Aridisoles salinos o calcáreos en cuencas cerradas: no tienen salida al mar, así que la sal que entra se queda, y el agua de riego que vuelve la concentra. Entre los arbustos hay costra criptobiótica —hongos, líquenes y cianobacterias— que fija el suelo y el nitrógeno, y que tarda de décadas a siglos en rehacerse: una pisada dura años a la vista. Cuando se rompe entra el cheatgrass, y con él un ciclo de fuego que el sagebrush no aguanta y que cambia el sistema de forma permanente. Bajo el piñón-enebro cerrado el entresuelo queda pelado y escurre.',
    saberes: [],
    especies: [
      'Big sagebrush (Artemisia tridentata)',
      'Pino piñonero (Pinus edulis/monophylla)',
      'Enebro de Utah (Juniperus osteosperma)',
      'Indian ricegrass (Achnatherum hymenoides)',
      'Shadscale (Atriplex confertifolia)',
      'Greasewood (Sarcobatus vermiculatus)',
      'Pino bristlecone (Pinus longaeva)',
    ],
    cultivos: ['maiz_tropical', 'poroto_trepador', 'zapallo_milpa', 'trigo', 'cebada', 'papa', 'durazno', 'alfalfa'],
    fuentes: [
      { label: 'BLM — Pinyon and Juniper Woodlands', url: 'https://www.blm.gov/sites/default/files/docs/2024-08/Management%20and%20Conservation%20of%20Pinyon%20and%20Juniper%20Woodlands%20Comment%20Summary%20Report.pdf' },
      { label: 'NPS — Indigenous Knowledge, Southwest', url: 'https://home.nps.gov/subjects/tek/southwest.htm' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // US · confianza alta
  grandes_llanuras_pradera_alta_mixta: {
    id: 'grandes_llanuras_pradera_alta_mixta',
    nombre: 'Grandes Llanuras: pradera alta, mixta y sabanas',
    emoji: '🦬',
    color: '#8C9B4E',
    resumen: 'Amplio cinturón de pastizales desde Texas al norte, con praderas altas en el este, mixtas hacia el oeste y sabanas arboladas en Cross Timbers y Edwards Plateau.',
    vegetacion: 'Big bluestem, little bluestem, Indian grass, switchgrass, gramíneas mixtas, robles y enebros en transiciones.',
    fauna: 'Bisonte, berrendo, perritos de la pradera, tejón, aves de pastizal y polinizadores; fuego y herbivoría sostienen heterogeneidad.',
    suelos: 'Mollisoles con el horizonte oscuro más profundo del planeta, y hecho por raíces, no por hojarasca: los pastos ponen dos tercios de su biomasa abajo y ahí queda el carbono. Cien años de labranza se llevaron cerca de la mitad. Hacia el oeste aparece un horizonte de carbonatos a la profundidad exacta hasta donde llega a mojar la lluvia del año, así que el perfil es el registro del clima. Lo que lo reconstruye es raíz perenne y pastoreo con descanso; ninguna enmienda reemplaza eso.',
    saberes: [],
    especies: [
      'Bisonte (Bison bison)',
      'Berrendo (Antilocapra americana)',
      'Big bluestem (Andropogon gerardii)',
      'Little bluestem (Schizachyrium scoparium)',
      'Indian grass (Sorghastrum nutans)',
      'Switchgrass (Panicum virgatum)',
      'Navajita azul (Bouteloua gracilis)',
    ],
    cultivos: ['trigo', 'sorgo', 'mijo', 'girasol', 'cebada', 'maiz_tropical', 'alfalfa'],
    fuentes: [
      { label: 'USFWS — Bison management and Tribal connection', url: 'https://www.fws.gov/policy-library/701fw8' },
      { label: 'EPA — Ecoregions of North America', url: 'https://www.epa.gov/eco-research/ecoregions-north-america' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // US · confianza media
  gulf_mississippi_piney_woods: {
    id: 'gulf_mississippi_piney_woods',
    nombre: 'Llanura del Mississippi, Golfo y Piney Woods',
    emoji: '🌲',
    color: '#3E7650',
    resumen: 'Planicies húmedas del bajo Mississippi y este de Texas con bosques aluviales, cipresales, humedales y pinares sobre terrazas arenosas.',
    vegetacion: 'Ciprés calvo, tupelo, robles de humedal, liquidámbar, pino loblolly y shortleaf, rivercane y praderas húmedas.',
    fauna: 'Caimán, oso negro de Luisiana, venado, aves acuáticas, peces migratorios y anfibios.',
    suelos: 'Aluviones jóvenes que se renuevan con cada creciente, arcillas pesadas de bañado atrás de los albardones, y Ultisoles arenosos en las terrazas viejas. El drenaje decide todo: treinta centímetros de desnivel son otro suelo y otro cultivo. La raíz no llega hasta donde llega el perfil sino hasta donde llega el aire, porque la napa está alta buena parte del año. Los diques cortaron el sedimento que reponía la llanura, así que atrás de ellos el terreno se compacta y baja sin que nada lo reponga.',
    saberes: [],
    especies: [
      'Ciprés calvo (Taxodium distichum)',
      'Tupelo (Nyssa aquatica)',
      'Roble de agua (Quercus nigra)',
      'Liquidámbar (Liquidambar styraciflua)',
      'Pino loblolly (Pinus taeda)',
      'Palma enana (Sabal minor)',
      'Rivercane (Arundinaria gigantea)',
    ],
    cultivos: ['pecan', 'batata', 'mani', 'arroz', 'soja', 'algodon', 'caupi', 'arandano'],
    fuentes: [
      { label: 'NPS — Rivercane', url: 'https://home.nps.gov/articles/000/rivercane.htm' },
      { label: 'EPA — Ecoregions of North America', url: 'https://www.epa.gov/eco-research/ecoregions-north-america' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // US · confianza alta
  hawaii_bosques_humedos_secos: {
    id: 'hawaii_bosques_humedos_secos',
    nombre: 'Hawái: bosques húmedos y secos',
    emoji: '🌺',
    color: '#2E735A',
    resumen: 'Bosques volcánicos insulares desde laderas lluviosas con ʻōhiʻa y helechos hasta bosques secos de sotavento con fuerte endemismo.',
    vegetacion: 'ʻŌhiʻa lehua, koa, hāpuʻu, lama y wiliwili; invasoras, enfermedades, ungulados y fuego amenazan regeneración.',
    fauna: 'Honeycreepers, nēnē, murciélago hawaiano y numerosos invertebrados y caracoles endémicos.',
    suelos: 'Andisoles jóvenes sobre lava y ceniza a barlovento, y Oxisoles muy meteorizados en las islas viejas. La edad del sustrato decide qué falta: el sitio joven está limitado por nitrógeno y el viejo por fósforo, y en los dos el alófano fija el fosfato soluble, así que lo que rinde es materia orgánica y roca fosfórica, no una sal que se lava con la primera lluvia. Retienen muchísima agua y pesan poco. Sobre ʻaʻā la raíz va en bolsones; sobre pāhoehoe directamente no hay dónde.',
    saberes: [],
    especies: [
      'ʻŌhiʻa lehua (Metrosideros polymorpha)',
      'Koa (Acacia koa)',
      'Hāpuʻu (Cibotium spp.)',
      'Lama (Diospyros sandwicensis)',
      'Naio (Myoporum sandwicense)',
      'ʻIliahi (Santalum freycinetianum)',
      'Wiliwili (Erythrina sandwicensis)',
    ],
    cultivos: ['taro', 'arbol_pan', 'name', 'batata', 'cafe', 'cacao', 'platano', 'coco', 'cana_azucar'],
    aptitud: [
      { uso: 'reserva', delta: 20, razon: 'Es el sitio con más extinciones documentadas del planeta. Cada hectárea que se abre entra ungulado e invasora, y el bosque no vuelve solo.' },
    ],
    fuentes: [
      { label: 'NOAA — Hawaiʻi Indigenous Knowledge', url: 'https://sanctuaries.noaa.gov/bwet/hawaii/indigenous-knowledge.html' },
      { label: 'NOAA — Moku climate resilience', url: 'https://www.coast.noaa.gov/states/stories/hawaii.html' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // US · confianza media
  hawaii_matorrales_altos_bajos: {
    id: 'hawaii_matorrales_altos_bajos',
    nombre: 'Hawái: matorrales altos, bajos e islas noroccidentales',
    emoji: '🌋',
    color: '#6E815D',
    resumen: 'Matorrales tropicales desde costas ventosas y secas hasta cumbres frías sobre el límite del bosque, más islas noroccidentales bajas expuestas a sal y oleaje.',
    vegetacion: 'ʻŌhelo, pūkiawe, māmane en transición, pastos y arbustos costeros; en islas bajas dominan comunidades tolerantes a sal.',
    fauna: 'Nēnē, petreles, albatros, focas monje y numerosos invertebrados endémicos; la fauna cambia radicalmente entre cumbre e isla baja.',
    suelos: 'Arriba del bosque hay ceniza y escoria jóvenes que drenan al instante: no falta fertilidad, falta agua retenida, y de noche el suelo se congela aunque el clima sea tropical. Nada cicatriza ahí, así que una huella de pisoteo se ve por décadas. En las islas bajas el suelo es arena de coral, alcalina y sin hierro, donde el único aporte de nutrientes es el guano: las aves marinas son literalmente la fertilidad de esas islas, y donde se pierde la colonia se pierde el suelo detrás.',
    saberes: [],
    especies: [
      'ʻŌhelo (Vaccinium reticulatum)',
      'Pūkiawe (Leptecophylla tameiameiae)',
      'Māmane (Sophora chrysophylla)',
      'ʻĀhinahina (Argyroxiphium sandwicense)',
      'ʻĀweoweo (Chenopodium oahuense)',
      'Naupaka (Scaevola taccada)',
      'Albatros de Laysan (Phoebastria immutabilis)',
    ],
    cultivos: ['batata', 'coco', 'cafe', 'sisal', 'moringa'],
    aptitud: [
      { uso: 'pasturas', delta: -25, razon: 'La sabana tropical daría pasturas +20 y acá es al revés: la ganadería de altura y las gramíneas forrajeras introducidas son la principal presión sobre el matorral nativo, y traen consigo un ciclo de fuego que antes no existía.' },
      { uso: 'forestal', delta: -10, razon: 'Estos matorrales están por encima del límite del bosque o sobre lava reciente. Plantar árboles no restaura nada: cambia un ecosistema por otro.' },
      { uso: 'reserva', delta: 25, razon: 'Endemismo altísimo en muy poca superficie, y en las islas bajas del noroeste la cota es de pocos metros sobre el mar.' },
    ],
    fuentes: [
      { label: 'NOAA — Hawaiʻi Indigenous Knowledge', url: 'https://sanctuaries.noaa.gov/bwet/hawaii/indigenous-knowledge.html' },
      { label: 'NOAA — Moku climate resilience', url: 'https://www.coast.noaa.gov/states/stories/hawaii.html' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // HT, DO · confianza media
  hispaniola_bosque_humedo: {
    id: 'hispaniola_bosque_humedo',
    nombre: 'Bosques húmedos de La Española',
    emoji: '🌧️',
    color: '#28704A',
    resumen: 'Bosques de tierras bajas y laderas húmedas compartidos por Haití y República Dominicana, con gran endemismo y marcada variación por orientación y altitud.',
    vegetacion: 'Bosques siempreverdes y semideciduos con palmas, caobas, helechos, epífitas y árboles de hoja ancha; las fincas de café sombreado forman mosaicos secundarios.',
    fauna: 'Solenodonte, jutía, cigua palmera, barrancolíes y anfibios endémicos dependen de remanentes conectados y microclimas húmedos.',
    suelos: 'Calizos o volcánicos, generalmente erosionables en laderas. Árboles de sombra, barreras vivas y residuos protegen infiltración y estabilidad frente a lluvias intensas.',
    saberes: [],
    especies: [
      'Caoba antillana (Swietenia mahagoni)',
      'Palma real (Roystonea hispaniolana)',
      'Café (Coffea arabica)',
      'Guama (Inga vera)',
      'Yuca (Manihot esculenta)',
    ],
    cultivos: ['cacao', 'cafe', 'platano', 'yuca', 'name', 'arbol_pan', 'coco', 'vainilla', 'inga'],
    fuentes: [
      { label: 'FAO — manejo comunitario de cuencas en Haití', url: 'https://www.fao.org/4/v3960e/v3960e09.htm' },
      { label: 'CEPF — perfil del ecosistema de las islas del Caribe', url: 'https://www.cepf.net/sites/default/files/cepf-caribbean-islands-ecosystem-profile-december-2020-english.pdf' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // HT, DO · confianza base_ecologica
  hispaniola_seco_pinar_humedales: {
    id: 'hispaniola_seco_pinar_humedales',
    nombre: 'Bosques secos, pinares y humedales de La Española',
    emoji: '🦩',
    color: '#8B884B',
    resumen: 'Mosaico de valles secos, bosques espinosos, pinares montanos y humedales salinos como la cuenca de Enriquillo. Los contrastes de lluvia y altitud son extremos.',
    vegetacion: 'Cactáceas y arbustos espinosos en bajos secos; pino criollo y sabinas en altura; eneas, mangles y vegetación halófila alrededor de lagos y lagunas.',
    fauna: 'Iguanas rinoceronte y de Ricord, flamencos, cocodrilo americano, aves endémicas y mamíferos nativos sobreviven en hábitats muy fragmentados.',
    suelos: 'Calizos, pedregosos o salinos en zonas bajas y delgados en montañas. El fuego repetido degrada pinares; en cuencas cerradas, cambios hídricos alteran rápidamente salinidad y vegetación.',
    saberes: [],
    especies: [
      'Pino criollo (Pinus occidentalis)',
      'Guayacán (Guaiacum officinale)',
      'Caya amarilla (Sideroxylon foetidissimum)',
      'Cactáceas columnares',
      'Mangle botón (Conocarpus erectus)',
    ],
    cultivos: ['guandul', 'sorgo', 'batata', 'chile_seco', 'coco', 'sisal', 'moringa', 'nopal'],
    fuentes: [
      { label: 'FAO — conservación campesina de suelo en Haití', url: 'https://www.fao.org/4/v3960e/v3960e09.htm' },
      { label: 'CEPF — Caribbean Islands Ecosystem Profile', url: 'https://www.cepf.net/sites/default/files/cepf-caribbean-islands-ecosystem-profile-december-2020-english.pdf' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // US · confianza alta
  interior_noroeste_palouse_willamette: {
    id: 'interior_noroeste_palouse_willamette',
    nombre: 'Praderas, robledales y estepas del Noroeste interior',
    emoji: '🌾',
    color: '#86945A',
    resumen: 'Mosaico de Palouse, Willamette, Blue Mountains y estepa Snake–Columbia con praderas, robledales, matorral de artemisia y coníferas montanas.',
    vegetacion: 'Camas, Idaho fescue, bluebunch wheatgrass, Oregon white oak, sagebrush, pino ponderosa y abeto Douglas.',
    fauna: 'Ciervo mulo, wapití, urogallo de las artemisias, aves de pradera, salmón y polinizadores.',
    suelos: 'El loess del Palouse es de los limos más profundos del continente y también de los más frágiles: sin piedra y sin agregados fuertes, sobre lomas de veinte y treinta por ciento, se va donde pasa la rueda. En el Willamette el problema es el opuesto, un piso arcilloso que estanca el agua de noviembre a mayo, y el calendario de trabajo lo fija el drenaje, no la helada. En la estepa del Columbia lo que cubre el suelo entre los arbustos es una costra biológica viva: tarda décadas en rehacerse y es lo que le cierra la puerta al cheatgrass.',
    saberes: [],
    especies: [
      'Camas (Camassia quamash)',
      'Oregon white oak (Quercus garryana)',
      'Bluebunch wheatgrass (Pseudoroegneria spicata)',
      'Festuca de Idaho (Festuca idahoensis)',
      'Balsamorriza (Balsamorhiza sagittata)',
      'Pino ponderosa (Pinus ponderosa)',
      'Sagebrush (Artemisia tridentata)',
    ],
    cultivos: ['trigo', 'cebada', 'lenteja', 'garbanzo', 'colza', 'lupulo', 'avellano', 'arandano', 'raigras'],
    fuentes: [
      { label: 'NPS — Camas', url: 'https://home.nps.gov/articles/000/camas.htm' },
      { label: 'NPS — Indigenous burning at Fort Vancouver', url: 'https://www.nps.gov/articles/fovaclrindiancountry.htm' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // JM · confianza alta
  jamaica_bosque_humedo_karstico: {
    id: 'jamaica_bosque_humedo_karstico',
    nombre: 'Bosques húmedos y karst de Jamaica',
    emoji: '🦜',
    color: '#236746',
    resumen: 'Bosques montanos y de caliza húmeda, desde Blue and John Crow Mountains hasta el relieve de torres y depresiones de Cockpit Country.',
    vegetacion: 'Bosque siempreverde con helechos, bromelias, orquídeas, palmas y numerosos árboles endémicos; el karst crea microhábitats abruptos.',
    fauna: 'Jutía jamaicana, boa jamaicana, colibrí pico rojo, mariposas y caracoles endémicos; muchas especies tienen rangos mínimos.',
    suelos: 'Terra rossa y suelos orgánicos se acumulan en grietas y depresiones sobre caliza; en pendientes son someros y extremadamente sensibles a remoción y caminos.',
    saberes: [],
    especies: [
      'Guácima azul (Talipariti elatum)',
      'Palma de sierra (Gaussia attenuata)',
      'Bromelias',
      'Orquídeas',
      'Helechos arborescentes',
    ],
    cultivos: ['cafe', 'cacao', 'name', 'platano', 'arbol_pan', 'coco', 'vainilla', 'inga'],
    fuentes: [
      { label: 'UNESCO — Cockpit Country Protected Area', url: 'https://whc.unesco.org/en/tentativelists/6822/' },
      { label: 'Forestry Department Jamaica — State of Jamaica’s Forests 2024', url: 'https://www.forestry.gov.jm/resourcedocs/State_of_Jamaica_s_Forests_Report_2024-1.pdf' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // JM · confianza base_ecologica
  jamaica_bosque_seco: {
    id: 'jamaica_bosque_seco',
    nombre: 'Bosques secos de Jamaica',
    emoji: '🌵',
    color: '#8A7A42',
    resumen: 'Bosques y matorrales estacionales de costas y sotaventos jamaicanos, con alta diversidad local pese a doseles bajos y déficit hídrico.',
    vegetacion: 'Árboles semideciduos, arbustos espinosos, cactáceas y vegetación costera tolerante a sal y viento.',
    fauna: 'Iguana jamaicana, aves terrestres, murciélagos y reptiles endémicos se concentran en remanentes secos aislados.',
    suelos: 'Calizos, someros y de baja retención de agua. La cobertura de hojarasca y el control del fuego son esenciales; la recuperación tras desmonte es lenta.',
    saberes: [],
    especies: [
      'Lignum vitae (Guaiacum officinale)',
      'Cactáceas',
      'Bursera spp.',
      'Acacias nativas',
      'Plumeria spp.',
    ],
    cultivos: ['guandul', 'batata', 'sorgo', 'chile_seco', 'coco', 'sisal', 'moringa'],
    fuentes: [
      { label: 'CEPF — Caribbean Islands Ecosystem Profile', url: 'https://www.cepf.net/sites/default/files/cepf-caribbean-islands-ecosystem-profile-december-2020-english.pdf' },
      { label: 'Forestry Department Jamaica — State of Jamaica’s Forests 2024', url: 'https://www.forestry.gov.jm/resourcedocs/State_of_Jamaica_s_Forests_Report_2024-1.pdf' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // US · confianza alta
  klamath_siskiyou: {
    id: 'klamath_siskiyou',
    nombre: 'Klamath-Siskiyou: coníferas y serpentina',
    emoji: '🌲',
    color: '#3F6B4F',
    resumen: 'Montañas del noroeste de California y suroeste de Oregón con bosque mixto de coníferas, ríos con salmón y la mayor superficie de serpentina de Norteamérica.',
    vegetacion: 'Douglas-fir, sugar pine, cedro incienso, tanoak y madroño donde el suelo es común; sobre serpentina el rodal se abre y se achaparra, con Jeffrey pine como conífera dominante.',
    fauna: 'Salmón Chinook y coho, trucha arcoíris anádroma, fisher, oso negro y salamandras endémicas de cuenca en cuenca.',
    suelos: 'Hay dos suelos y la diferencia la escribe la geología. Sobre roca ultrabásica está la serie Dubakella, que la taxonomía de Estados Unidos clasifica en la clase mineralógica «magnesic»: no es que tenga mucho magnesio, es que hizo falta inventar una clase para nombrar la relación calcio-magnesio dada vuelta, y con eso el calcio queda indisponible aunque esté. La descripción oficial le pone roca entre 51 y 102 cm, perfil arcillo-esquelético, pendientes de 5 a 75 %, hasta la mitad de la superficie cubierta de piedras y bochones, afloramientos frecuentes, permeabilidad lenta y escurrimiento de medio a muy alto. Y le pone tres usos, ninguno agrícola: madera, cuenca o fauna. Fuera de la serpentina el perfil es forestal común. SoilGrids medido contra el polígono da Cambisols 57,1 %, Luvisols 38,7 %, Alisols 2,0 % y Andosols 1,1 %, con 2,0 % de lixiviados, o sea delta 0 por ese lado. Lo que importa es lo que el zonal NO ve: la serpentina es un cualificador de la WRB y no un grupo, así que un ráster global de clases no la puede mostrar y la descripción de serie sí. Acá el relevamiento nacional le gana al producto global, y es el único de los quince polígonos medidos donde eso se pudo comprobar. El zonal de HWSD v2 sigue sin extraerse.',
    saberes: [],
    especies: [
      'Jeffrey pine (Pinus jeffreyi)',
      'Sugar pine (Pinus lambertiana)',
      'Douglas-fir (Pseudotsuga menziesii)',
      'Cedro incienso (Calocedrus decurrens)',
      'Avellano de California (Corylus cornuta var. californica)',
      'Tanoak (Notholithocarpus densiflorus)',
      'Salmón Chinook (Oncorhynchus tshawytscha)',
    ],
    cultivos: ['alfalfa', 'trebol_blanco', 'avena', 'cebada', 'papa', 'manzano'],
    aptitud: [
      { uso: 'reserva', delta: 10, razon: 'En los sustratos ultramáficos, con flora serpentinícola endémica, no hay uso agrícola que valga lo que se pierde: la propia descripción de la serie Dubakella no declara ninguno.' },
      { uso: 'huerta', delta: -15, razon: 'Sobre serpentina el calcio está presente y no disponible, y la roca aparece entre 51 y 102 cm. No es un suelo que se corrija con enmienda de una temporada. Fuera de la serpentina, en el fondo de los valles de Scott y Shasta, la huerta va: acá el delta castiga el caso que el relieve no distingue.' },
    ],
    fuentes: [
      { label: 'USFS — Karuk and Yurok cultural burning', url: 'https://research.fs.usda.gov/treesearch/62061' },
      { label: 'NOAA — Original Salmon Stewards', url: 'https://www.fisheries.noaa.gov/west-coast/endangered-species-conservation/original-salmon-stewards' },
      SERIE_DUBAKELLA,
      SOILGRIDS,
      HENGL,
      RESOLVE_AMERICA,
    ],
  },

  // BS, CU, HT, DO, JM, PR, AG, DM, GD, KN, LC, VC, VG, VI, TC · confianza alta
  manglares_antillanos: {
    id: 'manglares_antillanos',
    nombre: 'Manglares de Bahamas y las Antillas',
    emoji: '🐚',
    color: '#26786D',
    resumen: 'Manglares insulares en bahías, lagunas y costas protegidas, conectados con pastos marinos y arrecifes. Son barrera frente a tormentas y vivero de peces e invertebrados.',
    vegetacion: 'Mangle rojo, negro, blanco y botoncillo forman franjas cortas condicionadas por marea, salinidad, agua dulce y sustrato calizo.',
    fauna: 'Peces juveniles, langostas, cangrejos, moluscos, garzas, pelícanos, tortugas y manatíes usan el continuo manglar-pradera-arrecife.',
    suelos: 'Sedimentos saturados y anóxicos almacenan carbono. Rellenos, canales, contaminación o bloqueo de mareas pueden matar el bosque aunque los árboles no se talen.',
    saberes: [],
    especies: [
      'Mangle rojo (Rhizophora mangle)',
      'Mangle negro (Avicennia germinans)',
      'Mangle blanco (Laguncularia racemosa)',
      'Botoncillo (Conocarpus erectus)',
    ],
    fuentes: [
      { label: 'UNESCO — restauración comunitaria en Guanahacabibes', url: 'https://www.unesco.org/en/articles/mangres-project-advances-cuba-community-involvement-guanahacabibes-peninsula-biosphere-reserve' },
      { label: 'CEPF — Caribbean Islands Ecosystem Profile', url: 'https://www.cepf.net/sites/default/files/cepf-caribbean-islands-ecosystem-profile-december-2020-english.pdf' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // BZ, GT, HN, SV, NI, CR, PA, MX · confianza media
  manglares_centroamericanos: {
    id: 'manglares_centroamericanos',
    nombre: 'Manglares de Centroamérica',
    emoji: '🦀',
    color: '#287C6D',
    resumen: 'Bosques intermareales del Caribe y el Pacífico centroamericano, ligados a estuarios, lagunas y deltas. Amortiguan oleaje, almacenan carbono y son criaderos de fauna acuática.',
    vegetacion: 'Mangle rojo en bordes inundados, mangle negro y blanco hacia el interior y botoncillo en sectores más altos; salinidad e hidroperiodo ordenan las franjas.',
    fauna: 'Cangrejos, moluscos, peces juveniles, garzas, cocodrilos y manatíes dependen de raíces, canales y conexión con pastos marinos y arrecifes.',
    suelos: 'Lodos anóxicos ricos en carbono y sales. Abrir drenajes, compactar o cortar el flujo de mareas puede causar acidificación, subsidencia y mortalidad del bosque.',
    saberes: [],
    especies: [
      'Mangle rojo (Rhizophora mangle)',
      'Mangle negro (Avicennia germinans)',
      'Mangle blanco (Laguncularia racemosa)',
      'Botoncillo (Conocarpus erectus)',
    ],
    fuentes: [
      { label: 'UNESCO — MangRes Panamá', url: 'https://www.unesco.org/en/mab/mangres-panama' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // MX · confianza media
  manglares_mexico: {
    id: 'manglares_mexico',
    nombre: 'Manglares del Golfo, Caribe y Pacífico mexicano',
    emoji: '🌊',
    color: '#16736C',
    resumen: 'Bosques intermareales en lagunas, deltas y estuarios que amortiguan oleaje, retienen sedimentos y sostienen criaderos de peces y crustáceos.',
    vegetacion: 'Mangle rojo, negro, blanco y botoncillo, con tulares, popales, dunas y selvas inundables según salinidad e hidroperiodo.',
    fauna: 'Cocodrilos, manatí en el Caribe, aves migratorias, peces juveniles, moluscos y crustáceos.',
    suelos: 'Sedimentos saturados, salinos y pobres en oxígeno, ricos en carbono; relleno, dragado o corte del flujo mareal puede liberar carbono y causar subsidencia.',
    saberes: [],
    especies: [
      'Mangle rojo (Rhizophora mangle)',
      'Mangle negro (Avicennia germinans)',
      'Mangle blanco (Laguncularia racemosa)',
      'Botoncillo (Conocarpus erectus)',
    ],
    fuentes: [
      { label: 'CONABIO — Regiones hidrológicas prioritarias', url: 'https://www.biodiversidad.gob.mx/pais/regiones-hidrologicas-prioritarias-de-mexico' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // AI, AW, BQ, CW, KY, SX, VG, VI · confianza base_ecologica
  matorral_xerico_caribeno: {
    id: 'matorral_xerico_caribeno',
    nombre: 'Matorrales xéricos del Caribe',
    emoji: '🌵',
    color: '#A48655',
    resumen: 'Paisajes áridos de islas bajas y sotaventos —incluidas las islas ABC, Caimán y sectores de las Antillas— dominados por viento, salinidad y lluvias muy variables.',
    vegetacion: 'Cactáceas columnares, agaves, acacias, divi-divi, arbustos espinosos y vegetación halófila; el dosel es bajo y discontinuo.',
    fauna: 'Iguanas, lagartijas, murciélagos, aves terrestres y marinas presentan endemismos insulares y dependen de charcas temporarias y vegetación costera.',
    suelos: 'Calizos o volcánicos, someros, salinos y con poca materia orgánica. La compactación y el ramoneo intenso reducen infiltración; la revegetación debe usar procedencias locales.',
    saberes: [],
    especies: [
      'Divi-divi (Libidibia coriaria)',
      'Cactáceas columnares',
      'Agaves (Agave spp.)',
      'Uva de playa (Coccoloba uvifera)',
      'Acacias nativas',
    ],
    cultivos: ['sisal', 'guandul', 'sorgo', 'batata', 'chile_seco', 'coco', 'moringa', 'nopal'],
    fuentes: [
      { label: 'CEPF — Caribbean Islands Ecosystem Profile', url: 'https://www.cepf.net/sites/default/files/cepf-caribbean-islands-ecosystem-profile-december-2020-english.pdf' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // GT, HN, SV, NI, MX · confianza alta
  montanas_mayas_pino_encino: {
    id: 'montanas_mayas_pino_encino',
    nombre: 'Montañas mayas y bosques de pino-encino',
    emoji: '⛰️',
    color: '#416B3A',
    resumen: 'Bosques montanos de Guatemala, Honduras, El Salvador y Nicaragua, con pinares, encinares, bosque nuboso y mosaicos agrícolas determinados por altitud, exposición y fuego.',
    vegetacion: 'Pinos tropicales, encinos, liquidámbar y alisos; en laderas húmedas aparecen helechos arborescentes, epífitas y lauráceas.',
    fauna: 'Quetzal, pavo de cacho, tapir y felinos usan gradientes altitudinales; anfibios y aves endémicas son especialmente sensibles a pérdida de bosque nuboso.',
    suelos: 'Suelos volcánicos o arcillosos de ladera, con materia orgánica superficial. La cobertura permanente, barreras vivas y manejo de caminos son críticos frente a deslizamientos y erosión.',
    saberes: [],
    especies: [
      'Pino ocote (Pinus oocarpa)',
      'Pino de altura (Pinus pseudostrobus)',
      'Encinos (Quercus spp.)',
      'Liquidámbar (Liquidambar styraciflua)',
      'Aliso (Alnus acuminata)',
    ],
    cultivos: ['cafe', 'maiz_tropical', 'poroto_trepador', 'zapallo_milpa', 'aguacate', 'inga', 'nogal_cafetero', 'vetiver'],
    fuentes: [
      { label: 'CATIE — milpa y agrobiodiversidad K’iche’', url: 'https://repositorio.catie.ac.cr/handle/11554/9716' },
      { label: 'CATIE — conocimientos Maya Mam y K’iche’ en restauración', url: 'https://repositorio.catie.ac.cr/handle/11554/12692' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // US · confianza alta
  noreste_grandes_lagos_bosques: {
    id: 'noreste_grandes_lagos_bosques',
    nombre: 'Bosques del Nordeste y Grandes Lagos',
    emoji: '🍁',
    color: '#4F7444',
    resumen: 'Bosques templados desde Allegheny y Nueva Inglaterra hasta los Grandes Lagos, con arces, hayas, coníferas, humedales y transiciones boreales.',
    vegetacion: 'Arce azucarero, haya, abedules, robles, hemlock, pinos y abetos; pine barrens costeros forman mosaicos abiertos dependientes de fuego.',
    fauna: 'Alce en el norte, venado cola blanca, oso negro, castor, lince canadiense, aves forestales y peces de lagos y ríos.',
    suelos: 'Spodosoles ácidos y arenosos sobre material glaciar al norte, Alfisoles bastante más fértiles al sur, y turberas en las depresiones que el hielo dejó sin desagüe. El mosaico cambia de textura en decenas de metros, así que el promedio de la ecorregión no alcanza: acá una calicata vale más que un mapa. El podzol tiene la fertilidad en los primeros centímetros de mantillo, y si se quema o se raspa queda arena. El hielo del suelo levanta piedra nueva todos los años.',
    saberes: [],
    especies: [
      'Arce azucarero (Acer saccharum)',
      'Haya americana (Fagus grandifolia)',
      'Tsuga (Tsuga canadensis)',
      'Pino blanco (Pinus strobus)',
      'Abedul de papel (Betula papyrifera)',
      'Roble rojo (Quercus rubra)',
      'Manoomin (Zizania palustris)',
    ],
    cultivos: ['arce_azucarero', 'manzano', 'arandano', 'arroz_salvaje', 'avena', 'papa', 'maiz_tropical', 'soja', 'trebol_blanco'],
    fuentes: [
      { label: 'NPS — Indigenous Knowledge, Central', url: 'https://www.nps.gov/subjects/tek/central.htm' },
      { label: 'USDA NAL — Three Sisters', url: 'https://www.nal.usda.gov/collections/stories/three-sisters' },
      { label: 'EPA — Ecoregions of North America', url: 'https://www.epa.gov/eco-research/ecoregions-north-america' },
    ],
  },

  // MX · confianza alta
  oaxaca_sierras_bosques_comunales: {
    id: 'oaxaca_sierras_bosques_comunales',
    nombre: 'Sierras de Oaxaca: pino-encino y bosque mesófilo',
    emoji: '⛰️',
    color: '#35684C',
    resumen: 'Relieve abrupto con pino-encino, bosque mesófilo, barrancas húmedas y mosaicos agrícolas de altísima diversidad biocultural.',
    vegetacion: 'Pinos, encinos, liquidámbar, magnolias, alisos, helechos arborescentes, epífitas y selvas en pisos bajos.',
    fauna: 'Jaguar, puma, tapir en vertientes bajas, venados, aves endémicas, salamandras y gran diversidad de insectos.',
    suelos: 'Andosoles de ceniza en las partes altas —livianos, con retención de agua altísima y fijación fuerte de fósforo— sobre Acrisoles y Luvisoles de ladera, y Leptosoles pedregosos en los filos. La pendiente manda sobre todo lo demás: bajo café de sombra, terraza o milpa con barreras vivas el perfil aguanta décadas, y descubierto se va en dos temporales. El corte de un camino sobre Andosol es el arranque más común de un deslizamiento. La niebla del mesófilo es agua que ningún pluviómetro registra.',
    saberes: [],
    especies: [
      'Pinos (Pinus spp.)',
      'Encinos (Quercus spp.)',
      'Liquidámbar (Liquidambar styraciflua)',
      'Magnolias (Magnolia spp.)',
      'Aliso (Alnus acuminata)',
      'Ocote colorado (Pinus patula)',
      'Helechos arborescentes (Cyathea spp.)',
    ],
    cultivos: ['maiz_tropical', 'poroto_trepador', 'zapallo_milpa', 'cafe', 'amaranto', 'chile_seco', 'inga', 'agave'],
    fuentes: [
      { label: 'CONAFOR — Pedir permiso al bosque', url: 'https://www.gob.mx/conafor/articulos/pedir-permiso-al-bosque' },
      { label: 'CONAFOR — Pueblos Mancomunados', url: 'https://www.gob.mx/conafor/prensa/pueblos-mancomunados-de-oaxaca-ejemplo-de-aprovechamiento-forestal-sostenible' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // US · confianza base_ecologica
  ozarks_transicion_bosque_pradera: {
    id: 'ozarks_transicion_bosque_pradera',
    nombre: 'Ozarks y transición bosque–pradera del Medio Oeste',
    emoji: '🌳',
    color: '#687342',
    resumen: 'Mesetas y colinas interiores con robledales, pinares, sabanas, dolinas, manantiales y bordes de pradera definidos por sustrato y fuego.',
    vegetacion: 'Robles y nogales, pino shortleaf, cedro rojo, pastos de pradera y comunidades calcáreas en claros.',
    fauna: 'Venado, pavo, oso negro recolonizante, murciélagos cavernícolas, salamandras y peces de manantial.',
    suelos: 'Suelos residuales de caliza y dolomía: lo que queda cuando el carbonato se disuelve es pedregullo de chert y arcilla, así que buena parte del volumen es piedra y el suelo guarda mucha menos agua de la que el espesor promete. En partes hay además un piso endurecido que corta la raíz. Y todo esto es karst: lo que se tira arriba llega al manantial en horas y sin filtrar, de modo que dónde va el pozo negro o el estiércol importa acá más que en casi ningún otro lado. El cedro que avanza es fuego sacado del sistema.',
    saberes: [],
    especies: [
      'Roble blanco (Quercus alba)',
      'Nogal negro (Juglans nigra)',
      'Pino shortleaf (Pinus echinata)',
      'Pawpaw (Asimina triloba)',
      'Big bluestem (Andropogon gerardii)',
      'Little bluestem (Schizachyrium scoparium)',
      'Cedro rojo (Juniperus virginiana)',
    ],
    cultivos: ['pecan', 'maiz_tropical', 'soja', 'trigo', 'durazno', 'batata', 'arandano', 'alfalfa'],
    fuentes: [
      { label: 'EPA — Ecoregions of North America', url: 'https://www.epa.gov/eco-research/ecoregions-north-america' },
      { label: 'NRCS — Ecological Site Descriptions', url: 'https://www.nrcs.usda.gov/getting-assistance/technical-assistance/ecological-sciences/ecological-site-descriptions' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // US · confianza alta
  pacifico_noroeste_bosques_coniferas: {
    id: 'pacifico_noroeste_bosques_coniferas',
    nombre: 'Bosques de coníferas del Pacífico Noroeste',
    emoji: '🌲',
    color: '#235E48',
    resumen: 'Bosques lluviosos costeros, Puget Lowland y Cascadas con enormes coníferas, ríos salmoneros y gradientes desde selva templada hasta bosque seco oriental.',
    vegetacion: 'Abeto Douglas, western hemlock, cedro rojo, Sitka spruce, pino ponderosa al este, huckleberries y sotobosque de helechos.',
    fauna: 'Salmón y steelhead, oso negro, wapití Roosevelt, búho moteado, castor y anfibios forestales.',
    suelos: 'Andisoles de ceniza en las Cascadas —livianos, con retención de agua altísima y fijación fuerte de fósforo— y Spodosoles ácidos en la costa. Hay muchísima materia orgánica pero fría, así que se mineraliza despacio y el nitrógeno es el que falta: lo libera la madera que se pudre, y por eso el tronco caído grande es la cuna del bosque siguiente. En el Puget Lowland el till glaciar deja un piso compacto que estanca. Pisar en húmedo con máquina compacta el perfil por décadas, y el corte de camino es de donde salen casi todos los deslizamientos.',
    saberes: [],
    especies: [
      'Abeto Douglas (Pseudotsuga menziesii)',
      'Cedro rojo occidental (Thuja plicata)',
      'Tsuga occidental (Tsuga heterophylla)',
      'Sitka spruce (Picea sitchensis)',
      'Helecho espada (Polystichum munitum)',
      'Huckleberry (Vaccinium membranaceum)',
      'Salmón Chinook (Oncorhynchus tshawytscha)',
    ],
    cultivos: ['avellano', 'arandano', 'manzano', 'cerezo', 'papa', 'lupulo', 'raigras', 'trebol_blanco'],
    fuentes: [
      { label: 'USFS — Warm Springs fire knowledge', url: 'https://research.fs.usda.gov/treesearch/59061' },
      { label: 'NOAA — Puget Sound Tribal co-management', url: 'https://www.fisheries.noaa.gov/west-coast/sustainable-fisheries/puget-sound-salmon-and-steelhead-fisheries' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // MX · confianza media
  pacifico_sur_chiapas_bosque_seco: {
    id: 'pacifico_sur_chiapas_bosque_seco',
    nombre: 'Bosques secos del Pacífico sur y Depresión de Chiapas',
    emoji: '🍂',
    color: '#A16F3C',
    resumen: 'Planicies, laderas y valles cálidos desde Guerrero y Oaxaca hasta Chiapas, con selva caducifolia y transición a sabanas y bosques montanos.',
    vegetacion: 'Copales, cazahuates, parota, pochote, guanacaste, cactáceas y pastos estacionales.',
    fauna: 'Jaguar, ocelote, venado, pecarí, iguanas, chachalacas y murciélagos.',
    suelos: 'Leptosoles pedregosos en ladera y Vertisoles arcillosos profundos en la Depresión Central, que es sombra de lluvia: el suelo del valle es bueno pero se agrieta en seco y se vuelve intrabajable en húmedo. La milpa acá sube a pendientes de treinta y cuarenta por ciento, y ahí la quema anual sin descanso es lo que convirtió a la región en una de las más erosionadas del país. El viento de Tehuantepec agrega lo suyo: sopla meses sobre suelo descubierto y se lleva el polvo fino, que es justo la fracción que retiene agua y nutrientes.',
    saberes: [],
    especies: [
      'Parota (Enterolobium cyclocarpum)',
      'Pochote (Ceiba aesculifolia)',
      'Copal (Bursera spp.)',
      'Cazahuate (Ipomoea spp.)',
      'Cacahuananche (Gliricidia sepium)',
      'Guaje (Leucaena esculenta)',
      'Nanche (Byrsonima crassifolia)',
    ],
    cultivos: ['maiz_tropical', 'chile_seco', 'cana_azucar', 'zapallo_milpa', 'guandul', 'gliricidia', 'vetiver'],
    fuentes: [
      { label: 'CONABIO — La milpa', url: 'https://www.biodiversidad.gob.mx/diversidad/sistemas-productivos/milpa' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // MX · confianza base_ecologica
  revillagigedo_ecosistemas_insulares: {
    id: 'revillagigedo_ecosistemas_insulares',
    nombre: 'Islas Revillagigedo',
    emoji: '🏝️',
    color: '#4E7866',
    resumen: 'Islas volcánicas oceánicas remotas con matorral, bosque seco y alto endemismo, extremadamente sensibles a especies invasoras y perturbación.',
    vegetacion: 'Matorral y bosque bajo adaptado a viento, sal y sequía; la composición difiere entre islas y pisos altitudinales.',
    fauna: 'Aves marinas y terrestres endémicas, reptiles y grandes agregaciones marinas alrededor del archipiélago.',
    suelos: 'Suelos volcánicos jóvenes, someros y expuestos a erosión; recuperación puede ser lenta tras invasiones o pérdida de cobertura.',
    saberes: [],
    especies: [
      'Guayabillo (Psidium socorrense)',
      'Palma de Socorro (Brahea edulis)',
      'Zenzontle de Socorro (Mimus graysoni)',
    ],
    aptitud: [
      { uso: 'pasturas', delta: -35, razon: 'El bosque seco tropical premia las pasturas; acá el ganado introducido fue el daño principal —las ovejas de Socorro se erradicaron después de décadas de erosión— y el archipiélago está deshabitado y protegido.' },
      { uso: 'huerta', delta: -30, razon: 'Suelos volcánicos someros, sin agua dulce permanente y con endemismo alto: cada insumo que llega a la isla es una vía de entrada de invasoras.' },
      { uso: 'frutales', delta: -30, razon: 'Ninguna especie introducida es inocua en una isla oceánica de este tamaño.' },
      { uso: 'forestal', delta: -30, razon: 'La recuperación de la cobertura es lenta y lo que hay es endémico: no hay volumen que extraer ni margen para reemplazarlo.' },
      { uso: 'reserva', delta: 30, razon: 'Es el corazón terrestre de la reserva marina más grande de México, y su valor depende de que las islas sigan sin uso.' },
    ],
    fuentes: [
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
      { label: 'CONABIO — Ecosistemas de México', url: 'https://www.biodiversidad.gob.mx/ecosistemas/ecosismex.html' },
    ],
  },

  // US · confianza base_ecologica
  rocosas_norte_praderas_montanas: {
    id: 'rocosas_norte_praderas_montanas',
    nombre: 'Rocosas del norte y praderas de piedemonte',
    emoji: '🏔️',
    color: '#536B4B',
    resumen: 'Bosques montanos, valles secos, parque de álamos y praderas de piedemonte en un paisaje de nieve, fuego y gradientes altitudinales.',
    vegetacion: 'Pino ponderosa, lodgepole, abeto Douglas, alerce occidental, álamos y pastizales de festucas.',
    fauna: 'Alce, ciervo mulo, wapití, oso grizzly, lobo, glotón y urogallos.',
    suelos: 'Mollisoles profundos de pradera en el piedemonte —horizonte oscuro sobre till glaciar y loess— y suelos forestales de montaña montados sobre la capa de ceniza del Mazama, que es de donde sale casi toda la fertilidad y el agua disponible de la ladera. Esa capa tiene decímetros, no metros: cuando el camino, la saca de madera o el sobrepastoreo la levantan, abajo hay grava y el sitio no vuelve en una vida. El deshielo, y no la lluvia de verano, es lo que reparte la humedad del año.',
    saberes: [],
    especies: [
      'Pino ponderosa (Pinus ponderosa)',
      'Abeto Douglas (Pseudotsuga menziesii)',
      'Alerce occidental (Larix occidentalis)',
      'Pino contorta (Pinus contorta var. latifolia)',
      'Álamo temblón (Populus tremuloides)',
      'Festuca de Idaho (Festuca idahoensis)',
      'Agropiro azul (Pseudoroegneria spicata)',
    ],
    cultivos: ['cebada', 'trigo', 'avena', 'papa', 'colza', 'alfalfa', 'trebol_blanco'],
    fuentes: [
      { label: 'USDA-NRCS — Indigenous Stewardship Methods', url: 'https://www.nrcs.usda.gov/sites/default/files/2024-10/IndigenousStewardship.pdf' },
      { label: 'EPA — Ecoregions of North America', url: 'https://www.epa.gov/eco-research/ecoregions-north-america' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // US · confianza alta
  rocosas_sur_sky_islands: {
    id: 'rocosas_sur_sky_islands',
    nombre: 'Rocosas del sur y bosques montanos del Suroeste',
    emoji: '🏔️',
    color: '#4C6848',
    resumen: 'Cordilleras desde Arizona y Nuevo México a Colorado y Utah, con islas de pino-encino, coníferas frías, praderas altas y cabeceras nivales.',
    vegetacion: 'Pino ponderosa, pinyon-juniper, abeto Douglas, spruce, aspen, encinos de Arizona y praderas subalpinas.',
    fauna: 'Wapití, venado mulo, oso negro, puma, borrego cimarrón y aves montanas.',
    suelos: 'Mollisoles de pradera alta, Alfisoles bajo bosque y suelos volcánicos poco desarrollados, todos en pendiente y todos delgados. Lo que define el manejo acá es el fuego: después de un incendio severo el suelo queda hidrofóbico —repele el agua en vez de absorberla— y la primera tormenta del monzón se lleva la ladera entera en forma de flujo de detritos. La ventana para estabilizar una cuenca quemada es la estación seca que sigue, no la del año siguiente.',
    saberes: [],
    especies: [
      'Pino ponderosa (Pinus ponderosa)',
      'Pino piñonero (Pinus edulis)',
      'Enebro de Alligator (Juniperus deppeana)',
      'Encino de Emory (Quercus emoryi)',
      'Picea de Engelmann (Picea engelmannii)',
      'Álamo temblón (Populus tremuloides)',
      'Navajita azul (Bouteloua gracilis)',
    ],
    cultivos: ['maiz_tropical', 'poroto_trepador', 'zapallo_milpa', 'chile_seco', 'manzano', 'durazno', 'pecan', 'alfalfa'],
    fuentes: [
      { label: 'NPS — Ancestral Pueblo Farming', url: 'https://home.nps.gov/band/learn/historyculture/ancestral-pueblo-farming.htm' },
      { label: 'NPS — Indigenous Knowledge, Southwest', url: 'https://home.nps.gov/subjects/tek/southwest.htm' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // BZ, HN, NI · confianza base_ecologica
  sabanas_pino_belice_mosquitia: {
    id: 'sabanas_pino_belice_mosquitia',
    nombre: 'Sabanas y pinares de Belice y la Mosquitia',
    emoji: '🌲',
    color: '#718B45',
    resumen: 'Mosaico tropical de pino caribeño, pastizal, palmares y humedales sobre suelos ácidos, arenosos o encharcables. El fuego y el agua determinan la apertura del paisaje.',
    vegetacion: 'Pino caribeño, palmas, ciperáceas, gramíneas y arbustos resistentes al fuego, con islas de bosque latifoliado y bosques de galería.',
    fauna: 'Venado cola blanca, tapir, felinos, aves de sabana y fauna acuática usan el mosaico; la conectividad con selvas vecinas es esencial.',
    suelos: 'Arenosos, ácidos, pobres en nutrientes y con drenaje muy variable. Las quemas fuera de régimen, el drenaje y el tránsito pesado dañan turbas, raíces y costras superficiales.',
    saberes: [],
    especies: [
      'Pino caribeño (Pinus caribaea)',
      'Palma de guano (Sabal spp.)',
      'Nance (Byrsonima crassifolia)',
      'Ciperáceas (Cyperaceae)',
      'Encinos tropicales (Quercus spp.)',
    ],
    cultivos: ['maiz_tropical', 'yuca', 'arroz', 'caupi', 'coco', 'guandul', 'pasto_elefante', 'gliricidia'],
    fuentes: [
      { label: 'UNESCO — conocimiento Mayangna y biodiversidad', url: 'https://ich.unesco.org/en/project-education/reinforcing-the-transmission-of-mayangna-knowledge-and-culture-in-the-classroom-00493' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // US · confianza alta
  santa_lucia_matorral_montano: {
    id: 'santa_lucia_matorral_montano',
    nombre: 'Santa Lucía: matorral montano y laderas que se mueven',
    emoji: '⛰️',
    color: '#6E7A4B',
    resumen: 'La sierra costera de Monterey y San Luis Obispo, con el relieve costero más abrupto del oeste continental, el abeto de Santa Lucía como endémico y el límite austral de la secuoya en los cañones.',
    vegetacion: 'Encino de cañón y encino interior, tanoak, madroño, laurel de California, chamiso y manzanita; coulter pine y sugar pine en las exposiciones norte, abeto de Santa Lucía en manchones y bosquetes de secuoya en los cañones que miran al Pacífico.',
    fauna: 'Cóndor de California reintroducido en Big Sur, puma, venado bura, salmón y trucha arcoiris anádroma en los arroyos cortos de la vertiente oeste.',
    suelos: 'La serie Sur -la del propio rango de Santa Lucía- arranca en 30 % de pendiente: en la descripción oficial no existe el terreno llano, el rango es de 30 a 85 %, el escurrimiento es rápido o muy rápido y el texto registra movimiento gravitacional del suelo cuesta abajo como característica de la serie, no como accidente. Es moderadamente profunda y algo excesivamente drenada, formada sobre esquisto, arenisca, lutita, gneis y roca ígnea ácida, con 1 a 25 % de la superficie en afloramientos, bochones y piedras. Declara tres usos y ninguno es agrícola: recreación, fauna y cuenca. SoilGrids da Kastanozems 80,7 %, Cambisols 9,2 % y Luvisols 9,0 %, sin nada lixiviado: el Kastanozem es la traducción WRB del Haploxeroll de la serie, así que las dos clasificaciones coinciden sin haberse consultado. El USGS documenta en esta costa los desprendimientos que cortan la Ruta 1 -Mud Creek en mayo de 2017, Rat Creek en enero de 2021- y agrega un matiz que conviene no perder: el microclima de Big Sur hace que la vegetación vuelva rápido, así que la ventana de peligro después del fuego dura menos acá que en el chaparral seco de más al sur, aunque el desprendimiento sea más grande porque el relieve es más grande. El zonal de HWSD v2 sigue sin extraerse.',
    saberes: [],
    especies: [
      'Abeto de Santa Lucía (Abies bracteata)',
      'Secuoya costera (Sequoia sempervirens)',
      'Coulter pine (Pinus coulteri)',
      'Encino de cañón (Quercus chrysolepis)',
      'Tanoak (Notholithocarpus densiflorus)',
      'Madroño del Pacífico (Arbutus menziesii)',
      'Laurel de California (Umbellularia californica)',
    ],
    cultivos: ['vid', 'olivo', 'higuera', 'lavanda'],
    aptitud: [
      { uso: 'reserva', delta: 15, razon: 'La descripción oficial de la serie Sur no declara ningún uso productivo -recreación, fauna y cuenca-, su pendiente mínima es 30 % y registra que el suelo se mueve cuesta abajo por gravedad. Lo que hay acá que valga la pena sostener es la ladera.' },
      { uso: 'huerta', delta: -25, razon: 'No hay terreno llano en el rango: la serie del lugar va de 30 a 85 % de pendiente, con escurrimiento rápido o muy rápido. La poca agricultura de la zona está en las terrazas del pie, mirando al valle del Salinas, no en la sierra.' },
    ],
    fuentes: [
      SERIE_SUR,
      { label: 'USGS — Big Sur landslides (Mud Creek 2017, Rat Creek 2021 y la recuperación rápida de la vegetación)', url: 'https://www.usgs.gov/special-topics/big-sur-landslides' },
      SOILGRIDS,
      HENGL,
      RESOLVE_AMERICA,
    ],
  },

  // BZ, GT, MX · confianza alta
  selva_maya_peten_yucatan: {
    id: 'selva_maya_peten_yucatan',
    nombre: 'Selva Maya de Petén y Yucatán',
    emoji: '🌳',
    color: '#1F6B45',
    resumen: 'Bosque tropical de tierras bajas sobre calizas que conecta el norte de Guatemala, Belice y la península de Yucatán. Alterna selva alta o mediana, bajos estacionalmente inundables y claros en distintas fases de sucesión.',
    vegetacion: 'Ramón, chicozapote, caoba, cedro, ceibas, palmas y lianas; la altura y caducidad cambian con la profundidad del suelo y la duración de la sequía.',
    fauna: 'Jaguar, tapir centroamericano, pecarí de labios blancos, mono aullador y pavo ocelado requieren grandes corredores forestales y aguadas conservadas.',
    suelos: 'Suelos calizos someros y pedregosos alternan con arcillas en depresiones. El mantillo y la cobertura sostienen la fertilidad; removerlos acelera escorrentía, erosión y pérdida de humedad.',
    saberes: [],
    especies: [
      'Ramón (Brosimum alicastrum)',
      'Chicozapote (Manilkara zapota)',
      'Caoba (Swietenia macrophylla)',
      'Ceiba (Ceiba pentandra)',
      'Cacao (Theobroma cacao)',
    ],
    cultivos: ['maiz_tropical', 'poroto_trepador', 'zapallo_milpa', 'chile_seco', 'yuca', 'cacao', 'inga', 'vetiver'],
    aptitud: [
      { uso: 'huerta', delta: 0, razon: 'La milpa de roza sobre caliza somera funciona con descanso largo, y ese es el punto: el suelo está en las bolsas entre piedra y la fertilidad es el mantillo. Con descanso corto el sistema se cae; con descanso, es el uso histórico y el que mejor conserva.' },
    ],
    fuentes: [
      { label: 'FAO — Ich Kool, milpa maya', url: 'https://www.fao.org/giahs/giahs-around-the-world/mexico-ich-kool-mayan-milpa-system/en' },
      { label: 'UNESCO — Reserva de Biosfera Maya', url: 'https://www.unesco.org/es/articles/reserva-de-biosfera-maya-un-referente-latinoamericano-un-ejemplo-al-mundo' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // MX · confianza alta
  selva_maya_yucatan: {
    id: 'selva_maya_yucatan',
    nombre: 'Selva Maya y península de Yucatán',
    emoji: '🌳',
    color: '#1E6B45',
    resumen: 'Planicie kárstica con selvas húmedas y secas, bajos inundables, cenotes y acahuales que conectan México con Guatemala y Belice.',
    vegetacion: 'Ramón, chicozapote, caoba, ceiba, zapotes, palmas y lianas; altura y caducidad responden a lluvia, roca y profundidad de suelo.',
    fauna: 'Jaguar, tapir, pecarí de labios blancos, mono aullador, pavo ocelado y gran diversidad de murciélagos.',
    suelos: 'Leptosoles calizos de diez o veinte centímetros metidos en bolsones entre la roca, alternando con arcillas pesadas en los bajos inundables. La fertilidad no está en el perfil sino en el mantillo y en la biomasa parada, y de ahí que la milpa con descanso funcione y el cultivo continuo no: al tercer año no queda de dónde. La clasificación maya del suelo —k\'ankab rojo, box lu\'um negro, tsek\'el pedregoso— es más útil que cualquier mapa porque trabaja a la escala del bolsón. Y no hay ríos: lo que se derrama llega al acuífero en horas y sin filtro.',
    saberes: [],
    especies: [
      'Ramón (Brosimum alicastrum)',
      'Chicozapote (Manilkara zapota)',
      'Caoba (Swietenia macrophylla)',
      'Ceiba (Ceiba pentandra)',
      'Chaká (Bursera simaruba)',
      'Palma de huano (Sabal yapa)',
      "Ya'axnik (Vitex gaumeri)",
    ],
    cultivos: ['maiz_tropical', 'poroto_trepador', 'zapallo_milpa', 'chile_seco', 'yuca', 'platano', 'inga', 'vetiver'],
    fuentes: [
      { label: 'FAO — Ich Kool, milpa maya', url: 'https://www.fao.org/giahs/giahs-around-the-world/mexico-ich-kool-mayan-milpa-system/en' },
      { label: 'CONABIO — La milpa', url: 'https://www.biodiversidad.gob.mx/diversidad/sistemas-productivos/milpa' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // US · confianza alta
  sierra_nevada_coniferas: {
    id: 'sierra_nevada_coniferas',
    nombre: 'Sierra Nevada: bosque mixto de coníferas',
    emoji: '🏔️',
    color: '#4E7147',
    resumen: 'Cinturón de coníferas de la Sierra Nevada sobre granito, con nieve de invierno que es la reserva de agua de medio estado y un régimen de fuego alterado por un siglo de supresión.',
    vegetacion: 'Pino ponderosa, sugar pine, Jeffrey pine, white fir, cedro incienso, roble negro de California y sequoia gigante en bosquetes; sotobosque de manzanita y ceanothus.',
    fauna: 'Oso negro, puma, venado bura, marta, pájaro carpintero bellotero y anfibios de laguna de altura.',
    suelos: 'Granito descompuesto, y el horizonte oscuro es más grueso de lo que suele decirse. La serie Shaver, la extensiva del cinturón de coníferas, es profunda a muy profunda, de textura gruesa y con un epipedón úmbrico de 50 a 90 cm: la reserva de agua y de materia orgánica está arriba y es espesa. Lo que frena el agua está abajo: la conductividad saturada es de moderadamente alta a alta en el suelo y de muy baja a baja en la roca meteorizada, que aparece entre 100 y 200 cm. El agua entra rápido, baja rápido y después corre de costado sobre el saprolito, y eso es lo que hay que leer antes de cortar una ladera. La serie Holland, la otra extensiva, es muy profunda sobre cuarzodiorita y granodiorita. Las dos declaran un solo uso: madera de coníferas, cuenca, fauna y recreación. Sobre el fuego hay una medición que conviene no simplificar: en el incendio Caldor de 2021, en la Sierra oriental y sobre una sola unidad de suelo arenoso de till glaciar, la retención de agua y la conductividad hidráulica no cambiaron de forma significativa, lo que cambió fue la mojabilidad; el suelo sin quemar ya era hidrófobo, con ángulo de contacto aparente mayor a 90 grados, y la ceniza de arriba resultó hidrófila, con ángulo menor a 10 grados. Son trece muestras de una unidad, no la Sierra entera. SoilGrids medido contra el polígono da Cambisols 50,4 %, Luvisols 25,5 %, Kastanozems 18,6 % y Chernozems 2,9 %, con 0,6 % de lixiviados: delta 0. Y acá las dos clasificaciones no coinciden, que es lo más útil que dio la corrida: el zonal no devuelve ni un píxel de Umbrisols, que es el grupo que la WRB define por el horizonte oscuro de baja saturación de bases, y ese horizonte es el que la serie Shaver tiene de 50 a 90 cm de espesor. El producto global pierde la reserva de agua y de carbono que la descripción de serie mide. Con la advertencia de siempre: Shaver es una serie y la ecorregión tiene decenas. El zonal de HWSD v2 sigue sin extraerse.',
    saberes: [],
    especies: [
      'Pino ponderosa (Pinus ponderosa)',
      'Sugar pine (Pinus lambertiana)',
      'Cedro incienso (Calocedrus decurrens)',
      'White fir (Abies concolor)',
      'Roble negro de California (Quercus kelloggii)',
      'Sequoia gigante (Sequoiadendron giganteum)',
      'Manzanita verde (Arctostaphylos patula)',
    ],
    cultivos: ['alfalfa', 'trebol_blanco', 'avena', 'papa', 'arandano', 'manzano'],
    aptitud: [
      { uso: 'forestal', delta: 5, razon: 'Es el único uso productivo que las descripciones oficiales de las dos series extensivas del cinturón -Shaver y Holland- declaran: producción comercial de coníferas. El epipedón úmbrico de 50 a 90 cm de Shaver es la base de eso.' },
      { uso: 'huerta', delta: -10, razon: 'No por el suelo, que es profundo, sino por el agua y el frente: el perfil drena rápido hasta el saprolito y la sección de control de humedad queda seca de junio a octubre. Huerta de verano acá es huerta con riego todos los días.' },
    ],
    fuentes: [
      SERIE_SHAVER,
      SERIE_HOLLAND,
      { label: 'Sion et al. 2023 — Assessment of the effects of the 2021 Caldor megafire on soil physical properties, eastern Sierra Nevada, Fire 6(2):66, doi:10.3390/fire6020066', url: 'https://doi.org/10.3390/fire6020066' },
      SOILGRIDS,
      HENGL,
      RESOLVE_AMERICA,
    ],
  },

  // MX, US · confianza media
  sierras_madre_pino_encino: {
    id: 'sierras_madre_pino_encino',
    nombre: 'Bosques de pino-encino de las Sierras Madre',
    emoji: '🌲',
    color: '#3F6C45',
    resumen: 'Cordilleras Occidental y Oriental con gradientes de pino, encino, bosque mixto y pequeñas islas húmedas sobre cuencas áridas.',
    vegetacion: 'Pinos, encinos, madroños, enebros y pastizales montanos; composición cambia con altitud, orientación y régimen de fuego.',
    fauna: 'Oso negro, puma, venado cola blanca, guacamaya verde y aves montanas; barrancas conectan ambientes templados y tropicales.',
    suelos: 'Dos químicas distintas bajo el mismo bosque: la Occidental está sobre ignimbrita volcánica y da suelos ácidos, la Oriental sobre caliza y da suelos alcalinos, y eso decide qué pino y qué encino prospera en cada ladera más que la altura. El mantillo de acícula se descompone despacio y es la única reserva de nutrientes; abajo hay poco perfil y mucha pendiente. Un incendio severo lo consume y deja la roca. Los caminos mal trazados juntan el escurrimiento de media ladera en un punto y abren cárcavas que ya no se cierran.',
    saberes: [],
    especies: [
      'Pino de Chihuahua (Pinus leiophylla)',
      'Pino real (Pinus engelmannii)',
      'Pino chino (Pinus teocote)',
      'Encinos (Quercus spp.)',
      'Madroño (Arbutus spp.)',
      'Táscate (Juniperus deppeana)',
      'Manzanita (Arctostaphylos pungens)',
    ],
    cultivos: ['maiz_tropical', 'poroto_trepador', 'amaranto', 'durazno', 'manzano', 'aguacate', 'cafe', 'chile_seco'],
    fuentes: [
      { label: 'CONAFOR — Silvicultura comunitaria', url: 'https://www.gob.mx/conafor/documentos/silvicultura-comunitaria-27813' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // MX · confianza media
  sonora_sinaloa_bosque_seco_desierto: {
    id: 'sonora_sinaloa_bosque_seco_desierto',
    nombre: 'Desierto Sonorense y transición seca de Sonora–Sinaloa',
    emoji: '🌵',
    color: '#C28E3F',
    resumen: 'Gradiente desde desierto cálido de lluvias bimodales hasta bosque seco subtropical del piedemonte y planicies sinaloenses.',
    vegetacion: 'Saguaro y sahuaro, palo verde, palo fierro, mezquite, ocotillo y cactáceas; hacia el sur aumentan árboles caducifolios y lianas.',
    fauna: 'Berrendo sonorense, venado bura, pecarí, monstruo de Gila, tortuga del desierto, murciélagos nectarívoros y aves del matorral.',
    suelos: 'Aridisoles con caliche: el horizonte petrocálcico aparece a veces a treinta centímetros y es el que decide qué se puede plantar, porque corta la raíz y el agua por igual. Arriba hay pavimento y costra que el tránsito rompe en una pasada y que tarda décadas en rehacerse. En las planicies de Sonora y Sinaloa, en cambio, hay Vertisoles y aluviales profundos donde está toda la agricultura de riego, y ahí el problema no es la sequía sino la sal que sube con cada campaña.',
    saberes: [],
    especies: [
      'Saguaro (Carnegiea gigantea)',
      'Cardón (Pachycereus pringlei)',
      'Palo fierro (Olneya tesota)',
      'Palo verde (Parkinsonia spp.)',
      'Ocotillo (Fouquieria splendens)',
      'Torote (Bursera microphylla)',
      'Mezquite (Prosopis spp.)',
    ],
    cultivos: ['sorgo', 'chile_seco', 'cebolla', 'naranjo', 'datilera', 'nopal', 'agave', 'mezquite'],
    fuentes: [
      { label: 'CONABIO — Ecosistemas de México', url: 'https://www.biodiversidad.gob.mx/ecosistemas/ecosismex.html' },
      { label: 'EPA — Ecoregions of North America', url: 'https://www.epa.gov/eco-research/ecoregions-north-america' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // US · confianza media
  sudeste_sabanas_pino_largo: {
    id: 'sudeste_sabanas_pino_largo',
    nombre: 'Sabanas y pinares abiertos del Sudeste',
    emoji: '🔥',
    color: '#7A8B47',
    resumen: 'Planicies costeras y piedemontes con pino de hoja larga, sabanas húmedas, claros y bosques mixtos históricamente mantenidos por fuego frecuente de baja severidad.',
    vegetacion: 'Pino longleaf, wiregrass, palmettos, robles y una flora herbácea muy rica; pequeños cambios de relieve controlan humedad.',
    fauna: 'Tortuga gopher, pájaro carpintero de cresta roja, codorniz bobwhite, venado y anfibios de humedales temporarios.',
    suelos: 'Ultisoles arenosos, ácidos y muy lavados, con poquísima capacidad de retener nutrientes: lo que se aplica de golpe se va con la primera lluvia, así que acá se fertiliza poco y seguido, y sobre todo con materia orgánica. Abajo de la arena suele haber una capa que frena el agua, y por eso a un metro de desnivel cambia todo, de sabana húmeda a médano seco. El fuego frecuente quema acículas, no el suelo; el que sí lo daña es el incendio severo que llega después de décadas de mantillo acumulado sin quemar.',
    saberes: [],
    especies: [
      'Pino longleaf (Pinus palustris)',
      'Wiregrass (Aristida stricta)',
      'Saw palmetto (Serenoa repens)',
      'Roble turkey (Quercus laevis)',
      'Planta jarro (Sarracenia flava)',
      'Rivercane (Arundinaria spp.)',
      'Tortuga gopher (Gopherus polyphemus)',
    ],
    cultivos: ['pecan', 'batata', 'mani', 'caupi', 'maiz_tropical', 'sorgo', 'durazno', 'arandano'],
    aptitud: [
      { uso: 'forestal', delta: 10, razon: 'La sabana de pino de hoja larga se mantiene con fuego prescripto cada dos o tres años: acá el uso forestal incluye quemar, no evitarlo. Excluir el fuego cierra el dosel y se pierde el sotobosque, que es donde está la diversidad.' },
    ],
    fuentes: [
      { label: 'NRCS — Cultural Burning factsheet index', url: 'https://www.nrcs.usda.gov/resources/guides-and-instructions/prescribed-burning-ac-338-conservation-practice-standard' },
      { label: 'NPS — Rivercane', url: 'https://home.nps.gov/articles/000/rivercane.htm' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // CR, PA · confianza alta
  talamanca_caribe_sur: {
    id: 'talamanca_caribe_sur',
    nombre: 'Talamanca y Caribe sur',
    emoji: '🍫',
    color: '#285C43',
    resumen: 'Gradiente continuo desde tierras bajas caribeñas hasta bosques nubosos, robledales y páramos de la cordillera de Talamanca entre Costa Rica y Panamá.',
    vegetacion: 'Selva húmeda, palmas y bosques ribereños abajo; lauráceas, robles, bambúes, epífitas y vegetación achaparrada en altura.',
    fauna: 'Jaguar, tapir, quetzal, águila harpía y numerosos anfibios aprovechan la continuidad altitudinal y las cuencas bien conservadas.',
    suelos: 'Suelos ácidos y muy húmedos en laderas, con elevada materia orgánica en sectores fríos. La remoción del dosel aumenta erosión, deslizamientos y pérdida de nutrientes.',
    saberes: [],
    especies: [
      'Cacao (Theobroma cacao)',
      'Laurel (Cordia alliodora)',
      'Guaba (Inga spp.)',
      'Robles de altura (Quercus spp.)',
      'Pejibaye (Bactris gasipaes)',
    ],
    cultivos: ['cacao', 'cafe', 'yuca', 'vainilla', 'pupunha', 'platano_sombra', 'inga', 'nogal_cafetero'],
    fuentes: [
      { label: 'CATIE — cacaotales Bribri y Cabécar', url: 'https://repositorio.catie.ac.cr/handle/11554/6038' },
      { label: 'CATIE — plantas útiles en fincas Bribri y Cabécar', url: 'https://repositorio.catie.ac.cr/handle/11554/6675' },
      { label: 'UNESCO — La Amistad', url: 'https://www.unesco.org/en/mab/la-amistad' },
    ],
  },

  // MX · confianza base_ecologica
  tamaulipas_texas_pastizal_mezquital: {
    id: 'tamaulipas_texas_pastizal_mezquital',
    nombre: 'Pastizales costeros y mezquitales de Tamaulipas–Texas',
    emoji: '🌾',
    color: '#8E9B57',
    resumen: 'Llanuras cálidas binacionales del Golfo con pastizales, mezquital, matorral espinoso, lagunas y humedales costeros.',
    vegetacion: 'Mezquite, ébano, acacias, huisache, nopales, gramíneas y vegetación halófila; fuego, sequía, huracanes y pastoreo moldean el mosaico.',
    fauna: 'Ocelote, pecarí, venado cola blanca, aves migratorias, codornices y polinizadores.',
    suelos: 'Vertisoles arcillosos que se hinchan y se agrietan con la estación: en seco las grietas se tragan la primera lluvia entera antes de que el perfil llegue a mojarse, y en húmedo se vuelven pasta. La ventana para trabajarlos se mide en días, no en semanas. Se les suman Mollisoles calizos, las arenas del sand sheet y suelos salino-sódicos hacia las lagunas. El mezquital que avanza es consecuencia del sobrepastoreo y de haber sacado el fuego del sistema, no la causa del problema.',
    saberes: [],
    especies: [
      'Mezquite (Prosopis glandulosa)',
      'Ébano tejano (Ebenopsis ebano)',
      'Huisache (Vachellia farnesiana)',
      'Anacahuita (Cordia boissieri)',
      'Palma de Tamaulipas (Sabal mexicana)',
      'Nopal rastrero (Opuntia engelmannii)',
      'Zacates nativos (Bouteloua spp.)',
    ],
    cultivos: ['sorgo', 'mijo', 'chile_seco', 'naranjo', 'alfalfa', 'guandul', 'nopal', 'mezquite'],
    fuentes: [
      { label: 'EPA — Ecoregions of North America', url: 'https://www.epa.gov/eco-research/ecoregions-north-america' },
      { label: 'CONABIO — Ecosistemas de México', url: 'https://www.biodiversidad.gob.mx/ecosistemas/ecosismex.html' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // MX · confianza alta
  tehuacan_cuicatlan_matorral: {
    id: 'tehuacan_cuicatlan_matorral',
    nombre: 'Valle de Tehuacán–Cuicatlán',
    emoji: '🌵',
    color: '#91814A',
    resumen: 'Valle semiárido de extraordinario endemismo, con bosques de cactáceas columnares y una secuencia milenaria de domesticación y manejo del agua.',
    vegetacion: 'Tetechos, cardones, biznagas, izotes, agaves, mezquites y selvas secas en gradientes de altitud y sustrato.',
    fauna: 'Murciélagos polinizadores, guacamaya verde, venados, felinos, reptiles y aves asociadas a cactus columnares.',
    suelos: 'Suelos someros sobre caliza y yeso, pedregosos, alcalinos y con muy poca materia orgánica, con aluviones profundos sólo en los fondos de valle. El agua es lo escaso y el suelo no la guarda: lo único que se puede hacer es frenarla y hacerla infiltrar donde hay perfil, que es exactamente lo que las obras prehispánicas del valle —canales, terrazas, presas de piedra— vienen haciendo hace milenios. Copiar el diseño local rinde más que cualquier obra importada, y el yeso además limita qué crece.',
    saberes: [],
    especies: [
      'Tetecho (Neobuxbaumia tetetzo)',
      'Cardón (Cephalocereus columna-trajani)',
      'Sotolín (Beaucarnea gracilis)',
      'Agaves (Agave spp.)',
      'Izote (Yucca periculosa)',
      'Biznagas (Ferocactus spp.)',
      'Mezquite (Prosopis laevigata)',
    ],
    cultivos: ['maiz_tropical', 'amaranto', 'chia', 'chile_seco', 'nopal', 'agave', 'mezquite'],
    fuentes: [
      { label: 'UNESCO — Tehuacán-Cuicatlán', url: 'https://whc.unesco.org/en/list/1534' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // TT · confianza alta
  trinidad_tobago_bosques: {
    id: 'trinidad_tobago_bosques',
    nombre: 'Bosques de Trinidad y Tobago',
    emoji: '🐦',
    color: '#2D684A',
    resumen: 'Bosques húmedos y secos de islas próximas a Sudamérica, con afinidades continentales y un gradiente completo desde crestas lluviosas hasta costas y arrecifes.',
    vegetacion: 'Bosque siempreverde de cresta y ladera, palmas y lianas; parches de bosque seco, manglar y vegetación litoral en cotas bajas.',
    fauna: 'Motmot de Trinidad, greenlet de Tobago, guácharos, monos, ocelotes en Trinidad y gran diversidad de anfibios, reptiles y aves.',
    suelos: 'Arcillosos y muy lavados en zonas húmedas; más someros y secos en laderas de sotavento. La cobertura protege cuencas cortas que reaccionan rápido a lluvias extremas.',
    saberes: [],
    especies: [
      'Mora (Mora excelsa)',
      'Palmas (Arecaceae)',
      'Heliconias',
      'Cacao (Theobroma cacao)',
      'Mangle rojo (Rhizophora mangle)',
    ],
    cultivos: ['cacao', 'cafe', 'coco', 'name', 'platano', 'arroz', 'caupi', 'inga'],
    fuentes: [
      { label: 'UNESCO — North-East Tobago Biosphere Reserve', url: 'https://www.unesco.org/en/mab/north-east-tobago' },
      { label: 'CEPF — Caribbean Islands Ecosystem Profile', url: 'https://www.cepf.net/sites/default/files/cepf-caribbean-islands-ecosystem-profile-december-2020-english.pdf' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },

  // US · confianza alta
  valle_central_california: {
    id: 'valle_central_california',
    nombre: 'Valle Central de California: pastizal, charcas vernales y aluvión',
    emoji: '🌾',
    color: '#9C9A52',
    resumen: 'Llanura aluvial de clima mediterráneo que fue pastizal perenne y humedal, hoy casi toda agricultura de riego; RESOLVE la clasifica como «Nature Imperiled», el peor de sus cuatro grados.',
    vegetacion: 'Pastos anuales introducidos sobre lo que fue pastizal perenne, roble de valle disperso, bosque ribereño de álamo y sauce, charcas vernales y tulares remanentes.',
    fauna: 'Antilocapra y alce tule reintroducidos, zorro kit de San Joaquín, aves acuáticas migratorias por millones y la fauna endémica de charca vernal, que vive de que el piso cementado exista.',
    suelos: 'Aluvión profundo con un piso cementado que está más arriba de lo que se suele decir. La serie San Joaquín -suelo oficial del estado desde 1997- es un Abruptic Durixeralf moderadamente profundo hasta un duripán, y la descripción oficial ubica ese duripán entre 51 y 102 cm, con la arcilla aumentando más de 15 puntos absolutos de golpe y permeabilidad muy lenta: el escurrimiento va de medio a muy alto en terreno llano, que es lo contrario de lo que sugiere la palabra valle. Ese piso es lo que sostiene las charcas vernales y lo que ahoga un monte frutal si nadie lo rompió antes de plantar. En el oeste del valle hay un segundo problema y no nace acá: las rocas sedimentarias marinas de las Coast Ranges, cuesta arriba, están enriquecidas en selenio, y el riego sin salida de drenaje lo moviliza junto con las sales; el USGS llama a eso el efecto Kesterson y cuenta unas 100.000 ha del valle occidental con napa somera y drenaje insuficiente. Medido con SoilGrids contra el polígono no hay clase dominante, y eso también es un dato: Luvisols 26,4 %, Kastanozems 20,9 %, Vertisols 18,6 %, Cambisols 15,5 %, Regosols 10,7 %, Fluvisols 4,1 % en las fajas de río y 0,1 % de salinos en los sumideros del sur. Cero lixiviados. Los Luvisols son el argílico de la serie San Joaquín y los Vertisols las arcillas de cubeta, así que en eso las dos clasificaciones dicen lo mismo con otras palabras. En lo que no coinciden es en el piso: el zonal no devuelve ni un píxel de Durisols, que es el grupo que la WRB define por la acumulación y la cementación con sílice secundaria, o sea por el duripán mismo. El producto global pierde justo la capa que decide si el frutal se ahoga, y la descripción de serie no. El zonal de HWSD v2 sigue sin extraerse.',
    saberes: [],
    especies: [
      'Roble de valle (Quercus lobata)',
      'Álamo de Fremont (Populus fremontii)',
      'Sauce rojo (Salix laevigata)',
      'Tule (Schoenoplectus acutus)',
      'Pasto de racimo púrpura (Stipa pulchra)',
      'Camarones renacuajo de charca vernal (Lepidurus packardi)',
      'Zorro kit de San Joaquín (Vulpes macrotis mutica)',
    ],
    cultivos: ['arroz', 'almendro', 'nogal', 'pistacho', 'vid', 'durazno', 'naranjo', 'alfalfa', 'trigo', 'cebolla', 'girasol', 'veza'],
    aptitud: [
      { uso: 'huerta', delta: 0, razon: 'En el aluvión profundo del valle la huerta sí va: es una de las regiones hortícolas más productivas del mundo. Pero va enteramente con agua traída, y la asignación de riego es el límite real, no el suelo.' },
      { uso: 'frutales', delta: -5, razon: 'El duripán de la serie San Joaquín está entre 51 y 102 cm y la permeabilidad es muy lenta: el frutal va -la propia descripción oficial lista viña y frutos secos entre los usos-, pero no sin romper el piso antes de plantar, y eso es obra previa, no manejo.' },
      { uso: 'reserva', delta: 10, razon: 'Es la ecorregión que RESOLVE clasifica como «Nature Imperiled»: queda muy poco pastizal y muy poca charca vernal, y lo que queda depende del mismo piso cementado que la agricultura rompe. Un parche remanente adentro de un campo vale más como reserva que como otra cuadra de almendro; el delta no discute el campo que ya existe.' },
    ],
    fuentes: [
      SERIE_SAN_JOAQUIN,
      { label: 'USGS — Linking selenium sources to ecosystems: irrigation (el efecto Kesterson y el drenaje del valle occidental)', url: 'https://www.usgs.gov/mission-areas/water-resources/science/linking-selenium-sources-ecosystems-irrigation' },
      SOILGRIDS,
      HENGL,
      RESOLVE_AMERICA,
    ],
  },

  // MX · confianza media
  veracruz_tabasco_selvas_humedales: {
    id: 'veracruz_tabasco_selvas_humedales',
    nombre: 'Selvas, montañas y humedales de Veracruz–Tabasco',
    emoji: '🌧️',
    color: '#276F58',
    resumen: 'Gradiente del Golfo desde selvas húmedas y bosques montanos hasta selva seca, dunas, ríos y Pantanos de Centla.',
    vegetacion: 'Ceiba, ramón, caoba, chicozapote, palmas, mangles interiores, popales y tulares; en montaña aparecen liquidámbar, encinos y epífitas.',
    fauna: 'Jaguar, tapir, manatí, mono aullador, cocodrilos, peces migratorios y grandes concentraciones de aves acuáticas.',
    suelos: 'En la planicie hay suelos orgánicos e hidromórficos que guardan carbono mientras estén inundados y lo pierden apenas se drenan: se oxidan, el terreno baja, y donde hay pirita en los sedimentos costeros el agua se acidifica al punto de matar la raíz y el pez. Lo que fertiliza esa llanura es el pulso de creciente, y lo que la arruina es el drenaje. En Los Tuxtlas, en cambio, el suelo volcánico es de los más fértiles del país, y en la montaña húmeda son perfiles ácidos que dependen enteramente del mantillo.',
    saberes: [],
    especies: [
      'Ceiba (Ceiba pentandra)',
      'Ramón (Brosimum alicastrum)',
      'Caoba (Swietenia macrophylla)',
      'Liquidámbar (Liquidambar styraciflua)',
      'Palma camedor (Chamaedorea spp.)',
      'Tule (Typha domingensis)',
      'Mangle rojo (Rhizophora mangle)',
    ],
    cultivos: ['cafe', 'cacao', 'vainilla', 'cana_azucar', 'yuca', 'platano_sombra', 'inga', 'nogal_cafetero', 'pasto_elefante'],
    fuentes: [
      { label: 'CONABIO — Regiones hidrológicas prioritarias', url: 'https://www.biodiversidad.gob.mx/pais/regiones-hidrologicas-prioritarias-de-mexico' },
      { label: 'CONABIO — Ecosistemas de México', url: 'https://www.biodiversidad.gob.mx/ecosistemas/ecosismex.html' },
      { label: 'RESOLVE Ecoregions 2017', url: 'https://developers.google.com/earth-engine/datasets/catalog/RESOLVE_ECOREGIONS_2017' },
    ],
  },
};

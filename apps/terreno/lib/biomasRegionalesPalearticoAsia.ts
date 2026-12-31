/**
 * Fichas regionales del Paleártico asiático: 28 fichas para 28 ECO_ID.
 *
 * Las cinco primeras son del bioma 9 —pastizal y sabana inundable— y son las que
 * faltaban para cerrarlo en el mundo entero. El bioma tiene 25 ecorregiones en
 * RESOLVE: ocho afrotropicales, una indomalaya, ocho neotropicales y ocho
 * paleárticas. De esas ocho paleárticas, tres ya tenían ficha por región
 * (el delta del Nilo y los chotts en el norte de África, las marismas de
 * Mesopotamia en Medio Oriente) y estas cinco no tenían dónde vivir: no había
 * tabla para el Paleártico asiático. El alcance de la tabla nueva y por qué se
 * abrió están en `ecorregionesPalearticoAsia.ts`.
 *
 * ## Lo que cambia respecto de las ocho africanas
 *
 * Las ocho afrotropicales del bioma 9 son salinas o pantanos de clima cálido,
 * donde el factor que manda es la seca y la sal. Acá el factor que manda es el
 * invierno, y eso mueve todos los números: cuatro de las cinco tienen **cinco
 * meses con la media bajo cero** y mínimos medios de −35 a −46 grados. Un
 * pastizal inundable que se congela medio año no se maneja como uno que se
 * seca medio año, aunque RESOLVE los ponga en el mismo bioma.
 *
 * La quinta, la del mar Amarillo, no se congela ningún mes y no tiene ningún
 * mes seco: es el extremo opuesto del mismo bioma, con 1.046 milímetros y
 * quince grados de media. Entre ella y el parche norte del Amur hay 46 grados
 * de diferencia en el mínimo medio y 470 milímetros de lluvia, y las dos son
 * bioma 9.
 *
 * ## Dos cosas que la fuente dice y la medición desmiente
 *
 * No son erratas de tipeo nada más: son los dos lugares donde la ficha tiene
 * que decir algo distinto de lo que dice One Earth, y por eso están escritas en
 * el texto de cada una y fijadas con un test.
 *
 * 1. **El 741 publica un «minimum yearly average of 129.0 ºC»**, que no existe
 *    en ningún clima de la Tierra. El mínimo medido por NASA POWER en el
 *    parche norte es de −45,99 grados, así que es casi con seguridad un −29,0
 *    mal tipeado. La ficha da el número medido y nombra el error.
 * 2. **Zhalong queda afuera del 743.** La fuente dice que dos reservas dentro
 *    de la ecorregión protegen el humedal que queda, Zhalong con 2.100 km² y
 *    Jilin Momoge con 1.440. Momoge devuelve 743 al consultarlo contra
 *    RESOLVE; Zhalong devuelve 734, pastizal mongol-manchuriano, que es otra
 *    ecorregión y otro bioma. La mitad más grande de la protección declarada
 *    está, medida, en otro lado.
 *
 * ## El maíz no está, y no se reemplaza por el tropical
 *
 * Manchuria es la cuna de la soja y hoy es una de las zonas maiceras más
 * grandes del mundo. La soja tiene id en el catálogo de especies; el maíz
 * templado, no: el único id disponible es `maiz_tropical`, que es otro
 * cultivo, de otro ciclo y otras variedades. Poner ese id acá haría aparecer
 * en pantalla un cultivo que no es el que se siembra, así que no se pone, y el
 * faltante queda anotado donde se anotan los faltantes del catálogo.
 *
 * ## Las cuatro del bioma 5, y por qué el bioma global miente acá
 *
 * El 21/12/2026 entraron el Altái (690), el Khangai (700), el Sayán (707) y el
 * Tian Shan (709), que son las coníferas templadas de Asia interior. Las cuatro
 * heredarían de `resolve_bosque_coniferas_templado`, cuyo texto describe los
 * bosques de la costa del Pacífico: «buena disponibilidad de humedad», «suelos
 * ácidos con horizonte orgánico grueso», «conservar la hojarasca es más
 * importante acá que en casi cualquier otro bioma», forestal +15 y huerta −12.
 * Nada de eso describe a estas cuatro. Lo medido: entre 189 y 482 milímetros
 * anuales en los puntos interiores, y un reparto de suelo donde salen primeros
 * Criosoles, Kastanozems, Chernozems y Calcisoles —estepa fría y montaña seca—
 * y sólo en el Sayán aparece el podzol que el bioma supone. Por eso las cuatro
 * pisan forestal y tres de las cuatro bajan huerta: el bioma global está
 * escrito sobre Cascadia y acá estamos en el otro extremo del mismo bioma.
 *
 * Los puntos de medición de estas cuatro no son centros de parche. En una
 * ecorregión de piso altitudinal el centro del parche suele caer afuera —el del
 * parche ruso del 690 devuelve 749, pradera alpina, porque el parche es un
 * anillo; dos de los cuatro parches grandes del 709 devuelven 740 y 767—, así
 * que se eligieron maximizando la distancia al contorno y se verificaron uno
 * por uno: los ocho dieron su propia ecorregión. El método quedó en el
 * comentario de `ecorregionesPalearticoAsia.ts`.
 *
 * Y la altura de estas cuatro se midió con la cadena real de `lib/elevacion/`,
 * o sea Copernicus GLO-30, no con OpenTopoData: es la consecuencia directa de
 * lo que el lote del bioma 6 aprendió mal y se corrigió el 20/12/2026.
 *
 * ## Las diez que cierran el bioma 5, y qué trae cada una de distinto
 *
 * El 30/12/2026 entraron las diez que faltaban (693, 694, 696 a 699, 702, 704,
 * 705 y 706) y el bioma quedó cerrado. Van del permafrost del Gran Khingan a
 * los volcanes de Honshu y del desierto del Helan a la garganta del Yarlung
 * Tsangpo, así que lo que las junta no es el clima sino la pregunta que hubo
 * que contestar en cada una: **¿un predio que cae acá está en el bosque?**
 *
 * Para eso se midió algo que los lotes anteriores no medían: el **reparto de
 * altura del polígono entero**, píxel por píxel sobre las vistas reducidas de
 * Copernicus GLO-30, cruzado con el piso donde la fuente ubica las coníferas.
 * El Hengduan tiene ahí el 66,6 %; el Helan, el 4,4 %. La misma lectura da la
 * superficie, y es mejor que la del cálculo plano que se usaba antes: queda a
 * menos del 0,4 % de lo declarado en las diez. El cálculo anterior le daba
 * un 2 % de más al Gran Khingan, que por eso pasó de 254.190 a 248.844 km² en
 * la ficha del Sayán, que lo nombra.
 *
 * Tres advertencias que valen para las diez:
 *
 * - **La celda de clima no ve el valle.** Mide medio grado y promedia la
 *   montaña: la de Medog está 2.217 metros más arriba que el pueblo. Donde la
 *   diferencia pesa, la ficha da las dos cotas.
 * - **Un área protegida que la fuente nombra puede estar en otra ecorregión.**
 *   Pasa con Baima (697), con Jiuzhaigou, Huanglong y Wanglang (706), con el
 *   Hakusan y Chubusangaku (699) y con el centro de la reserva de Qilianshan
 *   (705), y en las cuatro cambia cómo se lee el nivel de protección.
 * - **Cuatro cultivos importantes no están en el catálogo de especies**: el
 *   maíz templado, el repollo de Tsumagoi, el goji de Ningxia y el trigo
 *   sarraceno tartárico de Liangshan, que es *Fagopyrum tataricum* y no el
 *   `alforfon` del catálogo. Los dos que tienen cita van en el texto; ninguno
 *   se reemplaza por el pariente que sí tiene id.
 */

import type { BiomaFicha } from './biomaTipos';

/* ── Fuentes ─────────────────────────────────────────────────────────────── */

const ONE_EARTH_741 = { label: 'Amur Meadow Steppe | One Earth', url: 'https://www.oneearth.org/ecoregions/amur-meadow-steppe/' };
const ONE_EARTH_742 = { label: 'Bohai Sea Saline Meadow | One Earth', url: 'https://www.oneearth.org/ecoregions/bohai-sea-saline-meadow/' };
const ONE_EARTH_743 = { label: 'Nenjiang River Grassland | One Earth', url: 'https://www.oneearth.org/ecoregions/nenjiang-river-grassland/' };
const ONE_EARTH_746 = { label: 'Suiphun-Khanka Meadows and Forest Meadows | One Earth', url: 'https://www.oneearth.org/ecoregions/suiphun-khanka-meadows-and-forest-meadows/' };
const ONE_EARTH_748 = { label: 'Yellow Sea Saline Meadow | One Earth', url: 'https://www.oneearth.org/ecoregions/yellow-sea-saline-meadow/' };

const RAMSAR_KHANKA = { label: 'Ramsar Sites Information Service — Lake Khanka (sitio 112)', url: 'https://rsis.ramsar.org/ris/112' };
const JIANG_MOMOGE = { label: 'Jiang et al. 2016 — The effects of a wetland restoration project on the Siberian crane population and stopover habitat in Momoge NNR (Ecological Engineering 96: 170-177)', url: 'https://doi.org/10.1016/j.ecoleng.2016.07.015' };
const BORNHOLD_DELTA = { label: 'Bornhold et al. 1986 — Sedimentary framework of the modern Huanghe (Yellow River) delta (Geo-Marine Letters 6: 77-83)', url: 'https://doi.org/10.1007/BF02281642' };
const UNESCO_YANCHENG = { label: 'UNESCO MAB — Yancheng Biosphere Reserve', url: 'https://en.unesco.org/biosphere/aspac/yancheng' };
const IUCN_PSEPHURUS = { label: 'Qiwei 2010 — Psephurus gladius, IUCN Red List of Threatened Species', url: 'https://dx.doi.org/10.2305/IUCN.UK.2010-1.RLTS.T18428A8264989.en' };
const TIAN_TIGRE = { label: 'Tian et al. 2014 — Climate change and landscape fragmentation jeopardize the population viability of the Siberian tiger (Landscape Ecology 29: 621-637)', url: 'https://doi.org/10.1007/s10980-014-0009-z' };

const NASA_POWER = { label: 'NASA POWER — climatología mensual 1991-2020 (resolución 0,5° × 0,625°), consultada por punto', url: 'https://power.larc.nasa.gov/' };
const SOILGRIDS = { label: 'ISRIC — SoilGrids WRB MostProbable (~250 m), consultado por punto', url: 'https://files.isric.org/soilgrids/latest/data/wrb/' };
const WRB = { label: 'IUSS Working Group WRB 2022 — World Reference Base for Soil Resources, 4.ª ed.', url: 'https://wrb.isric.org/system.html' };
const RESOLVE = { label: 'Dinerstein et al. 2017 — RESOLVE Ecoregions 2017 (polígonos)', url: 'https://storage.googleapis.com/teow2016/Ecoregions2017.zip' };
const SRTM = { label: 'OpenTopoData — SRTM 30 m, consultado por punto', url: 'https://www.opentopodata.org/datasets/srtm/' };

const ONE_EARTH_710 = { label: 'One Earth — East Siberian taiga (ecorregion 710)', url: 'https://www.oneearth.org/ecoregions/east-siberian-taiga/' };
const ONE_EARTH_712 = { label: 'One Earth — Kamchatka taiga (ecorregion 712)', url: 'https://www.oneearth.org/ecoregions/kamchatka-taiga/' };
const ONE_EARTH_713 = { label: 'One Earth — Kamchatka-Kurile meadows and sparse forest (ecorregion 713)', url: 'https://www.oneearth.org/ecoregions/kamchatka-kurile-meadows-and-sparse-forest/' };
const ONE_EARTH_714 = { label: 'One Earth — Northeast Siberian taiga (ecorregion 714)', url: 'https://www.oneearth.org/ecoregions/northeast-siberian-taiga/' };
const ONE_EARTH_715 = { label: 'One Earth — Okhotsk-Manchurian taiga (ecorregion 715)', url: 'https://www.oneearth.org/ecoregions/okhotsk-manchurian-taiga/' };
const ONE_EARTH_716 = { label: 'One Earth — Sakhalin Island taiga (ecorregion 716)', url: 'https://www.oneearth.org/ecoregions/sakhalin-island-taiga/' };
const ONE_EARTH_718 = { label: 'One Earth — Trans-Baikal conifer forests (ecorregion 718)', url: 'https://www.oneearth.org/ecoregions/trans-baikal-conifer-forests/' };
const ONE_EARTH_719 = { label: 'One Earth — Urals montane forest and taiga (ecorregion 719)', url: 'https://www.oneearth.org/ecoregions/urals-montane-forest-and-taiga/' };
const ONE_EARTH_720 = { label: 'One Earth — West Siberian taiga (ecorregion 720)', url: 'https://www.oneearth.org/ecoregions/west-siberian-taiga/' };

const ONE_EARTH_690 = { label: 'One Earth — Altai montane forest and forest steppe (ecorregion 690)', url: 'https://www.oneearth.org/ecoregions/altai-montane-forest-and-forest-steppe/' };
const ONE_EARTH_700 = { label: 'One Earth — Khangai Mountains conifer forests (ecorregion 700)', url: 'https://www.oneearth.org/ecoregions/khangai-mountains-conifer-forests/' };
const ONE_EARTH_707 = { label: 'One Earth — Sayan montane conifer forests (ecorregion 707)', url: 'https://www.oneearth.org/ecoregions/sayan-montane-conifer-forests/' };
const ONE_EARTH_709 = { label: 'One Earth — Tian Shan montane conifer forests (ecorregion 709)', url: 'https://www.oneearth.org/ecoregions/tian-shan-montane-conifer-forests/' };

// Copernicus EXIGE atribución, y la que va es la que declara la propia cadena
// de la app en `lib/elevacion/atribucion.ts`.
const GLO30 = { label: 'Copernicus GLO-30 (30 m) — © DLR e.V. 2010-2014 y © Airbus Defence and Space GmbH 2014-2018, provisto bajo COPERNICUS por la UE y la ESA; leído por punto con la cadena de lib/elevacion', url: 'https://registry.opendata.aws/copernicus-dem/' };
const CORNILLE_MANZANO = { label: 'Cornille et al. 2012 — New insight into the history of domesticated apple (PLoS Genetics 8(5): e1002703)', url: 'https://doi.org/10.1371/journal.pgen.1002703' };
const DUAN_MANZANO = { label: 'Duan et al. 2017 — Genome re-sequencing reveals the history of apple and supports a two-stage model for fruit enlargement (Nature Communications 8: 249)', url: 'https://doi.org/10.1038/s41467-017-00336-7' };
const PROTECTED_PLANET_AKSU = { label: 'Protected Planet — Aksu-Dzhabagly State Nature Reserve (WDPA 1671)', url: 'https://www.protectedplanet.net/1671' };

// Las diez que cierran el bioma 5, 30/12/2026.
const ONE_EARTH_693 = { label: 'One Earth — Da Hinggan-Dzhagdy Mountains conifer forests (ecorregion 693)', url: 'https://www.oneearth.org/ecoregions/da-hinggan-dzhagdy-mountains-conifer-forests/' };
const ONE_EARTH_694 = { label: 'One Earth — East Afghan montane conifer forests (ecorregion 694)', url: 'https://www.oneearth.org/ecoregions/east-afghan-montane-conifer-forests/' };
const ONE_EARTH_696 = { label: 'One Earth — Helanshan montane conifer forests (ecorregion 696)', url: 'https://www.oneearth.org/ecoregions/helanshan-montane-conifer-forests/' };
const ONE_EARTH_697 = { label: 'One Earth — Hengduan Mountains subalpine conifer forests (ecorregion 697)', url: 'https://www.oneearth.org/ecoregions/hengduan-mountains-subalpine-conifer-forests/' };
const ONE_EARTH_698 = { label: 'One Earth — Hokkaido montane conifer forests (ecorregion 698)', url: 'https://www.oneearth.org/ecoregions/hokkaido-montane-conifer-forests/' };
const ONE_EARTH_699 = { label: 'One Earth — Honshu alpine conifer forests (ecorregion 699)', url: 'https://www.oneearth.org/ecoregions/honshu-alpine-conifer-forests/' };
const ONE_EARTH_702 = { label: 'One Earth — Northeastern Himalayan subalpine conifer forests (ecorregion 702)', url: 'https://www.oneearth.org/ecoregions/northeastern-himalayan-subalpine-conifer-forests/' };
const ONE_EARTH_704 = { label: 'One Earth — Nujiang Lancang Gorge subalpine conifer and mixed forests (ecorregion 704)', url: 'https://www.oneearth.org/ecoregions/nujiang-lancang-gorge-subalpine-conifer-and-mixed-forests/' };
const ONE_EARTH_705 = { label: 'One Earth — Qilian Mountains conifer forests (ecorregion 705)', url: 'https://www.oneearth.org/ecoregions/qilian-mountains-conifer-forests/' };
const ONE_EARTH_706 = { label: 'One Earth — Qionglai-Minshan conifer forests (ecorregion 706)', url: 'https://www.oneearth.org/ecoregions/qionglai-minshan-conifer-forests/' };

const LI_PERMAFROST = { label: 'Li et al. 2021 — Influences of forest fires on the permafrost environment: a review (Advances in Climate Change Research 12(1): 48-65)', url: 'https://doi.org/10.1016/j.accre.2021.01.001' };
const FAO_TALA_1998 = { label: 'Yang Yuexian — Impacts and effectiveness of logging bans in natural forests: People’s Republic of China (FAO, documento X6967E)', url: 'https://www.fao.org/4/X6967E/x6967e06.htm' };
const SARANGZAI_ZIARAT = { label: 'Sarangzai et al. 2012 — The ecology and dynamics of Juniperus excelsa forest in Balochistan-Pakistan (Pakistan Journal of Botany 44(5): 1617-1625)', url: 'https://www.pakbs.org/pjbot/PDFs/44(5)/20.pdf' };
const FAO_KAREZ = { label: 'Chaudhry — Water management in Baluchistan (FAO, documento Y3690E)', url: 'https://www.fao.org/4/y3690e/y3690e09.htm' };
const FAO_CHILGOZA = { label: 'FAO — One Country One Priority Product, Pakistán: el pino chilgoza y sus piñones', url: 'https://www.fao.org/one-country-one-priority-product/asia-pacific/pakistan/en' };
const PAJHWOK_NURISTAN = { label: 'Pajhwok Afghan News, 6/8/2024 — Nuristanis decry lack of infrastructure despite National Park status', url: 'https://pajhwok.com/2024/08/06/nuristanis-decry-lack-of-infrastructure-despite-national-park-status/' };
const WANG_VID_FRIO = { label: 'Wang et al. 2021 — Identification and Regionalization of Cold Resistance of Wine Grape Germplasms (Agriculture 11(11): 1117)', url: 'https://doi.org/10.3390/agriculture11111117' };
const WAN_VID_ENTERRADA = { label: 'Wan et al. 2023 — Overwintering covered with soil or avoiding burial of wine grapes under cold stress (Stress Biology 3: 40)', url: 'https://doi.org/10.1007/s44154-023-00119-9' };
const YANG_HELAN = { label: 'Yang et al. 2024 — Parameter optimization for a scraping-rotating-brushing dehilling machine using EDEM (International Journal of Agricultural and Biological Engineering 17(6): 152-165)', url: 'https://doi.org/10.25165/j.ijabe.20241706.8821' };
const WANG_PINGLUO = { label: 'Wang et al. 2023 — Soil moisture and salinity dynamics of drip irrigation in saline-alkali soil of Yellow River basin (Frontiers in Environmental Science 11: 1130455)', url: 'https://doi.org/10.3389/fenvs.2023.1130455' };
const CGTN_NINGXIA = { label: 'CGTN 2017 — Three ancient China waterworks get World Heritage nod (el riego del río Amarillo en Ningxia)', url: 'https://news.cgtn.com/news/3055544e7a597a6333566d54/index.html' };
const MCLELLAN_HONGOS = { label: 'McLellan y Brown 2017 — Mushrooms and Cash Crops Can Coexist in Mountain Livelihoods (Mountain Research and Development 37(1): 108-120)', url: 'https://doi.org/10.1659/mrd-journal-d-15-00087.1' };
const MAFF_HOKKAIDO = { label: 'Ministerio de Agricultura de Japón, oficina de Hokkaido — superficie cultivada de la isla, 2022 (en japonés)', url: 'https://www.maff.go.jp/hokkaido/toukei/kikaku/osirase/attach/pdf/index-45.pdf' };
const HOKKAIDO_DATABOOK = { label: 'Gobierno de Hokkaido — Hokkaido Data Book 2026', url: 'https://www.pref.hokkaido.lg.jp/ss/tkk/databook/260921.html' };
const HAYAKAWA_SHIBETSU = { label: 'Hayakawa et al. 2009 — Nitrogen budget and relationships with riverine nitrogen exports of a dairy cattle farming catchment in eastern Hokkaido, Japan (Soil Science & Plant Nutrition 55(6): 800-819)', url: 'https://doi.org/10.1111/j.1747-0765.2009.00421.x' };
const CHIBA_ZAO = { label: 'Chiba et al. 2020 — Large-area Mapping of the Mass Mortality and Subsequent Regeneration of Abies mariesii Forests in the Zao Mountains in Northern Japan (Journal of the Japanese Forest Society 102(2): 108-114)', url: 'https://doi.org/10.4005/jjfs.102.108' };
const NISHINO_TSUMAGOI = { label: 'Nishino 2019 — Cabbage Harvest in Tsumagoi Village on the Northern Slope of Mt. Asama (Journal of Geography 128(2))', url: 'https://doi.org/10.5026/jgeography.128.Cover02_01' };
const GUO_YIGONG = { label: 'Guo et al. 2023 — Research review and prospects of the 2000 giant Yigong long-runout landslide (Frontiers in Earth Science 10: 1017611)', url: 'https://doi.org/10.3389/feart.2022.1017611' };
const MAO_BOMI = { label: 'Mao et al. 2024 — Spatio-Temporal Prediction of Three-Dimensional Stability of Highway Shallow Landslide in Southeast Tibet (Water 16(9): 1207)', url: 'https://doi.org/10.3390/w16091207' };
const ZHOU_ALUVIONES = { label: 'Zhou et al. 2026 — Debris flow susceptibility assessment in the three parallel rivers region (Geomatics, Natural Hazards and Risk 18(1): 2773937)', url: 'https://doi.org/10.1080/19475705.2026.2773937' };
const SHEN_DULONG = { label: 'Shen et al. 2010 — Agrobiodiversity and Biocultural Heritage in the Dulong Valley, China (Mountain Research and Development 30(3): 205-211)', url: 'https://doi.org/10.1659/mrd-journal-d-09-00085.1' };
const HE_PAILUGOU = { label: 'He et al. 2012 — Effect of forest on annual water yield in the mountains of an arid inland river basin: the Pailugou catchment (Hydrological Processes 26(4): 613-621)', url: 'https://doi.org/10.1002/hyp.8162' };
const LIU_GANNAN = { label: 'Liu et al. 2020 — Land Use/Land Cover Changes and Their Driving Factors in the Northeastern Tibetan Plateau: Gannan Prefecture (Remote Sensing 12(19): 3139)', url: 'https://doi.org/10.3390/rs12193139' };
const ZHAO_MESETA = { label: 'Zhao et al. 2018 — Using balance of seasonal herbage supply and demand to inform sustainable grassland management on the Qinghai-Tibetan Plateau (Frontiers of Agricultural Science and Engineering 5(1): 1-8)', url: 'https://doi.org/10.15302/J-FASE-2018203' };
const SONG_SARRACENO = { label: 'Song et al. 2019 — Network Analysis of Seed Flow, a Traditional Method for Conserving Tartary Buckwheat Landraces in Liangshan (Sustainability 11(16): 4263)', url: 'https://doi.org/10.3390/su11164263' };

/* ── Fichas ──────────────────────────────────────────────────────────────── */

export const BIOMAS_REGIONALES_PALEARTICO_ASIA: Record<string, BiomaFicha> = {
  // RU · Yakutia y Siberia central · confianza media
  taiga_siberiana_oriental: {
    id: 'taiga_siberiana_oriental',
    nombre: 'Taiga de Siberia oriental',
    emoji: '🌲',
    color: '#3B5A4A',
    resumen: 'Cuatro millones de kilómetros cuadrados de alerce sobre permafrost entre el Yeniséi y las cordilleras del Lejano Oriente: la ecorregión terrestre más grande del mundo.',
    vegetacion: 'Bosque de conífera caducifolia, que es una rareza: el alerce pierde la hoja cada otoño y por eso tolera un invierno que ninguna perenne aguanta. Alerce siberiano al oeste y al sur, alerce dahuriano al norte y al este, e híbridos de los dos donde sus áreas se encuentran. El sotobosque es escaso -té de Labrador de pantano, arándano, arándano rojo- con musgos, líquenes y hongos. Hacia el sur y el oeste aparecen bosques mixtos con coníferas oscuras (picea, pino y abeto siberianos, pino silvestre) y frondosas (abedul plateado, abedul pubescente, álamo temblón). La fuente cuenta unas 2.300 especies de plantas vasculares y nombra siete endémicas con binomio, pero ninguno de los árboles.',
    fauna: 'Oso pardo, lobo gris, alce, reno, glotón, gato de Pallas y marta cibelina, con el ciervo almizclero siberiano como especie insignia. En el Baikal, la foca endémica y el topillo de la montaña Olkhon. Entre las aves en riesgo, el águila pescadora de Pallas, el porrón de Baer -en peligro crítico- y el búho real de Blakiston dependen de esta ecorregión. En el parque nacional de los Pilares del Lena hay una población introducida de bisonte americano.',
    suelos: 'Criosoles, o sea suelo con permafrost dentro del perfil, en cinco de los seis puntos medidos, y con probabilidades que no dejan lugar a dudas: 94 por ciento en la Tunguska occidental, 80 en el Vilyuy, 65 en el parche oriental. Eso define la obra: el horizonte orgánico de arriba es el aislante que mantiene el hielo abajo, y rasparlo o compactarlo con maquinaria derrite el permafrost y hunde el terreno. La lluvia va de 394 a 710 milímetros según el punto y la temperatura media anual de -1,9 a -9,5, con una amplitud térmica que en el Lena llega a 57,2 grados entre el mes más frío y el más cálido. Un aviso sobre los números publicados. La fuente declara 3.908.790 kilómetros cuadrados y el polígono mide 4.093.273, un 4,7 por ciento más; cotejado contra el campo de área del propio dataset de RESOLVE, la medición coincide dentro del medio por ciento, así que la diferencia no es del cálculo.',
    saberes: [],
    especies: [
      'Campanilla de Yakutia (Adenophora jacutica)',
      'Polígono del Amga (Polygonum amgense)',
      'Megadenia de Bardunov (Megadenia bardunovii)',
      'Violeta de Alexandrova (Viola alexandroviana)',
      'Cincoenrama de Yakutia (Potentilla jacutica)',
      'Artemisa de Czekanowski (Artemisia czekanowskiana)',
      'Redowskia (Redowskia sophiifolia)',
      'Lobo euroasiático (Canis lupus lupus)',
      'Alerce siberiano y alerce dahuriano, con sus híbridos',
      'Pino, picea y abeto siberianos',
    ],
    cultivos: ['papa', 'cebada', 'avena', 'centeno', 'alforfon', 'trebol_blanco', 'arandano'],
    aptitud: [
      { uso: 'reserva', delta: 30, razon: 'Mantiene el +30, que es el techo del catálogo. La fuente pide proteger el 89 por ciento y califica el nivel de protección actual en 1 sobre 10, con menos del 8 por ciento del área bajo figura alguna. Lo que está en juego no es sólo bosque: el carbono de un suelo con permafrost se libera si el perfil se perturba, y acá eso cubre cuatro millones de kilómetros cuadrados. Súmense la contaminación radiactiva en Sakha por explosiones nucleares subterráneas y la salmuera mineralizada y los metales pesados de la minería de diamantes, que la fuente nombra como daño ya ocurrido.' },
      { uso: 'forestal', delta: 5, razon: 'Deja el uso forestal apenas positivo, que es lo que el bioma reconoce, pero con dos condiciones que acá no son opcionales. La temporada va de 594 a 1.240 grados-día sobre base cinco según el punto, así que el turno de corta se mide en siglos y no en décadas, y el suelo es criosol: la vía de saca mal trazada no erosiona, derrite. La fuente señala que una parte de la tala en la región del Angara es ilegal, y esa es la que no deja ni turno ni suelo.' },
      { uso: 'huerta', delta: -30, razon: 'Baja a -30, cinco puntos por debajo del -25 del bioma, pero el motivo real es la varianza y no el promedio: entre el punto más al sur, Bratsk, con 1.240 grados-día y dos meses secos, y el parche oriental con 594 y cinco, hay dos climas que esta ficha no puede separar porque son la misma ecorregión. Siete meses con media bajo cero en los seis puntos medidos. Donde se cultiva es en los valles de los ríos y con ciclos de noventa días, no en la media de la ecorregión.' },
      { uso: 'frutales', delta: -35, razon: 'Baja a -35 por el mes más frío, que va de -22,5 a -37,4 grados de media mensual: ningún frutal de hoja caduca corriente tiene esa resistencia, y el daño no viene del promedio invernal sino de que la madera no alcanza a endurecer en una temporada de tres meses. Lo que sí hay son arbustos de baya -arándano, arándano rojo- que son parte del sotobosque natural y no una plantación.' },
    ],
    fuentes: [
      ONE_EARTH_710,
      NASA_POWER,
      SRTM,
      WRB,
      SOILGRIDS,
      RESOLVE,
    ],
  },

  // RU · Kamchatka · confianza media
  kamchatka_taiga_coniferas: {
    id: 'kamchatka_taiga_coniferas',
    nombre: 'Taiga de coníferas de Kamchatka',
    emoji: '🌋',
    color: '#4A6355',
    resumen: 'Una isla de coníferas en una península que casi no las tiene, en la depresión central de Kamchatka, entre volcanes activos y los ríos de desove del salmón rojo.',
    vegetacion: 'La fuente la llama isla de coníferas y el dato que la explica es de historia, no de clima: la expansión de las coníferas en la depresión central de Kamchatka ocurrió sólo durante el último milenio. El abeto de Yeddo forma manchas puras intermitentes hasta los 350 metros y es una población relicta, genéticamente distinta de las más cercanas del continente; por encima lo reemplaza el bosque de abedul de Erman. La mayor parte de la ecorregión es bosque mixto de alerce dahuriano con abedul blanco asiático. Junto a los ríos crecen aliso de Manchuria, álamo de Mongolia y sauce de Sajalín. Hay una advertencia en la propia fuente que conviene no perder: dice que el dominio del abeto de Yeddo pudo haberse exagerado, que hay poca evidencia de un bosque previo de abeto, y que el nombre del pueblo de Esso viene del nombre indígena del alerce.',
    fauna: 'Los osos pardos más grandes del mundo, que comen salmón junto a los lechos de los ríos antes del invierno. El salmón rojo es la especie insignia y el río Kamchatka es un sitio de desove importante del rojo y del chinook; la fuente da esa población por amenazada. También marmota de gorro negro, lobo gris, nutria, águila pescadora, pigargo de Steller, azor, lechuza de Tengmalm y escribano rústico.',
    suelos: 'Andosoles con 32 por ciento de probabilidad en el punto de baja altura, que es lo esperable al pie de un complejo volcánico activo y que la fuente no menciona: no habla de suelos en ninguna parte. Un andosol es ceniza meteorizada, liviana, muy porosa y con una fijación de fósforo que condiciona cualquier fertilización. La ecorregión está en la zona de permafrost discontinuo, con entre el 50 y el 90 por ciento del suelo congelado de forma permanente, y la fuente aclara que la actividad volcánica complica ese cuadro. Hay que decir algo sobre el muestreo: el centro del único parche de esta ecorregión cae a 3.250 metros de altura, adentro del complejo volcánico Klyuchevskaya, y esa celda devuelve 1.894 milímetros de lluvia y 271 grados-día, que son los datos de una cumbre y no de un bosque. El punto representativo es el otro, a 109 metros: 951 milímetros, cero meses secos y 601 grados-día.',
    saberes: [],
    especies: [
      'Saussurea endémica de Kamchatka (Saussurea pseudotilesii)',
      'Helecho siberiano (Diplazium sibiricum)',
      'Lince euroasiático (Lynx lynx)',
      'Abeto de Yeddo, población relicta',
      'Alerce dahuriano y abedul blanco asiatico',
      'Abedul de Erman, por encima de los 350 metros',
      'Aliso de Manchuria, álamo de Mongolia y sauce de Sajalín, de ribera',
    ],
    cultivos: ['papa', 'cebada', 'avena', 'trebol_blanco', 'arandano'],
    aptitud: [
      { uso: 'reserva', delta: 25, razon: 'La cifra que lo decide es de la fuente y es dura: sólo el 23 por ciento de la región de coníferas de Kamchatka, unos 3.500 kilómetros cuadrados, sigue sin alterar por tala o incendios recientes, y no hay ninguna área protegida dedicada a los bosques de abeto, abedul y alerce. La fuente pide proteger el 74 por ciento y califica lo protegido en 2 sobre 10. A eso se agrega que el abeto de Yeddo de acá es una población relicta genéticamente distinta: lo que se pierda no se repone trayendo semilla del continente.' },
      { uso: 'forestal', delta: -10, razon: 'Da vuelta el +15 del bioma a un -10. Con 271 a 601 grados-día sobre base cinco según el punto, el crecimiento anual es mínimo y el turno de corta no cierra; y el recurso que quedaría por cortar es justamente el 23 por ciento que no ardió ni se taló todavía. La segunda acción prioritaria que pide la fuente es aumentar la protección de los bosques de abeto que quedan, o sea exactamente lo contrario de un plan de corta.' },
      { uso: 'huerta', delta: -35, razon: 'Baja el -25 del bioma a -35. Ocho meses con media bajo cero en el punto alto y siete en el bajo, y 601 grados-día en el mejor de los dos: alcanza para hortaliza de ciclo corto bajo cubierta y para poco más a campo abierto. La lluvia no falta -cero meses por debajo de 25 milímetros en los dos puntos-, así que lo que limita acá es la temperatura y la luz, no el agua, y eso cambia qué tiene sentido hacer: invernadero y cama caliente antes que riego.' },
    ],
    fuentes: [
      ONE_EARTH_712,
      NASA_POWER,
      SRTM,
      WRB,
      SOILGRIDS,
      RESOLVE,
    ],
  },

  // RU · Kamchatka, Kuriles y Comandante · confianza media
  kamchatka_kuriles_praderas: {
    id: 'kamchatka_kuriles_praderas',
    nombre: 'Praderas y bosque ralo de Kamchatka y las Kuriles',
    emoji: '🌾',
    color: '#6B8A5A',
    resumen: 'La única pieza del bosque boreal donde llueve más en el semestre frío que en el cálido: nieve de ciclón del Pacífico que se acumula, se derrite tarde y deja praderas de hierbas de más de tres metros.',
    vegetacion: 'Donde la nieve profunda se acumula y se derrite tarde en primavera crecen praderas de plantas gigantes que superan los tres metros: la angélica del oso, Parasenecio hastatus y la reina de los prados gigante. Por encima del matorral de pino enano siberiano y de aliso siberiano, el abedul de Erman forma la franja forestal superior. En los valles de los ríos hay álamo de Mongolia, sauce de Sajalín y chosenia. En las Kuriles del norte hay matorral de aliso siberiano, pino siberiano y serbal siberiano con abundante helecho, y los sauces de Sajalín son los únicos árboles. En las islas del Comandante la fuente es terminante: no hay árboles, sólo tundra de brezos con parches de turbera y pradera, y sauces en ríos y barrancos.',
    fauna: 'Cinco millones de aves marinas de más de treinta especies crían en los acantilados y las islas, y cien mil lobos marinos de dos pelos llegan cada año. Pigargo de Steller, ánsar campestre y ánsar emperador en poblaciones significativas. Las nutrias marinas están en peligro y los lobos marinos del norte, en situación vulnerable; hay colonias de cría importantes de león marino de Steller. Los ríos tienen frezaderos de importancia mundial de cinco salmones -rosado, keta, coho, rojo y chinook- que son el alimento principal de los osos pardos, los más grandes del mundo.',
    suelos: 'Andosoles con 31 y 32 por ciento de probabilidad en los dos puntos medidos, o sea ceniza volcánica meteorizada, sobre la que la fuente no dice nada: no habla de suelos. Lo que sí describe, y es la clave del lugar, es el régimen de nieve, y los números lo confirman de una manera que no se repite en ningún otro punto de este bioma: de los 907 y 843 milímetros anuales, sólo el 45,4 y el 48,4 por ciento cae entre mayo y octubre, y el mes más lluvioso es diciembre en un punto y noviembre en el otro. Es la única ecorregión del bosque boreal donde el semestre frío recibe más agua que el cálido. La temperatura media anual es de -0,5 y +0,1 grados y la amplitud térmica de 26,0 y 24,4 grados, las más bajas del bioma: el océano amortigua. La altitud va del nivel del mar a los 900 metros, con una franja de 350 a 800 en el centro de Kamchatka.',
    saberes: [],
    especies: [
      'Angélica del oso (Angelica ursina)',
      'Parasenecio (Parasenecio hastatus)',
      'Acólito de Woroschilov (Aconitum woroschilovii)',
      'Oxytropis del litoral (Oxytropis littoralis)',
      'Diente de león rojizo (Taraxacum rufum)',
      'Tomillo de Novograblenov (Thymus novograblenovii)',
      'Abedul de Erman, la franja forestal superior',
      'Pino enano siberiano y aliso siberiano, el matorral de abajo',
      'Álamo de Mongolia, sauce de Sajalín y chosenia, de ribera',
    ],
    cultivos: ['papa', 'avena', 'trebol_blanco', 'arandano', 'raigras'],
    aptitud: [
      { uso: 'reserva', delta: 25, razon: 'La fuente pide proteger el 82 por ciento y califica lo protegido en 2 sobre 10, y describe una red de áreas protegidas establecida pero con el control dividido entre gobierno federal y local. El motivo más propio de acá es de fauna introducida y no de uso de la tierra: zorros árticos y rojos, visones americano y europeo, marta cibelina y armiño fueron introducidos para cría de piel, compiten con las nutrias y comen huevos de las aves marinas que hacen de este lugar lo que es.' },
      { uso: 'pasturas', delta: 10, razon: 'Es el único uso que esta ficha mueve hacia arriba y el motivo está en el nombre de la ecorregión: hay pradera natural de herbácea alta, no bosque cerrado, sobre buena parte de la costa oeste. Con todo, el dato que la hace posible es el mismo que la limita: la pradera existe porque la nieve profunda se derrite tarde, así que la temporada arranca cuando el campo se descubre y no cuando sube la temperatura, y eso no se adelanta con manejo. Cero meses por debajo de 25 milímetros, así que el agua no es el límite.' },
      { uso: 'forestal', delta: -10, razon: 'Da vuelta el +15 del bioma a un -10, porque acá el bosque no es el estado del lugar: es una franja. El abedul de Erman forma la zona forestal por encima del matorral de pino enano y aliso, en las islas del Comandante no hay árboles en absoluto, y en las Kuriles del norte el único árbol es el sauce de Sajalín. Un plan forestal acá se aplicaría sobre la pieza más chica y más expuesta del paisaje, con 660 a 732 grados-día de temporada.' },
      { uso: 'huerta', delta: -35, razon: 'Baja a -35, pero por una razón que conviene nombrar bien: con 0 grados de media anual y seis meses bajo cero, el problema no es el frío del invierno sino que el verano no levanta. El mes más cálido promedia 12,8 y 13,7 grados y la temporada da 660 a 732 grados-día sobre base cinco. Lo que crece acá a campo abierto crece despacio y en lo que dura la nieve derretida; la lluvia, otra vez, no falta.' },
    ],
    fuentes: [
      ONE_EARTH_713,
      NASA_POWER,
      SRTM,
      WRB,
      SOILGRIDS,
      RESOLVE,
    ],
  },

  // RU · Yakutia nororiental y Kolymá · confianza media
  taiga_siberiana_nororiental: {
    id: 'taiga_siberiana_nororiental',
    nombre: 'Taiga de Siberia nororiental',
    emoji: '❄️',
    color: '#4C6A72',
    resumen: 'El bosque más frío del mundo: alerce ralo sobre permafrost continuo en toda su extensión, con inviernos que la fuente pone entre los más fríos de la Tierra.',
    vegetacion: 'Bosques ralos y extensos de alerce dahuriano, con algo de pino siberiano enano y abedul plateado. La cubierta del suelo es de Calamagrostis purpurea, Epilobium angustifolium y ciperáceas. Hacia el noreste el alerce se mezcla con turberas de tundra de crestas poligonales, y en la costa sur hay manchas de matorral de abedul de Erman. Lo más interesante está en las cuencas del Yana y el Indigirka: restos de estepa relicta en laderas orientadas al sur, o sea vegetación de un clima que ya no está, sostenida por la exposición. La fuente anticipa que el bosque se expandirá hacia el norte y el este sobre la tundra, y que la ventaja competitiva del alerce frente a otras especies podría disminuir.',
    fauna: 'Oso pardo, lobo gris, reno, alce, zorro ártico, glotón y oso polar en el borde norte. El lemming del Amur es endémico y la especie insignia. La grulla siberiana, en peligro crítico, es endémica de acá. En la isla Talán crían cientos de miles de frailecillos, gaviotas tridáctilas y charranes aleutianos. Entre las aves hay además el correlimos grande, en peligro, el búho real de Blakiston y el pigargo de Steller.',
    suelos: 'Criosoles con 59 y 75 por ciento de probabilidad en dos de los tres puntos, e Histosoles -turba- con 29 y 31 en dos: permafrost y materia orgánica acumulada, que son las dos caras del mismo hecho, porque lo que no se descompone es lo que queda. La fuente dice que toda la ecorregión está sujeta a permafrost permanente y describe una sola forma del terreno, los alasy: depresiones someras que deja el deshielo y el congelamiento estacional de la superficie, con un borde de pradera o estepa y a veces un charco al centro. Un alás es termokarst, o sea una cicatriz de hielo derretido, y es la forma que toma el terreno cuando se perturba el perfil. Los tres puntos medidos dan de -11,3 a -12,5 grados de media anual, el mes más frío entre -32,2 y -35,7, de siete a nueve meses con media bajo cero y apenas 466 a 667 grados-día sobre base cinco. La lluvia va de 436 a 603 milímetros con cinco o seis meses secos, bastante más que los 175 que la fuente da para Verkhoyansk, que es una estación de valle y no una celda de medio grado. La superficie coincide con el dataset de RESOLVE dentro del 0,1 por ciento, pero queda 4,5 por ciento por encima de los 1.128.410 kilómetros cuadrados que la fuente declara.',
    saberes: [],
    especies: [
      'Draba de Maja (Draba majae)',
      'Magadania de Ola (Magadania olaensis)',
      'Cincoenrama de roca (Potentilla rupifraga)',
      'Sauce de Khokriakov (Salix khokriakovii)',
      'Diente de león del Kolyma (Taraxacum kolymense)',
      'Cañuela purpúrea (Calamagrostis purpurea)',
      'Adelfilla (Epilobium angustifolium)',
      'Negrón común (Melanitta nigra)',
      'Lobo euroasiático (Canis lupus lupus)',
      'Lince euroasiático (Lynx lynx)',
      'Alerce dahuriano, el dosel',
    ],
    cultivos: ['papa', 'cebada', 'avena', 'trebol_blanco'],
    aptitud: [
      { uso: 'reserva', delta: 30, razon: 'Mantiene el +30, que es el techo del catálogo, y acá la fuente pide un objetivo de conservación altísimo, el 93 por ciento, con el nivel de protección en 1 sobre 10. El permafrost cubre la ecorregión entera y el suelo mide 59 a 75 por ciento de probabilidad de criosol con 29 a 31 de turba: el carbono que hay debajo no vuelve si el perfil se abre, y la forma que toma cuando se abre tiene nombre propio y está en el paisaje, el alás. La fuente agrega que en la región de Magadán se taló más del 15 por ciento del bosque entre 1965 y 1990.' },
      { uso: 'forestal', delta: -15, razon: 'Da vuelta el +15 del bioma a un -15. Con 466 a 667 grados-día sobre base cinco, el alerce de acá crece menos que en ningún otro punto medido de este bioma, de modo que un turno de corta no se mide en décadas sino en varios siglos; y el suelo que lo sostiene es criosol con turba encima, donde la vía de saca derrite antes que erosionar. Lo que la fuente señala como amenaza concreta es la tala ilegal para exportación, sobre todo en las zonas accesibles del sur, y su tercera acción prioritaria es frenarla.' },
      { uso: 'huerta', delta: -40, razon: 'Baja a -40, el fondo de la escala: entre siete y nueve meses con media bajo cero, mes más frío de -32 a -36 grados, y 466 a 667 grados-día. Para comparar dentro del mismo bioma, el borde sur transbaikálico tiene 1.468. La agricultura de acá es de valle fluvial, bajo cubierta y con ciclos de dos meses; la ficha lo dice en negativo para que nadie lea la ecorregión entera como tierra de huerta por la cifra de lluvia, que con 436 a 603 milímetros parece suficiente y es irrelevante cuando el suelo está helado.' },
      { uso: 'pasturas', delta: -20, razon: 'La fuente nombra la ganadería bovina y equina en las cuencas fluviales y en las áreas de alasy entre las presiones de la ecorregión, y conviene entender por qué: un alás es una depresión de termokarst con pradera en el borde, o sea el único lugar con forraje, y es también la cicatriz de un derretimiento anterior. Pastorear ahí es cargar justamente el punto donde el perfil ya se abrió una vez. El reno, en cambio, es fauna de la ecorregión y no ganadería intensiva.' },
    ],
    fuentes: [
      ONE_EARTH_714,
      NASA_POWER,
      SRTM,
      WRB,
      SOILGRIDS,
      RESOLVE,
    ],
  },

  // RU · bajo Amur y costa de Ojotsk · confianza media
  ojotsk_manchuria_taiga: {
    id: 'ojotsk_manchuria_taiga',
    nombre: 'Taiga de Ojotsk y Manchuria',
    emoji: '🌲',
    color: '#41614F',
    resumen: 'La taiga que el Pacífico suaviza y la nieve sepulta: inviernos más templados y veranos más frescos que tierra adentro, con uno a dos metros de manto de nieve al final del invierno.',
    vegetacion: 'El grueso del bosque son bolsones de abeto de Yeddo, mezclados hacia el sur con abeto de Hinggan, y alerce dahuriano extendido por todas partes. En el sur aparece el pino coreano, a veces con frondosas -arce pintado de hoja ancha, abedul coreano, fresno de Manchuria, tilo del Amur-, y el roble de Manchuria llega al límite de su área en las laderas sur junto al Amur, que es el detalle que marca dónde termina la taiga y empieza otra cosa. En altura, las coníferas ceden al abedul de Erman. El sotobosque del alerce -arándano alpino, té de Labrador, líquenes- es lo que comen el reno y el almizclero.',
    fauna: 'Reno, almizclero siberiano, lobo, glotón, oso pardo, lince, alce y wapití, con el urogallo siberiano como especie insignia. En peligro, el archibebe moteado y el búho pescador de Blakiston; la grulla de Manchuria usa los humedales. En el río, dos esturiones en peligro crítico: el kaluga y el del Amur. La fuente aclara que la cría de esturión en China es un riesgo adicional y no un alivio, porque captura reproductores silvestres y libera híbridos.',
    suelos: 'Cambisoles con 24 y 31 por ciento de probabilidad, con Histosoles en 20 y Luvisoles en 13 a 26 según el punto: suelos jóvenes de ladera con turba en las partes planas, que es lo que cabe esperar de una ecorregión dominada por montañas -más de la mitad de la cordillera de Sijote-Alín- con las llanuras meandrosas del bajo Amur al costado. La fuente no habla de suelos ni de permafrost. Sí habla de la nieve, y es su dato más propio: el bajo Amur y la costa de Ojotsk están entre las zonas más nevadas del mundo, con uno a dos metros de manto al final del invierno. Eso cambia la obra: el agua del deshielo no llega como lluvia repartida sino como una sola onda de primavera. Los dos puntos medidos dan 719 y 736 milímetros anuales con el 75 y el 79 por ciento entre mayo y octubre, media anual de -3,4 y -1,7 grados, y 1.189 y 1.405 grados-día sobre base cinco, que es de lo más alto del bioma. La fuente también la describe como particularmente propensa a incendios, con el resultado de que aumenta la cobertura de alerce.',
    saberes: [],
    especies: [
      'Glotón (Gulo gulo)',
      'Abeto de Yeddo, el dosel principal',
      'Abeto de Hinggan, hacia el sur',
      'Alerce dahuriano, extendido',
      'Pino coreano, en el sur',
      'Roble de Manchuria, en el límite de su área',
      'Fresno de Manchuria y tilo del Amur',
      'Abedul de Erman, en altura',
    ],
    cultivos: ['papa', 'cebada', 'avena', 'centeno', 'alforfon', 'colza', 'trebol_blanco', 'arandano'],
    aptitud: [
      { uso: 'reserva', delta: 25, razon: 'La fuente pide proteger el 90 por ciento y pone el nivel actual en 1 sobre 10. Lo que está en riesgo no es sólo bosque: el Amur acumula zinc, níquel, cobre, plomo e hidrocarburos en sus sedimentos y es el río donde desova el esturión kaluga, en peligro crítico. La primera acción prioritaria que pide la fuente es impedir la tala de los bosques primarios de abeto, y la segunda, controlar esa contaminación.' },
      { uso: 'forestal', delta: 10, razon: 'Deja el uso forestal positivo, que es lo que el bioma reconoce y lo que la temporada acá sostiene mejor que en ninguna otra pieza de este bioma: 1.189 y 1.405 grados-día sobre base cinco. Pero el recorte es específico y la fuente lo nombra: la tala fue una industria mayor hasta alrededor de 1990 y lo que queda por cortar son bosques primarios de abeto, que es justo lo que su primera acción prioritaria pide no tocar. Un plan de corta acá tiene sentido sobre el alerce de regeneración posfuego, no sobre el abeto viejo.' },
      { uso: 'huerta', delta: -15, razon: 'Sube a -15, diez puntos sobre el -25 del bioma y todavía en negativo, y es honesto porque acá el verano sí da: 1.405 grados-día sobre base cinco en el punto sur del Amur, mes más cálido en 18,9 grados y seis meses bajo cero en vez de ocho. La lluvia, 736 milímetros con el 79 por ciento entre mayo y octubre, cae cuando el cultivo la necesita. Lo que no se puede ignorar es el manto de nieve de uno a dos metros: la tierra se descubre tarde y el agua del deshielo llega de golpe, así que lo que decide la temporada es el drenaje de abril y no el riego de julio.' },
    ],
    fuentes: [
      ONE_EARTH_715,
      NASA_POWER,
      SRTM,
      WRB,
      SOILGRIDS,
      RESOLVE,
    ],
  },

  // RU · isla de Sajalín · confianza media
  sajalin_taiga: {
    id: 'sajalin_taiga',
    nombre: 'Taiga de la isla de Sajalín',
    emoji: '🏝️',
    color: '#4F7254',
    resumen: 'Una isla de 948 kilómetros de largo entre dos mares, con ciento sesenta volcanes de lodo, plantas que llegan a cuatro metros y once especies de salmón.',
    vegetacion: 'En el norte, taiga de alerce sobre suelos pantanosos, con abedul, aliso de montaña y sauce, matorral de pino enano siberiano y turberas de esfagno. En el sur dominan las piceas y los abetos, con abundancia del abeto de Sajalín. Hay praderas en laderas, valles y costas. Y hay gigantismo vegetal: plantas de hasta cuatro metros, sobre todo en el sur, que la fuente atribuye a la combinación de suelos ricos tras la actividad volcánica reciente, las sales marinas y el clima. Sólo dos llevan binomio en la fuente, Polygonum sachalinensis -endémica regional- y Cardiocrinum glehnii; las demás, incluido el abeto de Sajalín, se nombran como ella las nombra.',
    fauna: 'Oso pardo, lince, reno en el norte y una subespecie endémica de almizclero siberiano. Once especies de salmónidos: la fuente dice que es la región con más salmón del mundo después de Alaska y Kamchatka, y que el declive de los stocks afecta al oso pardo, cuya dieta depende del pescado, y genera conflictos. El taimen de Sajalín está en peligro crítico. Cría acá el archibebe de Nordmann, y hay mérgulo de pico largo, búho pescador de Blakiston, grévol siberiano y charrán aleutiano. Una población pequeña de ballena gris se alimenta en estos mares.',
    suelos: 'Podzoles con 36 y 53 por ciento de probabilidad en dos de los tres puntos y Cambisoles en el tercero, con Andosoles en el 10 a 12 por ciento en los tres: un podzol es el suelo ácido y lavado que deja la conífera cuando el agua atraviesa el perfil llevándose el hierro y el aluminio hacia abajo, y la capa de ceniza explica el andosol de fondo. La fuente describe suelos pantanosos en las llanuras del norte y suelos ricos tras la actividad volcánica reciente, y cuenta ciento sesenta volcanes, la mayoría de lodo, con el monte Lopatin a 1.609 metros como punto más alto. Los tres puntos medidos dan de 748 a 851 milímetros de lluvia con cero meses secos, y la temperatura media anual va de -1,4 en el norte a +2,0 en el sur, que es el punto más templado de todo este bioma. La amplitud térmica, de 29,3 a 35,2 grados, es baja para la latitud: el mar de los dos lados.',
    saberes: [],
    especies: [
      'Polígono de Sajalín (Polygonum sachalinensis)',
      'Lirio de Glehn (Cardiocrinum glehnii)',
      'Abeto de Sajalín, abundante en el sur',
      'Alerce, la taiga del norte',
      'Pino enano siberiano, en matorral',
    ],
    cultivos: ['papa', 'cebada', 'avena', 'centeno', 'colza', 'trebol_blanco', 'arandano', 'manzano'],
    aptitud: [
      { uso: 'reserva', delta: 25, razon: 'La fuente pide proteger el 69 por ciento y pone lo protegido en 1 sobre 10, y la presión que describe es de una clase que no aparece en las otras piezas de este bioma: el desarrollo de petróleo y gas está presente desde los años noventa en prácticamente todas las áreas de la isla, con oleoductos, gasoductos y contaminación de cuerpos de agua. Su primera acción prioritaria no es prohibir sino trabajar con las operadoras para limitar el impacto con planificación estratégica, y la tercera es proteger legalmente el salmón, del que dependen tanto el oso como la pesca.' },
      { uso: 'forestal', delta: 5, razon: 'Deja el uso forestal apenas positivo. La temporada lo permite -999 a 1.138 grados-día sobre base cinco y cero meses secos-, pero la fuente nombra la tala de madera de alto valor en el centro y el sur con falta de reforestación, y señala que amenaza a las aves que anidan en bosque antiguo. Y el suelo pone su propia condición: un podzol con 53 por ciento de probabilidad es un perfil ya lavado, donde el horizonte orgánico de superficie es la única reserva de nutrientes y la corta a tala rasa lo expone.' },
      { uso: 'huerta', delta: -20, razon: 'Sube apenas, a -20, y el motivo es que el sur de esta isla es lo más benigno del bosque boreal: media anual de +2,0 grados, mes más frío en -12,7, seis meses bajo cero y 1.138 grados-día sobre base cinco. Llueve entre 847 y 851 milímetros sin ningún mes por debajo de 25, así que a campo abierto el agua alcanza. El límite que queda es el norte de la misma isla, donde el suelo es pantanoso y la media baja a -1,4, y esta ficha cubre las dos cosas.' },
      { uso: 'frutales', delta: -15, razon: 'Es la única pieza de este bioma donde el frutal de hoja caduca merece una mirada en vez de un no: el mes más frío del sur promedia -12,7 grados, contra los -32 a -37 de las taigas continentales de este mismo lote. Sigue en negativo porque el invierno excede lo que la fruticultura corriente tolera y porque la nieve y la niebla de esta isla no están cuantificadas en la fuente, pero la diferencia con el interior es de veinte grados y merece quedar dicha.' },
    ],
    fuentes: [
      ONE_EARTH_716,
      NASA_POWER,
      SRTM,
      WRB,
      SOILGRIDS,
      RESOLVE,
    ],
  },

  // RU y MN · Transbaikalia y Khentii · confianza media
  transbaikal_coniferas: {
    id: 'transbaikal_coniferas',
    nombre: 'Bosques de coníferas transbaikálicos',
    emoji: '🏔️',
    color: '#5E7A52',
    resumen: 'El borde sur de la taiga, donde el bosque sólo ocupa las laderas frías: a 1.100 metros, con 340 milímetros de lluvia y siete meses secos, la ladera que mira al sol ya es estepa.',
    vegetacion: 'La orientación de la ladera decide la vegetación más que la altura, y la fuente lo dice sin rodeos. Las laderas norte y oeste, más húmedas, llevan pino siberiano con abeto y picea siberianos. Las laderas sur y este, más secas, un piso inferior de alerce siberiano y abedul blanco. Y en el sur de la ecorregión el alerce y el abedul quedan sólo en las laderas frías de exposición norte, porque las caras del sur son demasiado secas para sostener bosque: ahí hay pradera o estepa de montaña y bolsones relictos de olmo siberiano. Por altura, pinos y abetos desde unos 1.200 metros, un cinturón subalpino de prados y árboles dispersos desde 1.500, y tundra arriba de 1.700. El sotobosque lleva Rhododendron dauricum, arándano europeo, aliso siberiano, pimpinela mayor, lirio de mayo y orquídea militar.',
    fauna: 'El zarzalero del Baikal es endémico y la especie insignia, y vive en los claros del bosque, que es coherente con un bosque que no cierra. Almizclero siberiano, en situación vulnerable, que come líquenes de las coníferas; perro mapache, alce, wapití, lobo gris, oso pardo, lince euroasiático y marmota siberiana, en peligro. Las grullas de nuca blanca anidan en los humedales de tierras altas y la avutarda cría en las estepas. La rana arborícola japonesa llega acá al límite mismo de su área. En el Selenga, el esturión del Baikal, endémico, y el taimen siberiano.',
    suelos: 'Una parte de esto es estepa, y lo confirma el suelo: en el parche dáurico, SoilGrids devuelve Kastanozems con 40 por ciento de probabilidad y Chernozems con 15, que son suelos de estepa y no de taiga. En el parche principal, Cambisoles con 21, Luvisoles con 19 y Feozems con 9. Los dos puntos están a 1.179 y 1.040 metros, reciben 363 y 339 milímetros de lluvia -los más secos de todo el bioma boreal medido- y acumulan siete meses por debajo de 25 milímetros cada uno, con el 81 y el 89 por ciento del agua concentrada entre mayo y octubre. La temperatura media anual es de -1,2 y +0,2 grados y la temporada da 1.287 y 1.468 grados-día sobre base cinco, la más larga del bioma. Y hace falta un aviso sobre la superficie que publica la fuente, porque la diferencia no es un redondeo: declara 26.790 kilómetros cuadrados y el polígono mide 199.198, siete veces y media más. Cotejada contra el campo de área del propio dataset de RESOLVE, la medición coincide dentro del 0,2 por ciento, así que el número que no cierra es el publicado. Esta app resuelve la ecorregión por el polígono, de modo que la superficie y el nivel de protección que la fuente declara para esta entrada no describen lo que el polígono contiene.',
    saberes: [],
    especies: [
      'Zarzalero del Baikal (Locustella davidi)',
      'Rododendro dahuriano (Rhododendron dauricum)',
      'Perro mapache (Nyctereutes procyonoides)',
      'Almizclero siberiano (Moschus moschiferus)',
      'Pino, abeto y picea siberianos, en las laderas norte y oeste',
      'Alerce siberiano y abedul blanco, en las laderas sur y este',
      'Olmo siberiano, en bolsones relictos',
    ],
    cultivos: ['papa', 'cebada', 'avena', 'centeno', 'alforfon', 'colza', 'trebol_blanco', 'raigras'],
    aptitud: [
      { uso: 'reserva', delta: 20, razon: 'Es el +20 y no más, porque acá la fuente declara un nivel de protección alto: 9 sobre 10, contra el 1 de las taigas siberianas vecinas, con un objetivo de conservación del 41 por ciento. Más de la mitad de la porción mongola está cubierta por Khan Khentii, Gorkhi-Terelj y Onon-Balj, y el monte Burkhan Khaldun con su paisaje sagrado es Patrimonio Mundial. Conviene leer esas cifras con la salvedad de la superficie: vienen de la misma entrada cuya área está siete veces y media por debajo del polígono.' },
      { uso: 'forestal', delta: -5, razon: 'Da vuelta el +15 del bioma a un -5, y no por crecimiento -la temporada acá es la más larga del bioma, 1.287 a 1.468 grados-día- sino por lo que el fuego y la frontera ya hicieron. La fuente dice que en el sureste es difícil encontrar bosques que no hayan ardido en más de veinticinco años, y que la tala ilegal es generalizada por la cercanía a China y la demanda de madera. A eso se suma que el bosque que queda está en las laderas de exposición norte: cortar ahí es cortar la única cara donde el bosque se sostiene.' },
      { uso: 'pasturas', delta: 10, razon: 'Es la única ficha de este bioma que mueve el pastoreo hacia arriba, y lo justifica el suelo antes que la fuente: Kastanozems con 40 por ciento de probabilidad y Chernozems con 15 en el parche dáurico son suelos de pastizal templado. La fuente dice que las caras del sur son demasiado secas para sostener bosque y que en su lugar hay pradera o estepa de montaña. Ahí el pastoreo es el uso del lugar; en las laderas norte, donde está el bosque, es lo contrario. La misma ecorregión pide dos manejos distintos según hacia dónde mire la ladera, y esa es la decisión que hay que tomar en el terreno y no en el promedio.' },
      { uso: 'huerta', delta: -15, razon: 'Sube a -15, diez puntos sobre el -25 del bioma y todavía en negativo. Es el extremo cálido del bosque boreal: 1.468 grados-día sobre base cinco, cinco meses con media bajo cero en vez de siete u ocho, mes más cálido en 19,5 grados y media anual apenas sobre cero. Pero el que manda acá es el agua y no el frío: 339 milímetros al año y siete meses por debajo de 25 milímetros, con casi el noventa por ciento concentrado entre mayo y octubre. Es la única pieza de este bioma donde una huerta a campo necesita riego de verdad, y a 1.100 metros la fuente de ese riego es lo primero que hay que resolver.' },
    ],
    fuentes: [
      ONE_EARTH_718,
      NASA_POWER,
      SRTM,
      WRB,
      SOILGRIDS,
      RESOLVE,
    ],
  },

  // RU · montes Urales · confianza media
  urales_bosque_montano: {
    id: 'urales_bosque_montano',
    nombre: 'Bosque montano y taiga de los Urales',
    emoji: '⛰️',
    color: '#547A62',
    resumen: 'Dos mil kilómetros de cordillera norte-sur, la única del mundo que separa dos continentes, con trescientos años de tala y minería encima y un límite arbóreo que ya subió.',
    vegetacion: 'Coníferas -abeto siberiano, pino siberiano, pino silvestre, picea siberiana, picea noruega, alerce siberiano- mezcladas con abedules plateado y pubescente. La fuente no dice cuál domina. En el norte polar el bosque se ralea y aparecen pantanos, líquenes, abedul enano y bayas. En el sur está la mayor diversidad, con las coníferas acompañadas de roble inglés, arce noruego, tilo de hoja pequeña y olmo, que son árboles de bosque templado europeo y marcan el otro extremo del gradiente. Y hay un cambio ya medido por la fuente: el calentamiento del último siglo desplazó el límite arbóreo notablemente hacia arriba, reduciendo el hábitat de pastizal alpino, que es donde viven las dos plantas endémicas de las que comen los dos escarabajos endémicos.',
    fauna: 'La marta cibelina es la especie insignia y su historia es de recuperación: la caza intensiva por su piel la diezmó y las restricciones de cosecha permitieron que volviera a crecer. En los Urales se cruza con la marta de pino y a las crías de ese híbrido se las llama kidus. Oso pardo, alce, urogallo, corzo, armiño y una subespecie endémica de pika norteña. El endemismo es bajo y la fuente explica por qué: las montañas son bajas y accesibles, así que nunca aislaron gran cosa.',
    suelos: 'Podzoles con 30 y 37 por ciento de probabilidad en el norte y el centro, y Albeluvisoles con 31 en el sur: el perfil lavado y ácido de la conífera arriba, y abajo el suelo con lengüetas de blanqueo que corresponde al bosque mixto del gradiente sur. La fuente no habla de suelos ni de permafrost, y tampoco da una sola cifra de temperatura o de lluvia: dice que el clima es continental con extremos y que lo es cada vez más de norte a sur y de oeste a este. Medido, el gradiente va de -2,8 grados de media anual en el norte a +0,6 en el sur, con 914, 1.023 y 771 milímetros de lluvia y cero meses secos en los tres puntos, que es lo más húmedo de este bioma después de Kamchatka: el Atlántico todavía llega hasta acá y la amplitud térmica, de 33,3 a 34,9 grados, lo confirma. La temporada va de 760 a 1.247 grados-día sobre base cinco. El punto más alto declarado es el monte Narodnaya con 1.895 metros.',
    saberes: [],
    especies: [
      'Marta cibelina (Martes zibellina)',
      'Escarabajo endémico de los Urales (Chrysolina septentrion)',
      'Escarabajo endémico de los Urales (Chrysolina subcostata)',
      'Lagotis de los Urales (Lagotis uralensis)',
      'Anémona de los Urales (Anemonastrum biarmiensis)',
      'Abeto, pino, picea y alerce siberianos',
      'Picea noruega y abedules plateado y pubescente',
      'Roble inglés, arce noruego, tilo de hoja pequeña y olmo, en el sur',
    ],
    cultivos: ['papa', 'cebada', 'avena', 'centeno', 'lino', 'colza', 'trebol_blanco', 'arandano', 'manzano'],
    aptitud: [
      { uso: 'reserva', delta: 20, razon: 'Es el +20 y no el techo, porque la fuente pone acá el segundo nivel de protección más alto del bioma, 3 sobre 10, con el objetivo de conservación más bajo después del transbaikálico, 67 por ciento, y porque ella misma dice que el endemismo es bajo. Hay con qué: el sitio de Patrimonio Mundial de los Bosques Vírgenes de Komi, en el norte, es uno de los bosques boreales más extensos que quedan en Europa, y la Reserva de la Biosfera del Ural bashkir protege fauna junto con la apicultura tradicional. Lo que sí es severo y la fuente nombra es la contaminación del aire y del agua por la metalurgia del extremo sur.' },
      { uso: 'forestal', delta: 10, razon: 'Deja el uso forestal positivo, que es lo que la temporada permite -760 a 1.247 grados-día sobre base cinco, cero meses secos y 771 a 1.023 milímetros-, pero con la condición que la fuente pone como primera acción prioritaria: adaptar el manejo para conservar la composición natural de especies. No es una recomendación abstracta. Acá se tala industrialmente hace trescientos años, la tala intensiva de coníferas oscuras ya cambió la composición del bosque, y la picea y el abeto siberianos cayeron fuerte. Un plan de corta que no mire la composición repite lo que hicieron tres siglos.' },
      { uso: 'huerta', delta: -20, razon: 'Sube apenas, a -20, por el extremo sur del gradiente: media anual de +0,6 grados, cinco meses bajo cero y 1.247 grados-día sobre base cinco. El agua no es problema en ningún punto -cero meses por debajo de 25 milímetros en los tres-, y el suelo del sur es un albeluvisol, que con encalado y materia orgánica responde. Queda en negativo porque la misma ficha cubre el norte polar, donde la media es -2,8 y el bosque ya se ralea, y porque el suelo dominante en dos de los tres puntos es un podzol ácido y lavado.' },
      { uso: 'frutales', delta: -15, razon: 'El extremo sur de esta cordillera es el único lugar de este bioma donde crecen de forma natural árboles de bosque templado europeo -roble inglés, arce noruego, tilo, olmo-, y eso dice más sobre el invierno que cualquier promedio: el mes más frío del punto sur promedia -16,2 grados contra los -32 a -37 de las taigas siberianas de este mismo lote. Sigue negativo porque el invierno excede lo que la fruticultura de hoja caduca corriente tolera, y porque los 1.895 metros de la cordillera significan que la misma ecorregión tiene pisos donde esto no aplica en absoluto.' },
    ],
    fuentes: [
      ONE_EARTH_719,
      NASA_POWER,
      SRTM,
      WRB,
      SOILGRIDS,
      RESOLVE,
    ],
  },

  // RU · llanura del Ob · confianza media
  taiga_siberiana_occidental: {
    id: 'taiga_siberiana_occidental',
    nombre: 'Taiga de Siberia occidental',
    emoji: '🪵',
    color: '#46684E',
    resumen: 'La llanura entre los Urales y el Yeniséi, con las turberas más extensas del mundo: Histosoles con 88 por ciento de probabilidad, un suelo que no deja dudas.',
    vegetacion: 'No hay una especie que domine el dosel y la fuente no la nombra: la composición cambia según el microrrelieve de la turbera. A lo largo de los cursos de agua, donde el suelo drena más, hay alerce siberiano y picea siberiana; donde el agua se estanca, pino siberiano. Sobre las mesetas de turba crecen arbustos -té de Labrador de pantano, abedul enano, romero de turbera, arándano, arándano rojo, camarina-, líquenes de los géneros Cladonia, Cetraria y Ochrolechia y musgos de Sphagnum, Dicranum y Polytrichum. En las hondonadas y turberas bajas, arándano rojo, algodoneras, cárices, trébol de agua y comaruela. Las frondosas están en gran parte ausentes salvo en los terrenos algo más altos del sur. La fuente dice que la diversidad vegetal es relativamente baja y, en el mismo párrafo, que hay más de mil quinientas especies de líquenes.',
    fauna: 'La ardilla voladora siberiana es la especie insignia. Oso pardo, lobo gris, lince euroasiático, reno, glotón, nutria, marta cibelina, turón estepario, tejón asiático, comadreja siberiana, musaraña de tundra, ardilla roja y ratón listado. Entre las aves, la grulla siberiana y el escribano aureolado están en peligro crítico y la malvasía cabeciblanca en peligro; los humedales del bajo Dvuobje son el sitio de las grullas. Hay además águila moteada, barnacla cuelliroja, zampullín cuellirrojo y escribano rústico.',
    suelos: 'Histosoles -turba- con 74 por ciento de probabilidad en el Ob medio y 88 en el noreste. Vale la pena decir qué confirma ese 88: la fuente afirma que acá están las turberas más extensas del mundo pero no publica ni una cifra de superficie ni de carbono, y la medición de suelo por punto la respalda sin necesidad de esa cifra. Los otros dos puntos dan Albeluvisoles con 23 y 26 por ciento, que es el suelo del borde más drenado. Una turbera no es un suelo con mucha materia orgánica: es un depósito de carbono acumulado durante milenios que se oxida cuando se drena, y la fuente la describe como fuente global de metano atmosférico y sumidero de dióxido de carbono a la vez. Los cuatro puntos dan de 649 a 795 milímetros de lluvia, media anual de -0,6 a -4,9 grados y 847 a 1.246 grados-día sobre base cinco. De relieve la fuente dice una sola cosa y alcanza: es una llanura extensa. Queda una cosa que la fuente cuenta y que explica el paisaje: los incendios catastróficos de 1915 destruyeron áreas de bosque de coníferas y el bosque se recuperó sólo a lo largo de los cursos de agua, porque el resto estaba demasiado húmedo.',
    saberes: [],
    especies: [
      'Lince euroasiático (Lynx lynx)',
      'Líquenes de los géneros Cladonia, Cetraria y Ochrolechia',
      'Musgos de los géneros Sphagnum, Dicranum y Polytrichum',
      'Alerce y picea siberianos, junto a los cursos de agua',
      'Pino siberiano, donde el agua se estanca',
      'Té de Labrador de pantano, abedul enano y romero de turbera',
    ],
    cultivos: ['papa', 'cebada', 'avena', 'centeno', 'alforfon', 'colza', 'trebol_blanco', 'arandano'],
    aptitud: [
      { uso: 'reserva', delta: 30, razon: 'Mantiene el +30, que es el techo del catálogo, y lo sostiene el suelo antes que la fuente: Histosoles con 74 y 88 por ciento de probabilidad en dos de los cuatro puntos. Acá están las turberas más extensas del mundo, que son a la vez fuente global de metano y sumidero de dióxido de carbono, y la fuente pone el nivel de protección en 1 sobre 10 con un objetivo del 82 por ciento y siete reservas estrictas de conectividad baja. Lo que mantuvo esto intacto no fue la conservación sino la inaccesibilidad: la densidad de población baja, el estado anegado y la temporada corta. Y eso se está yendo, porque cerca del 70 por ciento de la extracción rusa de petróleo y gas ocurre en Siberia occidental.' },
      { uso: 'forestal', delta: -20, razon: 'Da vuelta el +15 del bioma a un -20. El motivo no es el crecimiento: con 847 a 1.246 grados-día la temporada es de las mejores del bioma. Es el suelo. Sobre un Histosol con 88 por ciento de probabilidad, la vía de saca y el drenaje que un aprovechamiento necesita oxidan un depósito de carbono de milenios y hunden la superficie del terreno, y eso sigue ocurriendo años después de que la maquinaria se fue. La fuente lo dice sin querer cuando cuenta lo de 1915: después de aquellos incendios, el bosque volvió sólo a lo largo de los cursos de agua porque el resto estaba demasiado húmedo. Donde el bosque no vuelve solo, la corta no es una cosecha.' },
      { uso: 'huerta', delta: -35, razon: 'Baja a -35 por el anegamiento y no por el frío: la temporada da 847 a 1.246 grados-día y en el suroeste la media anual es de apenas -0,6 grados, pero el suelo dominante es turba saturada y la fuente dice que el estado anegado limita la presencia humana. Drenar para cultivar es exactamente la operación que no corresponde hacer acá. Lo que queda son los bordes más drenados, los mismos donde el suelo es albeluvisol y donde el bosque volvió después de 1915.' },
      { uso: 'pasturas', delta: -30, razon: 'Mismo motivo que el forestal y con la misma gravedad: una pastura sobre turbera necesita drenaje para que el animal no se hunda y para que la gramínea prospere, y ese drenaje es la oxidación del depósito. El pisoteo agrega lo suyo, porque compacta el único horizonte que retiene el agua y acelera la pérdida. Si hay forraje acá es en las hondonadas y las turberas bajas, que es donde están las algodoneras y los cárices, o sea el lugar donde cargar es peor.' },
    ],
    fuentes: [
      ONE_EARTH_720,
      NASA_POWER,
      SRTM,
      WRB,
      SOILGRIDS,
      RESOLVE,
    ],
  },

  // RU CN · ECO_ID 741 · bioma 9 · confianza alta
  amur_estepa_pradera: {
    id: 'amur_estepa_pradera',
    nombre: 'Estepa de pradera del Amur',
    emoji: '\u{1F33E}',       // espiga, verificado libre
    color: '#7A8C4A',          // verificado libre
    resumen: 'Son 123.352 kilómetros cuadrados medidos contra 123.510 declarados, una diferencia del 0,13 por ciento, en dos parches que los montes Pequeño Khingan separan y que se reparten 59 y 41 por ciento. El del norte sigue unos 500 kilómetros del Amur cerca de Blagoveshchensk; el del sur sigue el Songhua por la llanura de Sanjiang. Los siete puntos relevados devuelven 741, y uno de ellos es Khabarovsk, que se había puesto como control del borde noreste y resultó estar adentro. La bioregión declarada es PA46 y el objetivo de conservación es del 34 por ciento, pero el nivel de protección es 4 sobre 10. Los cinco puntos con física van de 50 a 169 metros sobre el mar, con 576 a 693 milímetros de lluvia, entre tres y cinco meses secos y dos tercios de la lluvia entre junio y septiembre. Lo que define el sitio es el otro extremo del año: la media anual va de −0,16 a 2,35 grados, enero está entre −21,4 y −25,5, hay cinco meses con la media bajo cero y los mínimos medios llegan de −42,8 a −45,99. Acá hay que decir algo que la fuente dice mal: publica un mínimo anual medio de 129,0 grados, que no existe en ningún clima de la Tierra y es casi con seguridad un −29,0 mal tipeado. El número medido es −45,99 y es el que vale.',
    vegetacion: 'Es una pradera de llanura aluvial muy intervenida, no un pantano: la fuente dice que más del 35 por ciento está convertido a cultivo, sobre todo del lado chino, y lo que queda es un mosaico de pastizal, parches de taiga, humedal y campo. El encinar mongol y el abedul daúrico son los árboles que la fuente nombra, y aparecen en bosquecillos más que en bosque continuo. La densidad humana es baja, 0,25 habitantes por hectárea, lo que explica que todavía quede estructura entre tanto cultivo. En el Simonovskiy Zakaznik, creado como reserva de caza en 1963, hay cuatro especies de plantas del Libro Rojo ruso, una de ellas endémica local.',
    fauna: 'La especie bandera es el esturión kaluga, Huso dauricus, en peligro crítico y presionado por pesca legal e ilegal en el Amur y el Songhua. La lista de aves amenazadas es larga: búho manchú, cigüeña oriental, grulla de corona roja, porrón de Baer y escribano aureolado, los dos últimos también en peligro crítico. Entre los mamíferos, el tigre siberiano aparece como posiblemente extinto en la parte oriental de la ecorregión y persiste sólo en zonas remotas, el oso negro asiático está localmente extinto al este y hay ciervo sica y corzo siberiano, que migra en verano. La caza furtiva apunta a los osos por piel, huesos, garras y vesícula biliar. La red de reservas existe pero está repartida entre dos países y varias figuras: Simonovskiy y Murav’evskiy del lado ruso, la tierra baja de Khingan-Arkharinskaya, y Honghe y el río Qixing del lado chino, todos sitios Ramsar.',
    suelos: 'El reparto de SoilGrids es muy bueno para producción y conviene leerlo con cuidado, porque no dice lo mismo en los cinco puntos. Faeozems salen dominantes en dos, con 43 por ciento en la llanura de Sanjiang y 37 en Blagoveshchensk, y son suelos de pradera oscuros y fértiles; Chernozems los acompañan entre 10 y 17. Gleysoles dominan en Honghe con 26 por ciento, que es la firma de un suelo saturado buena parte del año. En el parche norte, en cambio, dominan Vertisoles con 21 por ciento, y esa arcilla expansiva es la que explica que el agua se quede en superficie en vez de infiltrar. Khabarovsk, el punto más lluvioso con 693 milímetros y sólo tres meses secos, devuelve Luvisoles y Faeozems empatados en 21. Dicho en corto: el sitio tiene suelo de primera y una ventana térmica de cuarta, y las dos cosas son ciertas a la vez.',
    saberes: [],
    especies: [
      'Encino mongol (Quercus mongolica)',
      'Abedul daúrico (Betula davurica)',
      'Esturión kaluga (Huso dauricus)',
      'Grulla de corona roja (Grus japonensis)',
      'Cigüeña oriental (Ciconia boyciana)',
      'Corzo siberiano (Capreolus pygargus)',
    ],
    cultivos: ['soja', 'trigo', 'arroz', 'avena', 'cebada', 'colza'],
    aptitud: [
      { uso: 'pasturas', delta: 10, razon: 'Sube del +5 del bioma a +10 porque el pastizal es de pradera templada sobre Faeozem y Chernozem, no de pantano: hay forraje de calidad y el corzo siberiano lo pastorea estacionalmente por cuenta propia. No sube más por una razón medida y no opinada: hay cinco meses con la media bajo cero y mínimos medios de hasta −45,99 grados, así que la temporada de pastoreo es corta y el invierno se cubre con reserva guardada, no con pasto en pie. Y hay un segundo límite, que es de disponibilidad y no de clima: más del 35 por ciento de la ecorregión ya está convertido a cultivo, de modo que el pastizal que queda compite con la agricultura por el mismo suelo bueno.' },
      { uso: 'huerta', delta: -5, razon: 'Afloja mucho el −20 del bioma, hasta −5. El motivo es el suelo: Faeozems al 43 por ciento en Sanjiang y al 37 en Blagoveshchensk, con Chernozems detrás, son muy buenos sustratos de huerta, y hay entre 576 y 693 milímetros bien repartidos en la estación de crecimiento, con dos tercios de la lluvia entre junio y septiembre. Lo que impide llevarlo a cero es la ventana: con enero entre −21 y −25 grados y cinco meses de media bajo cero, la temporada libre de heladas es corta y cualquier cultivo perenne de huerta necesita protección. Lo que hay que averiguar en el predio es de qué lado se cae: el parche norte devuelve Vertisoles y ahí el drenaje es el problema, mientras que en Honghe dominan Gleysoles y el problema es la saturación.' },
      { uso: 'reserva', delta: 25, razon: 'Sube de 20 a 25 por la distancia entre lo que el sitio sostiene y lo que tiene protegido. El nivel de protección declarado es 4 sobre 10, contra un objetivo del 34 por ciento; y lo que hay adentro incluye tres especies en peligro crítico a la vez —el esturión kaluga, el porrón de Baer y el escribano aureolado—, más cigüeña oriental, grulla de corona roja y búho manchú. El tigre siberiano figura como posiblemente extinto en la mitad oriental, que es la clase de dato que no admite esperar. No llega a 30 porque la red de reservas existe y tiene sitios Ramsar de los dos lados de la frontera: lo que falta no es figura legal sino conectividad, y la fuente lo dice así, pidiendo corredores para las especies migratorias y de amplio rango.' },
      { uso: 'forestal', delta: 0, razon: 'Queda en cero, y es una posición intermedia deliberada. A favor hay árbol propio y nombrado: encinar mongol y abedul daúrico en bosquecillos, más parches de taiga dentro del mosaico, así que plantar no es importar un sistema ajeno como sí lo sería en las dos praderas salinas. En contra hay dos cosas: la tala intensa por demanda de China ya es una de las amenazas que la fuente enumera, de modo que el problema regional es el exceso de extracción y no la falta de plantación, y el suelo bueno de este sitio —Faeozem y Chernozem— rinde más como pradera o como cultivo que como plantación. La lectura práctica es que el árbol va en el borde y en la ribera, donde cumple función de corredor, y no reemplazando pastizal.' },
    ],
    fuentes: [ONE_EARTH_741, TIAN_TIGRE, NASA_POWER, SRTM, WRB, SOILGRIDS, RESOLVE],
  },

  // CN · ECO_ID 742 · bioma 9 · confianza alta
  bohai_pradera_salina: {
    id: 'bohai_pradera_salina',
    nombre: 'Pradera salina del mar de Bohai',
    emoji: '\u{1F9C2}',       // sal, verificado libre
    color: '#8A9BA8',          // verificado libre
    resumen: 'Son 11.538 kilómetros cuadrados medidos contra 11.580 declarados, una diferencia del 0,36 por ciento, en dos parches de 74 y 26 por ciento sobre la costa china que mira al norte del mar Amarillo. Tres de los cuatro puntos relevados devuelven 742, incluido Dongying, que se había puesto como control de ciudad. El cuarto es el hallazgo: la boca del Huang He cae fuera de todo polígono de RESOLVE, y es exactamente el mismo reparo que había aparecido con la boca del Zambeze en la sabana costera zambeziana. El polígono de una ecorregión costera no llega al mar, que es justo donde se mide el sedimento que la construye: la fuente dice que el río arrastra unos mil millones de toneladas al año y que la reserva gana más de 30 kilómetros cuadrados de tierra nueva por año. La bioregión declarada es PA49, el objetivo de conservación es del 21 por ciento y el nivel de protección es 8 sobre 10. La fuente no publica clima, así que acá va medido: los tres puntos están entre 1 y 3 metros sobre el mar, con 562 a 590 milímetros de lluvia, entre cinco y seis meses secos, casi tres cuartos de la lluvia entre junio y septiembre, media anual de 12,2 a 13,3 grados y enero apenas bajo cero, entre −1,0 y −2,4.',
    vegetacion: 'La sucesión está ordenada por la cota y por la marea, y es lo que hay que leer antes de decidir cualquier cosa en este sitio. Por encima de la zona intermareal, el pastizal lo domina Imperata cylindrica. Hacia el mar, en la pradera que la pleamar inunda, domina Suaeda salsa, la salicornia local, que es la que le da el nombre a la ecorregión. En el medio hubo marisma de agua dulce con juncos y carrizos, y de esa casi no queda: fue convertida a arrozal y a acuicultura de peces. La Reserva Natural Nacional del Delta del Río Amarillo tiene 1.530 kilómetros cuadrados, 131 kilómetros de costa y unos tres cuartos de su superficie en humedal, y es tierra que se sigue formando: el margen avanza y la vegetación lo coloniza en sucesión primaria.',
    fauna: 'Es escala de la ruta migratoria que va de Siberia a Australasia, y por eso la lista es de aves. Crían o visitan grulla de corona roja, grulla siberiana, cigüeña oriental, serreta china y archibebe moteado. La cigüeña oriental que cría en la reserva se estima en unos 300 individuos, cerca del 10 por ciento de la población mundial, y se le instalaron postes de nidificación. En la categoría de vulnerables están la avutarda grande, la grulla encapuchada, la grulla cuelliblanca, la gaviota de Saunders y la gaviota relicta. Sobre la gaviota de Saunders hay que ser preciso, porque las dos fichas vecinas no dicen lo mismo: esta fuente dice que los matorrales de Suaeda de acá son uno de los únicos cuatro sitios de cría del mundo, mientras que la del mar Amarillo dice que los fangos de allá sostienen la mayor colonia reproductora del mundo. Son dos afirmaciones distintas sobre la misma especie en dos ecorregiones vecinas, y ninguna de las dos fichas la resuelve: queda anotada.',
    suelos: 'El reparto confirma el nombre de la ecorregión y lo cuantifica. En el parche norte dominan Solonchaks con 38 por ciento, que es un suelo salino de manual; lo siguen Fluvisoles con 25 y Gleysoles con 13. En Dongying dominan Fluvisoles con 43 por ciento, con Luvisoles en 22 y Solonchaks todavía en 6. El tercer punto, el centro del parche mayor sobre el delta, devolvió las cuatro clases sin probabilidad asociada: el servicio nombra Albeluvisoles, Acrisoles, Cambisoles y Alisoles y no les pone número. Eso se declara y no se rellena, que es la misma regla que se aplicó a los tres puntos sin clase de las fichas africanas. La lectura es que el sustrato va de sedimento fluvial fresco a suelo francamente salino según a qué distancia del mar y de qué boca del río se esté, y que la frontera entre los dos se corre con la tierra nueva.',
    saberes: [],
    especies: [
      'Salicornia asiática (Suaeda salsa)',
      'Pasto cogón (Imperata cylindrica)',
      'Cigüeña oriental (Ciconia boyciana)',
      'Gaviota de Saunders (Saundersilarus saundersi)',
      'Grulla de corona roja (Grus japonensis)',
      'Carrizo (Phragmites)',
    ],
    cultivos: ['arroz', 'trigo', 'soja', 'sorgo', 'mijo'],
    aptitud: [
      { uso: 'pasturas', delta: 0, razon: 'Baja el +5 del bioma a cero, que es el mismo número que pusieron los lagos sódicos de África oriental pero por un motivo distinto. Allá el problema es la soda; acá es la sal marina y la cota. Los tres puntos están entre 1 y 3 metros sobre el mar, el parche norte devuelve Solonchaks dominantes con 38 por ciento, y la pradera que mira al mar se inunda con la pleamar: Suaeda salsa es forraje pobre y la franja que la sostiene no admite carga sin degradarse. No baja a negativo porque la banda de tierra adentro, por encima del intermareal, es pastizal de Imperata sobre Fluvisol y ahí sí hay forraje. La ficha cubre las dos bandas y el número tiene que servir para las dos, así que lo que hay que averiguar en el predio es de qué lado del muro de contención se está.' },
      { uso: 'huerta', delta: -25, razon: 'Endurece el −20 del bioma hasta −25 por la suma de tres cosas medidas, no por una. La primera es la sal: Solonchaks al 38 por ciento en el parche norte y todavía al 6 en Dongying. La segunda es la cota: entre 1 y 3 metros sobre el mar, que en una costa que avanza sobre sedimento reciente significa napa salina cerca de la superficie y riesgo de intrusión. La tercera es el agua de riego, y es la que menos se mira: la fuente dice que el petróleo, la escorrentía agrícola y los efluentes industriales contaminan los arroyos costeros más que el propio Huang He, así que el agua disponible al lado de la huerta puede no ser utilizable. No baja más porque el Fluvisol de Dongying, con 590 milímetros y la lluvia concentrada en verano, es sustrato razonable si la sal no llega.' },
      { uso: 'reserva', delta: 25, razon: 'Sube de 20 a 25 aunque el nivel de protección declarado ya sea 8 sobre 10, y la razón no es que falte figura legal sino que lo que hay adentro es insustituible y está en disputa con otros usos. Acá cría cerca del 10 por ciento de la población mundial de cigüeña oriental, unos 300 individuos, y los matorrales de Suaeda son según la fuente uno de los cuatro sitios de cría de la gaviota de Saunders en el planeta. Contra eso, la propia fuente enumera conflicto de intereses con el sector petrolero dentro de la reserva, pesca ilegal de peces, moluscos y crustáceos, y turismo no sostenible desde 2012, con infraestructura disruptiva y fauna en cautiverio. Hay además una oportunidad que casi ninguna otra ficha tiene: la ecorregión fabrica hábitat nuevo, más de 30 kilómetros cuadrados por año, y la fuente pide protegerlo a medida que emerge.' },
      { uso: 'forestal', delta: -25, razon: 'El bioma no declara forestal y esta ficha lo declara en −25. El sistema no tiene árbol: la vegetación que la fuente describe es Suaeda salsa hacia el mar, Imperata cylindrica tierra adentro y carrizo en la marisma que quedó, y no nombra ni una especie leñosa. Sobre Solonchak a un metro sobre el mar, con inundación de pleamar, una plantación no prospera, y si prosperara estaría ocupando la franja de marisma que sostiene la escala migratoria. Hay un antecedente en la propia historia del sitio que conviene tener presente: hace unos sesenta años se ganó tierra agrícola de forma insostenible y después se abandonó, y la reserva se creó en 1992 sobre eso. El error de plantar en el margen ya tiene su versión local y salió mal.' },
    ],
    fuentes: [ONE_EARTH_742, BORNHOLD_DELTA, NASA_POWER, SRTM, WRB, SOILGRIDS, RESOLVE],
  },

  // CN · ECO_ID 743 · bioma 9 · confianza alta
  nenjiang_pastizal: {
    id: 'nenjiang_pastizal',
    nombre: 'Pastizal del río Nenjiang',
    emoji: '\u{1F9A2}',       // ave acuática, verificado libre
    color: '#6E8B5A',          // verificado libre
    resumen: 'Son 23.173 kilómetros cuadrados medidos contra 23.250 declarados, una diferencia del 0,33 por ciento, en dos parches muy desparejos: el mayor se lleva el 93 por ciento y el otro el 7. El río nace en la sierra del Khingan, cerca del borde oriental de la meseta mongola, y al crecer en primavera y principios de verano inunda los pastizales de la llanura Songhua-Nenjiang. La bioregión declarada es PA44, el objetivo de conservación es de apenas el 10 por ciento y el nivel de protección es 9 sobre 10. Acá aparece el hallazgo que obliga a contradecir a la fuente: dice que dos reservas dentro de la ecorregión protegen el humedal que queda, Zhalong con 2.100 kilómetros cuadrados y Jilin Momoge con 1.440. Consultadas contra RESOLVE, Momoge devuelve 743 y Zhalong devuelve 734, pastizal mongol-manchuriano, que es otra ecorregión y otro bioma. La mitad más grande de la protección declarada está medida en otro lado, y eso cambia qué se puede decir sobre cuánto de esta ecorregión está efectivamente protegido. La fuente tampoco publica clima: los tres puntos van de 122 a 161 metros, con 437 a 448 milímetros, siete meses secos, entre el 74 y el 77 por ciento de la lluvia concentrada entre junio y septiembre, media anual de 4,4 a 5,3 grados, enero entre −16,8 y −18,3, cinco meses con la media bajo cero y mínimos medios de −39,6 a −40,1.',
    vegetacion: 'El paisaje es un mosaico de pastizal inundado estacionalmente, lagunas someras con carrizo, cauces activos y cauces abandonados en sucesión hacia pastizal. La vegetación potencial que la fuente describe es un bosque pantanoso de coníferas intercalado con praderas de cañas adaptadas a suelo inundado. Lo que importa para el manejo es una especie concreta: el junco Scirpus planiculmis, que es el alimento de la grulla siberiana en primavera, y los carrizales tolerantes a la sal del género Phragmites en los bordes de laguna. Sobre el nombre del carrizo hay que ser cuidadoso, porque la fuente escribe Phragmites communis, que es un sinónimo antiguo del carrizo común, hoy Phragmites australis; la ficha usa el género sin la especie para no fijar un nombre desactualizado. Y hay un dato de manejo que vale más que la descripción: la restauración por inundación controlada tiene que acertar la profundidad, porque el Scirpus declina tanto si el agua queda muy somera como si queda muy profunda, y con él se va la grulla.',
    fauna: 'Es el sitio de grullas más importante de los cinco y uno de los más importantes del mundo. Crían o hacen escala seis de las quince especies de grulla del planeta, y por acá pasa más del 95 por ciento de las grullas siberianas, que están en peligro crítico. Crían la de corona roja, la cuelliblanca, la común y la damisela; la siberiana y la encapuchada paran antes de seguir a Siberia. Hay más de 300 especies de ave registradas, y Jilin Momoge —que la fuente llama el riñón del oeste de Jilin, declarado sitio Ramsar en 2013— recibe más de 100.000 aves acuáticas al año y es escala de casi las 4.000 grullas siberianas que quedan en el mundo. La avutarda grande cría ahí. En Zhalong, que es la reserva que queda afuera del polígono, hay más de 40 especies de pez y varias de rana, incluida la rana siberiana Rana amurensis, protegida en China. Las amenazas que la fuente enumera son sobrepesca, avance agrícola sobre el humedal y cosecha de carrizo, con la caza y la recolección de huevos ya bien controladas; la salinización por desvío excesivo de agua para riego y la extracción y refinado de petróleo y gas completan el cuadro.',
    suelos: 'Es muy buen suelo de pradera, y a la vez trae un aviso. Chernozems salen dominantes en los dos parches, con 39 por ciento en el mayor y 53 en el sur; Faeozems los acompañan con 14 a 19, y en Momoge se dan vuelta y dominan los Faeozems con 33 contra 21 de Chernozem. El aviso está en la cuarta clase: Solonetz aparece en los tres puntos, entre 8 y 11 por ciento. Un Solonetz es un suelo sódico, con sodio en el complejo de intercambio y un horizonte denso que no deja pasar el agua, y su presencia acá no es decorativa: la fuente dice que el desvío excesivo de agua para riego está salinizando, y el Solonetz es la forma que toma esa salinización cuando avanza. Dicho junto: hay suelo negro profundo de primera calidad sobre una llanura que depende de una crecida anual, y la crecida es lo que se está desviando.',
    saberes: [],
    especies: [
      'Junco de la grulla (Scirpus planiculmis)',
      'Carrizo (Phragmites)',
      'Grulla siberiana (Leucogeranus leucogeranus)',
      'Grulla de corona roja (Grus japonensis)',
      'Grulla cuelliblanca (Antigone vipio)',
      'Rana siberiana (Rana amurensis)',
      'Avutarda grande (Otis tarda)',
    ],
    cultivos: ['arroz', 'soja', 'trigo', 'mijo', 'sorgo', 'girasol'],
    aptitud: [
      { uso: 'pasturas', delta: 15, razon: 'Triplica el +5 del bioma por el suelo: Chernozems dominantes en los dos parches, con 53 por ciento en el sur y 39 en el mayor, que es tierra negra de pradera templada. El pastizal es además el estado natural del sitio, no un claro abierto en otra cosa. Lo que impide subir más son dos límites medidos: con 437 milímetros y siete meses secos, la producción depende de la crecida anual del Nenjiang más que de la lluvia, y esa crecida es lo que se está desviando para riego; y el Solonetz que aparece entre 8 y 11 por ciento en los tres puntos avisa que la salinización ya empezó, y un suelo sódico pierde la pastura antes que el cultivo.' },
      { uso: 'huerta', delta: -10, razon: 'Afloja el −20 del bioma a −10, la mitad, y la razón es la misma que levanta las pasturas: sobre Chernozem con 53 por ciento de probabilidad una huerta tiene todo lo que necesita del suelo. Lo que no tiene es agua. Son 437 a 448 milímetros, siete meses por debajo de 25 milímetros y entre el 74 y el 77 por ciento de la lluvia apretada en cuatro meses, de modo que la huerta vive de riego, y el riego es exactamente el que está salinizando: la fuente nombra el desvío excesivo de agua como causa de la salinización, y el Solonetz de los tres puntos es la prueba. No baja más porque el problema se maneja con la lámina y la calidad del agua, no es un impedimento del sustrato. Lo que hay que averiguar antes es de dónde sale el agua y con cuánta sal viene.' },
      { uso: 'reserva', delta: 30, razon: 'Sube de 20 a 30, y las dos razones son medidas. La primera es la especie: por acá pasa más del 95 por ciento de las grullas siberianas del mundo, que están en peligro crítico y son unas 4.000 en total, y además crían o paran seis de las quince especies de grulla del planeta. La segunda es la brecha: el objetivo de conservación declarado es del 10 por ciento, y la protección que la fuente le atribuye incluye Zhalong con 2.100 kilómetros cuadrados, que medida contra RESOLVE está en otra ecorregión y otro bioma. Descontada Zhalong, lo que queda adentro es Momoge con 1.440 sobre 23.173, o sea un 6 por ciento largo. Y hay un requisito técnico que ninguna otra ficha tiene: conservar acá es acertar una cota, porque el Scirpus del que come la grulla declina tanto con agua de más como con agua de menos.' },
      { uso: 'forestal', delta: -20, razon: 'El bioma no declara forestal y esta ficha lo pone en −20. El sistema es pastizal sobre Chernozem con lagunas y carrizal, y el único bosque que la fuente menciona es la vegetación potencial —un bosque pantanoso de coníferas— que hoy no está. Plantar tiene tres contras concretas: son 437 milímetros con siete meses secos, que para una plantación es poco sin riego; el Solonetz sódico de los tres puntos es de los sustratos donde peor arraiga un árbol, por el horizonte denso y el sodio; y la superficie plantable es la misma que sostiene la escala de grulla más importante del mundo. No baja a −25 o −30 porque en los bordes de cauce abandonado, donde el suelo es más profundo y hay agua freática, una cortina o una ribera arbolada cumple función y no compite con el humedal.' },
    ],
    fuentes: [ONE_EARTH_743, JIANG_MOMOGE, NASA_POWER, SRTM, WRB, SOILGRIDS, RESOLVE],
  },

  // RU CN · ECO_ID 746 · bioma 9 · confianza alta
  khanka_praderas: {
    id: 'khanka_praderas',
    nombre: 'Praderas del Khanka y el Suiphun',
    emoji: '\u{1F343}',       // hoja, verificado libre
    color: '#5F8A6A',          // verificado libre
    resumen: 'La medición da casi exacto lo declarado: 33.812 kilómetros cuadrados medidos contra 33.830 declarados, una diferencia del 0,05 por ciento, y en un solo parche, sin fragmentos sueltos. Los cinco puntos relevados devuelven 746, incluidos el centro de la lámina del lago Khanka, la única salida del lago por el Song’acha, el extremo sur sobre el bajo Razdolnaya y el humedal de Dongfanghong, que la fuente nombra como corredor del tigre de Amur entre China y Rusia. El lago Khanka, Xingkai del lado chino, está sobre la frontera y en el centro de la ecorregión, en tierras bajas que reúnen unos 25 ríos. La bioregión declarada es PA46, la misma del Amur, con objetivo de conservación del 27 por ciento y nivel de protección 8 sobre 10. Los cuatro puntos con física van de 7 a 64 metros, con 583 a 710 milímetros, cuatro meses secos, media anual de 3,1 a 4,7 grados, enero entre −14,9 y −19,9, cinco meses con la media bajo cero y mínimos medios de −35,1 a −40,6. La lluvia no está tan concentrada, con el 60 al 62 por ciento entre junio y septiembre, y el mes más lluvioso es agosto, que es exactamente lo que la fuente declara. Un reparo de método: el punto del centro y el del lago devolvieron clima idéntico, porque las celdas de NASA POWER miden medio grado y los dos caen en la misma.',
    vegetacion: 'Es un punto caliente de diversidad vegetal, con los estratos ordenados por altura sobre el agua. Pegado al lago hay pantano de hierba, carrizal y arroz de Manchuria. Más arriba, pradera húmeda de cañas y juncos. En las terrazas altas, que hoy son casi todas arrozal, quedan fragmentos de pradera seca de gran diversidad, y en las partes elevadas y bien drenadas hay pastos altos que la fuente compara con la pradera norteamericana. En las lomas del borde occidental hay bosque de galería de encinar mongol con abedul daúrico, y entre medio una comunidad rara de bosque-estepa con albaricoque manchuriano y siberiano, cerezo de almendra y espino chino, tolerante a la sequía y resistente al fuego. El sitio fue refugio biogeográfico durante la glaciación del Pleistoceno tardío y eso se nota en las cifras: más de 700 especies de plantas terrestres y 525 de plantas acuáticas, con el loto de Komarov como relicto endémico y la aldrovanda, Aldrovanda vesiculosa, entre las notables.',
    fauna: 'En la migración de primavera y otoño usan la zona medio millón de aves, y acá está la mayor población reproductora de grulla de corona roja del mundo. También crían o pasan la cigüeña oriental, el búho manchú, el zarapito siberiano, el porrón de Baer y el escribano aureolado, los dos últimos en peligro crítico. Entre los mamíferos hay oso negro asiático, vulnerable, y ciervo almizclero siberiano, y el tigre de Amur usa el humedal de Dongfanghong como corredor entre sus hábitats de China y de Rusia; en el extremo sur queda el rango del leopardo. Los esturiones del Amur y el kaluga, en peligro crítico, viven en el Sungari y el Ussuri y a veces entran al lago. El humedal Khankaiskiy es Reserva de la Biosfera de la UNESCO y la cooperación entre Rusia y China va creciendo. La presión está medida: el 80 por ciento de los humedales de tierras bajas se convirtió a tierra agrícola, con arroz intensivo dominando, y del lado chino quedan menos de 200 kilómetros cuadrados inalterados sobre 33.812 de ecorregión.',
    suelos: 'El reparto de SoilGrids es parcial y hay que decir en qué. Dos de los cuatro puntos —el centro y el lago Khanka— devolvieron las cuatro clases sin probabilidad asociada: el servicio nombra Ferralsoles, Chernozems, Andosoles y Durisoles en uno y Acrisoles, Durisoles, Arenosoles y Albeluvisoles en el otro, y no les pone número. Esos dos se declaran sin clase y no se rellenan con el promedio de los otros dos, que es la misma regla que ya se aplicó en las fichas africanas. Los dos que sí tienen número dicen cosas coherentes entre sí: en el bajo Razdolnaya, al sur, dominan Luvisoles con 33 por ciento, con Cambisoles en 14 y Gleysoles en 12; en Dongfanghong dominan Gleysoles con 37 por ciento, con Faeozems en 20 y Luvisoles en 13. El Gleysol dominante es la firma del humedal que todavía funciona, y el Luvisol de la terraza sur es el suelo que explica por qué esa parte terminó bajo arroz.',
    saberes: [],
    especies: [
      'Encino mongol (Quercus mongolica)',
      'Abedul daúrico (Betula davurica)',
      'Sauce de Corea (Chosenia arbutifolia)',
      'Aldrovanda (Aldrovanda vesiculosa)',
      'Trapella (Trapella sinensis)',
      'Grulla de corona roja (Grus japonensis)',
      'Arroz de Manchuria (Zizania latifolia)',
    ],
    cultivos: ['arroz', 'soja', 'trigo', 'avena', 'colza'],
    aptitud: [
      { uso: 'pasturas', delta: 10, razon: 'Sube del +5 del bioma a +10, el mismo número que el Amur y por un motivo parecido: hay pradera templada de verdad, con pastos altos en las partes elevadas y bien drenadas que la fuente compara con la pradera norteamericana, y Faeozem en el reparto de Dongfanghong. Los dos límites son el invierno y la competencia por la tierra. El invierno está medido: cinco meses con la media bajo cero, enero hasta −19,9 y mínimos medios de −40,6, así que la temporada es corta y el resto se cubre con reserva. La competencia está peor que en el Amur: el 80 por ciento de los humedales de tierras bajas ya se convirtió a agricultura y del lado chino quedan menos de 200 kilómetros cuadrados inalterados, de modo que la pastura no disputa con el pastizal sino con el arrozal, que paga más.' },
      { uso: 'huerta', delta: -10, razon: 'Afloja el −20 del bioma a −10 por el sustrato de terraza: Luvisoles dominantes con 33 por ciento en el bajo Razdolnaya, donde además caen 710 milímetros, con sólo cuatro meses secos y la lluvia bien repartida, el 60 por ciento entre junio y septiembre y pico en agosto. Lo que lo frena es lo mismo de siempre acá, la ventana térmica, con cinco meses de media bajo cero; y una contra propia del sitio que la fuente nombra y conviene tener a la vista: la escorrentía de fertilizantes, pesticidas y residuos de la ganadería ya contamina, así que el agua superficial de riego puede venir cargada. Lo que hay que averiguar en el predio es la cota, porque el mismo número cubre terraza con Luvisol y bajo con Gleysol, y no son la misma huerta.' },
      { uso: 'reserva', delta: 30, razon: 'Sube de 20 a 30, y acá la razón no es que falte protección sino que lo que queda es casi nada y no se repone. Está medido: el 80 por ciento de los humedales de tierras bajas convertido, y menos de 200 kilómetros cuadrados inalterados del lado chino sobre 33.812 de ecorregión, que es medio punto porcentual. Lo que ese resto sostiene es la mayor población reproductora de grulla de corona roja del mundo, más de 700 especies de plantas terrestres y 525 acuáticas por ser refugio del Pleistoceno tardío, medio millón de aves en paso, y el corredor por el que el tigre de Amur cruza entre China y Rusia. La fuente agrega el hueco exacto: los pastizales secos ricos en especies, de tipo estepa, casi no están protegidos, y tampoco lo está el rango que le queda al leopardo en el sur. Hay Reserva de la Biosfera y sitio Ramsar, pero cubren el lago y no esa franja seca.' },
      { uso: 'forestal', delta: 5, razon: 'Es positivo, cosa rara en un pastizal inundable, y se apoya en que acá el árbol es parte del sistema y está nombrado: bosque de galería de encinar mongol con abedul daúrico en las lomas del borde occidental, y entre medio una comunidad rara de bosque-estepa con albaricoque manchuriano y siberiano, cerezo de almendra y espino chino, que la fuente describe como tolerante a la sequía y resistente al fuego. Eso no es una plantación posible, es una referencia de qué plantar y dónde. Sube poco, apenas +5, por dos motivos: la superficie apta es la loma y la terraza, no el bajo, que es Gleysol con 37 por ciento y se inunda; y en una ecorregión donde queda medio punto porcentual sin alterar, cualquier uso nuevo tiene que entrar en lo ya convertido y no en lo que sobrevivió. Plantar acá significa recomponer borde y ribera sobre arrozal, no abrir sitio nuevo.' },
    ],
    fuentes: [ONE_EARTH_746, RAMSAR_KHANKA, NASA_POWER, SRTM, WRB, SOILGRIDS, RESOLVE],
  },

  // CN · ECO_ID 748 · bioma 9 · confianza alta
  mar_amarillo_pradera_salina: {
    id: 'mar_amarillo_pradera_salina',
    nombre: 'Pradera salina del mar Amarillo',
    emoji: '\u{1F30A}',       // ola, verificado libre
    color: '#4A7C8C',          // verificado libre
    resumen: 'La medición da casi exacto lo declarado: 5.331 kilómetros cuadrados medidos contra 5.330 declarados, una diferencia del 0,02 por ciento, en un solo parche. Es la franja costera de Yancheng, que corre al norte desde la boca del Yangtze hacia la península de Shandong. Tres de los cinco puntos devuelven 748 y los dos controles acotan bien el polígono: la boca del Yangtze devuelve 657, bosque siempreverde de la llanura del Changjiang, que es bioma 4, y la península de Shandong queda fuera de todo polígono. La bioregión declarada es PA50, el objetivo de conservación es del 45 por ciento y el nivel de protección es 10 sobre 10, el máximo de la escala. El invierno es suave pero hiela: los tres puntos están entre 0 y 2 metros sobre el mar, con 1.046 a 1.094 milímetros, cero meses secos, ningún mes con la media bajo cero, media anual de 15,1 grados y enero entre 2,4 y 2,9, y aun así entre 7 y 52 noches por año bajan de cero según el punto. La fuente declara 800 a 1.200 milímetros, 2 a 4 grados en enero y 26 a 29 en julio, y lo medido cae justo adentro de las tres ventanas. Una errata a no copiar: la fuente escribe «Huai He (Yellow)», como si el Huai He fuera el río Amarillo, que es el Huang He.',
    vegetacion: 'La estructura es la misma de la pradera salina de Bohai y conviene leerla igual, por cota. La pradera salina costera la domina Suaeda salsa; detrás de un muro de contención, tierra adentro, domina Imperata cylindrica; y las marismas de agua dulce con Phragmites, Scirpus y otros juncos casi fueron reemplazadas por arrozal y acuicultura. Hacia el mar hay fangos intermareales de hasta cinco kilómetros de ancho, que son la parada de la ruta migratoria. Lo que distingue a este sitio es la velocidad: los ríos Changjiang y Huai He arrastran miles de millones de toneladas de sedimento al año y la tierra avanza mar adentro a casi un kilómetro cuadrado por año, así que la sucesión primaria sobre terreno nuevo es un proceso corriente y no una excepción. La fuente agrega que los sedimentos del sistema deltaico crecen más de diez metros por año, lo que permite planificar sobre tierra que todavía no existe.',
    fauna: 'La costa de Yancheng recibe casi dos millones de aves en la migración de primavera y otoño y más de 200.000 pasan el invierno, con 381 especies registradas en la reserva. Acá hay hábitat de cría crítico para alrededor del 40 por ciento de la población mundial que le queda a la grulla de corona roja. Invernan el pelícano ceñudo, la espátula menor —en peligro— y la gaviota relicta, y los fangos intermareales sostienen según esta fuente la mayor colonia reproductora de gaviota de Saunders del mundo, afirmación que conviene contrastar con la de la pradera salina de Bohai, que dice ser uno de sólo cuatro sitios de cría. La espátula menor tiene el rango más restringido de las seis espátulas y su población pasó de unos 300 individuos a más de 2.000 en tres décadas. Del otro lado está el pez espátula chino, Psephurus gladius, que migraba entre criaderos del Yangtze y las aguas salobres de la costa: las represas de principios de los ochenta le cortaron el ciclo y no hay registro desde hace más de diez años. En la Reserva Natural de Dafeng Milu, con 27 kilómetros cuadrados de núcleo, vive una de las poblaciones reintroducidas de ciervo del padre David, extinto en vida silvestre: llegó un pequeño rebaño cautivo desde el Reino Unido en 1986 y en 2006 eran 950 cabezas. También hay ciervo acuático chino, que prefiere los carrizales altos.',
    suelos: 'El reparto es claro y uniforme: Fluvisoles salen primeros en los tres puntos, con 59 por ciento en el centro, 50 en Dafeng Milu y 46 en Yancheng. Un Fluvisol es sedimento fluvial reciente poco desarrollado, y encontrarlo tan dominante es la confirmación edafológica de lo que la fuente describe sin nombrarlo: esto es tierra que el río acaba de depositar. Lo acompañan Cambisoles, Alisoles y Gleysoles, todos entre 6 y 12, sin ningún Solonchak en el reparto, lo que contrasta con la pradera salina de Bohai, donde el Solonchak dominaba un punto con 38 por ciento. La diferencia tiene sentido físico: acá caen 1.046 a 1.094 milímetros sin ningún mes seco, y esa lluvia lava las sales que en Bohai, con 562 a 590 milímetros y seis meses secos, se acumulan. Son dos praderas salinas del mismo bioma y la sal se comporta al revés en cada una.',
    saberes: [],
    especies: [
      'Salicornia asiática (Suaeda salsa)',
      'Pasto cogón (Imperata cylindrica)',
      'Grulla de corona roja (Grus japonensis)',
      'Espátula menor (Platalea minor)',
      'Ciervo del padre David (Elaphurus davidianus)',
      'Ciervo acuático chino (Hydropotes inermis)',
      'Carrizo (Phragmites)',
    ],
    cultivos: ['arroz', 'trigo', 'soja', 'colza', 'batata'],
    aptitud: [
      { uso: 'pasturas', delta: 0, razon: 'Baja el +5 del bioma a cero, el mismo número que la pradera salina de Bohai, y por la misma estructura: la franja que mira al mar es Suaeda salsa sobre fango intermareal de hasta cinco kilómetros de ancho, forraje pobre sobre sustrato que la marea inunda, y los tres puntos están entre 0 y 2 metros sobre el mar. No baja a negativo porque detrás del muro de contención hay pastizal de Imperata sobre Fluvisol con más de 1.000 milímetros y ningún mes seco, que produce bien. Y hay una contra que no es física sino de competencia: la zona es de las más densamente pobladas de China, la fuente la llama tierra de peces y arroz, y la acuicultura de peces, camarones y almejas está bien establecida, así que el suelo plano y bajo ya tiene usos que pagan más que una pastura.' },
      { uso: 'huerta', delta: -15, razon: 'Afloja el −20 del bioma a −15, cinco puntos menos de castigo que la pradera salina de Bohai, y la diferencia está medida: acá caen 1.046 a 1.094 milímetros sin ningún mes seco y el suelo es Fluvisol dominante entre 46 y 59 por ciento, sin Solonchak en el reparto, mientras que en Bohai hay 562 a 590 milímetros, seis meses secos y Solonchak al 38. La lluvia lava la sal, y eso cambia el problema. El invierno también es más suave, con enero entre 2,4 y 2,9 grados de media, pero hiela: sobre datos diarios de 1991 a 2020, entre 7 y 52 noches por año bajan de cero según el punto, casi todas de diciembre a febrero, y el mínimo absoluto va de 9 a 14 grados bajo cero. Lo que aguanta la helada puede quedarse afuera; el resto pide cubierta o esperar a abril. Lo que impide acercarse a cero son la cota y el mar: entre 0 y 2 metros, con napa salina abajo y aumento del nivel del mar nombrado por la fuente como amenaza a anticipar, más los tifones de fin de verano y principios de otoño, que caen justo sobre la cosecha.' },
      { uso: 'reserva', delta: 20, razon: 'No sube el +20 del bioma, y es una decisión, no un olvido. El nivel de protección declarado es 10 sobre 10, el máximo de la escala, con un objetivo del 45 por ciento que también es el más alto, y el aparato existe: Reserva de la Biosfera de la UNESCO de Yancheng con 3.690 kilómetros cuadrados y un núcleo de 234, sitio Ramsar, más Dafeng Milu con 27 kilómetros cuadrados de núcleo. Subir el número serviría para señalar una brecha, y acá la brecha de figura legal no es el problema. Lo que sí hay que mirar es otra cosa, y por eso el delta se queda donde está en vez de bajar: el 40 por ciento de la grulla de corona roja que queda en el mundo cría acá, la mayor colonia de gaviota de Saunders según esta fuente está en estos fangos, y el pez espátula chino se perdió con represas puestas río arriba, fuera del alcance de cualquier reserva costera. La protección local es alta y no alcanza para lo que se decide en la cuenca.' },
      { uso: 'forestal', delta: -20, razon: 'El bioma no declara forestal y esta ficha lo pone en −20, cinco puntos más blando que el −25 de la pradera salina de Bohai. Las razones para no plantar son las mismas: el sistema no tiene árbol, la vegetación es Suaeda, Imperata, Phragmites y Scirpus, y el Fluvisol de los tres puntos está entre 0 y 2 metros sobre el mar sobre sedimento recién depositado, que no es sitio para raíz profunda. Lo que lo hace menos duro que en Bohai es el clima: 1.046 milímetros sin mes seco y con un invierno corto son condiciones donde un leñoso prospera si el sustrato lo deja, mientras que en Bohai no lo dejan ni el sustrato ni la lluvia. La lectura práctica es que lo plantable está tierra adentro del muro, en lo ya convertido, y que la franja intermareal no se planta: es el hábitat de dos millones de aves en paso y es, además, lo que amortigua los tifones.' },
    ],
    fuentes: [ONE_EARTH_748, UNESCO_YANCHENG, IUCN_PSEPHURUS, NASA_POWER, SRTM, WRB, SOILGRIDS, RESOLVE],
  },
  // MN RU CN KZ · Altai mongol, ruso y chino · confianza media
  altai_bosque_estepa_montano: {
    id: 'altai_bosque_estepa_montano',
    nombre: 'Bosque y estepa de montaña del Altái',
    emoji: '🏔️',
    color: '#4F6B57',
    resumen: 'Ocho parches de bosque y estepa alrededor de la alta montaña del Altái, en el punto donde se tocan Mongolia, Rusia, China y Kazajistán, con una diferencia de lluvia de uno a cuatro entre sus dos mitades. La fuente declara 142.770 kilómetros cuadrados y el polígono mide 143.733, un 0,67 por ciento más. El parche mayor, 82.692 kilómetros cuadrados y el 57,5 por ciento del total, está en el Altái mongol, y el segundo, 35.585 kilómetros cuadrados y el 24,8 por ciento, en el Altái ruso: la ecorregión pesa más del lado seco que del lado del bosque que le da nombre. La bioregión declarada es PA37, el objetivo de conservación es del 24 por ciento y el nivel de protección, 5 sobre 10. Dos cosas que el polígono enseña y la prosa no: los hoyos descuentan 11.156 kilómetros cuadrados, porque el parche ruso es un anillo alrededor de la pradera alpina del Altái -el centro geométrico de ese parche devuelve 749, que es bioma 10-, y la cabecera del río Khovd, que la fuente nombra como el extremo mongol del alerce, sí cae adentro: el lago Khoton devuelve 690.',
    vegetacion: 'Hacia el noroeste, que es la mitad húmeda, taiga siberiana dominada por picea con alerce y abeto, y abedul y álamo en los huecos de montaña. En los pisos medios, estepa de Festuca y Koeleria. En las orillas de ríos y arroyos, Caragana spinosa. También hay espino amarillo. Y hacia el sur, estepa-desierto frío con Stipa, Artemisia, cebolla y amaranto silvestres, casi sin árboles: eso es lo que ocupa la mayor parte de la superficie. El alerce y el cedro llegan hasta el noroeste de Mongolia, en la cabecera del Khovd. La fuente no publica binomio de ninguno de los árboles, así que acá se nombran como ella los nombra.',
    fauna: 'Corzo siberiano, ciervo rojo, argali e íbice siberiano entre los herbívoros; lobo, zorro rojo, zorro corsac, lince, glotón, tejón y varias comadrejas entre los carnívoros, más marmota y pika. El gato de Pallas es la especie insignia y está casi amenazado; el leopardo de las nieves, que también vive acá, está en peligro a escala global.',
    suelos: 'Criosoles con 26 por ciento de probabilidad en el punto interior del parche mongol, a 2.587 metros, o sea permafrost dentro del perfil a casi 48 grados de latitud: acá el hielo del suelo lo pone la altura y no el norte. En el parche ruso, a 1.626 metros, el reparto cambia entero -Cambisoles 23 por ciento y Luvisoles 21-, que son suelos de bosque con arcilla iluviada y nada de hielo. Esa diferencia de suelo acompaña a la de clima, que es el dato central de esta ficha: el punto mongol mide 189 milímetros al año, nueve meses con menos de 25, siete con la media bajo cero y 430 grados-día sobre base cinco, y el ruso mide 481 milímetros, cuatro meses secos, seis bajo cero y 861 grados-día. Es la misma ecorregión con cuatro veces más lluvia de un lado que del otro. La media anual que la fuente publica para los pisos forestados, unos -5 grados y menos de 500 milímetros, coincide con lo medido en el parche mongol -5,1 grados- y no describe al ruso, que está en -1,2. El mínimo medio de enero va de -39 a -42 grados en los tres puntos.',
    saberes: [],
    especies: [
      'Caragana espinosa (Caragana spinosa)',
      'Gato de Pallas (Otocolobus manul)',
      'Leopardo de las nieves (Panthera uncia)',
      'Picea, alerce y abeto siberianos, la taiga del noroeste',
      'Festuca y Koeleria, la estepa de los pisos medios',
      'Stipa y Artemisia, la estepa-desierto frío del sur',
      'Espino amarillo, de las orillas',
    ],
    cultivos: ['cebada', 'avena', 'papa', 'centeno', 'espino_amarillo', 'alfalfa'],
    aptitud: [
      { uso: 'forestal', delta: 0, razon: 'Da vuelta el +15 del bioma hasta cero, porque el bosque que el bioma supone está en una cuarta parte de esta ecorregión. El parche ruso, el 24,8 por ciento, mide 481 milímetros y 861 grados-día y ahí hay taiga de verdad; el parche mongol, que es el 57,5 por ciento, mide 189 milímetros y 430 grados-día, que no sostiene ningún turno de corta. A eso se suma que la fuente nombra la tala ilegal como problema vigente en algunas partes. Cero no quiere decir que no haya madera: quiere decir que la ecorregión no se puede tratar como un bosque cuando más de la mitad de su superficie es estepa fría.' },
      { uso: 'pasturas', delta: 5, razon: 'El bioma no declara pasturas y acá hay forraje natural real: estepa de Festuca y Koeleria en los pisos medios y de Stipa y Artemisia en el sur, que es la base de una economía de pastoreo viva en los cuatro países. Sube poco y no más porque la propia fuente nombra la degradación de pastura, el sobrepastoreo y la amenaza de desertificación después de las reformas de mercado en Mongolia y China, y porque los números marcan el techo: con 189 milímetros y nueve meses secos en la mitad grande, la carga que el pastizal aguanta la fija el año malo y no el bueno.' },
      { uso: 'huerta', delta: -25, razon: 'Baja el -12 del bioma a -25 por los dos límites juntos, que acá no se compensan: frío y agua. En el parche mongol hay siete meses con la media bajo cero y 430 grados-día sobre base cinco, que no alcanzan para un ciclo a campo abierto, y además nueve meses con menos de 25 milímetros. Donde sí hay ventana es en el parche ruso, con 861 grados-día y cuatro meses secos, y en los valles de río, que es donde históricamente se cultiva. La lectura práctica es por mitad y no por promedio.' },
      { uso: 'frutales', delta: -25, razon: 'Baja a -25 con una excepción que conviene nombrar porque es nativa: el espino amarillo crece acá en las orillas de ríos y arroyos, aguanta el invierno y se cultiva en los dos lados de la frontera. Fuera de eso, con el mínimo medio de enero entre -39 y -42 grados y una temporada de 430 a 861 grados-día, el frutal de hoja caduca corriente no endurece la madera a tiempo.' },
      { uso: 'reserva', delta: 25, razon: 'Sube a +25. La fuente pide proteger el 24 por ciento y califica lo protegido en 5 sobre 10, con dos especies de peso: el leopardo de las nieves, en peligro global, y el gato de Pallas, casi amenazado. Pero el motivo más propio de acá lo da el polígono: el parche ruso es un anillo cuyo centro es otra ecorregión -la pradera alpina del Altái, bioma 10, 11.156 kilómetros cuadrados de hoyos en total-, así que el bosque y la estepa que esta ficha describe son el cinturón de un gradiente altitudinal completo, y proteger el cinturón sin el núcleo deja afuera la mitad del sistema. La fuente también destaca un río libre y casi prístino, el Katun, que es la clase de activo que se pierde una sola vez.' },
    ],
    fuentes: [ONE_EARTH_690, NASA_POWER, GLO30, WRB, SOILGRIDS, RESOLVE],
  },

  // MN · Khangai, Mongolia central · confianza media
  khangai_coniferas: {
    id: 'khangai_coniferas',
    nombre: 'Coníferas de las montañas Khangai',
    emoji: '🌲',
    color: '#3F6049',
    resumen: 'Es una ecorregión chica: 2.892 kilómetros cuadrados medidos contra 2.900 declarados, un 0,28 por ciento de diferencia, en un solo parche y en un solo país. Es el retazo de bosque de alerce que queda en las laderas de umbría del Khangai, en el centro de Mongolia; el resto de esa cordillera son estepa y pradera, que son otras ecorregiones: un punto a veinte kilómetros al norte del parche devuelve 737, la estepa de bosque de Selenge-Orkhon, que es bioma 8. La bioregión declarada es PA44, el objetivo de conservación es del 44 por ciento y el nivel de protección es 10 sobre 10, el máximo de la escala. La fuente cuenta 26 especies de plantas endémicas de estas montañas.',
    vegetacion: 'Bosque de alerce siberiano -que es además la especie insignia- en las laderas húmedas que miran al norte, y nada de bosque en las que miran al sur, donde van pasto y Carex pediformis. Junto a los ríos, álamo temblón y olmo siberiano. El pasto de las laderas de solana y de los valles lo forman avenilla alpina, festuca de tundra y el centeno silvestre chino. En las zonas rocosas hay grosella negra, madreselva azul y berberís, y en el sotobosque del bosque, peonía anómala y azucena martagón junto a un grupo de herbáceas que la fuente sí publica con binomio: Aconitum septentrionale, Aquilegia sibirica, Cerastium pauciflorum, Doronicum turkestanicum, Hedysarum inundatum y Senecio nemorensis.',
    fauna: 'La marmota de Mongolia, en peligro, y el ciervo almizclero siberiano, vulnerable, más alce, wapití, jabalí, lobo gris, oso pardo, ardilla voladora siberiana, topillo de orejas grandes, comadreja altaica y gato de Pallas. Entre las aves, buitre negro, quebrantahuesos, lechuza de Tengmalm, perdiz daúrica, el halcón sacre -en peligro- y la tarabilla de garganta blanca, vulnerable.',
    suelos: 'Criosoles con 57 por ciento de probabilidad en el punto interior del único parche, a 2.463 metros: es la explicación física de por qué el bosque está sólo en las laderas de umbría. El hielo del suelo retiene el agua de deshielo en un lugar donde caen 282 milímetros al año, así que el alerce no crece en la ladera norte porque sea más húmeda de entrada, sino porque ahí el permafrost le guarda el agua. Esa misma dependencia es la fragilidad del sistema, y la fuente la mide por el otro lado: la temperatura de la temporada de crecimiento subió más de 1,5 grados desde 1985 y 1,73 grados en treinta años en los rodales de alerce, con mortandad en los bordes del bosque. El clima medido difiere del publicado en una dirección que conviene decir: la fuente declara -5,8 grados de media anual con mensuales de -31,2 a 14,8 y 224 milímetros, y la celda de reanálisis de medio grado da -3,0 grados, mensuales de -21,4 a 14,0 y 282 milímetros. El máximo mensual coincide casi exacto y el mínimo se queda diez grados corto: una celda de medio grado sobre un parche de 2.892 kilómetros cuadrados promedia valles y laderas de otra altura, y en el frío extremo eso se nota más que en el calor. Siete meses con la media bajo cero, nueve con menos de 25 milímetros y 682 grados-día sobre base cinco.',
    saberes: [],
    especies: [
      'Acónito del norte (Aconitum septentrionale)',
      'Aguileña siberiana (Aquilegia sibirica)',
      'Cerastio de pocas flores (Cerastium pauciflorum)',
      'Doronicum del Turkestán (Doronicum turkestanicum)',
      'Hedysarum de vega (Hedysarum inundatum)',
      'Hierba de Santiago de bosque (Senecio nemorensis)',
      'Carex de los pies (Carex pediformis)',
      'Marmota de Mongolia (Marmota sibirica)',
      'Alerce siberiano, el bosque de umbría',
    ],
    cultivos: ['cebada', 'papa', 'avena', 'espino_amarillo'],
    aptitud: [
      { uso: 'forestal', delta: -10, razon: 'Da vuelta el +15 del bioma a -10, y el motivo es de tamaño antes que de crecimiento: el recurso entero son 2.892 kilómetros cuadrados en un solo parche, sobre suelo con 57 por ciento de probabilidad de permafrost y con 682 grados-día sobre base cinco. La fuente describe tala industrial extendida en la segunda mitad del siglo XX y tala selectiva desordenada después de 1990, y pide frenarla como acción prioritaria. Sacar madera de acá no es un turno de corta: es gastar el último rodal, y con él el aislante que mantiene el hielo del suelo que le da el agua.' },
      { uso: 'pasturas', delta: 0, razon: 'Deja pasturas en cero, que es más bajo de lo que el lugar parece pedir. El pastoreo mixto -ovejas, cabras, vacunos, yaks y caballos- es la economía de estas montañas y el forraje está en las laderas de solana y en los valles, que ocupan la mayor parte del territorio alrededor. Lo que no da para subir es el adentro del polígono: esta ecorregión es justamente el bosque de umbría, y la fuente nombra la fragmentación por ganado y el aumento del número de cabras -el cachemir es la principal fuente de ingreso- entre las causas de que el bosque retroceda. El pastizal bueno es el vecino; esto es lo que el pastizal se está comiendo.' },
      { uso: 'huerta', delta: -30, razon: 'Baja el -12 del bioma a -30 por acumulación, no por un solo factor: siete meses con la media bajo cero, un mínimo medio de enero de -45,2 grados, nueve meses con menos de 25 milímetros y 682 grados-día sobre base cinco, a 2.463 metros. Es un sitio muy duro para cultivar a campo abierto, y lo que crece lo hace en la ventana corta de junio a agosto o bajo cubierta.' },
      { uso: 'reserva', delta: 15, razon: 'Sube poco, y la razón es que acá la figura legal ya está: el nivel de protección declarado es 10 sobre 10, el máximo de la escala, con un parque de conservación nacional, Tarvagatai Nuruu, creado en 2000. El +15 marca lo que la figura no resuelve. Primero, el tamaño: 2.892 kilómetros cuadrados de bosque de umbría con 26 plantas endémicas y una población en peligro de marmota de Mongolia no tienen margen para perder un rodal. Y segundo, lo que ninguna reserva frena: la temperatura de la temporada de crecimiento subió 1,73 grados en treinta años sobre un bosque que depende del permafrost para tener agua, y eso se decide afuera.' },
    ],
    fuentes: [ONE_EARTH_700, NASA_POWER, GLO30, WRB, SOILGRIDS, RESOLVE],
  },

  // RU MN · Sayán occidental y oriental · confianza media
  sayan_coniferas_montano: {
    id: 'sayan_coniferas_montano',
    nombre: 'Coníferas de montaña del Sayán',
    emoji: '🌲',
    color: '#2F5547',
    resumen: 'La ecorregión más grande del bosque templado de coníferas en el mundo, y está medido: 359.444 kilómetros cuadrados contra los 288.654 de las Rocosas del norte y los 248.844 del Gran Khingan, que son las dos que le siguen en el dataset. La fuente declara 358.210, un 0,34 por ciento menos, con el 98,1 por ciento en un solo parche a caballo de Rusia y Mongolia. La fuente la describe como los bosques de taiga oscura relicta más grandes del planeta y dice del Sayán oriental que es el hogar de la forma más antigua de pastoreo de renos. La bioregión declarada es PA36, el objetivo de conservación es del 51 por ciento y el nivel de protección, 4 sobre 10, con nueve áreas de protección estricta adentro. Los hoyos del polígono descuentan 37.355 kilómetros cuadrados, que es la alta montaña que el bosque rodea.',
    vegetacion: 'Por debajo de los 1.400 metros, taiga oscura de abeto, pino y picea siberianos, que es lo que la fuente llama relicto. Por encima, un piso más ralo de alerce siberiano y pino silvestre con rododendros en el sotobosque. Debajo de los árboles, bola de nieve, rosal silvestre espinoso, rosa pimpinela, caragana y grosella negra, y en el estrato herbáceo, muguete, ásaro, braquipodio, helecho macho, borraja siberiana, cardamine de hoja angosta, aspérula olorosa y polistico de Braun. Donde la taiga se taló o se quemó, lo que hay es bosque secundario de abedul y álamo temblón, o campo de pastoreo y pradera de heno. La fuente cuenta más de 300 especies de plantas endémicas en el conjunto Altái-Sayán.',
    fauna: 'Leopardo de las nieves, oso pardo, lobo gris, alce, wapití, ciervo almizclero siberiano, corzo siberiano, íbice siberiano, glotón y jabalí, más marta cibelina, comadreja siberiana, turón estepario y topo siberiano. La musaraña siberiana es endémica. Entre las aves, el cárabo lapón es la especie insignia, el águila pescadora de Pallas está en peligro, el águila imperial oriental y el buitre negro son vulnerables, y hay busardo mongol, lechuza de Tengmalm, mochuelo chico, una población aislada de pato havelda y la rara agujeta asiática. La perdiz nival del Altái es endémica de la región.',
    suelos: 'Cambisoles 38 por ciento y Podzoles 19 en el punto interior del parche grande, a 1.789 metros: acá el reparto de suelo sí se parece al que el bioma global describe, con horizonte orgánico y lixiviación ácida bajo conífera. En el parche del noroeste, a 1.913 metros, dominan los Criosoles con 26 por ciento. El clima medido confirma la prosa de la fuente en el punto más difícil de verificar: ella dice que en la vertiente noroeste del Sayán oriental la lluvia puede llegar a 1.200 milímetros, y el parche del noroeste mide 952 milímetros sin ningún mes seco, contra 482 en el parche grande y 631 en el del este. La amplitud térmica del parche grande es de 38,2 grados entre enero y julio, y su mínimo medio de enero, -47,2. Hay una comparación que vale la pena dejar escrita porque mide el método y no el lugar: las dos localidades cuyo clima la fuente publica, Sheregesh y Chadan, caen las dos adentro del polígono, y la celda de reanálisis reproduce su temperatura casi exacta -17,8 y 18,4 grados en julio contra los 18,4 declarados en las dos- pero la lluvia sólo en una: 317 milímetros medidos contra 301 declarados en Chadan, y 813 contra 509 en Sheregesh. En montaña, una celda de medio grado promedia laderas de otra altura, y eso se nota en la lluvia mucho antes que en la temperatura.',
    saberes: [],
    especies: [
      'Cárabo lapón (Strix nebulosa)',
      'Leopardo de las nieves (Panthera uncia)',
      'Águila pescadora de Pallas (Haliaeetus leucoryphus)',
      'Abeto, pino y picea siberianos, la taiga oscura de abajo',
      'Alerce siberiano y pino silvestre, el piso de arriba',
      'Rododendros, el sotobosque del piso alto',
      'Abedul y álamo temblón, el bosque secundario',
    ],
    cultivos: ['cebada', 'avena', 'papa', 'centeno', 'trebol_blanco', 'alforfon'],
    aptitud: [
      { uso: 'forestal', delta: 5, razon: 'Baja el +15 del bioma a +5, que sigue siendo positivo y aun así es una advertencia. Acá sí hay bosque de verdad y buena lluvia -482 a 952 milímetros según el parche-, pero tres cosas acotan el uso. La temporada da 805 grados-día sobre base cinco, así que el turno es largo. Lo que queda por cortar es justamente la taiga oscura relicta que la fuente llama la más grande del mundo, y su primera acción prioritaria es prevenir la tala del bosque primario. Y ya hay una demostración de qué pasa cuando se corta: donde se taló o se quemó, lo que creció es bosque secundario de abedul y álamo, no taiga.' },
      { uso: 'huerta', delta: -25, razon: 'Baja el -12 del bioma a -25, con un matiz de cota que importa. En el punto interior del parche grande, a 1.789 metros, hay siete meses con la media bajo cero, un mínimo medio de enero de -47,2 grados y 805 grados-día: ahí no hay ciclo a campo abierto. Pero las dos localidades que la fuente nombra están a 623 y 819 metros, adentro del mismo polígono, y miden 1.263 y 1.376 grados-día con cinco meses bajo cero, que es otra cosa. En una ecorregión de 359.444 kilómetros cuadrados con 800 metros de diferencia de cota entre el fondo de valle y la ladera, la ventana de huerta se decide por el valle, no por el promedio.' },
      { uso: 'frutales', delta: -25, razon: 'Baja a -25 por el invierno, que acá es durísimo: mínimo medio de enero de -45 a -47 grados en los tres parches y amplitud de 38,2 grados. Ningún frutal de hoja caduca corriente lo pasa en pie. Lo que el sistema sí da es fruta de arbusto -grosella negra en el sotobosque, rosal silvestre- y eso no es una plantación: es recolección.' },
      { uso: 'reserva', delta: 25, razon: 'Sube a +25. La fuente pide proteger el 51 por ciento y califica lo protegido en 4 sobre 10, sobre los bosques de taiga oscura relicta más grandes del mundo y más de 300 endémicas vegetales en el conjunto Altái-Sayán. Lo que inclina la decisión es que las amenazas que nombra son todas de trazo grueso y ya están en marcha: tala ilegal, incendios, plagas que el cambio climático probablemente agrava -la lagarta del pino arrasó áreas grandes del Sayán oriental en los años cincuenta y sesenta-, caza furtiva de íbice y wapití que vacía la presa del leopardo de las nieves, y un gasoducto proyectado para cruzar la ecorregión. El pedido concreto de la fuente es conectar las nueve áreas protegidas entre sí, que es otra manera de decir que hoy son islas.' },
    ],
    fuentes: [ONE_EARTH_707, NASA_POWER, GLO30, WRB, SOILGRIDS, RESOLVE],
  },

  // KG KZ CN · Tian Shan · confianza media
  tian_shan_coniferas_montano: {
    id: 'tian_shan_coniferas_montano',
    nombre: 'Coníferas de montaña del Tian Shan',
    emoji: '🏔️',
    color: '#45705C',
    resumen: 'Diecinueve parches de picea de Schrenk repartidos a lo largo de 2.500 kilómetros de cordillera entre Kirguistán, Kazajistán y Xinjiang, casi todos en laderas que miran al norte: 27.501 kilómetros cuadrados medidos contra 27.580 declarados, un 0,29 por ciento de diferencia, con el parche mayor en apenas el 32,6 por ciento del total. La bioregión declarada es PA31, el objetivo de conservación es del 15 por ciento y el nivel de protección, 7 sobre 10. Ese 7 merece una advertencia, y está medida: las dos áreas protegidas más grandes que la fuente le atribuye caen fuera del polígono de la ecorregión. El centro de la reserva nacional de Tomur devuelve 767, estepa y praderas de montaña del Tian Shan, que es bioma 10 -la propia fuente aclara que protege sobre todo roca y hielo-, y el de Aksu-Zhabagly devuelve 730, bosques abiertos de Gissaro-Alai, bioma 8. De esta última la fuente declara además 131 kilómetros cuadrados, cuando Protected Planet reporta 1.319: diez veces más, que parece un cero perdido.',
    vegetacion: 'La picea de Schrenk domina y forma rodales de una sola especie, homogéneos, sobre todo en las laderas de umbría; por debajo de los 1.500 metros ya no hay lluvia que sostenga bosque fuera de los corredores de ribera, y por encima de los 2.700 la temporada es demasiado corta y el permafrost se generaliza. Donde los aludes abren el dosel entran álamo temblón, serbal y el abedul del Tian Shan. Hay una subespecie endémica de abeto siberiano, semenovii, en la parte kirguisa, y alerce siberiano localmente en el este. El piso húmedo de abajo lleva rosal silvestre, madreselva y Cotoneaster; el de arriba, enebro, Caragana espinosa, sauce, Potentilla arbustiva y Spiraea. Bajo las coníferas, musgos y plantas de poca luz: Pyrola y la orquídea saprófita Corallorhiza. Y una cosa más, que no es de esta fuente sino de la genética del manzano: el manzano cultivado desciende de Malus sieversii de los bosques del Tian Shan, con un aporte posterior del manzano silvestre europeo tan grande que las variedades de hoy se parecen más a él que al ancestro, y el trabajo de 2017 ubica el linaje que domesticó en Kazajistán y deja afuera a la población de Xinjiang, que resultó un ecotipo antiguo aislado. El bosque de ladera sobre Almaty cae adentro de este polígono: el punto medido a 43,15 norte y 76,95 este devuelve 709, y veinte kilómetros al este ya devuelve 767.',
    fauna: 'El íbice siberiano es la especie insignia, y con él el argali de la subespecie endémica karelini. Entre los carnívoros, leopardo de las nieves, lobo gris y, en el extremo occidental, oso pardo del Himalaya. Entre las aves que crían acá, cigüeña negra, águila real, avutarda hubara y quebrantahuesos; la fuente aclara que hay poca investigación sobre su estado de conservación.',
    suelos: 'El reparto de suelo cambia de punta a punta de la cordillera y ninguno de los cuatro puntos se parece al que el bioma global supone. En el parche kirguís, a 3.269 metros, Cambisoles 29 por ciento; en el del Terskey, a 1.758, Kastanozems 23, que es suelo de estepa; en el del Bogda Shan, a 911 metros sobre el piedemonte de Turpan, Calcisoles y Cambisoles empatados en 16 con Solonetz en 11, o sea carbonato y sodio; y en el parche del Tomur, a 1.919 metros, Chernozems 32. El clima acompaña esa dispersión y es el dato más fuerte de la ficha: dentro de 27.501 kilómetros cuadrados hay desde 751 grados-día sobre base cinco y 0,7 grados de media anual en el parche kirguís hasta 2.964 grados-día y 10,6 grados en el del Bogda Shan, con 2.358 metros de diferencia de cota entre los dos puntos. La lluvia va de 189 a 333 milímetros y en el oeste cae cuando no se la espera: el máximo mensual del parche kirguís es abril y el mínimo, julio y agosto, con sólo el 42,8 por ciento del total entre mayo y octubre. Dos advertencias de método. El punto más adentro del parche kirguís está a 3.269 metros medidos con Copernicus GLO-30, o sea arriba del bosque: el polígono incluye la alta montaña y no sólo la cinta de picea. Y en el parche del Tomur la celda de reanálisis de medio grado se sitúa 1.284 metros más arriba que la cota real del punto, así que sus grados-día describen una cresta y no un rodal.',
    saberes: [],
    especies: [
      'Picea de Schrenk (Picea schrenkiana)',
      'Manzano silvestre del Tian Shan (Malus sieversii)',
      'Álamo temblón (Populus tremula)',
      'Leopardo de las nieves (Panthera uncia)',
      'Íbice siberiano, la especie insignia',
      'Abeto siberiano subespecie semenovii, endémico de la parte kirguisa',
      'Enebro, caragana espinosa y Spiraea, el matorral de arriba',
    ],
    cultivos: ['manzano', 'damasco', 'nogal', 'cebada', 'trigo', 'papa', 'alfalfa'],
    aptitud: [
      { uso: 'forestal', delta: -5, razon: 'Da vuelta el +15 del bioma a -5, y no por falta de árbol sino por lo que el árbol hace acá. El bosque son diecinueve parches de picea de Schrenk en laderas de umbría, con 189 a 333 milímetros de lluvia, entre un piso de abajo donde ya no alcanza el agua y uno de arriba donde la temporada es corta y hay permafrost: es una cinta angosta que fija la ladera y regula el deshielo del que vive todo lo que está río abajo. Un rodal monoespecífico con esa lluvia y esa pendiente no se repone en el plazo en que se corta. Lo que sí da madera y leña, y la fuente lo nombra, es lo que los aludes derriban.' },
      { uso: 'huerta', delta: -10, razon: 'Afloja el -12 del bioma a -10 porque acá el límite no es el frío. En el parche del Terskey hay 1.389 grados-día sobre base cinco y cuatro meses bajo cero, y en el del Bogda Shan 2.964 grados-día y tres: es temporada de sobra. Lo que falta es agua -189 a 333 milímetros, hasta once meses con menos de 25- y lo que complica es cuándo llega: en el oeste el máximo de lluvia es abril y el mínimo pleno verano, con el 42,8 por ciento del año entre mayo y octubre, así que la huerta de verano depende del agua de deshielo y no de la lluvia. Esa es también la razón por la que la cinta de bosque de arriba importa para la huerta de abajo.' },
      { uso: 'frutales', delta: 5, razon: 'Es positivo y tiene fundamento de origen: el manzano cultivado del mundo desciende de Malus sieversii de estos bosques, y los pisos bajos de la cordillera son el ambiente donde ese linaje se hizo. El clima acompaña en los parches bajos -de 1.389 a 2.964 grados-día, tres o cuatro meses bajo cero-, y acá el frutal de pepita y carozo no pelea contra el invierno como en el resto de las coníferas de Asia interior. Sube poco y no más por el agua: con 189 a 333 milímetros y el pico de lluvia en primavera, la fruta se sostiene con riego de deshielo, y esa es la variable que el cambio climático mueve primero.' },
      { uso: 'pasturas', delta: 0, razon: 'Queda en cero. El pastoreo estacional es el uso histórico de estas montañas y el forraje bueno está en los pisos de estepa y pradera que rodean al bosque -740 abajo y 767 arriba, que son otras ecorregiones-. Adentro del polígono lo que hay es el rodal, y la fuente nombra el sobrepastoreo en las altitudes altas y los cerramientos como las dos amenazas de manejo, con un indicador de campo que conviene conocer: la proporción de arbustos espinosos e incomibles en una pastura da un índice grueso de la presión de pastoreo que soportó.' },
      { uso: 'reserva', delta: 25, razon: 'Sube a +25 a pesar de que el nivel de protección declarado es 7 sobre 10, y justamente por eso: ese 7 no cubre este bosque. Medidas contra el polígono, las dos áreas protegidas más grandes que la fuente atribuye a la ecorregión caen afuera -Tomur devuelve 767 y Aksu-Zhabagly, 730-, y de la primera la propia fuente dice que protege sobre todo roca y hielo. El objetivo de conservación es bajo, 15 por ciento, sobre una ecorregión partida en diecinueve parches donde viven el leopardo de las nieves y un argali endémico, y donde está el pariente silvestre del manzano cultivado. Lo que la fuente pide es conservación transfronteriza y limitar los cerramientos para que la fauna pueda moverse entre parches, que es lo que hace falta cuando la unidad de conservación no cabe en ninguna reserva.' },
    ],
    fuentes: [ONE_EARTH_709, CORNILLE_MANZANO, DUAN_MANZANO, PROTECTED_PLANET_AKSU, NASA_POWER, GLO30, WRB, SOILGRIDS, RESOLVE],
  },

  // CN RU · Gran Khingan · confianza media
  da_hinggan_alerce: {
    id: 'da_hinggan_alerce',
    nombre: 'Coníferas del Gran Khingan',
    emoji: '🌲',
    color: '#4A6B57',
    resumen: 'El bosque de alerce del noreste de China, sobre la cordillera que en chino se llama Da Hinggan: 248.844 kilómetros cuadrados medidos contra 248.880 declarados, con el 99,2 por ciento en un solo parche que cruza el río Amur y sigue del lado ruso. Es la tercera más grande de las coníferas templadas del mundo, detrás del Sayán y de las Rocosas del norte. La fuente la describe como un bosque de más de 500 metros de altura, pero el 35,7 por ciento del polígono está por debajo de esa cota, el 55,8 entre 500 y 1.000 metros y sólo el 8,5 por encima. El nombre completo incluye los montes Dzhagdy, en Rusia, y ahí hay una salvedad medida: los dos puntos consultados sobre esa sierra devuelven otras ecorregiones, la taiga de Siberia oriental y la tundra de montaña de Transbaikalia. Del lado ruso, lo que cae adentro es la franja baja al norte del Amur, con Skovorodino y Magdagachi. La bioregión declarada es PA45, el objetivo de conservación es del 23 por ciento y el nivel de protección, 4 sobre 10.',
    vegetacion: 'El alerce de Dahuria es más de la mitad del bosque. En lo más alto y mejor drenado aparecen coníferas de hoja perenne. Donde el subsuelo sigue helado, la superficie pasa el verano empapada, ácida y con poco oxígeno, y en los bajos de la reserva de Hanma el alerce crece directamente en el pantano, entre humedales de esfagno. Después de un incendio lo que vuelve primero es abedul, álamo y roble, y por eso una parte del bosque de hoy es de esos tres.',
    fauna: 'La especie insignia es un anfibio, la salamandra siberiana, que cría en los humedales. Entre los mamíferos hay ciervo almizclero siberiano, marta cibelina, glotón, lince, alce del Amur, oso negro asiático, goral y corzo siberiano; el este de la ecorregión figura como hábitat posible del tigre siberiano, no como un lugar donde hoy viva. El grévol era abundante en todo el noreste de China y quedó muy reducido por la caza y la pérdida de bosque.',
    suelos: 'Acá el bosque crece sobre suelo helado, y el mapa lo muestra: Criosoles primeros con 31 por ciento de probabilidad en el punto más adentro del parche, a 1.086 metros, y con 44 en la reserva de Hanma, a 909. En el primero siguen los Podzoles con 22, que son los suelos ácidos que la fuente describe. Más abajo, en Mohe y en Genhe, el primer lugar es de los Cambisoles y aparecen Feozems, Kastanozems y Chernozems, que son suelos de pastizal frío. El invierno manda: siete meses con la media bajo cero y un mínimo medio de enero de -44 a -51 grados según el punto, contra los -50 que da la fuente. El calor del año suma entre 1.083 y 1.344 grados-día sobre base cinco. En la lluvia la medición no coincide con lo publicado: la fuente dice 350 milímetros al año y los cinco puntos de adentro dan entre 512 y 606. Más del 80 por ciento cae entre mayo y octubre, y de noviembre a marzo ningún mes llega a 25 milímetros.',
    saberes: [],
    especies: [
      'Salamandra siberiana (Salamandrella keyserlingii)',
      'Alerce de Dahuria, más de la mitad del bosque',
      'Abedul, álamo y roble, lo que vuelve después del fuego',
      'Esfagno, el musgo de los humedales de Hanma',
      'Grévol (Tetrastes bonasia)',
      'Ciervo almizclero siberiano (Moschus moschiferus)',
      'Marta cibelina (Martes zibellina)',
    ],
    cultivos: ['cebada', 'avena', 'papa', 'centeno'],
    aptitud: [
      { uso: 'forestal', delta: 0, razon: 'Baja el +15 del bioma a cero. Hay superficie y hay bosque, pero el turno es largo -entre 1.083 y 1.344 grados-día al año- y lo que lo sostiene es el suelo helado. Una revisión de 2021 sobre incendios y permafrost resume qué pasa después del fuego: el suelo se calienta, la capa que se descongela en verano se hace más profunda, la conífera cede lugar a bosque de hoja ancha, matorral o pastizal, y volver atrás lleva décadas o siglos, si vuelve. El antecedente está acá: el incendio de 1987, que empezó con fuegos de los propios leñadores, quemó el 25 por ciento del bosque de la ecorregión. Del lado chino, además, los bosques estatales del noreste y de Mongolia Interior están desde 1998 en el programa nacional que limita la tala. Donde se corte, el colchón de hojarasca y musgo se cuida tanto como el árbol.' },
      { uso: 'huerta', delta: -25, razon: 'Baja el -12 del bioma a -25. Son siete meses con la media bajo cero, un mínimo medio de enero de -44 a -51 grados y, según la fuente, apenas tres meses sin heladas. Con 1.083 a 1.344 grados-día entran una papa temprana o una cebada en los valles bajos, y poco más a campo abierto. Y hay un segundo límite: la capa orgánica es la que mantiene frío el suelo helado, así que sacarla para cultivar lo calienta.' },
      { uso: 'frutales', delta: -25, razon: 'Baja a -25 por un solo número: el mínimo medio de enero, de -44 a -51 grados, queda unos veinte grados por debajo de lo que aguanta un manzano, o más. Ningún frutal de hoja caduca corriente pasa ese invierno en pie.' },
      { uso: 'reserva', delta: 20, razon: 'Sube a +20. La fuente pide proteger el 23 por ciento y califica lo protegido en 4 sobre 10. Las dos piezas que nombra son la reserva de biosfera de Hanma y la reserva nacional de Huzhong, de 1.940 kilómetros cuadrados, y las dos caen adentro del polígono; lo que pide es conectarlas, frenar la caza y tener un plan de fuego. No sube más porque es una región de poca población donde la tierra rinde poco: la amenaza es puntual, no un frente que avance.' },
    ],
    fuentes: [ONE_EARTH_693, LI_PERMAFROST, FAO_TALA_1998, NASA_POWER, GLO30, WRB, SOILGRIDS, RESOLVE],
  },

  // AF PK · este de Afganistán y Baluchistán · confianza media
  afganistan_coniferas_montano: {
    id: 'afganistan_coniferas_montano',
    nombre: 'Coníferas de montaña del este afgano',
    emoji: '🏔️',
    color: '#75784E',
    resumen: 'Bosque seco de montaña en cinco manchones: 20.105 kilómetros cuadrados medidos contra 20.130 declarados. El nombre dice Afganistán y es cierto a medias: el 36,4 por ciento, en tres de los cinco parches, está en Baluchistán, del lado de Pakistán, y ahí está el enebral de Ziarat. El parche mayor, con el 53,8 por ciento, está en el este de Afganistán y tiene adentro la ciudad de Gardez; otro, con el 9,8, está entre Nuristán y Kunar. Por altura, el 18,4 por ciento queda por debajo de los 2.100 metros, el 37,0 entre 2.100 y 2.500, el 36,3 entre 2.500 y 3.300 y el 8,3 por encima. Dos lugares que se asocian con este bosque caen afuera, medidos: el Safed Koh, que la fuente nombra como área importante para las aves, devuelve la pradera alpina de los montes Sulaimán, y Parun, la capital de Nuristán, la del Hindu Kush. La bioregión declarada es PA30, el objetivo de conservación es del 12 por ciento y el nivel de protección, 4 sobre 10.',
    vegetacion: 'El árbol cambia con la altura y con la lluvia. Entre 2.100 y 2.500 metros, encina y pino chilgoza, el de los piñones; por encima de los 2.500, cedro deodara; donde llueve más de 800 milímetros, picea y abeto del Himalaya; y en lo más seco, enebro. El de Ziarat es un bosque abierto de enebro solo, con unos 176 árboles por hectárea, y es viejísimo: la fuente habla de ejemplares de más de 1.500 años, y un relevamiento publicado en 2012 contó entre 113 y 788 anillos en diez troncos de 26 a 69 centímetros de diámetro. Son quince años y medio por cada centímetro de radio, en promedio, y el grosor no alcanza para saber la edad.',
    fauna: 'La especie insignia es el lirón de Baluchistán, que no vive en ningún otro lugar, está vulnerable y no tiene ninguna población adentro de un área protegida. El buitre dorsiblanco y la avefría sociable están en peligro crítico, y hay también águila esteparia, halcón sacre y pigargo de Pallas. Entre los mamíferos, oso negro asiático, leopardo de las nieves y el ciervo almizclero de Cachemira, que se volvió a confirmar en Nuristán en 2014.',
    suelos: 'Calcisoles primeros en los dos parches grandes, con 26 y 27 por ciento de probabilidad, y detrás Regosoles, Cambisoles y Leptosoles: suelo con carbonato, joven o poco profundo, al revés del suelo ácido con colchón orgánico que supone el bioma. El relevamiento de Ziarat describe lo mismo en el terreno, calcáreo y básico. Sólo el parche del norte se acerca a lo otro, con Cambisoles en 38 y Podzoles en 10. La lluvia parte la ecorregión en dos: 439 milímetros al año en el parche mayor y 448 en el del norte, contra 186 en el de Baluchistán, donde sólo febrero y marzo pasan los 25 milímetros. El mismo relevamiento da 282 en Ziarat, casi todo nieve de invierno: la celda de medio grado promedia la montaña con el valle seco, así que el bosque recibe algo más de lo que dice esta medición. Los inviernos son fríos y cortos, con dos meses bajo cero como mucho y mínimos medios de enero de -15 a -19 grados, y el calor del año va de 2.381 a 3.483 grados-día sobre base cinco.',
    saberes: [],
    especies: [
      'Lirón de Baluchistán (Dryomys niethammeri)',
      'Enebro (Juniperus excelsa), el bosque de Ziarat',
      'Pino chilgoza y encina, entre 2.100 y 2.500 metros',
      'Cedro deodara, por encima de los 2.500 metros',
      'Picea y abeto del Himalaya, donde llueve más de 800 milímetros',
      'Ciervo almizclero de Cachemira (Moschus cupreus)',
      'Buitre dorsiblanco (Gyps bengalensis)',
    ],
    cultivos: ['trigo', 'cebada', 'alfalfa', 'papa', 'nogal', 'almendro', 'damasco', 'manzano', 'vid'],
    aptitud: [
      { uso: 'forestal', delta: -15, razon: 'Da vuelta el +15 del bioma a -15. En Ziarat el enebro tarda en promedio quince años y medio en engrosar un centímetro de radio, así que un tronco de 40 centímetros tiene alrededor de tres siglos: no hay turno de corta que cierre con eso. La tala ilegal es la primera amenaza que nombra la fuente, y en Nuristán la cobertura cayó más de la mitad. Lo que tiene mercado sin voltear el árbol es el piñón del pino chilgoza: la FAO calcula que un pino en pie da unos 44 dólares de piñones al año, y cuenta que en Pakistán, cuando subió el precio, hubo gente que dejó de cortarlos para cosecharlos.' },
      { uso: 'huerta', delta: -15, razon: 'Baja el -12 del bioma a -15, y el límite es el agua y no el frío: el calor sobra, con 2.381 a 3.483 grados-día, pero caen 439 milímetros al año en el parche mayor y 186 en Baluchistán, donde el verano es seco. Sin riego no hay huerta. Y el riego ya mostró su límite en Baluchistán: un informe de 1992 sobre mil karez, las galerías que traen el agua de la montaña, encontró 464 en buen estado, 266 que perdían caudal y 270 secos, sobre todo en el valle de Quetta, mientras los pozos entubados hacían crecer los huertos.' },
      { uso: 'frutales', delta: 0, razon: 'Queda en cero, y el cero es un empate. A favor está el clima: un invierno que da horas de frío sin matar la planta, con mínimos medios de enero de -15 a -19 grados, y un verano largo y seco. En contra, el agua: con 186 a 448 milímetros al año el frutal vive del riego, y en Baluchistán la expansión de los huertos con pozo entubado fue de la mano de los karez que se secaron. Antes de plantar hay que saber de dónde sale el agua y si se repone.' },
      { uso: 'pasturas', delta: -5, razon: 'Baja a -5. El pasto es escaso por la lluvia, y el sobrepastoreo es una de las amenazas que nombran tanto la fuente como el relevamiento de Ziarat. Con sequías que se repiten, la carga que aguanta un año bueno es demasiada en uno malo.' },
      { uso: 'reserva', delta: 25, razon: 'Sube a +25. La fuente pide proteger el 12 por ciento y califica lo protegido en 4 sobre 10. Del lado de Pakistán está la reserva de biosfera del enebral de Ziarat, de 1.119 kilómetros cuadrados, reconocida en 2013; del lado de Afganistán, el parque nacional de Nuristán se propuso en 1981 y recién se nombró en 2020, y en 2024 los propios funcionarios admitían que faltaba hasta el trabajo básico. El lirón, que es la especie insignia, no tiene ninguna población protegida. Y lo que hay en pie no se repone en la vida de nadie: son árboles de cientos de años.' },
    ],
    fuentes: [ONE_EARTH_694, SARANGZAI_ZIARAT, FAO_KAREZ, FAO_CHILGOZA, PAJHWOK_NURISTAN, NASA_POWER, GLO30, WRB, SOILGRIDS, RESOLVE],
  },

  // CN · montes Helan y llanura de Yinchuan · confianza media
  helan_coniferas_montano: {
    id: 'helan_coniferas_montano',
    nombre: 'Coníferas de montaña del Helan',
    emoji: '🏔️',
    color: '#8A7F5C',
    resumen: 'Se llama bosque y casi todo el polígono es otra cosa. La fuente ubica las coníferas sobre todo por encima de los 2.000 metros, y ese piso es el 4,4 por ciento: unos 1.080 kilómetros cuadrados de los 24.748 medidos. Lo demás es lo que rodea a la cordillera. El 29,8 por ciento está por debajo de los 1.200 metros y es sobre todo la llanura regada del río Amarillo, con Yinchuan y Shizuishan; el 60,8 está entre 1.200 y 1.700 y es pedemonte, con viñedos del lado este y estepa desértica del lado de Alxa. Un predio que caiga en esta ecorregión casi seguro está en una de esas dos partes y no en el bosque. La superficie coincide con los 24.740 declarados, en un solo parche. La bioregión declarada es PA42, el objetivo de conservación es del 24 por ciento y el nivel de protección, 9 sobre 10; la reserva que lo sostiene mide 1.570 kilómetros cuadrados, el 6,3 por ciento del polígono, y cubre la montaña.',
    vegetacion: 'De abajo hacia arriba: al pie, olmo siberiano, enebro rígido y Ammopiptanthus, un arbusto del desierto; entre 1.700 y 2.000 metros, la franja con más variedad de especies; y por encima, picea de Qinghai en la ladera de umbría, con abedul y álamo en la parte baja, mientras la de solana queda en pastizal. La fuente cuenta 788 plantas, 54 de ellas endémicas de la región. La tala de fines del siglo XX redujo mucho la picea, que hoy se está recuperando.',
    fauna: 'La pika plateada es endémica y está en peligro. El bharal, el carnero azul de estas montañas, suma unos 10.000 animales. En 2013 se registró un leopardo de las nieves, el primero en más de treinta años. Completan la lista el faisán de orejas azules y la avutarda.',
    suelos: 'Hay tres suelos distintos según dónde se esté. En la cumbre, Cambisoles con 22 por ciento de probabilidad, Luvisoles con 17 y Chernozems con 16. En la llanura, Fluvisoles con 24, que es el limo que fue dejando el río. En el pedemonte de los viñedos, Calcisoles con 30 y Gypsisoles con 9: carbonato y yeso. La lluvia es de desierto, 202 milímetros al año en Yinchuan y 169 del lado de Alxa, con ocho y nueve meses por debajo de 25 y nueve décimas partes entre mayo y octubre. La montaña recibe más, pero esta medición no lo puede decir: el punto interior está a 2.981 metros y la celda de medio grado promedia 1.445. El invierno son tres o cuatro meses bajo cero, con mínimos medios de enero de -23,7 a -24,8 grados, y el verano es largo: de 2.573 a 2.739 grados-día sobre base cinco. Falta agua, no calor.',
    saberes: [],
    especies: [
      'Pika plateada (Ochotona argentata)',
      'Picea de Qinghai, el bosque de la ladera de umbría',
      'Olmo siberiano (Ulmus pumila)',
      'Ammopiptanthus y enebro rígido, el matorral del pie',
      'Bharal (Pseudois nayaur)',
      'Leopardo de las nieves (Panthera uncia)',
      'Faisán de orejas azules (Crossoptilon auritum)',
    ],
    cultivos: ['vid', 'trigo', 'arroz', 'alfalfa', 'cebada', 'papa', 'espino_amarillo'],
    aptitud: [
      { uso: 'forestal', delta: -15, razon: 'Da vuelta el +15 del bioma a -15. El bosque es el 4,4 por ciento del polígono, está en una reserva y se está reponiendo de la tala de fines del siglo XX: es el último lugar donde conviene cortar. Y abajo no hay lluvia para un árbol. Con 169 a 202 milímetros al año, una plantación en el pedemonte o en la llanura vive del riego, y el agua del río ya tiene otros usos.' },
      { uso: 'huerta', delta: -5, razon: 'Afloja el -12 del bioma a -5, y vale sólo donde llega el agua del río Amarillo. La llanura se riega desde hace más de dos mil años, con más de 1.200 kilómetros de canales principales, y el calor alcanza: 2.739 grados-día. No llega a cero por la sal. En Pingluo, adentro del polígono, caen 180 milímetros al año y el aire podría evaporar 1.900; siglos de riego levantaron la napa, y el agua que sube por el suelo se evapora y deja la sal arriba. Ahí el drenaje importa tanto como el riego, y regar de más empeora el suelo.' },
      { uso: 'frutales', delta: 5, razon: 'Sube a +5 por la vid, que es el cultivo del pedemonte del este, y con una condición: hay que enterrarla cada invierno. El mínimo medio de enero es de -23,7 grados, y un ensayo con 124 variedades de Vitis vinifera encontró que el frío que mata a la mitad de las ramas en reposo va de -13 a -22 según la variedad. Por eso al pie del Helan las plantas se tapan con tierra en otoño y se destapan en primavera, una práctica que hizo crecer al vino del noroeste de China y que hoy se discute por lo que le hace al ambiente: en algunas zonas dejó un paisaje verde en verano y desierto en invierno. El otro límite lo pone la montaña: los viñedos avanzaron sobre la reserva y a varias fincas se les pidió que se mudaran.' },
      { uso: 'pasturas', delta: -10, razon: 'Baja a -10. Fuera del riego lo que hay es estepa desértica sobre suelo con carbonato y yeso, con 169 milímetros al año y nueve meses secos del lado de Alxa. Da para un pastoreo muy liviano y de temporada, y tarda en recuperarse si se pasa de carga. El forraje que rinde es el que se riega en la llanura, y compite con los cultivos por la misma agua.' },
      { uso: 'reserva', delta: 20, razon: 'Sube a +20 aunque el nivel declarado ya sea 9 sobre 10. La figura legal está y da resultado: la picea se recupera y volvió a verse un leopardo de las nieves. El número marca lo que la reserva no resuelve sola, porque es una isla de 1.570 kilómetros cuadrados entre el desierto y una llanura regada, y la presión concreta son los viñedos del borde. Para un predio del pedemonte, dejar sin tocar la franja que da a la montaña es lo que más aporta.' },
    ],
    fuentes: [ONE_EARTH_696, WANG_VID_FRIO, WAN_VID_ENTERRADA, YANG_HELAN, WANG_PINGLUO, CGTN_NINGXIA, NASA_POWER, GLO30, WRB, SOILGRIDS, RESOLVE],
  },

  // CN · Hengduan, entre Yunnan, Sichuan y el Tíbet · confianza media
  hengduan_coniferas_subalpino: {
    id: 'hengduan_coniferas_subalpino',
    nombre: 'Coníferas subalpinas del Hengduan',
    emoji: '🌲',
    color: '#2F5D50',
    resumen: 'Los bosques altos donde Yunnan y Sichuan se encuentran con el Tíbet, en un solo parche de 99.640 kilómetros cuadrados, el mismo número que declara la fuente. Acá el nombre describe bien el lugar: el 66,6 por ciento del polígono está entre 2.800 y 4.500 metros, que es el piso donde la fuente ubica las coníferas. El 18,2 por ciento queda por debajo, en los valles, y el 15,2 por encima, en pradera y roca. Shangri-La, Batang y Muli están adentro. De las tres áreas protegidas que nombra la fuente, Yulong y Pudacuo también; Baima no: los dos puntos consultados en esa reserva devuelven la ecorregión vecina, la de las gargantas del Nujiang y el Lancang. La bioregión declarada es PA53, el objetivo de conservación es del 31 por ciento y el nivel de protección, 5 sobre 10.',
    vegetacion: 'Abeto por encima de los 3.500 metros y picea por debajo, con abedul, serbal y arce, del que la fuente cuenta 45 especies. El alerce es el que entra primero donde el bosque se abrió. El tejo y la falsa tsuga china quedan en poca cantidad. La ladera de solana es de robles de altura, que llegan hasta los 4.600 metros, y hay más de 200 especies de rododendro. En los valles secos crece Opuntia, un cactus americano que no es de acá.',
    fauna: 'El mono de nariz chata de Yunnan vive todo el año por encima de los 4.000 metros y come líquenes, que crecen en los árboles. Con él viven el panda rojo, la pantera nebulosa, tres especies de ciervo almizclero y la grulla cuellinegra.',
    suelos: 'Luvisoles primeros en los dos puntos medidos, con 49 por ciento de probabilidad a 3.392 metros y 30 en Pudacuo, a 3.632, y Cambisoles detrás. Un Luvisol guarda bien el agua y los nutrientes, y se pierde fácil si queda desnudo en pendiente. La fuente agrega que la roca es caliza y que la cordillera sigue levantándose. Caen entre 716 y 786 milímetros al año en esos puntos, más del 80 por ciento entre mayo y octubre, con cuatro meses secos de noviembre a febrero. El calor lo decide la altura: 1.475 grados-día sobre base cinco en el primero, 1.107 en Pudacuo y 570 en el centro del polígono, donde la celda promedia 4.154 metros. En el mismo recorrido el mínimo medio de enero baja de -11,4 a -20,0 grados.',
    saberes: [],
    especies: [
      'Mono de nariz chata de Yunnan (Rhinopithecus bieti)',
      'Abeto, por encima de los 3.500 metros',
      'Picea y alerce, los pisos de abajo y los claros',
      'Roble de altura, la ladera de solana hasta los 4.600 metros',
      'Falsa tsuga china (Pseudotsuga chinensis)',
      'Panda rojo y pantera nebulosa',
      'Grulla cuellinegra (Grus nigricollis)',
    ],
    cultivos: ['cebada', 'papa', 'trigo', 'nogal'],
    aptitud: [
      { uso: 'forestal', delta: -5, razon: 'Baja el +15 del bioma a -5. El bosque está, y es el que el nombre promete, pero ya se cortó una vez: hubo tala comercial hasta 1998, cuando China prohibió cortar bosque natural en el alto Yangtsé, y lo que se replantó desde entonces es sobre todo picea, que no repone la mezcla que había. El tejo se redujo a la mitad desde los años noventa. Lo que da ingreso con el bosque en pie es el hongo, y la fuente destaca la matsutake, aunque avisa que juntarla también tiene su impacto. No es una garantía: un relevamiento en dos prefecturas de Yunnan y en el norte de Tailandia encontró que algunos hongos silvestres dan motivo para conservar el monte y otros llevan a prácticas que lo dañan.' },
      { uso: 'huerta', delta: -20, razon: 'Baja el -12 del bioma a -20. En el piso del bosque hay entre 1.107 y 1.475 grados-día, cuatro meses secos y pendiente en casi todos lados: alcanza para cebada y papa en los fondos planos, no para una huerta larga. El calor está en los valles, por debajo de los 2.800 metros, que son el 18,2 por ciento del polígono; ahí lo que falta es agua, y la fuente los describe secos.' },
      { uso: 'frutales', delta: -15, razon: 'Baja a -15 por la altura. En el piso del bosque el año junta entre 1.107 y 1.475 grados-día, alrededor de lo mínimo que pide un manzano, y sin margen para una helada tardía. Donde un frutal tiene lugar es en los valles por debajo de los 2.800 metros, que son menos de un quinto del polígono, y con riego.' },
      { uso: 'reserva', delta: 25, razon: 'Sube a +25. La fuente pide proteger el 31 por ciento y califica lo protegido en 5 sobre 10, en una cordillera con más de 200 rododendros, tres ciervos almizcleros y un primate que se alimenta de los líquenes del bosque. Y una de las tres áreas que le cuenta, Baima, está medida en la ecorregión de al lado: lo protegido acá es menos de lo que parece. En Yulong, además, la fuente objeta las obras que se hicieron para el turismo, con teleféricos y una cancha de golf.' },
    ],
    fuentes: [ONE_EARTH_697, FAO_TALA_1998, MCLELLAN_HONGOS, NASA_POWER, GLO30, WRB, SOILGRIDS, RESOLVE],
  },

  // JP · Hokkaido · confianza media
  hokkaido_coniferas_montano: {
    id: 'hokkaido_coniferas_montano',
    nombre: 'Coníferas de montaña de Hokkaido',
    emoji: '🌲',
    color: '#3B6B5E',
    resumen: 'Se llama montana, pero el 46,2 por ciento de la superficie está por debajo de los 300 metros y sólo el 5,9 pasa los 1.000. Además del macizo del Daisetsu, el polígono baja hasta el mar en el este de la isla y abarca la cuenca lechera de Kushiro, Nakashibetsu y Betsukai. Son 45.861 kilómetros cuadrados medidos contra 45.870 declarados, en siete parches: el mayor tiene el 91,7 por ciento, el segundo, con el 5,3, es el del lago Shikotsu, y entre los chicos están las islas Rishiri y Rebun. Es la tierra del pueblo ainu, y hasta fines del siglo XIX la isla era casi toda silvestre. La bioregión declarada es PA47 y el objetivo de conservación es del 77 por ciento, con un nivel de protección de apenas 3 sobre 10 aunque la fuente cuente más de un millón de hectáreas protegidas.',
    vegetacion: 'Bosque mezclado: abeto de Sajalín y picea de Ezo con roble mongol, arce y tilo japonés. Más arriba queda el abedul de Erman, y cerca de las cumbres -la más alta es el Asahidake, de 2.291 metros- el pino enano, que no pasa de matorral. En el humedal de Kushiro el árbol es el aliso japonés. Lagotis takedana, una hierba de altura, no crece en ningún otro lugar.',
    fauna: 'La especie insignia es la pika, un pariente chico de la liebre que vive entre las piedras. Hay oso pardo, y en los ríos y humedales viven el búho pescador de Blakiston y la grulla de corona roja, los dos en peligro. El ciervo sika de Yezo es el caso contrario: hay de más, y daña los cultivos y los árboles.',
    suelos: 'Acá se cumple lo que el bioma supone. Podzoles primeros en la montaña, con 39 por ciento de probabilidad en el Daisetsu y 37 en el parche de Shikotsu, y Cambisoles detrás: suelo ácido con horizonte orgánico. En el bajo de Kushiro mandan los Cambisoles con 24, y el 12 de Gleysoles avisa que hay agua estancada; en Furano, los Luvisoles con 24. Una salvedad: la fuente describe una isla volcánica y el mapa global apenas marca 6 por ciento de Andosoles en Shikotsu, así que sobre ceniza volcánica una calicata vale más que el mapa. Llueve parejo, de 1.039 a 1.266 milímetros al año según el punto y sin ningún mes por debajo de 25, cerca de los 1.120 que declara la fuente. El frío crece tierra adentro: cuatro meses bajo cero en la costa y seis en el Daisetsu, con mínimos medios de enero que van de -14 grados en Shiretoko a -26 en Furano y en el Daisetsu. El calor del año va de 1.184 grados-día sobre base cinco en la montaña a 1.790 en Shikotsu.',
    saberes: [],
    especies: [
      'Pika del norte (Ochotona hyperborea)',
      'Abeto de Sajalín y picea de Ezo, las coníferas del bosque mezclado',
      'Roble mongol, arce y tilo japonés',
      'Pino enano y abedul de Erman, el piso alto',
      'Lagotis takedana, endémica',
      'Búho pescador de Blakiston (Ketupa blakistoni)',
      'Grulla de corona roja (Grus japonensis)',
      'Oso pardo (Ursus arctos)',
    ],
    cultivos: ['raigras', 'trebol_blanco', 'papa', 'trigo', 'soja', 'remolacha_azucarera', 'cebolla', 'avena'],
    aptitud: [
      { uso: 'forestal', delta: 10, razon: 'Baja el +15 del bioma sólo a +10, porque acá el bioma acierta: podzol, más de 1.000 milímetros al año y ningún mes seco. Los cinco puntos que pierde no están en el suelo. El ciervo sika se come los árboles jóvenes, así que un claro sin cerco no se repone. Y el objetivo de conservación es del 77 por ciento con un nivel de protección de 3 sobre 10: la madera que salga de acá tiene que salir de bosque ya manejado, no del maduro.' },
      { uso: 'pasturas', delta: 15, razon: 'Sube a +15, y es el uso que la parte baja ya eligió: Kushiro y Nemuro son zona de lechería pastoril a gran escala, y en toda la isla la pastura es el 43,7 por ciento de la tierra agrícola, 498.700 hectáreas en 2022. Llueve parejo todo el año, así que el pasto no para por seca. El límite está medido en la cuenca del río Shibetsu, que es parte de ese llano: entran 54,6 kilos netos de nitrógeno por hectárea y por año, sobre todo en ración comprada y fertilizante, y una cantidad equivalente al 27 por ciento termina en el río. Lo que decide la carga ahí no es cuánto pasto hay sino cuánto estiércol puede recibir el suelo.' },
      { uso: 'huerta', delta: -5, razon: 'Afloja el -12 del bioma a -5. Hokkaido es la primera productora de Japón de trigo, soja, papa, remolacha azucarera y cebolla, así que el clima da, y un verano sin meses secos ahorra riego. Lo que cambia es la altura: entre 1.526 y 1.790 grados-día en los valles y los llanos, contra 1.184 en el Daisetsu. Sirve por debajo de los 300 metros, que son casi la mitad del polígono, y con drenaje donde el suelo es Gleysol. En la montaña vuelve a valer lo que dice el bioma: el horizonte orgánico que se saca tarda décadas en volver.' },
      { uso: 'frutales', delta: -10, razon: 'Baja a -10. Los frutales ocupan el 0,3 por ciento de la tierra agrícola de Hokkaido, 3.050 hectáreas, y el invierno lo explica: mínimos medios de enero de -14 a -26 grados y de cuatro a seis meses con la media bajo cero. Se puede en los lugares más templados y con variedades de frío, no como apuesta principal.' },
      { uso: 'reserva', delta: 25, razon: 'Sube a +25. La fuente pide proteger el 77 por ciento y califica lo que hay en 3 sobre 10, aunque los parques son varios y grandes: Daisetsuzan, Shikotsu-Toya, Akan, Shiretoko y Kushiro. La distancia entre las dos cosas es la advertencia: figurar adentro de un parque no quiere decir que el bosque esté sin tocar, y en las cumbres los senderos ya erosionan. El búho pescador y la grulla dependen del río y del humedal, así que lo que más rinde es cuidar la ribera, adentro o afuera del parque.' },
    ],
    fuentes: [ONE_EARTH_698, MAFF_HOKKAIDO, HOKKAIDO_DATABOOK, HAYAKAWA_SHIBETSU, NASA_POWER, GLO30, WRB, SOILGRIDS, RESOLVE],
  },

  // JP · norte de Honshu y sur de Hokkaido · confianza media
  honshu_coniferas_alpino: {
    id: 'honshu_coniferas_alpino',
    nombre: 'Coníferas alpinas de Honshu',
    emoji: '🏔️',
    color: '#4F7465',
    resumen: 'El nombre dice alpino y dice Honshu, y las dos cosas son a medias. Son 29 parches que suman 11.475 kilómetros cuadrados medidos contra 11.520 declarados, y sólo el 15,8 por ciento pasa los 1.500 metros; el 58,9 está por debajo de los 1.000. Seis de los 29 parches, el 15,7 por ciento de la superficie, no están en Honshu sino en la península de Oshima, en el sur de Hokkaido. Y lo más conocido de los Alpes Japoneses queda afuera: los puntos consultados en Kamikochi, el Norikura, el Shirouma, el Kita-dake y el Hakusan no caen en el polígono, aunque la fuente le atribuye los parques Chubusangaku y Hakusan. Adentro sí están la cumbre del Fuji, Kusatsu, el monte Hachimantai y el Hakkoda. La bioregión declarada es PA47, el objetivo de conservación es del 87 por ciento y el nivel de protección, 6 sobre 10, con la mitad de la superficie protegida.',
    vegetacion: 'El árbol insignia es el abeto de Maries. En invierno la nieve y el hielo lo cubren entero y forman los árboles de hielo, el juhyo que atrae turismo. Lo acompañan abedul de Erman y serbal, con un piso de bambú enano, la sasa, que cuando se cierra frena los renovales. En Zao, un macizo vecino que queda afuera del polígono, los insectos barrenadores mataron manchones enteros en un bosque de 528 hectáreas, y donde la sasa era más densa había menos abetos nuevos.',
    fauna: 'Oso negro asiático, macaco japonés y ciervo sika. El lagópodo japonés cría por encima de los 2.500 metros, y ese piso es el 0,4 por ciento del polígono: unos 48 kilómetros cuadrados.',
    suelos: 'Cambisoles primeros en cuatro de los cinco parches medidos, entre 31 y 35 por ciento de probabilidad, y Podzoles en el de Hachimantai, con 35. El Podzol aparece también en Kusatsu, con 27, y en la península de Oshima, con 31: suelo ácido de conífera, como supone el bioma. Llueve mucho y todo el año, de 1.276 milímetros en Oshima a 1.816 en Kusatsu, sin ningún mes por debajo de 25; la fuente da 1.511. Son tres o cuatro meses con la media bajo cero, con mínimos medios de enero de -12 a -19 grados, y entre 2.057 y 2.349 grados-día sobre base cinco. Una advertencia sobre la altura: la celda de medio grado promedia la montaña con el valle, y describe un lugar más bajo que el punto medido, o sea más cálido: unos 570 metros en Kusatsu y unos 1.330 en la ladera del Fuji.',
    saberes: [],
    especies: [
      'Abeto de Maries (Abies mariesii)',
      'Abedul de Erman y serbal, el resto del dosel',
      'Sasa, el bambú enano del sotobosque',
      'Lagópodo japonés (Lagopus muta japonica)',
      'Macaco japonés (Macaca fuscata)',
      'Oso negro asiático (Ursus thibetanus)',
    ],
    cultivos: ['papa', 'manzano', 'alforfon', 'soja', 'raigras', 'trebol_blanco'],
    aptitud: [
      { uso: 'forestal', delta: 5, razon: 'Baja el +15 del bioma a +5. Suelo y clima acompañan, con Podzoles y Cambisoles, más de 1.200 milímetros al año y ningún mes seco. Lo que frena es otra cosa: la mitad de la superficie ya está protegida, el bosque está partido en 29 parches, el mayor de apenas 1.656 kilómetros cuadrados, y el abeto de Maries no vuelve solo donde la sasa cierra el piso. La fuente propone agrosilvicultura en los bordes, que es donde la madera tiene lugar.' },
      { uso: 'huerta', delta: -5, razon: 'Afloja el -12 del bioma a -5 por un caso que cae adentro del polígono. Tsumagoi, en la ladera norte del volcán Asama, cultiva repollo entre 900 y 1.400 metros, lo cosecha de julio a octubre y es el municipio que más produce en Japón: huerta de verano fresco, con fincas de unas cuatro hectáreas. No se puede extender a todo. Buena parte del polígono es ladera, y con 1.276 a 1.816 milímetros al año un suelo labrado en pendiente se va con la lluvia: sirve en terreno suave y con el suelo cubierto.' },
      { uso: 'reserva', delta: 20, razon: 'Sube a +20. La fuente pide proteger el 87 por ciento y califica lo que hay en 6 sobre 10, con la mitad ya adentro de un área protegida. El problema que marca es el turismo, que pasó la capacidad de la montaña, y lo que propone son cierres temporarios de zonas. El piso de los 2.500 metros, donde cría el lagópodo, son unos 48 kilómetros cuadrados en total, y si el clima se calienta no tiene adónde subir.' },
    ],
    fuentes: [ONE_EARTH_699, CHIBA_ZAO, NISHINO_TSUMAGOI, NASA_POWER, GLO30, WRB, SOILGRIDS, RESOLVE],
  },

  // CN IN BT · garganta del Yarlung Tsangpo · confianza media
  himalaya_nororiental_coniferas: {
    id: 'himalaya_nororiental_coniferas',
    nombre: 'Coníferas subalpinas del Himalaya nororiental',
    emoji: '🏔️',
    color: '#355E4A',
    resumen: 'El bosque de la gran curva del Yarlung Tsangpo, donde el río corta el Himalaya, más un parche al este, en Zayu, y otro entre Tawang y Bután. Son 46.375 kilómetros cuadrados medidos contra 46.380 declarados, con el 81,6 por ciento en el parche mayor. El bosque es la mitad: la fuente lo ubica entre 2.500 y 4.200 metros, y ese piso es el 49,6 por ciento del polígono. El 42,9 está por encima, en pradera, roca y hielo, y el 7,5 por debajo. Nyingchi, Bomi y Medog están adentro; el pueblo de Tawang y el Namcha Barwa, no. Se parece en el nombre a los bosques subalpinos del Himalaya oriental, la ecorregión 309, que es otra y tiene ficha propia. La bioregión declarada es PA41, el objetivo de conservación es del 50 por ciento y el nivel de protección, 8 sobre 10.',
    vegetacion: 'Subiendo por la garganta: pino azul, tsuga del Himalaya, picea y por último abeto, con enebro hasta cerca de los 4.000 metros y abedul del Himalaya. Hay más de 60 especies de rododendro. La fuente destaca que la biomasa es muy alta.',
    fauna: 'La especie insignia es el takin de Bután, un bóvido de montaña. Con él viven el panda rojo y el goral rojo, y entre las aves, el faisán de orejas tibetano, el faisán de orejas blanco y el babax gigante.',
    suelos: 'En el punto más adentro del parche mayor, a 4.706 metros y por encima del bosque, el mapa de suelos no devuelve dato. En los valles sí: en Nyingchi, a 2.994 metros, Cambisoles con 18 por ciento de probabilidad, Fluvisoles con 15 y Luvisoles con 14; en Medog, a 1.073, Cambisoles con 27 y Luvisoles con 26; en el parche de Zayu, Luvisoles con 30. El clima hay que leerlo con una advertencia: la celda de medio grado describe la montaña y no el valle. Medog está a 1.073 metros y su celda promedia 3.290; Nyingchi está a 2.994 y la suya promedia 3.978. Lo medido en los tres parches grandes va de 504 a 810 milímetros al año, más del 70 por ciento entre mayo y octubre, con cuatro a seis meses secos, y de 158 a 606 grados-día sobre base cinco. En el fondo de un valle hace bastante más calor que eso, y la lluvia también puede ser otra.',
    saberes: [],
    especies: [
      'Takin de Bután (Budorcas whitei)',
      'Tsuga del Himalaya (Tsuga dumosa)',
      'Pino azul, picea y abeto, de abajo hacia arriba',
      'Enebro, hasta cerca de los 4.000 metros',
      'Abedul del Himalaya y rododendros',
      'Goral rojo (Naemorhedus baileyi)',
      'Faisán de orejas tibetano (Crossoptilon harmani)',
    ],
    cultivos: ['cebada', 'trigo', 'papa', 'nogal'],
    aptitud: [
      { uso: 'forestal', delta: -10, razon: 'Da vuelta el +15 del bioma a -10. La madera está, porque la biomasa es muy alta, y el problema es dónde: en las paredes de un cañón que se mueve. En 2000 el deslizamiento de Yigong, adentro de este polígono, dejó unos 300 millones de metros cúbicos en el fondo del valle, y la ruta de Bomi a Medog tiene derrumbes frecuentes cuando llueve. La tala está prohibida desde hace unos veinte años, y con razón: en esa pendiente el árbol es parte de lo que sujeta la ladera.' },
      { uso: 'huerta', delta: -15, razon: 'Baja el -12 del bioma a -15. A la altura del bosque el año junta entre 451 y 606 grados-día, que no alcanzan para casi nada. Lo cultivable está en los fondos de valle, como el de Nyingchi, a 2.994 metros, y en el 7,5 por ciento del polígono que queda por debajo de los 2.500. Ahí el calor alcanza y lo que manda es el riesgo: un terreno plano al pie de una quebrada suele ser el depósito del último derrumbe, así que conviene mirar la ladera de arriba antes que el suelo de abajo.' },
      { uso: 'reserva', delta: 25, razon: 'Sube a +25 con un nivel de protección que ya es 8 sobre 10, porque lo que amenaza no es lo que una reserva frena. La fuente nombra caminos, extracción de plantas medicinales y represas, con un potencial de hasta 50 gigavatios en el cañón. La reserva del Gran Cañón tiene 9.600 kilómetros cuadrados, que serían una quinta parte del polígono si estuviera toda adentro, contra un objetivo del 50 por ciento. Pemako, la parte baja, es además tierra sagrada.' },
    ],
    fuentes: [ONE_EARTH_702, GUO_YIGONG, MAO_BOMI, NASA_POWER, GLO30, WRB, SOILGRIDS, RESOLVE],
  },

  // CN MM · gargantas del Nujiang y el Lancang · confianza media
  nujiang_lancang_coniferas: {
    id: 'nujiang_lancang_coniferas',
    nombre: 'Coníferas de las gargantas del Nujiang y el Lancang',
    emoji: '🌲',
    color: '#41694B',
    resumen: 'Las dos gargantas que abren el Nujiang, que aguas abajo se llama Salween, y el Lancang, que se llama Mekong, al bajar del Tíbet hacia Yunnan. Son 82.993 kilómetros cuadrados medidos contra 82.990 declarados, con el 97,9 por ciento en un parche, y alcanza a Myanmar. El nombre habla de coníferas y el polígono va mucho más allá: el 44,0 por ciento está por encima de los 4.000 metros, buena parte en pradera, roca y hielo, y el 4,9 por debajo de los 2.000, donde la fuente describe un fondo de valle subtropical. Fugong, Gongshan, Deqin, Weixi y Lijiang están adentro, y también los dos puntos consultados en la reserva de Baima, que la fuente cuenta en la ecorregión vecina, la del Hengduan. La bioregión declarada es PA53, el objetivo de conservación es del 31 por ciento y el nivel de protección, 8 sobre 10.',
    vegetacion: 'Cambia con la altura y con el agua. En lo húmedo, entre 2.200 y 2.400 metros, domina Taiwania flousiana, una conífera de gran porte. En los valles secos, sobre caliza, crecen Keteleeria, falsa tsuga, tuya oriental, abeto chino y ciprés, cada uno buscando su ladera.',
    fauna: 'La especie insignia es el loris lento del norte, un primate nocturno. El mono de nariz chata de Myanmar está en peligro crítico: la fuente da unos 950 ejemplares, una estimación de 2011. También viven acá el hoolock oriental, que es un gibón, el panda rojo y el monal de Sclater, un faisán de altura.',
    suelos: 'En el punto interior del parche grande, a 3.835 metros, Cambisoles con 27 por ciento de probabilidad, Luvisoles con 26 y Podzoles con 19. En el valle de Fugong, a 1.258, Luvisoles con 35 y algo de Acrisoles, que son suelos de clima cálido y húmedo; en la sierra de Gaoligong, Luvisoles con 41. El clima cambia más que el suelo, porque el polígono recorre siete grados y medio de latitud. En el sur, en Gaoligong, 1.033 milímetros al año, 15,1 grados de media y 3.697 grados-día sobre base cinco; en Deqin, 654, 3,8 y 744; en el norte, de 506 a 598 milímetros y la media del año bajo cero. Y la celda de medio grado no ve el fondo del valle: Fugong está a 1.258 metros y la suya promedia 2.687, así que abajo hace más calor que lo medido. Los meses secos son tres o cuatro, en invierno, y cinco en el norte.',
    saberes: [],
    especies: [
      'Loris lento del norte (Nycticebus bengalensis)',
      'Mono de nariz chata de Myanmar (Rhinopithecus strykeri)',
      'Taiwania flousiana, lo húmedo entre 2.200 y 2.400 metros',
      'Ciprés (Cupressus duclouxiana)',
      'Keteleeria, falsa tsuga y abeto chino, los valles secos de caliza',
      'Hoolock oriental (Hoolock leuconedys)',
      'Monal de Sclater (Lophophorus sclateri)',
    ],
    cultivos: ['cebada', 'papa', 'trigo', 'arroz', 'nogal'],
    aptitud: [
      { uso: 'forestal', delta: -5, razon: 'Baja el +15 del bioma a -5. La tala está prohibida desde los años noventa, y la ladera pide quedarse cubierta: un estudio de 2026 pone a esta región de ríos paralelos entre las zonas de China con más aluviones de barro y piedra, con Deqin, Gongshan y Weixi, que están adentro del polígono, entre las de mayor susceptibilidad, y encuentra que la actividad humana y el relieve son lo que más pesa. Una plantación acá se elige primero por lo que sujeta y después por la madera.' },
      { uso: 'huerta', delta: -10, razon: 'Afloja el -12 del bioma a -10, por los valles. En Fugong hay 2.050 grados-día aun con una celda que mide más arriba, y la fuente cuenta que la agricultura intensiva avanza sobre las tierras bajas. El problema es la pendiente, y ya tuvo una respuesta drástica: en el valle del Dulong, desde 2002, toda la tierra de roza y casi toda la de cultivo fijo se pasó a bosque a cambio de grano. Antes se sembraban al menos doce cultivos y en 2009 sólo los mantenía una minoría de las familias. Terraza y suelo cubierto son la manera de no tener que elegir entre la ladera y la comida.' },
      { uso: 'reserva', delta: 25, razon: 'Sube a +25. El nivel declarado es 8 sobre 10 con un objetivo del 31 por ciento, y hay áreas grandes: la de Gaoligongshan tiene 4.055 kilómetros cuadrados a lo largo de una sierra de más de 300 kilómetros y muy angosta. Esa forma es el motivo del número, porque una franja así se corta con un camino o un desmonte. Adentro vive el mono de nariz chata de Myanmar, del que se estimaban unos 950 en 2011, y sigue abierta la discusión sobre represar el Nujiang.' },
    ],
    fuentes: [ONE_EARTH_704, ZHOU_ALUVIONES, SHEN_DULONG, NASA_POWER, GLO30, WRB, SOILGRIDS, RESOLVE],
  },

  // CN · Gannan, montes Qilian y Xinglong · confianza media
  qilian_coniferas: {
    id: 'qilian_coniferas',
    nombre: 'Coníferas de los montes Qilian',
    emoji: '🌲',
    color: '#5B7257',
    resumen: 'El nombre es de los montes Qilian y la mayor parte del polígono está en otro lado. De los ocho parches, el más grande, con el 53,7 por ciento, está en Gannan, en el sur de Gansu, y el tercero, con el 13,5, más al oeste, entre Maqin y Tongde, en Qinghai. En los montes Qilian y su borde hay cinco parches que suman el 28,2, y el 4,6 que queda está en los montes Xinglong, al sur de Lanzhou. En total son 16.668 kilómetros cuadrados medidos contra 16.690 declarados. Importa porque la protección que se declara, 10 sobre 10 y el máximo de la escala, se apoya en la reserva nacional de Qilianshan: tiene 26.530 kilómetros cuadrados, más que la ecorregión entera, y su centro devuelve otra, la de las praderas subalpinas de los montes Qilian. La fuente no nombra Gannan ni Maqin. La bioregión declarada es PA40 y el objetivo de conservación, del 39 por ciento.',
    vegetacion: 'Picea de Qinghai entre 2.450 y 3.200 metros y enebro de Przewalski entre 2.700 y 3.300. La mayor variedad de plantas está alrededor de los 2.700. Más arriba sigue la pradera, y por encima de los 4.200 los glaciares, que retroceden. Medido, el 44,6 por ciento del polígono está por encima de los 3.300 metros, o sea más arriba que los dos árboles.',
    fauna: 'La especie insignia es el gato montés chino. Hay leopardo de las nieves, lince, lobo, oso pardo, bharal, ciervo de labios blancos y almizclero alpino. Un dato útil para quien tiene animales: más de la mitad del ganado que se pierde por depredadores lo mata el lince, y menos del 10 por ciento, el leopardo.',
    suelos: 'En Gannan y en Maqin, Leptosoles primeros, con 31 y 27 por ciento de probabilidad: suelo de poca profundidad sobre la piedra. En los parches de los montes Qilian aparecen Chernozems, con 17 y 18, que es tierra negra de pastizal, y en el borde de Luqu y Zhuoni, Luvisoles con 28. La lluvia también separa a los dos grupos: de 475 a 607 milímetros al año en Gannan y Maqin contra 268 a 474 en los Qilian. En todos hay entre cinco y siete meses secos, y nueve décimas partes del agua caen entre mayo y octubre. El calor es poco: 386 grados-día sobre base cinco en Maqin, 602 en Gannan y 1.000 en Huzhu, con cinco a siete meses de media bajo cero y mínimos medios de enero de -24 a -32 grados. Sólo en Xinglong, que es más bajo, se llega a 1.885.',
    saberes: [],
    especies: [
      'Gato montés chino (Felis bieti)',
      'Picea de Qinghai (Picea crassifolia)',
      'Enebro de Przewalski, hasta los 3.300 metros',
      'Leopardo de las nieves (Panthera uncia)',
      'Lince (Lynx lynx)',
      'Ciervo de labios blancos (Cervus albirostris)',
      'Bharal (Pseudois nayaur)',
    ],
    cultivos: ['cebada', 'avena', 'papa', 'colza', 'espino_amarillo'],
    aptitud: [
      { uso: 'forestal', delta: -15, razon: 'Da vuelta el +15 del bioma a -15, y el motivo es el agua. En Pailugou, una cuenca de los montes Qilian que queda apenas afuera del polígono, midieron quince años de balance: la picea cubre el 38,5 por ciento del terreno y casi no aporta al arroyo. Con 407 milímetros al año dio el 3,5 por ciento del agua de la cuenca; con 374 no dio nada, y además consumió el equivalente al 5,9 por ciento. Los autores avisan que plantar más bosque puede bajar el agua que llega río abajo. En Gannan llueve más y el margen es otro, pero ahí lo que falta es calor: con 602 grados-día el turno es larguísimo.' },
      { uso: 'pasturas', delta: 5, razon: 'Sube a +5, que es poco para una región de pastores, y a propósito. En la prefectura de Gannan el pastizal es la mitad de la superficie y el bosque una cuarta parte, y el pastizal bajó entre 2000 y 2018. Un trabajo sobre toda la meseta explica por qué se degrada: lo que el pasto da y lo que el ganado necesita no coinciden en el año, así que se termina teniendo más animales durante más tiempo. Lo que proponen los autores es integrar cultivo y ganadería. Antes que más cabezas, forraje guardado para el invierno.' },
      { uso: 'huerta', delta: -25, razon: 'Baja el -12 del bioma a -25. Fuera de Xinglong, el año junta entre 194 y 1.000 grados-día, con cinco meses o más de media bajo cero. A campo abierto da para cebada, avena o papa en los bajos, y justo; el resto necesita cubierta.' },
      { uso: 'frutales', delta: -25, razon: 'Baja a -25. Con mínimos medios de enero de -24 a -32 grados y como mucho 1.000 grados-día, un frutal corriente no madura ni pasa el invierno. La excepción es el espino amarillo, que aguanta ese frío, da fruto y sujeta la ladera. En Xinglong, que es más bajo y más cálido, el límite afloja.' },
      { uso: 'reserva', delta: 20, razon: 'Sube a +20 aunque el nivel de protección sea 10 sobre 10, porque ese 10 no llega a todo el polígono. La reserva que lo sostiene está en los montes Qilian, donde desde 2011 se limita el pastoreo y se reforestan tierras marginales, y dos tercios de la superficie, los de Gannan y Maqin, están a cientos de kilómetros de ahí. Antes de dar por hecho que un predio está en zona protegida hay que mirarlo en el mapa.' },
    ],
    fuentes: [ONE_EARTH_705, HE_PAILUGOU, LIU_GANNAN, ZHAO_MESETA, NASA_POWER, GLO30, WRB, SOILGRIDS, RESOLVE],
  },

  // CN · oeste de Sichuan · confianza media
  qionglai_minshan_coniferas: {
    id: 'qionglai_minshan_coniferas',
    nombre: 'Coníferas del Qionglai y el Minshan',
    emoji: '🌲',
    color: '#3A6247',
    resumen: 'La cordillera del panda gigante, en el borde oeste de la cuenca de Sichuan: 80.388 kilómetros cuadrados medidos contra 80.390 declarados, con el 98,1 por ciento en un parche que baja desde el Minshan hasta Daliang. Al medirla aparecen dos cosas. La primera es que las tres reservas que la fuente nombra, Jiuzhaigou, Huanglong y Wanglang, caen afuera: las tres devuelven los matorrales y praderas del sudeste del Tíbet. Adentro están Wolong, Baoxing y el Emei. La segunda es la altura: la fuente ubica las coníferas entre 2.500 y 4.000 metros, que es el 41,7 por ciento del polígono, y el 46,7 está más abajo, en valles y laderas bajas. La bioregión declarada es PA53, el objetivo de conservación es del 29 por ciento y el nivel de protección, 9 sobre 10.',
    vegetacion: 'De abajo hacia arriba, pino, después picea, y por encima de los 3.000 metros abeto o alerce. La tsuga abunda en algunos lugares por debajo de los 3.000, y el enebro ocupa los suelos calcáreos altos y bien drenados. El alerce coloniza las laderas alteradas. Debajo de los árboles va el bambú, y de eso vive el panda: la fuente cuenta más de 40 especies en su dieta.',
    fauna: 'El panda gigante es la especie insignia: el censo de 2014 contó más de 1.800, un 17 por ciento más que el anterior, y en 2016 pasó de en peligro a vulnerable. Comparten el bosque el mono dorado de Moupin, con unos 10.000 animales, y el takin de Sichuan.',
    suelos: 'Luvisoles primeros en tres de los cuatro puntos, con 39 por ciento de probabilidad en Daliang, 42 en Wolong y 37 en el parche chico del norte; en el valle seco de Wenchuan, Cambisoles con 37. En Daliang hay además 13 por ciento de Alisoles, que son suelos ácidos de clima húmedo. El clima cambia de sur a norte: en Daliang, 1.052 milímetros al año, 10,4 grados de media y 2.318 grados-día sobre base cinco; en Wolong, 959, 5,2 y 1.057; en el parche del norte, 645, 3,4 y 805. Los meses secos son cuatro o cinco, todos de invierno. La celda de medio grado mide más arriba que el valle: Wenchuan está a 1.323 metros y la suya promedia 2.348. Y es zona sísmica: en mayo de 2008 un terremoto de magnitud 8,0, con epicentro en el bajo río Min, devastó la ecorregión.',
    saberes: [],
    especies: [
      'Panda gigante (Ailuropoda melanoleuca)',
      'Mono dorado de Moupin (Rhinopithecus roxellana)',
      'Takin de Sichuan (Budorcas tibetanus)',
      'Pino, picea y abeto, de abajo hacia arriba',
      'Tsuga, por debajo de los 3.000 metros',
      'Bambú, el sotobosque del que vive el panda',
    ],
    cultivos: ['papa', 'cebada', 'trigo', 'nogal', 'castano'],
    aptitud: [
      { uso: 'forestal', delta: -5, razon: 'Baja el +15 del bioma a -5. La tala del bosque natural está prohibida desde 1998 y el panda necesita bosque con bambú abajo, así que la madera no sale de ahí. Donde sí hay lugar es en las laderas que se dejaron de cultivar: el programa que las retira de la agricultura las pasa a bosque manejado, a plantación de bambú o a huerto. En esa pendiente, y con terremotos como el de 2008, la primera función del árbol es sujetar.' },
      { uso: 'huerta', delta: -10, razon: 'Afloja el -12 del bioma a -10 por Daliang y los valles, donde hay calor: 2.318 grados-día a 1.834 metros. En Zhaojue y Meigu, que están adentro del polígono, los campos estudiados pasan los 2.050 metros y el cultivo propio es el trigo sarraceno tartárico, que el pueblo yi siembra hace por lo menos mil años. Un relevamiento contó trece variedades locales que las familias guardan e intercambian con vecinos y parientes. Es semilla hecha a esa altura, y conviene preguntar por ella antes de traer otra. El límite es la pendiente: sin terraza ni cobertura, una ladera con 1.052 milímetros al año pierde el suelo.' },
      { uso: 'reserva', delta: 25, razon: 'Sube a +25 con un nivel que ya es 9 sobre 10. Las tres reservas que la fuente nombra como el triángulo del Minshan están, medidas, en la ecorregión de al lado, así que ese 9 no describe bien lo que pasa adentro de ésta. El panda mejora, y sigue siendo vulnerable. Para un predio lo que más aporta es el paso: dejar bosque con bambú entre dos laderas que ya lo tienen.' },
    ],
    fuentes: [ONE_EARTH_706, FAO_TALA_1998, SONG_SARRACENO, NASA_POWER, GLO30, WRB, SOILGRIDS, RESOLVE],
  },
};

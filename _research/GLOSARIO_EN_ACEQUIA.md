# Glosario inglés de acequia

Las palabras que se van a usar para traducir la app al inglés. Escrito el 31/12/2026,
**antes** de traducir: es la fase 2 de `PLAN_INGLES_ACEQUIA.md`. Cada término se usa
siempre igual, así que corregirlo acá, ahora, cuesta un renglón.

**Todavía no lo leyó nadie del oficio que hable inglés.** Lo más dudoso está junto al
final, en «Para el lector del oficio».

## Las reglas

- **Ortografía estadounidense** (*meters, organize, color, fiber*) y unidades métricas.
  Lo decidió Jonatan el 01/01/2027; hasta ese día era británica, como la landing
  `acequia.app/en`, que todavía lo es. El mismo día decidió las diez
  palabras que allá son otras: cambiaron todas menos *paddock*. El detalle y lo que queda
  sin decidir (*lucerne, maize, autumn…*) están en `TERMINOS_EN_EEUU.md`.
- **Los términos de la landing mandan**, salvo los decididos el 01/01/2027: la landing
  todavía dice *dam* y *catchment*, y está en otro repositorio. Van marcados con (L).
- Segunda persona, frases cortas, sin tono corporativo. Botones en imperativo.
- «acequia» en minúscula y sin artículo cuando habla de la app. La acequia de riego es
  *earth channel*: nunca «acequia», que en inglés se leería como la marca.
- No se traducen los binomios, las citas, los nombres de las fuentes ni los planes
  (Semilla, Personal, Profesional, Estudio). Los rumbos sí: O es W, SO es SW.
- «Predio» es *site* (L), y *land* cuando se habla de la tierra. No *property*, que arrastra
  la idea de propiedad legal, ni *farm*: muchos no lo son.

## Las que engañan

Existen o parecen obvias, y dicen otra cosa. En la fase 3 van a una prueba como
`palabrasPt.test.ts`.

| castellano | no va | porque | va |
|---|---|---|---|
| represa | dam, reservoir | en Estados Unidos *dam* es sólo el muro, y *reservoir* suena a embalse público | **pond**, la obra entera |
| muro (de la represa) | dam, dam wall | se confunde con la obra | **embankment**; «the wall» si ya se nombró |
| vaso | glass, vessel | es un recipiente | **pond basin**; «the basin» si ya se nombró |
| dique de colas | tailings pond | es otra obra, minera | **tailings dam**: la única que sigue siendo *dam* |
| cuenca | catchment | allá suena a captación de techo | **watershed**; la superficie en hectáreas, **drainage area** |
| talud | batter; slope, a secas | *batter* no se usa allá; *slope* es la pendiente del terreno | **side slope**, siempre entero |
| préstamo | loan; borrow pit | en Australia Meridional *borrow pit* es el pozo donde queda el agua | **borrow area** |
| tajamar | tank | *tank* en Australia Occidental es esto mismo; en el resto, un depósito | **excavated pond** |
| tanque | pond | | **tank** |
| monte | mount, mountain | es vegetación | **woodland**; monte frutal, **orchard** |
| equivalente vaca (EV) | animal unit, AU, livestock unit | ver abajo: es otra unidad | **cow equivalent (EV)** |
| franco-arenoso | loam sandy | el orden se da vuelta | **sandy loam** |
| areno-francoso | sandy loam | es otra clase | **loamy sand** |
| turno de riego | irrigation shift, turn | son los días entre un riego y otro | **irrigation interval** |
| lámina (de riego) | sheet, lamina | son milímetros de agua | **irrigation depth**; neta, *net*; bruta, *gross* |
| cota (altura) | cote, quota | | **elevation** |
| cota (del plano) | elevation | es la medida dibujada | **dimension** |
| plano | plane; map | *map* es el del mapa | **plan** (L) |
| plan (el que se paga) | | en inglés choca con el anterior | **plan**; si puede confundir, *subscription plan* |
| manga | sleeve | es de los corrales | **cattle race** (*chute* en Estados Unidos) |
| raigrás | rye | *rye* es centeno | **ryegrass** |
| algarrobo criollo | carob | *carob* es el europeo | **algarrobo blanco** |
| avellano chileno | hazel | es otra familia | **Chilean hazel** |
| tormenta de diseño | project storm | | **design storm** |
| proyecto (de obra) | project flow, etc. | caudal de proyecto es *design flow* | **design** |
| proyecto (guardado) | design | | **project** (L) |
| eventual, actual, asistir | eventual, actual, assist | falsos amigos de siempre | *possible, current, attend* |

### Por qué el equivalente vaca no es «animal unit»

La unidad de la app son **18,54 Mcal de energía metabolizable por día**: una vaca de 400 kg
criando un ternero hasta el destete (Cocimano, Lange y Menvielle, 1975). La *animal unit* de la terminología
internacional (Allen y otros, 2011, §4.5.1.1) es un bovino maduro **seco**, de **500 kg**, a
mantenimiento, con **8,8 kg de materia seca por día**. Una se define en energía y la otra en
kilos de pasto. Escribir «AU» al lado de nuestro número lo haría comparable con tablas
que hablan de otra cosa, sin que nada avise. La sigla queda **EV**, explicada en la
primera aparición de cada pantalla e informe:

> EV (cow equivalent, from the Argentine *equivalente vaca*): 18.54 Mcal of metabolizable
> energy per day.

## El predio y el terreno

| castellano | inglés |
|---|---|
| predio / terreno | site (L) / land (L) |
| mojón | marker (L) |
| lindero | boundary; boundary side (cada lado) |
| replanteo | stake-out (L); stake out (el verbo) |
| progresiva | stationing |
| estación (de la planilla) | station |
| mira / lectura de mira | leveling staff / staff reading |
| nivel óptico / nivel de manguera | optical level / water level |
| cota de gabinete | desktop elevation |
| mensura | cadastral survey |
| relevamiento | survey |
| rumbo / azimut | bearing / azimuth |
| rumbo cuadrantal | quadrant bearing |
| relieve | terrain (L) |
| modelo de elevación (MDE) | elevation model (DEM) (L) |
| pendiente | slope (L) |
| desnivel | elevation difference |
| ladera | hillside (L) |
| loma | rise; ridge (en Keyline y para caminos) |
| cresta, filo | ridge (L); ridge line |
| vaguada | valley line |
| vertiente (del relieve) | drainage line |
| divisoria, parteaguas | drainage divide (L) |
| silla de montar | saddle |
| curva de nivel | contour line (L) |
| curva maestra / normal | index contour / intermediate contour |
| cárcava / barranca | gully / bank |
| orientación | orientation (L); aspect (la de una ladera) |
| exposición norte / sur | north-facing / south-facing |
| retiro | setback |
| servidumbre | easement |
| tranquera / portón | gate |
| UTM «Zona», «Este», «Norte» | zone, easting, northing |

## Agua

| castellano | inglés |
|---|---|
| cuenca | watershed |
| cuenca de aporte | contributing watershed |
| superficie de la cuenca, hectáreas de aporte | drainage area |
| escorrentía, escurrimiento | runoff (L) |
| coeficiente de escorrentía | runoff coefficient |
| Curva Número (CN) | curve number (CN) |
| grupo hidrológico | hydrologic soil group |
| tiempo de concentración | time of concentration |
| caudal | flow rate; peak flow (el de pico) |
| crecida | flood |
| ráfaga de diseño (de lluvia) | design burst |
| ráfaga, racha máxima (de viento) | gust, maximum gust |
| racha seca | dry spell (L) |
| período de retorno | return period |
| cauce | channel; watercourse (el natural) |
| arroyo | stream |
| naciente | spring |
| vertiente (la que da agua) | hillside spring |
| napa | water table (el nivel); groundwater (el agua) |
| pozo / perforación | well / borehole |
| espejo de agua | water surface; water body (L) en el dibujo |
| pelo de agua | water level |
| cosecha de agua | water harvesting (L) |
| techo (que junta agua) | roof |
| techo (tope de un número) | upper limit |
| cisterna | cistern |
| aguada | watering point (L) |
| bebedero | trough (L) |
| molino (el que saca agua) | windpump |
| molino (el que muele) | mill |
| canilla | tap |
| caño / cañería | pipe / pipework |
| pérdida de carga | head loss |
| carga / presión | head / pressure |
| altura dinámica total | total dynamic head (TDH) |
| ventosa | air valve |
| cloacas | sewer; wastewater (los efluentes) |
| anegamiento, encharcarse | waterlogging; ponding |
| zona inundable | flood zone |
| balance hídrico | water balance (L) |
| déficit / excedente | deficit / surplus |
| ETP / ETR / ETc | PET / AET / ETc |

Las siglas cambian: ETP es *PET* y ETR es *AET*. Van también adentro de los rótulos
(«P/ETP» es «P/PET»).

## Riego

| castellano | inglés |
|---|---|
| riego | irrigation (L) |
| goteo / subsuperficial | drip / subsurface drip |
| cinta de goteo | drip tape |
| manguera exudante | soaker hose |
| microaspersión / aspersión | micro-sprinkler / sprinkler |
| nebulización | misting |
| pivote central / cañón viajero | center pivot / traveling gun |
| surco / manto | furrow / border strip |
| emisores | emitters |
| canal revestido / acequia de tierra | lined channel / earth channel |
| eficiencia de conducción | conveyance efficiency |
| capacidad de campo | field capacity |
| punto de marchitez | wilting point |
| agua útil | available water (L) |
| agua fácilmente utilizable | readily available water |
| fracción de agotamiento | depletion fraction |
| zona radicular | root zone |
| ascenso capilar | capillary rise |
| percolación profunda | deep percolation |

## La represa

| castellano | inglés |
|---|---|
| represa / represa de ladera | pond / hillside pond |
| muro | embankment; wall (si ya se nombró) |
| terraplén | embankment (como obra de tierra); fill (el volumen) |
| corona, coronamiento | crest |
| ancho de corona | crest width |
| cresta del vertedero | spillway sill |
| estribo | abutment |
| talud | side slope |
| talud de aguas arriba / abajo | upstream / downstream side slope |
| estaca de talud | slope stake |
| pie del talud | toe |
| revancha | freeboard |
| vertedero | spillway |
| derrame, vertido | spill; spill level (la cota) |
| zanja de anclaje | cut-off trench |
| núcleo / espaldones | core / shoulders |
| destape | topsoil stripping |
| filtración / infiltración | seepage (por el muro) / infiltration (en el suelo) |
| asentamiento | settlement |
| sobrealto | settlement allowance |
| volumen muerto | dead storage |
| embalse (lo que guarda) | storage |
| corte y relleno | cut and fill |
| topadora / rodillo | bulldozer / roller |
| escollera | riprap |
| evaporación del espejo | evaporation from the water surface |

Los textos que citan el AH-590 del USDA dejan sus términos en inglés (*top width*, *dam*,
*borrow*) **entre comillas**, y no se «corrigen» con este glosario: son la cita.

## Otras obras

| castellano | inglés |
|---|---|
| zanja / zanja de infiltración | ditch (L) / infiltration trench |
| swale | swale (L) |
| camellón ancho con surco a pendiente | graded broadbed and furrow |
| camellón (del swale) | berm |
| camellón (del cultivo) | broadbed |
| desagüe de parcela | field drain |
| cauce empastado | grassed waterway |
| cortina rompevientos | windbreak (L) |
| cortafuego | firebreak (L) |
| faja (despejada) | strip |
| alcantarilla | culvert |
| camino / sendero | road (L) / track |
| movimiento de suelo | earthworks (L) |
| alambrado | fence |
| varilla de alambrado / esquinero | fence dropper / corner assembly |
| electrificador | energizer |
| puesta a tierra / varilla de tierra | grounding / ground rod |
| alero | eave |
| tapial / adobe / quincha | rammed earth / adobe / wattle and daub |
| fardo de paja | straw bale |
| techo de quincho | thatch |
| quincho / fogón (la construcción) | barbecue shelter / fire pit |
| galpón | shed |
| SUM | community hall |
| mano de obra / jornada | labor / working day |

## Keyline

Son los términos de Yeomans y no se cambian: **Keyline**, **keypoint**, **primary valley**,
**primary ridge**, **main ridge**, **Scale of Permanence**.

| castellano | inglés |
|---|---|
| línea clave | keyline |
| línea guía / directriz | guide line (L) |
| lomo | ridge |
| parear, pareo | parallel cultivation; run parallel |
| deriva | drift |
| laboreo en contorno | contour cultivation |
| maniobra (en la punta) | headland; turning strip |

## Suelo

| castellano | inglés |
|---|---|
| arcilla / limo / arena / grava | clay / silt / sand / gravel |
| arenoso | sand |
| arenoso-franco | loamy sand |
| franco-arenoso | sandy loam |
| franco | loam |
| franco-limoso / limoso | silt loam / silt |
| franco-arcillo-arenoso | sandy clay loam |
| franco-arcilloso | clay loam |
| franco-arcillo-limoso | silty clay loam |
| arcillo-arenoso | sandy clay |
| arcillo-limoso | silty clay |
| arcilloso | clay |
| calicata | test pit (L) |
| carbono orgánico | organic carbon |
| densidad aparente | bulk density |
| CIC | CEC |
| suelo expansivo | expansive soil |
| vertisol / turba | Vertisol / peat |
| material parental | parent material |
| roca madre | bedrock (L) |
| meteorización | weathering |
| arenisca / limolita / lutita | sandstone / siltstone / shale |
| yeso / ceniza / toba | gypsum / ash / tuff |
| tosca (del camino) | compacted caliche |
| suelo cubierto / desnudo / ralo | covered / bare / sparse |
| hojarasca / rastrojo | leaf litter / crop residue |
| labranza / siembra directa | tillage / no-till |
| barbecho | fallow |
| encalado | liming |
| piso de arado | plow pan |

## Pasto y ganado

| castellano | inglés |
|---|---|
| pastizal | grassland; native grassland (el natural) |
| pastura | pasture (sown pasture, la sembrada) |
| verdeo anual | annual forage crop |
| forraje / materia seca (MS) | forage / dry matter (DM) |
| receptividad | carrying capacity |
| carga (animal) | stocking rate (L) |
| carga instantánea | stocking density |
| sobrepastoreo | overgrazing |
| potrero, parcela | paddock (L) |
| pastoreo rotativo | rotational grazing |
| ocupación | period of occupation |
| descanso | rest period |
| remanente | residue; residual height (en cm) |
| rebrote | regrowth |
| uso admisible | allowable use |
| hacienda | livestock (L) |
| rodeo | herd; flock (ovinos) |
| cabeza | head (invariable) |
| vaca con cría / seca | cow with calf at foot / dry cow |
| vaquillona | heifer |
| novillito / novillo | young steer / steer |
| toro / ternero | bull / calf |
| borrego / capón / carnero | hogget / wether / ram |
| potrillo | foal |
| destete | weaning |
| corral / sala de ordeñe | yard / milking parlor |

*Rotational stocking* es el término que recomienda la terminología de 2011; queda *grazing*
porque es el que se busca y se entiende, y no cambia ningún cálculo.

## Plantas y manejo

| castellano | inglés |
|---|---|
| bosque / sabana / matorral | forest / savanna / shrubland |
| cobertura del suelo | land cover (L) |
| dosel | canopy |
| bosque de alimento | food forest |
| frutales | fruit trees |
| de pepita / de carozo | pome fruit / stone fruit |
| cerco vivo / abono verde | hedge / green manure |
| secano | rainfed |
| helada / bolsón de helada | frost (L) / frost pocket |
| horas de frío | chill hours |
| grados-día | growing degree days (GDD) |
| calefacción / refrigeración, base | heating / cooling degree days |
| cosecha / siembra | harvest / sowing |
| lote, paño (de cultivo) | field; plot (el del ensayo) |
| lote (de animales) | group |
| cantero | bed |
| huerta | vegetable garden |
| vivero / invernadero | nursery / greenhouse |

### Los cultivos

El nombre inglés se buscó por binomio en GBIF, no se tradujo. Van sólo los que no son
evidentes; en el selector, el de Estados Unidos va entre paréntesis.

| en la app | binomio | inglés |
|---|---|---|
| maíz | *Zea mays* | maize (corn) |
| alfalfa | *Medicago sativa* | lucerne (alfalfa) |
| maní | *Arachis hypogaea* | peanut (groundnut) |
| soja | *Glycine max* | soybean |
| caupí | *Vigna unguiculata* | cowpea |
| guandul | *Cajanus cajan* | pigeon pea |
| lablab | *Lablab purpureus* | lablab (hyacinth bean) |
| poroto bambara | *Vigna subterranea* | Bambara groundnut |
| poroto trepador | *Phaseolus vulgaris* | climbing bean |
| canavalia | *Canavalia ensiformis* | jack bean |
| crotalaria | *Crotalaria juncea* | sunn hemp |
| tarwi / chocho | *Lupinus mutabilis* | Andean lupin (tarwi) |
| veza | *Vicia sativa* | common vetch |
| trébol de Alejandría | *Trifolium alexandrinum* | berseem clover |
| pasto elefante | *Cenchrus purpureus* | elephant grass (Napier grass) |
| pasto llorón | *Eragrostis curvula* | weeping lovegrass |
| pasto ovillo | *Dactylis glomerata* | cocksfoot (orchardgrass) |
| raigrás perenne | *Lolium perenne* | perennial ryegrass |
| centeno | *Secale cereale* | rye |
| colza | *Brassica napus* | oilseed rape (rapeseed) |
| lino | *Linum usitatissimum* | flax (linseed) |
| alforfón | *Fagopyrum esculentum* | buckwheat |
| mijo perla | *Pennisetum glaucum* | pearl millet |
| amaranto / kiwicha | *Amaranthus cruentus* | grain amaranth |
| yuca / mandioca | *Manihot esculenta* | cassava |
| batata / camote | *Ipomoea batatas* | sweet potato |
| ñame | *Dioscorea alata* | water yam |
| oca | *Oxalis tuberosa* | oca |
| ulluco | *Ullucus tuberosus* | ulluco |
| zapallo de guía | *Cucurbita moschata* | trailing squash |
| plátano / banano | *Musa × paradisiaca* | plantain / banana |
| guaba / pacay | *Inga edulis* | ice-cream bean |
| madre de cacao | *Gliricidia sepium* | gliricidia (quickstick) |
| nogal cafetero / laurel | *Cordia alliodora* | Spanish elm (laurel) |
| pupunha / chontaduro | *Bactris gasipaes* | peach palm (*sin confirmar*: GBIF no trae nombre inglés) |
| castaña de Brasil | *Bertholletia excelsa* | Brazil nut |
| lulo / naranjilla | *Solanum quitoense* | naranjilla (lulo) |
| mora de Castilla | *Rubus glaucus* | Andean blackberry |
| uchuva / aguaymanto | *Physalis peruviana* | Cape gooseberry |
| tomate de árbol | *Solanum betaceum* | tamarillo (tree tomato) |
| umbú | *Spondias tuberosa* | umbu |
| nopal | *Opuntia ficus-indica* | prickly pear |
| naranjo | *Citrus sinensis* | sweet orange (GBIF lo cruza con la amarga: *sour orange* no va) |
| castaño | *Castanea sativa* | sweet chestnut |
| nogal | *Juglans regia* | walnut |
| alcornoque / encina | *Quercus suber* / *Q. ilex* | cork oak / holm oak |
| sauce mimbre | *Salix viminalis* | osier |
| aliso | *Alnus glutinosa* | common alder |
| espino amarillo | *Hippophae rhamnoides* | sea buckthorn |
| arroz salvaje / manoomin | *Zizania palustris* | northern wild rice (manoomin) |
| algarrobo europeo | *Ceratonia siliqua* | carob |
| algarrobo criollo | *Prosopis alba* | algarrobo blanco |
| mezquite | *Prosopis laevigata* | smooth mesquite |
| mistol / chañar / tamarugo | | iguales |

## Clima

| castellano | inglés |
|---|---|
| lluvia / precipitación | rainfall (L) / precipitation |
| tormenta T10 | 10-year storm |
| amplitud térmica | temperature range |
| humedad relativa | relative humidity |
| viento predominante | prevailing wind |
| hiperárido / árido / semiárido | hyper-arid / arid / semi-arid |
| seco subhúmedo / húmedo | dry sub-humid / humid |
| desierto cálido / frío | hot desert / cold desert |
| selva tropical lluviosa / monzónico | tropical rainforest / tropical monsoon |
| oceánico templado / subpolar | temperate oceanic / subpolar oceanic |
| arco solar | sun path (L) |
| amanecer / mediodía solar | sunrise / solar noon |
| cuenca visual | viewshed (L) |

## La app

| castellano | inglés |
|---|---|
| capa / pestaña / carpeta | layer / tab / folder |
| guardar / eliminar / quitar | save / delete / remove |
| compartir / subir / bajar | share / upload / download |
| deshacer / rehacer | undo / redo |
| ingresar / crear cuenta | sign in (L) / create account (L) |
| suscripción / cobro | subscription / charge (L) |
| dar de baja | cancel |
| arrepentimiento | withdrawal (L) |
| asiento | seat |
| presupuesto | budget (L) |
| período de recupero | payback period |
| costo / ingreso | cost / income |
| bitácora de campo | field log |
| bitácora de diseño | design log |
| pronóstico | forecast |
| prediagnóstico | preliminary diagnosis |
| zonificación | zoning (L) |
| aptitud | suitability (L) |
| emplazamiento | siting |
| rótulo / leyenda | title block (L) / legend (L) |
| lámina (exportada) | sheet |
| grilla / celda / píxel | grid / cell / pixel |
| entrega (de papel) | works schedule (L) |
| matrícula | license number (L) |
| profesional matriculado | licensed professional (L) |
| pueblos originarios | Indigenous peoples |
| saberes | local knowledge |
| castellano (el idioma) | Spanish |
| s/d | n/a |
| m s.n.m. | m a.s.l. |

## Para el lector del oficio

Son las decisiones con más de una respuesta buena. Con que opine sobre éstas, alcanza:

1. **pond / embankment.** Es lo de Estados Unidos. En Australia, Nueva Zelanda y Sudáfrica la
   obra entera es *dam*.
2. **side slope** para el talud, siempre entero: *slope* solo ya es la pendiente del terreno y
   en la planilla aparecen los dos juntos.
3. **stationing** para la progresiva, con *station* para cada punto.
4. **excavated pond** para el tajamar y **hillside spring** para la vertiente que da agua: la app
   distingue *naciente* de *vertiente* y el inglés no tiene un par igual.
5. **cow equivalent (EV)**: si se entiende con la aclaración de una línea.
6. **berm** para el camellón del swale: también se dice *bank* o *mound*.
7. **compacted caliche** para la tosca de los caminos: *gravel* se entiende más, pero es otro
   material.

## Fuentes

Consultadas el 31/12/2026.

- **Pastoreo.** Allen y otros, «An international terminology for grazing lands and grazing
  animals», *Grass and Forage Science* 66 (2011), 2–28:
  <https://www.crops.org/files/membership/divisions/c06/international-grazing-terminology.pdf>.
  Define *paddock*, *pasture*, *carrying capacity*, *residue*, *stubble*, *period of occupation*,
  *rest period* y *animal unit*. No define *regrowth* como término.
- **Represas.** Departamento de Ambiente y Agua de Australia Meridional, guía de manejo de
  represas (2025):
  <https://cdn.environment.sa.gov.au/environment/docs/Dam-management/Dam-management-guide_2025-11-06.pdf>.
  Define *dam wall or embankment*, *crest*, *batter*, *toe*, *cutoff trench*, *spillway*,
  *freeboard* y *borrow pit*, este último como el pozo donde queda el agua.
- **Agua del suelo.** FAO, *Irrigation and Drainage Paper 56*, cap. 8:
  <https://www.fao.org/4/X0490e/x0490e0e.htm>.
- **Camellón.** ICRISAT, *graded broadbeds and furrows*, con descarga a *grassed waterways*:
  <https://oar.icrisat.org/4045/1/cp_52.pdf>. Visto sólo en el resumen del buscador.
- **Keyline.** Los nombres de Yeomans, por <https://en.wikipedia.org/wiki/Keyline_design>,
  que es fuente secundaria: falta contrastarlos con el libro.
- **Especies.** Nombres comunes en inglés de GBIF (<https://api.gbif.org/v1/species>), que
  junta los de GRIN y otras listas.
- **La landing.** `contenido/en.ts` del repositorio `acequia-landing`.

Lo que no figura acá —topografía, textura, clima, riego por tipo y el vocabulario de la app—
es uso corriente del oficio y **no tiene una fuente consultada una por una**.

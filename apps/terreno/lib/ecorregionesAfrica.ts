/**
 * ECO_ID de RESOLVE del África tropical y austral: el reino más grande en cero.
 *
 * El reino afrotropical tiene 116 ecorregiones en RESOLVE. Antes de este lote
 * tenían ficha **siete**, y las siete son de Arabia —el escarpe del Yemen,
 * Socotra, los manglares del Mar Rojo—, que entraron por el paquete de Medio
 * Oriente. África al sur del Sahara estaba entera en cero: las 109 restantes
 * recibían el modificador de su bioma global y nada más. El norte de África
 * mediterráneo es otro reino y ya está cerrado por su propio paquete.
 *
 * ## Por qué arranca por el miombo
 *
 * Porque las 31 ecorregiones de sabana de este reino son el bloque de ganadería
 * extensiva más grande del planeta, y todas heredan el mismo número:
 *
 *     pasturas +20 · «Es un bioma de gramíneas y pastoreo: el sistema pastoril
 *                     es el nativo, no un reemplazo.»
 *
 * Esa razón está escrita sobre la sabana arquetípica —la de gramíneas, la del
 * Serengeti y el bushveld— y el encargo de la fase 5 decía, con honestidad, que
 * en África el modificador global probablemente acierte, porque este reino es el
 * lugar del que salió. **En el miombo húmedo no acierta, y el lote lo encontró en
 * las fuentes de la propia ecorregión.**
 *
 * El miombo no es un pastizal con árboles: es un bosque de Caesalpinioideae
 * donde el estrato de gramíneas es estacional y de bajo contenido de nutrientes.
 * La ficha de One Earth de la mitad central dice que la densidad de grandes
 * herbívoros es baja y lo atribuye a la estación seca dura, las sequías largas y
 * los suelos pobres, «which results in vegetation of low nutrient content»; la de
 * la mitad angoleña dice que la población humana es baja por los suelos pobres y
 * por la mosca tsetsé, vector de la tripanosomiasis, «that affect humans as well
 * as domestic livestock». Y las cargas publicadas para la formación la ponen en
 * el piso de su propio bioma, no en el techo: 15 hectáreas por unidad animal en
 * miombo contra 6 a 8 en sabana de Urochloa y 3 a 4 en pastizal aluvial
 * inundable.
 *
 * El veredicto completo, con el problema que esto le abre al motor de forraje de
 * la app, está en `_research/_encargos/RESPUESTAS_FICHAS_AFRICA_MIOMBO.md`.
 *
 * ## El miombo seco, que llegó con el primario que le faltaba al húmedo
 *
 * El ECO_ID 42 son 119,26 millones de hectáreas en seis países y el lote 2 lo
 * cubre con su propia ficha. El `pasturas +20` vuelve a quedar en **0**, pero no
 * por copiar el cero de arriba: acá está abierto *The Miombo in Transition*
 * (CIFOR, 1996), que publica la regresión entre lluvia anual y rinde herbáceo
 * para todo el miombo y da **r de 0,147, no significativa y de pendiente
 * negativa**, mientras la biomasa y el área basal leñosas sí suben con la lluvia
 * y el rinde herbáceo cae exponencialmente contra el área basal. Más lluvia hace
 * más madera y la madera le hace sombra al pasto, que es exactamente lo que la
 * ficha del miombo húmedo sólo podía insinuar a través del informe de Gorongosa.
 *
 * Se **agrega** `huerta −20` —el bioma de sabana no la nombra— y se **mueve**
 * `forestal` de −10 a +5, porque la razón del global es forestar un pastizal y
 * acá no hay pastizal: la cobertura nativa es el bosque y el monte bajo de sus
 * propias especies es el sistema indígena. Paga poco: 1,2 a 2,0 Mg/ha/año de
 * incremento de biomasa en rebrote, con pico de producción a los 18 a 20 años.
 *
 * **Y dos puntos medidos corrigieron el lote, uno de ellos contra lo que yo
 * había escrito acá al lado.** La meseta de Makonde, sobre la que la entrega
 * construyó su párrafo de suelos y dos de sus cultivos, da **ECO_ID 28**, bioma
 * 1: bosque húmedo costero y no sabana. Y Nyimba, que el comentario de la
 * constante del archivo de fichas afirmaba que estaba en el 42, da **ECO_ID
 * 66**. Lo que sí está adentro, y es lo mejor del lote, es el análisis de suelos
 * de Niassa: capacidad de intercambio catiónico efectiva de 3,84 a 0,67 meq/100
 * g y **pH de 6,5 a 7,3**, o sea un suelo que no es ácido, al contrario del
 * perfil lixiviado con aluminio del miombo húmedo.
 *
 * ## Lo que estos lotes no cubren
 *
 * Las otras 90 ecorregiones del reino siguen cayendo al bioma global. El orden
 * que viene está en el encargo de la fase 5: el resto de las sabanas y el mopane,
 * después el Congo y los bosques húmedos de África occidental, después el Karoo
 * y los desiertos del suroeste, después los pastizales de montaña y los
 * inundables, y al final el fynbos, los bosques secos y los manglares.
 *
 * Los nombres del comentario son los de RESOLVE (`ECO_ID`/`ECO_NAME`).
 */

export const ECO_ID_AFRICA: Record<number, string> = {
  // Bioma 2 (bosque seco tropical), 19/12/2026: las tres afrotropicales del
  // lote que cierra el bioma en el mundo. Cabo Verde es Macaronesia y vive en
  // esta tabla porque RESOLVE la pone en el reino afrotropical.
  31: 'cabo_verde_bosque_seco',                 // Cape Verde Islands dry forests
  32: 'madagascar_bosque_seco_caducifolio',     // Madagascar dry deciduous forests
  33: 'zambeziano_bosque_seco_siempreverde',    // Zambezian evergreen dry forests
  // El miombo húmedo — una sola formación partida en dos ecorregiones, las dos
  // de la bioregión AT11 y las dos del centro de endemismo zambeziano.
  39: 'miombo_humedo_zambeziano', // Central Zambezian wet miombo woodlands
  36: 'miombo_humedo_zambeziano', // Angolan wet miombo woodlands

  // El miombo seco, que es otro sistema y no una versión pobre del de arriba:
  // menos lluvia, el estrato herbáceo en la rama suprimida de la curva de dosel
  // de punta a punta, y el único tramo del miombo donde el desmonte contra la
  // tsetsé queda abierto.
  42: 'miombo_seco',              // Dry miombo woodlands

  // El mopane — el lote del 15/12/2026, que no corrige el número de pasturas:
  // lo deja en +20 y le cambia la razón, porque acá el herbívoro no vive de la
  // gramínea sino de la hoja caída del mopane, que es lo que está medido.
  65: 'mopane',                   // Zambezian mopane woodlands
  34: 'mopane',                   // Angolan mopane woodlands

  // El bushveld central, la sabana arquetípica: es la ecorregión sobre la que
  // está escrito el +20 del bioma global, así que el número y la razón de
  // pasturas se conservan. Lo que la ficha agrega es la magnitud, y es la
  // primera del reino que la tiene medida adentro del polígono.
  38: 'bushveld_central',        // Central bushveld

  // El bosque de teca sobre arena profunda del Kalahari: 36,05 millones
  // de hectáreas en cinco países, la ecorregión más grande que este
  // catálogo cubrió en el reino. Ficha propia desde el 16/12/2026.
  64: 'zambezian_baikiaea',     // Zambezian Baikiaea woodlands

  // El bosque mixto zambeziano-Limpopo, donde cae Nyimba: la primera del reino
  // con la carga publicada por un ministerio y con rendimientos agrícolas
  // medidos por hectárea. También conserva el +20 y le cambia la razón.
  66: 'zambezian_limpopo',      // Zambezian-Limpopo mixed woodlands

  // El bosque de acacias sobre el sandveld y el hardveld del Kalahari:
  // 10,70 millones de hectáreas en dos países, primera ficha del catálogo
  // en la bioregión AT9 y la de mayor objetivo de conservación del reino,
  // el 91 %. Conserva el +20 de pasturas y le cambia la razón; es la
  // primera del reino con suelo medido adentro del polígono y con días de
  // helada contados. Ficha propia desde el 16/12/2026.
  47: 'kalahari_acacia',        // Kalahari Acacia woodlands

  // La sabana xérica, que es la vecina inmediata del 47 y no es del mismo
  // bioma: 68,86 millones de hectáreas en tres países, la ecorregión más
  // grande del catálogo en el reino, y la primera ficha africana que cae en
  // el bioma 13 —desierto y matorral xerófilo— en vez de en la sabana. No
  // mueve ninguno de los tres números que hereda: conserva huerta −25,
  // pasturas −15 y reserva +15 cambiándoles la razón, y agrega el forestal
  // −20 que el bioma global no nombra. Es además la ecorregión que ya tenía
  // su primario leído y verificado antes de existir la ficha, porque todo el
  // dato de forraje del 47 sale de una estación que cae acá adentro.
  // Ficha propia desde el 17/12/2026.
  97: 'kalahari_xerica',        // Kalahari xeric savanna

  // El lowveld del Limpopo, que cierra el conjunto del lowveld sudafricano
  // junto al bushveld central (38) y al bosque mixto zambeziano-Limpopo (66):
  // 8,24 millones de hectáreas entre Mozambique, Esuatini y Sudáfrica, la
  // ecorregión más chica de las nueve del reino y la más protegida, con nivel
  // 6. Vuelve al bioma 7 y conserva sus dos números —pasturas +20 y forestal
  // −10— cambiándoles la razón, y agrega el reserva +20, que es el tercero
  // del reino y el primero con mercado medido. Es la primera ficha a la que
  // hubo que corregirle la fuente de identidad: One Earth le atribuye los
  // Springbok Flats y la Reserva Kruger to Canyons, que medidos contra
  // RESOLVE caen en el bushveld central. Ficha propia desde el 17/12/2026.
  48: 'limpopo_lowveld',        // Limpopo lowveld
  // 7. La primera del bioma 9 en el reino: pastizal y sabana inundable, donde
  // el pulso del agua manda sobre todo lo demás. Conserva el reserva del
  // bioma subiéndolo a +25, afloja la huerta de −20 a −10 porque acá la
  // huerta es posicional y la posición tiene seis nombres propios en lozi,
  // sube las pasturas de +5 a +10 con la carga más alta del reino —3,4 y 2,6
  // hectáreas por cabeza— y agrega un forestal −20 que el bioma no declara.
  // Es la ficha más dispersa del catálogo: 85 parches, el mayor con el 48,1 %
  // de la superficie, y cinco cuencas distintas adentro de un nombre que
  // nombra una sola. Y es la primera donde el dato que gobierna el cálculo
  // —la profundidad máxima de la crecida— no es ninguno de los que acequia
  // mide: el agua que inunda estas llanuras cae en otra cuenca.
  // Ficha propia desde el 17/12/2026.
  76: 'zambezian_pastizal_inundable',  // Zambezian flooded grasslands

  // La vecina del 76: mismo bioma, el mismo río y la mitad de abajo de su
  // cuenca, y sin embargo casi todo lo demás cambia. Son tres parches y un
  // solo país contra ochenta y cinco parches y siete, 19.429 kilómetros
  // cuadrados contra 202.778, y una llanura de 2 a 31 metros sobre el mar
  // contra un altiplano de 265 a 1.219. La bioregión declarada tampoco es la
  // misma: AT7, la de los bosques costeros, y por eso el vecino de casi todo
  // el borde es el 28 y no un arbolado zambeziano.
  //
  // Lo que la distingue de verdad son dos cosas. La marea, que es el único
  // lugar del catálogo donde la fuente la mete dentro de la ecuación del
  // agua. Y que acá el deterioro no es una hipótesis: la crecida que sostenía
  // el sistema se volvió entre dos y cinco veces más rara desde Kariba y
  // Cahora Bassa, está medido sobre noventa y un años de caudales, y la
  // consecuencia se puede leer en el reparto del juncal que alimenta a la
  // grulla: el 72 % de las camas de Eleocharis está al pie de un escarpe que
  // drena arroyos sin represar, no sobre la planicie del río que le da el
  // nombre a la ecorregión.
  //
  // Por eso es la primera ficha que ENDURECE la huerta del bioma en vez de
  // aflojarla, y la primera donde el modificador forestal se pone por el
  // motivo contrario al de su vecina: no porque el árbol no prospere, sino
  // porque prospera y su avance es el síntoma.
  // Ficha propia desde el 17/12/2026.
  75: 'zambezian_sabana_inundable_costera',  // Zambezian coastal flooded savanna
  // El delta interior del Niger: la medicion mas ajustada del reino (0,23 %) y
  // la unica ecorregion del catalogo con un solo parche cuyo centro geometrico
  // cae afuera de si mismo, porque el poligono es largo, curvo y agujereado
  // por lagos y dunas.
  //
  // Es la primera del bloque donde la fuente declara por escrito la tesis que
  // las tres fichas anteriores tuvieron que deducir: la lluvia local, dice One
  // Earth, «tiene un impacto despreciable sobre la inundacion». El agua cae
  // sobre el Fouta Djalon, en Guinea, a mas de mil kilometros. Y es la unica
  // del bloque cuyo rango de lluvia publicado contiene a todos los puntos
  // medidos.
  //
  // Lo que la ordena es el colapso de su propia pastura: las bourgoutieres del
  // delta central pasaron de unas 250.000 hectareas hace un siglo a entre
  // 8.000 y 10.000 hacia 1970, reemplazadas sobre todo por arroz. Por eso su
  // `pasturas +20` -el mas alto del bioma- describe lo que el sitio puede dar
  // y no lo que hay, y la razon trae la receta de replantacion.
  // Ficha propia desde el 18/12/2026.
  71: 'sahel_delta_interior_niger',  // Inner Niger Delta flooded savanna

  // El Sudd: la cuarta y ultima ficha del bioma 9 con fuente cerrada, y la que
  // trae la fauna mas grande del catalogo -la mayor poblacion mundial de
  // picozapato, 758.000 cobos de orejas blancas, el lechwe del Nilo endemico-
  // con el objetivo de conservacion mas bajo de las cuatro: 27 %. Esa brecha
  // entre lo que vale y lo que tiene declarado es la que sostiene su
  // `reserva +25`.
  //
  // Tres cosas lo separan de los otros tres inundables. Su entrada de agua
  // AUMENTO -desde 1961, por mas lluvia sobre el lago Victoria-, al reves que
  // el delta del Zambeze: el pantano crecio casi un 300 % en cuatro anos, de
  // 15.000 a 60.000 kilometros cuadrados, y nunca volvio. Su suelo si tiene un
  // ganador claro, Vertisoles hasta el 31 %, contra el mosaico sin dominante
  // de los dos deltas. Y su amenaza esta modelada pero no ejecutada: los
  // escenarios del canal de Jonglei se llevan entre el 15 y el 25 % del
  // pantano, la obra se paro en 1984, y los tramos vacios ya matan tiang en
  // los cruces.
  //
  // El poligono no incluye la salida del sistema: el lago No, la confluencia
  // del Sobat y Malakal devuelven 53. Y Juba, puesto como control del extremo
  // sur, resulto estar adentro.
  // Ficha propia desde el 18/12/2026.
  74: 'sudd_pastizal_inundable',  // Sudd flooded grasslands

  // Las halofitas de Africa oriental: la mas fragmentada del reino, catorce
  // parches de lagos sodicos del Rift sin ninguno dominante -el mayor es el
  // 28,8 %- y la unica donde los ocho centros de parche consultados cayeron
  // todos adentro, al reves del delta interior del Niger. Sostiene entre 1,5 y
  // 2,5 millones de flamencos menores, el 75 % de la poblacion mundial.
  //
  // Su dato incomodo es la lluvia: la fuente declara unos 600 mm y la medicion
  // va de 571,2 en Magadi a 1.275,2 en el parche sur, que ademas no tiene
  // ningun mes seco. Dos de seis puntos quedan dentro de lo declarado. Lo que
  // cierra la huerta en -30 no es el agua, entonces, sino el sodio: pH de 9 a
  // 10 y agua a 41 grados cerca de las surgencias.
  // Ficha propia desde el 18/12/2026.
  69: 'halofitas_africa_oriental',  // East African halophytics

  // El pan de Etosha: 39 parches con el mayor llevandose el 92,8 %, el primero
  // del bloque con hoyos en el poligono -147 km2 de islas que hay que restar- y
  // el mejor protegido del catalogo, con un objetivo del 99 % y un nivel de
  // proteccion de 10 sobre 10 porque esta entero dentro del parque nacional.
  //
  // Dos cosas que la medicion aporto. Su suelo no es salino sino calcareo:
  // Calcisoles al 54 % en el parche oeste y ni un solo Solonchak en cuatro
  // puntos, con el centro del pan sin clasificar. Y tiene heladas, -0,68 grados
  // en el parche oeste, que es lo que la fuente describe al decir que el
  // invierno baja de cero. Su agua viene del Cuvelai, al norte, que la fuente
  // declara fuera de toda red de areas protegidas: la misma dependencia de
  // afuera que tienen las cuatro inundables del bloque anterior.
  // Ficha propia desde el 18/12/2026.
  70: 'etosha_halofitas',  // Etosha Pan halophytics

  // La sabana inundable del lago Chad: la unica de las cuatro salinas con
  // agricultura, con mas de 30 millones de personas dependiendo del lago, y la
  // unica donde la fuente pide plantar -forestacion y reforestacion de la
  // cuenca, no de la llanura inundable-, que es de donde sale su `forestal +5`.
  //
  // Es tambien el caso del pinar de Toba otra vez: tiene dos parches y el menor,
  // 1.900 km2 y el 5,9 % de la superficie, esta a unos 680 km al suroeste del
  // lago, en una mancha compacta de 64 por 50 km. RESOLVE confirma que es 72 y
  // difiere del lago en todo lo medido: 558 m de altura contra 280, 726 mm de
  // lluvia contra 438, cinco meses secos contra ocho y Acrisoles al 25 % contra
  // Arenosoles. Las dos reservas que la fuente nombra junto al parque nacional
  // estan por ahi y no en la orilla.
  //
  // Su `reserva` es el unico modificador del bloque que no cambia el numero del
  // bioma y se declara igual, porque cambia la razon: el bioma pone 20 por el
  // pulso de inundacion y aca el pulso ya se perdio -95 % del volumen entre 1963
  // y 2008-, asi que el mismo 20 dice ahora que lo que queda por conservar es de
  // lo que vive esa gente.
  // Ficha propia desde el 18/12/2026.
  72: 'lago_chad_sabana_inundable',  // Lake Chad flooded savanna

  // El Makgadikgadi cierra las ocho afrotropicales del bioma 9, que no
  // son todas: RESOLVE tiene 25 ecorregiones en el bioma y las cinco
  // que siguen sin ficha son palearticas del este de Asia -741 Amur,
  // 742 Bohai, 743 Nenjiang, 746 Suiphun-Khanka y 748 Yellow Sea-. Es el caso mas limpio que midio el catalogo -un solo
  // parche, ningun hoyo, el centro adentro, 0,17 % de diferencia contra lo
  // declarado, la medicion mas ajustada del reino- y la planicie mas plana:
  // doce metros de desnivel en 357 km de ancho.
  //
  // Es ademas el unico de los tres halofiticos donde la medicion encuentra la
  // sal, Solonchaks al 31 % en el centro y al 29 en Ntwetwe, contra los
  // Calcisoles de Etosha y el mosaico de los lagos sodicos. Y lleva el mismo
  // `reserva +30` que Etosha desde la situacion opuesta: alla un objetivo del
  // 99 % con proteccion 10 sobre 10, aca un 94 % con proteccion 2 sobre 10, la
  // brecha mas ancha del catalogo.
  //
  // Un aviso sobre el borde, porque costo: Ntwetwe Pan aparecio primero como
  // afuera y era un error de coordenada propio, no un hueco del poligono. Dos
  // puntos mas al sur del mismo pan devuelven 73.
  // Ficha propia desde el 18/12/2026.
  73: 'makgadikgadi_halofitas',  // Makgadikgadi halophytics
  // Los cinco manglares africanos, 18/12/2026. Con estos y el de Nueva Guinea
  // el bioma 14 queda completo en el mundo: 19 ecorregiones, 19 fichas.
  111: 'manglares_africa_central',     // Central African mangroves
  112: 'manglares_africa_oriental',    // East African mangroves
  113: 'manglares_guineanos',          // Guinean mangroves
  114: 'manglares_madagascar',         // Madagascar mangroves
  116: 'manglares_africa_austral',     // Southern Africa mangroves
};

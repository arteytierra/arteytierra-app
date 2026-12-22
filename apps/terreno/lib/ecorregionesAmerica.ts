/**
 * Ecorregiones RESOLVE de Norteamérica, México, Centroamérica y el Caribe →
 * fichas regionales.
 *
 * ARCHIVO GENERADO desde _research/ecosistemas-saberes-mesoamerica-norteamerica/
 * fase-1-ecologia/mapeo-eco-id-final-auditoria.json (sólo las entradas marcadas
 * `agregar`: las `conservar_actual` ya estaban en lib/ecorregiones.ts y no se
 * duplican acá).
 *
 * Cada ECO_ID fue verificado contra el FeatureServer de RESOLVE por consulta de
 * punto o de envolvente, no inferido por parecido de nombre ni por rango
 * numérico.
 */

export const ECO_ID_AMERICA: Record<number, string> = {
  // Alaska: bosque costero y taiga
  360: 'alaska_costa_taiga',
  369: 'alaska_costa_taiga',
  371: 'alaska_costa_taiga',
  372: 'alaska_costa_taiga',
  375: 'alaska_costa_taiga',
  380: 'alaska_costa_taiga',

  // Alaska: tundra, Beringia e hielos de montaña.
  //
  // Acá NO va el ECO_ID 0. RESOLVE lo usa para 'Rock and Ice' en todo el
  // planeta —los Andes, los Alpes, el Himalaya, Groenlandia—, así que mapearlo
  // a Alaska le ponía vegetación y fauna de Beringia a cualquier glaciar. Sin
  // esa entrada cae al bioma 98 de RESOLVE, 'Roca y hielo', que es la
  // respuesta correcta también para los hielos de Alaska.
  404: 'alaska_tundra_hielo_beringia',
  405: 'alaska_tundra_hielo_beringia',
  406: 'alaska_tundra_hielo_beringia',
  407: 'alaska_tundra_hielo_beringia',
  408: 'alaska_tundra_hielo_beringia',
  409: 'alaska_tundra_hielo_beringia',
  410: 'alaska_tundra_hielo_beringia',
  411: 'alaska_tundra_hielo_beringia',
  416: 'alaska_tundra_hielo_beringia',
  419: 'alaska_tundra_hielo_beringia',
  420: 'alaska_tundra_hielo_beringia',

  // Matorrales del Altiplano y Meseta Central
  427: 'altiplano_mexicano_matorral',

  // Bosques húmedos y secos de las Antillas Menores
  475: 'antillas_menores_bosques_humedos_secos',
  517: 'antillas_menores_bosques_humedos_secos',
  537: 'antillas_menores_bosques_humedos_secos',

  // Bosques de los Apalaches y Piedmont
  331: 'apalaches_bosques_y_rivercane',
  336: 'apalaches_bosques_y_rivercane',

  // Pinares y manglares de Bahamas
  552: 'bahamas_pinares_manglares',

  // Desiertos, oasis y sierras de Baja California
  426: 'baja_california_desiertos_y_sierras',
  431: 'baja_california_desiertos_y_sierras',
  544: 'baja_california_desiertos_y_sierras',
  556: 'baja_california_desiertos_y_sierras',
  607: 'baja_california_desiertos_y_sierras',

  // Bosques secos de Balsas y Jalisco
  522: 'balsas_jalisco_bosques_secos',

  // Bosques húmedos del Caribe centroamericano y la Mosquitia
  449: 'bosque_atlantico_mosquitia',
  450: 'bosque_atlantico_mosquitia',

  // Bosque seco panameño
  541: 'bosque_seco_panameno',

  // Matorral y robledal del interior de California
  423: 'california_matorral_interior',

  // Chaparral costero y montano de las Californias
  422: 'californias_chaparral_costero',

  // Eje Volcánico, altiplanos del centro y Bajío
  521: 'centro_mexico_volcanes_bajio',
  559: 'centro_mexico_volcanes_bajio',

  // Bosques montanos de Chiapas y Chimalapas
  452: 'chiapas_bosques_montanos',
  453: 'chiapas_bosques_montanos',

  // Bosque seco y corredor seco centroamericano
  605: 'corredor_seco_centroamericano',

  // Bosques húmedos y estacionales de Costa Rica
  458: 'costa_rica_bosques_humedos_estacionales',
  470: 'costa_rica_bosques_humedos_estacionales',

  // Bosques, karst y pinares de Cuba
  459: 'cuba_bosques_karst_y_pinares',
  530: 'cuba_bosques_karst_y_pinares',
  554: 'cuba_bosques_karst_y_pinares',
  579: 'cuba_bosques_karst_y_pinares',
  600: 'cuba_bosques_karst_y_pinares',

  // Bosques húmedos del Darién y Panamá oriental
  454: 'darien_humedo_panama',
  461: 'darien_humedo_panama',
  471: 'darien_humedo_panama',

  // Everglades y manglares del sur de Florida
  581: 'everglades_manglares_sur_florida',

  // Gran Cuenca, Meseta del Colorado y estepas de Wyoming
  356: 'gran_cuenca_meseta_colorado',
  429: 'gran_cuenca_meseta_colorado',
  438: 'gran_cuenca_meseta_colorado',

  // Grandes Llanuras: pradera alta, mixta y sabanas
  387: 'grandes_llanuras_pradera_alta_mixta',
  388: 'grandes_llanuras_pradera_alta_mixta',
  390: 'grandes_llanuras_pradera_alta_mixta',
  391: 'grandes_llanuras_pradera_alta_mixta',
  397: 'grandes_llanuras_pradera_alta_mixta',
  401: 'grandes_llanuras_pradera_alta_mixta',

  // Llanura del Mississippi, Golfo y Piney Woods
  332: 'gulf_mississippi_piney_woods',
  337: 'gulf_mississippi_piney_woods',
  363: 'gulf_mississippi_piney_woods',

  // Hawái: bosques húmedos y secos
  623: 'hawaii_bosques_humedos_secos',
  636: 'hawaii_bosques_humedos_secos',

  // Hawái: matorrales altos, bajos e islas noroccidentales
  639: 'hawaii_matorrales_altos_bajos',
  640: 'hawaii_matorrales_altos_bajos',
  641: 'hawaii_matorrales_altos_bajos',

  // Bosques húmedos de La Española
  468: 'hispaniola_bosque_humedo',

  // Bosques secos, pinares y humedales de La Española
  532: 'hispaniola_seco_pinar_humedales',
  555: 'hispaniola_seco_pinar_humedales',
  580: 'hispaniola_seco_pinar_humedales',

  // Praderas, robledales y estepas del Noroeste interior
  348: 'interior_noroeste_palouse_willamette',
  398: 'interior_noroeste_palouse_willamette',
  403: 'interior_noroeste_palouse_willamette',
  434: 'interior_noroeste_palouse_willamette',

  // Bosques húmedos y karst de Jamaica
  472: 'jamaica_bosque_humedo_karstico',

  // Bosques secos de Jamaica
  535: 'jamaica_bosque_seco',

  // Klamath-Siskiyou: coníferas y serpentina
  357: 'klamath_siskiyou',

  // Manglares de Bahamas y las Antillas
  612: 'manglares_antillanos',

  // Manglares de Centroamérica
  613: 'manglares_centroamericanos',
  617: 'manglares_centroamericanos',

  // Manglares del Golfo, Caribe y Pacífico mexicano
  614: 'manglares_mexico',

  // Matorrales xéricos del Caribe
  599: 'matorral_xerico_caribeno',

  // Montañas mayas y bosques de pino-encino
  451: 'montanas_mayas_pino_encino',
  502: 'montanas_mayas_pino_encino',
  553: 'montanas_mayas_pino_encino',

  // Bosques del Nordeste y Grandes Lagos
  328: 'noreste_grandes_lagos_bosques',
  333: 'noreste_grandes_lagos_bosques',
  334: 'noreste_grandes_lagos_bosques',
  338: 'noreste_grandes_lagos_bosques',
  339: 'noreste_grandes_lagos_bosques',
  342: 'noreste_grandes_lagos_bosques',
  344: 'noreste_grandes_lagos_bosques',
  347: 'noreste_grandes_lagos_bosques',

  // Sierras de Oaxaca: pino-encino y bosque mesófilo
  557: 'oaxaca_sierras_bosques_comunales',
  558: 'oaxaca_sierras_bosques_comunales',

  // Ozarks y transición bosque–pradera del Medio Oeste
  340: 'ozarks_transicion_bosque_pradera',
  341: 'ozarks_transicion_bosque_pradera',
  343: 'ozarks_transicion_bosque_pradera',

  // Bosques de coníferas del Pacífico Noroeste
  349: 'pacifico_noroeste_bosques_coniferas',
  352: 'pacifico_noroeste_bosques_coniferas',
  354: 'pacifico_noroeste_bosques_coniferas',
  358: 'pacifico_noroeste_bosques_coniferas',
  359: 'pacifico_noroeste_bosques_coniferas',
  364: 'pacifico_noroeste_bosques_coniferas',

  // Bosques secos del Pacífico sur y Depresión de Chiapas
  528: 'pacifico_sur_chiapas_bosque_seco',
  547: 'pacifico_sur_chiapas_bosque_seco',

  // Islas Revillagigedo
  533: 'revillagigedo_ecosistemas_insulares',

  // Rocosas del norte y praderas de piedemonte
  361: 'rocosas_norte_praderas_montanas',
  386: 'rocosas_norte_praderas_montanas',
  394: 'rocosas_norte_praderas_montanas',

  // Rocosas del sur y bosques montanos del Suroeste
  346: 'rocosas_sur_sky_islands',
  353: 'rocosas_sur_sky_islands',
  367: 'rocosas_sur_sky_islands',
  368: 'rocosas_sur_sky_islands',

  // Sabanas y pinares de Belice y la Mosquitia
  564: 'sabanas_pino_belice_mosquitia',
  573: 'sabanas_pino_belice_mosquitia',

  // Santa Lucía: matorral montano y laderas que se mueven
  425: 'santa_lucia_matorral_montano',

  // Selva Maya de Petén y Yucatán
  494: 'selva_maya_peten_yucatan',
  519: 'selva_maya_peten_yucatan',

  // Selva Maya y península de Yucatán
  551: 'selva_maya_yucatan',

  // Sierra Nevada: bosque mixto de coníferas
  366: 'sierra_nevada_coniferas',

  // Bermuda: la que cierra el bioma 3 y el reino neartico, 19/12/2026.
  // Es la unica ecorregion de su bioregion (NA26) y la unica de todo el
  // bioma 3 que faltaba en el mundo.
  325: 'bermuda_cedro_subtropical',

  // Bosques de pino-encino de las Sierras Madre
  326: 'sierras_madre_pino_encino',
  327: 'sierras_madre_pino_encino',

  // Desierto Sonorense y transición seca de Sonora–Sinaloa
  324: 'sonora_sinaloa_bosque_seco_desierto',
  545: 'sonora_sinaloa_bosque_seco_desierto',

  // Sabanas y pinares abiertos del Sudeste
  393: 'sudeste_sabanas_pino_largo',
  400: 'sudeste_sabanas_pino_largo',

  // Talamanca y Caribe sur
  506: 'talamanca_caribe_sur',

  // Pastizales costeros y mezquitales de Tamaulipas–Texas
  384: 'tamaulipas_texas_pastizal_mezquital',
  436: 'tamaulipas_texas_pastizal_mezquital',
  437: 'tamaulipas_texas_pastizal_mezquital',

  // Valle de Tehuacán–Cuicatlán
  610: 'tehuacan_cuicatlan_matorral',

  // Bosques de Trinidad y Tobago
  510: 'trinidad_tobago_bosques',
  548: 'trinidad_tobago_bosques',

  // Valle Central de California: pastizal, charcas vernales y aluvión
  385: 'valle_central_california',

  // Selvas, montañas y humedales de Veracruz–Tabasco
  489: 'veracruz_tabasco_selvas_humedales',
  501: 'veracruz_tabasco_selvas_humedales',
  514: 'veracruz_tabasco_selvas_humedales',
  515: 'veracruz_tabasco_selvas_humedales',
  550: 'veracruz_tabasco_selvas_humedales',};

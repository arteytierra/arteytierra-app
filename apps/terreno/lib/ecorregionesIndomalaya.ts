/**
 * ECO_ID de RESOLVE de Indomalaya: el sur de Asia, Indochina y la Sonda.
 *
 * Son 105 ECO_ID y 104 fichas —`java_bali_montano` cubre 229 y 288—. Las primeras no salieron
 * de enumerar una envolvente como los lotes de la UE o el norte de África. Este
 * lote se recortó al revés: se buscaron las ecorregiones donde el bioma global
 * `resolve_bosque_tropical_humedo` estaba **diciendo un número equivocado**.
 *
 * Ese bioma penaliza la huerta en −25 porque «en los suelos lixiviados que
 * dominan el bioma la fertilidad está en la biomasa viva y no en el suelo».
 * 216 ecorregiones lo heredaban sin pisarlo y 145 no tenían ninguna ficha
 * regional. La sospecha era que media Indomalaya se sostiene sobre andisoles
 * volcánicos, que son lo contrario de un suelo lixiviado.
 *
 * El relevamiento dio dos resultados, y el segundo no era el que se buscaba:
 *
 * - **Las volcánicas eran una falsa alarma en buena medida.** Los andisoles
 *   están en los conos, no repartidos por la ecorregión. De 13 fichas sólo 6
 *   proponen corrección, y `sumatra_bajo` confirma que ahí el −25 era casi
 *   correcto.
 * - **Las aluviales eran el error grande.** Las dos llanuras gangéticas
 *   —516.000 km² de aluvión fértil y de las densidades rurales más altas del
 *   planeta— pasan de −25 a 0 con razón explícita.
 *
 * El relevamiento completo, con la regla del número y qué se cambió al montar,
 * está en `_research/ecosistemas-saberes-indomalaya/`.
 *
 * ## Y después entraron tres que no eran de ese lote: el Decán seco
 *
 * El **23/10/2026** se agregó el ECO_ID 290, el Decán central, que es la primera
 * de Indomalaya que **no** es bioma húmedo: es bosque tropical seco, bioma 2. No
 * entró por la regla de arriba —esa regla escala el −25 de huerta del bioma
 * húmedo y acá el bioma pone −10— sino porque adentro de esa ecorregión hay
 * décadas de escurrimiento medido que contradicen lo que la app misma calcula.
 *
 * El vertisol arcilloso del Decán escurre menos que el alfisol arenoso de al
 * lado, al revés de lo que dice cualquier tabla por textura, y acequia deriva el
 * grupo hidrológico de la conductividad saturada. El detalle está en la ficha y
 * el veredicto del lote en `_research/_encargos/RESPUESTAS_FICHAS_INDOMALAYA_DECAN.md`.
 *
 * El **04/11/2026** entraron las otras dos mitades de la misma meseta seca, el
 * ECO_ID 297 al norte y el 298 al sur, y cada una trae su propio hallazgo. El
 * 297 está **afuera de la traza basáltica**: lo que hay no es el vertisol negro
 * que el encabezado del encargo daba por hecho sino alfisol rojo maduro en las
 * tierras altas y perfiles gleyizados en los valles, y el trabajo que lo mide lo
 * mide en catenas de Sambalpur, el distrito de Debrigarh. Y su reparto por
 * estados estaba corrido: las dos fuentes lo describen con los nombres de antes
 * del año 2000 —Bihar, Orissa, Madhya Pradesh— y hoy son **Odisha, Chhattisgarh
 * y Jharkhand**, los tres, que es lo que confirman sus cuatro áreas protegidas y
 * la provincia biótica de Chhota-Nagpur que WWF nombra al delinearla. El 298 es
 * el corredor del elefante asiático: 12.000 km² y unos 6.300 animales, la
 * población más grande del mundo, con el 1 % de la ecorregión protegido.
 *
 * ## Y el 05/11/2026 entraron tres que no corrigen ningún número
 *
 * El ECO_ID 323 —manglar de Sundarbans—, el 294 —bosques secos del Irrawaddy— y
 * el 315 —matorral espinoso del Decán— entraron por otro motivo: cada uno tenía
 * una práctica fechada del territorio **ya verificada y sin poder montarse**,
 * porque la ficha donde vive no existía. Son además los dos primeros biomas
 * nuevos del bloque: el 323 es bioma 14, manglar, y el 315 es bioma 13, desierto
 * y matorral xerófilo; hasta acá el bloque era todo bioma 1 y 2.
 *
 * Lo que trajo cada uno:
 *
 * - **El 323 no es sólo manglar, y eso es el hallazgo.** El polígono contiene
 *   las islas habitadas del borde norte y noroeste: 54 islas, más de 4,4
 *   millones de personas, 19 bloques administrativos. Está medido —Gosaba,
 *   Basanti, Sagar e Hingalganj dan los cuatro 323— y está contado: unos
 *   4.200 km² de bosque de reserva contra unos 5.400 km² de área no forestada
 *   habitada, del lado indio. Los cinco modificadores del bioma se confirman,
 *   pero el de huerta cambia de variable: lo que decide no es la lluvia anual
 *   sino si la parcela está detrás de un terraplén, y el terraplén, al cortar la
 *   deposición de sedimento, deja tierra que no puede subir y se anega.
 * - **El 294 es la zona seca de Myanmar y su límite no es la seca.** La FAO dice
 *   que en Mandalay, Sagaing y Magway hace falta riego suplementario para el
 *   arroz *de la temporada de lluvia*, porque la lluvia no cubre la demanda del
 *   cultivo. Rara vez hay más de quince días de lluvia en el año.
 * - **El 315 no es el 290, y su sistema histórico no es el oasis.** Dhule,
 *   Sakri, Shindkheda, Malegaon y Jalgaon dan los cinco 315, y Jaffna también.
 *   El sistema de la región es el *phad*, un desvío comunitario que saca agua del
 *   río, la pasa por bloques de parcelas y la devuelve: 36 bandharas en el solo
 *   distrito de Dhule. El castigo de huerta igual se confirma, porque la misma
 *   administración dice que la mayor parte del distrito no está bajo riego.
 *
 * El veredicto del lote está en
 * `_research/_encargos/RESPUESTAS_FICHAS_FASE_4_LOTES_04_05_06.md`.
 *
 * ## Y el 06/11/2026, las dos turberas: 280 y 286
 *
 * Son las dos ecorregiones de **pantano de turba** que estaban al lado de las de
 * pantano de agua dulce que ya tenían ficha, y eso es la mitad del motivo de que
 * entren: `277` es «Sumatran freshwater swamp forests» y `280` es «Sumatran peat
 * swamp forests»; `285` es «Tonle Sap freshwater swamp» y `286` es «Tonle
 * Sap-Mekong peat swamp». Son polígonos distintos con nombre casi igual, y el
 * agua del primero viene del río mientras la del segundo está en el suelo.
 *
 * La otra mitad del motivo es que el bioma húmedo les regala **+20 de forestal**
 * con el argumento de que «el sistema productivo que sostiene este bioma es
 * agroforestal de varios estratos». En turba eso sólo vale si no se baja la napa,
 * y lo que está medido es que bajarla hunde el terreno 142 cm en cinco años y
 * después 5 cm por año, con el 92 % del hundimiento por oxidación a los dieciocho
 * años (Hooijer et al. 2012). Las dos fichas cancelan ese +20, y la de Sumatra
 * trae además el número que hace falta para decidir: el límite crítico de napa en
 * turba de Indonesia es **40 cm por reglamento (PP 57/2016)**, y el estudio de
 * campo de Perigi la midió a 45-47 cm en agosto-septiembre, ya pasada, sin
 * bloqueo de canales.
 *
 * El veredicto, con las dos correcciones que se les hicieron al montar, está en
 * `_research/_encargos/RESPUESTAS_FICHAS_FASE_4_LOTES_07_08.md`.
 *
 * ## Y el 12/11/2026 se cerró el conjunto: 221 y 264
 *
 * RESOLVE tiene exactamente cuatro ecorregiones que **son** turbera —las cuatro
 * se llaman «peat swamp forests» y las cuatro están en Indomalaya— y con éstas
 * dos entran las que faltaban: el `221` de Borneo, que son 67.620 km², y el
 * `264` de la península malaya, que son 3.630 km². El módulo de turba estaba
 * calibrado contra cuatro ecorregiones que tienen turba de refilón, en el 7 al
 * 41 % del polígono, y contra dos que son turba; ahora son las cuatro.
 *
 * Lo que trajo cada una, y lo primero es una corrección al polígono:
 *
 * - **El 221 no es la suma de las turberas de Borneo, y hay que decirlo.** Son
 *   veintinueve parches: la franja costera de toda la isla —Indonesia, Malasia
 *   y Brunéi, los tres confirmados contra el polígono— más los dos complejos de
 *   lagos interiores, el del Mahakam y el del Kapuas. Las cúpulas grandes de
 *   Kalimantan central **no están adentro**: Sebangau y Mawas dan `273`
 *   —pantano de agua dulce del suroeste de Borneo— y el borde norte de Sebangau
 *   da `281`, brezales de la Sonda. Y el Parque Nacional Tanjung Puting está
 *   repartido entre cuatro ecorregiones: su norte y su este dan 281, su noroeste
 *   y su noreste dan `219` y sólo su sector sur da 221. Por eso el «más de 200
 *   especies de aves» que One Earth cita de ese parque es una cifra del parque y
 *   no de la ecorregión, y así está escrito en la ficha.
 * - **El 221 trae el espesor medido adentro del polígono y en los dos extremos
 *   del gradiente.** Tierra adentro, la cúpula al sur de Putussibau: 2-4 m en el
 *   borde, 17-18 m en el centro, máximo barrenado de 18 m y media modelada de
 *   5,16 ± 2,66 m sobre 3.833 km². En la costa, Rasau Jaya: 4-6 m donde quedó
 *   intacta y menos de 1 m con 20-30 % de orgánico donde el programa de
 *   transmigración de los setenta cultivó y quemó. Los dos sitios dan 221.
 * - **El 264 se distingue por lo que tiene abajo: arcilla marina sulfídica.**
 *   Siete parches, el mayor en la costa oriental de Pahang y el segundo en el
 *   norte de Selangor, los dos confirmados contra el polígono. Agua negra a pH
 *   2,9-4,5. Drenar acá no sólo oxida la turba: acerca el aire a los sulfuros de
 *   la arcilla, que es la receta de un suelo sulfatado ácido.
 *
 * Y el hallazgo que cambia el diseño, que no es de ficha sino de cultivo. Las
 * dos turberas del 06/11 cancelaron el +20 de forestal diciendo que la versión
 * que funciona sin drenar es paludícola —sagú y jelutong—, sin poder decir si
 * eso rinde. Ahora se puede, y está medido **adentro del 221**: en Mukah,
 * Sarawak, en turba somera de 0,5 a 1,5 m, sin drenaje artificial y con la napa
 * unos 10 cm abajo de la superficie, más del 80 % de las palmas de sagú formó
 * tronco a los 5-6 años y maduró a los 10-11. En turba profunda no, y no por el
 * agua: con la napa alta todo el año sólo un 20 % formó tronco a los 10-15 años
 * y ninguna maduró. Lo que separa los dos resultados es el espesor, porque en
 * turba somera la raíz llega al subsuelo mineral y come de ahí.
 *
 * El veredicto está en
 * `_research/_encargos/RESPUESTAS_FICHAS_FASE_4_LOTES_09_10.md`.
 *
 * ## Y el 14/12/2026 entraron 18 que no corrigen ningún número
 *
 * El bloque de Indochina continental: las montañas Cardamom (223), las sierras
 * Chin y el Arakan Yoma (226), Kayah-Karen (237), Luang Prabang (239), la costa
 * de Myanmar (250), los Annamitas del norte (255) y del sur (272), los bosques
 * subtropicales del norte de Indochina (256) y del Triángulo Norte (259), el
 * norte de Khorat (257), el norte de Tailandia y Laos (258), las tierras bajas
 * del norte (260) y del sur (300) de Vietnam, Tenasserim (284), los bosques
 * secos del centro (291) y los siempreverdes secos del sureste (299) de
 * Indochina, y los dos manglares, el de Indochina (319) y el de la costa de
 * Myanmar (321).
 *
 * Estas 18 **no entraron por la regla del número**: entraron porque Indomalaya
 * tenía 44 de 106 ecorregiones con ficha y el resto caía al texto del bioma
 * global, que a escala de bioma no puede decir que el Kontum es granito y Dac
 * Lac basalto. Ninguna propone modificador de aptitud, y el porqué está en el
 * encabezado de `biomasRegionalesIndomalaya.ts`: sin el reparto de suelo del
 * polígono, el delta se inventaría.
 *
 * Dos cosas prácticas de este lote, por si hace falta volver a leer las fuentes:
 *
 * 1. **El código de WWF no se deduce del ECO_ID.** El desfase entre el ECO_ID de
 *    RESOLVE y el `IM0xxx` de la ficha de WWF cambia a lo largo de la lista, así
 *    que los 18 se verificaron página por página contra el título y el
 *    `SCIENTIFIC CODE`. Los manglares no están en la serie `IM01xx`/`IM02xx`
 *    sino en `IM14xx`: 319 es `IM1402` y 321 es `IM1404`.
 * 2. **Esas páginas se autodeclaran desactualizadas** —«no longer being updated
 *    … for historical reference only»—. Se citan igual porque describen los
 *    mismos polígonos que la app consulta, y las superficies van en millas
 *    cuadradas porque así las publica la fuente, con la conversión al lado.
 *
 * ## Y el 15/12/2026 entraron las 44 que faltaban
 *
 * Con la misma regla de cobertura y sin modificadores: el Himalaya de punta a
 * punta (233, 302, 306 a 311), el noreste de la India y su pinar (244, 249,
 * 304), el Decán que faltaba y la costa de Malabar (228, 242, 261, 292, 293,
 * 295, 296), el noroeste seco (312, 314, 317, 318), Taiwán y el sur de China
 * (232, 236, 268, 269, 283), las Nansei (251), la península malaya (263, 265),
 * Borneo de tierra firme y el kerangas (219, 220, 281, 313), las islas (218,
 * 227, 243, 245, 252, 262, 267, 276) y dos manglares (316, 322). Ahora toda
 * Indomalaya tiene ficha; la 106 del reino, el 320, ya estaba en Medio Oriente.
 *
 * Los códigos de WWF se volvieron a verificar uno por uno: hay saltos de serie
 * que no se deducen —Hainan es `IM0169` y las Nansei `IM0170`, Taiwán va en
 * `IM0171`/`IM0172`, y el matorral del Aravalli que RESOLVE llama «west thorn
 * scrub» es el `IM1303` que WWF llamaba «Northwestern thorn scrub»—. El 322 no
 * tiene página de WWF encontrable y cita One Earth.
 *
 * Los nombres del comentario son los de RESOLVE (`ECO_ID`/`ECO_NAME`).
 */

export const ECO_ID_INDOMALAYA: Record<number, string> = {
  // India — los Ghats occidentales
  253: 'ghats_norte_deciduo',        // North Western Ghats moist deciduous forests
  254: 'ghats_norte_montano',        // North Western Ghats montane rain forests
  270: 'ghats_sur_deciduo',          // South Western Ghats moist deciduous forests
  271: 'ghats_sur_montano',          // South Western Ghats montane rain forests

  // Sri Lanka — las tres zonas de la isla
  274: 'sri_lanka_humedo_bajo',      // Sri Lanka lowland rain forests
  275: 'sri_lanka_montano',          // Sri Lanka montane rain forests
  301: 'sri_lanka_zona_seca',        // Sri Lanka dry-zone dry evergreen forests

  // El Decán seco: tres de bioma 2 y el matorral espinoso, que es bioma 13
  290: 'decan_central_hardwickia',   // Central Deccan Plateau dry deciduous forests
  297: 'decan_norte_sal',            // North Deccan dry deciduous forests
  298: 'decan_sur_elefantes',        // South Deccan Plateau dry deciduous forests
  315: 'matorral_espinoso_decan',    // Deccan thorn scrub forests — bioma 13, llega a Jaffna

  // La llanura indogangética y el Brahmaputra
  222: 'valle_brahmaputra',          // Brahmaputra Valley semi-evergreen forests
  238: 'gangetica_inferior',         // Lower Gangetic Plains moist deciduous forests
  287: 'gangetica_superior',         // Upper Gangetic Plains moist deciduous forests
  282: 'pantanos_sundarbans',        // Sundarbans freshwater swamp forests
  323: 'manglares_sundarbans',       // Sundarbans mangroves — bioma 14, el único del bloque

  // Indochina — Irrawaddy, Chao Phraya, Mekong y río Rojo
  234: 'pantanos_irrawaddy',         // Irrawaddy freshwater swamp forests
  235: 'irrawaddy_deciduo',          // Irrawaddy moist deciduous forests
  294: 'bosques_secos_irrawaddy',    // Irrawaddy dry forests — bioma 2
  224: 'pantanos_chao_phraya',       // Chao Phraya freshwater swamp forests
  225: 'chao_phraya_deciduo',        // Chao Phraya lowland moist deciduous forests
  285: 'pantanos_tonle_sap',         // Tonle Sap freshwater swamp forests
  286: 'pantanos_tonle_sap_mekong_turba', // Tonle Sap-Mekong peat swamp forests — la turba, no el agua dulce
  266: 'pantanos_rio_rojo',          // Red River freshwater swamp forests

  // La Sonda — Sumatra, Java, Bali y el suroeste de Borneo
  278: 'sumatra_bajo',               // Sumatran lowland rain forests
  279: 'sumatra_montano',            // Sumatran montane rain forests
  277: 'pantanos_sumatra',           // Sumatran freshwater swamp forests
  280: 'pantanos_turba_sumatra',    // Sumatran peat swamp forests — la turba, no el agua dulce
  // El id decia `pinar_toba` y el 305 no es el lago: el 56 % de su superficie
  // esta en Aceh, a 286 y 391 km, el 28 % al sur del ecuador en Barisan cerca
  // del Kerinci, y solo el 16 % a menos de 120 km del lago. Medido contra el
  // poligono el 22/11/2026. El nombre viejo atrajo practicas del Toba en cuatro
  // lotes seguidos; ver la ficha.
  305: 'pinar_sumatra',              // Sumatran tropical pine forests
  289: 'java_occidental_bajo',       // Western Java rain forests
  230: 'java_oriental_bali_bajo',    // Eastern Java-Bali rain forests
  288: 'java_bali_montano',          // Western Java montane rain forests
  229: 'java_bali_montano',          // Eastern Java-Bali montane rain forests
  273: 'pantanos_borneo_suroeste',   // Southwest Borneo freshwater swamp forests
  221: 'pantanos_turba_borneo',      // Borneo peat swamp forests — la turba de la costa
                                     // y de los lagos, no las cúpulas de Kalimantan central

  // La península malaya: entra sólo la turbera, que es la que corrige el número
  264: 'pantanos_turba_malaca',      // Peninsular Malaysian peat swamp forests

  // Indochina continental — el bloque del 14/12/2026, que entró por cobertura
  223: 'cardamomo_camboya',             // Cardamom Mountains rain forests
  226: 'chin_arakan_montano',           // Chin Hills-Arakan Yoma montane forests
  237: 'kayah_karen_montano',           // Kayah-Karen montane rain forests
  239: 'luang_prabang_montano',         // Luang Prabang montane rain forests
  250: 'myanmar_costero',               // Myanmar coastal rain forests
  255: 'annamitas_norte',               // Northern Annamites rain forests
  256: 'indochina_norte_subtropical',   // Northern Indochina subtropical forests
  257: 'khorat_norte_deciduo',          // Northern Khorat Plateau moist deciduous forests
  258: 'tailandia_laos_deciduo',        // Northern Thailand-Laos moist deciduous forests
  259: 'triangulo_norte_subtropical',   // Northern Triangle subtropical forests
  260: 'vietnam_norte_bajo',            // Northern Vietnam lowland rain forests
  272: 'annamitas_sur_montano',         // Southern Annamites montane rain forests
  284: 'tenasserim_tailandia_sur',      // Tenasserim-South Thailand semi-evergreen rain forests
  291: 'indochina_central_seco',        // Central Indochina dry forests — bioma 2
  299: 'indochina_sureste_siempreverde_seco', // Southeast Indochina dry evergreen forests — bioma 2
  300: 'vietnam_sur_seco',              // Southern Vietnam lowland dry forests — bioma 2
  319: 'manglares_indochina',           // Indochina mangroves — bioma 14, IM1402
  321: 'manglares_costa_myanmar',       // Myanmar Coast mangroves — bioma 14, IM1404

  // Filipinas
  241: 'luzon_bajo',                 // Luzon rain forests
  240: 'luzon_montano',              // Luzon montane rain forests
  303: 'pinar_luzon',                // Luzon tropical pine forests
  248: 'mindoro',                    // Mindoro rain forests
  231: 'negros_panay',               // Greater Negros-Panay rain forests
  246: 'mindanao_montano',           // Mindanao montane rain forests
  247: 'mindanao_visayas_oriental',  // Mindanao-Eastern Visayas rain forests

  // India y Nepal — el Decán, la costa y las islas del golfo de Bengala
  218: 'andaman_selvas',                   // Andaman Islands rain forests
  252: 'nicobar_selvas',                   // Nicobar Islands rain forests
  228: 'decan_este_humedo',                // East Deccan moist deciduous forests
  242: 'costa_malabar_humedo',             // Malabar Coast moist forests
  243: 'maldivas_laquedivas_chagos',       // Maldives-Lakshadweep-Chagos Archipelago tropical moist forests
  261: 'odisha_semisiempreverde',          // Orissa semi-evergreen forests
  292: 'chota_nagpur_seco',                // Chhota-Nagpur dry deciduous forests — bioma 2
  293: 'decan_este_siempreverde_seco',     // East Deccan dry-evergreen forests — bioma 2
  295: 'kathiawar_gir_seco',               // Khathiar-Gir dry deciduous forests — bioma 2
  296: 'narmada_seco',                     // Narmada Valley dry deciduous forests — bioma 2
  316: 'manglares_godavari_krishna',       // Godavari-Krishna mangroves — bioma 13 en RESOLVE, IM1401

  // El noroeste seco: India y Pakistán
  312: 'rann_kutch',                       // Rann of Kutch seasonal salt marsh — bioma 9
  314: 'aravalli_matorral_espinoso',       // Aravalli west thorn scrub forests — bioma 13, IM1303
  317: 'desierto_valle_indo',              // Indus Valley desert — bioma 13
  318: 'desierto_thar',                    // Thar desert — bioma 13

  // El Himalaya y el noreste de la India
  233: 'himalaya_subtropical_latifoliado', // Himalayan subtropical broadleaf forests
  244: 'meghalaya_subtropical',            // Meghalaya subtropical forests
  249: 'mizoram_manipur_kachin',           // Mizoram-Manipur-Kachin rain forests
  302: 'himalaya_pinar_subtropical',       // Himalayan subtropical pine forests — bioma 3
  304: 'pinar_noreste_india_myanmar',      // Northeast India-Myanmar pine forests — bioma 3
  306: 'himalaya_este_latifoliado',        // Eastern Himalayan broadleaf forests — bioma 4
  307: 'triangulo_norte_templado',         // Northern Triangle temperate forests — bioma 4
  308: 'himalaya_oeste_latifoliado',       // Western Himalayan broadleaf forests — bioma 4
  309: 'himalaya_este_subalpino',          // Eastern Himalayan subalpine conifer forests — bioma 5
  310: 'himalaya_oeste_subalpino',         // Western Himalayan subalpine conifer forests — bioma 5
  311: 'terai_duar',                       // Terai-Duar savanna and grasslands — bioma 7

  // China, Taiwán y las islas del Japón
  236: 'jiangnan_siempreverde',            // Jian Nan subtropical evergreen forests
  232: 'hainan_monzonico',                 // Hainan Island monsoon rain forests
  268: 'sur_china_vietnam_subtropical',    // South China-Vietnam subtropical evergreen forests
  283: 'taiwan_subtropical',               // Taiwan subtropical evergreen forests
  269: 'taiwan_sur_monzonico',             // South Taiwan monsoon rain forests
  251: 'nansei_islas',                     // Nansei Islands subtropical evergreen forests
  267: 'mar_china_islas',                  // South China Sea Islands

  // La Sonda: península malaya, Borneo, Sumatra y las islas
  263: 'malasia_peninsular_montano',       // Peninsular Malaysian montane rain forests
  265: 'malasia_peninsular_selvas',        // Peninsular Malaysian rain forests
  219: 'borneo_tierras_bajas',             // Borneo lowland rain forests
  220: 'borneo_montano',                   // Borneo montane rain forests
  281: 'sundaland_kerangas',               // Sundaland heath forests
  313: 'kinabalu_alpino',                  // Kinabalu montane alpine meadows — bioma 10
  245: 'mentawai_selvas',                  // Mentawai Islands rain forests
  227: 'christmas_cocos',                  // Christmas and Cocos Islands tropical forests
  322: 'manglares_plataforma_sonda',       // Sunda Shelf mangroves — bioma 14, sin ficha de WWF

  // Filipinas, las que faltaban
  262: 'palawan_selvas',                   // Palawan rain forests
  276: 'sulu_selvas',                      // Sulu Archipelago rain forests
};

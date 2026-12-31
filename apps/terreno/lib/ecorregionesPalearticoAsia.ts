/**
 * ECO_ID de RESOLVE que caen en el Paleártico asiático.
 *
 * ESCRITO A MANO. Son 28 ECO_ID para 28 fichas, y la tabla creció en cuatro
 * tandas, cada una por la misma razón: la ecorregión que faltaba para cerrar
 * un bioma en el mundo entero estaba en Asia y ninguna de las diez tablas
 * existentes la cubría.
 *
 * 1. **Cinco del bioma 9** (pastizal y sabana inundable), 18/12/2026, que son
 *    las que lo cerraron. Los otros ECO_ID del bioma 9 paleártico ya estaban
 *    repartidos por región —el delta del Nilo (744) y los chotts y sebkhas
 *    (745) en el norte de África, las marismas de Mesopotamia (747) en Medio
 *    Oriente, la estepa póntica (735) en la Unión Europea y sus asociados—,
 *    así que no se repiten acá.
 * 2. **Nueve del bioma 6** (boreal y taiga), 19/12/2026, que son todas las que
 *    el bioma tiene en el mundo: la taiga es paleártica y neártica, y las
 *    neárticas ya estaban en las tablas de América y de Canadá.
 * 3. **Cuatro del bioma 5** (conífera templada), 21/12/2026: el Altái, el
 *    Khangai, el Sayán y el Tian Shan. Las catorce que le faltaban al bioma 5
 *    eran todas paleárticas y todas asiáticas; estas cuatro son las de Asia
 *    interior.
 * 4. **Las otras diez del bioma 5**, 30/12/2026: el Gran Khingan, el este
 *    afgano, el Helan, el Hengduan, Hokkaido, Honshu, el Himalaya nororiental,
 *    las gargantas del Nujiang y el Lancang, el Qilian y el Qionglai-Minshan.
 *    Con ellas el bioma queda cerrado: 47 ecorregiones, 47 con ficha.
 *
 * El alcance —qué cuenta como Paleártico asiático— es una decisión, no un dato,
 * así que queda escrita, y con cada tanda se amplió: arrancó en el noreste de
 * China (Heilongjiang, Jilin y la costa de Shandong y Jiangsu) con el Lejano
 * Oriente ruso que linda con él (Amur, Jabárovsk y Primorie), sumó Siberia
 * entera y Kamchatka con el bioma 6, después la montaña de Asia interior —el
 * Altái en los cuatro países que lo comparten, el Khangai mongol, el Sayán y
 * el Tian Shan entre Kirguistán, Kazajistán y Xinjiang—, y ahora la montaña con
 * bosque del oeste y el norte de China, el este de Afganistán con Baluchistán,
 * Hokkaido y las sierras del norte de Honshu. **De Japón, el Tíbet y China
 * entró sólo lo que es conífera de montaña**: los bosques de hoja ancha, las
 * praderas de altura y los desiertos de esos países siguen sin ficha, igual
 * que Corea. El Himalaya se parte entre dos tablas y no por gusto: RESOLVE pone
 * los bosques subalpinos del este (309) en el reino indomalayo, y los del
 * nordeste (702) en el paleártico. Ampliarla es la forma de seguir.
 *
 * Cada ficha dice contra qué puntos se verificó su polígono. Un hallazgo de
 * método del lote del bioma 5 vale para toda ecorregión de piso altitudinal:
 * **el centro geométrico de un parche no está necesariamente adentro**. El del
 * parche ruso del 690 devuelve 749, pradera alpina del Altái, porque el parche
 * es un anillo alrededor de la alta montaña; los puntos de medición de esas
 * cuatro fichas se eligieron maximizando la distancia al contorno y después se
 * verificaron uno por uno contra el FeatureServer.
 *
 * Y uno del lote del 30/12/2026, que es la otra cara de lo mismo: **el nombre
 * de una ecorregión no dice dónde está**. En seis de las diez no
 * describe lo que hay adentro, y está medido: la sierra Dzhagdy queda afuera
 * de la que la nombra, un tercio del «este afgano» es Pakistán, el bosque del
 * Helan es el 4,4 % de su polígono, casi la mitad de la «montaña» de Hokkaido
 * está por debajo de los 300 metros, seis parches de «Honshu» están en
 * Hokkaido, y más de la mitad de «los montes Qilian» está en Gannan. Por eso las diez dicen
 * primero qué hay adentro del polígono y recién después qué describe la
 * fuente. El detalle está en `_research/_encargos/NOTAS_CONIFERAS_BIOMA5.md`.
 */

export const ECO_ID_PALEARTICO_ASIA: Record<number, string> = {
  // Bioma 6 (boreal / taiga): las nueve palearticas, 19/12/2026.
  // El 719 son los Urales, que son el limite entre Europa y Asia; vive en
  // esta tabla porque el resto del lote es asiatico y la bioregion PA8 que
  // la fuente le asigna cruza los dos continentes.
  710: 'taiga_siberiana_oriental',     // East Siberian taiga
  712: 'kamchatka_taiga_coniferas',    // Kamchatka taiga
  713: 'kamchatka_kuriles_praderas',   // Kamchatka-Kurile meadows
  714: 'taiga_siberiana_nororiental',  // Northeast Siberian taiga
  715: 'ojotsk_manchuria_taiga',       // Okhotsk-Manchurian taiga
  716: 'sajalin_taiga',                // Sakhalin Island taiga
  718: 'transbaikal_coniferas',        // Trans-Baikal conifer forests
  719: 'urales_bosque_montano',        // Urals montane forest and taiga
  720: 'taiga_siberiana_occidental',   // West Siberian taiga

  // Bioma 5 (conifera templada): las cuatro de Asia interior, 21/12/2026.
  690: 'altai_bosque_estepa_montano',  // Altai montane forest and forest steppe
  700: 'khangai_coniferas',            // Khangai Mountains conifer forests
  707: 'sayan_coniferas_montano',      // Sayan montane conifer forests
  709: 'tian_shan_coniferas_montano',  // Tian Shan montane conifer forests

  // Bioma 5: las diez que lo cierran en el mundo, 30/12/2026.
  693: 'da_hinggan_alerce',              // Da Hinggan-Dzhagdy Mountains conifer forests
  694: 'afganistan_coniferas_montano',   // East Afghan montane conifer forests
  696: 'helan_coniferas_montano',        // Helanshan montane conifer forests
  697: 'hengduan_coniferas_subalpino',   // Hengduan Mountains subalpine conifer forests
  698: 'hokkaido_coniferas_montano',     // Hokkaido montane conifer forests
  699: 'honshu_coniferas_alpino',        // Honshu alpine conifer forests
  702: 'himalaya_nororiental_coniferas', // Northeast Himalayan subalpine conifer forests
  704: 'nujiang_lancang_coniferas',      // Nujiang Langcang Gorge alpine conifer and mixed forests
  705: 'qilian_coniferas',               // Qilian Mountains conifer forests
  706: 'qionglai_minshan_coniferas',     // Qionglai-Minshan conifer forests

  741: 'amur_estepa_pradera',            // Amur meadow steppe
  742: 'bohai_pradera_salina',           // Bohai Sea saline meadow
  743: 'nenjiang_pastizal',              // Nenjiang River grassland
  746: 'khanka_praderas',                // Suiphun-Khanka meadows and forest meadows
  748: 'mar_amarillo_pradera_salina',    // Yellow Sea saline meadow
};

/**
 * ECO_ID de RESOLVE que caen en el Paleártico asiático.
 *
 * ESCRITO A MANO. Son 18 ECO_ID para 18 fichas, y la tabla creció en tres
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
 *    son todas paleárticas y todas asiáticas; estas cuatro son las de Asia
 *    interior y quedan diez.
 *
 * El alcance —qué cuenta como Paleártico asiático— es una decisión, no un dato,
 * así que queda escrita, y con cada tanda se amplió: arrancó en el noreste de
 * China (Heilongjiang, Jilin y la costa de Shandong y Jiangsu) con el Lejano
 * Oriente ruso que linda con él (Amur, Jabárovsk y Primorie), sumó Siberia
 * entera y Kamchatka con el bioma 6, y ahora suma la montaña de Asia interior:
 * el Altái en los cuatro países que lo comparten, el Khangai mongol, el Sayán
 * y el Tian Shan entre Kirguistán, Kazajistán y Xinjiang. Siguen afuera el
 * Tíbet, el Himalaya —que es indomalayo en RESOLVE y ya tiene tabla propia—,
 * Japón, Corea y el grueso de China. Ampliarla es la forma de seguir.
 *
 * Cada ficha dice contra qué puntos se verificó su polígono. Un hallazgo de
 * método del lote del bioma 5 vale para toda ecorregión de piso altitudinal:
 * **el centro geométrico de un parche no está necesariamente adentro**. El del
 * parche ruso del 690 devuelve 749, pradera alpina del Altái, porque el parche
 * es un anillo alrededor de la alta montaña; los puntos de medición de esas
 * cuatro fichas se eligieron maximizando la distancia al contorno y después se
 * verificaron uno por uno contra el FeatureServer.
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

  741: 'amur_estepa_pradera',            // Amur meadow steppe
  742: 'bohai_pradera_salina',           // Bohai Sea saline meadow
  743: 'nenjiang_pastizal',              // Nenjiang River grassland
  746: 'khanka_praderas',                // Suiphun-Khanka meadows and forest meadows
  748: 'mar_amarillo_pradera_salina',    // Yellow Sea saline meadow
};

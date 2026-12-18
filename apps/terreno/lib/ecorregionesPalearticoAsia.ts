/**
 * ECO_ID de RESOLVE que caen en el Paleártico asiático.
 *
 * ESCRITO A MANO. Son 5 ECO_ID para 5 fichas, y la tabla se abrió por una razón
 * concreta: las cinco ecorregiones que faltaban para cerrar el bioma 9 en el
 * mundo son todas del este de Asia y ninguna de las diez tablas existentes las
 * cubría. Los otros ECO_ID del bioma 9 paleártico ya estaban repartidos por
 * región —el delta del Nilo (744) y los chotts y sebkhas (745) en el norte de
 * África, las marismas de Mesopotamia (747) en Medio Oriente, la estepa póntica
 * (735) en la Unión Europea y sus asociados—, así que no se repiten acá.
 *
 * El alcance —qué cuenta como Paleártico asiático— es una decisión, no un dato,
 * así que queda escrita: por ahora, el noreste de China (Heilongjiang, Jilin y
 * la costa de Shandong y Jiangsu) y el Lejano Oriente ruso que linda con él
 * (Amur, Jabárovsk y Primorie). Es deliberadamente angosto. No entran todavía
 * Siberia, Asia central, Mongolia interior ni el Tíbet, que son los bloques
 * grandes que le faltan al reino: el Paleártico va 94 de 205 y la mayor parte
 * de lo que falta está ahí. Esta tabla se abrió para cinco fichas del bioma 9,
 * no para declarar cubierta media Asia, y ampliarla es la forma de seguir.
 *
 * Dos de las cinco cruzan la frontera chino-rusa (741 y 746) y las otras tres
 * son enteramente chinas (742, 743, 748). Las cinco fueron verificadas por
 * punto contra el FeatureServer de RESOLVE, con 25 consultas sobre los centros
 * de parche medidos y los sitios que nombra la fuente; el detalle de cuáles
 * cayeron adentro y cuáles no está en cada ficha.
 */

export const ECO_ID_PALEARTICO_ASIA: Record<number, string> = {
  741: 'amur_estepa_pradera',            // Amur meadow steppe
  742: 'bohai_pradera_salina',           // Bohai Sea saline meadow
  743: 'nenjiang_pastizal',              // Nenjiang River grassland
  746: 'khanka_praderas',                // Suiphun-Khanka meadows and forest meadows
  748: 'mar_amarillo_pradera_salina',    // Yellow Sea saline meadow
};

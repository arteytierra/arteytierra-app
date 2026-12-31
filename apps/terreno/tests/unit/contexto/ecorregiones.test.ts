import { describe, it, expect } from 'vitest';
import { textoDeAviso } from '@/lib/aviso';
import {
  BIOMAS_RESOLVE, ECO_ID_A_FICHA, ECO_ID_SUDAMERICA, ECO_ID_RESTO_DEL_MUNDO,
  biomaGlobal, fichaDeEcorregion, enSudamerica,
  type Ecorregion,
} from '@/lib/ecorregiones';
import { resolverBioma, determinarBioma, fichaPorId, BIOMAS } from '@/lib/contexto';
import { BIOMAS_REGIONALES, BIOMAS_REGIONALES_CURADAS } from '@/lib/biomasRegionales';
import { ECO_ID_INDOMALAYA } from '@/lib/ecorregionesIndomalaya';
import { BIOMAS_REGIONALES_AMERICA } from '@/lib/biomasRegionalesAmerica';
import { BIOMAS_REGIONALES_CANADA } from '@/lib/biomasRegionalesCanada';
import { BIOMAS_REGIONALES_EUROPA } from '@/lib/biomasRegionalesEuropa';
import { BIOMAS_REGIONALES_AFRICA, BIOMAS_REGIONALES_AUSTRALASIA, BIOMAS_REGIONALES_EUROPA_UE, BIOMAS_REGIONALES_INDOMALAYA, BIOMAS_REGIONALES_MEDIO_ORIENTE, BIOMAS_REGIONALES_NORTE_AFRICA, BIOMAS_REGIONALES_PALEARTICO_ASIA } from '@/lib/biomasRegionales';
import { BIOMAS_REGIONALES_SUDAMERICA } from '@/lib/biomasRegionalesSudamerica';
import { BIOMAS_GLOBALES } from '@/lib/biomasGlobales';
import type { Koppen } from '@/lib/clima';

const k = (codigo: string, descripcion = 'clima'): Koppen => ({ codigo, descripcion } as Koppen);

/** Ecorregión de prueba, con los valores que devuelve RESOLVE. */
const E = (eco_id: number, eco_name: string, bioma_num: number, bioma_name = 'x'): Ecorregion =>
  ({ eco_id, eco_name, bioma_num, bioma_name });

describe('tabla de biomas RESOLVE', () => {
  it('cubre los 14 biomas más roca y hielo', () => {
    for (let n = 1; n <= 14; n++) expect(biomaGlobal(n), `bioma ${n}`).not.toBeNull();
    expect(biomaGlobal(98)).not.toBeNull();
    expect(biomaGlobal(0)).toBeNull();
  });

  it('cada bioma global tiene su ficha escrita', () => {
    for (const [num, b] of Object.entries(BIOMAS_RESOLVE)) {
      expect(fichaPorId(b.id), `bioma ${num} → ${b.id}`).not.toBeNull();
    }
  });

  it('no repite ids de bioma global', () => {
    const ids = Object.values(BIOMAS_RESOLVE).map(b => b.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('catálogos de fichas', () => {
  it('la clave de cada ficha coincide con su id', () => {
    for (const [clave, f] of Object.entries({ ...BIOMAS, ...BIOMAS_REGIONALES, ...BIOMAS_GLOBALES })) {
      expect(f.id, clave).toBe(clave);
    }
  });

  it('ningún id se repite entre los tres catálogos', () => {
    const ids = [
      ...Object.keys(BIOMAS),
      ...Object.keys(BIOMAS_REGIONALES),
      ...Object.keys(BIOMAS_GLOBALES),
    ];
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('toda ficha tiene texto y al menos una fuente', () => {
    for (const f of Object.values({ ...BIOMAS, ...BIOMAS_REGIONALES, ...BIOMAS_GLOBALES })) {
      expect(f.nombre.length, f.id).toBeGreaterThan(3);
      expect(f.resumen.length, f.id).toBeGreaterThan(40);
      expect(f.vegetacion.length, f.id).toBeGreaterThan(20);
      expect(f.fauna.length, f.id).toBeGreaterThan(20);
      expect(f.suelos.length, f.id).toBeGreaterThan(20);
      expect(f.color, f.id).toMatch(/^#[0-9A-Fa-f]{6}$/);
      expect(f.fuentes.length, f.id).toBeGreaterThan(0);
      for (const fuente of f.fuentes) expect(fuente.url, f.id).toMatch(/^https:\/\//);
    }
  });

  it('ningún texto de ficha lleva Markdown', () => {
    // `DatoLinea` en ContextoPanel y la tabla de InformeView renderizan el
    // texto plano, así que un `**así**` se le muestra al usuario con los
    // asteriscos puestos, en pantalla y en el informe impreso. Pasó: doce
    // fichas de Indomalaya lo tuvieron en producción, y se escribieron así
    // porque el que las redactó estaba escribiendo prosa, no Markdown, y el
    // énfasis salió solo. Para énfasis no hay recurso; para un término en otro
    // idioma, las comillas angulares que el catálogo ya usa.
    //
    // El guión bajo no entra en la lista a propósito: aparece en `ECO_ID`, que
    // es el nombre real del identificador de RESOLVE y se muestra así.
    for (const f of Object.values({ ...BIOMAS, ...BIOMAS_REGIONALES, ...BIOMAS_GLOBALES })) {
      const textos = [f.nombre, f.resumen, f.vegetacion, f.fauna, f.suelos,
        ...(f.aptitud ?? []).map(a => a.razon)];
      for (const t of textos) expect(t, f.id).not.toMatch(/[*`]/);
    }
  });

  it('toda ficha regional trae especies, salvo una y con motivo', () => {
    // 22 escritas a mano + 57 americanas + 10 canadienses + 8 europeas
    // + 28 de la UE y sus asociados + 28 de Medio Oriente + 14 del norte de
    // África mediterráneo + 102 de Indomalaya + 2 de Australasia
    // + 47 sudamericanas + 3 del África tropical y austral.
    //
    // Las de Indomalaya eran 58 hasta el 15/12/2026, cuando entraron las 44
    // que faltaban para cubrir el reino entero.
    //
    // Las americanas eran 53 hasta el 23/11/2026, cuando
    // `california_klamath_sierra_valle` se partió en las cinco ecorregiones que
    // cubría. No entró ningún ECO_ID nuevo: son los mismos cinco repartidos.
    //
    // Y el 30/12/2026 entraron las diez que cierran el bioma 5 (372 → 382).
    expect(Object.keys(BIOMAS_REGIONALES)).toHaveLength(382);

    // La única excepción: la ficha de WWF de IM0108 no nombra ninguna planta
    // con nombre científico, y deducirla de las ecorregiones vecinas sería
    // inventar. Si aparece una fuente que las nombre hay que sacarla de acá a
    // mano: el test obliga a decidirlo, no deja que pase de largo.
    const SIN_ESPECIES = new Set(['chao_phraya_deciduo']);
    for (const f of Object.values(BIOMAS_REGIONALES)) {
      if (SIN_ESPECIES.has(f.id)) { expect(f.especies, f.id).toEqual([]); continue; }
      expect(f.especies.length, f.id).toBeGreaterThan(0);
    }
  });

  it('las escritas a mano traen saberes y las generadas los dejan vacíos', () => {
    // No es una omisión: los saberes de estas regiones son subnacionales y
    // necesitan geometría con procedencia y licencia. Atribuirlos a una
    // ecorregión entera sería inventar quién practica qué y dónde.
    for (const f of Object.values(BIOMAS_REGIONALES_CURADAS)) {
      expect(f.saberes.length, f.id).toBeGreaterThan(0);
    }
    for (const f of Object.values({ ...BIOMAS_REGIONALES_AFRICA, ...BIOMAS_REGIONALES_AMERICA, ...BIOMAS_REGIONALES_AUSTRALASIA, ...BIOMAS_REGIONALES_CANADA, ...BIOMAS_REGIONALES_EUROPA, ...BIOMAS_REGIONALES_EUROPA_UE, ...BIOMAS_REGIONALES_INDOMALAYA, ...BIOMAS_REGIONALES_MEDIO_ORIENTE, ...BIOMAS_REGIONALES_NORTE_AFRICA, ...BIOMAS_REGIONALES_PALEARTICO_ASIA, ...BIOMAS_REGIONALES_SUDAMERICA })) {
      expect(f.saberes, f.id).toEqual([]);
    }
  });

  it('los doce bloques de fichas regionales son disjuntos', () => {
    // Se unen con spread: un id repetido ganaría en silencio y dejaría la otra
    // ficha muerta sin que falle nada.
    const bloques = [BIOMAS_REGIONALES_CURADAS, BIOMAS_REGIONALES_AFRICA, BIOMAS_REGIONALES_AMERICA, BIOMAS_REGIONALES_AUSTRALASIA, BIOMAS_REGIONALES_CANADA, BIOMAS_REGIONALES_EUROPA, BIOMAS_REGIONALES_EUROPA_UE, BIOMAS_REGIONALES_INDOMALAYA, BIOMAS_REGIONALES_MEDIO_ORIENTE, BIOMAS_REGIONALES_NORTE_AFRICA, BIOMAS_REGIONALES_PALEARTICO_ASIA, BIOMAS_REGIONALES_SUDAMERICA];
    const ids = bloques.flatMap(b => Object.keys(b));
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.length).toBe(Object.keys(BIOMAS_REGIONALES).length);
  });

  it('las fichas globales no atribuyen saberes ni especies a nadie', () => {
    // A escala de bioma, una lista de especies o de prácticas sólo sería cierta
    // en una región. Dejarlas vacías es la garantía de que no inventamos.
    for (const f of Object.values(BIOMAS_GLOBALES)) {
      expect(f.saberes, f.id).toEqual([]);
      expect(f.especies, f.id).toEqual([]);
    }
  });

  it('no quedan saberes cubanos en fichas que sólo se activan en Puerto Rico', () => {
    const caribe = [BIOMAS_REGIONALES.bosque_humedo_tropical_caribeno!, BIOMAS_REGIONALES.matorral_seco_caribeno!];
    for (const f of caribe) {
      for (const s of f.saberes) expect(s.cultura, f.id).not.toMatch(/cuba/i);
    }
  });
});

describe('lista blanca de ecorregiones', () => {
  it('toda ecorregión curada apunta a una ficha que existe', () => {
    // 109 sudamericanas + 458 del resto del mundo, de las 846 de RESOLVE.
    expect(Object.keys(ECO_ID_SUDAMERICA)).toHaveLength(109);
    expect(Object.keys(ECO_ID_RESTO_DEL_MUNDO)).toHaveLength(458);
    for (const [eco, id] of Object.entries(ECO_ID_A_FICHA)) {
      expect(fichaPorId(id), `ECO_ID ${eco} → ${id}`).not.toBeNull();
    }
  });

  it('el ECO_ID 0 no es de Alaska: es la roca y el hielo de todo el planeta', () => {
    // RESOLVE usa ECO_ID 0 / BIOME_NUM 98 para 'Rock and Ice' en cualquier
    // continente. Mientras estuvo mapeado a la ficha de Alaska, un glaciar
    // andino o alpino salía descrito con la tundra de Beringia.
    expect(fichaDeEcorregion(0)).toBeNull();

    const hielos: Array<[string, number, number]> = [
      ['Ventisquero Negro, Andes',  -41.2, -71.8],
      ['Aletsch, Alpes',             46.5,   8.0],
      ['Casquete de Groenlandia',    72.0, -40.0],
      ['Denali, Alaska',             63.1,-151.0],
    ];
    for (const [donde, lat, lng] of hielos) {
      // Tal cual responde el FeatureServer: BIOME_NUM 11 y BIOME_NAME 'N/A'.
      const r = resolverBioma(k('ET'), lat, lng, 3000, E(0, 'Rock and Ice', 11, 'N/A'));
      expect(r.ficha?.id, donde).toBe('resolve_roca_hielo');
      expect(r.fuente, donde).toBe('bioma_global');
    }
  });
  it('Canadá y Groenlandia quedaron cubiertos: los 22 ECO_ID del norte tienen ficha', () => {
    // Estos 22 salieron de enumerar contra el FeatureServer todas las
    // ecorregiones de la envolvente canadiense y restar las que ya tenían
    // ficha. El paquete de Norteamérica declaraba '0 ECO_ID faltantes' con
    // todos ellos afuera, porque esa cuenta se hacía contra su propia lista.
    const norte: Array<[number, string]> = [
      [335, 'san_lorenzo_tierras_bajas'],
      [345, 'columbia_britanica_interior'],
      [350, 'columbia_britanica_interior'],
      [355, 'columbia_britanica_interior'],
      [362, 'okanagan_bosque_seco'],
      [365, 'haida_gwaii_hipermaritimo'],
      [370, 'escudo_canadiense_boreal'],
      [373, 'escudo_canadiense_boreal'],
      [377, 'escudo_canadiense_boreal'],
      [374, 'taiga_canadiense_permafrost'],
      [378, 'taiga_canadiense_permafrost'],
      [379, 'taiga_canadiense_permafrost'],
      [381, 'taiga_canadiense_permafrost'],
      [382, 'taiga_canadiense_permafrost'],
      [383, 'taiga_canadiense_permafrost'],
      [412, 'alto_artico_desierto_polar'],
      [413, 'tundra_artica_canadiense'],
      [414, 'tundra_artica_canadiense'],
      [415, 'montana_artica_baffin_torngat'],
      [421, 'montana_artica_baffin_torngat'],
      [417, 'groenlandia_kalaallit_nunaat'],
      [418, 'groenlandia_kalaallit_nunaat'],
    ];
    for (const [eco, ficha] of norte) expect(fichaDeEcorregion(eco), String(eco)).toBe(ficha);
  });

  it('el Okanagan deja de salir como coníferas templadas genéricas', () => {
    // El caso concreto que motivó el lote: una de las zonas frutícolas y
    // vitícolas más conocidas del continente recibía la ficha de bioma global.
    const r = resolverBioma(k('Dfb'), 49.9, -119.5, 400, E(362, 'Okanogan dry forests', 5, 'Temperate Conifer Forests'));
    expect(r.ficha?.id).toBe('okanagan_bosque_seco');
    expect(r.fuente).toBe('ecorregion');
  });

  it('la UE y sus asociados quedaron cubiertos: los 34 ECO_ID tienen ficha', () => {
    // Misma historia que Canadá: la lista salió de enumerar contra RESOLVE, no
    // de la lista de "fuera de alcance" del paquete, que decía 15.
    const ue: Array<[number, string]> = [
      [675, 'po_llanura_aluvial'],
      [644, 'apeninos_montano'], [802, 'apeninos_montano'],
      [795, 'mediterraneo_italiano_insular'], [806, 'mediterraneo_italiano_insular'],
      [660, 'dinaricos_karst'],
      [794, 'iliria_adriatico'],
      [646, 'balcanes_mixto'],
      [678, 'montana_balcanica_sur'], [801, 'montana_balcanica_sur'],
      [647, 'baltico_morrena'],
      [679, 'sarmatico_boreonemoral'],
      [692, 'carpatos_montano'],
      [735, 'estepa_pontica_chernozem'],
      [661, 'estepa_forestal_este'],
      [658, 'crimea_submediterraneo'],
      [665, 'euxino_colquico'],
      [650, 'caucaso_mixto'],
      [812, 'kura_semidesierto'],
      [708, 'costa_conifera_escandinava'],
      [780, 'abedular_montano_escandinavo'],
      [711, 'islandia_abedular'],
      [785, 'egeo_esclerofilo'],
      [789, 'creta_mediterranea'],
      [790, 'chipre_troodos'],
      [791, 'mediterraneo_oriental_conifera'],
      [786, 'tauro_conifera_montana'], [804, 'tauro_conifera_montana'],
      [703, 'ponto_anatolia_norte'],
      [652, 'meseta_anatolia_estepa'], [725, 'meseta_anatolia_estepa'],
      [662, 'anatolia_oriental_montana'], [727, 'anatolia_oriental_montana'],
      [688, 'zagros_estepa_forestal'],
    ];
    expect(ue).toHaveLength(34);
    for (const [eco, ficha] of ue) expect(fichaDeEcorregion(eco), String(eco)).toBe(ficha);
  });

  it('Medio Oriente quedó cubierto: los 31 ECO_ID tienen ficha', () => {
    // Mismo método que la UE: enumerar contra RESOLVE, no heredar una lista.
    const mo: Array<[number, string]> = [
      [56, 'arabia_sur_bosque_niebla'],
      [59, 'yemen_montana_aterrazada'], [108, 'yemen_montana_aterrazada'],
      [109, 'asir_altiplano_seco'],
      [107, 'tihama_costa_arida'],
      [105, 'socotra'],
      [840, 'hadramaut_meseta'],
      [115, 'mar_rojo_mangle'],
      [837, 'mar_rojo_escarpe'],
      [320, 'golfo_persico_mangle'],
      [811, 'golfo_llanura_costera'],
      [821, 'arabia_este_niebla'],
      [809, 'desierto_arabigo'],
      [810, 'nefud_rub_al_khali'],
      [831, 'desierto_norarabigo'],
      [832, 'harrat_basalto'],
      [722, 'hajar_falaj'], [723, 'hajar_falaj'],
      [739, 'estepa_siria_badia'],
      [830, 'mesopotamia_jazira'],
      [747, 'mesopotamia_marismas'],
      [649, 'hircania_caspio'],
      [695, 'elburz_estepa_forestal'],
      [815, 'caspio_llanura_desertica'],
      [756, 'kopet_dag'], [829, 'kopet_dag'],
      [813, 'badghyz_pistacho'],
      [757, 'kuh_rud_montano'],
      [820, 'kavir_cuencas_endorreicas'],
      [841, 'iran_sur_nubo_sindico'],
      [838, 'sistan_registan'],
    ];
    expect(mo).toHaveLength(31);
    for (const [eco, ficha] of mo) expect(fichaDeEcorregion(eco), String(eco)).toBe(ficha);
  });

  it('el norte de África mediterráneo quedó cubierto: los 14 ECO_ID tienen ficha', () => {
    // Cinco de estos —701, 797, 798, 833, 839— estaban declarados como fuera
    // de alcance mientras Europa era el límite. Ahora entran por derecho propio.
    const na: Array<[number, string]> = [
      [798, 'magreb_bosque_mediterraneo'],
      [797, 'magreb_estepa_alfa'],
      [701, 'atlas_conifera_montana'],
      [758, 'alto_atlas_enebro'],
      [744, 'nilo_delta'],
      [745, 'chotts_sebkhas'],
      [833, 'sahara_norte_estepa'],
      [845, 'sahara_occidental_erg'],
      [822, 'sahara_oriental'],
      [842, 'sahara_sur'],
      [839, 'sahara_costa_atlantica'],
      [846, 'ahaggar_tassili'],
      [844, 'uweinat_tibesti'],
      [836, 'mar_rojo_costa_desierto'],
    ];
    expect(na).toHaveLength(14);
    for (const [eco, ficha] of na) expect(fichaDeEcorregion(eco), String(eco)).toBe(ficha);
  });

  it('Indomalaya quedó cubierta: los 43 ECO_ID tienen ficha', () => {
    // Esta lista no salió de enumerar una envolvente como Canadá, la UE o el
    // norte de África: salió de buscar dónde el bioma global estaba diciendo
    // un número equivocado. Son 43 ECO_ID en 42 fichas —229 y 288 comparten
    // java_bali_montano— y el resto de Indomalaya sigue cayendo al bioma
    // global a propósito. Ver ecorregionesIndomalaya.ts.
    //
    // Al 12/11/2026 esta lista tenía 36 entradas y el mapa 43: las cinco que
    // entraron el 05 y el 06/11 —294, 315, 323, 280 y 286— nunca se agregaron
    // acá, así que el test afirmaba una cobertura vieja sin fallar, porque sólo
    // comprueba las que nombra. Van las cinco más las dos turberas del
    // 12/11/2026, y así el número del título vuelve a ser cierto.
    //
    // Las tres del Decán son las únicas de bioma seco y entraron después que
    // las otras 32, por otro motivo: no para corregir un número del bioma sino
    // porque cada una trae un dato medido adentro de su propia ecorregión. Ver
    // aptitudDecan.test.ts.
    const im: Array<[number, string]> = [
      [290, 'decan_central_hardwickia'],
      [297, 'decan_norte_sal'],
      [298, 'decan_sur_elefantes'],
      [253, 'ghats_norte_deciduo'],
      [254, 'ghats_norte_montano'],
      [270, 'ghats_sur_deciduo'],
      [271, 'ghats_sur_montano'],
      [274, 'sri_lanka_humedo_bajo'],
      [275, 'sri_lanka_montano'],
      [301, 'sri_lanka_zona_seca'],
      [222, 'valle_brahmaputra'],
      [238, 'gangetica_inferior'],
      [287, 'gangetica_superior'],
      [282, 'pantanos_sundarbans'],
      [234, 'pantanos_irrawaddy'],
      [235, 'irrawaddy_deciduo'],
      [224, 'pantanos_chao_phraya'],
      [225, 'chao_phraya_deciduo'],
      [285, 'pantanos_tonle_sap'],
      [266, 'pantanos_rio_rojo'],
      [278, 'sumatra_bajo'],
      [279, 'sumatra_montano'],
      [277, 'pantanos_sumatra'],
      [305, 'pinar_sumatra'],
      [289, 'java_occidental_bajo'],
      [230, 'java_oriental_bali_bajo'],
      [229, 'java_bali_montano'], [288, 'java_bali_montano'],
      [273, 'pantanos_borneo_suroeste'],
      [241, 'luzon_bajo'],
      [240, 'luzon_montano'],
      [303, 'pinar_luzon'],
      [248, 'mindoro'],
      [231, 'negros_panay'],
      [246, 'mindanao_montano'],
      [247, 'mindanao_visayas_oriental'],
      // Las del 05/11/2026: tres biomas distintos, y entraron para destrabar
      // prácticas del territorio ya verificadas que no tenían dónde montarse.
      [294, 'bosques_secos_irrawaddy'],
      [315, 'matorral_espinoso_decan'],
      [323, 'manglares_sundarbans'],
      // Las cuatro turberas de RESOLVE, que son todas de Indomalaya: las dos
      // del 06/11/2026 y las dos del 12/11/2026. Ojo con los nombres, porque
      // cada una tiene al lado un pantano de agua dulce que se llama casi
      // igual: 277 es «Sumatran freshwater swamp» y 280 «Sumatran peat swamp»;
      // 285 es «Tonle Sap freshwater swamp» y 286 «Tonle Sap-Mekong peat
      // swamp»; y el 273, «Southwest Borneo freshwater swamp», es el que se
      // queda con las cúpulas de turba de Kalimantan central que el 221 no
      // cubre.
      [280, 'pantanos_turba_sumatra'],
      [286, 'pantanos_tonle_sap_mekong_turba'],
      [221, 'pantanos_turba_borneo'],
      [264, 'pantanos_turba_malaca'],
      // Indochina continental, 14/12/2026. El código de WWF no se deduce del
      // ECO_ID —el desfase cambia a lo largo de la lista— y los 18 se
      // verificaron página por página; los dos manglares están en la serie
      // IM14xx y no en la IM01xx.
      [223, 'cardamomo_camboya'],
      [226, 'chin_arakan_montano'],
      [237, 'kayah_karen_montano'],
      [239, 'luang_prabang_montano'],
      [250, 'myanmar_costero'],
      [255, 'annamitas_norte'],
      [256, 'indochina_norte_subtropical'],
      [257, 'khorat_norte_deciduo'],
      [258, 'tailandia_laos_deciduo'],
      [259, 'triangulo_norte_subtropical'],
      [260, 'vietnam_norte_bajo'],
      [272, 'annamitas_sur_montano'],
      [284, 'tenasserim_tailandia_sur'],
      [291, 'indochina_central_seco'],
      [299, 'indochina_sureste_siempreverde_seco'],
      [300, 'vietnam_sur_seco'],
      [319, 'manglares_indochina'],
      [321, 'manglares_costa_myanmar'],
      // Las 44 del 15/12/2026, que cierran Indomalaya.
      [218, 'andaman_selvas'],
      [252, 'nicobar_selvas'],
      [228, 'decan_este_humedo'],
      [242, 'costa_malabar_humedo'],
      [243, 'maldivas_laquedivas_chagos'],
      [261, 'odisha_semisiempreverde'],
      [292, 'chota_nagpur_seco'],
      [293, 'decan_este_siempreverde_seco'],
      [295, 'kathiawar_gir_seco'],
      [296, 'narmada_seco'],
      [316, 'manglares_godavari_krishna'],
      [312, 'rann_kutch'],
      [314, 'aravalli_matorral_espinoso'],
      [317, 'desierto_valle_indo'],
      [318, 'desierto_thar'],
      [233, 'himalaya_subtropical_latifoliado'],
      [244, 'meghalaya_subtropical'],
      [249, 'mizoram_manipur_kachin'],
      [302, 'himalaya_pinar_subtropical'],
      [304, 'pinar_noreste_india_myanmar'],
      [306, 'himalaya_este_latifoliado'],
      [307, 'triangulo_norte_templado'],
      [308, 'himalaya_oeste_latifoliado'],
      [309, 'himalaya_este_subalpino'],
      [310, 'himalaya_oeste_subalpino'],
      [311, 'terai_duar'],
      [236, 'jiangnan_siempreverde'],
      [232, 'hainan_monzonico'],
      [268, 'sur_china_vietnam_subtropical'],
      [283, 'taiwan_subtropical'],
      [269, 'taiwan_sur_monzonico'],
      [251, 'nansei_islas'],
      [267, 'mar_china_islas'],
      [263, 'malasia_peninsular_montano'],
      [265, 'malasia_peninsular_selvas'],
      [219, 'borneo_tierras_bajas'],
      [220, 'borneo_montano'],
      [281, 'sundaland_kerangas'],
      [313, 'kinabalu_alpino'],
      [245, 'mentawai_selvas'],
      [227, 'christmas_cocos'],
      [322, 'manglares_plataforma_sonda'],
      [262, 'palawan_selvas'],
      [276, 'sulu_selvas'],
    ];
    expect(im).toHaveLength(105);
    for (const [eco, ficha] of im) expect(fichaDeEcorregion(eco), String(eco)).toBe(ficha);
  });

  it('ya no queda Indomalaya cayendo al bioma global', () => {
    // Acá estaban 304 y 307, los dos últimos ECO_ID indomalayos sin ficha
    // cuando entró el bloque de Indochina. Entraron el 15/12/2026 con las otras
    // 42 que faltaban. Lo que este test cuida ahora es lo contrario: que ningún
    // ECO_ID del reino vuelva a quedar sin ficha. Los 105 se toman del propio
    // polígono de RESOLVE (REALM «Indomalayan», sin el 320, que es de Medio
    // Oriente y tiene su ficha en otro mapa).
    for (const eco of [304, 307]) {
      expect(fichaDeEcorregion(eco), String(eco)).not.toBeNull();
    }
    expect(Object.keys(ECO_ID_INDOMALAYA)).toHaveLength(105);
  });

  it('Rusia, el Sahel y el Cuerno de África siguen afuera, y es a propósito', () => {
    // Entran en las cajas de la enumeración por el borde, no por pisar
    // territorio en alcance. Verificado por punto; ver el encabezado de
    // ecorregionesNorteAfrica.ts y la lista ESPERADOS del script.
    //   774, 778 → Rusia    53 → Sahel    79 → Cuerno de África
    for (const eco of [774, 778, 53, 79]) {
      expect(fichaDeEcorregion(eco), String(eco)).toBeNull();
    }
  });

  it('África va por el miombo, el mopane, el bushveld, el Limpopo, la teca, las acacias, la sabana xérica, el lowveld y los inundables y las cuatro salinas y los cinco manglares: veinticuatro ECO_ID y veintidos fichas', () => {
    // El reino afrotropical tiene 116 ecorregiones y tenía ficha en siete,
    // las siete de Arabia y por el paquete de Medio Oriente. África al sur del
    // Sahara estaba entera en cero. Las 39 y 36 son una sola formación y van a
    // una sola ficha; la 42 es otro sistema y tiene la suya; las 65 y 34 son el
    // mopane, una formación partida en dos ecorregiones de la misma bioregión
    // que el miombo; la 38 es el bushveld central, que entró el 15/12/2026 y es
    // la primera del reino con mediciones propias adentro del polígono; el 66
    // es el bosque mixto zambeziano-Limpopo, del 16/12/2026, que es la primera
    // con la carga publicada por un ministerio y con rendimientos agrícolas
    // medidos; el 64 es el bosque de teca sobre arena del Kalahari, del
    // 16/12/2026, la más grande de las siete y la primera del reino con
    // fitomasa herbácea medida adentro del polígono; el 47 es el bosque de
    // acacias del sandveld y el hardveld del Kalahari, del 16/12/2026, la
    // primera del catálogo en la bioregión AT9, la de mayor objetivo de
    // conservación del reino y la primera con suelo medido adentro del
    // polígono; y el 97 es la sabana xérica, del 17/12/2026, la más grande
    // del reino con sus 68,86 millones de hectáreas y la primera africana
    // fuera del bioma de sabana: compone con el de desierto y matorral
    // xerófilo, así que es la única del reino con el pasturas en negativo.
    // Y el 48 es el lowveld del Limpopo, del 17/12/2026, la más chica de las
    // nueve con sus 8,24 millones de hectáreas y la más protegida del reino,
    // con nivel 6: vuelve al bioma de sabana tropical, conserva sus dos
    // números y agrega el reserva +20, el tercero del reino y el único con
    // mercado medido. Las otras 98 siguen cayendo al bioma global a propósito.
    expect(fichaDeEcorregion(39)).toBe('miombo_humedo_zambeziano');
    expect(fichaDeEcorregion(36)).toBe('miombo_humedo_zambeziano');
    expect(fichaDeEcorregion(42)).toBe('miombo_seco');
    expect(fichaDeEcorregion(65)).toBe('mopane');
    expect(fichaDeEcorregion(34)).toBe('mopane');
    expect(fichaDeEcorregion(38)).toBe('bushveld_central');
    expect(fichaDeEcorregion(66)).toBe('zambezian_limpopo');
    expect(fichaDeEcorregion(64)).toBe('zambezian_baikiaea');
    expect(fichaDeEcorregion(47)).toBe('kalahari_acacia');
    expect(fichaDeEcorregion(97)).toBe('kalahari_xerica');
    expect(fichaDeEcorregion(48)).toBe('limpopo_lowveld');
    expect(fichaDeEcorregion(76)).toBe('zambezian_pastizal_inundable');
    // La vecina que sigue sin ficha y que más se ganó tenerla: el 75, la
    // sabana inundable costera zambeziana. Es el hermano directo del 76 -mismo
    // bioma, mismo reino y casi el mismo nombre- y sería la segunda del bioma
    // 9, con una diferencia que cambia todo el manejo: la costera recibe el
    // pulso de un río que ya está por desembocar y tiene la cuña salina
    // adentro del problema, así que el calendario del agua no se resuelve sólo
    // mirando río arriba. Con ella quedarían cubiertos los dos extremos del
    // mismo río: la llanura alta y el borde del mar.
    expect(fichaDeEcorregion(75)).toBe('zambezian_sabana_inundable_costera');
  });

  it('las dos mitades no se pisan: ningún ECO_ID está en las dos', () => {
    const sa = Object.keys(ECO_ID_SUDAMERICA);
    const resto = Object.keys(ECO_ID_RESTO_DEL_MUNDO);
    expect(sa.filter(id => resto.includes(id))).toEqual([]);
    expect(sa.length + resto.length).toBe(Object.keys(ECO_ID_A_FICHA).length);
  });

  it('ninguna ecorregión de afuera apunta a una ficha sudamericana', () => {
    // El bug original: un predio en Ohio salía "Espinal".
    for (const ficha of Object.values(ECO_ID_RESTO_DEL_MUNDO)) {
      expect(Object.keys(BIOMAS), ficha).not.toContain(ficha);
    }
  });

  it('las sudamericanas apuntan a una ficha sudamericana, de contexto o del bloque regional', () => {
    // Desde el montaje de Sudamérica hay dos dueños posibles: las 12 fichas de
    // contexto.ts y las 47 regionales. Lo que no puede pasar es que una
    // ecorregión sudamericana termine en una ficha de otro continente.
    const propias = [...Object.keys(BIOMAS), ...Object.keys(BIOMAS_REGIONALES_SUDAMERICA)];
    for (const ficha of Object.values(ECO_ID_SUDAMERICA)) {
      expect(propias, ficha).toContain(ficha);
    }
  });

  it('devuelve null para una ecorregión sin curar', () => {
    expect(fichaDeEcorregion(653)).toBeNull();  // europea, deliberadamente afuera de la lista blanca
    expect(fichaDeEcorregion(495)).toBe('bosque_humedo_tropical_caribeno');
  });
});

describe('caja de Sudamérica', () => {
  it('reconoce puntos de adentro', () => {
    expect(enSudamerica(-37.3, -59.1)).toBe(true);   // Tandil
    expect(enSudamerica(-16.5, -68.1)).toBe(true);   // La Paz
    expect(enSudamerica(4.7, -74.1)).toBe(true);     // Bogotá
  });

  it('deja afuera Norteamérica, Europa y el Caribe', () => {
    expect(enSudamerica(38.3, -96.6)).toBe(false);   // Flint Hills
    expect(enSudamerica(39.5, -6.0)).toBe(false);    // Extremadura
    expect(enSudamerica(18.3, -66.7)).toBe(false);   // Utuado, Puerto Rico
    expect(enSudamerica(17.1, -96.7)).toBe(false);   // Oaxaca
  });
});

describe('resolverBioma — tres niveles', () => {
  it('la Pampa sale de la ecorregión, no de la heurística', () => {
    const r = resolverBioma(k('Cfa'), -34.5, -59.0, 120, E(576, 'Humid Pampas', 8));
    expect(r.fuente).toBe('ecorregion');
    expect(r.ficha?.id).toBe('pampa');
    expect(r.ecorregion?.eco_name).toBe('Humid Pampas');
    expect(r.aviso).toBeNull();
  });

  it('Sechura ya no es Chaco seco', () => {
    // El bug de la heurística: árido cálido al norte del paralelo 27 → chaco.
    // Sechura es desierto costero del Pacífico, con niebla y sin lluvia.
    expect(determinarBioma(k('BWh'), -5.9, -80.7)).toBe('chaco_seco');
    const r = resolverBioma(k('BWh'), -5.9, -80.7, 50, E(608, 'Sechura desert', 13));
    expect(r.fuente).toBe('ecorregion');
    expect(r.ficha?.id).toBe('desierto_costero');
  });

  it('el páramo no se hace pasar por Puna', () => {
    // Los dos pasan los 2800 m y ahí termina el parecido: el páramo recibe
    // 1000-2000 mm al año y la puna menos de 400. Con el montaje de Sudamérica
    // el páramo tiene ficha propia y la heurística lo separa por latitud.
    expect(determinarBioma(k('Cfb'), 4.8, -75.5, 3400)).toBe('paramos_andinos');
    expect(determinarBioma(k('Cfb'), -22.0, -66.5, 3900)).toBe('puna_altoandino');
    const r = resolverBioma(k('Cfb'), 4.8, -75.5, 3400, E(590, 'Cordillera Central páramo', 10));
    expect(r.fuente).toBe('ecorregion');
    expect(r.ficha?.id).toBe('paramos_andinos');
    expect(r.aviso).toBeNull();
  });

  it('la Caatinga tiene ficha propia y ya no cae al bioma global', () => {
    // Era el ejemplo de vacío deliberado: ninguna de las 12 fichas argentinas
    // la describe. El montaje de Sudamérica le dio dueña.
    const r = resolverBioma(k('BSh'), -8.5, -39.5, 500, E(525, 'Caatinga', 2));
    expect(r.fuente).toBe('ecorregion');
    expect(r.ficha?.id).toBe('caatinga');
    expect(r.ficha?.saberes).toEqual([]);
  });

  it('la Amazonía y las Yungas conservan su ficha', () => {
    expect(resolverBioma(k('Af'), -3.1, -60.0, 40, E(484, 'Negro-Branco moist forests', 1)).ficha?.id)
      .toBe('guayanas_bosques_tierras_bajas');
    expect(resolverBioma(k('Af'), -3.5, -55.0, 60, E(507, 'Tapajós-Xingu moist forests', 1)).ficha?.id)
      .toBe('amazonia_oriental_tierra_firme');
    expect(resolverBioma(k('Cwa'), -23.5, -64.8, 1200, E(504, 'Southern Andean Yungas', 1)).ficha?.id)
      .toBe('yungas');
  });

  it('Puerto Rico da la ficha caribeña, no una sudamericana', () => {
    const r = resolverBioma(k('Af'), 18.27, -66.72, 400, E(495, 'Puerto Rican moist forests', 1));
    expect(r.fuente).toBe('ecorregion');
    expect(r.ficha?.id).toBe('bosque_humedo_tropical_caribeno');
    expect(r.aviso).toBeNull();
  });

  it('Kansas da la pradera de pastos altos, nunca el Espinal', () => {
    const r = resolverBioma(k('Cfa'), 38.3, -96.6, 400, E(392, 'Flint Hills tallgrass prairie', 8));
    expect(r.fuente).toBe('ecorregion');
    expect(r.ficha?.id).toBe('pradera_pastos_altos');
  });

  it('Extremadura da el mediterráneo europeo, no el chileno', () => {
    const r = resolverBioma(k('Csa'), 39.5, -6.0, 400, E(793, 'Iberian sclerophyllous and semi-deciduous forests', 12));
    expect(r.ficha?.id).toBe('mediterraneo_europeo');
    expect(r.ficha?.id).not.toBe('mediterraneo');
  });

  it('Oaxaca da el bosque mesófilo de montaña', () => {
    const r = resolverBioma(k('Cwb'), 17.1, -96.7, 1800, E(487, 'Oaxacan montane forests', 1));
    expect(r.ficha?.id).toBe('bosque_mesofilo_montana');
  });

  it('una ecorregión sin curar cae a la ficha de bioma global, con aviso', () => {
    // 653 no está en la lista blanca: el ECO_ID es real, el nombre es de prueba.
    const r = resolverBioma(k('Dfb'), 50.0, 20.0, 200, E(653, 'ecorregión sin curar', 4));
    expect(r.fuente).toBe('bioma_global');
    expect(r.ficha?.id).toBe('resolve_bosque_templado_caducifolio_mixto');
    expect(r.ficha?.saberes).toEqual([]);
    expect(textoDeAviso(r.aviso!)).toContain('ecorregión sin curar');
    expect(r.ecorregion?.eco_id).toBe(653);
  });

  it('el este boreal canadiense ya tiene ficha propia', () => {
    // Era el ejemplo de "sin curar" hasta el montaje del paquete de Norteamérica.
    const r = resolverBioma(k('Dfb'), 44.0, -79.0, 200, E(334, 'Eastern forest-boreal transition', 4));
    expect(r.fuente).toBe('ecorregion');
    expect(r.ficha?.id).toBe('noreste_grandes_lagos_bosques');
  });

  it('las tres fichas que no se activaban donde están escritas ahora se activan', () => {
    // Lanzarote y Fuerteventura son 796, no 787, y macaronesia es la ficha que
    // lleva el enarenado, el jable y las gavias.
    expect(fichaDeEcorregion(796)).toBe('macaronesia');
    // El Alentejo, el Algarve, Doñana y Los Alcornocales son 805, no 793, y
    // mediterraneo_europeo es la que lleva la dehesa y el montado.
    expect(fichaDeEcorregion(805)).toBe('mediterraneo_europeo');
    // Los Pirineos son 676, no 689, y la ficha alpina los nombra en su texto.
    expect(fichaDeEcorregion(676)).toBe('alpino_montano_europeo');
  });

  it('la llanura atlántica europea deja de caer al bioma global', () => {
    const r = resolverBioma(k('Cfb'), 48.1, -1.7, 60, E(664, 'North Atlantic moist mixed forests', 4));
    expect(r.fuente).toBe('ecorregion');
    expect(r.ficha?.id).toBe('atlantico_llanura_noroeste');
  });

  it('Almería no recibe la receta de la dehesa', () => {
    // 803 es semiárido de verdad, del orden de 250 mm al año. Plegarlo al
    // mediterráneo ibérico haría recomendar dehesa y montado en un semidesierto.
    const r = resolverBioma(k('BSk'), 37.0, -2.1, 300, E(803, 'Southeastern Iberian shrubs and woodlands', 13));
    expect(r.ficha?.id).toBe('semiarido_sureste_iberico');
    expect(r.ficha?.id).not.toBe('mediterraneo_europeo');
  });

  it('Oaxaca y Kansas conservan la ficha que ya tenían', () => {
    // El montaje agrega 143 ECO_ID americanos sin remapear ninguno de los 21
    // que ya estaban curados.
    expect(fichaDeEcorregion(487)).toBe('bosque_mesofilo_montana');
    expect(fichaDeEcorregion(392)).toBe('pradera_pastos_altos');
    expect(fichaDeEcorregion(495)).toBe('bosque_humedo_tropical_caribeno');
  });

  it('sin ecorregión, en Sudamérica sigue funcionando el Köppen de siempre', () => {
    const r = resolverBioma(k('Cfa'), -34.5, -59.0, 120, null);
    expect(r.fuente).toBe('koppen');
    expect(r.ficha?.id).toBe(determinarBioma(k('Cfa'), -34.5, -59.0, 120));
    expect(r.aviso).toBeNull();
  });

  it('sin ecorregión y fuera de Sudamérica no inventa ficha', () => {
    const r = resolverBioma(k('Cfa'), 38.3, -96.6, 400, null);
    expect(r.ficha).toBeNull();
    expect(textoDeAviso(r.aviso!)).toContain('Sudamérica');
  });

  it('el bug histórico está cerrado: Ohio ya no es Espinal', () => {
    // determinarBioma sigue devolviendo espinal — es una heurística sudamericana.
    expect(determinarBioma(k('Cfa'), 40.0, -83.0)).toBe('espinal');
    // Pero resolverBioma nunca la deja salir afuera.
    expect(resolverBioma(k('Cfa'), 40.0, -83.0, 250, null).ficha).toBeNull();
    const conEco = resolverBioma(k('Cfa'), 40.0, -83.0, 250, E(329, 'Appalachian mixed mesophytic forests', 4));
    expect(conEco.ficha?.id).toBe('bosque_templado_caducifolio_este');
  });
});

describe('montaje de Sudamérica', () => {
  it('los seis vacíos deliberados ya tienen ficha propia', () => {
    // Eran los seis que caían al bioma global porque ninguna de las 12 fichas
    // argentinas los describe.
    expect(fichaDeEcorregion(525)).toBe('caatinga');                 // Caatinga
    expect(fichaDeEcorregion(571)).toBe('chaco_humedo');             // Humid Chaco
    expect(fichaDeEcorregion(584)).toBe('pantanal');                 // Pantanal
    expect(fichaDeEcorregion(590)).toBe('paramos_andinos');          // Cordillera Central páramo
    expect(fichaDeEcorregion(454)).toBe('darien_humedo_panama');     // Chocó-Darién
    expect(fichaDeEcorregion(479)).toBe('valles_secos_interandinos');// Marañón dry forests
  });

  it('la Amazonía dejó de recibir la ficha del Alto Paraná', () => {
    // El id selva_tropical pasó a llamarse selva_paranaense justamente porque
    // después de la partición sólo cubre el Alto Paraná.
    expect(fichaDeEcorregion(439)).toBe('selva_paranaense');
    expect(fichaDeEcorregion(476)).toBe('amazonia_oriental_tierra_firme');
    expect(fichaDeEcorregion(446)).toBe('amazonia_noroccidental_tierra_firme');
    expect(fichaDeEcorregion(505)).toBe('amazonia_suroccidental_tierra_firme');
    expect(fichaDeEcorregion(467)).toBe('varzeas_igapos_amazonicos');
    // Y la heurística climática tampoco: un predio amazónico sin ecorregión
    // recibía la ficha de Misiones por el camino Af/Am.
    expect(determinarBioma(k('Af'), -3.5, -60.0, 40)).toBe('amazonia_oriental_tierra_firme');
    expect(determinarBioma(k('Cfa'), -26.8, -54.5, 200)).toBe('selva_paranaense');
  });

  it('la Mata Atlántica y los campos uruguayos salen de las fichas argentinas', () => {
    expect(fichaDeEcorregion(442)).toBe('mata_atlantica_costera');
    expect(fichaDeEcorregion(443)).toBe('mata_atlantica_interior');
    expect(fichaDeEcorregion(440)).toBe('mata_araucaria_altura');
    // 574 es Uruguayan savanna: campos, no pampa húmeda (576).
    expect(fichaDeEcorregion(574)).toBe('campos_uruguayos');
    expect(fichaDeEcorregion(576)).toBe('pampa');
  });

  it('las tres punas y los llanos dejan de ser una sola ficha', () => {
    expect(fichaDeEcorregion(587)).toBe('puna_seca_central');
    expect(fichaDeEcorregion(588)).toBe('puna_altoandino');
    expect(fichaDeEcorregion(589)).toBe('puna_humeda_central');
    expect(fichaDeEcorregion(567)).toBe('sabana_cerrado');   // Cerrado
    expect(fichaDeEcorregion(572)).toBe('llanos_orinoquia'); // Llanos
    expect(fichaDeEcorregion(570)).toBe('sabanas_guayanesas');
  });

  it('el montaje no le sacó ecorregiones a los paquetes anteriores', () => {
    // La entrega sudamericana lista 15 ECO_ID que ya eran de Mesoamérica y el
    // Caribe. Se respetan: el dueño no cambia.
    expect(fichaDeEcorregion(495)).toBe('bosque_humedo_tropical_caribeno');
    expect(fichaDeEcorregion(506)).toBe('talamanca_caribe_sur');
    expect(fichaDeEcorregion(510)).toBe('trinidad_tobago_bosques');
  });
});

describe('fichaPorId', () => {
  it('busca en los tres catálogos', () => {
    expect(fichaPorId('pampa')?.nombre).toBeTruthy();                  // sudamericana
    expect(fichaPorId('pradera_pastos_altos')?.nombre).toBeTruthy();   // regional
    expect(fichaPorId('resolve_tundra')?.nombre).toBeTruthy();         // global
    expect(fichaPorId('no_existe')).toBeNull();
  });
});

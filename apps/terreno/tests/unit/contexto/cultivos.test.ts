/**
 * Cultivos declarados por ficha y herencia de los modificadores de aptitud.
 *
 * Dos cosas distintas que se tocan y por eso viven juntas.
 *
 * La primera es la lista de cultivos: `BiomaFicha.cultivos` guarda ids del
 * catálogo de `lib/especies.ts`, no nombres. Un id mal escrito no rompe nada
 * —`resolverEspecies` saltea lo que no existe— así que el cultivo desaparece de
 * la pantalla en silencio. Eso es exactamente lo que se fija acá.
 *
 * La segunda es de dónde sale la corrección de aptitud. Vive en las fichas de
 * bioma global, pero la que llega a la pantalla es la regional cuando existe.
 * Sin préstamo, tener ficha regional *quitaba* la corrección: cuanto mejor
 * cubierta la región, menos advertencia recibía el usuario.
 */
import { describe, it, expect } from 'vitest';
import { ESPECIES, ESPECIES_POR_ID, resolverEspecies } from '@/lib/especies';
import { BIOMAS, componerAptitud, resolverBioma } from '@/lib/contexto';
import { BIOMAS_REGIONALES } from '@/lib/biomasRegionales';
import { BIOMAS_GLOBALES } from '@/lib/biomasGlobales';
import type { BiomaFicha } from '@/lib/biomaTipos';
import type { Koppen } from '@/lib/clima';
import type { Ecorregion } from '@/lib/ecorregiones';

const k = (codigo: string): Koppen => ({ codigo, descripcion: 'clima' } as Koppen);
const E = (eco_id: number, eco_name: string, bioma_num: number): Ecorregion =>
  ({ eco_id, eco_name, bioma_num, bioma_name: 'x' });

const TODAS: BiomaFicha[] = [
  ...Object.values(BIOMAS),
  ...Object.values(BIOMAS_REGIONALES),
  ...Object.values(BIOMAS_GLOBALES),
];

describe('cultivos declarados por ficha', () => {
  it('todo id de cultivo existe en el catálogo de especies', () => {
    // Sin esto un id viejo o mal tipeado desaparece de la pantalla sin error.
    for (const f of TODAS) {
      for (const id of f.cultivos ?? []) {
        expect(ESPECIES_POR_ID[id], `${f.id} → ${id}`).toBeDefined();
      }
    }
  });

  it('ninguna ficha repite un cultivo', () => {
    for (const f of TODAS) {
      const ids = f.cultivos ?? [];
      expect(new Set(ids).size, f.id).toBe(ids.length);
    }
  });

  it('las doce fichas de casa declaran cultivos y corrección de aptitud', () => {
    // Son las de Argentina y Chile continental, las que más se usan: si alguna
    // se queda sin lista cae al catálogo por Köppen, que no distingue el
    // Espinal de Ohio.
    for (const f of Object.values(BIOMAS)) {
      expect(f.cultivos?.length, f.id).toBeGreaterThan(0);
      expect(f.aptitud?.length, f.id).toBeGreaterThan(0);
    }
  });

  it('la lista de la ficha se resuelve entera, sin ids que se caigan', () => {
    for (const f of Object.values(BIOMAS)) {
      expect(resolverEspecies(f.cultivos ?? []).length, f.id).toBe(f.cultivos!.length);
    }
  });

  it('los modificadores explican el porqué, no sólo el número', () => {
    // Un puntaje que se mueve sin decir por qué no se puede discutir.
    for (const f of TODAS) {
      for (const m of f.aptitud ?? []) {
        expect(m.razon.length, `${f.id} → ${m.uso}`).toBeGreaterThan(20);
        expect(Math.abs(m.delta), `${f.id} → ${m.uso}`).toBeLessThanOrEqual(40);
      }
    }
  });
});

describe('herencia de la aptitud del bioma', () => {
  it('una ficha regional sin modificadores propios usa los de su bioma', () => {
    // Oaxaca: bosque mesófilo de montaña, bioma 1 (selva húmeda). La ficha
    // regional no declara aptitud; antes de la herencia el predio no recibía
    // ninguna advertencia, justo por estar bien cubierto.
    const r = resolverBioma(k('Cwb'), 17.1, -96.7, 1800, E(487, 'Oaxacan montane forests', 1));
    expect(r.ficha?.id).toBe('bosque_mesofilo_montana');
    const global = BIOMAS_GLOBALES['resolve_bosque_tropical_humedo']!;
    expect(r.ficha?.aptitud).toEqual(global.aptitud);
    expect(r.ficha!.aptitud!.length).toBeGreaterThan(0);
  });

  it('la ficha regional que trae los suyos manda sobre el bioma', () => {
    // Las Yungas comparten el bioma 1 con Oaxaca, pero tienen ficha propia con
    // su corrección: la pendiente de ladera no es la del llano amazónico.
    const r = resolverBioma(k('Cwa'), -23.5, -64.8, 1200, E(504, 'Southern Andean Yungas', 1));
    expect(r.ficha?.id).toBe('yungas');
    expect(r.ficha?.aptitud).toEqual(BIOMAS['yungas'].aptitud);
    expect(r.ficha?.aptitud).not.toEqual(BIOMAS_GLOBALES['resolve_bosque_tropical_humedo']!.aptitud);
  });

  it('el préstamo no ensucia el catálogo compartido', () => {
    // Se devuelve una copia: si mutáramos la ficha, el primer predio que se
    // resuelve le fijaría la aptitud a todos los demás del mismo ECO_ID.
    resolverBioma(k('Cwb'), 17.1, -96.7, 1800, E(487, 'Oaxacan montane forests', 1));
    expect(BIOMAS_REGIONALES['bosque_mesofilo_montana']!.aptitud).toBeUndefined();
  });

  it('sin bioma conocido la ficha queda como está, sin inventar corrección', () => {
    // ECO_ID 0 es roca y hielo; el bioma que RESOLVE le deja no describe nada.
    const r = resolverBioma(k('ET'), -50.0, -73.0, 2000, E(0, 'Rock and Ice', 11));
    expect(r.ficha).not.toBeNull();
  });
});

describe('cobertura del catálogo de cultivos', () => {
  /**
   * Las únicas fichas regionales sin cultivos, y por qué.
   *
   * Manglar, hielo, erg y roca desnuda no tienen respuesta honesta a "qué
   * planto acá", y la isla que es reserva tampoco: en Revillagigedo, Malpelo,
   * Desventuradas y Galápagos la respuesta correcta es no plantar. La arena
   * blanca amazónica (campinarana) y el campo rupestre son suelos que no
   * sostienen cultivo aunque llueva encima.
   *
   * Y el Pilbara es un caso distinto de los anteriores: ahí sí se cultiva y se
   * cría, pero **este catálogo no tiene con qué decirlo**. Se armó para América,
   * Europa, Medio Oriente, el norte de África e Indomalaya, y no trae ni una
   * especie australiana: no hay macadamia, ni buffel, ni canola. La producción
   * del Pilbara es carne sobre pastura nativa, así que la lista honesta está
   * vacía hasta que alguien agregue especies al catálogo, que es trabajo de
   * código y no de ficha.
   *
   * Sin lista se cae al catálogo por clase Köppen, que avisa que es genérico.
   * Eso es lo que corresponde acá; inventar una lista sería peor.
   */
  const SIN_CULTIVOS = new Set([
    'alaska_tundra_hielo_beringia', 'alto_artico_desierto_polar',
    'montana_artica_baffin_torngat', 'tundra_artica_canadiense',
    'manglares_mexico', 'manglares_centroamericanos', 'manglares_antillanos',
    'manglares_pacifico_suramericano', 'manglares_atlantico_sur_brasil',
    'manglares_amazon_orinoco_caribe_sur', 'golfo_persico_mangle', 'mar_rojo_mangle',
    'nefud_rub_al_khali', 'sahara_occidental_erg', 'sahara_oriental', 'chotts_sebkhas',
    'revillagigedo_ecosistemas_insulares', 'isla_malpelo_xerica', 'islas_desventuradas',
    'pantepui_guayana_alta',
    'campinaranas_aguas_negras', 'campos_rupestres',
    // Las dos de Australia Occidental: el catalogo de lib/especies.ts no tiene
    // ninguna especie que estos rangelands produzcan y la produccion es carne y
    // lana sobre pastura nativa. Sin el campo, la seccion cae al catalogo por
    // clase Koppen en vez de mostrar una lista inventada.
    'pilbara_matorral', 'mulga_australia_occidental',
    // El Decán norte, el Decán sur y Galápagos estuvieron acá y salieron el
    // 22/11/2026. El motivo por el que estaban no era que no se cultive —se
    // cultiva muchísimo— sino que las fuentes que había a mano no abrían: el
    // proyecto FOLUR de Odisha y el plan distrital de Tiruchirappalli no
    // resolvían desde esta máquina. Lo que destrabó el caso fue cambiar de
    // host: `kvk.icar.gov.in` y `krishi.icar.gov.in` siguen sin resolver, y los
    // mismos planes de contingencia están publicados en `icar-crida.res.in`,
    // que sí abre. Las listas y sus números están en
    // `_research/CULTIVOS_SIN_CURAR.md`.
    // Las dos turberas del 12/11/2026, y acá el motivo es otro que los
    // anteriores: no es que no se cultive, ni que la fuente no abra. Es que las
    // dos especies que la evidencia señala —el sagú (Metroxylon sagu) y el
    // jelutong de pantano (Dyera polyphylla), que son las que producen sobre
    // turba sin bajar la napa— **no tienen id en lib/especies.ts**, y no se
    // pueden crear: de ninguna de las dos se encontró temperatura base, GDD de
    // ciclo, temperatura letal ni Kc, y un perenne que madura a los diez años no
    // entra en el motor de cultivos sin esos campos. Lo que sí hay está en la
    // razón del modificador forestal de cada ficha, en prosa y con fuente. El
    // día que alguien consiga esos campos, esto se saca de acá.
    'pantanos_turba_borneo', 'pantanos_turba_malaca',
    // Las 18 de Indochina del 14/12/2026, y acá el motivo es el más simple de
    // todos: ese lote escribió la descripción del territorio y no la
    // estadística de superficie sembrada del polígono, que es otro
    // relevamiento. Quince están declaradas con motivo `sin_curar` en
    // lib/sinCultivos.ts —son, literalmente, el pendiente— y las dos de manglar
    // con el `no_corresponde` que comparten los otros manglares. La que falta,
    // el sureste siempreverde seco, salió de acá el 15/12/2026 con el anuario
    // de Binh Phuoc.
    'cardamomo_camboya', 'chin_arakan_montano', 'kayah_karen_montano',
    'luang_prabang_montano', 'myanmar_costero', 'annamitas_norte',
    'indochina_norte_subtropical', 'khorat_norte_deciduo',
    'tailandia_laos_deciduo', 'triangulo_norte_subtropical',
    'vietnam_norte_bajo', 'annamitas_sur_montano', 'tenasserim_tailandia_sur',
    'indochina_central_seco',
    'vietnam_sur_seco', 'manglares_indochina', 'manglares_costa_myanmar',
    // Las 44 del 15/12/2026 que cierran Indomalaya, por el mismo motivo:
    // cuarenta `sin_curar`, dos manglares, el Rann de Kutch y las islas del mar
    // de China con `no_corresponde`.
    'andaman_selvas', 'nicobar_selvas', 'decan_este_humedo',
    'costa_malabar_humedo', 'maldivas_laquedivas_chagos',
    'odisha_semisiempreverde', 'chota_nagpur_seco',
    'decan_este_siempreverde_seco', 'kathiawar_gir_seco', 'narmada_seco',
    'manglares_godavari_krishna', 'rann_kutch', 'aravalli_matorral_espinoso',
    'desierto_valle_indo', 'desierto_thar',
    'himalaya_subtropical_latifoliado', 'meghalaya_subtropical',
    'mizoram_manipur_kachin', 'himalaya_pinar_subtropical',
    'pinar_noreste_india_myanmar', 'himalaya_este_latifoliado',
    'triangulo_norte_templado', 'himalaya_oeste_latifoliado',
    'himalaya_este_subalpino', 'himalaya_oeste_subalpino', 'terai_duar',
    'jiangnan_siempreverde', 'hainan_monzonico',
    'sur_china_vietnam_subtropical', 'taiwan_subtropical',
    'taiwan_sur_monzonico', 'nansei_islas', 'mar_china_islas',
    'malasia_peninsular_montano', 'malasia_peninsular_selvas',
    'borneo_tierras_bajas', 'borneo_montano', 'sundaland_kerangas',
    'kinabalu_alpino', 'mentawai_selvas', 'christmas_cocos',
    'manglares_plataforma_sonda', 'palawan_selvas', 'sulu_selvas',
    // Y la primera de África, del 15/12/2026: el bushveld central, que no es
    // el pendiente de siempre. Acá hay agricultura documentada sobre la
    // arcilla vértica de los Springbok Flats y lo que falta es qué se siembra.
    'bushveld_central',
    // La sabana xérica del Kalahari no es un pendiente: ninguna fuente
    // relevada documenta agricultura en el polígono y la FAO lo describe como
    // área de producción ganadera extensiva, así que el motivo declarado en
    // `lib/sinCultivos.ts` es `otro_uso` y no `sin_curar`.
    'kalahari_xerica',
  ]);

  it('toda ficha regional declara cultivos salvo las excluidas a propósito', () => {
    for (const f of Object.values(BIOMAS_REGIONALES)) {
      if (SIN_CULTIVOS.has(f.id)) continue;
      expect(f.cultivos?.length, f.id).toBeGreaterThan(0);
    }
  });

  it('las excluidas siguen sin lista, y no por olvido', () => {
    // Si una entra al catálogo de cultivos hay que sacarla de acá a mano: el
    // test obliga a decidirlo, no deja que pase de largo.
    for (const id of SIN_CULTIVOS) {
      expect(BIOMAS_REGIONALES[id], id).toBeDefined();
      expect(BIOMAS_REGIONALES[id]!.cultivos, id).toBeUndefined();
    }
  });

  it('ninguna especie del catálogo declara el grupo polar entero', () => {
    // 'E' o 'EF' sueltos harían que el bloque de un predio de hielo ofrezca
    // cultivos. Sólo 'ET' explícito es seguro.
    for (const e of ESPECIES) {
      expect(e.koppen, e.id).not.toContain('E');
      expect(e.koppen, e.id).not.toContain('EF');
    }
  });
});

describe('la región corrige por uso, no por lista entera', () => {
  const heredada = [
    { uso: 'huerta',   delta: -25, razon: 'del bioma' },
    { uso: 'forestal', delta:  20, razon: 'del bioma' },
  ] as const;

  it('sin lista propia, la región usa la del bioma tal cual', () => {
    expect(componerAptitud(undefined, [...heredada])).toEqual([...heredada]);
    expect(componerAptitud([], [...heredada])).toEqual([...heredada]);
  });

  it('el uso que la región nombra pisa al del bioma, y el resto sobrevive', () => {
    // Este es el punto de todo el cambio. Antes, decir una sola cosa costaba
    // perder las otras: agregar un matiz borraba lo que ya estaba bien.
    const salida = componerAptitud(
      [{ uso: 'huerta', delta: 0, razon: 'acá el río repone limo todos los años' }],
      [...heredada],
    );
    expect(salida).toHaveLength(2);
    expect(salida[0]).toEqual({ uso: 'huerta', delta: 0, razon: 'acá el río repone limo todos los años' });
    expect(salida[1]).toEqual(heredada[1]);   // el forestal del bioma sigue ahí
  });

  it('el uso que el bioma no nombra se agrega al final', () => {
    const salida = componerAptitud(
      [{ uso: 'reserva', delta: 25, razon: 'es la fábrica de agua de la cuenca' }],
      [...heredada],
    );
    expect(salida.map(m => m.uso)).toEqual(['huerta', 'forestal', 'reserva']);
  });

  it('ninguna ficha declara dos veces el mismo uso', () => {
    // Con la composición por uso, un duplicado hace que uno de los dos se
    // pierda en silencio y nadie se entere de cuál.
    for (const f of TODAS) {
      const usos = (f.aptitud ?? []).map(m => m.uso);
      expect(new Set(usos).size, f.id).toBe(usos.length);
    }
  });

  it('un delta 0 sigue siendo un ajuste, y viaja con su razón', () => {
    // Cancelar una advertencia del bioma es una afirmación, no un silencio:
    // tiene que llegar a la pantalla diciendo por qué acá no aplica.
    const ceros = TODAS.flatMap(f => (f.aptitud ?? []).filter(m => m.delta === 0));
    expect(ceros.length).toBeGreaterThan(0);
    for (const m of ceros) expect(m.razon.length).toBeGreaterThan(20);
  });
});

describe('correcciones regionales que contradicen a su bioma', () => {
  it('el páramo no se foresta, aunque el bioma montano premie forestar', () => {
    // Bioma 10, pastizal montano: +10 forestal. En el páramo el pino y el
    // eucalipto secan el suelo orgánico y bajan el rendimiento hídrico de la
    // cuenca, así que la región lo pisa y lo deja en negativo.
    const r = resolverBioma(k('Cfb'), 4.8, -75.4, 3600, E(590, 'Cordillera Central páramo', 10));
    expect(r.ficha?.id).toBe('paramos_andinos');
    const forestal = r.ficha!.aptitud!.find(m => m.uso === 'forestal')!;
    expect(forestal.delta).toBeLessThan(0);
    expect(BIOMAS_GLOBALES['resolve_montano']!.aptitud!.find(m => m.uso === 'forestal')!.delta)
      .toBeGreaterThan(0);
  });

  it('la várzea hereda del bioma todo menos lo que el río desmiente', () => {
    const global = BIOMAS_GLOBALES['resolve_bosque_tropical_humedo']!;
    const propia = BIOMAS_REGIONALES['varzeas_igapos_amazonicos']!.aptitud!;
    const salida = componerAptitud(propia, global.aptitud);

    // La huerta deja de estar castigada: la fertilidad acá sí está en el suelo,
    // porque la crecida lo repone todos los años.
    expect(salida.find(m => m.uso === 'huerta')!.delta).toBe(0);
    // Y el premio agroforestal del bioma, que sigue siendo cierto, no se perdió.
    expect(salida.find(m => m.uso === 'forestal')).toEqual(
      global.aptitud!.find(m => m.uso === 'forestal'),
    );
  });

  it('el préstamo compuesto tampoco ensucia el catálogo', () => {
    resolverBioma(k('Cfb'), 4.8, -75.4, 3600, E(590, 'Cordillera Central páramo', 10));
    expect(BIOMAS_REGIONALES['paramos_andinos']!.aptitud).toHaveLength(3);
  });
});

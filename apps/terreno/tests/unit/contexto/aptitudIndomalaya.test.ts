import { describe, expect, it } from 'vitest';

import { BIOMAS_GLOBALES } from '../../../lib/biomasGlobales';
import { BIOMAS_REGIONALES_INDOMALAYA } from '../../../lib/biomasRegionales';
import { componerAptitud } from '../../../lib/contexto';
import { ECO_ID_INDOMALAYA } from '../../../lib/ecorregionesIndomalaya';
import type { ModificadorAptitud } from '../../../lib/biomaTipos';

/**
 * Las 32 fichas húmedas de Indomalaya existen para corregir **un número**: el
 * −25 de huerta que el bioma global `resolve_bosque_tropical_humedo` imponía a
 * 216 ecorregiones con una razón que en media Indomalaya es falsa. Las tres del
 * Decán son de otro bioma y de otra historia: ver `FUERA_DE_LA_REGLA` más abajo
 * y `aptitudDecan.test.ts`.
 *
 * Por eso lo que estos tests cuidan no es que las fichas tengan texto —eso ya
 * lo verifica `ecorregiones.test.ts`— sino las tres formas en que este lote
 * podría empeorar las cosas en vez de mejorarlas:
 *
 * 1. **Cancelar una advertencia con el argumento equivocado.** `componerAptitud`
 *    hace que el delta regional *reemplace* al global, así que un 0 mal puesto
 *    no suma: borra. La zona seca de Sri Lanka es el caso: su bioma penaliza
 *    por falta de agua y la ficha propuso 0 por fertilidad.
 * 2. **Atribuirle el número a una fuente que no lo dijo.** El delta sale de una
 *    regla de acequia; HWSD y SoilGrids sólo aportan las fracciones de suelo.
 * 3. **Perder la corrección grande.** Las dos llanuras gangéticas son 516.000
 *    km² y el punto entero del lote.
 */

const delta = (aptitud: ModificadorAptitud[], uso: ModificadorAptitud['uso']) =>
  aptitud.find((m) => m.uso === uso)?.delta;

const razon = (aptitud: ModificadorAptitud[], uso: ModificadorAptitud['uso']) =>
  aptitud.find((m) => m.uso === uso)?.razon ?? '';

/** Lo que ve el usuario: la ficha compuesta con su bioma global. */
const efectiva = (id: string, biomaGlobalId: string) =>
  componerAptitud(BIOMAS_REGIONALES_INDOMALAYA[id]?.aptitud, BIOMAS_GLOBALES[biomaGlobalId]?.aptitud);

const HUMEDO = 'resolve_bosque_tropical_humedo';
const SECO = 'resolve_bosque_tropical_seco';
const CONIFERA = 'resolve_bosque_coniferas_tropical';

/** Las nueve que se abstuvieron porque HWSD y SoilGrids discrepaban por más de
 *  5 puntos, más la décima que se abstuvo al montar. Abstenerse es heredar. */
const SIN_MODIFICADOR = [
  'java_oriental_bali_bajo', 'pinar_sumatra', 'pinar_luzon', 'luzon_montano',
  'mindanao_visayas_oriental', 'negros_panay', 'mindoro', 'valle_brahmaputra',
  'ghats_sur_montano', 'sri_lanka_zona_seca',
];

/**
 * Las fichas del bloque que **no** salieron de la regla del −25, y por eso
 * quedan afuera de sus cuatro invariantes.
 *
 * Son las tres del Decán —290 central, 297 norte, 298 sur—, de bioma 2 —bosque
 * tropical seco— y no de bioma 1. La regla escala el −25 de huerta del bioma
 * húmedo por una fracción de suelo lixiviado; ese −25 no existe en su bioma, y
 * tampoco se extrajo reparto de HWSD ni de SoilGrids para sus polígonos. Así
 * que rompen los cuatro invariantes a propósito: tocan usos que no son huerta,
 * proponen positivos, sus razones no dicen «regla de acequia» porque no vienen
 * de una regla nuestra, y no citan las bases de suelo.
 *
 * Esta constante existe para que el día que alguien agregue otra ficha seca al
 * bloque tenga que ponerla acá a mano y leer este comentario antes.
 */
const FUERA_DE_LA_REGLA = [
  'decan_central_hardwickia', 'decan_norte_sal', 'decan_sur_elefantes',
  // Las tres del 05/11/2026, que entraron para destrabar prácticas ya escritas y
  // no para corregir el −25. Son de bioma 14, 2 y 13, confirman los deltas que
  // heredan en vez de corregirlos, y tampoco traen reparto de HWSD ni SoilGrids.
  'manglares_sundarbans', 'bosques_secos_irrawaddy', 'matorral_espinoso_decan',
  // Las dos turberas del 06/11/2026. Son de bioma 1, el mismo de la regla, pero
  // no salieron de ella: confirman el −25 de huerta por un mecanismo distinto
  // —airear turba la oxida, no es lixiviación— y además cancelan el +20 de
  // forestal, que es un uso que la regla nunca tocó. Tampoco traen reparto de
  // HWSD ni de SoilGrids: no se pudo resumir ninguna de las dos bases sobre sus
  // polígonos, y se declara en vez de heredar el del vecino.
  'pantanos_turba_sumatra', 'pantanos_tonle_sap_mekong_turba',
  // Y las otras dos turberas, del 12/11/2026, que cierran el conjunto de las
  // cuatro que RESOLVE llama «peat swamp forests». Mismo bioma 1 y mismo motivo
  // que las dos de arriba: confirman el −25 de huerta por oxidación y no por
  // lixiviación, cancelan el +20 de forestal, y tampoco traen reparto de HWSD ni
  // de SoilGrids sobre sus polígonos. La de Borneo agrega algo que ninguna de
  // las otras tenía: la alternativa paludícola medida adentro del polígono.
  'pantanos_turba_borneo', 'pantanos_turba_malaca',
];

/**
 * La tercera categoría, y es distinta de las dos de arriba: las 18 de Indochina
 * del 14/12/2026 **no entraron por la regla ni la rompieron a propósito**. No
 * entraron por ella.
 *
 * Indomalaya tenía 44 de 106 ecorregiones con ficha y el resto caía al texto del
 * bioma global, que a escala de bioma no puede decir que el macizo del Kontum es
 * granito y las mesetas de Dac Lac basalto. Este lote cubrió ese vacío: escribió
 * la descripción del territorio y **ninguna de las 18 propone modificador**,
 * porque la regla del −25 necesita la fracción de suelo con limitante severa
 * adentro del polígono y para estos 18 no se extrajo ni HWSD v2 ni SoilGrids.
 *
 * Por qué no van en `SIN_MODIFICADOR`, que también son abstenciones: esas diez
 * se abstuvieron **habiendo mirado** las dos bases, porque discrepaban por más
 * de 5 puntos, y el comentario de ese test —«eso no se arregla eligiendo una»—
 * no describe el caso de acá. Estas 18 se abstienen porque nadie miró todavía.
 * Son dos pendientes distintos y mezclarlos haría que completar uno pareciera
 * completar el otro.
 *
 * El 15/12/2026 entraron 44 más por el mismo motivo y con la misma abstención:
 * con ellas, las 105 ECO_ID de Indomalaya tienen ficha. Son 62 de cobertura.
 *
 * El día que se extraiga el reparto de alguna, la ficha sale de esta lista y
 * entra en la cuenta de la regla, con su delta y su razón. Las candidatas más
 * claras son `annamitas_sur_montano`, donde la fuente sugiere que el bioma
 * castiga de más, y `sundaland_kerangas`, donde sugiere que castiga de menos:
 * ver el campo `suelos` de cada una.
 */
const DE_COBERTURA = [
  'cardamomo_camboya', 'chin_arakan_montano', 'kayah_karen_montano',
  'luang_prabang_montano', 'myanmar_costero', 'annamitas_norte',
  'indochina_norte_subtropical', 'khorat_norte_deciduo',
  'tailandia_laos_deciduo', 'triangulo_norte_subtropical',
  'vietnam_norte_bajo', 'annamitas_sur_montano', 'tenasserim_tailandia_sur',
  'indochina_central_seco', 'indochina_sureste_siempreverde_seco',
  'vietnam_sur_seco', 'manglares_indochina', 'manglares_costa_myanmar',
  // Las 44 del 15/12/2026, que completan Indomalaya con la misma abstención.
  'andaman_selvas', 'nicobar_selvas', 'decan_este_humedo',
  'costa_malabar_humedo', 'maldivas_laquedivas_chagos',
  'odisha_semisiempreverde', 'chota_nagpur_seco',
  'decan_este_siempreverde_seco', 'kathiawar_gir_seco', 'narmada_seco',
  'manglares_godavari_krishna', 'rann_kutch', 'aravalli_matorral_espinoso',
  'desierto_valle_indo', 'desierto_thar', 'himalaya_subtropical_latifoliado',
  'meghalaya_subtropical', 'mizoram_manipur_kachin',
  'himalaya_pinar_subtropical', 'pinar_noreste_india_myanmar',
  'himalaya_este_latifoliado', 'triangulo_norte_templado',
  'himalaya_oeste_latifoliado', 'himalaya_este_subalpino',
  'himalaya_oeste_subalpino', 'terai_duar', 'jiangnan_siempreverde',
  'hainan_monzonico', 'sur_china_vietnam_subtropical', 'taiwan_subtropical',
  'taiwan_sur_monzonico', 'nansei_islas', 'mar_china_islas',
  'malasia_peninsular_montano', 'malasia_peninsular_selvas',
  'borneo_tierras_bajas', 'borneo_montano', 'sundaland_kerangas',
  'kinabalu_alpino', 'mentawai_selvas', 'christmas_cocos',
  'manglares_plataforma_sonda', 'palawan_selvas', 'sulu_selvas',
];

/** Las fichas que sí salieron de la regla: el cohorte sobre el que valen los
 *  invariantes de abajo. */
const DE_LA_REGLA = () =>
  Object.entries(BIOMAS_REGIONALES_INDOMALAYA)
    .filter(([id]) => !FUERA_DE_LA_REGLA.includes(id) && !DE_COBERTURA.includes(id));

describe('el lote entero', () => {
  it('son 104 fichas, 32 de la regla y 22 de ésas corrigen el número', () => {
    const ids = Object.keys(BIOMAS_REGIONALES_INDOMALAYA);
    expect(ids).toHaveLength(104);

    const deLaRegla = DE_LA_REGLA().map(([id]) => id);
    expect(deLaRegla).toHaveLength(32);

    const conAptitud = deLaRegla.filter((id) => BIOMAS_REGIONALES_INDOMALAYA[id]!.aptitud?.length);
    expect(conAptitud).toHaveLength(22);
    expect(deLaRegla.length - conAptitud.length).toBe(SIN_MODIFICADOR.length);

    // Y las que están afuera existen y traen modificador: si no, no haría falta
    // excluirlas de nada.
    for (const id of FUERA_DE_LA_REGLA) {
      expect(BIOMAS_REGIONALES_INDOMALAYA[id], id).toBeDefined();
      expect(BIOMAS_REGIONALES_INDOMALAYA[id]!.aptitud?.length, id).toBeGreaterThan(0);
    }
  });

  it('las 62 de cobertura existen, se abstienen, y dicen en qué sustrato', () => {
    // Si alguien les pone un delta sin extraer el reparto de suelo, este test lo
    // frena. Y la segunda mitad es la que importa: abstenerse no es callarse.
    // Cada una tiene que decir en `suelos` qué sustrato tiene y que el reparto
    // no se relevó, porque es lo único que convierte la abstención en una
    // indicación de dónde ir a medir.
    expect(DE_COBERTURA).toHaveLength(62);
    for (const id of DE_COBERTURA) {
      const f = BIOMAS_REGIONALES_INDOMALAYA[id];
      expect(f, id).toBeDefined();
      expect(f!.aptitud, id).toBeUndefined();
      expect(f!.suelos.length, id).toBeGreaterThan(200);
    }

    // Y la que más lo necesita, nombrada: la ficha de WWF dice que los basaltos
    // meteorizados de estas mesetas dan suelos muy fértiles, que es lo contrario
    // de lo que el bioma húmedo afirma para penalizar la huerta. El número no se
    // mueve porque el mismo polígono tiene el granito del Kontum, y eso tiene
    // que estar escrito y no sólo sabido.
    const annamitas = BIOMAS_REGIONALES_INDOMALAYA['annamitas_sur_montano']!;
    expect(annamitas.suelos).toMatch(/Kontum/);
    expect(annamitas.suelos).toMatch(/basalto/i);
    expect(delta(efectiva('annamitas_sur_montano', HUMEDO), 'huerta')).toBe(-25);
  });

  it('las que se abstienen son exactamente las declaradas, y no traen aptitud', () => {
    // Si una abstención se "completa" sin discutirlo, este test lo frena: el
    // relevamiento se abstuvo porque las dos bases de suelo no coincidían, y
    // eso no se arregla eligiendo una.
    for (const id of SIN_MODIFICADOR) {
      expect(BIOMAS_REGIONALES_INDOMALAYA[id], id).toBeDefined();
      expect(BIOMAS_REGIONALES_INDOMALAYA[id]!.aptitud, id).toBeUndefined();
    }
    for (const [id, f] of DE_LA_REGLA()) {
      if (SIN_MODIFICADOR.includes(id)) continue;
      expect(f.aptitud?.length, id).toBeGreaterThan(0);
    }
  });

  it('ningún modificador es positivo, porque la regla no puede darlo', () => {
    // valor = −25 × fracción, con la fracción entre 0 y 1: el techo es 0. Un
    // positivo acá querría decir que alguien salió de la regla sin decirlo, y
    // eso hay que escribirlo aparte, con su propia fuente.
    for (const [id, f] of DE_LA_REGLA()) {
      for (const m of f.aptitud ?? []) {
        expect(m.delta, `${id}/${m.uso}`).toBeLessThanOrEqual(0);
        expect(m.delta, `${id}/${m.uso}`).toBeGreaterThanOrEqual(-25);
        expect(Math.abs(m.delta % 5), `${id}/${m.uso}`).toBe(0);   // -5 % 5 es -0 en JS
      }
    }
  });

  it('cada razón dice que el número es de acequia, no de HWSD', () => {
    // El campo `fuente` del relevamiento decía «HWSD v2; SoilGrids» para el
    // delta, y esas bases son la fuente de las fracciones de suelo, no del
    // número. Bajo el contrato de motor-de-calculo eso va al revés.
    for (const [id, f] of DE_LA_REGLA()) {
      for (const m of f.aptitud ?? []) {
        expect(m.razon, `${id}/${m.uso}`).toMatch(/Regla de acequia|Se cancela/);
        expect(m.razon.length, `${id}/${m.uso}`).toBeGreaterThan(80);
      }
    }
  });

  it('todas las correcciones de la regla son de huerta: es el único uso que tocó', () => {
    for (const [id, f] of DE_LA_REGLA()) {
      for (const m of f.aptitud ?? []) expect(m.uso, id).toBe('huerta');
    }
  });
});

describe('las dos llanuras gangéticas, que son el punto del lote', () => {
  it('pasan de −25 a 0: el aluvión del Ganges no es un suelo lixiviado', () => {
    // 516.000 km² de aluvión fértil recibían la advertencia de que «la
    // fertilidad está en la biomasa viva y no en el suelo». HWSD y SoilGrids
    // coinciden en 6–7 % lixiviado.
    expect(delta(BIOMAS_GLOBALES[HUMEDO]!.aptitud!, 'huerta')).toBe(-25);
    expect(delta(efectiva('gangetica_inferior', HUMEDO), 'huerta')).toBe(0);
    expect(delta(efectiva('gangetica_superior', HUMEDO), 'huerta')).toBe(0);
  });

  it('cancelar la huerta no cancela el resto del bioma', () => {
    // componerAptitud pisa por uso y hereda lo demás: el +20 forestal del
    // bioma sigue en pie, que es lo correcto —son llanuras agroforestales—.
    expect(delta(efectiva('gangetica_inferior', HUMEDO), 'forestal')).toBe(20);
    expect(delta(efectiva('gangetica_superior', HUMEDO), 'forestal')).toBe(20);
  });

  it('el 0 no deja el lugar sin advertencia: el límite es el agua y está escrito', () => {
    // Cancelar por fertilidad no significa "acá se puede todo". En la llanura
    // baja el limitante es el arsénico geogénico del acuífero, y en la alta los
    // parches sódicos. Si se va del texto, el 0 queda desnudo.
    expect(razon(efectiva('gangetica_inferior', HUMEDO), 'huerta')).toMatch(/arsénico/);
    expect(BIOMAS_REGIONALES_INDOMALAYA['gangetica_inferior']!.suelos).toMatch(/arsénico/);
    expect(BIOMAS_REGIONALES_INDOMALAYA['gangetica_superior']!.suelos).toMatch(/sódico/);
  });
});

describe('la zona seca de Sri Lanka: la corrección que no se montó', () => {
  it('hereda el −10 del bioma seco y no el 0 que proponía el relevamiento', () => {
    // El relevamiento propuso 0 con pisa_global en null, porque no tenía el
    // valor de su bioma. El valor es −10 y su razón es «sin riego o cosecha de
    // agua, la huerta queda parada varios meses del año»: agua, no suelo. La
    // ficha dice lo mismo. Montar el 0 habría borrado la advertencia correcta
    // con un argumento de fertilidad.
    expect(delta(BIOMAS_GLOBALES[SECO]!.aptitud!, 'huerta')).toBe(-10);
    expect(BIOMAS_REGIONALES_INDOMALAYA['sri_lanka_zona_seca']!.aptitud).toBeUndefined();
    expect(delta(efectiva('sri_lanka_zona_seca', SECO), 'huerta')).toBe(-10);
  });

  it('y la ficha explica por qué: el límite es el agua, con los reservorios como antecedente', () => {
    const f = BIOMAS_REGIONALES_INDOMALAYA['sri_lanka_zona_seca']!;
    expect(f.suelos).toMatch(/el agua sí/);
    expect(f.resumen).toMatch(/reservorios/);
  });

  it('sigue heredando el +10 de pasturas del bioma seco', () => {
    expect(delta(efectiva('sri_lanka_zona_seca', SECO), 'pasturas')).toBe(10);
  });
});

describe('las dos fichas de coníferas tropicales', () => {
  it('heredan su bioma entero, que es el que sabe de fuego', () => {
    // Las dos se abstuvieron con doble motivo: las bases discrepaban y el
    // relevamiento no tenía el valor global de este bioma. Heredar acá es lo
    // correcto: el bioma de coníferas tropicales trae un +15 forestal ligado al
    // manejo de combustible que ninguna de las dos fichas podía proponer.
    for (const id of ['pinar_sumatra', 'pinar_luzon']) {
      expect(delta(efectiva(id, CONIFERA), 'huerta'), id).toBe(-10);
      expect(delta(efectiva(id, CONIFERA), 'forestal'), id).toBe(15);
    }
  });

  it('el pinar de Benguet trae el dato que pesa más que el suelo', () => {
    // 62 t/ha/año de pérdida sin conservación. Sea cual sea el grupo de suelo,
    // la ladera es el límite, y eso el número no lo dice.
    expect(BIOMAS_REGIONALES_INDOMALAYA['pinar_luzon']!.suelos).toMatch(/62 t\/ha/);
  });
});

describe('donde la premisa del lote era falsa y la ficha lo dice', () => {
  it('Sumatra bajo casi no corrige nada: ahí el −25 estaba bien', () => {
    // Es el resultado que no se buscaba y el que más vale: tres fuentes
    // coinciden en suelos lixiviados y los Andosols son el 0,1 %.
    expect(delta(efectiva('sumatra_bajo', HUMEDO), 'huerta')).toBe(-20);
    expect(BIOMAS_REGIONALES_INDOMALAYA['sumatra_bajo']!.suelos).toMatch(/no baja a estas tierras bajas/);
  });

  it('las dos de Sri Lanka húmeda también quedan cerca del −25', () => {
    expect(delta(efectiva('sri_lanka_humedo_bajo', HUMEDO), 'huerta')).toBe(-20);
    expect(delta(efectiva('sri_lanka_montano', HUMEDO), 'huerta')).toBe(-20);
  });

  it('Java montano es la única donde el andisol domina, y corrige poco', () => {
    // Era la ficha que motivó el encargo. El modificador es −5, no positivo, y
    // la razón dice por qué: pendiente y retención de fósforo.
    expect(delta(efectiva('java_bali_montano', HUMEDO), 'huerta')).toBe(-5);
    expect(razon(efectiva('java_bali_montano', HUMEDO), 'huerta')).toMatch(/fósforo/);
  });

  it('y la franja baja de Java no es andosólica, contra lo que suponíamos', () => {
    expect(BIOMAS_REGIONALES_INDOMALAYA['java_occidental_bajo']!.suelos)
      .toMatch(/ninguna de las dos bases muestra dominio andosólico/i);
  });
});

describe('las aluviales que son negativas por otra causa que la del bioma', () => {
  it('el Chao Phraya es negativo por suelo sulfatado ácido, no por lixiviación', () => {
    expect(delta(efectiva('pantanos_chao_phraya', HUMEDO), 'huerta')).toBe(-10);
    expect(razon(efectiva('pantanos_chao_phraya', HUMEDO), 'huerta')).toMatch(/sulfatado ácido|pirita/);
    // Y la regla de diseño que sigue de eso tiene que estar en la ficha, porque
    // es lo único accionable: no bajar la napa por debajo de la capa pirítica.
    expect(BIOMAS_REGIONALES_INDOMALAYA['pantanos_chao_phraya']!.suelos).toMatch(/pirítica/);
  });

  it('las dos turberas son negativas por turba, y la ficha dice no drenar', () => {
    for (const id of ['pantanos_borneo_suroeste', 'pantanos_sumatra']) {
      expect(razon(efectiva(id, HUMEDO), 'huerta'), id).toMatch(/turba/);
      expect(BIOMAS_REGIONALES_INDOMALAYA[id]!.suelos, id).toMatch(/drenar/);
    }
    expect(delta(efectiva('pantanos_borneo_suroeste', HUMEDO), 'huerta')).toBe(-15);
    expect(delta(efectiva('pantanos_sumatra', HUMEDO), 'huerta')).toBe(-10);
  });

  it('los deltas avisan que el anegamiento no está en el número', () => {
    // La regla no penaliza el anegamiento a propósito: se resuelve con obra de
    // agua, no con enmienda. Pero si el número sale −5 y el predio se inunda
    // seis meses, alguien tiene que haberlo dicho.
    expect(razon(efectiva('pantanos_irrawaddy', HUMEDO), 'huerta')).toMatch(/anegamiento/);
    expect(razon(efectiva('pantanos_tonle_sap', HUMEDO), 'huerta')).toMatch(/inundación/);
  });
});

describe('las nueve abstenciones heredan el bioma sin tocarlo', () => {
  it('las ocho de bosque tropical húmedo siguen en −25', () => {
    const humedas = SIN_MODIFICADOR.filter((id) => id !== 'sri_lanka_zona_seca' && id !== 'pinar_sumatra' && id !== 'pinar_luzon');
    expect(humedas).toHaveLength(7);
    for (const id of humedas) {
      expect(delta(efectiva(id, HUMEDO), 'huerta'), id).toBe(-25);
      expect(razon(efectiva(id, HUMEDO), 'huerta'), id).toMatch(/lixiviados/);
    }
  });

  it('y cada una explica en su texto de suelos por qué no corrigió', () => {
    // «No corrige el modificador del bioma» tiene que estar dicho en la ficha,
    // no sólo en el archivo de investigación: es lo que distingue una decisión
    // de un olvido.
    const humedas = SIN_MODIFICADOR.filter((id) => id !== 'sri_lanka_zona_seca');
    for (const id of humedas) {
      expect(BIOMAS_REGIONALES_INDOMALAYA[id]!.suelos, id).toMatch(/no corrige el modificador del bioma/);
    }
  });
});

describe('las dos turberas: donde el +20 de forestal no se puede regalar', () => {
  const TURBERAS = ['pantanos_turba_sumatra', 'pantanos_tonle_sap_mekong_turba'];

  it('confirman el −25 de huerta del bioma, pero no por lixiviación', () => {
    // El bioma pone −25 porque «la fertilidad está en la biomasa viva». Acá el
    // valor es el mismo y el motivo es otro: airear turba la oxida. Confirmar un
    // número con el argumento equivocado es lo mismo que cambiarlo mal.
    for (const id of TURBERAS) {
      expect(delta(efectiva(id, HUMEDO), 'huerta'), id).toBe(-25);
      expect(razon(efectiva(id, HUMEDO), 'huerta'), id).not.toMatch(/lixiviad/);
      expect(razon(efectiva(id, HUMEDO), 'huerta'), id).toMatch(/napa|oxida/);
    }
  });

  it('cancelan el +20 de forestal que el bioma les da', () => {
    expect(delta(BIOMAS_GLOBALES[HUMEDO]!.aptitud!, 'forestal')).toBe(20);
    for (const id of TURBERAS) {
      expect(delta(efectiva(id, HUMEDO), 'forestal'), id).toBe(0);
    }
  });

  it('y la razón de la cancelación discute lo que el bioma de verdad dice', () => {
    // El +20 del bioma habla de un sistema agroforestal de varios estratos, no
    // de una plantación. Cancelarlo diciendo que «no describe una plantación
    // segura» sería cancelar otra cosa: lo que se cancela es la lectura de que
    // el puntaje habilita el camino habitual para llegar ahí, que es drenar.
    for (const id of TURBERAS) {
      const r = razon(efectiva(id, HUMEDO), 'forestal');
      expect(r, id).toMatch(/varios estratos/);
      expect(r, id).toMatch(/napa/);
      expect(r, id).toMatch(/drenar/);
    }
  });

  it('las dos declaran que no heredan el reparto de suelos del polígono vecino', () => {
    for (const id of TURBERAS) {
      expect(BIOMAS_REGIONALES_INDOMALAYA[id]!.suelos, id).toMatch(/no se (hereda|sustituye)/);
    }
  });

  it('no se confunden con las dos de agua dulce que ya estaban', () => {
    // 277 es «Sumatran freshwater swamp» y 280 «Sumatran peat swamp»; 285 es
    // «Tonle Sap freshwater swamp» y 286 «Tonle Sap-Mekong peat swamp». Nombres
    // casi iguales, polígonos distintos, y el agua en otro lugar.
    expect(ECO_ID_INDOMALAYA[277]).toBe('pantanos_sumatra');
    expect(ECO_ID_INDOMALAYA[280]).toBe('pantanos_turba_sumatra');
    expect(ECO_ID_INDOMALAYA[285]).toBe('pantanos_tonle_sap');
    expect(ECO_ID_INDOMALAYA[286]).toBe('pantanos_tonle_sap_mekong_turba');
  });

  it('la de Sumatra trae el límite de napa que se puede medir en el predio', () => {
    // Es el único número accionable del lote: 40 cm por reglamento indonesio, y
    // la medición de campo ya estaba en 45-47.
    const s = BIOMAS_REGIONALES_INDOMALAYA['pantanos_turba_sumatra']!.suelos;
    expect(s).toMatch(/40 cm/);
    expect(s).toMatch(/PP 57\/2016/);
    expect(s).toMatch(/45-47/);
  });

  it('la del Tonlé Sap dice que es un mosaico, así que el cero es una abstención', () => {
    const f = BIOMAS_REGIONALES_INDOMALAYA['pantanos_tonle_sap_mekong_turba']!;
    expect(f.suelos).toMatch(/mosaico/);
    expect(razon(efectiva(f.id, HUMEDO), 'forestal')).toMatch(/abstenci\u00f3n/);
  });

  it('ninguna de las dos propone cultivos que la turba no banca sin drenar', () => {
    for (const id of TURBERAS) {
      expect(BIOMAS_REGIONALES_INDOMALAYA[id]!.cultivos, id).toEqual(['arroz']);
    }
  });
});

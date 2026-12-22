/**
 * La compuerta de la ausencia declarada.
 *
 * El defecto que cierra: `cultivos` es opcional y la ausencia no se distinguía
 * de la falta de datos. Veintinueve fichas regionales no la traían —hoy son
 * veintiséis—, y hasta el
 * 22/11/2026 las veintinueve recibían el mismo trato: el bloque «en esta
 * ecorregión» les ofrecía el catálogo por clase Köppen avisando que «todavía»
 * faltaba curar, y el balance hídrico del calendario les ofrecía los diez
 * cultivos genéricos del Cono Sur sin ningún cartel. En un manglar, en el Rub
 * al-Jali o en el desierto polar de Ellesmere eso es el número plausible y
 * equivocado del que habla `lib/README.md`.
 *
 * Lo que estos tests protegen no es un número: es que **no se pueda volver a
 * agregar una ficha sin lista de cultivos sin decir por qué no la tiene.** Si
 * un lote nuevo entra sin declarar el motivo, el primer test de acá falla y
 * nombra la ficha.
 */
import { describe, it, expect } from 'vitest';
import { textoDeParrafo } from '@/lib/aviso';
import { BIOMAS_REGIONALES } from '@/lib/biomasRegionales';
import { BIOMAS_GLOBALES } from '@/lib/biomasGlobales';
import { SIN_CULTIVOS } from '@/lib/sinCultivos';
import { fichaPorId } from '@/lib/contexto';
import { bloqueEcorregion } from '@/lib/especies';
import { cultivosDeFicha, CULTIVOS_KC } from '@/lib/calendario';
import { MESES, type MesDato } from '@/lib/clima';

/** Ids de las fichas regionales que no declaran cultivos. */
const sinLista = Object.entries(BIOMAS_REGIONALES)
  .filter(([, f]) => !f.cultivos?.length)
  .map(([id]) => id);

describe('toda ficha sin cultivos declara por qué', () => {
  it('la compuerta: ninguna ficha regional se queda sin motivo', () => {
    const faltan = sinLista.filter(id => !SIN_CULTIVOS[id]);
    // El mensaje importa tanto como el assert: si falla, el que agregó la ficha
    // tiene que leer qué le piden y no adivinarlo.
    expect(faltan, `Estas fichas no declaran cultivos y tampoco por qué. Agregalas a lib/sinCultivos.ts con motivo, detalle y, si el motivo es otro_uso, el uso documentado: ${faltan.join(', ')}`)
      .toEqual([]);
  });

  it('y ninguna entrada contradice a su ficha', () => {
    for (const [id, dec] of Object.entries(SIN_CULTIVOS)) {
      const ficha = BIOMAS_REGIONALES[id];
      expect(ficha, `${id} no existe en el catálogo regional`).toBeDefined();
      // Declarar el motivo de una ausencia que no existe es peor que no
      // declararlo: el programa diría que acá no se cultiva mostrando la lista.
      expect(ficha!.cultivos?.length ?? 0,
        `${id} declara ${dec.motivo} y además trae lista de cultivos`).toBe(0);
    }
  });

  it('el detalle nunca es un motivo suelto', () => {
    for (const [id, dec] of Object.entries(SIN_CULTIVOS)) {
      // Un motivo sin explicación vuelve a ser una ausencia sin explicar, sólo
      // que tipada. El umbral es bajo a propósito: no mide calidad, detecta el
      // campo puesto para pasar el test.
      expect(dec.detalle.length, `${id} tiene un detalle demasiado corto`)
        .toBeGreaterThan(80);
      expect(dec.detalle.trim().endsWith('.'), `${id}: el detalle se imprime, cerralo`).toBe(true);
    }
  });

  it('otro_uso nombra el uso y los otros dos no inventan uno', () => {
    for (const [id, dec] of Object.entries(SIN_CULTIVOS)) {
      if (dec.motivo === 'otro_uso') {
        expect(dec.uso, `${id} declara otro_uso y no dice cuál`).toBeTruthy();
      } else {
        expect(dec.uso, `${id} no es otro_uso y trae un uso`).toBeNull();
      }
    }
  });

  /**
   * El inventario. `sin_curar` es el único motivo que el tiempo arregla, así
   * que esta cuenta tiene que bajar y nunca subir: curar una ficha la baja sin
   * romper nada, y agregar una ecorregión nueva sin lista la sube y rompe.
   *
   * Nacieron tres el 22/11/2026 —Decán norte, Decán sur y Galápagos— y se
   * curaron el mismo día con estadística oficial de superficie sembrada.
   *
   * Dieciséis entraron juntas el 14/12/2026 con el bloque de cobertura de
   * Indochina, y una de ellas —el sureste siempreverde seco— se curó el
   * 15/12/2026 con el anuario de Binh Phuoc. Ese mismo día entraron las 44 que
   * cerraban Indomalaya, también por cobertura: cuarenta quedaron acá y cuatro
   * con `no_corresponde` (dos manglares, el Rann de Kutch y las islas del mar de
   * China). Están escritas una por una a propósito: la cuenta sube sólo si
   * alguien viene acá y lo declara. Curar una es sacarla de esta lista y
   * ponerle `cultivos` en el catálogo, y entonces la de abajo —la que exige que
   * las curadas tengan lista y no declaración— empieza a cuidarla.
   */
  it('las que esperan la lista son exactamente las sesenta y seis declaradas', () => {
    const porCurar = Object.entries(SIN_CULTIVOS)
      .filter(([, d]) => d.motivo === 'sin_curar')
      .map(([id]) => id)
      .sort();
    expect(porCurar).toEqual([
      'andaman_selvas',
      'annamitas_norte',
      'annamitas_sur_montano',
      'aravalli_matorral_espinoso',
      'borneo_montano',
      'borneo_tierras_bajas',
      'bushveld_central',
      'cabo_verde_bosque_seco',
      'cardamomo_camboya',
      'chin_arakan_montano',
      'chota_nagpur_seco',
      'christmas_cocos',
      'costa_malabar_humedo',
      'decan_este_humedo',
      'decan_este_siempreverde_seco',
      'desierto_thar',
      'desierto_valle_indo',
      'fiji_bosque_seco',
      'hainan_monzonico',
      'himalaya_este_latifoliado',
      'himalaya_este_subalpino',
      'himalaya_oeste_latifoliado',
      'himalaya_oeste_subalpino',
      'himalaya_pinar_subtropical',
      'himalaya_subtropical_latifoliado',
      'indochina_central_seco',
      'indochina_norte_subtropical',
      'jiangnan_siempreverde',
      'kathiawar_gir_seco',
      'kayah_karen_montano',
      'khorat_norte_deciduo',
      'kinabalu_alpino',
      'luang_prabang_montano',
      'madagascar_bosque_seco_caducifolio',
      'malasia_peninsular_montano',
      'malasia_peninsular_selvas',
      'maldivas_laquedivas_chagos',
      'marianas_bosque_seco',
      'meghalaya_subtropical',
      'mentawai_selvas',
      'mizoram_manipur_kachin',
      'myanmar_costero',
      'nansei_islas',
      'narmada_seco',
      'nicobar_selvas',
      'nueva_caledonia_bosque_seco',
      'odisha_semisiempreverde',
      'palawan_selvas',
      'pinar_noreste_india_myanmar',
      'sondas_menores_caducifolio',
      'sulu_selvas',
      'sumba_caducifolio',
      'sundaland_kerangas',
      'sur_china_vietnam_subtropical',
      'tailandia_laos_deciduo',
      'taiwan_subtropical',
      'taiwan_sur_monzonico',
      'tenasserim_tailandia_sur',
      'terai_duar',
      'timor_wetar_caducifolio',
      'triangulo_norte_subtropical',
      'triangulo_norte_templado',
      'vietnam_norte_bajo',
      'vietnam_sur_seco',
      'yap_bosque_seco',
      'zambeziano_bosque_seco_siempreverde',
    ]);
  });

  /**
   * La otra punta de la misma compuerta. Curar una ficha significa que la lista
   * está en el catálogo y que la declaración se fue: si un montaje futuro
   * regenera el catálogo y se lleva puesta la lista, la ficha volvería a caer
   * en el aviso genérico sin que nadie lo note. Acá lo nota.
   */
  it('las cuatro que se curaron tienen lista, no declaración', () => {
    const curadas: ReadonlyArray<readonly [string, string]> = [
      ['decan_norte_sal', 'arroz'],
      ['decan_sur_elefantes', 'maiz_tropical'],
      ['galapagos_matorral_xerico', 'cafe'],
      ['indochina_sureste_siempreverde_seco', 'cafe'],
    ];
    for (const [id, cultivo] of curadas) {
      const f = fichaPorId(id)!;
      expect(f.cultivos, `${id} se quedó sin lista de cultivos`).toContain(cultivo);
      expect(f.sinCultivos, `${id} ya no debería declarar motivo`).toBeUndefined();
      expect(cultivosDeFicha(f.cultivos, f.sinCultivos).origen).toBe('ficha');
    }
  });

  /**
   * Y una decisión editorial que vale la pena amarrar. Todas las demás fichas
   * llevan vetiver como especie de servicio para barreras vivas; Galápagos no,
   * porque es una gramínea introducida y la misma ficha le pone −25 a los
   * frutales porque las introducidas son las invasoras que más territorio ganan
   * en las islas. Agregarlo sería contradecir en un campo lo que el otro avisa.
   */
  it('Galápagos no lleva vetiver, y es a propósito', () => {
    expect(fichaPorId('galapagos_matorral_xerico')!.cultivos)
      .not.toContain('vetiver');
  });

  it('y las demás no son un cajón de sastre: cada motivo tiene su caso', () => {
    const cuenta = Object.values(SIN_CULTIVOS).reduce<Record<string, number>>(
      (a, d) => { a[d.motivo] = (a[d.motivo] ?? 0) + 1; return a; }, {});
    expect(cuenta['no_corresponde']).toBeGreaterThanOrEqual(20);
    expect(cuenta['otro_uso']).toBe(4);          // Pilbara, mulga, la
                                                 // sabana xérica del Kalahari
    expect(cuenta['sin_curar']).toBe(66);        // 55 de cobertura de Indomalaya,
                                                 // el bushveld y las diez del
                                                 // bioma 2, donde sí se
                                                 // cultiva y falta saber qué
    expect(Object.keys(cuenta).sort()).toEqual(['no_corresponde', 'otro_uso', 'sin_curar']);
  });

  /**
   * Los biomas globales quedan afuera de la compuerta y es a propósito. Son las
   * 14 clases de RESOLVE, y a esa escala no hay lista de cultivos que sea cierta
   * para el bioma entero: el aviso de «esto sale del catálogo climático, que es
   * más grueso» es ahí literalmente correcto. Exigirles un motivo declarado
   * sería pedir que afirmen algo sobre millones de kilómetros cuadrados.
   */
  it('los biomas globales no entran a la compuerta, y ninguno está declarado', () => {
    for (const id of Object.keys(BIOMAS_GLOBALES)) {
      expect(SIN_CULTIVOS[id], `${id} es un bioma global y no debería declarar motivo`)
        .toBeUndefined();
    }
  });
});

describe('la razón llega hasta donde se imprime', () => {
  it('fichaPorId la inyecta, porque los catálogos son generados', () => {
    const f = fichaPorId('manglares_mexico')!;
    expect(f.sinCultivos?.motivo).toBe('no_corresponde');
    expect(f.sinCultivos?.detalle).toMatch(/intermareal/);
    // Y no la inyecta donde la ficha sí trae lista.
    expect(fichaPorId('pinar_sumatra')!.sinCultivos).toBeUndefined();
  });

  const meses: MesDato[] = Array.from({ length: 12 }, (_, i) => ({
    mes: MESES[i] ?? '', viento_ms: 2,
    tmean_c: 26, tmin_c: 22, tmax_c: 31, precip_mm: 120, etp_mm: 130, balance_mm: -10,
  }));

  it('el bloque de ecorregión deja de decir "todavía" donde no es cuestión de tiempo', () => {
    const f = fichaPorId('manglares_mexico')!;
    const b = bloqueEcorregion(meses, 'Aw', f.cultivos, f.sinCultivos)!;
    expect(b.origen).toBe('koppen_no_corresponde');
    expect(textoDeParrafo(b.aviso)).toMatch(/el uso agrícola no es la pregunta/);
    expect(textoDeParrafo(b.aviso)).toMatch(/intermareal/);
    expect(textoDeParrafo(b.aviso)).not.toMatch(/todavía/);
    // Y sigue ofreciendo la lista climática: el borde del polígono no es el
    // borde del sistema productivo, y el predio puede estar en el albardón.
    expect(b.evaluadas.length).toBeGreaterThan(0);
  });

  it('en el Pilbara nombra el pastoreo en vez de hablar de cultivos', () => {
    const f = fichaPorId('pilbara_matorral')!;
    const b = bloqueEcorregion(meses, 'BWh', f.cultivos, f.sinCultivos)!;
    expect(b.origen).toBe('koppen_otro_uso');
    expect(textoDeParrafo(b.aviso)).toMatch(/pastoril extensivo/);
    expect(textoDeParrafo(b.aviso)).toMatch(/44 estaciones ganaderas/);
  });

  it('el balance hídrico avisa que esos diez cultivos no son de acá', () => {
    const f = fichaPorId('nefud_rub_al_khali')!;
    const r = cultivosDeFicha(f.cultivos, f.sinCultivos);
    expect(r.lista).toBe(CULTIVOS_KC);
    expect(r.origen).toBe('generica');
    expect(textoDeParrafo(r.aviso)).toMatch(/no son los de tu ecorregión/);
    expect(textoDeParrafo(r.aviso)).toMatch(/arena móvil/);
  });

  it('y donde la ficha sí tiene lista no aparece ningún cartel', () => {
    const f = fichaPorId('pinar_sumatra')!;
    const r = cultivosDeFicha(f.cultivos, f.sinCultivos);
    expect(r.origen).toBe('ficha');
    expect(r.aviso).toEqual([]);
    expect(r.lista.some(c => c.id === 'soja')).toBe(false);
  });

  /**
   * El caso del desierto líbico, que es el que mejor muestra por qué la lista
   * genérica no se saca. Los oasis de Siwa, Bahariya, Farafra, Dajla y Jarga
   * son agricultura milenaria adentro del mismo polígono, y son puntos: el
   * detalle los nombra en vez de callarlos.
   */
  it('la excepción documentada va en el detalle y no se borra', () => {
    expect(SIN_CULTIVOS['sahara_oriental']!.detalle).toMatch(/Siwa/);
    expect(SIN_CULTIVOS['alaska_tundra_hielo_beringia']!.detalle).toMatch(/Aleutianas/);
  });
});

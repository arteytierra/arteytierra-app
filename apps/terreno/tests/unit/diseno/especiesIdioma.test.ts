import { describe, expect, it } from 'vitest';
import {
  ESPECIES, ESPECIES_POR_ID, ordenVisible, type EvaluacionEspecie,
} from '../../../lib/especies';
import { textos } from '../../../lib/textos/servidor';
import { pt as CATALOGO } from '../../../lib/textos/pt';

/**
 * Que las 109 especies del catálogo productivo se lean en portugués.
 *
 * El guardia de `tests/unit/estetica/textos.test.ts` ya exige que el nombre y
 * la nota de cada entrada estén en el catálogo: `ESPECIES` está declarado como
 * bloque indirecto desde la 2d-28. Lo que ese guardia **no puede ver** es lo
 * que esta red mira, y son cinco cosas:
 *
 * 1. **El orden alfabético, que se calcula sobre el nombre ya traducido.** Es
 *    la misma falla que la inicial del mes de la 2d-27, con la diferencia de
 *    que no se nota mirando una pantalla: la lista sale completa, en
 *    portugués, con todas las palabras bien, y desordenada. «Durazno» y
 *    «Pessegueiro» no caen ni cerca.
 * 2. **Que el motor devuelva el mismo orden en todos los idiomas.** Importa
 *    porque `tambienPorClima` se corta en un tope: si el orden dependiera del
 *    idioma, cambiar de idioma cambiaría *qué especies* se muestran, no sólo
 *    en qué orden.
 * 3. **Las trece entradas que quedan igual que su clave**, nombradas una por
 *    una. Una entrada igual a su clave es indistinguible de un copiar y pegar
 *    que se olvidó de traducir, así que la lista de las legítimas no puede
 *    crecer sin que alguien lo decida.
 * 4. **Que el binomio latino y las clases Köppen NO estén en el catálogo.** El
 *    guardia los saltea con `salvo`; acá se comprueba que el salteo no se
 *    convirtió en una traducción puesta a mano.
 * 5. **Las trampas del vocabulario brasileño**, que ninguna cobertura puede
 *    ver porque la entrada existe y está llena. La peor no es la papa: es el
 *    ñame y el taro, donde el nombre se da vuelta según la región de Brasil y
 *    **ninguna** de las dos palabras es la correcta en todo el país.
 */

const pt = textos('pt');

/** Una evaluación de mentira: acá sólo se ordena, no se calcula nada. */
const ev = (id: string, viable = true): EvaluacionEspecie => ({
  especie: ESPECIES_POR_ID[id]!,
  siembra: [], viable, duracion_meses: 0, riego_mm: 0, razon: [],
});

/** Los trece nombres que en portugués se escriben igual, y por qué. */
const IGUALES_A_PROPOSITO = [
  // Ocho palabras que son la misma en los dos idiomas.
  'Arroz', 'Sorgo', 'Açaí', 'Sisal', 'Moringa', 'Quinoa', 'Lúpulo', 'Soja',
  // Y cinco nombres propios de plantas que Brasil no cultiva: así las nombra
  // la literatura en portugués.
  'Mistol', 'Chañar', 'Tamarugo', 'Maguey / agave', 'Lulo / naranjilla',
];

describe('las 109 especies en portugués', () => {
  it('TODAS TIENEN NOMBRE Y NOTA EN EL CATÁLOGO', () => {
    const faltan: string[] = [];
    for (const e of ESPECIES) {
      if (!(e.nombre in CATALOGO)) faltan.push(`${e.id} → nombre`);
      if (!(e.nota   in CATALOGO)) faltan.push(`${e.id} → nota`);
    }
    expect(faltan, `sin traducir:\n${faltan.join('\n')}`).toEqual([]);
    expect(ESPECIES.length).toBe(109);
  });

  it('SÓLO TRECE SE ESCRIBEN IGUAL QUE SU CLAVE', () => {
    // La nota nunca: es una oración entera y no hay oración que salga idéntica
    // en los dos idiomas.
    const iguales = ESPECIES
      .flatMap(e => [e.nombre, e.nota])
      .filter(k => pt(k) === k);
    expect(iguales.sort()).toEqual([...IGUALES_A_PROPOSITO].sort());
  });

  it('EL BINOMIO LATINO NO SE TRADUCE Y NO ESTÁ EN EL CATÁLOGO', () => {
    // `Coffea arabica` es con lo que se busca la especie en cualquier idioma, y
    // tiene mayúscula, así que para el filtro de prosa del guardia es prosa: lo
    // saltea `salvo: ['cientifico']`. Si alguien lo pusiera igual en el
    // catálogo, el salteo no avisaría nada y acá sí.
    const puestos = ESPECIES.filter(e => e.cientifico in CATALOGO);
    expect(puestos.map(e => e.cientifico)).toEqual([]);
    expect(pt('Coffea arabica')).toBe('Coffea arabica');
  });

  it('LAS CLASES KÖPPEN NO ESTÁN EN EL CATÁLOGO', () => {
    // `Af`, `BSh`, `Cwa`. Son siglas y tienen mayúscula, igual que el binomio.
    const puestas = [...new Set(ESPECIES.flatMap(e => e.koppen))]
      .filter(k => k in CATALOGO);
    expect(puestas).toEqual([]);
  });

  it('EL ORDEN ALFABÉTICO SALE DEL NOMBRE TRADUCIDO', () => {
    // El pozo de esta rebanada. En castellano «Durazno» va antes que
    // «Manzano»; en portugués «Macieira» va antes que «Pessegueiro», o sea al
    // revés. Ordenar por la clave castellana deja la lista portuguesa
    // desordenada sin que nada se vea mal en pantalla.
    const dos = [ev('manzano'), ev('durazno')];

    const enCastellano = [...dos].sort(ordenVisible()).map(e => e.especie.id);
    expect(enCastellano).toEqual(['durazno', 'manzano']);

    const enPortugues = [...dos].sort(ordenVisible(pt, 'pt'))
      .map(e => pt(e.especie.nombre));
    expect(enPortugues).toEqual(['Macieira', 'Pessegueiro']);

    // Y la prueba de que el orden es el del idioma y no el de la clave: con el
    // traductor puesto, el primero de la lista cambia.
    expect(enPortugues[0]).toBe(pt(ESPECIES_POR_ID['manzano']!.nombre));
  });

  it('LAS VIABLES VAN PRIMERO, EN LOS DOS IDIOMAS', () => {
    // El alfabético es el segundo criterio, no el primero: una especie que no
    // cierra en este clima se muestra apagada y al final, y eso no depende del
    // idioma.
    const mezcla = [ev('manzano', false), ev('durazno', true)];
    for (const orden of [ordenVisible(), ordenVisible(pt, 'pt')]) {
      expect([...mezcla].sort(orden).map(e => e.especie.id))
        .toEqual(['durazno', 'manzano']);
    }
  });

  it('LA PAPA, LA BATATA Y EL PLÁTANO NO SE DAN VUELTA', () => {
    // La trampa de la 2d-27, ahora con las especies enteras: en Brasil
    // `batata` es la papa, así que traducir «Batata / camote» por «Batata»
    // cambiaría el cultivo.
    expect(pt('Papa')).toBe('Batata');
    expect(pt('Batata / camote')).toBe('Batata-doce');
    // Y el plátano de freír, que no es el árbol de vereda.
    expect(pt('Plátano / banano')).toBe('Banana-da-terra / banana');
    expect(pt('Plátano (sombra temporaria)')).toContain('Bananeira');
  });

  it('EL ÑAME Y EL TARO LLEVAN LAS DOS PALABRAS', () => {
    // La trampa más fea del lote, y la única que no tiene respuesta correcta.
    // `inhame` es la Dioscorea en el nordeste y la Colocasia en el sudeste, así
    // que cualquiera de las dos palabras sola es la equivocada en media
    // Brasil. Las dos entradas llevan las dos, y el binomio al lado desempata.
    expect(pt('Ñame')).toBe('Inhame / cará');
    expect(pt('Taro / malanga')).toBe('Taro / inhame-coco');
    expect(ESPECIES_POR_ID['name']!.cientifico).toBe('Dioscorea alata');
    expect(ESPECIES_POR_ID['taro']!.cientifico).toBe('Colocasia esculenta');
  });

  it('LOS DOS ALGARROBOS NO SON LA MISMA PALABRA', () => {
    // Una letra de diferencia y dos géneros distintos: el europeo
    // --*Ceratonia siliqua*-- es `alfarrobeira` y el criollo --*Prosopis
    // alba*-- es `algaroba`. Un diccionario automático los junta.
    expect(pt('Algarrobo europeo')).toBe('Alfarrobeira');
    expect(pt('Algarrobo criollo')).toContain('Algaroba');
    expect(pt('Algarrobo europeo')).not.toContain('Algaroba');
  });

  it('EL AZAFRÁN NO ES LA CÚRCUMA', () => {
    // En Brasil `açafrão` a secas es la cúrcuma, que cuesta tres órdenes de
    // magnitud menos. El *Crocus sativus* es `açafrão-verdadeiro`.
    expect(pt('Azafrán')).toBe('Açafrão-verdadeiro');
  });

  it('LAS DIECISÉIS PALABRAS DE OFICIO QUE UN DICCIONARIO ERRA', () => {
    // Cada una está documentada en el comentario del bloque de `pt.ts`. Acá
    // van clavadas para que una edición distraída las acuse.
    const esperado: Array<[string, string]> = [
      ['Canavalia',           'Feijão-de-porco'],
      ['Mijo perla',          'Milheto'],
      ['Sésamo / ajonjolí',   'Gergelim'],
      ['Garbanzo',            'Grão-de-bico'],
      ['Veza',                'Ervilhaca'],
      ['Arándano',            'Mirtilo'],
      ['Raigrás perenne',     'Azevém perene'],
      ['Arce azucarero',      'Bordo-açucareiro'],
      ['Aliso',               'Amieiro'],
      ['Arracacha',           'Mandioquinha-salsa / batata-baroa'],
      ['Alcornoque',          'Sobreiro'],
      ['Encina',              'Azinheira'],
      ['Nopal',              'Palma forrageira / figo-da-índia'],
      ['Caupí / poroto de vaca', 'Feijão-caupi / feijão-de-corda'],
      ['Palmera datilera',    'Tamareira'],
      ['Granado',             'Romãzeira'],
    ];
    for (const [es, esperaba] of esperado) expect(pt(es), es).toBe(esperaba);
  });

  it('LA DEHESA ES EL MONTADO Y EL RENOVAL ES LA CAPOEIRA', () => {
    // Dos sistemas con nombre propio en cada idioma. Traducirlos palabra por
    // palabra deja una oración que no significa nada para quien la lee.
    expect(pt(ESPECIES_POR_ID['encina']!.nota)).toContain('montado');
    expect(pt(ESPECIES_POR_ID['avellano_chileno']!.nota)).toContain('capoeira');
  });
});

import { describe, expect, it } from 'vitest';

import { BIOMAS_GLOBALES } from '../../../lib/biomasGlobales';
import { BIOMAS_REGIONALES_AFRICA } from '../../../lib/biomasRegionales';
import { componerAptitud } from '../../../lib/contexto';
import { fichaDeEcorregion } from '../../../lib/ecorregiones';
import { ESPECIES } from '../../../lib/especies';
import { prodForrajera } from '../../../lib/produccion';
import { bandaUso } from '../../../lib/modulacion';
import { sinCultivosDeFicha } from '../../../lib/sinCultivos';
import type { BiomaFicha, ModificadorAptitud } from '../../../lib/biomaTipos';

/**
 * El bosque de acacias del Kalahari (ECO_ID 47), séptima ficha del reino
 * afrotropical: 10,70 millones de hectáreas entre Namibia y Botsuana, la
 * primera del catálogo en la bioregión AT9.
 *
 * Es la ficha con más material medido de las siete, y la única que mueve cuatro
 * modificadores: conserva el `pasturas +20` cambiándole la razón, sube el
 * `forestal −10` a 0, y agrega `huerta −20` y `reserva +15`.
 *
 * Los nueve riesgos que estos tests fijan, porque son lo que se vuelve a perder:
 *
 * 1. **Que alguien baje el `+20` de pasturas** leyendo la evidencia de forraje
 *    que la propia razón trae. El uso es el nativo y es el correcto: lo que está
 *    mal es la cantidad de animales, y la cantidad no es lo que este número
 *    expresa. El test exige delta 20 y exige que la razón diga por qué no baja.
 * 2. **Que se pierda el sexto choque con el motor de forraje**, que es el primero
 *    del catálogo que mide la pendiente de la curva y no un punto suelto: de 282
 *    a 502 mm la escalera de la app multiplica el forraje por 4,3 y el mismo
 *    sitio medido se movió por 1,3.
 * 3. **Que se borre la honestidad geográfica.** La estación experimental que da
 *    esos números está en el ECO_ID 97 y no en el 47, verificado contra RESOLVE.
 *    Sin esa aclaración la ficha afirma una medición interna que no tiene.
 * 4. **Que se pierda el hallazgo de composición**, que es lo más grave para esta
 *    app: con carga pesada el kilo total casi no se mueve y las especies buenas
 *    desaparecen. Un motor que sólo cuenta kilos no puede ver esa degradación.
 * 5. **Que se borren los días de helada contados.** El 64 sólo pudo deducir la
 *    helada; acá hay un conteo publicado y dos medias mensuales bajo cero, y es
 *    la clase de dato que un revisor saca por inverosímil en una sabana tropical.
 * 6. **Que se vuelva a escribir que esto es arena del Kalahari y nada más.** En
 *    tres de siete puntos medidos la clase más probable es Calcisol, no
 *    Arenosol, y esa diferencia cambia la obra, el cultivo y la carga.
 * 7. **Que alguien suba el `forestal` a +5** por analogía con el miombo seco. Acá
 *    el motivo de no hacerlo es nuevo: el problema no es que falten leñosas, es
 *    que el espesamiento arbustivo ya es una de las tres amenazas.
 * 8. **Que se borre o se baje el `reserva +15`.** No es una preferencia
 *    conservacionista: acá la reserva tiene mercado y está cuantificado.
 * 9. **Que alguien reponga el maní y la mandioca** por analogía con la ficha
 *    vecina del bosque de teca, que tiene la misma arena y 200 mm más de lluvia.
 *    El catálogo de esta app les pide 600 mm y acá hay de 405 a 520.
 */

const KALAHARI = BIOMAS_REGIONALES_AFRICA['kalahari_acacia'] as BiomaFicha;

function delta(f: BiomaFicha, uso: ModificadorAptitud['uso']) {
  return f.aptitud?.find(a => a.uso === uso);
}

/** Los textos de la ficha, para los chequeos que valen sobre todos ellos. */
function textos(f: BiomaFicha): string[] {
  return [
    f.resumen, f.vegetacion, f.fauna, f.suelos,
    ...(f.especies ?? []),
    ...(f.aptitud ?? []).map(a => a.razon),
  ];
}

describe('la ficha del bosque de acacias del Kalahari', () => {
  it('cubre el ECO_ID 47 y declara su identidad', () => {
    expect(fichaDeEcorregion(47)).toBe('kalahari_acacia');
    expect(KALAHARI).toBeDefined();
    expect(KALAHARI.id).toBe('kalahari_acacia');
    expect(KALAHARI.nombre).toMatch(/acacias/i);
  });

  it('no le atribuye saberes a nadie', () => {
    // Igual que las cuatro fichas anteriores del reino: la fuente no publica una
    // práctica con pueblo y fecha, y el campo se deja vacío en vez de llenarlo.
    expect(KALAHARI.saberes).toEqual([]);
  });

  it('declara la bioregión nueva y el objetivo de conservación más alto', () => {
    // AT9 es la primera bioregión de tierras secas del catálogo en este reino, y
    // el 91 % es más del doble que el 49 % de la ecorregión vecina.
    expect(KALAHARI.resumen).toMatch(/AT9/);
    expect(KALAHARI.resumen).toMatch(/91 %/);
    expect(KALAHARI.resumen).toMatch(/10,70 millones/);
  });

  it('declara el desajuste de altura con lo medido', () => {
    // One Earth la pone en «alrededor de 1.000 m». La app midió cinco puntos
    // contra SRTM: de 929 a 1.189, con los cuatro namibios por arriba de 1.150.
    // Esos 200 metros son lo que explica la helada.
    expect(KALAHARI.resumen).toMatch(/1\.000 metros/);
    expect(KALAHARI.resumen).toMatch(/929 a 1\.189/);
    expect(KALAHARI.resumen).toMatch(/1\.150/);
  });

  it('conserva el premio de pasturas y dice por qué no lo baja', () => {
    const global = BIOMAS_GLOBALES['resolve_sabana_tropical'] as BiomaFicha;
    expect(delta(global, 'pasturas')?.delta).toBe(20);

    const suyo = delta(KALAHARI, 'pasturas');
    expect(suyo).toBeDefined();
    expect(suyo?.delta).toBe(20);
    // La razón editorial de conservarlo, que es lo que un revisor va a querer
    // cambiar después de leer los números de más abajo.
    expect(suyo?.razon).toMatch(/no baja de 20/);
    expect(suyo?.razon).toMatch(/Lo que está mal es la cantidad de animales/);
    // Y que el pastoreo rotativo lo nombra la propia fuente de la ecorregión.
    expect(suyo?.razon).toMatch(/pastoreo rotativo/);
  });

  it('mide la pendiente del motor de forraje, no un punto suelto', () => {
    // Si alguien corrige la escalera, estos tres valores cambian y el test falla:
    // la razón de la ficha quedaría contando una aritmética que ya no es la de
    // la app.
    expect(prodForrajera(282)).toBe(700);
    expect(prodForrajera(502)).toBe(3000);
    expect(prodForrajera(907)).toBe(7000);

    const suyo = delta(KALAHARI, 'pasturas');
    // Las tres lluvias medias del ensayo y los rindes que les corresponden.
    expect(suyo?.razon).toMatch(/282/);
    expect(suyo?.razon).toMatch(/621 a 694/);
    expect(suyo?.razon).toMatch(/703 a 897/);
    expect(suyo?.razon).toMatch(/1\.228/);
    // La comparación de pendientes, que es el aporte nuevo de esta ficha.
    expect(suyo?.razon).toMatch(/por 4,3/);
    expect(suyo?.razon).toMatch(/por 1,3/);
    // Y la honestidad sobre qué se compara con qué, igual que en el 64.
    expect(suyo?.razon).toMatch(/No son exactamente la misma magnitud/);
  });

  it('dice que el dato medido es del vecino y no de adentro del polígono', () => {
    // La estación está en el ECO_ID 97. Sin esto, la ficha afirma una medición
    // interna que no tiene, que es la falla que el lote del miombo seco cometió
    // con la meseta de Makonde.
    const suyo = delta(KALAHARI, 'pasturas');
    expect(suyo?.razon).toMatch(/22 grados 2 minutos sur/);
    expect(suyo?.razon).toMatch(/sabana xérica del Kalahari y no en esta/);
    expect(suyo?.razon).toMatch(/analogía declarada del vecino/);
  });

  it('declara que el escalón de los 500 mm cae adentro de la ecorregión', () => {
    // Cien milímetros de diferencia entre dos puntos del mismo polígono y el
    // motor duplica el pasto. Es el motivo de que no haya un número único.
    expect(prodForrajera(405)).toBe(1500);
    expect(prodForrajera(436)).toBe(1500);
    expect(prodForrajera(513)).toBe(3000);
    expect(prodForrajera(520)).toBe(3000);
    // Las cuatro lluvias caen todas en la misma banda de uso, a diferencia del 64.
    for (const mm of [405, 436, 513, 520]) {
      expect(bandaUso(mm).id).toBe('arido');
      expect(bandaUso(mm).inicial).toBe(0.40);
    }
    const suyo = delta(KALAHARI, 'pasturas');
    expect(suyo?.razon).toMatch(/el motor duplica el pasto/);
  });

  it('guarda el hallazgo que un motor de kilos no puede ver', () => {
    // Lo más grave del lote para esta app: con carga pesada el total casi no se
    // mueve y las especies buenas desaparecen. El mismo rinde sale de un
    // pastizal excelente y de uno arruinado.
    const suyo = delta(KALAHARI, 'pasturas');
    expect(suyo?.razon).toMatch(/14,88/);
    expect(suyo?.razon).toMatch(/un factor de dieciocho/);
    expect(suyo?.razon).toMatch(/443, 536 y 383/);
    expect(suyo?.razon).toMatch(/no se lleva el kilo/);
    expect(suyo?.razon).toMatch(/un motor que sólo cuenta kilos/);
  });

  it('traduce la carga publicada a hectáreas por animal, con su plazo', () => {
    // El plazo importa: la capacidad de pastoreo de esa fuente es de ocho meses
    // y no de doce, y sin eso la conversión a hectáreas por vaca sale mal.
    const suyo = delta(KALAHARI, 'pasturas');
    expect(suyo?.razon).toMatch(/42 kilos de peso vivo/);
    expect(suyo?.razon).toMatch(/ocho meses y no doce/);
    expect(suyo?.razon).toMatch(/10,7 hectáreas/);
    // Y la crítica namibia al concepto que esta app todavía usa.
    expect(suyo?.razon).toMatch(/dejó de expresarse como una tasa fija/);
    expect(suyo?.razon).toMatch(/1979/);
  });

  it('agrega huerta con la helada contada, no deducida', () => {
    const global = BIOMAS_GLOBALES['resolve_sabana_tropical'] as BiomaFicha;
    expect(delta(global, 'huerta')).toBeUndefined();

    const suyo = delta(KALAHARI, 'huerta');
    expect(suyo?.delta).toBe(-20);
    // El conteo publicado, que es lo que al 64 le faltó.
    expect(suyo?.razon).toMatch(/ocho al año/);
    expect(suyo?.razon).toMatch(/dos en las del norte/);
    // Y las dos medias mensuales bajo cero, que son otra afirmación que la del 64.
    expect(suyo?.razon).toMatch(/0,3 bajo cero en Gam/);
    expect(suyo?.razon).toMatch(/0,4 bajo cero en Eiseb/);
    expect(suyo?.razon).toMatch(/la mitad de las noches de junio/);
  });

  it('dice que el número es analogía y no inventa un escalón nuevo', () => {
    // La evidencia de acá es más dura que la del 64, del miombo seco y del
    // mopane, pero no hay base cuantitativa para separarla: se escribe el motivo
    // en vez de inventar un −25.
    const suyo = delta(KALAHARI, 'huerta');
    expect(suyo?.razon).toMatch(/analogía declarada/);
    expect(suyo?.razon).toMatch(/no se inventa un escalón/);
    expect(suyo?.razon).toMatch(/se abstiene/);
  });

  it('explica por qué los cultivos no son los de la ficha vecina', () => {
    // La arena es la misma y los cultivos son otros: lo que decide no es la
    // textura sino los milímetros. Y el catálogo de la app lo respalda.
    const mani = ESPECIES.find(e => e.id === 'mani');
    const bambara = ESPECIES.find(e => e.id === 'bambara');
    expect(mani?.agua_mm).toBeGreaterThan(520);
    expect(bambara?.agua_mm).toBeGreaterThan(520);
    const suyo = delta(KALAHARI, 'huerta');
    expect(suyo?.razon).toMatch(/600/);
    expect(suyo?.razon).toMatch(/no es la textura sino los milímetros/);
  });

  it('declara cultivos con ids que existen y que entran con la lluvia medida', () => {
    const ids = new Set(ESPECIES.map(e => e.id));
    expect(KALAHARI.cultivos).toBeDefined();
    for (const c of KALAHARI.cultivos ?? []) expect(ids.has(c)).toBe(true);
    expect(KALAHARI.cultivos).toEqual(['mijo', 'caupi']);
    // Los dos piden menos agua que la lluvia del punto más seco del polígono.
    for (const c of KALAHARI.cultivos ?? []) {
      const e = ESPECIES.find(x => x.id === c);
      expect(e?.agua_mm).toBeLessThanOrEqual(405);
    }
    // Y como declara cultivos, no entra en la capa editorial de los que no.
    expect(sinCultivosDeFicha(KALAHARI.id)).toBeUndefined();
  });

  it('guarda la medición de suelo y que no es sólo arena', () => {
    // Es la primera medición de suelo que este catálogo hace adentro de un
    // polígono africano, y corrige lo que el nombre Kalahari hace esperar.
    expect(KALAHARI.suelos).toMatch(/Calcisol/);
    expect(KALAHARI.suelos).toMatch(/62 %/);
    expect(KALAHARI.suelos).toMatch(/Arenosol/);
    expect(KALAHARI.suelos).toMatch(/Gleysol/);
    // Y que siete puntos no son un reparto, así que la regla del número se calla.
    expect(KALAHARI.suelos).toMatch(/siete puntos no son un reparto/);
  });

  it('traduce el relieve a dónde se puede juntar agua', () => {
    // Un omuramba sin gradiente visible y una pan de arcilla gris son las dos
    // únicas formas de juntar agua acá, y las dos dependen de que abajo haya
    // algo que no sea arena.
    expect(KALAHARI.suelos).toMatch(/omuramba/);
    expect(KALAHARI.suelos).toMatch(/sin gradiente visible/);
    expect(KALAHARI.suelos).toMatch(/calcretas/);
    expect(KALAHARI.suelos).toMatch(/arcillas grises/);
  });

  it('conserva el ciclo de retroalimentación y la regla que sale de él', () => {
    // Explica por qué acá el error no se corrige solo, y la regla de manejo es
    // la más clara de la ficha: no importa qué cubre, importa que cubra.
    expect(KALAHARI.suelos).toMatch(/desnitrificación/);
    expect(KALAHARI.suelos).toMatch(/retroalimentación biológica/);
    expect(KALAHARI.suelos).toMatch(/sea dominada por pasto, por arbusto o por árbol/);
    expect(KALAHARI.suelos).toMatch(/importa que cubra/i);
  });

  it('sube el forestal a cero por un motivo nuevo en el catálogo', () => {
    const global = BIOMAS_GLOBALES['resolve_sabana_tropical'] as BiomaFicha;
    expect(delta(global, 'forestal')?.delta).toBe(-10);

    const suyo = delta(KALAHARI, 'forestal');
    expect(suyo?.delta).toBe(0);
    // El miombo seco sí subió a +5. Acá no, y no por falta de cifra: porque el
    // espesamiento leñoso ya es una de las tres amenazas de la ecorregión.
    expect(suyo?.razon).toMatch(/miombo seco/);
    expect(suyo?.razon).toMatch(/no es que falten leñosas, es que sobran/);
    expect(suyo?.razon).toMatch(/espesamiento arbustivo/);
    // Y el uso forestal que sí existe y tiene mercado.
    expect(suyo?.razon).toMatch(/postes de alambrado/);
  });

  it('agrega reserva con el número que la vuelve una decisión económica', () => {
    const global = BIOMAS_GLOBALES['resolve_sabana_tropical'] as BiomaFicha;
    expect(delta(global, 'reserva')).toBeUndefined();

    const suyo = delta(KALAHARI, 'reserva');
    expect(suyo?.delta).toBe(15);
    expect(suyo?.razon).toMatch(/91 %/);
    expect(suyo?.razon).toMatch(/3,5 millones de hectáreas/);
    expect(suyo?.razon).toMatch(/10 millones de hectáreas/);
    // Y por qué no sube más: el pastoreo también es nativo y también es legítimo.
    expect(suyo?.razon).toMatch(/no sube más que 15/);
  });

  it('guarda los alambrados veterinarios como decisión de predio', () => {
    // Es el hecho central de esta ficha y es una decisión humana: cientos de
    // kilómetros de cordón sanitario que colapsaron dos poblaciones.
    expect(KALAHARI.fauna).toMatch(/fiebre aftosa/);
    expect(KALAHARI.fauna).toMatch(/colapsaron/);
    expect(KALAHARI.fauna).toMatch(/296 individuos/);
    // Y que la app verificó el alcance del parque que la fuente nombra.
    expect(KALAHARI.fauna).toMatch(/Khaudum/);
  });

  it('el campo de especies es flora y no fauna', () => {
    // La fauna va en el campo de texto. Si alguien mete el guepardo o el ñu acá,
    // el calendario y el buscador de especies los toman por plantas.
    for (const e of KALAHARI.especies ?? []) {
      expect(e).not.toMatch(/guepardo|ñu|elefante|león|búfalo|cebra|tordo/i);
    }
    expect((KALAHARI.especies ?? []).some(e => /Acacia erioloba/.test(e)))
      .toBe(true);
    // La gramínea cuya presencia indica un pastizal en condición excelente.
    expect((KALAHARI.especies ?? []).some(e => /Schmidtia pappophoroides/.test(e)))
      .toBe(true);
  });

  it('el delta regional reemplaza al global y hereda lo que no toca', () => {
    const global = BIOMAS_GLOBALES['resolve_sabana_tropical'] as BiomaFicha;
    const compuesta = componerAptitud(KALAHARI.aptitud, global.aptitud);
    expect(compuesta.find(a => a.uso === 'pasturas')?.delta).toBe(20);
    expect(compuesta.find(a => a.uso === 'forestal')?.delta).toBe(0);
    expect(compuesta.find(a => a.uso === 'huerta')?.delta).toBe(-20);
    expect(compuesta.find(a => a.uso === 'reserva')?.delta).toBe(15);
    // El pasturas conserva el número del bioma pero no su razón: si alguien
    // borra el modificador regional, la razón vuelve a la del bioma y se pierde
    // todo lo medido. El test lo fija comparando las razones, no los números.
    const razonGlobal = global.aptitud?.find(a => a.uso === 'pasturas')?.razon;
    expect(compuesta.find(a => a.uso === 'pasturas')?.razon)
      .not.toBe(razonGlobal);
  });

  it('todas sus fuentes se sirven por https', () => {
    // La lección del lote anterior: el protocolo de la URL se verifica junto con
    // la licencia, antes de escribir la ficha encima.
    expect((KALAHARI.fuentes ?? []).length).toBeGreaterThanOrEqual(8);
    for (const f of KALAHARI.fuentes ?? []) {
      expect(f.url).toMatch(/^https:\/\//);
    }
  });

  it('ningún texto de la ficha lleva Markdown', () => {
    // Los campos se imprimen como texto plano: un asterisco sale asterisco.
    for (const t of textos(KALAHARI)) {
      expect(t).not.toMatch(/[*`]/);
    }
  });
});

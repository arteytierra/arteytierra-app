import { describe, expect, it } from 'vitest';

import { BIOMAS_GLOBALES } from '../../../lib/biomasGlobales';
import { BIOMAS_REGIONALES_AFRICA } from '../../../lib/biomasRegionales';
import { componerAptitud } from '../../../lib/contexto';
import { fichaDeEcorregion } from '../../../lib/ecorregiones';
import { prodForrajera } from '../../../lib/produccion';
import { bandaUso } from '../../../lib/modulacion';
import { sinCultivosDeFicha } from '../../../lib/sinCultivos';
import type { BiomaFicha, ModificadorAptitud } from '../../../lib/biomaTipos';

/**
 * La sabana xérica del Kalahari (ECO_ID 97), octava ficha del reino
 * afrotropical y la más grande de las ocho: 68,86 millones de hectáreas entre
 * Botsuana, Namibia y Sudáfrica, casi el doble que la segunda.
 *
 * Es la primera ficha africana del catálogo que **no es de sabana**. RESOLVE la
 * clasifica en el bioma 13 —desierto y matorral xerófilo—, así que el bioma
 * global con el que compone no es `resolve_sabana_tropical` sino
 * `resolve_desierto_matorral_xerofilo`, y eso invierte el signo del
 * modificador que más pesa: la vecina del mismo bloque premia las pasturas con
 * +20 y ésta las penaliza con −15.
 *
 * Y es la primera del reino que **no mueve ningún número heredado**: conserva
 * los tres del bioma global cambiándoles la razón, y agrega el forestal que el
 * bioma no nombra.
 *
 * Los nueve riesgos que estos tests fijan:
 *
 * 1. **Que la ficha termine colgando del bioma equivocado.** Es el riesgo
 *    central y el más caro: si el 97 pasara a resolver por la sabana tropical,
 *    `pasturas` saltaría de −15 a +20 —treinta y cinco puntos— y la app
 *    recomendaría cargar animales en el desierto más frío del reino. El test
 *    ata el bioma global por nombre y verifica los tres deltas que hereda.
 * 2. **Que alguien “armonice” los números con los de la ficha vecina**, que
 *    comparte bioregión (AT9), arena y buena parte del gradiente de lluvia pero
 *    no el bioma. El test exige que los dos `pasturas` tengan signo opuesto.
 * 3. **Que se pierda el séptimo choque con el motor de forraje**, que es el
 *    único de los siete donde la conversión no la derivó acequia sino la propia
 *    fuente: la FAO publica 30 a 40 ha por unidad de ganado mayor y publica con
 *    qué convertirlo (11,25 kg MS/unidad/día, factor de uso 0,4). El test
 *    recalcula la aritmética, así que si la cuenta de la razón estuviera mal
 *    falla acá y no en una lectura.
 * 4. **Que alguien reponga una lista de cultivos.** Ninguna fuente relevada
 *    documenta agricultura en el polígono y la FAO lo describe como área de
 *    producción ganadera extensiva: la ficha va a `sinCultivos` con motivo
 *    `otro_uso`, que es distinto de `sin_curar` y no es un pendiente.
 * 5. **Que se borre que el agua existe y puede no servir.** El bioma global
 *    dice que sin agua traída de otro lado no hay huerta; acá la hay, y lo que
 *    decide es su salinidad. Es la diferencia entre medir lluvia y medir la
 *    conductividad del pozo, y es lo primero que se pierde al resumir.
 * 6. **Que se suavice el forestal.** Es el único delta nuevo de la ficha y va
 *    en contra de la intuición restauradora: acá el problema no es que falten
 *    leñosas sino que avanzan, y plantar es acelerar la degradación dominante.
 * 7. **Que alguien suba el `reserva` copiando el argumento de la vecina.** En
 *    Namibia el +15 lo sostiene un mercado de caza cuantificado; en Botsuana la
 *    veda nacional rige desde principios de 2014 y los cotos privados dan
 *    pérdida. El número es el mismo y el fundamento no, y el test lo separa.
 * 8. **Que se pierda que el año manda más que el manejo.** Entre 2000 y 2013 la
 *    variabilidad interanual del índice de vegetación fue mayor que cualquier
 *    efecto del uso de la tierra, que es el argumento más fuerte que este
 *    catálogo tiene contra una carga fija por superficie.
 * 9. **Que se confundan las dos Schmidtia.** La perenne `pappophoroides`
 *    indica condición excelente y la anual `kalahariensis` domina lo
 *    sobrepastoreado: mismo género, señales opuestas, y la ficha es el único
 *    lugar donde eso queda escrito.
 */

const XERICA = BIOMAS_REGIONALES_AFRICA['kalahari_xerica'] as BiomaFicha;
const ACACIA = BIOMAS_REGIONALES_AFRICA['kalahari_acacia'] as BiomaFicha;
const DESIERTO = BIOMAS_GLOBALES['resolve_desierto_matorral_xerofilo'] as BiomaFicha;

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

describe('la ficha de la sabana xérica del Kalahari', () => {
  it('cubre el ECO_ID 97 y declara su identidad', () => {
    expect(fichaDeEcorregion(97)).toBe('kalahari_xerica');
    expect(XERICA).toBeDefined();
    expect(XERICA.id).toBe('kalahari_xerica');
    expect(XERICA.nombre).toMatch(/xérica/i);
  });

  it('no le atribuye saberes a nadie', () => {
    // Igual que las siete anteriores del reino: no hay práctica publicada con
    // pueblo y fecha, y el campo se deja vacío en vez de llenarlo. Lo que la
    // fuente de la FAO sí dice sobre los San es material de otra capa, que
    // tiene su propia compuerta.
    expect(XERICA.saberes).toEqual([]);
  });

  it('es la más grande del reino y declara su bioregión y su objetivo', () => {
    expect(XERICA.resumen).toMatch(/68,86 millones/);
    expect(XERICA.resumen).toMatch(/AT9/);
    expect(XERICA.resumen).toMatch(/52 %/);
    // Tres países, que es lo que vuelve comparables dos fuentes de carga
    // medidas con métodos distintos.
    expect(XERICA.resumen).toMatch(/Botsuana, Namibia y Sudáfrica/);
  });

  // ─── 1. El bioma correcto ─────────────────────────────────────────────────

  it('compone con el bioma de desierto y no con el de sabana', () => {
    // Si este test falla, lo que cambió no es un texto: es de qué bioma cuelga
    // la ficha, y con él los tres modificadores que hereda.
    expect(DESIERTO).toBeDefined();
    expect(delta(DESIERTO, 'huerta')?.delta).toBe(-25);
    expect(delta(DESIERTO, 'pasturas')?.delta).toBe(-15);
    expect(delta(DESIERTO, 'reserva')?.delta).toBe(15);
    // Y el bioma de desierto no nombra el uso forestal: por eso el −20 de la
    // ficha es un agregado y no un reemplazo.
    expect(delta(DESIERTO, 'forestal')).toBeUndefined();
  });

  it('conserva los tres números heredados y les cambia la razón', () => {
    // El patrón del lote del 47 aplicado a tres modificadores en vez de uno: se
    // comparan las razones, no los números, porque los números son iguales a
    // propósito.
    for (const uso of ['huerta', 'pasturas', 'reserva'] as const) {
      const suyo = delta(XERICA, uso);
      const heredado = delta(DESIERTO, uso);
      expect(suyo?.delta).toBe(heredado?.delta);
      expect(suyo?.razon).not.toBe(heredado?.razon);
    }
  });

  it('el compuesto hereda el número del bioma y la razón de la ficha', () => {
    const compuesto = componerAptitud(XERICA.aptitud, DESIERTO.aptitud);
    const pasturas = compuesto.find(a => a.uso === 'pasturas');
    expect(pasturas?.delta).toBe(-15);
    expect(pasturas?.razon).toBe(delta(XERICA, 'pasturas')?.razon);
    // Y el forestal que sólo existe en la ficha llega al compuesto.
    expect(compuesto.find(a => a.uso === 'forestal')?.delta).toBe(-20);
  });

  // ─── 2. Contra la vecina del mismo bloque ─────────────────────────────────

  it('tiene el pasturas de signo opuesto al de la ficha vecina', () => {
    // Las dos son del AT9, comparten la arena del Kalahari y se tocan; lo que
    // no comparten es el bioma. Que una premie el pastoreo y la otra lo penalice
    // es correcto y es justamente lo que un “arreglo de consistencia” borraría.
    const suyo = delta(XERICA, 'pasturas')?.delta ?? 0;
    const vecino = delta(ACACIA, 'pasturas')?.delta ?? 0;
    expect(vecino).toBe(20);
    expect(suyo).toBe(-15);
    expect(Math.sign(suyo)).not.toBe(Math.sign(vecino));
  });

  // ─── 3. El séptimo choque con el motor de forraje ─────────────────────────

  it('recalcula la conversión que publica la FAO', () => {
    // 11,25 kg MS por unidad y por día, factor de uso 0,4: la producción que
    // hace falta para sostener una unidad todo el año, repartida sobre la
    // superficie que la fuente le asigna.
    const consumoAnual = 11.25 * 365;           // 4.106,25 kg MS/unidad/año
    const produccionNecesaria = consumoAnual / 0.4;  // 10.265,6 kg MS/unidad
    expect(Math.round(produccionNecesaria / 40)).toBe(257);
    expect(Math.round(produccionNecesaria / 30)).toBe(342);
    // Y la razón de la ficha tiene que decir esos mismos dos números, o estaría
    // contando una cuenta que no es ésta.
    const razon = delta(XERICA, 'pasturas')?.razon ?? '';
    expect(razon).toMatch(/257 a 342/);
    expect(razon).toMatch(/11,25/);
    expect(razon).toMatch(/0,4/);
    expect(razon).toMatch(/30 a 40 hectáreas/);
  });

  it('fija lo que la escalera devuelve para las lluvias medidas', () => {
    // Nueve puntos verificados adentro del polígono. Si alguien corrige la
    // escalera, estos valores cambian y el test falla: la razón de la ficha
    // quedaría contando una aritmética que ya no es la de la app.
    for (const mm of [238, 240, 287]) expect(prodForrajera(mm)).toBe(700);
    for (const mm of [400, 406, 407, 413, 423, 450]) {
      expect(prodForrajera(mm)).toBe(1500);
    }
    // Contra los 257 a 342 derivados de la fuente: la app da de dos a seis
    // veces más, y el error va para el lado peligroso.
    expect(700 / 342).toBeGreaterThan(2);
    expect(1500 / 257).toBeGreaterThan(5);
    expect(delta(XERICA, 'pasturas')?.razon).toMatch(/de dos a seis veces más/);
  });

  it('el gradiente cruza también la banda de uso, no sólo el forraje', () => {
    // Lo que el 47 no tenía: allá las cuatro lluvias caían en la misma banda y
    // el problema era puro escalón de forraje. Acá el umbral de los 304,8 mm de
    // `modulacion.ts` pasa por el medio del polígono, así que los dos motores
    // cambian de escalón adentro de la misma ecorregión.
    for (const mm of [238, 240, 287]) {
      const banda = bandaUso(mm);
      expect(banda.id).toBe('desertico');
      expect(banda.inicial).toBe(0.30);
    }
    for (const mm of [400, 406, 407, 413, 423, 450]) {
      const banda = bandaUso(mm);
      expect(banda.id).toBe('arido');
      expect(banda.inicial).toBe(0.40);
    }
    // Y el efecto combinado, que es el número que llega al usuario: la oferta
    // aprovechable casi se triplica por 113 mm de diferencia.
    expect(prodForrajera(287) * bandaUso(287).inicial).toBeCloseTo(210, 5);
    expect(prodForrajera(400) * bandaUso(400).inicial).toBeCloseTo(600, 5);
    expect(delta(XERICA, 'pasturas')?.razon)
      .toMatch(/cruza los dos escalones a la vez/);
    expect(delta(XERICA, 'pasturas')?.razon).toMatch(/de 210 a 600 kg/);
  });

  it('declara las cargas reales y que son más pesadas que la capacidad', () => {
    const razon = delta(XERICA, 'pasturas')?.razon ?? '';
    expect(razon).toMatch(/9 a 20 hectáreas/);
    expect(razon).toMatch(/11 de media en el pastoreo comunal/);
    expect(razon).toMatch(/14 en las estancias privadas/);
    expect(razon).toMatch(/9,5 en los cotos de caza/);
    expect(razon).toMatch(/de dos a cuatro veces más pesadas/);
  });

  it('cierra el pendiente del piósfero con sus distancias', () => {
    // El lote del 47 dejó anotado que no había conseguido abierta ninguna fuente
    // con las distancias del piósfero. Ésta las tiene: diez sitios, transectos
    // de cinco kilómetros, y la caída de la gramínea que fija la duna medida
    // hasta 1,2 km de la perforación.
    expect(delta(XERICA, 'pasturas')?.razon).toMatch(/cinco kilómetros desde la aguada/);
    expect(delta(XERICA, 'pasturas')?.razon).toMatch(/70 a 90 % de suelo desnudo/);
    expect(XERICA.suelos).toMatch(/1,2 kilómetros de la perforación/);
  });

  // ─── 8. El año manda más que el manejo ────────────────────────────────────

  it('declara que la variabilidad entre años supera al manejo', () => {
    const razon = delta(XERICA, 'pasturas')?.razon ?? '';
    expect(razon).toMatch(/entre 2000 y 2013/);
    expect(razon).toMatch(/mayor que cualquier efecto del uso de la tierra/);
    expect(razon).toMatch(/una carga fija es la forma de equivocarse/);
  });

  // ─── 4 y 5. Lo que no se planta, y por qué ────────────────────────────────

  it('no declara cultivos y el motivo no es un pendiente', () => {
    expect(XERICA.cultivos).toBeUndefined();
    const sc = sinCultivosDeFicha(XERICA.id);
    expect(sc).toBeDefined();
    // `otro_uso` dice que acá se produce otra cosa; `sin_curar` diría que falta
    // relevar. Son afirmaciones distintas y sólo una es verdadera.
    expect(sc?.motivo).toBe('otro_uso');
    expect(sc?.motivo).not.toBe('sin_curar');
    expect(sc?.uso).toBe('pastoril extensivo');
    expect(sc?.detalle).toMatch(/con qué carga/);
  });

  it('dice que el agua existe y que lo que decide es su salinidad', () => {
    const razon = delta(XERICA, 'huerta')?.razon ?? '';
    expect(razon).toMatch(/el agua traída existe/);
    expect(razon).toMatch(/salinidad/);
    expect(razon).toMatch(/conductividad del agua del pozo/);
    // Y los 2.000 km² que la fuente nombra, que es la medida de qué tan grande
    // es el problema.
    expect(razon).toMatch(/2\.000 kilómetros cuadrados/);
  });

  it('cuenta las heladas, que son las más severas del reino', () => {
    const razon = delta(XERICA, 'huerta')?.razon ?? '';
    expect(razon).toMatch(/ocho de los nueve puntos/);
    expect(razon).toMatch(/cinco meses seguidos en Kuruman/);
    expect(razon).toMatch(/3,7 grados bajo cero/);
    // El extremo que publica la fuente, que es lo que un revisor saca por
    // inverosímil al lado de la palabra «sabana».
    expect(razon).toMatch(/catorce bajo cero/);
  });

  // ─── 6 y 7. El delta nuevo y el que no sube ───────────────────────────────

  it('penaliza lo forestal porque la leñosa es la degradación', () => {
    const suyo = delta(XERICA, 'forestal');
    expect(suyo?.delta).toBe(-20);
    expect(suyo?.razon).toMatch(/la forma dominante de degradación/);
    expect(suyo?.razon).toMatch(/Rhigozum trichotomum/);
    expect(suyo?.razon).toMatch(/Lo que falta acá no es árbol/);
  });

  it('no sube el reserva, y dice por qué no corre el argumento vecino', () => {
    const suyo = delta(XERICA, 'reserva');
    expect(suyo?.delta).toBe(15);
    expect(suyo?.razon).toMatch(/veda nacional de caza/);
    expect(suyo?.razon).toMatch(/2014/);
    expect(suyo?.razon).toMatch(/1931/);
    expect(suyo?.razon).toMatch(/la función ecológica y no un mercado/);
    // El de la vecina sí se apoya en el mercado: son dos fundamentos distintos
    // para el mismo número, y el test los separa.
    expect(delta(ACACIA, 'reserva')?.delta).toBe(15);
  });

  // ─── 9. Las dos Schmidtia ─────────────────────────────────────────────────

  it('distingue las dos Schmidtia, que dicen cosas opuestas', () => {
    expect(XERICA.vegetacion).toMatch(/Schmidtia pappophoroides/);
    expect(XERICA.vegetacion).toMatch(/Schmidtia kalahariensis/);
    expect(XERICA.vegetacion).toMatch(/condición excelente/);
    // Y la perenne buena está en la lista de especies; la anual indicadora de
    // sobrepastoreo no, porque la lista es de lo que compone la ecorregión.
    expect(XERICA.especies).toContain('Schmidtia pappophoroides');
  });

  it('corrobora con la medición propia el sustrato de la degradación árida', () => {
    // La fuente dice que el espesamiento de Rhigozum es sobre suelos calcáreos;
    // los tres puntos del suroeste dieron Calcisol. Es la convergencia más
    // fuerte del lote y la que se pierde al acortar el campo.
    expect(XERICA.suelos).toMatch(/Calcisol/);
    expect(XERICA.suelos).toMatch(/suelos calcáreos/);
    expect(XERICA.suelos).toMatch(/72 % en Khutse/);
    // Y la abstención: nueve puntos no son un reparto de superficie.
    expect(XERICA.suelos).toMatch(/no son un reparto de superficie/);
  });

  // ─── Contrato de las fichas ───────────────────────────────────────────────

  it('cita las fuentes y todas son https', () => {
    const fuentes = XERICA.fuentes ?? [];
    expect(fuentes.length).toBeGreaterThanOrEqual(10);
    for (const f of fuentes) {
      expect(f.url).toMatch(/^https:\/\//);
      expect(f.label.length).toBeGreaterThan(10);
    }
    // Las cuatro que son propias de esta ficha.
    const urls = fuentes.map(f => f.url).join(' ');
    expect(urls).toMatch(/kalahari-xeric-savanna/);
    expect(urls).toMatch(/y8344e08/);
    expect(urls).toMatch(/aje\.12265/);
    expect(urls).toMatch(/Botswana_Kalahari_2015/);
  });

  it('no lleva Markdown en ningún texto', () => {
    for (const t of textos(XERICA)) {
      expect(t).not.toMatch(/\*/);
      expect(t).not.toMatch(/`/);
    }
  });

  it('la lista de especies es flora y lleva el binomio', () => {
    const especies = XERICA.especies ?? [];
    expect(especies.length).toBeGreaterThanOrEqual(10);
    // La fauna va en su propio campo: el gemsbok y el león son del texto, no de
    // la lista.
    for (const e of especies) {
      expect(e).not.toMatch(/gemsbok|león|hiena|chacal|tejedor/i);
    }
    expect(XERICA.fauna).toMatch(/gemsbok/);
  });
});

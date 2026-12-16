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
 * El bosque de teca del Zambeze (ECO_ID 64), sexta ficha del reino afrotropical
 * y la más grande de las seis: 36,05 millones de hectáreas sobre arena profunda
 * del Kalahari en cinco países.
 *
 * Rompe la racha de tres fichas seguidas que conservaban el número del bioma y
 * le cambiaban la razón. Acá los tres modificadores se mueven: el `pasturas +20`
 * del bioma de sabana baja a 0, el `forestal −10` sube a 0, y se agrega
 * `huerta −20`. Es la primera ficha del reino con fitomasa herbácea medida
 * adentro del polígono, y por eso el choque con `prodForrajera` deja de ser una
 * composición propia y pasa a ser un contraste con una medición del lugar.
 *
 * Los siete riesgos que estos tests fijan, porque son lo que se vuelve a perder:
 *
 * 1. **Que alguien reponga el `+20` del bioma** mirando el nombre del bioma y no
 *    la ecorregión. El primario dice que en este bosque el crecimiento de
 *    gramíneas y hierbas está casi ausente, y el ensayo mide de 278 a 535 kg de
 *    materia seca por hectárea. El test exige delta 0 y exige que la razón traiga
 *    los gramos medidos.
 * 2. **Que el quinto choque con el motor de forraje se pierda.** El test ata la
 *    escalera de `prodForrajera` y la banda de `bandaUso` sobre las tres lluvias
 *    medidas, así que si alguien corrige el motor el test falla y obliga a
 *    reescribir la razón.
 * 3. **Que se borre el cruce de bandas adentro de una sola ecorregión.** 591 mm
 *    en Gwayi caen en la banda árida y 764 en Sesheke en la húmeda: la misma
 *    ficha abarca dos bandas de uso y tres escalones de forraje, y por eso no
 *    puede haber un número único de pastura.
 * 4. **Que alguien lea las cargas del ensayo como capacidad de carga.** Tres
 *    vacas y cuatro cabras por hectárea es un tratamiento para estudiar
 *    combustible de fuego, no una recomendación. El test exige que la razón lo
 *    aclare.
 * 5. **Que se pierda la distinción entre las dos arenas del Kalahari.** No son
 *    dos opiniones sobre si la arena retiene agua: son dos suelos, y los separa
 *    el porcentaje de arena fina de los primeros 30 cm, que es medible en el
 *    predio.
 * 6. **Que se borre la helada.** Es la primera ficha de sabana tropical de este
 *    catálogo que declara helada, y es la clase de dato que un revisor saca por
 *    inverosímil.
 * 7. **Que se suba el `forestal` a +5** por analogía con el miombo seco. Acá no
 *    corresponde, y el motivo no es que falte la cifra sino que la cifra que hay
 *    desaconseja prometer rendimiento: 13 cm de crecimiento el primer año y
 *    semilla recién a los 30 años.
 */

const BAIKIAEA = BIOMAS_REGIONALES_AFRICA['zambezian_baikiaea'] as BiomaFicha;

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

describe('la ficha del bosque de teca del Zambeze', () => {
  it('cubre el ECO_ID 64 y declara su identidad', () => {
    expect(fichaDeEcorregion(64)).toBe('zambezian_baikiaea');
    expect(BAIKIAEA).toBeDefined();
    expect(BAIKIAEA.id).toBe('zambezian_baikiaea');
    expect(BAIKIAEA.nombre).toMatch(/teca/i);
  });

  it('no le atribuye saberes a nadie', () => {
    // Igual que el mopane, el bushveld y el Limpopo: la fuente de la ecorregión
    // no publica una práctica con pueblo y fecha, y acá el campo se deja vacío
    // en vez de llenarlo con generalidades.
    expect(BAIKIAEA.saberes).toEqual([]);
  });

  it('declara que las dos fuentes no coinciden en la altura, y cuál acierta', () => {
    // One Earth publica una planicie de 800 a 1.000 m y la FAO de 1961 de 900 a
    // 1.200. La app midió siete puntos contra SRTM de 30 m: de 905 a 1.112. La
    // fuente vieja le acierta mejor que la nueva, y eso hay que decirlo porque
    // es el segundo lote seguido en que la altura publicada por One Earth no
    // cubre su propio polígono.
    expect(BAIKIAEA.resumen).toMatch(/800 a 1\.000/);
    expect(BAIKIAEA.resumen).toMatch(/900 a 1\.200/);
    expect(BAIKIAEA.resumen).toMatch(/905 a 1\.112/);
  });

  it('baja el premio de pasturas del bioma a cero, con fitomasa medida', () => {
    const global = BIOMAS_GLOBALES['resolve_sabana_tropical'] as BiomaFicha;
    const suGlobal = delta(global, 'pasturas');
    expect(suGlobal?.delta).toBe(20);

    const suyo = delta(BAIKIAEA, 'pasturas');
    expect(suyo).toBeDefined();
    expect(suyo?.delta).toBe(0);
    // Los gramos de materia seca por metro cuadrado del ensayo, y su conversión.
    expect(suyo?.razon).toMatch(/53,5/);
    expect(suyo?.razon).toMatch(/27,8/);
    expect(suyo?.razon).toMatch(/278 a 535/);
    // El mantillo, que es lo que sostiene el argumento contra los 3.000.
    expect(suyo?.razon).toMatch(/2\.054/);
  });

  it('dice que el forraje de la app contradice a la medición del lugar', () => {
    // Si alguien corrige el motor de forraje o la banda de uso, estos tres
    // valores cambian y el test falla: la razón de la ficha quedaría contando
    // una aritmética que ya no es la de la app.
    expect(prodForrajera(591)).toBe(3000);
    expect(bandaUso(591).id).toBe('arido');
    expect(bandaUso(591).inicial).toBe(0.40);

    const suyo = delta(BAIKIAEA, 'pasturas');
    expect(suyo?.razon).toMatch(/591/);
    expect(suyo?.razon).toMatch(/3\.000/);
    expect(suyo?.razon).toMatch(/orden de magnitud/);
    // Y la honestidad sobre qué se está comparando con qué.
    expect(suyo?.razon).toMatch(/No son la misma magnitud/);
  });

  it('declara que una sola ecorregión cruza dos bandas de uso', () => {
    // Éste es el motivo editorial de que no haya un número único de pastura:
    // las tres lluvias medidas caen en dos bandas y en dos escalones distintos.
    expect(bandaUso(591).id).toBe('arido');
    expect(bandaUso(764).id).toBe('humedo');
    expect(bandaUso(890).id).toBe('humedo');
    expect(prodForrajera(591)).toBe(3000);
    expect(prodForrajera(764)).toBe(5000);
    expect(BAIKIAEA.resumen).toMatch(/591/);
    expect(BAIKIAEA.resumen).toMatch(/764/);
    expect(BAIKIAEA.resumen).toMatch(/890/);
    expect(BAIKIAEA.resumen).toMatch(/dos de las tres bandas de uso/);
  });

  it('aclara que las cargas del ensayo no son capacidad de carga', () => {
    // El ensayo estudiaba combustible de fuego y sus cargas son altísimas a
    // propósito. Sin esta aclaración, alguien lee «tres vacas por hectárea» en
    // arena del Kalahari y hace un desastre.
    const suyo = delta(BAIKIAEA, 'pasturas');
    expect(suyo?.razon).toMatch(/combustible/);
    expect(suyo?.razon).toMatch(/no se pueden leer como capacidad de carga/);
    expect(suyo?.razon).toMatch(/0,1 unidades ganaderas/);
  });

  it('agrega huerta y dice que el número es analogía y no medición', () => {
    const global = BIOMAS_GLOBALES['resolve_sabana_tropical'] as BiomaFicha;
    // El bioma de sabana no nombra la huerta: esto es un agregado.
    expect(delta(global, 'huerta')).toBeUndefined();

    const suyo = delta(BAIKIAEA, 'huerta');
    expect(suyo?.delta).toBe(-20);
    expect(suyo?.razon).toMatch(/analogía declarada/);
    expect(suyo?.razon).toMatch(/no por una medición propia/);
    // Y que no sale de la regla del número de la app.
    expect(suyo?.razon).toMatch(/no se extrajo/);
  });

  it('dice lo incómodo: acá la práctica de conservación paga una penalidad', () => {
    // Es lo contrario de lo que esta app recomienda en casi todos los demás
    // lugares, y por eso es lo primero que alguien va a querer suavizar.
    const suyo = delta(BAIKIAEA, 'huerta');
    expect(suyo?.razon).toMatch(/penalidades de rendimiento/);
    expect(suyo?.razon).toMatch(/estabilizar\s+materia orgánica/);
    expect(suyo?.razon).toMatch(/techo\s+físico/);
    // Pero sin convertirlo en una excusa para no cubrir el suelo.
    expect(suyo?.razon).toMatch(/No es una razón para no cubrir el suelo/);
  });

  it('declara la helada, con las dos fuentes y con la medición propia', () => {
    const suyo = delta(BAIKIAEA, 'huerta');
    expect(suyo?.razon).toMatch(/5 grados bajo cero/);
    expect(suyo?.razon).toMatch(/localmente/);
    expect(suyo?.razon).toMatch(/2,1 grados/);
    // La honestidad sobre el límite de lo medido.
    expect(suyo?.razon).toMatch(/no puede confirmar un extremo/);
    expect(suyo?.razon).toMatch(/radiación y es local/);
  });

  it('sube el forestal a cero y explica por qué no sube a cinco', () => {
    const global = BIOMAS_GLOBALES['resolve_sabana_tropical'] as BiomaFicha;
    expect(delta(global, 'forestal')?.delta).toBe(-10);

    const suyo = delta(BAIKIAEA, 'forestal');
    expect(suyo?.delta).toBe(0);
    // El miombo seco sí subió a +5. Acá el motivo de no hacerlo está publicado.
    expect(suyo?.razon).toMatch(/miombo seco/);
    expect(suyo?.razon).toMatch(/13 centímetros el primer año/);
    expect(suyo?.razon).toMatch(/30 años/);
    expect(suyo?.razon).toMatch(/puede desaparecer por completo/);
  });

  it('conserva las dos arenas del Kalahari con el dato que las separa', () => {
    // Lo que parecía una contradicción entre fuentes son dos suelos, y el
    // porcentaje de arena fina del primer palmo es lo que los distingue. Es la
    // única parte de esta ficha que un productor puede medir él mismo.
    expect(BAIKIAEA.suelos).toMatch(/20 %/);
    expect(BAIKIAEA.suelos).toMatch(/50 %/);
    expect(BAIKIAEA.suelos).toMatch(/30 centímetros/);
    expect(BAIKIAEA.suelos).toMatch(/capilaridad/);
  });

  it('traduce la arena a una advertencia de obra', () => {
    // En casi todo el resto del catálogo la pregunta es cómo frenar el agua que
    // corre. Acá no corre: se va para abajo, y eso cambia qué obra tiene sentido.
    expect(BAIKIAEA.suelos).toMatch(/escurrimiento superficial es mínimo/);
    expect(BAIKIAEA.suelos).toMatch(/represa/);
  });

  it('declara cultivos con ids que existen y no inventa el resto', () => {
    const ids = new Set(ESPECIES.map(e => e.id));
    expect(BAIKIAEA.cultivos).toBeDefined();
    for (const c of BAIKIAEA.cultivos ?? []) expect(ids.has(c)).toBe(true);
    // Son los dos que la fuente nombra como mejor adaptados a un Arenosol.
    expect(BAIKIAEA.cultivos).toEqual(['yuca', 'mani']);
    // Y como declara cultivos, no entra en la capa editorial de los que no.
    expect(sinCultivosDeFicha(BAIKIAEA.id)).toBeUndefined();
  });

  it('dice que el tabaco quedó afuera por falta de catálogo, no de fuente', () => {
    // La fuente lo nombra junto al maní y la mandioca. No está en ESPECIES, y
    // esto deja anotado por qué no está en la ficha.
    const ids = new Set(ESPECIES.map(e => e.id));
    expect(ids.has('tabaco')).toBe(false);
    expect(delta(BAIKIAEA, 'huerta')?.razon).toMatch(/tabaco/);
  });

  it('el campo de especies es flora y no fauna', () => {
    // La fauna va en el campo de texto. Si alguien mete la cebra o el rinoceronte
    // acá, el calendario y el buscador de especies los toman por plantas.
    for (const e of BAIKIAEA.especies ?? []) {
      expect(e).not.toMatch(/cebra|rinoceronte|elefante|león|búfalo|jirafa/i);
    }
    expect(BAIKIAEA.especies).toContain('Guibourtia coleosperma');
    expect((BAIKIAEA.especies ?? []).some(e => /Baikiaea plurijuga/.test(e)))
      .toBe(true);
  });

  it('el delta regional reemplaza al global y hereda lo que no toca', () => {
    const global = BIOMAS_GLOBALES['resolve_sabana_tropical'] as BiomaFicha;
    const compuesta = componerAptitud(BAIKIAEA.aptitud, global.aptitud);
    expect(compuesta.find(a => a.uso === 'pasturas')?.delta).toBe(0);
    expect(compuesta.find(a => a.uso === 'forestal')?.delta).toBe(0);
    expect(compuesta.find(a => a.uso === 'huerta')?.delta).toBe(-20);
    // No declara reserva: lo que hereda tiene que seguir siendo lo del bioma.
    expect(delta(BAIKIAEA, 'reserva')).toBeUndefined();
    const suReserva = global.aptitud?.find(a => a.uso === 'reserva');
    expect(compuesta.find(a => a.uso === 'reserva')?.delta)
      .toBe(suReserva?.delta);
  });

  it('todas sus fuentes se sirven por https', () => {
    // Un informe nacional de Zambia tenía los datos de suelo del primer borrador
    // y quedó afuera por esto: su PDF se sirve sólo por http.
    expect((BAIKIAEA.fuentes ?? []).length).toBeGreaterThanOrEqual(5);
    for (const f of BAIKIAEA.fuentes ?? []) {
      expect(f.url).toMatch(/^https:\/\//);
    }
  });

  it('ningún texto de la ficha lleva Markdown', () => {
    // Los campos se imprimen como texto plano: un asterisco sale asterisco.
    for (const t of textos(BAIKIAEA)) {
      expect(t).not.toMatch(/[*`]/);
    }
  });
});

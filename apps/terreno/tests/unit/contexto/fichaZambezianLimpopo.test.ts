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
 * El bosque mixto zambeziano-Limpopo (ECO_ID 66), quinta ficha del reino
 * afrotropical y la primera con la carga ganadera publicada por un organismo
 * nacional y con rendimientos agrícolas medidos por hectárea.
 *
 * Es la tercera seguida que conserva el número del bioma y le cambia la razón,
 * y es la misma clase de movimiento que el bushveld —razón verdadera a la que le
 * falta la magnitud— con la diferencia de que acá la magnitud no hay que
 * estimarla: el Ministerio de Zimbabue publica la escalera entera de capacidad
 * de carga por región agroecológica, de 3 a 12 ha por unidad de 500 kg, y
 * adentro del polígono hay dos ensayos de Matopos.
 *
 * Los seis riesgos que estos tests fijan, porque son lo que se vuelve a perder:
 *
 * 1. **Que se borre el desajuste entre la prosa de la fuente y su polígono.**
 *    One Earth describe la ecorregión en los pisos de los valles, de 200 a 600
 *    metros, y Matopos y Gweru caen adentro a 1.343 y 1.412. Quien lea sólo la
 *    fuente va a creer que el predio está abajo.
 * 2. **Que la contradicción con el motor de forraje se pierda.** Es el cuarto
 *    choque con `prodForrajera` y el más duro: la app termina en unas 3 ha por
 *    animal sobre Matopos, que es lo que el ministerio publica para la mejor
 *    región del país y está a un paso de la carga que un ensayo de diez años usó
 *    como tratamiento de sobrecarga. El test ata la escalera y la banda de uso,
 *    así que si alguien corrige el motor el test falla y obliga a reescribir la
 *    razón de la ficha.
 * 3. **Que alguien «limpie» el modificador de pasturas** por redundante: el
 *    test exige delta igual al global y razón distinta.
 * 4. **Que se agregue un modificador de huerta.** La abstención es deliberada y
 *    por una razón distinta de la del bushveld: allá eran dos suelos opuestos a
 *    150 km, acá es que el rango de lluvia de la ecorregión cruza dos bandas de
 *    uso de la app y acequia ya le mide la lluvia al predio.
 * 5. **Que los cultivos pierdan su reparo.** Vienen del distrito de Nyimba, y
 *    el rango de coordenadas que el trabajo publica cruza cuatro ecorregiones:
 *    el centro cae en ésta y las esquinas en el mopane y en los dos miombos.
 * 6. **Que entre el mijo perla.** El trabajo nombra Eleusine coracana, el mijo
 *    africano, y el catálogo tiene `mijo` = Pennisetum glaucum, que es otra
 *    especie con otro ciclo y otro requerimiento de agua. La misma decisión que
 *    tomó la ficha del miombo húmedo, fijada acá también.
 */

const SABANA = 'resolve_sabana_tropical';
const LIMPOPO = 'zambezian_limpopo';

/** Lo que la climatología de NASA POWER da sobre la coordenada de Matopos
 *  (28,50 E / 20,40 S), que es de donde sale el choque de la ficha. */
const MATOPOS_MM = 585;

const ficha = () => BIOMAS_REGIONALES_AFRICA[LIMPOPO]!;

const buscar = (aptitud: ModificadorAptitud[], uso: ModificadorAptitud['uso']) =>
  aptitud.find((m) => m.uso === uso);

const global = (uso: ModificadorAptitud['uso']) =>
  buscar(BIOMAS_GLOBALES[SABANA]!.aptitud!, uso);

const efectiva = () => componerAptitud(ficha().aptitud, BIOMAS_GLOBALES[SABANA]?.aptitud);

const textos = (f: BiomaFicha) => [
  f.resumen, f.vegetacion, f.fauna, f.suelos,
  ...(f.aptitud ?? []).map((a) => a.razon),
];

describe('la ficha del bosque mixto zambeziano-Limpopo', () => {
  it('cubre el ECO_ID 66 y declara su id', () => {
    expect(fichaDeEcorregion(66)).toBe(LIMPOPO);
    expect(ficha().id).toBe(LIMPOPO);
    expect(ficha().nombre).toBe('Bosque mixto zambeziano-Limpopo');
  });

  it('no le atribuye saberes a ninguna cultura', () => {
    // Lo mismo que las otras cuatro del reino: no se relevó capa de saberes
    // para África y atribuir a esta escala sería inventar. El trabajo de Nyimba
    // describe agricultores de hoy con tenencia consuetudinaria y no nombra
    // ningún pueblo, así que tampoco alcanzaría para un `SaberCultural`.
    expect(ficha().saberes).toEqual([]);
  });

  it('declara que la altura que publica la fuente no cubre su propio polígono', () => {
    // El reparo tiene que estar en la ficha y con los dos números medidos, o
    // alguien lo borra por redundante y el predio del middleveld de Zimbabue
    // queda leyendo una descripción de valle.
    expect(ficha().resumen).toMatch(/200 a 600 metros/);
    expect(ficha().resumen).toMatch(/1\.343 y 1\.412/);
    expect(ficha().resumen).toMatch(/Matopos/);
    expect(ficha().resumen).toMatch(/Gweru/);
  });

  it('conserva el +20 de pasturas del bioma y le cambia la razón', () => {
    const regional = buscar(ficha().aptitud!, 'pasturas');
    expect(regional?.delta).toBe(20);
    expect(global('pasturas')?.delta).toBe(20);
    expect(regional?.razon).not.toBe(global('pasturas')?.razon);
    // Y dice cuál de las dos cosas está haciendo, que es lo que distingue este
    // movimiento del que hizo el mopane con el mismo número.
    expect(regional?.razon).toMatch(/se conserva/i);
    expect(regional?.razon).toMatch(/la magnitud existe/i);
  });

  it('la razón de pasturas trae la escalera oficial completa y los dos ensayos', () => {
    const razon = buscar(ficha().aptitud!, 'pasturas')!.razon;
    // Los cinco valores del manual del Ministerio, pág. 7, con la unidad.
    expect(razon).toMatch(/500 kilos/);
    expect(razon).toMatch(/3 hect[áa]reas por unidad en la Regi[óo]n Natural I/);
    expect(razon).toMatch(/8 en la IV y 12 en la V/);
    // El ensayo de 1978-82, que es el que mide lo que cuesta pasarse: no mueren
    // animales, nace menos ternero y más liviano.
    expect(razon).toMatch(/3,6 hect[áa]reas por cabeza/);
    expect(razon).toMatch(/57 %/);
    expect(razon).toMatch(/73 %/);
    expect(razon).toMatch(/145 kilos a los 270 d[íi]as contra 180/);
    // Y el de diez años, con su carga declarada alta por los propios autores.
    expect(razon).toMatch(/0,4 unidades ganaderas por hect[áa]rea/);
    expect(razon).toMatch(/2,5 hect[áa]reas por unidad/);
  });

  it('dice que el forraje de la app contradice la carga que publica el ministerio', () => {
    // Las tres piezas de la cuenta, atadas al código: si alguien corrige la
    // escalera o la banda, este test falla y la razón de la ficha hay que
    // reescribirla. Es el cuarto choque y el primero contra un organismo
    // nacional.
    expect(prodForrajera(MATOPOS_MM)).toBe(3000);
    expect(bandaUso(MATOPOS_MM).id).toBe('arido');
    expect(bandaUso(MATOPOS_MM).inicial).toBe(0.40);

    const razon = buscar(ficha().aptitud!, 'pasturas')!.razon;
    expect(razon).toMatch(/585 mil[íi]metros/);
    expect(razon).toMatch(/3\.000 kilos/);
    expect(razon).toMatch(/40 %/);
    expect(razon).toMatch(/3 hect[áa]reas por animal/);
    // Y la honestidad sobre las unidades, que es lo que impide que la cuenta se
    // lea como una equivalencia publicada.
    expect(razon).toMatch(/composici[óo]n de esa cuenta es m[íi]a/i);
    expect(razon).toMatch(/no son la misma/i);
  });

  it('conserva el −10 de forestal y lo explica con la expansión del bosque', () => {
    const regional = buscar(ficha().aptitud!, 'forestal');
    expect(regional?.delta).toBe(-10);
    expect(global('forestal')?.delta).toBe(-10);
    expect(regional?.razon).not.toBe(global('forestal')?.razon);
    // El argumento de esta ecorregión va al revés de la intuición: la leñosa no
    // falta, avanza sola cuando se saca el ramoneador.
    expect(regional?.razon).toMatch(/treinta y cinco a[ñn]os de expansi[óo]n del bosque/i);
    expect(regional?.razon).toMatch(/un predio no tiene elefantes/i);
  });

  it('no declara modificador de huerta, y por una razón distinta de la del bushveld', () => {
    expect(buscar(ficha().aptitud!, 'huerta')).toBeUndefined();
    // El bioma tampoco la nombra, así que la aptitud efectiva no la trae.
    expect(global('huerta')).toBeUndefined();
    expect(efectiva().some((m) => m.uso === 'huerta')).toBe(false);
    // La abstención va explicada en la ficha, y la explicación no es la del
    // bushveld: acá el motivo es el ancho del rango de lluvia, no dos suelos
    // opuestos.
    expect(ficha().suelos).toMatch(/no declara modificador de huerta/i);
    expect(ficha().suelos).toMatch(/distinta de la que llev[óo] a la misma decisi[óo]n en el bushveld/i);
    expect(ficha().suelos).toMatch(/dos de las tres bandas de uso/i);
  });

  it('la regla del número no participa de ningún delta', () => {
    // Los dos deltas valen lo mismo que el global, así que ninguno sale de la
    // regla, y la ficha lo dice: el reparto de clases de suelo del polígono no
    // se extrajo.
    for (const m of ficha().aptitud!) {
      expect(Math.abs(m.delta), m.uso).toBe(Math.abs(global(m.uso)!.delta));
    }
    expect(ficha().suelos).toMatch(/se abstiene/i);
    expect(ficha().suelos).toMatch(/HWSD v2/);
  });

  it('declara cultivos con ids que existen, y no va a sinCultivos', () => {
    // Es la primera ficha de África con rendimientos medidos por hectárea, así
    // que declara la lista y no el motivo de su ausencia.
    expect(sinCultivosDeFicha(LIMPOPO)).toBeUndefined();
    const ids = ficha().cultivos!;
    expect(ids).toHaveLength(8);
    for (const id of ids) {
      expect(ESPECIES.some((e) => e.id === id), id).toBe(true);
    }
    expect(ids).toContain('maiz_tropical');
    expect(ids).toContain('girasol');
  });

  it('no mete el mijo perla, que es otra especie que la que nombra la fuente', () => {
    // El trabajo nombra Eleusine coracana, el mijo africano, y el catálogo tiene
    // `mijo` = Pennisetum glaucum. Es la misma decisión del miombo húmedo: el
    // faltante queda nombrado y la especie equivocada no entra.
    expect(ficha().cultivos).not.toContain('mijo');
  });

  it('los rendimientos medidos van con su reparo de polígono', () => {
    // Las cifras, que son el orden de magnitud real del secano de acá.
    expect(ficha().resumen).toMatch(/1\.683 kilos por hect[áa]rea/);
    expect(ficha().resumen).toMatch(/20,2 %/);
    // Y el reparo: el trabajo publica el rango del distrito y no la posición de
    // cada aldea, y ese rango cruza cuatro ecorregiones.
    expect(ficha().resumen).toMatch(/cruza cuatro ecorregiones/i);
    expect(ficha().resumen).toMatch(/no una certeza/i);
    expect(ficha().vegetacion).toMatch(/cuatro ecorregiones distintas/i);
  });

  it('nombra el horizonte impermeable y lo traduce a obra', () => {
    // Es el único dato de suelo que la fuente de la ecorregión publica, y
    // cambia dos cosas que acequia calcula.
    expect(ficha().suelos).toMatch(/zona de acumulaci[óo]n impermeable/i);
    expect(ficha().suelos).toMatch(/escurrimiento aparece antes/i);
    expect(ficha().suelos).toMatch(/[Vv]ertisol/);
  });

  it('especies es flora nativa y nada más', () => {
    // Las ocho son plantas: la fauna de la ficha vive en `fauna`, aunque el
    // emoji sea un hipopótamo.
    expect(ficha().especies).toHaveLength(8);
    for (const e of ficha().especies) {
      expect(e, e).not.toMatch(/hipop[óo]tamo|elefante|jirafa|cebra|ant[íi]lope|grysbok/i);
    }
    expect(ficha().especies.join(' | ')).toMatch(/Themeda triandra/);
  });

  it('ningún texto de la ficha lleva Markdown', () => {
    // Los textos se imprimen tal cual.
    for (const t of textos(ficha())) {
      expect(t, t.slice(0, 40)).not.toMatch(/[*`]/);
    }
  });
});

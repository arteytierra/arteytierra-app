import { describe, expect, it } from 'vitest';

import { BIOMAS_GLOBALES } from '../../../lib/biomasGlobales';
import { BIOMAS_REGIONALES_AFRICA } from '../../../lib/biomasRegionales';
import { componerAptitud } from '../../../lib/contexto';
import { ESPECIES_POR_ID } from '../../../lib/especies';
import { fichaDeEcorregion } from '../../../lib/ecorregiones';
import type { BiomaFicha, ModificadorAptitud } from '../../../lib/biomaTipos';

/**
 * El mopane (ECO_ID 65 y 34), tercera ficha del reino afrotropical y la primera
 * que **no corrige ningún número**: deja el `pasturas +20` de la sabana donde
 * estaba y le cambia la razón.
 *
 * Eso suena a que el modificador sobra —si el delta es el mismo, omitirlo
 * dejaría vivo el del bioma— y es justamente lo contrario. El contrato de
 * `componerAptitud` dice que el delta regional reemplaza al global para ese uso,
 * y lo que se reemplaza acá no es la cifra sino el argumento que el usuario lee:
 * el bioma suma 20 porque «es un bioma de gramíneas y pastoreo» y en el mopane
 * las gramíneas están casi completamente ausentes sobre las arcillas alcalinas
 * pesadas. El número acierta por otro motivo —el ramoneo de hoja caída, que está
 * medido— y un número que acierta por el motivo equivocado es el que se cae
 * cuando alguien lo lleva al predio.
 *
 * Los tres riesgos que estos tests fijan, porque son lo que se vuelve a perder:
 *
 * 1. **Que alguien «limpie» el modificador de pasturas** por redundante. El test
 *    exige delta igual al global y razón distinta, las dos cosas a la vez.
 * 2. **Que la carga publicada aparezca inventada.** No existe: ni el Atlas of
 *    Namibia ni la evaluación de FAO y PMA dan hectáreas por unidad animal para
 *    el mopane, y la app no tiene ninguna medición de forraje de esta
 *    ecorregión. La ficha lo dice y el test lo fija.
 * 3. **Que la lista de cultivos crezca sin fuente.** Son tres y describen el lado
 *    namibio, que es el único del que esta ficha leyó fuente; la mitad
 *    zambeziana es el doble de grande y está sin relevar.
 */

const SABANA = 'resolve_sabana_tropical';
const MOPANE = 'mopane';

const ficha = () => BIOMAS_REGIONALES_AFRICA[MOPANE]!;

const buscar = (aptitud: ModificadorAptitud[], uso: ModificadorAptitud['uso']) =>
  aptitud.find((m) => m.uso === uso);

const global = (uso: ModificadorAptitud['uso']) =>
  buscar(BIOMAS_GLOBALES[SABANA]!.aptitud!, uso);

const efectiva = () => componerAptitud(ficha().aptitud, BIOMAS_GLOBALES[SABANA]?.aptitud);

const textos = (f: BiomaFicha) => [
  f.resumen, f.vegetacion, f.fauna, f.suelos,
  ...(f.aptitud ?? []).map((a) => a.razon),
];

describe('la ficha del mopane', () => {
  it('cubre las dos ecorregiones de la formación y declara su id', () => {
    // Una formación partida en dos ecorregiones de la bioregión AT11, la misma
    // del miombo: la zambeziana (65, 38,96 Mha) y la angoleña (34, 19,27 Mha).
    expect(fichaDeEcorregion(65)).toBe(MOPANE);
    expect(fichaDeEcorregion(34)).toBe(MOPANE);
    expect(ficha().id).toBe(MOPANE);
  });

  it('no atribuye saberes', () => {
    expect(ficha().saberes).toEqual([]);
  });

  it('conserva el +20 de pasturas del bioma y le cambia la razón', () => {
    const regional = buscar(ficha().aptitud!, 'pasturas');
    expect(regional?.delta).toBe(20);
    expect(global('pasturas')?.delta).toBe(20);
    expect(buscar(efectiva(), 'pasturas')?.delta).toBe(20);
    // Lo que cambia es el argumento, y tiene que seguir siendo otro.
    expect(regional?.razon).not.toBe(global('pasturas')?.razon);
    expect(regional?.razon).toMatch(/ramoneo/i);
  });

  it('agrega la huerta, que el bioma de sabana no nombra', () => {
    expect(global('huerta')).toBeUndefined();
    expect(buscar(ficha().aptitud!, 'huerta')?.delta).toBe(-20);
    expect(buscar(efectiva(), 'huerta')?.delta).toBe(-20);
  });

  it('cancela el castigo forestal en vez de premiarlo', () => {
    // El bioma castiga en −10 porque forestar una sabana no es restaurarla, y
    // acá la cobertura nativa es un bosque. Pero queda en 0 y no sube, porque el
    // incremento de biomasa que el miombo seco sí tiene publicado acá no está.
    expect(global('forestal')?.delta).toBe(-10);
    expect(buscar(ficha().aptitud!, 'forestal')?.delta).toBe(0);
    expect(buscar(efectiva(), 'forestal')?.delta).toBe(0);
  });

  it('escribe las cifras medidas del ramoneo, que es de donde sale el número', () => {
    const razon = buscar(ficha().aptitud!, 'pasturas')!.razon;
    // Hoja vieja de mopane al final de la seca, Impala Ranch (Botsuana).
    expect(razon).toMatch(/13,4 %/);
    expect(razon).toMatch(/69,0 %/);
    expect(razon).toMatch(/0,16 %/);
    // Contra el requerimiento de mantenimiento, que es lo que la vuelve legible.
    expect(razon).toMatch(/7,8 %/);
  });

  it('dice que la carga publicada no existe, en vez de estimarla', () => {
    const razon = buscar(ficha().aptitud!, 'pasturas')!.razon;
    expect(razon).toMatch(/no existe/);
    // Y ninguno de los textos inventa una cifra de hectáreas por unidad animal.
    for (const t of textos(ficha())) {
      expect(t).not.toMatch(/hect[áa]reas por unidad animal para el mopane es/i);
    }
    // La app tampoco tiene forraje medido de esta ecorregión, y la ficha avisa
    // que la referencia más cercana es de otra: el bushveld central.
    expect(ficha().suelos).toMatch(/no tiene ninguna medici[óo]n de forraje/);
    expect(ficha().suelos).toMatch(/1\.370 kg/);
    expect(ficha().suelos).toMatch(/bushveld central/);
  });

  it('la regla del número se abstiene y la ficha lo declara', () => {
    // Sin reparto de clases del polígono no hay delta derivado de la regla.
    expect(ficha().suelos).toMatch(/se abstiene/);
    expect(ficha().suelos).toMatch(/HWSD v2/);
  });

  it('los tres cultivos existen en el catálogo y son los respaldados', () => {
    expect(ficha().cultivos).toEqual(['mijo', 'sorgo', 'maiz_tropical']);
    for (const id of ficha().cultivos ?? []) {
      expect(ESPECIES_POR_ID[id], id).toBeDefined();
    }
  });

  it('`especies` es flora y nada más', () => {
    const esp = ficha().especies;
    expect(esp).toHaveLength(8);
    expect(esp[0]).toMatch(/Colophospermum mopane/);
    // El hipopótamo es la especie emblema de la ecorregión y la fauna va en
    // `fauna`, no acá.
    for (const e of esp) {
      expect(e).not.toMatch(/hipop[óo]tamo|elefante|rinoceronte/i);
    }
  });
});

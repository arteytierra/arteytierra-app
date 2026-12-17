/**
 * La ficha del ECO_ID 48, el lowveld del Limpopo, y los nueve riesgos que fija.
 *
 * 1. **La composición vuelve al bioma 7 después del paréntesis del 97.** La
 *    ficha anterior del reino, la sabana xérica del Kalahari, compone con el
 *    bioma de desierto y matorral xerófilo y tiene el pasturas en negativo;
 *    ésta vuelve a la sabana tropical y lo tiene en +20. Las dos son
 *    afrotropicales y vecinas en el catálogo: un «arreglo de consistencia»
 *    entre ellas borraría el dato.
 *
 * 2. **Conserva los dos números que hereda y sólo les cambia la razón**, igual
 *    que el 97 hizo con los suyos. Un test que sólo mirara los deltas no vería
 *    la diferencia entre heredar y decidir.
 *
 * 3. **El reserva +20 es el delta nuevo** y el bioma 7 no lo declara. Es el
 *    tercero de reserva del reino y el único con mercado medido.
 *
 * 4. **No declara huerta, y eso es una decisión**, no un olvido: el polígono
 *    abarca de 528 a 835 mm y cinco clases de suelo, así que un número único
 *    afirmaría lo mismo para los dos extremos. Mismo criterio que el 66.
 *
 * 5. **El octavo choque, y el único con el signo invertido.** La FAO publica
 *    que el factor de uso baja a 0,2 en pastizales mésicos agrios y que el
 *    veld agrio arranca arriba de los 600 mm; `bandaUso` sube la fracción de
 *    0,40 a 0,50 al cruzar los 635. Si alguien «arregla» cualquiera de las dos
 *    escaleras, este test tiene que avisar antes de que la ficha quede
 *    contando una aritmética que la app ya no hace.
 *
 * 6. **El umbral cae entre dos puntos separados por cuatro décimas de
 *    milímetro**: Tzaneen 634,6 y Skukuza 635,0. No es un gradiente ancho como
 *    el del 97: es el caso límite exacto, y el redondeo de cualquier refactor
 *    lo movería sin que nadie lo note.
 *
 * 7. **Tres escalones de oferta aprovechable en un polígono**, porque los dos
 *    umbrales de la app caen adentro y en puntos distintos.
 *
 * 8. **Lleva cultivos y no va a `sinCultivos`**, al revés que las dos fichas
 *    del Kalahari: acá la fuente de la ecorregión nombra los cultivos por su
 *    nombre. Los tres ids tienen que resolver contra el catálogo de especies.
 *
 * 9. **La prosa carga las advertencias que ningún número expresa**: que al
 *    Kruger lo parte el río Olifants entre dos ecorregiones, que la fuente de
 *    identidad tiene contenido de otra, y que la carga sudafricana tiene fuerza
 *    legal. Si alguien recorta esos campos, el test cae.
 */
import { describe, expect, it } from 'vitest';

import { BIOMAS_GLOBALES } from '../../../lib/biomasGlobales';
import { BIOMAS_REGIONALES_AFRICA } from '../../../lib/biomasRegionales';
import { componerAptitud } from '../../../lib/contexto';
import { fichaDeEcorregion } from '../../../lib/ecorregiones';
import { ESPECIES_POR_ID } from '../../../lib/especies';
import { bandaUso } from '../../../lib/modulacion';
import { prodForrajera } from '../../../lib/produccion';
import { sinCultivosDeFicha } from '../../../lib/sinCultivos';
import type { BiomaFicha, ModificadorAptitud } from '../../../lib/biomaTipos';

const LOWVELD = BIOMAS_REGIONALES_AFRICA['limpopo_lowveld'] as BiomaFicha;
const XERICA = BIOMAS_REGIONALES_AFRICA['kalahari_xerica'] as BiomaFicha;
const SABANA = BIOMAS_GLOBALES['resolve_sabana_tropical'] as BiomaFicha;
const DESIERTO = BIOMAS_GLOBALES['resolve_desierto_matorral_xerofilo'] as BiomaFicha;

function delta(f: BiomaFicha, uso: ModificadorAptitud['uso']): number | undefined {
  return f.aptitud?.find((m) => m.uso === uso)?.delta;
}

function razon(f: BiomaFicha, uso: ModificadorAptitud['uso']): string | undefined {
  return f.aptitud?.find((m) => m.uso === uso)?.razon;
}

describe('ficha del lowveld del Limpopo (ECO_ID 48)', () => {
  it('existe, resuelve desde el ECO_ID y tiene los campos obligatorios', () => {
    expect(LOWVELD).toBeDefined();
    expect(fichaDeEcorregion(48)).toBe('limpopo_lowveld');
    expect(LOWVELD.id).toBe('limpopo_lowveld');
    expect(LOWVELD.nombre).toBe('Lowveld del Limpopo');
    expect(LOWVELD.resumen.length).toBeGreaterThan(400);
    expect(LOWVELD.vegetacion.length).toBeGreaterThan(400);
    expect(LOWVELD.fauna.length).toBeGreaterThan(200);
    expect(LOWVELD.suelos.length).toBeGreaterThan(400);
    expect(LOWVELD.especies.length).toBeGreaterThan(0);
    expect(LOWVELD.fuentes.length).toBeGreaterThan(0);
  });

  it('toda fuente de la ficha tiene etiqueta y una URL https', () => {
    for (const f of LOWVELD.fuentes) {
      expect(f.label.length, f.label).toBeGreaterThan(10);
      expect(f.url.startsWith('https://'), f.url).toBe(true);
    }
  });

  // ── 1 y 2. Composición ───────────────────────────────────────────────────
  it('compone con la sabana tropical y no con el desierto de la ficha vecina', () => {
    expect(delta(SABANA, 'pasturas')).toBe(20);
    expect(delta(SABANA, 'forestal')).toBe(-10);
    // El bioma de sabana no dice nada de huerta ni de reserva.
    expect(delta(SABANA, 'huerta')).toBeUndefined();
    expect(delta(SABANA, 'reserva')).toBeUndefined();

    const compuesto = componerAptitud(LOWVELD.aptitud, SABANA.aptitud);
    const pasturas = compuesto.find((m) => m.uso === 'pasturas');
    expect(pasturas?.delta).toBe(20);
    // El delta viene del bioma pero la razón es la de la ficha.
    expect(pasturas?.razon).toBe(razon(LOWVELD, 'pasturas'));
    expect(pasturas?.razon).not.toBe(razon(SABANA, 'pasturas'));
  });

  it('conserva los dos números heredados y les cambia la razón', () => {
    for (const uso of ['pasturas', 'forestal'] as const) {
      const suyo = LOWVELD.aptitud?.find((m) => m.uso === uso);
      const heredado = SABANA.aptitud?.find((m) => m.uso === uso);
      expect(suyo?.delta, uso).toBe(heredado?.delta);
      expect(suyo?.razon, uso).not.toBe(heredado?.razon);
    }
  });

  it('tiene el pasturas de signo opuesto al de la ficha anterior del reino', () => {
    // La sabana xérica del Kalahari es la ficha inmediatamente anterior de
    // este mismo archivo y penaliza las pasturas; ésta las premia, porque
    // componen con biomas distintos. Son dos afirmaciones y ninguna es un
    // error de tipeo de la otra.
    expect(delta(XERICA, 'pasturas')).toBe(-15);
    expect(delta(LOWVELD, 'pasturas')).toBe(20);
    expect(Math.sign(delta(LOWVELD, 'pasturas') as number))
      .not.toBe(Math.sign(delta(XERICA, 'pasturas') as number));
    expect(delta(DESIERTO, 'pasturas')).toBe(-15);
  });

  // ── 3 y 4. Los deltas propios ────────────────────────────────────────────
  it('agrega el reserva +20, que el bioma no declara, y no inventa escalón', () => {
    expect(delta(LOWVELD, 'reserva')).toBe(20);
    expect(delta(SABANA, 'reserva')).toBeUndefined();
    // Los dos del Kalahari son +15: éste sube porque además hay mercado.
    expect(delta(XERICA, 'reserva')).toBe(15);
  });

  it('no declara huerta, y el bioma tampoco: es decisión, no herencia', () => {
    expect(delta(LOWVELD, 'huerta')).toBeUndefined();
    expect(delta(SABANA, 'huerta')).toBeUndefined();
    // El motivo tiene que estar escrito donde se explica el suelo.
    expect(LOWVELD.suelos).toMatch(/tampoco declara modificador de huerta/i);
  });

  // ── 5, 6 y 7. El choque con los dos motores ──────────────────────────────
  it('el umbral de la banda de uso cae entre dos puntos del polígono', () => {
    // Tzaneen y Skukuza, medidos con la climatología de NASA POWER: 634,6 y
    // 635,0 mm. Cuatro décimas de milímetro y ciento cincuenta kilómetros.
    expect(bandaUso(634.6).id).toBe('arido');
    expect(bandaUso(635.0).id).toBe('humedo');
    expect(bandaUso(634.6).inicial).toBeCloseTo(0.4, 5);
    expect(bandaUso(635.0).inicial).toBeCloseTo(0.5, 5);
    // Y la media que la fuente publica para toda la ecorregión, 630 mm, cae
    // del lado de abajo por cinco milímetros.
    expect(bandaUso(630).id).toBe('arido');
  });

  it('la fracción sube justo donde la fuente dice que el forraje rinde menos', () => {
    // El capítulo de la FAO ubica el veld agrio arriba de los 600 mm y dice
    // que ahí el factor de uso puede bajar de 0,4 a 0,2. La app hace lo
    // contrario en los 635: sube de 0,40 a 0,50. Si algún día se corrige el
    // motor, este test es el que tiene que caer primero.
    const UMBRAL_SOURVELD_MM = 600;
    expect(bandaUso(UMBRAL_SOURVELD_MM - 1).inicial)
      .toBeLessThan(bandaUso(835).inicial);
    // El umbral publicado cae adentro del rango medido del polígono.
    expect(UMBRAL_SOURVELD_MM).toBeGreaterThan(528.2);
    expect(UMBRAL_SOURVELD_MM).toBeLessThan(835.4);
  });

  it('los dos umbrales de la app dan tres escalones de oferta en un polígono', () => {
    // Punda Maria 528,2 · Skukuza 635,0 · Mkuzi 835,4, los tres adentro.
    expect(prodForrajera(528.2) * bandaUso(528.2).inicial).toBeCloseTo(1200, 5);
    expect(prodForrajera(635.0) * bandaUso(635.0).inicial).toBeCloseTo(1500, 5);
    expect(prodForrajera(835.4) * bandaUso(835.4).inicial).toBeCloseTo(2500, 5);
    // El de la escalera de producción cae en otro punto que el de la banda.
    expect(prodForrajera(695.0)).toBe(prodForrajera(635.0));
    expect(prodForrajera(814.1)).toBeGreaterThan(prodForrajera(695.0));
  });

  // ── 8. Cultivos ──────────────────────────────────────────────────────────
  it('lleva cultivos y no va a sinCultivos, al revés que las del Kalahari', () => {
    expect(LOWVELD.cultivos?.length).toBeGreaterThan(0);
    expect(sinCultivosDeFicha('limpopo_lowveld')).toBeUndefined();
    expect(sinCultivosDeFicha('kalahari_xerica')).toBeDefined();
  });

  it('cada id de cultivo resuelve contra el catálogo de especies', () => {
    for (const id of LOWVELD.cultivos ?? []) {
      expect(ESPECIES_POR_ID[id], id).toBeDefined();
    }
  });

  // ── 9. Lo que sólo vive en la prosa ──────────────────────────────────────
  it('avisa que el Kruger está partido entre dos ecorregiones', () => {
    expect(LOWVELD.resumen).toMatch(/Olifants/);
    expect(LOWVELD.resumen).toMatch(/mopane/i);
  });

  it('avisa que la fuente de identidad trae contenido de otra ecorregión', () => {
    expect(LOWVELD.vegetacion).toMatch(/Springbok Flats/);
    expect(LOWVELD.vegetacion).toMatch(/bushveld central/i);
  });

  it('nombra el eje de veld dulce y agrio con su umbral publicado', () => {
    expect(LOWVELD.vegetacion).toMatch(/600 mil[ií]metros/);
    expect(LOWVELD.vegetacion).toMatch(/1\.400 metros/);
    // Y las dos clases de suelo que separan el eje.
    expect(LOWVELD.suelos).toMatch(/Luvisol/);
    expect(LOWVELD.suelos).toMatch(/Acrisol/);
  });

  it('declara que la carga sudafricana tiene fuerza legal y no la inventa', () => {
    const r = razon(LOWVELD, 'pasturas') as string;
    expect(r).toMatch(/fuerza legal/i);
    expect(r).toMatch(/1,5 a 140/);
    // Ninguna de las tres cifras secundarias en conflicto entra como valor.
    expect(LOWVELD.resumen).not.toMatch(/hect[aá]reas por unidad de ganado mayor/);
  });

  it('el polígono llega a KwaZulu-Natal y la ficha lo dice', () => {
    expect(LOWVELD.resumen).toMatch(/KwaZulu-Natal/);
    expect(LOWVELD.resumen).toMatch(/Hluhluwe-Imfolozi/);
  });

  it('no atribuye saberes a ningún pueblo a escala de ecorregión', () => {
    expect(LOWVELD.saberes).toEqual([]);
  });

  it('no declara flujo laminar: no hay relevamiento del mecanismo acá', () => {
    expect(LOWVELD.flujoLaminar).toBeUndefined();
  });
});

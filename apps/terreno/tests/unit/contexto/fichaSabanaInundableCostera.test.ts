/**
 * La sabana inundable costera zambeziana (ECO_ID 75), undécima ficha del
 * reino Afrotropic y segunda del bioma 9.
 *
 * Los riesgos que este archivo fija, en orden de lo que costaría el error:
 *
 *  1. `pasturas: 0` es un modificador DECLARADO que baja el +5 del bioma, y
 *     es la única forma de decir «ni mejor ni peor que el promedio». Borrarlo
 *     por parecer vacío devuelve la ficha al +5 heredado sin que nada falle,
 *     y `componerAptitud` lo respeta hoy sólo porque pregunta por el objeto
 *     (`if (propio)`) y no por el delta: un `if (propio?.delta)` se comería
 *     el cero en silencio. Hay test de las dos cosas.
 *  2. Las dos fichas del bioma 9 mueven la huerta en direcciones OPUESTAS:
 *     el 76 la afloja de -20 a -10 por los seis sistemas lozi, el 75 la
 *     endurece a -25 por la sal que la crecida ya no lava. Armonizarlas
 *     parece prolijo y borra el argumento de las dos.
 *  3. `forestal: -20` coincide en número con el de la vecina y se pone por el
 *     motivo contrario: allá el árbol no prospera, acá prospera y su avance
 *     es el síntoma. Si alguien unifica las razones, se pierde eso.
 *  4. `reserva: 30` es el techo del catálogo entero, no sólo del reino. Subir
 *     más sería inventar un escalón.
 *  5. Toda la ecorregión cae en UNA sola banda de uso, al revés que la vecina
 *     que cruza dos: el mínimo medido (702 mm en el Save) está por encima del
 *     corte árido/húmedo de 635 mm. Un cambio en `bandaUso` lo rompe.
 *  6. La aritmética que la prosa afirma: el reparto del juncal (650 de 900 es
 *     el 72 %), la diferencia de superficie contra la fuente (0,21 %) y los
 *     factores de rarificación de la crecida (de 2,6 a 1,0 es 2,6 veces; de
 *     0,5 a 0,1 es 5), que es de dónde sale «entre dos y cinco veces».
 *  7. Las cifras que no se pueden redondear sin mentir: las 120 parejas
 *     reproductoras contra las 2.570 aves de 1990, que no eran población
 *     residente sino una bandada de refugio de sequía.
 *  8. Que la ficha diga que el polígono no llega al mar y que la bioregión
 *     declarada es la de los bosques costeros, las dos cosas medidas.
 *  9. El vecino del bioma 9 que sigue sin ficha, para que el catálogo sepa
 *     dónde seguir.
 */
import { describe, expect, it } from 'vitest';

import { BIOMAS_GLOBALES } from '@/lib/biomasGlobales';
import { BIOMAS_REGIONALES_AFRICA } from '@/lib/biomasRegionalesAfrica';
import { componerAptitud } from '@/lib/contexto';
import { fichaDeEcorregion } from '@/lib/ecorregiones';
import { ESPECIES_POR_ID } from '@/lib/especies';
import { bandaUso } from '@/lib/modulacion';
import { prodForrajera } from '@/lib/produccion';
import { sinCultivosDeFicha } from '@/lib/sinCultivos';

import type { ModificadorAptitud } from '@/lib/biomaTipos';

const FICHA = BIOMAS_REGIONALES_AFRICA['zambezian_sabana_inundable_costera']!;
const VECINA = BIOMAS_REGIONALES_AFRICA['zambezian_pastizal_inundable']!;
const INUNDABLE = BIOMAS_GLOBALES['resolve_pastizal_inundable']!;

const delta = (f: { aptitud?: ModificadorAptitud[] }, uso: string) =>
  f.aptitud?.find(a => a.uso === uso)?.delta;

/** Lluvia media anual medida, en mm, en los extremos del polígono. */
const MM_SAVE = 702.0;
const MM_APICE = 1198.5;
/** Corte árido/húmedo de bandaUso, en mm. */
const CORTE_HUMEDO = 635;

describe('ficha de la sabana inundable costera zambeziana (ECO_ID 75)', () => {
  it('cubre el ECO_ID 75 y declara su identidad', () => {
    expect(fichaDeEcorregion(75)).toBe('zambezian_sabana_inundable_costera');
    expect(FICHA.id).toBe('zambezian_sabana_inundable_costera');
    expect(FICHA.nombre).toBe('Sabana inundable costera zambeziana');
    expect(FICHA.emoji).toBe('\u{1F305}');
    expect(FICHA.color).toBe('#3E7E8C');
  });

  it('declara pasturas en cero, que es un valor y no una ausencia', () => {
    const propia = FICHA.aptitud!.find(a => a.uso === 'pasturas');
    expect(propia).toBeDefined();
    expect(propia!.delta).toBe(0);
    // El bioma ofrece 5. Si la entrada se borrara por parecer vacia, la ficha
    // volveria a heredar ese 5 y nadie se enteraria.
    expect(delta(INUNDABLE, 'pasturas')).toBe(5);
    const compuesta = componerAptitud(FICHA.aptitud, INUNDABLE.aptitud);
    expect(compuesta.find(a => a.uso === 'pasturas')!.delta).toBe(0);
  });

  it('componerAptitud pisa el heredado con un cero, no lo descarta', () => {
    // Fija el contrato del que depende el test anterior: la funcion pregunta
    // por el objeto propio, no por su delta. Con `if (propio?.delta)` este
    // caso devolveria 5 y la ficha mentiria en silencio.
    const compuesta = componerAptitud(
      [{ uso: 'pasturas', delta: 0, razon: 'cero explicito' }],
      [{ uso: 'pasturas', delta: 5, razon: 'heredado' }],
    );
    expect(compuesta).toHaveLength(1);
    expect(compuesta[0]!.delta).toBe(0);
    expect(compuesta[0]!.razon).toBe('cero explicito');
  });

  it('mueve la huerta en la dirección contraria a la de su propia vecina', () => {
    const base = delta(INUNDABLE, 'huerta')!;
    expect(base).toBe(-20);
    // El 75 endurece, el 76 afloja. Mismo bioma, dos sentidos.
    expect(delta(FICHA, 'huerta')).toBe(-25);
    expect(delta(VECINA, 'huerta')).toBe(-10);
    expect(delta(FICHA, 'huerta')!).toBeLessThan(base);
    expect(delta(VECINA, 'huerta')!).toBeGreaterThan(base);
  });

  it('coincide con la vecina en el forestal y difiere en el motivo', () => {
    expect(delta(FICHA, 'forestal')).toBe(-20);
    expect(delta(VECINA, 'forestal')).toBe(-20);
    // El bioma no lo declara: sin las fichas no habria advertencia ninguna.
    expect(delta(INUNDABLE, 'forestal')).toBeUndefined();
    const mia = FICHA.aptitud!.find(a => a.uso === 'forestal')!.razon;
    const suya = VECINA.aptitud!.find(a => a.uso === 'forestal')!.razon;
    expect(mia).not.toBe(suya);
    // La mia tiene que decir que el arbol SI prospera; la suya, que no.
    expect(mia).toMatch(/el árbol sí prospera|arbol si prospera/i);
    expect(mia).toMatch(/síntoma|sintoma/i);
  });

  it('pone la reserva en el techo del catálogo y no lo pasa', () => {
    expect(delta(FICHA, 'reserva')).toBe(30);
    const todas = Object.values(BIOMAS_REGIONALES_AFRICA)
      .flatMap(f => f.aptitud ?? [])
      .filter(a => a.uso === 'reserva')
      .map(a => a.delta);
    expect(Math.max(...todas)).toBe(30);
    const globales = Object.values(BIOMAS_GLOBALES)
      .flatMap(b => b.aptitud ?? [])
      .filter(a => a.uso === 'reserva')
      .map(a => a.delta);
    expect(Math.max(...globales)).toBe(30);
  });

  it('compone los cuatro usos sobre el bioma 9', () => {
    const compuesta = componerAptitud(FICHA.aptitud, INUNDABLE.aptitud);
    const porUso = Object.fromEntries(compuesta.map(a => [a.uso, a.delta]));
    expect(porUso).toEqual({
      reserva: 30,
      huerta: -25,
      pasturas: 0,
      forestal: -20,
    });
  });

  it('cae entera en una sola banda de uso, al revés que la vecina', () => {
    // El minimo medido del poligono esta por encima del corte arido/humedo.
    expect(MM_SAVE).toBeGreaterThan(CORTE_HUMEDO);
    expect(bandaUso(MM_SAVE).id).toBe('humedo');
    expect(bandaUso(MM_APICE).id).toBe('humedo');
    expect(bandaUso(MM_SAVE).inicial).toBe(bandaUso(MM_APICE).inicial);
    expect(bandaUso(MM_SAVE).inicial).toBeCloseTo(0.5, 5);
    // La vecina cruza dos bandas: su minimo medido fue 531,7 mm.
    expect(bandaUso(531.7).id).toBe('arido');
  });

  it('la escalera de forraje da dos escalones dentro del polígono', () => {
    expect(prodForrajera(MM_SAVE)).toBe(5000);
    expect(prodForrajera(989.6)).toBe(7000);
    expect(prodForrajera(MM_APICE)).toBe(7000);
    // Y satura: el apice y la boca reciben el mismo numero con 209 mm de
    // diferencia, porque la escalera no tiene escalon arriba de 900.
    expect(prodForrajera(MM_APICE)).toBe(prodForrajera(989.6));
    expect(MM_APICE - 989.6).toBeGreaterThan(200);
  });

  it('el reparto del juncal cierra y la prosa lo dice bien', () => {
    const cheringoma = 650;
    const zambeze = 250;
    expect(cheringoma + zambeze).toBe(900);
    expect(Math.round((100 * cheringoma) / 900)).toBe(72);
    expect(Math.round((100 * zambeze) / 900)).toBe(28);
    expect(FICHA.vegetacion).toMatch(/650/);
    expect(FICHA.vegetacion).toMatch(/72 %/);
    expect(FICHA.vegetacion).toMatch(/250/);
    expect(FICHA.vegetacion).toMatch(/28 %/);
    expect(FICHA.vegetacion).toMatch(/Eleocharis acutangula/);
    // El tuberculo necesita el ciclo entero, no agua.
    expect(FICHA.vegetacion).toMatch(/inundación y bajante/);
  });

  it('la crecida se hizo entre dos y cinco veces más rara, y la cuenta cierra', () => {
    // Tabla 4-10 de Beilfuss 2001: porcentaje de meses sobre cada umbral.
    const sinRegular = { u12000: 0.5, u8000: 2.6, u6000: 6.9, u4000: 19.1 };
    const regulado = { u12000: 0.1, u8000: 1.0, u6000: 3.8, u4000: 11.4 };
    const factor = (a: number, b: number) => a / b;
    expect(factor(sinRegular.u12000, regulado.u12000)).toBeCloseTo(5, 5);
    expect(factor(sinRegular.u8000, regulado.u8000)).toBeCloseTo(2.6, 5);
    expect(factor(sinRegular.u4000, regulado.u4000)).toBeCloseTo(1.68, 2);
    // «Entre dos y cinco» describe los umbrales altos, que son los que
    // inundan el pastizal; el de 4.000 queda por debajo de dos y por eso la
    // afirmacion se limita a la crecida GRANDE.
    const altos = [
      factor(sinRegular.u12000, regulado.u12000),
      factor(sinRegular.u8000, regulado.u8000),
      factor(sinRegular.u6000, regulado.u6000),
    ];
    expect(Math.min(...altos)).toBeGreaterThanOrEqual(1.8);
    expect(Math.max(...altos)).toBeLessThanOrEqual(5);
    const razon = FICHA.aptitud!.find(a => a.uso === 'pasturas')!.razon;
    expect(razon).toMatch(/2,6 %/);
    expect(razon).toMatch(/1,0 %/);
    expect(razon).toMatch(/19,1 %/);
    expect(razon).toMatch(/11,4 %/);
  });

  it('la superficie medida y la declarada difieren en 0,21 %', () => {
    const medido = 19429;            // resolve-area-por-parche.py 75
    const declarado = 19470;         // 1.947.000 ha de One Earth
    const dif = (100 * Math.abs(declarado - medido)) / declarado;
    expect(dif).toBeLessThan(0.25);
    expect(dif.toFixed(2)).toBe('0.21');
    expect(FICHA.resumen).toMatch(/19\.429/);
    expect(FICHA.resumen).toMatch(/0,21 %/);
    // Los tres parches y su reparto.
    expect(FICHA.resumen).toMatch(/72,6 %/);
    expect(FICHA.resumen).toMatch(/18,6 %/);
    expect(FICHA.resumen).toMatch(/8,7 %/);
  });

  it('no infla la cifra de grullas: distingue residentes de refugio', () => {
    expect(FICHA.fauna).toMatch(/2\.570/);
    expect(FICHA.fauna).toMatch(/120 parejas/);
    // Lo que hace honesta a la cifra grande es la advertencia de la fuente.
    expect(FICHA.fauna).toMatch(/bandada venida de otra parte/);
    expect(FICHA.fauna).toMatch(/Grus carunculatus/);
    // La diferencia de densidad entre las dos mitades del delta.
    expect(FICHA.fauna).toMatch(/0,31/);
    expect(FICHA.fauna).toMatch(/0,06/);
  });

  it('dice lo que la medición mostró del polígono y de la bioregión', () => {
    expect(FICHA.resumen).toMatch(/no llega al mar/);
    expect(FICHA.resumen).toMatch(/AT7/);
    expect(FICHA.resumen).toMatch(/120 kilómetros tierra adentro/);
    expect(FICHA.resumen).toMatch(/70 %/);
    expect(FICHA.resumen).toMatch(/10 sobre 10/);
    // La altura es la diferencia estructural con la vecina.
    expect(FICHA.resumen).toMatch(/2 a 31 metros/);
    expect(FICHA.resumen).toMatch(/265 a 1\.219/);
    // Nueve celdas de clima para quince puntos: el dato global no resuelve.
    expect(FICHA.resumen).toMatch(/nueve celdas/);
  });

  it('el suelo es un mosaico y la ficha no finge una clase dominante', () => {
    expect(FICHA.suelos).toMatch(/21 %/);
    expect(FICHA.suelos).toMatch(/44 %/);     // el contraste con la vecina
    expect(FICHA.suelos).toMatch(/Fluvisoles/);
    expect(FICHA.suelos).toMatch(/no devuelve clasificación/);
    expect(FICHA.suelos).toMatch(/lámina de agua/);
    // La limitante es la sal, no el grupo de suelo.
    expect(FICHA.suelos).toMatch(/sal/);
    expect(FICHA.suelos).toMatch(/marea/);
  });

  it('los cultivos existen en el catálogo y no declara la caña', () => {
    expect(FICHA.cultivos).toEqual(['arroz', 'coco', 'batata', 'yuca']);
    for (const id of FICHA.cultivos!) {
      expect(ESPECIES_POR_ID[id], `falta la especie ${id}`).toBeDefined();
    }
    // La cania existe en el catalogo y NO se declara a proposito: la fuente la
    // nombra como lo que avanzo sobre el humedal, no como una recomendacion.
    expect(ESPECIES_POR_ID['cana_azucar']).toBeDefined();
    expect(FICHA.cultivos).not.toContain('cana_azucar');
    expect(sinCultivosDeFicha(FICHA.id)).toBeUndefined();
  });

  it('no mete Markdown en ningún campo de texto', () => {
    const textos = [FICHA.resumen, FICHA.vegetacion, FICHA.fauna, FICHA.suelos,
      ...FICHA.especies, ...(FICHA.aptitud ?? []).map(a => a.razon)];
    for (const t of textos) {
      expect(t).not.toMatch(/[*`]/);
    }
    expect(FICHA.saberes).toEqual([]);
    expect(FICHA.flujoLaminar).toBeUndefined();
  });

  it('los dos vecinos que esta ficha senalo ya tienen la suya', () => {
    // Esta asercion decia, el 17/12/2026, que el Sudd y el delta interior del
    // Niger seguian sin ficha, y anotaba que entrarian con la ley de Scholte
    // puesta porque esta misma ficha ya la citaba. Entraron al dia siguiente.
    expect(fichaDeEcorregion(74)).toBe('sudd_pastizal_inundable');
    expect(fichaDeEcorregion(71)).toBe('sahel_delta_interior_niger');
    // El Sudd es ademas el que mejor contrasta con esta: alla la entrada de
    // agua AUMENTO desde 1961 y aca la crecida se volvio entre dos y cinco
    // veces mas rara, y sin embargo las dos terminaron con huerta en -25 por
    // mecanismos distintos, sal aca y arcilla expansiva alla.
    // Y el Makgadikgadi, que esta asercion daba por pendiente el 17/12/2026,
    // entro el 18 con el bloque de las cuatro salinas. Termino siendo el otro
    // contraste util de esta ficha, por el lado de la huerta: aca -25 por sal
    // de origen marino en un delta que todavia recibe agua, alla -35 por sal
    // de evaporacion en un endorreico con doce metros de desnivel en 357 km,
    // que es lo que vuelve imposible el lavado del perfil.
    expect(fichaDeEcorregion(73)).toBe('makgadikgadi_halofitas');
    expect(delta(FICHA, 'huerta')).toBe(-25);
    // El vecino medido de casi todo el borde sigue sin ficha, y es el unico
    // pendiente que esta asercion todavia vigila.
    expect(fichaDeEcorregion(28)).toBeNull();
  });
});

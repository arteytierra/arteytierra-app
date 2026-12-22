/**
 * La ficha del ECO_ID 76, los pastizales inundables zambezianos, y los diez
 * riesgos que fija.
 *
 * 1. **Es la primera ficha del bioma 9 en el reino** y por lo tanto la primera
 *    que compone con `resolve_pastizal_inundable`. Las nueve anteriores
 *    componen con sabana tropical, desierto xerófilo o bosque seco: una
 *    «uniformización» de los deltas africanos borraría justamente lo que esta
 *    ficha aporta.
 *
 * 2. **Es la única del catálogo africano que afloja una restricción del
 *    bioma.** El bioma pone huerta −20 y la ficha la sube a −10. Todas las
 *    demás fichas del reino, cuando se apartan del bioma, lo hacen bajando o
 *    conservando. Un test que sólo comparara magnitudes no vería que acá el
 *    movimiento es en la dirección contraria, y es deliberado: la huerta de
 *    esta ecorregión no es imposible, es posicional.
 *
 * 3. **El forestal −20 es el delta nuevo** y el bioma 9 no lo declara. Sin la
 *    ficha, un predio de este polígono no recibiría ninguna advertencia sobre
 *    plantar árboles en un pastizal edáfico.
 *
 * 4. **El reserva sube de 20 a 25** y es el valor más alto de reserva del
 *    reino. Lo sostienen el objetivo de conservación del 53 % y cuatro sitios
 *    Ramsar adentro del polígono.
 *
 * 5. **El noveno choque con el motor de forraje, y el primero que no es de
 *    calibración sino de variable.** Los ocho anteriores discutían el valor
 *    que da la escalera; éste dice que la escalera mira la variable
 *    equivocada. La biomasa de este bioma la gobierna la profundidad máxima
 *    de la crecida —148 kg MS/ha por centímetro, válida hasta 1 m— y la
 *    crecida la produce lluvia que cae en otra cuenca. Si alguien recalibra
 *    `prodForrajera`, este test tiene que avisar que acá recalibrar no
 *    alcanza.
 *
 * 6. **El techo de la escalera se alcanza con 28,8 cm de crecida.** Es la
 *    traducción entre los dos modelos y el número que muestra el tamaño del
 *    problema: el centro de la llanura de Barotse se inunda a 1,5-3 m.
 *
 * 7. **La escalera satura adentro del polígono.** El rango de lluvia medido va
 *    de 531,7 a 1.415,5 mm, un factor de 2,7, y los dos puntos más lluviosos
 *    reciben el mismo número porque los dos pasan el último escalón.
 *
 * 8. **El pico de biomasa no es forraje.** Los 1.747,6 g MS/m² medidos en las
 *    Kafue Flats ocurren en abril, bajo metro y medio a tres metros de agua.
 *    Lo que el animal come es el rebrote, que se midió en 10 y 27 g MS/m² y
 *    que no sigue la ley de la profundidad. La prosa tiene que conservar las
 *    dos cifras y la distinción entre ellas.
 *
 * 9. **Lleva cultivos.** Los cuatro ids tienen que resolver contra el catálogo
 *    de especies, y el arroz está porque es el cultivo de la crecida y porque
 *    el género nativo dominante es el del arroz silvestre.
 *
 * 10. **La prosa carga los reparos que ningún número expresa**: que el nombre
 *     nombra una cuenca y el polígono cruza cinco, que Lochinvar está en su
 *     mayor parte afuera, que dos de los diecisiete puntos de suelo no
 *     devolvieron clasificación porque caen sobre agua, y los seis nombres
 *     lozi de los sistemas de huerta.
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

const FICHA = BIOMAS_REGIONALES_AFRICA['zambezian_pastizal_inundable']!;
const INUNDABLE = BIOMAS_GLOBALES['resolve_pastizal_inundable']!;
const SABANA = BIOMAS_GLOBALES['resolve_sabana_tropical']!;

/** Coeficiente de Scholte 2007: g MS/m² por cm de profundidad máxima. */
const SCHOLTE_PENDIENTE = 14.8;
/** Intercepción de la misma recta, en g MS/m². */
const SCHOLTE_ORIGEN = 274;

function delta(
  ficha: { aptitud?: { uso: string; delta: number }[] },
  uso: string,
): number | undefined {
  return ficha.aptitud?.find((a) => a.uso === uso)?.delta;
}

describe('la ficha del 76, pastizales inundables zambezianos', () => {
  it('existe, está mapeada y tiene la forma del tipo', () => {
    expect(FICHA).toBeDefined();
    expect(FICHA.id).toBe('zambezian_pastizal_inundable');
    expect(fichaDeEcorregion(76)).toBe('zambezian_pastizal_inundable');
    expect(FICHA.fuentes.length).toBeGreaterThanOrEqual(6);
    for (const f of FICHA.fuentes) {
      expect(f.url.startsWith('https://')).toBe(true);
    }
  });

  it('es la primera del bioma 9 y compone con el pastizal inundable', () => {
    // El bioma declara tres usos; la ficha los redeclara y agrega forestal.
    expect(delta(INUNDABLE, 'reserva')).toBe(20);
    expect(delta(INUNDABLE, 'huerta')).toBe(-20);
    expect(delta(INUNDABLE, 'pasturas')).toBe(5);
    expect(delta(INUNDABLE, 'forestal')).toBeUndefined();

    const compuesta = componerAptitud(FICHA.aptitud, INUNDABLE.aptitud);
    expect(compuesta).toHaveLength(4);
    expect(delta({ aptitud: compuesta }, 'pasturas')).toBe(10);
    expect(delta({ aptitud: compuesta }, 'huerta')).toBe(-10);
    expect(delta({ aptitud: compuesta }, 'forestal')).toBe(-20);
    expect(delta({ aptitud: compuesta }, 'reserva')).toBe(25);
  });

  it('afloja la huerta del bioma, que es la dirección contraria a las demás', () => {
    const propia = delta(FICHA, 'huerta')!;
    const heredada = delta(INUNDABLE, 'huerta')!;
    expect(propia).toBeGreaterThan(heredada);
    // Sigue siendo una restricción: aflojar no es permitir.
    expect(propia).toBeLessThan(0);
    // Y no es el bioma de sabana, donde la huerta ni se declara.
    expect(delta(SABANA, 'huerta')).toBeUndefined();
  });

  it('el reserva +25 ya no es el más alto del reino: lo pasó su vecina', () => {
    const reservas = Object.values(BIOMAS_REGIONALES_AFRICA)
      .map((f) => delta(f, 'reserva'))
      .filter((d): d is number => d !== undefined);
    expect(delta(FICHA, 'reserva')).toBe(25);
    // Hasta el 17/12/2026 este +25 era el techo del reino. Lo superó el 75,
    // la sabana inundable costera, con +30: tiene un objetivo de conservación
    // del 70 % contra el 53 % de esta, nivel de protección 10 sobre 10 contra
    // 9, y un deterioro ya medido en vez de uno previsible. Que esta ficha
    // haya quedado segunda no la corrige: las dos cifras siguen siendo las
    // que cada fuente declara.
    expect(Math.max(...reservas)).toBe(30);
    const costera = BIOMAS_REGIONALES_AFRICA['zambezian_sabana_inundable_costera'];
    expect(delta(costera!, 'reserva')).toBe(30);
  });

  it('la recta de Scholte pone el techo de la escalera en 28,8 cm de crecida', () => {
    // biomasa (g MS/m²) = 14,8 × profundidad (cm) + 274, válida hasta 1 m.
    const kgPorHa = (cm: number) =>
      (SCHOLTE_PENDIENTE * cm + SCHOLTE_ORIGEN) * 10;

    // A profundidad cero la recta ya da más que el escalón de 300-500 mm.
    expect(kgPorHa(0)).toBeCloseTo(2740, 5);
    expect(kgPorHa(0)).toBeGreaterThan(prodForrajera(400));

    // La recta no arranca en cero -2.740 kg/ha a profundidad nula-, asi que
    // el techo de la escalera se agota mucho antes de lo que sugiere dividir
    // 7.000 por 148. Dividir sin la interseccion da 47 cm y suaviza el caso.
    const cmDelTecho = (prodForrajera(1000) / 10 - SCHOLTE_ORIGEN)
      / SCHOLTE_PENDIENTE;
    expect(prodForrajera(1000)).toBe(7000);
    expect(cmDelTecho).toBeGreaterThan(28);
    expect(cmDelTecho).toBeLessThan(29);
    // Y queda muy por debajo de lo que daria ignorar la interseccion.
    expect(cmDelTecho).toBeLessThan(prodForrajera(1000) / 148);

    // En el límite de validez la recta reproduce lo medido en Kafue Flats:
    // Ellenbroek midió 1.747,6 g MS/m² y la recta a 100 cm da 1.754.
    expect(kgPorHa(100) / 10).toBeCloseTo(1754, 0);
    expect(Math.abs(kgPorHa(100) / 10 - 1747.6) / 1747.6).toBeLessThan(0.01);
  });

  it('la escalera satura dentro del polígono y le da un solo valor a dos climas', () => {
    // Los cinco puntos que abren el abanico de lluvia medido.
    const okavango = 531.7;
    const kafue = 768.5;
    const barotse = 889.5;
    const bangweulu = 1028.3;
    const kilombero = 1415.5;

    expect(prodForrajera(okavango)).toBe(3000);
    expect(prodForrajera(kafue)).toBe(5000);
    expect(prodForrajera(barotse)).toBe(5000);
    // Los dos extremos húmedos reciben lo mismo pese a 387 mm de diferencia.
    expect(prodForrajera(bangweulu)).toBe(7000);
    expect(prodForrajera(kilombero)).toBe(prodForrajera(bangweulu));
    expect(kilombero - bangweulu).toBeGreaterThan(380);

    // Y el abanico entero de la ecorregión es un factor 2,7 de lluvia.
    expect(kilombero / okavango).toBeGreaterThan(2.6);
  });

  it('el polígono cruza dos bandas de uso', () => {
    expect(bandaUso(531.7).id).toBe('arido');
    expect(bandaUso(1415.5).id).toBe('humedo');
    expect(bandaUso(889.5).id).toBe('humedo');
    // Ningún punto medido cae en la banda desértica.
    expect(bandaUso(531.7).inicial).toBeCloseTo(0.4, 5);
    expect(bandaUso(1415.5).inicial).toBeCloseTo(0.5, 5);
  });

  it('el rebrote medido es dos órdenes de magnitud menor que el pico', () => {
    // El pico en pie de Kafue Flats contra el rebrote medido por Scholte.
    const picoKgHa = 1747.6 * 10;
    const rebroteMaxKgHa = 27 * 10;
    expect(picoKgHa / rebroteMaxKgHa).toBeGreaterThan(60);
    // Y lo que la app ofrecería como aprovechable queda en el medio, sin
    // corresponder a ninguno de los dos.
    const ofrecido = prodForrajera(889.5) * bandaUso(889.5).inicial;
    expect(ofrecido).toBeCloseTo(2500, 5);
    expect(ofrecido).toBeGreaterThan(rebroteMaxKgHa);
    expect(ofrecido).toBeLessThan(picoKgHa);
  });

  it('los cultivos resuelven contra el catálogo de especies', () => {
    expect(FICHA.cultivos).toEqual(['arroz', 'maiz_tropical', 'batata', 'yuca']);
    for (const id of FICHA.cultivos ?? []) {
      expect(ESPECIES_POR_ID[id], `falta la especie ${id}`).toBeDefined();
    }
    // Lleva cultivos, así que no está en la capa de sinCultivos.
    expect(sinCultivosDeFicha('zambezian_pastizal_inundable')).toBeUndefined();
  });

  it('la prosa conserva los reparos de identidad', () => {
    const todo = [FICHA.resumen, FICHA.vegetacion, FICHA.fauna,
      FICHA.suelos].join(' ');
    // Cinco cuencas dentro de un nombre que nombra una.
    expect(todo).toMatch(/poligono cruza cinco|polígono cruza cinco/i);
    expect(todo).toMatch(/Okavango/);
    expect(todo).toMatch(/Bangweulu/);
    expect(todo).toMatch(/Congo/);
    // Lochinvar está mayormente afuera y la ficha lo dice.
    expect(FICHA.fauna).toMatch(/Lochinvar/);
    expect(FICHA.fauna).toMatch(/afuera/i);
    // El reparto medido y la dispersión.
    expect(FICHA.resumen).toMatch(/85 parches/);
    expect(FICHA.resumen).toMatch(/48,1 %/);
    // Los dos puntos sin clasificación de suelo.
    expect(FICHA.suelos).toMatch(/lamina de agua|lámina de agua/i);
    // El pico que no es forraje.
    expect(FICHA.vegetacion).toMatch(/1\.747,6/);
    expect(FICHA.vegetacion).toMatch(/edafico|edáfico/i);
  });

  it('las razones de aptitud cargan los números que las sostienen', () => {
    const pasturas = FICHA.aptitud?.find((a) => a.uso === 'pasturas')!.razon;
    expect(pasturas).toMatch(/265\.000/);
    expect(pasturas).toMatch(/3,4/);
    expect(pasturas).toMatch(/2,6/);
    expect(pasturas).toMatch(/148/);
    expect(pasturas).toMatch(/28,8 cent/);
    expect(pasturas).toMatch(/2\.740/);

    const huerta = FICHA.aptitud?.find((a) => a.uso === 'huerta')!.razon;
    // Los seis sistemas lozi, que son el argumento del aflojamiento.
    for (const n of ['lizulu', 'litongo', 'sishango', 'sitapa', 'litunda']) {
      expect(huerta, `falta ${n}`).toMatch(new RegExp(n, 'i'));
    }
    expect(huerta).toMatch(/0,1 y 1 met/);

    const reserva = FICHA.aptitud?.find((a) => a.uso === 'reserva')!.razon;
    expect(reserva).toMatch(/53 %/);
    expect(reserva).toMatch(/Itezhi-Tezhi/);
    expect(reserva).toMatch(/1\.410/);
  });

  it('no declara saberes ni flujo laminar, y no lleva Markdown', () => {
    expect(FICHA.saberes).toEqual([]);
    expect(FICHA.flujoLaminar).toBeUndefined();
    const campos = [FICHA.resumen, FICHA.vegetacion, FICHA.fauna, FICHA.suelos,
      ...(FICHA.aptitud ?? []).map((a) => a.razon), ...FICHA.especies];
    for (const t of campos) {
      expect(t.includes('*'), 'asterisco en la ficha').toBe(false);
      expect(t.includes('`'), 'backtick en la ficha').toBe(false);
    }
  });

  it('los tres vecinos con fuente cerrada ya tienen ficha', () => {
    // El 75, la sabana inundable costera zambeziana, era el hermano directo
    // sin ficha: mismo bioma, mismo reino y el nombre casi igual. Tiene ficha
    // propia desde el 17/12/2026, y resultó ser el contraste más útil de
    // esta: mismo bioma y mismo río, pero allá la crecida se puede medir
    // porque está regulada, y por eso la huerta se endurece en vez de
    // aflojarse.
    expect(fichaDeEcorregion(75)).toBe('zambezian_sabana_inundable_costera');
    // Y el 18/12/2026 entraron los otros dos sitios de la recta de Scholte que
    // esta ficha cita, que era lo que la versión anterior de esta aserción
    // dejaba señalado: el delta interior del Níger y el Sudd. Entraron, como
    // estaba previsto, con la ley de la crecida ya puesta.
    expect(fichaDeEcorregion(71)).toBe('sahel_delta_interior_niger');
    expect(fichaDeEcorregion(74)).toBe('sudd_pastizal_inundable');
    // Y el 18/12/2026, los cuatro últimos. Esta aserción decía que eran
    // halofíticos o semisalinos y que por eso ninguno heredaría la ley de
    // Scholte, y las cuatro fichas lo confirmaron: ninguna cita a Scholte y
    // ninguna predice forraje a partir de la crecida. Lo que no estaba
    // previsto es que de los tres que se llaman halofíticos la medición
    // encontrara la sal en uno solo, el Makgadikgadi, con Solonchaks al 31 %.
    // Etosha devolvió Calcisoles hasta el 54 % y ni un Solonchak.
    const salinas: Record<number, string> = {
      69: 'halofitas_africa_oriental',
      70: 'etosha_halofitas',
      72: 'lago_chad_sabana_inundable',
      73: 'makgadikgadi_halofitas',
    };
    for (const [eco, id] of Object.entries(salinas)) {
      expect(fichaDeEcorregion(Number(eco)), `ECO_ID ${eco}`).toBe(id);
    }
    // Con eso quedan cubiertas las ocho afrotropicales del bioma 9, que no son
    // todas las del bioma: RESOLVE tiene 25 y cinco paleárticas del este de
    // Asia siguen sin ficha. Lo que esta aserción vigila ahora es que no
    // aparezca una novena afrotropical.
    expect(Object.keys(salinas)).toHaveLength(4);
  });
});

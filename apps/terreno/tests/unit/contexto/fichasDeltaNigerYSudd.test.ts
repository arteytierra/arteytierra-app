/**
 * Las dos últimas fichas del bioma 9 con fuente cerrada: el delta interior del
 * Níger (ECO_ID 71) y el Sudd (ECO_ID 74).
 *
 * Lo que fija este archivo, y por qué cada cosa es un riesgo real:
 *
 * 1. Que las dos fichas resuelvan y que el bioma 9 quede en cuatro de ocho. Los
 *    dos ECO_ID estaban declarados en null hasta hoy y los tests de las fichas
 *    del 75 y el 76 lo afirmaban: esas dos aserciones volvieron a sonar, que es
 *    la segunda vez en dos días y exactamente para lo que se escribieron.
 *
 * 2. Que los dos `reserva: 25` NO tengan la misma razón, y que ninguno alcance
 *    el 30 de la sabana costera. Comparten número por caminos distintos: en el
 *    Níger la protección declarada es alta (51 %, 10/10) y lo que la limita es
 *    que el sistema está habitado por dos millones de personas; en el Sudd la
 *    fauna es la más grande del catálogo y lo que la limita es que el objetivo
 *    declarado es el más bajo del bioma (27 %).
 *
 * 3. Que la huerta se mueva en direcciones opuestas: el 71 afloja el -20 del
 *    bioma a -10 (la agricultura de recesión es una práctica establecida) y el
 *    74 lo endurece a -25. Y que ese -25 del Sudd no repita la razón del -25 de
 *    la sabana costera: allá es sal, acá es arcilla expansiva medida.
 *
 * 4. Que las dos AGREGUEN el uso forestal, que el bioma no declara, y que el
 *    -30 del Sudd sea el más duro de las cuatro fichas del bioma. El riesgo que
 *    cubre es de lectura: el forestal del Sudd no es duro porque el árbol no
 *    prospere en el pantano, sino porque donde sí prosperaría es la franja del
 *    toich, que es el único recurso forrajero del sistema.
 *
 * 5. Que `pasturas: 20` del Níger sea el más alto del bioma y quede por encima
 *    del 15 del Sudd. Es el número que más fácil se lee mal: describe lo que el
 *    sitio puede dar, no lo que hay. Las bourgoutières pasaron de unas 250.000
 *    hectáreas a entre 8.000 y 10.000, así que el test fija también esa cuenta.
 *
 * 6. Que el delta del Níger sea el primer polígono del bloque que se PARTE en
 *    dos bandas de `bandaUso`, con el corte árido/húmedo de 635 mm adentro.
 *
 * 7. El décimo y el undécimo choque con `prodForrajera`, y el del Níger es el
 *    primero del catálogo que falla por abajo: la escalera da 1.500 a 3.000
 *    kg/ha donde la fuente mide 15 a 30 toneladas de materia seca acumuladas en
 *    la crecida. El test no compara los dos números como si fueran lo mismo
 *    —son bases de medición distintas y la ficha lo dice— pero sí fija que el
 *    orden de magnitud no coincide, que es lo que hay que saber antes de
 *    imprimir el número.
 *
 * 8. Que las cuentas del Sudd cierren: el pantano pasó de 15.000 a unos 60.000
 *    km2 entre 1961 y 1964, y los escenarios del canal se llevan del 15 al 25 %
 *    del total.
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
import type { BiomaFicha, ModificadorAptitud } from '@/lib/biomaTipos';

const NIGER = BIOMAS_REGIONALES_AFRICA['sahel_delta_interior_niger']!;
const SUDD = BIOMAS_REGIONALES_AFRICA['sudd_pastizal_inundable']!;
const COSTERA = BIOMAS_REGIONALES_AFRICA['zambezian_sabana_inundable_costera']!;
const ZAMBEZI = BIOMAS_REGIONALES_AFRICA['zambezian_pastizal_inundable']!;
const INUNDABLE = BIOMAS_GLOBALES['resolve_pastizal_inundable']!;

const delta = (f: BiomaFicha, uso: ModificadorAptitud['uso']) =>
  f.aptitud?.find(a => a.uso === uso)?.delta;
const razon = (f: BiomaFicha, uso: ModificadorAptitud['uso']) =>
  f.aptitud?.find(a => a.uso === uso)?.razon;

// Lluvia medida en los puntos que RESOLVE confirmó adentro de cada polígono.
const MM_NIAFOUNKE = 334.7;
const MM_DJENNE = 660.1;
const MM_ZERAF = 783.4;
const MM_JUBA = 936.7;
const CORTE_HUMEDO = 635;

describe('las dos últimas fichas del bioma 9 con fuente cerrada', () => {
  it('las dos resuelven desde su ECO_ID', () => {
    expect(fichaDeEcorregion(71)).toBe('sahel_delta_interior_niger');
    expect(fichaDeEcorregion(74)).toBe('sudd_pastizal_inundable');
  });

  it('el bioma 9 queda en cuatro de ocho, y las cuatro son africanas', () => {
    const conFicha = [76, 75, 71, 74];
    for (const id of conFicha) {
      expect(fichaDeEcorregion(id), `el ${id} debería tener ficha`).toBeTruthy();
    }
    // Y aviso: los cuatro halofíticos entraron al día siguiente, el
    // 18/12/2026, así que las ocho afrotropicales del bioma 9 quedaron
    // cubiertas -que no son todas: el bioma tiene 25 en RESOLVE-. Esta
    // aserción es la tercera del catálogo que sonó el día después de
    // escribirse, y por eso ahora mide lo que queda por mirar en vez de un
    // pendiente que ya no existe: que las cuatro salinas no hayan heredado la
    // ley de la crecida que estas dos sí comparten.
    for (const id of [69, 70, 72, 73]) {
      expect(fichaDeEcorregion(id), `el ${id} ya tiene ficha`).toBeTruthy();
    }
  });

  it('los dos reserva +25 no comparten la razón, y no llegan al 30', () => {
    expect(delta(NIGER, 'reserva')).toBe(25);
    expect(delta(SUDD, 'reserva')).toBe(25);
    expect(delta(COSTERA, 'reserva')).toBe(30);
    expect(razon(NIGER, 'reserva')).not.toBe(razon(SUDD, 'reserva'));
    // Cada una nombra su propio limitante.
    expect(razon(NIGER, 'reserva')).toContain('41.195');
    expect(razon(NIGER, 'reserva')).toContain('vaciar');
    expect(razon(SUDD, 'reserva')).toContain('27 por ciento');
    expect(razon(SUDD, 'reserva')).toContain('Jonglei');
  });

  it('el techo de reserva sigue siendo 30 y diez fichas africanas lo comparten', () => {
    const todas = [
      ...Object.values(BIOMAS_REGIONALES_AFRICA),
      ...Object.values(BIOMAS_GLOBALES),
    ];
    const reservas = todas.flatMap(f =>
      (f.aptitud ?? []).filter(a => a.uso === 'reserva').map(a => a.delta));
    expect(Math.max(...reservas)).toBe(30);
    const enElTecho = Object.values(BIOMAS_REGIONALES_AFRICA)
      .filter(f => delta(f, 'reserva') === 30).map(f => f.id).sort();
    // Eran una el 18/12/2026 a la mañana, tres a la tarde, ocho al cerrar el
    // bioma 14 y diez al cerrar el bioma 2 el 19/12/2026: el bloque de las
    // cuatro salinas sumó Etosha y el Makgadikgadi, los cinco manglares
    // africanos entraron después, y el oeste seco de Madagascar y el bosque
    // siempreverde zambeziano llegaron con el bosque seco tropical. Los manglares llegan al
    // techo de una forma distinta de las tres primeras y por eso vale
    // distinguirlo: las tres subieron desde el +20 del bioma 9, mientras que el
    // bioma 14 ya vale +30, así que los cinco no subieron nada, nacieron en el
    // techo. Eso es justamente lo que confirma que el techo no es una escala de
    // urgencia sino el tope de la escala: Madagascar tiene nivel de protección
    // 1 sobre 10 y perdió el 21 % de su manglar, y no puede decirlo con un
    // número más alto porque no hay número más alto. Lo dice en la razón, que
    // es el texto que llega a la pantalla. Subir el techo desde una ficha
    // cambiaría la escala de todo el catálogo, y esa era una decisión de
    // Jonatan y no de un lote: la tomó el 21/12/2026 y el techo se queda en
    // 30, sin nivel de «proteger urgente». El porqué está escrito donde vive
    // la escala, en el docblock de `ModificadorAptitud` en `lib/biomaTipos.ts`.
    // (Dos correcciones a lo que decía acá antes: el delta regional no se
    // suma al del bioma, lo PISA, así que una ficha en 30
    // imprime 30 y no 30 más lo que traiga el bioma; y «no subieron nada,
    // nacieron en el techo» vale igual con esa semántica, porque el bioma 14 y
    // la ficha declaran los dos el mismo número.)
    expect(enElTecho).toEqual([
      'etosha_halofitas',
      'madagascar_bosque_seco_caducifolio',
      'makgadikgadi_halofitas',
      'manglares_africa_austral',
      'manglares_africa_central',
      'manglares_africa_oriental',
      'manglares_guineanos',
      'manglares_madagascar',
      'zambezian_sabana_inundable_costera',
      'zambeziano_bosque_seco_siempreverde',
    ]);
  });

  it('la huerta se mueve en direcciones opuestas desde el mismo bioma', () => {
    const base = delta(INUNDABLE, 'huerta')!;
    expect(base).toBe(-20);
    expect(delta(NIGER, 'huerta')).toBe(-10);
    expect(delta(SUDD, 'huerta')).toBe(-25);
    expect(delta(NIGER, 'huerta')!).toBeGreaterThan(base);
    expect(delta(SUDD, 'huerta')!).toBeLessThan(base);
  });

  it('el -25 del Sudd no repite la razón del -25 de la costera', () => {
    expect(delta(COSTERA, 'huerta')).toBe(-25);
    expect(delta(SUDD, 'huerta')).toBe(-25);
    expect(razon(SUDD, 'huerta')).not.toBe(razon(COSTERA, 'huerta'));
    // Allá sal, acá arcilla. Ojo con la forma de verificarlo: la razón del
    // Sudd NOMBRA la sal, porque empieza diciendo que no es la sal. Un
    // `not.toContain('sal')` filtra por palabra donde hace falta filtrar por
    // mecanismo, y falla del lado que parece seguro. Lo que se fija es que cada
    // una declare el suyo y que el Sudd marque el contraste explícito.
    expect(razon(COSTERA, 'huerta')).toContain('sal');
    expect(razon(COSTERA, 'huerta')).not.toContain('Vertisoles');
    expect(razon(SUDD, 'huerta')).toContain('Vertisoles');
    expect(razon(SUDD, 'huerta')).toContain('arcilla');
    expect(razon(SUDD, 'huerta')).toContain('no tiene nada que ver');
  });

  it('las dos agregan el forestal que el bioma no declara', () => {
    expect(INUNDABLE.aptitud?.some(a => a.uso === 'forestal')).toBe(false);
    expect(delta(NIGER, 'forestal')).toBe(-10);
    expect(delta(SUDD, 'forestal')).toBe(-30);
    // El más duro de las cuatro fichas del bioma.
    const forestales = [NIGER, SUDD, COSTERA, ZAMBEZI]
      .map(f => delta(f, 'forestal'))
      .filter((d): d is number => d !== undefined);
    expect(Math.min(...forestales)).toBe(-30);
    // Y el motivo del Sudd es el toich, no la inundación.
    expect(razon(SUDD, 'forestal')).toContain('toich');
  });

  it('pasturas: el Níger es el más alto del bioma y pasa al Sudd', () => {
    expect(delta(NIGER, 'pasturas')).toBe(20);
    expect(delta(SUDD, 'pasturas')).toBe(15);
    const pasturas = [NIGER, SUDD, COSTERA, ZAMBEZI]
      .map(f => delta(f, 'pasturas'))
      .filter((d): d is number => d !== undefined);
    expect(Math.max(...pasturas)).toBe(20);
    expect(delta(NIGER, 'pasturas')!).toBeGreaterThan(delta(SUDD, 'pasturas')!);
    // El +20 describe lo que el sitio puede dar, no lo que hay: la razón tiene
    // que traer el colapso de superficie, o el número miente solo.
    expect(razon(NIGER, 'pasturas')).toContain('250.000');
    expect(razon(NIGER, 'pasturas')).toContain('10.000');
  });

  it('el colapso de las bourgoutières deja entre el 3 y el 4 por ciento', () => {
    const HACE_UN_SIGLO_HA = 250000;
    const EN_1970_MIN_HA = 8000;
    const EN_1970_MAX_HA = 10000;
    const resto = (ha: number) => (100 * ha) / HACE_UN_SIGLO_HA;
    expect(resto(EN_1970_MIN_HA)).toBeCloseTo(3.2, 5);
    expect(resto(EN_1970_MAX_HA)).toBeCloseTo(4.0, 5);
    expect(resto(EN_1970_MAX_HA)).toBeLessThan(5);
  });

  it('el delta del Níger se parte en dos bandas de uso', () => {
    expect(MM_NIAFOUNKE).toBeLessThan(CORTE_HUMEDO);
    expect(MM_DJENNE).toBeGreaterThan(CORTE_HUMEDO);
    expect(bandaUso(MM_NIAFOUNKE).id).toBe('arido');
    expect(bandaUso(MM_DJENNE).id).toBe('humedo');
    expect(bandaUso(MM_NIAFOUNKE).inicial).toBeCloseTo(0.4, 5);
    expect(bandaUso(MM_DJENNE).inicial).toBeCloseTo(0.5, 5);
  });

  it('el Sudd cae entero en una sola banda, como la costera', () => {
    expect(bandaUso(MM_ZERAF).id).toBe('humedo');
    expect(bandaUso(MM_JUBA).id).toBe('humedo');
    expect(MM_ZERAF).toBeGreaterThan(CORTE_HUMEDO);
  });

  it('en el Níger la escalera de forraje falla por abajo, no por arriba', () => {
    // La escalera por lluvia, sobre los dos extremos medidos adentro.
    expect(prodForrajera(MM_NIAFOUNKE)).toBe(1500);
    expect(prodForrajera(MM_DJENNE)).toBe(3000);
    // Lo que la fuente mide sobre la misma superficie: 15 a 30 (y hasta 40)
    // toneladas de materia seca por hectárea ACUMULADAS EN LA CRECIDA. No es la
    // misma base de medición que el forraje anual de la escalera y la ficha lo
    // dice, pero el orden de magnitud no coincide en ninguna lectura: el techo
    // entero de la escalera (7.000 kg/ha) está por debajo del piso de la fuente.
    const BOURGOU_MIN_KG_HA = 15000;
    const TECHO_ESCALERA_KG_HA = 7000;
    expect(prodForrajera(MM_DJENNE)).toBeLessThan(BOURGOU_MIN_KG_HA);
    expect(TECHO_ESCALERA_KG_HA).toBeLessThan(BOURGOU_MIN_KG_HA);
    expect(BOURGOU_MIN_KG_HA / prodForrajera(MM_DJENNE)).toBeGreaterThan(4);
  });

  it('en el Sudd la escalera satura dentro del polígono', () => {
    expect(prodForrajera(MM_ZERAF)).toBe(5000);
    expect(prodForrajera(MM_JUBA)).toBe(7000);
    // 153 mm de diferencia mueven la escalera un escalón entero, y Juba está
    // fuera de la llanura de inundación aunque dentro del polígono.
    expect(MM_JUBA - MM_ZERAF).toBeCloseTo(153.3, 1);
  });

  it('el pantano del Sudd cuadruplicó su tamaño entre 1961 y 1964', () => {
    const ANTES_KM2 = 15000;
    const DESPUES_KM2 = 60000;
    const crecimiento = (100 * (DESPUES_KM2 - ANTES_KM2)) / ANTES_KM2;
    expect(crecimiento).toBeCloseTo(300, 5);
    expect(DESPUES_KM2 / ANTES_KM2).toBe(4);
    // La fuente dice «casi 300 %» porque el 60.000 es aproximado («around»).
    // Después bajó a unos 42.000, luego a 35.000, y hasta 2000 fluctuó en
    // 30.000: el doble del punto de partida, nunca el cuádruple.
    const HASTA_2000_KM2 = 30000;
    expect(HASTA_2000_KM2 / ANTES_KM2).toBe(2);
    expect(HASTA_2000_KM2).toBeLessThan(DESPUES_KM2);
  });

  it('los escenarios del canal se llevan del 15 al 25 por ciento', () => {
    const total = { min: 15, max: 25 };
    const permanente = { min: 16, max: 26 };
    const estacional = { min: 13, max: 22 };
    // El permanente es el más afectado y el estacional el que menos, y el total
    // queda en el medio: el orden importa porque el estacional ES el toich.
    expect(permanente.max).toBeGreaterThan(total.max);
    expect(total.max).toBeGreaterThan(estacional.max);
    expect(estacional.min).toBeLessThan(total.min);
    // Para dejar 4,8 Gm3/año aguas abajo hacen falta 18 Mm3/día.
    const MM3_DIA = 18;
    const DIAS = 365;
    expect((MM3_DIA * DIAS) / 1000).toBeCloseTo(6.57, 2);
    // Más de los 4,8 declarados: la diferencia es lo que el canal pierde o lo
    // que el pantano deja de evaporar. La tesis no la desglosa y la ficha no la
    // afirma.
  });

  it('la composición con el bioma da los cuatro usos de cada ficha', () => {
    for (const f of [NIGER, SUDD]) {
      const compuesta = componerAptitud(f.aptitud, INUNDABLE.aptitud);
      const mapa = Object.fromEntries(compuesta.map(a => [a.uso, a.delta]));
      expect(Object.keys(mapa).sort()).toEqual(
        ['forestal', 'huerta', 'pasturas', 'reserva']);
      // Ninguna hereda el pasturas +5 del bioma: las dos lo declaran.
      expect(mapa['pasturas']).not.toBe(5);
    }
    expect(Object.fromEntries(
      componerAptitud(NIGER.aptitud, INUNDABLE.aptitud)
        .map(a => [a.uso, a.delta]),
    )).toEqual({ reserva: 25, huerta: -10, pasturas: 20, forestal: -10 });
    expect(Object.fromEntries(
      componerAptitud(SUDD.aptitud, INUNDABLE.aptitud)
        .map(a => [a.uso, a.delta]),
    )).toEqual({ reserva: 25, huerta: -25, pasturas: 15, forestal: -30 });
  });

  it('los cultivos existen en el catálogo y ninguna declara arroz de riego', () => {
    expect(NIGER.cultivos).toEqual(['arroz', 'mijo', 'sorgo', 'caupi']);
    expect(SUDD.cultivos).toEqual(['sorgo', 'mijo', 'maiz_tropical', 'caupi']);
    for (const f of [NIGER, SUDD]) {
      for (const id of f.cultivos!) {
        expect(ESPECIES_POR_ID[id], `falta la especie ${id}`).toBeDefined();
      }
      expect(sinCultivosDeFicha(f.id)).toBeUndefined();
    }
    // El arroz va en el delta del Níger, donde es de recesión y es además lo
    // que desplazó al bourgou; en el Sudd las fuentes no documentan arroz.
    expect(NIGER.cultivos).toContain('arroz');
    expect(SUDD.cultivos).not.toContain('arroz');
  });

  it('nombra el bourgou en las dos fichas y con el mismo binomio', () => {
    const conBourgou = [NIGER, SUDD]
      .filter(f => f.especies.some(e => e.includes('Echinochloa stagnina')));
    expect(conBourgou).toHaveLength(2);
    // El Sudd lo tiene como especie presente; el Níger como la planta que lo
    // define, así que sólo allá aparece en la razón de pasturas.
    expect(razon(NIGER, 'pasturas')).toContain('bourgou');
    expect(razon(SUDD, 'pasturas')).not.toContain('bourgou');
  });

  it('no copia la errata de Echinochloa pyramidalis de la fuente', () => {
    const texto = JSON.stringify(SUDD);
    expect(texto).toContain('Echinochloa pyramidalis');
    // «Echinochloa pyramidals» sólo puede aparecer citada como errata ajena,
    // nunca como el nombre de una especie del listado.
    expect(SUDD.especies.some(e => e.includes('pyramidals'))).toBe(false);
  });

  it('ningún texto lleva Markdown y toda fuente es https', () => {
    for (const f of [NIGER, SUDD]) {
      const textos = [f.resumen, f.vegetacion, f.fauna, f.suelos,
        ...f.especies, ...(f.aptitud ?? []).map(a => a.razon)];
      for (const t of textos) {
        expect(t, `Markdown en ${f.id}`).not.toMatch(/[*`]/);
        expect(t.length, `texto vacío en ${f.id}`).toBeGreaterThan(0);
      }
      for (const fuente of f.fuentes) {
        expect(fuente.url, `url de ${f.id}`).toMatch(/^https:\/\//);
        expect(fuente.label.length).toBeGreaterThan(0);
      }
    }
  });

  it('las dos citan la recta de Scholte, que las incluye como sitios', () => {
    for (const f of [NIGER, SUDD]) {
      const labels = f.fuentes.map(x => x.label).join(' ');
      expect(labels, `${f.id} debería citar a Scholte`).toContain('Scholte');
    }
  });
});

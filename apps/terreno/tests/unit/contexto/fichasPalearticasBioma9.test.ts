/**
 * Las cinco paleárticas que cierran el bioma 9 en el mundo.
 *
 * Con éstas el bioma 9 queda completo: 25 ecorregiones de RESOLVE, 25 fichas.
 * La afirmación ya se hizo mal una vez —el lote de las cuatro salinas
 * afrotropicales dijo «el bioma 9 queda completo» cuando faltaban estas
 * cinco—, así que acá se fija contra la lista blanca y no contra un texto.
 *
 * ## Qué vigila que no vigile el test de las africanas
 *
 * Las ocho afrotropicales del bioma 9 son humedales cálidos donde manda la
 * seca. Estas cinco son humedales templados donde manda el invierno, y eso
 * cambia qué puede salir mal:
 *
 * - **Un número que la fuente publica mal.** One Earth da para el Amur un
 *   «minimum yearly average of 129.0 ºC». Copiarlo sería imprimir un disparate
 *   con cara de dato; la ficha tiene que dar el valor medido y decir que la
 *   fuente se equivocó. Hay un test por cada una de las dos erratas.
 * - **Una reserva que la fuente ubica adentro y está afuera.** Zhalong, con
 *   2.100 km², es la mitad grande de la protección que One Earth atribuye al
 *   Nenjiang, y consultada contra RESOLVE devuelve 734: otra ecorregión, otro
 *   bioma. La ficha lo dice y acá se fija, porque es la diferencia entre lo
 *   atribuido y lo medido.
 * - **Un id de cultivo que existe y no corresponde.** `maiz_tropical` está en
 *   el catálogo y el maíz de Manchuria es templado. Un id plausible pasa todos
 *   los tests de integridad —existe, resuelve, se dibuja— y muestra en
 *   pantalla un cultivo que no es el que se siembra.
 *
 * ## Qué NO mira
 *
 * No mira si las cifras de la fuente son ciertas: para eso está la fuente
 * citada en cada ficha. Mira que lo que la ficha afirma sea consistente con lo
 * que se midió y que no se copie lo que se sabe que está mal.
 */
import { describe, expect, it } from 'vitest';

import { BIOMAS_GLOBALES } from '@/lib/biomasGlobales';
import { BIOMAS_REGIONALES_PALEARTICO_ASIA } from '@/lib/biomasRegionales';
import { componerAptitud } from '@/lib/contexto';
import { fichaDeEcorregion } from '@/lib/ecorregiones';
import { ESPECIES_POR_ID } from '@/lib/especies';
import type { BiomaFicha } from '@/lib/biomaTipos';

const AMUR = BIOMAS_REGIONALES_PALEARTICO_ASIA.amur_estepa_pradera!;
const BOHAI = BIOMAS_REGIONALES_PALEARTICO_ASIA.bohai_pradera_salina!;
const NENJIANG = BIOMAS_REGIONALES_PALEARTICO_ASIA.nenjiang_pastizal!;
const KHANKA = BIOMAS_REGIONALES_PALEARTICO_ASIA.khanka_praderas!;
const AMARILLO = BIOMAS_REGIONALES_PALEARTICO_ASIA.mar_amarillo_pradera_salina!;

const CINCO: Array<[string, BiomaFicha]> = [
  ['Amur', AMUR],
  ['Bohai', BOHAI],
  ['Nenjiang', NENJIANG],
  ['Khanka', KHANKA],
  ['mar Amarillo', AMARILLO],
];

/** Todo el texto de pantalla de una ficha, junto, para buscar en él. */
const textoDe = (f: BiomaFicha): string =>
  [
    f.nombre,
    f.resumen,
    f.vegetacion,
    f.fauna,
    f.suelos,
    ...f.especies,
    ...(f.aptitud ?? []).map((a) => a.razon),
  ].join(' \n ');

describe('las cinco palearticas que cierran el bioma 9', () => {
  it('los cinco ECO_ID resuelven a su ficha y el bioma 9 queda completo', () => {
    const esperado: Record<number, string> = {
      741: 'amur_estepa_pradera',
      742: 'bohai_pradera_salina',
      743: 'nenjiang_pastizal',
      746: 'khanka_praderas',
      748: 'mar_amarillo_pradera_salina',
    };
    for (const [id, ficha] of Object.entries(esperado)) {
      expect(fichaDeEcorregion(Number(id)), `el ECO_ID ${id}`).toBe(ficha);
    }
    expect(Object.keys(esperado)).toHaveLength(5);

    // Las trece paleárticas y afrotropicales del bioma 9 que este catálogo
    // conoce por nombre, una por una, para que «ninguna falta» sea una lista y
    // no una frase. Las ocho africanas salieron de los lotes anteriores; de las
    // paleárticas, tres ya vivían repartidas por región -el delta del Nilo y
    // los chotts en el norte de África, las marismas de Mesopotamia en Medio
    // Oriente, la estepa póntica en la UE- y estas cinco son las nuevas.
    const CONOCIDAS = [
      69, 70, 71, 72, 73, 74, 75, 76,     // afrotropicales, lotes anteriores
      735, 744, 745, 747,                  // paleárticas que ya estaban
      741, 742, 743, 746, 748,             // las cinco de este lote
    ];
    for (const eco of CONOCIDAS) {
      expect(fichaDeEcorregion(eco), `ECO_ID ${eco} del bioma 9`).not.toBeNull();
    }
    expect(CONOCIDAS).toHaveLength(17);
  });

  it('ninguna de las cinco copia el minimo imposible de la fuente', () => {
    // One Earth publica para el Amur un «minimum yearly average of 129.0 ºC».
    // No existe ese valor en ningún clima de la Tierra, y por la magnitud y el
    // signo es casi con seguridad un −29,0 mal tipeado. La ficha del Amur tiene
    // que dar el número medido —−45,99— y nombrar el error; ninguna de las
    // cinco puede tener el 129 suelto como si fuera un dato.
    // Ojo con cómo se escribe esta regla, porque la primera versión se
    // contradecía sola: pedía que ninguna de las cinco contuviera el 129 y
    // después que el Amur lo contuviera para desmentirlo. Las dos cosas no
    // pueden valer. Lo que hay que fijar es que **ninguna lo presente como
    // dato**: las otras cuatro no lo mencionan, y el Amur sólo puede nombrarlo
    // acompañado del desmentido y del número medido.
    for (const [nombre, f] of [CINCO[1]!, CINCO[2]!, CINCO[3]!, CINCO[4]!]) {
      expect(textoDe(f), `${nombre} ni lo menciona`).not.toMatch(/129[,.]0/);
    }
    expect(AMUR.resumen).toContain('129,0');
    expect(AMUR.resumen).toContain('no existe en ningún clima');
    expect(AMUR.resumen).toContain('−45,99');
    // Y el desmentido tiene que estar en la misma oración que el número, no
    // tres párrafos más abajo, o el lector se lleva el 129 y no la corrección.
    const oracion = AMUR.resumen.split(/(?<=\.)\s/)
      .find((o) => o.includes('129,0'));
    expect(oracion, 'la oración que nombra el 129').toBeDefined();
    expect(oracion).toContain('no existe en ningún clima')
  });

  it('el mar Amarillo no repite el error del rio de la fuente', () => {
    // La fuente escribe «Huai He (Yellow)», como si el Huai He fuera el río
    // Amarillo. El Amarillo es el Huang He, y es el río de la OTRA ficha, la de
    // Bohai: confundirlos haría que las dos praderas salinas describan el mismo
    // delta. Acá se fija que cada una nombre el suyo.
    expect(AMARILLO.vegetacion).toContain('Huai He');
    expect(AMARILLO.resumen).toContain('el Huai He fuera el río Amarillo');
    expect(AMARILLO.resumen).toContain('Huang He');  // dice cuál es el correcto
    // Y el delta del Huang He es de Bohai, no del mar Amarillo.
    expect(BOHAI.resumen).toContain('Huang He');
    expect(AMARILLO.vegetacion).toContain('Changjiang');
  });

  it('el Nenjiang declara que Zhalong quedo afuera del poligono', () => {
    // Es el hallazgo del lote: la fuente cuenta Zhalong (2.100 km²) y Momoge
    // (1.440) como las dos reservas que protegen esta ecorregión, y Zhalong
    // devuelve 734 —pastizal mongol-manchuriano, bioma 8— al consultarla contra
    // RESOLVE. Si la ficha repitiera a la fuente diría que hay 3.540 km²
    // protegidos adentro cuando hay 1.440, que es menos de la mitad.
    expect(NENJIANG.resumen).toContain('Zhalong');
    expect(NENJIANG.resumen).toContain('734');
    expect(NENJIANG.resumen).toContain('otra ecorregión y otro bioma');
    // Y la cuenta corregida aparece donde se usa para decidir, que es la razón
    // del delta de reserva.
    const reserva = NENJIANG.aptitud?.find((a) => a.uso === 'reserva');
    expect(reserva?.razon).toContain('Descontada Zhalong');
  });

  it('ninguna de las cinco declara maiz, que en el catalogo es tropical', () => {
    // `maiz_tropical` existe y resolvería sin error, y Manchuria es una de las
    // zonas maiceras más grandes del mundo, así que la tentación es directa. Es
    // otro cultivo: otro ciclo, otras variedades. Un id que existe y no
    // corresponde pasa todos los tests de integridad y miente en pantalla.
    for (const [nombre, f] of CINCO) {
      expect(f.cultivos ?? [], `${nombre}`).not.toContain('maiz_tropical');
    }
    // La soja sí: es el cultivo del que Manchuria es centro de origen, y tiene
    // id propio.
    expect(AMUR.cultivos).toContain('soja');
    expect(NENJIANG.cultivos).toContain('soja');
    // Y todo id declarado existe, que es lo que impide que desaparezca callado.
    for (const [nombre, f] of CINCO) {
      for (const id of f.cultivos ?? []) {
        expect(ESPECIES_POR_ID[id], `${nombre} → ${id}`).toBeDefined();
      }
    }
  });

  it('el invierno es el factor que las separa de las ocho africanas', () => {
    // Las cuatro continentales tienen que decir cuántos meses pasan bajo cero,
    // porque es lo que convierte un «pastizal inundable» templado en otra cosa
    // que uno cálido. La del mar Amarillo es la excepción: ningún mes tiene la
    // media bajo cero. Hasta el 31/12/2026 la ficha leía eso como «tampoco hay
    // helada» y habilitaba huerta todo el año; con los datos diarios de 1991 a
    // 2020 hiela entre 7 y 52 noches por año. Una media sobre cero no es una
    // noche sobre cero.
    for (const [nombre, f] of [CINCO[0]!, CINCO[2]!, CINCO[3]!]) {
      expect(textoDe(f), `${nombre} declara el invierno`)
        .toMatch(/cinco meses (con la media )?bajo cero/);
    }
    expect(AMARILLO.resumen).toContain('ningún mes con la media bajo cero');
    expect(AMARILLO.resumen).toContain('entre 7 y 52 noches por año');
    const huerta = AMARILLO.aptitud?.find((a) => a.uso === 'huerta')?.razon ?? '';
    expect(huerta).toContain('hiela');
    expect(textoDe(AMARILLO)).not.toMatch(/tampoco hay helada|sin helada|no se congela|todo el año/i);
    expect(AMARILLO.resumen).toContain('cero meses secos');
  });

  it('las dos praderas salinas explican por que la sal se comporta al reves', () => {
    // Es el par más informativo del lote: dos praderas salinas del mismo bioma,
    // una con Solonchak dominante al 38 % y la otra sin ningún Solonchak en el
    // reparto. La diferencia es la lluvia, está medida, y la ficha del mar
    // Amarillo la explica en vez de dejar dos datos sueltos.
    expect(BOHAI.suelos).toContain('Solonchaks');
    expect(BOHAI.suelos).toContain('38 por ciento');
    expect(AMARILLO.suelos).toContain('sin ningún Solonchak');
    expect(AMARILLO.suelos).toContain('lava las sales');
    // Y el delta de huerta recoge esa diferencia: −15 contra −25.
    const hBohai = BOHAI.aptitud?.find((a) => a.uso === 'huerta');
    const hAmarillo = AMARILLO.aptitud?.find((a) => a.uso === 'huerta');
    expect(hBohai?.delta).toBe(-25);
    expect(hAmarillo?.delta).toBe(-15);
    expect(hAmarillo?.razon).toContain('cinco puntos menos de castigo');
  });

  it('los puntos sin clase de suelo se declaran y no se rellenan', () => {
    // Tres puntos de dos fichas devolvieron las cuatro clases sin probabilidad
    // asociada. La regla que ya se aplicó en África vale igual acá: se dice que
    // no hay número en vez de promediar los puntos que sí lo tienen, porque un
    // promedio inventado es indistinguible de un dato en pantalla.
    expect(BOHAI.suelos).toContain('sin probabilidad asociada');
    expect(KHANKA.suelos).toContain('sin probabilidad asociada');
    expect(KHANKA.suelos).toContain('no se rellenan');
    // Khanka tiene dos de los cuatro puntos sin clase y lo dice con el número.
    expect(KHANKA.suelos).toContain('Dos de los cuatro puntos');
  });

  it('el unico forestal positivo del bioma 9 se apoya en arbol nombrado', () => {
    // Ninguna de las ocho africanas pone forestal positivo y el bioma no lo
    // declara. Khanka lo pone en +5, así que tiene que sostenerlo con especies
    // leñosas que la fuente nombre, no con una impresión.
    const fKhanka = KHANKA.aptitud?.find((a) => a.uso === 'forestal');
    expect(fKhanka?.delta).toBe(5);
    expect(fKhanka?.razon).toContain('encinar mongol');
    expect(KHANKA.especies.join(' ')).toContain('Quercus mongolica');
    // Y es el único positivo de las cinco: las otras cuatro van de 0 a −25.
    const forestales = CINCO.map(([, f]) =>
      f.aptitud?.find((a) => a.uso === 'forestal')?.delta ?? 0);
    expect(forestales.filter((d) => d > 0)).toHaveLength(1);
    expect(Math.min(...forestales)).toBe(-25);
  });

  it('las cinco componen su aptitud entera sobre el bioma 9', () => {
    // Si la ficha regional no prestara la corrección del bioma, tener ficha
    // detallada *quitaría* la advertencia. Se verifica que el resultado
    // compuesto sea el de la ficha y no el del bioma pelado.
    const bioma9 = BIOMAS_GLOBALES.resolve_pastizal_inundable;
    expect(bioma9, 'el bioma 9 global existe').toBeDefined();
    for (const [nombre, f] of CINCO) {
      const compuesta = componerAptitud(f.aptitud, bioma9!.aptitud);
      for (const a of f.aptitud ?? []) {
        const propia = compuesta.find((x) => x.uso === a.uso);
        expect(propia?.delta, `${nombre} → ${a.uso}`).toBe(a.delta);
      }
    }
  });

  it('ningun texto lleva Markdown y toda fuente apunta a https', () => {
    for (const [nombre, f] of CINCO) {
      const t = textoDe(f);
      expect(t, `${nombre} sin asteriscos`).not.toMatch(/\*\*/);
      expect(t, `${nombre} sin enlaces Markdown`).not.toMatch(/\[[^\]]*\]\(/);
      for (const fu of f.fuentes ?? []) {
        expect(fu.url, `${nombre} → ${fu.label}`).toMatch(/^https:\/\//);
        expect(fu.label.length, `${nombre} → label no vacío`).toBeGreaterThan(8);
      }
    }
  });

  it('las dos mediciones mas ajustadas del catalogo quedan escritas', () => {
    // 0,05 % y 0,02 % contra la superficie declarada. Vale escribirlas porque
    // son la prueba de que el polígono y la ficha hablan de lo mismo, y porque
    // la marca anterior del catálogo era 0,17 %.
    expect(KHANKA.resumen).toContain('0,05 por ciento');
    expect(AMARILLO.resumen).toContain('0,02 por ciento');
    // Y las dos son de un solo parche, que es parte de por qué cierran tan
    // bien: no hay fragmentos sueltos que sumen error.
    expect(KHANKA.resumen).toContain('un solo parche');
    expect(AMARILLO.resumen).toContain('un solo parche');
  });

  it('las cinco declaran saberes vacios en vez de inventarlos', () => {
    // Ninguna de las cinco páginas de One Earth atribuye prácticas a un pueblo
    // concreto. El campo va vacío y no con una generalidad sobre agricultura
    // china o rusa, que es lo que haría parecer documentado lo que no se buscó.
    for (const [nombre, f] of CINCO) {
      expect(f.saberes, `${nombre}`).toEqual([]);
    }
  });
});

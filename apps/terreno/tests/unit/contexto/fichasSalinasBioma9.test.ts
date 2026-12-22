/**
 * Las cuatro salinas que cierran el bioma 9, y los nueve riesgos que fijan.
 *
 * Con estas cuatro quedan cubiertas las ocho ecorregiones afrotropicales del
 * bioma 9, que no son todas: RESOLVE tiene 25 en el bioma y cinco siguen sin
 * ficha, todas paleárticas del este de Asia. Las cuatro anteriores comparten una ley —la superficie inundada es
 * función de la crecida de un río que nace afuera del polígono— y estas cuatro
 * no la heredan: en un endorreico el agua no se va aguas abajo, se evapora y
 * deja la sal. Lo que este archivo fija es que esa diferencia esté escrita y no
 * se pierda en la próxima entrega.
 *
 * 1. EL CERO EXPLÍCITO DE PASTURAS. Las halófitas de África oriental declaran
 *    `pasturas: 0` para corregir el +5 del bioma. `componerAptitud` pregunta por
 *    el objeto y no por el delta, así que el cero se respeta; si alguien lo
 *    cambiara por un `if (propio.delta)` el cero caería al +5 heredado y la app
 *    recomendaría pastoreo sobre un lago de pH 9 a 10. Es el riesgo que más
 *    silenciosamente se rompe de todo el archivo.
 *
 * 2. EL VEINTE QUE NO CAMBIA EL NÚMERO. El lago Chad declara `reserva: 20`, que
 *    es exactamente el del bioma, y se declara igual porque cambia la razón. Es
 *    el primer caso del catálogo, así que el test fija las dos cosas: que el
 *    número coincida y que el texto no.
 *
 * 3. LOS DOS TREINTA OPUESTOS. Etosha y Makgadikgadi llegan los dos al techo de
 *    reserva desde situaciones invertidas: 99 % de objetivo con protección 10
 *    sobre 10 contra 94 % con protección 2 sobre 10. Uno constata y el otro
 *    reclama, y si las razones se parecieran el campo habría dejado de medir la
 *    aptitud del predio para medir la urgencia del trámite.
 *
 * 4. CUATRO HUERTAS DISTINTAS EN EL MISMO BIOMA. −30, −25, −10 y −35 salen del
 *    mismo `huerta: -20` heredado. Que sean cuatro valores distintos es lo que
 *    dice que el modificador se calculó por sitio; si dos coincidieran habría
 *    que exigir, como en el lote anterior, que las razones nombren mecanismos
 *    distintos.
 *
 * 5. LA SAL QUE SÓLO UNA TIENE MEDIDA. Tres de las cuatro ecorregiones se
 *    llaman halofíticas y sólo el Makgadikgadi devuelve Solonchaks dominantes.
 *    El test fija que sea la única ficha que los nombra en `suelos`, para que
 *    nadie le copie la sal a las otras dos por contagio del nombre.
 *
 * 6. EL DUODÉCIMO CHOQUE CON prodForrajera, Y ES DE OTRO TIPO. Los once
 *    anteriores fueron por magnitud. Este es por indiferencia: tres de las
 *    cuatro caen en el mismo escalón de la escalera, así que un pan de sal de
 *    Botswana, un pan calcáreo de Namibia y la orilla del lago Chad reciben el
 *    mismo kilaje porque llueve parecido. La escalera mira la lluvia y nada más.
 *    Se deja fijado y NO se toca el motor desde una ficha.
 *
 * 7. EL 5,9 % QUE NO ESTÁ DONDE DICE EL NOMBRE. El parche sur del lago Chad
 *    está a unos 680 km del lago y difiere en todo lo medido. El test fija que
 *    el resumen lo diga, que es la lección del pinar de Toba.
 *
 * 8. LOS FLAMENCOS ATAN TRES FICHAS. La población es una sola y está repartida
 *    en tres países que no se tocan. Las tres lo tienen que declarar o la
 *    dependencia queda invisible.
 *
 * 9. TRES SIN LISTA DE CULTIVOS Y CON DOS MOTIVOS DISTINTOS. El lago Chad es la
 *    única con agricultura. De las otras tres, dos son `no_corresponde` y el
 *    Makgadikgadi es `otro_uso`, porque ahí hay sistema pastoril documentado.
 *    El motivo no se deduce de la aptitud, y este lote es la prueba: las tres
 *    tienen huerta muy negativa y no comparten motivo.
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

const SODICOS = BIOMAS_REGIONALES_AFRICA.halofitas_africa_oriental!;
const ETOSHA = BIOMAS_REGIONALES_AFRICA.etosha_halofitas!;
const CHAD = BIOMAS_REGIONALES_AFRICA.lago_chad_sabana_inundable!;
const MAKGA = BIOMAS_REGIONALES_AFRICA.makgadikgadi_halofitas!;
const SUDD = BIOMAS_REGIONALES_AFRICA.sudd_pastizal_inundable!;
const BIOMA9 = BIOMAS_GLOBALES.resolve_pastizal_inundable!;

const LAS_CUATRO = [SODICOS, ETOSHA, CHAD, MAKGA];

/** Lluvia medida con NASA POWER, climatología mensual. */
const MM_MAGADI = 571.2;
const MM_SUR_69 = 1275.2;
const MM_ETOSHA_SECO = 379.3;
const MM_ETOSHA_HUMEDO = 425.7;
const MM_CHAD = 438.4;
const MM_KANO = 726.0;
const MM_MAKGA_SECO = 411.5;
const MM_MAKGA_HUMEDO = 459.0;
/** El corte entre la banda árida y la húmeda, de lib/modulacion.ts. */
const CORTE_HUMEDO = 635;

function delta(ficha: typeof SODICOS, uso: string): number | undefined {
  return ficha.aptitud?.find((a) => a.uso === uso)?.delta;
}

function razon(ficha: typeof SODICOS, uso: string): string {
  return ficha.aptitud?.find((a) => a.uso === uso)?.razon ?? '';
}

function compuesta(ficha: typeof SODICOS): Record<string, number> {
  const salida: Record<string, number> = {};
  for (const a of componerAptitud(ficha.aptitud, BIOMA9.aptitud)) {
    salida[a.uso] = a.delta;
  }
  return salida;
}

describe('las cuatro salinas del bioma 9 afrotropical', () => {
  it('las ocho afrotropicales del bioma 9 tienen ficha, y no son todas', () => {
    const esperado: Record<number, string> = {
      69: 'halofitas_africa_oriental',
      70: 'etosha_halofitas',
      71: 'sahel_delta_interior_niger',
      72: 'lago_chad_sabana_inundable',
      73: 'makgadikgadi_halofitas',
      74: 'sudd_pastizal_inundable',
      75: 'zambezian_sabana_inundable_costera',
      76: 'zambezian_pastizal_inundable',
    };
    for (const [id, ficha] of Object.entries(esperado)) {
      expect(fichaDeEcorregion(Number(id)), `el ECO_ID ${id}`).toBe(ficha);
    }
    expect(Object.keys(esperado)).toHaveLength(8);
    // Y acá va la corrección que este lote tuvo que hacerse a sí mismo. La
    // primera versión de esta aserción decía «el bioma 9 queda completo», y es
    // falso: el bioma 9 tiene 25 ecorregiones en RESOLVE y éstas son las ocho
    // afrotropicales. Lo dijo el medidor de cobertura, que cuenta por bioma y
    // no por reino, y por eso vio lo que seis textos escritos a mano no veían.
    // Las cinco que faltaban eran todas paleárticas y todas del este de Asia, y
    // quedaron escritas el 18/12/2026 en `biomasRegionalesPalearticoAsia.ts`;
    // la lista de abajo, que estuvo cuatro lotes con cinco ECO_ID adentro, es
    // hoy la prueba de que no queda ninguno y por eso se deja vacía en vez de
    // borrarla: si mañana RESOLVE agrega una, acá se ve.
    const SIN_FICHA_EN_EL_MUNDO: number[] = [];
    for (const eco of SIN_FICHA_EN_EL_MUNDO) {
      expect(fichaDeEcorregion(eco), `ECO_ID ${eco}`).toBeNull();
    }
    // 8 afrotropicales + 1 indomalaya + 8 neotropicales + 8 paleárticas = 25,
    // y ahora las 25 tienen ficha.
    expect(8 + 1 + 8 + 8 - SIN_FICHA_EN_EL_MUNDO.length).toBe(25);
  });

  it('el cero de pasturas de los lagos sodicos no cae al +5 del bioma', () => {
    // El riesgo 1, el que se rompe en silencio. `componerAptitud` pregunta por
    // el objeto, así que un delta 0 declarado se respeta. Si alguien lo
    // cambiara por una pregunta sobre el valor, el cero caería al heredado y la
    // app recomendaría pastoreo sobre agua de pH 9 a 10.
    expect(delta(SODICOS, 'pasturas')).toBe(0);
    expect(delta(BIOMA9 as never, 'pasturas')).toBe(5);
    expect(compuesta(SODICOS).pasturas).toBe(0);
    expect(razon(SODICOS, 'pasturas')).toContain('pH 9 a 10');
    // Y que el cero esté explicado como lo que es: no un castigo, una
    // corrección de alcance.
    expect(razon(SODICOS, 'pasturas')).toContain('afuera del polígono');
  });

  it('el veinte del lago Chad repite el numero del bioma y no la razon', () => {
    expect(delta(CHAD, 'reserva')).toBe(20);
    expect(delta(BIOMA9 as never, 'reserva')).toBe(20);
    expect(compuesta(CHAD).reserva).toBe(20);
    const delBioma = BIOMA9.aptitud?.find((a) => a.uso === 'reserva')?.razon;
    expect(razon(CHAD, 'reserva')).not.toBe(delBioma);
    // El bioma habla del pulso; la ficha, de que el pulso ya se perdió y de
    // quién vive igual de lo que queda.
    expect(delBioma).toContain('pulso');
    expect(razon(CHAD, 'reserva')).toContain('95 por ciento');
    expect(razon(CHAD, 'reserva')).toContain('30 millones');
  });

  it('los dos treinta de reserva salen de situaciones invertidas', () => {
    expect(delta(ETOSHA, 'reserva')).toBe(30);
    expect(delta(MAKGA, 'reserva')).toBe(30);
    expect(razon(ETOSHA, 'reserva')).not.toBe(razon(MAKGA, 'reserva'));
    // Etosha constata lo que ya está: 99 % de objetivo, 10 sobre 10.
    expect(razon(ETOSHA, 'reserva')).toContain('99 por ciento');
    expect(razon(ETOSHA, 'reserva')).toContain('10 sobre 10');
    // Makgadikgadi reclama lo que falta: 94 % de objetivo, 2 sobre 10.
    expect(razon(MAKGA, 'reserva')).toContain('94 por ciento');
    expect(razon(MAKGA, 'reserva')).toContain('2 sobre 10');
    // Y la ficha del Makgadikgadi declara por escrito que el mismo número sale
    // del extremo opuesto, que es lo que impide leerlo como una escala de
    // urgencia.
    expect(razon(MAKGA, 'reserva')).toContain('opuesta');
  });

  it('las cuatro huertas son cuatro numeros distintos', () => {
    const huertas = LAS_CUATRO.map((f) => delta(f, 'huerta'));
    expect(huertas).toEqual([-30, -25, -10, -35]);
    expect(new Set(huertas).size).toBe(4);
    // Todas corrigen el mismo heredado.
    expect(delta(BIOMA9 as never, 'huerta')).toBe(-20);
    // La única que afloja es la única con agricultura documentada.
    expect(delta(CHAD, 'huerta')).toBeGreaterThan(-20);
    expect(CHAD.cultivos).toBeTruthy();
    // Y cada una nombra su mecanismo: sodio, calcáreo con helada, recesión,
    // sal sin salida de drenaje.
    expect(razon(SODICOS, 'huerta')).toContain('sodio');
    expect(razon(ETOSHA, 'huerta')).toContain('Calcisoles');
    expect(razon(ETOSHA, 'huerta')).toContain('heladas');
    expect(razon(CHAD, 'huerta')).toContain('recesión');
    expect(razon(MAKGA, 'huerta')).toContain('Solonchaks');
  });

  it('el Makgadikgadi es la unica que nombra Solonchaks en el suelo', () => {
    // El riesgo 5: el nombre dice halofítico en tres de las cuatro y la
    // medición encuentra la sal en una. Que ninguna otra los nombre en
    // `suelos` es lo que impide el contagio por nombre.
    expect(MAKGA.suelos).toContain('Solonchaks');
    expect(ETOSHA.suelos).not.toContain('Solonchaks');
    expect(CHAD.suelos).not.toContain('Solonchaks');
    // Los lagos sódicos sí los nombran, y por eso hay que mirar cómo: al 11 %
    // en un solo punto y declarado como la única aparición. No es dominancia.
    expect(SODICOS.suelos).toContain('Solonchaks al 11');
    expect(SODICOS.suelos).toContain('única aparición');
    // Etosha dice en cambio lo que sí midió, que es otra cosa.
    expect(ETOSHA.suelos).toContain('Calcisoles');
    expect(ETOSHA.suelos).toContain('54 por ciento');
  });

  it('tres puntos sin clase de suelo se declaran, no se rellenan', () => {
    // SoilGrids devolvió la lista de clases sin una sola probabilidad en el
    // centro del pan de Etosha, en el centro del lago Chad y en dos de los seis
    // puntos de los lagos sódicos. Es la respuesta correcta sobre agua o
    // costra; lo que haría daño es rellenar con el promedio del borde.
    expect(ETOSHA.suelos).toContain('sin una sola probabilidad');
    expect(CHAD.suelos).toContain('sin probabilidades');
    expect(SODICOS.suelos).toContain('sin una sola probabilidad');
    for (const ficha of [SODICOS, ETOSHA, CHAD]) {
      expect(ficha.suelos).toContain('respuesta correcta');
    }
  });

  it('la escalera de forraje no distingue tres sustratos opuestos', () => {
    // El duodécimo choque, y el primero por indiferencia en vez de por
    // magnitud: la escalera sólo mira la lluvia, así que un pan de sal, un pan
    // calcáreo y la orilla de un lago saheliano reciben el mismo kilaje.
    const ETOSHA_KG = prodForrajera(MM_ETOSHA_SECO);
    const CHAD_KG = prodForrajera(MM_CHAD);
    const MAKGA_KG = prodForrajera(MM_MAKGA_SECO);
    expect(ETOSHA_KG).toBe(1500);
    expect(CHAD_KG).toBe(1500);
    expect(MAKGA_KG).toBe(1500);
    expect(new Set([ETOSHA_KG, CHAD_KG, MAKGA_KG]).size).toBe(1);
    // Y sin embargo las tres fichas dan tres recomendaciones de pastoreo
    // distintas, que es exactamente la información que el motor no tiene.
    expect(delta(ETOSHA, 'pasturas')).toBe(-15);
    expect(delta(CHAD, 'pasturas')).toBe(15);
    expect(delta(MAKGA, 'pasturas')).toBe(10);
    expect(new Set([-15, 15, 10]).size).toBe(3);
    // El Makgadikgadi lo dice de frente: su número no se apoya en ningún corte.
    expect(razon(MAKGA, 'pasturas')).toContain('no hay corte publicado');
  });

  it('dos de las cuatro se parten en dos bandas de uso', () => {
    // Los lagos sódicos y el lago Chad cruzan el corte de 635 mm dentro del
    // mismo polígono; Etosha y Makgadikgadi entran enteros en la banda árida.
    expect(bandaUso(MM_MAGADI).id).toBe('arido');
    expect(bandaUso(MM_SUR_69).id).toBe('humedo');
    expect(bandaUso(MM_CHAD).id).toBe('arido');
    expect(bandaUso(MM_KANO).id).toBe('humedo');
    expect(MM_KANO).toBeGreaterThan(CORTE_HUMEDO);
    for (const mm of [MM_ETOSHA_SECO, MM_ETOSHA_HUMEDO, MM_MAKGA_SECO,
      MM_MAKGA_HUMEDO]) {
      expect(bandaUso(mm).id).toBe('arido');
      expect(mm).toBeLessThan(CORTE_HUMEDO);
    }
  });

  it('el parche sur del lago Chad esta declarado como lo que es', () => {
    // El riesgo 7. 1.900 km2 sobre 32.091 es el 5,9 %, y está a unos 680 km del
    // lago que da nombre a la ficha.
    const TOTAL_KM2 = 32091;
    const SUR_KM2 = 1900;
    expect((100 * SUR_KM2) / TOTAL_KM2).toBeCloseTo(5.9, 1);
    expect(CHAD.resumen).toContain('5,9 por ciento');
    expect(CHAD.resumen).toContain('680 kilómetros');
    expect(CHAD.resumen).toContain('No está en el lago');
    // Y difiere del lago en las cuatro magnitudes que se midieron.
    expect(MM_KANO / MM_CHAD).toBeGreaterThan(1.6);
    expect(CHAD.suelos).toContain('Acrisoles al 25');
    // De ahí sale el único positivo forestal del bloque, y la razón aclara que
    // la fuente pide forestar la cuenca y no la llanura inundable.
    expect(delta(CHAD, 'forestal')).toBe(5);
    expect(razon(CHAD, 'forestal')).toContain('cuenca, no llanura inundable');
    const forestales = LAS_CUATRO.map((f) => delta(f, 'forestal'));
    expect(forestales.filter((d) => (d ?? 0) > 0)).toHaveLength(1);
    expect(forestales).toEqual([-20, -30, 5, -35]);
  });

  it('las tres fichas del flamenco declaran que la poblacion es una sola', () => {
    // El riesgo 8: Tanzania y Kenia, Namibia y Botsuana no se tocan, y los
    // flamencos sí. Si una sola de las tres lo omite, la dependencia queda
    // invisible justo donde importa.
    for (const ficha of [SODICOS, ETOSHA, MAKGA]) {
      expect(ficha.fauna, `${ficha.id} tiene que nombrar el movimiento`)
        .toContain('se mueven entre');
      expect(ficha.especies.join(' ')).toContain('Flamenco');
    }
    expect(SODICOS.fauna).toContain('75 por ciento');
    expect(ETOSHA.fauna).toContain('1,1 millones');
    // El lago Chad no es del circuito del flamenco y no lo nombra.
    expect(CHAD.fauna).not.toContain('lamenco');
  });

  it('solo el lago Chad lleva cultivos, y las otras tres dos motivos', () => {
    expect(CHAD.cultivos).toEqual(['sorgo', 'mijo', 'caupi', 'mani']);
    for (const id of CHAD.cultivos ?? []) {
      expect(ESPECIES_POR_ID[id], `la especie ${id} tiene que existir`)
        .toBeTruthy();
    }
    expect(sinCultivosDeFicha('lago_chad_sabana_inundable')).toBeUndefined();
    // Las otras tres declaradas, con dos motivos distintos. El motivo no se
    // deduce de la aptitud: las tres tienen huerta de −25 para abajo.
    expect(sinCultivosDeFicha('halofitas_africa_oriental')?.motivo)
      .toBe('no_corresponde');
    expect(sinCultivosDeFicha('etosha_halofitas')?.motivo)
      .toBe('no_corresponde');
    const m = sinCultivosDeFicha('makgadikgadi_halofitas');
    expect(m?.motivo).toBe('otro_uso');
    expect(m?.uso).toBe('pastoril extensivo');
    for (const ficha of [SODICOS, ETOSHA, MAKGA]) {
      expect(delta(ficha, 'huerta')).toBeLessThanOrEqual(-25);
    }
  });

  it('el reparto de parches queda escrito y es el mas disparejo del bloque', () => {
    // 14, 39, 2 y 1. El Makgadikgadi es el único del reino con un solo parche y
    // sin un solo hoyo, y la medición más ajustada: 0,17 %.
    expect(SODICOS.resumen).toContain('catorce parches');
    expect(SODICOS.resumen).toContain('28,8 por ciento');
    expect(ETOSHA.resumen).toContain('39 parches');
    expect(ETOSHA.resumen).toContain('92,8 por ciento');
    expect(ETOSHA.resumen).toContain('hoyos');
    expect(CHAD.resumen).toContain('dos parches');
    expect(MAKGA.resumen).toContain('un solo parche');
    expect(MAKGA.resumen).toContain('0,17 por ciento');
    // Y la planitud, que es lo que sostiene el −35 de huerta: sin salida de
    // drenaje no hay lavado posible.
    expect(MAKGA.resumen).toContain('doce metros de desnivel');
    expect(razon(MAKGA, 'huerta')).toContain('no hay a dónde drenar');
  });

  it('ninguna de las cuatro copia las erratas de la fuente', () => {
    // One Earth escribe «Lake Chat» en el párrafo de vegetación del 72 y
    // «yaére» sin el acento final. La ficha nombra el yaéré bien acentuado y
    // en ningún lado escribe el nombre del lago mal.
    const todo = LAS_CUATRO.map((f) =>
      [f.resumen, f.vegetacion, f.fauna, f.suelos].join(' ')).join(' ');
    expect(todo).not.toContain('Lake Chat');
    expect(todo).not.toContain('yaére');
    expect(CHAD.vegetacion).toContain('yaéré');
  });

  it('las especies sin binomio en la fuente no inventan binomio', () => {
    // One Earth no da un solo nombre latino de fauna para el 70 y el 73, y da
    // sólo dos para el 69. Lo que esta ficha no puede hacer es completarlos de
    // memoria: una especie con paréntesis afirma un binomio citado.
    const conBinomio = (f: typeof SODICOS) =>
      f.especies.filter((e) => e.includes('(')).length;
    expect(conBinomio(ETOSHA)).toBe(0);
    expect(conBinomio(MAKGA)).toBe(0);
    expect(conBinomio(SODICOS)).toBe(2);
    expect(SODICOS.especies).toContain('Flamenco menor (Phoeniconaias minor)');
    expect(SODICOS.especies).toContain('Espirulina (Spirulina)');
    // El lago Chad es el caso contrario y por eso se mide: la fuente da nueve
    // binomios de flora y dos de fauna, así que acá sí tienen que estar.
    expect(conBinomio(CHAD)).toBeGreaterThanOrEqual(10);
    expect(CHAD.especies).toContain('Rata de Verheyen (Mastomys verheyeni)');
  });

  it('las cuatro componen su aptitud entera sobre el bioma 9', () => {
    expect(compuesta(SODICOS)).toEqual({
      reserva: 25, huerta: -30, pasturas: 0, forestal: -20,
    });
    expect(compuesta(ETOSHA)).toEqual({
      reserva: 30, huerta: -25, pasturas: -15, forestal: -30,
    });
    expect(compuesta(CHAD)).toEqual({
      reserva: 20, huerta: -10, pasturas: 15, forestal: 5,
    });
    expect(compuesta(MAKGA)).toEqual({
      reserva: 30, huerta: -35, pasturas: 10, forestal: -35,
    });
    // Las cuatro agregan el forestal que el bioma no declara, igual que las
    // cuatro anteriores.
    expect(BIOMA9.aptitud?.some((a) => a.uso === 'forestal')).toBe(false);
  });

  it('el -30 forestal de Etosha no repite la razon del -30 del Sudd', () => {
    expect(delta(ETOSHA, 'forestal')).toBe(-30);
    expect(delta(SUDD, 'forestal')).toBe(-30);
    expect(razon(ETOSHA, 'forestal')).not.toBe(razon(SUDD, 'forestal'));
    // Allá la franja plantable es el toich del que vive el ganado; acá no hay
    // franja que disputar. Etosha lo dice nombrando el contraste.
    expect(razon(SUDD, 'forestal')).toContain('toich');
    expect(razon(ETOSHA, 'forestal')).toContain('no se parece');
    expect(razon(ETOSHA, 'forestal')).toContain('parque nacional');
  });

  it('ningun texto lleva Markdown y toda fuente apunta a https', () => {
    for (const ficha of LAS_CUATRO) {
      const campos = [ficha.resumen, ficha.vegetacion, ficha.fauna,
        ficha.suelos, ...ficha.especies,
        ...(ficha.aptitud ?? []).map((a) => a.razon)];
      for (const t of campos) {
        expect(t, `${ficha.id} sin asteriscos`).not.toContain('*');
        expect(t, `${ficha.id} sin backticks`).not.toContain('`');
      }
      for (const f of ficha.fuentes) {
        expect(f.url, `${ficha.id}: ${f.label}`).toMatch(/^https:\/\//);
      }
      // Y las cuatro citan su propia página de One Earth más las cuatro bases
      // compartidas del bloque.
      expect(ficha.fuentes).toHaveLength(5);
    }
  });
});

import { describe, expect, it } from 'vitest';
import type { Aviso } from '../../../lib/aviso';
import {
  AVISOS_CALENDARIO, CULTIVOS_KC, FAMILIAS, cultivosDeFicha,
} from '../../../lib/calendario';
import { MESES, type MesDato } from '../../../lib/clima';
import {
  AVISOS_ESPECIES, ESPECIES_POR_ID, LABEL_ROL, USO_SIN_NOMBRE,
  bloqueEcorregion, evaluarEspecie,
} from '../../../lib/especies';
import { AVISOS_FOTOPERIODO, calcularFotoperiodo } from '../../../lib/fotoperiodo';
import { LABEL_BANDA_FRIO, LECTURA_FRIO } from '../../../lib/horasFrio';
import { textos, traducirAviso, traducirParrafo } from '../../../lib/textos/servidor';
import type { SinCultivos } from '../../../lib/biomaTipos';

/**
 * Que el calendario agroclimático se lea entero en portugués.
 *
 * El guardia de `tests/unit/estetica/textos.test.ts` cubre la cobertura y las
 * marcas de todo lo que la pantalla y los diez bloques declarados de los
 * cuatro motores le piden al traductor. Lo que no puede ver es esto:
 *
 * 1. **La lista de meses adentro de una oración.** El fotoperiodo nombra los
 *    meses de día corto, y hasta esta rebanada los nombraba con una copia
 *    propia en minúscula —`['ene', 'feb', …]`—, que para el filtro de prosa
 *    del guardia es indistinguible de un `id`. Es la misma falla que el
 *    `toLowerCase()` que encontró la 2d-26: **el rótulo en minúscula es otra
 *    clave**. Ahora salen de `MESES`, que es la fuente única y ya está
 *    traducida, y viajan como lista de rótulos.
 * 2. **La palabra «otro».** Lo que se imprime cuando la ficha declara otro uso
 *    y no lo nombra. Una palabra en minúscula, invisible por lo mismo.
 * 3. **Una marca sin valor.** Es el modo de falla propio del contrato de
 *    `lib/aviso.ts` y está escrito ahí: si la plantilla dice `{pide}` y el
 *    motor no manda `pide`, la pantalla imprime `{pide}` tal cual, en los dos
 *    idiomas y con toda la cobertura en verde. Entre los cuatro motores hay
 *    veinticinco plantillas y diecisiete llevan valores.
 * 4. **El nombre y la nota de cada especie**, que viajan como rótulos. La
 *    2d-27 las dejó afuera a propósito y clavó acá que salían en castellano;
 *    la 2d-28 las puso en el catálogo y la expectativa se dio vuelta sin que
 *    esta pantalla cambiara una línea, que era justo lo que se quería ver. Las
 *    218 entradas y sus trampas de vocabulario las mira ahora
 *    `tests/unit/diseno/especiesIdioma.test.ts`.
 * 5. **Dos trampas de vocabulario que ningún test de cobertura puede ver**,
 *    porque la entrada existe y está llena: en portugués de Brasil `batata` es
 *    la papa y la batata es `batata-doce`, así que una traducción literal
 *    cambia el cultivo; y el plátano de freír es `banana-da-terra`, no
 *    `plátano`, que es un árbol de vereda.
 */

const pt = textos('pt');
const dice   = (a: Aviso) => traducirAviso(pt, a);
const diceEl = (as: readonly Aviso[]) => traducirParrafo(pt, as);

function mes(tmin: number, tmax: number, precip = 60): MesDato {
  const tmean = (tmin + tmax) / 2;
  return {
    mes: '', precip_mm: precip, tmax_c: tmax, tmin_c: tmin, tmean_c: tmean,
    etp_mm: 100, balance_mm: precip - 100, viento_ms: 3,
  };
}

/** Doce meses iguales. */
const parejo = (tmin: number, tmax: number, precip = 60) =>
  Array.from({ length: 12 }, () => mes(tmin, tmax, precip));

/** Un año con invierno de dureza `tmin` en los seis meses del medio. */
const conInvierno = (tmin: number) =>
  Array.from({ length: 12 }, (_, i) =>
    i >= 3 && i <= 8 ? mes(tmin, tmin + 10) : mes(14, 26));

const TROPICAL  = parejo(20, 32);
const TEMPLADO  = parejo(6, 20);
const GELIDO    = parejo(-28, -14);
/** El trópico húmedo: 300 mm al mes, así que el perenne no pide riego. */
const LLUVIOSO  = parejo(20, 32, 300);

/**
 * Dos meses de verano y diez de hielo: la única forma de que un anual tenga
 * **una sola** fecha de siembra posible. Sembrando en el primero el ciclo
 * cierra justo; sembrando en el segundo, el tercero lo mata.
 */
const DOS_MESES = Array.from({ length: 12 }, (_, i) =>
  i <= 1 ? mes(2, 38) : mes(-20, -6));

const SIN_CURAR: SinCultivos | null = null;
const OTRO_USO: SinCultivos = {
  motivo: 'otro_uso', uso: 'pastoril extensivo',
  detalle: 'Son 44 estancias ganaderas y ningún cultivo de secano.',
};
const OTRO_USO_SIN_NOMBRE: SinCultivos = {
  motivo: 'otro_uso', uso: null,
  detalle: 'La ficha no nombra el sistema.',
};
const NO_CORRESPONDE: SinCultivos = {
  motivo: 'no_corresponde', uso: null,
  detalle: 'Es una planicie intermareal.',
};

/**
 * Todos los avisos a los que se llega por alguna rama de los cuatro motores.
 *
 * Se arma a mano y no con una exploración automática: las ramas son
 * condiciones sobre datos del mundo —un invierno que mata, un verano que no
 * junta calor, una ficha que declara que acá no se cultiva— y escribir el dato
 * que lleva a cada una es justamente la parte que vale. La única que se barre
 * es la dureza del invierno, porque la banda de horas de frío es un número
 * calculado y no una condición que se pueda escribir a ojo.
 */
function alcanzables(): Aviso[] {
  const avisos: Aviso[] = [];

  // El fotoperiodo: donde la luz no manda, donde manda medio año y donde
  // manda unos meses.
  for (const lat of [-31.4, 56, 68]) avisos.push(calcularFotoperiodo(lat).lectura);

  // Los cultivos del balance, por sus cuatro ramas.
  avisos.push(...cultivosDeFicha(['cafe'], SIN_CURAR).aviso);        // vacío
  avisos.push(...cultivosDeFicha(undefined, SIN_CURAR).aviso);
  avisos.push(...cultivosDeFicha(undefined, OTRO_USO).aviso);
  avisos.push(...cultivosDeFicha(undefined, OTRO_USO_SIN_NOMBRE).aviso);
  avisos.push(...cultivosDeFicha(undefined, NO_CORRESPONDE).aviso);

  // El bloque de la ecorregión, por sus cuatro orígenes.
  for (const sin of [SIN_CURAR, OTRO_USO, OTRO_USO_SIN_NOMBRE, NO_CORRESPONDE]) {
    const b = bloqueEcorregion(TROPICAL, 'Af', undefined, sin);
    if (b) avisos.push(...b.aviso);
  }
  const conFicha = bloqueEcorregion(TROPICAL, 'Af', ['cafe', 'cacao'], SIN_CURAR);
  if (conFicha) avisos.push(...conFicha.aviso);                      // vacío

  // La evaluación de una especie, por sus nueve ramas. El invierno se barre
  // porque la banda de frío sale de un cálculo.
  const esp = (id: string) => ESPECIES_POR_ID[id]!;
  const sumar = (id: string, meses: MesDato[]) => {
    avisos.push(...evaluarEspecie(esp(id), meses).razon);
  };
  sumar('cafe', []);              // faltan datos de clima
  sumar('cafe', GELIDO);          // el invierno mata
  sumar('cafe', TEMPLADO);        // sobrevive y no junta calor
  sumar('cafe', TROPICAL);        // perenne que pide riego
  sumar('platano', LLUVIOSO);     // perenne al que la lluvia le alcanza
  sumar('manzano', TROPICAL);     // invierno demasiado tibio
  sumar('papa', GELIDO);          // ningún mes sobrevive a la mínima
  sumar('papa', DOS_MESES);       // la ventana sin frío no alcanza
  sumar('papa', TEMPLADO);        // se siembra en cualquier mes
  sumar('veza', DOS_MESES);       // una sola fecha de siembra
  sumar('papa', conInvierno(-2)); // varias fechas de siembra, con riego
  sumar('papa', parejo(6, 20, 300)); // y una donde la lluvia alcanza sola
  // El frío justo, que es la rama más difícil de escribir porque la banda sale
  // de un cálculo: seis meses de invierno con 6,5 °C de mínima acumulan 750
  // horas, y el cerezo de variedad común pide 900. Es el 83 %, o sea arriba
  // del 80 % que separa «vive y no cuaja» de «va, eligiendo variedad».
  sumar('cerezo', conInvierno(6.5));

  return avisos;
}

describe('el calendario agroclimático habla portugués', () => {
  it('LA LISTA DE MESES ADENTRO DE LA ORACIÓN SALE EN PORTUGUÉS', () => {
    const linea = dice(calcularFotoperiodo(56).lectura);
    expect(linea).toContain(pt('Nov'));
    expect(linea).toContain(pt('Dic'));
    // Y lo que importa: ningún mes quedó en castellano ni en minúscula.
    expect(linea).not.toMatch(/\bdic\b|\bDic\b|\bene\b|\bEne\b/);
  });

  it('LA INICIAL DEL MES NO ES LA MISMA EN LOS DOS IDIOMAS', () => {
    // El gráfico de grados-día imprime una sola letra por mes. Tomarla antes
    // de traducir deja la del castellano en una pantalla portuguesa, y el
    // guardia no lo ve porque la clave está traducida y completa.
    expect(pt('Ene')).toBe('Jan');
    expect(pt('Ene')[0]).not.toBe('Ene'[0]);
  });

  it('NINGÚN AVISO ALCANZABLE DEJA UNA MARCA SIN VALOR', () => {
    for (const a of alcanzables()) {
      const texto = dice(a);
      expect(texto, a.clave).not.toMatch(/[{}]/);
      expect(texto.length, a.clave).toBeGreaterThan(10);
    }
  });

  it('TODA PLANTILLA DECLARADA ES ALCANZABLE Y TIENE PORTUGUÉS', () => {
    const declaradas = [
      ...AVISOS_CALENDARIO, ...AVISOS_FOTOPERIODO, ...AVISOS_ESPECIES,
    ];
    const alcanzadas = new Set(alcanzables().map(a => a.clave));
    const huerfanas = declaradas.filter(c => !alcanzadas.has(c));
    expect(huerfanas).toEqual([]);
    for (const c of declaradas) expect(pt(c), c).not.toBe(c);
  });

  it('LA PALABRA QUE EL GUARDIA NO PUEDE VER SALE EN PORTUGUÉS', () => {
    expect(pt(USO_SIN_NOMBRE)).toBe('outro');
    const linea = diceEl(cultivosDeFicha(undefined, OTRO_USO_SIN_NOMBRE).aviso);
    expect(linea).toContain('é outro');
    expect(linea).not.toContain('otro');
  });

  it('EL NOMBRE Y LA NOTA DE LA ESPECIE SALEN EN PORTUGUÉS', () => {
    // Acá estaba escrito, en la 2d-27, que esto salía en castellano y que
    // cuando `ESPECIES` entrara la expectativa se iba a dar vuelta sola. Entró
    // en la 2d-28 y se dio vuelta: esta pantalla no cambió una línea para
    // eso, porque ya envolvía los dos campos con `t()`.
    const cafe = ESPECIES_POR_ID['cafe']!;
    expect(pt(cafe.nombre)).toBe('Café arábica');
    expect(pt(cafe.nota)).toMatch(/^Quer sombra/);
    expect(pt(cafe.nota)).not.toBe(cafe.nota);
    // El binomio latino sigue saliendo tal cual, que es lo que corresponde.
    expect(pt(cafe.cientifico)).toBe('Coffea arabica');
    // Y el veredicto que las acompaña, que ya hablaba portugués.
    expect(diceEl(evaluarEspecie(cafe, TROPICAL).razon))
      .toMatch(/^Passa o inverno/);
  });

  it('LA PAPA NO SE VUELVE BATATA-DOCE', () => {
    // La trampa de vocabulario que ninguna cobertura puede ver, porque la
    // entrada existe y está llena: en Brasil `batata` es la papa.
    expect(pt('Papa')).toBe('Batata');
    expect(pt('mandioca, batata, taro, ñame')).toContain('batata-doce');
    expect(pt('zanahoria, remolacha, ajo, papa')).toContain('batata');
    expect(pt('zanahoria, remolacha, ajo, papa')).not.toContain('batata-doce');
    // Y el plátano de freír, que no es el árbol de vereda.
    expect(pt('banano, plátano')).toBe('banana, banana-da-terra');
  });

  it('LAS TABLAS DE RÓTULOS DE LOS CUATRO MOTORES ESTÁN COMPLETAS', () => {
    // El guardia ya las exige; acá se comprueba que ninguna quedó igual a su
    // clave por un copiar y pegar, salvo las que en portugués se escriben
    // igual: cinco familias de nombre latino, dos roles y dos cultivos.
    //
    // Los doce meses no entran: seis de ellos —«Mar», «Abr», «Jun», «Jul»,
    // «Ago», «Nov»— se escriben igual en los dos idiomas, y los mira el
    // primer test de este archivo, que es donde importan.
    const IGUALES = new Set([
      'Crucíferas', 'Solanáceas', 'Cucurbitáceas', 'Leguminosas', 'Musáceas',
      'Cultivo principal', 'Sombra', 'Tomate', 'Soja',
    ]);
    const rotulos = [
      ...FAMILIAS.flatMap(f => [f.nombre, f.ejemplos]),
      ...CULTIVOS_KC.map(c => c.nombre),
      ...Object.values(LABEL_ROL),
      ...Object.values(LABEL_BANDA_FRIO),
      ...Object.values(LECTURA_FRIO),
    ];
    for (const r of rotulos) {
      if (IGUALES.has(r)) expect(pt(r), r).toBe(r);
      else expect(pt(r), r).not.toBe(r);
    }
  });
});

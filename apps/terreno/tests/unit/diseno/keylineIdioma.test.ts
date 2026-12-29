import { describe, expect, it } from 'vitest';
import { marcasDe } from '@arteytierra/i18n/catalogo';
import { textoDeAviso, type Aviso } from '@/lib/aviso';
import {
  AVISOS_DECLARADOS as AVISOS_GEOMETRIA,
  bandaDeriva, aptitudKeyline, leerVeredicto,
  type BandaDeriva, type ResumenPatron, type VeredictoPatron,
} from '@/lib/keylineGeometria';
import {
  AVISOS_DECLARADOS as AVISOS_PATRON,
  analizarKeyline, generarPatronCultivo,
} from '@/lib/keyline';
import {
  AVISOS_DECLARADOS as AVISOS_VALIDACION,
  EL_PROMEDIO_ESCONDE_LA_FILA, leerValidacion, validarPatron,
  type OpcionesValidacion, type ValidacionPatron, type VeredictoFila,
} from '@/lib/validacionPatron';
import type { GrillaElevacion } from '@/lib/grillaElevacion';
import { textos, traducirAviso } from '@/lib/textos/servidor';
import { grillaMetrica, puntoMetrico } from '../topografia/_grilla';

/**
 * Que la pestaña de Keyline se lea entera en un idioma, y que los tres
 * motores sigan en castellano.
 *
 * Es la red que el guardia de `tests/unit/estetica/textos.test.ts` no puede
 * tender, por los mismos tres agujeros que en el balance hídrico, en el sol y
 * en la alcantarilla:
 *
 * 1. **Una marca sin valor.** Si la plantilla dice `{techo}` y el motor no
 *    manda `techo`, la pantalla imprime `{techo}` tal cual. El guardia compara
 *    las marcas del castellano con las del portugués, que es otra cosa: las
 *    dos pueden coincidir y faltar el dato igual.
 *
 * 2. **Un aviso que ninguna rama alcanza, o una rama que devuelve un aviso sin
 *    declarar.** La segunda dirección es la que importa acá: una oración
 *    escrita en el medio del cálculo es lo que esta rebanada vino a sacar de
 *    tres motores a la vez.
 *
 * 3. **El castellano que se mueve sin que nadie lo note.** Si alguien le
 *    cambia una coma a una plantilla, la clave vieja queda huérfana en el
 *    catálogo y la nueva sale sin traducir. El guardia atrapa la primera
 *    mitad; acá se fijan dos oraciones carácter por carácter.
 */

const pt = textos('pt');
const enPt = (a: Aviso) => traducirAviso(pt, a);

const DECLARADOS = [...AVISOS_GEOMETRIA, ...AVISOS_PATRON, ...AVISOS_VALIDACION];

/**
 * Las plantillas que el barrido de abajo no puede forzar, con el motivo.
 *
 * **Está vacía, y es la nota buena de esta rebanada:** las treinta y siete
 * oraciones de los tres motores salen de una rama que el test corre de verdad.
 * Costaba seis —los seis veredictos de fila— y ninguno era prosa muerta:
 * sobre la cuña los seis caían en «no medible» porque el modelo satelital no
 * resuelve el desnivel de un surco de 90 m, que es justo lo que este módulo
 * vino a decir. Declarando un modelo fino y un relieve por veredicto, se
 * alcanzan todas.
 *
 * Si alguna vez hay que meter una entrada acá, va con el motivo al lado. La
 * lista existe para que el chequeo de «declarada y nunca devuelta» siga
 * sirviendo de red para una oración **nueva** que nadie alcance, en vez de
 * quedar desactivado.
 */
const FUERA_DEL_BARRIDO = new Set<string>([]);

/** Un resumen de patrón armado a mano, para recorrer los cuatro veredictos. */
function resumen(veredicto: VeredictoPatron, over: Partial<ResumenPatron> = {}): ResumenPatron {
  return {
    veredicto,
    fraccionHaciaLadera: 0.8,
    fraccionEnBanda: 0.7,
    deriva_media_pct: 0.5,
    fraccionExcedida: 0.3,
    largoTotal_m: 400,
    ...over,
  };
}

const VACIO: Record<VeredictoFila, number> = {
  encharca: 0, excede: 0, no_medible: 0, sin_drenaje: 0, a_la_vertiente: 0, drena: 0,
};

/**
 * Una validación armada a mano, para recorrer las ocho oraciones de la
 * lectura sin depender del relieve.
 *
 * `leerValidacion` lee cuatro campos y nada más —el largo de `filas`, las
 * filas fuera, el conteo y la fracción del largo—, así que un objeto parcial
 * alcanza y es más honesto que fabricar cuarenta filas que nadie mira.
 */
function validacion(
  filas: number, filasFuera: number, conteo: Partial<Record<VeredictoFila, number>>,
): ValidacionPatron {
  return {
    filas: new Array(filas),
    conteo: { ...VACIO, ...conteo },
    filasFuera,
    fraccionDelLargoFuera: 0.07,
  } as unknown as ValidacionPatron;
}

/** El valle en cuña del test de geometría, que es el único relieve estable. */
const PASO = 2, Y_EJE = 50;
const cuna = grillaMetrica(51, 81, PASO, (x, y) => 0.04 * x + 0.12 * Math.abs(y - Y_EJE));
const parcela = [
  puntoMetrico(cuna, 40, 14), puntoMetrico(cuna, 130, 14),
  puntoMetrico(cuna, 130, 86), puntoMetrico(cuna, 40, 86),
];

/**
 * Todos los avisos que los tres motores pueden devolver.
 *
 * Las ramas que no dependen del terreno se barren llamando a la función con
 * los valores que las disparan; las que sí dependen salen de correr el patrón
 * completo sobre la cuña, con y sin tope de filas.
 */
function todosLosAvisos(): Aviso[] {
  const out: Aviso[] = [];
  const junta = (...av: Aviso[]) => { for (const a of av) out.push(a); };

  // ── La banda de deriva: vacía, con piso de drenaje y sin él.
  const bandas: BandaDeriva[] = [
    bandaDeriva({ pendienteTerreno_pct: 0.3, grupoHidro: 'D' }),
    bandaDeriva({ pendienteTerreno_pct: 10, grupoHidro: 'C' }),
    bandaDeriva({ pendienteTerreno_pct: 10, grupoHidro: 'B' }),
  ];
  for (const b of bandas) junta(b.nota);

  // ── La aptitud: las seis reservas publicadas.
  for (const p of [
    { pendiente_pct: 5 },
    { pendiente_pct: 12 },
    { pendiente_pct: 1 },
    { pendiente_pct: 37 },
    { pendiente_pct: 5, largoLadera_m: 150 },
    { pendiente_pct: 5, largoLadera_m: 20 },
    { pendiente_pct: 5, lluvia10a24h_mm: 180 },
  ]) junta(...aptitudKeyline(p).motivos);

  // ── El veredicto del conjunto. El contorno son dos: con piso y sin piso.
  const conPiso = bandas[1]!, sinPiso = bandas[2]!;
  junta(
    leerVeredicto(resumen('keyline'), conPiso),
    leerVeredicto(resumen('excede'), conPiso),
    leerVeredicto(resumen('reversa'), conPiso),
    leerVeredicto(resumen('contorno'), conPiso),
    leerVeredicto(resumen('contorno'), sinPiso),
  );

  // ── El keypoint y el patrón dibujado.
  const kl = analizarKeyline(cuna);
  if (kl) junta(kl.nota);
  for (const op of [
    { espaciado_m: 10, anchoImplemento_m: 3, grupoHidro: 'C' as const },
    { espaciado_m: 10, toleranciaDirectriz_m: 40, radioRedondeo_m: 0 },
    { espaciado_m: 6 },
  ]) {
    const p = generarPatronCultivo(cuna, parcela, op);
    if (!p) continue;
    junta(...p.nota);
    if (p.validacion) {
      junta(...p.validacion.advertencias);
      for (const f of p.validacion.filas) junta(f.motivo);
    }
    // El tope de filas no se puede pedir desde el patrón —es una opción de la
    // validación y nada más—, así que esa rama se barre llamando directo.
    for (const banda of bandas) {
      const v = validarPatron({ lineas: p.lineas, banda }, cuna, { maxFilas: 1 });
      if (!v) continue;
      junta(...v.advertencias);
      for (const f of v.filas) junta(f.motivo);
    }
  }

  // ── Los seis veredictos de fila, cada uno sobre el relieve que lo produce.
  //
  // La cuña no los alcanza, y el motivo es del dato y no del test: sus surcos
  // miden unos 90 m y el modelo satelital resuelve 2 m de desnivel, así que
  // las seis filas salen `no_medible` —que es exactamente lo que este módulo
  // vino a decir en vez de imprimir un número que el dato no sostiene—. Para
  // llegar a las otras seis oraciones hay que declararle al motor un modelo
  // fino, que es para lo que existe `resolucion_m`: el relieve medido con dron
  // o con nivel, no el satelital.
  const relieve = (f: (x: number) => number) =>
    grillaMetrica(11, 61, 10, x => f(x));
  // El surco no arranca contra el borde oeste a propósito: el extremo bajo es
  // de donde sale la gota que sigue `trazaDinf`, y si ese extremo está a un
  // paso del borde la gota se va del modelo antes de llegar a ninguna parte y
  // el destino sale «borde» siempre. Con 150 m de margen camina 15 pasos.
  const surco = (g: GrillaElevacion) => [[
    puntoMetrico(g, 150, 50), puntoMetrico(g, 590, 50),
  ]];
  /** Un modelo que resuelve 5 cm, como el de un relevamiento propio. */
  const FINO: OpcionesValidacion = { resolucion_m: 0.05 };

  const rampa = relieve(x => 0.004 * x);        // 0,4 %: adentro de la banda.
  const llana = relieve(x => 0.001 * x);        // 0,1 %: debajo del piso.
  const unaOlla = relieve(x => 0.002 * Math.abs(x - 300));
  const dosOllas = relieve(
    x => 0.002 * Math.min(Math.abs(x - 250), Math.abs(x - 450)),
  );

  const unaFila = (g: GrillaElevacion, b: BandaDeriva, op: OpcionesValidacion = {}) => {
    const v = validarPatron({ lineas: surco(g), banda: b }, g, { ...FINO, ...op });
    if (!v) return;
    junta(...v.advertencias);
    for (const f of v.filas) junta(f.motivo);
  };
  unaFila(rampa, conPiso);                                // drena y entrega afuera
  unaFila(rampa, conPiso, { esEjeDeValle: () => true });   // entrega al eje del valle
  unaFila(rampa, bandas[0]!);                             // pasa el techo
  unaFila(llana, conPiso);                                // corre bajo el piso
  unaFila(unaOlla, conPiso);                              // encharca en un punto
  unaFila(dosOllas, conPiso);                             // encharca en dos

  // ── La lectura de la validación: las ocho, armadas a mano.
  junta(
    ...leerValidacion(validacion(12, 0, {})),
    ...leerValidacion(validacion(12, 0, { no_medible: 3 })),
    ...leerValidacion(validacion(40, 7, {
      encharca: 1, a_la_vertiente: 2, excede: 3, sin_drenaje: 1,
    })),
  );

  // ── Y la que no devuelve ninguna rama: sale por la constante exportada.
  junta({ clave: EL_PROMEDIO_ESCONDE_LA_FILA });

  return out;
}

describe('la pestaña de Keyline en dos idiomas', () => {
  it('NINGUNA MARCA DE UN AVISO DEVUELTO SE QUEDA SIN VALOR', () => {
    const huecos: string[] = [];
    for (const a of todosLosAvisos()) {
      const dados = new Set([
        ...Object.keys(a.datos ?? {}),
        ...Object.keys(a.rotulos ?? {}),
      ]);
      for (const m of marcasDe(a.clave)) {
        if (!dados.has(m)) huecos.push(`{${m}} en «${a.clave.slice(0, 50)}…»`);
      }
    }
    expect(huecos, `marcas sin valor:\n${huecos.join('\n')}`).toEqual([]);
  });

  it('NINGÚN AVISO DEVUELTO SALE CON UNA MARCA SIN INTERPOLAR', () => {
    for (const a of todosLosAvisos()) {
      expect(textoDeAviso(a), a.clave).not.toMatch(/\{[a-zA-Z]+\}/);
      expect(enPt(a), a.clave).not.toMatch(/\{[a-zA-Z]+\}/);
    }
  });

  it('NINGUNA RAMA DEVUELVE UN AVISO SIN DECLARAR', () => {
    // La dirección que importa: una oración escrita en el medio del cálculo
    // no se puede exigir desde el guardia, porque el guardia lee tablas.
    const declarados = new Set(DECLARADOS);
    const sinDeclarar = [...new Set(todosLosAvisos().map(a => a.clave))]
      .filter(c => !declarados.has(c));
    expect(sinDeclarar, `devueltos y sin declarar:\n${sinDeclarar.join('\n')}`)
      .toEqual([]);
  });

  it('NINGUNA PLANTILLA DECLARADA QUEDA SIN ALCANZAR', () => {
    const alcanzables = new Set(todosLosAvisos().map(a => a.clave));
    const huerfanas = DECLARADOS
      .filter(c => !alcanzables.has(c) && !FUERA_DEL_BARRIDO.has(c));
    expect(huerfanas, `declaradas y nunca devueltas:\n${huerfanas.join('\n')}`)
      .toEqual([]);

    // Y la lista de excepciones no se queda con una plantilla que ya no existe.
    const declarados = new Set(DECLARADOS);
    const sobran = [...FUERA_DEL_BARRIDO].filter(c => !declarados.has(c));
    expect(sobran, `en la lista y ya no declaradas:\n${sobran.join('\n')}`)
      .toEqual([]);
  });

  it('LAS TREINTA Y SIETE PLANTILLAS SON LAS QUE DICEN SER', () => {
    expect(AVISOS_GEOMETRIA).toHaveLength(14);
    expect(AVISOS_PATRON).toHaveLength(3);
    expect(AVISOS_VALIDACION).toHaveLength(20);
    expect(new Set(DECLARADOS).size).toBe(37);
  });

  it('TODA PLANTILLA DE LOS TRES MOTORES TIENE PORTUGUÉS', () => {
    const sinPt = DECLARADOS.filter(c => enPt({ clave: c }) === c);
    expect(sinPt, `sin traducir:\n${sinPt.join('\n')}`).toEqual([]);
  });

  it('EL CASTELLANO NO SE MOVIÓ: DOS ORACIONES, CARÁCTER POR CARÁCTER', () => {
    const b = bandaDeriva({ pendienteTerreno_pct: 10, grupoHidro: 'C' });
    // El 0.2 y el 4.00 llevan punto porque salen de `toFixed`, no del
    // formateador con locale. Es la deuda de fase 1 —376 llamadas a
    // `formatearNumero` sin `locale`— y se fija acá tal como se imprime, para
    // que el día que se arregle este test lo diga en vez de dejarlo pasar.
    expect(textoDeAviso(b.nota)).toBe(
      'El surco tiene que correr entre 0.2 % y 4.00 %: el piso es el drenaje que '
      + 'pide un suelo de infiltración lenta, y el techo es la mitad de la '
      + 'pendiente del terreno.',
    );

    const a = aptitudKeyline({ pendiente_pct: 5, largoLadera_m: 20 });
    expect(textoDeAviso(a.motivos[0]!)).toBe(
      'La ladera mide 20 m, debajo de los 30 m (100 pies) del rango de mayor '
      + 'efectividad. No invalida el patrón: lo vuelve poco relevante.',
    );
  });

  it('LOS AVISOS CON NÚMEROS LOS LLEVAN ADENTRO EN LOS DOS IDIOMAS', () => {
    const banda = bandaDeriva({ pendienteTerreno_pct: 10, grupoHidro: 'C' });
    const v = leerVeredicto(resumen('keyline'), banda);
    expect(textoDeAviso(v)).toMatch(/^El 80 %/);
    expect(enPt(v)).toMatch(/^O 80 %/);
    expect(enPt(v)).toContain('eixo do vale');

    const lectura = leerValidacion(validacion(40, 3, { excede: 3 }));
    expect(lectura.map(textoDeAviso).join(' ')).toContain('3 de 40 filas');
    expect(lectura.map(enPt).join(' ')).toContain('3 de 40 fileiras');
  });
});

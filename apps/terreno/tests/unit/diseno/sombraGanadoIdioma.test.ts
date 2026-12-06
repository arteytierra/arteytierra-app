import { describe, expect, it } from 'vitest';
import type { Aviso } from '../../../lib/aviso';
import type { MesDato } from '../../../lib/clima';
import type { Rodeo } from '../../../lib/rodeo';
import {
  AVISOS_DECLARADOS, ORIENTACION_A_CAMPO, ORIENTACION_ENCIERRE,
  arbolesEquivalentes, estructurasPortatiles, mesesQuePidenSombra,
  sombraDelRodeo, sombraEnElPiso, thiDelMes, ubicacionDeLaSombra,
  umbralDelRodeo,
} from '../../../lib/sombraGanado';
import { textos } from '../../../lib/textos';
import { traducirAviso } from '../../../lib/textos';

/**
 * Que la sombra para el ganado se lea entera en portugués.
 *
 * El guardia de `tests/unit/estetica/textos.test.ts` cubre la cobertura y las
 * marcas de todo lo que la pantalla y los tres bloques declarados del motor le
 * piden al traductor. Lo que no puede ver es lo que esta rebanada trajo:
 *
 * 1. **Los dos rótulos de orientación.** «norte-sur» y «este-oeste» son
 *    minúscula, con guión y sin acento: para su filtro de prosa son
 *    indistinguibles de un `id`, así que no pueden entrar en un bloque
 *    declarado —el guardia exige que un bloque declarado tenga prosa— y nadie
 *    los pediría en el catálogo. Sin entrada, el renglón portugués de la
 *    orientación diría «Eixo maior norte-sur».
 * 2. **Una marca sin valor.** Es el modo de falla propio del contrato de
 *    `lib/aviso.ts` y está escrito ahí: si la plantilla dice `{factor}` y el
 *    motor no manda `factor`, la pantalla imprime `{factor}` tal cual, en los
 *    dos idiomas y con toda la cobertura en verde. Este motor tiene
 *    treinta y cuatro plantillas y quince llevan valores, así que la red va
 *    por todas las ramas alcanzables.
 * 3. **El nombre de la categoría de umbral, que ya no se pasa a minúscula.**
 *    Hasta esta rebanada el motor hacía `UMBRAL_NOMBRE[tipo].toLowerCase()`, y
 *    eso es una decisión de idioma tomada adentro del motor: el rótulo en
 *    minúscula es **otra** clave, que el catálogo no tiene, y en alemán el
 *    sustantivo va en mayúscula siempre. Ahora sale como la fuente lo publica.
 * 4. **El nombre de la categoría del rodeo, que todavía sale en castellano.**
 *    Viaja como rótulo, que es lo que corresponde, pero `lib/categorias.ts` no
 *    está traducido: es una rebanada propia, con el panel del rodeo. Se nombra
 *    acá para que el día que entre se vea que esto empieza a hablar portugués
 *    sin tocar nada.
 */

const pt = textos('pt');

/** La única plantilla de este motor sin una palabra para traducir. */
const SIN_PALABRAS_PROPIAS = '{categoria}: {nota}';
const dice = (a: Aviso) => traducirAviso(pt, a);

function lotes(...pares: Array<[string, number]>): Rodeo {
  return {
    lotes: pares.map(([categoriaId, cabezas], i) => ({
      id: `l${i}`, categoriaId, cabezas, litros_animal_dia: null,
    })),
    riego_m3_mes: 0,
    origen: 'manual',
  };
}

function mes(i: number, tmax: number, extra: Partial<MesDato> = {}): MesDato {
  const tmin = tmax - 10;
  return {
    mes: '', precip_mm: 80, tmax_c: tmax, tmin_c: tmin,
    tmean_c: (tmax + tmin) / 2, etp_mm: 100, balance_mm: -20, viento_ms: 3,
    ...extra,
  };
}

const CALOR = { rh_pct: 70, rocio_c: 24 };
const FRIO  = { rh_pct: 70, rocio_c: 2 };

const anioCaluroso = Array.from({ length: 12 }, (_, i) => mes(i, 34, CALOR));
const anioFresco   = Array.from({ length: 12 }, (_, i) => mes(i, 12, FRIO));
const anioMixto    = Array.from({ length: 12 }, (_, i) =>
  mes(i, i < 4 || i > 9 ? 33 : 15, i < 4 || i > 9 ? CALOR : FRIO));

/**
 * Todos los avisos a los que se llega por alguna rama de este motor.
 *
 * Se arma a mano y no con una exploración automática: las ramas son
 * condiciones sobre datos del mundo —un mes sin punto de rocío, un rodeo de
 * ovejas, una latitud donde el sol no sale— y escribir el dato que lleva a
 * cada una es justamente la parte que vale.
 */
function alcanzables(): Aviso[] {
  const avisos: Aviso[] = [];
  const sumar = (as: readonly Aviso[]) => { avisos.push(...as); };

  // La superficie: con fila, sin fila, con nota de mapeo y con ovinos.
  sumar(sombraDelRodeo(lotes(['bovino_vaca_prom', 30])).advertencias);
  sumar(sombraDelRodeo(lotes(['bovino_toro', 2], ['ovino_oveja', 50])).advertencias);
  sumar(sombraDelRodeo(lotes(['equino_adulto', 3], ['caprino', 10])).advertencias);

  // Con qué se hace.
  sumar(estructurasPortatiles([80, 120]).advertencias);
  sumar(arbolesEquivalentes([80, 120], 8)!.advertencias);

  // El índice del mes: el rocío imposible y el mes que no lo trae.
  sumar(thiDelMes(mes(0, 20, { rocio_c: 28, rh_pct: 90 }), 0)!.advertencias);
  sumar(thiDelMes(mes(0, 30, { rh_pct: 60 }), 0)!.advertencias);

  // Los meses: ninguno, todos, algunos, y un año al que le faltan meses.
  sumar(mesesQuePidenSombra(anioFresco)!.advertencias);
  sumar(mesesQuePidenSombra(anioCaluroso)!.advertencias);
  sumar(mesesQuePidenSombra(anioMixto)!.advertencias);
  sumar(mesesQuePidenSombra([
    mes(0, 34, CALOR), mes(1, 34), mes(2, 30, { rh_pct: 60 }),
  ])!.advertencias);

  // El umbral que manda, por sus dos ramas.
  avisos.push(umbralDelRodeo(lotes(['bovino_vaca_prom', 10]))!.porque);
  avisos.push(umbralDelRodeo(lotes(['bovino_novillo_engorde', 10]))!.porque);

  // Dónde cae: una latitud normal y una donde el sol no pasa el horizonte.
  sumar(sombraEnElPiso(-31.4, 0, 3)!.notas);
  sumar(sombraEnElPiso(80, 11, 3)!.notas);

  // Dónde va.
  const u = ubicacionDeLaSombra();
  sumar(u.reglas);
  sumar(u.advertencias);

  return avisos;
}

describe('la sombra para el ganado habla portugués', () => {
  it('LOS DOS RÓTULOS DE ORIENTACIÓN SALEN EN PORTUGUÉS', () => {
    expect(pt(ORIENTACION_A_CAMPO)).toBe('norte-sul');
    expect(pt(ORIENTACION_ENCIERRE)).toBe('leste-oeste');
    // Y lo que importa: el renglón que los lleva adentro.
    const eje = sombraEnElPiso(-31.4, 0, 3)!.notas.map(dice)
      .find(n => n.startsWith('Eixo'));
    expect(eje).toBe(
      'Eixo maior norte-sul a pasto, para que a faixa sombreada varra e o solo'
      + ' de baixo seque; leste-oeste só se os animais ficarem confinados'
      + ' embaixo.',
    );
  });

  it('NINGÚN AVISO ALCANZABLE DEJA UNA MARCA SIN VALOR', () => {
    for (const a of alcanzables()) {
      const texto = dice(a);
      expect(texto, a.clave).not.toMatch(/[{}]/);
      expect(texto.length, a.clave).toBeGreaterThan(10);
    }
  });

  it('TODO AVISO ALCANZABLE ESTÁ DECLARADO, Y TIENE PORTUGUÉS', () => {
    const declaradas = new Set(AVISOS_DECLARADOS);
    for (const a of alcanzables()) {
      expect(declaradas.has(a.clave), a.clave).toBe(true);
      // Una plantilla que el catálogo no tiene vuelve en castellano, y con
      // los números bien puestos: por eso la cobertura se pide acá también.
      // La única excepción es la plantilla que no tiene ninguna palabra
      // propia —el rótulo de la categoría y su nota, dos pedazos que se
      // traducen cada uno por su lado—: esa sale igual en los dos idiomas.
      if (a.clave === SIN_PALABRAS_PROPIAS) {
        expect(pt(a.clave)).toBe(a.clave);
      } else {
        expect(pt(a.clave), a.clave).not.toBe(a.clave);
      }
    }
  });

  it('LAS DOS PLANTILLAS QUE HOY NO SE ALCANZAN SON LAS DEFENSIVAS', () => {
    // No es un olvido de la red de arriba y vale escribir por qué: las dos
    // avisan de que una de las otras dos tablas no tiene la fila que AEN-99
    // sí tiene, y eso hoy no puede pasar, porque las cuatro filas de AEN-99
    // —ternero, novillo, vaca de carne y vaca de tambo— están también en la
    // de Virginia y en la de Arizona. Quedan para el día que alguien agregue
    // una fila a la tabla de diseño, que es cuando el aviso haría falta.
    const alcanzadas = new Set(alcanzables().map(a => a.clave));
    const huerfanas = AVISOS_DECLARADOS.filter(c => !alcanzadas.has(c));
    expect(huerfanas).toEqual([
      'La norma de la NRCS no tiene fila para «{categoria}»; en su columna se usó el techo de AEN-99.',
      'La tabla de Arizona no tiene fila para «{categoria}»; en su columna se usó el piso de AEN-99.',
    ]);
    // Y están traducidas igual, porque el día que se alcancen no se va a
    // volver a pasar por acá.
    for (const c of huerfanas) expect(pt(c)).not.toBe(c);
  });

  it('EL NOMBRE DE LA CATEGORÍA DE UMBRAL NO PIERDE LA MAYÚSCULA', () => {
    const linea = mesesQuePidenSombra(anioFresco)!.advertencias.map(dice)
      .find(a => a.startsWith('Nenhum mês'));
    expect(linea).toBe(
      'Nenhum mês passa do limiar de 75 para Bovino de corte. Isso não significa'
      + ' que a sombra não sirva: o índice é uma média de dias médios, e um dia'
      + ' de onda de calor passa do limiar de todo jeito. A sombra ainda tira o'
      + ' gado do córrego e distribui o pastejo, o que já é razão suficiente.',
    );
  });

  it('EL NOMBRE DE LA CATEGORÍA DEL RODEO VIAJA COMO RÓTULO', () => {
    const toro = sombraDelRodeo(lotes(['bovino_toro', 2])).advertencias
      .map(dice).find(a => a.includes('700 kg'));
    // La nota del mapeo sale en portugués. El nombre de la categoría todavía
    // no, y es la rebanada de `lib/categorias.ts`: cuando entre, esta misma
    // oración empieza a decir «Touro» sin que acá cambie nada.
    expect(toro).toBe(
      'Toro: A tabela termina na vaca adulta e o touro pesa 700 kg. A AEN-99'
      + ' avisa que o animal mais pesado é MAIS sensível ao calor por causa da'
      + ' gordura de cobertura, então este número é um piso e não a exigência.',
    );
    expect(pt('Toro')).toBe('Toro');
  });
});

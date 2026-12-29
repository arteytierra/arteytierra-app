import { describe, expect, it } from 'vitest';
import { marcasDe } from '@arteytierra/i18n/catalogo';
import { textoDeAviso, type Aviso } from '../../../lib/aviso';
import {
  AVISOS, CLASES_WC, forrajePorCobertura, interpretarCobertura,
  notaDeEscorrentia, type ItemCobertura,
} from '../../../lib/cobertura';
import { textos, traducirAviso } from '../../../lib/textos/servidor';
import { pt as CATALOGO } from '../../../lib/textos/pt';

/**
 * Que la cobertura del suelo se lea entera en portugués.
 *
 * El guardia de `tests/unit/estetica/textos.test.ts` cubre la cobertura y las
 * marcas de todo lo que la pantalla y los dos bloques declarados del motor le
 * piden al traductor. Lo que no puede ver es lo que esta rebanada trajo:
 *
 * 1. **Una marca sin valor.** Es el modo de falla propio del contrato de
 *    `lib/aviso.ts` y está escrito ahí: si la plantilla dice `{pct}` y el
 *    motor no manda `pct`, la pantalla imprime `{pct}` tal cual, en los dos
 *    idiomas y con toda la cobertura en verde. Este motor tiene doce
 *    plantillas y nueve llevan valores, así que la red va por todas las ramas
 *    alcanzables.
 * 2. **Que los avisos declarados y los alcanzables sean el mismo conjunto.**
 *    Una plantilla que ninguna rama devuelve es prosa traducida que se paga y
 *    no se usa.
 * 3. **Que el nombre de la clase viaje como rótulo y no como dato.** Es la
 *    diferencia que el contrato hace con dos campos en vez de uno, y es
 *    invisible para el guardia: si alguien mueve `clase` de `rotulos` a
 *    `datos`, la cobertura sigue en verde y la pantalla portuguesa imprime
 *    «Cobertura dominante: Bosque / arbolado».
 * 4. **Que una lista de clases se traduzca una por una.** La única clase sin
 *    medición que hoy se alcanza es el cultivo, que en portugués se escribe
 *    igual, así que el caso real no prueba nada: la red usa un aviso armado a
 *    mano con dos clases cuyo nombre sí cambia.
 * 5. **Que el castellano no se haya movido.** Las oraciones eran literales de
 *    plantilla con los números adentro y ahora son plantillas del catálogo;
 *    tienen que imprimir exactamente lo mismo que antes. La única que **sí**
 *    cambió de redacción es la de las clases sin medición, y el porqué está
 *    al lado de su caso.
 *
 * Lo que este archivo **no** mira, porque no cambió: que las once clases
 * lleguen al traductor desde la pantalla. El guardia ya exige que los once
 * nombres estén en el catálogo, y acá se los nombra uno por uno para que
 * agregar una clase doce no pueda entrar sin su portugués.
 */

const trad = textos('pt');
const dice = (a: Aviso) => traducirAviso(trad, a);

/** Un predio de prueba: pares de clase de WorldCover y porcentaje. */
function predio(...partes: Array<[number, number]>): ItemCobertura[] {
  return partes.map(([valor, pct]) => ({
    clase: CLASES_WC[valor] ?? { valor, nombre: `Clase ${valor}`, color: '#999', grupo: 'suelo' as const },
    pct,
  }));
}

/**
 * Las seis composiciones con las que se llega a todas las ramas.
 *
 * Una por aviso que falta: el pastizal solo deja la lectura en «mayormente
 * natural» y la nota de escorrentía en mixta, el monte prende la rama
 * arbolada, el suelo desnudo la impermeable, lo construido la del límite mal
 * dibujado, el cultivo la clase sin medición y el pastizal de 10 % la
 * advertencia de que la banda dice poco del resto.
 */
const CASOS: ItemCobertura[][] = [
  predio([30, 100]),
  predio([10, 60], [30, 40]),
  predio([60, 40], [30, 60]),
  predio([50, 20], [30, 80]),
  predio([40, 30], [30, 70]),
  predio([30, 10], [80, 90]),
];

function avisosAlcanzables(): Aviso[] {
  const out: Aviso[] = [];
  for (const items of CASOS) {
    out.push(notaDeEscorrentia(items));
    out.push(...interpretarCobertura(items));
    out.push(...(forrajePorCobertura(items)?.advertencias ?? []));
  }
  return out;
}

describe('la cobertura del suelo habla portugués', () => {
  it('TODO AVISO ALCANZABLE TIENE VALOR PARA CADA MARCA', () => {
    const huecos: string[] = [];
    for (const a of avisosAlcanzables()) {
      const tiene = new Set([
        ...Object.keys(a.datos ?? {}),
        ...Object.keys(a.rotulos ?? {}),
      ]);
      for (const marca of marcasDe(a.clave)) {
        if (!tiene.has(marca)) huecos.push(`{${marca}} en: ${a.clave}`);
      }
    }
    expect(huecos, `marcas sin valor:\n${huecos.join('\n')}`).toEqual([]);
  });

  it('LOS AVISOS DECLARADOS Y LOS ALCANZABLES SON EL MISMO CONJUNTO', () => {
    const declarados  = new Set<string>(Object.values(AVISOS));
    const alcanzables = new Set(avisosAlcanzables().map(a => a.clave));
    expect([...declarados].filter(c => !alcanzables.has(c))).toEqual([]);
    expect([...alcanzables].filter(c => !declarados.has(c))).toEqual([]);
  });

  it('LAS ONCE CLASES DE WORLDCOVER ESTÁN EN EL CATÁLOGO', () => {
    const clases = Object.values(CLASES_WC);
    expect(clases).toHaveLength(11);
    for (const clase of clases) {
      expect(clase.nombre in CATALOGO, clase.nombre).toBe(true);
    }
  });

  it('EL NOMBRE DE LA CLASE VIAJA COMO RÓTULO Y NO COMO DATO', () => {
    const primera = interpretarCobertura(predio([10, 100]))[0]!;
    expect(primera.rotulos?.['clase']).toBe('Bosque / arbolado');
    expect(primera.datos?.['clase']).toBeUndefined();
    expect(dice(primera)).toBe('Cobertura dominante: Mata / arvoredo (100 %).');
  });

  it('UNA LISTA DE CLASES SE TRADUCE UNA POR UNA', () => {
    // El caso real —el cultivo— no sirve de red: en portugués se escribe
    // igual. Con dos clases cuyo nombre sí cambia se ve que el contrato
    // traduce cada rótulo y une él, que es por lo que la lista no viaja
    // pegada desde el motor.
    const armado: Aviso = {
      clave:   AVISOS.SIN_MEDICION,
      datos:   { pct: 40 },
      rotulos: { clases: ['Bosque / arbolado', 'Pastizal'] },
    };
    expect(dice(armado)).toBe(
      '40 % da propriedade tem classes sem nenhuma medição de campo '
      + '(Mata / arvoredo, Campo): fica fora da faixa.',
    );
  });

  it('EL CASTELLANO NO SE MOVIÓ AL VOLVERSE PLANTILLA', () => {
    const monte = predio([10, 60], [30, 40]);
    expect(interpretarCobertura(monte).map(textoDeAviso)).toEqual([
      'Cobertura dominante: Bosque / arbolado (60 %).',
      '60 % de bosque/arbolado — valor para biodiversidad, sombra y captura de carbono.',
    ]);
    expect(textoDeAviso(notaDeEscorrentia(monte)))
      .toBe('Buena cobertura arbórea: menor escorrentía y más infiltración (CN bajo).');

    const pelado = predio([60, 40], [30, 60]);
    expect(interpretarCobertura(pelado).map(textoDeAviso)).toEqual([
      'Cobertura dominante: Suelo desnudo / ralo (40 %).',
      '40 % de suelo desnudo/ralo: prioridad de restauración con cobertura vegetal.',
    ]);
    expect(textoDeAviso(notaDeEscorrentia(pelado)))
      .toBe('Alta proporción de suelo desnudo/impermeable: esperá más escorrentía (CN alto).');

    const natural = predio([30, 100]);
    expect(interpretarCobertura(natural).map(textoDeAviso)).toEqual([
      'Cobertura dominante: Pastizal (100 %).',
      'Predio mayormente natural. Usá el % de pastizal/arbusto para calibrar la carga de pastoreo.',
    ]);
    expect(textoDeAviso(notaDeEscorrentia(natural)))
      .toBe('Cobertura mixta: escorrentía moderada.');

    const urbano = predio([50, 20], [30, 80]);
    expect(interpretarCobertura(urbano).map(textoDeAviso)).toContain(
      '20 % construido/urbano dentro del polígono — revisá que el límite del predio sea correcto.',
    );
    const sembrado = predio([40, 30], [30, 70]);
    expect(interpretarCobertura(sembrado).map(textoDeAviso)).toContain(
      '30 % de cultivo: base para planificar rotaciones y riego por sector.',
    );

    const chico = forrajePorCobertura(predio([30, 10], [80, 90]))!;
    expect(chico.advertencias.map(textoDeAviso)).toContain(
      'La banda se calculó sobre el 10 % del predio, así que dice poco del resto.',
    );
    const ancho = forrajePorCobertura(predio([30, 100]))!;
    expect(ancho.advertencias.map(textoDeAviso)).toContain(
      'La clase de cobertura sola no define el forraje: entre los sitios medidos '
      + 'de estas clases hay un factor 30. Lo que estrecha la banda es la lluvia, '
      + 'y el dosel cuando hay monte.',
    );
  });

  it('LA ORACIÓN DE LAS CLASES SIN MEDICIÓN CAMBIÓ DE REDACCIÓN, Y SE SABE POR QUÉ', () => {
    // Antes decía «40 % del predio es cultivo y no hay ninguna medición de
    // campo para esas clases: queda afuera de la banda», con los nombres de
    // clase en minúscula y unidos con «y». Las dos cosas quedaban del lado
    // del motor y las dos son decisiones de idioma: bajarle la mayúscula a un
    // rótulo traducido es otra clave (2d-26) y la «y» no es la conjunción de
    // todos los idiomas. El contrato ya sabe traducir una lista y unirla, así
    // que la oración se dice con la lista entre paréntesis.
    const f = forrajePorCobertura(predio([30, 60], [40, 40]))!;
    expect(f.advertencias.map(textoDeAviso)).toContain(
      '40 % del predio tiene clases sin ninguna medición de campo (Cultivo): '
      + 'queda afuera de la banda.',
    );
  });
});

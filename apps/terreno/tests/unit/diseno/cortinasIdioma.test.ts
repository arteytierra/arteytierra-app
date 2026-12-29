import { describe, expect, it } from 'vitest';
import { MESES } from '../../../lib/clima';
import {
  ESTRATOS_CORTINA, FACTOR_PROTECCION, LARGO_MINIMO_H,
} from '../../../lib/cortinas';
import { textos } from '../../../lib/textos/servidor';
import { RUMBOS, azimutDeRumbo } from '../../../lib/viento';

/**
 * Que la cortina rompevientos se lea entera en portugués, y que la rosa de
 * los vientos **no** se traduzca.
 *
 * El guardia de `tests/unit/estetica/textos.test.ts` cubre la cobertura y las
 * marcas de todo lo que la pantalla le pide al traductor. Lo que no puede ver
 * es lo que esta rebanada trajo, que son cuatro cosas:
 *
 * 1. **Tres rótulos en minúscula y sin acento.** «m de cortina», «m
 *    protegidos» y «ha resguardadas» son, para su filtro de prosa,
 *    indistinguibles de un `id`: si mañana alguien los escribe sin `t()`, la
 *    red de las oraciones sueltas no dice nada. Se nombran acá.
 * 2. **La altura de cada estrato, que sale igual en los dos idiomas.**
 *    «12–20 m» no tiene ninguna palabra que cambiar, y el test de «una
 *    oración igual a su clave» no la mira porque no llega a tres palabras.
 * 3. **La sigla del rumbo, que es dato y no pantalla.** Es el riesgo más caro
 *    de los cuatro y el único que rompe el cálculo: `azimutDeRumbo` vuelve a
 *    leer «NNO» para orientar la cortina, así que una entrada «'O': 'W'» en
 *    el catálogo dejaría el `<select>` ofreciendo rumbos que el motor no
 *    reconoce, y la cortina no se dibujaría. Nada más lo vigila. La decisión
 *    y su motivo están en `NOMBRE_ORIENTACION`, en `lib/alero.ts`: lo que se
 *    traduce de la rosa es el nombre largo.
 * 4. **Los meses que viajan adentro de una marca.** `viento.meses` son los
 *    abreviados de `MESES` de `lib/clima.ts` y el panel los pasa por `t()`
 *    uno por uno; sin eso el renglón portugués decía «média do trimestre
 *    mais frio (Dic, Ene, Feb)» con todos los tests en verde.
 *
 * Es la misma regla que dejaron los doce meses del balance y los tres objetos
 * del DEM: cuando el guardia no puede ver un rótulo, hay que nombrarlo en un
 * test.
 */

const pt = textos('pt');

describe('la cortina rompevientos habla portugués', () => {
  it('LAS TRES UNIDADES DEL RESULTADO SALEN EN PORTUGUÉS', () => {
    // «m protegidos» se escribe igual en los dos idiomas y está declarado acá
    // para que se vea que no es un olvido.
    for (const [es, enPt] of [
      ['m de cortina',    'm de quebra-vento'],
      ['m protegidos',    'm protegidos'],
      ['ha resguardadas', 'ha abrigadas'],
    ] as const) {
      expect(pt(es), es).toBe(enPt);
    }
  });

  it('LOS TRES ESTRATOS SALEN EN PORTUGUÉS Y SU ALTURA NO CAMBIA', () => {
    expect(ESTRATOS_CORTINA).toHaveLength(3);
    for (const e of ESTRATOS_CORTINA) {
      // La función de cada estrato es una oración entera: tiene que cambiar.
      expect(pt(e.funcion), e.funcion).not.toBe(e.funcion);
      // El rango de alturas no tiene ninguna palabra que cambiar.
      expect(pt(e.altura), e.altura).toBe(e.altura);
    }
    expect(pt(ESTRATOS_CORTINA[0]!.estrato)).toBe('Emergente (alto)');
    expect(pt(ESTRATOS_CORTINA[1]!.estrato)).toBe('Dossel médio');
    expect(pt(ESTRATOS_CORTINA[2]!.estrato)).toBe('Arbustivo / borda');
    expect(pt(ESTRATOS_CORTINA[1]!.funcion)).toContain('turbilhões');
  });

  it('LA SIGLA DEL RUMBO ES DATO Y NO SE TRADUCE', () => {
    for (const r of RUMBOS) {
      expect(pt(r), r).toBe(r);
      // Y lo que importa de que no se traduzca: el motor la sigue leyendo.
      expect(azimutDeRumbo(pt(r)), r).toBe(azimutDeRumbo(r));
    }
  });

  it('LOS MESES QUE VIAJAN ADENTRO DE LA MARCA SALEN EN PORTUGUÉS', () => {
    expect(MESES.map(m => pt(m)).join(' '))
      .toBe('Jan Fev Mar Abr Mai Jun Jul Ago Set Out Nov Dez');
  });

  it('EL RENGLÓN DE LA PROTECCIÓN SALE CON SUS NÚMEROS ADENTRO', () => {
    const linea = pt(
      'Protección estimada a sotavento: *{alcance} m* (≈{factor}× la altura). Y para que el aire no dé la vuelta por las puntas, la cortina tendría que medir al menos *{largo} m* de largo.',
      {
        alcance: 10 * FACTOR_PROTECCION,
        factor:  FACTOR_PROTECCION,
        largo:   10 * LARGO_MINIMO_H,
      },
    );
    expect(linea).toContain('a sotavento: *150 m* (≈15× a altura)');
    expect(linea).toContain('ao menos *100 m* de comprimento');
    expect(linea).not.toMatch(/[{}]/);
  });

  it('EL RENGLÓN DEL VIENTO MEDIDO NO DEJA NINGUNA MARCA A LA VISTA', () => {
    // El trimestre frío de Córdoba, que es el caso con el que se arregló el
    // default por hemisferio: 315,6° es NO. El azimut sale con el punto
    // decimal y no con la coma porque viaja como valor de una marca y no pasa
    // por `formatearNumero`, que es el pendiente de la fase 1.
    const linea = pt(
      'Medido: el viento entra del *{rumbo}* ({az}°), promedio del trimestre más frío ({meses}).',
      {
        rumbo: 'NO',
        az:    315.6,
        meses: ['Jun', 'Jul', 'Ago'].map(m => pt(m)).join(', '),
      },
    );
    expect(linea).toBe(
      'Medido: o vento entra do *NO* (315.6°), média do trimestre mais frio (Jun, Jul, Ago).',
    );
  });
});

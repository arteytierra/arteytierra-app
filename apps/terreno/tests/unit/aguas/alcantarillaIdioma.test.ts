import { describe, expect, it } from 'vitest';
import { marcasDe } from '@arteytierra/i18n/catalogo';
import { textoDeAviso, type Aviso } from '@/lib/aviso';
import {
  AVISOS_DECLARADOS, BOCAS, diametroAlcantarilla,
} from '@/lib/alcantarilla';
import { textos, traducirAviso } from '@/lib/textos/servidor';

/**
 * Que la alcantarilla se lea entera en un idioma, y que el motor siga en
 * castellano.
 *
 * Es la red que el guardia de `tests/unit/estetica/textos.test.ts` no puede
 * tender, por los mismos tres agujeros que en el balance hídrico y en el sol:
 *
 * 1. **Una marca sin valor.** Si la plantilla dice `{veces}` y el motor no
 *    manda `veces`, la pantalla imprime `{veces}` tal cual. El guardia compara
 *    las marcas del castellano con las del portugués, que es otra cosa: las
 *    dos pueden coincidir y faltar el dato igual.
 *
 * 2. **Un aviso que ninguna rama alcanza.** Una plantilla declarada y nunca
 *    devuelta es prosa traducida que se paga y no se usa; y una devuelta sin
 *    declarar es una oración escrita en el medio del cálculo, que es lo que
 *    esta rebanada vino a sacar.
 *
 * 3. **El castellano que se mueve sin que nadie lo note.** Si alguien le
 *    cambia una coma a una plantilla, la clave vieja queda huérfana en el
 *    catálogo y la nueva sale sin traducir. El guardia atrapa la primera
 *    mitad; acá se fija una oración carácter por carácter.
 */

const pt = textos('pt');
const enPt = (a: Aviso) => traducirAviso(pt, a);

/** El ejemplo resuelto de HDS-5, el mismo del test del motor. */
const CASO = {
  caudal_m3s: 5.663, largo_m: 60.96, pendiente_m_m: 0.01,
  carga_admisible_m: 2.438, boca_id: 'hormigon_campana',
  nivel_aguas_abajo_m: 1.067,
};

/**
 * Todos los avisos que el motor puede devolver.
 *
 * Se barre a propósito y no se llama una vez: tres de los ocho avisos cuelgan
 * de la opción elegida —manda la boca, manda el caño, embalsa de más— y uno
 * de la zona de transición de las ecuaciones, que depende del diámetro. Con
 * una sola corrida la mitad de la tabla queda sin tocar.
 */
function todosLosAvisos(): Aviso[] {
  const out: Aviso[] = [];
  const junta = (av: Aviso[]) => { for (const a of av) out.push(a); };

  const casos = [
    CASO,
    { ...CASO, caudal_m3s: 0 },
    { ...CASO, pendiente_m_m: 0 },
    { ...CASO, caudal_m3s: 60, carga_admisible_m: 1 },
    { ...CASO, carga_admisible_m: 10 },
    { ...CASO, caudal_m3s: 0.05, carga_admisible_m: 10, largo_m: 200 },
    { ...CASO, caudal_m3s: 0.3, largo_m: 300, pendiente_m_m: 0.001, carga_admisible_m: 10 },
  ];

  for (const boca of BOCAS) {
    for (const c of casos) {
      const r = diametroAlcantarilla({ ...c, boca_id: boca.id });
      junta(r.avisos);
      for (const o of r.opciones) junta(o.avisos);
    }
  }
  return out;
}

describe('la alcantarilla en dos idiomas', () => {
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

  it('LOS AVISOS DECLARADOS Y LOS ALCANZABLES SON LOS MISMOS', () => {
    const alcanzables = new Set(todosLosAvisos().map(a => a.clave));
    const declarados = new Set(AVISOS_DECLARADOS);

    const nuncaDevueltos = [...declarados].filter(c => !alcanzables.has(c));
    expect(nuncaDevueltos, `declarados y nunca devueltos:\n${nuncaDevueltos.join('\n')}`)
      .toEqual([]);

    const sinDeclarar = [...alcanzables].filter(c => !declarados.has(c));
    expect(sinDeclarar, `devueltos y sin declarar:\n${sinDeclarar.join('\n')}`)
      .toEqual([]);

    expect(declarados.size).toBe(8);
  });

  it('TODO AVISO DEL MOTOR TIENE PORTUGUÉS', () => {
    const sinPt = AVISOS_DECLARADOS.filter(c => enPt({ clave: c }) === c);
    expect(sinPt, `sin traducir:\n${sinPt.join('\n')}`).toEqual([]);
  });

  it('LAS OCHO BOCAS TIENEN NOMBRE Y NOTA EN PORTUGUÉS', () => {
    // El `id` y los coeficientes no se traducen —cambiarían un diámetro—,
    // pero el nombre y la nota de obra son lo que se lee en el desplegable.
    const sinPt: string[] = [];
    for (const b of BOCAS) {
      if (pt(b.nombre) === b.nombre) sinPt.push(b.nombre);
      if (pt(b.nota) === b.nota) sinPt.push(b.nota.slice(0, 50));
    }
    expect(sinPt, `sin traducir:\n${sinPt.join('\n')}`).toEqual([]);
    expect(BOCAS.length).toBe(8);
  });

  it('EL CASTELLANO NO SE MOVIÓ: DOS ORACIONES, CARÁCTER POR CARÁCTER', () => {
    const r = diametroAlcantarilla(CASO);
    expect(r.avisos.map(textoDeAviso)).toContain(
      'Manda la boca, no el caño: mejorar la entrada —una campana en vez de un '
      + 'canto a escuadra— rinde más que agrandar el diámetro.',
    );

    const sinCaudal = diametroAlcantarilla({ ...CASO, caudal_m3s: 0 });
    expect(sinCaudal.avisos.map(textoDeAviso)).toContain(
      'Sin caudal de diseño no hay diámetro que calcular.',
    );
  });

  it('EL AVISO CON NÚMEROS LOS LLEVA ADENTRO EN LOS DOS IDIOMAS', () => {
    const r = diametroAlcantarilla({ ...CASO, carga_admisible_m: 10 });
    const apretado = r.opciones.find(o => o.hw_sobre_d > 1.5);
    expect(apretado, 'ninguna opción embalsa más de 1,5 diámetros').toBeDefined();

    const aviso = apretado!.avisos.find(a => a.clave.startsWith('Embalsa'))!;
    expect(textoDeAviso(aviso)).toMatch(/^Embalsa \d/);
    expect(enPt(aviso)).toMatch(/^Represa \d/);
    expect(enPt(aviso)).toContain('órgãos rodoviários');
  });
});

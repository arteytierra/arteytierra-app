import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { Aviso } from '../../../lib/aviso';
import {
  ASPECTOS, AVISOS_DECLARADOS, aspectosAConsiderar,
  type EntradaAspectos,
} from '../../../lib/aspectosInforme';
import { CLASES_ARIDEZ, CLASE_ARIDEZ_EN_ORACION } from '../../../lib/clima';
import { INTENSIDAD_SOLA, ROTULO_INTENSIDAD } from '../../../lib/sueloPorQue';
import type { SueloExpansivo } from '../../../lib/sueloExpansivo';
import { textos, traducirAviso } from '../../../lib/textos/servidor';
import { pt as CATALOGO } from '../../../lib/textos/pt';

/**
 * Que el resumen ejecutivo del informe se lea entero en portugués.
 *
 * El guardia de `tests/unit/estetica/textos.test.ts` cubre las oraciones que
 * están escritas en el JSX de `InformeView.tsx` y en los bloques declarados.
 * Lo que no puede ver es lo que trajo esta rebanada:
 *
 * 1. **Una marca sin valor.** Es el modo de falla propio del contrato de
 *    `lib/aviso.ts`: si la plantilla dice `{min}` y el motor no manda `min`,
 *    la pantalla imprime `{min}` tal cual, en los dos idiomas y con toda la
 *    cobertura en verde. Acá hay diecisiete plantillas y nueve llevan valores.
 * 2. **Los avisos declarados y los alcanzables.** Una plantilla que ninguna
 *    rama devuelve es una que nadie va a traducir, y una rama que devuelve una
 *    clave que no está en `ASPECTOS` se escapa de la red.
 * 3. **Las dos formas de nombrar la meteorización.** `INTENSIDAD_SOLA` nació
 *    en esta rebanada porque el informe hacía
 *    `ROTULO_INTENSIDAD[x].replace('Meteorización ', '')`, y recortarle una
 *    palabra a un rótulo ya traducido es la misma falla que bajarle la
 *    mayúscula: en portugués no hay qué recortar. Son dos tablas sobre lo
 *    mismo, así que acá se atan.
 * 4. **Las dos formas de nombrar la aridez**, por la misma razón y desde el
 *    12/12/2026: la oración volvió a decir «Clima semiárido: …» y la
 *    minúscula salió de `toLowerCase()` a una tabla escrita.
 */

const pt = textos('pt');
const dice = (a: Aviso) => traducirAviso(pt, a);

const expansivo = (nivel: 'medido' | 'posible'): SueloExpansivo => ({
  nivel,
  criterio: nivel === 'medido' ? 'vertisol_ssurgo' : 'actividad_arcilla',
  arcilla_pct: 44.1, cec: 40.2, actividad: 91,
  lep_pct: nivel === 'medido' ? 9.3 : null,
  taxorder: nivel === 'medido' ? 'Vertisols' : null,
  cautela: [{ clave: '(cautela)' }], detalle: [{ clave: '(detalle)' }], efecto_hidrologico: [{ clave: '(efecto)' }],
});

function predio(
  exp: SueloExpansivo | null,
  pendiente_pct: number,
  grupo: 'B' | 'C' | 'D',
  agua_mm: number,
): EntradaAspectos {
  return {
    clima: {
      aridez: { valor: 0.35, clase: 'Semiárido' },
      heladas: { meses_riesgo: ['Junio', 'Julio'], meses_seguras: [], periodo_libre: { clave: '' } },
    },
    topo: { pendiente_pct },
    suelo: {
      agua_util: {
        total_mm_100: agua_mm, total_mm_200: agua_mm * 2, por_capa: [],
        clase: 'Alta', color: 'verde', descripcion: '',
      },
      grupo_hidro: {
        grupo, ksat_min: 1.4, capa_limitante: '30–100 cm',
        cn_pastura: 84, infiltracion: 'muy baja', descripcion: '',
      },
      expansivo: exp,
    },
    extremos: { sequia: { racha_max_dias: 48, racha_anual_p50: 20, racha_anual_p90: 40 } },
    cobertura: { suelo_pct: 41 } as EntradaAspectos['cobertura'],
  };
}

/**
 * Todos los avisos a los que se llega por alguna rama de este motor.
 *
 * Se arma a mano y no explorando: las ramas son condiciones sobre datos del
 * mundo —un vertisol, una loma del 22 %, un suelo de grupo B— y escribir el
 * dato que lleva a cada una es justamente la parte que vale.
 */
function alcanzables(): Aviso[] {
  const avisos: Aviso[] = [];
  const sumar = (d: EntradaAspectos) => {
    for (const parrafo of aspectosAConsiderar(d)) avisos.push(...parrafo);
  };

  // Sin suelo expansivo: pendiente moderada y pronunciada, grupo C y B.
  sumar(predio(null, 10, 'C', 70));
  sumar(predio(null, 22, 'B', 160));
  // Con suelo expansivo, medido e inferido, por las dos ramas de pendiente.
  sumar(predio(expansivo('medido'), 10, 'D', 160));
  sumar(predio(expansivo('posible'), 22, 'D', 160));
  // Un predio húmedo y llano: nada de aridez ni de pendiente.
  sumar({ clima: { aridez: { valor: 1.4, clase: 'Húmedo' } }, topo: { pendiente_pct: 2 } });

  return avisos;
}

describe('el resumen ejecutivo del informe habla portugués', () => {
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
      // Una plantilla que el catálogo no tiene vuelve en castellano, con los
      // números bien puestos: por eso la cobertura se pide acá también.
      expect(pt(a.clave), a.clave).not.toBe(a.clave);
    }
  });

  it('NINGUNA PLANTILLA DECLARADA QUEDÓ SIN RAMA QUE LA DEVUELVA', () => {
    const alcanzadas = new Set(alcanzables().map(a => a.clave));
    expect(AVISOS_DECLARADOS.filter(c => !alcanzadas.has(c))).toEqual([]);
  });

  it('LA CLASE DE ARIDEZ VIAJA COMO RÓTULO Y SE TRADUCE', () => {
    const linea = aspectosAConsiderar(predio(null, 2, 'B', 160))
      .map(p => p.map(dice).join(' '))
      .find(l => l.includes('keyline'));
    expect(linea).toBe(
      'Clima semiárido: priorizar captação, armazenamento e retenção de água'
      + ' (represas, keyline, cobertura).',
    );
    // Y la clase viaja como rótulo y no pegada a la oración. Las tres clases
    // que llegan a esta rama —hiperárido, árido y semiárido— se escriben
    // igual en portugués, así que el texto no puede probarlo: lo prueba la
    // forma del aviso. La clave lleva la marca y el valor es la clase como la
    // escribe `CLASE_ARIDEZ_EN_ORACION`, que es la que el catálogo tiene.
    const aviso = aspectosAConsiderar(predio(null, 2, 'B', 160))
      .flat().find(a => a.clave === ASPECTOS.SECO)!;
    expect(aviso.clave).toContain('{clase}');
    expect(aviso.rotulos).toEqual({ clase: 'semiárido' });
  });

  it('LAS DOS FORMAS DE NOMBRAR LA ARIDEZ DICEN LO MISMO', () => {
    // La tabla de rótulos no puede quedarse corta ni adelantarse: las clases
    // son las de `CLASES_ARIDEZ` y ninguna más.
    const clases = CLASES_ARIDEZ.map(c => c.clase);
    expect(Object.keys(CLASE_ARIDEZ_EN_ORACION).sort()).toEqual([...clases].sort());
    for (const c of clases) {
      // En castellano, la clase en minúscula. Que esté escrita y no calculada
      // es lo que la hace traducible; que diga lo mismo, lo fija esta línea.
      expect(CLASE_ARIDEZ_EN_ORACION[c], c).toBe(c.toLowerCase());
      // Y las seis están en el catálogo. «Hiperárido», «árido» y «semiárido»
      // se escriben igual en portugués, así que la cobertura no se puede
      // probar comparando lo traducido con lo escrito: se le pregunta al
      // catálogo si tiene la entrada.
      expect(CATALOGO[CLASE_ARIDEZ_EN_ORACION[c]!], c).toBeTruthy();
    }
    // Las tres que sí cambian de forma.
    expect(pt(CLASE_ARIDEZ_EN_ORACION['Seco subhúmedo']!)).toBe('seco subúmido');
    expect(pt(CLASE_ARIDEZ_EN_ORACION['Subhúmedo']!)).toBe('subúmido');
    expect(pt(CLASE_ARIDEZ_EN_ORACION['Húmedo']!)).toBe('úmido');
  });

  it('LOS MESES DE HELADA SE TRADUCEN UNO POR UNO', () => {
    const linea = aspectosAConsiderar(predio(null, 2, 'B', 160))
      .map(p => p.map(dice).join(' '))
      .find(l => l.includes('geada'));
    expect(linea).toContain(pt('Junio'));
    expect(linea).toContain(pt('Julio'));
    expect(linea).not.toContain('Junio');
  });

  it('LAS DOS FORMAS DE NOMBRAR LA METEORIZACIÓN DICEN LO MISMO', () => {
    for (const k of ['debil', 'moderada', 'intensa'] as const) {
      expect(ROTULO_INTENSIDAD[k]).toBe(`Meteorización ${INTENSIDAD_SOLA[k]}`);
      // Y las dos están en el catálogo: el informe usa la corta y el panel
      // la larga. «Moderada» e «intensa» se escriben igual en portugués, así
      // que la que prueba que la tabla corta pasa por el traductor es la
      // tercera.
      expect(pt(ROTULO_INTENSIDAD[k]), k).not.toBe(ROTULO_INTENSIDAD[k]);
    }
    expect(pt(INTENSIDAD_SOLA.debil)).toBe('fraca');
    expect(pt(INTENSIDAD_SOLA.moderada)).toBe('moderada');
    expect(pt(INTENSIDAD_SOLA.intensa)).toBe('intensa');
  });

  it('EL SUELO EXPANSIVO SIGUE MANDANDO EL SURCO A PENDIENTE EN PORTUGUÉS', () => {
    const parrafo = aspectosAConsiderar(predio(expansivo('medido'), 10, 'D', 160))[0]!;
    const texto = parrafo.map(dice).join(' ');
    expect(texto).toContain('0,4');
    expect(texto).toContain('0,8');
    // Y la clave del renglón es la del nivel medido, no la del inferido.
    expect(parrafo[0]!.clave).toBe(ASPECTOS.EXPANSIVO_MEDIDO);
  });
});

/**
 * El aviso de que la ficha del territorio está en castellano va antes que la
 * ficha. Estuvo al pie hasta el 01/01/2027: quien leía en inglés se cruzaba el
 * bloque entero en castellano y recién después encontraba por qué.
 */
describe('El aviso del castellano abre el capítulo del territorio', () => {
  it('se dice una sola vez y antes de la primera palabra de la ficha', () => {
    const fuente = readFileSync(resolve(__dirname, '../../../components/InformeView.tsx'), 'utf8');
    const capitulo = fuente.slice(fuente.indexOf("titulo={t('Contexto ecológico y cultural')}"));
    const aviso = 'Lo que este capítulo cuenta del territorio';
    expect(fuente.split(aviso)).toHaveLength(2);
    expect(capitulo.indexOf(aviso)).toBeGreaterThan(-1);
    expect(capitulo.indexOf(aviso)).toBeLessThan(capitulo.indexOf('{res.titulo}'));
  });
});

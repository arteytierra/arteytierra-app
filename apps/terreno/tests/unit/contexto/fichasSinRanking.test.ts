/**
 * Una ficha describe su lugar; no se compara con el resto del catálogo.
 *
 * El 31/12/2026, al sumar las diez coníferas que cierran el bioma 5, aparecieron
 * unas cuarenta frases del tipo «el más alto de las nueve fichas del reino». Eran
 * ciertas el día que se escribieron y ninguna tenía por qué seguir siéndolo: el
 * catálogo creció de 9 a 382 fichas y las frases quedaron. El objetivo de
 * conservación «más alto» de África figuraba en 91, en 94 y en 99 por ciento
 * según qué ficha abrieras, y la coincidencia de superficie «más ajustada»,
 * en 0,23, en 0,17 y en 0,03.
 *
 * Ninguna prueba podía agarrarlas, porque cada una se verificaba contra su propia
 * ficha. Y no le sirven a quien lee: el que abre el contexto de su predio quiere
 * saber cómo es ese lugar, no en qué puesto quedó entre los que ya escribimos.
 *
 * Si hace falta comparar, se compara con un vecino nombrado y con los dos números
 * a la vista: «52 % contra el 91 de la ecorregión vecina» no se vence nunca.
 */
import { describe, expect, it } from 'vitest';

import { BIOMAS_GLOBALES } from '@/lib/biomasGlobales';
import { BIOMAS_REGIONALES } from '@/lib/biomasRegionales';
import type { BiomaFicha } from '@/lib/biomaTipos';

// `\b` de JavaScript es ASCII: no ve borde antes de la «ú» de «única». Por eso
// los bordes van con `\p{L}` y la bandera `u`.
const PROHIBIDAS: [RegExp, string][] = [
  [/escrit[ao]s? hasta ahora/u, 'cuenta las fichas que había ese día'],
  [/(?<!\p{L})(?<!filo )(?:del|de este|este|del mismo|todo el) (?:lote|bloque)(?!\p{L})/u, 'nombra la tanda en que se escribió'],
  [/(?<!\p{L})(?:del|de este) reino(?!\p{L})/u, 'compara con el resto del reino'],
  [/catálogo africano/u, 'compara con el resto del catálogo'],
  [/(?<!\p{L})(?:más|menos|mejor|peor|mayor|menor|únic[ao]s?|primera?|segund[ao]|tercer[ao]?|cuart[ao])(?!\p{L})[^.;:()]{0,70} (?:que (?:este|el)|de todo el|del|de este) catálogo(?!\p{L})/u, 'pone un puesto en el catálogo'],
  [/(?<!\p{L})de las (?:cinco|seis|siete|ocho|nueve|diez) (?:fichas|paleárticas|entradas)(?!\p{L})/u, 'pone un puesto entre fichas'],
];

/** Decir que algo llega al tope de la escala no es un ranking: el tope es fijo. */
const sinTecho = (t: string) => t.replace(/el techo (?:de reserva )?del catálogo/g, 'el techo');

function textos(f: BiomaFicha): [string, string][] {
  return [
    ['resumen', f.resumen],
    ['vegetacion', f.vegetacion ?? ''],
    ['fauna', f.fauna ?? ''],
    ['suelos', f.suelos ?? ''],
    ...(f.aptitud ?? []).map((a): [string, string] => [`aptitud ${a.uso}`, a.razon]),
  ];
}

describe('las fichas no se ordenan entre sí', () => {
  const FICHAS = [...Object.values(BIOMAS_REGIONALES), ...Object.values(BIOMAS_GLOBALES)] as BiomaFicha[];

  it('el barrido lee el catálogo entero', () => {
    expect(FICHAS.length).toBeGreaterThan(390);
  });

  it('ninguna se pone un puesto en el catálogo ni cuenta las que había', () => {
    const halladas: string[] = [];
    for (const f of FICHAS) {
      for (const [campo, texto] of textos(f)) {
        const t = sinTecho(texto);
        for (const [re, motivo] of PROHIBIDAS) {
          const m = re.exec(t);
          if (m) halladas.push(`${f.id} · ${campo} · ${motivo}: «${t.slice(Math.max(0, m.index - 40), m.index + m[0].length + 30)}»`);
        }
      }
    }
    expect(halladas).toEqual([]);
  });

  it('el patrón agarra las frases que motivaron la regla', () => {
    // Al revés: si alguien ablanda el patrón, esto avisa.
    const viejas = [
      'el nivel de protección es 6, el más alto de las nueve fichas del reino.',
      'el 91 % de la superficie, que es el más alto que este catálogo encontró en el reino afrotropical',
      'un 0,17 por ciento, la medición más ajustada de todo el catálogo africano.',
      'Decimocuarta ficha del reino y quinta del bioma 9 en el Afrotropic',
      'Es, de las tres fichas africanas escritas hasta ahora, la única donde',
      'el objetivo de conservación es del 51 por ciento -el más alto de este lote-',
      'es la única ecorregión del catálogo donde la fuente mete la marea',
      'el más bajo de las cinco paleárticas, contra un objetivo del 34 por ciento',
    ];
    for (const v of viejas) expect(PROHIBIDAS.some(([re]) => re.test(v)), v).toBe(true);
    // Y deja pasar las que no se vencen.
    const buenas = [
      'va el techo del catálogo por una razón propia',
      'no tiene id en el catálogo de cultivos',
      'el incendio entra por el filo del lote',
      'el 52 % contra el 91 de la ecorregión vecina',
      'De las tres áreas protegidas que nombra la fuente, dos caen adentro',
    ];
    for (const b of buenas) expect(PROHIBIDAS.some(([re]) => re.test(sinTecho(b))), b).toBe(false);
  });
});

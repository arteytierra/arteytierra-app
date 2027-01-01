/**
 * Palabras que en inglés dicen otra cosa, o que no son las elegidas.
 *
 * Sale de «Las que engañan» de `_research/GLOSARIO_EN_ACEQUIA.md`, igual que
 * `palabrasPt.test.ts` del portugués. Cada una compila, pasa la guardia de textos
 * y se lee bien si uno viene del castellano.
 */
import { describe, expect, it } from 'vitest';
import { en } from '@/lib/textos/en';

const PROHIBIDAS: { palabra: string; porque: string }[] = [
  { palabra: '(?<!fish )ponds?', porque: 'la represa es «dam»' },
  { palabra: 'reservoirs?(?! basin)', porque: 'el vaso es «reservoir basin» y lo que guarda, «storage»' },
  { palabra: 'borrow pits?', porque: 'es el pozo donde queda el agua; el préstamo es «borrow area»' },
  { palabra: '(?:animal|livestock) units?', porque: 'es otra unidad: el EV es «cow equivalent (EV)»' },
  { palabra: 'irrigation (?:shift|turn)s?', porque: 'son los días entre riegos: «irrigation interval»' },
  { palabra: 'loam sandy|clay loam sandy', porque: 'el orden se da vuelta: «sandy loam»' },
  { palabra: 'project storms?', porque: 'es «design storm»' },
  { palabra: 'sleeves?', porque: 'la manga del corral es «cattle race»' },
  { palabra: 'laminas?', porque: 'la de riego es «irrigation depth»' },
  { palabra: 'actual', porque: 'quiere decir «real»; actual es «current»' },
  { palabra: 'eventual', porque: 'quiere decir «final»; eventual es «possible»' },
  { palabra: 'farms?', porque: 'muchos predios no lo son: «site»' },
  { palabra: '(?<!intellectual )property', porque: 'arrastra la propiedad legal: «site»' },
  { palabra: 'acequias', porque: 'es la marca; la de riego es «earth channel»' },
  { palabra: '(?:the|an) acequia(?! (?:watermark|report|account|team))', porque: 'la marca va sin artículo' },
  { palabra: '(?<!organisms, |terrain )reliefs?(?! maps)', porque: 'el relieve es «terrain»; queda en los cinco factores de Jenny y en «relief maps»' },
  { palabra: 'ET[PR]', porque: 'las siglas cambian: «PET» y «AET»' },
];

/** La ortografía es la británica, que es la de la landing. «Organización» es un nombre propio. */
const AMERICANAS =
  /\b(?!Organización)(?:colors?|centers?|centered|meters|kilometers|liters?|fibers?|gray|labor|neighbors?|analyz\w+|(?:organ|recogn|personal|optim|summar|util|minim|maxim)iz\w+|artifacts?|catalogs?|molds?|plow\w*|counterclockwise|canceled|canceling|labeled|modeled|modeling)\b/i;

/** Sin los datos entre llaves ni lo citado, que queda como está en la fuente. */
const prosa = (s: string) => s.replace(/\{[^}]*\}/g, ' ').replace(/“[^”]*”/g, ' ');

describe('el inglés no usa palabras que dicen otra cosa', () => {
  it.each(PROHIBIDAS)('$palabra: $porque', ({ palabra }) => {
    const re = new RegExp(`(?<!\\p{L})(?:${palabra})(?!\\p{L})`, 'iu');
    expect(Object.values(en).filter(t => re.test(prosa(t)))).toEqual([]);
  });

  it('LA MARCA VA EN MINÚSCULA, también al empezar la oración', () => {
    expect(Object.values(en).filter(t => /\bAcequia\b/.test(prosa(t)))).toEqual([]);
  });

  it('LA ORTOGRAFÍA ES LA BRITÁNICA', () => {
    expect(Object.values(en).filter(t => AMERICANAS.test(prosa(t)))).toEqual([]);
  });
});

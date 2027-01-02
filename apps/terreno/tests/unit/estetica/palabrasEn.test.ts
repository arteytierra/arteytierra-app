/**
 * Palabras que en inglés dicen otra cosa, o que no son las elegidas.
 *
 * Sale de «Las que engañan» de `_research/GLOSARIO_EN_ACEQUIA.md`, igual que
 * `palabrasPt.test.ts` del portugués. Cada una compila, pasa la guardia de textos
 * y se lee bien si uno viene del castellano.
 */
import { etiquetaIntl } from '@arteytierra/i18n/config';
import { describe, expect, it } from 'vitest';
import { en } from '@/lib/textos/en';

const PROHIBIDAS: { palabra: string; porque: string }[] = [
  { palabra: '(?<!tailings )dams?', porque: 'en Estados Unidos es sólo el muro: la obra es «pond» y el muro, «embankment»' },
  { palabra: 'reservoirs?', porque: 'suena a embalse público: el vaso es «pond basin» y lo que guarda, «storage»' },
  { palabra: '(?:micro-)?catchments?', porque: 'en Estados Unidos la cuenca es «watershed» y sus hectáreas, «drainage area»' },
  { palabra: 'batters?', porque: 'el talud es «side slope», entero: «slope» solo es la pendiente del terreno' },
  { palabra: 'chainages?', porque: 'la progresiva es «stationing»; cada punto, «station»' },
  { palabra: 'compacted calcrete', porque: 'la tosca del camino es «compacted caliche»' },
  { palabra: 'earth rods?|earthing', porque: 'son «ground rod» y «grounding»' },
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

/**
 * La ortografía es la estadounidense, la misma que declara `etiquetaIntl('en')`.
 * Quedan afuera los nombres propios de las licencias: «Open Government Licence».
 */
const BRITANICAS =
  /\b(?:\w*(?:metre|litre|fibre)s?|centred?|centres|louvres?|ochres?|grey\w*|(?:re)?colou?r(?<=our)\w*|(?:un)?favour\w*|labour\w*|neighbour\w*|behaviour\w*|vapour|vigour|parlours?|\w*analys(?:e|ed|ing)|(?!(?:adv|advert|superv|rev|prem|prom|compr|exerc|surpr|improv)is)\w{4,}(?:[lnrtgdhmx]is(?:e|es|ed|ing)|isations?)|programmes?|catalogues?|analogues?|plough\w*|moulds?|sulphur|aluminium|licences?|judgement|artefacts?|(?:under)?storeys?|(?:cancel|level|model|travel|bevel|label|channel)l(?:ed|ing)|equalled|towards|(?:up|down|out|in|after)wards|burnt|draught|chilli)\b/i;

const LICENCIAS = /Licence Ouverte|Open Government Licence|Statistics Canada Open Licence/g;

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

  it('LA ORTOGRAFÍA ES LA ESTADOUNIDENSE, la que declara la etiqueta', () => {
    expect(etiquetaIntl('en')).toBe('en-US');
    for (const w of ['metres', 'kilometre', 'centred', 'colours', 'organise', 'stabilised', 'analysing', 'modelled', 'towards']) {
      expect(w).toMatch(BRITANICAS);
    }
    for (const w of ['meters', 'analyses', 'otherwise', 'raised', 'advertising', 'precise', 'promised']) {
      expect(w).not.toMatch(BRITANICAS);
    }
    expect(Object.values(en).filter(t => BRITANICAS.test(prosa(t).replace(LICENCIAS, ' ')))).toEqual([]);
  });
});

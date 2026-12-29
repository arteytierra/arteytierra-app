/**
 * Palabras que en Brasil dicen otra cosa.
 *
 * Una traducción mal elegida no rompe nada: compila, pasa la guardia de textos
 * y sale en la pantalla de un cliente. Estas ya habían salido, y la mayoría no
 * se ve leyendo desde el castellano porque la palabra existe en los dos
 * idiomas. La lista entera de términos elegidos está en
 * `_research/GLOSARIO_PT_ACEQUIA.md`.
 */
import { describe, expect, it } from 'vitest';
import { pt } from '@/lib/textos/pt';

const PROHIBIDAS: { palabra: string; porque: string }[] = [
  { palabra: 'trep(?:a|am|ar|ando|ador|adora)', porque: 'es grosera; una planta «sobe», y la planta es «trepadeira»' },
  { palabra: 'sítios?', porque: 'es una chacra chica; el lugar es «local»' },
  { palabra: 'vasos?(?! sanitário)', porque: 'es una maceta; lo que embalsa la represa es «reservatório»' },
  { palabra: 'tormentas?', porque: 'no se usa; la de diseño es «chuva de projeto» y el fenómeno, «tempestade»' },
  { palabra: 'moinhos?(?! de grãos)', porque: 'muele grano, y entonces se aclara; el que saca agua es «cata-vento»' },
  { palabra: 'laudos?', porque: 'es un dictamen firmado; el informe es «relatório»' },
  { palabra: 'macicos?', porque: 'le falta la cedilla: «maciço»' },
  { palabra: 'engrama\\p{L}*', porque: 'no existe; el cauce es «vegetado» y la tarea, «plantio de grama»' },
];

/** Sin los datos entre llaves ni las citas, que quedan en su idioma. */
const prosa = (s: string) => s.replace(/\{[^}]*\}/g, ' ').replace(/«[^»]*»/g, ' ');

describe('el portugués no usa palabras que allá dicen otra cosa', () => {
  it.each(PROHIBIDAS)('$palabra: $porque', ({ palabra }) => {
    const re = new RegExp(`(?<!\\p{L})(?:${palabra})(?!\\p{L})`, 'iu');
    const mal = Object.values(pt).filter(t => re.test(prosa(t)));
    expect(mal).toEqual([]);
  });
});

/**
 * Las diez coníferas que cierran el bioma 5 en el mundo, y lo que enseñaron.
 *
 * Entraron el 30/12/2026 y son el Gran Khingan (693), el este afgano (694), el
 * Helan (696), el Hengduan (697), Hokkaido (698), Honshu (699), el Himalaya
 * nororiental (702), las gargantas del Nujiang y el Lancang (704), el Qilian
 * (705) y el Qionglai-Minshan (706).
 *
 * Tres hallazgos que estas redes fijan:
 *
 * 1. **El nombre no dice qué hay adentro.** Se midió el reparto de altura del
 *    polígono entero y dónde caen los lugares que la fuente nombra. El bosque
 *    del Helan es el 4,4 % de su polígono; más de un tercio del «este afgano»
 *    es Pakistán; más de la mitad de «los montes Qilian» está en Gannan. Una
 *    ficha que repita el nombre sin decirlo le describe a alguien un bosque
 *    cuando está parado en una llanura regada.
 *
 * 2. **Un nivel de protección alto puede estar sostenido por un área que cae
 *    afuera.** Pasa con Baima en el 697, con Jiuzhaigou, Huanglong y Wanglang
 *    en el 706 y con el centro de la reserva de Qilianshan en el 705. Es el
 *    patrón de Zhalong (743) y de Tomur (709), y tiene que llegar a la razón de
 *    reserva, que es lo que se lee al lado del puntaje.
 *
 * 3. **La celda de clima no ve el valle.** Medio grado promedia la montaña: la
 *    de Medog está 2.217 metros más arriba que el pueblo. Donde la diferencia
 *    pesa, la ficha da las dos cotas para que el número se pueda discutir.
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

import { componerAptitud, fichaPorId } from '@/lib/contexto';
import { fichaDeEcorregion } from '@/lib/ecorregiones';
import { BIOMAS_GLOBALES } from '@/lib/biomasGlobales';
import type { BiomaFicha } from '@/lib/biomaTipos';

const ECO: Record<number, string> = {
  693: 'da_hinggan_alerce',
  694: 'afganistan_coniferas_montano',
  696: 'helan_coniferas_montano',
  697: 'hengduan_coniferas_subalpino',
  698: 'hokkaido_coniferas_montano',
  699: 'honshu_coniferas_alpino',
  702: 'himalaya_nororiental_coniferas',
  704: 'nujiang_lancang_coniferas',
  705: 'qilian_coniferas',
  706: 'qionglai_minshan_coniferas',
};

const BIOMA5 = BIOMAS_GLOBALES.resolve_bosque_coniferas_templado as BiomaFicha;

function ficha(eco: number): BiomaFicha {
  const f = fichaPorId(ECO[eco] as string);
  expect(f, `falta la ficha del ${eco}`).toBeTruthy();
  return f as BiomaFicha;
}

function delta(eco: number, uso: string): number | undefined {
  return componerAptitud(ficha(eco).aptitud, BIOMA5.aptitud).find((a) => a.uso === uso)?.delta;
}

function razon(eco: number, uso: string): string {
  return ficha(eco).aptitud?.find((a) => a.uso === uso)?.razon ?? '';
}

const TODAS = Object.keys(ECO).map(Number);

describe('las diez coníferas que cierran el bioma 5', () => {
  it('cada ECO_ID resuelve a su ficha', () => {
    for (const eco of TODAS) expect(fichaDeEcorregion(eco), `ECO_ID ${eco}`).toBe(ECO[eco]);
  });

  it('las 47 ecorregiones del bioma 5 tienen ficha, contadas contra el índice de RESOLVE', () => {
    // El índice es el del dataset y no una lista escrita acá: la prueba del
    // lote anterior decía «48» en un comentario y ninguna cuenta la vigilaba.
    const indice = JSON.parse(readFileSync(
      join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..', '..', '..', '_research', 'resolve-eco-id-bioma-2026-09-07.json'),
      'utf8',
    )) as Record<string, { nombre: string; bioma: number }>;
    const bioma5 = Object.entries(indice).filter(([, e]) => e.bioma === 5);
    expect(bioma5).toHaveLength(47);
    const sinFicha = bioma5.filter(([eco]) => !fichaDeEcorregion(Number(eco))).map(([eco, e]) => `${eco} ${e.nombre}`);
    expect(sinFicha).toEqual([]);
  });

  // ── Hallazgo 1: el nombre no dice qué hay adentro ─────────────────────────
  it('las que tienen un nombre que engaña dicen en el resumen qué hay adentro', () => {
    const esperado: Record<number, string[]> = {
      693: ['248.844', 'los dos puntos consultados sobre esa sierra devuelven otras ecorregiones'],
      694: ['36,4 por ciento', 'Baluchistán'],
      696: ['4,4 por ciento', '1.080 kilómetros cuadrados', 'llanura regada'],
      698: ['46,2 por ciento', 'por debajo de los 300 metros'],
      699: ['15,7 por ciento', 'península de Oshima', 'Kamikochi', 'Hakusan', 'no caen en el polígono'],
      705: ['53,7 por ciento', 'Gannan', 'suman el 28,2'],
    };
    for (const [eco, frases] of Object.entries(esperado)) {
      for (const frase of frases) expect(ficha(Number(eco)).resumen, `resumen del ${eco}`).toContain(frase);
    }
    // Y el caso contrario también se dice: en el Hengduan el nombre describe.
    expect(ficha(697).resumen).toContain('66,6 por ciento');
  });

  // ── Hallazgo 2: lo protegido puede estar en la ecorregión de al lado ──────
  it('las áreas protegidas que caen afuera llegan a la razón de reserva', () => {
    expect(ficha(697).resumen).toContain('Baima no');
    expect(razon(697, 'reserva')).toContain('Baima');

    expect(ficha(705).resumen).toContain('10 sobre 10');
    expect(ficha(705).resumen).toContain('su centro devuelve otra');
    expect(razon(705, 'reserva')).toContain('no llega a todo el polígono');

    for (const area of ['Jiuzhaigou', 'Huanglong', 'Wanglang']) expect(ficha(706).resumen).toContain(area);
    expect(ficha(706).resumen).toContain('caen afuera');
    expect(razon(706, 'reserva')).toContain('en la ecorregión de al lado');
  });

  it('el parque de Nuristán no figura como no creado', () => {
    // One Earth dice sólo que se propuso en 1981, y de ahí salió una frase
    // falsa en el borrador de esta ficha: se nombró en 2020.
    expect(razon(694, 'reserva')).toContain('se nombró en 2020');
    expect(razon(694, 'reserva')).not.toContain('no se creó');
  });

  // ── Hallazgo 3: la celda de clima no ve el valle ──────────────────────────
  it('donde la celda y el lugar difieren mucho van las dos cotas', () => {
    const cotas: Record<number, string[]> = {
      696: ['2.981', '1.445'],                    // interior, la cordillera
      702: ['1.073', '3.290', '2.994', '3.978'],  // Medog y Nyingchi
      704: ['1.258', '2.687'],                    // Fugong
      706: ['1.323', '2.348'],                    // Wenchuan
    };
    for (const [eco, cifras] of Object.entries(cotas)) {
      for (const c of cifras) expect(ficha(Number(eco)).suelos, `suelos del ${eco}`).toContain(c);
    }
  });

  it('las diez publican la lluvia medida y el calor del año', () => {
    const lluvia: Record<number, string[]> = {
      693: ['512', '606'], 694: ['439', '186'], 696: ['202', '169'], 697: ['716', '786'],
      698: ['1.039', '1.266'], 699: ['1.276', '1.816'], 702: ['504', '810'],
      704: ['1.033', '654'], 705: ['475', '268'], 706: ['1.052', '645'],
    };
    for (const eco of TODAS) {
      for (const c of lluvia[eco] as string[]) expect(ficha(eco).suelos, `lluvia del ${eco}`).toContain(c);
      expect(ficha(eco).suelos, `grados-día del ${eco}`).toContain('grados-día sobre base cinco');
    }
  });

  // ── El bioma global sigue escrito sobre la costa del Pacífico ─────────────
  it('ninguna hereda del bioma el forestal ni la huerta', () => {
    expect(BIOMA5.aptitud?.find((a) => a.uso === 'forestal')?.delta).toBe(15);
    for (const eco of TODAS) {
      expect(razon(eco, 'forestal'), `forestal del ${eco}`).not.toBe('');
      expect(razon(eco, 'huerta'), `huerta del ${eco}`).not.toBe('');
      expect(delta(eco, 'forestal'), `forestal del ${eco}`).toBeLessThanOrEqual(10);
    }
    // Sólo las dos japonesas, con podzol y sin ningún mes seco, lo dejan
    // positivo. En las otras ocho manda el agua, la ladera o el suelo helado.
    expect(TODAS.filter((eco) => (delta(eco, 'forestal') ?? 0) > 0)).toEqual([698, 699]);
  });

  it('las diez nombran reserva, entre 15 y 25', () => {
    for (const eco of TODAS) {
      expect(razon(eco, 'reserva'), `reserva del ${eco}`).not.toBe('');
      expect(delta(eco, 'reserva'), `reserva del ${eco}`).toBeGreaterThanOrEqual(15);
      expect(delta(eco, 'reserva'), `reserva del ${eco}`).toBeLessThanOrEqual(25);
    }
  });

  it('el trigo sarraceno tartárico no se disfraza del alforfón del catálogo', () => {
    // Es Fagopyrum tataricum, y el `alforfon` de `lib/especies.ts` es
    // F. esculentum: otra especie, con otro frío y otra altura.
    expect(razon(706, 'huerta')).toContain('trigo sarraceno tartárico');
    expect(ficha(706).cultivos).not.toContain('alforfon');
  });

  it('las diez citan One Earth y GLO-30, y ninguna SRTM', () => {
    for (const eco of TODAS) {
      const etiquetas = ficha(eco).fuentes.map((f) => f.label).join(' | ');
      expect(etiquetas, `fuentes del ${eco}`).toContain(`(ecorregion ${eco})`);
      expect(etiquetas, `fuentes del ${eco}`).toContain('GLO-30');
      expect(etiquetas, `fuentes del ${eco}`).not.toContain('SRTM');
    }
  });
});

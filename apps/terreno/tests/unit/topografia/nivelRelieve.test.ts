/**
 * Para qué alcanza el relieve: los tres cortes, y que el panel y el informe digan
 * lo mismo del mismo proyecto.
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { InformeView } from '@/components/InformeView';
import { KeylinePanel } from '@/components/KeylinePanel';
import { oracion } from '@/lib/aviso';
import { PASO_RELIEVE, type FuenteRelieve } from '@/lib/grillaElevacion';
import type { InformeData } from '@/lib/informe';
import {
  PASO_ANTEPROYECTO_M, PASO_REPLANTEO_M, PLANTILLAS_NIVEL, esRelieveUsado,
  nivelDeRelieve, nivelDelKeyline, nivelDelProyecto, relieveDeGrilla, relieveDeTopografia, type RelieveUsado,
} from '@/lib/nivelRelieve';
import type { Mojon } from '@/lib/types';
import { grillaDesdeFn } from './_grilla';

const con = (fuente: FuenteRelieve, paso_m: number, paso_fuente_m = paso_m): RelieveUsado => ({ fuente, paso_fuente_m, paso_m });
const nivel = (...a: Parameters<typeof con>) => nivelDeRelieve(con(...a)).nivel;

describe('los tres cortes', () => {
  it('LO QUE MIDE LA COPA ES RECONOCIMIENTO, POR FINO QUE SEA EL PASO', () => {
    for (const f of ['glo30', 'srtm30', 'terrarium'] as const) {
      expect(nivel(f, 30)).toBe('reconocimiento');
      expect(nivel(f, 1)).toBe('reconocimiento');
    }
  });

  it('de terreno y hasta 15 m es anteproyecto; un poco más, ya no', () => {
    expect(nivel('ignes', PASO_ANTEPROYECTO_M)).toBe('anteproyecto');
    expect(nivel('ignes', PASO_ANTEPROYECTO_M + 0.1)).toBe('reconocimiento');
    expect(nivel('usuario', 5)).toBe('anteproyecto');
    expect(nivel('usuario', 30)).toBe('reconocimiento');
  });

  it('GEM-15 llega a anteproyecto y avisa que abajo del monte está deducido', () => {
    const n = nivelDeRelieve(con('gem15', 15));
    expect(n.nivel).toBe('anteproyecto');
    expect(n.porque[0]!.clave).toBe(PLANTILLAS_NIVEL.estimado);
    expect(nivel('gem15', 20, 15)).toBe('reconocimiento');
  });

  it('SÓLO UN RELEVAMIENTO PROPIO DE 3 M O MENOS SIRVE PARA REPLANTEAR', () => {
    expect(nivel('usuario', PASO_REPLANTEO_M)).toBe('replanteo');
    expect(nivel('usuario', PASO_REPLANTEO_M + 0.1)).toBe('anteproyecto');
    // Medio metro de paso en Países Bajos sigue siendo un modelo nacional.
    expect(nivel('ahnnl', 0.5)).toBe('anteproyecto');
  });

  it('ninguna fuente de la app promete replantear', () => {
    for (const [f, paso] of Object.entries(PASO_RELIEVE) as Array<[FuenteRelieve, number]>) {
      if (f !== 'usuario') expect(nivel(f, paso), f).not.toBe('replanteo');
    }
  });

  it('un modelo fino leído de a saltos vale por lo que se leyó, y se dice', () => {
    const n = nivelDeRelieve(con('swisstopo', 22, 2));
    expect(n.nivel).toBe('reconocimiento');
    expect(n.porque.map(a => a.clave)).toEqual([PLANTILLAS_NIVEL.terreno, PLANTILLAS_NIVEL.muestreo]);
  });
});

describe('el paso siguiente', () => {
  it('dice qué cargar y por dónde', () => {
    expect(oracion(nivelDeRelieve(con('glo30', 30)).siguiente)).toMatch(/dron.*MDE-Ar del IGN.*Importar → MDE propio/);
    expect(oracion(nivelDeRelieve(con('ideuy', 9, 2.5)).siguiente)).toMatch(/RTK, con una cota cada 3\sm o menos/);
  });

  it('a un vuelo fino en un campo grande no le pide otro vuelo', () => {
    expect(nivelDeRelieve(con('usuario', 8, 0.1)).siguiente.clave).toBe(PLANTILLAS_NIVEL.sigue_por_partes);
    expect(nivelDeRelieve(con('usuario', 8, 7)).siguiente.clave).toBe(PLANTILLAS_NIVEL.sigue_replanteo);
  });
});

describe('de qué relieve habla', () => {
  const dron = con('usuario', 1), satelital = con('glo30', 30);

  it('CARGAR UN VUELO NO MEJORA LO QUE YA ESTABA TRAZADO', () => {
    expect(nivelDelKeyline({ res: {}, relieveRes: satelital }, dron)!.nivel).toBe('reconocimiento');
    expect(nivelDelKeyline({ res: {}, relieveRes: dron }, satelital)!.nivel).toBe('replanteo');
  });

  it('con dos relieves vale el más flojo; sin trazado, el activo', () => {
    expect(nivelDelKeyline({ res: {}, relieveRes: dron, patron: {}, relievePatron: satelital }, dron)!.nivel).toBe('reconocimiento');
    expect(nivelDelKeyline(undefined, dron)!.nivel).toBe('replanteo');
    expect(nivelDelKeyline({ res: null, patron: null }, null)).toBeNull();
  });

  it('un trazado viejo, sin anotar, no presume', () => {
    const n = nivelDelKeyline({ res: {} }, dron)!;
    expect(n.nivel).toBe('reconocimiento');
    expect(n.porque[0]!.clave).toBe(PLANTILLAS_NIVEL.sin_anotar);
  });

  it('lo que viene de la base se revisa', () => {
    for (const malo of [null, 'x', {}, { ...dron, fuente: 'otra' }, { ...dron, paso_m: '1' }]) expect(esRelieveUsado(malo)).toBe(false);
    expect(esRelieveUsado(JSON.parse(JSON.stringify(dron)))).toBe(true);
  });
});

const mojones = [[-31.90, -65.00], [-31.90, -64.99], [-31.89, -64.99], [-31.89, -65.00]]
  .map(([lat, lng], i) => ({ id: `m${i}`, numero: i + 1, lat, lng })) as unknown as Mojon[];

it('un proyecto sin anotar se declara por su topografía', () => {
  expect(relieveDeTopografia({ fuenteRelieve: 'glo30' }, mojones)).toMatchObject({ fuente: 'glo30', paso_m: 30 });
  // 1,1 km más el margen, en 120 nodos: unos 10 m aunque el modelo tenga 2.
  const uy = relieveDeTopografia({ fuenteRelieve: 'swisstopo', pasoFuenteM: 2 }, mojones)!;
  expect(uy.paso_m).toBeGreaterThan(9);
  expect(uy.paso_m).toBeLessThan(12);
  expect(relieveDeTopografia({}, mojones)).toBeNull();
});

it('EL PROYECTO GUARDADO DA EL MISMO NIVEL QUE EL MAPA ABIERTO', () => {
  const keyline = { res: {}, relieveRes: con('usuario', 1) }, activo = con('glo30', 30);
  const meta = JSON.parse(JSON.stringify({ panel_inputs: { keyline }, relieve_activo: activo }));
  expect(nivelDelProyecto(meta, null, mojones)).toEqual(nivelDelKeyline(keyline, activo));
  expect(nivelDelProyecto({ relieve_activo: activo }, null, mojones)).toEqual(nivelDelKeyline(null, activo));
  expect(nivelDelProyecto({ panel_inputs: 'roto', relieve_activo: 3 }, null, mojones)).toBeNull();
});

describe('EL PANEL Y EL INFORME DICEN LO MISMO', () => {
  const nada = () => {};
  const DICE = /Este relieve alcanza para: (Reconocimiento|Anteproyecto|Replanteo de obra)/g;
  const grilla = grillaDesdeFn(40, 40, (r, c) => 500 + r * 0.7 + c * 0.3);

  it.each([
    ['Reconocimiento', con('glo30', 30)], ['Anteproyecto', con('ideuy', 9, 2.5)], ['Replanteo de obra', con('usuario', 1)],
  ] as const)('%s', (rotulo, usado) => {
    const n = nivelDelKeyline(undefined, usado)!;
    const panel = renderToStaticMarkup(createElement(KeylinePanel, {
      mojones, datosShader: null, parcelas: [], nivel: n, onAplicarGuias: nada, onAplicarPatron: nada,
    }));
    const datos = { nombre: 'x', fecha: '2026-12-31T00:00:00Z', mojones, nivelRelieve: n } as InformeData;
    const informe = renderToStaticMarkup(createElement(InformeView, { datos, locale: 'es' }));
    expect([...panel.matchAll(DICE)].map(m => m[1])).toEqual([rotulo]);
    expect([...informe.matchAll(DICE)].map(m => m[1])).toEqual([rotulo]);
  });

  it('el nivel sale de la grilla con la que se trazó', () => {
    expect(relieveDeGrilla({ ...grilla, fuente: 'ahnnl' })!.paso_m).toBeGreaterThan(0.5);
    expect(relieveDeGrilla(null)).toBeNull();
  });
});

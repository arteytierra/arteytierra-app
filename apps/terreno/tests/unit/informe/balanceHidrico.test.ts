/**
 * El capítulo de balance hídrico ya impreso en el informe.
 *
 * El motor tiene sus casos resueltos en `clima/balanceHidrico.test.ts`. Acá se
 * lee lo que llega al papel: que el número publicado salga en la fila que le
 * toca, que el suelo supuesto se diga, y que sin la serie el capítulo no esté.
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeAll, describe, it, expect, vi } from 'vitest';
import { InformeView } from '@/components/InformeView';
import { calcularExtremos, type Extremos, type SerieDekadalPorAnio } from '@/lib/climaExtremos';
import { cargarCatalogo } from '@/lib/textos/cliente';
import type { InformeData } from '@/lib/informe';

vi.mock('next/navigation', () => ({ useRouter: () => ({}), usePathname: () => '/', useSearchParams: () => new URLSearchParams() }));

// El render a texto no sabe esperar: el catálogo tiene que estar en memoria.
beforeAll(() => cargarCatalogo('pt'));

const texto = (html: string) => html
  .replace(/<[^>]+>/g, '|').replace(/&gt;/g, '>').replace(/\u00a0/g, ' ').replace(/\|+/g, '|');

// Petrolina-PE, 1975-2006, suelo de 125 mm: Dourado-Neto et al. (2010),
// Scientia Agricola 67(1):87-95, tablas 2 y 4. Déficit 969,2 mm, excedente 0.
const LLUVIA = [72, 90, 148, 82, 29, 10, 13, 4, 6, 21, 50, 84];
const ETP    = [142.9, 142.9, 142.9, 124.4, 107.8, 107.8, 107.8, 107.8, 124.4, 163.3, 163.3, 142.9];

/** Veinticinco años iguales, con cada mes repartido en sus tres décadas. */
function serie(lluvia = LLUVIA, etp = ETP, tmean = 26): SerieDekadalPorAnio {
  const anios = Array.from({ length: 25 }, (_, i) => 1990 + i);
  const fila = (meses: number[]) => Array.from({ length: 36 }, (_, d) => meses[Math.floor(d / 3)]! / 3);
  return {
    anios, precip: anios.map(() => fila(lluvia)), etp: anios.map(() => fila(etp)),
    tmean: anios.map(() => new Array<number>(36).fill(tmean)),
  };
}

/** Tres años cualquiera, para el resto del capítulo de extremos. */
const extremos = (() => {
  const s = { time: [], tmax: [], tmin: [], precip: [], et0: [] } as Record<string, (string | number)[]>;
  for (let d = Date.UTC(2020, 0, 1); d < Date.UTC(2023, 0, 1); d += 86400000) {
    s.time!.push(new Date(d).toISOString().slice(0, 10));
    s.tmax!.push(28); s.tmin!.push(16); s.et0!.push(4);
    s.precip!.push(s.time!.length % 9 === 0 ? 20 : 0);
  }
  return calcularExtremos(s as unknown as Parameters<typeof calcularExtremos>[0])!;
})();

/** Un suelo mínimo: del capítulo de suelo sólo importa el agua útil. */
const suelo = (total_mm_100: number) => {
  const clase = { clase: 'Franco', descripcion: '', color: 'verde' };
  return {
    arcilla: 22, arena: 40, limo: 38, ph: 6.8, carbono_org: 14, densidad_ap: 1.3, nitrogeno: 1.2,
    interp: { ph: clase, carbono: clase, textura: clase, fertilidad: clase, recomendaciones: [] },
    agua_util: { total_mm_100, total_mm_200: 2 * total_mm_100, clase: 'Media' },
    grupo_hidro: { grupo: 'B', infiltracion: 'Moderada', cn_pastura: 61 }, perfil: [],
  };
};

const informe = (dekadal: SerieDekadalPorAnio | undefined, aguaUtil: number | null, locale: 'es' | 'pt' = 'es') => {
  const datos = {
    nombre: 'Prueba', fecha: '2026-12-30T12:00:00.000Z',
    extremos: { ...extremos, dekadal } as Extremos,
    ...(aguaUtil === null ? {} : { suelo: suelo(aguaUtil) }),
    mojones: [[-9.4, -40.5], [-9.4, -40.502], [-9.402, -40.502], [-9.402, -40.5]]
      .map(([lat, lng], i) => ({ id: `m${i}`, numero: i + 1, lat, lng })),
  } as unknown as InformeData;
  return texto(renderToStaticMarkup(createElement(InformeView, { datos, locale })));
};
/** Desde el título de la sección, que es la última vez que aparece. */
const capitulo = (t: string, titulo = 'Balance hídrico del suelo') => {
  const desde = t.lastIndexOf(titulo);
  expect(desde).toBeGreaterThan(0);
  return t.slice(desde, desde + 5000);
};

describe('el balance hídrico en el informe', () => {
  it('IMPRIME EL CASO RESUELTO DE PETROLINA, CADA NÚMERO EN SU COLUMNA', () => {
    const t = capitulo(informe(serie(), 125));
    expect(t).toContain('|Déficit|969 mm|de 969 a 969 en ocho de cada diez años|');
    expect(t).toContain('|Excedente|0 mm|');
    expect(t).toContain('|Mes|Precip.|ETP|ETR|Déficit|Excedente|Reserva|');
    // Tabla 4 del trabajo: en enero faltan 70,9 mm; en marzo no falta y quedan 5,1.
    expect(t).toContain('|Ene|72|143|72|71|0|0|');
    expect(t).toContain('|Mar|148|143|143|0|0|5|');
    expect(t).toContain('Corre con 125 mm de agua útil en el primer metro');
  });

  it('LOS AÑOS NO LLEVAN PUNTO DE MILES Y LAS LLUVIAS SÍ', () => {
    const t = capitulo(informe(serie(LLUVIA.map(x => x * 2)), 125));
    expect(t).toContain('la serie de 1990 a 2014');
    expect(t).toContain('|80 %|1.218 mm|');
  });

  it('sin suelo calculado dice que el agua útil es la supuesta', () => {
    const t = capitulo(informe(serie(), null));
    expect(t).toContain('Corre con 150 mm de agua útil, que es el valor por defecto del USGS');
    expect(t).not.toContain('que salen del capítulo de suelo');
  });

  it('SIN LA SERIE DIARIA EL CAPÍTULO NO SALE, NI EN EL ÍNDICE', () => {
    const con = informe(serie(), 125);
    const sin = informe(undefined, 125);
    expect(con.split('Balance hídrico del suelo').length).toBeGreaterThan(sin.split('Balance hídrico del suelo').length);
    expect(sin).not.toContain('Balance hídrico del suelo');
    expect(sin).toContain('Extremos y riesgo climático');
  });

  it('separa el que crece todo el año, el que tiene fechas y los que no crecen', () => {
    const plano = (x: number) => new Array<number>(12).fill(x);
    expect(capitulo(informe(serie(plano(180), plano(75), 20), 125))).toContain('Sin riego, un cultivo puede crecer todo el año.');
    expect(capitulo(informe(serie(), 125))).toMatch(/Sin riego, un cultivo puede crecer:\|? ?\d+ \w+ → \d+ \w+ \(\d+ días\)/);
    expect(capitulo(informe(serie(plano(6), plano(180), 25), 125))).toContain('Sin período de crecimiento de secano');
    // Llueve de sobra, pero a dos grados: no es falta de lluvia.
    const helado = capitulo(informe(serie(plano(180), plano(20), 2), 125));
    expect(helado).toContain('cuando el agua alcanza hace demasiado frío');
    expect(helado).toContain('|0 días|Lo frena el frío|');
  });

  it('habla portugués', () => {
    const t = capitulo(informe(serie(), null, 'pt'), 'Balanço hídrico do solo');
    expect(t).toContain('|Jan|72|143|72|71|0|0|');
    expect(t).toContain('|Deficiência|969 mm|');
    expect(t.slice(0, 3000)).not.toMatch(/Déficit|Lluvia|cultivo puede|agua útil|Reserva del/);
  });
});

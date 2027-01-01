/**
 * Qué guarda `/api/dem` y por cuánto tiempo, y con cuántos decimales manda.
 *
 * Son dos decisiones que no se ven en la pantalla. Si un relieve de respaldo se
 * guarda como si fuera el bueno, el predio queda un mes con 30 m de detalle en
 * un lugar que tiene 2,5 por un mal minuto del servidor. Y si las cotas viajan
 * redondeadas de más, el agua se para donde no hay ninguna hoya.
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';

const { cacheSet, ideuy, gem15, glo } = vi.hoisted(() => ({
  cacheSet: vi.fn(async (_clave: string, _valor: unknown, _segundos: number) => {}),
  ideuy: vi.fn(),
  gem15: vi.fn(),
  glo: { cota: 100.1239 },
}));
vi.mock('@/lib/db/cache', () => ({
  cacheGet: async () => null, cacheSet, claveHash: async (...x: string[]) => x.join('|'),
}));
vi.mock('@/lib/auth/apiGuard', () => ({ requiereTopoDe: async () => null }));
vi.mock('@/lib/elevacion/proveedores/ideuy', () => ({ grillaIdeUy: ideuy }));
vi.mock('@/lib/elevacion/proveedores/gem15', () => ({ grillaGem15: gem15 }));
// El GLO-30 de respaldo: un tile de 1° con una ladera pareja.
vi.mock('geotiff', () => ({
  fromUrl: async () => ({
    getImage: async () => ({
      getBoundingBox: () => [-57, -33, -56, -32],
      getWidth: () => 3600, getHeight: () => 3600, getGDALNoData: () => null,
      readRasters: async ({ window: [x0, y0, x1, y1] }: { window: [number, number, number, number] }) => {
        const banda = new Float32Array((x1 - x0) * (y1 - y0));
        for (let i = 0; i < banda.length; i++) banda[i] = glo.cota + (i % (x1 - x0));
        return [banda];
      },
    }),
  }),
}));

import { GET } from '@/app/api/dem/route';

const UN_DIA = 60 * 60 * 24;
const pedir = async (w: number, s: number) => {
  const q = new URLSearchParams({
    w: String(w), s: String(s), e: String(w + 0.01), n: String(s + 0.01), cols: '10', rows: '10',
  });
  const r = await GET(new Request(`https://app.test/api/dem?${q}`));
  return await r.json() as { fuente: string; elev: Array<number | null>; paso_fuente_m?: number };
};
const guardadoPor = () => cacheSet.mock.calls.at(-1)![2];

beforeEach(() => { cacheSet.mockClear(); ideuy.mockReset(); gem15.mockReset(); gem15.mockResolvedValue(null); });

describe('un predio en Uruguay', () => {
  it('SALE DEL MODELO NACIONAL, CON MILÍMETROS Y GUARDADO UN MES', async () => {
    ideuy.mockResolvedValue({
      elev: Float32Array.from({ length: 100 }, (_, i) => 50 + i * 0.0123),
      pasoFuenteM: 2.5, muestreo: 'bilineal',
    });
    const r = await pedir(-56.5, -32.5);
    expect(r.fuente).toBe('ideuy');
    expect(r.paso_fuente_m).toBe(2.5);
    expect(r.elev[1]).toBe(50.012);
    // Vecinos a 1,2 cm: a 10 cm los primeros cinco serían todos iguales.
    expect(new Set(r.elev).size).toBe(100);
    expect(guardadoPor()).toBe(30 * UN_DIA);
  });

  it('SI EL SERVIDOR DEL PAÍS SE CAE SALE EL GLOBAL, Y SE GUARDA UNA HORA', async () => {
    ideuy.mockRejectedValue(new Error('IDE Uruguay contestó 503'));
    expect((await pedir(-56.5, -32.5)).fuente).toBe('glo30');
    expect(guardadoPor()).toBe(60 * 60);
  });

  it('SI ES QUE AHÍ NO HAY HOJAS, EL GLOBAL ES EL BUENO Y SE GUARDA UN MES', async () => {
    ideuy.mockResolvedValue(null);
    expect((await pedir(-56.5, -32.5)).fuente).toBe('glo30');
    expect(guardadoPor()).toBe(30 * UN_DIA);
  });
});

describe('GEM-15, entre las nacionales y GLO-30', () => {
  const quince = { elev: new Float32Array(100).fill(640), pasoFuenteM: 15, muestreo: 'bilineal' };

  it('SAN MARCOS SIERRAS SALE DE GEM-15, CON SU CRÉDITO Y GUARDADO UN MES', async () => {
    gem15.mockResolvedValue(quince);
    const r = await pedir(-64.65, -30.79);
    expect(r).toMatchObject({ fuente: 'gem15', paso_fuente_m: 15 });
    expect((r as unknown as { atribucion: string }).atribucion).toContain('This dataset is produced by Google');
    expect(guardadoPor()).toBe(30 * UN_DIA);
  });

  it('donde hay un modelo nacional ni se pide', async () => {
    ideuy.mockResolvedValue({ elev: new Float32Array(100).fill(50), pasoFuenteM: 2.5 });
    expect((await pedir(-56.5, -32.5)).fuente).toBe('ideuy');
    expect(gem15).not.toHaveBeenCalled();
  });

  it('SI NO CONTESTA SALE GLO-30 POR UNA HORA; SI AHÍ NO HAY, POR UN MES', async () => {
    gem15.mockRejectedValue(new Error('GEM-15 contestó 503'));
    expect((await pedir(-56.5, -32.5)).fuente).toBe('glo30');
    expect(guardadoPor()).toBe(60 * 60);
    gem15.mockResolvedValue(null);
    expect((await pedir(-56.5, -32.5)).fuente).toBe('glo30');
    expect(guardadoPor()).toBe(30 * UN_DIA);
  });

  it('reemplazando a un nacional caído también dura una hora', async () => {
    ideuy.mockRejectedValue(new Error('503'));
    gem15.mockResolvedValue(quince);
    expect((await pedir(-56.5, -32.5)).fuente).toBe('gem15');
    expect(guardadoPor()).toBe(60 * 60);
  });
});

describe('el relieve global', () => {
  it('TAMBIÉN VIAJA AL MILÍMETRO: A 10 CM LA LADERA ERA UNA ESCALERA', async () => {
    ideuy.mockResolvedValue(null);
    const r = await pedir(-56.5, -32.5);
    expect(r.elev.every(v => v != null && Math.abs(v * 1000 - Math.round(v * 1000)) < 1e-6)).toBe(true);
    expect(r.elev.some(v => Math.abs(v! * 10 - Math.round(v! * 10)) > 1e-3)).toBe(true);
  });

  it('NO SIRVE EL GLO-30 QUE QUEDÓ GUARDADO ANTES DE GEM-15', async () => {
    ideuy.mockResolvedValue(null);
    await pedir(-56.5, -32.5);
    expect(cacheSet.mock.calls.at(-1)![0]).toMatch(/^dem4\|/);
  });
});

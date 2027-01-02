import { beforeEach, describe, expect, it, vi } from 'vitest';

/**
 * Los pines se leen en una consulta aparte para que la bitácora abra aunque ésa
 * falle. Acá se prueba esa promesa con una base de mentira; que la consulta ande
 * contra la de verdad sólo se ve con sesión.
 */
let pines: { data: unknown; error: unknown };
const PROYECTOS = [{ id: 'p1', nombre: 'Uno', mojones: [] }, { id: 'p2', nombre: 'Dos', mojones: [] }];

vi.mock('server-only', () => ({}));
vi.mock('@/lib/auth/plan', () => ({ getPlan: vi.fn() }));
vi.mock('@/lib/db/server', () => ({
  createSupabaseServerClient: async () => ({
    schema: () => ({ from: () => ({ select: () => ({
      order: async () => ({ data: PROYECTOS, error: null }),
      not: async () => pines,
    }) }) }),
  }),
}));

import { leerProyectosDeBitacora } from '@/lib/bitacoraServidor';

const PIN = { id: 'x', lat: -31.9, lng: -65, nombre: 'Represa', mirar: { que: 'represa', desde: '2027-01-02' } };
beforeEach(() => { pines = { data: [{ id: 'p2', pines: [PIN] }], error: null }; });

describe('los predios de la bitácora', () => {
  it('cada predio trae sus puntos, y el que no tiene, ninguno', async () => {
    const [uno, dos] = await leerProyectosDeBitacora();
    expect(uno!.aVer).toEqual([]);
    expect(dos!.aVer.map(p => p.nombre)).toEqual(['Represa']);
  });

  it('SI LOS PINES NO SE PUEDEN LEER, LA BITÁCORA ABRE IGUAL', async () => {
    pines = { data: null, error: { message: 'no anda' } };
    const r = await leerProyectosDeBitacora();
    expect(r.map(p => p.nombre)).toEqual(['Uno', 'Dos']);
    expect(r.every(p => p.aVer.length === 0)).toBe(true);
  });
});

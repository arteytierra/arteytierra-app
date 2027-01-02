import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ComoVieneElAgua } from '@/components/ComoVieneElAgua';
import { ComoVieneLaVegetacion } from '@/components/ComoVieneLaVegetacion';
import { resolver } from '@/hooks/useSatelite';
import { obtenerEspejo } from '@/lib/satelite';
import { obtenerVegetacion } from '@/lib/vegetacion';

// Sólo se simula quién pregunta: la ruta, el candado y la pantalla son los de verdad.
vi.mock('server-only', () => ({}));
vi.mock('@/lib/auth/plan', () => ({ getPlan: async () => 'semilla' }));
vi.mock('@/lib/db/server', () => ({
  createSupabaseServerClient: async () => ({ auth: { getUser: async () => ({ data: { user: { id: 'u' } } }) } }),
}));

import { GET as rutaAgua } from '@/app/api/satelite/route';
import { GET as rutaVegetacion } from '@/app/api/satelite/vegetacion/route';

/** La bitácora es de cualquier cuenta y el satélite no: Semilla llega hasta acá. */
const contesta = (status: number, cuerpo: unknown) =>
  vi.stubGlobal('fetch', vi.fn(async () => Response.json(cuerpo, { status })));
afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });

describe('el satélite en una cuenta que no lo tiene incluido', () => {
  it('DICE QUÉ PLAN LO TRAE Y ENLAZA, una sola vez para los dos bloques', async () => {
    vi.stubEnv('SATELITE_ENABLED', 'true');
    vi.stubGlobal('fetch', vi.fn(async (url: string) => {
      const ruta = url.startsWith('/api/satelite/vegetacion') ? rutaVegetacion : rutaAgua;
      return ruta(new Request('http://localhost' + url));
    }));
    const agua = await resolver(obtenerEspejo('p'), 'x');
    const vegetacion = await resolver(obtenerVegetacion('p'), 'x');
    expect(agua).toEqual({ estado: 'plan', plan: 'personal' });
    expect(vegetacion).toEqual({ estado: 'plan', plan: 'personal' });
    if (agua.estado !== 'plan' || vegetacion.estado !== 'plan') return;
    const html = renderToStaticMarkup(createElement(ComoVieneElAgua, { pedido: agua }));
    expect(html).toContain('incluidos en el plan Personal');
    // El mensaje pelado de la ruta no llega a la pantalla.
    expect(html).not.toContain('Esta función está incluida');
    expect(html).toContain('href="/suscribir?plan=personal&amp;periodo=anual"');
    expect(renderToStaticMarkup(createElement(ComoVieneLaVegetacion, { pedido: vegetacion }))).toBe('');
  });

  it('un 403 sin plan, o con uno que no existe, sigue siendo una falla', async () => {
    for (const cuerpo of [{ error: 'No.' }, { error: 'No.', plan_minimo: 'toString' }]) {
      contesta(403, cuerpo);
      expect(await resolver(obtenerEspejo('p'), 'x')).toEqual({ estado: 'error', mensaje: 'No.' });
    }
  });

  it('apagado no dibuja nada', async () => {
    contesta(404, {});
    expect(await resolver(obtenerEspejo('p'), 'x')).toEqual({ estado: 'no_hay' });
  });
});

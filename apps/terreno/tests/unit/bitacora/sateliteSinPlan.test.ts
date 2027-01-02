import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ComoVieneElAgua } from '@/components/ComoVieneElAgua';
import { ComoVieneLaVegetacion } from '@/components/ComoVieneLaVegetacion';
import { resolver } from '@/hooks/useSatelite';
import { obtenerEspejo } from '@/lib/satelite';
import { obtenerVegetacion } from '@/lib/vegetacion';

/** La bitácora es de cualquier cuenta y el satélite no: Semilla llega hasta acá. */
const contesta = (status: number, cuerpo: unknown) =>
  vi.stubGlobal('fetch', vi.fn(async () => Response.json(cuerpo, { status })));
afterEach(() => { vi.unstubAllGlobals(); });

const SIN_PLAN = { error: 'Esta función está incluida en el plan Personal.', plan_minimo: 'personal' };

describe('el satélite en una cuenta que no lo tiene incluido', () => {
  it('DICE QUÉ PLAN LO TRAE Y ENLAZA, una sola vez para los dos bloques', async () => {
    contesta(403, SIN_PLAN);
    const agua = await resolver(obtenerEspejo('p'), 'x');
    const vegetacion = await resolver(obtenerVegetacion('p'), 'x');
    expect(agua).toEqual({ estado: 'plan', plan: 'personal' });
    expect(vegetacion).toEqual({ estado: 'plan', plan: 'personal' });
    if (agua.estado !== 'plan' || vegetacion.estado !== 'plan') return;
    const html = renderToStaticMarkup(createElement(ComoVieneElAgua, { pedido: agua }));
    expect(html).toContain('incluidos en el plan Personal');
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

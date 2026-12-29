/**
 * Lo que hay que cumplir para poder pedirle el pronóstico a MET Norway.
 *
 * Son condiciones del servicio y ninguna da error si se rompe: el pronóstico
 * sigue saliendo hasta el día en que bloquean la aplicación, sin aviso.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const cacheSet = vi.hoisted(() => vi.fn());
vi.mock('@/lib/db/cache', () => ({ cacheGet: async () => null, cacheSet }));

import {
  ATRIBUCION_DEL_CORREO, ATRIBUCION_PRONOSTICO, DERIVADO_PRONOSTICO, LICENCIA_PRONOSTICO,
} from '@/lib/pronostico';
import { traerPronostico } from '@/lib/pronosticoServidor';

const pedido = vi.fn();
const RAIZ = join(process.cwd(), '..', '..');

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubGlobal('fetch', pedido);
  pedido.mockImplementation(async () => new Response(JSON.stringify({
    properties: {
      meta: { updated_at: '2026-12-28T05:00:00Z' },
      timeseries: [{ time: '2026-12-28T12:00:00Z', data: { instant: { details: { air_temperature: 20 } } } }],
    },
  })));
});

async function loPedido(): Promise<{ url: URL; agente: string }> {
  await traerPronostico(-31.4201234, -64.1888888, 425.6);
  const [url, opciones] = pedido.mock.calls[0] as [string, { headers: Record<string, string> }];
  return { url: new URL(url), agente: opciones.headers['User-Agent']! };
}

describe('cómo se presenta', () => {
  it('dice qué app es y deja una página donde encontrar con quién hablar', async () => {
    const { agente } = await loPedido();
    expect(agente).toMatch(/^acequia\/\d/);
    const contacto = new URL(/\+(https:\/\/[^)]+)\)/.exec(agente)![1]!);

    // acequia.app y app.acequia.app contestan un 404 en blanco: están detrás
    // del portón. La página tiene que ser del sitio, existir y decir cómo.
    expect(contacto.hostname).toBe('arteytierra.org');
    expect(contacto.pathname.startsWith('/acequia')).toBe(false);
    const pagina = join(RAIZ, 'apps', 'web', 'app', contacto.pathname, 'page.tsx');
    expect(existsSync(pagina), pagina).toBe(true);
    expect(readFileSync(pagina, 'utf8')).toContain('mailto:');
  });

  it('no manda un correo de nadie', async () => {
    expect((await loPedido()).agente).not.toContain('@');
  });
});

describe('cómo pide', () => {
  it('por https y con cuatro decimales como mucho', async () => {
    const { url } = await loPedido();
    expect(url.protocol).toBe('https:');
    for (const eje of ['lat', 'lon']) {
      expect(url.searchParams.get(eje)!.split('.')[1]!.length).toBeLessThanOrEqual(4);
    }
  });

  it('guarda la respuesta tres horas, para no repetir el mismo pedido', async () => {
    await loPedido();
    expect(cacheSet).toHaveBeenCalledOnce();
    expect(cacheSet.mock.calls[0]![2]).toBeGreaterThanOrEqual(3 * 60 * 60);
  });
});

describe('qué dice de dónde salió', () => {
  it('nombra a MET Norway, enlaza la licencia y aclara qué calculó acequia', () => {
    for (const parte of [ATRIBUCION_PRONOSTICO, LICENCIA_PRONOSTICO.url, DERIVADO_PRONOSTICO]) {
      expect(ATRIBUCION_DEL_CORREO).toContain(parte);
    }
    expect(ATRIBUCION_DEL_CORREO.endsWith('.')).toBe(true);
  });

  it('la pantalla dice las mismas tres cosas', () => {
    const fuente = readFileSync(join(process.cwd(), 'components', 'LoQueViene.tsx'), 'utf8');
    for (const parte of ['t(pronostico.atribucion)', 'href={LICENCIA_PRONOSTICO.url}', 't(DERIVADO_PRONOSTICO)']) {
      expect(fuente).toContain(parte);
    }
  });
});

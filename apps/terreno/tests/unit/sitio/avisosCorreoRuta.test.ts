/**
 * La ruta que contesta qué lluvias hay que avisar.
 *
 * Devuelve predios de otra gente y no tiene sesión que mirar, así que lo primero
 * que se prueba es a quién no le contesta.
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { RUTA_AVISOS, type RespuestaDeAvisos } from '@arteytierra/config/avisos-lluvia';
import { CABECERA_FIRMA, firmarPedido } from '@arteytierra/config/firma-interna';
import { esExenta } from '@/lib/porton-rutas';

const pronostico = vi.hoisted(() => vi.fn());
const admin = vi.hoisted(() => vi.fn());
vi.mock('@/lib/db/admin', () => ({ adminClient: admin }));
vi.mock('@/lib/pronosticoServidor', () => ({ traerPronostico: pronostico }));

import { GET } from '@/app/api/avisos-correo/route';

const SECRETO = 'secreto-de-prueba';
const AHORA = new Date('2026-12-26T10:37:00Z');

const fila = (id: string, o: Record<string, unknown> = {}) => ({
  proyecto_id: id, lat: -31.42, lng: -64.18, lluvia_t2_mm: 45, lluvia_t100_mm: 109,
  proyectos: { nombre: `Predio ${id}`, user_id: 'ana', mojones: [{ lat: -31.42, lng: -64.18 }] },
  ...o,
});
const conLluvia = (mm: number) => ({
  pronostico: {
    dias: [{
      fecha: '2026-12-28', lluvia_mm: mm, tmin_c: 15, tmax_c: 25, viento_max_ms: 4,
      paso_max_h: 1, incompleto: false,
    }],
  },
  falla: null,
});

/** Una base que contesta lo mismo a cualquier filtro. */
function base(tablas: Record<string, { data: unknown; error?: { message: string }; count?: number }>) {
  admin.mockReturnValue({
    schema: () => ({
      from: (t: string) => {
        const r = { error: null, count: null, ...tablas[t] };
        const q: Record<string, unknown> = { then: (ok: (v: unknown) => unknown) => Promise.resolve(r).then(ok) };
        for (const m of ['select', 'order', 'limit', 'gte']) q[m] = () => q;
        return q;
      },
    }),
  });
}

async function pedir(firma?: string | null): Promise<{ status: number; cuerpo: RespuestaDeAvisos }> {
  const headers: Record<string, string> = {};
  const f = firma === undefined ? await firmarPedido(RUTA_AVISOS, SECRETO) : firma;
  if (f) headers[CABECERA_FIRMA] = f;
  const res = await GET(new Request(`https://app.test${RUTA_AVISOS}`, { headers }));
  return { status: res.status, cuerpo: await res.json() as RespuestaDeAvisos };
}

beforeEach(() => {
  vi.resetAllMocks();
  vi.useFakeTimers({ now: AHORA, toFake: ['Date'] });
  vi.stubEnv('SUPABASE_SERVICE_ROLE_KEY', SECRETO);
  vi.stubEnv('PRONOSTICO_ENABLED', 'true');
  vi.stubEnv('AVISOS_CORREO_ENABLED', 'true');
  vi.spyOn(console, 'error').mockImplementation(() => {});
});

describe('a quién le contesta', () => {
  it('sin firma válida no abre la base', async () => {
    for (const firma of [null, 'cualquier-cosa', await firmarPedido('/api/otra', SECRETO)]) {
      expect((await pedir(firma)).status).toBe(401);
    }
    expect(admin).not.toHaveBeenCalled();
  });

  it('el portón la sigue tapando', () => {
    expect(esExenta(RUTA_AVISOS)).toBe(false);
  });

  it('con cualquiera de las dos banderas apagada lo dice y no abre la base', async () => {
    for (const bandera of ['PRONOSTICO_ENABLED', 'AVISOS_CORREO_ENABLED']) {
      vi.stubEnv(bandera, '');
      expect(await pedir()).toEqual({ status: 200, cuerpo: { habilitado: false } });
      vi.stubEnv(bandera, 'true');
    }
    expect(admin).not.toHaveBeenCalled();
  });
});

describe('qué contesta', () => {
  it('la oración terminada, el día para leer y de quién es el predio', async () => {
    base({ avisos_correo: { data: [fila('a')], count: 1 }, avisos_correo_enviados: { data: [] } });
    pronostico.mockResolvedValue(conLluvia(62.5));
    const { cuerpo } = await pedir();
    expect(cuerpo).toMatchObject({
      habilitado: true, quedan: 0,
      predios: [{
        proyecto_id: 'a', user_id: 'ana', nombre: 'Predio a', estado: 'revisado',
        avisos: [{ fecha: '2026-12-28', dia: 'lun 28 dic', clase: 'lluvia' }],
      }],
    });
    const texto = JSON.stringify(cuerpo);
    expect(texto).toMatch(/62,5\smm/);
    // Sin estas tres cosas el dato no se puede usar: de quién es, con qué
    // licencia y que lo calculado encima no es de ellos.
    expect(texto).toContain('MET Norway');
    expect(texto).toContain('creativecommons.org/licenses/by/4.0');
    expect(texto).toContain('los calcula acequia');
    expect(texto).not.toMatch(/\{\w+\}/);
  });

  it('lo ya avisado de un predio no calla al de al lado', async () => {
    base({
      avisos_correo: { data: [fila('a'), fila('b')], count: 2 },
      avisos_correo_enviados: { data: [{ proyecto_id: 'a', fecha: '2026-12-28', clase: 'lluvia' }] },
    });
    pronostico.mockResolvedValue(conLluvia(62.5));
    const { cuerpo } = await pedir();
    expect(cuerpo.habilitado && cuerpo.predios.map(p => p.avisos.length)).toEqual([0, 1]);
  });

  it('un predio que se mudó no se compara con la lluvia del lugar viejo', async () => {
    base({
      avisos_correo: {
        data: [
          fila('lejos', { lat: -38 }),
          fila('sin', { proyectos: { nombre: 'x', user_id: 'ana', mojones: [] } }),
        ],
        count: 2,
      },
      avisos_correo_enviados: { data: [] },
    });
    const { cuerpo } = await pedir();
    expect(cuerpo.habilitado && cuerpo.predios.map(p => p.estado)).toEqual(['mudado', 'mudado']);
    expect(pronostico).not.toHaveBeenCalled();
  });

  it('con el servicio caído deja de insistir, y no dice que revisó', async () => {
    const filas = Array.from({ length: 12 }, (_, i) => fila(String(i)));
    base({ avisos_correo: { data: filas, count: 15 }, avisos_correo_enviados: { data: [] } });
    pronostico.mockResolvedValue({ pronostico: null, falla: { mensaje: 'x', status: 503 } });
    const { cuerpo } = await pedir();
    if (!cuerpo.habilitado) throw new Error('tenía que estar habilitado');
    expect(cuerpo.predios).toHaveLength(12);
    expect(new Set(cuerpo.predios.map(p => p.estado))).toEqual(new Set(['sin_pronostico']));
    expect(pronostico).toHaveBeenCalledTimes(4);
    expect(cuerpo.quedan).toBe(3);
  });

  it('sin saber qué se avisó no contesta: saldría todo de nuevo', async () => {
    base({
      avisos_correo: { data: [fila('a')], count: 1 },
      avisos_correo_enviados: { data: null, error: { message: 'no hay tabla' } },
    });
    expect((await pedir()).status).toBe(500);
    expect(pronostico).not.toHaveBeenCalled();
  });
});

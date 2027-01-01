import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ACEQUIA_PREGUNTAS_MES } from '@arteytierra/config/acequia';
import type { InformeData } from '@/lib/informe';
import type { Plan } from '@/lib/entitlements';

const askClaude = vi.fn();
const tomarPregunta = vi.fn();
const getPlan = vi.fn();
vi.mock('server-only', () => ({}));
vi.mock('@arteytierra/ia/claude', () => ({ askClaude: (o: unknown) => askClaude(o) }));
vi.mock('@/lib/asistente/cupo', () => ({ tomarPregunta: () => tomarPregunta() }));
vi.mock('@/lib/auth/plan', () => ({ getPlan: () => getPlan() }));
vi.mock('@/lib/auth/session', () => ({ getCurrentUser: async () => ({ id: 'u' }) }));
vi.mock('@/lib/bitacoraServidor', () => ({ leerBitacoraDelProyecto: async () => [] }));
vi.mock('@/lib/rateLimit', () => ({ limitar: () => true }));
vi.mock('@/lib/idiomaRuta', () => ({
  decirEnLaRuta: async (f: (t: (s: string, d?: Record<string, unknown>) => string) => string) =>
    f((s, d = {}) => s.replace(/\{(\w+)\}/g, (_, k: string) => String(d[k]))),
}));

import { BASE_PARA_PREGUNTAR, faltaParaPreguntar } from '@/lib/asistente/base';
import { POST } from '@/app/api/asistente/route';

const VACIO = { nombre: 'P', fecha: '2027-01-01', mojones: [] } as unknown as InformeData;
const con = (x: Record<string, unknown>) => ({ ...VACIO, ...x }) as InformeData;
const CUATRO = { clima: {}, topo: {}, suelo: {}, represa: {} };
const nombres = (i: InformeData, p: Plan) => faltaParaPreguntar(i, p).map(x => x.nombre);

describe('qué falta para preguntar', () => {
  it('EL UMBRAL ES CLIMA, RELIEVE, SUELO Y AGUA, y nada más', () => {
    expect(nombres(VACIO, 'personal')).toEqual(['clima', 'relieve', 'suelo', 'agua']);
    expect(nombres(con(CUATRO), 'personal')).toEqual([]);
  });

  it('con tres de los cuatro dice cuál es el que falta', () => {
    for (const [campo, nombre] of [['clima', 'clima'], ['topo', 'relieve'], ['suelo', 'suelo'], ['represa', 'agua']]) {
      expect(nombres(con({ ...CUATRO, [campo!]: undefined }), 'estudio')).toEqual([nombre]);
    }
  });

  it('para el agua alcanza una; una captación sin resultado no es agua', () => {
    const sin = { ...CUATRO, represa: undefined };
    expect(nombres(con({ ...sin, captacion: { resultado: {} } }), 'personal')).toEqual([]);
    expect(nombres(con({ ...sin, riego: {} }), 'personal')).toEqual([]);
    expect(nombres(con({ ...sin, captacion: { superficies: [] } }), 'personal')).toEqual(['agua']);
  });

  it('A NINGÚN PLAN SE LE PIDE LO QUE NO PUEDE CORRER: el cupo que se le ofrece se puede usar', () => {
    expect(ACEQUIA_PREGUNTAS_MES.semilla).toBeGreaterThan(0);
    expect(nombres(con({ metricas: { area_ha: 20 } }), 'semilla')).toEqual(['clima']);
    expect(nombres(con({ metricas: { area_ha: 0.3 } }), 'semilla')).toEqual(['clima', 'relieve']);
  });

  it('cada pieza que falta se puede abrir', () => {
    for (const p of BASE_PARA_PREGUNTAR) expect(p.abre.length, p.nombre).toBeGreaterThan(0);
  });
});

describe('LA PUERTA ESTÁ EN LA RUTA, no sólo en la pantalla', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv('ASISTENTE_ENABLED', 'true');
    getPlan.mockResolvedValue('personal');
    tomarPregunta.mockResolvedValue({ ok: true, devolver: async () => {} });
    askClaude.mockResolvedValue('hola');
  });
  const pedir = (informe: unknown) => POST(new Request('http://x/api/asistente', {
    method: 'POST', body: JSON.stringify({ informe, pregunta: '¿alcanza el agua?' }),
  }));

  it('sin base dice qué falta, no toca el cupo y no llama al modelo', async () => {
    const res = await pedir(con({ clima: {}, topo: {}, suelo: {} }));
    expect(res.status).toBe(422);
    expect((await res.json() as { error: string }).error).toContain('falta calcular: agua.');
    expect(tomarPregunta).not.toHaveBeenCalled();
    expect(askClaude).not.toHaveBeenCalled();
  });

  it('un cuerpo armado a mano con cualquier cosa tampoco pasa', async () => {
    for (const malo of ['si', 7, [], { clima: null }]) expect((await pedir(malo)).status).toBe(422);
    expect(askClaude).not.toHaveBeenCalled();
  });
});

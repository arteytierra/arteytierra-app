import { describe, it, expect, vi, beforeEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { ACEQUIA_LIBRE, ACEQUIA_PREGUNTAS_MES } from '@arteytierra/config/acequia';

const rpc = vi.fn();
const getPlan = vi.fn();
vi.mock('server-only', () => ({}));
vi.mock('@/lib/db/admin', () => ({ adminClient: () => ({ schema: () => ({ rpc }) }) }));
vi.mock('@/lib/auth/plan', () => ({ getPlan: (id: string) => getPlan(id) }));

import { planConMasPreguntas, tomarPregunta } from '@/lib/asistente/cupo';

const decir = (c: Awaited<ReturnType<typeof tomarPregunta>>) => {
  if (c.ok) throw new Error('tenía cupo');
  const t = (s: string, d: Record<string, unknown> = {}) => s.replace(/\{(\w+)\}/g, (_, k: string) => String(d[k]));
  return (c.decir as unknown as (f: typeof t) => string)(t);
};

beforeEach(() => { rpc.mockReset(); getPlan.mockReset(); });

describe('el tope mensual de preguntas', () => {
  it('son los números que decidió Jonatan el 31/12/2026', () => {
    expect(ACEQUIA_PREGUNTAS_MES).toEqual({ semilla: 15, personal: 150, profesional: 400, estudio: 400 });
  });

  it('le pasa a la base el tope del plan de quien pregunta', async () => {
    getPlan.mockResolvedValue('personal');
    rpc.mockResolvedValue({ data: true, error: null });
    expect((await tomarPregunta('u1')).ok).toBe(true);
    expect(rpc).toHaveBeenCalledWith('contar_pregunta', { p_user_id: 'u1', p_tope: 150 });
  });

  it('pasado el tope no se pregunta, y dice cuántas da el plan que sigue', async () => {
    getPlan.mockResolvedValue('semilla');
    rpc.mockResolvedValue({ data: false, error: null });
    const c = await tomarPregunta('u1');
    expect(c).toMatchObject({ ok: false, status: 429 });
    expect(decir(c)).toMatch(/las 15 preguntas.*con Personal son 150/);
  });

  it('a quien ya tiene el tope más alto no se le ofrece un plan que no da más', async () => {
    expect(planConMasPreguntas('personal')).toBe('profesional');
    expect(planConMasPreguntas('profesional')).toBeNull();
    getPlan.mockResolvedValue('estudio');
    rpc.mockResolvedValue({ data: false, error: null });
    expect(decir(await tomarPregunta('u1'))).not.toMatch(/ con /);
  });

  it('SI LA BASE FALLA NO SE GASTA; sin la migración sigue como antes', async () => {
    getPlan.mockResolvedValue('semilla');
    rpc.mockResolvedValue({ data: null, error: { code: '57014' } });
    expect(await tomarPregunta('u1')).toMatchObject({ ok: false, status: 502 });
    rpc.mockResolvedValue({ data: null, error: { code: 'PGRST202' } });
    expect((await tomarPregunta('u1')).ok).toBe(true);
  });

  it('una pregunta sin respuesta se devuelve', async () => {
    getPlan.mockResolvedValue('semilla');
    rpc.mockResolvedValue({ data: true, error: null });
    const c = await tomarPregunta('u1');
    if (c.ok) await c.devolver();
    expect(rpc).toHaveBeenLastCalledWith('devolver_pregunta', { p_user_id: 'u1' });
  });

  it('LAS DOS RUTAS CUENTAN, antes de llamar al modelo', () => {
    for (const r of ['asistente', 'guia']) {
      const ruta = readFileSync(`app/api/${r}/route.ts`, 'utf8');
      const toma = ruta.indexOf('await tomarPregunta(user.id)');
      expect(toma, r).toBeGreaterThan(0);
      expect(toma, r).toBeLessThan(ruta.indexOf('await askClaude('));
      expect(ruta.split('cupo.devolver()').length - 1, r).toBe(2);
    }
  });

  it('la vidriera dice el tope y no promete de más', () => {
    const { etiqueta, salvedad } = ACEQUIA_LIBRE.find(l => l.id === 'asistente')!;
    for (const n of Object.values(ACEQUIA_PREGUNTAS_MES)) expect(salvedad).toContain(String(n));
    expect(`${etiqueta} ${salvedad}`).not.toMatch(/ilimitad|sin límite/i);
  });

  it('contar es una sola sentencia y nadie la llama desde afuera', () => {
    const sql = readFileSync('../../supabase/migrations/0076_terreno_tope_asistente.sql', 'utf8');
    expect(sql).toContain('WHERE u.preguntas < p_tope');
    expect(sql).toContain('FUNCTION terreno.contar_pregunta(uuid, integer) FROM PUBLIC, anon, authenticated');
    expect(sql).toContain('FUNCTION terreno.devolver_pregunta(uuid) FROM PUBLIC, anon, authenticated');
  });
});

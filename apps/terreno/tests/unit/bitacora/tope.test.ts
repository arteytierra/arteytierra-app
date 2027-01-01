import { describe, it, expect, vi, beforeEach } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { ACEQUIA_BITACORA_SEMILLA, ACEQUIA_LIBRE } from '@arteytierra/config/acequia';

const getPlan = vi.fn();
const select = vi.fn();
vi.mock('server-only', () => ({}));
vi.mock('@/lib/auth/plan', () => ({ getPlan: (id: string) => getPlan(id) }));
vi.mock('@/lib/db/server', () => ({
  createSupabaseServerClient: async () => ({ schema: () => ({ from: () => ({ select }) }) }),
}));

import { usoDeBitacora } from '@/lib/bitacoraServidor';
import { llegoAlTope } from '@/lib/bitacoraCliente';

const MIGRACIONES = '../../supabase/migrations';
const sql = (() => {
  const n = readdirSync(MIGRACIONES).filter(x => x.endsWith('.sql')).sort().reverse()
    .find(x => readFileSync(`${MIGRACIONES}/${x}`, 'utf8').includes('FUNCTION terreno.limite_bitacora()'));
  return readFileSync(`${MIGRACIONES}/${n}`, 'utf8');
})();

beforeEach(() => { getPlan.mockReset(); select.mockReset(); });

describe('el tope de la bitácora en Semilla', () => {
  it('SE APLICA DONDE SE GUARDA, y con el número del catálogo', () => {
    expect(sql).toContain('BEFORE INSERT ON terreno.bitacora');
    expect(sql).toContain(`tope    constant integer := ${ACEQUIA_BITACORA_SEMILLA};`);
    expect(sql).toContain('IF n >= tope THEN');
  });

  it('sólo alcanza a Semilla, y cuenta la cuenta entera y no un predio', () => {
    expect(sql).toContain("terreno.plan_vigente(v_dueno) <> 'semilla'");
    expect(sql).toContain('WHERE p.user_id = v_dueno');
  });

  it('no borra ni oculta: no toca lo guardado ni frena editar', () => {
    const sentencias = sql.split('\n').filter(l => !l.trimStart().startsWith('--')).join('\n');
    expect(sentencias).not.toMatch(/\b(DELETE|UPDATE|POLICY)\b/);
  });

  it('bloquea antes de contar, o dos teléfonos juntos se pasan', () => {
    expect(sql.indexOf('pg_advisory_xact_lock')).toBeGreaterThan(0);
    expect(sql.indexOf('pg_advisory_xact_lock')).toBeLessThan(sql.indexOf('SELECT count(*)'));
  });

  it('la pantalla reconoce el rechazo que escribe la base', () => {
    const mensaje = /RAISE EXCEPTION '([^']+)'/.exec(sql)![1]!;
    expect(llegoAlTope({ message: mensaje })).toBe(true);
    expect(llegoAlTope({ message: 'new row violates check constraint' })).toBe(false);
    expect(llegoAlTope(null)).toBe(false);
  });

  it('un plan pago no lleva la cuenta; si no se pudo contar, decide la base', async () => {
    getPlan.mockResolvedValue('personal');
    expect(await usoDeBitacora('u')).toBeNull();
    expect(select).not.toHaveBeenCalled();
    getPlan.mockResolvedValue('semilla');
    select.mockResolvedValue({ count: 7, error: null });
    expect(await usoDeBitacora('u')).toEqual({ hechas: 7, tope: ACEQUIA_BITACORA_SEMILLA });
    select.mockResolvedValue({ count: null, error: { code: 'x' } });
    expect(await usoDeBitacora('u')).toBeNull();
  });

  it('la vidriera dice el límite', () => {
    const b = ACEQUIA_LIBRE.find(l => l.id === 'bitacora')!;
    expect(b.salvedad).toContain(`${ACEQUIA_BITACORA_SEMILLA} anotaciones en Semilla`);
  });
});

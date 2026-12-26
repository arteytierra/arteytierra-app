/**
 * Qué lluvia amerita un correo, y cuándo ya se avisó.
 *
 * La decisión de si una lluvia es grande la prueba `pronostico.test.ts`. Acá se
 * prueba lo que agrega el correo, y sobre todo que con los dos números guardados
 * se decida lo mismo que con la serie entera: si no, la pantalla diría una cosa y
 * el correo otra de la misma tormenta.
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import {
  avisosCorreoHabilitados, avisosPorMandar, estaAlDia, hoyEn, sigueEnSuLugar, umbralesDe,
  DIAS_DE_ANTICIPACION, GRAVEDAD, HORAS_SIN_REVISAR,
} from '@/lib/avisosCorreo';
import { can, PLANES } from '@/lib/entitlements';
import { evaluarPronostico, type DiaPronosticado } from '@/lib/pronostico';

/** Una Gumbel de μ = 40 mm y β = 15 mm, con las recurrencias que publica `climaExtremos`. */
const mmDe = (T: number) => Math.round((40 - 15 * Math.log(-Math.log(1 - 1 / T))) * 10) / 10;
const TORMENTA = {
  metodo: '', p24h_max_registrada: 120,
  recurrencias: [2, 5, 10, 25, 50, 100].map(T => ({ periodo_retorno: T, mm: mmDe(T) })),
};
const UMBRALES = umbralesDe(TORMENTA)!;
const HOY = '2026-12-26';

const dia = (fecha: string, lluvia_mm: number, o: Partial<DiaPronosticado> = {}): DiaPronosticado => ({
  fecha, lluvia_mm, tmin_c: 15, tmax_c: 25, viento_max_ms: 4, paso_max_h: 1, incompleto: false, ...o,
});
const mandar = (
  dias: DiaPronosticado[], enviados: Parameters<typeof avisosPorMandar>[0]['enviados'] = [],
) => avisosPorMandar({ dias, umbrales: UMBRALES, hoy: HOY, enviados }).map(a => `${a.fecha} ${a.clase}`);

describe('los dos números guardados', () => {
  it('son la lluvia de 2 años y la de 100', () => {
    expect(UMBRALES).toEqual({ lluvia_t2_mm: mmDe(2), lluvia_t100_mm: mmDe(100) });
  });

  it('alcanzan para decidir lo mismo que la serie entera', () => {
    for (let mm = 1; mm <= 200; mm += 0.5) {
      const dias = [dia('2026-12-27', mm)];
      const pantalla = evaluarPronostico(dias, {
        tormenta: TORMENTA, heladas: { umbral_c: 0 } as never,
      });
      const correo = avisosPorMandar({ dias, umbrales: UMBRALES, hoy: HOY, enviados: [] });
      expect(correo, `${mm} mm`).toEqual(pantalla);
    }
  });

  it('sin los dos bordes de la curva no hay nada que guardar', () => {
    expect(umbralesDe({ recurrencias: [{ periodo_retorno: 2, mm: 45 }] })).toBeNull();
    expect(umbralesDe({
      recurrencias: [{ periodo_retorno: 2, mm: 0 }, { periodo_retorno: 100, mm: 0 }],
    })).toBeNull();
  });
});

describe('cuándo se manda', () => {
  const grande = mmDe(5);

  it('de hoy hasta el último día de anticipación, y no más lejos', () => {
    const dias = ['2026-12-25', '2026-12-26', '2026-12-27', '2026-12-29', '2026-12-30']
      .map(f => dia(f, grande));
    expect(DIAS_DE_ANTICIPACION).toBe(3);
    expect(mandar(dias)).toEqual(['2026-12-26 lluvia', '2026-12-27 lluvia', '2026-12-29 lluvia']);
  });

  it('una lluvia que acá es común no se avisa, ni una helada', () => {
    expect(mandar([dia('2026-12-27', mmDe(2) - 5), dia('2026-12-28', 0, { tmin_c: -6 })])).toEqual([]);
  });

  it('la misma tormenta se avisa una sola vez', () => {
    expect(mandar([dia('2026-12-27', grande)], [{ fecha: '2026-12-27', clase: 'lluvia' }])).toEqual([]);
  });

  it('salvo que empeore', () => {
    expect(mandar([dia('2026-12-27', mmDe(25))], [{ fecha: '2026-12-27', clase: 'lluvia' }]))
      .toEqual(['2026-12-27 lluvia_fuerte']);
  });

  it('si afloja no se manda otro', () => {
    expect(mandar([dia('2026-12-27', grande)], [{ fecha: '2026-12-27', clase: 'lluvia_extrema' }]))
      .toEqual([]);
  });

  it('lo avisado de un día no tapa la tormenta de otro', () => {
    expect(mandar([dia('2026-12-28', grande)], [{ fecha: '2026-12-27', clase: 'lluvia_extrema' }]))
      .toEqual(['2026-12-28 lluvia']);
  });

  it('un día con huecos no se avisa', () => {
    expect(mandar([dia('2026-12-27', grande, { incompleto: true })])).toEqual([]);
  });
});

describe('de qué día se habla', () => {
  it('«hoy» es el del predio, no el del servidor', () => {
    const ahora = new Date('2026-12-26T01:30:00Z');
    expect(hoyEn(-64.2, ahora)).toBe('2026-12-25');
    expect(hoyEn(0, ahora)).toBe('2026-12-26');
    expect(hoyEn(174.8, new Date('2026-12-26T13:00:00Z'))).toBe('2026-12-27');
  });
});

describe('dónde valen los números', () => {
  const guardado = { lat: -31.42, lng: -64.18 };
  it('mover un mojón no los invalida, mudar el predio sí', () => {
    expect(sigueEnSuLugar(guardado, { lat: -31.43, lng: -64.16 })).toBe(true);
    expect(sigueEnSuLugar(guardado, { lat: -31.42, lng: -65.18 })).toBe(false);
    expect(sigueEnSuLugar(guardado, { lat: -34.6, lng: -64.18 })).toBe(false);
  });
});

describe('si el predio está cubierto', () => {
  const AHORA = Date.parse('2026-12-26T12:00:00Z');
  const hace = (h: number) => new Date(AHORA - h * 3_600_000).toISOString();

  it('recién prendido sí, aunque no haya una primera revisión', () => {
    expect(estaAlDia({ activado_en: hace(3), revisado_en: null }, AHORA)).toBe(true);
  });
  it('dos días después sin ninguna, no', () => {
    expect(estaAlDia({ activado_en: hace(HORAS_SIN_REVISAR + 1), revisado_en: null }, AHORA)).toBe(false);
  });
  it('cuenta desde la última revisión y no desde que se prendió', () => {
    expect(estaAlDia({ activado_en: hace(900), revisado_en: hace(25) }, AHORA)).toBe(true);
    expect(estaAlDia({ activado_en: hace(900), revisado_en: hace(75) }, AHORA)).toBe(false);
  });
});

describe('las banderas', () => {
  afterEach(() => vi.unstubAllEnvs());
  it('hacen falta las dos, y cualquier otra cosa es apagado', () => {
    for (const [pronostico, correo, prendido] of [
      ['true', 'true', true], ['true', '', false], ['', 'true', false], ['true', '1', false],
    ] as const) {
      vi.stubEnv('PRONOSTICO_ENABLED', pronostico);
      vi.stubEnv('AVISOS_CORREO_ENABLED', correo);
      expect(avisosCorreoHabilitados(), `${pronostico}/${correo}`).toBe(prendido);
    }
  });
});

describe('de qué planes', () => {
  // La tarea diaria no mira el plan porque el pronóstico lo tienen todos. Si un
  // día deja de ser así, tiene que mirarlo: si no, le seguiría escribiendo a
  // quien ya no puede abrir la pantalla.
  it('de todos, porque el pronóstico es de todos', () => {
    for (const plan of PLANES) expect(can(plan, 'analisis.clima'), plan).toBe(true);
  });
});

describe('la base dice lo mismo', () => {
  const sql = readFileSync(join(
    dirname(fileURLToPath(import.meta.url)), '..', '..', '..', '..', '..',
    'supabase', 'migrations', '0074_terreno_avisos_correo.sql',
  ), 'utf8');

  it('acepta exactamente las clases que se mandan', () => {
    const lista = /CHECK \(clase IN \(([^)]+)\)\)/.exec(sql)?.[1] ?? '';
    expect([...lista.matchAll(/'(\w+)'/g)].map(m => m[1]).sort()).toEqual(Object.keys(GRAVEDAD).sort());
  });

  it('nadie puede escribir desde el navegador cuándo se revisó', () => {
    const permisos = [...sql.matchAll(/GRANT ([^;]+)\s+ON terreno\.avisos_correo TO authenticated;/g)]
      .map(m => m[1]!);
    expect(permisos.length).toBe(3);
    for (const p of permisos) expect(p).not.toMatch(/revisado_en|activado_en|\bALL\b/);
    // Sin columnas nombradas, un INSERT o un UPDATE las abarca a todas.
    for (const p of permisos) if (/INSERT|UPDATE/.test(p)) expect(p).toMatch(/\([^)]+\)/);
  });
});

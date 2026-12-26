import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';
import { HANDLERS } from '@/lib/jobs/handlers';
import {
  MAX_HORAS_ENTRE_CORRIDAS,
  VENTANAS,
  haciaAdelante,
  haciaAtras,
  type Ventana,
} from '@/lib/jobs/ventanas';

/**
 * Las tareas programadas.
 *
 * Cuatro estuvieron meses escritas y sin horario, y una era la que ejecuta los
 * borrados de cuenta que promete `/privacidad`. No fallaba nada: simplemente no
 * corrían. Desde el 26/12/2026 los horarios viven todos en `vercel.json`.
 */

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..', '..');
const TAREAS = Object.keys(HANDLERS).sort();
const { crons } = JSON.parse(readFileSync(join(REPO, 'apps', 'web', 'vercel.json'), 'utf8')) as {
  crons: Array<{ path: string; schedule: string }>;
};
const WORKFLOW = readFileSync(join(REPO, '.github', 'workflows', 'cron.yml'), 'utf8');
const DOC = readFileSync(join(REPO, 'docs', 'CRON_JOBS.md'), 'utf8');

describe('cada tarea tiene horario', () => {
  it('las de vercel.json son exactamente las que existen, una vez cada una', () => {
    expect(crons.map((c) => c.path.replace('/api/cron/', '')).sort()).toEqual(TAREAS);
  });

  /**
   * El plan de Vercel que usamos acepta como mucho una corrida por día. Con una
   * expresión más seguida no avisa: el deploy falla, y el sitio se queda en la
   * versión anterior con todo aparentemente bien.
   */
  it('ninguna corre más de una vez por día', () => {
    for (const c of crons) {
      const [minuto, hora, dia, mes, diaSemana] = c.schedule.split(' ');
      expect(Number(minuto), c.path).toBeGreaterThanOrEqual(0);
      expect(Number(minuto), c.path).toBeLessThan(60);
      expect(Number(hora), c.path).toBeGreaterThanOrEqual(0);
      expect(Number(hora), c.path).toBeLessThan(24);
      expect(mes, c.path).toBe('*');
      // Vercel no acepta día del mes y día de la semana a la vez.
      expect([dia, diaSemana], c.path).toContain('*');
    }
  });

  /** Si alguien le devuelve el horario al de GitHub, cada tarea corre dos veces. */
  it('el de GitHub quedó sólo para correr una a mano, y las ofrece todas', () => {
    expect(WORKFLOW).not.toMatch(/^\s*schedule:/m);
    const opciones = [...WORKFLOW.matchAll(/^\s+- ([a-z][a-z0-9-]+)$/gm)].map((m) => m[1]!);
    expect(opciones.sort()).toEqual(TAREAS);
  });

  it('la documentación las nombra a todas', () => {
    for (const t of TAREAS) expect(DOC, t).toContain(`| \`${t}\` |`);
  });
});

describe('nadie queda entre dos corridas', () => {
  const HORA = 60 * 60 * 1000;
  const BASE = Date.UTC(2027, 0, 1, 12);
  /** El peor caso: un día corre apenas empieza la hora y al otro cuando termina. */
  const CORRIDAS = Array.from({ length: 12 }, (_, d) => BASE + d * 24 * HORA + (d % 2) * 59 * 60_000);

  const adentro = (t: number, r: { desde: string; hasta: string }) =>
    t >= Date.parse(r.desde) && t <= Date.parse(r.hasta);

  const diarias: Array<[string, Ventana]> = [
    ['reserva', VENTANAS.reserva],
    ['primer cobro', VENTANAS.primerCobro],
    ['clase de mañana', VENTANAS.claseManana],
  ];

  it.each(diarias)('%s: todas reciben su aviso, caigan a la hora que caigan', (_, v) => {
    for (let t = BASE + 72 * HORA; t < BASE + 200 * HORA; t += 7 * 60_000) {
      const veces = CORRIDAS.filter((c) => adentro(t, haciaAdelante(v, c))).length;
      expect(veces, new Date(t).toISOString()).toBeGreaterThanOrEqual(1);
    }
  });

  it('carrito: lo mismo mirando para atrás', () => {
    for (let t = BASE + 72 * HORA; t < BASE + 200 * HORA; t += 7 * 60_000) {
      const veces = CORRIDAS.filter((c) => adentro(t, haciaAtras(VENTANAS.carrito, c))).length;
      expect(veces, new Date(t).toISOString()).toBeGreaterThanOrEqual(1);
    }
  });

  it('una ventana de 24 horas justas dejaba gente afuera', () => {
    const vieja = { desde: 12, hasta: 36 };
    const perdidas = [];
    for (let t = BASE + 72 * HORA; t < BASE + 200 * HORA; t += 7 * 60_000) {
      if (!CORRIDAS.some((c) => adentro(t, haciaAdelante(vieja, c)))) perdidas.push(t);
    }
    expect(perdidas.length).toBeGreaterThan(0);
  });

  it('las ventanas diarias son más anchas que la separación entre corridas', () => {
    for (const [nombre, v] of [...diarias, ['carrito', VENTANAS.carrito] as [string, Ventana]]) {
      expect(v.hasta - v.desde, nombre).toBeGreaterThan(MAX_HORAS_ENTRE_CORRIDAS);
    }
  });

  /** «Hoy» termina donde empieza «mañana»: una clase no recibe los dos juntos. */
  it('hoy y mañana no se pisan ni dejan un hueco', () => {
    expect(VENTANAS.claseHoy.hasta).toBe(VENTANAS.claseManana.desde);
    expect(VENTANAS.claseHoy.desde).toBe(0);
  });
});

/**
 * Ninguna acción del panel se conforma con que haya una sesión.
 *
 * Una server action es una dirección pública: que el botón esté en `/admin` no
 * la protege, y las del panel escriben con el cliente que se saltea las
 * políticas de la base. Hasta el 31/12/2026 las de los avisos de venta y las de
 * las clases en vivo pedían `requireUser`, o sea cualquiera con cuenta.
 *
 * Se recorren las que el panel importa y no una lista escrita a mano, así una
 * nueva entra sola.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const base = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const leer = (ruta: string) => readFileSync(join(base, ruta), 'utf8');

/** Las que no escriben nada: cerrar la propia sesión y refrescar una página. */
const SIN_PERMISO_A_PROPOSITO = new Set(['logoutAction', 'revalidateCourse']);

function accionesDelPanel(): Array<{ archivo: string; accion: string }> {
  const vistas = new Map<string, { archivo: string; accion: string }>();
  for (const carpeta of ['app/(admin)', 'components/admin', 'components/webhooks']) {
    for (const nombre of readdirSync(join(base, carpeta), { recursive: true }) as string[]) {
      if (!/\.tsx?$/.test(nombre)) continue;
      const fuente = leer(join(carpeta, nombre));
      for (const m of fuente.matchAll(/import\s+\{([^}]*)\}\s+from\s+'@\/([^']+)'/g)) {
        const archivo = [`${m[2]}.ts`, `${m[2]}/index.ts`].find((r) => existsSync(join(base, r)));
        if (!archivo || !/^(\s*\/\*[\s\S]*?\*\/)?\s*['"]use server['"]/.test(leer(archivo))) continue;
        for (const parte of m[1]!.split(',')) {
          const accion = parte.trim().split(' as ')[0]!;
          if (accion && !accion.startsWith('type ')) vistas.set(`${archivo}#${accion}`, { archivo, accion });
        }
      }
    }
  }
  return [...vistas.values()];
}

/** El cuerpo de la función, hasta la siguiente exportada. */
function cuerpo(archivo: string, accion: string): string | null {
  const fuente = leer(archivo);
  const desde = fuente.search(new RegExp(`export async function ${accion}\\b`));
  if (desde < 0) return null;
  const hasta = fuente.indexOf('\nexport ', desde + 1);
  return fuente.slice(desde, hasta < 0 ? undefined : hasta);
}

describe('las acciones del panel piden ser del equipo', () => {
  const acciones = accionesDelPanel();

  it('las encuentra', () => {
    expect(acciones.length).toBeGreaterThan(50);
    expect(acciones.map((a) => a.accion)).toEqual(
      expect.arrayContaining(['createWebhookEndpointAction', 'upsertLiveSessionAction', 'cancelLiveSessionAction']),
    );
  });

  it('todas llaman a requireStaff o requireAdmin', () => {
    const abiertas = acciones
      .filter(({ accion }) => !SIN_PERMISO_A_PROPOSITO.has(accion))
      .filter(({ archivo, accion }) => {
        const texto = cuerpo(archivo, accion);
        return texto !== null && !/await require(Staff|Admin)\(/.test(texto);
      })
      .map(({ archivo, accion }) => `${archivo}: ${accion}`);
    expect(abiertas).toEqual([]);
  });
});

const rechazo = new Error('NEXT_REDIRECT');
const clienteAdmin = vi.fn();
vi.mock('server-only', () => ({}));
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));
vi.mock('@/lib/audit', () => ({ recordAudit: vi.fn() }));
vi.mock('@/lib/auth/session', () => ({
  requireUser: async () => ({ id: 'u1', role: 'customer' }),
  requireStaff: async () => { throw rechazo; },
}));
vi.mock('@/lib/db/admin', () => ({ createSupabaseAdminClient: clienteAdmin }));

describe('a quien sólo tiene cuenta lo sacan antes de tocar la base', () => {
  beforeEach(() => clienteAdmin.mockReset());

  it('avisos de venta', async () => {
    const a = await import('@/lib/webhooks-out/actions');
    const datos = new FormData();
    datos.set('label', 'x');
    datos.set('url', 'https://ajeno.test/x');
    datos.set('events', '*');
    await expect(a.createWebhookEndpointAction(datos)).rejects.toBe(rechazo);
    await expect(a.toggleWebhookEndpointAction('1')).rejects.toBe(rechazo);
    await expect(a.deleteWebhookEndpointAction('1')).rejects.toBe(rechazo);
    await expect(a.redeliverWebhookAction('1')).rejects.toBe(rechazo);
    expect(clienteAdmin).not.toHaveBeenCalled();
  });

  it('clases en vivo', async () => {
    const a = await import('@/lib/live/actions');
    const clase = { title: 'x', scheduled_at: '2027-01-01T12:00:00Z', duration_min: 60 };
    await expect(a.upsertLiveSessionAction(clase)).rejects.toBe(rechazo);
    await expect(a.cancelLiveSessionAction('1')).rejects.toBe(rechazo);
    expect(clienteAdmin).not.toHaveBeenCalled();
  });
});

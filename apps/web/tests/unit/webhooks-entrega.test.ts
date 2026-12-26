import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';

/**
 * La entrega de los webhooks salientes.
 *
 * Antes cada aviso quedaba en una cola que se vaciaba cada diez minutos. La
 * tarea pasó a correr una vez por día, y sin este cambio una venta se habría
 * avisado al día siguiente.
 */

type Fila = Record<string, unknown>;
const tablas: Record<string, Fila[]> = {};

/** Lo justo del cliente de Supabase para esta cola: filtros, altas y cambios. */
function consulta(tabla: string) {
  const filas = (tablas[tabla] ??= []);
  const filtros: Array<(f: Fila) => boolean> = [];
  let accion: (() => Fila[]) | null = null;
  const q = {
    select: () => q,
    order: () => q,
    limit: () => q,
    eq: (c: string, v: unknown) => (filtros.push((f) => f[c] === v), q),
    in: (c: string, vs: unknown[]) => (filtros.push((f) => vs.includes(f[c])), q),
    lte: (c: string, v: string) => (filtros.push((f) => String(f[c]) <= v), q),
    insert: (nuevas: Fila[]) => {
      accion = () => {
        const altas = nuevas.map((n, i) => ({ attempts: 0, ...n, id: `e${filas.length + i + 1}` }));
        filas.push(...altas);
        return altas;
      };
      return q;
    },
    update: (cambio: Fila) => {
      accion = () => {
        const tocadas = filas.filter((f) => filtros.every((x) => x(f)));
        for (const f of tocadas) Object.assign(f, cambio);
        return tocadas;
      };
      return q;
    },
    correr: () => (accion ? accion() : filas.filter((f) => filtros.every((x) => x(f)))),
    maybeSingle: async () => ({ data: q.correr()[0] ?? null, error: null }),
    then: (ok: (r: { data: Fila[]; error: null }) => unknown) => ok({ data: q.correr(), error: null }),
  };
  return q;
}

vi.mock('@/lib/db/admin', () => ({
  createSupabaseAdminClient: () => ({ schema: () => ({ from: consulta }) }),
}));

const pendientes: Array<() => Promise<void>> = [];
const hayPedido = { valor: true };
vi.mock('next/server', () => ({
  after: (t: () => Promise<void>) => {
    if (!hayPedido.valor) throw new Error('`after` was called outside a request scope');
    pendientes.push(t);
  },
}));

const { dispatchWebhook, processWebhookQueue } = await import('@/lib/webhooks-out');

const buzon = vi.fn();
const entregas = () => tablas.webhook_deliveries!;

beforeEach(() => {
  tablas.webhook_endpoints = [
    { id: 'a', url: 'https://a.test/x', secret: 's', enabled: true, events: ['order.paid'], consecutive_failures: 0 },
    { id: 'b', url: 'https://b.test/x', secret: 's', enabled: true, events: ['certificate.issued'], consecutive_failures: 0 },
  ];
  tablas.webhook_deliveries = [];
  pendientes.length = 0;
  hayPedido.valor = true;
  buzon.mockReset().mockResolvedValue(new Response('ok', { status: 200 }));
  vi.stubGlobal('fetch', buzon);
});
afterEach(() => vi.unstubAllGlobals());

describe('la primera entrega sale en el momento', () => {
  it('después de contestar, y sólo a quien se suscribió', async () => {
    dispatchWebhook('order.paid', { order_id: '1' });
    expect(buzon).not.toHaveBeenCalled();

    for (const t of pendientes) await t();
    expect(buzon).toHaveBeenCalledOnce();
    expect(buzon.mock.calls[0]![0]).toBe('https://a.test/x');
    expect(entregas()).toMatchObject([{ endpoint_id: 'a', status: 'success', attempts: 1 }]);
  });

  it('sin nadie suscripto no guarda ni manda nada', async () => {
    dispatchWebhook('scholarship.approved', {});
    for (const t of pendientes) await t();
    expect(entregas()).toEqual([]);
    expect(buzon).not.toHaveBeenCalled();
  });

  it('fuera de un pedido también sale', async () => {
    hayPedido.valor = false;
    dispatchWebhook('order.paid', { order_id: '1' });
    await vi.waitFor(() => expect(entregas()).toMatchObject([{ status: 'success' }]));
  });

  /** La tarea diaria puede correr en ese mismo instante: no es suya todavía. */
  it('la tarea diaria no manda dos veces lo que se está entregando', async () => {
    let soltar = () => {};
    buzon.mockImplementationOnce(() => new Promise((r) => { soltar = () => r(new Response('ok')); }));
    dispatchWebhook('order.paid', { order_id: '1' });
    const enCurso = pendientes[0]!();
    await vi.waitFor(() => expect(buzon).toHaveBeenCalledOnce());

    expect(await processWebhookQueue()).toEqual({ processed: 0, failed: 0 });
    soltar();
    await enCurso;
    expect(buzon).toHaveBeenCalledOnce();
  });
});

describe('lo que falla queda para la tarea diaria', () => {
  it('reintenta al otro día y anota que salió', async () => {
    buzon.mockResolvedValueOnce(new Response('caído', { status: 503 }));
    dispatchWebhook('order.paid', { order_id: '1' });
    for (const t of pendientes) await t();
    expect(entregas()).toMatchObject([{ status: 'retrying', attempts: 1, last_response_status: 503 }]);

    vi.useFakeTimers({ now: Date.now() + 24 * 3600 * 1000, toFake: ['Date'] });
    expect(await processWebhookQueue()).toEqual({ processed: 1, failed: 0 });
    vi.useRealTimers();
    expect(entregas()).toMatchObject([{ status: 'success', attempts: 2 }]);
  });

  it('al sexto intento deja de insistir', async () => {
    buzon.mockResolvedValue(new Response('no', { status: 500 }));
    dispatchWebhook('order.paid', { order_id: '1' });
    for (const t of pendientes) await t();
    vi.useFakeTimers({ toFake: ['Date'] });
    for (let dia = 1; dia <= 7; dia++) {
      vi.setSystemTime(Date.now() + 24 * 3600 * 1000);
      await processWebhookQueue();
    }
    vi.useRealTimers();
    expect(entregas()).toMatchObject([{ status: 'dead', attempts: 6 }]);
    expect(buzon).toHaveBeenCalledTimes(6);
  });
});

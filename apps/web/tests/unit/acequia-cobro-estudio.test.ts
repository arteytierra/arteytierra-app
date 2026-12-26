/**
 * El recorrido de la compra de Estudio, de punta a punta y sin salir de acá.
 *
 * Estudio cuesta 40 o 400 dólares y no tiene prueba: se cobra el día que se
 * contrata. Nada de esto se puede ensayar en producción sin mover plata, así
 * que lo que se verifica es lo que sale hacia Mercado Pago y PayPal —el
 * importe, el período, la ausencia de prueba— y lo que se hace con lo que
 * vuelve. Los dos proveedores y la base están simulados; el código es el que
 * corre en producción.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ACEQUIA_PLANS } from '@arteytierra/config/acequia';

const { mpCreate, base, correos } = vi.hoisted(() => ({
  mpCreate: vi.fn(),
  base: {
    /** Lo que devuelve cada lectura de `suscripciones`. */
    fila: null as Record<string, unknown> | null,
    escrituras: [] as Array<{ tabla: string; tipo: string; valores: Record<string, unknown> }>,
    usuario: { id: 'u-1', email: 'comprador@example.com' } as { id: string; email: string } | null,
  },
  correos: [] as Array<{ template: string; vars: Record<string, unknown> }>,
}));

vi.mock('mercadopago', () => ({
  MercadoPagoConfig: class {},
  PreApproval: class { create = mpCreate; },
}));

vi.mock('@supabase/supabase-js', () => ({
  createClient: () => ({
    auth: { getUser: async () => ({ data: { user: base.usuario }, error: null }) },
  }),
}));

vi.mock('@/lib/email', () => ({
  sendTransactional: async (a: { template: string; vars: Record<string, unknown> }) => {
    correos.push({ template: a.template, vars: a.vars });
    return { id: null, status: 'sent' };
  },
}));

vi.mock('@/lib/db/admin', () => {
  const tabla = (nombre: string) => {
    const lectura = {
      eq: () => lectura,
      is: () => lectura,
      maybeSingle: async () => ({
        data: nombre === 'suscripciones' ? base.fila : null,
        error: null,
      }),
    };
    const escribir = (tipo: string) => (valores: Record<string, unknown>) => {
      base.escrituras.push({ tabla: nombre, tipo, valores });
      return Object.assign(Promise.resolve({ error: null }), { eq: async () => ({ error: null }) });
    };
    return { select: () => lectura, upsert: escribir('upsert'), update: escribir('update') };
  };
  return {
    createSupabaseAdminClient: () => ({
      schema: () => ({ from: tabla }),
      auth: { admin: { getUserById: async () => ({ data: { user: { email: 'comprador@example.com' } } }) } },
    }),
  };
});

import { POST } from '@/app/api/terreno/checkout/route';
import {
  PRECIO_USD, crearPreapprovalMp, esPlanPago, parseRefMp, seContrataEnLinea,
} from '@/lib/terreno/suscripciones';
import { crearSubscripcionPaypal } from '@/lib/terreno/paypal';
import {
  activarSuscripcionTerreno, cancelarSuscripcionTerreno, renovarSuscripcionTerreno,
} from '@/lib/terreno/fulfillment-suscripcion';
import { renderTemplate } from '@/lib/email/templates';

const enVenta = ACEQUIA_PLANS.estudio.selfCheckout;
const pedidos: Array<{ url: string; cuerpo: Record<string, any> }> = []; // eslint-disable-line @typescript-eslint/no-explicit-any

beforeEach(() => {
  vi.stubEnv('ACEQUIA_PAYMENTS_ENABLED', 'true');
  vi.stubEnv('ACEQUIA_PAYMENTS_TEST_EMAILS', '');
  // Prendida a propósito: con la prueba apagada, que Estudio no la tenga no
  // demostraría nada.
  vi.stubEnv('ACEQUIA_TRIAL_ENABLED', 'true');
  vi.stubEnv('ACEQUIA_ARS_PER_USD', '1520');
  vi.stubEnv('MP_ACCESS_TOKEN', 'token-de-ensayo');
  vi.stubEnv('PAYPAL_CLIENT_ID', 'id-de-ensayo');
  vi.stubEnv('PAYPAL_CLIENT_SECRET', 'secreto-de-ensayo');
  vi.stubEnv('PAYPAL_ENV', 'sandbox');
  vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'https://ensayo.invalid');
  vi.stubEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY', 'anon-de-ensayo');
  base.fila = null;
  base.escrituras.length = 0;
  correos.length = 0;
  pedidos.length = 0;
  mpCreate.mockReset().mockResolvedValue({ init_point: 'https://mp.invalid/pagar' });
  vi.stubGlobal('fetch', async (url: string, init?: RequestInit) => {
    const crudo = typeof init?.body === 'string' ? init.body : '';
    pedidos.push({ url, cuerpo: crudo.startsWith('{') ? JSON.parse(crudo) : {} });
    const cuerpo = url.endsWith('/oauth2/token') ? { access_token: 't' }
      : url.endsWith('/catalogs/products') ? { id: 'PROD-1' }
        : url.endsWith('/billing/plans') ? { id: 'P-1' }
          : { links: [{ rel: 'approve', href: 'https://paypal.invalid/aprobar' }] };
    return new Response(JSON.stringify(cuerpo), { status: 200 });
  });
});

afterEach(() => {
  ACEQUIA_PLANS.estudio.selfCheckout = enVenta;
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

const compra = { plan: 'estudio', userId: 'u-1', email: 'comprador@example.com', siteUrl: 'https://acequia.app' } as const;

function pedir(cuerpo: Record<string, unknown>) {
  return POST(new Request('https://arteytierra.org/api/terreno/checkout', {
    method: 'POST',
    headers: { authorization: 'Bearer sesion', origin: 'https://app.acequia.app' },
    body: JSON.stringify(cuerpo),
  }) as never);
}

describe('lo que sale hacia el proveedor', () => {
  it('Mercado Pago: el precio del catálogo en pesos, todos los meses y desde hoy', async () => {
    await crearPreapprovalMp({ ...compra, periodo: 'mensual' });
    const { body } = mpCreate.mock.calls[0]![0];
    expect(body.auto_recurring).toEqual({
      frequency: 1, frequency_type: 'months', currency_id: 'ARS',
      transaction_amount: ACEQUIA_PLANS.estudio.monthlyUsd! * 1520,
    });
    expect(body.reason).toBe('Acequia Estudio (mensual)');
    // Sin `start_date` el primer cobro es hoy, que es lo que anuncia la pantalla.
    expect(body.auto_recurring).not.toHaveProperty('start_date');
  });

  it('Mercado Pago: el anual se cobra una vez cada doce meses', async () => {
    await crearPreapprovalMp({ ...compra, periodo: 'anual' });
    const { auto_recurring: r } = mpCreate.mock.calls[0]![0].body;
    expect(r.frequency).toBe(12);
    expect(r.transaction_amount).toBe(ACEQUIA_PLANS.estudio.annualUsd! * 1520);
  });

  it('PayPal: el plan nace con el precio del catálogo y sin ciclo de prueba', async () => {
    await crearSubscripcionPaypal({ ...compra, periodo: 'mensual' });
    const plan = pedidos.find((p) => p.url.endsWith('/billing/plans'))!.cuerpo;
    expect(plan.name).toBe('Acequia Estudio (mensual)');
    expect(plan.billing_cycles).toHaveLength(1);
    expect(plan.billing_cycles[0]).toMatchObject({
      tenure_type: 'REGULAR',
      frequency: { interval_unit: 'MONTH', interval_count: 1 },
      pricing_scheme: { fixed_price: { value: String(ACEQUIA_PLANS.estudio.monthlyUsd), currency_code: 'USD' } },
    });
    // El importe va en la clave del caché: si mañana cambia el precio, no se
    // reusa el plan de PayPal que sigue cobrando el viejo.
    const guardado = base.escrituras.find((e) => String(e.valores.clave).includes('estudio'))!;
    expect(guardado.valores.clave).toBe(`sandbox:estudio_mensual_u${ACEQUIA_PLANS.estudio.monthlyUsd}_t0_acequia_v2`);
  });

  it('los dos llevan una referencia que el webhook sabe leer', async () => {
    await crearPreapprovalMp({ ...compra, periodo: 'anual' });
    await crearSubscripcionPaypal({ ...compra, periodo: 'anual' });
    const esperado = { userId: 'u-1', plan: 'estudio', periodo: 'anual', trialDays: 0 };
    expect(parseRefMp(mpCreate.mock.calls[0]![0].body.external_reference)).toEqual(esperado);
    const alta = pedidos.find((p) => p.url.endsWith('/billing/subscriptions'))!.cuerpo;
    expect(parseRefMp(alta.custom_id)).toEqual(esperado);
  });
});

describe('vender y cobrar son dos preguntas distintas', () => {
  it('el checkout acepta Estudio sólo si el catálogo dice que se vende solo', async () => {
    ACEQUIA_PLANS.estudio.selfCheckout = false;
    expect(seContrataEnLinea('estudio')).toBe(false);
    // Con una suscripción viva: rechazar tiene que pasar ANTES de cerrarla, o
    // la persona se queda sin el plan que tenía y sin el que quería.
    base.fila = { plan: 'personal', estado: 'activa', provider: 'mercadopago', provider_ref: 'viejo' };
    const rechazo = await pedir({ plan: 'estudio', periodo: 'mensual', provider: 'mercadopago' });
    expect(rechazo.status).toBe(400);
    expect(mpCreate).not.toHaveBeenCalled();
    expect(pedidos).toEqual([]);
    expect(base.escrituras).toEqual([]);

    ACEQUIA_PLANS.estudio.selfCheckout = true;
    base.fila = null;
    for (const provider of ['mercadopago', 'paypal']) {
      const r = await pedir({ plan: 'estudio', periodo: 'mensual', provider });
      expect(r.status, provider).toBe(200);
      expect((await r.json()).url, provider).toMatch(/^https:\/\//);
    }
  });

  it('si el proveedor rechaza la nueva, la suscripción que ya tenía no se toca', async () => {
    // Mercado Pago controla un importe máximo por cobro al crear la suscripción,
    // y Estudio anual es el más alto del catálogo.
    ACEQUIA_PLANS.estudio.selfCheckout = true;
    base.fila = { plan: 'personal', estado: 'activa', provider: 'mercadopago', provider_ref: 'viejo' };
    mpCreate.mockRejectedValue(new Error('monto fuera de rango'));
    const callar = vi.spyOn(console, 'error').mockImplementation(() => {});
    const r = await pedir({ plan: 'estudio', periodo: 'anual', provider: 'mercadopago' });
    callar.mockRestore();
    expect(r.status).toBe(502);
    expect((await r.json()).error).toMatch(/tu plan sigue como estaba\. Probá con PayPal/);
    expect(pedidos).toEqual([]);
    expect(base.escrituras).toEqual([]);
  });

  it('si sale bien, cierra la anterior antes de entregar el enlace', async () => {
    ACEQUIA_PLANS.estudio.selfCheckout = true;
    base.fila = { plan: 'personal', estado: 'activa', provider: 'mercadopago', provider_ref: 'viejo' };
    const r = await pedir({ plan: 'estudio', periodo: 'mensual', provider: 'mercadopago' });
    expect(r.status).toBe(200);
    expect(pedidos.map((p) => [p.url, p.cuerpo.status])).toEqual([
      ['https://api.mercadopago.com/preapproval/viejo', 'cancelled'],
    ]);
    expect(base.escrituras).toHaveLength(1);
    expect(base.escrituras[0]!.valores.cancel_at_period_end).toBe(true);
  });

  it('si no puede cerrar la anterior, no entrega el enlace: serían dos cobros', async () => {
    ACEQUIA_PLANS.estudio.selfCheckout = true;
    base.fila = { plan: 'personal', estado: 'activa', provider: 'mercadopago', provider_ref: 'viejo' };
    vi.stubGlobal('fetch', async () => new Response('', { status: 500 }));
    const callar = vi.spyOn(console, 'error').mockImplementation(() => {});
    const r = await pedir({ plan: 'estudio', periodo: 'mensual', provider: 'mercadopago' });
    callar.mockRestore();
    expect(r.status).toBe(502);
    expect(await r.json()).not.toHaveProperty('url');
    expect(base.escrituras).toEqual([]);
  });

  it('sacarlo de la venta no corta la renovación de quien ya lo paga', () => {
    ACEQUIA_PLANS.estudio.selfCheckout = false;
    expect(esPlanPago('estudio')).toBe(true);
    const ref = JSON.stringify({ user_id: 'u-1', plan: 'estudio', periodo: 'mensual', trial_days: 0 });
    expect(parseRefMp(ref)).not.toBeNull();
  });

  it('un plan que no se paga no pasa por ninguna de las dos', () => {
    for (const v of ['semilla', '', 'estudio_x']) {
      expect(esPlanPago(v), v).toBe(false);
      expect(seContrataEnLinea(v), v).toBe(false);
    }
  });

  it('todo plan pago tiene precio en los dos períodos', () => {
    for (const p of Object.values(ACEQUIA_PLANS)) {
      if (p.monthlyUsd === null) continue;
      expect(PRECIO_USD[p.id as keyof typeof PRECIO_USD]).toEqual({ mensual: p.monthlyUsd, anual: p.annualUsd });
    }
  });
});

describe('lo que se hace con lo que vuelve', () => {
  const alta = {
    userId: 'u-1', plan: 'estudio', periodo: 'mensual', provider: 'mercadopago',
    providerRef: 'pre-1', vigenteHasta: '2027-01-29T00:00:00.000Z',
  } as const;

  it('el alta queda activa y sin prueba, y todavía no cuenta un cobro', async () => {
    await activarSuscripcionTerreno(alta);
    expect(base.escrituras[0]!.valores).toMatchObject({
      plan: 'estudio', estado: 'activa', trial_end: null, first_charge_at: null,
      vigente_hasta: alta.vigenteHasta, cancel_at_period_end: false,
    });
  });

  it('un aviso de alta repetido no borra el primer cobro, y uno nuevo no lo hereda', async () => {
    base.fila = { provider_ref: 'pre-1', first_charge_at: '2026-12-26T12:00:00.000Z' };
    await activarSuscripcionTerreno(alta);
    expect(base.escrituras[0]!.valores.first_charge_at).toBe('2026-12-26T12:00:00.000Z');

    base.fila = { provider_ref: 'otro', first_charge_at: '2026-11-01T12:00:00.000Z' };
    await activarSuscripcionTerreno(alta);
    expect(base.escrituras[1]!.valores.first_charge_at).toBeNull();
  });

  it('el primer pago se cuenta como primer pago y dice dónde se invita', async () => {
    base.fila = { user_id: 'u-1', estado: 'activa', plan: 'estudio', periodo: 'mensual', first_charge_at: null };
    await renovarSuscripcionTerreno({ providerRef: 'pre-1', vigenteHasta: alta.vigenteHasta });
    expect(correos.map((c) => c.template)).toEqual(['terreno-first-charge']);
    expect(correos[0]!.vars.cuentas).toBe(ACEQUIA_PLANS.estudio.seats);

    base.fila = { ...base.fila, first_charge_at: '2026-12-26T12:00:00.000Z' };
    await renovarSuscripcionTerreno({ providerRef: 'pre-1', vigenteHasta: alta.vigenteHasta });
    expect(correos.map((c) => c.template)).toEqual(['terreno-first-charge', 'terreno-renewed']);
  });

  it('pasar de Personal a Estudio no manda el correo de baja', async () => {
    // El checkout ya cerró la anterior y dejó la marca; esto es el aviso del
    // proveedor, que llega mientras la persona está pagando la nueva.
    base.fila = {
      user_id: 'u-1', estado: 'activa', plan: 'personal', periodo: 'mensual',
      vigente_hasta: '2099-01-01T00:00:00.000Z', cancel_at_period_end: true,
    };
    await cancelarSuscripcionTerreno({ providerRef: 'viejo' });
    expect(correos).toEqual([]);

    base.fila = { ...base.fila, cancel_at_period_end: false };
    await cancelarSuscripcionTerreno({ providerRef: 'viejo' });
    expect(correos.map((c) => c.template)).toEqual(['terreno-cancelled']);
  });

  it('el correo del primer cobro nombra las cuentas sólo cuando hay más de una', () => {
    const vars = {
      name: 'Ana', planName: 'Estudio', priceLabel: 'USD 40 por mes',
      nextChargeLabel: '26 de enero de 2027', manageUrl: 'https://app.acequia.app/cuenta',
    };
    const varias = renderTemplate('terreno-first-charge', { ...vars, cuentas: 5 }, 'es');
    expect(varias.html).toContain('<strong>5 cuentas</strong>: la tuya y 4 más');
    expect(varias.text).toContain('5 cuentas: la tuya y 4 más');
    const una = renderTemplate('terreno-first-charge', { ...vars, cuentas: 1 }, 'es');
    expect(una.html).not.toContain('cuentas');
    expect(una.html).not.toContain('<p></p>');
    expect(una.text).not.toMatch(/\n{3,}/);
  });
});

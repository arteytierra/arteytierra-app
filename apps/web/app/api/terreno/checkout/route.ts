import { NextResponse, type NextRequest } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { cancelarPreapprovalMp, crearPreapprovalMp, seContrataEnLinea, esPeriodo, esProveedorPago, pagosAcequiaHabilitados, puedePagarAcequia, type ProveedorPago } from '@/lib/terreno/suscripciones';
import { cancelarSubscripcionPaypal, crearSubscripcionPaypal } from '@/lib/terreno/paypal';
import { cerrarRenovacionPorCambioDePlan, leerSuscripcionTerreno } from '@/lib/terreno/fulfillment-suscripcion';
import { corsAcequia, esOrigenAcequia } from '@/lib/terreno/cors';

export const runtime = 'nodejs';

/**
 * Inicia el checkout de una suscripción de Terreno.
 *
 * Lo llama la app terreno (terreno.arteytierra.org), donde el usuario está
 * logueado, pasando su access token de Supabase (Bearer). Como es el mismo
 * proyecto, el token se valida acá para obtener el user_id/email. Devuelve la
 * URL de pago (PayPal para USD, Mercado Pago para ARS). El webhook asigna el plan.
 */

/**
 * Lo que se contesta cuando el proveedor no dejó empezar.
 *
 * Son dos oraciones enteras y no una con dos huecos, porque la pantalla que las
 * muestra es la de acequia, que las busca tal cual en su catálogo de idiomas.
 */
const NO_SE_INICIO: Record<ProveedorPago, string> = {
  mercadopago: 'Mercado Pago no pudo iniciar este pago. No se cobró nada y tu plan sigue como estaba. Probá con PayPal o escribinos.',
  paypal: 'PayPal no pudo iniciar este pago. No se cobró nada y tu plan sigue como estaba. Probá con Mercado Pago o escribinos.',
};

export function OPTIONS(req: NextRequest) {
  return new NextResponse(null, { status: 204, headers: corsAcequia(req.headers.get('origin'), 'POST, OPTIONS') });
}

export async function POST(req: NextRequest) {
  const headers = corsAcequia(req.headers.get('origin'), 'POST, OPTIONS');
  const origin = req.headers.get('origin');

  // Un solo interruptor manda acá. ACEQUIA_TRIAL_ENABLED decide si el alta lleva
  // 3 días de prueba, no si se puede cobrar: exigirlo también dejaría el checkout
  // en 503 para siempre, porque esa variable vive en otro proyecto de Vercel.
  if (!pagosAcequiaHabilitados()) {
    return NextResponse.json({ error: 'Los pagos todavía no están habilitados.' }, { status: 503, headers });
  }

  if (origin && !esOrigenAcequia(origin)) {
    return NextResponse.json({ error: 'Origen no permitido' }, { status: 403, headers });
  }

  const auth = req.headers.get('authorization') ?? '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
  if (!token) return NextResponse.json({ error: 'No autenticado' }, { status: 401, headers });

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
  const { data: { user }, error } = await supabase.auth.getUser(token);
  if (error || !user) return NextResponse.json({ error: 'Sesión inválida' }, { status: 401, headers });

  // Modo ensayo: durante la prueba de cobro real sólo cobran los correos de la
  // lista. La respuesta es la misma que con los pagos apagados a propósito: quien
  // no está en la lista no tiene por qué enterarse de que hay un ensayo en curso.
  if (!puedePagarAcequia(user.email ?? '')) {
    return NextResponse.json({ error: 'Los pagos todavía no están habilitados.' }, { status: 503, headers });
  }

  const body = await req.json().catch(() => ({}));
  const plan = String(body.plan ?? '');
  const periodo = String(body.periodo ?? '');
  const provider = String(body.provider ?? '');
  if (!seContrataEnLinea(plan) || !esPeriodo(periodo)) {
    return NextResponse.json({ error: 'Plan o período inválido' }, { status: 400, headers });
  }
  if (!esProveedorPago(provider)) {
    return NextResponse.json({ error: 'Proveedor de pago inválido' }, { status: 400, headers });
  }

  const siteUrl = process.env.NEXT_PUBLIC_ACEQUIA_SITE_URL ?? 'https://acequia.app';
  const email = user.email ?? '';

  // Primero se crea la suscripción nueva, después se cierra la anterior y recién
  // entonces se entrega el enlace de pago.
  //
  // Crearla no cobra nada: queda pendiente hasta que la persona la autoriza en
  // el proveedor, y sin el enlace no hay cómo autorizarla. Hasta el 26/12/2026 el
  // orden era el inverso, y si el proveedor rechazaba la nueva la persona se
  // quedaba sin la renovación que tenía y sin el plan que quería. No es un caso
  // raro: Mercado Pago controla un importe máximo por cobro al crearla, distinto
  // en cada país, y los planes anuales son los que más se le acercan.
  let url: string;
  try {
    url = provider === 'mercadopago'
      ? await crearPreapprovalMp({ plan, periodo, userId: user.id, email, siteUrl })
      : await crearSubscripcionPaypal({ plan, periodo, userId: user.id, email, siteUrl });
    if (!url) throw new Error('sin URL de checkout');
  } catch (err) {
    console.error('[terreno checkout]', { plan, periodo, provider }, err);
    return NextResponse.json({ error: NO_SE_INICIO[provider] }, { status: 502, headers });
  }

  // Cambio de plan: se cierra la suscripción que ya existe.
  //
  // Es el camino normal desde el 23/11/2026, no un caso raro: la prueba es sólo
  // de Personal, así que quien quiere Profesional o Estudio llega acá con una
  // suscripción de Personal viva —en prueba o paga—. Si no se cierra, quedan dos
  // vivas en el proveedor y las dos cobran: la de Personal sigue su calendario
  // igual, y el usuario ve dos débitos.
  //
  // Por eso, si el cierre falla, no se entrega el enlace: la nueva queda
  // pendiente y sin autorizar, que no cobra. Es preferible que reintente a que
  // termine pagando dos planes. Las altas manuales (`provider` 'manual', que es
  // lo que deja un código de piloto) no tienen nada que cerrar.
  try {
    const actual = await leerSuscripcionTerreno(user.id);
    const viva = actual
      && actual.estado !== 'cancelada'
      && actual.provider_ref
      && (actual.provider === 'mercadopago' || actual.provider === 'paypal');
    if (viva && actual) {
      if (actual.provider === 'mercadopago') await cancelarPreapprovalMp(actual.provider_ref!);
      else await cancelarSubscripcionPaypal(actual.provider_ref!);
      await cerrarRenovacionPorCambioDePlan(user.id);
    }
  } catch (err) {
    console.error('[terreno checkout cierre previo]', err);
    return NextResponse.json(
      { error: 'No pudimos cerrar tu suscripción actual. Probá de nuevo en un rato.' },
      { status: 502, headers },
    );
  }

  return NextResponse.json({ url }, { headers });
}

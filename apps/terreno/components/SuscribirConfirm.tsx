'use client';

import { formatearNumero } from '@arteytierra/i18n/numeros';
import { useState } from 'react';
import { CreditCard, Wallet, Loader2, ArrowLeft } from 'lucide-react';
import { ACEQUIA_PLANS, ACEQUIA_TRIAL_PLAN, acequiaPlanPrice } from '@arteytierra/config/acequia';
import { iniciarCheckout, type PlanPago, type Periodo, type Proveedor } from '@/lib/suscribir';
import type { EstadoPagos } from '@/lib/estadoPagosDato';
import { useFalla, useLocale, useTextos, useTextosRicos } from '@/lib/contextoIdioma';

const PRECIO_USD: Record<PlanPago, Record<Periodo, number>> = {
  personal:  { mensual: acequiaPlanPrice('personal', 'mensual'),  anual: acequiaPlanPrice('personal', 'anual') },
  profesional: { mensual: acequiaPlanPrice('profesional', 'mensual'), anual: acequiaPlanPrice('profesional', 'anual') },
  estudio:   { mensual: acequiaPlanPrice('estudio', 'mensual'),   anual: acequiaPlanPrice('estudio', 'anual') },
};
const NOMBRE: Record<PlanPago, string> = {
  personal: ACEQUIA_PLANS.personal.name,
  profesional: ACEQUIA_PLANS.profesional.name,
  estudio: ACEQUIA_PLANS.estudio.name,
};

/**
 * Confirmación de la suscripción: dice el precio y qué se cobra hoy.
 *
 * Todo lo que esta pantalla afirma sobre el cobro viene de `pagos`, que lo
 * contestó la web. Antes la cotización del peso estaba escrita acá —1500— y el
 * importe que Mercado Pago iba a cobrar salía de `ACEQUIA_ARS_PER_USD`: dos
 * números para el mismo precio, y el que veía el usuario no era el que se le
 * cobraba.
 *
 * `diasPrueba` llega calculado para ESTE plan y puede ser cero. Desde el
 * 23/11/2026 la prueba es sólo de Personal, así que la pantalla de Profesional
 * tiene que decir que el cobro es hoy: era el mismo tipo de falla que la
 * cotización escrita a mano, prometer una cosa y cobrar otra.
 */
export function SuscribirConfirm({ plan, periodo, pagos, diasPrueba, fechaPrimerCobro }: { plan: PlanPago; periodo: Periodo; pagos: EstadoPagos; diasPrueba: number; fechaPrimerCobro: string }) {
  const t = useTextos();
  const tr = useTextosRicos();
  const locale = useLocale();
  const falla = useFalla();
  const [cargando, setCargando] = useState<Proveedor | null>(null);
  const [error, setError] = useState<string | null>(null);

  const usd = PRECIO_USD[plan][periodo];
  const ars = pagos.arsPorUsd === null ? null : Math.round(usd * pagos.arsPorUsd);
  const sufijo = periodo === 'anual' ? t('/año') : t('/mes');
  // Sólo Estudio trae más de una. Se dice acá, antes de pagar, porque «cinco
  // cuentas» se lee fácil como cinco personas en el mismo predio y no es eso.
  const cuentas = ACEQUIA_PLANS[plan].seats;

  async function pagar(provider: Proveedor) {
    setError(null);
    setCargando(provider);
    try {
      await iniciarCheckout(plan, periodo, provider);
      // iniciarCheckout redirige; si volvemos acá es que algo falló sin throw.
    } catch (e) {
      setError(falla(e, 'No pudimos iniciar el pago.'));
      setCargando(null);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-bone-50 px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <p className="eyebrow mb-2">{t('acequia · Suscripción')}</p>
          <h1 className="font-display text-2xl text-ink-950">{t('Plan {nombre}', { nombre: NOMBRE[plan] })}</h1>
          <p className="text-sm text-ink-700/70 mt-2">
            {periodo === 'anual' ? t('Facturación anual (2 meses gratis)') : t('Facturación mensual')}
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-bone-200 p-6 shadow-paper space-y-4">
          <div className="text-center pb-4 border-b border-bone-200">
            <p className="font-display text-3xl text-ink-950">USD {usd}<span className="text-base text-ink-700/50 font-sans">{sufijo}</span></p>
            {ars !== null && (
              <p className="text-xs text-ink-700/60 mt-1">
                {periodo === 'anual'
                  ? t('o AR$ {ars}/año desde Argentina', { ars: formatearNumero(ars, locale) })
                  : t('o AR$ {ars}/mes desde Argentina', { ars: formatearNumero(ars, locale) })}
              </p>
            )}
            {cuentas > 1 && (
              <p className="mt-4 text-xs leading-relaxed text-ink-700/70">
                {t('Incluye {cuentas} cuentas: la tuya y {invitadas} más, que invitás desde tu cuenta. Cada una tiene sus propios proyectos y no ve los de las demás.', {
                  cuentas, invitadas: cuentas - 1,
                })}
              </p>
            )}
            {diasPrueba > 0 && (
              <div className="mt-4 rounded-lg bg-moss-50 border border-moss-200 px-3 py-2 text-xs text-moss-900">
                {tr('*Hoy: USD 0.* Acceso completo por {dias} días. Primer cobro previsto: {fecha}, salvo cancelación previa.', {
                  dias: diasPrueba, fecha: fechaPrimerCobro,
                }, x => <strong>{x}</strong>)}
              </div>
            )}
            {diasPrueba === 0 && (
              <p className="mt-4 text-xs text-ink-700/60">
                {t('El primer cobro es hoy y la renovación es automática.')}
                {pagos.prueba && plan !== ACEQUIA_TRIAL_PLAN && (
                  <>
                    {' '}{t('La prueba sin cargo es del plan {plan}, que ya trae todo el análisis y todo el diseño; desde ahí podés pasar a este plan cuando quieras.', {
                      plan: ACEQUIA_PLANS[ACEQUIA_TRIAL_PLAN].name,
                    })}
                  </>
                )}
              </p>
            )}
          </div>

          {pagos.pagos ? (
            <p className="text-xs text-ink-700/70 text-center">{t('Elegí cómo pagar:')}</p>
          ) : (
            <p className="rounded-lg bg-bone-100 px-3 py-2 text-center text-xs text-ink-700/70">
              {t('Los cobros están cerrados por ahora. Escribinos y te damos de alta a mano.')}
            </p>
          )}

          <button
            onClick={() => pagar('mercadopago')}
            disabled={cargando !== null || !pagos.pagos}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-[#009EE3] hover:brightness-95 text-white font-medium rounded-lg transition-all disabled:opacity-50 text-sm"
          >
            {cargando === 'mercadopago' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Wallet className="w-4 h-4" />}
            {t('Mercado Pago · Argentina (AR$)')}
          </button>

          <button
            onClick={() => pagar('paypal')}
            disabled={cargando !== null || !pagos.pagos}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-ink-950 hover:bg-moss-800 text-bone-50 font-medium rounded-lg transition-all disabled:opacity-50 text-sm"
          >
            {cargando === 'paypal' ? <Loader2 className="w-4 h-4 animate-spin" /> : <CreditCard className="w-4 h-4" />}
            {t('PayPal · Internacional (USD)')}
          </button>

          {error && (
            <p className="text-sm text-danger-500 bg-danger-500/10 px-3 py-2 rounded-lg">{error}</p>
          )}

          <p className="text-[10px] text-center text-ink-700/45 leading-relaxed">
            {t('La renovación es automática. Podés cancelar antes del primer cobro o más adelante; tu cuenta vuelve a Semilla y conservás tus proyectos.')}
          </p>
          <p className="text-[10px] text-center text-ink-700/45 leading-relaxed">
            {tr('Al suscribirte aceptás los *Términos de Servicio* y la *Política de Privacidad*.', undefined, (x, i) => (
              <a href={i === 0 ? '/terminos' : '/privacidad'} target="_blank" rel="noopener" className="underline hover:text-moss-700">
                {x}
              </a>
            ))}
          </p>
          <p className="text-[10px] text-center text-ink-700/45 leading-relaxed">
            {tr('Tenés diez días corridos para arrepentirte y que te devolvamos el importe: *botón de arrepentimiento*.', undefined, x => (
              <a href="/arrepentimiento" target="_blank" rel="noopener" className="underline hover:text-moss-700">
                {x}
              </a>
            ))}
          </p>
        </div>

        <a href="/canjear" className="mt-4 block text-center text-xs text-moss-700 hover:underline">
          {t('¿Tenés un código de invitación?')}
        </a>
        <a href="/mapa" className="mt-2 flex items-center justify-center gap-1.5 text-xs text-ink-700/60 hover:text-moss-700 transition-colors">
          <ArrowLeft className="w-3.5 h-3.5" /> {t('Volver al mapa')}
        </a>
      </div>
    </div>
  );
}

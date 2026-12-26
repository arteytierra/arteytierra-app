'use client';

import { formatearFechaLarga } from '@arteytierra/i18n/fechas';
import { useState } from 'react';
import {
  ACEQUIA_PLANS,
  ACEQUIA_PLAN_ORDER,
  acequiaTrialDays,
  resolveAcequiaPaidPlan,
  type AcequiaPlanId,
} from '@arteytierra/config/acequia';
import { darDeBajaSuscripcion } from '@/lib/suscribir';
import type { SuscripcionActual } from '@/lib/auth/plan';
import { estadoEfectivo, rotuloEstado, type EstadoEfectivo } from '@/lib/suscripcionEstado';
import { avisoDeFalla } from '@/lib/falla';
import { textos, traducirAviso } from '@/lib/textos';
import { DEFAULT_LOCALE, type Locale } from '@arteytierra/i18n/config';

/**
 * Estado real de la suscripción y baja en un clic.
 *
 * La baja cancela la renovación en Mercado Pago o PayPal, no sólo en nuestra
 * base: por eso hay una confirmación antes, y el resultado dice si se cobró algo.
 */

function escribirFecha(iso: string | null, locale: Locale): string {
  if (!iso) return '—';
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '—' : formatearFechaLarga(d, locale);
}

const PROVEEDOR: Record<string, string> = {
  mercadopago: 'Mercado Pago',
  paypal: 'PayPal',
  stripe: 'Stripe',
};

export default function SuscripcionPanel({ suscripcion, locale = DEFAULT_LOCALE }: { suscripcion: SuscripcionActual; locale?: Locale }) {
  const t = textos(locale);
  const fecha = (iso: string | null) => escribirFecha(iso, locale);
  // El estado que se muestra es el efectivo, no el crudo de la fila: una
  // suscripción `activa` con la vigencia pasada ya no da acceso, y decía "Activa".
  const [estado, setEstado] = useState<EstadoEfectivo>(() => estadoEfectivo(suscripcion));
  const [confirmando, setConfirmando] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resultado, setResultado] = useState<string | null>(null);

  const enPrueba = estado === 'prueba';
  // Los días salen del plan que se está probando y no de una constante global:
  // desde el 23/11/2026 sólo Personal tiene prueba, y si algún día otro la
  // tuviera no sería forzosamente de la misma cantidad de días.
  const planPago = resolveAcequiaPaidPlan(suscripcion.plan);
  const diasDeLaPrueba = planPago ? acequiaTrialDays(planPago) : 0;
  // Dar de baja un plan con más de una cuenta también se lo saca a los demás.
  const conInvitados = planPago !== null && ACEQUIA_PLANS[planPago].seats > 1;
  // Los planes estrictamente superiores al actual, por el orden del catálogo.
  // Se decide con ACEQUIA_PLAN_ORDER y no con una lista escrita: con una lista,
  // a quien ya está en Estudio se le ofrecería Profesional como si fuera subir.
  const nivelActual = planPago ? ACEQUIA_PLAN_ORDER[planPago] : 0;
  const superiores = (['profesional', 'estudio'] as const).filter(
    (p) => ACEQUIA_PLAN_ORDER[p as AcequiaPlanId] > nivelActual,
  );
  const yaDeBaja = estado === 'cancelada' || suscripcion.seDaDeBajaAlFinal;
  // Los accesos otorgados a mano no tienen cobro que dar de baja.
  const esManual = suscripcion.provider === 'manual' || suscripcion.provider === null;

  async function confirmarBaja() {
    setEnviando(true);
    setError(null);
    try {
      const r = await darDeBajaSuscripcion();
      setEstado('cancelada');
      setConfirmando(false);
      setResultado(
        r.enPrueba
          ? t('Listo. Cancelaste durante la prueba, así que no se te cobró nada.')
          : r.accesoHasta
            ? t('Listo. No se renueva más, y tenés acceso hasta el {fecha}.', { fecha: fecha(r.accesoHasta) })
            : t('Listo. La suscripción quedó dada de baja.'),
      );
    } catch (e) {
      setError(traducirAviso(t, avisoDeFalla(e, 'No pudimos dar de baja la suscripción.')));
    } finally {
      setEnviando(false);
    }
  }

  return (
    <section className="border-bone-200 mt-5 rounded-2xl border bg-white p-6 md:p-8">
      <p className="eyebrow">{t('Suscripción')}</p>
      <h2 className="font-display text-ink-950 mt-3 text-2xl">
        {enPrueba
          ? t('Estás en la prueba de {dias} días', { dias: diasDeLaPrueba })
          : t('Tu suscripción')}
      </h2>

      <dl className="mt-5 grid gap-4 sm:grid-cols-3">
        <div>
          <dt className="text-ink-700/50 text-xs uppercase tracking-wider">{t('Estado')}</dt>
          {/* El rótulo lo decide el motor y vuelve en castellano; se traduce acá,
              en el borde. Es la ventaja de que la clave sea el castellano: no
              hay que meterle un traductor a `lib/suscripcionEstado.ts`. */}
          <dd className="text-ink-950 mt-1 text-sm font-semibold">
            {t(rotuloEstado(estado, suscripcion.seDaDeBajaAlFinal))}
          </dd>
        </div>
        <div>
          <dt className="text-ink-700/50 text-xs uppercase tracking-wider">
            {enPrueba ? t('Primer cobro') : t('Próximo cobro')}
          </dt>
          <dd className="text-ink-950 mt-1 text-sm font-semibold">
            {estado === 'cancelada'
              ? t('No hay más cobros')
              : estado === 'vencida'
                ? t('Sin cobro programado')
                : fecha(enPrueba ? suscripcion.finDePrueba : suscripcion.vigenteHasta)}
          </dd>
        </div>
        <div>
          <dt className="text-ink-700/50 text-xs uppercase tracking-wider">{t('Medio de pago')}</dt>
          <dd className="text-ink-950 mt-1 text-sm font-semibold">
            {esManual ? t('Sin cobro') : PROVEEDOR[suscripcion.provider!] ?? suscripcion.provider}
          </dd>
        </div>
      </dl>

      {enPrueba && (
        <p className="text-ink-700/70 mt-4 text-sm leading-relaxed">
          {t('Si das de baja antes del {fecha}, no se te cobra nada.', { fecha: fecha(suscripcion.finDePrueba) })}
        </p>
      )}

      {/* El camino que la prueba de Personal deja abierto: terminarla pasando a
          un plan más grande, sin dar de baja primero. El checkout cierra esta
          suscripción en el proveedor antes de abrir la nueva, así que no quedan
          dos cobros vivos; hacerlo durante la prueba no cobra nada acá. */}
      {!yaDeBaja && superiores.length > 0 && (
        <p className="text-ink-700/70 mt-4 text-sm leading-relaxed">
          {enPrueba ? t('¿Te queda chico?') : t('¿Necesitás más?')} {t('Podés pasar a')}{' '}
          {superiores.map((p, i) => (
            <span key={p}>
              {i > 0 && ` ${t('o')} `}
              {ACEQUIA_PLANS[p].selfCheckout ? (
                <a href={`/suscribir?plan=${p}&periodo=mensual`} className="text-moss-700 underline">
                  {ACEQUIA_PLANS[p].name}
                </a>
              ) : (
                t('{plan} (el alta la hacemos nosotros: escribinos)', { plan: ACEQUIA_PLANS[p].name })
              )}
            </span>
          ))}
          . {enPrueba
            ? t('Cerramos esta prueba sin cobrarte y arranca el plan nuevo.')
            : t('Cerramos esta suscripción y arranca la nueva.')}
        </p>
      )}

      {resultado && (
        <p className="border-moss-700 text-ink-950 mt-5 rounded-xl border bg-white p-4 text-sm">{resultado}</p>
      )}
      {error && (
        <p className="border-clay-500 text-clay-700 mt-5 rounded-xl border p-4 text-sm">{error}</p>
      )}

      {esManual && !yaDeBaja && (
        <p className="text-ink-700/70 mt-4 text-sm leading-relaxed">
          {t('Este acceso fue otorgado a mano y no tiene ningún cobro asociado, así que no hay nada que dar de baja. Si querés cerrarlo, escribinos.')}
        </p>
      )}

      {!esManual && !yaDeBaja && !resultado && (
        <div className="mt-6">
          {!confirmando ? (
            <button
              type="button"
              onClick={() => setConfirmando(true)}
              className="border-bone-200 text-clay-700 hover:border-clay-500 rounded-lg border px-5 py-3 text-sm font-semibold"
            >
              {t('Dar de baja la suscripción')}
            </button>
          ) : (
            <div className="border-sun-300 bg-sun-50 rounded-xl border p-4">
              <p className="text-ink-950 text-sm font-semibold">
                {enPrueba
                  ? t('¿Damos de baja? No se te va a cobrar nada.')
                  : t('¿Damos de baja la renovación?')}
              </p>
              <p className="text-ink-700/70 mt-1 text-sm leading-relaxed">
                {enPrueba
                  ? t('Perdés el acceso al plan y volvés a Semilla.')
                  : t('No se cobra más. Conservás el acceso hasta que termine el período que ya pagaste.')}
                {conInvitados && (
                  <>
                    {' '}
                    {t('Las cuentas que invitaste siguen con el plan hasta esa misma fecha y después vuelven al suyo. No se borra ningún proyecto.')}
                  </>
                )}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={confirmarBaja}
                  disabled={enviando}
                  className="bg-clay-700 hover:bg-clay-900 rounded-lg px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
                >
                  {enviando ? t('Dando de baja…') : t('Sí, dar de baja')}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmando(false)}
                  disabled={enviando}
                  className="text-ink-700/70 px-2 py-2.5 text-sm font-semibold hover:underline"
                >
                  {t('Mejor no')}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      <p className="text-ink-700/60 mt-5 text-xs leading-relaxed">
        {/* La oración se traduce porque es información para quien compra; el
            nombre de la ley no, porque es la ley que rige el contrato. El
            texto legal mismo está en /terminos y sigue en castellano. */}
        {t('Podés arrepentirte dentro de los 10 días de contratado y pedir el reintegro, según el artículo 34 de la Ley 24.240.')}
      </p>
    </section>
  );
}

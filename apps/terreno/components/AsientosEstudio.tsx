'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { formatearFechaLarga } from '@arteytierra/i18n/fechas';
import { ASIENTOS_POR_ESTUDIO, asientosLibres, type Asiento } from '@/lib/asientos';
import { useLocale, useTextos, useTextosRicos } from '@/lib/contextoIdioma';
import type { Locale } from '@arteytierra/i18n/config';

/**
 * Los asientos del plan Estudio, en la pantalla de la cuenta del titular.
 *
 * ## Qué dice esta pantalla, y por qué eso
 *
 * Un asiento es **una cuenta más con el plan**, no un permiso sobre un
 * proyecto. Las cinco cuentas de Estudio son independientes: cada una con sus
 * proyectos, sin ver las otras. Eso estaba decidido en el catálogo desde que
 * el plan existe y es lo primero que la pantalla aclara, porque "cinco
 * cuentas" se lee fácil como "cinco personas en el mismo predio" y es
 * exactamente lo que no es.
 *
 * ## Lo que no muestra a propósito
 *
 * Si el mail invitado ya tiene cuenta en acequia. Sería cómodo y convertiría
 * los cuatro asientos en un detector de usuarios: invito, miro, revoco.
 * Mientras tanto el titular ya sabe a quién invitó y puede preguntarle.
 *
 * ## El portón
 *
 * Desde el 21/12/2026 acequia está detrás de una llave y sólo un puñado de
 * mails puede tener sesión. Invitar anota el asiento, pero no abre la puerta:
 * eso sigue siendo a mano. La pantalla lo dice en lugar de dejar que la
 * persona descubra sola que su invitado no puede entrar.
 */

function fecha(iso: string, locale: Locale): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '—' : formatearFechaLarga(d, locale);
}

export default function AsientosEstudio({ asientos }: { asientos: Asiento[] }) {
  const t = useTextos();
  const locale = useLocale();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [nota, setNota] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmando, setConfirmando] = useState<string | null>(null);

  const libres = asientosLibres(asientos.length);

  async function invitar(e: React.FormEvent) {
    e.preventDefault();
    if (enviando) return;
    setEnviando(true);
    setError(null);
    try {
      const r = await fetch('/api/asientos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, nota }),
      });
      const datos = (await r.json().catch(() => null)) as { error?: string } | null;
      if (!r.ok) {
        setError(datos?.error ?? t('No se pudo invitar.'));
        return;
      }
      setEmail('');
      setNota('');
      router.refresh();
    } catch {
      setError(t('No se pudo invitar. Revisá la conexión.'));
    } finally {
      setEnviando(false);
    }
  }

  async function revocar(id: string) {
    if (enviando) return;
    setEnviando(true);
    setError(null);
    try {
      const r = await fetch('/api/asientos', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      const datos = (await r.json().catch(() => null)) as { error?: string } | null;
      if (!r.ok) {
        setError(datos?.error ?? t('No se pudo devolver el asiento.'));
        return;
      }
      setConfirmando(null);
      router.refresh();
    } catch {
      setError(t('No se pudo devolver el asiento. Revisá la conexión.'));
    } finally {
      setEnviando(false);
    }
  }

  return (
    <section className="border-bone-200 mt-5 rounded-2xl border bg-white p-6 md:p-8">
      <p className="eyebrow">{t('Asientos')}</p>
      <h2 className="font-display text-ink-950 mt-3 text-2xl">
        {t('Tu Estudio incluye cinco cuentas')}
      </h2>
      <p className="text-ink-700/70 mt-3 max-w-2xl text-sm leading-relaxed">
        {t('La tuya y {invitadas} más. Cada una es una cuenta independiente: tiene sus propios proyectos, con el mismo tope que la tuya, y no ve los de nadie. No son {todas} personas trabajando sobre el mismo predio.', {
          invitadas: ASIENTOS_POR_ESTUDIO, todas: ASIENTOS_POR_ESTUDIO + 1,
        })}
      </p>

      <div className="border-bone-200 mt-6 border-t pt-6">
        {asientos.length === 0 ? (
          <p className="text-ink-700/65 text-sm">{t('Todavía no invitaste a nadie.')}</p>
        ) : (
          <ul className="flex flex-col gap-3">
            {asientos.map(a => (
              <li
                key={a.id}
                className="border-bone-200 flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4"
              >
                <div className="min-w-0">
                  <p className="text-ink-950 break-words text-sm font-semibold">{a.email}</p>
                  <p className="text-ink-700/60 mt-1 text-xs">
                    {a.nota ? `${a.nota} · ` : ''}{t('Invitado el {fecha}', { fecha: fecha(a.invitadoEl, locale) })}
                  </p>
                </div>
                {confirmando === a.id ? (
                  <div className="flex shrink-0 items-center gap-3 text-sm">
                    <span className="text-ink-700/70">
                      {t('Vuelve a su propio plan. Sus proyectos no se borran.')}
                    </span>
                    <button
                      type="button"
                      onClick={() => void revocar(a.id)}
                      disabled={enviando}
                      className="bg-clay-700 rounded-lg px-3 py-2 font-semibold text-white disabled:opacity-60"
                    >
                      {t('Confirmar')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmando(null)}
                      className="text-ink-700/70 hover:underline"
                    >
                      {t('Cancelar')}
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmando(a.id)}
                    className="text-clay-700 shrink-0 text-sm font-semibold hover:underline"
                  >
                    {t('Devolver el asiento')}
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      {libres > 0 ? (
        <form onSubmit={invitar} className="border-bone-200 mt-6 border-t pt-6">
          <p className="text-ink-700/70 text-sm">
            {libres === 1 ? t('Te queda un asiento libre.') : t('Te quedan {libres} asientos libres.', { libres })}
          </p>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder={t('mail de la cuenta')}
              className="border-bone-200 text-ink-950 min-w-0 flex-1 rounded-lg border px-3 py-2 text-sm"
            />
            <input
              type="text"
              value={nota}
              onChange={e => setNota(e.target.value)}
              maxLength={120}
              placeholder={t('quién es (opcional)')}
              className="border-bone-200 text-ink-950 min-w-0 flex-1 rounded-lg border px-3 py-2 text-sm"
            />
            <button
              type="submit"
              disabled={enviando}
              className="bg-moss-700 hover:bg-moss-900 shrink-0 rounded-lg px-5 py-2 text-sm font-semibold text-white disabled:opacity-60"
            >
              {enviando ? t('Invitando…') : t('Invitar')}
            </button>
          </div>
        </form>
      ) : (
        <p className="border-bone-200 text-ink-700/65 mt-6 border-t pt-6 text-sm">
          {t('Usaste los {asientos} asientos. Devolvé uno para invitar a otra persona.', {
            asientos: ASIENTOS_POR_ESTUDIO,
          })}
        </p>
      )}

      {error && (
        <p className="border-clay-700/30 bg-clay-700/5 text-clay-700 mt-4 rounded-lg border p-3 text-sm">
          {error}
        </p>
      )}

      <p className="text-ink-700/55 mt-5 text-xs leading-relaxed">
        {t('El asiento queda anotado apenas invitás, y vale desde que esa persona se registra con ese mail. Mientras acequia esté en acceso restringido, cada cuenta nueva se habilita a mano: avisanos y la damos de alta.')}
      </p>
    </section>
  );
}

/**
 * Lo que ve la cuenta que recibió un asiento, en su propia pantalla de cuenta.
 *
 * Existe para que el plan no aparezca de la nada: alguien que se registra y ve
 * "Estudio" sin haber pagado nada necesita saber de dónde sale y que depende
 * de otra persona. No nombra al titular —la fila guarda su id, no su mail, y
 * resolverlo obligaría a leer la cuenta de un tercero— porque de la invitación
 * esa persona ya se enteró cuando se la hicieron.
 */
export function AsientoRecibido({ desde }: { desde: string }) {
  const tr = useTextosRicos();
  const locale = useLocale();
  return (
    <aside className="border-moss-700/25 bg-moss-700/5 text-ink-700/75 mt-5 rounded-xl border p-4 text-sm leading-relaxed">
      {tr('*Tu plan viene de un asiento de Estudio.* Lo recibiste el {fecha}. Tus proyectos son tuyos y nadie más los ve; el plan vale mientras el Estudio que te invitó siga vigente, y quien lo administra puede devolver el asiento. Si eso pasa, tu cuenta vuelve al plan que tengas propio y no se borra ningún proyecto.', {
        fecha: fecha(desde, locale),
      }, (x) => <strong className="text-ink-950">{x}</strong>)}
    </aside>
  );
}

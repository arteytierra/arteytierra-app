'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LOCALE_LABELS, type Locale } from '@arteytierra/i18n/config';
import { avisoDeFalla } from '@/lib/falla';
import { traducirAviso } from '@/lib/textos';
import { useTextosDe } from '@/lib/textos/cliente';

/**
 * Elegir el idioma de la interfaz.
 *
 * Sin esto la fase 2 no existe: el `locale` del perfil se lee desde la fase 1
 * y la cañería está entera, pero nadie tenía dónde apretar. La tarjeta
 * aparece sólo cuando hay más de un idioma habilitado —un selector con una
 * sola opción es ruido—, y `/cuenta` es el lugar porque es la única pantalla
 * de acequia que es sobre la cuenta y no sobre el territorio.
 *
 * **Dice lo que no traduce**, y eso es parte del diseño: la interfaz cambia,
 * el contenido territorial sigue en castellano. Declararlo es la doctrina de
 * la casa —degradar avisando— y es lo que separa esto de una app que parece
 * traducida y de golpe muestra una ficha de ecorregión en otro idioma.
 */
export function SelectorIdioma({
  locale,
  disponibles,
}: {
  locale: Locale;
  disponibles: readonly Locale[];
}) {
  const t = useTextosDe(locale);
  const router = useRouter();
  const [elegido, setElegido] = useState<Locale>(locale);
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function guardar() {
    setGuardando(true);
    setError(null);
    setMensaje(null);
    try {
      const res = await fetch('/api/cuenta/idioma', {
        method: 'PATCH',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ locale: elegido }),
      });
      const data = await res.json() as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error ?? '');
      setMensaje(t('Listo. La interfaz queda en este idioma en todos tus navegadores.'));
      // `refresh()` y no `reload()`: el servidor vuelve a renderizar con el
      // `locale` nuevo del perfil y el estado del formulario se conserva.
      router.refresh();
    } catch (e) {
      setError(traducirAviso(t, avisoDeFalla(e, 'No pudimos guardar el idioma. Probá de nuevo.')));
    } finally {
      setGuardando(false);
    }
  }

  return (
    <section className="border-bone-200 mt-5 rounded-2xl border bg-white p-6 md:p-8">
      <p className="eyebrow">{t('Idioma')}</p>
      <p className="text-ink-700/70 mt-3 max-w-xl text-sm leading-relaxed">
        {t('Cambia toda la app: los paneles, los avisos, el informe y la guía. Las fichas del territorio —el ecosistema, las prácticas y los saberes de cada lugar— salen en castellano.')}
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <select
          value={elegido}
          onChange={e => setElegido(e.target.value as Locale)}
          className="border-bone-200 text-ink-950 rounded-lg border bg-white px-3 py-2.5 text-sm focus:border-moss-500 focus:outline-none focus:ring-2 focus:ring-moss-500/40"
        >
          {disponibles.map(l => (
            <option key={l} value={l}>{LOCALE_LABELS[l]}</option>
          ))}
        </select>
        <button
          type="button"
          onClick={guardar}
          disabled={guardando || elegido === locale}
          className="bg-moss-700 hover:bg-moss-900 rounded-lg px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
        >
          {guardando ? t('Guardando…') : t('Guardar idioma')}
        </button>
      </div>
      {mensaje && (
        <p className="border-moss-700 text-ink-950 mt-4 rounded-xl border bg-white p-4 text-sm">{mensaje}</p>
      )}
      {error && (
        <p className="border-clay-500 text-clay-700 mt-4 rounded-xl border p-4 text-sm">{error}</p>
      )}
    </section>
  );
}

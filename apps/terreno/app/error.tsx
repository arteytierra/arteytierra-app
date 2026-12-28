'use client';

import { useEffect } from 'react';
import { useTextosDelDocumento } from '@/hooks/useTextosDelDocumento';

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTextosDelDocumento();

  useEffect(() => { console.error('[app_error]', error.digest ?? error.message); }, [error]);

  return (
    <main className="bg-bone-50 grid min-h-screen place-items-center px-4">
      <section className="border-bone-200 max-w-xl rounded-2xl border bg-white p-8 text-center shadow-paper">
        <p className="eyebrow">{t('No pudimos cargar esta parte')}</p>
        <h1 className="font-display text-ink-950 mt-3 text-4xl">{t('Tu trabajo no se perdió.')}</h1>
        <p className="text-ink-700/70 mt-4 text-sm leading-relaxed">
          {t('Puede ser un problema momentáneo de conexión o de sesión. Reintentá antes de repetir una acción.')}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button onClick={reset} className="bg-moss-700 rounded-lg px-5 py-3 text-sm font-semibold text-white">
            {t('Reintentar')}
          </button>
          <a href="/mapa" className="border-bone-200 text-ink-700 rounded-lg border px-5 py-3 text-sm font-semibold">
            {t('Volver al mapa')}
          </a>
        </div>
      </section>
    </main>
  );
}

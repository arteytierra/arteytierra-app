'use client';

import Link from 'next/link';
import { useTextosDelDocumento } from '@/hooks/useTextosDelDocumento';

export default function NotFound() {
  const t = useTextosDelDocumento();

  return (
    <main className="bg-bone-50 grid min-h-screen place-items-center px-4">
      <section className="border-bone-200 max-w-xl rounded-2xl border bg-white p-8 text-center shadow-paper">
        <p className="eyebrow">{t('Página no encontrada')}</p>
        <h1 className="font-display text-ink-950 mt-3 text-4xl">{t('Este cauce no llega hasta acá.')}</h1>
        <p className="text-ink-700/70 mt-4 text-sm">{t('El enlace puede haber cambiado o estar incompleto.')}</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/mapa" className="bg-moss-700 rounded-lg px-5 py-3 text-sm font-semibold text-white">{t('Ir al mapa')}</Link>
          <Link href="/guia" className="border-bone-200 text-ink-700 rounded-lg border px-5 py-3 text-sm font-semibold">{t('Abrir la guía')}</Link>
        </div>
      </section>
    </main>
  );
}

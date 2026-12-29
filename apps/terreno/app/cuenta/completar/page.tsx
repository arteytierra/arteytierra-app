import Link from 'next/link';
import { requireUser } from '@/lib/auth/session';
import { ProfileCompletionForm } from '@/components/ProfileCompletionForm';
import { idiomaDeRenderizado } from '@/lib/i18n';
import { textos } from '@/lib/textos/servidor';
import { ScriptIdioma } from '@/components/ScriptIdioma';
export async function generateMetadata() {
  const t = textos(await idiomaDeRenderizado());
  return { title: t('Completar cuenta') };
}
export default async function CompleteAccountPage() { const user = await requireUser('/cuenta/completar'); const locale = await idiomaDeRenderizado(); const t = textos(locale); return <main className="min-h-screen bg-bone-50 px-4 py-10"><ScriptIdioma locale={locale} /><section className="mx-auto max-w-lg"><header className="mb-8 flex items-center justify-between gap-4"><img src="/marca/logo-color.png" alt="acequia" width={1200} height={395} className="h-9 w-auto" /><Link href="/cuenta" className="text-sm text-moss-700 hover:underline">{t('Volver a mi cuenta')}</Link></header><div className="rounded-2xl border border-bone-200 bg-white p-7 shadow-paper"><p className="eyebrow">{t('Cuenta incompleta')}</p><h1 className="mt-2 font-display text-4xl text-ink-950">{t('Terminemos de preparar tu acceso.')}</h1><p className="mb-7 mt-3 text-sm leading-relaxed text-ink-700/70">{t('Tu sesión está activa y tus proyectos están seguros. Sólo falta cómo querés que te llamemos.')}</p><ProfileCompletionForm initialName={user.fullName ?? ''} locale={locale} /></div></section></main>; }

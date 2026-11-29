import { PasswordUpdateForm } from '@/components/PasswordUpdateForm';
import { idiomaDeRenderizado } from '@/lib/i18n';
import { textos } from '@/lib/textos';
import { ScriptIdioma } from '@/components/ScriptIdioma';

export const metadata = { title: 'Nueva contraseña' };

/**
 * Única página del camino de la cuenta que no consultaba la sesión.
 *
 * El resto —ingreso, registro, bienvenida, cuenta, canje, suscribir— ya era
 * dinámico porque llama a `getCurrentUser()`, así que traducirlo no agrega
 * ningún renderizado. Esta no, y sigue saliendo `○ (Static)` en el build:
 * mientras `ENABLE_LOCALES` esté apagada, `idiomaDeRenderizado()` corta
 * antes de leer la cookie y Next puede prerenderizarla igual.
 *
 * **Lo que cambia el día que se prenda el portugués:** esta página pasa a
 * dinámica, y es la única del lote. Se acepta: acá se llega con un token de
 * un correo, una vez por persona, así que no hay nada que el CDN estuviera
 * ahorrando. Las tres públicas de verdad —`/terminos`, `/privacidad` y
 * `/guia`— no se traducen y se quedan estáticas.
 */
export default async function NewPasswordPage() {
  const locale = await idiomaDeRenderizado();
  const t = textos(locale);
  return <main className="min-h-screen bg-bone-50 px-4 py-12"><ScriptIdioma locale={locale} /><section className="mx-auto max-w-sm"><div className="mb-8 text-center"><img src="/marca/logo-color.png" alt="acequia" width={1200} height={395} className="mx-auto h-10 w-auto" /><p className="eyebrow mt-4">{t('Seguridad de la cuenta')}</p><h1 className="mt-2 font-display text-3xl text-ink-950">{t('Elegí una nueva contraseña.')}</h1></div><div className="rounded-2xl border border-bone-200 bg-white p-6 shadow-paper"><PasswordUpdateForm locale={locale} /></div></section></main>;
}

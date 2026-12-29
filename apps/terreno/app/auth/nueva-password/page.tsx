import { PasswordUpdateForm } from '@/components/PasswordUpdateForm';
import { idiomaDeRenderizado } from '@/lib/i18n';
import { textos } from '@/lib/textos/servidor';
import { ScriptIdioma } from '@/components/ScriptIdioma';

export async function generateMetadata() {
  const t = textos(await idiomaDeRenderizado());
  return { title: t('Nueva contraseña') };
}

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
 * dinámica. Se acepta: acá se llega con un token de un correo, una vez por
 * persona, así que no hay nada que el CDN estuviera ahorrando.
 *
 * Desde la 2d-35 no es la única: `/guia` se tradujo y pasa a dinámica el
 * mismo día, y ésa sí es una página muy visitada. El precio y la salida
 * —servirla en dos rutas con `generateStaticParams`— están escritos en el
 * docblock de `app/guia/page.tsx`. Y desde la 2d-36 son cinco: las tres
 * legales se tradujeron el día que Jonatan decidió en qué idioma obliga un
 * contrato, que era lo que faltaba y no la implementación.
 */
export default async function NewPasswordPage() {
  const locale = await idiomaDeRenderizado();
  const t = textos(locale);
  return <main className="min-h-screen bg-bone-50 px-4 py-12"><ScriptIdioma locale={locale} /><section className="mx-auto max-w-sm"><div className="mb-8 text-center"><img src="/marca/logo-color.png" alt="acequia" width={1200} height={395} className="mx-auto h-10 w-auto" /><p className="eyebrow mt-4">{t('Seguridad de la cuenta')}</p><h1 className="mt-2 font-display text-3xl text-ink-950">{t('Elegí una nueva contraseña.')}</h1></div><div className="rounded-2xl border border-bone-200 bg-white p-6 shadow-paper"><PasswordUpdateForm locale={locale} /></div></section></main>;
}

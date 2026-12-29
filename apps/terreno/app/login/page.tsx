import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth/session';
import { LoginForm } from '@/components/LoginForm';
import { rutaInterna } from '@/lib/rutaInterna';
import { idiomaDeRenderizado } from '@/lib/i18n';
import { textos } from '@/lib/textos/servidor';
import { ScriptIdioma } from '@/components/ScriptIdioma';

export async function generateMetadata() {
  const t = textos(await idiomaDeRenderizado());
  return { title: t('Ingresar') };
}

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ estado?: string; next?: string }> }) {
  const query = await searchParams;
  const nextPath = rutaInterna(query.next, '/mapa');
  const user = await getCurrentUser();
  if (user) redirect(nextPath);

  // Esta página ya era dinámica: consulta la sesión antes de decidir si
  // redirige. Resolver el idioma no le agrega ningún renderizado.
  const locale = await idiomaDeRenderizado();
  const t = textos(locale);

  return (
    <div className="min-h-screen flex items-center justify-center bg-bone-50 px-4">
      <ScriptIdioma locale={locale} />
      <div className="w-full max-w-sm">
        {/* Logo / header */}
        <div className="text-center mb-8">
          {/* Lockup en PNG a propósito: el SVG del wordmark depende de Century
              Gothic, que no está en la máquina del usuario. Ver public/marca/LEEME.md. */}
          <img src="/marca/logo-color.png" alt="acequia" width={1200} height={395} style={{ width: 'auto' }} className="h-10 mx-auto" />
          <p className="eyebrow mt-3">Arte y Tierra</p>
          <p className="text-sm text-ink-700/70 mt-2">
            {t('Ingresá para acceder a la herramienta')}
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl border border-bone-200 p-6 shadow-paper">
          <LoginForm initialState={query.estado} nextPath={nextPath} locale={locale} />
        </div>

        {/* El botón de arrepentimiento va acá porque ésta es la primera
            pantalla de acequia para quien no tiene sesión, y la Resolución
            424/2020 lo pide visible en la primera pantalla, no escondido
            adentro de los Términos. */}
        <p className="mt-6 text-center text-xs text-ink-700/60">
          <a href="/arrepentimiento" className="underline hover:text-moss-700">
            {t('Botón de arrepentimiento')}
          </a>{' '}
          ·{' '}
          <a href="/terminos" className="underline hover:text-moss-700">
            {t('Términos')}
          </a>{' '}
          ·{' '}
          <a href="/privacidad" className="underline hover:text-moss-700">
            {t('Privacidad')}
          </a>
        </p>
      </div>
    </div>
  );
}

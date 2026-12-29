import Link from 'next/link';
import { ACEQUIA_PLANS } from '@arteytierra/config/acequia';
import { requireUser } from '@/lib/auth/session';
import { esTitularDeEstudio, getPlan, leerSuscripcionActual } from '@/lib/auth/plan';
import { leerMiAsiento, leerMisAsientos } from '@/lib/asientosServidor';
import SuscripcionPanel from '@/components/SuscripcionPanel';
import AsientosEstudio, { AsientoRecibido } from '@/components/AsientosEstudio';
import { ProveedorIdioma } from '@/lib/contextoIdioma';
import { estadoEfectivo, type EstadoEfectivo } from '@/lib/suscripcionEstado';
import { SelectorIdioma } from '@/components/SelectorIdioma';
import { idiomaDeRenderizado } from '@/lib/i18n';
import { idiomasHabilitados } from '@/lib/idiomas';
import { textos } from '@/lib/textos/servidor';
import { ScriptIdioma } from '@/components/ScriptIdioma';
import type { Traductor } from '@arteytierra/i18n/catalogo';

export async function generateMetadata() {
  const t = textos(await idiomaDeRenderizado());
  return { title: t('Mi cuenta') };
}

const acequiaSiteUrl = process.env.NEXT_PUBLIC_ACEQUIA_SITE_URL ?? 'https://acequia.app';

/**
 * Qué dice la tarjeta de "Cobro" para cada estado. Sale de `estadoEfectivo`,
 * la misma regla con la que el servidor decide el acceso: una fila `activa`
 * con la vigencia pasada mostraba "Al día" arriba y plan Semilla al lado.
 *
 * Es una función del traductor y no un objeto de módulo porque un objeto de
 * módulo se evalúa al importar, antes de saber el idioma de la request.
 */
function cobroDe(t: Traductor): Record<EstadoEfectivo, { titulo: string; nota: string }> {
  return {
    sin_suscripcion: { titulo: t('Sin cargo'), nota: t('El plan Semilla no tiene ningún cobro asociado.') },
    prueba:          { titulo: t('En prueba'), nota: t('El detalle y la baja están más abajo.') },
    activa:          { titulo: t('Al día'),    nota: t('El detalle y la baja están más abajo.') },
    vencida:         { titulo: t('Vencido'),   nota: t('El acceso volvió a Semilla. El detalle está más abajo.') },
    cancelada:       { titulo: t('Sin cargo'), nota: t('Diste de baja la suscripción. El detalle está más abajo.') },
  };
}

export default async function AccountPage() {
  const user = await requireUser('/cuenta');
  const plan = await getPlan(user.id);
  const planName = ACEQUIA_PLANS[plan].name;
  const suscripcion = await leerSuscripcionActual(user.id);
  const locale = await idiomaDeRenderizado();
  const t = textos(locale);
  const cobro = cobroDe(t)[estadoEfectivo(suscripcion)];
  const idiomas = idiomasHabilitados();
  // Los asientos los administra el titular de un Estudio, que se mide contra
  // el plan PROPIO: una cuenta que entro POR un asiento tambien tiene Estudio
  // y, si mirara el plan efectivo, podria invitar a su vez.
  const titular = await esTitularDeEstudio(user.id);
  const asientos = titular ? await leerMisAsientos(user.id) : [];
  // Y si el plan no es propio, de donde sale: no puede aparecer de la nada en
  // la pantalla de alguien que no pago nada.
  const asientoPropio = titular ? null : await leerMiAsiento(user.email);

  return (
    <main className="bg-bone-50 min-h-screen px-4 py-10">
      <ScriptIdioma locale={locale} />
      <div className="mx-auto max-w-4xl">
        <header className="mb-9 flex flex-wrap items-center justify-between gap-4">
          <Link href="/mapa">
            <img
              src="/marca/logo-color.png"
              alt="acequia"
              width={1200}
              height={395}
              className="h-9 w-auto"
            />
          </Link>
          <Link href="/mapa" className="text-moss-700 text-sm hover:underline">
            {t('Volver al mapa')}
          </Link>
        </header>
        <div className="mb-8">
          <p className="eyebrow">{t('Cuenta')}</p>
          <h1 className="font-display text-ink-950 mt-2 text-4xl">
            {t('Tu plan, tus datos y tus decisiones.')}
          </h1>
          <p className="text-ink-700/70 mt-3 text-sm">
            {t('El plan que ves acá es el que el servidor usa para habilitar las herramientas.')}
          </p>
        </div>
        <section className="grid gap-4 md:grid-cols-3">
          <article className="border-bone-200 rounded-2xl border bg-white p-6">
            <span className="text-ink-700/50 text-xs uppercase tracking-wider">{t('Plan actual')}</span>
            <h2 className="font-display text-ink-950 mt-5 text-3xl">{planName}</h2>
            <p className="text-ink-700/65 mt-2 text-sm">
              {t('Acceso efectivo calculado en el servidor.')}
            </p>
          </article>
          <article className="border-bone-200 rounded-2xl border bg-white p-6">
            <span className="text-ink-700/50 text-xs uppercase tracking-wider">{t('Cuenta')}</span>
            <h2 className="text-ink-950 mt-5 break-words text-base font-semibold">{user.email}</h2>
            <p className="text-ink-700/65 mt-2 text-sm">{t('Sesión protegida con Supabase Auth.')}</p>
          </article>
          <article className="border-bone-200 rounded-2xl border bg-white p-6">
            <span className="text-ink-700/50 text-xs uppercase tracking-wider">{t('Cobro')}</span>
            <h2 className="font-display text-ink-950 mt-5 text-3xl">{cobro.titulo}</h2>
            <p className="text-ink-700/65 mt-2 text-sm">{cobro.nota}</p>
          </article>
        </section>
        {!user.fullName && (
          <aside className="border-sun-300 bg-sun-50 text-ink-700/75 mt-5 flex flex-col gap-3 rounded-xl border p-4 text-sm sm:flex-row sm:items-center sm:justify-between">
            <span><strong className="text-ink-950">{t('Falta completar tu nombre.')}</strong>{' '}{t('La cuenta funciona, pero la bienvenida y los mensajes no pueden personalizarse todavía.')}</span>
            <Link href="/cuenta/completar" className="text-moss-700 shrink-0 font-semibold hover:underline">{t('Completar cuenta')}</Link>
          </aside>
        )}
        {asientoPropio && (
          <ProveedorIdioma locale={locale}><AsientoRecibido desde={asientoPropio.invitadoEl} /></ProveedorIdioma>
        )}
        {/* El selector aparece sólo si hay más de un idioma habilitado: con uno
            solo sería una tarjeta que no hace nada. */}
        {idiomas.length > 1 && <SelectorIdioma locale={locale} disponibles={idiomas} />}
        {titular && (
          <ProveedorIdioma locale={locale}><AsientosEstudio asientos={asientos} /></ProveedorIdioma>
        )}
        {suscripcion ? (
          <SuscripcionPanel suscripcion={suscripcion} locale={locale} />
        ) : (
          <section className="border-bone-200 mt-5 rounded-2xl border bg-white p-6 md:p-8">
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <p className="eyebrow">{t('Suscripción')}</p>
                <h2 className="font-display text-ink-950 mt-3 text-2xl">
                  {t('Estás en Semilla, sin ningún cobro')}
                </h2>
                <p className="text-ink-700/70 mt-3 text-sm leading-relaxed">
                  {t('Semilla incluye un proyecto. Los planes pagos amplían el límite y las herramientas, y se dan de baja desde acá mismo, en un clic.')}
                </p>
              </div>
              <div className="flex flex-col justify-center gap-3">
                <a
                  href={`${acequiaSiteUrl}/planes`}
                  className="bg-moss-700 hover:bg-moss-900 rounded-lg px-5 py-3 text-center text-sm font-semibold text-white"
                >
                  {t('Ver planes')}
                </a>
                <Link href="/guia" className="text-moss-700 text-center text-sm hover:underline">
                  {t('Guía de uso y fuentes')}
                </Link>
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

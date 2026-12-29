import type { Metadata } from 'next';
import IdentificacionProveedor from '@/components/IdentificacionProveedor';
import { ScriptIdioma } from '@/components/ScriptIdioma';
import { PROVEEDOR } from '@/lib/titular';
import { idiomaDeRenderizado } from '@/lib/i18n';
import { textos } from '@/lib/textos/servidor';
import { rico, type TraductorRico } from '@/lib/enfasis';

/**
 * Botón de arrepentimiento — Resolución 424/2020 de la Secretaría de Comercio
 * Interior, que reglamenta el art. 34 de la Ley 24.240.
 *
 * La norma no pide una cláusula adentro de los Términos: pide un enlace
 * VISIBLE y DESTACADO en la primera pantalla del sitio que lleve a un lugar
 * donde el consumidor pueda revocar sin trámite. Por eso esta página es
 * pública (no exige sesión) y el pedido se puede mandar por correo: alguien
 * que no logra entrar a su cuenta tiene que poder arrepentirse igual.
 *
 * ## El idioma (2d-36)
 *
 * El criterio de las tres páginas legales está en el docblock de
 * `app/terminos/page.tsx`. Lo propio de ésta es **el correo que el botón
 * redacta**: el asunto y el cuerpo son texto que el usuario manda, no texto
 * que el usuario lee, y aun así se traducen. Quien escribe en portugués
 * espera que el borrador salga en portugués; que después lo leamos nosotros
 * en castellano es nuestro problema, no el suyo. El cuerpo se arma con
 * `t()` renglón por renglón porque un correo no es una oración: es una
 * plantilla con líneas que el usuario completa, y unirla con `\n` del lado de
 * la pantalla es la misma decisión de borde que unir una lista de meses.
 */
export async function generateMetadata(): Promise<Metadata> {
  const t = textos(await idiomaDeRenderizado());
  return {
    title: t('Botón de arrepentimiento'),
    description: t('Revocá la contratación de acequia dentro de los diez días corridos, sin expresar motivo y sin costo.'),
  };
}

/** Cómo se dibuja un enlace adentro de una oración, en esta página. */
const ENLACE = 'text-moss-700 underline';

export default async function ArrepentimientoPage() {
  const locale = await idiomaDeRenderizado();
  const t = textos(locale);
  const tr: TraductorRico = (es, valores, fuerte) => rico(t, es, valores, fuerte);
  const negrita = (texto: string) => <strong>{texto}</strong>;

  const asunto = t('Botón de arrepentimiento — revocación de la contratación');
  const cuerpo = [
    t('Quiero revocar la contratación de acequia dentro del plazo de diez (10) días corridos previsto en el art. 34 de la Ley 24.240.'),
    '',
    // Sin el espacio final que tenían: un espacio adentro de una clave del
    // catálogo es invisible y se pierde en la primera edición. El renglón
    // queda igual de completable.
    t('Correo de mi cuenta:'),
    t('Plan contratado:'),
    t('Fecha de contratación:'),
    '',
    t('Pido la baja de la suscripción y la devolución del importe abonado por el mismo medio de pago.'),
  ].join('\n');
  const mailto = `mailto:${PROVEEDOR.email}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;

  return (
    <div className="min-h-screen bg-bone-50 px-4 py-12">
      <ScriptIdioma locale={locale} />
      <article className="mx-auto w-full max-w-2xl">
        <header className="mb-10 text-center">
          <p className="eyebrow mb-2">Arte y Tierra</p>
          <h1 className="font-display text-3xl text-ink-950">
            {t('Botón de arrepentimiento')}
          </h1>
          <p className="mt-2 text-sm text-ink-700/70">
            {/* El nombre de la norma no se traduce; «art.» sí, que es la
                palabra, no el nombre. Ver `app/terminos/page.tsx`. */}
            {t('Art. 34 de la Ley 24.240 · Resolución 424/2020')}
          </p>
        </header>

        <div className="space-y-8 rounded-2xl border border-bone-200 bg-white p-6 shadow-paper sm:p-8">
          <section className="space-y-3">
            <p className="text-sm leading-relaxed text-ink-700">
              {tr(
                'Si contrataste un plan pago de *acequia* como consumidor, podés *revocar la contratación dentro de los diez (10) días corridos* contados desde que la hiciste, *sin expresar motivo y sin costo alguno*.',
                undefined,
                negrita,
              )}{' '}
              {t('Te devolvemos el importe por el mismo medio de pago con el que pagaste.')}
            </p>
            <p className="text-sm leading-relaxed text-ink-700">
              {t('Pasados esos diez días también podés dar de baja la suscripción cuando quieras: no hay permanencia. En ese caso no hay devolución del período ya abonado, el acceso sigue hasta que termine y después tu cuenta vuelve al plan Semilla, con tus proyectos intactos.')}
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-xl text-ink-950">
              {t('Cómo lo hacés')}
            </h2>
            <a
              href={mailto}
              className="block rounded-xl bg-moss-700 px-5 py-4 text-center text-base font-medium text-bone-50 transition-colors hover:bg-moss-800"
            >
              {t('Quiero arrepentirme')}
            </a>
            <p className="text-sm leading-relaxed text-ink-700">
              {tr(
                'El botón te abre un correo ya redactado a *{correo}*.',
                { correo: PROVEEDOR.email },
                texto => <a href={`mailto:${PROVEEDOR.email}`} className={ENLACE}>{texto}</a>,
              )}{' '}
              {t('Mandalo desde la casilla de tu cuenta y listo: no hace falta llamar, ni justificar, ni completar ningún otro trámite. Si preferís, escribinos vos mismo a esa dirección diciendo que te arrepentís; alcanza con eso.')}
            </p>
            <p className="text-sm leading-relaxed text-ink-700">
              {/* Una negrita y un enlace en la misma oración: el envoltorio
                  decide por el orden del énfasis. Ver `lib/enfasis.tsx`. */}
              {tr(
                'Para *cancelar la renovación* sin pedir devolución, lo más rápido es hacerlo vos en *tu cuenta*, en un clic.',
                undefined,
                (texto, i) => (i === 0
                  ? negrita(texto)
                  : <a href="/cuenta" className={ENLACE}>{texto}</a>),
              )}
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl text-ink-950">
              {t('Qué pasa después')}
            </h2>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-700">
              <li>{t('Te confirmamos la recepción del pedido por correo.')}</li>
              <li>
                {t('Damos de baja la suscripción y pedimos la devolución a Mercado Pago o a PayPal, según cómo hayas pagado. El plazo de acreditación lo pone esa plataforma, no nosotros.')}
              </li>
              <li>
                {t('Tu cuenta vuelve al plan Semilla y tus proyectos siguen ahí. Si además querés que borremos tus datos, decínoslo en el mismo correo.')}
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl text-ink-950">
              {t('Quién recibe el pedido')}
            </h2>
            <IdentificacionProveedor locale={locale} />
          </section>
        </div>

        <p className="mt-6 text-center text-xs text-ink-700/60">
          Arte y Tierra · arteytierra.org ·{' '}
          <a href="/terminos" className="underline hover:text-moss-700">
            {t('Términos de Servicio')}
          </a>{' '}
          ·{' '}
          <a href="/privacidad" className="underline hover:text-moss-700">
            {t('Política de Privacidad')}
          </a>
        </p>
        <p className="mt-2 text-center text-xs text-ink-700/60">
          {t('Las traducciones de esta página son de referencia: la versión en castellano es la que rige.')}
        </p>
      </article>
    </div>
  );
}

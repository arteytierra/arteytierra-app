import { PROVEEDOR } from '@/lib/titular';
import { textos } from '@/lib/textos/servidor';
import { DEFAULT_LOCALE, type Locale } from '@arteytierra/i18n/config';

/**
 * Quién presta el Servicio, con nombre y CUIT.
 *
 * Va en /terminos, en /privacidad y en /arrepentimiento. Los datos salen de
 * `lib/titular.ts`: acá no se escribe ninguno, para que el día que cambie el
 * proveedor no haya tres páginas diciendo cosas distintas.
 *
 * El idioma llega por prop y no de `idiomaDeRenderizado()`: las tres páginas
 * que lo usan ya lo resolvieron para armar su propio `t`, y resolverlo de
 * nuevo acá sería leer la cookie dos veces por página para llegar al mismo
 * valor. Es el mismo criterio que `PasswordUpdateForm`.
 */
export default function IdentificacionProveedor(
  { locale = DEFAULT_LOCALE }: { locale?: Locale } = {},
) {
  const t = textos(locale);
  const esSociedad = PROVEEDOR.forma === 'sociedad';
  return (
    <dl className="space-y-1 rounded-xl border border-bone-200 bg-bone-50 p-4 text-sm leading-relaxed text-ink-700">
      <div className="flex flex-wrap gap-x-2">
        <dt className="font-medium text-ink-950">
          {esSociedad ? t('Razón social:') : t('Titular:')}
        </dt>
        <dd>{PROVEEDOR.razonSocial}</dd>
      </div>
      <div className="flex flex-wrap gap-x-2">
        <dt className="font-medium text-ink-950">{t('Nombre comercial:')}</dt>
        <dd>{PROVEEDOR.nombreComercial}</dd>
      </div>
      {PROVEEDOR.cuit ? (
        <div className="flex flex-wrap gap-x-2">
          <dt className="font-medium text-ink-950">{t('CUIT:')}</dt>
          <dd>{PROVEEDOR.cuit}</dd>
        </div>
      ) : null}
      <div className="flex flex-wrap gap-x-2">
        <dt className="font-medium text-ink-950">{t('Domicilio:')}</dt>
        {/* El domicilio es una localidad y una provincia argentinas: un nombre
            propio, no una oración. «San Marcos Sierras» no se traduce, y
            «República Argentina» tampoco —el país tiene nombre oficial en
            castellano—. Va como dato, igual que la razón social. */}
        <dd>{PROVEEDOR.domicilio}</dd>
      </div>
      <div className="flex flex-wrap gap-x-2">
        <dt className="font-medium text-ink-950">{t('Correo electrónico:')}</dt>
        <dd>
          <a href={`mailto:${PROVEEDOR.email}`} className="text-moss-700 underline">
            {PROVEEDOR.email}
          </a>
        </dd>
      </div>
    </dl>
  );
}

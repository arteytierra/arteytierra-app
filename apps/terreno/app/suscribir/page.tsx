import { formatearFechaLarga } from '@arteytierra/i18n/fechas';
import { redirect } from 'next/navigation';
import {
  acequiaSelfCheckout,
  acequiaTrialDays,
  resolveAcequiaPaidPlan,
  type AcequiaBillingPeriod,
} from '@arteytierra/config/acequia';
import { getCurrentUser } from '@/lib/auth/session';
import { leerEstadoPagos } from '@/lib/estadoPagos';
import { SuscribirConfirm } from '@/components/SuscribirConfirm';
import { ScriptIdioma } from '@/components/ScriptIdioma';
import { ProveedorIdioma } from '@/lib/contextoIdioma';
import { idiomaDeRenderizado } from '@/lib/i18n';
import { textos } from '@/lib/textos/servidor';

export async function generateMetadata() {
  const t = textos(await idiomaDeRenderizado());
  return { title: t('Suscribirme') };
}

export default async function SuscribirPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const sp = await searchParams;
  const plan = resolveAcequiaPaidPlan(sp.plan ?? '');
  const periodo: AcequiaBillingPeriod = sp.periodo === 'mensual' ? 'mensual' : 'anual';

  if (!plan) redirect('/mapa');

  // Un plan válido puede no ser contratable solo: lo dice `selfCheckout`, y es
  // lo mismo que mira el checkout para rechazarlo. Sin esta guarda la pantalla
  // de confirmación se mostraba igual y el error llegaba recién al apretar el
  // botón de pago, después de anunciar el precio.
  if (!acequiaSelfCheckout(plan)) redirect('/mapa');

  // Requiere sesión; si no hay, registrarse y volver acá.
  const user = await getCurrentUser();
  if (!user) {
    const next = `/suscribir?plan=${plan}&periodo=${periodo}`;
    redirect(`/registro?next=${encodeURIComponent(next)}`);
  }

  // Esta pantalla anuncia lo que va a pasar al apretar el botón, y lo que pasa
  // al apretar el botón lo decide la web, que es la que tiene las credenciales
  // de cobro. Por eso se lo pregunta en vez de leer su propio entorno: los días
  // de prueba y la cotización del peso viven allá.
  //
  // De qué plan es la prueba no se pregunta: es una regla del catálogo, igual
  // acá y allá. Lo que se pregunta es si hay prueba en absoluto, que depende de
  // una variable de entorno del proyecto que cobra. Desde el 23/11/2026
  // `acequiaTrialDays` devuelve cero para Profesional y Estudio, y entonces el
  // primer cobro de esta pantalla es hoy.
  const pagos = await leerEstadoPagos();
  const diasPrueba = pagos.prueba ? acequiaTrialDays(plan) : 0;
  const primerCobro = new Date();
  primerCobro.setUTCDate(primerCobro.getUTCDate() + diasPrueba);
  const locale = await idiomaDeRenderizado();
  const fechaPrimerCobro = formatearFechaLarga(primerCobro, locale);

  return (
    <ProveedorIdioma locale={locale}>
      <ScriptIdioma locale={locale} />
      <SuscribirConfirm
        plan={plan}
        periodo={periodo}
        pagos={pagos}
        diasPrueba={diasPrueba}
        fechaPrimerCobro={fechaPrimerCobro}
      />
    </ProveedorIdioma>
  );
}

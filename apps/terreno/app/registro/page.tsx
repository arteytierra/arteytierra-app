import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth/session';
import { RegistroForm } from '@/components/RegistroForm';
import { rutaInterna } from '@/lib/rutaInterna';
import { leerEstadoPagos } from '@/lib/estadoPagos';
import { idiomaDeRenderizado } from '@/lib/i18n';
import { textos } from '@/lib/textos/servidor';
import { ScriptIdioma } from '@/components/ScriptIdioma';

export async function generateMetadata() {
  const t = textos(await idiomaDeRenderizado());
  return { title: t('Crear cuenta') };
}

export default async function RegistroPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const query = await searchParams;
  const user = await getCurrentUser();
  if (user) redirect(rutaInterna(query.next, '/bienvenida'));

  // El pie anunciaba la prueba comercial siempre, estuviera prendida o no. Lo
  // que hay o no hay lo dice la web, que es la que cobra.
  const pagos = await leerEstadoPagos();

  // Ya era dinámica: consulta la sesión y el estado de pagos.
  const locale = await idiomaDeRenderizado();
  const t = textos(locale);

  return (
    <div className="min-h-screen flex items-center justify-center bg-bone-50 px-4">
      <ScriptIdioma locale={locale} />
      <div className="w-full max-w-sm">
        {/* Logo / header */}
        <div className="text-center mb-8">
          <img src="/marca/logo-color.png" alt="acequia" width={1200} height={395} style={{ width: 'auto' }} className="h-10 mx-auto" />
          <p className="eyebrow mt-3 mb-3">Arte y Tierra</p>
          <h1 className="font-display text-2xl text-ink-950">{t('Creá tu cuenta')}</h1>
          <p className="text-sm text-ink-700/70 mt-2">
            {t('Ingresá para continuar con Acequia')}
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl border border-bone-200 p-6 shadow-paper">
          <RegistroForm locale={locale} />
        </div>

        <p className="text-[11px] text-center text-ink-700/50 mt-4 leading-relaxed">
          {/* Una linea por oracion, sin concatenar: el guardia de cobertura
              de tests/unit/estetica/textos.test.ts busca el literal tal cual
              esta escrito, y una suma de pedazos no se puede buscar. */}
          {pagos.prueba
            ? t('La prueba comercial ofrece {dias} días de acceso completo al plan Personal con un medio de pago autorizado. Si cancelás antes del primer cobro, continuás en Semilla con acceso limitado. Profesional y Estudio se cobran desde el primer día.', { dias: pagos.diasPrueba })
            : t('Crear la cuenta es gratis. Empezás en Semilla, con un proyecto y sin ningún cobro asociado; los planes pagos se contratan después, desde tu cuenta.')}
        </p>
      </div>
    </div>
  );
}

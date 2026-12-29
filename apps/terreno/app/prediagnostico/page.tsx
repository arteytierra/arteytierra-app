import Link from 'next/link';
import type { Metadata } from 'next';
import { formatearNumero } from '@arteytierra/i18n/numeros';
import { PrediagnosticoForm } from '@/components/PrediagnosticoForm';
import { ScriptIdioma } from '@/components/ScriptIdioma';
import { ProveedorIdioma } from '@/lib/contextoIdioma';
import { rico, type TraductorRico } from '@/lib/enfasis';
import { idiomaDeRenderizado } from '@/lib/i18n';
import { SUPERFICIE_MAX_HA } from '@/lib/prediagnostico';
import { textos } from '@/lib/textos/servidor';

/**
 * La puerta: el prediagnóstico hídrico, sin cuenta.
 *
 * Es la primera página de acequia que **devuelve un resultado propio del
 * predio de quien entra** sin pedirle nada. Hasta hoy la raíz de la app
 * mandaba al login y no había forma de probar un solo número sin registrarse:
 * la guía explica lo que la app hace, pero no lo hace.
 *
 * El contenido lo calcula `/api/prediagnostico`, que es la única ruta de la app
 * sin candado de plan y que explica ahí por qué puede serlo.
 *
 * ## Lo que esta página no promete
 *
 * Un prediagnóstico no es un análisis. Lo dice arriba, lo repite en los avisos
 * del resultado y lo cierra el último bloque: lo que falta —cuenca, pendiente,
 * líneas clave, sitios de represa— necesita el predio dibujado. Prometer de
 * más acá sería la forma más rápida de que alguien excave con un número que
 * nunca fue para eso.
 *
 * ## El idioma
 *
 * No consulta la sesión ni lee nada de nadie, así que hoy sale prerenderizada.
 * El día que se prenda otro idioma pasa a dinámica, como `/guia` y las tres
 * páginas legales: `idiomaDeRenderizado` lee la cookie y el navegador. Es una
 * visita a un formulario que después pide un cálculo de segundos, así que el
 * render de más no se nota.
 */

export async function generateMetadata(): Promise<Metadata> {
  const t = textos(await idiomaDeRenderizado());
  return {
    title: t('Prediagnóstico hídrico, gratis y sin cuenta'),
    description: t('Con un punto y la superficie, acequia devuelve cuánto llueve en ese lugar, en qué parte del año, cuánta agua falta, cuánta se podría juntar y en qué ecorregión está el predio, con las fuentes a la vista.'),
  };
}

export default async function PrediagnosticoPage() {
  const locale = await idiomaDeRenderizado();
  const t = textos(locale);
  const tr: TraductorRico = (es, valores, fuerte) => rico(t, es, valores, fuerte);

  return (
    <main className="bg-bone-50 min-h-screen px-4 py-10">
      <ScriptIdioma locale={locale} />
      <div className="mx-auto max-w-3xl">
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <img
            src="/marca/logo-color.png"
            alt="acequia"
            width={1200}
            height={395}
            className="h-9 w-auto"
          />
          <div className="flex gap-4 text-sm">
            <Link href="/guia" className="text-moss-700 hover:underline">{t('Guía de uso')}</Link>
            <Link href="/login" className="text-moss-700 hover:underline">{t('Ingresar')}</Link>
          </div>
        </header>

        <p className="eyebrow">{t('Gratis y sin cuenta')}</p>
        <h1 className="font-display text-ink-950 mt-3 text-4xl leading-tight md:text-5xl">
          {t('¿Cuánta agua tiene tu campo?')}
        </h1>
        <p className="text-ink-700/75 mt-5 text-lg leading-relaxed">
          {t('Poné dónde está el predio y cuántas hectáreas tiene. acequia te devuelve cuánto llueve ahí, en qué parte del año cae, cuánta agua falta, cuánta se podría juntar y en qué ecorregión estás parado —con la fuente de cada número y con lo que cada número no sabe—.')}
        </p>
        <p className="border-water-200 text-ink-700/75 mt-6 rounded-xl border bg-white p-5 text-sm leading-relaxed shadow-paper">
          {tr('*Es un prediagnóstico de un punto, no el análisis del predio.* Alcanza para saber con qué agua se cuenta y si vale la pena seguir; no alcanza para dimensionar una obra. Funciona hasta {ha} ha: más arriba de eso un punto solo ya no describe al campo.', {
            ha: formatearNumero(SUPERFICIE_MAX_HA, locale),
          }, x => <strong className="text-ink-950">{x}</strong>)}
        </p>

        <ProveedorIdioma locale={locale}><PrediagnosticoForm /></ProveedorIdioma>
      </div>
    </main>
  );
}

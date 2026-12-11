'use client';

import { useEffect, useState } from 'react';
import type { Locale } from '@arteytierra/i18n/config';
import { leerInformeBorrador, type InformeData } from '@/lib/informe';
import { InformeView } from '@/components/InformeView';
import { ProveedorIdioma, useTextos } from '@/lib/contextoIdioma';

/**
 * El borrador del informe, que vive en el almacenamiento del navegador.
 *
 * Es cliente de punta a punta y por eso está separado de la página: los datos
 * se leen en un `useEffect` —no existen en el servidor— pero el idioma lo
 * tiene que resolver el servidor, que es el único que puede consultar el
 * perfil. Así que la página de al lado lo resuelve y lo baja por prop.
 */
export function InformeBorrador({ locale }: { locale: Locale }) {
  const [datos, setDatos] = useState<InformeData | null>(null);
  const [listo, setListo] = useState(false);

  useEffect(() => {
    setDatos(leerInformeBorrador());
    setListo(true);
  }, []);

  if (!listo) return null;

  // El vacío necesita su propio proveedor: `InformeView` monta el suyo, pero
  // acá todavía no hay informe que montar.
  if (!datos) {
    return (
      <ProveedorIdioma locale={locale}>
        <SinDatos />
      </ProveedorIdioma>
    );
  }

  return <InformeView datos={datos} locale={locale} />;
}

function SinDatos() {
  const t = useTextos();
  return (
    <div className="flex items-center justify-center min-h-screen text-center px-8">
      <div className="space-y-3">
        <p className="text-ink-700 font-medium">{t('No hay datos de informe disponibles.')}</p>
        <p className="text-sm text-ink-700/60">
          {t('Abrí este informe desde acequia.')}
        </p>
        <a
          href="/mapa"
          className="inline-block mt-2 px-4 py-2 bg-moss-700 hover:bg-moss-900 text-bone-50 rounded-lg text-sm font-medium transition-colors"
        >
          {t('Ir al mapa')}
        </a>
      </div>
    </div>
  );
}

import type { Metadata } from 'next';
import { idiomaDeRenderizado } from '@/lib/i18n';
import { textos } from '@/lib/textos/servidor';

export async function generateMetadata(): Promise<Metadata> {
  const t = textos(await idiomaDeRenderizado());
  return {
    // El layout raíz ya antepone 'acequia · '.
    title: t('Informe'),
    description: t('Análisis de terreno — datos orientativos generados con la herramienta de Arte y Tierra.'),
  };
}

export default function InformeLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white font-sans text-ink-900">
      {children}
    </div>
  );
}

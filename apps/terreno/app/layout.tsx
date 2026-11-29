import type { Metadata, Viewport } from 'next';
import { etiquetaIntl } from '@arteytierra/i18n/config';
import { Fraunces, Inter } from 'next/font/google';
import './globals.css';
import { RegistrarSW } from '@/components/RegistrarSW';
import { ProductJourneyTracker } from '@/components/ProductJourneyTracker';
import { idiomaDeRenderizado } from '@/lib/i18n';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  axes: ['opsz'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'acequia · Diseño ecosistémico del territorio',
    // La marca va PRIMERO: la pestaña del navegador se trunca a los primeros
    // caracteres, y con '%s · acequia' el usuario veía 'Mapa ·' y nada más.
    template: 'acequia · %s',
  },
  description:
    'acequia — diseño ecosistémico del territorio. Trazá tu predio, leé por dónde corre el agua y ordená el territorio: clima, relieve, hidrología y master plan. Un desarrollo de Arte y Tierra.',
  applicationName: 'acequia',
};

export const viewport: Viewport = {
  themeColor: '#FBF8F3',
  width: 'device-width',
  initialScale: 1,
};

/**
 * El `lang` sale del idioma en que se está renderizando, no de un literal.
 *
 * Hoy da `es-AR` igual que antes, porque la interfaz existe en un idioma
 * solo. La diferencia es que cuando exista en dos, el atributo lo va a decir:
 * un `lang` que miente hace que el lector de pantalla lea castellano con voz
 * inglesa y que Google indexe la página en el idioma equivocado.
 */
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await idiomaDeRenderizado();
  return (
    <html lang={etiquetaIntl(locale)} className={`${fraunces.variable} ${inter.variable}`}>
      <body><ProductJourneyTracker />{children}<RegistrarSW /></body>
    </html>
  );
}

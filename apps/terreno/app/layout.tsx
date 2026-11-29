import type { Metadata, Viewport } from 'next';
import { DEFAULT_LOCALE, etiquetaIntl } from '@arteytierra/i18n/config';
import { Fraunces, Inter } from 'next/font/google';
import './globals.css';
import { RegistrarSW } from '@/components/RegistrarSW';
import { ProductJourneyTracker } from '@/components/ProductJourneyTracker';
import { ScriptIdioma } from '@/components/ScriptIdioma';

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
 * El layout sirve siempre el idioma de la casa, y el navegador lo corrige.
 *
 * La fase 1 derivaba el `lang` acá con `idiomaDeRenderizado()`, y era seguro
 * mientras la interfaz existiera en un idioma solo: la función cortaba antes
 * de leer nada. Con dos idiomas esa misma línea leería la cookie en el layout
 * raíz y sacaría de prerenderizado **todas** las páginas de acequia. Por eso
 * el atributo lo termina de resolver `ScriptIdioma`, antes de pintar. El
 * porqué completo está en ese archivo.
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={etiquetaIntl(DEFAULT_LOCALE)} className={`${fraunces.variable} ${inter.variable}`}>
      <body><ScriptIdioma /><ProductJourneyTracker />{children}<RegistrarSW /></body>
    </html>
  );
}

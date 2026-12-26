'use client';

import { DEFAULT_LOCALE } from '@arteytierra/i18n/config';
import { useLocale, useTextos } from '@/lib/contextoIdioma';

/**
 * El aviso de que lo que viene abajo sigue en castellano.
 *
 * Es para el contenido que escribimos nosotros —las fichas de ecorregión, las
 * prácticas documentadas—, que se va a traducir y que hoy no está. No es para
 * los nombres propios ni para las citas, que no se traducen nunca: ver el
 * encabezado de `components/ContextoPanel.tsx`.
 *
 * En castellano no hay nada que avisar, así que no devuelve nada: por eso
 * pregunta el idioma en vez de recibirlo. Es el caso legítimo de `useLocale()`
 * que su propio docblock describe —hablar *de* un texto que no se tradujo— y no
 * el habitual, que es una oración que debería haber sido una clave del catálogo.
 *
 * Vivía adentro del panel de contexto. Salió de ahí cuando el prediagnóstico
 * público necesitó la misma marca: dos copias habrían dicho cosas distintas el
 * día que las fichas estén traducidas y haya que sacarla.
 */
export function MarcaCastellano() {
  const t = useTextos();
  if (useLocale() === DEFAULT_LOCALE) return null;
  return (
    <span
      className="ml-1 align-middle text-[8px] font-semibold tracking-wide px-1 py-px rounded border border-bone-300 bg-bone-100 text-ink-700/55"
      title={t('Este contenido todavía está en castellano: la traducción de las fichas del territorio está en curso.')}
    >
      ES
    </span>
  );
}

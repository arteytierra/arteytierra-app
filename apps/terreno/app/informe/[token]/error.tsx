'use client';

import { useEffect } from 'react';
import { useTextosDelDocumento } from '@/hooks/useTextosDelDocumento';

/**
 * La última red del informe compartido.
 *
 * `lib/informeMetadatos.ts` verifica la forma de cada sección antes de
 * entregarla, pero no baja hasta la última hoja de cada árbol de tipos: el
 * perfil de suelo, la serie dekadal, las salidas del camellón. Una excepción
 * ahí abajo seguiría volteando el render entero, y esta pantalla es la única de
 * acequia que se le manda a alguien de afuera.
 *
 * `app/error.tsx` existe, pero está escrito para el dueño adentro de la app:
 * dice «tu trabajo no se perdió» y ofrece volver al mapa, que para quien abre
 * un enlace compartido es una ruta detrás de login. Quien lee un informe no
 * tiene trabajo que perder ni mapa al que volver: tiene que saber que el
 * enlace está bien y que el problema no es suyo.
 *
 * El traductor no es el del `ProveedorIdioma`, que lo monta `InformeView`, o sea
 * justamente lo que acaba de fallar: una red que depende de lo que atajó no es
 * una red. Éste pide el catálogo aparte y, si no llega, queda el castellano.
 */
export default function ErrorInforme({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTextosDelDocumento({ conCookie: false });

  useEffect(() => {
    // El `digest` es lo que permite encontrar el stack en el log del servidor:
    // en producción el mensaje real no viaja al navegador.
    console.error('[informe_error]', error.digest ?? error.message);
  }, [error]);

  return (
    <main className="grid min-h-screen place-items-center bg-white px-4">
      <section className="max-w-xl rounded-2xl border border-bone-200 bg-white p-8 text-center shadow-paper">
        <p className="eyebrow">{t('No pudimos mostrar este informe')}</p>
        <h1 className="mt-3 font-display text-4xl text-ink-950">
          {t('El enlace está bien.')}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-ink-700/70">
          {t('Algo del informe no se pudo dibujar. No es algo que hayas hecho vos, y el enlace sigue sirviendo. Probá de nuevo; si vuelve a pasar, avisale a quien te lo compartió: el dato se arregla desde su cuenta.')}
        </p>
        <div className="mt-6 flex justify-center">
          <button
            onClick={reset}
            className="rounded-lg bg-moss-700 px-5 py-3 text-sm font-semibold text-white"
          >
            {t('Reintentar')}
          </button>
        </div>
      </section>
    </main>
  );
}

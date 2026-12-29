'use client';

import { etiquetaIntl } from '@arteytierra/i18n/config';
import { useIdiomaDelDocumento } from '@/hooks/useTextosDelDocumento';

/**
 * La pantalla de cuando ya se cayó todo, el layout incluido.
 *
 * Arranca en castellano y no espera nada. Si la persona estaba usando otro
 * idioma y el catálogo se puede traer, cambia; si no, queda así.
 */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { locale, t } = useIdiomaDelDocumento();

  return (
    <html lang={etiquetaIntl(locale)}>
      <body>
        <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24, fontFamily: 'sans-serif', background: '#fbf8f3' }}>
          <section style={{ maxWidth: 560, textAlign: 'center' }}>
            <h1>{t('Acequia necesita volver a cargar.')}</h1>
            <p>{t('No se completó ninguna acción mientras apareció este mensaje.')}</p>
            <button onClick={reset} style={{ padding: '12px 18px', border: 0, background: '#3a5f44', color: 'white' }}>
              {t('Volver a intentar')}
            </button>
          </section>
        </main>
      </body>
    </html>
  );
}

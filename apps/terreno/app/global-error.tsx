'use client';
import { etiquetaIntl } from '@arteytierra/i18n/config';

// Esta pantalla aparece cuando ya se cayó todo, así que no puede consultar
// nada: toma la etiqueta del idioma por default, que es la única que
// seguro existe.
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) { return <html lang={etiquetaIntl()}><body><main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24, fontFamily: 'sans-serif', background: '#fbf8f3' }}><section style={{ maxWidth: 560, textAlign: 'center' }}><h1>Acequia necesita volver a cargar.</h1><p>No se completó ninguna acción mientras apareció este mensaje.</p><button onClick={reset} style={{ padding: '12px 18px', border: 0, background: '#3a5f44', color: 'white' }}>Volver a intentar</button></section></main></body></html>; }

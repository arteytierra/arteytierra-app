import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ScriptIdioma } from '../../../components/ScriptIdioma';

/**
 * El `lang` del documento cuando la página no se vuelve a cargar.
 *
 * El script corre con el HTML y nunca más. Al elegir otro idioma en `/cuenta`,
 * o al pasar de `/login` a `/mapa` con otro idioma en el perfil, el texto
 * cambia y el script no: quedaba una página en portugués leída con voz
 * castellana. No hay DOM acá, así que el efecto se corre a mano.
 */
vi.mock('react', async original => ({
  ...(await original<typeof import('react')>()),
  useEffect: (efecto: () => void) => { efecto(); },
}));

const documentElement = { lang: '' };

describe('el `lang` del documento', () => {
  beforeEach(() => {
    documentElement.lang = 'es-AR';
    vi.stubGlobal('document', { documentElement });
  });
  afterEach(() => { vi.unstubAllGlobals(); });

  it('ACOMPAÑA AL IDIOMA AUNQUE NO SE RECARGUE, DE IDA Y DE VUELTA', () => {
    renderToStaticMarkup(ScriptIdioma({ locale: 'pt' }));
    expect(documentElement.lang).toBe('pt-BR');
    renderToStaticMarkup(ScriptIdioma({ locale: 'es' }));
    expect(documentElement.lang).toBe('es-AR');
  });

  it('EN EL LAYOUT RAÍZ NO SE TOCA: AHÍ NO SE SABE EL IDIOMA', () => {
    // El layout es estático y le deja la decisión a la cookie. Si estampara el
    // castellano, le pisaría el portugués a la página que tiene adentro.
    documentElement.lang = 'pt-BR';
    renderToStaticMarkup(ScriptIdioma());
    expect(documentElement.lang).toBe('pt-BR');
  });
});

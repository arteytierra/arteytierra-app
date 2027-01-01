import { readFileSync } from 'node:fs';
import { createElement, isValidElement, type ComponentProps, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { ScriptIdioma } from '@/components/ScriptIdioma';
import { ProyectosPanel } from '@/components/ProyectosPanel';
import { InformeView } from '@/components/InformeView';
import { ProveedorIdioma } from '@/lib/contextoIdioma';
import { cargarCatalogo } from '@/lib/textos/cliente';
import { idiomaDelInforme } from '@/lib/idiomas';
import type { Proyecto } from '@/lib/proyectos';

/**
 * El informe compartido sale en el idioma que eligió el dueño, y en castellano
 * si no eligió ninguno. El navegador de quien lo abre no opina.
 */
const base = vi.hoisted(() => ({ fila: null as Record<string, unknown> | null }));

// Un navegador en portugués con cookie portuguesa: el lector que antes decidía.
const navegador = vi.hoisted(() => ({
  cookies: vi.fn(async () => ({ get: () => ({ value: 'pt' }) })),
  headers: vi.fn(async () => new Headers({ 'accept-language': 'pt-BR,pt;q=0.9' })),
}));
vi.mock('next/headers', () => navegador);
vi.mock('@supabase/supabase-js', async original => ({
  ...(await original<object>()),
  createClient: () => ({
    schema: () => ({ rpc: async () => ({ data: base.fila ? [base.fila] : [] }) }),
  }),
}));
vi.mock('@/lib/auth/plan', () => ({ getPlanServiceRole: async () => 'estudio' }));

const MOJONES = [
  { id: 'a', lat: -31, lng: -64, numero: 1 },
  { id: 'b', lat: -31, lng: -64.01, numero: 2 },
  { id: 'c', lat: -31.01, lng: -64, numero: 3 },
];
const fila = (metadatos: Record<string, unknown> | null) => ({
  nombre: 'El Molle', updated_at: '2026-12-01T12:00:00Z', mojones: MOJONES,
  metadatos, informe_publico: true, user_id: null,
});

/** Las props con que la página monta un componente, sin renderizarlo. */
function props(nodo: ReactNode, tipo: unknown): Record<string, unknown> | null {
  if (Array.isArray(nodo)) {
    for (const n of nodo) { const p = props(n, tipo); if (p) return p; }
    return null;
  }
  if (!isValidElement(nodo)) return null;
  const p = nodo.props as Record<string, unknown>;
  return nodo.type === tipo ? p : props(p['children'] as ReactNode, tipo);
}

async function abrir(metadatos: Record<string, unknown> | null) {
  base.fila = fila(metadatos);
  const pagina = await import('@/app/informe/[token]/page');
  const params = Promise.resolve({ token: 'x' });
  const arbol = await pagina.default({ params });
  return {
    cuerpo: props(arbol, InformeView)?.['locale'],
    script: props(arbol, ScriptIdioma),
    titulo: (await pagina.generateMetadata({ params })).title,
  };
}

beforeEach(() => {
  vi.stubEnv('ENABLE_LOCALES', 'pt');
  vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'http://localhost');
  vi.stubEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY', 'x');
});
afterEach(() => { vi.unstubAllEnvs(); vi.clearAllMocks(); });

describe('el informe compartido, abierto desde un navegador en portugués', () => {
  it('SIN IDIOMA ELEGIDO SALE EN CASTELLANO, EL CUERPO Y EL TÍTULO', async () => {
    for (const meta of [null, {}, { informe_idioma: 7 }]) {
      const r = await abrir(meta);
      expect(r.cuerpo).toBe('es');
      expect(r.titulo).toBe('Informe');
    }
  });

  it('CON IDIOMA ELEGIDO SALE EN ÉSE, EL CUERPO Y EL TÍTULO', async () => {
    const pt = await abrir({ informe_idioma: 'pt' });
    expect(pt.cuerpo).toBe('pt');
    expect(pt.titulo).toBe('Relatório');
    expect((await abrir({ informe_idioma: 'es' })).cuerpo).toBe('es');
  });

  it('NO LE PREGUNTA NADA AL NAVEGADOR', async () => {
    await abrir({});
    expect(navegador.cookies).not.toHaveBeenCalled();
    expect(navegador.headers).not.toHaveBeenCalled();
  });

  it('NO GRABA LA COOKIE DE IDIOMA DE LA APP', async () => {
    const { script } = await abrir({ informe_idioma: 'pt' });
    const html = renderToStaticMarkup(ScriptIdioma(script ?? {}));
    expect(html).toContain('pt-BR');
    expect(html).not.toContain('cookie');
    // Y el de la app sigue grabándola: es lo que hace que el idioma converja.
    expect(renderToStaticMarkup(ScriptIdioma({ locale: 'pt' }))).toContain('NEXT_LOCALE=pt');
  });

  it('un idioma que hoy no se sirve sale en castellano', () => {
    expect(idiomaDelInforme({ informe_idioma: 'en' }, ['es', 'pt'])).toBe('es');
  });
});

describe('la pantalla de compartir', () => {
  beforeAll(async () => { await cargarCatalogo('pt'); });

  const proyecto = (extra: Partial<Proyecto>): Proyecto => ({
    id: '1', nombre: 'El Molle', descripcion: null, mojones: [], metadatos: {},
    informe_token: 'tok', informe_publico: false, created_at: '', updated_at: '', ...extra,
  });
  const ver = (p: Proyecto, locale: 'es' | 'pt') => renderToStaticMarkup(
    createElement(
      ProveedorIdioma,
      { locale } as ComponentProps<typeof ProveedorIdioma>,
      createElement(ProyectosPanel, {
        mojones: [], proyectoActual: p, idiomas: ['es', 'pt'],
        onCargarProyecto: () => {}, onProyectoActualChange: () => {},
      }),
    ),
  );

  it('PRESELECCIONA EL IDIOMA DE LA PANTALLA SI NUNCA SE COMPARTIÓ', () => {
    expect(ver(proyecto({}), 'pt')).toMatch(/<option value="pt" selected="">/);
    expect(ver(proyecto({}), 'es')).toMatch(/<option value="es" selected="">/);
  });

  it('DICE EN QUÉ IDIOMA SE ABRE EL LINK, AUNQUE LA PANTALLA ESTÉ EN OTRO', () => {
    const html = ver(proyecto({ informe_publico: true, metadatos: { informe_idioma: 'pt' } }), 'es');
    expect(html).toContain('/informe/tok');
    expect(html).toContain('Se abre en este idioma: Português.');
  });

  it('UN LINK VIEJO, SIN IDIOMA, SE ANUNCIA EN CASTELLANO, QUE ES COMO SE ABRE', () => {
    expect(ver(proyecto({ informe_publico: true }), 'pt')).toContain('Español.');
  });
});

describe('un guardado no borra el idioma elegido', () => {
  it('LOS METADATOS QUE SE GUARDAN SE ARMAN CON LA CLAVE DEL PROYECTO ABIERTO', () => {
    const mapa = readFileSync('components/MapaTerrenoApp.tsx', 'utf8').replace(/\r\n/g, '\n');
    const desde = mapa.indexOf('const idiomaInforme = proyectoActual?.metadatos?.[CLAVE_IDIOMA_INFORME]');
    expect(desde).toBeGreaterThan(0);
    const memo = mapa.slice(desde, mapa.indexOf(']);', desde));
    expect(memo).toContain('{ [CLAVE_IDIOMA_INFORME]: idiomaInforme }');
    // Y está entre las dependencias: si no, compartir y guardar enseguida
    // mandaría los metadatos de antes, sin la clave.
    expect(memo.slice(memo.lastIndexOf('['))).toContain('idiomaInforme');
  });
});

import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { Writable } from 'node:stream';
import { createElement, type ReactNode } from 'react';
import { renderToPipeableStream, renderToStaticMarkup } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Locale } from '@arteytierra/i18n/config';

/**
 * Que el catálogo portugués lo baje solamente quien lee en portugués.
 *
 * Pesa más de un mega y hasta el 28/12/2026 viajaba en el paquete de toda
 * pantalla traducida, así que lo bajaba también quien usa la app en
 * castellano. Ahora se pide aparte, y eso abre dos maneras nuevas de fallar que
 * antes no existían: que la pantalla se dibuje en castellano **antes** de que
 * el catálogo llegue y cambie a la vista de quien lee, y que un catálogo que
 * no llega deje la app sin abrir. Las dos se miran acá.
 *
 * Cada prueba arranca con los módulos limpios: lo que está en memoria es parte
 * de lo que se prueba.
 */
let pedidos = 0;

function servirCatalogo(catalogo: () => Record<string, string>) {
  vi.doMock('@/lib/textos/pt', () => {
    pedidos++;
    return { pt: catalogo() };
  });
}

/** Una pantalla mínima: el proveedor y, abajo, alguien que dice una oración. */
async function pantalla(locale: Locale): Promise<ReactNode> {
  const { ProveedorIdioma, useTextos } = await import('@/lib/contextoIdioma');
  const Sonda = () => createElement('span', null, useTextos()('Guardar en la nube'));
  const props = { locale, children: createElement(Sonda) };
  return createElement(ProveedorIdioma, props);
}

/** Lo que el servidor manda en el primer envío, sin esperar nada después. */
function primerEnvio(nodo: ReactNode): Promise<string> {
  return new Promise((listo, falla) => {
    let html = '';
    const salida = new Writable({
      write(pedazo, _codificacion, seguir) { html += String(pedazo); seguir(); },
      final(seguir) { listo(html); seguir(); },
    });
    const { pipe } = renderToPipeableStream(nodo, {
      onShellReady() { pipe(salida); },
      onShellError: falla,
    });
  });
}

const RAIZ = resolve(__dirname, '../../..');
const leer = (rel: string) => readFileSync(join(RAIZ, rel), 'utf8');

/** Todo el código de la app, con la ruta desde su raíz. */
const codigo = (['app', 'components', 'hooks', 'lib'] as const).flatMap(dir =>
  readdirSync(join(RAIZ, dir), { recursive: true, encoding: 'utf8' })
    .filter(f => /\.tsx?$/.test(f))
    .map(f => `${dir}/${f.replace(/\\/g, '/')}`));

beforeEach(() => {
  vi.resetModules();
  vi.doUnmock('@/lib/textos/pt');
  vi.doUnmock('react');
  pedidos = 0;
});

describe('el catálogo se pide aparte', () => {
  it('LO TRAEN DOS ARCHIVOS, Y EL DEL NAVEGADOR CON `import()`', () => {
    // Un tercero que lo importe de forma estática lo devuelve al paquete de la
    // pantalla que lo use, y nada se pone rojo: la app sigue andando igual y
    // pesa un mega más. Que un componente no importe `servidor.ts` lo cuida
    // `server-only`, que hace fallar el build.
    const trae = /(?:from|import\()\s*'(?:\.\/|[^']*\/textos\/)pt'/;
    expect(codigo.length).toBeGreaterThan(300);
    expect(codigo.filter(f => trae.test(leer(f))).sort())
      .toEqual(['lib/textos/cliente.ts', 'lib/textos/servidor.ts']);
    expect(leer('lib/textos/cliente.ts')).not.toMatch(/from '\.\/pt'/);
    expect(leer('lib/textos/servidor.ts')).toMatch(/^import 'server-only';/);
  });

  it('EN CASTELLANO NO SE PIDE NUNCA', async () => {
    servirCatalogo(() => ({ 'Guardar en la nube': 'Salvar na nuvem' }));
    // `renderToStaticMarkup` no sabe esperar: si algo suspendiera, tiraría.
    expect(renderToStaticMarkup(await pantalla('es'))).toContain('Guardar en la nube');
    expect(pedidos).toBe(0);
  });

  it('EN PORTUGUÉS LA PANTALLA ESPERA EL CATÁLOGO: NO SALE PRIMERO EN CASTELLANO', async () => {
    servirCatalogo(() => ({ 'Guardar en la nube': 'Salvar na nuvem' }));
    const html = await primerEnvio(await pantalla('pt'));
    expect(html).toContain('Salvar na nuvem');
    expect(html).not.toContain('Guardar en la nube');
    expect(pedidos).toBe(1);
  });

  it('CON EL CATÁLOGO YA EN MEMORIA NO SE ESPERA, PERO A `use` SE LO LLAMA IGUAL', async () => {
    // Saltear `use` cuando el catálogo ya llegó anda acá y en el servidor, y en
    // el navegador es el error 467 de React: al retomar una pantalla que esperó,
    // cuenta con encontrar la misma llamada. No hay DOM para verlo pasar, así
    // que se mira la causa.
    servirCatalogo(() => ({ 'Guardar en la nube': 'Salvar na nuvem' }));
    let veces = 0;
    vi.doMock('react', async original => {
      const react = await original<typeof import('react')>();
      return { ...react, use: (x: Promise<void>) => { veces++; return react.use(x); } };
    });
    const { cargarCatalogo } = await import('@/lib/textos/cliente');
    await cargarCatalogo('pt');
    expect(renderToStaticMarkup(await pantalla('pt'))).toContain('Salvar na nuvem');
    expect(veces).toBe(1);
    expect(renderToStaticMarkup(await pantalla('es'))).toContain('Guardar en la nube');
    expect(veces).toBe(1);
  });

  it('SI EL CATÁLOGO NO LLEGA LA PANTALLA ABRE IGUAL, EN CASTELLANO', async () => {
    servirCatalogo(() => { throw new Error('sin señal'); });
    expect(await primerEnvio(await pantalla('pt'))).toContain('Guardar en la nube');
  });

  it('UN IDIOMA SIN CATÁLOGO NO HACE ESPERAR A NADIE', async () => {
    expect(renderToStaticMarkup(await pantalla('fr'))).toContain('Guardar en la nube');
  });

  it('EL CATÁLOGO QUE LLEGA ES EL MISMO QUE USA EL SERVIDOR', async () => {
    const { cargarCatalogo, textosEnMemoria } = await import('@/lib/textos/cliente');
    const { textos } = await import('@/lib/textos/servidor');
    await cargarCatalogo('pt');
    const oracion = 'Guardar en la nube';
    expect(textosEnMemoria('pt')(oracion)).toBe(textos('pt')(oracion));
    expect(textosEnMemoria('pt')(oracion)).not.toBe(oracion);
  });
});

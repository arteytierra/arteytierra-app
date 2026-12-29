import { createElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeAll, describe, expect, it } from 'vitest';
import type { Locale } from '@arteytierra/i18n';
import { ProveedorIdioma, useLocale, useTextos, useTextosRicos, rico } from '../../../lib/contextoIdioma';
import { cargarCatalogo } from '../../../lib/textos/cliente';
import { textos } from '../../../lib/textos/servidor';

/**
 * Que el idioma llegue de verdad al fondo del árbol.
 *
 * El resto de los tests de traducción miran el catálogo y el traductor, que
 * son funciones puras. Lo que ninguno puede ver es la cañería: que el
 * proveedor entregue el traductor a un componente que cuelga cinco niveles
 * más abajo, y que un componente **sin** proveedor arriba muestre castellano
 * en vez de romperse.
 *
 * Se renderiza con `renderToStaticMarkup` y `createElement` —sin JSX— para no
 * tocar la configuración de vitest, que a propósito sólo toma `.test.ts`: los
 * tests de esta app son de funciones puras y este es el único que necesita
 * montar un componente. Tampoco hace falta un DOM: el render a texto alcanza
 * para preguntar qué dice la pantalla.
 */

/** Un componente que sólo dice lo que le da el contexto. */
function Sonda(): ReactNode {
  const t = useTextos();
  return createElement('span', null, t('Guardar en la nube'));
}

/** Uno que cuelga de otros tres, para que el contexto tenga que viajar. */
function Hondo(): ReactNode {
  return createElement('div', null, createElement('div', null, createElement(Sonda)));
}

/** Uno que usa el énfasis. */
function ConEnfasis(): ReactNode {
  const tr = useTextosRicos();
  return createElement('p', null, tr('Elegí un elemento y colocalo *a escala real* sobre el mapa. Los redondos y los vehículos se estampan con un clic (el sello queda activo para poner varios); los *canteros y masas* se dibujan a mano (clic en cada vértice, Enter para cerrar). Se ven también en la vista 3D.'));
}

/**
 * Una que pregunta el idioma en vez de pedir una oración traducida.
 *
 * Es lo que hace `MarcaCastellano` del panel de contexto: la única razón
 * legítima para querer el `locale` en un componente cliente es hablar **de**
 * un texto que no se tradujo. Ver el docblock de `useLocale`.
 */
function SondaIdioma(): ReactNode {
  return createElement('span', null, useLocale());
}

function renderizar(nodo: ReactNode): string {
  return renderToStaticMarkup(nodo as Parameters<typeof renderToStaticMarkup>[0]);
}

/**
 * Un árbol envuelto en el proveedor, con los hijos **en las props**.
 *
 * No es cosmética: los tipos de React piden que el objeto de props satisfaga
 * el tipo del componente, y `ProveedorIdioma` declara `children` obligatorio.
 * Pasarlos como tercer argumento de `createElement` funciona en tiempo de
 * ejecución —por eso estos siete tests pasaban en verde— y no compila.
 *
 * Quedó escrito así en la rebanada anterior y la compuerta lo dijo: cuatro
 * errores `TS2769`, uno por llamada, en el único archivo que la rebanada
 * agregaba. Se dieron por limpios. Vale dejar la nota, porque es exactamente
 * la clase de error que ningún test puede encontrar: el que sólo existe para
 * el compilador.
 */
function conIdioma(locale: Locale, hijo: ReactNode): string {
  return renderizar(createElement(ProveedorIdioma, { locale, children: hijo }));
}

// `renderToStaticMarkup` no sabe esperar, así que el catálogo tiene que estar en
// memoria antes. Lo que pasa cuando no está lo mira `catalogoAparte.test.ts`.
beforeAll(() => cargarCatalogo('pt'));

describe('el idioma en el árbol cliente', () => {
  it('EL PROVEEDOR LLEGA AL FONDO DEL ÁRBOL', () => {
    const html = conIdioma('pt', createElement(Hondo));
    expect(html).toContain('Salvar na nuvem');
  });

  it('SIN PROVEEDOR SALE CASTELLANO, NO SE ROMPE', () => {
    // La misma degradación que la de una entrada que falta, una capa afuera:
    // olvidarse el proveedor tiene que costar una pantalla en castellano, no
    // una pantalla en blanco.
    expect(renderizar(createElement(Sonda))).toContain('Guardar en la nube');
  });

  it('EL CASTELLANO EXPLÍCITO NO TOCA NINGÚN CATÁLOGO', () => {
    const html = conIdioma('es', createElement(Sonda));
    expect(html).toContain('Guardar en la nube');
  });

  it('UN IDIOMA SIN CATÁLOGO TAMPOCO ROMPE', () => {
    const html = conIdioma('fr', createElement(Sonda));
    expect(html).toContain('Guardar en la nube');
  });

  it('EL ÉNFASIS SALE EN NEGRITA Y TRADUCIDO', () => {
    const html = conIdioma('pt', createElement(ConEnfasis));
    expect(html).toContain('<b>em escala real</b>');
    expect(html).toContain('<b>canteiros e maciços</b>');
    // La oración entera, no tres pedazos: eso es lo que la hace traducible.
    expect(html).toContain('Escolha um elemento');
  });

  it('LO RESALTADO PUEDE SER OTRA COSA QUE UNA NEGRITA', () => {
    // Las notas de los paneles mandan a otra pestaña desde el medio de la
    // frase, y la frase sigue siendo una.
    const html = renderizar(
      rico(
        textos('pt'),
        'Calculá primero la *topografía* (grilla densa) para analizar la visibilidad del terreno.',
        undefined,
        (txt) => createElement('button', null, txt),
      ) as ReactNode,
    );
    expect(html).toContain('<button>topografia</button>');
    expect(html).toContain('grade densa');
  });

  it('EL IDIOMA TAMBIÉN VIAJA, NO SÓLO EL TRADUCTOR', () => {
    // `useLocale()` cuelga de un contexto propio y no del traductor: son dos
    // proveedores anidados en `ProveedorIdioma`. Si alguien los desanida, el
    // traductor sigue funcionando y esto se pone rojo.
    expect(conIdioma('pt', createElement(SondaIdioma))).toContain('>pt<');
    expect(conIdioma('fr', createElement(SondaIdioma))).toContain('>fr<');
  });

  it('SIN PROVEEDOR EL IDIOMA ES EL DE LA CASA', () => {
    // La marca «ES» del panel de contexto se dibuja cuando el idioma **no**
    // es el de la casa. Si el default fuera otra cosa, un panel montado sin
    // proveedor —un test, una pantalla nueva— avisaría de una traducción
    // pendiente sobre un texto que la persona está leyendo en su idioma.
    expect(renderizar(createElement(SondaIdioma))).toContain('>es<');
  });

  it('`rico` ES LO QUE USA QUIEN MONTA EL PROVEEDOR', () => {
    // Un componente no puede leer el contexto que él mismo provee: el hook le
    // devolvería castellano siempre, y en silencio. `MapaTerrenoApp` está en
    // ese caso y por eso llama a la función con su propio traductor.
    const html = renderizar(rico(textos('pt'), 'Guardar en la nube') as ReactNode);
    expect(html).toContain('Salvar na nuvem');
  });
});

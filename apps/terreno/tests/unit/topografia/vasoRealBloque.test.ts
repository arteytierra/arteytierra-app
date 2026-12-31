/**
 * Lo que se lee del vaso real en la pestaña de represas.
 *
 * El motor tiene sus casos en `vaso.test.ts`. Acá se lee la frase que decide una
 * obra: si el agua se va por una silla del terreno, ahí va el vertedero; si le
 * da la vuelta al muro por la punta, un vertedero ahí se come el estribo. El
 * bloque mandaba a poner el vertedero en los dos casos.
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeAll, describe, expect, it } from 'vitest';
import { VasoRealBloque } from '@/components/VasoRealBloque';
import { ProveedorIdioma } from '@/lib/contextoIdioma';
import { cargarCatalogo } from '@/lib/textos/cliente';
import { nivelVaso, vasoDesdeMuro, type Vaso } from '@/lib/vaso';
import type { ResultadoEmbalse } from '@/lib/cutfill';
import { grillaMetrica, puntoMetrico } from './_grilla';

// El render a texto no sabe esperar: el catálogo tiene que estar en memoria.
beforeAll(() => cargarCatalogo('pt'));

function leer(vaso: Vaso, nivel: number, poligono_m3 = 1_000, locale: 'es' | 'pt' = 'es') {
  const res = { volumen_m3: poligono_m3, area_inundada_m2: 1_000 } as ResultadoEmbalse;
  const props = { locale, children: createElement(VasoRealBloque, { vaso, nivelVaso: nivelVaso(vaso, nivel), res, nivel }) };
  return renderToStaticMarkup(createElement(ProveedorIdioma, props))
    .replace(/<[^>]+>/g, '|').replace(/\u00a0/g, ' ').replace(/\|+/g, '|');
}

// Un valle en V que sube 2 % a lo largo y 10 % a los costados, con un muro de
// 40 m que lo cruza en x = 40: retiene hasta su punta, 2 m sobre el fondo.
const enV = (x: number, y: number) => 100 + 0.02 * (x - 40) + 0.1 * Math.abs(y - 80);
const muroDe40 = (g: ReturnType<typeof grillaMetrica>) => vasoDesdeMuro(g, {
  a: puntoMetrico(g, 40, 60), b: puntoMetrico(g, 40, 100),
}, { referenciaAguasArriba: puntoMetrico(g, 70, 80) })!;
const valle = grillaMetrica(161, 161, 1, enV);
const cruzado = muroDe40(valle);

describe('el bloque del vaso real, impreso', () => {
  it('cuando el agua le da la vuelta al muro, no manda a poner un vertedero ahí', () => {
    const texto = leer(cruzado, 101);
    expect(texto).toContain('Hasta ahí el muro retiene. Por encima el agua le da la vuelta por la punta');
    expect(texto).toMatch(/Al nivel actual quedan 1,1 m de margen/);
    expect(texto).not.toContain('Ahí va el vertedero');
    expect(texto).not.toContain('por encima de ese tope');
  });

  it('por una silla del terreno, sí', () => {
    // El mismo valle con una abra en la ladera, a 101 m y lejos del muro.
    const g = grillaMetrica(161, 161, 1, (x, y) =>
      Math.abs(x - 60) < 3 && y > 85 ? 101 - 0.005 * Math.abs(y - 100) : enV(x, y));
    const v = muroDe40(g);
    expect(v.derramePorEstribo).toBe(false);
    const texto = leer(v, 100.5);
    expect(texto).toContain('Ahí va el vertedero');
    expect(texto).not.toContain('le da la vuelta');
  });

  it('más arriba del tope dice que los números son los del vaso lleno', () => {
    const lleno = leer(cruzado, cruzado.cotaDerrame_m), pasado = leer(cruzado, 108);
    const agua = (s: string) => /Vaso real · agua\|([\d.]+) m³/.exec(s)![1];
    expect(agua(pasado)).toBe(agua(lleno));
    expect(pasado).toContain('Los números del vaso real son los del vaso lleno hasta el tope');
    expect(pasado).not.toContain('de margen');
  });

  it('si el valle se sale del relieve, igual dice hasta dónde aguanta el muro', () => {
    const v = muroDe40(grillaMetrica(161, 101, 1, enV));
    expect(v.tipoTope).toBe('borde_del_dem');
    const texto = leer(v, 108);
    expect(texto).toContain('Límite del relieve disponible|101,2 m');
    expect(texto).toContain('arriba de los 102,1 m no retiene: ahí el agua le da la vuelta al muro');
    expect(texto).toContain('Los números del vaso real son los del vaso lleno hasta el tope');
    expect(leer(v, 101.5)).not.toContain('por encima de ese tope');
  });

  it('un muro que no retiene nada lo dice, sin margen ni vertedero', () => {
    const acostado = vasoDesdeMuro(valle, { a: puntoMetrico(valle, 60, 80), b: puntoMetrico(valle, 90, 80) }, {
      referenciaAguasArriba: puntoMetrico(valle, 75, 100),
    })!;
    const texto = leer(acostado, 101);
    expect(texto).toContain('Este muro no retiene agua');
    expect(texto).toContain('A este nivel no queda agua contra el muro');
    expect(texto).not.toMatch(/vertedero|de margen|le da la vuelta/);
  });

  it('en portugués, sin una palabra en castellano en lo que cambió', () => {
    const texto = leer(cruzado, 108, 1_000, 'pt');
    expect(texto).toContain('Até ali o barramento retém');
    expect(texto).toContain('Os números do reservatório real são os do reservatório cheio até o teto');
    expect(texto).not.toMatch(/muro|agua |vertedero/);
  });
});

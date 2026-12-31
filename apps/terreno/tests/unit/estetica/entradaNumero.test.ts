/**
 * El campo de número, como sale dibujado. Lo que pasa al tipear vive en
 * `@arteytierra/i18n/numeroEscrito` y se prueba en `tests/unit/economia/numeroEscrito.test.ts`.
 */
import { describe, expect, it } from 'vitest';
import { createElement, type ComponentProps } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { EntradaNumero } from '@/components/EntradaNumero';
import { CampoNumero } from '@/components/CampoNumero';
import { PinItem } from '@/components/mapa/controles';

const html = (p: Partial<ComponentProps<typeof EntradaNumero>>) =>
  renderToStaticMarkup(createElement(EntradaNumero, { valor: null, alCambiar: () => {}, ...p }));
const visto = (p: Partial<ComponentProps<typeof EntradaNumero>>) => /value="([^"]*)"/.exec(html(p))?.[1];

describe('EntradaNumero', () => {
  it('muestra los miles separados y los decimales con coma', () => {
    // Los miles a la vista son la única señal de que «1.200» se leyó mil doscientos.
    expect(visto({ valor: 1200 })).toBe('1.200');
    expect(visto({ valor: 0.85 })).toBe('0,85');
    expect(visto({ valor: 12345.6789 })).toBe('12.345,6789');
    expect(visto({ valor: 12.3456, decimales: 2 })).toBe('12,35');
  });

  it('LEE LO QUE LA PANTALLA GUARDÓ COMO TEXTO', () => {
    // Los proyectos guardados traen «0.3» y «1200»: si se releyeran con la regla
    // del idioma, un «1.250» guardado con el campo viejo pasaría a ser mil.
    expect(visto({ valor: '0.3' })).toBe('0,3');
    expect(visto({ valor: '1200' })).toBe('1.200');
    expect(visto({ valor: '1.250' })).toBe('1,25');
  });

  it('un cero se ve, y un campo sin dato queda vacío', () => {
    expect(visto({ valor: 0 })).toBe('0');
    for (const valor of [null, '', NaN, 'x']) expect(visto({ valor }), String(valor)).toBe('');
    expect(html({ vacio: 'm' })).toContain('placeholder="m"');
  });

  it('no es un campo nativo, y el teclado trae lo que hace falta', () => {
    expect(html({})).toContain('type="text"');
    expect(html({ min: 0 })).toContain('inputMode="decimal"');
    expect(html({ min: -12 })).toContain('inputMode="text"');
  });
});

describe('CampoNumero', () => {
  it('en el presupuesto un cero se ve vacío', () => {
    const campo = (valor: number) => renderToStaticMarkup(createElement(CampoNumero, { valor, alCambiar: () => {}, rotulo: 'Precio' }));
    expect(campo(0)).toContain('value=""');
    expect(campo(14490)).toContain('value="14.490"');
    expect(campo(14490)).toContain('aria-label="Precio"');
  });
});

describe('las coordenadas de un pin', () => {
  it('se corrigen en un campo de texto, y van con punto', () => {
    const nada = () => {};
    const fila = renderToStaticMarkup(createElement(PinItem, {
      pin: { id: 'p', nombre: 'Tanque', icono: '📍', color: '#2f5d3a', notas: '', lat: -31.42345123, lng: -64.18776 },
      editando: true, onEdit: nada, onUpdate: nada, onDelete: nada,
    }));
    const campo = (rotulo: string) => fila.match(/<input[^>]*>/g)!.find(i => i.includes(`aria-label="${rotulo}"`))!;
    for (const [rotulo, v] of [['Latitud', '-31.423451'], ['Longitud', '-64.187760']] as const) {
      expect(campo(rotulo)).toContain('type="text"');
      expect(campo(rotulo)).toContain(`value="${v}"`);
    }
  });
});

/**
 * El presupuesto ya dibujado, en el panel y en el informe.
 *
 * El defecto que esto cuida no estaba en ninguna cuenta: el motor sumaba bien
 * ceros. Se veía recién en lo impreso, así que se lee lo impreso. Va con el
 * mismo truco que `estetica/contextoIdioma.test.ts`: render a texto, sin DOM.
 */
import { createElement, type ComponentProps } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeAll, describe, it, expect, vi } from 'vitest';
import { EconomiaPanel } from '@/components/EconomiaPanel';
import { InformeView } from '@/components/InformeView';
import {
  calcularEconomia, rubrosDesdeProyecto, type EconomiaResumen, type EntradaEconomia,
} from '@/lib/economia';
import { cargarCatalogo } from '@/lib/textos/cliente';
import type { InformeData } from '@/lib/informe';
import type { MetricasPoligono } from '@/lib/geometria';
import type { RiegoResumen } from '@/lib/riego';

vi.mock('next/navigation', () => ({ useRouter: () => ({}), usePathname: () => '/', useSearchParams: () => new URLSearchParams() }));

// El render a texto no sabe esperar: el catálogo tiene que estar en memoria.
beforeAll(() => cargarCatalogo('pt'));

const texto = (html: string) => html
  .replace(/<[^>]+>/g, '|').replace(/&gt;/g, '>').replace(/\u00a0/g, ' ').replace(/\|+/g, '|');

const metricas = { perimetro_m: 800, linderos: Array.from({ length: 6 }, () => ({})) } as unknown as MetricasPoligono;
const riego = { sistema: 'Pivote central', area_ha: 4 } as RiegoResumen;

const resumen = (x: Partial<EntradaEconomia> = {}) => calcularEconomia({
  rubros: rubrosDesdeProyecto({ metricas, riego }), moneda: 'USD', arsPorUsd: 1655,
  ingreso: { valor: 5000, moneda: 'USD' }, costoOperativo: { valor: 1000, moneda: 'USD' }, ...x,
});
const completo = (x: Partial<EntradaEconomia> = {}) => resumen({ rubros: rubrosDesdeProyecto({ metricas: { ...metricas, linderos: [] }, riego }), ...x });

const informe = (economia: EconomiaResumen, x: Partial<ComponentProps<typeof InformeView>> = {}) => {
  const datos = {
    nombre: 'Prueba', fecha: '2026-12-28T12:00:00.000Z', economia,
    mojones: [[-31.0, -64.0], [-31.0, -64.002], [-31.002, -64.002], [-31.002, -64.0]]
      .map(([lat, lng], i) => ({ id: `m${i}`, numero: i + 1, lat, lng })),
  } as unknown as InformeData;
  const t = texto(renderToStaticMarkup(createElement(InformeView, { datos, ...x })));
  // Sólo la sección: los mojones de arriba también traen metros y precios no.
  const desde = t.lastIndexOf(x.locale === 'pt' ? 'Orçamento e retorno' : 'Presupuesto y retorno');
  expect(desde).toBeGreaterThan(0);
  return t.slice(desde, desde + 2500);
};
const html = (resumenInicial: EconomiaResumen, arsPorUsd: number | null = 1655) => renderToStaticMarkup(createElement(EconomiaPanel, {
  metricas, redAgua: null, represa: null, riego, arsPorUsd, resumenInicial, onResumen: () => {},
}));
/** Lo escrito en los campos de precio: no es texto, así que se lee del HTML. */
const precios = (h: string) => [...h.matchAll(/<input[^>]*title="Precio [^>]*>/g)]
  .map(m => /value="([^"]*)"/.exec(m[0])?.[1]);

describe('el presupuesto en el informe', () => {
  it('IMPRIME EL PRECIO PUBLICADO CON SUS CENTAVOS, EL SUBTOTAL Y LA FUENTE', () => {
    const t = informe(completo());
    expect(t).toContain('|Alambrado perimetral|800 m|US$ 10,30|US$ 8.240|');
    expect(t).toContain('|Instalación de riego|4 ha|US$ 2.500|US$ 10.000|');
    expect(t).toContain('|Inversión total|US$ 18.240|obras|');
    expect(t).toContain('INTA Bordenave, marzo de 2026');
    expect(t).toContain('pivote de dos o tres posiciones');
    expect(t).not.toContain('goteo enterrado');
    expect(t).toMatch(/\|4,6 años\|/); // 18.240 / 4.000
  });

  it('SI FALTA UN PRECIO, NI EL TOTAL NI EL RETORNO SE LEEN COMO COMPLETOS', () => {
    const t = informe(resumen());
    expect(t).toContain('|Conjuntos de esquina|6 u|sin precio|—|');
    expect(t).toContain('|Inversión parcial|US$ 18.240|falta el precio de 1 renglón|');
    expect(t).toContain('|al menos 4,6 años|');
    expect(t).not.toContain('Inversión total');
  });

  it('un presupuesto guardado en cero no anuncia una inversión de US$ 0', () => {
    const viejo = {
      moneda: 'USD', total: 0, porCategoria: [{ categoria: 'Cierres', subtotal: 0 }],
      rubros: [
        { id: 'a', categoria: 'Cierres', concepto: 'Alambrado perimetral', cantidad: 800, unidad: 'm', precioUnit: 0, subtotal: 0 },
        { id: 'b', categoria: 'Cierres', concepto: 'Postes', cantidad: 100, unidad: 'u', precioUnit: 0, subtotal: 0 },
      ],
      ingresoAnual: 0, costoOperativoAnual: 0, margenAnual: 0, payback_anios: null,
    } as EconomiaResumen;
    const t = informe(viejo);
    expect(t).toContain('|Inversión parcial|—|faltan los precios de 2 renglones|');
    expect(t).not.toMatch(/US\$ 0/);
  });

  it('en pesos dice con qué dólar se pasó', () => {
    const t = informe(completo({ moneda: 'ARS' }));
    expect(t).toContain('|800 m|$ 17.046,50|$ 13.637.200|');
    expect(t).toContain('un dólar de 1.655 pesos argentinos');
    expect(informe(completo())).not.toContain('un dólar de');
  });

  it('habla portugués', () => {
    const t = informe(resumen(), { locale: 'pt' });
    expect(t).toContain('sem preço');
    expect(t).toContain('Investimento parcial');
    expect(t).toContain('março de 2026');
    expect(t).not.toMatch(/sin precio|según|renglón/);
  });
});

describe('el presupuesto en el panel', () => {
  it('marca lo que falta y dice de dónde sale lo que vino cargado', () => {
    const h = html(resumen());
    const t = texto(h);
    expect(precios(h)).toEqual(['10,3', '', '2.500']);
    expect(t).toContain('|Total parcial|US$ 18.240|');
    expect(t).toContain('Falta el precio de 1 renglón');
    expect(t).toContain('INTA Bordenave');
    expect(t).toContain('al menos 4,6 años');
  });

  it('sin la cotización, en pesos pide el dólar en vez de cambiar el signo', () => {
    const h = html(resumen({ moneda: 'ARS', arsPorUsd: null }), null);
    expect(precios(h)).toEqual(['', '', '']);
    expect(texto(h)).toContain('Poné a cuánto está el dólar');
    expect(texto(h)).toContain('|Total parcial|—|');
  });

  it('con la cotización, en pesos muestra el precio convertido', () => {
    expect(precios(html(resumen({ moneda: 'ARS' })))).toEqual(['17.046,5', '', '4.137.500']);
  });
});

/**
 * La represa con un nivel de agua que el muro no retiene.
 *
 * El volumen sale del polígono dibujado, que suma agua hasta el nivel que se le
 * pida aunque el muro termine antes. El número no se toca, pero en el papel que
 * lee un cliente no puede salir solo.
 */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { InformeView } from '@/components/InformeView';
import { textoDeAviso } from '@/lib/aviso';
import { cumpleForma, FORMAS } from '@/lib/informeMetadatos';
import { avisosNivelSobreMuro, type RepresaResumen } from '@/lib/represa';
import { confianzaRepresa } from '@/lib/saludCalculo';
import { cargarCatalogo } from '@/lib/textos/cliente';
import type { InformeData } from '@/lib/informe';

vi.mock('next/navigation', () => ({ useRouter: () => ({}), usePathname: () => '/', useSearchParams: () => new URLSearchParams() }));

// El render a texto no sabe esperar: el catálogo tiene que estar en memoria.
beforeAll(() => cargarCatalogo('pt'));

const represa: RepresaResumen = {
  capacidad_m3: 468_867, demanda_m3_mes: 120, cuenca_ha: 60, confiabilidad_pct: 100, aguanta: true,
  volumen_min_m3: 300_000, mes_critico: 8, aporte_anual_m3: 90_000,
};
const sobre = { nivel_m: 637.4, hasta_m: 634.28, nada: false };

function leer(r: RepresaResumen, locale?: 'pt'): string {
  const datos = {
    proyecto: { nombre: 'P' }, fecha: '2026-12-31', represa: r,
    mojones: [[-31.9, -65], [-31.9, -64.99], [-31.89, -64.99], [-31.89, -65]].map(([lat, lng], i) => ({ id: `m${i}`, numero: i + 1, lat: lat!, lng: lng! })),
  } as unknown as InformeData;
  return renderToStaticMarkup(createElement(InformeView, { datos, ...(locale ? { locale } : {}) }))
    .replace(/<[^>]+>/g, '|').replace(/\u00a0/g, ' ').replace(/\|+/g, '|');
}

describe('el nivel que el muro no retiene', () => {
  it('sale en el informe, antes del volumen', () => {
    const texto = leer({ ...represa, sobre_muro: sobre });
    const aviso = texto.indexOf('está arriba de lo que retiene este muro: según el relieve, a los 634,3 m el agua ya se va');
    expect(aviso).toBeGreaterThan(0);
    expect(texto.indexOf('468.867')).toBeGreaterThan(aviso);
    expect(texto).toContain('El nivel de agua elegido, 637,4 m');
  });

  it('y si el muro alcanza, no se dice nada', () => {
    expect(leer(represa)).not.toMatch(/no retiene|según el relieve/i);
  });

  it('un muro que no junta agua se dice con esas palabras', () => {
    const texto = leer({ ...represa, sobre_muro: { ...sobre, nada: true } });
    expect(texto).toContain('este muro no junta agua');
    expect(texto).not.toContain('637,4');
  });

  it('con un relieve grueso para ese muro, no se da el sitio por perdido', () => {
    const grueso = { paso_m: 30.92, muro_m: 45.3 };
    const texto = leer({ ...represa, sobre_muro: { ...sobre, nada: true, grueso } });
    expect(texto).toContain('El relieve mide cada 30,9 m y este muro tiene 45: a esa escala puede no ver la quebrada');
    expect(texto).toContain('medí el sitio con nivel');
    expect(leer({ ...represa, sobre_muro: sobre })).not.toContain('El relieve mide cada');
  });

  it('y en portugués, entero', () => {
    const texto = leer({ ...represa, sobre_muro: { ...sobre, grueso: { paso_m: 30, muro_m: 45 } } }, 'pt');
    expect(texto).toContain('O barramento não retém o nível escolhido');
    expect(texto).toContain('aos 634,3 m a água já vai embora');
    expect(texto).toContain('O relevo mede a cada 30 m');
  });

  it('baja la confianza del cálculo y va primero', () => {
    const base = {
      hayClima: true, area_espejo_m2: 10_000, cuenca_ha: 30, cuencaCalculada: true,
      infiltracion_mm_dia: 3, grupo: 'C' as const, fuenteDem: 'ahnnl' as const,
    };
    expect(confianzaRepresa(base).nivel).toBe('alta');
    const c = confianzaRepresa({ ...base, sobreMuro: sobre });
    expect(c.nivel).toBe('baja');
    expect(textoDeAviso(c.avisos[0]!.titulo)).toBe('El muro no retiene el nivel elegido');
    expect(c.avisos[0]!.detalle).toEqual(avisosNivelSobreMuro(sobre));
  });

  it('se guarda con el proyecto, y mal formado no se lee', () => {
    expect(cumpleForma({ ...represa, sobre_muro: sobre }, FORMAS.represa)).toBe(true);
    expect(cumpleForma(represa, FORMAS.represa)).toBe(true);
    expect(cumpleForma({ ...represa, sobre_muro: { nivel_m: 1 } }, FORMAS.represa)).toBe(false);
    expect(cumpleForma({ ...represa, sobre_muro: { ...sobre, grueso: { paso_m: 30, muro_m: 45 } } }, FORMAS.represa)).toBe(true);
    expect(cumpleForma({ ...represa, sobre_muro: { ...sobre, grueso: { paso_m: 30 } } }, FORMAS.represa)).toBe(false);
  });
});

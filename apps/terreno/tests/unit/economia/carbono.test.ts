/**
 * Tests del dominio "economía" — estimador de carbono del suelo.
 * Conversión C→CO₂, stock por hectárea y captura anual según prácticas.
 */
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { C_A_CO2, stockSueloTha, calcularCarbono } from '@/lib/carbono';

const raiz = join(fileURLToPath(new URL('.', import.meta.url)), '..', '..', '..', '..', '..');
const leer = (p: string) => readFileSync(join(raiz, p), 'utf8');

describe('C_A_CO2', () => {
  it('es la relación de masas 44/12', () => {
    expect(C_A_CO2).toBeCloseTo(44 / 12, 10);
  });
});

describe('stockSueloTha', () => {
  it('SOC(t/ha) = SOC(g/kg) · densidad · prof / 10', () => {
    expect(stockSueloTha(20, 1.3, 30)).toBeCloseTo(78, 5); // 20·1.3·30/10
  });

  it('la profundidad por defecto es 30 cm', () => {
    expect(stockSueloTha(20, 1.3)).toBe(stockSueloTha(20, 1.3, 30));
  });
});

describe('calcularCarbono', () => {
  it('suma las tasas de las prácticas activas y las convierte a CO₂e', () => {
    const r = calcularCarbono(10, null, null, ['pastoreo', 'cobertura']); // 0.5 + 0.3
    // 10 ha · 0.8 tC/ha · (44/12)
    expect(r.captura_anual_tCO2e).toBeCloseTo(10 * 0.8 * (44 / 12), 5);
    expect(r.captura_10anios_tCO2e).toBeCloseTo(r.captura_anual_tCO2e * 10, 5);
    expect(r.practicas).toHaveLength(2);
    expect(r.autos_equiv_anio).toBeCloseTo(r.captura_anual_tCO2e / 4.6, 5);
  });

  it('sin datos de suelo el stock queda en null', () => {
    const r = calcularCarbono(10, null, 1.3, ['pastoreo']);
    expect(r.stock_suelo_tCO2e).toBeNull();
    expect(r.stock_suelo_tCO2e_ha).toBeNull();
  });

  it('con datos de suelo calcula el stock total y por hectárea', () => {
    const r = calcularCarbono(10, 20, 1.3, []);
    expect(r.stock_suelo_tCO2e_ha).toBeCloseTo(78 * (44 / 12), 3);
    expect(r.stock_suelo_tCO2e).toBeCloseTo(78 * (44 / 12) * 10, 2);
    expect(r.captura_anual_tCO2e).toBe(0); // sin prácticas
  });

  it('un id de práctica desconocido se ignora', () => {
    const r = calcularCarbono(10, null, null, ['inexistente']);
    expect(r.captura_anual_tCO2e).toBe(0);
    expect(r.practicas).toEqual([]);
  });
});

/*
 * El estimador de carbono es el único motor de acequia cuyos coeficientes no
 * citan de dónde salen, y su resultado sale impreso en el informe de un
 * comitente. Hasta el 24/12/2026 el código y las dos pantallas decían que
 * eran «valores medios de literatura», que era una afirmación falsa: ninguna
 * de las cinco tasas tiene fuente, la del compost está expresada por año
 * cuando la literatura la mide por aplicación, y la suma de las cinco queda
 * por encima de todo lo publicado.
 *
 * Los números se dejaron como estaban —cambiarlos es una decisión de Jonatan,
 * porque ya salieron impresos— y lo que se sacó fue la afirmación. Estos
 * tests vigilan eso: que no vuelva, y que el relevamiento que la reemplaza
 * siga existiendo.
 */
describe('el carbono no afirma un respaldo que no tiene', () => {
  const RELEVAMIENTO = '_research/fuentes-suelo-clima/global/carbono-suelo-por-practica.md';

  it('ni el motor ni las pantallas dicen «coeficientes medios de literatura»', () => {
    for (const p of [
      'apps/terreno/lib/carbono.ts',
      'apps/terreno/components/CarbonoPanel.tsx',
      'apps/terreno/components/InformeView.tsx',
      'apps/terreno/lib/textos/pt.ts',
    ]) {
      expect(leer(p), p).not.toContain('coeficientes medios de literatura');
      expect(leer(p), p).not.toContain('coeficientes médios de literatura');
    }
  });

  it('el motor apunta al relevamiento de las fuentes', () => {
    expect(leer('apps/terreno/lib/carbono.ts')).toContain('carbono-suelo-por-practica');
  });

  it('el relevamiento existe y nombra las fuentes de las cinco prácticas', () => {
    const doc = leer(RELEVAMIENTO);
    // Las dos que fijan los dos hallazgos de método: el pulso del compost y
    // la redistribución del no laboreo.
    expect(doc).toContain('Silver');
    expect(doc).toContain('Luo');
    expect(doc).toContain('Poeplau');
  });

  it('las cinco tasas siguen siendo las que ya se imprimieron', () => {
    // Si alguien las cambia, este test falla y obliga a pasar por la
    // decisión: no hay staging y el número viejo ya está en informes
    // entregados.
    const r = calcularCarbono(1, null, null,
      ['pastoreo', 'cobertura', 'agroforesteria', 'compost', 'no_laboreo']);
    expect(r.captura_anual_tCO2e / C_A_CO2).toBeCloseTo(2.9, 6);
  });
});

/**
 * Tests del dominio "economía" — estimador de carbono del suelo.
 * Conversión C→CO₂, stock por hectárea y captura anual según prácticas.
 */
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { C_A_CO2, PRACTICAS, stockSueloTha, calcularCarbono } from '@/lib/carbono';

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
  it('suma los regímenes activos y los convierte a CO₂e', () => {
    // 0,51 de Johnson et al. (2022) + 0,32 de Poeplau & Don (2015).
    const r = calcularCarbono(10, null, null, ['pastoreo', 'cobertura']);
    expect(r.captura_anual_tCO2e).toBeCloseTo(10 * 0.83 * (44 / 12), 5);
    // Sin pulsos, los diez años son diez veces el año.
    expect(r.captura_10anios_tCO2e).toBeCloseTo(r.captura_anual_tCO2e * 10, 5);
    expect(r.practicas).toHaveLength(2);
    expect(r.autos_equiv_anio).toBeCloseTo(r.captura_anual_tCO2e / 4.6, 5);
    // Dos regímenes todavía no son un techo.
    expect(r.cota_superior).toBe(false);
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

  it('cada práctica declara su fuente y su valor cae dentro del rango publicado', () => {
    for (const p of PRACTICAS) {
      // Sin fuente, el número no va. Es la regla de la skill del motor de
      // cálculo y es lo que acá faltaba.
      expect(p.fuente.length, p.id).toBeGreaterThan(20);
      const [min, max] = p.rango_tC_ha;
      expect(min, p.id).toBeLessThanOrEqual(max);
      expect(p.valor_tC_ha, p.id).toBeGreaterThanOrEqual(min);
      expect(p.valor_tC_ha, p.id).toBeLessThanOrEqual(max);
      // La profundidad se declara o se admite que no se verificó; nunca se
      // rellena con un supuesto.
      expect(p.profundidad_cm === null || p.profundidad_cm > 0, p.id).toBe(true);
    }
  });

  it('los valores son los de las fuentes, no los de antes', () => {
    const por = (id: string) => PRACTICAS.find(p => p.id === id)!;
    // Poeplau & Don (2015): 0,32 ± 0,08 tC/ha/año a 22 cm. Es el caso resuelto
    // de la literatura que ancla este motor.
    expect(por('cobertura').valor_tC_ha).toBeCloseTo(0.32, 6);
    expect(por('cobertura').profundidad_cm).toBe(22);
    expect(por('cobertura').rango_tC_ha).toEqual([0.24, 0.40]);
    // Johnson et al. (2022): 0,51 sobre 17,6 años de adopción.
    expect(por('pastoreo').valor_tC_ha).toBeCloseTo(0.51, 6);
    // Luo, Wang & Sun (2010), muestreo a más de 40 cm: la siembra directa
    // redistribuye el carbono en el perfil y no lo agrega. Por eso es cero, y
    // si alguien lo vuelve a poner en 0,2 este test lo dice.
    expect(por('no_laboreo').valor_tC_ha).toBe(0);
    expect(por('no_laboreo').profundidad_cm).toBe(40);
  });

  it('una enmienda es un pulso por aplicación y no se multiplica por los años', () => {
    // Silver et al. (2018): 2,1 ± 1,0 tC/ha por una aplicación única.
    const compost = PRACTICAS.find(p => p.id === 'compost')!;
    expect(compost.forma).toBe('pulso');
    expect(compost.valor_tC_ha).toBeCloseTo(2.1, 6);

    const r = calcularCarbono(10, null, null, ['compost']);
    // No hay captura anual: el pulso no es una tasa.
    expect(r.captura_anual_tCO2e).toBe(0);
    expect(r.pulso_unico_tCO2e).toBeCloseTo(10 * 2.1 * C_A_CO2, 5);
    // Y a diez años entra UNA vez, no diez. Con el 0,4 tC/ha/año que había,
    // acá salían 4 tC/ha donde la literatura da unos 2 tC/ha en total.
    expect(r.captura_10anios_tCO2e).toBeCloseTo(10 * 2.1 * C_A_CO2, 5);
  });

  it('con tres o más regímenes el total se declara techo y no expectativa', () => {
    const dos = calcularCarbono(1, null, null, ['pastoreo', 'cobertura']);
    expect(dos.cota_superior).toBe(false);
    const tres = calcularCarbono(1, null, null,
      ['pastoreo', 'cobertura', 'agroforesteria']);
    expect(tres.cota_superior).toBe(true);
    // El no laboreo no cuenta para el techo: su tasa publicada es cero, así
    // que no apila nada.
    const conCero = calcularCarbono(1, null, null,
      ['pastoreo', 'cobertura', 'no_laboreo']);
    expect(conCero.cota_superior).toBe(false);
  });

  it('una práctica que no suma carbono se nombra en vez de callarse', () => {
    const r = calcularCarbono(1, null, null, ['pastoreo', 'no_laboreo']);
    expect(r.sin_captura).toEqual(['Siembra directa / sin laboreo']);
    // Pero sigue apareciendo entre las practicadas: se hace, aunque no sume.
    expect(r.practicas).toHaveLength(2);
  });

  it('el resumen lleva las fuentes de las prácticas activas', () => {
    const r = calcularCarbono(1, null, null, ['cobertura']);
    expect(r.fuentes).toHaveLength(1);
    expect(r.fuentes?.[0]).toContain('Poeplau');
  });
});

/**
 * Qué se vende solo, qué se promete y con qué cotización.
 *
 * Hasta el 31/12/2026 acá también se comparaba la vidriera de `/acequia` contra
 * el catálogo, renglón por renglón. Esa página se sacó: la vidriera que queda es
 * la de `acequia.app`, que tiene su propia prueba contra lo que publica
 * `/api/terreno/estado-pagos`. El recorrido del cobro, con los proveedores
 * simulados, está en `acequia-cobro-estudio.test.ts`.
 */
import { describe, it, expect, afterEach } from 'vitest';
import {
  ACEQUIA_PLANS, ACEQUIA_FEATURES, ACEQUIA_FEATURES_VITRINA, acequiaSelfCheckout, type AcequiaPlanId,
} from '@arteytierra/config/acequia';

const IDS: AcequiaPlanId[] = ['semilla', 'personal', 'profesional', 'estudio'];

describe('qué se contrata solo', () => {
  it('qué planes se venden solos es una decisión, y ésta es la vigente', () => {
    // El único lugar que la clava. Cambiarla abre o cierra un cobro, así que
    // tiene que ser un acto y no el efecto de otra cosa: todo lo demás —la
    // vidriera, el checkout, la guía y el bot— la lee del catálogo.
    //
    // Al cambiarla hay que regenerar la copia de la landing, que vive en otro
    // repositorio: `npm run planes:traer` en `acequia-landing`.
    const solos = IDS.filter((id) => acequiaSelfCheckout(id));
    expect(solos).toEqual(['personal', 'profesional', 'estudio']);
  });

  it('nadie anuncia las cuentas de Estudio como trabajo compartido', () => {
    // Son cinco cuentas independientes. «Varias cuentas sobre la misma cartera»
    // estuvo en el catálogo y en las preguntas frecuentes hasta el 26/12/2026.
    const { etiqueta, salvedad } = ACEQUIA_FEATURES_VITRINA.colaboracion;
    expect(etiqueta).not.toMatch(/misma cartera/);
    expect(salvedad).toMatch(/no ve los de las demás/);
  });

  it('un plan gratis no necesita autoservicio: se resuelve con el registro', () => {
    expect(ACEQUIA_PLANS.semilla.monthlyUsd).toBeNull();
    expect(ACEQUIA_PLANS.semilla.selfCheckout).toBe(false);
  });

  it('acequiaSelfCheckout sigue aceptando el nombre viejo del plan', () => {
    // Un link viejo o la metadata de un pago en vuelo pueden traer 'disenador'.
    expect(acequiaSelfCheckout('disenador')).toBe(true);
    expect(acequiaSelfCheckout('no_existe')).toBe(false);
    expect(acequiaSelfCheckout('semilla')).toBe(false);
  });

  it('todo plan que se contrata solo tiene precio en los dos períodos', () => {
    for (const id of IDS) {
      if (!ACEQUIA_PLANS[id].selfCheckout) continue;
      expect(ACEQUIA_PLANS[id].monthlyUsd).toBeGreaterThan(0);
      expect(ACEQUIA_PLANS[id].annualUsd).toBeGreaterThan(0);
    }
  });
});

/**
 * La cotización del peso es un precio, y los precios no se escriben dos veces.
 *
 * La vidriera tenía `ARS_POR_USD = 1500` y hasta lo imprimía en la letra chica
 * ("Precios en pesos a 1500 $/USD"), mientras `crearPreapprovalMp` armaba el
 * importe con `ACEQUIA_ARS_PER_USD`. Si esa variable no vale 1500 —y no tiene
 * por qué, es la que se actualiza cuando se mueve el dólar—, el visitante leía
 * un precio y se le cobraba otro.
 */
describe('la cotización que se muestra es la que se cobra', () => {
  const original = process.env.ACEQUIA_ARS_PER_USD;
  afterEach(() => {
    if (original === undefined) delete process.env.ACEQUIA_ARS_PER_USD;
    else process.env.ACEQUIA_ARS_PER_USD = original;
  });

  async function cotizacion() {
    return import('@/lib/terreno/cotizacion');
  }

  it('sin la variable no se muestra ningún precio en pesos', async () => {
    delete process.env.ACEQUIA_ARS_PER_USD;
    const { tasaArsPorUsdParaMostrar, tasaArsPorUsd } = await cotizacion();
    expect(tasaArsPorUsdParaMostrar()).toBeNull();
    // Para cobrar, en cambio, la ausencia tiene que explotar: un preapproval con
    // importe NaN es peor que un error.
    expect(() => tasaArsPorUsd()).toThrow();
  });

  it('un valor imposible se trata como ausente', async () => {
    const { tasaArsPorUsdParaMostrar } = await cotizacion();
    for (const valor of ['0', '-1500', 'mil quinientos', '']) {
      process.env.ACEQUIA_ARS_PER_USD = valor;
      expect(tasaArsPorUsdParaMostrar(), valor).toBeNull();
    }
  });

  it('devuelve la cotización configurada, sin redondearla por su cuenta', async () => {
    process.env.ACEQUIA_ARS_PER_USD = '1423.75';
    const { tasaArsPorUsdParaMostrar } = await cotizacion();
    expect(tasaArsPorUsdParaMostrar()).toBe(1423.75);
  });
});

describe('la matriz de features', () => {
  it('toda feature es alcanzable por algún plan que existe', () => {
    // Un candado que pide un plan que nadie puede contratar no se abre nunca.
    for (const [feature, plan] of Object.entries(ACEQUIA_FEATURES)) {
      expect(IDS, feature).toContain(plan);
    }
  });
});

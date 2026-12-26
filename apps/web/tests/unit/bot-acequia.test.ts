import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { ACEQUIA_PLANS } from '@arteytierra/config/acequia';

/**
 * El bot del estudio y acequia.
 *
 * El prompt se arma al importar el módulo, así que cada caso resetea los
 * módulos y vuelve a importar con el entorno que quiere probar. Es la única
 * forma de verificar algo que se decide una vez, al arrancar el proceso.
 */

const LLAVE_DE_PRUEBA = 'x'.repeat(40);

async function promptCon(llave: string | undefined): Promise<string> {
  vi.resetModules();
  if (llave === undefined) delete process.env.PORTON_LLAVE;
  else process.env.PORTON_LLAVE = llave;
  const mod = await import('@/lib/chatbot/knowledge-base');
  return mod.promptDelBot('whatsapp');
}

const original = process.env.PORTON_LLAVE;
beforeEach(() => { delete process.env.PORTON_LLAVE; });
afterEach(() => {
  if (original === undefined) delete process.env.PORTON_LLAVE;
  else process.env.PORTON_LLAVE = original;
});

describe('el bot y acequia', () => {
  it('con el portón abierto, cuenta qué es acequia y cuánto sale', async () => {
    const prompt = await promptCon(undefined);
    expect(prompt).toContain('# acequia');
    expect(prompt).toContain('app.acequia.app');
    expect(prompt).toContain('/acequia/agua');
  });

  /**
   * Mientras acequia esté tapada, ofrecerla es mandar a alguien a un 404.
   */
  it('con el portón armado, el bot no menciona acequia', async () => {
    const prompt = await promptCon(LLAVE_DE_PRUEBA);
    expect(prompt).not.toContain('# acequia');
    expect(prompt).not.toContain('app.acequia.app');
  });

  /**
   * Los precios salen del catálogo. Si alguien los tipea acá, este test no se
   * entera —compara contra la misma fuente—, pero el que sigue sí: un precio
   * viejo dejaría de coincidir con `ACEQUIA_PLANS` apenas cambie el catálogo.
   */
  it('los precios del prompt son los del catálogo', async () => {
    const prompt = await promptCon(undefined);
    for (const plan of Object.values(ACEQUIA_PLANS)) {
      if (plan.monthlyUsd === null) continue;
      expect(prompt).toContain(`USD ${plan.monthlyUsd}/mes`);
      expect(prompt).toContain(`${plan.annualUsd}/año`);
    }
  });

  /**
   * Cómo se contrata Estudio lo decide el catálogo. Se prueban las dos
   * posiciones: la que no está vigente es la que nadie mira hasta que cambia.
   */
  it('dice cómo se contrata Estudio, según lo que diga el catálogo', async () => {
    async function promptVendiendo(solo: boolean): Promise<string> {
      vi.doMock('@arteytierra/config/acequia', async (original) => {
        const real = await original<typeof import('@arteytierra/config/acequia')>();
        return {
          ...real,
          ACEQUIA_PLANS: { ...real.ACEQUIA_PLANS, estudio: { ...real.ACEQUIA_PLANS.estudio, selfCheckout: solo } },
        };
      });
      try { return await promptCon(undefined); } finally { vi.doUnmock('@arteytierra/config/acequia'); }
    }
    const aMano = await promptVendiendo(false);
    expect(aMano).toContain('Personal y Profesional se contratan solos desde la app. Estudio se da de alta a mano');
    const enLinea = await promptVendiendo(true);
    expect(enLinea).toContain('Personal, Profesional y Estudio se contratan solos desde la app.');
    expect(enLinea).not.toMatch(/de alta a mano/);
  });

  it('no deja que las cinco cuentas se entiendan como trabajo compartido', async () => {
    expect(await promptCon(undefined)).toMatch(/cuentas de Estudio son independientes/);
  });

  /**
   * La regla que separa a los dos asistentes. El del estudio vende; el del
   * agua lee un proyecto. Si éste empieza a opinar sobre el predio de alguien,
   * acequia pasa a tener un motor de cálculo que nadie auditó.
   */
  it('tiene prohibido analizar el predio de nadie', async () => {
    const prompt = await promptCon(undefined);
    expect(prompt).toContain('REGLA DURA de acequia');
    expect(prompt).toMatch(/NO analizás el predio de nadie/);
  });

  it('sigue hablando de los cursos, que es lo suyo', async () => {
    const prompt = await promptCon(LLAVE_DE_PRUEBA);
    expect(prompt).toContain('Mi Tierra Mi Casa');
    expect(prompt).toContain('Inmersión Viva');
  });
});

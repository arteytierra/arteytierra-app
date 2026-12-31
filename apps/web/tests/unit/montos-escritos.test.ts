/**
 * La plata escrita como se escribe acá, desde el campo hasta la fila que se guarda.
 *
 * El admin leía «14.490» como catorce con cuarenta y nueve: el campo de número del
 * navegador lo entrega así y `Number` lo toma por bueno. Mil veces menos, sin un solo
 * aviso, en la contabilidad y en los saldos de la gente.
 *
 * Lo que pasa al tipear —el Tab, el aviso debajo del campo, el envío frenado— pide un
 * navegador y no está acá.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createElement, type ComponentProps } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { leerCentavos, leerExacto, numeroParaEditar } from '@arteytierra/i18n/numeroEscrito';
import { EntradaMonto, EntradaNumero } from '@/components/forms/EntradaNumero';
import { MONTO_MAXIMO, numeroParaMostrar, queTieneDeMalo } from '@/lib/forms/numeros';
import { createTransaction } from '@/lib/admin/finance-actions';
import { upsertCoupon, type CouponInput } from '@/lib/admin/coupons';
import { upsertProduct, type ProductInput } from '@/lib/admin/products';
import { adminAdjustWallet } from '@/lib/wallet';

const { guardar, ajustar } = vi.hoisted(() => ({ guardar: vi.fn(), ajustar: vi.fn() }));

vi.mock('next/cache', () => ({ revalidatePath: () => {}, revalidateTag: () => {} }));
vi.mock('@/lib/auth/session', () => ({ requireStaff: async () => ({ id: 'staff' }) }));
vi.mock('@/lib/cache/rutas-publicas', () => ({ revalidarProducto: () => {} }));
vi.mock('@/lib/db/server', () => ({
  createSupabaseServerClient: async () => ({ schema: () => ({ from: () => ({ insert: guardar }) }) }),
}));
vi.mock('@/lib/db/admin', () => ({
  createSupabaseAdminClient: () => ({
    schema: () => ({ rpc: ajustar, from: () => ({ insert: guardar, update: guardar }) }),
  }),
}));

beforeEach(() => {
  guardar.mockReset().mockResolvedValue({ error: null });
  ajustar.mockReset().mockResolvedValue({ data: [{ entry_id: 'e', balance_after: 0 }], error: null });
});

/** Lo que alguien escribe y los centavos que son. */
const ESCRITOS: [string, number][] = [
  ['14.490', 1449000],
  ['17.046,50', 1704650],
  ['1.449.000', 144900000],
  ['-1.500', -150000],
  ['2500', 250000],
  ['$ 14.490,5', 1449050],
  ['US$ 2.500', 250000],
  [',50', 50],
  ['0,29', 29],
  // Copiado de una planilla en inglés.
  ['17,046.50', 1704650],
  ['12.5', 1250],
];

/** Lo que no dice cuánto es. «14,490» tiene la coma donde va el punto. */
const ILEGIBLES = ['14,490', '1.234.56', '1.23.456', '12.3456', '12 pesos', 'mil', '--5', '-', '.', '1,2,3'];

describe('leer un importe', () => {
  it.each(ESCRITOS)('«%s» son %d centavos', (texto, centavos) => {
    expect(leerCentavos(texto)).toBe(centavos);
  });

  it.each([...ILEGIBLES, '', '  '])('«%s» no es un importe', (texto) => {
    expect(leerCentavos(texto)).toBeNull();
  });

  it('LO QUE EL CAMPO MUESTRA Y LO QUE DEJA PARA CORREGIR SE LEEN IGUAL', () => {
    const montos = [...Array(2000).keys(), 1449050, 99999999, 2147483647].flatMap((c) => [c, -c]);
    const cambian = montos.filter((c) =>
      leerCentavos(numeroParaMostrar(c / 100, 2)) !== c || leerCentavos(numeroParaEditar(c / 100)) !== c);
    expect(cambian).toEqual([]);
  });

  it('algo que se cuenta de a uno no admite decimales', () => {
    expect(leerExacto('1.200', 0)).toBe(1200);
    expect(leerExacto('60,5', 0)).toBeNull();
    expect(leerExacto('1.20', 0)).toBeNull();
    expect(leerExacto('12,75', 2)).toBe(12.75);
  });
});

describe('lo que dice el campo', () => {
  const plata = { decimales: 2, min: 0.01, max: MONTO_MAXIMO };

  it('avisa lo ilegible y lo que se sale del rango, y un campo vacío no es un error', () => {
    for (const t of ILEGIBLES) expect(queTieneDeMalo(t, plata), t).toMatch(/^No se entiende/);
    expect(queTieneDeMalo('0', plata)).toBe('Tiene que ser 0,01 o más.');
    expect(queTieneDeMalo('150', { decimales: 0, min: 1, max: 100 })).toBe('Tiene que ser 100 o menos.');
    for (const t of ['', '  ', '14.490']) expect(queTieneDeMalo(t, plata), t).toBeNull();
  });

  it('EL TOPE ES EL DE LA COLUMNA', () => {
    // Un `int` de Postgres en centavos: un centavo más y la base rechaza la fila.
    expect(leerCentavos('21.474.836,47')).toBe(2 ** 31 - 1);
    expect(queTieneDeMalo('21.474.836,47', plata)).toBeNull();
    expect(queTieneDeMalo('21.474.836,48', plata)).toBe('Tiene que ser 21.474.836,47 o menos.');
  });

  const monto = (p: Partial<ComponentProps<typeof EntradaMonto>>) =>
    renderToStaticMarkup(createElement(EntradaMonto, {
      id: 'm', centavos: null, alCambiar: () => {}, moneda: 'ARS', ...p,
    })).replace(/\u00a0/g, ' ');

  it('muestra los miles separados y dice abajo cuánta plata es', () => {
    expect(monto({ centavos: 1449000 })).toContain('value="14.490"');
    expect(monto({ centavos: 1449000 })).toContain('>Son $ 14.490,00</p>');
    expect(monto({ centavos: 1449050 })).toContain('value="14.490,50"');
    expect(monto({ centavos: 250000, moneda: 'USD' })).toContain('>Son US$ 2.500,00</p>');
    expect(monto({})).toContain('value=""');
    expect(monto({})).not.toContain('Son');
  });

  it('no es un campo nativo, y el teclado trae el signo menos donde hace falta', () => {
    const teclado = (html: string) => /inputMode="(\w+)"/.exec(html)?.[1];
    const cantidad = createElement(EntradaNumero, { valor: 60, alCambiar: () => {}, min: 5 });
    expect(monto({})).toContain('type="text"');
    expect(teclado(monto({ min: 0 }))).toBe('decimal');
    expect(teclado(monto({}))).toBe('text');
    expect(teclado(renderToStaticMarkup(cantidad))).toBe('numeric');
  });
});

describe('un movimiento de Finanzas', () => {
  const cargar = (amount: string) => {
    const f = new FormData();
    const campos = { type: 'income', date: '2026-12-31', currency: 'ARS', account_id: crypto.randomUUID(), amount };
    for (const [k, v] of Object.entries(campos)) f.set(k, v);
    return createTransaction({}, f);
  };

  it.each(ESCRITOS.filter(([, c]) => c > 0))('«%s» se guarda como %d centavos', async (texto, centavos) => {
    expect(await cargar(texto)).toEqual({ ok: true });
    expect(guardar.mock.calls[0]![0]).toMatchObject({ amount_cents: centavos });
  });

  it.each([...ILEGIBLES, '', '0', '-1.500', '99.999.999'])('«%s» NO SE GUARDA, Y DICE POR QUÉ', async (texto) => {
    const r = await cargar(texto);
    expect(r.ok).toBeUndefined();
    expect(r.fieldErrors?.amount).toMatch(/^(No se entiende|Tiene que ser|Falta)/);
    expect(guardar).not.toHaveBeenCalled();
  });
});

describe('del lado del servidor, un número que falta no es un cero', () => {
  it('el ajuste de un saldo', async () => {
    const ajuste = (amountCents: number) =>
      adminAdjustWallet({ userId: 'u', currency: 'ARS', amountCents, description: 'prueba' });
    await ajuste(-150000);
    expect(ajustar.mock.calls[0]![1]).toMatchObject({ p_amount_cents: -150000 });
    ajustar.mockClear();
    for (const mal of [0, NaN, 14.49, Infinity]) await expect(ajuste(mal)).rejects.toThrow('no es válido');
    expect(ajustar).not.toHaveBeenCalled();
  });

  it('el precio de un producto y el descuento de un cupón', async () => {
    const producto = { slug: 'jabon', name: 'Jabón', type: 'physical', currency: 'ARS', is_active: true, attributes: {} };
    const cupon = { code: 'OTONO25', kind: 'fixed', is_active: true, stackable: false, priority: 100, conditions: {}, config: {} };
    for (const mal of [null, '', '500.000', 14.49]) {
      await expect(upsertProduct('id', { ...producto, base_price_cents: mal } as unknown as ProductInput)).rejects.toThrow();
      await expect(upsertCoupon(null, { ...cupon, amount: mal } as unknown as CouponInput)).rejects.toThrow();
    }
    expect(guardar).not.toHaveBeenCalled();
  });
});

describe('que no vuelva', () => {
  const RAIZ = join(__dirname, '../..');
  const fuentes = (dir: string): string[] => readdirSync(join(RAIZ, dir), { withFileTypes: true }).flatMap((e) => {
    const ruta = `${dir}/${e.name}`;
    if (e.isDirectory()) return fuentes(ruta);
    return /\.tsx?$/.test(e.name) ? [ruta] : [];
  });

  it('NI UN CAMPO DE NÚMERO DEL NAVEGADOR EN EL SITIO', () => {
    const nativos = ['components', 'app'].flatMap(fuentes).filter((ruta) => {
      const codigo = readFileSync(join(RAIZ, ruta), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|\s)\/\/.*$/gm, '$1');
      return /type=\{?["'`]number/.test(codigo);
    });
    expect(nativos, 'van `EntradaMonto` o `EntradaNumero`, de `components/forms`').toEqual([]);
  });
});

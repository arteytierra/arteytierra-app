/**
 * Tests del dominio "economía" — presupuesto de obras y retorno simple.
 * Los precios publicados y su fuente, los renglones que arma el proyecto, la
 * moneda, y qué se dice cuando a un renglón le falta el precio.
 */
import { describe, it, expect } from 'vitest';
import {
  calcularEconomia, entradaDesdeResumen, enMoneda, formatearMoneda, formatearPrecio,
  necesitaDolar, notasDePrecio, nuevoRubro, rubrosDesdeProyecto, rubrosSinPrecio, traerCantidades,
  PRECIO_POR_SISTEMA, PRECIOS_DE_REFERENCIA,
  type EconomiaResumen, type EntradaEconomia, type RubroPresupuesto,
} from '@/lib/economia';
import { SISTEMAS, type RiegoResumen } from '@/lib/riego';
import type { MetricasPoligono } from '@/lib/geometria';
import type { RedAguaResumen }   from '@/lib/hidraulica';
import type { RepresaResumen }   from '@/lib/represa';

const metricas = (perimetro_m: number, mojones = 0) => ({
  perimetro_m, linderos: Array.from({ length: mojones }, () => ({})),
} as unknown as MetricasPoligono);
const riego = (idSistema: string, area_ha = 4) => ({
  sistema: SISTEMAS.find(s => s.id === idSistema)!.nombre, area_ha,
} as RiegoResumen);
const redAgua = { diametro: 'DN50', pn_recomendado: 6, longitud_m: 480.4, bomba_kw: 0.75 } as unknown as RedAguaResumen;

const de = (rs: readonly RubroPresupuesto[], clave: RubroPresupuesto['clave']) => rs.find(r => r.clave === clave);
const cuenta = (rubros: readonly RubroPresupuesto[], x: Partial<EntradaEconomia> = {}) => calcularEconomia({
  rubros, moneda: 'USD', arsPorUsd: 1655,
  ingreso: { valor: 0, moneda: 'USD' }, costoOperativo: { valor: 0, moneda: 'USD' }, ...x,
});

describe('los precios publicados', () => {
  it('el metro de alambrado es el del INTA, al dólar del día en que se publicó', () => {
    // INTA Bordenave, marzo de 2026: $ 14.490.000 los 1.000 m. Banco Nación,
    // vendedor, 31/03/2026: $ 1.405. Da 10,31.
    expect(PRECIOS_DE_REFERENCIA.alambrado_7_hilos.usd).toBeCloseTo(14_490_000 / 1000 / 1405, 1);
  });

  it('el goteo enterrado es el medio del rango del INTA, y el pivote, su valor', () => {
    expect(PRECIOS_DE_REFERENCIA.riego_goteo_enterrado.usd).toBe((3200 + 3300) / 2);
    expect(PRECIOS_DE_REFERENCIA.riego_pivote.usd).toBe(2500);
  });

  it('CADA NOTA DICE EL NÚMERO QUE SE COBRA, QUIÉN LO PUBLICÓ Y CUÁNDO', () => {
    // El que cambia el valor y se olvida la nota deja impresa una fuente que
    // dice otra cosa.
    const dicho = { alambrado_7_hilos: ['14.490', '10,30'], riego_goteo_enterrado: ['3.200', '3.300'], riego_pivote: ['2.500'] };
    expect(Object.keys(dicho).sort()).toEqual(Object.keys(PRECIOS_DE_REFERENCIA).sort());
    for (const [k, p] of Object.entries(PRECIOS_DE_REFERENCIA)) {
      for (const n of dicho[k as keyof typeof dicho]) expect(p.nota).toContain(n);
      expect(p.nota).toMatch(/INTA/);
      expect(p.nota).toMatch(/de 2026/);
    }
  });

  it('los sistemas de riego con precio existen en riego.ts', () => {
    // La tabla va por id. Si alguien renombra uno, el precio dejaría de salir
    // sin que nada avise.
    const ids = SISTEMAS.map(s => s.id);
    for (const id of Object.keys(PRECIO_POR_SISTEMA)) expect(ids).toContain(id);
  });
});

describe('rubrosDesdeProyecto', () => {
  it('UN RENGLÓN CON PRECIO PUBLICADO NO SALE EN CERO', () => {
    // El defecto: el catálogo guardaba el precio en `precioDefault`, el renglón
    // leía `precioUnit`, y el presupuesto entero daba cero.
    for (const sistema of Object.keys(PRECIO_POR_SISTEMA)) {
      const rs = rubrosDesdeProyecto({ metricas: metricas(800), riego: riego(sistema) });
      expect(rs).toHaveLength(2);
      for (const r of rs) {
        expect(r.precioRef, r.concepto).toBeDefined();
        expect(r.precio, r.concepto).toEqual({ valor: PRECIOS_DE_REFERENCIA[r.precioRef!].usd, moneda: 'USD' });
        expect(r.precio.valor, r.concepto).toBeGreaterThan(0);
      }
      expect(rubrosSinPrecio(cuenta(rs).rubros)).toEqual([]);
    }
    const rs = rubrosDesdeProyecto({ metricas: metricas(800), riego: riego('pivote') });
    expect(cuenta(rs).total).toBeCloseTo(800 * 10.3 + 4 * 2500, 6);
  });

  it('y lo que no tiene precio publicado sale vacío, no con uno inventado', () => {
    const rs = rubrosDesdeProyecto({ metricas: metricas(800, 6), redAgua, riego: riego('goteo'), movimientoTierra_m3: 2070 });
    const vacios = rs.filter(r => r.precio.valor === 0);
    expect(vacios.map(r => r.clave)).toEqual(['esquinas', 'caneria', 'bomba', 'tierra', 'riego']);
    for (const r of vacios) expect(r.precioRef).toBeUndefined();
    expect(rubrosSinPrecio(cuenta(rs).rubros)).toHaveLength(5);
  });

  it('LOS POSTES NO SE COBRAN APARTE: EL METRO DE ALAMBRADO YA LOS TRAE', () => {
    const rs = rubrosDesdeProyecto({ metricas: metricas(800, 6) });
    expect(de(rs, 'alambrado')?.cantidad).toBe(800);
    expect(rs.map(r => r.concepto).join()).not.toMatch(/Postes|Varillas/);
    expect(PRECIOS_DE_REFERENCIA.alambrado_7_hilos.nota).toMatch(/postes.*varillas.*mano de obra/);
  });

  it('las esquinas sí: el precio publicado las deja afuera', () => {
    expect(de(rubrosDesdeProyecto({ metricas: metricas(800, 6) }), 'esquinas')?.cantidad).toBe(6);
    expect(PRECIOS_DE_REFERENCIA.alambrado_7_hilos.nota).toMatch(/no incluye esquineros/);
  });

  it('LA CAPACIDAD DE LA REPRESA YA NO SE COBRA COMO MOVIMIENTO DE SUELO', () => {
    // Era el agua cobrada como tierra. Sin el volumen calculado, el renglón no
    // sale: una cantidad equivocada en el renglón más caro es peor que faltar.
    const represa = { capacidad_m3: 12000 } as RepresaResumen;
    expect(rubrosDesdeProyecto({ represa })).toEqual([]);
    const conTierra = rubrosDesdeProyecto({ represa, movimientoTierra_m3: 2070 });
    expect(conTierra).toHaveLength(1);
    expect(conTierra[0]!.cantidad).toBe(2070);
    expect(conTierra[0]!.concepto).toMatch(/banco excavado/);
  });

  it('el caño sale con su diámetro y su presión escritos', () => {
    const c = de(rubrosDesdeProyecto({ redAgua }), 'caneria')!;
    expect(c.concepto).toContain('DN50');
    expect(c.concepto).not.toMatch(/[{}]/);
    expect(c.cantidad).toBe(480);
  });

  it('un sistema de riego que riego.ts no conoce sale sin precio', () => {
    const r = { sistema: 'Uno de una versión vieja', area_ha: 2 } as RiegoResumen;
    expect(rubrosDesdeProyecto({ riego: r })[0]).toMatchObject({ cantidad: 2, precio: { valor: 0 } });
  });

  it('sin datos no sugiere nada', () => {
    expect(rubrosDesdeProyecto({})).toEqual([]);
  });
});

describe('traerCantidades', () => {
  const traer = (rs: readonly RubroPresupuesto[], d: Parameters<typeof rubrosDesdeProyecto>[0]) =>
    traerCantidades(rs, rubrosDesdeProyecto(d));

  it('APRETAR DOS VECES NO DUPLICA LA INVERSIÓN', () => {
    const d = { metricas: metricas(800, 6), redAgua, riego: riego('pivote') };
    const una = traer([], d);
    const dos = traer(una, d);
    expect(dos).toHaveLength(una.length);
    expect(cuenta(dos).total).toBe(cuenta(una).total);
  });

  it('actualiza la cantidad y respeta el precio que cargó una persona', () => {
    const antes = traer([], { metricas: metricas(800, 6) }).map(r => r.clave === 'esquinas'
      ? { ...r, concepto: 'Esquineros de quebracho', precio: { valor: 90_000, moneda: 'ARS' as const } } : r);
    const despues = traer(antes, { metricas: metricas(950, 7) });
    expect(de(despues, 'alambrado')).toMatchObject({ cantidad: 950, precioRef: 'alambrado_7_hilos' });
    expect(de(despues, 'esquinas')).toMatchObject({
      cantidad: 7, concepto: 'Esquineros de quebracho', precio: { valor: 90_000, moneda: 'ARS' },
    });
  });

  it('si cambió el sistema de riego, cambia el precio publicado con él', () => {
    const pivote = traer([], { riego: riego('pivote') });
    const enterrado = traer(pivote, { riego: riego('subsup') });
    expect(enterrado).toHaveLength(1);
    expect(enterrado[0]).toMatchObject({ precioRef: 'riego_goteo_enterrado', precio: { valor: 3250 } });
    // Y a uno sin precio publicado, el del pivote no se le queda pegado.
    const goteo = traer(enterrado, { riego: riego('goteo') });
    expect(goteo[0]!.precio.valor).toBe(0);
    expect(goteo[0]!.precioRef).toBeUndefined();
  });

  it('el caño nuevo trae su diámetro, aunque sea el mismo renglón', () => {
    const otra = { ...redAgua, diametro: 'DN63' } as RedAguaResumen;
    const rs = traer(traer([], { redAgua }), { redAgua: otra });
    expect(rs.filter(r => r.clave === 'caneria').map(r => r.concepto).join()).toContain('DN63');
    expect(rs).toHaveLength(2);
  });

  it('LOS PRESUPUESTOS GUARDADOS EN CERO TOMAN EL PRECIO, Y SIN CONTAR LOS POSTES DOS VECES', () => {
    // Así están los que había el 28/12/2026: el alambrado y los postes, en cero.
    const viejo = (concepto: string, unidad: string, cantidad: number, valor = 0) =>
      nuevoRubro({ categoria: 'Cierres', concepto, unidad, cantidad, precio: { valor, moneda: 'USD' } });
    const rs = traer([viejo('Alambrado perimetral', 'm', 800), viejo('Postes', 'u', 100)], { metricas: metricas(800) });
    expect(rs).toHaveLength(1);
    expect(rs[0]).toMatchObject({ clave: 'alambrado', precio: { valor: 10.3 } });
    // Y con la pantalla en otro idioma sigue siendo el mismo alambrado.
    const pt = rubrosDesdeProyecto({ metricas: metricas(800) }, () => 'Cerca perimetral');
    expect(traerCantidades([viejo('Alambrado perimetral', 'm', 800)], pt)).toHaveLength(1);
    // Con precio, los postes los puso alguien y se quedan.
    expect(traer([viejo('Postes', 'u', 100, 8)], { metricas: metricas(800) })).toHaveLength(2);
  });

  it('las filas agregadas a mano no se tocan', () => {
    const propia = nuevoRubro({ concepto: 'Tranquera', cantidad: 2, precio: { valor: 370_000, moneda: 'ARS' } });
    expect(traer([propia], { metricas: metricas(800) })[0]).toEqual(propia);
  });
});

describe('nuevoRubro', () => {
  it('completa valores por defecto', () => {
    const r = nuevoRubro();
    expect(r.categoria).toBe('Otros');
    expect(r.cantidad).toBe(0);
    expect(r.unidad).toBe('u');
    expect(r.precio.valor).toBe(0);
    expect(r.id).toBeTruthy();
  });

  it('genera ids únicos', () => {
    expect(nuevoRubro().id).not.toBe(nuevoRubro().id);
  });
});

describe('calcularEconomia', () => {
  const rubros: RubroPresupuesto[] = [
    { id: 'a', categoria: 'Agua',    concepto: 'Cañería', cantidad: 100, unidad: 'm', precio: { valor: 6, moneda: 'USD' } }, // 600
    { id: 'b', categoria: 'Cierres', concepto: 'Alambre', cantidad: 200, unidad: 'm', precio: { valor: 3, moneda: 'USD' } }, // 600
  ];

  it('suma subtotales y total', () => {
    const e = cuenta(rubros);
    expect(e.rubros[0]!.subtotal).toBe(600);
    expect(e.total).toBe(1200);
  });

  it('agrupa por categoría ordenado de mayor a menor', () => {
    const e = cuenta([...rubros, { id: 'c', categoria: 'Agua', concepto: 'Bomba', cantidad: 1, unidad: 'u', precio: { valor: 400, moneda: 'USD' } }]);
    expect(e.porCategoria[0]!.categoria).toBe('Agua'); // 1000 > 600
    expect(e.porCategoria[0]!.subtotal).toBe(1000);
  });

  it('payback = inversión / margen anual cuando el margen es positivo', () => {
    const e = cuenta(rubros, { ingreso: { valor: 500, moneda: 'USD' }, costoOperativo: { valor: 100, moneda: 'USD' } });
    expect(e.margenAnual).toBe(400);
    expect(e.payback_anios).toBeCloseTo(3, 5); // 1200 / 400
  });

  it('margen no positivo → payback null', () => {
    const cien = { valor: 100, moneda: 'USD' as const };
    const e = cuenta(rubros, { ingreso: cien, costoOperativo: cien });
    expect(e.margenAnual).toBe(0);
    expect(e.payback_anios).toBeNull();
  });

  it('el subtotal sale del precio que se lee al lado', () => {
    // $ 14.490 a 1.655 son US$ 8,7553, que se imprime 8,76. Quien multiplique
    // 800 × 8,76 tiene que llegar al subtotal impreso.
    const e = cuenta([nuevoRubro({ cantidad: 800, precio: { valor: 14_490, moneda: 'ARS' } })]);
    expect(e.rubros[0]!.precioUnit).toBe(8.76);
    expect(e.rubros[0]!.subtotal).toBeCloseTo(800 * 8.76, 6);
  });
});

describe('la moneda del presupuesto', () => {
  const rubros = rubrosDesdeProyecto({ metricas: metricas(800) });
  const con = (x: Partial<EntradaEconomia>) => cuenta(rubros, {
    ingreso: { valor: 5000, moneda: 'USD' }, costoOperativo: { valor: 1000, moneda: 'USD' }, ...x,
  });

  it('CAMBIARLA CONVIERTE, NO CAMBIA SÓLO EL SIGNO', () => {
    const ars = con({ moneda: 'ARS' });
    expect(ars.rubros[0]!.precioUnit).toBeCloseTo(10.3 * 1655, 6);
    expect(ars.total).toBeCloseTo(con({}).total * 1655, 4);
    expect(ars.ingresoAnual).toBe(5000 * 1655);
    // El retorno son años: no depende de en qué se lo mire.
    expect(ars.payback_anios).toBeCloseTo(con({}).payback_anios!, 9);
  });

  it('y volver devuelve lo que se había cargado', () => {
    const propio = [nuevoRubro({ cantidad: 1, precio: { valor: 14_490, moneda: 'ARS' } })];
    expect(cuenta(propio, { moneda: 'USD' }).rubros[0]!.precioUnit).toBe(8.76);
    expect(cuenta(propio, { moneda: 'ARS' }).rubros[0]!.precioUnit).toBe(14_490);
  });

  it('cambiar el dólar mueve lo que está en dólares y no lo que se cargó en pesos', () => {
    const mezcla = [...rubros, nuevoRubro({ cantidad: 6, precio: { valor: 90_000, moneda: 'ARS' } })];
    const a = cuenta(mezcla, { moneda: 'ARS', arsPorUsd: 1655 }).rubros;
    const b = cuenta(mezcla, { moneda: 'ARS', arsPorUsd: 1700 }).rubros;
    expect(b[0]!.precioUnit / a[0]!.precioUnit).toBeCloseTo(1700 / 1655, 6);
    expect(b[1]!.precioUnit).toBe(a[1]!.precioUnit);
  });

  it('SIN EL DÓLAR NO MUESTRA EL MISMO NÚMERO CON EL OTRO SIGNO: LE FALTA EL PRECIO', () => {
    for (const arsPorUsd of [null, 0, NaN]) {
      const e = con({ moneda: 'ARS', arsPorUsd });
      expect(e.rubros[0]!.precioUnit).toBe(0);
      expect(rubrosSinPrecio(e.rubros)).toHaveLength(1);
    }
    expect(enMoneda({ valor: 3, moneda: 'USD' }, 'ARS', null)).toBeNull();
  });

  it('guarda con qué dólar convirtió, y sólo si convirtió', () => {
    expect(con({ moneda: 'ARS' }).arsPorUsd).toBe(1655);
    expect(con({}).arsPorUsd).toBeNull();
    const nada = { rubros: [], moneda: 'ARS', arsPorUsd: 1655, ingreso: { valor: 0, moneda: 'USD' }, costoOperativo: { valor: 0, moneda: 'USD' } } as const;
    expect(necesitaDolar(nada)).toBe(false);
  });
});

describe('guardar y volver a abrir', () => {
  const ida = (r: EconomiaResumen) => JSON.parse(JSON.stringify(r)) as EconomiaResumen;

  it('no pierde en qué moneda se cargó cada importe', () => {
    const entrada: EntradaEconomia = {
      rubros: [...rubrosDesdeProyecto({ metricas: metricas(800, 6) }), nuevoRubro({ concepto: 'Tranquera', cantidad: 1, precio: { valor: 370_000, moneda: 'ARS' } })],
      moneda: 'ARS', arsPorUsd: 1700,
      ingreso: { valor: 5000, moneda: 'USD' }, costoOperativo: { valor: 900_000, moneda: 'ARS' },
    };
    const vuelta = entradaDesdeResumen(ida(calcularEconomia(entrada)));
    expect(vuelta).toEqual(entrada);
    expect(calcularEconomia(vuelta)).toEqual(calcularEconomia(entrada));
  });

  it('lo guardado antes del 28/12/2026 se abre igual que estaba', () => {
    const viejo = {
      moneda: 'USD', total: 600, porCategoria: [{ categoria: 'Agua', subtotal: 600 }],
      rubros: [{ id: 'a', categoria: 'Agua', concepto: 'Cañería', cantidad: 100, unidad: 'm', precioUnit: 6, subtotal: 600 }],
      ingresoAnual: 500, costoOperativoAnual: 100, margenAnual: 400, payback_anios: 1.5,
    } as EconomiaResumen;
    expect(calcularEconomia(entradaDesdeResumen(viejo))).toMatchObject(viejo);
  });
});

describe('lo que se imprime', () => {
  it('prefija según la moneda', () => {
    expect(formatearMoneda(1500, 'USD')).toBe('US$ 1.500');
    expect(formatearMoneda(1500, 'ARS')).toBe('$ 1.500');
  });

  it('EL PRECIO UNITARIO NO PIERDE LOS CENTAVOS', () => {
    // Redondeado como un total, el metro a US$ 10,30 salía «US$ 10» al lado de
    // un subtotal que no era 10 × 800.
    expect(formatearPrecio(10.3, 'USD')).toBe('US$ 10,30');
    expect(formatearPrecio(17_046.5, 'ARS')).toBe('$ 17.046,50');
    expect(formatearPrecio(2500, 'USD')).toBe('US$ 2.500');
  });

  it('las notas van una vez cada una, y sólo las que se usan', () => {
    const rs = rubrosDesdeProyecto({ metricas: metricas(800, 6), riego: riego('pivote') });
    expect(notasDePrecio([...rs, ...rs])).toEqual([
      PRECIOS_DE_REFERENCIA.alambrado_7_hilos.nota, PRECIOS_DE_REFERENCIA.riego_pivote.nota,
    ]);
    expect(notasDePrecio([{ precioRef: 'una_de_otra_version' as never }, {}])).toEqual([]);
  });

  it('un renglón en cero unidades no cuenta como precio que falta', () => {
    expect(rubrosSinPrecio(cuenta([nuevoRubro()]).rubros)).toEqual([]);
  });
});

/**
 * El prediagnóstico hídrico, que es la única cuenta de acequia que se imprime
 * sin que nadie tenga cuenta.
 *
 * Lo que este archivo vigila no es un método nuevo —no hay ninguno: el balance,
 * el coeficiente y la aridez tienen sus propios tests— sino el **cableado**,
 * que es donde una composición falla: los argumentos cambiados de lugar, la
 * unidad perdida por el camino y el rango que no se respeta. Un prediagnóstico
 * que pasa la ETP donde va la lluvia no se estrella: imprime un número
 * plausible, y es público.
 *
 * El caso resuelto de la cosecha de agua es aritmética de unidades y se puede
 * verificar a mano: 800 mm sobre 10 ha con C = 0,08 son 6.400 m³, porque un
 * milímetro sobre un metro cuadrado es un litro.
 */
import { describe, it, expect } from 'vitest';
import { oracion, type Aviso } from '@/lib/aviso';
import {
  cerrarPrediagnostico, cosechaDeAgua, prediagnosticoDelPunto, temporadasDeLluvia, volumenCosechaM3,
  COBERTURA_SUPUESTA, M2_POR_HA, SUPERFICIE_MAX_HA, SUPERFICIE_MIN_HA,
} from '@/lib/prediagnostico';
import { coefEscorrentiaAnual } from '@/lib/cuenca';
import { AWC_POR_DEFECTO_MM } from '@/lib/balanceHidrico';
import { MESES, type MesDato } from '@/lib/clima';
import { oracionEn, textos } from '@/lib/textos/servidor';

/** Lo que se lee en pantalla, con el espacio duro de las unidades como uno común. */
const leido = (a: Aviso) => oracion(a).replace(/\u00a0/g, ' ');

/** Doce meses con la lluvia y la ETP que se le pidan. Lo demás no se usa. */
function mesesDe(precip: number[], etp: number[]): MesDato[] {
  return MESES.map((mes, i) => ({
    mes,
    precip_mm: precip[i] ?? 0,
    tmax_c: 25,
    tmin_c: 10,
    tmean_c: 17.5,
    etp_mm: etp[i] ?? 0,
    balance_mm: (precip[i] ?? 0) - (etp[i] ?? 0),
    viento_ms: 2,
  }));
}

function plano(v: number): number[] {
  return Array.from({ length: 12 }, () => v);
}

describe('la cosecha de agua', () => {
  it('800 mm sobre 10 ha con C 0,08 son 6.400 m³', () => {
    expect(volumenCosechaM3(800, 10, 0.08)).toBeCloseTo(6400, 6);
  });

  it('un milímetro sobre una hectárea es un metro cúbico por milímetro', () => {
    // 1 mm × 10.000 m² = 10.000 L = 10 m³, con C = 1.
    expect(volumenCosechaM3(1, 1, 1)).toBeCloseTo(M2_POR_HA / 1000, 9);
  });

  it('el rango sale de los grupos hidrológicos y no de un número escrito a mano', () => {
    const c = cosechaDeAgua(800, 10);
    expect(c.coef_min).toBe(coefEscorrentiaAnual('A', COBERTURA_SUPUESTA));
    expect(c.coef_max).toBe(coefEscorrentiaAnual('D', COBERTURA_SUPUESTA));
    expect(c.coef_min).toBeLessThan(c.coef_max);
  });

  it('el extremo bajo es el suelo liviano y el alto el pesado', () => {
    const c = cosechaDeAgua(800, 10);
    expect(c.volumen_min_m3).toBe(6400);
    expect(c.volumen_max_m3).toBe(22_400);
  });

  it('el aviso dice el factor entre los dos extremos', () => {
    // 0,28 / 0,08 = 3,5. Si la tabla de `cuenca.ts` cambia, cambia el aviso.
    expect(leido(cosechaDeAgua(800, 10).aviso)).toContain('3,5');
  });

  it('el aviso nombra el vertisol, que es donde la tabla se sabe alta', () => {
    const aviso = leido(cosechaDeAgua(800, 10).aviso);
    expect(aviso).toContain('vertisol');
    expect(aviso).toContain('análisis de suelo');
  });

  it('escala con la superficie', () => {
    expect(cosechaDeAgua(800, 20).volumen_min_m3)
      .toBe(cosechaDeAgua(800, 10).volumen_min_m3 * 2);
  });
});

describe('las temporadas de lluvia', () => {
  it('suman la lluvia del año', () => {
    const meses = mesesDe(plano(50), plano(60));
    const total = temporadasDeLluvia(-31.4, meses).reduce((s, t) => s + t.precip_mm, 0);
    expect(total).toBeCloseTo(600, 6);
  });

  it('en el sur el primer trimestre es verano y en el norte invierno', () => {
    const meses = mesesDe(plano(50), plano(60));
    expect(temporadasDeLluvia(-31.4, meses)[0]?.nombre).toBe('Verano');
    expect(temporadasDeLluvia(45.0, meses)[0]?.nombre).toBe('Invierno');
  });

  it('entre los trópicos no afirma ninguna estación', () => {
    const meses = mesesDe(plano(50), plano(60));
    const nombres = temporadasDeLluvia(3.4, meses).map(t => t.nombre);
    expect(nombres).not.toContain('Verano');
    expect(nombres).not.toContain('Invierno');
    expect(nombres[0]).toBe('Dic–Feb');
  });

  it('los meses del trimestre se escriben siempre, aunque la estación tenga nombre', () => {
    const meses = mesesDe(plano(50), plano(60));
    expect(temporadasDeLluvia(-31.4, meses)[0]?.meses).toBe('Dic · Ene · Feb');
  });
});

describe('el prediagnóstico del punto', () => {
  it('un año sin una gota deja todo el año en déficit', () => {
    // Con P = 0 y ETP = 100 por mes, el ciclo converge con el suelo vacío: la
    // ETR del año es cero y el déficit es la ETP entera. Si alguien cambiara
    // lluvia por ETP en la llamada, este caso daría déficit cero.
    const r = prediagnosticoDelPunto(-31.4, -64.2, 10, mesesDe(plano(0), plano(100)));
    expect(r).not.toBeNull();
    expect(r!.lluvia_anual_mm).toBe(0);
    expect(r!.balance.etp_anual_mm).toBe(1200);
    expect(r!.balance.deficit_anual_mm).toBe(1200);
    expect(r!.balance.meses_con_deficit).toBe(12);
    expect(r!.balance.excedente_anual_mm).toBe(0);
  });

  it('un año que llueve más de lo que la atmósfera pide no tiene déficit', () => {
    const r = prediagnosticoDelPunto(-31.4, -64.2, 10, mesesDe(plano(200), plano(100)));
    expect(r!.balance.deficit_anual_mm).toBe(0);
    expect(r!.balance.meses_con_deficit).toBe(0);
    // Lo que sobra se va: 1.200 mm de excedente sobre 2.400 de lluvia.
    expect(r!.balance.excedente_anual_mm).toBe(1200);
  });

  it('declara la capacidad de agua útil que supuso', () => {
    const r = prediagnosticoDelPunto(-31.4, -64.2, 10, mesesDe(plano(50), plano(60)));
    expect(r!.balance.awc_mm).toBe(AWC_POR_DEFECTO_MM);
    expect(r!.avisos.map(leido).join(' ')).toContain(String(AWC_POR_DEFECTO_MM));
  });

  it('encuentra el mes más seco y el más húmedo por su nombre', () => {
    const precip = plano(50);
    precip[6] = 5;    // julio, el más seco
    precip[0] = 180;  // enero, el más húmedo
    const r = prediagnosticoDelPunto(-31.4, -64.2, 10, mesesDe(precip, plano(60)));
    expect(r!.mes_mas_seco).toBe('Jul');
    expect(r!.mes_mas_humedo).toBe('Ene');
  });

  it('la aridez se calcula con la lluvia y la ETP del mismo año', () => {
    const r = prediagnosticoDelPunto(-31.4, -64.2, 10, mesesDe(plano(50), plano(100)));
    // P/ETP = 600/1200 = 0,5.
    expect(r!.aridez.valor).toBeCloseTo(0.5, 2);
  });

  it('nunca devuelve la lista de avisos vacía', () => {
    const r = prediagnosticoDelPunto(-31.4, -64.2, 10, mesesDe(plano(50), plano(60)));
    expect(r!.avisos.length).toBeGreaterThan(0);
  });

  it('avisa que la grilla es gruesa y que esto no es el análisis del predio', () => {
    const avisos = prediagnosticoDelPunto(-31.4, -64.2, 10, mesesDe(plano(50), plano(60)))!
      .avisos.map(leido).join(' ');
    expect(avisos).toContain('50 km');
    expect(avisos).toContain('cuenca');
  });

  it('cita las tres fuentes y ninguna con un enlace inventado', () => {
    const f = prediagnosticoDelPunto(-31.4, -64.2, 10, mesesDe(plano(50), plano(60)))!.fuentes;
    expect(f.length).toBe(3);
    expect(f.some(x => x.label.includes('NASA POWER'))).toBe(true);
    expect(f.some(x => x.label.includes('Thornthwaite'))).toBe(true);
    // Las publicaciones de papel van sin URL antes que con un DOI plausible.
    for (const x of f) {
      if (x.url !== undefined) expect(x.url).toMatch(/^https:\/\//);
    }
  });

  it('con once meses no completa el año: devuelve null', () => {
    const once = mesesDe(plano(50), plano(60)).slice(0, 11);
    expect(prediagnosticoDelPunto(-31.4, -64.2, 10, once)).toBeNull();
  });

  it('respeta el piso y el techo de superficie', () => {
    const meses = mesesDe(plano(50), plano(60));
    expect(prediagnosticoDelPunto(-31.4, -64.2, SUPERFICIE_MIN_HA / 2, meses)).toBeNull();
    expect(prediagnosticoDelPunto(-31.4, -64.2, SUPERFICIE_MAX_HA + 1, meses)).toBeNull();
    expect(prediagnosticoDelPunto(-31.4, -64.2, SUPERFICIE_MIN_HA, meses)).not.toBeNull();
    expect(prediagnosticoDelPunto(-31.4, -64.2, SUPERFICIE_MAX_HA, meses)).not.toBeNull();
  });

  it('una superficie que no es número devuelve null', () => {
    const meses = mesesDe(plano(50), plano(60));
    expect(prediagnosticoDelPunto(-31.4, -64.2, NaN, meses)).toBeNull();
  });

  it('devuelve el punto y la superficie tal como los recibió', () => {
    const r = prediagnosticoDelPunto(-31.4, -64.2, 7.5, mesesDe(plano(50), plano(60)));
    expect(r!.lat).toBe(-31.4);
    expect(r!.lng).toBe(-64.2);
    expect(r!.superficie_ha).toBe(7.5);
    expect(r!.cosecha.superficie_ha).toBe(7.5);
  });
});

/**
 * La respuesta sale en un solo idioma, de punta a punta.
 *
 * La leen dos páginas, y la de arteytierra.org no tiene el catálogo: lo que la
 * ruta mande a medio traducir se imprime a medio traducir.
 */
describe('el prediagnóstico escrito en un idioma', () => {
  const precip = [180, 160, 120, 60, 20, 10, 5, 10, 25, 70, 110, 150];
  const motor = prediagnosticoDelPunto(-31.4, -64.2, 10, mesesDe(precip, plano(90)))!;
  const en = (locale: 'es' | 'pt') => {
    const t = textos(locale);
    return cerrarPrediagnostico(motor, t, a => oracionEn(t, a, { locale }));
  };

  it('en portugués no queda una oración sin cerrar ni en castellano', () => {
    const pt = en('pt');
    const es = en('es');
    const textosDe = (p: typeof pt) => [
      ...p.avisos, p.cosecha.aviso, p.mes_mas_seco, p.mes_mas_humedo, p.aridez.clase,
      ...p.temporadas.flatMap(x => [x.nombre, x.meses]),
      ...p.fuentes.map(f => f.label),
    ];
    for (const x of textosDe(pt)) expect(x).not.toMatch(/[{}]/);
    // Las oraciones largas son las que delatan: si una falta en el catálogo
    // sale igual que en castellano y no hay error que lo diga.
    const iguales = textosDe(pt).filter((x, i) => x === textosDe(es)[i] && x.split(' ').length > 6);
    // La cita de Thornthwaite y Mather es la única: una cita no se traduce.
    expect(iguales.every(x => /Thornthwaite/.test(x)), iguales.join('\n')).toBe(true);
  });

  it('LOS NÚMEROS SON LOS MISMOS EN LOS DOS', () => {
    const numeros = (p: ReturnType<typeof en>) => ({
      lluvia: p.lluvia_anual_mm, balance: p.balance, aridez: p.aridez.valor,
      cosecha: { ...p.cosecha, aviso: null },
      temporadas: p.temporadas.map(x => x.precip_mm),
    });
    expect(numeros(en('pt'))).toEqual(numeros(en('es')));
  });
});

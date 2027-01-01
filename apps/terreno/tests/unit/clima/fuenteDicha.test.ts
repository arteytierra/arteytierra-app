/**
 * La fuente de un dato, dicha en el idioma de la pantalla.
 *
 * `lib/fuenteDicha.ts` lee un texto que escriben otros. Lo que puede salir mal
 * es que alguien cambie la redacción en el motor y acá nadie se entere: la
 * fuente seguiría saliendo, en castellano, en una pantalla en portugués. Por
 * eso los casos de abajo no están escritos a mano: los arman los motores.
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { textoDeAviso } from '@/lib/aviso';
import {
  aplicarCalibracionPrecip, aplicarCorreccionAltura, obtenerClima, type DatosClima,
} from '@/lib/clima';
import { calibrarExtremos } from '@/lib/climaCalibracionSerie';
import type { Extremos } from '@/lib/climaExtremos';
import { decirFuente } from '@/lib/fuenteDicha';
import { fuenteSoilGrids, fuenteSsurgo } from '@/lib/suelos';
import { oracionEn } from '@/lib/textos';
import { textos, traducirAviso } from '@/lib/textos/servidor';

const pt = textos('pt');
const enPortugues = (f: string) => decirFuente(f, a => traducirAviso(pt, a));

/** Lo que no puede quedar en una fuente dicha en portugués. */
const CASTELLANO = /promedio|celda|viento|precipitación|calibrada con|temperatura corregida|años|reanálisis|escalada|agua útil|pedotransferencia|píxel|más cercano|unidad\b|sin nombre|drenaje|medidos a campo|nitrógeno/;

const MESES = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
const porMes = (v: number) => Object.fromEntries(MESES.map(k => [k, v]));
const POWER = {
  geometry: { coordinates: [-68.8, -32.9, 2266.9] },
  properties: { parameter: {
    PRECTOTCORR: porMes(2), T2M: porMes(10), T2M_MAX: porMes(30), T2M_MIN: porMes(-5),
    T2M_RANGE: porMes(12), WS10M: porMes(3), WD10M: { ...porMes(180), ANN: 180 }, RH2M: porMes(70),
  } },
};
const DAYMET = {
  meses: Array.from({ length: 12 }, () => ({
    precip_mm: 90, tmax_c: 20, tmin_c: 8, tmean_c: 14, t_range_c: 12, rad_kwh: 4.4, rh_pct: 68, rocio_c: 8.1,
  })),
  // La cadena que arma `app/api/clima/daymet/route.ts`.
  fuente: 'Daymet V4 R1, celda de 1 km (promedio 1995–2024) — Thornton et al., ORNL DAAC',
};

async function clima(lat: number, lng: number): Promise<DatosClima> {
  vi.stubGlobal('fetch', vi.fn(async (url: string) => ({
    ok: true, status: 200,
    json: async () => (String(url).includes('/daymet') ? DAYMET : POWER),
  })));
  return obtenerClima(lat, lng);
}

afterEach(() => vi.unstubAllGlobals());

const CHIRPS = { modo: 'anual' as const, anual_mm: 700, fuente: 'CHIRPS ~5 km (43 años)' };

async function fuentesDeLosMotores(): Promise<string[]> {
  const power = await clima(-32.9, -68.8);
  const daymet = await clima(41.9, -93.6);
  const calibrada = aplicarCalibracionPrecip(power, CHIRPS);
  const sinNombre = aplicarCalibracionPrecip(power, { modo: 'anual', anual_mm: 700 });
  const masFrio = aplicarCorreccionAltura(calibrada, 3000);
  const masCalor = aplicarCorreccionAltura(calibrada, 1483);
  const serie = {
    fuente: 'Open-Meteo / ERA5 (reanálisis, ~10 km)',
    precip_anual: { media_mm: 943, min_mm: 600, max_mm: 1300, cv_pct: 20 },
  } as Extremos;
  return [
    power.fuente, daymet.fuente, calibrada.fuente, sinNombre.fuente, masFrio.fuente, masCalor.fuente,
    serie.fuente,
    calibrarExtremos(serie, CHIRPS)!.fuente,
    calibrarExtremos(serie, { modo: 'anual', anual_mm: 700 })!.fuente,
    fuenteSoilGrids(undefined),
    fuenteSoilGrids({ resolucion_m: 1000, desplazamiento_km: 2.4 } as Parameters<typeof fuenteSoilGrids>[0]),
    fuenteSsurgo({ muname: 'Clarion loam, 2 to 6 percent slopes', compname: 'Clarion', comppct: 85, drenaje: 'Well drained' }),
    fuenteSsurgo({ muname: 'unidad cartográfica sin nombre', compname: 'componente dominante', comppct: null, drenaje: null }),
  ];
}

describe('la fuente que arman los motores', () => {
  it('EN CASTELLANO SALE IGUAL QUE COMO SE GUARDÓ', async () => {
    for (const f of await fuentesDeLosMotores()) expect(decirFuente(f, textoDeAviso)).toBe(f);
  });

  it('EN PORTUGUÉS NO QUEDA UNA PIEZA SIN DECIR', async () => {
    const fuentes = await fuentesDeLosMotores();
    expect(fuentes.length).toBeGreaterThan(10);
    for (const f of fuentes) {
      const dicha = enPortugues(f);
      expect(dicha, f).not.toMatch(CASTELLANO);
      expect(dicha.split(' · ')).toHaveLength(f.split(' · ').length);
    }
  });

  it('los números y los nombres propios cruzan tal cual', async () => {
    const [, daymet, calibrada, , masFrio, masCalor] = await fuentesDeLosMotores();
    expect(enPortugues(daymet!)).toContain('Thornton et al., ORNL DAAC');
    expect(enPortugues(daymet!)).toContain('1995–2024');
    expect(enPortugues(calibrada!)).toContain('CHIRPS ~5 km (43 anos)');
    expect(enPortugues(masFrio!)).toMatch(/\(-\d,\d °C\)/);
    expect(enPortugues(masCalor!)).toMatch(/\(\+\d,\d °C\)/);
  });
});

describe('en inglés', () => {
  const en = textos('en');
  const enIngles = (f: string) => decirFuente(f, a => oracionEn(en, a));

  it('NO QUEDA NADA EN CASTELLANO, NI LA COMA DECIMAL', async () => {
    for (const f of await fuentesDeLosMotores()) {
      expect(enIngles(f), f).not.toMatch(CASTELLANO);
      expect(enIngles(f), f).not.toMatch(/\d,\d{1,2}\b/);
    }
  });

  it('la corrección por altura y el píxel vecino llevan punto decimal', async () => {
    const fuentes = (await fuentesDeLosMotores()).map(enIngles);
    expect(fuentes.filter(f => /\([+-]\d\.\d\s°C\)/.test(f))).toHaveLength(2);
    expect(fuentes.some(f => /2\.4\skm/.test(f))).toBe(true);
  });
});

describe('lo que escribió una persona', () => {
  it('sale como lo escribió, aunque lleve el separador adentro', () => {
    for (const f of ['Estación INTA Manfredi', 'Pluviómetro propio · 2010–2020', '']) {
      expect(enPortugues(f)).toBe(f);
    }
    expect(enPortugues('NASA POWER Climatology (promedio 1981–2023) · precipitación calibrada con Estación INTA Manfredi'))
      .toContain('Estación INTA Manfredi');
  });
});

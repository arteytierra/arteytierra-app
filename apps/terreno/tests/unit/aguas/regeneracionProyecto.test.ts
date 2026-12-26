/**
 * Lo que el indicador saca de un proyecto guardado.
 *
 * El riesgo acá no es que falle: es que lea la sección equivocada, o la cruda, y
 * el indicador clasifique un campo húmedo con la tabla de zona seca.
 */
import { describe, expect, it } from 'vitest';
import { climaDelProyecto } from '@/lib/climaProyecto';
import { datosDelProyecto } from '@/lib/regeneracionProyecto';
import { nuevaFuenteDefault, type FuenteAgua } from '@/lib/reservaPredio';
import type { Mojon } from '@/lib/types';

/** Un cuadrado de 1 km de lado en las sierras de Córdoba: 100 ha. */
const LADO_LAT = 1_000 / 111_195;
const LADO_LNG = LADO_LAT / Math.cos((31.4 * Math.PI) / 180);
const MOJONES = [[0, 0], [0, 1], [1, 1], [1, 0]].map(([i, j], k) => ({
  id: String(k), numero: k + 1, lat: -31.4 - i! * LADO_LAT, lng: -64.2 + j! * LADO_LNG,
})) as unknown as Mojon[];

const MES = {
  mes: 'Ene', precip_mm: 40, tmax_c: 28, tmin_c: 14, tmean_c: 21, etp_mm: 100,
  balance_mm: -60, viento_ms: 3,
};
/** 480 mm de lluvia contra 1 200 de evaporación: 0,40, semiárido. */
const CLIMA = {
  lat: -31.4, lng: -64.2, precip_anual_mm: 480, etp_anual_mm: 1_200, tmean_anual_c: 21,
  viento_dir_ppal: 'NE', fuente: 'NASA POWER', weather_spark_url: 'x',
  meses: Array.from({ length: 12 }, () => ({ ...MES })),
};
const EXTREMOS = {
  fuente: 'ERA5', periodo: '1991-2025', anios: 35, elevacion_m: 500, heladas: {},
  tormenta: {
    metodo: 'Gumbel', p24h_max_registrada: 160,
    recurrencias: [[2, 62], [5, 85], [10, 101], [25, 121], [50, 136], [100, 151]]
      .map(([periodo_retorno, mm]) => ({ periodo_retorno, mm })),
  },
  sequia: { racha_max_dias: 60, racha_anual_p50: 30, racha_anual_p90: 50 },
  precip_anual: { media_mm: 480, min_mm: 300, max_mm: 700, cv_pct: 25 },
  calor: { dias_ge_35: 20, dias_ge_40: 1 }, et0_anual_mm: 1_200,
};
const SUELO = {
  lat: -31.4, lng: -64.2, ph: 6.5, carbono_org: 15, arcilla: 25, arena: 35, limo: 40,
  densidad_ap: 1.3, nitrogeno: 1.2, clase_textura: 'Franco', perfil: [], agua_util: {},
  fuente: 'SoilGrids',
  interp: {
    ph: {}, carbono: {}, fertilidad: {}, recomendaciones: [],
    textura: { clase: 'Franco', descripcion: 'x' },
  },
  grupo_hidro: {
    grupo: 'C', ksat_min: 5, capa_limitante: 'x', cn_pastura: 79, infiltracion: 'x', descripcion: 'x',
  },
};
const CARBONO = {
  area_ha: 100, stock_suelo_tCO2e: 18_000, stock_suelo_tCO2e_ha: 180, captura_anual_tCO2e: 36,
  captura_10anios_tCO2e: 360, practicas: ['pastoreo'], autos_equiv_anio: 8,
};
const fuente = (tipo: FuenteAgua['tipo'], p: Partial<FuenteAgua>): FuenteAgua =>
  ({ ...nuevaFuenteDefault(tipo), ...p });

describe('un proyecto con todo corrido', () => {
  const d = datosDelProyecto(MOJONES, {
    clima: CLIMA, extremos: EXTREMOS, suelo: SUELO, carbono: CARBONO,
    reserva: {
      escenario: 'p90',
      fuentes: [
        fuente('represa', { volumen_m3: 6_000, volumenMuerto_m3: 1_000 }),
        fuente('tanque', { volumen_m3: 40 }),
        // Un pozo es caudal y no una reserva: no suma aunque traiga un volumen.
        fuente('pozo', { volumen_m3: 999, caudal_l_min: 30 }),
      ],
    },
  });

  it('saca cada número de su sección', () => {
    expect(d.area_ha!).toBeGreaterThan(98);
    expect(d.area_ha!).toBeLessThan(102);
    expect(d.lluvia_anual_mm).toBe(480);
    expect(d.aridez).toBeCloseTo(0.4, 6);
    expect(d.grupo).toBe('C');
    expect(d.se_agrieta).toBe(false);
    expect(d.carbono).toEqual({
      stock_tCO2e_ha: 180, captura_tCO2e_anio: 36, cota_superior: false,
    });
  });

  it('la tormenta es la de diez años, no la primera ni la última', () => {
    expect(d.tormenta_mm).toBe(101);
  });

  it('la reserva es el volumen útil de lo que almacena', () => {
    expect(d.reserva_m3).toBe(5_040);
  });
});

describe('la lluvia es la calibrada', () => {
  it('un pluviómetro que mide más cambia la zona, y con ella la tabla', () => {
    // La grilla dice 480 mm y el pluviómetro 840: de semiárido a húmedo.
    const meta = {
      clima: CLIMA, calibracion_precip: { modo: 'anual', anual_mm: 840, fuente: 'pluviómetro' },
    };
    const d = datosDelProyecto(MOJONES, meta);
    expect(d.lluvia_anual_mm).toBe(840);
    expect(d.aridez).toBeCloseTo(0.7, 6);
    // Y es la misma que imprime el informe: sale de la misma función.
    expect(climaDelProyecto(meta)!.precip_anual_mm).toBe(840);
  });
});

describe('lo que falta va como falta', () => {
  it('un proyecto recién dibujado sólo tiene superficie', () => {
    expect(datosDelProyecto(MOJONES, {})).toEqual({
      area_ha: expect.any(Number), lluvia_anual_mm: null, aridez: null, tormenta_mm: null,
      grupo: null, se_agrieta: false, reserva_m3: 0, carbono: null,
    });
  });

  it('sin polígono no hay superficie, y no revienta', () => {
    expect(datosDelProyecto([], {}).area_ha).toBeNull();
  });

  it('una sección con otra forma se saltea sin llevarse a las demás', () => {
    const d = datosDelProyecto(MOJONES, {
      clima: { precip_anual_mm: 'mucha' }, extremos: true, suelo: SUELO,
      reserva: { fuentes: [{ tipo: 'laguna', volumen_m3: 5 }, null] }, carbono: [],
    });
    expect(d).toMatchObject({
      lluvia_anual_mm: null, aridez: null, tormenta_mm: null, grupo: 'C', reserva_m3: 0, carbono: null,
    });
  });

  it('un suelo que se agrieta se avisa', () => {
    const suelo = { ...SUELO, expansivo: { nivel: 'posible' } };
    expect(datosDelProyecto(MOJONES, { suelo }).se_agrieta).toBe(true);
  });
});

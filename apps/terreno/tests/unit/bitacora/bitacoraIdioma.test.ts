import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { ALL_LOCALES } from '@arteytierra/i18n/config';
import { oracion } from '@/lib/aviso';
import { MAX_NOTA, validarEntrada, type EntradaBitacora } from '@/lib/bitacora';
import { diaCorto, fechaCorta, haceCuanto } from '@/lib/fechaCorta';
import { escribirIndice } from '@/lib/graficoIndice';
import { PLANTILLAS_PRONOSTICO } from '@/lib/pronostico';
import {
  indicadorRegeneracion, medicionesDeSuelo, NOTA_DE_SUELO, PUNTOS_AL_PASO,
} from '@/lib/regeneracion';
import { PLANTILLAS_SATELITE } from '@/lib/satelite';
import { oracionEn, textos } from '@/lib/textos/servidor';
import { correrMes, leerVegetacion, type MesVegetacion } from '@/lib/vegetacion';

/** La bitácora y sus tres motores, leídos en portugués. */

const t = textos('pt');
const enPortugues = (a: Parameters<typeof oracionEn>[1], decimales?: number) =>
  oracionEn(t, a, { locale: 'pt', decimales });

describe('las fechas', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-26T15:00:00Z'));
  });
  afterEach(() => vi.useRealTimers());

  /**
   * «mar» es el martes y también marzo. Con el día abreviado en el catálogo las
   * dos cosas compartían la entrada y una de las dos salía mal.
   */
  it('el martes no se traduce como marzo', () => {
    expect(diaCorto('2026-12-22')).toBe('mar 22 dic');
    expect(diaCorto('2026-12-22', t)).toBe('ter 22 dez');
    expect(fechaCorta('2026-03-24')).toBe('24 mar 2026');
    expect(fechaCorta('2026-03-24', t)).toBe('24 mar 2026');
  });

  it('los siete días y los doce meses cambian de idioma', () => {
    const dias = Array.from({ length: 7 }, (_, i) => diaCorto(`2026-12-${20 + i}`, t).slice(0, 3));
    expect(dias).toEqual(['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb']);
    expect(fechaCorta('2026-12-03', t)).toBe('3 dez 2026');
  });

  it('hace cuánto', () => {
    expect(haceCuanto('2026-12-26T14:40:00Z', t)).toBe('há menos de uma hora');
    expect(haceCuanto('2026-12-26T14:00:00Z', t)).toBe('há uma hora');
    expect(haceCuanto('2026-12-26T06:00:00Z', t)).toBe('há 9 horas');
  });
});

describe('lo que dicen los motores', () => {
  it('una fecha adentro de una oración también se traduce', () => {
    const aviso = {
      clave: PLANTILLAS_SATELITE.ultima, datos: { fecha: '2026-12-03', ha: 1.25 },
    };
    expect(oracion(aviso)).toMatch(/^El 3 dic 2026 había 1,25\sha/);
    expect(enPortugues(aviso)).toMatch(/^Em 3 dez 2026 havia 1,25\sha/);
  });

  it('el mes del vigor viaja como rótulo', () => {
    const meses: MesVegetacion[] = [];
    for (let m = '2018-01'; m <= '2026-12'; m = correrMes(m, 1)) {
      meses.push({ mes: m, vigor: m === '2026-11' ? 0.3 : 0.5, humedad: 0.1, fechas: 4 });
    }
    const { avisos } = leerVegetacion(
      { meses, lluvia: {}, pixeles: 2_500, resolucion_m: 20 }, new Date('2026-12-26T12:00:00Z'),
    );
    expect(enPortugues(avisos[0]!.aviso, 2)).toBe(
      'Em novembro de 2026 o vigor foi 0,30, mais baixo que o habitual: em 8 anos anteriores novembro deu entre 0,50 e 0,50, com 0,50 no meio.',
    );
  });

  it('los avisos del pronóstico', () => {
    expect(enPortugues({ clave: PLANTILLAS_PRONOSTICO.helada, datos: { tmin: -2.5 } }))
      .toMatch(/^A mínima cai a -2,5\s°C\.$/);
  });

  it('el indicador junta las partes con la conjunción del idioma', () => {
    const { titular } = indicadorRegeneracion({
      area_ha: 50, lluvia_anual_mm: 850, aridez: 0.7, tormenta_mm: 120, grupo: 'C',
      se_agrieta: false, reserva_m3: 0, carbono: null, espejo: null, vigor: null,
      bitacora: [entrada('2025-12-10', 40), entrada('2026-12-10', 80)],
      hoy: new Date('2026-12-26T12:00:00Z'),
    });
    expect(enPortugues(titular)).toContain('a cobertura e a água que entra no solo');
  });

  it('un índice lleva la coma del idioma', () => {
    expect(escribirIndice(0.5, 'pt')).toBe('0,50');
  });
});

describe('lo que se guarda', () => {
  it('la validación se cierra en los dos idiomas, con el tope puesto', () => {
    const larga = validarEntrada({
      proyecto_id: 'p', fecha: '2026-12-20', lat: -31.4, lng: -64.2, categoria: 'obra',
      nota: 'a'.repeat(MAX_NOTA + 1), medicion_valor: null, medicion_unidad: null, fotos: [],
    }, new Date('2026-12-26T12:00:00Z'))!;
    expect(oracion(larga)).toMatch(/^La nota no puede pasar de [\d.]+ caracteres\.$/);
    expect(enPortugues(larga)).toMatch(/^A nota não pode passar de [\d.]+ caracteres\.$/);
  });

  /**
   * La nota se guarda en el idioma de quien la escribió, y el indicador la busca
   * por esas palabras: si no las reconoce, la medición no cuenta y nadie se entera.
   */
  it.each([...ALL_LOCALES])('la nota que deja la guía se reconoce en %s', (locale) => {
    const nota = textos(locale)(NOTA_DE_SUELO, { puntos: PUNTOS_AL_PASO });
    expect(nota).not.toContain('{');
    expect(medicionesDeSuelo([{ ...entrada('2026-12-10', 60), nota }])).toHaveLength(1);
  });
});

function entrada(fecha: string, pct: number): EntradaBitacora {
  return {
    id: fecha, proyecto_id: 'p', fecha, lat: -31.4, lng: -64.2, categoria: 'vegetacion',
    nota: 'Suelo cubierto.', medicion_valor: pct, medicion_unidad: '%', fotos: [],
    created_at: '', updated_at: '',
  };
}

import { describe, it, expect, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { contextoDelProyecto } from '@/lib/asistente/contexto';
import {
  asistenteHabilitado, promptDelAsistente, PREFIJO_SISTEMA,
  LIMITE_HISTORIAL, LIMITE_PREGUNTA,
} from '@/lib/asistente/contrato';
import type { InformeData } from '@/lib/informe';

/**
 * El guardia del asistente del agua.
 *
 * Lo que se prueba acá no es que el modelo conteste bien —eso no se puede
 * probar con un test—, sino las dos cosas de las que depende que conteste bien:
 * que el contexto diga la verdad sobre lo que el proyecto tiene, y que las
 * reglas lleguen enteras y antes que los datos.
 */

const VACIO: InformeData = { nombre: 'Predio sin análisis', fecha: '2026-12-21', mojones: [] };

function conClima(): InformeData {
  return {
    ...VACIO,
    metricas: { area_m2: 124_000, area_ha: 12.4, perimetro_m: 1_480, linderos: [] },
    clima: {
      fuente: 'NASA POWER (climatología 1981-2023)',
      precip_anual_mm: 780,
      etp_anual_mm: 1_100,
      tmean_anual_c: 16.4,
      viento_dir_ppal: 'NE',
      meses: Array.from({ length: 12 }, (_, i) => ({
        mes: `M${i + 1}`, precip_mm: 65, etp_mm: 91.7,
      })),
    } as unknown as NonNullable<InformeData['clima']>,
  };
}

afterEach(() => { delete process.env.ASISTENTE_ENABLED; });

describe('el contexto declara los huecos', () => {
  it('un proyecto sin análisis declara TODOS los módulos como ausentes', () => {
    const c = contextoDelProyecto(VACIO);
    expect(c.presentes).toEqual([]);
    expect(c.ausentes).toContain('clima');
    expect(c.ausentes).toContain('suelo');
    expect(c.ausentes).toContain('topo');
  });

  /**
   * Éste es el test que importa: cada módulo ausente tiene que explicar QUÉ
   * impide, no sólo que falta. Si alguien agrega un módulo al informe y se
   * olvida de escribir su consecuencia, el contexto cae en el texto genérico
   * y el modelo se queda sin saber dónde callarse.
   */
  it('ninguna ausencia se cuenta sin decir qué impide', () => {
    const c = contextoDelProyecto(VACIO);
    expect(c.texto).not.toContain('Falta el módulo');
  });

  it('el proyecto sin suelo dice que no se puede saber cuánto infiltra', () => {
    const c = contextoDelProyecto(VACIO);
    expect(c.texto).toContain('grupo hidrológico');
    expect(c.texto).toMatch(/no se puede decir cuánto infiltra/);
  });

  it('siempre aclara que la bitácora de campo no existe', () => {
    for (const informe of [VACIO, conClima()]) {
      expect(contextoDelProyecto(informe).texto).toContain('La bitácora de campo');
    }
  });

  it('un proyecto con clima lo pasa a presentes y copia la fuente', () => {
    const c = contextoDelProyecto(conClima());
    expect(c.presentes).toContain('clima');
    expect(c.ausentes).not.toContain('clima');
    expect(c.texto).toContain('NASA POWER');
    expect(c.texto).toContain('780 mm');
    expect(c.texto).toContain('1.100 mm');
  });

  /**
   * El contexto copia, no deriva. Si alguna vez alguien le agrega un promedio
   * «de regalo» —la lluvia mensual media, por ejemplo— deja de ser una copia y
   * pasa a ser un motor de cálculo sin fuente ni test, que es exactamente lo que
   * el contrato promete que no hay.
   */
  it('no inventa un promedio mensual que ningún motor calculó', () => {
    const c = contextoDelProyecto(conClima());
    expect(c.texto).not.toContain('65 mm por mes');
    expect(c.texto).not.toContain('promedio mensual');
  });

  it('la superficie sale tal cual del polígono, con su unidad', () => {
    const c = contextoDelProyecto(conClima());
    expect(c.texto).toContain('12,4 ha');
  });

  it('sin polígono no afirma ninguna superficie', () => {
    const c = contextoDelProyecto(VACIO);
    expect(c.texto).toContain('no está cerrado como polígono');
    expect(c.texto).not.toMatch(/Superficie: \d/);
  });
});

describe('las cuatro reglas llegan enteras', () => {
  it('el contrato prohíbe calcular, con todas las letras', () => {
    expect(PREFIJO_SISTEMA).toContain('No calculás');
    expect(PREFIJO_SISTEMA).toMatch(/no sumás|no promediás/);
    expect(PREFIJO_SISTEMA).toContain('no convertís unidades');
  });

  it('el contrato obliga a citar el módulo de cada número', () => {
    expect(PREFIJO_SISTEMA).toMatch(/Citás de dónde sale cada número/);
  });

  it('el contrato obliga a decir lo que no sabe', () => {
    expect(PREFIJO_SISTEMA).toContain('Decís lo que no sabés');
  });

  it('el contrato le prohíbe dimensionar obra', () => {
    expect(PREFIJO_SISTEMA).toMatch(/No dimensionás obra/);
  });

  /**
   * El orden no es cosmético: las reglas tienen que leerse antes que los datos
   * para que los datos se lean con las reglas puestas.
   */
  it('las reglas van antes que el contexto del proyecto', () => {
    const prompt = promptDelAsistente(contextoDelProyecto(conClima()));
    expect(prompt.indexOf('No calculás')).toBeLessThan(prompt.indexOf('# El predio'));
  });

  it('el prompt completo arrastra el contexto, huecos incluidos', () => {
    const prompt = promptDelAsistente(contextoDelProyecto(VACIO));
    expect(prompt).toContain('Lo que este proyecto todavía no tiene');
  });

  it('manda las consultas del estudio al otro asistente', () => {
    expect(PREFIJO_SISTEMA).toContain('arteytierra.org');
  });
});

describe('la bandera falla cerrada', () => {
  it('sin variable, el asistente no habla', () => {
    delete process.env.ASISTENTE_ENABLED;
    expect(asistenteHabilitado()).toBe(false);
  });

  it('con cualquier cosa que no sea true, tampoco', () => {
    for (const valor of ['false', 'TRUE', '1', 'si', '']) {
      process.env.ASISTENTE_ENABLED = valor;
      expect(asistenteHabilitado()).toBe(false);
    }
  });

  it('sólo el literal true lo prende', () => {
    process.env.ASISTENTE_ENABLED = 'true';
    expect(asistenteHabilitado()).toBe(true);
  });
});

describe('los topes', () => {
  it('el historial se corta en una conversación corta', () => {
    expect(LIMITE_HISTORIAL).toBeGreaterThanOrEqual(4);
    expect(LIMITE_HISTORIAL).toBeLessThanOrEqual(20);
  });

  it('la pregunta tiene un techo de caracteres', () => {
    expect(LIMITE_PREGUNTA).toBeGreaterThan(200);
    expect(LIMITE_PREGUNTA).toBeLessThanOrEqual(4_000);
  });
});

/**
 * El pie de cada respuesta nombra los módulos que el asistente leyó, y ese
 * nombre vive en el componente mientras que la lista vive en el contexto: son
 * los dos lugares donde está escrito el mismo criterio, que es exactamente la
 * forma en que se corrige uno y sigue mal el otro. Un módulo nuevo sin nombre
 * saldría en pantalla como su clave del esquema.
 */
describe('la pantalla nombra todos los módulos', () => {
  it('ninguna clave del contexto queda sin nombre en el panel', () => {
    const panel = readFileSync(
      join(__dirname, '..', '..', '..', 'components', 'AsistenteDelAgua.tsx'),
      'utf8',
    );
    const bloque = panel.match(/const NOMBRE_MODULO[^{]*\{([\s\S]*?)\n\};/);
    expect(bloque?.[1]).toBeTruthy();
    const nombradas = [...bloque![1]!.matchAll(/^\s*(\w+):/gm)].map(m => m[1]);
    for (const clave of contextoDelProyecto(VACIO).ausentes) {
      expect(nombradas).toContain(clave);
    }
  });
});

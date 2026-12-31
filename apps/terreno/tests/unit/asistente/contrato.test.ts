import { describe, it, expect, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { contextoDelProyecto } from '@/lib/asistente/contexto';
import {
  asistenteHabilitado, promptDelAsistente, PREFIJO_SISTEMA,
  LIMITE_HISTORIAL, LIMITE_PREGUNTA,
} from '@/lib/asistente/contrato';
import type { InformeData } from '@/lib/informe';
import type { EntradaBitacora } from '@/lib/bitacora';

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

  it('un volumen que el muro no retiene llega al modelo con su aviso', () => {
    const represa = {
      capacidad_m3: 468_867, demanda_m3_mes: 120, cuenca_ha: 60, confiabilidad_pct: 100, aguanta: true,
      volumen_min_m3: 300_000, mes_critico: 8, aporte_anual_m3: 90_000,
    };
    const con = contextoDelProyecto({ ...VACIO, represa: { ...represa, sobre_muro: { nivel_m: 637.4, hasta_m: 634.3, nada: false } } }).texto;
    expect(con).toMatch(/Capacidad: 468\.867 m³\nOJO: El nivel de agua elegido, 637,4 m, está arriba de lo que retiene este muro/);
    expect(contextoDelProyecto({ ...VACIO, represa }).texto).not.toContain('OJO');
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

  /** Lo promete la política de privacidad, y el contexto se lo lee Anthropic. */
  it('no lleva las coordenadas del predio ni de lo anotado, ni las fotos', () => {
    const c = contextoDelProyecto(
      { ...conClima(), mojones: [{ lat: -31.417283, lng: -64.183947 }] as InformeData['mojones'] },
      [{
        id: 'e1', proyecto_id: 'p1', fecha: '2026-12-20', lat: -31.417555, lng: -64.183222,
        categoria: 'agua', nota: 'El vertedero descargó.', medicion_valor: null, medicion_unidad: null,
        fotos: ['u1/p1/foto-privada.webp'], created_at: '', updated_at: '',
      }],
    );
    expect(c.texto).toContain('El vertedero descargó.');
    expect(c.texto).not.toMatch(/31[.,]417|64[.,]183|foto-privada/);
  });

  it('siempre dice en qué estado está la bitácora de campo', () => {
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

  /**
   * El déficit no sale de restar la lluvia y la ETP, así que el contexto lo da
   * calculado por su motor o dice qué hay que pedir para tenerlo.
   */
  it('da el balance hídrico cuando está la serie, y si no dice qué falta', () => {
    const sin = contextoDelProyecto(conClima());
    expect(sin.texto).toContain('Falta la serie diaria');
    expect(sin.texto).not.toContain('# Balance hídrico del suelo');

    const anios = Array.from({ length: 20 }, (_, i) => 2000 + i);
    const filas = (x: number) => anios.map(() => new Array<number>(36).fill(x));
    const con = contextoDelProyecto({
      ...conClima(),
      extremos: {
        dekadal: { anios, precip: filas(10), etp: filas(20), tmean: filas(18) },
      } as unknown as NonNullable<InformeData['extremos']>,
    });
    // 360 mm de lluvia contra 720 de demanda, repartidos parejo: faltan 360.
    expect(con.texto).toContain('Déficit anual, año del medio: 360 mm');
    expect(con.texto).toContain('valor por defecto');
    expect(con.texto).not.toContain('Falta la serie diaria');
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

describe('las cinco reglas llegan enteras', () => {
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
   * La quinta regla la hizo necesaria la bitácora: antes no había con qué
   * mezclar. Una medición de campo tiene el error de quien la tomó, y meterla
   * adentro de un resultado del modelo produce un número sin fuente ni rango de
   * validez, que es la falla que acequia no puede permitirse.
   */
  it('el contrato prohíbe mezclar lo medido con lo calculado', () => {
    expect(PREFIJO_SISTEMA).toMatch(/no se mezclan/);
    expect(PREFIJO_SISTEMA).toContain('es una cuenta y está prohibida');
  });

  it('el contrato le prohíbe describir las fotos que no ve', () => {
    expect(PREFIJO_SISTEMA).toMatch(/fotos de una entrada no las ves/);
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
 * Los cuatro estados de la bitácora.
 *
 * Es el test que impide la peor respuesta posible de esta pieza: decirle a
 * alguien que no anotó nada cuando sí anotó y la consulta falló. «No hay
 * entradas», «no se pudo leer» y «todavía no se puede tener» suenan parecido y
 * significan cosas distintas, y el contexto tiene que decirlas distinto.
 */
describe('la bitácora de campo en el contexto', () => {
  const ENTRADA: EntradaBitacora = {
    id: 'e1',
    proyecto_id: 'p1',
    fecha: '2026-03-12',
    lat: -31.42,
    lng: -64.18,
    categoria: 'agua',
    nota: 'La represa llegó hasta la marca del año pasado y bajó dos palmos en diez días.',
    medicion_valor: 1.2,
    medicion_unidad: 'm',
    fotos: ['u/p/a.webp'],
    created_at: '2026-03-13T10:00:00Z',
    updated_at: '2026-03-13T10:00:00Z',
  };

  it('sin proyecto guardado dice que todavía no se puede tener, no que nadie fue', () => {
    const t = contextoDelProyecto(conClima(), undefined).texto;
    expect(t).toContain('todavía no está guardado');
    expect(t).toContain('no es que nadie haya ido');
  });

  it('cuando la lectura falla, prohíbe decir que no hay entradas', () => {
    const t = contextoDelProyecto(conClima(), null).texto;
    expect(t).toContain('NO digas que no hay');
    expect(t).toContain('no se pudo leer');
  });

  it('con el proyecto guardado y vacío dice que nadie anotó nada', () => {
    const t = contextoDelProyecto(conClima(), []).texto;
    expect(t).toContain('no tiene ninguna entrada');
    expect(t).not.toContain('NO digas que no hay');
  });

  it('con entradas, cada una lleva su fecha', () => {
    const t = contextoDelProyecto(conClima(), [ENTRADA]).texto;
    expect(t).toContain('2026-03-12');
    expect(t).toContain('La represa llegó hasta la marca');
  });

  /**
   * Lo medido se dice medido. Si entrara al contexto como «1,2 m» a secas, el
   * modelo lo leería igual que un resultado de motor y la regla 5 quedaría sin
   * nada que la sostenga del lado de los datos.
   */
  it('una medición entra declarada como medición de campo', () => {
    const t = contextoDelProyecto(conClima(), [ENTRADA]).texto;
    expect(t).toContain('MEDIDO EN EL CAMPO');
    expect(t).toContain('1,2 m');
  });

  it('avisa que las fotos no las ve', () => {
    const t = contextoDelProyecto(conClima(), [ENTRADA]).texto;
    expect(t).toMatch(/foto\(s\) adjunta\(s\), que vos NO ves/);
  });

  it('una entrada sin medición no inventa ninguna', () => {
    const sin = { ...ENTRADA, medicion_valor: null, medicion_unidad: null };
    expect(contextoDelProyecto(conClima(), [sin]).texto).not.toContain('MEDIDO EN EL CAMPO');
  });

  /** Una nota larga se recorta, pero el recorte se declara: nadie cita media oración creyendo que es entera. */
  it('la nota larga se recorta avisando', () => {
    const larga = { ...ENTRADA, nota: 'x'.repeat(900) };
    const t = contextoDelProyecto(conClima(), [larga]).texto;
    expect(t).toContain('nota recortada');
    expect(t).not.toContain('x'.repeat(900));
  });

  it('la regla de no mezclar viaja con los datos y no sólo en el prompt', () => {
    const t = contextoDelProyecto(conClima(), [ENTRADA]).texto;
    expect(t).toMatch(/no restes una medición de un cálculo/);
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

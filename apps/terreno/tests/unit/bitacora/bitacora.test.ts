import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  CATEGORIAS, UNIDADES, MAX_FOTOS, MAX_NOTA,
  aEntrada, caminoFoto, esCategoria, esUnidad, validarEntrada,
  type EntradaNueva,
} from '@/lib/bitacora';
import { oracion } from '@/lib/aviso';

/**
 * El guardia de la bitácora de campo.
 *
 * Dos cosas se prueban acá. La primera es la validación: una entrada mal
 * formada tiene que morir en el navegador con una oración que se entienda, y
 * no en Postgres con un error de CHECK.
 *
 * La segunda importa más y es la que ya salvó a los planes: **las listas
 * cerradas viven en dos lugares**, el TypeScript y el CHECK de la migración, y
 * una lista que se agranda de un solo lado produce exactamente la falla más
 * difícil de ver —la categoría nueva aparece en el desplegable, alguien la
 * elige, y el insert revienta en producción—. Los tests de abajo leen el SQL y
 * comparan.
 */

const MIGRACION = readFileSync(
  join(__dirname, '..', '..', '..', '..', '..', 'supabase', 'migrations', '0065_terreno_bitacora.sql'),
  'utf8',
);

const BUENA: EntradaNueva = {
  proyecto_id: '7f3b1a2c-0000-4000-8000-000000000001',
  fecha: '2026-12-20',
  lat: -31.42,
  lng: -64.18,
  categoria: 'obra',
  nota: 'La zanja de la loma trabajó toda la tormenta y desbordó por el norte.',
  medicion_valor: null,
  medicion_unidad: null,
  fotos: [],
};

/** El reloj se inyecta: un test que dependa de la fecha real se rompe solo mañana. */
const HOY = new Date('2026-12-21T15:00:00Z');

/** Lo que se lee en pantalla cuando la entrada no se puede guardar. */
const queFalta = (e: EntradaNueva): string | null => {
  const aviso = validarEntrada(e, HOY);
  return aviso && oracion(aviso);
};

describe('una entrada bien formada pasa', () => {
  it('la entrada mínima es válida', () => {
    expect(queFalta(BUENA)).toBeNull();
  });

  it('con medición y unidad también', () => {
    expect(queFalta({ ...BUENA, medicion_valor: 1.2, medicion_unidad: 'm' })).toBeNull();
  });

  it('una entrada de hace diez años es válida: alguien carga una foto vieja', () => {
    expect(queFalta({ ...BUENA, fecha: '2016-03-04' })).toBeNull();
  });
});

describe('lo que la validación rechaza', () => {
  it('sin proyecto no hay entrada', () => {
    expect(queFalta({ ...BUENA, proyecto_id: '' })).toMatch(/proyecto/);
  });

  /** Lo que todavía no pasó no se observa. */
  it('una fecha futura no se puede anotar', () => {
    expect(queFalta({ ...BUENA, fecha: '2027-01-15' })).toMatch(/todavía no pasó/);
  });

  it('pero el día siguiente se acepta, por el huso horario de quien carga', () => {
    expect(queFalta({ ...BUENA, fecha: '2026-12-22' })).toBeNull();
  });

  it('una fecha que no existe se rechaza', () => {
    expect(queFalta({ ...BUENA, fecha: 'ayer' })).toBeTruthy();
  });

  it('sin punto no hay entrada', () => {
    expect(queFalta({ ...BUENA, lat: NaN })).toMatch(/Falta el punto/);
    expect(queFalta({ ...BUENA, lng: 999 })).toMatch(/Falta el punto/);
  });

  it('una nota vacía se rechaza, aunque haya foto', () => {
    const r = queFalta({ ...BUENA, nota: '   ', fotos: ['u/p/a.webp'] });
    expect(r).toMatch(/Escribí qué viste/);
  });

  it('una nota más larga que el tope se rechaza', () => {
    expect(queFalta({ ...BUENA, nota: 'a'.repeat(MAX_NOTA + 1) })).toBeTruthy();
  });

  /**
   * Las dos mitades de una medición viajan juntas. Un número sin unidad es el
   * principio exacto de la falla que acequia más teme: alguien guarda «1,2»
   * pensando en metros y otro lo lee como milímetros.
   */
  it('un valor sin unidad se rechaza, y lo dice con esas palabras', () => {
    const r = queFalta({ ...BUENA, medicion_valor: 1.2 });
    expect(r).toMatch(/sin unidad es un número sin significado/);
  });

  it('una unidad sin valor también', () => {
    expect(queFalta({ ...BUENA, medicion_unidad: 'm' })).toMatch(/unidad pero no el valor/);
  });

  it('una unidad que no existe se rechaza', () => {
    const r = queFalta({ ...BUENA, medicion_valor: 3, medicion_unidad: 'pulgadas' as never });
    expect(r).toBeTruthy();
  });

  it('más fotos que el tope se rechazan', () => {
    const fotos = Array.from({ length: MAX_FOTOS + 1 }, (_, i) => `u/p/${i}.webp`);
    expect(queFalta({ ...BUENA, fotos })).toBeTruthy();
  });

  it('una categoría inventada se rechaza', () => {
    expect(queFalta({ ...BUENA, categoria: 'cosecha' as never })).toBeTruthy();
  });
});

describe('las listas cerradas dicen lo mismo en el código y en la base', () => {
  /** Lo que la migración escribió adentro de un CHECK ... IN (...). */
  function valoresDelCheck(columna: string): string[] {
    const re = new RegExp(`${columna}\\s+text[\\s\\S]*?IN \\(([\\s\\S]*?)\\)\\)`);
    const m = MIGRACION.match(re);
    expect(m, `no se encontró el CHECK de ${columna} en la migración`).toBeTruthy();
    return [...m![1]!.matchAll(/'([^']+)'/g)].map(x => x[1]!);
  }

  it('las categorías del TypeScript son exactamente las del CHECK', () => {
    expect([...CATEGORIAS].sort()).toEqual(valoresDelCheck('categoria').sort());
  });

  it('las unidades del TypeScript son exactamente las del CHECK', () => {
    expect([...UNIDADES].sort()).toEqual(valoresDelCheck('medicion_unidad').sort());
  });

  it('el tope de fotos es el mismo de los dos lados', () => {
    expect(MIGRACION).toContain(`array_length(fotos, 1), 0) <= ${MAX_FOTOS}`);
  });

  it('el tope de la nota es el mismo de los dos lados', () => {
    expect(MIGRACION).toContain(`char_length(nota) BETWEEN 1 AND ${MAX_NOTA}`);
  });

  /**
   * La política resuelve el dueño contra el proyecto. Si alguien la cambiara
   * por una columna `user_id` propia, habría dos lugares diciendo quién es el
   * dueño y uno de los dos podría mentir.
   */
  it('la política lee el dueño del proyecto y no una copia', () => {
    expect(MIGRACION).toContain('FROM terreno.proyectos p');
    expect(MIGRACION).toContain('p.user_id = auth.uid()');
  });

  it('el bucket de las fotos es privado', () => {
    expect(MIGRACION).toMatch(/'bitacora', 'bitacora', false/);
  });
});

describe('lo que llega de la base se lee sin confiar', () => {
  it('una medición a medias se descarta entera en vez de mostrar un número solo', () => {
    const e = aEntrada({ ...BUENA, id: 'x', medicion_valor: 4, medicion_unidad: null });
    expect(e.medicion_valor).toBeNull();
    expect(e.medicion_unidad).toBeNull();
  });

  it('una categoría que el código no conoce cae en «otro» y no rompe la pantalla', () => {
    expect(aEntrada({ ...BUENA, categoria: 'loquesea' }).categoria).toBe('otro');
  });

  it('sin fotos devuelve una lista vacía, no undefined', () => {
    expect(aEntrada({ ...BUENA, fotos: null }).fotos).toEqual([]);
  });
});

describe('el camino de una foto', () => {
  it('arranca con el id del usuario, que es lo único que la política puede ver', () => {
    const c = caminoFoto('usuario-1', 'proyecto-2', 'webp');
    expect(c.startsWith('usuario-1/proyecto-2/')).toBe(true);
    expect(c.endsWith('.webp')).toBe(true);
  });

  it('una extensión rara no se cuela en el nombre', () => {
    expect(caminoFoto('u', 'p', '../../etc/passwd')).toMatch(/^u\/p\/[\w-]+\.etcpasswd$/);
  });
});

describe('los predicados', () => {
  it('reconocen lo que es y descartan lo que no', () => {
    expect(esCategoria('agua')).toBe(true);
    expect(esCategoria('agüita')).toBe(false);
    expect(esCategoria(null)).toBe(false);
    expect(esUnidad('l/s')).toBe(true);
    expect(esUnidad('litros')).toBe(false);
  });
});

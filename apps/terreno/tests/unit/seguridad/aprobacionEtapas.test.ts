import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import {
  OBRAS_APROBABLES, estadoDeEtapa, contarAprobadas, esObraAprobable,
  nombreValido, NOMBRE_MIN, NOMBRE_MAX, type AprobacionEtapa,
} from '@/lib/aprobacion';
import { PLANES, can } from '@/lib/entitlements';
import { obrasDelProyecto, type Obra } from '@/lib/etapas';

/*
 * El comitente aprueba etapas sobre el informe que recibió por su enlace, y lo
 * hace sin cuenta: el enlace deja constancia y no firma (decisión de Jonatan
 * del 24/12/2026).
 *
 * Eso deja tres cosas que un test tiene que sostener y que son de tres mundos
 * distintos:
 *
 * 1 · La lista de las doce obras aprobables está escrita tres veces —en el TS,
 *     en el CHECK de la tabla y en la validación de la función— y las tres
 *     tienen que decir lo mismo. Es la skill de la fuente única.
 * 2 · La aprobación se ancla a la obra y no a la etapa, porque el número de
 *     etapa se recalcula. Una etapa está aprobada cuando lo están todas sus
 *     obras.
 * 3 · Desde afuera no se toca la tabla: el único camino son las dos funciones,
 *     que piden el token y nacen cerradas a PUBLIC. Es la lección de la 0066,
 *     donde una política abierta sin GRANT era letra muerta y el 42501 se veía
 *     igual que un 404.
 */

const raiz = join(fileURLToPath(new URL('.', import.meta.url)), '..', '..', '..', '..', '..');

/** La migración se busca por contenido y no por número: ya se renumeraron una vez. */
function sqlDeLaAprobacion(marca = 'TABLE IF NOT EXISTS terreno.aprobaciones_etapa'): string {
  const dir = join(raiz, 'supabase/migrations');
  const archivo = readdirSync(dir)
    .filter((n) => n.endsWith('.sql'))
    .sort()
    .reverse()
    .find((n) =>
      readFileSync(join(dir, n), 'utf8').includes(marca),
    );
  expect(archivo, `ninguna migración dice «${marca}»`).toBeTruthy();
  return readFileSync(join(dir, archivo as string), 'utf8');
}

const obra = (id: string): Obra => ({
  id, nombre: id, permanencia: 3, clase: 'seca',
});

const aprobada = (id: string, nombre: string, cuando: string): AprobacionEtapa => ({
  obra_id: id, nombre_quien_aprueba: nombre, aprobada_en: cuando,
});

describe('las obras aprobables son las mismas de los tres lados', () => {
  it('la lista del TS son exactamente las obras que el plan sabe nombrar', () => {
    // Con todo prendido, `obrasDelProyecto` devuelve las doce.
    const todas = obrasDelProyecto({
      represa: true, swales: true, keyline: true, caminos: true, redAgua: true,
      riego: true, estructuras: true, cierrePerimetral: true, potreros: true,
      cortinas: true, pasturas: true,
    }).map(o => o.id).sort();
    expect([...OBRAS_APROBABLES].sort()).toEqual(todas);
  });

  it('el CHECK de la tabla y la validación de la función repiten esa lista', () => {
    const sql = sqlDeLaAprobacion();
    for (const id of OBRAS_APROBABLES) {
      // Dos veces cada una: el CHECK de la tabla y el IF de la función. Si
      // alguien agrega una obra al TS y se olvida del SQL, la base la rechaza
      // en silencio y la etapa no se puede aprobar nunca.
      const veces = sql.split(`'${id}'`).length - 1;
      expect(veces, id).toBeGreaterThanOrEqual(2);
    }
  });

  it('el largo del nombre es el mismo en el TS y en el CHECK', () => {
    const sql = sqlDeLaAprobacion();
    expect(sql).toContain(`BETWEEN ${NOMBRE_MIN} AND ${NOMBRE_MAX}`);
    expect(nombreValido('A')).toBe(false);
    expect(nombreValido('  ')).toBe(false);
    expect(nombreValido('Ana')).toBe(true);
    expect(nombreValido('x'.repeat(NOMBRE_MAX + 1))).toBe(false);
  });

  it('una obra que no está en la lista no es aprobable', () => {
    expect(esObraAprobable('represa')).toBe(true);
    expect(esObraAprobable('la_que_se_le_ocurra_a_alguien')).toBe(false);
  });
});

describe('desde afuera sólo se entra por las funciones', () => {
  it('las dos nacen cerradas a PUBLIC y se abren a los dos roles', () => {
    const sql = sqlDeLaAprobacion();
    for (const firma of [
      'terreno.aprobar_etapa(uuid, text, text)',
      'terreno.aprobaciones_por_token(uuid)',
    ]) {
      expect(sql).toContain(`REVOKE ALL ON FUNCTION ${firma} FROM PUBLIC`);
      expect(sql).toContain(`GRANT EXECUTE ON FUNCTION ${firma} TO anon`);
      expect(sql).toContain(`GRANT EXECUTE ON FUNCTION ${firma} TO authenticated`);
    }
  });

  it('a `anon` no se le da ningún permiso sobre la tabla', () => {
    const sql = sqlDeLaAprobacion();
    expect(sql).toContain('ENABLE ROW LEVEL SECURITY');
    // RLS filtra filas DESPUÉS del permiso de tabla, así que el permiso
    // directamente no se da: es lo que la 0066 enseñó.
    expect(sql).not.toMatch(/GRANT[^;]*ON terreno\.aprobaciones_etapa[^;]*TO anon/);
  });

  it('las dos funciones piden el token y exigen que el informe siga compartido', () => {
    const sql = sqlDeLaAprobacion();
    expect(sql.match(/p\.informe_token = p_token/g)?.length).toBeGreaterThanOrEqual(2);
    expect(sql.match(/p\.informe_publico = true/g)?.length).toBeGreaterThanOrEqual(2);
    expect(sql).toContain('SECURITY DEFINER');
    expect(sql.match(/SET search_path = ''/g)?.length).toBeGreaterThanOrEqual(2);
  });

  it('la primera aprobación de cada etapa no se puede pisar', () => {
    const sql = sqlDeLaAprobacion();
    // Sin el DO NOTHING, cualquiera con el enlace podría reescribir el nombre
    // de quien aprobó antes.
    expect(sql).toContain('ON CONFLICT (proyecto_id, obra_id) DO NOTHING');
    // Y la clave primaria es lo que acota el crecimiento a doce filas por
    // proyecto: sin ella, el enlace sería una canilla abierta.
    expect(sql).toContain('PRIMARY KEY (proyecto_id, obra_id)');
  });

  it('el dueño es el único que puede borrar una aprobación', () => {
    const sql = sqlDeLaAprobacion();
    expect(sql).toMatch(/FOR DELETE USING[\s\S]{0,200}p\.user_id = auth\.uid\(\)/);
    // No hay función de borrado por token: desde el enlace no se deshace.
    expect(sql).not.toMatch(/FUNCTION terreno\.desaprobar/);
  });
});

describe('la versión vigente de aprobar_etapa', () => {
  // Una migración posterior la reescribe entera, y las reglas de la primera se
  // pierden si alguien copia mal.
  const archivo = sqlDeLaAprobacion('FUNCTION terreno.aprobar_etapa');
  const sql = archivo.slice(archivo.indexOf('FUNCTION terreno.aprobar_etapa('));

  it('conserva las reglas de la primera', () => {
    for (const id of OBRAS_APROBABLES) expect(sql, id).toContain(`'${id}'`);
    expect(sql).toContain('SECURITY DEFINER');
    expect(sql).toContain("SET search_path = ''");
    expect(sql).toContain('p.informe_token = p_token');
    expect(sql).toContain('p.informe_publico = true');
    expect(sql).toContain('ON CONFLICT (proyecto_id, obra_id) DO NOTHING');
    expect(sql).toContain(`length(btrim(p_nombre)) < ${NOMBRE_MIN}`);
    expect(sql).toContain(`length(btrim(p_nombre)) > ${NOMBRE_MAX}`);
  });

  it('pide el plan del dueño, y son los mismos planes que dice el catálogo', () => {
    const conPlan = PLANES.filter(p => can(p, 'informe.aprobacion'));
    expect(conPlan).toEqual(['profesional', 'estudio']);
    const lista = conPlan.map(p => `'${p}'`).join(', ');
    expect(sql).toContain(`terreno.plan_vigente(v_dueno) NOT IN (${lista})`);
    expect(sql.indexOf('plan_vigente')).toBeLessThan(sql.indexOf('INSERT INTO'));
  });

  it('el plan de una cuenta ajena no se puede preguntar desde afuera', () => {
    expect(archivo).toContain('REVOKE ALL ON FUNCTION terreno.plan_vigente(uuid) FROM PUBLIC, anon, authenticated');
  });
});

describe('estadoDeEtapa', () => {
  const obras = [obra('replanteo'), obra('represa')];

  it('una etapa está aprobada cuando lo están todas sus obras', () => {
    const parcial = estadoDeEtapa(obras, [
      aprobada('replanteo', 'Ana', '2026-12-01T10:00:00Z'),
    ]);
    expect(parcial.aprobada).toBe(false);
    expect(parcial.aprobadas).toBe(1);
    expect(parcial.total).toBe(2);
    expect(parcial.nombre).toBeNull();

    const entera = estadoDeEtapa(obras, [
      aprobada('replanteo', 'Ana', '2026-12-01T10:00:00Z'),
      aprobada('represa',  'Ana', '2026-12-02T10:00:00Z'),
    ]);
    expect(entera.aprobada).toBe(true);
    expect(entera.aprobadas).toBe(2);
  });

  it('el nombre y la fecha son los de la obra que cerró la etapa', () => {
    const r = estadoDeEtapa(obras, [
      aprobada('replanteo', 'Ana',   '2026-12-01T10:00:00Z'),
      aprobada('represa',   'Bruno', '2026-12-05T10:00:00Z'),
    ]);
    expect(r.nombre).toBe('Bruno');
    expect(r.fecha).toBe('2026-12-05T10:00:00Z');
  });

  it('las aprobaciones de otras obras no cuentan', () => {
    const r = estadoDeEtapa(obras, [
      aprobada('replanteo', 'Ana', '2026-12-01T10:00:00Z'),
      aprobada('caminos',   'Ana', '2026-12-01T10:00:00Z'),
    ]);
    expect(r.aprobada).toBe(false);
    expect(r.aprobadas).toBe(1);
  });

  it('una etapa sin obras no se da por aprobada', () => {
    // Cero de cero sería un «sí» gratis, y el default de algo que decide un
    // permiso tiene que ser el valor más restrictivo.
    const r = estadoDeEtapa([], []);
    expect(r.aprobada).toBe(false);
  });

  it('cuenta cuántas etapas quedaron aprobadas', () => {
    const etapas = [
      { obras: [obra('replanteo')] },
      { obras: [obra('represa'), obra('swales')] },
    ];
    const as = [
      aprobada('replanteo', 'Ana', '2026-12-01T10:00:00Z'),
      aprobada('represa',   'Ana', '2026-12-01T10:00:00Z'),
    ];
    expect(contarAprobadas(etapas, as)).toBe(1);
  });
});

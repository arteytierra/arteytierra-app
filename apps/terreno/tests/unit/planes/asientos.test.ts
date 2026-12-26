import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { ACEQUIA_PLANS, acequiaMejorPlan } from '@arteytierra/config/acequia';
import { oracion } from '@/lib/aviso';
import {
  ASIENTOS_POR_ESTUDIO, PLANTILLAS_ASIENTO, asientosLibres, mensajeDeRechazo, normalizarMail, normalizarNota,
} from '@/lib/asientos';

/*
 * Los asientos del plan Estudio.
 *
 * El riesgo de esta parte no es que se caiga: es que entregue de más. Un tope
 * mal puesto son cuatro cuentas pagas de regalo, y una puerta que mira el plan
 * efectivo en vez del propio son veinticinco cuentas pagando una. Las dos
 * cosas se ven igual de prolijas en la pantalla.
 */

const raiz = join(fileURLToPath(new URL('.', import.meta.url)), '..', '..', '..', '..', '..');
const dirMigraciones = join(raiz, 'supabase/migrations');

/** La migración que crea la tabla, buscada por lo que hace y no por su número:
 *  las migraciones ya se renumeraron una vez. */
function sqlDeAsientos(): string {
  const archivo = readdirSync(dirMigraciones)
    .filter(n => n.endsWith('.sql'))
    .sort()
    .reverse()
    .find(n => readFileSync(join(dirMigraciones, n), 'utf8').includes('CREATE TABLE IF NOT EXISTS terreno.asientos'));
  expect(archivo, 'falta la migracion de asientos').toBeTruthy();
  return readFileSync(join(dirMigraciones, archivo!), 'utf8');
}

/** Lo mismo sin los comentarios: el encabezado de una migración explica la
 *  regla, y nombrarla no es tenerla. */
function sentenciasDeAsientos(): string {
  return sqlDeAsientos()
    .split('\n')
    .filter(l => !l.trimStart().startsWith('--'))
    .join('\n')
    .replace(/[ \t]+/g, ' ');
}

/** El cuerpo VIGENTE de una función: el de la última migración que la define.
 *  Un CREATE OR REPLACE pisa la función entera, así que leer la migración que
 *  la creó diría que una regla sigue ahí cuando otra posterior la perdió. */
function funcionVigente(nombre: string): string {
  const cabecera = `CREATE OR REPLACE FUNCTION ${nombre}(`;
  const archivo = readdirSync(dirMigraciones)
    .filter(n => n.endsWith('.sql'))
    .sort()
    .reverse()
    .find(n => readFileSync(join(dirMigraciones, n), 'utf8').includes(cabecera));
  expect(archivo, `ninguna migracion define ${nombre}`).toBeTruthy();
  const sql = readFileSync(join(dirMigraciones, archivo!), 'utf8');
  const desde = sql.lastIndexOf(cabecera);
  const hasta = sql.indexOf('\n$$;', desde);
  expect(hasta, `no se encontro el final de ${nombre}`).toBeGreaterThan(desde);
  return sql.slice(desde, hasta)
    .split('\n')
    .filter(l => !l.trimStart().startsWith('--'))
    .join('\n')
    .replace(/\s+/g, ' ');
}

describe('asientos de Estudio', () => {
  it('el titular ocupa uno de los cinco', () => {
    // "Cinco cuentas" en la vidriera y "cuatro invitaciones" en la pantalla
    // tienen que ser el mismo numero, y el unico lugar donde se escribe es el
    // catalogo.
    expect(ASIENTOS_POR_ESTUDIO).toBe(ACEQUIA_PLANS.estudio.seats - 1);
    expect(ASIENTOS_POR_ESTUDIO).toBe(4);
  });

  it('la base repite el mismo tope', () => {
    // El SQL no puede importar el catalogo, asi que el numero esta escrito a
    // mano en el trigger. Este test es lo unico que los ata.
    expect(funcionVigente('terreno.limite_asientos')).toContain(`IF n >= ${ASIENTOS_POR_ESTUDIO} THEN`);
  });

  it('las invitaciones de un titular se cuentan de a una', () => {
    // Sin el bloqueo, dos invitaciones a la vez con tres asientos ocupados
    // cuentan tres las dos y entran las dos. Y tiene que estar ANTES del
    // count: despues, harian fila con la cuenta ya hecha.
    const fn = funcionVigente('terreno.limite_asientos');
    const bloqueo = fn.search(/FROM terreno\.suscripciones s WHERE[^;]* FOR UPDATE;/);
    const cuenta = fn.indexOf('SELECT count(*) INTO n FROM terreno.asientos');
    expect(bloqueo).toBeGreaterThan(-1);
    expect(cuenta).toBeGreaterThan(bloqueo);
  });

  it('solo un Estudio vigente puede tener asientos', () => {
    const sql = funcionVigente('terreno.limite_asientos');
    // Sin esto, cualquiera con una fila en suscripciones podria invitar cuatro.
    expect(sql).toContain("<> 'estudio' THEN");
    expect(sql).toContain('asientos_sin_plan');
    // Y la vigencia se mide con el mismo criterio que planEfectivo().
    expect(sql).toContain("s.estado = 'prueba'");
    expect(sql).toContain('s.vigente_hasta > now()');
  });

  it('un mail ocupa un solo asiento en toda la app', () => {
    // Si dos titulares invitan a la misma persona, el plan sale del primero
    // que encuentre la consulta: eso no es una respuesta, es una moneda al
    // aire. Lo impide un unico parcial, no la app.
    expect(sentenciasDeAsientos()).toMatch(
      /CREATE UNIQUE INDEX[^;]*ON terreno\.asientos \(email\) WHERE revocado_el IS NULL/,
    );
  });

  it('el titular no se puede invitar a si mismo', () => {
    expect(funcionVigente('terreno.limite_asientos')).toContain('asiento_propio');
  });

  it('de un asiento escrito solo se cambia la nota y la revocacion', () => {
    // La RLS deja UPDATE al titular y no sabe decir "pero no el mail": sin el
    // trigger, se podia reescribir el mail de un asiento vigente y saltear el
    // tope, que solo corre en el INSERT.
    const fn = funcionVigente('terreno.asiento_inmutable');
    for (const columna of ['id', 'titular_id', 'email', 'invitado_el']) {
      expect(fn).toContain(`NEW.${columna} <> OLD.${columna}`);
    }
    expect(sentenciasDeAsientos()).toContain('BEFORE UPDATE ON terreno.asientos');
  });

  it('un asiento revocado no se reactiva', () => {
    // El tope se cuenta en el INSERT y nada mas. Si se pudiera desrevocar,
    // revocar cuatro, invitar cuatro y reactivar los primeros da ocho cuentas
    // con un solo Estudio. Paso en la 0069; lo cierra la 0071.
    const fn = funcionVigente('terreno.asiento_inmutable');
    // Con <> en vez de IS DISTINCT FROM la regla no agarra nada: comparar
    // contra NULL da NULL y el IF lo deja pasar.
    expect(fn).toMatch(
      /IF OLD\.revocado_el IS NOT NULL AND NEW\.revocado_el IS DISTINCT FROM OLD\.revocado_el THEN RAISE EXCEPTION 'asiento_revocado/,
    );
  });

  it('la tabla tiene RLS y nadie ve los asientos de otro', () => {
    const sql = sentenciasDeAsientos();
    expect(sql).toContain('ALTER TABLE terreno.asientos ENABLE ROW LEVEL SECURITY');
    // El titular ve los suyos; el invitado, el propio y por su mail.
    expect(sql).toContain('titular_id = auth.uid()');
    expect(sql).toContain("auth.jwt() ->> 'email'");
    // Y no hay DELETE: un asiento se revoca, no se borra.
    expect(sql).not.toContain('FOR DELETE');
  });

  it('las funciones nuevas nacen cerradas', () => {
    // El default de Postgres es EXECUTE para PUBLIC: una funcion nueva que no
    // se cierra en la misma migracion queda abierta.
    const sql = sentenciasDeAsientos();
    for (const fn of ['terreno.asiento_inmutable()', 'terreno.limite_asientos()']) {
      expect(sql).toContain(`REVOKE EXECUTE ON FUNCTION ${fn} FROM anon, authenticated, public`);
    }
    // La version con parametro contesta por cualquier usuario: no la puede
    // llamar una sesion. La sin parametro pregunta por auth.uid() y por nadie
    // mas, y esa si.
    expect(sql).toContain('REVOKE EXECUTE ON FUNCTION terreno.plan_por_asiento(uuid) FROM anon, authenticated, public');
    expect(sql).toContain('GRANT EXECUTE ON FUNCTION terreno.mi_plan_por_asiento() TO authenticated');
    expect(sql).toContain('SELECT terreno.plan_por_asiento(auth.uid())');
  });

  it('un asiento revocado deja de dar plan', () => {
    expect(sentenciasDeAsientos()).toMatch(/WHERE a\.revocado_el IS NULL/);
  });
});

describe('el mejor de dos planes', () => {
  it('un asiento nunca baja el plan que alguien paga', () => {
    // El caso real: alguien con Profesional propio recibe un asiento de un
    // Estudio. Y el inverso, que es el que importa de verdad: si el asiento
    // fuera de un plan menor, no le puede quitar lo suyo.
    expect(acequiaMejorPlan('profesional', 'estudio')).toBe('estudio');
    expect(acequiaMejorPlan('estudio', 'profesional')).toBe('estudio');
    expect(acequiaMejorPlan('profesional', 'personal')).toBe('profesional');
    expect(acequiaMejorPlan('semilla', 'estudio')).toBe('estudio');
  });

  it('null no es Semilla', () => {
    // "No hay plan por ese lado" no es "tiene el plan gratis": quien llama
    // decide el piso, no esta funcion.
    expect(acequiaMejorPlan(null, null)).toBeNull();
    expect(acequiaMejorPlan('personal', null)).toBe('personal');
    expect(acequiaMejorPlan(null, 'personal')).toBe('personal');
  });
});

describe('el mail de un asiento', () => {
  it('se normaliza como lo exige la base', () => {
    // La base tiene un CHECK que rechaza lo no normalizado en vez de
    // arreglarlo: si la app no normaliza, el INSERT falla.
    expect(normalizarMail('  Juan@Example.COM ')).toBe('juan@example.com');
    expect(normalizarMail('ana.perez+acequia@gmail.com')).toBe('ana.perez+acequia@gmail.com');
  });

  it('rechaza lo que gastaria un asiento en una direccion que no existe', () => {
    for (const malo of [
      '', 'sinarroba', 'dos@@arrobas.com', 'con espacio@x.com', '@sinusuario.com',
      'sindominio@', 'sinpunto@localhost', 'punto@.com', 'punto@x..com', 'x@y.com.',
      null, undefined, 42, {},
    ]) {
      expect(normalizarMail(malo), String(malo)).toBeNull();
    }
  });

  it('el tope de largo es el de la base', () => {
    expect(normalizarMail(`${'a'.repeat(250)}@x.com`)).toBeNull();
    expect(normalizarMail('a@b.co')).toBe('a@b.co');
  });
});

describe('lo que lee el titular cuando la base dice que no', () => {
  it('cada rechazo del trigger llega con su motivo', () => {
    // El trigger y el CHECK del mail comparten codigo (23514). Mirando solo el
    // codigo, con el tope lleno la pantalla decia que el mail no era valido.
    // Los identificadores salen del SQL vigente: si se agrega un rechazo y no se
    // le escribe su oracion, sale el texto crudo de la base y falla aca. No se
    // comparan las dos redacciones: la base dice «cinco» con letras y la
    // pantalla lo saca del catalogo de planes.
    const rechazos = [...funcionVigente('terreno.limite_asientos')
      .matchAll(/RAISE EXCEPTION '([a-z_]+: [^']+)'/g)].map(m => m[1]!);
    expect(rechazos.length).toBe(3);
    const claves = rechazos.map((message) => {
      const aviso = mensajeDeRechazo({ code: '23514', message });
      const visto = oracion(aviso);
      expect(visto, message).not.toMatch(/no parece válido/);
      // Sin el identificador, que es para el codigo y no para leerse, y sin
      // ninguna marca a medio llenar.
      expect(visto, message).not.toMatch(/^[a-z_]+:/i);
      expect(visto, message).not.toMatch(/[{}]/);
      expect(Object.values(PLANTILLAS_ASIENTO), message).toContain(aviso.clave);
      return aviso.clave;
    });
    expect(new Set(claves).size).toBe(rechazos.length);
  });

  it('las cuentas que nombra son las del catalogo', () => {
    const visto = oracion(mensajeDeRechazo({
      code: '23514', message: 'asiento_propio: tu cuenta ya es una de las cinco',
    }));
    expect(visto).toContain(String(ACEQUIA_PLANS.estudio.seats));
    expect(visto).toContain(String(ASIENTOS_POR_ESTUDIO));
  });

  it('un rechazo que el codigo no conoce sale como lo escribio la base', () => {
    expect(oracion(mensajeDeRechazo({ code: '23514', message: 'cosa_nueva: algo que no existe todavia' })))
      .toBe('Algo que no existe todavia');
  });

  it('el CHECK del mail sigue diciendo lo suyo', () => {
    const visto = oracion(mensajeDeRechazo({
      code: '23514',
      message: 'new row for relation "asientos" violates check constraint "asientos_email_check"',
    }));
    expect(visto).toMatch(/no parece válido/);
  });

  it('un mail repetido no cuenta de quien es', () => {
    const visto = oracion(mensajeDeRechazo({ code: '23505', message: 'duplicate key value' }));
    expect(visto).toMatch(/ya tiene un asiento/);
    expect(visto).not.toMatch(/otro estudio/i);
  });
});

describe('la nota de un asiento', () => {
  it('vacia es null y no cadena vacia', () => {
    // Una cadena vacia se veria en la pantalla como un renglon en blanco con
    // un separador colgando.
    expect(normalizarNota('')).toBeNull();
    expect(normalizarNota('   ')).toBeNull();
    expect(normalizarNota(null)).toBeNull();
  });

  it('se recorta al tope de la base', () => {
    expect(normalizarNota('x'.repeat(200))?.length).toBe(120);
    expect(normalizarNota('  Ana   Perez  ')).toBe('Ana Perez');
  });
});

describe('cuantos asientos quedan', () => {
  it('nunca es negativo', () => {
    expect(asientosLibres(0)).toBe(ASIENTOS_POR_ESTUDIO);
    expect(asientosLibres(ASIENTOS_POR_ESTUDIO)).toBe(0);
    // Si alguien quedo con mas asientos que el tope —porque el tope bajo—, la
    // pantalla no puede ofrecerle invitar a "menos dos" personas.
    expect(asientosLibres(ASIENTOS_POR_ESTUDIO + 2)).toBe(0);
  });
});

describe('quien administra los asientos', () => {
  const plan = readFileSync(join(raiz, 'apps/terreno/lib/auth/plan.ts'), 'utf8');
  const api = readFileSync(join(raiz, 'apps/terreno/app/api/asientos/route.ts'), 'utf8');

  it('la puerta mira el plan propio y no el efectivo', () => {
    // Es la falla que convierte cinco asientos en veinticinco: una cuenta que
    // entro POR un asiento tambien tiene Estudio, y con el plan efectivo
    // podria invitar a su vez.
    expect(plan).toMatch(/esTitularDeEstudio[\s\S]{0,200}getPlanPropio\(userId\)\)\s*===\s*'estudio'/);
    expect(api).toContain('esTitularDeEstudio');
  });

  it('el plan propio no consulta asientos', () => {
    // `getPlanPropio` es la base de la comparacion: si mirara el asiento se
    // llamaria a si mismo.
    const cuerpo = plan.slice(plan.indexOf('export const getPlanPropio'));
    const hasta = cuerpo.indexOf('\n});');
    expect(cuerpo.slice(0, hasta)).not.toMatch(/Asiento/);
  });

  it('el informe publico resuelve el asiento por id y no por sesion', () => {
    // En `/informe/[token]` no hay sesion del dueño: la RPC sin parametro
    // devolveria el asiento del lector, o nada.
    expect(plan).toContain('planPorAsientoServiceRole(userId)');
  });
});

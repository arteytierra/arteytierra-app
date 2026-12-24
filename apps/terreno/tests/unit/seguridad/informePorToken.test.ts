import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

/*
 * El informe publicado es la única pantalla de acequia que mira hacia afuera,
 * y la que la abre no tiene cuenta: su token es la credencial, no un adorno
 * de la URL.
 *
 * Esto se escribió el 23/12/2026, cuando se descubrió que la pantalla le
 * contestaba 404 a toda persona sin sesión. Leía la tabla con la clave
 * anónima confiando en la política RLS «Informe público legible» de la
 * migración 0037 —que dice `informe_publico = true` y no nombra el token—,
 * pero RLS filtra filas *después* del permiso de tabla, y la 0036 le dio a
 * `anon` el USAGE del esquema y nunca el SELECT. El pedido moría en un 42501
 * y la página caía en `notFound()`. Andaba sólo para quien ya tenía sesión
 * abierta, que es justamente quien la probaba.
 *
 * Las dos mitades del arreglo se vigilan acá, porque son de dos mundos
 * distintos y ninguna red las ataba: la función del lado de la base y la
 * página del lado del código.
 */

const raiz = join(fileURLToPath(new URL('.', import.meta.url)), '..', '..', '..', '..', '..');

/**
 * La migración se busca por contenido y no por número, igual que en el test
 * del catálogo de planes: las migraciones de este repo ya se renumeraron una
 * vez y un test no tiene por qué romperse por eso.
 */
function sqlDeLaFuncion(): string {
  const dir = join(raiz, 'supabase/migrations');
  const archivo = readdirSync(dir)
    .filter((n) => n.endsWith('.sql'))
    .sort()
    .reverse()
    .find((n) =>
      readFileSync(join(dir, n), 'utf8').includes('FUNCTION terreno.informe_por_token'),
    );
  expect(archivo, 'ninguna migración define terreno.informe_por_token').toBeTruthy();
  return readFileSync(join(dir, archivo as string), 'utf8');
}

describe('el informe publicado se lee por su token', () => {
  it('la función pide el token y no devuelve una fila sin él', () => {
    const sql = sqlDeLaFuncion();
    // El token entra como parámetro y filtra: sin esta condición la función
    // sería la política abierta otra vez, pero peor, porque además bypassa
    // RLS.
    expect(sql).toMatch(/p\.informe_token\s*=\s*p_token/);
    // Y no alcanza con el token: un proyecto que el dueño dejó de compartir
    // no se sirve aunque alguien se haya guardado el enlace.
    expect(sql).toMatch(/p\.informe_publico\s*=\s*true/);
  });

  it('la función corre con los permisos del dueño y con el search_path fijado', () => {
    const sql = sqlDeLaFuncion();
    // SECURITY DEFINER es lo que la hace funcionar para alguien sin cuenta:
    // `anon` no tiene SELECT sobre la tabla y no se le va a dar.
    expect(sql).toContain('SECURITY DEFINER');
    // Una SECURITY DEFINER sin search_path fijado es escalable con una tabla
    // puesta a propósito en un esquema que el llamador controle.
    expect(sql).toMatch(/SET search_path\s*=\s*''/);
  });

  it('la función nace cerrada y se abre sólo a los dos roles que la usan', () => {
    const sql = sqlDeLaFuncion();
    // El default de Postgres es EXECUTE para PUBLIC: toda función nace abierta.
    expect(sql).toMatch(/REVOKE ALL ON FUNCTION terreno\.informe_por_token\(uuid\) FROM PUBLIC/);
    // Sin el grant a `anon` la pantalla vuelve a contestarle 404 a la gente
    // para la que existe, que es el error que este archivo documenta.
    expect(sql).toMatch(/GRANT EXECUTE ON FUNCTION terreno\.informe_por_token\(uuid\) TO anon/);
    expect(sql).toMatch(
      /GRANT EXECUTE ON FUNCTION terreno\.informe_por_token\(uuid\) TO authenticated/,
    );
  });

  it('la política abierta de la 0037 no vuelve', () => {
    // `USING (informe_publico = true)` sin nombrar el token era letra muerta
    // para un visitante sin cuenta, pero real para cualquier cuenta
    // registrada: con el `GRANT ALL ... TO authenticated` de la 0036, una
    // persona con sesión podía listar los informes publicados de las demás
    // sin conocer ningún token. Se quitó el 24/12/2026, después de verificar
    // en producción que la pantalla se ve sin sesión por el camino nuevo.
    //
    // La búsqueda va por la última migración que la nombra, porque la 0037
    // la crea y una posterior la tira: el que manda es el final de la fila.
    const dir = join(raiz, 'supabase/migrations');
    const nombra = readdirSync(dir)
      .filter((n) => n.endsWith('.sql'))
      .sort()
      .filter((n) => readFileSync(join(dir, n), 'utf8').includes('Informe público legible'));
    expect(nombra.length, 'ninguna migración nombra la política').toBeGreaterThan(0);

    const ultima = readFileSync(join(dir, nombra[nombra.length - 1] as string), 'utf8');
    expect(ultima).toMatch(/DROP POLICY IF EXISTS "Informe público legible"/);
    expect(ultima).not.toMatch(/CREATE POLICY\s*\n?\s*"Informe público legible"/);
  });

  it('la página no vuelve a leer la tabla con la clave anónima', () => {
    const pagina = readFileSync(
      join(raiz, 'apps/terreno/app/informe/[token]/page.tsx'),
      'utf8',
    );
    expect(pagina).toContain("rpc('informe_por_token'");
    // `.from('proyectos')` es la forma exacta que fallaba: el 42501 no tira
    // excepción, deja la respuesta vacía y el 404 se ve igual que un token
    // inventado. Por eso el bug sobrevivió meses.
    expect(pagina).not.toContain(".from('proyectos')");
  });
});

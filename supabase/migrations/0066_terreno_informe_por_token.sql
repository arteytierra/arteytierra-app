-- El informe publicado se lee por su token, y no listando la tabla.
--
-- La política «Informe público legible» que creó 0037 dice, entera:
--
--   FOR SELECT USING (informe_publico = true)
--
-- No nombra el token. El token protege la dirección del enlace, pero no la
-- fila: el esquema `terreno` está expuesto en PostgREST —lo usa el navegador
-- en `lib/bitacoraCliente.ts`— y la anon key es pública, va en el bundle del
-- sitio. Con esa clave y sin conocer ningún enlace, un GET a
-- `/rest/v1/proyectos?select=*` con `Accept-Profile: terreno` devuelve todas
-- las filas marcadas como públicas: el nombre, los mojones —la geometría del
-- campo— y los metadatos, que son el informe entero, de los proyectos de
-- todos los usuarios.
--
-- Es el mismo error que el portón cometió cinco veces el 21/12/2026: eximir
-- la puerta y no mirar lo que cuelga de ella. Ahí la regla fue nombrar lo
-- exento uno por uno; acá es la misma, la fila se pide por su token.
--
-- Esta migración sólo AGREGA la función. La política abierta queda en pie a
-- propósito: si se fuera en el mismo movimiento, cualquier demora entre
-- aplicar el SQL y desplegar el código dejaría el informe del cliente sin
-- servir, y es la única pantalla del producto que mira hacia afuera. Se quita
-- en una migración posterior, cuando el informe ya se vea por esta función.
--
-- El parámetro es `uuid` y no `text` a propósito: un token que no es un UUID
-- lo rechaza PostgREST antes de llegar a la base, y la página, que ya trata
-- la respuesta vacía como un 404, no se entera. Una validación propia acá
-- sería una segunda copia del criterio.

CREATE OR REPLACE FUNCTION terreno.informe_por_token(p_token uuid)
RETURNS TABLE (
  nombre          text,
  updated_at      timestamptz,
  mojones         jsonb,
  metadatos       jsonb,
  informe_publico boolean,
  user_id         uuid
)
LANGUAGE sql
SECURITY DEFINER
STABLE
SET search_path = ''
AS $$
  SELECT p.nombre,
         p.updated_at,
         p.mojones,
         p.metadatos,
         p.informe_publico,
         p.user_id
    FROM terreno.proyectos p
   WHERE p.informe_token = p_token
     AND p.informe_publico = true
   LIMIT 1;
$$;

COMMENT ON FUNCTION terreno.informe_por_token(uuid) IS
  'Devuelve el informe publicado cuyo token coincide. El token es la '
  'credencial: sin él no hay fila. Reemplaza a la política abierta de 0037.';

-- El default de Postgres es EXECUTE para PUBLIC, así que toda función nace
-- abierta y hay que cerrarla en la misma migración que la crea.
REVOKE ALL ON FUNCTION terreno.informe_por_token(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION terreno.informe_por_token(uuid) TO anon;
GRANT EXECUTE ON FUNCTION terreno.informe_por_token(uuid) TO authenticated;

-- La fila de `supabase_migrations.schema_migrations` no se escribe acá: esta
-- migración se aplicó con `supabase db push`, que la inserta él con el número
-- del archivo, y un INSERT propio le chocaría la clave y revertiría todo. Si
-- alguna vez se reaplica a mano por el conector MCP, hay que insertarla,
-- porque el conector estampa un timestamp en lugar del número y entonces la
-- base no reconoce este archivo como aplicado.

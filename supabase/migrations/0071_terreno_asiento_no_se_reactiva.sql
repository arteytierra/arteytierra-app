-- ============================================================
-- Un asiento revocado no vuelve.
--
-- La 0069 dejaba que un asiento se revocara y se desrevocara, y eso saltea el
-- tope. `terreno.limite_asientos()` cuenta los vigentes en el INSERT y sólo
-- ahí, así que un titular podía revocar los cuatro, invitar a otros cuatro y
-- después poner en NULL la fecha de los primeros: ocho cuentas con un solo
-- Estudio. La app no tiene ese botón —`revocarAsiento` sólo escribe la
-- fecha—, pero la RLS le deja el UPDATE al titular y con la API alcanza.
--
-- El arreglo es no permitirlo, y no contar también en el UPDATE. Volver a
-- invitar a la misma persona ya funciona: el único del mail es parcial, sobre
-- los vigentes, y crea una fila nueva que sí pasa por el tope. Queda además
-- mejor escrito lo que pasó: dos períodos son dos filas, cada una con su
-- alta y su baja, y no una fila que se olvidó de que estuvo revocada.
--
-- Por lo mismo tampoco se corrige la fecha de una revocación ya escrita: dice
-- hasta cuándo una cuenta tuvo el plan, y es lo que se mira si alguien
-- reclama. La nota se sigue pudiendo cambiar, vigente o no.
--
-- La función se reescribe entera porque CREATE OR REPLACE no suma: las reglas
-- de la 0069 están repetidas abajo, y un test exige que sigan todas. El
-- trigger que la llama es el mismo y no hace falta volver a crearlo.
-- ============================================================

CREATE OR REPLACE FUNCTION terreno.asiento_inmutable()
RETURNS trigger LANGUAGE plpgsql
SET search_path TO 'pg_catalog', 'public' AS $$
BEGIN
  IF NEW.id <> OLD.id
     OR NEW.titular_id <> OLD.titular_id
     OR NEW.email <> OLD.email
     OR NEW.invitado_el <> OLD.invitado_el THEN
    RAISE EXCEPTION 'asiento_inmutable: de un asiento sólo se cambian la nota y la revocación.'
      USING ERRCODE = 'check_violation';
  END IF;

  -- IS DISTINCT FROM y no <>: el caso que importa es pasar a NULL, y contra
  -- NULL el <> no da verdadero, da NULL, y el IF lo dejaría pasar.
  IF OLD.revocado_el IS NOT NULL
     AND NEW.revocado_el IS DISTINCT FROM OLD.revocado_el THEN
    RAISE EXCEPTION 'asiento_revocado: un asiento revocado no se reactiva. Volvé a invitar a esa persona.'
      USING ERRCODE = 'check_violation';
  END IF;

  RETURN NEW;
END;
$$;

REVOKE EXECUTE ON FUNCTION terreno.asiento_inmutable() FROM anon, authenticated, public;

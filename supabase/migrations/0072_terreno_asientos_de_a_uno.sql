-- ============================================================
-- Las invitaciones de un mismo titular se procesan de a una.
--
-- `terreno.limite_asientos()` contaba los asientos vigentes sin bloquear
-- nada. Con tres ocupados y dos invitaciones al mismo tiempo, las dos cuentan
-- tres —ninguna ve la fila de la otra, que todavía no está confirmada— y
-- entran las dos: cinco invitados donde el plan incluye cuatro.
--
-- El arreglo es un FOR UPDATE sobre la suscripción del titular, que la función
-- ya leía. Es una sola fila (`user_id` es la clave primaria) y existe siempre
-- que haya algo que contar: sin ella no hay plan Estudio y se rechaza antes.
-- La segunda invitación espera a que la primera confirme y recién ahí cuenta,
-- y como cada consulta de una función VOLATILE en READ COMMITTED toma su
-- propia foto, ya ve cuatro.
--
-- **El orden importa.** El bloqueo tiene que estar antes del count: al revés,
-- las dos contarían tres y después harían fila para nada. Hay un test que lo
-- mira.
--
-- De paso cierra otra carrera: si la suscripción cambia mientras la invitación
-- espera, Postgres vuelve a evaluar el WHERE sobre la fila nueva, y un Estudio
-- que se acaba de vencer ya no invita.
--
-- Titulares distintos no se esperan entre sí: cada uno bloquea la suya. Y
-- leer la suscripción —que es lo que hace el resto de la app en cada pantalla—
-- no espera a nadie.
--
-- La función se reescribe entera porque CREATE OR REPLACE no suma. Lo único
-- que cambia respecto de la 0069 es el FOR UPDATE; los tests leen esta
-- definición y exigen que las demás reglas sigan.
-- ============================================================

CREATE OR REPLACE FUNCTION terreno.limite_asientos()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER
SET search_path TO 'pg_catalog', 'public' AS $$
DECLARE
  plan_titular text;
  n            integer;
  mail_titular text;
BEGIN
  -- Mismo criterio de vigencia que planEfectivo() en lib/auth/plan.ts.
  -- FOR UPDATE: hace esperar a otra invitación del mismo titular.
  SELECT s.plan INTO plan_titular
  FROM terreno.suscripciones s
  WHERE s.user_id = NEW.titular_id
    AND (
      (s.estado = 'prueba' AND s.trial_end IS NOT NULL AND s.trial_end > now())
      OR
      (s.estado = 'activa' AND (s.vigente_hasta IS NULL OR s.vigente_hasta > now()))
    )
  FOR UPDATE;

  IF coalesce(plan_titular, 'semilla') <> 'estudio' THEN
    RAISE EXCEPTION 'asientos_sin_plan: los asientos los incluye el plan Estudio.'
      USING ERRCODE = 'check_violation';
  END IF;

  -- El titular es uno de los cinco y ya tiene su cuenta: invitarse a sí mismo
  -- gastaría un asiento sin dar nada.
  SELECT lower(btrim(u.email)) INTO mail_titular FROM auth.users u WHERE u.id = NEW.titular_id;
  IF mail_titular IS NOT NULL AND NEW.email = mail_titular THEN
    RAISE EXCEPTION 'asiento_propio: tu cuenta ya es una de las cinco; los asientos son para las otras cuatro.'
      USING ERRCODE = 'check_violation';
  END IF;

  -- Cuatro, que es `seats - 1` del catálogo: el titular ocupa el quinto.
  SELECT count(*) INTO n
  FROM terreno.asientos a
  WHERE a.titular_id = NEW.titular_id AND a.revocado_el IS NULL;

  IF n >= 4 THEN
    RAISE EXCEPTION 'limite_asientos: Estudio incluye 5 cuentas (la tuya y 4 asientos). Revocá uno para invitar a otra persona.'
      USING ERRCODE = 'check_violation';
  END IF;

  RETURN NEW;
END;
$$;

REVOKE EXECUTE ON FUNCTION terreno.limite_asientos() FROM anon, authenticated, public;

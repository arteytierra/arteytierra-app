-- ============================================================
-- El tope de proyectos cuenta las altas de una misma cuenta de a una.
--
-- La función contaba sin bloquear: dos altas al mismo tiempo veían la misma
-- cantidad y entraban las dos, aunque quedara un solo lugar. Es el mismo bloqueo
-- por cuenta que usa la 0077 para la bitácora, con otra clave para que una
-- anotación y un proyecto no se esperen entre sí.
--
-- Es la 0070 con esa línea de más. Lo demás queda igual, incluido el `ELSE 1`.
-- ============================================================

CREATE OR REPLACE FUNCTION terreno.limite_proyectos()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER
SET search_path TO 'pg_catalog', 'public' AS $$
DECLARE
  plan_usuario text;
  plan_asiento text;
  interna      boolean;
  lim          integer;
  lim_asiento  integer;
  n            integer;
BEGIN
  -- Espejo de planEfectivo() en apps/terreno/lib/auth/plan.ts. Una suscripción
  -- en prueba vale mientras trial_end esté en el futuro; una activa, mientras
  -- vigente_hasta lo esté o sea NULL. Cualquier otro estado no da plan.
  SELECT s.plan, (s.fundador AND s.provider = 'manual')
    INTO plan_usuario, interna
  FROM terreno.suscripciones s
  WHERE s.user_id = NEW.user_id
    AND (
      (s.estado = 'prueba' AND s.trial_end IS NOT NULL AND s.trial_end > now())
      OR
      (s.estado = 'activa' AND (s.vigente_hasta IS NULL OR s.vigente_hasta > now()))
    );

  -- Cuenta interna: sin tope. Espejo de esCuentaInterna() en lib/auth/plan.ts.
  IF COALESCE(interna, false) THEN
    RETURN NEW;
  END IF;

  IF plan_usuario IS NULL THEN plan_usuario := 'semilla'; END IF;

  lim := CASE plan_usuario
           WHEN 'semilla'     THEN 1
           WHEN 'personal'    THEN 2
           WHEN 'profesional' THEN 10
           WHEN 'estudio'     THEN 10
           ELSE 1
         END;

  -- Un asiento nunca baja un plan: si la persona ya paga el suyo, vale el
  -- tope más alto de los dos. Espejo de `acequiaMejorPlan` en el catálogo.
  plan_asiento := terreno.plan_por_asiento(NEW.user_id);
  IF plan_asiento IS NOT NULL THEN
    lim_asiento := CASE plan_asiento
                     WHEN 'semilla'     THEN 1
                     WHEN 'personal'    THEN 2
                     WHEN 'profesional' THEN 10
                     WHEN 'estudio'     THEN 10
                     ELSE 1
                   END;
    IF lim_asiento > lim THEN
      lim          := lim_asiento;
      plan_usuario := plan_asiento;
    END IF;
  END IF;

  -- El bloqueo dura hasta que termina la transacción: la segunda alta cuenta
  -- recién cuando la primera ya se guardó o se deshizo.
  PERFORM pg_advisory_xact_lock(hashtextextended('terreno.proyectos:' || NEW.user_id::text, 0));

  SELECT count(*) INTO n FROM terreno.proyectos WHERE user_id = NEW.user_id;
  IF n >= lim THEN
    RAISE EXCEPTION 'limite_plan: tu plan (%) incluye % proyecto(s) activo(s). Eliminá alguno o pasá a un plan superior.', plan_usuario, lim
      USING ERRCODE = 'check_violation';
  END IF;

  RETURN NEW;
END;
$$;

-- La corre el trigger, nunca una petición HTTP (ver 0056).
REVOKE EXECUTE ON FUNCTION terreno.limite_proyectos() FROM anon, authenticated, public;

DO $ensayo$
DECLARE r text := ''; v_p uuid; v_u uuid; v_c uuid; v_t uuid := gen_random_uuid(); b boolean; i int; n int; rol text; f text;
BEGIN
  FOR i IN 1..2 LOOP
    EXECUTE $mig$-- ============================================================
-- La aprobación de etapas desde el enlace es del plan Profesional.
--
-- La pantalla deja de mostrar el botón cuando el plan del dueño no la incluye,
-- pero `terreno.aprobar_etapa()` está abierta a `anon` y se puede llamar sin la
-- pantalla: el candado que vale es éste.
--
-- El plan que manda es el del DUEÑO del proyecto, no el de quien abre el
-- enlace, que no tiene cuenta. Las aprobaciones que ya están no se tocan y se
-- siguen leyendo: si el dueño baja de plan, su cliente no pierde la constancia.
--
-- El plan mínimo está también en `ACEQUIA_FEATURES['informe.aprobacion']`, en
-- `packages/config/src/acequia.ts`, y hay un test que compara los dos.
-- ============================================================

-- El plan vigente de una cuenta, contando el asiento que le hayan dado. Espejo
-- de getPlanServiceRole() en apps/terreno/lib/auth/plan.ts. Un plan que nadie
-- contempló vale Semilla, que es el valor más restrictivo.
CREATE OR REPLACE FUNCTION terreno.plan_vigente(p_user_id uuid)
RETURNS text LANGUAGE sql STABLE SECURITY DEFINER
SET search_path = '' AS $$
  SELECT coalesce((
    SELECT x.plan
      FROM (
        SELECT s.plan
          FROM terreno.suscripciones s
         WHERE s.user_id = p_user_id
           AND (
             (s.estado = 'prueba' AND s.trial_end IS NOT NULL AND s.trial_end > now())
             OR
             (s.estado = 'activa' AND (s.vigente_hasta IS NULL OR s.vigente_hasta > now()))
           )
        UNION ALL
        SELECT terreno.plan_por_asiento(p_user_id)
      ) x
     WHERE x.plan IN ('personal', 'profesional', 'estudio')
     ORDER BY array_position(ARRAY['estudio', 'profesional', 'personal'], x.plan::text)
     LIMIT 1
  ), 'semilla');
$$;

-- Dice el plan de cualquier cuenta, así que no la llama nadie desde afuera.
REVOKE ALL ON FUNCTION terreno.plan_vigente(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION terreno.plan_vigente(uuid) TO service_role;

-- La de la 0068 con una condición más. Se reescribe entera porque CREATE OR
-- REPLACE no suma; los permisos que tenía se conservan.
CREATE OR REPLACE FUNCTION terreno.aprobar_etapa(
  p_token  uuid,
  p_obra   text,
  p_nombre text
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_proyecto uuid;
  v_dueno    uuid;
BEGIN
  IF p_obra IS NULL OR p_obra NOT IN (
    'replanteo', 'represa', 'swales', 'keyline', 'caminos', 'cobertura',
    'red_agua', 'riego', 'cortinas', 'estructuras', 'cierre', 'potreros'
  ) THEN
    RETURN false;
  END IF;

  IF p_nombre IS NULL OR length(btrim(p_nombre)) < 2
     OR length(btrim(p_nombre)) > 80 THEN
    RETURN false;
  END IF;

  SELECT p.id, p.user_id INTO v_proyecto, v_dueno
    FROM terreno.proyectos p
   WHERE p.informe_token = p_token
     AND p.informe_publico = true
   LIMIT 1;

  IF v_proyecto IS NULL THEN
    RETURN false;
  END IF;

  IF terreno.plan_vigente(v_dueno) NOT IN ('profesional', 'estudio') THEN
    RETURN false;
  END IF;

  INSERT INTO terreno.aprobaciones_etapa
    (proyecto_id, obra_id, nombre_quien_aprueba)
  VALUES
    (v_proyecto, p_obra, btrim(p_nombre))
  ON CONFLICT (proyecto_id, obra_id) DO NOTHING;

  RETURN true;
END;
$$;

REVOKE ALL ON FUNCTION terreno.aprobar_etapa(uuid, text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION terreno.aprobar_etapa(uuid, text, text) TO anon;
GRANT EXECUTE ON FUNCTION terreno.aprobar_etapa(uuid, text, text) TO authenticated;
$mig$;
    EXECUTE $mig$-- ============================================================
-- Cuántas preguntas le hizo cada cuenta al asistente en el mes.
--
-- Cada respuesta se paga, y el freno que había —veinte por minuto, en la
-- memoria del proceso— no acota un mes. Cuentan juntas las preguntas al
-- asistente del agua y las de la guía: salen de la misma cuenta.
--
-- El tope NO está acá: lo manda el servidor en cada pedido, leído de
-- `ACEQUIA_PREGUNTAS_MES` en `packages/config/src/acequia.ts`. Así cambiar un
-- número no pide una migración.
--
-- Se guarda un número por cuenta y por mes, y ninguna pregunta.
-- ============================================================

CREATE TABLE IF NOT EXISTS terreno.asistente_uso (
  user_id   uuid    NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  -- El primer día del mes, en UTC.
  mes       date    NOT NULL,
  preguntas integer NOT NULL DEFAULT 0 CHECK (preguntas >= 0),
  PRIMARY KEY (user_id, mes)
);

-- Con RLS y sin políticas, la lee y la escribe sólo la service-role.
ALTER TABLE terreno.asistente_uso ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON terreno.asistente_uso FROM PUBLIC, anon, authenticated;
GRANT ALL ON terreno.asistente_uso TO service_role;

-- Cuenta una pregunta si entra en el tope, y dice si entró. Es una sola
-- sentencia a propósito: leer y después sumar dejaría pasar de más a dos
-- pedidos simultáneos.
CREATE OR REPLACE FUNCTION terreno.contar_pregunta(p_user_id uuid, p_tope integer)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER
SET search_path = '' AS $$
BEGIN
  IF p_user_id IS NULL OR p_tope IS NULL OR p_tope < 1 THEN
    RETURN false;
  END IF;

  INSERT INTO terreno.asistente_uso AS u (user_id, mes, preguntas)
  VALUES (p_user_id, date_trunc('month', now() AT TIME ZONE 'UTC')::date, 1)
  ON CONFLICT (user_id, mes) DO UPDATE
    SET preguntas = u.preguntas + 1
    WHERE u.preguntas < p_tope;

  RETURN FOUND;
END;
$$;

-- Devuelve una pregunta que se contó y no se pudo contestar.
CREATE OR REPLACE FUNCTION terreno.devolver_pregunta(p_user_id uuid)
RETURNS void LANGUAGE sql SECURITY DEFINER
SET search_path = '' AS $$
  UPDATE terreno.asistente_uso
     SET preguntas = preguntas - 1
   WHERE user_id = p_user_id
     AND mes = date_trunc('month', now() AT TIME ZONE 'UTC')::date
     AND preguntas > 0;
$$;

-- Reciben el usuario y el tope de quien llama, así que sólo el servidor: una
-- sesión que pudiera llamarlas se pondría el tope que quisiera.
REVOKE ALL ON FUNCTION terreno.contar_pregunta(uuid, integer) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION terreno.devolver_pregunta(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION terreno.contar_pregunta(uuid, integer) TO service_role;
GRANT EXECUTE ON FUNCTION terreno.devolver_pregunta(uuid) TO service_role;
$mig$;
  END LOOP;
  r := r || 'dos veces ok';
  SELECT p.id, p.user_id INTO v_p, v_u FROM terreno.proyectos p JOIN terreno.suscripciones s ON s.user_id=p.user_id AND s.estado='activa' AND s.plan='estudio' LIMIT 1;
  SELECT user_id INTO v_c FROM terreno.suscripciones WHERE estado='cancelada' LIMIT 1;
  r := r || format('; plan activa=%s cancelada=%s nadie=%s', terreno.plan_vigente(v_u), terreno.plan_vigente(v_c), terreno.plan_vigente(gen_random_uuid()));
  UPDATE terreno.proyectos SET informe_publico=true, informe_token=v_t WHERE id=v_p;
  SET LOCAL ROLE anon;
  b := terreno.aprobar_etapa(v_t,'represa','Ensayo'); r := r || format('; anon estudio=%s', b);
  SELECT count(*) INTO n FROM terreno.aprobaciones_por_token(v_t); r := r || format(' filas=%s', n);
  RESET ROLE;
  EXECUTE $x$CREATE OR REPLACE FUNCTION terreno.plan_vigente(p_user_id uuid) RETURNS text LANGUAGE sql STABLE SECURITY DEFINER SET search_path='' AS $q$ SELECT 'personal'::text $q$$x$;
  SET LOCAL ROLE anon;
  b := terreno.aprobar_etapa(v_t,'caminos','Ensayo'); r := r || format('; anon personal=%s', b);
  SELECT count(*) INTO n FROM terreno.aprobaciones_por_token(v_t); r := r || format(' siguen=%s', n);
  RESET ROLE;
  FOREACH rol IN ARRAY ARRAY['anon','authenticated'] LOOP
    FOREACH f IN ARRAY ARRAY['SELECT terreno.plan_vigente(gen_random_uuid())','SELECT terreno.contar_pregunta(gen_random_uuid(),9)','SELECT terreno.devolver_pregunta(gen_random_uuid())','SELECT 1 FROM terreno.asistente_uso'] LOOP
      BEGIN
        EXECUTE format('SET LOCAL ROLE %I', rol); EXECUTE f; r := r || format('; ABIERTA %s %s', rol, f);
      EXCEPTION WHEN insufficient_privilege THEN r := r || '; cerrada';
      END;
      RESET ROLE;
    END LOOP;
  END LOOP;
  SET LOCAL ROLE service_role;
  r := r || '; tope 2:';
  FOR i IN 1..3 LOOP r := r || ' ' || terreno.contar_pregunta(v_u,2); END LOOP;
  PERFORM terreno.devolver_pregunta(v_u);
  r := r || format(' devuelta: %s, tope 0: %s', terreno.contar_pregunta(v_u,2), terreno.contar_pregunta(v_u,0));
  SELECT preguntas INTO n FROM terreno.asistente_uso WHERE user_id=v_u; r := r || format(' cuenta=%s', n);
  RESET ROLE;
  RAISE EXCEPTION 'ENSAYO: %', r;
END $ensayo$;

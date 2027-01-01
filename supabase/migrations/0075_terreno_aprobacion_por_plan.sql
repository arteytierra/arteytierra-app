-- ============================================================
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

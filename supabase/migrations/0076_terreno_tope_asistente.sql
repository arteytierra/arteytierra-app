-- ============================================================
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

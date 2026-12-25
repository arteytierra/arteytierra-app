-- ============================================================
-- Los cinco asientos del plan Estudio.
--
-- La vidriera cobra Estudio desde que existe, y hasta hoy sus asientos se
-- daban de alta a mano: Jonatan creaba la cuenta y le escribía la fila de
-- `terreno.suscripciones` con service_role. Por eso `selfCheckout` del plan
-- está en falso en `packages/config/src/acequia.ts` y el checkout rechaza
-- cualquier plan que no sea Personal o Profesional.
--
-- ## Qué es un asiento, y qué no
--
-- Estudio son **cinco cuentas independientes, cada una con su propio tope de
-- diez proyectos**, no cinco personas editando el mismo proyecto. Eso estaba
-- decidido en el catálogo desde que el plan existe (`seats: 5`, con el
-- comentario que lo dice) y esta migración no lo cambia: lo implementa.
--
-- La consecuencia es que un asiento no da acceso a ningún proyecto ajeno. No
-- hay nada que compartir y por eso no hay roles, ni permisos por proyecto, ni
-- "quién puede editar qué". Un asiento es una sola cosa: **esta cuenta tiene
-- el plan del titular mientras el titular lo pague**.
--
-- El titular es uno de los cinco, así que invita cuatro. Ese número no se
-- escribe acá a ojo: es `seats - 1` del catálogo, y
-- `tests/unit/planes/catalogo.test.ts` compara este archivo contra el
-- TypeScript, como ya hace con los topes de proyectos.
--
-- ## Por qué el asiento se resuelve por mail
--
-- Porque el titular invita a alguien que todavía puede no tener cuenta, y
-- esperar a que exista para anotarlo obligaría a una pantalla de aceptación y
-- a un token por invitación. El mail alcanza: cuando esa persona se registra
-- con ese mail, el asiento ya está activo sin que nadie haga nada.
--
-- Lo que esto NO permite es preguntarle a la base si un mail tiene cuenta: la
-- pantalla del titular muestra el mail que él mismo escribió y la fecha, y
-- nada más. Un booleano "ya se registró" convertiría los cuatro asientos en un
-- detector de usuarios de acequia, que es exactamente lo que no queremos
-- entregar a cambio de una comodidad.
--
-- ## Un asiento nunca baja un plan
--
-- Si la persona invitada ya paga Personal o Profesional por su cuenta, el
-- asiento no se la cambia: el plan efectivo es el mejor de los dos. La
-- comparación vive en `acequiaMejorPlan` (TypeScript) y en el CASE de
-- `terreno.limite_proyectos()` de abajo, que toma el tope más alto.
--
-- ## Y lo que falta del lado de afuera
--
-- Con el portón armado (21/12/2026) una cuenta nueva no puede tener sesión si
-- su mail no está en `PORTON_CUENTAS`. O sea: invitar a alguien hoy anota el
-- asiento pero no le abre la puerta. La pantalla del titular lo dice. Es la
-- misma alta a mano de antes, con la diferencia de que ahora queda escrita en
-- la base y no en la memoria de Jonatan.
-- ============================================================

CREATE TABLE IF NOT EXISTS terreno.asientos (
  id          uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  titular_id  uuid        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  -- Normalizado en la base y no sólo en la app: la unicidad de abajo compara
  -- texto, y "Juan@Example.com " ocuparía un segundo asiento para la misma
  -- persona. El CHECK rechaza lo que no venga normalizado en vez de arreglarlo
  -- en silencio, para que el error salga en la API y no acá.
  email       text        NOT NULL CHECK (
                            email = lower(btrim(email))
                            AND char_length(email) BETWEEN 3 AND 254
                            AND position('@' in email) > 1
                          ),
  -- Quién es, escrito por el titular. Sirve para que una lista de cuatro
  -- mails se pueda leer; no lo usa ninguna regla.
  nota        text        CHECK (nota IS NULL OR char_length(nota) <= 120),
  invitado_el timestamptz NOT NULL DEFAULT now(),
  -- NULL = vigente. Se revoca y no se borra porque el asiento es parte de lo
  -- que se cobró: saber que una cuenta estuvo adentro tres meses importa si
  -- mañana alguien reclama.
  revocado_el timestamptz
);

-- Un mail ocupa un asiento en todo acequia, no uno por estudio: si dos
-- titulares invitan a la misma persona, el plan efectivo saldría del primero
-- que la consulta encuentre y eso no es una respuesta, es una moneda al aire.
CREATE UNIQUE INDEX IF NOT EXISTS terreno_asientos_email_vigente_idx
  ON terreno.asientos (email) WHERE revocado_el IS NULL;

-- La consulta de la pantalla del titular.
CREATE INDEX IF NOT EXISTS terreno_asientos_titular_idx
  ON terreno.asientos (titular_id, invitado_el DESC);

COMMENT ON TABLE terreno.asientos IS
  'Las cuentas que el plan Estudio incluye además del titular. Un asiento da el plan del titular a la cuenta con ese mail; no da acceso a ningún proyecto ajeno.';

ALTER TABLE terreno.asientos ENABLE ROW LEVEL SECURITY;

-- El titular ve y administra los suyos. El invitado ve el propio —para que la
-- pantalla de cuenta pueda decirle de dónde le viene el plan— y no puede
-- tocarlo: un asiento se devuelve pidiéndoselo al titular.
DROP POLICY IF EXISTS asientos_select_titular ON terreno.asientos;
CREATE POLICY asientos_select_titular ON terreno.asientos
  FOR SELECT TO authenticated
  USING (titular_id = auth.uid() OR email = lower(btrim(coalesce(auth.jwt() ->> 'email', ''))));

DROP POLICY IF EXISTS asientos_insert_titular ON terreno.asientos;
CREATE POLICY asientos_insert_titular ON terreno.asientos
  FOR INSERT TO authenticated
  WITH CHECK (titular_id = auth.uid());

DROP POLICY IF EXISTS asientos_update_titular ON terreno.asientos;
CREATE POLICY asientos_update_titular ON terreno.asientos
  FOR UPDATE TO authenticated
  USING (titular_id = auth.uid())
  WITH CHECK (titular_id = auth.uid());

GRANT SELECT, INSERT, UPDATE ON terreno.asientos TO authenticated;
GRANT ALL ON terreno.asientos TO service_role;

-- ─── Qué puede cambiar de un asiento ya escrito ─────────────────────────────
--
-- Sólo revocarse y desrevocarse. La RLS de arriba deja UPDATE al titular y no
-- sabe expresar "pero no el mail": sin esto, un titular podía reescribir el
-- mail de un asiento vigente y saltearse el tope de abajo, que sólo corre en
-- el INSERT.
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
  RETURN NEW;
END;
$$;

REVOKE EXECUTE ON FUNCTION terreno.asiento_inmutable() FROM anon, authenticated, public;

DROP TRIGGER IF EXISTS asiento_inmutable_trg ON terreno.asientos;
CREATE TRIGGER asiento_inmutable_trg
  BEFORE UPDATE ON terreno.asientos
  FOR EACH ROW EXECUTE FUNCTION terreno.asiento_inmutable();

-- ─── El tope: cuatro invitados, y sólo si el titular tiene Estudio ──────────
CREATE OR REPLACE FUNCTION terreno.limite_asientos()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER
SET search_path TO 'pg_catalog', 'public' AS $$
DECLARE
  plan_titular text;
  n            integer;
  mail_titular text;
BEGIN
  -- Mismo criterio de vigencia que planEfectivo() en lib/auth/plan.ts.
  SELECT s.plan INTO plan_titular
  FROM terreno.suscripciones s
  WHERE s.user_id = NEW.titular_id
    AND (
      (s.estado = 'prueba' AND s.trial_end IS NOT NULL AND s.trial_end > now())
      OR
      (s.estado = 'activa' AND (s.vigente_hasta IS NULL OR s.vigente_hasta > now()))
    );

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

DROP TRIGGER IF EXISTS limite_asientos_trg ON terreno.asientos;
CREATE TRIGGER limite_asientos_trg
  BEFORE INSERT ON terreno.asientos
  FOR EACH ROW EXECUTE FUNCTION terreno.limite_asientos();

-- ─── El plan que da un asiento ──────────────────────────────────────────────
--
-- Con parámetro y cerrada a todo el mundo: la llaman el trigger de abajo
-- —que corre como el dueño de la función y por eso no necesita permiso— y el
-- servidor con service_role para el informe público, donde no hay sesión del
-- dueño. Una versión sin parámetro, más abajo, es la que puede llamar una
-- sesión: pregunta por sí misma y por nadie más.
CREATE OR REPLACE FUNCTION terreno.plan_por_asiento(p_user_id uuid)
RETURNS text LANGUAGE sql STABLE SECURITY DEFINER
SET search_path TO 'pg_catalog', 'public' AS $$
  SELECT s.plan
  FROM terreno.asientos a
  JOIN auth.users u ON u.id = p_user_id AND lower(btrim(u.email)) = a.email
  JOIN terreno.suscripciones s ON s.user_id = a.titular_id
  WHERE a.revocado_el IS NULL
    AND s.plan = 'estudio'
    AND (
      (s.estado = 'prueba' AND s.trial_end IS NOT NULL AND s.trial_end > now())
      OR
      (s.estado = 'activa' AND (s.vigente_hasta IS NULL OR s.vigente_hasta > now()))
    )
  LIMIT 1;
$$;

REVOKE EXECUTE ON FUNCTION terreno.plan_por_asiento(uuid) FROM anon, authenticated, public;
GRANT EXECUTE ON FUNCTION terreno.plan_por_asiento(uuid) TO service_role;

-- El plan que me da un asiento, o NULL. Sin parámetro a propósito:
-- una sesión pregunta por sí misma y por nadie más.
CREATE OR REPLACE FUNCTION terreno.mi_plan_por_asiento()
RETURNS text LANGUAGE sql STABLE SECURITY DEFINER
SET search_path TO 'pg_catalog', 'public' AS $$
  SELECT terreno.plan_por_asiento(auth.uid());
$$;

REVOKE EXECUTE ON FUNCTION terreno.mi_plan_por_asiento() FROM anon, public;
GRANT EXECUTE ON FUNCTION terreno.mi_plan_por_asiento() TO authenticated;

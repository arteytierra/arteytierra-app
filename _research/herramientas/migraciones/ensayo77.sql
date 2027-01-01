DO $ensayo$
DECLARE r text:=''; v_p uuid; v_u uuid; v_id uuid; i int; n int; antes int; base int;
BEGIN
  FOR i IN 1..2 LOOP EXECUTE $mig$-- ============================================================
-- La bitácora tiene un tope de anotaciones en Semilla; en los planes pagos, no.
--
-- Va en un trigger porque la bitácora se escribe directo desde el navegador a
-- PostgREST: no hay una ruta de servidor en el medio, y un tope puesto sólo en
-- la pantalla se saltea con la misma sesión y un pedido a mano.
--
-- Cuenta lo que la cuenta tiene HOY, sumando todos sus predios: quien bajó de
-- plan puede tener varios, y un tope por predio le daría uno por cada uno. Lo
-- ya anotado no se toca ni se oculta; sólo se rechaza sumar. Editar y borrar
-- siguen andando, y borrar una libera su lugar.
--
-- El 20 está también en `ACEQUIA_BITACORA_SEMILLA`, en
-- `packages/config/src/acequia.ts`, y un test compara los dos.
-- ============================================================

CREATE OR REPLACE FUNCTION terreno.limite_bitacora()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER
SET search_path = '' AS $$
DECLARE
  v_dueno uuid;
  tope    constant integer := 20;
  n       integer;
BEGIN
  SELECT p.user_id INTO v_dueno FROM terreno.proyectos p WHERE p.id = NEW.proyecto_id;

  -- Un proyecto que no existe o que es de otra persona lo rechazan la clave
  -- foránea y la RLS, que corren después. Acá no se contesta nada sobre él.
  IF v_dueno IS NULL OR (auth.uid() IS NOT NULL AND auth.uid() <> v_dueno) THEN
    RETURN NEW;
  END IF;

  IF terreno.plan_vigente(v_dueno) <> 'semilla' THEN
    RETURN NEW;
  END IF;

  -- Las anotaciones de una misma cuenta se cuentan de a una: sin esto, dos
  -- teléfonos al mismo tiempo ven diecinueve y entran las dos.
  PERFORM pg_advisory_xact_lock(hashtextextended('terreno.bitacora:' || v_dueno::text, 0));

  SELECT count(*) INTO n
    FROM terreno.bitacora b
    JOIN terreno.proyectos p ON p.id = b.proyecto_id
   WHERE p.user_id = v_dueno;

  IF n >= tope THEN
    RAISE EXCEPTION 'limite_bitacora: el plan Semilla incluye % anotaciones.', tope
      USING ERRCODE = 'check_violation';
  END IF;

  RETURN NEW;
END;
$$;

-- La corre el trigger, nunca una petición HTTP (ver 0056).
REVOKE ALL ON FUNCTION terreno.limite_bitacora() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS trg_limite_bitacora ON terreno.bitacora;
CREATE TRIGGER trg_limite_bitacora
  BEFORE INSERT ON terreno.bitacora
  FOR EACH ROW EXECUTE FUNCTION terreno.limite_bitacora();
$mig$; END LOOP;
  SELECT p.id,p.user_id INTO v_p,v_u FROM terreno.proyectos p JOIN terreno.suscripciones s ON s.user_id=p.user_id AND s.estado='activa' AND s.plan='estudio' LIMIT 1;
  SELECT count(*) INTO base FROM terreno.bitacora b JOIN terreno.proyectos p ON p.id=b.proyecto_id WHERE p.user_id=v_u;
  r := 'habia='||base;
  PERFORM set_config('request.jwt.claims', json_build_object('sub',v_u,'role','authenticated')::text, true);
  SET LOCAL ROLE authenticated;
  FOR i IN 1..25 LOOP INSERT INTO terreno.bitacora(proyecto_id,lat,lng,categoria,nota) VALUES (v_p,-30,-64,'otro','ensayo') RETURNING id INTO v_id; END LOOP;
  r := r||'; estudio 25 ok';
  RESET ROLE;
  EXECUTE $x$CREATE OR REPLACE FUNCTION terreno.plan_vigente(p_user_id uuid) RETURNS text LANGUAGE sql STABLE SECURITY DEFINER SET search_path='' AS $q$ SELECT 'semilla'::text $q$$x$;
  SET LOCAL ROLE authenticated;
  BEGIN INSERT INTO terreno.bitacora(proyecto_id,lat,lng,categoria,nota) VALUES (v_p,-30,-64,'otro','ensayo'); r:=r||'; ENTRO PASADO';
  EXCEPTION WHEN check_violation THEN r:=r||'; pasado: '||SQLERRM; END;
  SELECT count(*) INTO n FROM terreno.bitacora WHERE nota='ensayo'; r:=r||'; siguen='||n;
  UPDATE terreno.bitacora SET nota='ensayo' WHERE id=v_id; GET DIAGNOSTICS n=ROW_COUNT; r:=r||'; edita='||n;
  DELETE FROM terreno.bitacora WHERE nota='ensayo'; 
  n:=0;
  BEGIN FOR i IN 1..30 LOOP INSERT INTO terreno.bitacora(proyecto_id,lat,lng,categoria,nota) VALUES (v_p,-30,-64,'otro','ensayo'); n:=n+1; END LOOP;
  EXCEPTION WHEN check_violation THEN r:=r||'; semilla entran='||n; END;
  PERFORM set_config('request.jwt.claims', json_build_object('sub',gen_random_uuid(),'role','authenticated')::text, true);
  BEGIN INSERT INTO terreno.bitacora(proyecto_id,lat,lng,categoria,nota) VALUES (v_p,-30,-64,'otro','ensayo'); r:=r||'; AJENO ENTRO';
  EXCEPTION WHEN OTHERS THEN r:=r||'; ajeno: '||SQLSTATE; END;
  RESET ROLE;
  RAISE EXCEPTION 'ENSAYO: %', r;
END $ensayo$;

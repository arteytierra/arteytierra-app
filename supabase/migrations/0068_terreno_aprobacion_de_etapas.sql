-- El comitente aprueba etapas sobre el informe que ya recibió.
--
-- ── Qué vale una aprobación hecha desde un enlace ───────────────────────────
--
-- Jonatan decidió el 24/12/2026 que el enlace alcanza para **dejar
-- constancia**, no para firmar: quien abre el informe marca una etapa como
-- aprobada y escribe su nombre, se registra la fecha, y no hay identidad
-- verificada. El informe lo dice con todas las letras, porque una aprobación
-- que no identifica a nadie y se presenta como si lo hiciera es peor que no
-- tenerla.
--
-- De ahí salen las tres defensas de este archivo:
--
-- 1 · **La clave primaria es (proyecto_id, obra_id)** y el insert es
--     `ON CONFLICT DO NOTHING`. Son a lo sumo doce filas por proyecto —las
--     doce obras que `lib/etapas.ts` sabe nombrar— así que nadie puede llenar
--     la tabla con el enlace, y la primera aprobación de cada etapa no se
--     puede pisar con otro nombre. No hay deshacer desde el enlace: si alguien
--     se equivoca, lo borra el dueño desde su cuenta. Permitir el borrado
--     desde el enlace sería dejar que cualquiera con el link tache la
--     aprobación de otro.
--
-- 2 · **La obra se valida contra la lista de las que existen.** Los doce ids
--     son los de `obrasDelProyecto` en `apps/terreno/lib/etapas.ts`, escritos
--     a mano y estables: una aprobación anclada ahí no se mueve cuando el plan
--     se recalcula. La lista está en dos lugares y hay un test que compara
--     este SQL contra el TypeScript, como manda la skill de la fuente única.
--
-- 3 · **`anon` no toca la tabla.** Igual que con el informe mismo: el único
--     camino desde afuera son las dos funciones de abajo, que piden el token.
--     La lección de la 0066 es que RLS filtra filas después del permiso de
--     tabla, así que acá el permiso directamente no se da.

CREATE TABLE IF NOT EXISTS terreno.aprobaciones_etapa (
  proyecto_id          uuid        NOT NULL
    REFERENCES terreno.proyectos(id) ON DELETE CASCADE,
  obra_id              text        NOT NULL,
  nombre_quien_aprueba text        NOT NULL,
  aprobada_en          timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (proyecto_id, obra_id),
  CONSTRAINT aprobaciones_etapa_obra_conocida CHECK (
    obra_id IN (
      'replanteo', 'represa', 'swales', 'keyline', 'caminos', 'cobertura',
      'red_agua', 'riego', 'cortinas', 'estructuras', 'cierre', 'potreros'
    )
  ),
  CONSTRAINT aprobaciones_etapa_nombre_razonable CHECK (
    length(btrim(nombre_quien_aprueba)) BETWEEN 2 AND 80
  )
);

ALTER TABLE terreno.aprobaciones_etapa ENABLE ROW LEVEL SECURITY;

-- El dueño del proyecto, con su sesión, ve y puede borrar las aprobaciones de
-- sus proyectos. A `anon` no se le da nada: entra por las funciones.
GRANT SELECT, DELETE ON terreno.aprobaciones_etapa TO authenticated;
GRANT ALL    ON terreno.aprobaciones_etapa TO service_role;

DROP POLICY IF EXISTS "aprobaciones_etapa_dueno_select" ON terreno.aprobaciones_etapa;
CREATE POLICY "aprobaciones_etapa_dueno_select" ON terreno.aprobaciones_etapa
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM terreno.proyectos p
       WHERE p.id = aprobaciones_etapa.proyecto_id
         AND p.user_id = auth.uid()
    )
  );

DROP POLICY IF EXISTS "aprobaciones_etapa_dueno_delete" ON terreno.aprobaciones_etapa;
CREATE POLICY "aprobaciones_etapa_dueno_delete" ON terreno.aprobaciones_etapa
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM terreno.proyectos p
       WHERE p.id = aprobaciones_etapa.proyecto_id
         AND p.user_id = auth.uid()
    )
  );

-- ── Aprobar, desde el enlace ────────────────────────────────────────────────
--
-- Devuelve true cuando el token sirve y la etapa queda aprobada o ya lo
-- estaba; false cuando el token no corresponde a ningún informe compartido o
-- la obra no es una de las doce. No distingue «no existe» de «no compartido»:
-- las dos cosas son lo mismo para quien pregunta.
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

  SELECT p.id INTO v_proyecto
    FROM terreno.proyectos p
   WHERE p.informe_token = p_token
     AND p.informe_publico = true
   LIMIT 1;

  IF v_proyecto IS NULL THEN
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

-- ── Leer lo aprobado, desde el enlace ───────────────────────────────────────
CREATE OR REPLACE FUNCTION terreno.aprobaciones_por_token(p_token uuid)
RETURNS TABLE (
  obra_id              text,
  nombre_quien_aprueba text,
  aprobada_en          timestamptz
)
LANGUAGE sql
SECURITY DEFINER
STABLE
SET search_path = ''
AS $$
  SELECT a.obra_id, a.nombre_quien_aprueba, a.aprobada_en
    FROM terreno.aprobaciones_etapa a
    JOIN terreno.proyectos p ON p.id = a.proyecto_id
   WHERE p.informe_token = p_token
     AND p.informe_publico = true
   ORDER BY a.aprobada_en;
$$;

-- Las dos nacen abiertas a PUBLIC, que es el default de Postgres, y se cierran
-- acá mismo.
REVOKE ALL ON FUNCTION terreno.aprobar_etapa(uuid, text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION terreno.aprobar_etapa(uuid, text, text) TO anon;
GRANT EXECUTE ON FUNCTION terreno.aprobar_etapa(uuid, text, text) TO authenticated;

REVOKE ALL ON FUNCTION terreno.aprobaciones_por_token(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION terreno.aprobaciones_por_token(uuid) TO anon;
GRANT EXECUTE ON FUNCTION terreno.aprobaciones_por_token(uuid) TO authenticated;

-- ============================================================
-- La bitácora de campo: lo que alguien fue a ver.
--
-- Hasta hoy todo lo que acequia sabe de un predio sale de una fuente abierta
-- (NASA POWER, SoilGrids, un modelo de elevación) o de un motor que calcula
-- sobre eso. Nada sale de alguien parado en el lugar. Esta tabla guarda la
-- otra mitad: la foto de la zanja al día siguiente de la tormenta, el nivel
-- de la represa en marzo, la cárcava que no estaba el año pasado.
--
-- Por qué una tabla y no un campo más en `terreno.proyectos.metadatos`:
--   · el proyecto se guarda entero en cada autosave, así que una entrada
--     cargada desde el teléfono mientras la computadora tiene el proyecto
--     abierto se perdería en el próximo guardado;
--   · las entradas crecen en el tiempo y se consultan por fecha, que es
--     justo lo que un jsonb no sabe hacer;
--   · el diseño se deshace con Ctrl+Z y una observación de campo no: no es
--     una decisión que se revisa, es algo que pasó.
--
-- Y por eso tampoco entra en el documento de diseño del mapa.
--
-- ## Lo medido no es lo calculado
--
-- Una entrada puede traer una medición (`medicion_valor` + `medicion_unidad`).
-- Eso es un número tomado con el método de quien lo tomó —una regla, una
-- varilla, un pluviómetro de plástico— y no se mezcla nunca con lo que
-- devolvió un motor. El asistente del agua las lee declaradas como medición
-- de campo, con su fecha, y tiene prohibido restarlas o promediarlas contra
-- un resultado del modelo. Un número sin unidad no significa nada, así que
-- la base no acepta uno sin el otro.
-- ============================================================

CREATE TABLE IF NOT EXISTS terreno.bitacora (
  id          uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  proyecto_id uuid        NOT NULL REFERENCES terreno.proyectos(id) ON DELETE CASCADE,
  -- La fecha del hecho, no la de carga: alguien anota el lunes la tormenta
  -- del sábado, y la que importa para contrastar contra la lluvia es la del
  -- sábado. `created_at` guarda la otra.
  fecha       date        NOT NULL DEFAULT (now() AT TIME ZONE 'utc')::date,
  lat         double precision NOT NULL CHECK (lat BETWEEN -90 AND 90),
  lng         double precision NOT NULL CHECK (lng BETWEEN -180 AND 180),
  -- Lista cerrada, y del dominio del agua y la obra, no de la producción:
  -- esta bitácora existe para verificar si lo que se diseñó funcionó.
  categoria   text        NOT NULL CHECK (categoria IN (
                            'obra', 'agua', 'erosion', 'suelo',
                            'vegetacion', 'ganado', 'clima', 'otro')),
  nota        text        NOT NULL CHECK (char_length(nota) BETWEEN 1 AND 2000),
  medicion_valor  numeric,
  medicion_unidad text    CHECK (medicion_unidad IN (
                            'mm', 'cm', 'm', 'm3', 'l', 'l/s', 'ha', '%')),
  -- Rutas dentro del bucket `bitacora`, que es privado. La foto en sí no se
  -- sirve nunca directo: se firma una URL por vez.
  fotos       text[]      NOT NULL DEFAULT '{}'::text[],
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT bitacora_medicion_completa CHECK (
    (medicion_valor IS NULL AND medicion_unidad IS NULL)
    OR (medicion_valor IS NOT NULL AND medicion_unidad IS NOT NULL)
  ),
  -- `array_length` de un array vacío es NULL, no 0.
  CONSTRAINT bitacora_pocas_fotos CHECK (coalesce(array_length(fotos, 1), 0) <= 3)
);

-- La consulta que hace la pantalla y la que hace el asistente son la misma:
-- las entradas de un proyecto, de la más nueva a la más vieja.
CREATE INDEX IF NOT EXISTS terreno_bitacora_proyecto_fecha_idx
  ON terreno.bitacora (proyecto_id, fecha DESC, created_at DESC);

ALTER TABLE terreno.bitacora ENABLE ROW LEVEL SECURITY;

-- El dueño se resuelve contra el proyecto y no se copia a una columna
-- `user_id` propia: dos lugares que dicen quién es el dueño son dos lugares
-- que se pueden contradecir, y el que gana sería el que mira la política.
-- El costo es un subselect por fila, resuelto por clave primaria.
DROP POLICY IF EXISTS "bitacora_select" ON terreno.bitacora;
DROP POLICY IF EXISTS "bitacora_insert" ON terreno.bitacora;
DROP POLICY IF EXISTS "bitacora_update" ON terreno.bitacora;
DROP POLICY IF EXISTS "bitacora_delete" ON terreno.bitacora;

CREATE POLICY "bitacora_select" ON terreno.bitacora
  FOR SELECT TO authenticated
  USING (EXISTS (
    SELECT 1 FROM terreno.proyectos p
    WHERE p.id = proyecto_id AND p.user_id = auth.uid()
  ));

CREATE POLICY "bitacora_insert" ON terreno.bitacora
  FOR INSERT TO authenticated
  WITH CHECK (EXISTS (
    SELECT 1 FROM terreno.proyectos p
    WHERE p.id = proyecto_id AND p.user_id = auth.uid()
  ));

CREATE POLICY "bitacora_update" ON terreno.bitacora
  FOR UPDATE TO authenticated
  USING (EXISTS (
    SELECT 1 FROM terreno.proyectos p
    WHERE p.id = proyecto_id AND p.user_id = auth.uid()
  ));

CREATE POLICY "bitacora_delete" ON terreno.bitacora
  FOR DELETE TO authenticated
  USING (EXISTS (
    SELECT 1 FROM terreno.proyectos p
    WHERE p.id = proyecto_id AND p.user_id = auth.uid()
  ));

DROP TRIGGER IF EXISTS terreno_bitacora_updated_at ON terreno.bitacora;
CREATE TRIGGER terreno_bitacora_updated_at
  BEFORE UPDATE ON terreno.bitacora
  FOR EACH ROW EXECUTE FUNCTION terreno.set_updated_at();

REVOKE ALL ON terreno.bitacora FROM anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON terreno.bitacora TO authenticated;
GRANT ALL ON terreno.bitacora TO service_role;

-- ─── Las fotos ───────────────────────────────────────────────
-- Privado, como el de anteproyectos y por el mismo motivo: es el predio de
-- alguien. El tope de 8 MB es holgado a propósito: el navegador achica la
-- foto antes de subirla (lado mayor 1600 px), así que una entrada real pesa
-- entre 150 y 400 kB; el margen es para el teléfono viejo que no puede
-- achicar y manda el original.
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('bitacora', 'bitacora', false, 8388608,
        ARRAY['image/jpeg', 'image/png', 'image/webp'])
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

-- La carpeta de primer nivel es el id del usuario, igual que en
-- `anteproyectos`: es lo que la política puede verificar sin consultar nada.
DROP POLICY IF EXISTS "bitacora_fotos_select" ON storage.objects;
DROP POLICY IF EXISTS "bitacora_fotos_insert" ON storage.objects;
DROP POLICY IF EXISTS "bitacora_fotos_delete" ON storage.objects;

CREATE POLICY "bitacora_fotos_select" ON storage.objects
  FOR SELECT TO authenticated
  USING (bucket_id = 'bitacora' AND (storage.foldername(name))[1] = auth.uid()::text);

CREATE POLICY "bitacora_fotos_insert" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'bitacora' AND (storage.foldername(name))[1] = auth.uid()::text);

CREATE POLICY "bitacora_fotos_delete" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'bitacora' AND (storage.foldername(name))[1] = auth.uid()::text);

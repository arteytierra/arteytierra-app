-- ============================================================
-- Avisos por correo antes de una tormenta.
--
-- Una fila por predio que los tiene prendidos. No hay columna «activo»: que la
-- fila exista es el consentimiento, y apagarlos la borra. Un booleano en falso
-- guardaría para siempre el punto de alguien que pidió que no le escriban más.
--
-- ## Por qué guarda dos lluvias
--
-- Un aviso sale cuando la lluvia pronosticada es grande para ese punto, y eso lo
-- dice una serie de 35 años que se le pide a Open-Meteo. Una tarea diaria la
-- pediría sola todos los días, y la API gratuita no admite uso comercial. La
-- serie es de años cerrados y no cambia, así que alcanza con guardar las lluvias
-- diarias que vuelven cada 2 y cada 100 años: con esas dos se recupera la curva
-- entera (`parametrosGumbel` en `apps/terreno/lib/pronostico.ts`). `lat` y `lng`
-- son el punto para el que valen esos dos números.
--
-- ## Quién escribe qué
--
-- La persona escribe su punto y sus dos lluvias, desde `/bitacora`. La hora de la
-- última revisión la escribe sólo la tarea, con la service-role: es lo que la
-- pantalla usa para decir si un predio está cubierto. Por eso los permisos van
-- por columna y no por tabla.
-- ============================================================

CREATE TABLE IF NOT EXISTS terreno.avisos_correo (
  proyecto_id    uuid             PRIMARY KEY REFERENCES terreno.proyectos(id) ON DELETE CASCADE,
  lat            double precision NOT NULL CHECK (lat BETWEEN -90 AND 90),
  lng            double precision NOT NULL CHECK (lng BETWEEN -180 AND 180),
  lluvia_t2_mm   double precision NOT NULL CHECK (lluvia_t2_mm > 0),
  lluvia_t100_mm double precision NOT NULL,
  activado_en    timestamptz      NOT NULL DEFAULT now(),
  revisado_en    timestamptz,
  -- Con las dos iguales la curva es un punto y cualquier lluvia da infinito.
  -- El tope deja afuera un `Infinity`, que para Postgres es un número válido.
  CONSTRAINT avisos_correo_curva CHECK (
    lluvia_t100_mm > lluvia_t2_mm AND lluvia_t100_mm < 5000
  )
);

ALTER TABLE terreno.avisos_correo ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "avisos_correo_propio" ON terreno.avisos_correo;
CREATE POLICY "avisos_correo_propio" ON terreno.avisos_correo
  FOR ALL TO authenticated
  USING (EXISTS (
    SELECT 1 FROM terreno.proyectos p
    WHERE p.id = proyecto_id AND p.user_id = auth.uid()
  ));

REVOKE ALL ON terreno.avisos_correo FROM PUBLIC, anon, authenticated;
GRANT SELECT, DELETE ON terreno.avisos_correo TO authenticated;
GRANT INSERT (proyecto_id, lat, lng, lluvia_t2_mm, lluvia_t100_mm)
  ON terreno.avisos_correo TO authenticated;
GRANT UPDATE (lat, lng, lluvia_t2_mm, lluvia_t100_mm)
  ON terreno.avisos_correo TO authenticated;
GRANT ALL ON terreno.avisos_correo TO service_role;

-- ─── Lo que ya se avisó ──────────────────────────────────────
-- Para no mandar dos veces la misma tormenta. Cuelga del proyecto y no de la
-- fila de arriba: si alguien apaga los avisos y los vuelve a prender, lo que ya
-- se le dijo ya se le dijo.
--
-- No tiene políticas a propósito: con RLS prendida y sin ninguna, la lee y la
-- escribe sólo la service-role.
CREATE TABLE IF NOT EXISTS terreno.avisos_correo_enviados (
  proyecto_id uuid        NOT NULL REFERENCES terreno.proyectos(id) ON DELETE CASCADE,
  -- El día de la lluvia, no el del correo.
  fecha       date        NOT NULL,
  clase       text        NOT NULL CHECK (clase IN (
                            'lluvia', 'lluvia_fuerte', 'lluvia_extrema')),
  enviado_en  timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (proyecto_id, fecha, clase)
);

CREATE INDEX IF NOT EXISTS terreno_avisos_correo_enviados_fecha_idx
  ON terreno.avisos_correo_enviados (fecha);

ALTER TABLE terreno.avisos_correo_enviados ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON terreno.avisos_correo_enviados FROM PUBLIC, anon, authenticated;
GRANT ALL ON terreno.avisos_correo_enviados TO service_role;

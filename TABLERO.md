# Tablero

La memoria compartida entre sesiones. Una sesión que arranca lee esto antes de
preguntar nada; una sesión que termina un tramo lo deja escrito acá.

**Por qué existe.** Hasta el 31/12/2026 el estado de cada frente vivía adentro de
la transcripción de su sesión. La sesión de acequia llegó a 2,88 GB y se
compactaba todo el tiempo: cada compactación le borraba el medio y la obligaba a
redescubrir lo que ya sabía. Un archivo versionado no se compacta.

## Cómo se usa

1. **Lo escribe el que lo sabe, no el orquestador.** Si cerrás un tramo, tocás
   tu frente acá en el mismo movimiento que el commit. Dos líneas alcanzan.
2. **Se escribe lo que no está en el código.** Decisiones de Jonatan, trampas
   que ya rompieron algo, por qué algo está apagado a propósito. Lo que el
   `git log` ya cuenta no va.
3. **Acotado a pathspecs.** `git commit -F msg.txt -- TABLERO.md` y nada más:
   el índice es compartido.

El orquestador vive en el checkout principal (`C:\Arte y Tierra\0. Claude`), no
crea worktree, y reparte trabajo con `SendMessage` a las sesiones de cada
frente. La rutina está en la skill `orquestador`.

---

## Frentes

| Frente | Worktree / rama | Estado al 31/12/2026 |
|---|---|---|
| **acequia (app)** | `acequia` · `claude/acequia` | Sesión nueva desde el 31/12. Hechas la casilla del titular, el inglés (entero y apagado) y el catálogo de planes del 01/01/2027. |
| **WEBS** | `arranque-arte-tierra-webs-c33984` | Sesión en pausa desde el 28/12. Punta `7db93d03`, mergeada. |
| **Flyers** | `_flyers/.claude/worktrees/arte-tierra-graphic-pieces-e9dc13` | Idle. **6 commits que no están en `main`** — no borrar el worktree. |
| **Video** | `arte-tierra-video-editing-5ca3bf` | Sesión activa. |
| **Chatbot** | `apps/chatbot` | Idle desde el 29/12. |
| **Orquestador** | checkout principal, `main` | Esta sesión. No escribe código. |

Worktrees viejos que **nadie está usando pero tienen commits sin mergear**:
`upbeat-gould-b3233d` (campaña de lanzamiento) y
`codex/pista-planos-3d` (20 commits, fuera del repo, en `Documents/Codex`).
Se avisa antes de borrarlos.

### acequia (app) — traspaso del 31/12/2026

Lo que dejó la sesión larga antes de cerrarse:

- **Inglés, catálogo entero y apagado a propósito.** `apps/terreno/lib/textos/en.ts`
  tiene las mismas 7.330 claves que el portugués y una prueba lo exige: un texto
  nuevo se escribe en los dos. `'en'` no está en `LOCALES_CON_INTERFAZ`. Mandan
  `_research/PLAN_INGLES_ACEQUIA.md` y `GLOSARIO_EN_ACEQUIA.md`.
- **Antes de traducir:** buscar claves castellanas usadas con dos sentidos (ya
  pasó con *Cota*, *Espejo* y *Entrada*), siglas escritas a mano en el JSX y
  expresiones regulares que leen texto traducido.
- **Antes de prender `'en'`:** falta que lo lea alguien del oficio (fase 5) y mirar
  en inglés los paneles con resultados, que piden sesión. Los seis textos y la
  lectura corrida quedaron hechos el 31/12. Para verlo en local: `'en'` en
  `LOCALES_CON_INTERFAZ`, sin commitearlo, y `ENABLE_LOCALES=pt,en` al levantar.
- **El Asistente del agua se arrastra** desde el 31/12 (`hooks/useVentanaFlotante.ts`,
  que sirve para cualquier otro panel). Se acuerda del lugar entre visitas; de si
  estaba abierto, no: eso nunca se guardó y al recargar arranca cerrado, para no
  tapar el mapa.
- **Las herramientas se rescataron** a `_research/herramientas/` (estaban sólo en
  el scratchpad de esa sesión, que se borra). Leé el `LEEME.md` de esa carpeta:
  cada script lleva escrita la ruta del worktree viejo.
- **El portugués está completo y prendido** desde el 31/12. Falta que lo lea
  alguien del oficio, empezando por el glosario.

### Hallazgos anotados y sin arreglar

Ninguno rompe nada hoy; están acá para que no se vuelvan a descubrir.

- `components/SugerenciasPanel.tsx` no lo importa nadie y está en castellano fijo.
- `lib/captacion.ts` redondea cada mes antes de sumar.
- El comparador de represas no toma el precio de `EconomiaPanel`.
- `buscarSitiosRepresa` no calcula cota de derrame.
- El CSV de Finanzas sale con punto decimal.
- Hay una fecha por defecto en UTC.
- `packages/types/src/domain.ts` declara `Locale` aparte — es una segunda fuente.
- Los formularios se vacían cuando falla el envío.
- La sala de clases en vivo se muestra y debería poder ocultarse.

---

## Decisiones tomadas

Fechadas, para que nadie las vuelva a preguntar.

- **31/12/2026 — La casilla que manda es `info.arteytierra@gmail.com`.** Hecho
  el mismo día: sale de `apps/terreno/lib/titular.ts` para las legales y la guía,
  y de `DESTINO_DEFAULT` para el aviso de postulación, que es el que corre porque
  `ACEQUIA_AVISOS_EMAIL` no está cargada en Vercel.
- **31/12/2026 — El CUIT no se purga de la historia de git.** Jonatan lo da por
  dato suyo y no secreto. `HEAD` sigue limpio igual: no se vuelve a escribir en
  una página pública ni en un archivo nuevo.
- **31/12/2026 — Términos y Privacidad quedan como borrador.** Todavía no pagó
  nadie. Los bloques que sacan la leyenda están listos en
  `_legal/landing-bloques-para-pegar.md` y se pegan cuando haya primer cobro.
- **31/12/2026 — El catálogo de la vidriera suma lo nuevo.** Los avisos por
  correo quedan **libres** (es el gancho que hace volver y cuesta un correo); la
  aprobación de etapas es de **Profesional**, aun sabiendo que se la saca a
  Personal, porque hoy no hay nadie pagando; el asistente lleva **tope mensual
  por plan** —15 / 150 / 400 / 400 por cuenta, contando juntas las preguntas al
  asistente y a la guía— y no se anuncia como ilimitado en ningún idioma; el
  espejo de agua por satélite **se habilita**, y la entrada del catálogo se
  publica recién cuando la pantalla abra de verdad. La bitácora quedó a medias:
  «tope sólo para pagos», pendiente de confirmar en qué sentido.
- **31/12/2026 — El remoto bueno de la landing es GitHub.** `origin` es
  `github.com/arteytierra/acequia-landing`, rama `main`, al día con lo que hay en
  disco (`748d8cda`). El remoto de chatgpt-team se sacó del clon: Jonatan no
  desarrolla ahí. Ojo: el clon está parado en la rama `codex/vercel-foundation`,
  que apunta al mismo commit que `main`; quien trabaje ahí que se pase a `main`
  primero.

- **01/01/2027 — El tope de media hectárea vale venga la cota de donde venga.**
  Se esquivaba por tres lados: cargando un relevamiento propio, por las teselas
  que se usan cuando `/api/dem` rechaza, y porque la pestaña mostraba el candado
  y se abría igual. La regla está en `lib/relieve/topeDeMuestra.ts`. El relieve
  guardado no se borra: quien baja de plan deja de verlo.

- **01/01/2027 — Migraciones 0075 y 0076 aplicadas en producción**, con el sí de
  Jonatan y ensayadas antes. La base rechaza aprobar una etapa si el dueño no
  tiene Profesional, y el tope mensual del asistente ya cuenta.

- **01/01/2027 — La bitácora es de cualquier cuenta**, con 20 anotaciones en
  Semilla (por cuenta, sumando predios) y sin tope en los planes pagos. Pasado el
  tope no se suma; lo anotado sigue visible y se edita o borra. El número está en
  `ACEQUIA_BITACORA_SEMILLA` y en la migración 0077: cambiarlo pide otra.

## Esperando una decisión de Jonatan

Nada de esto avanza sin él. El detalle largo del producto está en
`_research/PENDIENTES_AL_31_12_2026.md`; acá va lo que cruza frentes.

- **`arteytierra.org/acequia`**: dijo que la descartaría si no afecta nada más.
  Sin verificar en qué quedó.
- **DEM**: faltan Noruega, Austria y Portugal. Uruguay ya está en producción.
- **Rotar la service-role key.**
- **Satélite**: falta la credencial. En el proyecto `terreno` de Vercel,
  `CDSE_CLIENT_ID` y `CDSE_CLIENT_SECRET` primero, después `SATELITE_ENABLED`
  con el valor exacto `true`, y volver a publicar. Una sola cuenta del
  Copernicus Data Space. Su renglón del catálogo se publica cuando la pantalla
  abra.
- **Aplicar la migración 0077** (tope de la bitácora), escrita y sin correr ni
  ensayar. Hasta entonces el tope lo avisa sólo la pantalla y se saltea con un
  pedido a mano. La próxima libre es la 0078.
- Compresión de fotos esperando su OK.
- Vercel Pro, dar de baja Formspree, el plugin de ActiveCampaign en
  `INVALID_CONFIG`, reconectar Zoom.

## Lo que vive en el árbol y no debería

Limpieza del 31/12/2026: salió el binario del CLI de Supabase (`supabase/1/`,
124 MB, ya ignorado), se borró el `__pycache__` de `_research` y el
`.vercelignore` suelto de la raíz —que ya rompió el deploy una vez y no se
repone—, y se movieron afuera, a
`C:\Arte y Tierra\_archivo\sacado-del-repo-2026-12-31\`, los dos archivos de
`apps/web/public/img` y las tres planillas de leads que estaban en la raíz.

Lo que **no** se tocó y conviene mirar alguna vez:

- `_flyers/` (389 MB sólo en su `.claude/`, más unos 350 MB de piezas) es
  trabajo real y su worktree tiene 6 commits sin mergear.
- `catalogo-plantas-acuaticas/`, 66 MB sin trackear en la raíz: es la guía de 30
  plantas acuáticas con sus generadores. Hay que decidir si entra al repo o sale.
- Los `areas_*.txt` y `eco_*_geom.json` de `_research/fuentes-suelo-clima/global/`
  son salidas de relevamiento: quedan como trazabilidad.

## Ideas del relevamiento de Landform Planner (29/12/2026)

El análisis vive en un doc de Claude que sólo abre Jonatan —
`claude.ai/artifact/XpMncxWNqLpNjWK1Qkdk9T`— así que acá queda la lista para que
las sesiones la vean. **Hechas: la 1 y la 2.** El código de Landform Planner no
tiene licencia: cualquier idea se reescribe desde las fuentes publicadas.

1. **Semáforo de resolución para Keyline** — **hecho el 31/12/2026.** El panel y
   el informe muestran el mismo bloque, que sale de `lib/nivelRelieve.ts`:
   *Reconocimiento* (todo lo que mide la copa, o más de 15 m), *Anteproyecto*
   (terreno, hasta 15 m) y *Replanteo de obra* (relevamiento propio de 3 m o
   menos; un modelo nacional fino no llega nunca). Se mira el paso **leído**, no
   el del archivo: un campo grande diezma. Keyline guarda con qué relieve trazó,
   así que importar un vuelo no mejora lo ya trazado: hay que recalcular. Los
   cortes son criterio de acequia, no norma. De paso se fue del informe «Datos de
   2000 — orientativos», que salía con cualquier fuente.
2. **GEM-15 de Google** al router de relieve — **hecho el 31/12/2026.** Terreno
   estimado a 15 m, entre las nacionales y GLO-30, sin cuenta ni clave. Si al
   recuadro le falta una sola cota (tajamar, río ancho) sigue GLO-30: un hueco
   corta el arroyo. Por eso dos predios vecinos pueden salir de modelos distintos.
   Keyline pasa a decir *Anteproyecto* en campos de hasta 1,8 km de lado, con el
   aviso de que abajo del monte está deducido. Lo medido, con los pilares del IGN
   argentino, en `_research/fuentes-suelo-clima/global/gem-15.md`. Falta verlo en
   `/mapa`, que lo valida Jonatan.
3. **Tormenta animada con y sin obras**, y un solo número: cuánta agua se queda
   en el predio. 3 a 5 semanas.
4. **Seguir el agua en 3D y en perfil** — drapear escorrentías y cuencas en la
   Vista 3D y recorrer un cauce. 1 a 2 semanas.
5. **Mapa de humedad topográfica (TWI)**, leído junto a los saberes de la
   ecorregión. Días a 1 semana.
6. **Trazado manual a pendiente fija**, tipo nivel de manguera, exportable a GPX.
   Días a 1 semana.
7. **Pines del modelo como pendientes de la bitácora** para después de la lluvia.
   1 semana.
8. **Llenado de la represa en el tiempo**, en 3D. 1 semana.

Lo más cerca que se estuvo: el 31/12 entró el relieve nacional de Uruguay
(IDEUY) y quedó conectada la importación de relieve propio —dron, estación
total, MDE-Ar del IGN— que el Keyline y la represa ya usan. Eso es la mitad
práctica de la idea 1; el semáforo es la otra.

## Encargos abiertos

- **acequia — el lector del oficio para el inglés** (fase 5 del plan). Lo elige
  Jonatan; es lo que falta para prenderlo, junto con ver los paneles con resultados.
- **acequia — la guía adentro del panel del asistente.** Publicada el 31/12/2026: dos solapas, «Guía» y «Preguntar»; ocho pasos que salen de
  `PRIMEROS_PASOS` en `lib/guia.ts` y los lee también `/guia`; sabe en qué paso está
  el proyecto (`lib/primerosPasos.ts`). Que alguien ya la vio se guarda en los
  metadatos de la cuenta de Supabase (`acequia_guia_vista`): **no hizo falta la
  migración 0075**, que sigue libre. A la guía también se le pregunta cómo se usa
  la app: es otro prompt y otra ruta (`/api/guia`), que no recibe el análisis y por
  eso no puede decir un número del predio. Usa la bandera del asistente. **Falta que
  Jonatan la valide en `/mapa`**, con una pregunta de verdad incluida.

## De su puño y letra

- **DNDA**: pasarle los cuatro archivos del pendrive a Bianca, firmar la
  declaración y el cierre del sobre, y que lo presente en Moreno 1230 antes de
  fines de febrero de 2027. Hoja de instrucciones y detalle en
  `_legal/ENTREGA-DNDA-en-persona.md`.
- **SAS**: cuando se inscriba, actualizar `lib/titular.ts` (razón social, CUIT,
  sede, `forma: 'sociedad'`, `TITULAR_PI.explotaBajoLicencia: true`) y los `[…]`
  que quedan en la licencia.
- **PC**: el pagefile (6144/12288) por `SystemPropertiesPerformance` y un
  reinicio; y una PowerShell elevada para borrar la carpeta de Illustrator 2024,
  los cuatro MSI huérfanos de Revit y `powercfg /h off`.

---

## Trampas vivas

Las del repo están en `CLAUDE.md`. Éstas salieron del trabajo diario y no están ahí:

- **No regenerar `claves.json` ni editar `pt.ts`** mientras haya traducciones
  numeradas sin cargar: cambian los índices.
- **Turbo da falso verde por caché**: `--force`, y leer «7 successful, 7 total».
  El lint no cubre `tests/`: correr eslint directo sobre los tests tocados.
- `paleta.test.ts` y `elevacionFuenteDeclarada.test.ts` dan timeout con la
  máquina cargada. Repetir antes de creerles.
- `next build` con «WasmHash … reading length» es la caché de webpack: borrar
  `.next/cache/webpack` de esa app. No buildear con un server de esa app arriba.
- `stash@{0}` (`acequia-pagos-cierre`, `33eb5b6`) **no es de ninguna sesión
  viva**: no tocarlo.
- `vercel link` baja un `.env.local` con token: no usarlo. El conector MCP de
  Vercel da 404 para «terreno»; el CLI anda.

---

## Tareas programadas

Quedan cuatro, todas los lunes salvo la mensual: `leads-diario-arteytierra`,
`repaso-semanal-arteytierra`, `chequeo-plataforma-semanal-arteytierra` y
`cierre-mensual-hostel-arteytierra`.

El 31/12/2026 se borraron seis que no corrían desde julio o agosto
(Instagram L/M/V, recordatorio pre-curso, señas pendientes, seguimiento
post-curso, entrega de cursos online y el disparo único de bioarquitectura).
Sus `SKILL.md` quedaron en `~/.claude/scheduled-tasks/` por si hay que
recuperar el prompt.

**Problema abierto:** las cuatro que quedan dejan una sesión en el sidebar que
nadie abre. O se les cambia la salida por algo que Jonatan lea, o se mudan a
Claude Duet, que avisa al teléfono.

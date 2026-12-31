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
| **acequia (app)** | `arranque-acequia-bb4563` · `claude/acequia-portugues-motores` | Sesión cerrada el 31/12. Worktree limpio, todo publicado. Sigue la tanda 3 del inglés. |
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

- **Inglés, a medio hacer y apagado a propósito.** `apps/terreno/lib/textos/en.ts`
  tiene 3.762 de 7.328 entradas; `'en'` no está en `LOCALES_CON_INTERFAZ`.
  Sigue la **tanda 3**: producción, diseño (alero, zonificación, bioconstrucción,
  camellón, sombra, cortinas), plano, materiales, entregas de papel, contexto y
  pueblos. Después la 4: informe, guía y legales. Mandan
  `_research/PLAN_INGLES_ACEQUIA.md` y `GLOSARIO_EN_ACEQUIA.md`.
- **Antes de traducir:** buscar claves castellanas usadas con dos sentidos (ya
  pasó con *Cota*, *Espejo* y *Entrada*), siglas escritas a mano en el JSX y
  expresiones regulares que leen texto traducido.
- **Antes de prender `'en'`:** pasar a plantilla con datos los seis textos que
  lista la fase 1 del plan.
- **Las herramientas se rescataron** a `_research/herramientas/` (estaban sólo en
  el scratchpad de esa sesión, que se borra). Leé el `LEEME.md` de esa carpeta:
  cada script lleva escrita la ruta del worktree viejo.
- **El portugués está completo y prendido** desde el 31/12. Falta que lo lea
  alguien del oficio, empezando por el glosario.

### Hallazgos anotados y sin arreglar

Ninguno rompe nada hoy; están acá para que no se vuelvan a descubrir.

- `lib/captacion.ts` redondea cada mes antes de sumar.
- El comparador de represas no toma el precio de `EconomiaPanel`.
- `buscarSitiosRepresa` no calcula cota de derrame.
- El CSV de Finanzas sale con punto decimal.
- Hay una fecha por defecto en UTC.
- `packages/types/src/domain.ts` declara `Locale` aparte — es una segunda fuente.
- Los formularios se vacían cuando falla el envío.
- La sala de clases en vivo se muestra y debería poder ocultarse.

---

## Esperando una decisión de Jonatan

Nada de esto avanza sin él. El detalle largo del producto está en
`_research/PENDIENTES_AL_31_12_2026.md`; acá va lo que cruza frentes.

- **Qué casilla manda.** La app usa `info@arteytierra.org`, la landing
  `info.arteytierra@gmail.com` y el borrador legal `acequia.app@gmail.com`. Si no
  gana la del dominio, hay que reemitir los bloques de la landing más
  `components/AccountRequestForm.tsx` y `components/SiteChrome.tsx`.
- **El CUIT en la historia de git.** `HEAD` está limpio; la historia no
  (`_research/_encargos/REVISION_LEGAL_ACEQUIA.md`). Reescribirla toca una
  historia compartida.
- **Términos y Privacidad se declaran «borrador de preproducción»** mientras el
  sistema cobra en producción. Los bloques que lo sacan están en
  `_legal/landing-bloques-para-pegar.md`.
- **`arteytierra.org/acequia`**: dijo que la descartaría si no afecta nada más.
  Sin verificar en qué quedó.
- **El CLI de Supabase pesa 123 MB adentro del repo** (§7 del informe de PI).
- **DEM**: faltan Noruega, Austria y Portugal. Uruguay ya está en producción.
- **Rotar la service-role key.**
- **Migración 0075** es la próxima libre; aplicarla se pregunta.
- Dos archivos sin trackear en `apps/web/public/img` que viven sólo en su
  máquina. Compresión de fotos esperando su OK.
- Vercel Pro, dar de baja Formspree, el plugin de ActiveCampaign en
  `INVALID_CONFIG`, reconectar Zoom.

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

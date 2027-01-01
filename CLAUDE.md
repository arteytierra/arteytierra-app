# Arte y Tierra — monorepo

Dos productos en un repo: el sitio del estudio (`apps/web`, arteytierra.org) y
**acequia** (`apps/terreno`), la app SaaS de análisis de territorio y diseño
regenerativo. `packages/` tiene lo compartido; `supabase/migrations/` es el
esquema de la única base que usan los dos.

pnpm 9 + turbo. Node 24. Next 15 (App Router) + React 19 + TypeScript estricto
(`noUncheckedIndexedAccess` prendido) + Supabase.

**Se responde en español argentino**, en el código y en los mensajes de commit.

## Lo que rompe si no lo sabés

**El deploy es el push.** `git push origin HEAD:main` dispara Vercel en los dos
proyectos. No hay staging. **No reponer `.vercelignore`** (ya rompió el deploy
una vez). Las credenciales de Vercel no se tocan.

**Un build roto no se nota:** Vercel sigue sirviendo el último build bueno, así
que el sitio se ve bien igual. Verificá el *deployment*, no la página:
`npx vercel@latest inspect <url>` tiene que decir `● Ready`.

**Y `● Ready` tampoco alcanza:** un deployment puede estar construido y no ser
el que sirve el dominio. El 18/09/2026, con un incidente de Vercel abierto, el
disparador volvió a deployar el commit *anterior* veinte minutos después y
promovió eso a producción: `app.acequia.app` quedó sirviendo código viejo con
el deployment nuevo en `● Ready` al lado. La verificación que cierra el ciclo
es preguntarle al dominio, no al deployment:

```bash
npx vercel@latest inspect https://app.acequia.app   # y https://arteytierra.org
```

Si el dominio quedó en el deployment equivocado, se corrige con
`npx vercel@latest promote <url-del-deployment-bueno>`; no hace falta
reconstruir nada.

**Y un push puede no disparar nada.** El 14/12/2026 un push a `main` no creó
deployment en ninguno de los dos proyectos: 45 minutos después no había build
nuevo, con Vercel y GitHub en «All Systems Operational» y el commit confirmado
en el remoto. El webhook no se emitió, nada más. Lo que lo destrabó fue **otro
push**: un commit vacío (con el índice limpio, verificado antes con
`git diff --cached`) y el deployment apareció en menos de dos minutos. No
intentes la vía CLI desde el checkout principal: `vercel deploy` sube los
archivos locales y ahí está el `.vercelignore` sin trackear.

**El índice de git es compartido.** Puede haber otra sesión trabajando en el
mismo árbol. Nunca `git add -A`: stagear archivo por archivo y acotar el commit
con pathspecs (`git commit -F msg.txt -- ruta/uno ruta/dos`), o te llevás
puesto lo que stageó la otra sesión.

**Por eso, si venís a escribir código, trabajá en tu propio worktree.** Crealo
apenas arranques, con un nombre que diga quién sos (`acequia`, `webs`,
`chatbot`), y quedate ahí toda la sesión: es una carpeta de archivos y un índice
propios sobre la misma historia de git, así que ya no podés pisar a nadie ni
que te pisen. Al terminar, conservalo si vas a volver.

La excepción es el rol de orquestador —revisar, auditar, coordinar—, que se
queda en el checkout principal y no crea worktree, y cuya rutina está en la
skill `orquestador`. Si ves worktrees viejos de sesiones muertas, avisá antes de
borrarlos: pueden tener commits que no están en `main`.

**El estado de cada frente se lee y se escribe en `TABLERO.md`**, en la raíz.
Es la memoria que comparten las sesiones: ahí están los traspasos, las
decisiones que espera Jonatan y las trampas que no llegaron a este archivo.
Leelo al arrancar, y cuando cerrés un tramo anotalo ahí en el mismo movimiento
que el commit — una transcripción se compacta y se pierde; el tablero no.

**El checkpoint del 70 %.** Cuando tu ventana de contexto pasa el 70 %, parás y
volcás tu estado al tablero antes de seguir: qué quedó a medias, qué sigue, qué
decidió Jonatan y qué trampa encontraste. No cierres la sesión por eso —
seguí trabajando—: lo que importa es que, cuando llegue la compactación, lo que
se pierda ya esté escrito. Si llegás al 85 % y el tramo no cerró, ahí sí se
cierra la sesión y arranca una nueva, que con el tablero no empieza de cero.

Un worktree nuevo **sólo trae lo que está en git**. Le faltan dos cosas y hay
que reponerlas antes de arrancar, desde el checkout principal
(`C:\Arte y Tierra\0. Claude`):

```bash
cp "/c/Arte y Tierra/0. Claude/apps/terreno/.env.local" apps/terreno/.env.local
cp "/c/Arte y Tierra/0. Claude/apps/web/.env.local"     apps/web/.env.local
pnpm install
```

Los `.env.local` están ignorados a propósito y así tiene que seguir: **nunca se
commitean**. Y `pnpm install` deja unos 500 MB por worktree, así que son para
trabajar, no para acumular.

**acequia está detrás de un portón, y por eso devuelve 404.** Desde el
21/12/2026 las tres superficies —`acequia.app`, `app.acequia.app` y
`arteytierra.org/acequia`— no le responden a nadie que no traiga la llave:
**un 404 pelado, sin cuerpo y sin pedir contraseña**, porque un formulario de
contraseña anuncia que hay algo detrás. Si abrís uno de esos dominios y no ves
nada, *no está roto*: así tiene que estar. No lo arregles.

La llave es `PORTON_LLAVE`, cargada en los tres proyectos de Vercel, y es el
interruptor: sin ella no hay portón. Entra una vez por dominio con
`?llave=<la llave>`, queda en una cookie `porton` por un año y se borra de la
URL en el mismo movimiento. El criterio vive una sola vez, en
`packages/config/src/porton.ts`, y la landing `acequia.app` tiene **una copia a
mano** en otro repositorio (`lib/porton.ts`): si difieren, se corrige la
landing. El nombre de la cookie y el del parámetro no pueden diferir nunca, o
la misma llave abre un dominio y no el otro; hay un test de cada lado.

El segundo cerrojo es `PORTON_CUENTAS`: los cinco mails que pueden tener sesión
adentro de la app. Con el portón armado, tener cuenta no alcanza. Había 23
cuentas registradas y las 18 ajenas no habían dibujado un proyecto: entraron una
vez el día del alta y no volvieron. **Ninguno de los dos valores se escribe en
el repo** — los mails son datos personales y el repo estuvo público.

**Lo exento se nombra uno por uno, y lo que cuelga de un prefijo exento se
revisa**: cinco veces el 21/12/2026 la exención agarró de más —el prefijo
pelado, `/auth/` entero, todas las extensiones de imagen en el `matcher`, la
pantalla de al lado y el borrador del informe—, ninguna tiró excepción y las
cinco salieron preguntándole al dominio con `curl`.

Lo exento es `/informe/<token>`, la pantalla que Jonatan le manda a un cliente
a propósito y que ya protege su token —taparla rompería la única función del
producto que mira hacia afuera—, y `/auth/callback`, que contesta un 307 sin
cuerpo y sin el cual una cookie vencida a mitad del rulo de Supabase deja a
alguien trabado. `/auth/nueva-password` **no** está exenta a propósito: servía
una página con marca a quien adivinara dos palabras, y el costo —restablecer la
clave desde una máquina sin la cookie cae en un 404 en blanco— se arregla
abriendo primero el enlace con la llave ahí. **Ni un prefijo pelado ni `/auth`
entero se eximen**: `/informe` sin token devolvía el 404 propio de Next, con el
nombre del producto y el lema adentro, y después `/auth/loquesea` servía la
misma página; las dos veces alcanzaba con adivinar una palabra. Tampoco se
salvan los archivos: el `matcher` dejaba afuera todo lo terminado en `.png`,
`.svg`, `.jpg`, `.webp` o `.ico`, así que cualquier nombre inventado con esa
cola servía la página con marca. Hoy del `matcher` quedan afuera sólo
`_next/static` y `_next/image`, y las dos imágenes que el informe pide de
`public/` se eximen por `/marca/`. La regla vive en
`apps/terreno/lib/porton-rutas.ts` con su test, y hay otro test que lee el
`matcher`, porque una ruta que el `matcher` deja afuera no llega nunca al
portón por más que la función diga que no está exenta. Un tercer test lee
`app/informe/` y falla si aparece un hijo nuevo, porque `/informe/borrador` se
había eximido solo por caer adentro del prefijo: es la vista previa del dueño,
no el informe de un cliente, y contestaba 200 con marca a cualquiera.

**`/mapa` y `/informe/*` están detrás de login.** No se pueden verificar desde
el navegador del agente y no se consultan endpoints de producción. Esas rutas
las valida Jonatan.

**Ninguna clave se escribe en un archivo del repo, ni en `_research/`, ni en un
mensaje de commit, ni en una captura.** La service-role key vive en
`apps/terreno/.env.local`.

## La compuerta, antes de cualquier commit de código

Las tres, en cero. Un commit sólo de documentación está exento.

```bash
pnpm typecheck && pnpm lint && pnpm --filter @arteytierra/terreno test && pnpm --filter @arteytierra/web test
```

`vitest` no resuelve desde la raíz: para correrlo directo hay que pararse en la
app. El `build` también tiene que salir 0 (`next build` en cada app); turbo no
lo corre solo.

Cerrá el ciclo completo sin preguntar en el medio: compuerta → commit → push →
verificar el deploy. Dentro de acequia hay vía libre para modificar lo que haga
falta; lo que nunca se hace solo es tocar paneles de terceros, crear cuentas,
aceptar términos o mover plata.

## Base de datos

Las migraciones se numeran (`0057_nombre.sql`) y son la fuente de verdad del
esquema. **Si aplicás algo a mano por el conector MCP, escribí el archivo en el
mismo movimiento y corregí la versión**: el conector estampa un timestamp
(`20260911013734`) en vez del número, y entonces la base no reconoce el archivo
como aplicado. Ya pasó con tres migraciones seguidas.

Antes de revocar permisos sobre una función, fijate si la usa una política RLS.
`app.is_staff()` y `app.is_admin()` tienen que seguir con `EXECUTE` para `anon`:
las evalúan las políticas de `cms.*` y sin permiso la política no devuelve
falso, **revienta**, y el sitio público deja de mostrar contenido.

## Planes de acequia

Una sola fuente: `packages/config/src/acequia.ts`. Los entitlements, la
vidriera y el trigger de la base leen de ahí y hay un test que compara el SQL
contra esos números. Nunca escribas un precio o un tope en otro archivo.

Semilla (gratis, 1 proyecto) · Personal (7/70, 2) · Profesional (20/200, 10) ·
Estudio (40/400, 10 proyectos × 5 cuentas). Los asientos de Estudio existen
desde el 24/12/2026 y los administra el titular en `/cuenta`: son cinco cuentas
independientes, no cinco personas sobre el mismo proyecto. Si un plan se vende
solo lo decide `selfCheckout`, y es una regla de venta: los webhooks siguen
cobrando y renovando a quien ya lo paga aunque se apague.

Hay un sexto consumidor que este repo no puede vigilar: `lib/plans.ts` de la
landing `acequia.app`, que vive en **otro repositorio**
(`arteytierra/acequia-landing`) y es una copia a mano. Ya se desincronizó. El
contrato completo está en la skill `fuente-unica-de-verdad`.

## Lo que más importa en este código

acequia no falla estrellándose: falla **imprimiendo un número plausible y
equivocado**. Un coeficiente de escorrentía mal puesto no tira una excepción,
sale en el informe y alguien excava una represa con eso. Por eso, en todo lo que
calcule algo físico rige el contrato de la skill `motor-de-calculo`: fuente
citada, unidades explícitas, rango de validez y un test con un caso resuelto de
la literatura. Ver `apps/terreno/lib/README.md`.

## Mapa del territorio

| Dónde | Qué |
|---|---|
| `apps/terreno/lib/` | los motores de cálculo (funciones puras) y el dominio |
| `apps/terreno/app/api/` | proxies server-side a datos abiertos (NASA POWER, SoilGrids, Copernicus, OpenTopoData, WorldCover) |
| `apps/terreno/components/` | paneles de cada análisis + el mapa Leaflet |
| `apps/terreno/hooks/` | estado y orquestación sacados del componente grande |
| `apps/web/lib/terreno/` | el checkout de acequia (Mercado Pago y PayPal) vive acá |
| `packages/config/` | planes, precios, banderas |
| `_research/` | relevamientos y trazabilidad de fuentes; **no es código y no se monta** |

`MapaTerrenoApp.tsx` son ~4.000 líneas y cierra sobre 393 identificadores: el
JSX no se puede partir de forma mecánica. Si vas a tocarlo, leé
`apps/terreno/PLAN-fase1-modularizacion.md` antes.

## Entorno

Windows. **No hay Python, ni `psql`, ni `pg_dump`, ni Docker, ni `gh`.**
`npx vercel@latest` y `npx supabase` sí funcionan y están autenticados. Para la
base, usá el conector MCP de Supabase.

`grep -rn` sobre el repo se come el timeout por `node_modules`: usá `git grep`.

---
name: orquestador
description: La rutina del orquestador de Arte y Tierra — leer el tablero y el estado real de los frentes, repartir trabajo a las sesiones de cada worktree, y cerrar una sesión sin perder lo que sabía. Se activa al arrancar el día, al preguntar qué hay pendiente o en qué anda cada frente, al querer repartir o retomar trabajo entre sesiones, y antes de archivar o cerrar una sesión.
---

# El orquestador

Un rol, no un subagente: **la sesión del checkout principal**
(`C:\Arte y Tierra\0. Claude`), que no crea worktree, no escribe código de las
apps y no compite por el índice de git. Su trabajo es saber dónde está cada
frente, repartir, y llevarle a Jonatan **una lista de decisiones**, no un informe.

La memoria del rol es `TABLERO.md`, en la raíz del repo. Si el tablero y una
transcripción se contradicen, manda el tablero: la transcripción se compacta.

## Al arrancar

En este orden, y sin preguntar en el medio:

```bash
cd "/c/Arte y Tierra/0. Claude" && git fetch && git status --short && git log --oneline -8
```

1. **Leé `TABLERO.md` entero.** Es el estado declarado.
2. **Contrastalo con el estado real**: `git worktree list` y
   `git for-each-ref --sort=-committerdate --format='%(committerdate:short) %(refname:short) %(objectname:short)' refs/heads`.
   Una rama de frente que avanzó más que lo que dice el tablero significa que esa
   sesión trabajó y no anotó: preguntale.
3. **Mirá quién está vivo** con `ListAgents` (sesiones de esta máquina) y
   `list_sessions` (títulos, estado, worktree). `needs_input` es lo urgente:
   hay una sesión trabada esperando a Jonatan.
4. **Mirá las tareas programadas** con `list_scheduled_tasks`: cuáles corrieron
   y si alguien leyó el resultado.
5. Recién ahí escribile a Jonatan. **Una lista corta de decisiones suyas**, cada
   una con lo que cuesta y lo que desbloquea. Lo que podés resolver vos, no se lo
   contás: lo hacés.

No abras cinco sesiones para enterarte. `git log` y el tablero cuentan casi todo.

## Repartir

`SendMessage` con el nombre que da `ListAgents` llega a la sesión del frente. Un
encargo que sirve trae: **qué**, **dónde** (archivo o worktree), **qué no tocar**
y **cómo se sabe que terminó**. Ejemplo:

> Tanda 3 del inglés. En tu worktree, `apps/terreno/lib/textos/en.ts`.
> No toques `pt.ts` ni regeneres `claves.json`. Terminás cuando la compuerta da
> cero y `'en'` sigue fuera de `LOCALES_CON_INTERFAZ`.

Tres reglas que no se rompen:

- **Un frente, una sesión, un worktree.** Si un pedido no entra en ningún frente
  abierto, se abre un frente nuevo — no se le cuelga al que esté a mano. Así se
  llegó a una sesión de 2,88 GB.
- **Nunca le pidas a un par algo que a vos te negaron.** Un permiso denegado se
  le devuelve a Jonatan, no se rodea por otra sesión.
- **Una migración la aplica una sola sesión: la que la escribió.** El 01/01/2027
  Jonatan nos dio el sí a los dos y la 0077 se aplicó dos veces —no pasó nada
  porque era idempotente, y el ensayo de la otra sesión corrió con la migración
  ya puesta, así que no probó lo que creía probar—. Si el orquestador la va a
  aplicar, avisa antes; si no avisó, la aplica quien la escribió, y el
  orquestador verifica después que la fila tenga el número y no un timestamp.

Para saber cuándo una sesión terminó, `SendMessage` con `notify_when_idle: true`.
No preguntes «¿terminaste?» ni consultes `ListAgents` en loop.

## El checkpoint del 70 %

Una sesión no se cierra por llegar a un número de tokens: se cierra cuando cerró
su tramo. Lo que sí se hace por número es **escribir**.

- **70 % de la ventana** → la sesión para y vuelca su estado al tablero. Sigue
  trabajando. Cuando llegue la compactación, lo que se pierda ya está escrito.
- **85 % y el tramo no cerró** → ahí sí conviene cerrarla y abrir una nueva para
  la misma tarea. Con el tablero escrito no empieza de cero: lee y sigue.
- **Tramo cerrado** → se cierra la sesión, en cualquier punto de la ventana.

El orquestador lo vigila: `get_usage` con el `session_id` de cada frente dice
cuánto lleva. Si una pasó el 70 % y el tablero no se movió, pedile el volcado
antes de darle trabajo nuevo. No bajes el umbral de compactación automática para
esto: compactar antes no evita la pérdida, la hace más seguida.

## Cerrar una sesión sin perder lo que sabía

El orden importa. Archivar primero borra el worktree y el scratchpad.

1. **Pedile el traspaso** por `SendMessage`: qué quedó a medias, qué sigue, qué
   decisiones de Jonatan no están escritas en el repo, y qué trampas descubrió.
   Pedile explícitamente que **no commitee ni pushee** por ese pedido.
2. **Rescatá el scratchpad.** Toda sesión larga deja herramientas ahí y se
   pierden. Copiá los scripts —no los volcados de datos— a
   `_research/herramientas/` y anotá que llevan la ruta vieja adentro.
3. **Volcá el traspaso al tablero** y commiteá, acotado con pathspecs.
4. **Verificá que no quede nada sin publicar**: worktree limpio y la rama en el
   remoto. Si hay un stash, fijate de quién es antes de tocarlo.
5. Recién ahí `archive_session`. Es reversible (`unarchive_session`); borrar no.

Si la sesión está trabajando, no la pares: esperá a que quede idle.

## Lo que el orquestador no hace

- **No escribe código de las apps.** Para eso están los frentes, cada uno en su
  worktree y con su índice.
- **No toca paneles de terceros**, no crea cuentas, no acepta términos, no mueve
  plata. Tampoco en nombre de un frente que se lo pida.
- **No decide por Jonatan** lo que está anotado en el tablero como suyo: le
  pregunta una vez, claro, y sigue con el resto.

## Lo que sí cierra solo

Dentro de acequia hay vía libre: compuerta, commit, push y verificar el deploy
preguntándole al dominio (`npx vercel@latest inspect https://app.acequia.app`),
sin frenar en el medio. Documentación, tablero y `_research/` no pasan por la
compuerta.

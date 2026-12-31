# Herramientas de traducción y de compuerta

Scripts que se usaron para montar el portugués y el inglés de acequia y para
correr la compuerta en paralelo. Vivían en el scratchpad de la sesión larga de
acequia, que se borra cuando la sesión se archiva; se rescataron acá el
31/12/2026 tal cual estaban.

**Cada script lleva escrita adentro la ruta del worktree viejo**
(`.claude/worktrees/arranque-acequia-bb4563`). Antes de correr cualquiera,
cambiá esa ruta por la de tu worktree. Los que la toman por argumento
(`falta.py`, `literales.py`) sólo la usan como valor por defecto.

| Carpeta | Qué hay |
|---|---|
| `ingles/` | `sacar.py`, `ver.py`, `ver2.py`, `pares.py`, `armar.py` — arman `en.ts` siguiendo el orden de `pt.ts`. El `pares.json` que usaban se rehace desde `en.ts`, por eso no está acá. |
| `portugues/` | `sumar_pt.py` carga traducciones a `pt.ts`; `faltan.sh` (con `falta.py`, `libfalta.py`, `literales.py`) lista lo que falta traducir; `busca.py` y `emparejar.py` emparejan claves; `envolver.cjs` y `dinamicos.cjs` envuelven literales del JSX. |
| `compuerta/` | `compuerta.sh` corre la compuerta entera en paralelo (5 a 9 minutos); `tc.sh` el typecheck; `ed_web.py`, un editor puntual de `apps/web`. |

No son parte del build ni los corre nadie automáticamente. `_research/` no se
monta.

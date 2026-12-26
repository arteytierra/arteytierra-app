# Cron Jobs

Trece trabajos programados. Todos entran por `/api/cron/<job>` con
`Authorization: Bearer $CRON_SECRET`, y todos pasan por el mismo despachador
(`apps/web/lib/jobs/handlers.ts`, mapa `HANDLERS`).

Los trece horarios viven en **`apps/web/vercel.json` → `crons`** y los dispara
Vercel. `.github/workflows/cron.yml` quedó sólo para correr uno a mano.

Hasta el 26/12/2026 once los disparaba GitHub Actions. Se movieron porque el
repositorio pasa a ser privado y ahí los minutos de Actions se cobran: las
tareas de cada 10 y 15 minutos solas gastaban más que el cupo gratis del mes, y
encima GitHub las salteaba (de unas 290 corridas por día llegaban unas 22).

## Dos límites de Vercel que hay que tener presentes

El plan que usamos (Hobby) acepta **como mucho una corrida por día** de cada
tarea. Con una expresión más seguida no avisa: falla el deploy entero, y el
sitio se queda en la versión anterior con todo aparentemente bien.

Y corre **en algún momento de la hora pedida**: `0 13 * * *` puede ser a las
13:00 o a las 13:59. Entre dos corridas pueden pasar casi 25 horas. Por eso toda
tarea que busca «lo que pasó desde la última vez» toma su ventana de
`apps/web/lib/jobs/ventanas.ts`, donde miden más que eso: con 24 justas, quien
caía en el hueco no recibía su aviso.

`apps/web/tests/unit/tareas-automaticas.test.ts` cuida las dos cosas, y también
que ninguna tarea quede escrita y sin horario. Pasó: cuatro
(`process-webhook-deliveries`, `process-scheduled-deletions`,
`weekly-db-snapshot`, `refresh-recommendations`) estuvieron meses así.

## El secret

`CRON_SECRET` va **en Vercel** (proyecto `arteytierra-app-web`): Vercel lo manda
solo en cada corrida y la ruta `/api/cron/[job]` lo compara. Si falta, la ruta
rechaza todo. También está **en GitHub** (Settings → Secrets and variables →
Actions), con el mismo valor, para correr una a mano desde ahí.

## Los trece

| Job | Cuándo | Qué hace |
|---|---|---|
| `cleanup-expired-newsletter` | diaria 03:00 UTC | Borra suscripciones no confirmadas de más de 14 días. |
| `cleanup-pending-orders` | diaria 06:00 UTC | Marca `cancelled` las órdenes `pending` de más de 48 h. |
| `cart-abandonment-sweep` | diaria 14:00 UTC | Dispara `cart-abandoned` a n8n para carritos sin acción desde hace más de 2 h. |
| `reservation-reminders` | diaria 12:00 UTC | Recordatorio de una reserva confirmada, el día anterior. |
| `monthly-referral-payouts` | día 1, 09:00 UTC | Aprueba las comisiones `confirmed` de más de 30 días. |
| `reindex-search` | domingos 04:00 UTC | Métrica de salud del índice full-text. |
| `live-session-reminders` | diaria 11:00 UTC | Avisos de una clase en vivo: el día anterior y esa misma mañana (a las 8 de Argentina). Idempotente por `reminders_sent`. **Una clase que se programa después de las 8 para el mismo día no recibe aviso.** |
| `process-webhook-deliveries` | diaria 07:00 UTC | Reintenta los webhooks salientes que fallaron (`lib/webhooks-out`), hasta 100 por corrida. La primera entrega no espera a esta tarea: sale en el momento. |
| `process-scheduled-deletions` | diaria 02:30 UTC | **Ejecuta los borrados de cuenta que promete `/privacidad`**: anonimiza a quien pidió baja y ya cumplió el período de arrepentimiento. Hasta 100 por corrida. |
| `weekly-db-snapshot` | lunes 05:00 UTC | Snapshot completo al bucket `backups`. |
| `refresh-recommendations` | diaria 04:40 UTC | `refresh materialized view` de las co-compras que alimentan "quien compró esto…". |
| `acequia-avisos-lluvia` | diaria 10:37 UTC | Le pregunta a acequia qué lluvias grandes vienen y le escribe a quien prendió los avisos en `/bitacora`. Hace falta `AVISOS_CORREO_ENABLED` y `PRONOSTICO_ENABLED` en el proyecto `terreno`: sin ellas acequia contesta que está apagado y la tarea termina bien sin mandar nada. **Termina en error si algún predio quedó sin revisar.** No va en la hora en punto porque lo pide el servicio de pronóstico. |
| `acequia-aviso-cobro` | diaria 13:00 UTC | Avisa del primer cobro, el día anterior, a quien está en prueba. No reenvía: `aviso_cobro_at`. |

## Cómo se agrega un job

1. Escribir el handler en `apps/web/lib/jobs/handlers.ts` y sumarlo al mapa `HANDLERS`.
2. Darle horario en `apps/web/vercel.json`, una vez por día como mucho.
3. Sumarlo a la lista de `.github/workflows/cron.yml` y a la tabla de acá arriba.

Si falta cualquiera de los tres lados, falla `tareas-automaticas.test.ts`.

## Correr uno a mano

Desde GitHub: pestaña Actions → «Cron (a mano)» → «Run workflow» → elegir la
tarea. O desde una terminal que tenga el secret:

```bash
curl -fsS -H "Authorization: Bearer $CRON_SECRET" \
  https://arteytierra.org/api/cron/reindex-search
```

## Lock cooperativo

Cada job toma `app.job_locks` antes de correr. Si llega otro intento dentro del
mismo período —o si un lock quedó colgado menos de 1 h— responde
`200 { skipped: true }`. O sea: una corrida duplicada no hace daño, pero
tampoco avisa fuerte. Para saber si algo realmente corrió, mirar `app.job_runs`.

## Observabilidad

Toda corrida queda en `app.job_runs` con `started_at / finished_at / status /
result / error`:

```sql
select job, status, started_at, finished_at, error
from app.job_runs
order by started_at desc
limit 50;
```

Un job que no aparece nunca en esa tabla es un job que no tiene horario.

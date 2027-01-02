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
| **acequia (app)** | `acequia` · `claude/acequia` | **Sesión activa desde el 01/01/2027**, con el encargo del inglés. Pasos 1 y 2 hechos; el 5 espera al lector, que lo elige Jonatan. El satélite sigue pendiente. |
| **WEBS** | `arranque-arte-tierra-webs-c33984` | Sesión en pausa desde el 28/12. Punta `7db93d03`, mergeada. |
| **Flyers** | `_flyers/.claude/worktrees/arte-tierra-graphic-pieces-e9dc13` | Idle. **6 commits que no están en `main`** — no borrar el worktree. |
| **Video** | `arte-tierra-video-editing-5ca3bf` | Sesión activa. |
| **Chatbot** | `apps/chatbot` | Idle desde el 29/12. |
| **Ideas de Landform** | `landform-planner-ideas-0c4720` | **Terminada el 02/01/2027**: las seis ideas (4, 3, 8, 5, 6 y 7) publicadas. Falta que Jonatan las mire en `/mapa`. |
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
- **El asistente no contesta hasta que haya base** desde el 01/01/2027, decisión de
  Jonatan: clima, relieve, suelo y agua. La regla está una sola vez, en
  `lib/asistente/base.ts`, y la aplican la ruta (422, antes del cupo y del modelo) y la
  pantalla, que dice qué falta y lo abre. «Agua» es captación, represa o riego; la cuenca
  sola no cuenta porque no viaja en el informe y el asistente no la ve. El análisis viaja
  en el pedido: a un cuerpo armado a mano que mienta lo frena sólo el cupo.
- **La guía contesta con texto escrito** desde el 01/01/2027: qué hace cada herramienta
  del paso y qué hacer si algo no aparece, sacado de `lib/guia.ts`, sin modelo y sin
  gastar pregunta. La casilla libre sigue abajo, y ésa sí llama al modelo y cuenta.
- **El panel del asistente se achica, se oculta y se estira** desde el 01/01/2027, pedido
  de Jonatan. Cerrado es sólo el logo, y el logo también se arrastra: tapaba el panel de
  datos satelitales. Con la X se oculta y vuelve con el botón «Guía» que aparece en el pie
  del riel izquierdo, a la vista y no adentro de Ajustes. Abierto se estira de los cuatro
  bordes y las esquinas (288×260 a 720×900), o con Mayúsculas y las flechas desde la
  manija. Recuerda lugar, tamaño y si está oculto; el logo y el panel guardan lugares
  distintos. Lo elegido se guarda sin acotar y se dibuja acotado: si se achica la ventana,
  el panel entra, y al agrandarla recupera su lugar. En el teléfono el logo se mueve y el
  panel abierto queda fijo. **Trampa al probarlo:** el navegador integrado no manda el
  aviso de cambio de tamaño hasta que pinta; sin una captura antes de medir, el panel
  parece salirse de la pantalla y no es cierto. Falta que lo mire Jonatan en `/mapa`.
- **El Asistente del agua se arrastra** desde el 31/12 (`hooks/useVentanaFlotante.ts`,
  que sirve para cualquier otro panel). Se acuerda del lugar entre visitas; de si
  estaba abierto, no: eso nunca se guardó y al recargar arranca cerrado, para no
  tapar el mapa.
- **Las herramientas se rescataron** a `_research/herramientas/` (estaban sólo en
  el scratchpad de esa sesión, que se borra). Leé el `LEEME.md` de esa carpeta:
  cada script lleva escrita la ruta del worktree viejo.
- **El portugués está completo y prendido** desde el 31/12. Falta que lo lea
  alguien del oficio, empezando por el glosario.

### acequia (app) — traspaso del 01/01/2027

La segunda sesión se cerró al 91 % de su ventana, con el tramo cerrado y nada
sin publicar. Lo que hizo: panel arrastrable, semáforo de Keyline, GEM-15, la
guía de primeros pasos, el inglés leído de corrido, el catálogo con lo nuevo y
sus topes, y las migraciones **0075, 0076 y 0077 aplicadas** (la próxima libre
es la 0079).

**Lo único a medias es el satélite**, y arranca por Jonatan:

1. Abrir `/bitacora` con una cuenta Personal o superior y un predio con
   polígono. Tienen que aparecer los dos paneles con fechas y valores: el agua
   (`/api/satelite`) y la vegetación (`/api/satelite/vegetacion`).
2. Si no aparecen: **404** = la bandera no vale `true` exacto, o el deployment
   es anterior a la variable. **«No está configurada todavía»** = falta una
   credencial *o* Copernicus rechazó el token, porque el código contesta lo
   mismo en los dos casos: hay que buscar en el log de Vercel
   `[satelite] el token del CDSE falló con`. **«Rechazó las credenciales»** =
   401/403 de la API de estadística, ya con token. **429** = cuota del mes.
3. Comprobar que una fecha con nubes dice «tapado» y no cero, y contrastar los
   valores con un predio conocido: un espejo que exista, y un techo metálico,
   que se puede confundir con agua.
4. Mirar qué ve una cuenta Semilla en `/bitacora`, que ahora es libre: las rutas
   le contestan 403 y **no está verificado si la pantalla lo explica o tira un
   error pelado**.
5. **Recién ahí el catálogo.** `analisis.satelite` todavía no existe como
   función: hoy las dos rutas piden `analisis.cobertura`. Hay que sumarla en
   `AcequiaFeature`, `ACEQUIA_FEATURES` (personal) y la vitrina, en
   `BENEFICIO_FEATURE` (`lib/entitlements.ts`), en `ROTULO_FEATURE`
   (`lib/guia.ts`), en `pt` y `en`, y pasar las dos rutas a pedirla, con test.
   La salvedad tiene que decir las tres cosas: nubes, 0,1 ha de mínimo y la
   confusión con techos metálicos o nieve. Antes de escribirla, releer
   `_research/fuentes-suelo-clima/global/copernicus-sentinel2-agua.md`.

Además, **cinco cosas que sólo se pueden mirar con sesión real** y que validá
Jonatan: `/mapa` con Semilla en un predio de más de 0,5 ha (candado de
topografía y relieve propio), `/bitacora` con Semilla (contador y aviso del
tope), un informe compartido (el botón de aprobar sólo si el dueño es
Profesional o Estudio), y una respuesta de verdad del asistente — el contador
mensual se probó contra la base, no desde la app.

**La landing tiene el catálogo al día** desde el 01/01/2027 (`a53236c` en
`acequia-landing`), con lo nuevo en portugués, francés e inglés. Cuando cambie
`acequia.ts` se vuelve a correr allá `npm run planes:traer`.

Elección de la sesión, por si Jonatan la quiere cambiar: el contador mensual de
preguntas **se renueva el día 1 en UTC**.

### acequia — terminar el inglés y prenderlo (encargo del 01/01/2027)

El catálogo está entero y leído de corrido, pero **ningún nativo ni nadie del
oficio leyó una línea**. Ése es el único bloqueo real; el código que falta es
poco. En orden:

1. ~~**Sesión — la etiqueta de idioma**~~ **Hecho el 01/01/2027: es `en-US`**, con
   el catálogo pasado a ortografía estadounidense (454 palabras en 406 entradas).
   A la mañana había quedado en `en-GB`; Jonatan lo cambió el mismo día. Ese
   día cambiaron también las palabras que allá son otras (ver «Decisiones tomadas»).
2. ~~**Sesión — las fechas que no reciben el idioma**~~ **Hecho el 01/01/2027.**
   Eran tres: también la de `AprobarEtapa.tsx`, que ve el cliente en el informe
   compartido. `fechasConIdioma.test.ts` cubre todas las pantallas.
   **Y el informe compartido ya no mira el navegador** (01/01/2027): sale en
   `metadatos.informe_idioma`, o en castellano. Cada guardado reescribe los
   metadatos enteros: una clave nueva tiene que entrar en el `useMemo` de
   `MapaTerrenoApp` o el próximo guardado la borra. **Falta verlo con sesión**:
   compartir en portugués, guardar y abrir el enlace en otro navegador.
3. **Jonatan — elegir al lector**: inglés nativo y del oficio.
4. **Afuera — el lector**, y lo mínimo es poco: las siete preguntas del final de
   `_research/GLOSARIO_EN_ACEQUIA.md` y su tabla «Las que engañan»; después un
   informe entero con datos reales; después los paneles de represa, riego y
   pastoreo. **No hace falta leer las 7.300 entradas.**
   **El paquete para mandarle está en `_research/PAQUETE_LECTOR_INGLES.md`**
   (01/01/2027): siete preguntas y un informe entero de un predio inventado.
   **Está listo para mandar**: las nueve capturas de los tres paneles están en
   `_research/paquete-ingles/` y ya no hay nada que borrar. Se sacaron en local,
   sin sesión y sin tocar la base, con una página temporal que le pasaba
   `locale="en"` a `MapaTerrenoApp` y el predio inventado. Sin sesión el relieve
   sale de las teselas Terrarium, no de GLO-30: por eso la represa y el riego del
   informe del paquete se igualaron a lo que muestran las pantallas.
   Generarlo mostró restos en castellano que ninguna prueba veía —rumbos,
   «s.n.m.», «c/8 d», rubros, palabras sueltas—. **Corregidos el 01/01/2027**, y
   el informe del paquete regenerado. Eran siglas y palabras en minúscula, que la
   red de `textos.test.ts` descarta porque se parecen a un id: una tabla con
   rótulos así se declara con `todo: true`. Varios estaban también **publicados
   en portugués** («fornecido», «estruturas», *Longitude* por *Comprimento*). El
   rumbo se guarda en castellano y se traduce al escribirlo; en un aviso va en
   `rotulos`, nunca en `datos`.
5. **Sesión — aplicar las correcciones**, primero al glosario y después al
   catálogo. **Trabado en el 3 y el 4**: sin lector no hay correcciones.
6. **Ver los paneles con resultados en inglés.** Represa, riego y pastoreo, vistos
   el 01/01/2027: apareció y se corrigió la cobertura de la cuenca en castellano
   (también en portugués). Falta el resto de los paneles, con sesión. En local:
   `'en'` en `LOCALES_CON_INTERFAZ` y `ENABLE_LOCALES=pt,en`, sin commitear.
7. ~~**Sesión — prenderlo**~~ **Hecho el 01/01/2027, con el sí de Jonatan**: `'en'` en
   `LOCALES_CON_INTERFAZ` y la etiqueta de `ACEQUIA_LIBRE` en «En castellano, portugués
   e inglés». **Se prendió antes de los pasos 3 a 6**: nadie del oficio lo leyó. **Falta la copia de la
   landing**, que es otro repositorio. Para apagarlo: sacar `'en'` de esa lista.
8. ~~**Jonatan — `ENABLE_LOCALES=pt,en`** en Vercel~~ **Hecho.**

**El riesgo de haberlo prendido sin lector no es técnico.** Es un
término equivocado que se lee bien, en un informe con el que alguien hace una
obra. Y
las unidades son métricas, así que no sirve para vender en Estados Unidos.
Una salida, si Jonatan lo quiere ver ya: prenderlo con las siete preguntas y un
informe leídos, y el resto después.

### Hallazgos anotados y sin arreglar

Ninguno rompe nada hoy; están acá para que no se vuelvan a descubrir.

- **El chat del estudio cierra el pedido con un turno del asistente** («{», para forzar
  el JSON), y según la documentación Sonnet 5 lo rechaza con un 400. El error se ataja,
  así que contestaría siempre el texto de respaldo. Está en
  `apps/web/lib/chatbot/decidir.ts`; es del frente de la web. No se probó contra la API.
- **La landing `acequia.app/en` sigue con ortografía británica** («licence», «enrolment»)
  y la app en estadounidense. Los términos ya son los mismos (*pond*, *watershed*) desde el
  01/01/2027. Pendiente, sin dueño.
- **El informe en inglés y en portugués imprime la ficha del territorio en castellano**, a
  propósito: Jonatan decidió el 01/01/2027 avisarlo al empezar el capítulo y no traducir.
  Son 193.000 palabras por idioma, medidas en
  `_research/RELEVAMIENTO_FICHAS_EN_OTROS_IDIOMAS.md`. Si algún día se traduce, es por
  ficha y cotejando con la fuente.
- `components/SugerenciasPanel.tsx` no lo importa nadie y está en castellano fijo.
- `lib/captacion.ts` redondea cada mes antes de sumar.
- El comparador de represas no toma el precio de `EconomiaPanel`.
- `buscarSitiosRepresa` no calcula cota de derrame.
- El CSV de Finanzas sale con punto decimal.
- Hay una fecha por defecto en UTC.
- `packages/types/src/domain.ts` declara `Locale` aparte — es una segunda fuente.
- Los formularios se vacían cuando falla el envío.
- La sala de clases en vivo se muestra y debería poder ocultarse.
- ~~**Una cuenta Semilla en el satélite ve un error pelado.**~~ **Hecho el 02/01/2027**:
  la bitácora dice qué plan lo trae y enlaza (`lib/faltaPlan.ts`). Cerrado con un test
  que le da a la pantalla lo que contestan las dos rutas de verdad a una cuenta Semilla.
- ~~**`terreno.limite_proyectos()` cuenta sin bloquear**~~ **Hecho el 02/01/2027**: la
  0078 cuenta las altas de una cuenta de a una. Aplicada en producción con el sí de
  Jonatan, ensayada antes y comparada con el archivo. No se probaron dos altas a la vez.
  **Trampa del ensayo:** en la base no hay ninguna cuenta con el cupo lleno, así que el
  primero salió «bien» sin probar el rechazo; hubo que armar el caso en una tabla temporal.

---

## Decisiones tomadas

Fechadas, para que nadie las vuelva a preguntar.

- **A Semilla se le pide, para preguntarle al asistente, sólo lo que puede correr**
  (Jonatan, 01/01/2027): clima, y relieve si el predio entra en la muestra de media
  hectárea. A los planes pagos, los cuatro: clima, relieve, suelo y agua. **El motivo:**
  Semilla no tiene Suelo, ni Captación, ni Represas, ni Riego, y el relieve sólo hasta
  media hectárea; exigirle los cuatro era apagarle el asistente a un plan que lo anuncia
  con quince preguntas por mes. **Descartado:** sacarle las preguntas a Semilla del
  catálogo y de la landing. La regla está en `apps/terreno/lib/asistente/base.ts`.
- **El inglés usa los términos de Estados Unidos** (Jonatan, 01/01/2027, por la sesión
  Orquestador): *pond* y *embankment*, *excavated pond*, *pond basin*, *side slope*,
  *watershed* y *drainage area*, *stationing*, *caliche*, *ground rod*. *Paddock* queda.
  **El motivo:** allá *dam* es sólo el muro, y «dam volume» se lee como tierra y no como
  agua. `palabrasEn.test.ts` prohíbe los viejos. Siguen igual las citas del USDA y
  *tailings dam*. La landing dice lo mismo, salvo *catchment* en las superficies de
  captación de lluvia, que ahí es lo correcto. La segunda tabla de `TERMINOS_EN_EEUU.md` no está decidida.
- **El catálogo no se tocó cuando la guía dejó de gastar, y no es un olvido**
  (01/01/2027): lo escrito de la guía no pasa por la ruta, así que no gasta cupo ni
  tokens; la casilla libre sí le paga al modelo, así que contarla en el tope compartido
  tiene causa. Para que contara sólo el asistente, la guía necesitaría otro tope.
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
- **01/01/2027 — El idioma del informe compartido lo elige el dueño al
  compartir**, con el de su pantalla preseleccionado, guardado en
  `metadatos.informe_idioma` (sin migración). Los informes **ya compartidos, sin
  esa clave, salen en castellano**: Jonatan lo eligió sabiendo que eso le cambia
  hoy lo que ve un cliente con el navegador en portugués. La regla pesa más —no
  se manda un idioma que nadie eligió— y los informes que ya están afuera son
  pocos porque todavía no paga nadie. Se descartó el idioma del perfil del
  dueño, que puede trabajar en castellano y tener un cliente de afuera, y el
  parámetro en el enlace, que no deja registrado qué se mandó.
- **01/01/2027 — El inglés de acequia es estadounidense, `en-US`.** Reemplaza a la
  decisión de la mañana del mismo día, que era británico (`en-GB`). La cambió
  Jonatan, junto con querer prenderlo sin esperar al lector; llegó por la sesión
  Orquestador, **sin motivo registrado**: no lo dijo, no es que se haya perdido. La etiqueta y el catálogo cambiaron juntos, porque declarar un inglés
  y escribir otro es peor que cualquiera de los dos. `palabrasEn.test.ts` ahora
  prohíbe la grafía británica. Las unidades siguen siendo métricas. La landing
  `acequia.app/en` **sigue en británico** (ver «Hallazgos anotados»).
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
  La 0077 está aplicada en producción y comparada con el archivo. La próxima
  libre es la 0079; aplicarla se pregunta.

## Esperando una decisión de Jonatan

Nada de esto avanza sin él. El detalle largo del producto está en
`_research/PENDIENTES_AL_31_12_2026.md`, que al 01/01/2027 tiene **tres
renglones vencidos**: dice que del inglés «sigue el glosario», que la próxima
migración es la 0075 —son la 0079— y que falta cargar el satélite, que ya está.
Acá va lo que cruza frentes.

Lo que desbloquea más, en orden: **abrir acequia** (sacar `PORTON_LLAVE` o sumar
gente a `PORTON_CUENTAS` — mientras siga no hay usuarios, ventas ni pilotos, y
las historias de Instagram enlazan a una puerta tapada), **cobrar** una vez de
verdad, **mandar los 22 mensajes de los pilotos**, y **rotar la service-role key
y volver privado `arteytierra-app`**.

- **`arteytierra.org/acequia`**: dijo que la descartaría si no afecta nada más.
  Sin verificar en qué quedó.
- **DEM**: faltan Noruega, Austria y Portugal. Uruguay ya está en producción.
- **Rotar la service-role key.**
- **Satélite**: la credencial **ya está cargada** (01/01/2027) y el deployment
  nuevo salió. Falta que Jonatan mire la pantalla; los pasos y la tabla de
  errores están en el traspaso de arriba. Su renglón del catálogo se publica
  cuando se compruebe que abre.
- **El lector del inglés**: inglés nativo y del oficio (agua, suelo o ganado).
  Es el único bloqueo real para prenderlo.
- **El lector del portugués**: un brasileño del oficio. En un sentido es más
  urgente que el inglés: el portugués ya está prendido y nadie lo leyó.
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
3. **Tormenta animada con y sin obras** — **hecho el 02/01/2027.** Botón «Tormenta»
   en la Vista 3D: la lluvia de diseño del predio cae en un día, los cursos se
   engrosan, las obras se llenan, y queda un número: cuánta agua se queda. Cuenta
   los swales trazados y la represa calculada; el motor es `lib/tormentaPredio.ts`.
   Visto en local con zanjas y espejo de prueba; **falta que Jonatan lo mire en
   `/mapa`** con obras de verdad. Lo que hay que saber:
   - **Cuánta agua tiene la represa al empezar no se sabe** y cambia el número: se
     elige en el panel (vacía, a la mitad, llena) y arranca en la mitad.
   - **No cuenta el agua que entra de los vecinos.** Si una ladera de afuera
     descarga en una obra, el número queda alto. Lo dice el pie.
   - De un swale cuenta sección por largo, no su `volumen_m3`, que es lo que
     intercepta la franja aunque no le quepa.
   - **Con el relieve puesto, MapLibre no redibuja una línea si sólo cambia su
     `feature-state`**: el estado estaba bien cargado y no se veía nada. Hay que
     ir por `setData`. La 8 va a tropezar con lo mismo.
   - Los trazos no llevan hora ni caudal a propósito: cada media hora de lluvia se
     dibuja como si recorriera el predio entera en esa media hora.
4. **Seguir el agua en 3D y en perfil** — **hecho el 02/01/2027.** La Vista 3D
   drapea escorrentías (si la capa está prendida en el plano) y cuencas, y con
   «Seguir el agua» un toque dibuja el recorrido, con el perfil al pie y un punto
   que lo recorre. El motor es `lib/recorridoAgua.ts`; las escorrentías van en su
   propia fuente (`v-agua`) para que la idea 3 las anime. No dice caudal, ni
   velocidad, ni aporte: la grilla se recorta cerca del predio. Visto en local
   sobre teselas Terrarium; **falta que Jonatan lo mire en `/mapa`**. Trampas:
   - **El relieve que se ve en 3D no es el de los cálculos**: son teselas
     Terrarium, aunque el pie decía GLO-30 o el nacional. Ahora lo aclara. Una
     línea puede no calzar con el valle dibujado. Importa para la 8: un pelo de
     agua a una cota de GLO-30 sobre esa malla queda corrido.
   - **El D8 sin rellenar se corta en cada hoya** (12 en 2,9 km de prueba). El
     recorrido las cruza por donde desbordan y las cuenta; no se sabe desde acá
     si son bajos o ruido.
5. **Mapa de humedad topográfica (TWI)** — **hecho el 02/01/2027.** En Capas →
   Topografía, «Dónde se junta la humedad»: de ocre a azul, lugares del mismo predio
   comparados entre sí. Abajo salen los avisos y lo que la ficha de la ecorregión
   dice de los bajos, tal cual está escrito. Motor en `lib/humedadTopografica.ts`.
   Visto en local: el azul sigue los arroyos de la cartografía; **falta que Jonatan
   lo mire en `/mapa`**. Lo que hay que saber:
   - **Un predio casi llano con GLO-30 no se dibuja**: abajo de 3,4 m de desnivel el
     modelo no separa un bajo de su propio error. Lo dice con los dos números.
   - **No sale ningún valor del índice**, sólo el orden: cambia con la celda.
   - **El borde de la grilla es donde el método se equivoca**: si el agua no puede
     salir por el borde bajo corre pegada al marco, y el error contra el plano
     publicado se multiplicaba por cinco. Se prolonga el terreno una celda.
   - El plano de prueba da 0,09 a 0,11 de error contra 0,076 a 0,086 publicado; el
     paper no dice en qué punto de la celda toma la cota. Los tres repartos de agua
     resueltos sí dan exactos.
   - **Sólo 11 de los 66 saberes de las fichas nombran un lugar húmedo**; en las demás
     ecorregiones esa caja no aparece. Se buscan por palabra: uno nuevo que diga
     «pajonal húmedo» no entra solo.
6. **Trazado manual a pendiente fija, exportable a GPX** — **hecho el 02/01/2027.** En
   Caminos, «Línea a pendiente fija»: se pone la pendiente, se tocan arranque y destino
   y la línea queda como un camino más. Motor en `lib/trazaPendiente.ts`. Visto en
   local; **falta que Jonatan lo mire en `/mapa` y abra un GPX en su GPS**. Lo que
   hay que saber:
   - **El GPX se baja con cualquier relieve, y dice para qué alcanza en el nombre del
     trazo** («Reconocimiento, no estacar · Canal · 0,5 %»), que es lo único que muestra
     un GPS de mano. Con qué relieve se trazó va en la descripción. Sólo con relevamiento
     propio de 3 m o menos dice «Replanteo de obra».
   - **No lleva cotas del modelo**: cada punto dice cuánto más abajo que el arranque va,
     que es lo que se lleva con el nivel y no depende del relieve.
   - El destino dice para qué lado, no obliga: si a esa pendiente no llega, avisa a
     cuántos metros pasa. Optimizar el camino por crestas le saca la pendiente fija.
   - Pide el plan de las demás descargas (`export.gis`).
   - De paso: un predio con «&» en el nombre daba un GPX y un KML que no se abrían.
   - **Trampa de la compuerta: los tests de la web corridos junto con lint y typecheck
     dan fallas que no existen.** Van solos.
7. **Pines del modelo como pendientes de la bitácora** — **hecho el 02/01/2027.** Los
   cruces de agua, las represas sugeridas y el keypoint que la app pone en el mapa salen
   en `/bitacora` como «Para ir a ver después de la lluvia», cada uno con qué mirar.
   «Anotar lo que vi» abre el formulario con el lugar puesto. Cualquier pin se marca o
   se desmarca al editarlo. Reglas en `lib/irAVer.ts`, sin migración: viven en
   `metadatos.pines`. Visto en local con datos de prueba; **falta que Jonatan lo mire
   con un proyecto suyo**: la lectura de los pines desde la base no se pudo probar sin
   sesión. Si fallara, la bitácora abre igual y la lista no aparece. Lo que hay que saber:
   - **Nadie tilda nada**: un punto está visto cuando hay una anotación a 50 m o menos,
     de ese día en adelante. Borrarla lo devuelve a la lista. Una anotación vale para un
     solo punto, el más cercano.
   - **Los pines puestos antes de hoy no entran solos**: hay que marcarlos, y quedan con
     la pregunta general.
   - Hay que guardar el proyecto para que aparezcan: la bitácora lee lo guardado.
   - En Semilla cada punto visto gasta una de las 20 anotaciones.
   - **Repetir un análisis deja otro pin arriba del anterior**, pendiente desde ese día. Si
     después se anota ahí, quedan vistos los dos; una visita de antes no vale para el nuevo.
8. **Llenado de la represa en el tiempo** — **hecho el 02/01/2027.** «Llenar la
   represa» en la Vista 3D: en cuántos meses se llena recién hecha y vacía, según
   el mes en que se termina la obra, o cómo le va en un año cualquiera; el agua sube
   mes a mes sobre el terreno. Motor en `lib/llenadoRepresa.ts`, con el mismo
   balance que el panel. Visto en local con una represa de prueba; **falta que
   Jonatan lo mire en `/mapa`**. Lo que hay que saber:
   - **Los proyectos guardados antes de hoy muestran el botón apagado** hasta que se
     abra la pestaña Represa: la simulación no guardaba con qué se había hecho.
   - Son meses promedio repetidos: un año seco tarda más. Lo dice el pie.
   - **El agua se pinta sobre el terreno y no como un plano a su cota**: el relieve que
     se ve no es el de la cuenta, y un plano quedaría corrido. Si el relieve cargado
     no da la misma represa (más de 1,5 veces de diferencia) no se dibuja y se avisa.
   - Los tres modos del agua pasaron a una columna abajo de «Cerrar»: en la barra de
     arriba ya no entraban.
   - Al preguntarle al dominio, comparar la **fecha** del deployment con la del
     commit: que el id haya cambiado no alcanza, puede ser otro anterior.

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

- **La puerta del asistente le cree al pedido.** El análisis viaja en el cuerpo, así que
  uno armado a mano que mienta pasa `faltaParaPreguntar` y lo frena sólo el cupo. Con
  cinco cuentas es teórico; el día que acequia se abra, deja de serlo.
- **Un mensaje de error que invita a reintentar algo que nunca va a andar multiplica
  las llamadas fallidas y esconde el problema real.** El 01/01/2027 caducó la clave del
  asistente (401) y la pantalla decía «Probá de nuevo»: fueron tres intentos y tres
  códigos para una sola falla. Antes de escribir «probá de nuevo», preguntate si
  reintentar puede andar. El criterio del asistente y de la guía está en
  `lib/asistente/falloDelModelo.ts`: 401, 403 o clave sin cargar dicen «fuera de
  servicio»; lo demás, que se reintente.
- **El caché de la API de Claude falla callado.** Si el texto fijo cambia un byte, o es
  más corto que el mínimo **del modelo que corre**, la respuesta llega igual y se paga
  entera. El mínimo es 512 tokens en Haiku 5.5, 1.024 en Sonnet 5 y **4.096 en Haiku 4.5**.
  Con `escritos=0` en todas, es el mínimo; con escritos y sin leídos, cambió el texto. El
  02/01/2027 las cuatro preguntas de Jonatan dieron cero y cero: eran ~3.100 tokens de
  instrucciones, y el modelo que corre es Haiku 4.5. Ahora se marca también la conversación y el log dice
  `modelo=`. Se comprueba haciendo dos preguntas seguidas, en menos de cinco minutos, y
  buscando `[ia] cache` en el log de Vercel del proyecto `terreno`: en la segunda,
  `leidos` tiene que ser mayor que cero. Lo que lo rompía en el asistente era la hora de
  `informe.fecha`, que cambia cada vez que se rearma el informe; ahora va sólo el día.
  **Comprobado el 02/01/2027** con dos preguntas de Jonatan: `leidos=0 escritos=5913` y,
  dos minutos después, `leidos=5913 escritos=484`. El log de Vercel se guarda una hora:
  `npx vercel@latest logs runtime --scope jonatan-ayt --project terreno -e production
  --since 59m --json -q 'requestPath:*asistente*'`.
- **El contrato del asistente prometía un catálogo que el contexto no le daba.** Le
  preguntaron qué plantar y mandó a dibujar la huerta: no tenía ecorregión, ni especies,
  ni clima futuro. Desde el 02/01/2027 los arma `lib/asistente/territorio.ts`. Antes de
  corregir cómo contesta, leer el prompt **armado** y ver si tiene con qué. Sigue afuera
  el saber con polígono propio, que pide el país a otro servicio.
- **De Sonnet 4.6 en adelante la API contesta 400 si el último turno es del asistente.**
  El del sitio agregaba uno con `{` para forzar el JSON, y por eso devolvía siempre el
  texto de emergencia. Arreglado el 02/01/2027 en `apps/web/lib/chatbot/decidir.ts`, que
  también usan WhatsApp, Messenger e Instagram. Probado con respuestas de mentira: una
  pregunta de verdad espera a que **Jonatan cargue `CHAT_SITIO_ENABLED`** en Vercel. El
  orquestador vio el 02/01/2027 que no existe en producción, y sin ella el chat no se dibuja.
- **Los grises de 8, 9 y 10 px van en `text-ink-700/75` o más oscuros**, en toda acequia
  (903 corregidos el 02/01/2027; `paleta.test.ts` no deja volver atrás). Faltan nueve de
  8 y 10 px en `TormentaDock` y `LlenadoDock`, que esperan que Jonatan las mire: después
  se corrigen y se borra esa excepción del test. Los tonos de arcilla y musgo con opacidad
  no se revisaron.
- **Sonnet 5 contesta 400 si le mandan `temperature`**, y `askClaude` la mandaba siempre:
  con la clave renovada el asistente iba a seguir sin contestar. Se sacó el 01/01/2027.
- **Un parámetro de la API que la tarea no pide no se toca.** El 01/01/2027 el encargo
  era cachear, y el mismo commit (`2ca96a75`) agregó `effort`: el modelo configurado no
  lo acepta («This model does not support the effort parameter») y el asistente dejó de
  contestar en producción. `ANTHROPIC_MODEL` pisa el modelo por defecto del paquete, así
  que la documentación del modelo por defecto no dice qué corre: lo dice la API. Un
  cambio en la forma del pedido va en su propio commit, avisado antes. `temperature`
  también salió por documentación y no por haberla visto fallar; no se repuso porque un
  pedido sin ella lo aceptan todos.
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
- **El conector MCP de Supabase no siempre corre SQL.** En algunas sesiones sólo
  trae cuadernos y diagnósticos. El camino que anda es el CLI:
  `npx supabase db push --remote` (pide `--yes`, y el sí de Jonatan para *esa*
  migración), `migration list --remote` para ver qué está aplicado y
  `db query --remote --read-only` para leer. El CLI además estampa la fila con
  el **número** del archivo, así que no deja la deriva del timestamp.
- **Antes de ensayar una migración, mirá cuál es la última aplicada.** Un ensayo
  sobre una base que ya tiene el cambio no prueba nada: parece que pasó.
- **Después de un push, mirá la hora de creación del deployment.** El primer id
  «nuevo» puede ser de un commit anterior. `_research/herramientas/compuerta/dominios.sh`
  espera a que los dos dominios cambien de verdad.
- Un archivo nuevo con `t()` se suma a la lista de
  `tests/unit/estetica/textos.test.ts`, y sus textos van en `pt` y `en`. Ahí un
  `console.warn` escrito como oración también falla.
- **`MapaTerrenoApp.tsx` va por 4.190 líneas y el test corta en 4.200.** Lo
  próximo que se sume tiene que ir afuera.
- `git add` con `[token]` en la ruta pide `--literal-pathspecs`.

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

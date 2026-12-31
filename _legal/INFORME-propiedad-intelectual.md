# Cómo se protege acequia

Informe y paso a paso. Titular: Jonatan Gabriel Palma, persona humana, 100 %.
Fecha: 24 de octubre de 2026; revisado el 31 de diciembre de 2026.
Versión de la obra depositada: la etiqueta `v1.2` de git.

---

## 1. La patente no va, y conviene saber por qué

El **art. 6 de la Ley 24.481** dice qué *no es* una invención. El inciso c)
excluye por nombre «los programas de computación». El inciso a) excluye «los
métodos matemáticos». Acequia cae en los dos: es un programa que aplica
métodos matemáticos. El INPI tiene además un anexo de sus Directrices de
Patentabilidad dedicado a programas de computación y es de las oficinas más
estrictas de la región: no admite la figura de «invención implementada por
computadora» que sí usan Europa y Estados Unidos.

Hay un segundo motivo, independiente del legal y más de fondo: **aunque el
software fuera patentable, no pasaría el requisito de novedad del art. 4.**
Todo lo que acequia calcula es literatura publicada, y lo es por diseño —el
contrato de los motores de cálculo exige fuente citada y un test contra un
caso resuelto de la literatura. Curve Number es USDA 1954. Hargreaves, 1985.
Köppen-Beck es un dataset publicado. Keyline es Yeomans. Eso es arte previo.

Lo nuevo de acequia no es ninguna fórmula: es la **integración** —resolver
cuarenta fuentes abiertas por coordenada y que salga un informe coherente— y
la ingeniería de haberlo hecho. Eso lo protege el derecho de autor.

Y un dato de tiempo ya jugado: en Europa la novedad es absoluta, sin período
de gracia. `app.acequia.app` está público. Aun si hubiera habido algo
patentable, la publicación ya quemó esa puerta.

**Entonces no se abre ningún expediente de patente.** Lo que sigue son los
dos trámites que sí corresponden, más lo que no se tramita y ya está hecho.

---

## 2. Qué se hace, cuánto cuesta, en qué orden

| | Trámite | Organismo | Costo | Estado |
|---|---|---|---|---|
| A | Depósito de obra inédita de software | DNDA | $1.400 | **Listo para presentar** |
| B | Marca «acequia», clase 42 | INPI | pagado | **Concedida el 30/10/2026** |
| C | Aviso de copyright y reserva en el repo | — | $0 | **Hecho** |
| D | Secreto comercial (Ley 24.766) | — | $0 | **Hecho en parte** |

**B ya está.** No una marca sino dos: la denominativa «ACEQUIA» (registro
N.º 3.978.600) y la mixta (registro N.º 3.976.649), las dos en clase 42,
concedidas el 30 de octubre de 2026 y vigentes hasta el 30 de octubre de 2036.
El detalle, los vencimientos y la declaración jurada de uso están en el
Anexo II de `_legal/licencia-software-y-marca.md`.

Queda **A**, que no corre ninguna carrera pero cuesta $1.400 y lleva una
tarde, y es el único de los cuatro que todavía depende de que vos salgas a
hacer algo.

---

## 3. Trámite A — Depósito en custodia en la DNDA

**Estado al 31/12/2026: expediente iniciado y pago hecho; falta entregar el
ejemplar.** `EX-2026-112886704- -APN-DNDA#MJ`. El soporte está armado en la
versión `v1.2` y lo presenta Bianca en Moreno 1230; el plazo vence a fines de
febrero de 2027. El paso a paso de ella está en
`C:\Arte y Tierra\Acequia\registro de marca\deposito de obra inedita de software\INSTRUCCIONES-PARA-BIANCA.txt`
y la versión técnica en `ENTREGA-DNDA-en-persona.md`.

Protege el **código fuente** con fecha cierta del Estado. Dura 3 años,
renovable por 3 más dentro de los 30 días **posteriores** al vencimiento. Si
no se renueva, se destruye (Decreto 972/2024).

Todo lo que sigue —arancel, datos bancarios, requisitos del sobre,
direcciones— lo releí el **21 de noviembre de 2026** en las dos páginas
oficiales, que son las que explican el trámite completo:

- **La ficha del trámite**, que es la que hay que leer:
  <https://www.argentina.gob.ar/servicio/deposito-en-custodia-de-obra-inedita-software>
- **El listado de receptorías del interior**:
  <https://www.argentina.gob.ar/justicia/derechodeautor/receptorias>

### Lo que ya está armado

Hay **dos versiones del soporte** preparadas, cada una en su carpeta de
`_legal/deposito/` (esa carpeta está fuera de git: no se commitea nada de
esto). Depositás una sola:

| Carpeta | Cuál es | Commit | Archivos | Fecha de la versión |
|---|---|---|---|---|
| `v1.2/` | **la que se deposita** | `a39a044`, etiqueta `v1.2` | 2.001 | 31/12/2026 |
| `v1.1/` | la de noviembre, con la que se inició el expediente | `4a28534`, etiqueta `v1.1` | 1.690 | 21/11/2026 |
| raíz | la de octubre | `7d975f8`, etiqueta `v1.0` | 1.570 | 24/10/2026 |

El depósito dura tres años y protege *la versión que depositás*, así que va la
más completa: la `v1.2`. Las otras dos quedan ahí por trazabilidad; no las
borres hasta que el trámite esté cerrado.

**La versión depositada no coincide con lo que dice el documento de
referencia, y está bien que así sea.** El expediente se inició el 22/11/2026
con la obra en `v1.1`, y de ahí viene la cadena `ACEQUIA-V1.1-4A28534` que
quedó estampada en la carátula variable. Entre ese commit y el que se deposita
hay un mes y diez días de trabajo: el portón, los asientos de Estudio, el
pronóstico con avisos, el espejo de agua por satélite, el portugués completo,
las esquinas del muro en diagonal. Son **311 archivos y unas 74.400 líneas
más**. Depositar la `v1.1` para que el número «cierre» sería dejar todo eso
afuera de la custodia por un prurito de nomenclatura.

El documento de referencia **no se toca**: es el identificador con el que la
Dirección vincula el expediente y su renovación a los tres años, no un número
de versión, y cambiarlo exigiría una subsanación por TAD. Lo que sí hice fue
que el soporte lo diga expresamente: la declaración, el manifiesto y el
`LEEME-SOPORTE` consignan las dos cosas por separado —el identificador
registral `ACEQUIA-V1.1-4A28534` y el commit realmente depositado
`a39a044`— con un párrafo que explica por qué difieren. Así el sobre no se
contradice con la carátula pegada por fuera.


Cada carpeta tiene los mismos cuatro archivos, y son los cuatro que van al
pendrive, nada más:

| Archivo | Qué es |
|---|---|
| `acequia-fuente-v1.2.tar.gz` | 35 MB. El código fuente completo de la obra. |
| `MANIFIESTO-v1.2.txt` | SHA-256 de cada uno de los 2.001 archivos, más el del tarball y las exclusiones declaradas. |
| `DECLARACION-DE-AUTORIA.txt` | Declaración de autoría y titularidad. **Completa: no le falta ningún dato.** |
| `LEEME-SOPORTE.txt` | Qué hay en el pendrive, para quien lo abra. |

El SHA-256 del tarball está escrito en tres lugares del soporte —el
`MANIFIESTO`, el `LEEME-SOPORTE` y la `DECLARACION`— y verifiqué que los tres
coinciden entre sí y con el archivo. Ese es el número que te deja probar,
dentro de tres o de diez años, que el archivo que se abre es exactamente el
que depositaste. No lo copio acá para que no queden dos versiones del dato: el
que vale es el del soporte.

En la v1.2 el comprimido es, byte por byte, el árbol del commit `a39a044`, y
cada hash del inventario corresponde al archivo **tal como está adentro del
`.tar.gz`**. El inventario se construyó extrayendo el comprimido y hasheando
los 2.001 archivos uno por uno. Eso quiere decir que cualquiera puede repetir la
verificación sin acceso al repositorio.

**Qué dejé afuera del depósito, y por qué.** Dos cosas, ambas declaradas en el
MANIFIESTO para que el depósito sea internamente honesto:

- `supabase/1/` — el binario de la CLI de Supabase. **Son 123 MB de software
  de terceros bajo licencia MIT, Copyright (c) 2021 Supabase, Inc., que están
  commiteados en el repo.** Depositarlo sería presentar obra ajena como
  propia. (Aparte: eso también habría que sacarlo del repo. Ver §7.)
- `apps/web/public/` — las fotos y el video **ya publicados** en
  arteytierra.org. No son software y no son inéditos; meterlos en un depósito
  de «obra inédita» es contradecir la declaración.

**Y una cosa de terceros que sí entra, declarada como tal.** Los tres GeoTIFF
de `apps/terreno/datos/koppen/` —el mapa climático Köppen-Geiger de 1 km,
35 MB— están adentro del depósito, porque la app los lee del disco y sin ellos
el código no se entiende completo. Son de Beck y otros, *Scientific Data* 10,
724 (2023), bajo **CC BY 4.0**, que autoriza expresamente redistribuirlos y
usarlos comercialmente con atribución. La declaración los identifica uno por
uno, dice que no son obra tuya, y el punto 5 reserva la salvedad: jurás ser
autor único *con excepción* de lo listado en el punto 4. Sin esa aclaración
estarías declarando como propio un mapa que no lo es.

### Paso a paso

**1. Elegí la versión**
`v1.2`, que es el estado de la obra al día de la entrega del soporte. Los
cuatro archivos que vas a copiar son los de `_legal/deposito/v1.2/`, con copia
lista en `C:\Arte y Tierra\Acequia\registro de marca\deposito de obra inedita de software\pendrive\`.
No hay nada que completar en ninguno: la
declaración ya tiene tu CUIT, estado civil, domicilio y teléfono cargados
desde el 29 de octubre.

**2. Pagá el arancel: $1.400**
La ficha oficial dice «$1400.00 — Tasa incluida». Depósito o transferencia a:

```
Beneficiario : Fondo Cooperador Ley 23.412 DNDA-CESSI
CUIT         : 30-65309254-3
Alias        : CAMARACESSI
CBU          : 0140019901401901247953
Banco        : Provincia de Buenos Aires, cuenta corriente 12479/5
Importe      : $1.400
```

Guardá el comprobante en PDF o imagen: se sube en el paso 4. El monto lo
confirmé hoy en la ficha oficial, que no publica fecha de vigencia del
arancel; si pasan meses hasta que lo hagas, volvé a mirarlo antes de
transferir.

**3. Grabá el pendrive**
Copiá los cuatro archivos de `_legal/deposito/v1.2/` a un pendrive. Nada más:
sólo esos cuatro. La ficha acepta «cualquier soporte» y da como ejemplos CD,
DVD o pendrive, así que el pendrive sirve.

**4. Iniciá el expediente en TAD**
Entrá a `tramitesadistancia.gob.ar` con tu Clave Fiscal de AFIP y buscá
**«Depósito en custodia de obra inédita software»** (es el trámite id 534).
Subí el comprobante de pago y cargá los datos.

Los datos que pide por cada autor o titular son exactamente estos, y **los
tenés todos en el punto 1 de la `DECLARACION-DE-AUTORIA.txt`**, que es el
archivo que no se versiona justamente porque lleva tus datos personales:
nombre completo, CUIL, nacionalidad, estado civil, correo, teléfono,
domicilio y porcentaje de titularidad —100 %—. Copialos de ahí y no los
tipees de memoria: tienen que coincidir con la hoja que firmás.

**«Documento de referencia» es un campo libre y es importante.** El
formulario lo pide arriba de todo y avisa: «Dato para identificación
registral. Debe utilizar el mismo número tanto para el depósito como para la
renovación». Lo elegís vos. El valor declarado es:

```
ACEQUIA-V1.1-4A28534
```

Está anotado en el punto 2 de la declaración y en el `LEEME-SOPORTE`, así que
dentro de tres años sale del pendrive y no de la memoria. Si al renovar ponés
otro, el sistema no vincula la renovación con este depósito.

**Dos trampas del formulario**, vistas en la carga del 22/11/2026: Chrome
autocompleta «Tercer nombre» y «Segundo apellido» duplicando los otros
campos. Los dos tienen que quedar **vacíos** — primer nombre Jonatan, segundo
nombre Gabriel, primer apellido Palma, nada más—. Y el título va en
minúscula, `acequia`, como en la declaración y como está concedida la marca.
Lo que cargues acá tiene que coincidir con la hoja que firmás.

El sistema te devuelve un **número de Expediente Electrónico** y **dos
carátulas** en PDF: la **carátula de expediente** y la **carátula variable**.
Son dos hojas que genera el propio TAD con el número de expediente, tus datos
y el trámite; no las escribís vos, se descargan y se imprimen. Imprimí las
dos: son las que la DNDA usa para encontrar tu expediente electrónico cuando
le llega el sobre, y por eso van **por fuera**, pegadas o engrapadas al sobre
cerrado, nunca adentro. Si van adentro, el sobre llega sin identificación y no
se puede vincular al expediente.

**Confirmado el 22/11/2026 a las 02:29.** El expediente es:

```
EX-2026-112886704- -APN-DNDA#MJ
```

(El doble guion y el espacio son parte del número tal como lo estampa GDE; así
va escrito en todas partes.) TAD devolvió cinco PDF, guardados en
`C:\Arte y Tierra\Acequia\registro de marca\deposito de obra inedita de software`
y renombrados por para qué sirve cada uno:

| Archivo | Qué es | Qué se hace con él |
|---|---|---|
| `1-CARATULA-EXPEDIENTE…` | Carátula del expediente, `PV-2026-112886705` | Se imprime y va **por fuera** del sobre |
| `2-CARATULA-VARIABLE…` | Carátula variable, `RE-2026-112886706`: la que repite todos los datos cargados de la obra y del autor | Se imprime y va **por fuera** del sobre |
| `3-CONDICIONES-plazo…` | Condiciones del trámite, `RE-2026-112886587`. **Es una intimación con plazo**, no un formalismo | Se lee y se archiva. Ver el plazo abajo |
| `4-COMPROBANTE-DE-PAGO…` | Comprobante del arancel, `DOCFI-2026-112886590` | Se archiva. Ya está dentro del expediente |
| `5-PASE-INTERNO…` | Providencia de pase a la oficina de Obras Inéditas, `PV-2026-112886707` | Nada: es movimiento interno de la DNDA |

Las dos carátulas son los archivos 1 y 2. El 1 es la hoja de cabecera del
expediente; el 2 es la que lleva el título, el documento de referencia y tus
datos.

**El plazo real son 60 días hábiles administrativos.** El archivo 3 lo dice
expresamente, por los artículos 1.º y 2.º de la Disposición D.N.D.A. N.º 1/2018:
desde notificada esa medida —el 22 de noviembre de 2026— tenés sesenta días
hábiles para **entregar el ejemplar de la obra**. Si no llega, el artículo 3.º
habilita a mandar el expediente a guarda temporal **sin otorgar el registro**, y
el arancel pagado se pierde con él. Sesenta hábiles, con el 8 de diciembre,
Navidad, Año Nuevo y carnaval en el medio, caen alrededor de **fines de febrero
de 2027**; no conviene calcularlo al día: el sobre se despacha ahora y el plazo
deja de ser un problema.

**Un detalle que quedó en la carátula variable.** El PDF `2-CARATULA-VARIABLE`
sigue trayendo «Tercer nombre: Jonatan» y «Segundo apellido: Palma» —el
autocompletado de Chrome—, y la descripción breve se cortó a mitad de palabra
(«Lo anoto tambi»). No invalida nada: el nombre legal sale de la carátula de
expediente y del CUIT, que están correctos (PALMA, JONATAN GABRIEL, DU
33.402.098), y la descripción no es un dato registral. Pero si en algún momento
la DNDA te manda una tarea de subsanación por TAD, es ahí donde se corrige.

**5. Armá el sobre**
Sobre de **papel madera, tamaño A4 como mínimo**. Adentro: el pendrive y la
hoja de la declaración de autoría firmada de puño y letra —antes de cerrar,
completá a mano «Lugar y fecha» y firmá al pie, sobre la aclaración—.

Cerralo y **firmá sobre los puntos de cierre**: la ficha lo pide
expresamente, la firma tiene que cruzar el pegado y es lo que prueba que el
sobre no se abrió.

Por fuera va, textual de la ficha, «título y nombre completo de el/los
autores, el/los coordinadores y/o los titulares». O sea dos cosas:

```
acequia  (v1.2)
Jonatan Gabriel Palma
EX-2026-112886704- -APN-DNDA#MJ
```

**El título de la obra es «acequia», no «Arte y Tierra».** Arte y Tierra es el
nombre de tu estudio: no es autor, no es titular y no es una persona jurídica.
El autor y titular sos vos, persona humana, al 100 %. Corregí esto en los tres
archivos del soporte el 21/11/2026: donde decía «Arte y Tierra - plataforma
acequia» ahora dice `Titulo: acequia`, con el subtítulo «plataforma de
análisis de territorio y diseño regenerativo» y la aclaración de que el
soporte lleva el monorepo entero —acequia más arteytierra.org—, del mismo
autor. Eso último conviene que esté dicho: en el pendrive viaja también el
código del sitio del estudio, y el depósito tiene que describir lo que
realmente contiene.

Y por fuera, además, las **dos carátulas** del paso 4.

**6. Presentalo**
- **En persona, en CABA — es la vía elegida:** Moreno 1230, mesa de entradas,
  lunes a viernes de 9:30 a 14:30. Puede ir cualquier persona, no hace falta
  que vayas vos; lo lleva Bianca. Se pide constancia de recepción con sello y
  fecha, y se le saca una foto antes de salir del edificio.
- **Por correo, la alternativa descartada:** el sobre de papel madera cerrado
  **más las dos carátulas** se meten dentro de **otro sobre**, y ese segundo
  sobre se despacha a:

  ```
  Direccion Nacional del Derecho de Autor
  Moreno 1228
  C1091AAZ - Ciudad Autonoma de Buenos Aires
  ```

  (La ficha da 1230 para la presentación personal y 1228 para el correo
  postal; así figura, no es un error de transcripción mío.) Mandalo con
  seguimiento y guardá el número: es tu prueba de despacho.

- **Desde Córdoba, lo que hay de cerca.** La DNDA tiene receptorías en el
  interior, pero en la provincia de Córdoba el listado oficial muestra **una
  sola**, y no está en la capital: el **Instituto de Extensión de la
  Universidad Nacional de Villa María** —Oficina de Propiedad Intelectual,
  Santiago del Estero 1365, Villa María, tel. (0353) 453-9116,
  agiordano@unvm.edu.ar—. **Ojo con esa entrada:** otras receptorías del
  listado dicen «Tramita obra inédita no musical» y ésta dice sólo «Brinda
  asesoramiento general». O sea que **no está claro que reciba el depósito**;
  habría que llamar y preguntar antes de manejar las dos horas y media desde
  San Marcos. Desde San Marcos Sierras, salvo que por teléfono te confirmen
  que Villa María lo recibe, **el camino práctico es el correo postal**: te
  ahorra el viaje y el trámite es el mismo.
- Consultas en la DNDA: (+54 11) 4124-7200.

**7. Esperá la constancia**
Si hay un error te mandan una tarea de subsanación por TAD. Si no, te dan la
**constancia de depósito en custodia**, también por TAD. Guardala.

**8. Anotá las dos fechas**
Una es el plazo de entrega: 60 días hábiles desde el 22/11/2026 para que el
sobre esté en la DNDA. La otra son los tres años desde el depósito: la
renovación es dentro de los **30 días posteriores** al vencimiento, ni antes ni
después. Poné esa alarma el día que recibas la constancia; si se pasa el plazo,
lo depositado se destruye.

### Para llevar en la mano

- [ ] Comprobante de la transferencia de $1.400 (PDF o foto)
- [ ] Pendrive con los **cuatro** archivos de `_legal/deposito/v1.2/`
- [ ] La declaración impresa, con lugar, fecha y firma de puño y letra
- [ ] Las dos carátulas impresas: los archivos `1-CARATULA-EXPEDIENTE` y `2-CARATULA-VARIABLE`
- [ ] Sobre de papel madera A4, cerrado, firmado cruzando el cierre, con «acequia (v1.2)», «Jonatan Gabriel Palma» y el número de expediente escritos por fuera
- [ ] Las dos carátulas **por fuera** del sobre, no adentro
- [ ] Despachado con seguimiento **antes de fines de febrero de 2027** (60 días hábiles desde el 22/11/2026)

### Lo que este depósito sí y no hace

Prueba **esa versión** en **esa fecha**. Es una foto de un código que cambia
todas las semanas. Lo que te da es una fecha sellada por el Estado, que es
difícil de discutir. La prueba continua y gratis ya la tenés y es fuerte: 759
commits desde el 17 de mayo de 2026 en un repositorio privado de GitHub, las
etiquetas `v1.0`, `v1.1` y `v1.2` publicadas en el remoto, y el log de deployments de
Vercel. El depósito no reemplaza eso: lo corona.

---

## 4. Trámite B — Marca «acequia» en el INPI: concedida

Esto era lo que de verdad te podían sacar, y lo único que tiene valor
comercial transferible. **Ya está hecho y aprobado, a tu nombre como persona
humana.** El 30 de octubre de 2026 el INPI concedió **dos registros**, no uno:

| Marca | Registro | Acta | Título |
|---|---|---|---|
| **Denominativa** — «ACEQUIA» | 3.978.600 | 4.776.908 | 5 de noviembre de 2026 |
| **Mixta** — isologotipo + «acequia» | 3.976.649 | 4.776.907 | 4 de noviembre de 2026 |

Las dos en **clase 42**, vigentes hasta el **30 de octubre de 2036**. Tener la
denominativa además de la mixta es mejor de lo que yo había recomendado acá en
octubre: la palabra sola protege el nombre independientemente del logo.

Los dos títulos en PDF están en `C:\Arte y Tierra\Acequia\registro de marca`.
El detalle completo —servicios protegidos, disposición, y los dos
vencimientos que hay que anotar— está en el **Anexo II** de
`_legal/licencia-software-y-marca.md`.

### Lo único que queda de este trámite son dos fechas

- **Declaración jurada de uso de medio término** (art. 26 de la Ley 22.362,
  texto del DNU 27/2018): entre el **30 de octubre de 2031** y el **30 de
  octubre de 2032**, una por registro. Si no se presenta, la marca cae.
- **Renovación**: 2036, y hay que acreditar uso en los cinco años anteriores.

### Lo que queda sin registrar

- **«Arte y Tierra»** sigue sin registrar. Es tu marca de estudio y es otro
  trámite completo, con su arancel por clase. Ahora que acequia está cubierta,
  es la siguiente candidata si querés gastar en esto.
- **Clase 9** (software como producto) no se pidió: las dos marcas son de
  clase 42 (servicios, que es lo que acequia presta como SaaS). Si algún día
  vendés el software empaquetado, ahí sí hace falta.

---

## 5. Lo que no se tramita y ya está hecho

**El derecho de autor ya lo tenés.** La Ley 11.723, reformada por la Ley
25.036 de 1998, incluye en su art. 1 «los programas de computación fuente y
objeto». La protección nace con la obra, sin registro y sin trámite. El
depósito del §3 no te da el derecho: te da la prueba de la fecha.

**Aviso de copyright en el repo.** Escribí `LICENSE` en la raíz: titularidad
exclusiva, reserva de todos los derechos, aclaración de que el acceso al
repositorio no transfiere nada, y la mención de la Ley 24.766 sobre la
información confidencial. Faltaba por completo: el repo no tenía ningún aviso.

**Secreto comercial, Ley 24.766.** Las constantes de calibración, los
umbrales, las tablas de forraje y la combinación de fuentes son información
no divulgada. No se registra: lo único que la ley exige es haber tomado
**medidas razonables de reserva**. El repo privado, las claves fuera de git y
ahora el aviso en `LICENSE` son esas medidas. Lo que falta: si en algún
momento le das acceso al repo a alguien que no seas vos, que firme un acuerdo
de confidencialidad antes. Te lo redacto cuando haga falta.

---

## 6. Dos cosas que tenés que saber antes de firmar

**La declaración de la DNDA es una declaración jurada.** La firmás vos.

**En el historial de git figura Claude.** Dos niveles:

- **667 commits** tienen el trailer `Co-Authored-By: Claude`.
- **24 commits** tienen a `Claude <noreply@anthropic.com>` como **autor** del
  commit, no sólo como co-autor.

Esto no te quita la titularidad. Soy una herramienta, los términos de
Anthropic te asignan los derechos del output, y el criterio que se viene
sosteniendo es que el código asistido por IA donde la persona dirige, decide
y elige es obra de esa persona. Pero está escrito en el repositorio y es
visible. Si algún día un conflicto llega a instancia probatoria, va a estar
ahí y te lo van a preguntar. Preferís saberlo ahora.

---

## 7. Aparte: 123 MB de software ajeno commiteados

En `supabase/1/` hay `supabase.exe` y su `.tar.gz`: la CLI de Supabase, 123 MB,
software de terceros bajo licencia MIT. No debería estar versionado —es una
herramienta que se descarga, no código del proyecto— y explica buena parte del
peso del `.git`.

Lo dejé afuera del depósito. Sacarlo del repo es otra conversación: quitarlo
del HEAD es un commit trivial, pero para recuperar los 123 MB del historial
hay que reescribirlo, y eso toca una historia compartida con las otras
sesiones. Decime y lo encaro con cuidado.

---

## Fuentes

- [Ley 24.481 de Patentes, texto actualizado](https://www.argentina.gob.ar/normativa/nacional/35001/actualizacion)
- [Art. 6(c) y Anexo III de las Directrices de Patentabilidad del INPI (OMPI)](https://wipo.int/ip-development/en/agenda/flexibilities/details.jsp?id=8778)
- [Depósito en custodia de obra inédita software — ficha oficial del trámite, releída el 21/11/2026](https://www.argentina.gob.ar/servicio/deposito-en-custodia-de-obra-inedita-software)
- [Receptorías en el interior del país — DNDA, releída el 21/11/2026](https://www.argentina.gob.ar/justicia/derechodeautor/receptorias)
- Disposición D.N.D.A. N.º 1/2018, arts. 1.º a 4.º — citada en las condiciones del trámite (`RE-2026-112886587`, 22/11/2026): plazo de 60 días hábiles para entregar el ejemplar, y guarda temporal sin registro si no llega
- [Depósito en custodia de obra inédita de software — DNDA](https://www.argentina.gob.ar/registrar-la-autoria-de-un-software-inedito)
- [Registrar software puesto en conocimiento público — DNDA](https://www.argentina.gob.ar/registrar-la-autoria-de-un-software-inedito-0)
- [Resolución INPI 75/2026 — creación de la UMAPI](https://abogados.com.ar/la-unidad-de-medida-arancelaria-de-la-propiedad-industrial-umapi-resolucion-inpi-752026/38789)
- [Aumento de tasas del INPI desde abril de 2026](https://abogados.com.ar/aumento-significativo-de-las-tasas-oficiales-del-inpi-a-partir-del-1-de-abril-de-2026/38803)

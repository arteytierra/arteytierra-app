# acequia en inglés, francés y portugués — plan

Medido el 28/11/2026 sobre `main`. Todas las cifras de este documento salen de
contar el repositorio, no de estimarlo; los scripts están al final.

---

## 1. Qué abarca «la aplicación»

Son **tres superficies distintas**, en tres estados distintos, y conviene no
mezclarlas porque el trabajo de cada una es de otro tamaño:

| superficie | dónde | estado de i18n |
|---|---|---|
| **acequia, la app** | `apps/terreno` | **cero**. `lang="es-AR"` fijo en el layout |
| el sitio del estudio | `apps/web` | **publicado en `en` y `fr`**, 20 rutas de 123 |
| la landing `acequia.app` | otro repositorio (`arteytierra/acequia-landing`) | sin relevar acá |

Este plan es de la app. El sitio aparece porque **ahí está la mitad del trabajo
ya hecha** y hay que reusarla. La landing es un encargo aparte: vive en otro
repo, ya tiene un `lib/plans.ts` que es copia a mano y ya se desincronizó una
vez, así que sumarle tres idiomas sin resolver eso primero es multiplicar por
tres un problema conocido.

---

## 2. El hallazgo que cambia el plan

**No hay que construir i18n: hay que prenderlo y compartirlo.**

`apps/web/lib/i18n/` ya tiene, escrito y en `main`:

- `config.ts` con `ALL_LOCALES = ['es', 'en', 'fr', 'pt']` — **exactamente los
  cuatro idiomas pedidos**—, el castellano sin prefijo y los otros bajo `/en`,
  `/fr`, `/pt`.
- Detección en tres pasos: prefijo de URL → cookie `NEXT_LOCALE` →
  `Accept-Language`.
- `dictionaries/{es,en,fr,pt}.ts`, los cuatro escritos, ~81 claves cada uno.
- `localize.ts`, el helper de `hreflang`, y `RUTAS_TRADUCIDAS`, que existe
  porque pegarle el prefijo a una ruta sin traducir devuelve un 404 y «un 404
  por apretar EN es peor que leer esa página en castellano».
- Una bandera `ENABLE_LOCALES` para encender idiomas sin redeploy.

Y la base acompaña desde la migración **0001**: `app.profiles.locale` con
default `'es'`, y `cms.pages` / `cms.posts` con `unique (slug, locale)`. Los
certificados ya se emiten en tres idiomas (`?lang=es|en|pt`).

Lo que falta es lo que importa:

- **El inglés y el francés están publicados, no apagados.** La primera versión
  de este plan decía lo contrario porque miró `.env.example`, donde
  `ENABLE_LOCALES` está vacío, en vez de preguntarle a producción. El panel de
  Vercel tiene `ENABLE_LOCALES=en,fr`: `/api/i18n/enabled` devuelve
  `["es","en","fr"]` y `arteytierra.org/en` responde 200. El portugués sí está
  apagado, y además no tendría a dónde ir.
- Hay **20 páginas traducidas de 123** en inglés y en francés, así que apretar
  «EN» en el 83 % del sitio lleva a la portada de ese idioma. En portugués hay
  diccionario y **ninguna página**.
- Que estuvieran publicadas sin que nadie las comparara es lo que encontró la
  auditoría de la fase 0: precios de 2026 vendidos en tres monedas para un
  curso que el catálogo marca «Consultanos», un producto de asesoría que no
  existe, pago en cuotas que el castellano niega, +10.000 personas formadas
  donde el castellano dice +500, y un WhatsApp que no figura en ningún otro
  archivo del repositorio. Ver el commit de la fase 0.
- `apps/terreno` no importa nada de esto. Tiene **381 `toLocaleString('es-AR')`**
  clavados a mano.

---

## 3. La medición

Prosa que ve el usuario, sin comentarios (los comentarios de este repo son
enormes y están en castellano, pero no los lee nadie que use la app):

| zona de `apps/terreno` | caracteres | palabras |
|---|---|---|
| cáscara: interfaz, páginas y API | 51.881 | ~8.600 |
| motores, informe y guía | 306.327 | ~51.000 |
| contenido territorial (fichas, prácticas, saberes, censos) | 948.555 | ~158.000 |
| **total visible, sin tests** | **1.306.763** | **~218.000** |
| tests (no se traducen, pero ver §4) | 241.723 | — |

`apps/web` suma otros 113.674 caracteres (~19.000 palabras).

Son 8.806 literales de prosa. **218.000 palabras es el largo de tres novelas**,
y por tres idiomas serían 654.000 si se tradujera todo a todo. No hace falta:
ver §6.

El contenido territorial son **260 fichas** de ecorregión y **228 bloques de
prácticas históricas**, y se eligen por ECO_ID o por país. Un proyecto en Brasil
nunca carga las fichas de Indomalaya.

---

## 4. Los cuatro riesgos propios de este trabajo

### 4.1 El riesgo que manda: los números adentro del texto

**788 literales (el 8,9 %) llevan una magnitud escrita a mano y sin
interpolar: 343.758 caracteres, el 26 % de toda la prosa.**

El peor párrafo tiene 5.532 caracteres y está en `biomasRegionalesAfrica.ts`,
con `6,5`, `7,3`, `1.418,4 mm`, `33,4 %`, `29,2 %` adentro de la prosa.

Esto es exactamente la forma de fallar que este repo tiene escrita en su propio
`CLAUDE.md`: *acequia no falla estrellándose, falla imprimiendo un número
plausible y equivocado*. Un traductor —persona o máquina— que ve «1.418,4 mm»
en un texto que está pasando al inglés tiene dos salidas y las dos son malas:
lo deja igual, y en inglés eso se lee **mil veces más**; o lo «corrige» a mano,
y entonces hay dos copias de una magnitud que nadie va a volver a comparar.
Ninguna de las dos la ve nunca alguien que lea castellano.

Y no es hipotético. El propio repo lo tiene anotado en
`apps/web/lib/courses/traducciones.ts`: las páginas en inglés y francés
estuvieron **un mes anunciando dos días de curso en vez de cuatro**.

**Conclusión de diseño: las magnitudes tienen que salir de la prosa antes de
traducir una sola palabra.** El texto queda con `{lluviaMm}` y el número lo pone
el código con el formateador del idioma. Esto es refactor con compuerta, no
traducción, y va primero porque después se multiplica por tres.

### 4.2 Los nombres comunes no se traducen: se buscan

`especies.ts` tiene `nombre: 'Yuca / mandioca'` y
`cientifico: 'Manihot esculenta'`. Un traductor pasa «yuca» a *yucca*, que es
otro género —*Yucca*, Asparagáceas, ornamental— y no se come. En inglés es
*cassava*; en portugués, *mandioca*; en francés, *manioc*.

El nombre científico es la clave invariante y ya está en el dato. El nombre
común de cada idioma **es una fuente, no una traducción**: sale de GBIF
*vernacular names*, de USDA PLANTS o del servicio de extensión del país, y entra
con la misma disciplina que pide la skill `motor-de-calculo` —la fuente primero,
el código después—. Lo mismo corre para los etnónimos de pueblos originarios,
que tienen exónimos aceptados distintos en cada idioma y mal traducidos ofenden.

**Lo que no se traduce nunca:** las citas bibliográficas, los nombres de las
fuentes (ISRIC, One Earth, RESOLVE), la clasificación WRB y Köppen —que ya son
internacionales—, los nombres científicos y los topónimos.

### 4.3 Los tests fijan el castellano

**1.531 aserciones sobre cadenas en 109 archivos**, y 1.300 números con coma
decimal en los tests. Hay dos caminos y conviene elegir a sabiendas:

- Si la traducción **reemplaza** la fuente, se rompen las 1.531.
- Si la traducción es una **capa paralela** y el castellano queda como fuente, no
  se rompe ninguna — pero entonces **nada vigila la capa nueva**, y una
  traducción que se queda atrás es el mismo problema de la vidriera y de
  `lib/plans.ts` de la landing.

Va la capa paralela, con tests propios: completitud, y que la traducción no
tenga dígitos donde el castellano tiene interpolación.

### 4.4 Los 381 `'es-AR'`

El formateo está clavado en 381 llamadas. Mientras eso siga así, la app puede
estar perfectamente traducida y seguir escribiendo «1.418,4» a un lector
estadounidense. Va un único `formatearNumero(valor, locale)` y un test que
prohíbe el literal `'es-AR'` fuera de ese módulo.

---

## 5. El diseño: el patrón que el repo ya probó

No hay que inventarlo. `apps/web/lib/courses/traducciones.ts` ya lo tiene, y su
encabezado es la especificación:

> Todo lo que es dato —fechas, horario, precios— sale de `data.ts` y no se
> repite acá. Lo que vive en este archivo es únicamente lo que hay que escribir
> en cada idioma. Los módulos y las opciones se referencian por su clave en
> castellano, no por posición. Y si falta una, el test lo marca en rojo.

Las cuatro reglas, llevadas a acequia:

1. **El dato no se repite.** Números, ECO_ID, precios y topes siguen saliendo de
   donde salen hoy (`packages/config/src/acequia.ts` para los planes). La
   traducción lleva palabras y nada más.
2. **Se referencia por clave, no por posición.** Las fichas por `id`, los
   cultivos por `id`, las prácticas por clave de ficha. Si mañana se agrega una
   ficha, la traducción sigue apuntando a la que corresponde.
3. **Lo que falta se ve en rojo.** Un test de completitud por idioma, en la
   compuerta.
4. **Lo que no está traducido se declara, no se disimula.** La app ya tiene la
   maquinaria para esto en `saludCalculo.ts` y en los paneles de fuentes:
   degradar avisando. Una ficha en castellano con un cartel que lo diga es útil;
   una ficha traducida por máquina sin revisar es una trampa.

Y una pieza nueva: **mover `apps/web/lib/i18n` a `packages/i18n`**, para que la
app y el sitio no tengan dos copias de la lista de idiomas. Es el mismo criterio
que `packages/config` para los planes, y la skill `fuente-unica-de-verdad` ya
dice por qué.

---

## 6. Las fases

### Fase 0 — que lo publicado diga la verdad (sólo `apps/web`) · **hecha**

No toca acequia. La auditoría de las 20 páginas en inglés y francés contra el
castellano de hoy, el arreglo de lo que decían mal, y los tests que lo impiden
de nuevo. El guión de la auditoría quedó en
`_research/i18n-medicion/auditar-deriva-paginas.py`.

Lo que no se hizo y sigue abierto:

- **El portugués.** No son veinte páginas de código: son unas siete mil palabras
  de prosa, y esperan la decisión de qué idioma va primero. `LOCALES_CON_PAGINAS`
  lo filtra, así que ponerlo en la bandera no lo enciende ni por accidente.
- **Las 103 rutas sin traducir.** El selector manda a la portada del idioma, que
  es la degradación elegida, pero el 83 % del sitio no tiene versión.
- **El castellano de `/cursos` también está vencido**: sigue ofreciendo la
  formación del 21 de septiembre al 30 de noviembre y el intensivo del 10 de
  octubre. Eso es contenido, no traducción, y es de Jonatan.

### Fase 1 — los cimientos (nada visible, todo medible)

1. `packages/i18n` compartido.
2. `formatearNumero(valor, locale)` y los 381 `'es-AR'` adentro.
3. **Sacar las magnitudes de la prosa**: 788 literales a interpolación.
4. `locale` del perfil leído por la app, y el `lang` del `<html>` que lo
   respete.

Es la fase que hace que las otras sean posibles, y la única que si se saltea
arruina el resto.

### Fase 2 — acequia en cuatro idiomas, con el contenido declarado

**~8.600 palabras × 3 = ~26.000 palabras.** Interfaz, páginas, login, registro,
cuenta y los avisos del mapa.

Al terminar esta fase **la app se puede vender en tres idiomas**: la interfaz
está en el idioma del usuario, los números salen bien formateados, y el
contenido territorial sale en castellano con el cartel que lo dice. Eso es
degradar avisando, que es la doctrina de la casa.

### Fase 3 — el informe, los motores y la guía

**~51.000 palabras × 3 = ~153.000 palabras.** Es el entregable: `InformeView`,
las tres entregas de papel (planilla, materiales, etapas), los avisos de
`saludCalculo`, la represa, el camellón, el emplazamiento y la guía de uso.

Acá el informe deja de ser bilingüe a medias. Es la fase más larga de las
traducibles y la que más necesita revisor técnico, porque son textos que
explican por qué un número es ese.

### Fase 4 — el contenido territorial, por idioma y por territorio

Acá está el ahorro grande. El contenido se elige por ECO_ID, así que **ningún
idioma necesita las 260 fichas**:

| idioma | territorios | palabras estimadas |
|---|---|---|
| **portugués** | Brasil, Portugal, Angola y Mozambique | **~40.000** |
| **francés** | Francia y la UE, Quebec, norte y oeste de África | **~28.000** |
| **inglés** | EEUU, Canadá, Australasia, Indomalaya, Medio Oriente | **~97.000** |

**~165.000 palabras en total, contra 474.277 si se tradujera todo a todo.** Un
tercio del trabajo, y el ahorro no cuesta nada: es la estructura que el dato ya
tiene.

(La estimación reparte los archivos `biomasRegionales*` y
`practicasHistoricas.ts` por territorio. `saberesTerritoriales`, los censos
indígenas y `forrajeMedido` se parten igual pero no están repartidos todavía, así
que el número real es algo mayor y sigue siendo una fracción del total.)

**El orden que recomiendo: portugués primero.** Es el más chico de los tres
(~40.000 palabras), Brasil está pegado, es el mercado más grande de la región, y
las 47 fichas de Sudamérica son las mejor cubiertas del catálogo. El inglés
—que suena a primera opción obvia— es el **más caro de los tres**, porque la
huella anglófona es la más grande del mundo: 97.000 palabras, dos veces y media
el portugués.

---

## 7. Lo que decide Jonatan

1. **Qué idioma primero.** Mi recomendación es portugués, por §6. Si la
   prospección de pilotos dice inglés, manda la prospección.
2. **Traductor técnico o máquina con revisión.** Para la fase 2 —interfaz—
   máquina con revisión alcanza. Para las fases 3 y 4 no: son textos con citas,
   agronomía y números, y el error no se ve.
3. **Si las fichas se traducen o se declaran.** Mi recomendación: cerrar la fase
   2 declarando, y traducir fichas sólo cuando haya quien las revise en ese
   idioma. Pasar 1,3 millones de caracteres de contenido con fuentes por una
   máquina y publicarlo sin revisión es, en este producto, el peor negocio
   posible.
4. **La plata.** 218.000 palabras por idioma si se hiciera todo; ~26.000 para
   tener la app usable en tres idiomas (fase 2); ~179.000 para las tres fases
   traducibles completas en un idioma.
5. **Si la landing entra.** Es otro repositorio y tiene su propia copia a mano
   de los planes. Yo resolvería esa copia antes de darle tres idiomas.

---

## 8. Lo que no haría

- **Duplicar carpetas por idioma.** El sitio ya lo probó: `app/en` y `app/fr`
  con 20 de 123 páginas, publicadas, y ninguna comparada contra el castellano
  desde entonces. No escala y se desfasa callado —la fase 0 contó cuánto—.
- **Traducir antes de sacar los números de la prosa.** Es el orden que convierte
  un refactor de 788 literales en 2.364 errores silenciosos.
- **Tocar `especies.ts` con un traductor.** Eso es trabajo de fuente.
- **Prometer la app completa en tres idiomas en una fase.** Son 654.000 palabras
  si se hace todo a todo. Lo que sí entra en una fase es la app **usable** en
  tres idiomas, con el contenido territorial declarado.

---

## Scripts de la medición

Están en `_research/i18n-medicion/`, para que cualquiera pueda volver a sacar
los números en vez de creerle a este documento:

| script | qué cuenta |
|---|---|
| `medir-prosa-visible.py` | prosa por zona, sacando los comentarios |
| `medir-magnitudes-en-prosa.py` | los 788 literales con un número adentro |
| `repartir-por-fase-e-idioma.py` | el reparto de las fases 2, 3 y 4 |
| `repartir-practicas-historicas.py` | `practicasHistoricas.ts` por territorio |

Los dos primeros toman la ruta de la app como argumento; los dos últimos la
tienen adentro. Piden Python 3 y nada más:

```bash
python -I _research/i18n-medicion/medir-prosa-visible.py "C:/Arte y Tierra/0. Claude/apps/terreno"
```

Si alguno de los números de este plan dejara de coincidir, el que vale es el
del script.

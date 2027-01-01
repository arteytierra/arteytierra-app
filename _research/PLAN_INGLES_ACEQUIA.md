# acequia en inglés: el plan

Escrito el 31/12/2026, con el código de ese día. El plan general de idiomas y todo lo
que se aprendió con el portugués están en `PLAN_IDIOMAS_ACEQUIA.md`; acá va sólo lo
que el inglés tiene de distinto.

## De dónde se parte

| | Estado |
|---|---|
| La landing `acequia.app` | ya está en inglés desde el 28/11/2026 (`/en`), detrás del portón |
| arteytierra.org | tiene inglés publicado, sin la ficha de acequia |
| La app | no existe en inglés |
| La maquinaria (catálogo, selector, pruebas de cobertura) | hecha con el portugués; sirve igual |

El catálogo portugués tiene 7.321 oraciones, unas 92.700 palabras de castellano. **Ése es
el tamaño del catálogo inglés**, y es el mismo corpus: no hay que volver a buscar qué se
traduce.

## Lo que el portugués no tuvo que resolver: los números

En castellano y en portugués el punto separa los miles y la coma los decimales. En
inglés es al revés. Con sólo traducir las palabras, un lector vería «1.418 m³» y leería
un metro cúbico y pico en vez de mil cuatrocientos.

- **Lo que se imprime.** Hay unas 1.020 llamadas a los tres formateadores en `lib/`,
  `components/`, `app/` y `hooks/`, y apenas unas veinte reciben el idioma. Las demás
  escriben a la argentina.
- **Lo que se tipea.** `leerNumeroEscrito` lee «1,200» como 1,2. Una persona que
  escribe en inglés 1,200 metros calcularía con mil veces menos. Son siete archivos,
  y uno (`EntradaNumero`) cubre casi todos los campos.
- **Las 97 oraciones del catálogo con una coma decimal adentro** («0,8 %»), que hay que
  pasar a punto sin cambiar el número.

Por eso la fase 1 es ésta y no la traducción, y por eso el inglés no se prende por partes.

## Las fases

### 1. Los números, sin una sola palabra en inglés

1. Que los formateadores reciban el idioma: en los paneles, desde el contexto; en los
   motores, mandando el número como número y dejando que la pantalla lo escriba, que es
   lo que ya hace `paraLeer`.
2. Que los campos lean según el idioma: en inglés «1,200» es mil doscientos y «0.5»,
   medio.
3. Una prueba que dibuje los paneles y el informe en inglés y falle si aparece un
   número a la argentina, y otra que recorra lo que se tipea en los dos sentidos.

El castellano y el portugués no cambian: las pruebas que ya existen lo garantizan. Se
publica sola.

**Hecha el 31/12/2026.** Más de mil llamadas de 73 archivos dicen ahora el idioma, y
`tests/unit/estetica/numerosConIdioma.test.ts` falla si una pantalla nueva se lo olvida.
La misma prueba dibuja el informe en inglés y lo compara cifra por cifra con el
castellano. Lo que un motor ya había escrito se da vuelta en el borde, una sola vez
(`reescribirNumero`); pasarle un número que ya está en inglés lo arruina.

Quedaban seis oraciones con el número adentro, y el mismo día se buscó quién las
mostraba. **Cuatro no llegaban a ninguna pantalla**: el criterio de confort del alero, la
nota del paso de camellones, la de la franja de maniobra del Keyline y el resumen del
entorno. Se sacaron, con una quinta del mismo caso (la nota del ancho de la unidad de
drenaje). Las otras dos —la fuente del clima corregido por altura y la del suelo cuando el
píxel es vecino— ya se decían por `lib/fuenteDicha.ts` con el número dado vuelta, y ahora
hay una prueba en inglés que lo exige.

### 2. El glosario

Antes de traducir, unas 200 palabras de oficio con su fuente (USDA NRCS, FAO, Yeomans),
como `GLOSARIO_PT_ACEQUIA.md`. Las que más engañan: *represa* (*farm dam* en Australia y
Sudáfrica, *farm pond* en Estados Unidos), *vaso* (*reservoir*), *vertedero* (*spillway*),
*monte* (*woodland* o *orchard*), *equivalente vaca* (no es el *animal unit* de Estados
Unidos: la definición cambia), y los nombres comunes de las especies, que se buscan y no
se traducen.

**Hecha el 31/12/2026:** `GLOSARIO_EN_ACEQUIA.md`. Trae las reglas, las palabras que
engañan —que en la fase 3 pasan a una prueba, como en portugués— y siete preguntas para
el lector del oficio. Falta esa lectura.

### 3. El catálogo, en cuatro tandas

Cada una con sus pruebas y publicada con el inglés apagado:

1. cuenta, marco del mapa, capas y mensajes de error;
2. clima, suelo, agua, riego y represa;
3. producción, diseño, plano, materiales y las entregas de papel;
4. el informe, la guía y las legales, donde sigue rigiendo el castellano.

**Tanda 1 hecha el 31/12/2026:** 1.331 entradas en `apps/terreno/lib/textos/en.ts`, con el
inglés apagado. Entraron además los carteles del mapa, el pago, los asientos, el
asistente y el prediagnóstico. Dos claves decían en inglés dos cosas distintas y se
separaron: «Cota» (la medida dibujada, *dimension*; la altura de un sitio de represa pasó a
«Elevación») y «Espejo» (el de agua; la herramienta de dibujo pasó a «Espejar»). En cada
tanda conviene buscarlas antes de traducir. `textosEn.test.ts` exige que una sección
empezada esté terminada y que los números sean los mismos; `palabrasEn.test.ts` prohíbe
las palabras que engañan y la ortografía de Estados Unidos.

**Tanda 2 hecha el 31/12/2026:** el catálogo llega a 3.762 entradas de 7.328. Entraron clima,
suelo, agua, riego, represa y cuenca, más la bitácora, el pronóstico, el espejo por
satélite y el indicador de regeneración. Tres cosas que la traducción sola no arreglaba:

- «Entrada» eran dos: la de la línea de agua (ahora «Entrada de la línea», *Line inlet*)
  y la de un modelo en el anexo (*Input*).
- Las siglas ETP y ETR estaban escritas a mano en el informe y en el panel de clima. En
  inglés son PET y AET, así que ahora pasan por el catálogo.
- La medición de suelo cubierto se reconoce por las palabras de la nota. Se sumó
  «covered soil»: sin eso, las notas en inglés no contaban y nadie se enteraba.

Donde el castellano nombraba una estación o un mes del hemisferio sur, el inglés dice lo
que importa («the driest month»), porque el que lee puede estar en el norte.

**Tanda 3 hecha el 31/12/2026:** el catálogo llega a 6.335 entradas de 7.328. Entraron
producción y pastoreo, los motores de diseño, el plano y sus piezas, materiales, el master
plan por etapas, el contexto del predio y los censos. Ya no queda ninguna sección a medias:
faltan las 993 de la tanda 4. Lo que se dejó como está a propósito: los nombres de los
pueblos con la grafía de cada censo, los binomios, «Ley 26.160» y «Ley 19.253» con su punto,
y las citas que el original ya traía en inglés. No aparecieron claves con dos sentidos ni
siglas nuevas a mano: «MS» ya pasaba por el catálogo y en inglés es «DM»; «EV» no cambia.

**Tanda 4 hecha el 31/12/2026, y con ella el catálogo entero:** 7.330 entradas. Entraron el
informe, la guía, las tres páginas legales y el anexo del modelo declarado. Las normas y los
organismos argentinos van con su nombre, aclarando que son de la Argentina, y las páginas
legales dicen que rige el castellano. Tres rótulos estaban escritos a mano fuera del
catálogo («Área (m²)», «Arc/Are %» y «N potreros») y ahora pasan por él, también en
portugués. El porcentaje va siempre pegado al número: había 97 textos con un espacio.
Desde ahora `textosEn.test.ts` exige las mismas claves que el portugués: **un texto nuevo se
escribe en los dos idiomas en el mismo movimiento.**

Los catálogos van en archivos aparte, así que quien usa la app en castellano no baja nada
de más.

### 4. Leerlo solo

Una pasada leyendo únicamente el inglés, sin el castellano al lado: en portugués, así
aparecieron 192 textos para corregir que ninguna prueba veía. Después, la app en local,
pantalla por pantalla.

**Hecha el 31/12/2026, salvo los paneles con resultados.** Se leyeron las 7.378 entradas y
se corrigieron 63: calcos del castellano («the series brings»), «relief» donde va «terrain»,
la marca con mayúscula. Dos eran errores también en castellano y en portugués: el *keypoint*
estaba definido al revés («de cóncavo a convexo»; es donde el fondo del valle deja de bajar
empinado y se suaviza) y los usos del sol decían «al norte» en los dos hemisferios. Mirando
la app aparecieron tres textos fuera del catálogo: el botón ORTO, los créditos del relieve en
la guía y el mes de la fecha del plano, que salía en castellano.

Se recorrieron las siete páginas públicas y los paneles del mapa. **Los análisis piden sesión**, así
que los paneles con resultados no se vieron en inglés: eso lo mira Jonatan, o el lector.

### 5. Un lector del oficio, y prender

`ENABLE_LOCALES=pt,en` en el proyecto `terreno` y volver a publicar.

### 6. Las fichas del territorio, cuando haya usuarios

Las cerca de 380 fichas quedan en castellano con la marca «ES», igual que en portugués. Se
traducen por país y según de dónde venga la gente: Estados Unidos y Canadá primero, que
son 68 fichas en los dos archivos de esos territorios y unas 15.000 palabras.

## Lo que decide Jonatan

1. **Unidades.** Recomendado: arrancar en métrico, que sirve en el Reino Unido, Irlanda,
   Australia, Nueva Zelanda, Canadá, Sudáfrica y la India. Estados Unidos pide acres,
   pies y pulgadas: es otro trabajo, toca cada pantalla y cada campo, y conviene hacerlo
   sólo si se le va a vender a ese mercado.
2. **Qué inglés.** *Resuelto el 01/01/2027: estadounidense, `en-US`; lo que sigue es lo que se
   había recomendado.* Recomendado: ortografía británica, que es la de la landing («metres») y
   la de los países que trabajan en métrico, con términos que se entiendan también en
   Estados Unidos. Los números se escriben igual en los dos.
3. **Quién lo lee.** Hace falta una persona del oficio con inglés nativo, por lo menos para
   el glosario y un informe entero.

## Lo que no haría

- Prender el inglés con los números a la argentina, ni siquiera de prueba.
- Traducir las fichas de entrada: son contenido con fuentes, y sin quien las revise un
  error no se ve.
- Copiar las pantallas a una carpeta en inglés: en arteytierra.org esas copias se
  desfasaron.

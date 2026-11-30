import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { interpolar, marcasDe, partirEnfasis, traducir } from '@arteytierra/i18n/catalogo';
import { PLANTILLA_KEYLINE } from '../../../lib/capasUsuario';
import { textos } from '../../../lib/textos';
import { pt } from '../../../lib/textos/pt';

/**
 * El guardia de la traducción.
 *
 * Con el castellano como clave, el precio del diseño es que editar una coma de
 * la pantalla deja la entrada del catálogo huérfana y la oración vuelve a
 * salir en castellano **sin que nada se queje**. Este archivo es la mitad del
 * contrato que hace que eso no pase.
 *
 * Las cuatro cosas que vigila, en orden de qué tan caro sale si fallan:
 *
 * 1. **Las marcas `{asi}` sobreviven a la traducción.** Si una traducción
 *    pierde una marca, el número que iba ahí desaparece de la pantalla —«Seu
 *    teste de dias está ativo»— y nadie que lea portugués sabe que faltaba
 *    algo. Es el mismo riesgo que la fase 1 sacó de la prosa, una capa más
 *    arriba, y es el único de los cuatro que miente en vez de degradar.
 * 2. **Cobertura del 100 % en lo declarado traducido.** Si una pantalla gana
 *    una oración y el catálogo no, el test lo dice.
 * 3. **Sin entradas huérfanas.** Una clave que ya no está escrita en ningún
 *    archivo es prosa traducida que se paga y no se usa, y suele ser el rastro
 *    de una edición del castellano que dejó la traducción atrás.
 * 4. **La degradación.** Lo que falta sale en castellano, nunca vacío y nunca
 *    con la clave cruda a la vista.
 *
 * ## Las dos direcciones, y por qué no son el mismo test
 *
 * La cobertura va del código al catálogo y sólo puede exigirse sobre lo que
 * está **declarado** traducido: de ahí las listas de abajo. Los huérfanos van
 * al revés, del catálogo al código, y ahí la regla es más fuerte y más simple:
 * **la clave tiene que estar escrita, tal cual, en alguno de esos archivos.**
 * Esa es la que atrapa una edición: si alguien le cambia una coma a la
 * oración, la clave vieja deja de existir en el código y queda huérfana.
 */

const RAIZ = path.resolve(__dirname, '../../..');

/**
 * Las pantallas que están traducidas.
 *
 * Es una lista escrita a mano a propósito: declarar qué está traducido es lo
 * que permite exigir el 100 % sobre eso en vez de un porcentaje sobre todo.
 * Sumar una pantalla a la fase 2 es agregarla acá, y el test dice qué falta.
 */
const TRADUCIDOS = [
  // 2a · el camino de la cuenta
  'app/login/page.tsx',
  'app/registro/page.tsx',
  'app/auth/nueva-password/page.tsx',
  'app/bienvenida/page.tsx',
  'app/cuenta/page.tsx',
  'app/cuenta/completar/page.tsx',
  'components/LoginForm.tsx',
  'components/RegistroForm.tsx',
  'components/PasswordUpdateForm.tsx',
  'components/ProfileCompletionForm.tsx',
  'components/CanjearForm.tsx',
  'components/SelectorIdioma.tsx',
  'components/SuscripcionPanel.tsx',
  // 2b · el marco de /mapa
  'components/MapaTerrenoApp.tsx',
  'components/BarraSuperior.tsx',
  'components/DibujoToolbar.tsx',
  'components/FeatureLock.tsx',
  'components/mapa/riel.tsx',
  'components/mapa/controles.tsx',
  // 2c · el panel de capas
  'components/mapa/PanelCapas.tsx',
  // 2d · el escalón 1 de la Escala: el clima del terreno.
  'components/ClimaPanel.tsx',
  'components/Cautela.tsx',
  'components/SaludCalculo.tsx',
  // 2d-2 · el balance hídrico, que se dibuja adentro del panel de clima.
  'components/BalanceHidricoBloque.tsx',
  // 2d-3 · el sol: el recurso y el control solar de las aberturas.
  'components/SolarPanel.tsx',
  'components/AleroBloque.tsx',
];

// `app/canjear/page.tsx` no está en la lista y no es un olvido: no tiene
// una oración propia, sólo le pasa el idioma a `CanjearForm`. El primer
// test lo acusó por eso, y tenía razón.

/**
 * Lo que se traduce en el borde: constantes de módulo con texto castellano.
 *
 * Son arrays y records que se evalúan al importar el archivo, mucho antes de
 * que exista una request y de que se sepa en qué idioma hay que hablar, así
 * que no pueden llamar a `t()`. El castellano del dato es la clave y la
 * traducción pasa donde se dibuja: `t(def.label)`, `t(NOMBRE_HERRAMIENTA[m])`,
 * `t(rotuloEstado(...))`.
 *
 * Se declara el **bloque** y no el archivo entero porque en el mismo archivo
 * suele haber literales que no son texto de pantalla: en `lib/entitlements.ts`
 * están los nombres de plan, que no se traducen nunca.
 */
const BLOQUES_INDIRECTOS: Array<{ rel: string; nombre: string }> = [
  { rel: 'lib/suscripcionEstado.ts',     nombre: 'rotuloEstado' },
  { rel: 'lib/mapa/modoMapa.ts',         nombre: 'NOMBRE_HERRAMIENTA' },
  { rel: 'lib/mapa/modoMapa.ts',         nombre: 'etiquetaModo' },
  { rel: 'lib/entitlements.ts',          nombre: 'BENEFICIO_FEATURE' },
  { rel: 'components/mapa/riel.tsx',     nombre: 'TAB_DEFS' },
  { rel: 'components/mapa/riel.tsx',     nombre: 'GRUPOS_RIEL' },
  { rel: 'components/DibujoToolbar.tsx', nombre: 'HERRAMIENTAS' },
  { rel: 'lib/shaders.ts',               nombre: 'PALETAS_ELEV' },
  { rel: 'lib/shaders.ts',               nombre: 'PALETAS_PEND' },
  { rel: 'lib/erosion.ts',               nombre: 'CLASES_EROSION' },
  { rel: 'lib/masterplan.ts',            nombre: 'TIPOS_ITEM' },
  { rel: 'components/SaludCalculo.tsx',  nombre: 'ESTILO' },
  { rel: 'components/SaludCalculo.tsx',  nombre: 'NOMBRE_FUENTE' },
  // Las ocho tablas de Köppen. Son la fuente única de las 31 clases y las
  // leen tres lugares, así que la traducción pasa en el borde —el panel
  // envuelve con `t()` lo que muestra— y no en la tabla. Ver el docblock de
  // `lib/koppenTexto.ts`.
  { rel: 'lib/koppenTexto.ts',           nombre: 'CLASES' },
  { rel: 'lib/koppenTexto.ts',           nombre: 'TERMICO' },
  { rel: 'lib/koppenTexto.ts',           nombre: 'LLUVIA_TROPICAL' },
  { rel: 'lib/koppenTexto.ts',           nombre: 'SEQUEDAD' },
  { rel: 'lib/koppenTexto.ts',           nombre: 'ARIDO_TERMICO' },
  { rel: 'lib/koppenTexto.ts',           nombre: 'ESTACION_SECA' },
  { rel: 'lib/koppenTexto.ts',           nombre: 'VERANO' },
  { rel: 'lib/koppenTexto.ts',           nombre: 'POLAR' },
  // Los doce meses y las seis clases de aridez, por el mismo motivo: el mes
  // se guarda en el proyecto y se compara con `includes`.
  { rel: 'lib/clima.ts',                 nombre: 'MESES' },
  { rel: 'lib/clima.ts',                 nombre: 'CLASES_ARIDEZ' },
  // Las cuatro oraciones de qué se mueve entre dos clases.
  { rel: 'lib/koppenBeck.ts',            nombre: 'queSeMueve' },
  // Lo que el motor del balance hídrico tiene para decir. `AVISOS` no es una
  // tabla de rótulos como las de arriba: son **plantillas** con marcas
  // `{asi}`, y el motor devuelve cuál usar y con qué valores en vez de
  // escribir la oración. Para este guardia da igual —texto castellano que
  // tiene que estar en el catálogo— y por eso entra acá y no hace falta una
  // red aparte. Ver el docblock de `lib/balanceHidrico.ts`.
  { rel: 'lib/balanceHidrico.ts',        nombre: 'AVISOS' },
  { rel: 'lib/balanceHidrico.ts',        nombre: 'REGIMENES_HUMEDAD' },
  { rel: 'lib/balanceHidrico.ts',        nombre: 'NIVELES_LLUVIA' },
  // 2d-3 · el sol. `AVISOS` de `alero.ts` son plantillas, como las del
  // balance; el resto son tablas de rótulos.
  { rel: 'lib/alero.ts',                 nombre: 'AVISOS' },
  { rel: 'lib/alero.ts',                 nombre: 'NOMBRE_ORIENTACION' },
  { rel: 'lib/solar.ts',                 nombre: 'POTENCIAL' },
  { rel: 'lib/solar.ts',                 nombre: 'DESCRIPCION' },
  { rel: 'lib/solar.ts',                 nombre: 'USOS' },
  { rel: 'lib/solar.ts',                 nombre: 'HACIA_EL_ECUADOR' },
  // Las seis oraciones del solsticio y los cuatro rótulos cortos. Hasta la
  // 2d-3 se armaban con una concatenación, así que **la clave no existía
  // hasta que el código corría**: el catálogo tenía las tres del hemisferio
  // sur —las que alguien vio en pantalla— y el guardia no podía pedir las
  // otras tres porque no había dónde leerlas. En Manaos y en Ciudad de
  // México el rótulo del arco solar salía en castellano, con los tests en
  // verde. Declaradas, esto no puede volver a pasar.
  { rel: 'lib/estaciones.ts',            nombre: 'SOLSTICIOS' },
  { rel: 'lib/estaciones.ts',            nombre: 'EQUINOCCIOS' },
  { rel: 'lib/estaciones.ts',            nombre: 'EQUINOCCIO_CORTO' },
  { rel: 'lib/estaciones.ts',            nombre: 'SOLSTICIOS_CORTO' },
  { rel: 'lib/estaciones.ts',            nombre: 'ETIQUETAS_TRIMESTRE' },
  { rel: 'lib/estaciones.ts',            nombre: 'NOMBRES_SUR' },
  { rel: 'lib/estaciones.ts',            nombre: 'NOMBRES_NORTE' },
  { rel: 'lib/estaciones.ts',            nombre: 'NOMBRES_TROPICO' },
];

// `MESES_CORTOS` de `lib/balanceHidrico.ts` **no** se puede declarar acá, y
// vale saber por qué: son los doce meses enteros y en minúscula —«enero»,
// «febrero»—, y `esProsa` descarta cualquier literal que sea una sola palabra
// en minúscula sin acento, porque de otro modo entrarían todos los `id` y
// todos los discriminantes del repo. `MESES` de `lib/clima.ts` pasa porque los
// abreviados van con mayúscula.
//
// Es un límite de esta red, no una excepción: la red de esos doce está en
// `tests/unit/clima/balanceIdioma.test.ts`, que los recorre uno por uno. La
// regla general: **cuando el guardia no puede ver un rótulo, hay que
// nombrarlo en un test.**

/**
 * Entradas que en portugués se escriben igual que en castellano.
 *
 * Declararlas una por una tiene sentido mientras son oraciones: una oración
 * idéntica a su clave es, casi siempre, una que se olvidaron de traducir. Para
 * los rótulos de una o dos palabras la regla deja de servir —«Clima», «Solar»,
 * «Zonas», «Texto» y otros cincuenta se escriben igual en los dos idiomas— y
 * declararlos uno por uno convertiría el test en una lista sin información. De
 * ahí el corte en tres palabras: abajo de eso la coincidencia es normal.
 *
 * Y las palabras se cuentan después de sacar las marcas y los símbolos, porque
 * si no `'{puntos} pts / mín {minimo}'` y `' · {ha} ha'` parecen oraciones de
 * cuatro palabras cuando no tienen ninguna que traducir.
 */
const PALABRAS_PARA_SOSPECHAR = 3;

function palabrasTraducibles(texto: string): number {
  return texto
    .replace(/\{[a-zA-Z][a-zA-Z0-9_]*\}/g, ' ')
    .split(/\s+/)
    .filter((p) => (p.match(/[a-zA-ZáéíóúñÁÉÍÓÚÑ]/g) ?? []).length >= 2).length;
}

/**
 * Entradas donde un nombre de plan aparece sin ser el plan.
 *
 * El test de abajo exige que «Profesional» sobreviva a la traducción porque
 * es uno de los cuatro planes del catálogo. «Plano Profesional» es el grupo
 * de capas del plano —rótulos, cotas, curvas— y ahí «profesional» es un
 * adjetivo: en portugués es «Prancha profissional» y tiene que poder serlo.
 *
 * Se declara una por una a propósito. «Personal» y «Profesional» son
 * adjetivos corrientes además de nombres de plan, así que esta lista va a
 * crecer; cada vez que crece hay que mirar si de verdad no es el plan, que es
 * exactamente el trabajo que el test existe para forzar.
 */
const NO_SON_EL_PLAN = new Set(['Plano Profesional']);

const IGUALES_A_PROPOSITO = new Set([
  'Mínimo 8 caracteres',
  'Enter finaliza · Esc cancela',
  'Modo ortogonal 90° (F8)',
  'Escala gráfica aproximada',
  'Paleta de comandos (Ctrl+K)',
  // Una cita: el nombre del mapa, sus autores y el período. El marco —«Mapa
  // de 1 km»— se escribe igual en los dos idiomas y lo de adentro no se
  // traduce nunca, así que la entrada queda idéntica a su clave sin ser un
  // olvido. Está en el catálogo igual: si alguna vez hay francés, el marco
  // cambia.
  'Mapa de 1 km (Beck et al., 1991–2020)',
  // Tres palabras que en portugués se escriben igual: la unidad, la
  // preposición y «excedente». El de al lado sí cambia —el déficit hídrico
  // en portugués se publica como «deficiência»— y por eso no está acá.
  '{mm} mm de excedente',
  // 2d-3 · el sol. Cinco puntas de la rosa portuguesa se escriben igual que
  // en castellano —las que no llevan «leste» ni «sul» adentro— y las otras
  // once cambian, «Estenordeste» a «Lés-nordeste» la primera. Que coincidan
  // es un accidente de las dos lenguas, no una falta de traducción.
  'Norte',
  'norte',
  'Sudeste',
  'Sudoeste',
  'Oeste',
  'Noroeste',
  // «Primavera» y el trimestre de junio a agosto, por lo mismo.
  'Primavera',
  'Jun · Jul · Ago',
  'Jun–Ago',
  // Rótulos cortos y plantillas donde lo único castellano era la marca o una
  // abreviatura que en portugués se escribe igual.
  'Potencial solar: {nivel}',
  'Horas de luz máx.',
  'Horas de luz mín.',
  'Hs luz',
  '{mes}: {horas} h',
  'corte {grados}°',
  'decide {mes} {hora}',
]);

/**
 * Literales de una pantalla declarada que **no** pasan por `t()`, a propósito.
 *
 * Cada uno tiene un motivo y el motivo importa más que la lista. Si algo
 * aparece acá sin estar en uno de estos cinco grupos, probablemente sea una
 * oración olvidada y no una excepción.
 */
const SIN_TRADUCIR_A_PROPOSITO = new Set([
  // 1 · `metadata.title` de cada página. Next lo evalúa al construir el
  // módulo, antes de que exista una request, así que traducirlo pide
  // `generateMetadata` y eso saca esas páginas del prerenderizado. Es una
  // decisión pendiente, no un olvido.
  'Crear cuenta',
  'Nueva contraseña',
  'Primeros pasos',
  'Mi cuenta',
  'Completar cuenta',

  // 2 · El mensaje de otro sistema, usado como clave para reconocerlo.
  'User already registered',

  // 3 · Nombres propios: la marca, un medio de pago, dos formatos de
  // archivo y un valor de atributo de SVG.
  'Arte y Tierra',
  'Mercado Pago',
  'xMidYMid slice',
  'DXF (AutoCAD)',
  'KML (Google Earth)',

  // 4 · Nombres que se guardan en el proyecto y salen en el DXF. La regla de
  // la casa: lo que se muestra se traduce, lo que se guarda o se compara, no.
  // «Espejo de agua» además se compara —numera el siguiente—.
  'Espejo de agua',
  'Cuenca (editable)',
  'Keyline — guías',
  'Línea clave (maestra)',
  'Camellón — desagüe de parcela',
  'Camellón — cauce empastado de salida',
  'Alcantarilla / tubo',
  'Terreno sin nombre',

  // 5 · Constantes de módulo que se traducen donde se dibujan, igual que los
  // bloques declarados arriba, pero que no son un bloque recortable: una es
  // una sola oración (`SIN_VIENTO`), otra vive dentro de la función
  // (`ORDEN_ANALISIS`) y la tercera es el valor por defecto de una prop.
  'Falta la dirección del viento: calculá el clima (pestaña Clima) o elegí en el panel el rumbo del que entra.',
  'Caminos y accesos',
  'Salud del cálculo',
]);

/** El archivo sin comentarios, para no leer un ejemplo de un docblock. */
function sinComentarios(fuente: string): string {
  return fuente
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/(?<![:/])\/\/[^\n]*/g, ' ');
}

/**
 * Si un literal parece una oración de pantalla y no un nombre de clase.
 *
 * Más exigente que `esProsa`: pide dos palabras con letras de verdad, porque
 * esta red se aplica a **todos** los literales del archivo y los rótulos de
 * una palabra entran por los diccionarios de datos y por los `id`.
 */
function pareceOracion(v: string): boolean {
  if (!esProsa(v)) return false;
  if (v === 'use client' || v === 'use server') return false;
  if (v.startsWith('http') || v.includes('linear-gradient') || v.includes('[role=')) {
    return false;
  }
  if (/(^|\s)(w|h|p[xytblr]?|m[xytblr]?|text|bg|border|rounded|gap|flex|opacity|translate|max|min|z|duration|transition|overflow|cursor|shrink|grid|absolute|relative|fixed|ring|accent|leading|tracking|space)-/.test(v)) {
    return false;
  }
  // Un string de clases: todas las palabras en minúscula y sin acentos.
  // `flex items-center justify-between` no lleva ningún guión que delate a
  // las dos primeras, pero tampoco lleva una mayúscula ni una tilde, y una
  // oración de pantalla de dos palabras o más siempre lleva una de las dos.
  //
  // El precio es que un `keywords: 'arrastrar mover'` sin traducir se
  // escaparía de esta red. Es el precio más barato de los que había.
  if (!/[A-ZÁÉÍÓÚÑ]/.test(v) && !/[áéíóúñ¿¡]/.test(v)) return false;
  // Los datos de un `path` de SVG: `M17.64 9.2c0-.637…`.
  if (/^[A-Za-z][\d.]/.test(v)) return false;
  return palabrasTraducibles(v) >= 2;
}

/**
 * La prosa escrita suelta entre etiquetas: `<p>Hola que tal</p>`.
 *
 * El rango no admite llaves, y eso es lo que hace que el patrón sirva: una
 * oración traducida se escribe `{t('Hola que tal')}` y queda descartada sola.
 * Lo que quede es texto castellano escrito a mano en el JSX.
 *
 * No es codicioso —se queda con el tramo más corto— y cruza saltos de línea,
 * porque el formateador parte las oraciones largas en varias líneas. Un tramo
 * con punto y coma, con un igual o con un paréntesis de JSX es código y no
 * texto.
 */
function textoJsxDe(fuente: string): string[] {
  const out: string[] = [];
  for (const m of fuente.matchAll(/>([^<>{}]{4,}?)</gs)) {
    const t = (m[1] ?? '').split(/\s+/).join(' ').trim();
    if (!t) continue;
    // Un pipe escapado va con UNA barra: con dos, el patrón queda con una
    // alternativa vacía y entonces descarta todo. Pasaba.
    if (/[;=]|&&|\|\||=>|^\)|\($/.test(t)) continue;
    // Lo que queda de un genérico de TypeScript entre dos `<`: `, opts:
    // Omit`, `Math.abs(u - metros80px)`. Un paréntesis o un arranque con
    // coma o punto no es una oración de pantalla.
    if (/[()]/.test(t) || /^[,.:;]/.test(t)) continue;
    out.push(t);
  }
  return out;
}

function leer(rel: string): string {
  return fs.readFileSync(path.join(RAIZ, rel), 'utf8');
}

/**
 * Desescapa un literal de TypeScript a la cadena que existe en memoria.
 *
 * Los dos extractores tienen que hacer exactamente esto, y por eso es una
 * función y no dos líneas repetidas: la primera corrida de este guardia acusó
 * como «sin traducir» una clave que estaba, porque uno de los dos dejaba el
 * `\n` escrito con barra y el otro no. El catálogo tiene el salto de línea de
 * verdad.
 */
function desescapar(crudo: string): string {
  return crudo
    .replace(/\\n/g, '\n')
    .replace(/\\'/g, "'")
    .replace(/\\"/g, '"');
}

/**
 * Los primeros argumentos literales de cada `t('…')` y cada `tr('…')`.
 *
 * El `tr?` no es cosmética: sin él la cobertura de la rebanada anterior
 * dejaba afuera **todas** las oraciones con énfasis, que son justo las que
 * pasan por `tr()`. El patrón pedía `t(` y en `tr(` no coincide. Estaban
 * traducidas, pero por disciplina y no porque el test lo exigiera: si
 * alguien le hubiera cambiado una coma a una de esas seis oraciones, el
 * test de huérfanas la habría acusado y el de cobertura no habría dicho
 * nada.
 */
function clavesDe(fuente: string): string[] {
  const out: string[] = [];
  const re = /\btr?\(\s*(['"])((?:[^\\\n]|\\.)*?)\1/g;
  for (const m of fuente.matchAll(re)) {
    const crudo = m[2];
    if (crudo) out.push(desescapar(crudo));
  }
  return out;
}

/**
 * Todos los literales de un archivo, sin filtrar, de las dos comillas.
 *
 * La doble no es un detalle: en JSX un atributo se escribe
 * `title="Texto"` con comilla doble, así que mirar sólo la simple deja
 * afuera justamente la forma en que se escribe un texto **sin** traducir
 * —el traducido va `title={t('Texto')}`, entre llaves y con simple—.
 */
function literalesDe(fuente: string): string[] {
  const out: string[] = [];
  const re = /'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"/g;
  for (const m of fuente.matchAll(re)) {
    const v = m[1] ?? m[2];
    if (v) out.push(desescapar(v));
  }
  return out;
}

/**
 * Desde la **declaración** de `nombre` hasta el `}` o el `]` que cierra en la
 * primera columna.
 *
 * Alcanza porque los bloques declarados son de primer nivel y el formato del
 * repo cierra ahí; si alguno dejara de cumplirlo, el bloque saldría vacío y el
 * test de más arriba lo acusa.
 *
 * Lo de la declaración no es un detalle: esto buscaba la **primera mención**
 * del nombre, y eso se equivocó dos veces. En la 2d-1 `clasificarAridez`
 * recortó desde una llamada trescientas líneas antes de la declaración y el
 * bloque salió vacío. En la 2d-2 las tres tablas del balance quedaron
 * nombradas en el docblock del módulo —arriba de todo— y el recorte arrancó
 * ahí, se llevó las ocho citas de fuente por delante y las exigió traducidas.
 * Las dos veces el error fue el mismo: **escribir el nombre de una tabla en
 * prosa, arriba, no debería cambiar lo que el test exige.** Si no hay
 * declaración reconocible se vuelve al comportamiento viejo, que para un
 * objeto con métodos sigue siendo lo que hay.
 */
function bloque(fuente: string, nombre: string): string {
  const decl = new RegExp(`\\b(?:const|let|var|function|class|enum)\\s+${nombre}\\b`)
    .exec(fuente);
  const i = decl ? decl.index : fuente.indexOf(nombre);
  if (i < 0) return '';
  const j = fuente.slice(i).search(/\n[}\]]/);
  return j < 0 ? fuente.slice(i) : fuente.slice(i, i + j);
}

/** Si un literal es texto de pantalla y no el id de un discriminante. */
function esProsa(v: string): boolean {
  if (v.length < 2) return false;
  if (/^[a-z0-9_.\-]+$/.test(v)) return false;
  // Clases de Tailwind: tienen espacios y mayúsculas como una oración, pero no
  // son texto. Entran por los `icon:` de los arrays de rótulos.
  if (/(^|\s)(w|h|p[xytblr]?|m[xytblr]?|text|bg|border|rounded|gap|flex)-/.test(v)) {
    return false;
  }
  // Un color tampoco. `#E76F51` tiene mayúsculas, así que pasaba por
  // rótulo de una palabra; entra por los `color:` de los diccionarios de
  // datos que esta rebanada declaró.
  if (/^#[0-9a-fA-F]{3,8}$/.test(v)) return false;
  return /[A-ZÁÉÍÓÚÑ¿¡]/.test(v) || /\s/.test(v) || /[áéíóúñ]/.test(v);
}

const clavesEnPantalla = new Set<string>();
for (const rel of TRADUCIDOS) for (const k of clavesDe(leer(rel))) clavesEnPantalla.add(k);

const clavesIndirectas = new Set<string>();
for (const { rel, nombre } of BLOQUES_INDIRECTOS) {
  // Sin comentarios: un literal escrito en un comentario no es un rótulo de
  // pantalla y no tiene por qué estar traducido. Lo acusó el arreglo de
  // `bloque()`, que al arrancar en la declaración llegó hasta un comentario
  // de `riel.tsx` que nombra «Más…» y lo exigió en el catálogo.
  for (const v of literalesDe(bloque(sinComentarios(leer(rel)), nombre))) {
    if (esProsa(v)) clavesIndirectas.add(v);
  }
}

/** Todo lo que está escrito como literal en los archivos declarados. */
const escritoEnElCodigo = new Set<string>();
for (const rel of [...TRADUCIDOS, ...new Set(BLOQUES_INDIRECTOS.map((b) => b.rel))]) {
  for (const v of literalesDe(leer(rel))) escritoEnElCodigo.add(v);
}

describe('los textos traducidos', () => {
  it('LAS PANTALLAS DECLARADAS EXISTEN Y LLAMAN A t()', () => {
    for (const rel of TRADUCIDOS) {
      expect(fs.existsSync(path.join(RAIZ, rel)), rel).toBe(true);
      expect(clavesDe(leer(rel)).length, rel).toBeGreaterThan(0);
    }
  });

  it('LOS BLOQUES INDIRECTOS EXISTEN Y TIENEN TEXTO', () => {
    for (const { rel, nombre } of BLOQUES_INDIRECTOS) {
      const b = bloque(leer(rel), nombre);
      expect(b.length, `${rel} → ${nombre}`).toBeGreaterThan(0);
      expect(literalesDe(b).filter(esProsa).length, `${rel} → ${nombre}`).toBeGreaterThan(0);
    }
  });

  it('TODA ORACIÓN DE ESAS PANTALLAS TIENE PORTUGUÉS', () => {
    const faltan = [...clavesEnPantalla].filter((k) => !(k in pt));
    expect(faltan, `sin traducir:\n${faltan.join('\n')}`).toEqual([]);
  });

  it('NINGUNA ORACIÓN DE UNA PANTALLA DECLARADA SE QUEDÓ SIN t()', () => {
    // La red que faltaba, y la que atrapa el olvido más fácil de todos.
    //
    // La cobertura de arriba pregunta si el catálogo tiene lo que `t()` le
    // pide: una oración que nunca llegó a `t()` no aparece en ninguna de las
    // dos direcciones, y la pantalla queda declarada traducida con prosa en
    // castellano adentro. Pasó: `MapaTerrenoApp` entró en la lista con
    // dieciocho oraciones sin traducir —los avisos de exportación, los dos
    // carteles de la barra de dibujo, el onboarding— y los tests dijeron
    // 100 % de cobertura.
    const sueltas: string[] = [];
    for (const rel of TRADUCIDOS) {
      const fuente = sinComentarios(leer(rel));
      const propias = new Set(clavesDe(fuente));
      for (const { rel: r, nombre } of BLOQUES_INDIRECTOS) {
        if (r === rel) for (const v of literalesDe(bloque(fuente, nombre))) propias.add(v);
      }
      // Las dos formas de escribir una oración: un literal y texto suelto
      // en el JSX. La segunda es la que se escapa de todo lo demás,
      // porque no es un literal y ningún extractor de claves la ve.
      for (const v of [...literalesDe(fuente), ...textoJsxDe(fuente)]) {
        if (pareceOracion(v) && !propias.has(v) && !SIN_TRADUCIR_A_PROPOSITO.has(v)) {
          sueltas.push(`${rel}: ${v}`);
        }
      }
    }
    expect([...new Set(sueltas)], `sin pasar por t():\n${sueltas.join('\n')}`).toEqual([]);
  });

  it('TODO RÓTULO TRADUCIDO EN EL BORDE TIENE PORTUGUÉS', () => {
    const faltan = [...clavesIndirectas].filter((k) => !(k in pt));
    expect(faltan, `sin traducir:\n${faltan.join('\n')}`).toEqual([]);
  });

  it('NINGUNA ENTRADA DEL CATÁLOGO QUEDÓ HUÉRFANA', () => {
    // La dirección que atrapa una edición: si le cambiaron una coma a la
    // oración, la clave vieja ya no está escrita en ninguna parte.
    const sobran = Object.keys(pt).filter((k) => !escritoEnElCodigo.has(k));
    expect(sobran, `ya no está escrito en el código:\n${sobran.join('\n')}`).toEqual([]);
  });

  it('LAS MARCAS {asi} SOBREVIVEN A LA TRADUCCIÓN', () => {
    // El que miente en vez de degradar: sin la marca, el número no sale.
    for (const [es, trad] of Object.entries(pt)) {
      expect(marcasDe(trad).sort(), es).toEqual(marcasDe(es).sort());
    }
  });

  it('EL ÉNFASIS *ASI* SOBREVIVE A LA TRADUCCIÓN', () => {
    // Mismo riesgo que las marcas, un grado menos grave: si la traducción
    // perdió el asterisco, se pierde la negrita; si quedó sin cerrar, aparece
    // un asterisco suelto en pantalla.
    for (const [es, trad] of Object.entries(pt)) {
      const enEs = partirEnfasis(es).filter((t) => t.fuerte).length;
      const enTrad = partirEnfasis(trad).filter((t) => t.fuerte).length;
      expect(enTrad, es).toBe(enEs);
      expect((trad.match(/\*/g) ?? []).length % 2, es).toBe(0);
    }
  });

  it('NINGUNA TRADUCCIÓN ESTÁ VACÍA', () => {
    for (const [es, trad] of Object.entries(pt)) {
      expect(trad.trim().length, es).toBeGreaterThan(0);
    }
  });

  it('UNA ORACIÓN IGUAL A SU CLAVE ESTÁ DECLARADA', () => {
    const iguales = Object.entries(pt)
      .filter(([es, trad]) => es === trad)
      .map(([es]) => es)
      .filter((es) => palabrasTraducibles(es) >= PALABRAS_PARA_SOSPECHAR)
      .filter((es) => !IGUALES_A_PROPOSITO.has(es));
    expect(iguales, `¿sin traducir?\n${iguales.join('\n')}`).toEqual([]);
  });

  it('EL AVISO DE RESTAURAR PROMETE LOS NOMBRES QUE VAN A QUEDAR', () => {
    // El aviso del botón «Restaurar carpetas de la Escala» enumera las ocho
    // carpetas que el botón crea, y esas quedan escritas en el proyecto y
    // salen en el DXF. Traducirlas ahi sería prometer una carpeta «Solo» que
    // después se llama «Suelo». Es la regla de los planes un paso más
    // adentro: no se protege un nombre de producto sino uno que además se
    // compara.
    //
    // La red va sobre **esta** oración y no sobre todo el catálogo, porque
    // los mismos ocho nombres son también los rótulos de los grupos del riel
    // —`GRUPOS_RIEL`— y ahí sí se traducen: son pura pantalla. La
    // consecuencia es visible y vale decirla: en portugués el riel dice
    // «3 · Água» y la carpeta del proyecto sigue diciendo «3 · Agua».
    // Unificarlas es una decisión de producto —hay proyectos guardados con
    // esos nombres— y no un efecto de haber traducido un panel.
    const aviso = Object.keys(pt).find((k) => k.startsWith('Crea las 8 carpetas'));
    expect(aviso, 'el aviso del botón ya no está en el catálogo').toBeDefined();
    for (const carpeta of PLANTILLA_KEYLINE) {
      expect(pt[aviso!], carpeta).toContain(carpeta);
    }
  });

  it('LOS NOMBRES DE PLAN NO SE TRADUCEN: SON EL CATÁLOGO', () => {
    // `packages/config/src/acequia.ts` es la única fuente. Un «Semente» acá
    // sería un quinto plan que no existe.
    for (const [es, trad] of Object.entries(pt)) {
      if (NO_SON_EL_PLAN.has(es)) continue;
      for (const plan of ['Semilla', 'Personal', 'Profesional', 'Estudio']) {
        if (es.includes(plan)) expect(trad, es).toContain(plan);
      }
    }
  });

  it('LA LEY ARGENTINA SE NOMBRA COMO SE LLAMA', () => {
    for (const [es, trad] of Object.entries(pt)) {
      if (es.includes('Ley 24.240')) expect(trad, es).toContain('Ley 24.240');
    }
  });
});

describe('la degradación de t()', () => {
  it('EL CASTELLANO NO TOCA NINGÚN CATÁLOGO', () => {
    const t = textos('es');
    expect(t('Una oración que no está en ningún catálogo')).toBe(
      'Una oración que no está en ningún catálogo',
    );
  });

  it('LO QUE FALTA SALE EN CASTELLANO, NO VACÍO NI CON LA CLAVE CRUDA', () => {
    const t = textos('pt');
    expect(t('Esta oración todavía no se tradujo')).toBe('Esta oración todavía no se tradujo');
    expect(t('Ingresar')).toBe('Entrar');
  });

  it('UN CATÁLOGO AUSENTE NO ROMPE NADA', () => {
    // `fr` está en `Locale` y no tiene catálogo: tiene que salir castellano.
    expect(textos('fr')('Ingresar')).toBe('Ingresar');
    expect(traducir(undefined, 'Ingresar')).toBe('Ingresar');
  });

  it('LAS MARCAS SE INTERPOLAN EN LOS DOS IDIOMAS', () => {
    expect(textos('es')('¡Listo! Tu prueba de {dias} días está activa.', { dias: 7 }))
      .toBe('¡Listo! Tu prueba de 7 días está activa.');
    expect(textos('pt')('¡Listo! Tu prueba de {dias} días está activa.', { dias: 7 }))
      .toBe('Pronto! Seu teste de 7 dias está ativo.');
  });

  it('UNA MARCA SIN VALOR QUEDA A LA VISTA Y NO SE COME EL TEXTO', () => {
    // Visible y feo es mejor que silencioso: si falta el valor hay que verlo.
    expect(interpolar('Tu prueba de {dias} días', {})).toBe('Tu prueba de {dias} días');
    expect(interpolar('Tu prueba de {dias} días')).toBe('Tu prueba de {dias} días');
  });

  it('UN CERO SE INTERPOLA, NO SE CAE', () => {
    expect(interpolar('{dias} días', { dias: 0 })).toBe('0 días');
  });
});

describe('el énfasis dentro de la oración', () => {
  it('PARTE LA ORACIÓN EN TRAMOS', () => {
    expect(partirEnfasis('Colocalo *a escala real* sobre el mapa.')).toEqual([
      { texto: 'Colocalo ', fuerte: false },
      { texto: 'a escala real', fuerte: true },
      { texto: ' sobre el mapa.', fuerte: false },
    ]);
  });

  it('UNA ORACIÓN SIN ÉNFASIS ES UN TRAMO SOLO', () => {
    expect(partirEnfasis('Sin nada resaltado')).toEqual([
      { texto: 'Sin nada resaltado', fuerte: false },
    ]);
  });

  it('DOS ÉNFASIS EN LA MISMA ORACIÓN', () => {
    const tramos = partirEnfasis('los *redondos* y los *canteros* se dibujan');
    expect(tramos.filter((t) => t.fuerte).map((t) => t.texto)).toEqual(['redondos', 'canteros']);
  });

  it('UN ASTERISCO SIN CERRAR NO SE COME EL RESTO', () => {
    // Degradar mostrando un asterisco de más es visible y se arregla; comerse
    // media oración sería la mentira silenciosa que esto evita.
    expect(partirEnfasis('Queda *abierto y sigue')).toEqual([
      { texto: 'Queda *abierto y sigue', fuerte: false },
    ]);
  });

  it('EL ÉNFASIS CONVIVE CON LAS MARCAS', () => {
    const tramos = partirEnfasis(interpolar('Hay *{n} swales* en el plano', { n: 3 }));
    expect(tramos.filter((t) => t.fuerte).map((t) => t.texto)).toEqual(['3 swales']);
  });

  it('UNA CADENA VACÍA DEVUELVE UN TRAMO VACÍO, NO UNA LISTA VACÍA', () => {
    expect(partirEnfasis('')).toEqual([{ texto: '', fuerte: false }]);
  });
});

import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { interpolar, marcasDe, partirEnfasis, traducir } from '@arteytierra/i18n/catalogo';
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
];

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

const IGUALES_A_PROPOSITO = new Set([
  'Mínimo 8 caracteres',
  'Enter finaliza · Esc cancela',
  'Modo ortogonal 90° (F8)',
  'Escala gráfica aproximada',
  'Paleta de comandos (Ctrl+K)',
]);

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

/** Los primeros argumentos literales de cada `t('…')` del archivo. */
function clavesDe(fuente: string): string[] {
  const out: string[] = [];
  const re = /\bt\(\s*(['"])((?:[^\\\n]|\\.)*?)\1/g;
  for (const m of fuente.matchAll(re)) {
    const crudo = m[2];
    if (crudo) out.push(desescapar(crudo));
  }
  return out;
}

/** Todos los literales de comilla simple de un archivo, sin filtrar. */
function literalesDe(fuente: string): string[] {
  const out: string[] = [];
  for (const m of fuente.matchAll(/'((?:[^'\\\n]|\\.)*)'/g)) {
    const v = m[1];
    if (v) out.push(desescapar(v));
  }
  return out;
}

/**
 * Desde `nombre` hasta el `}` o el `]` que cierra en la primera columna.
 *
 * Alcanza porque los bloques declarados son de primer nivel y el formato del
 * repo cierra ahí; si alguno dejara de cumplirlo, el bloque saldría vacío y el
 * test de más arriba lo acusa.
 */
function bloque(fuente: string, nombre: string): string {
  const i = fuente.indexOf(nombre);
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
  return /[A-ZÁÉÍÓÚÑ¿¡]/.test(v) || /\s/.test(v) || /[áéíóúñ]/.test(v);
}

const clavesEnPantalla = new Set<string>();
for (const rel of TRADUCIDOS) for (const k of clavesDe(leer(rel))) clavesEnPantalla.add(k);

const clavesIndirectas = new Set<string>();
for (const { rel, nombre } of BLOQUES_INDIRECTOS) {
  for (const v of literalesDe(bloque(leer(rel), nombre))) {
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

  it('LOS NOMBRES DE PLAN NO SE TRADUCEN: SON EL CATÁLOGO', () => {
    // `packages/config/src/acequia.ts` es la única fuente. Un «Semente» acá
    // sería un quinto plan que no existe.
    for (const [es, trad] of Object.entries(pt)) {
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

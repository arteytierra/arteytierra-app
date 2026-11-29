import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { interpolar, marcasDe, traducir } from '@arteytierra/i18n/catalogo';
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
 * 2. **Cobertura del 100 % en lo declarado traducido.** Si una pantalla del
 *    camino de la cuenta gana una oración y el catálogo no, el test lo dice.
 * 3. **Sin entradas huérfanas.** Una clave que ya no está en ninguna pantalla
 *    es prosa traducida que se paga y no se usa, y suele ser el rastro de una
 *    edición del castellano que dejó la traducción atrás.
 * 4. **La degradación.** Lo que falta sale en castellano, nunca vacío y nunca
 *    con la clave cruda a la vista.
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
];

// `app/canjear/page.tsx` no está en la lista y no es un olvido: no tiene
// una oración propia, sólo le pasa el idioma a `CanjearForm`. El primer
// test lo acusó por eso, y tenía razón.

/**
 * Archivos que no llaman a `t()` pero cuyos textos pasan por el catálogo.
 *
 * `lib/suscripcionEstado.ts` devuelve el rótulo en castellano y el panel lo
 * traduce en el borde con `t(rotuloEstado(...))`. Es la ventaja de que la
 * clave sea el castellano —no hay que meterle un traductor al motor—, pero
 * entonces esas claves no aparecen dentro de ningún `t('…')` y el test de
 * huérfanos las acusaría.
 */
const INDIRECTOS = ['lib/suscripcionEstado.ts'];

/**
 * Entradas que en portugués se escriben igual que en castellano.
 *
 * Están declaradas una por una porque una traducción idéntica a su clave es,
 * casi siempre, una que se olvidaron de traducir.
 */
const IGUALES_A_PROPOSITO = new Set([
  'Idioma',
  'Estado',
  'Vencido',
  'Vencida',
  'Enviando…',
  'Activando…',
  'Recuperar acceso',
  'Mínimo 8 caracteres',
]);

function leer(rel: string): string {
  return fs.readFileSync(path.join(RAIZ, rel), 'utf8');
}

/** Los primeros argumentos literales de cada `t('…')` del archivo. */
function clavesDe(fuente: string): string[] {
  const out: string[] = [];
  const re = /\bt\(\s*(['"])((?:[^\\\n]|\\.)*?)\1/g;
  for (const m of fuente.matchAll(re)) {
    const crudo = m[2];
    if (crudo) out.push(crudo.replace(/\\'/g, "'").replace(/\\"/g, '"'));
  }
  return out;
}

/** Los literales castellanos de un archivo indirecto. */
function literalesDe(fuente: string): string[] {
  const out: string[] = [];
  for (const m of fuente.matchAll(/'((?:[^'\\\n]|\\.)*)'/g)) {
    const v = m[1];
    // Arranca en mayúscula: así entran los rótulos de una sola palabra
    // ('Activa', 'Vencida') y quedan afuera los ids del discriminante
    // ('sin_suscripcion', 'prueba'), que no son texto de pantalla.
    if (v && /^[A-ZÁÉÍÓÚÑ]/.test(v)) out.push(v.replace(/\\'/g, "'"));
  }
  return out;
}

const clavesEnPantalla = new Set<string>();
for (const rel of TRADUCIDOS) for (const k of clavesDe(leer(rel))) clavesEnPantalla.add(k);
const clavesIndirectas = new Set<string>();
for (const rel of INDIRECTOS) for (const k of literalesDe(leer(rel))) clavesIndirectas.add(k);

describe('los textos traducidos', () => {
  it('LAS PANTALLAS DECLARADAS EXISTEN Y LLAMAN A t()', () => {
    for (const rel of TRADUCIDOS) {
      expect(fs.existsSync(path.join(RAIZ, rel)), rel).toBe(true);
      expect(clavesDe(leer(rel)).length, rel).toBeGreaterThan(0);
    }
  });

  it('TODA ORACIÓN DE ESAS PANTALLAS TIENE PORTUGUÉS', () => {
    const faltan = [...clavesEnPantalla].filter((k) => !(k in pt));
    expect(faltan, `sin traducir:\n${faltan.join('\n')}`).toEqual([]);
  });

  it('NINGUNA ENTRADA DEL CATÁLOGO QUEDÓ HUÉRFANA', () => {
    const sobran = Object.keys(pt).filter(
      (k) => !clavesEnPantalla.has(k) && !clavesIndirectas.has(k),
    );
    expect(sobran, `ya no está en ninguna pantalla:\n${sobran.join('\n')}`).toEqual([]);
  });

  it('LAS MARCAS {asi} SOBREVIVEN A LA TRADUCCIÓN', () => {
    // El que miente en vez de degradar: sin la marca, el número no sale.
    for (const [es, trad] of Object.entries(pt)) {
      expect(marcasDe(trad).sort(), es).toEqual(marcasDe(es).sort());
    }
  });

  it('NINGUNA TRADUCCIÓN ESTÁ VACÍA', () => {
    for (const [es, trad] of Object.entries(pt)) {
      expect(trad.trim().length, es).toBeGreaterThan(0);
    }
  });

  it('UNA TRADUCCIÓN IGUAL A SU CLAVE ESTÁ DECLARADA', () => {
    const iguales = Object.entries(pt)
      .filter(([es, trad]) => es === trad && !IGUALES_A_PROPOSITO.has(es))
      .map(([es]) => es);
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

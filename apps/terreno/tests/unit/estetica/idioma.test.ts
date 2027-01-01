/**
 * El idioma sale de un solo lugar, y nadie lo puede volver a clavar.
 *
 * Antes de la fase 1 del plan de idiomas, el formateo de acequia estaba en 376
 * llamadas con `'es-AR'` escrito adentro, repartidas en 75 archivos. Con eso la
 * app podía estar perfectamente traducida y seguir imprimiéndole «1.418,4» a un
 * lector de Texas, que lo lee como uno coma cuatro: **mil veces menos**, sin
 * una excepción, sin un test rojo y sin que nadie que lea castellano lo vea
 * nunca.
 *
 * Estos tests son los que impiden que vuelva. Los dos primeros son los que
 * importan: si alguien escribe una etiqueta de idioma en una pantalla, o le
 * pasa un literal a `Intl`, se pone rojo.
 */
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  DEFAULT_LOCALE,
  LOCALE_NATIVE_TAGS,
  elegirLocale,
  etiquetaIntl,
  formatearDecimales,
  formatearEntero,
  formatearHasta,
  formatearNumero,
  localesDeAcceptLanguage,
  localesHabilitados,
  minusculas,
  type Locale,
} from '@arteytierra/i18n';
import { formatearFechaHoraCorta, formatearFechaLarga } from '@arteytierra/i18n/fechas';
import { LOCALES_CON_INTERFAZ } from '../../../lib/idiomas';

const RAIZ = path.resolve(__dirname, '../../..');
const SALTAR = new Set(['node_modules', '.next', 'dist', 'tests', 'public']);

function archivosDeCodigo(dir: string, acc: string[] = []): string[] {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) {
      if (!SALTAR.has(e.name)) archivosDeCodigo(path.join(dir, e.name), acc);
    } else if (/\.tsx?$/.test(e.name)) {
      acc.push(path.join(dir, e.name));
    }
  }
  return acc;
}

/**
 * Sin comentarios: este repo cita el `'es-AR'` en los comentarios a propósito,
 * para explicar por qué el punto de miles es una trampa. Lo que no puede haber
 * es una etiqueta en el código que se ejecuta.
 */
function sinComentarios(s: string): string {
  return s.replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/(^|[^:/])\/\/[^\n]*/g, '$1 ');
}

/**
 * Y sin URLs: la página de vegetación del IBGE se cita con `?lang=pt-BR`
 * adentro, y eso no es una decisión de formato, es la dirección de la fuente.
 */
function sinUrls(s: string): string {
  return s.replace(/https?:\/\/[^'"`\s)]+/g, ' ');
}

/** `toLocaleString('…')`, `toLocaleDateString("…")`, `new Intl.NumberFormat('…')`. */
const INTL_CON_LITERAL =
  /(?:toLocale(?:Date|Time)?String|toLocaleLowerCase|toLocaleUpperCase)\(\s*['"`]|new\s+Intl\.\w+\(\s*['"`]/;

describe('la etiqueta del idioma vive en @arteytierra/i18n y en ningún otro lado', () => {
  const codigo = archivosDeCodigo(RAIZ).map(
    (p) =>
      [
        path.relative(RAIZ, p).replace(/\\/g, '/'),
        sinUrls(sinComentarios(fs.readFileSync(p, 'utf8'))),
      ] as const,
  );

  it('NINGÚN ARCHIVO DE acequia ESCRIBE UNA ETIQUETA DE IDIOMA', () => {
    const tags = Object.values(LOCALE_NATIVE_TAGS);
    const culpables = codigo
      .filter(([, s]) => tags.some((t) => s.includes(t)))
      .map(([rel]) => rel);
    expect(culpables).toEqual([]);
  });

  it('Y NADIE LE PASA UN LITERAL A Intl: LA ETIQUETA SIEMPRE SE PIDE', () => {
    // Ésta es la red más ancha: agarra también un `'de-DE'` que no esté en la
    // lista de los cuatro idiomas de la casa.
    const culpables = codigo
      .filter(([, s]) => INTL_CON_LITERAL.test(s))
      .map(([rel]) => rel);
    expect(culpables).toEqual([]);
  });

  it('LAS CUATRO ETIQUETAS SALEN DE etiquetaIntl', () => {
    expect(etiquetaIntl('es')).toBe('es-AR');
    expect(etiquetaIntl('en')).toBe('en-US');
    expect(etiquetaIntl('fr')).toBe('fr-FR');
    expect(etiquetaIntl('pt')).toBe('pt-BR');
    expect(etiquetaIntl()).toBe('es-AR');
  });
});

describe('formatearNumero reemplaza a toLocaleString sin cambiar lo que imprime', () => {
  const casos = [0, 1, 1.5, 12.34, 1234, 1418.4, 23742, 1234567, 0.0456, -84.0769];

  it('SIN OPCIONES DEVUELVE EXACTAMENTE LO QUE DEVOLVÍA toLocaleString(es-AR)', () => {
    for (const n of casos) {
      expect(formatearNumero(n)).toBe(n.toLocaleString('es-AR'));
    }
  });

  it('CON DECIMALES MÁXIMOS TAMBIÉN', () => {
    for (const n of casos) {
      for (const d of [0, 1, 2, 3]) {
        expect(formatearHasta(n, d)).toBe(
          n.toLocaleString('es-AR', { maximumFractionDigits: d }),
        );
      }
    }
  });

  it('Y CON DECIMALES EXACTOS TAMBIÉN', () => {
    for (const n of casos) {
      for (const d of [0, 1, 2]) {
        expect(formatearDecimales(n, d)).toBe(
          n.toLocaleString('es-AR', { minimumFractionDigits: d, maximumFractionDigits: d }),
        );
      }
    }
  });

  it('UN VALOR NO FINITO SIGUE SALIENDO COMO SALÍA: BASURA VISIBLE, NO UN NÚMERO', () => {
    // Que un NaN llegue al informe es un problema de quien calcula el valor.
    // Lo que no puede pasar es que el formateador lo disimule con un cero.
    expect(formatearNumero(NaN)).toBe(NaN.toLocaleString('es-AR'));
    expect(formatearNumero(Infinity)).toBe(Infinity.toLocaleString('es-AR'));
    expect(formatearNumero(NaN)).not.toBe('0');
  });
});

describe('el mismo número en otro idioma es otro string, y ahí está el riesgo', () => {
  it('1.418,4 EN CASTELLANO ES 1,418.4 EN INGLÉS', () => {
    expect(formatearDecimales(1418.4, 1, 'es')).toBe('1.418,4');
    expect(formatearDecimales(1418.4, 1, 'en')).toBe('1,418.4');
  });

  it('EL MILLÓN CAMBIA DE SEPARADOR SEGÚN EL IDIOMA', () => {
    const vistos = (['es', 'en', 'fr', 'pt'] as Locale[]).map((l) =>
      formatearEntero(1234567, l),
    );
    expect(vistos[0]).toBe('1.234.567');
    expect(vistos[1]).toBe('1,234,567');
    // El francés usa espacio fino. Lo que importa es que no sean todos iguales:
    // si lo fueran, el formateo no estaría pasando por Intl.
    expect(new Set(vistos).size).toBeGreaterThan(1);
  });

  it('LA FECHA LARGA Y LA CORTA TAMBIÉN CAMBIAN', () => {
    const d = new Date('2026-11-28T19:55:00Z');
    expect(formatearFechaLarga(d, 'es')).not.toBe(formatearFechaLarga(d, 'en'));
    expect(formatearFechaHoraCorta(d, 'es')).not.toBe(formatearFechaHoraCorta(d, 'en'));
  });

  it('Y LAS MINÚSCULAS SE PIDEN CON EL IDIOMA', () => {
    expect(minusculas('Lomada Suave')).toBe('lomada suave');
  });
});

describe('la bandera no puede ofrecer un idioma que no existe', () => {
  it('ACEQUIA TIENE INTERFAZ EN CASTELLANO, PORTUGUÉS E INGLÉS, Y EN NADA MÁS', () => {
    // Cambió con la fase 2, que es lo que el test anterior anunciaba. Sumar un
    // idioma más acá sin traducir nada haría que la app saliera en castellano
    // con el `lang` de otro idioma.
    expect([...LOCALES_CON_INTERFAZ]).toEqual(['es', 'pt', 'en']);
  });

  it('ESTAR ESCRITO NO ES ESTAR PRENDIDO: SIN BANDERA SALE CASTELLANO', () => {
    // La red que impide que el portugués a medio escribir salga por accidente:
    // en producción `ENABLE_LOCALES` no está puesta.
    expect(localesHabilitados(undefined, LOCALES_CON_INTERFAZ)).toEqual(['es']);
    expect(localesHabilitados('', LOCALES_CON_INTERFAZ)).toEqual(['es']);
  });

  it('ENABLE_LOCALES=fr NO ENCIENDE EL FRANCÉS, QUE NO ESTÁ ESCRITO', () => {
    expect(localesHabilitados('fr', LOCALES_CON_INTERFAZ)).toEqual(['es']);
    expect(localesHabilitados('en,fr', LOCALES_CON_INTERFAZ)).toEqual(['es', 'en']);
  });

  it('ENABLE_LOCALES=pt SÍ ENCIENDE EL PORTUGUÉS, QUE SÍ LO ESTÁ', () => {
    expect(localesHabilitados('pt', LOCALES_CON_INTERFAZ)).toEqual(['es', 'pt']);
    expect(localesHabilitados('pt,en', LOCALES_CON_INTERFAZ)).toEqual(['es', 'pt', 'en']);
  });

  it('PERO SÍ LO ENCIENDE CUANDO EL IDIOMA ESTÁ ESCRITO', () => {
    expect(localesHabilitados('pt', ['es', 'pt'])).toEqual(['es', 'pt']);
    expect(localesHabilitados(' PT , en ', ['es', 'en', 'pt'])).toEqual(['es', 'pt', 'en']);
  });

  it('Y EL CASTELLANO NO SE PUEDE APAGAR: ES LA FUENTE', () => {
    expect(localesHabilitados('', ['es'])).toEqual(['es']);
    expect(localesHabilitados(undefined, ['es', 'en'])).toEqual(['es']);
    expect(localesHabilitados('es,xx,,klingon', ['es', 'en'])).toEqual(['es']);
  });
});

describe('qué idioma gana', () => {
  const habilitados: Locale[] = ['es', 'en', 'pt'];

  it('EL PERFIL LE GANA A LA COOKIE, PORQUE VIAJA CON LA PERSONA', () => {
    expect(elegirLocale(['pt', 'en'], habilitados)).toBe('pt');
  });

  it('UN IDIOMA QUE NO ESTÁ HABILITADO SE SALTEA, NO ROMPE', () => {
    expect(elegirLocale(['fr', 'en'], habilitados)).toBe('en');
  });

  it('UN VALOR EDITADO A MANO EN LA COOKIE NO ES UN ERROR: ES CASTELLANO', () => {
    expect(elegirLocale(['../../etc/passwd', null, undefined], habilitados)).toBe(DEFAULT_LOCALE);
    expect(elegirLocale([], habilitados)).toBe(DEFAULT_LOCALE);
  });

  it('EL ACCEPT-LANGUAGE SE LEE EN EL ORDEN EN QUE LO ESCRIBIÓ EL NAVEGADOR', () => {
    expect(localesDeAcceptLanguage('pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7')).toEqual(['pt', 'en']);
    expect(localesDeAcceptLanguage('de-DE,de;q=0.9')).toEqual([]);
    expect(localesDeAcceptLanguage(null)).toEqual([]);
  });
});

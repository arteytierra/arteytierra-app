/**
 * Las páginas traducidas, contra el castellano de hoy.
 *
 * El 28/11/2026 la auditoría de las veinte páginas en inglés y francés —que
 * nadie había comparado en meses— encontró esto: la ficha de Gírgolas cobraba
 * $60.000 por módulo y $150.000 el ciclo, con una conversión fija a dólares y
 * euros en la francesa, cuando el catálogo dice «Consultanos» en las dos
 * opciones; las dos fichas de Mi Tierra Mi Casa ofrecían pago en tres cuotas
 * contra el «Pago único» del castellano; las asesorías tenían un tercer
 * producto de USD 40 por sesión que no existe; y «Nosotros» en inglés anunciaba
 * +10.000 personas formadas donde el castellano dice +500.
 *
 * Ninguna de esas cosas la ve nunca alguien que lee castellano. Esto sí.
 */

import { describe, it, expect } from 'vitest';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';
import {
  ALL_LOCALES,
  DEFAULT_LOCALE,
  LOCALES_CON_PAGINAS,
  RUTAS_TRADUCIDAS,
  enabledLocales,
  type Locale,
} from '@/lib/i18n/config';
import { languagesFor } from '@/lib/seo/hreflang';

const APP = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'app');
const EXTRAS = ALL_LOCALES.filter((l): l is Exclude<Locale, 'es'> => l !== DEFAULT_LOCALE);

describe('qué idiomas tienen páginas', () => {
  it('LOCALES_CON_PAGINAS dice la verdad sobre lo que hay en app/', () => {
    // El castellano no tiene carpeta: vive en la raíz.
    expect(LOCALES_CON_PAGINAS).toContain(DEFAULT_LOCALE);
    for (const locale of EXTRAS) {
      const hayCarpeta = existsSync(join(APP, locale, 'page.tsx'));
      expect(
        LOCALES_CON_PAGINAS.includes(locale),
        hayCarpeta
          ? `app/${locale} existe y no está en LOCALES_CON_PAGINAS`
          : `LOCALES_CON_PAGINAS dice ${locale} pero no existe app/${locale}/page.tsx`,
      ).toBe(hayCarpeta);
    }
  });

  it('una bandera no puede encender un idioma sin páginas', () => {
    // El portugués tiene el diccionario completo y cero páginas: poner
    // ENABLE_LOCALES=en,fr,pt en el panel ofrecía «Português» y daba 404.
    const antes = process.env.ENABLE_LOCALES;
    try {
      process.env.ENABLE_LOCALES = EXTRAS.join(',');
      const activos = enabledLocales();
      for (const locale of EXTRAS) {
        expect(
          activos.includes(locale),
          `${locale} se enciende sin tener páginas`,
        ).toBe(LOCALES_CON_PAGINAS.includes(locale));
      }
    } finally {
      if (antes === undefined) delete process.env.ENABLE_LOCALES;
      else process.env.ENABLE_LOCALES = antes;
    }
  });

  it('cada idioma con páginas cubre todas las rutas traducidas', () => {
    for (const locale of EXTRAS) {
      if (!LOCALES_CON_PAGINAS.includes(locale)) continue;
      for (const ruta of RUTAS_TRADUCIDAS) {
        const carpeta = ruta === '/' ? join(APP, locale) : join(APP, locale, ...ruta.slice(1).split('/'));
        expect(
          existsSync(join(carpeta, 'page.tsx')),
          `falta app/${locale}${ruta}/page.tsx`,
        ).toBe(true);
      }
    }
  });

  it('no hay páginas traducidas fuera de la lista', () => {
    // Una página traducida que no está en RUTAS_TRADUCIDAS es trabajo pago que
    // el selector de idioma no ofrece nunca.
    for (const locale of EXTRAS) {
      if (!LOCALES_CON_PAGINAS.includes(locale)) continue;
      for (const ruta of rutasDe(join(APP, locale))) {
        expect(
          RUTAS_TRADUCIDAS.includes(ruta),
          `app/${locale}${ruta} existe y no está en RUTAS_TRADUCIDAS`,
        ).toBe(true);
      }
    }
  });
});

/** Las rutas con `page.tsx` que hay abajo de una carpeta de idioma. */
function rutasDe(raiz: string, prefijo = ''): string[] {
  if (!existsSync(raiz)) return [];
  const fuera: string[] = [];
  if (existsSync(join(raiz, 'page.tsx'))) fuera.push(prefijo === '' ? '/' : prefijo);
  for (const nombre of readdirSync(raiz)) {
    const hijo = join(raiz, nombre);
    if (!statSync(hijo).isDirectory()) continue;
    fuera.push(...rutasDe(hijo, `${prefijo}/${nombre}`));
  }
  return fuera;
}

/** El archivo sin comentarios: lo que de verdad sale a pantalla. */
function sinComentarios(fuente: string): string {
  return fuente
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, ' ')
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/(^|[^:\w])\/\/[^\n]*/g, '$1 ');
}

const IMPORTE = /(?:\$|US\$|USD|ARS|€)\s?\d[\d.,]*|\d[\d.,]*\s?(?:ARS|USD|€)/g;

describe('los precios de un curso viven en el catálogo', () => {
  const fichas = EXTRAS.filter(l => LOCALES_CON_PAGINAS.includes(l)).flatMap(locale => {
    const base = join(APP, locale, 'cursos');
    return rutasDe(base).map(ruta => ({
      locale,
      ruta: `/${locale}/cursos${ruta === '/' ? '' : ruta}`,
      archivo: ruta === '/' ? join(base, 'page.tsx') : join(base, ...ruta.slice(1).split('/'), 'page.tsx'),
    }));
  });

  it('hay fichas de curso traducidas que revisar', () => {
    expect(fichas.length).toBeGreaterThan(0);
  });

  it.each(fichas)('$ruta no escribe un importe a mano', ({ archivo }) => {
    // Los precios salen de `lib/courses/data.ts` y los formatea `formato.ts`.
    // Un importe tipeado en una página traducida es una copia que nadie va a
    // volver a comparar: así quedaron publicados por meses los $60.000 de
    // Gírgolas y el pago en tres cuotas de Mi Tierra Mi Casa.
    const encontrados = sinComentarios(readFileSync(archivo, 'utf8')).match(IMPORTE) ?? [];
    expect(encontrados, `importes escritos a mano: ${encontrados.join(', ')}`).toEqual([]);
  });
});

describe('los enlaces del pie', () => {
  // El pie está en las ciento veintitrés páginas del sitio: un enlace roto acá
  // está roto en todas. Y si apunta al castellano desde una página en inglés
  // teniendo versión en inglés, el visitante se cae del idioma sin pedirlo.
  const fuente = readFileSync(join(APP, '..', 'components', 'site', 'SiteFooter.tsx'), 'utf8');
  const enlaces = [...sinComentarios(fuente).matchAll(/href: '([^']+)'/g)].map(m => m[1]!);

  it('el pie tiene enlaces que revisar', () => {
    expect(enlaces.length).toBeGreaterThan(10);
  });

  it('cada enlace con prefijo de idioma existe como página', () => {
    for (const href of enlaces) {
      const locale = href.split('/')[1];
      if (!EXTRAS.includes(locale as Exclude<Locale, 'es'>)) continue;
      const resto = href.slice(locale!.length + 1) || '/';
      expect(
        RUTAS_TRADUCIDAS.includes(resto),
        `el pie en ${locale} enlaza ${href} y esa ruta no está traducida`,
      ).toBe(true);
    }
  });

  it('cada enlace sin prefijo existe en castellano', () => {
    for (const href of enlaces) {
      const locale = href.split('/')[1];
      if (EXTRAS.includes(locale as Exclude<Locale, 'es'>)) continue;
      const carpeta = join(APP, ...href.slice(1).split('/'));
      expect(existsSync(join(carpeta, 'page.tsx')), `el pie enlaza ${href}`).toBe(true);
    }
  });
});

describe('el hreflang no declara una alternativa que no existe', () => {
  const antes = process.env.ENABLE_LOCALES;

  it('una ruta traducida declara los idiomas encendidos', () => {
    try {
      process.env.ENABLE_LOCALES = 'en,fr';
      const langs = languagesFor('/diseno');
      expect(langs).toBeDefined();
      expect(Object.keys(langs!).sort()).toEqual(['en', 'es-AR', 'fr', 'x-default']);
      expect(langs!['en']).toMatch(/\/en\/diseno$/);
    } finally {
      if (antes === undefined) delete process.env.ENABLE_LOCALES;
      else process.env.ENABLE_LOCALES = antes;
    }
  });

  it('una ruta sin traducir no declara nada', () => {
    try {
      process.env.ENABLE_LOCALES = 'en,fr';
      for (const ruta of ['/carrito', '/blog/un-post', '/tienda/un-producto', '/aula/clase-3']) {
        expect(languagesFor(ruta), ruta).toBeUndefined();
      }
    } finally {
      if (antes === undefined) delete process.env.ENABLE_LOCALES;
      else process.env.ENABLE_LOCALES = antes;
    }
  });

  it('sin idiomas encendidos no hay hreflang', () => {
    try {
      process.env.ENABLE_LOCALES = '';
      expect(languagesFor('/')).toBeUndefined();
    } finally {
      if (antes === undefined) delete process.env.ENABLE_LOCALES;
      else process.env.ENABLE_LOCALES = antes;
    }
  });
});

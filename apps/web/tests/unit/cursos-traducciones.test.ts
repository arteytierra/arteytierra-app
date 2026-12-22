/**
 * Las versiones traducidas de un curso tienen que cubrir lo que el catálogo
 * dice que el curso tiene.
 *
 * Esto existe por un caso real: durante un mes las fichas en inglés y francés
 * anunciaron un intensivo de dos días, el 5 y el 6 de diciembre, mientras la
 * castellana ya decía cuatro días del 5 al 8. Nada lo comparaba. Ahora los
 * datos salen del catálogo y lo único escrito por idioma es la prosa — y si
 * falta la prosa de un módulo o de una opción, el módulo o la opción
 * desaparecen en silencio de esa página. Esto lo impide.
 */

import { describe, it, expect } from 'vitest';
import { COURSES, INTENSIVO_BIOARQ } from '@/lib/courses/data';
import { COURSE_TRADUCCIONES } from '@/lib/courses/traducciones';
import {
  PRECIOS_SIN_IMPORTE,
  aniosDelCalendario,
  cantidadDeDias,
  diaDeLaSemana,
  fechaSola,
  horarioApertura,
  montoDePrecio,
  precioParaMostrar,
  rangoFechas,
  rangoPrecios,
} from '@/lib/courses/formato';

describe('traducciones de cursos', () => {
  const pares = Object.entries(COURSE_TRADUCCIONES).flatMap(([slug, porIdioma]) =>
    Object.entries(porIdioma).map(([locale, t]) => ({ slug, locale, t })),
  );

  it('hay al menos un curso traducido', () => {
    expect(pares.length).toBeGreaterThan(0);
  });

  it.each(pares)('$slug · $locale traduce todos los módulos del catálogo', ({ slug, t }) => {
    const course = COURSES[slug];
    expect(course, `el slug "${slug}" no está en el catálogo`).toBeDefined();
    const faltan = course!.modulos.map(m => m.num).filter(num => !t!.modulos[num]);
    expect(faltan, `módulos sin traducir en "${slug}"`).toEqual([]);
  });

  it.each(pares)('$slug · $locale no traduce módulos que ya no existen', ({ slug, t }) => {
    const course = COURSES[slug];
    const existentes = new Set(course!.modulos.map(m => m.num));
    const sobran = Object.keys(t!.modulos).filter(num => !existentes.has(num));
    expect(sobran, `traducciones huérfanas en "${slug}"`).toEqual([]);
  });

  it.each(pares)('$slug · $locale traduce todas las opciones de precio', ({ slug, t }) => {
    const course = COURSES[slug];
    const faltan = course!.opciones.map(o => o.id).filter(id => !t!.opciones[id]);
    expect(faltan, `opciones sin traducir en "${slug}"`).toEqual([]);
  });

  it.each(pares)('$slug · $locale no escribe el precio por su cuenta', ({ t }) => {
    // El precio sale del catálogo; si aparece un número con pinta de precio en
    // la prosa traducida, hay una copia que se va a desfasar.
    const prosa = [t!.subtitle, ...t!.intro, t!.opcionesNota, t!.metaDescription].join(' ');
    expect(prosa).not.toMatch(/\d{2}[.,]\d{3}/);
  });

  it.each(pares)('$slug · $locale no escribe la fecha del curso por su cuenta', ({ slug, t }) => {
    // Sólo donde iría la fecha del curso: la bajada del hero y la descripción
    // que ve el buscador, que son los dos lugares donde se desfasó. La
    // introducción queda afuera a propósito: ahí los años son historia del
    // proyecto ("desde noviembre de 2020"), no la fecha de esta edición.
    const course = COURSES[slug]!;
    if (!course.fechas) return;
    const prosa = [t!.subtitle, t!.metaDescription, t!.areasNota].join(' ');
    expect(prosa).not.toMatch(/\b20\d{2}\b/);
  });
});

describe('formato de fechas y precios', () => {
  const bioarq = COURSES['bioarquitectura']!;

  it('el día de la semana se deriva de la fecha, no se escribe', () => {
    // 5 de diciembre de 2026 es sábado y el 8 es martes.
    expect(diaDeLaSemana('2026-12-05', 'es')).toBe('sábado');
    expect(diaDeLaSemana('2026-12-08', 'es')).toBe('martes');
    expect(diaDeLaSemana('2026-12-05', 'en')).toBe('Saturday');
    expect(diaDeLaSemana('2026-12-08', 'fr')).toBe('mardi');
  });

  it('no se corre un día por la zona horaria', () => {
    // `2026-12-05` se parsea como medianoche UTC; formatearla en hora de
    // Argentina sin fijar la zona la devolvía como 4 de diciembre.
    expect(rangoFechas({ desde: '2026-12-05', hasta: '2026-12-05' }, 'es')).toContain('5');
    expect(rangoFechas({ desde: '2026-01-01', hasta: '2026-01-01' }, 'es')).toContain('1');
  });

  it('arma el rango en cada idioma', () => {
    const f = bioarq.fechas!;
    expect(rangoFechas(f, 'es')).toBe('20 al 22 de febrero 2027');
    expect(rangoFechas(f, 'en')).toBe('February 20–22, 2027');
    expect(rangoFechas(f, 'fr')).toBe('20 au 22 février 2027');
  });

  it('una fecha sola sale escrita en cada idioma', () => {
    // El vencimiento del descuento por pago anticipado: el mismo día, tres
    // formas de escribirlo, ninguna tipeada en la prosa.
    expect(fechaSola('2027-01-31', 'es')).toBe('31 de enero 2027');
    expect(fechaSola('2027-01-31', 'en')).toBe('January 31, 2027');
    expect(fechaSola('2027-01-31', 'fr')).toBe('31 janvier 2027');
  });

  it('cuenta los días contando el primero y el último', () => {
    expect(cantidadDeDias(bioarq.fechas!)).toBe(3);
    expect(cantidadDeDias({ desde: '2026-12-05', hasta: '2026-12-05' })).toBe(1);
  });

  it('el año del calendario sale de las actividades que lista', () => {
    // «2026 calendar» y «Calendrier 2026» estaban tipeados en los encabezados
    // del listado en inglés y en francés, y quedaron un año atrás el día que el
    // intensivo se mudó a febrero de 2027.
    expect(aniosDelCalendario([bioarq.fechas])).toBe('2027');
    // Una actividad que cruza el año nombra los dos.
    expect(aniosDelCalendario([{ desde: '2026-12-16', hasta: '2027-01-31' }])).toBe('2026–2027');
    // Las que no tienen fecha —«a confirmar», «todo el año»— no ponen año.
    expect(aniosDelCalendario([undefined, bioarq.fechas])).toBe('2027');
  });

  it('un calendario sin ninguna fecha no inventa un año', () => {
    expect(aniosDelCalendario([])).toBeNull();
    expect(aniosDelCalendario([undefined, undefined])).toBeNull();
  });

  it('el horario nombra el día que corresponde', () => {
    expect(horarioApertura(bioarq.fechas!, 'es')).toBe('arranca sábado 10 hs, cierra lunes 15 hs');
    expect(horarioApertura(bioarq.fechas!, 'en')).toBe('Saturday 10 am to Monday 3 pm');
  });

  it('sin horario cargado no inventa uno', () => {
    expect(horarioApertura({ desde: '2026-12-05', hasta: '2026-12-08' }, 'es')).toBeNull();
  });

  it('saca el monto del precio escrito', () => {
    expect(montoDePrecio('$110.000 ARS')).toBe(110000);
    expect(montoDePrecio('USD 80')).toBe(80);
    expect(montoDePrecio('Consultanos')).toBeNull();
  });

  it('el rango de precios sale de las opciones', () => {
    expect(rangoPrecios(bioarq.opciones)).toBe('$130.000 – $180.000');
  });

  it('la unidad de tiempo del precio se traduce', () => {
    // Estaba pegada al importe («$40.000 / semana») y se colaba en castellano
    // dentro de las fichas en inglés y francés.
    const semanal = COURSES['inmersion-viva']!.opciones[0]!;
    expect(precioParaMostrar(semanal, 'es')).toBe('$80.000 / semana');
    expect(precioParaMostrar(semanal, 'en')).toBe('$80,000 / week');
    expect(precioParaMostrar(semanal, 'fr')).toContain('/ semaine');
  });

  it('un precio sin unidad de tiempo no inventa una', () => {
    expect(precioParaMostrar(bioarq.opciones[0]!, 'en')).toBe('$130,000 ARS');
  });
});

describe('ningún precio lleva la unidad pegada al importe', () => {
  it('la unidad va en precioPor, no dentro del texto del precio', () => {
    for (const [slug, c] of Object.entries(COURSES)) {
      for (const op of c.opciones) {
        expect(op.precio, `${slug} · ${op.id}`).not.toMatch(/\/\s*(semana|sem\.|mes|día|dia)/i);
      }
    }
  });
});

describe('un precio sin importe también hay que traducirlo', () => {
  it('cada precio sin importe del catálogo está en la tabla', () => {
    // El catálogo guarda «Consultanos» y «Sin costo» como texto castellano, y
    // hasta el 28/11/2026 salían tal cual en las otras tres lenguas.
    for (const [slug, c] of Object.entries(COURSES)) {
      for (const op of c.opciones) {
        if (montoDePrecio(op.precio) !== null) continue;
        expect(
          PRECIOS_SIN_IMPORTE[op.precio],
          `${slug} · ${op.id}: «${op.precio}» no está en PRECIOS_SIN_IMPORTE`,
        ).toBeDefined();
      }
    }
  });

  it('se traduce de verdad, no se devuelve el castellano', () => {
    const girgolas = COURSES['cultivo-girgolas']!.opciones[0]!;
    expect(precioParaMostrar(girgolas, 'es')).toBe('Consultanos');
    expect(precioParaMostrar(girgolas, 'en')).toBe('Ask us');
    expect(precioParaMostrar(girgolas, 'fr')).toBe('Nous consulter');
    expect(precioParaMostrar(girgolas, 'pt')).toBe('Consulte-nos');
  });

  it('el precioAlt de un curso traducido no es prosa castellana', () => {
    // `precioAlt` se muestra tal cual en la ficha traducida. Mientras sea un
    // importe («USD 85») eso está bien; «Consultanos cuotas» o «A convenir
    // según predio» sale en castellano en medio de una página en inglés.
    for (const slug of Object.keys(COURSE_TRADUCCIONES)) {
      for (const op of COURSES[slug]!.opciones) {
        if (!op.precioAlt) continue;
        expect(
          montoDePrecio(op.precioAlt),
          `${slug} · ${op.id}: precioAlt «${op.precioAlt}» es prosa, no un importe`,
        ).not.toBeNull();
      }
    }
  });
});

describe('catálogo de cursos', () => {
  it('el reparto entre teoría y práctica suma 100', () => {
    for (const [slug, c] of Object.entries(COURSES)) {
      if (!c.teoriaPractica) continue;
      expect(c.teoriaPractica.teoria + c.teoriaPractica.practica, slug).toBe(100);
    }
  });

  it('ningún curso termina antes de empezar', () => {
    for (const [slug, c] of Object.entries(COURSES)) {
      if (!c.fechas) continue;
      expect(c.fechas.hasta >= c.fechas.desde, slug).toBe(true);
    }
  });

  it('el descuento por pago anticipado vence antes del encuentro', () => {
    // El pedido llegó con el descuento venciendo el 31 de marzo para un curso
    // del 20 al 22 de febrero: un mes después de terminar. Así escrito no es un
    // descuento por pagar antes, es el único precio del curso.
    expect(INTENSIVO_BIOARQ.descuento.hasta < INTENSIVO_BIOARQ.fechas.desde).toBe(true);
  });
});

describe('las noches del hospedaje dicen lo mismo en los tres idiomas', () => {
  /** "3 nights (Friday…)" → 3. `null` si la línea no habla de noches. */
  function noches(linea: string): number | null {
    const m = /(\d+)\s*(noches?|nights?|nuits?)/i.exec(linea);
    return m?.[1] ? Number(m[1]) : null;
  }

  it('cada opción con hospedaje cubre la misma cantidad de noches en cada idioma', () => {
    for (const [slug, porIdioma] of Object.entries(COURSE_TRADUCCIONES)) {
      for (const op of COURSES[slug]!.opciones) {
        const esperadas = op.includes.map(noches).find(n => n !== null);
        if (esperadas == null) continue;
        for (const [locale, t] of Object.entries(porIdioma)) {
          const traducidas = t!.opciones[op.id]?.includes.map(noches).find(n => n !== null);
          expect(
            traducidas,
            `${slug} · ${op.id} · ${locale}: el catálogo dice ${esperadas} noches`,
          ).toBe(esperadas);
        }
      }
    }
  });
});

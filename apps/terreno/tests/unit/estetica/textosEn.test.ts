import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { marcasDe, partirEnfasis } from '@arteytierra/i18n/catalogo';
import { describe, expect, it } from 'vitest';
import { idKeyline, nombreDeCapa, PLANTILLA_KEYLINE } from '@/lib/capasUsuario';
import { LOCALES_CON_INTERFAZ } from '@/lib/idiomas';
import { en } from '@/lib/textos/en';
import { pt } from '@/lib/textos/pt';
import { textos } from '@/lib/textos/servidor';

/**
 * El catálogo inglés.
 *
 * Que cada oración de la pantalla esté en el catálogo lo cuida
 * `textos.test.ts` sobre el portugués, que está entero. Acá se compara contra
 * ése, y los dos tienen que traer las mismas claves: un texto nuevo se escribe
 * en portugués y en inglés en el mismo movimiento.
 */

/** Lo que en inglés se escribe igual que en castellano. */
const IGUALES = new Set([
  'Swale {n} ({cota} m · {volumen} m³)',
  'Mercado Pago · Argentina (AR$)',
  'Master plan',
  'help shortcuts',
  'Ctrl + Shift + Z',
  'Sep · Oct · Nov',
  'Mar–May',
  'Sep–Nov',
  'Kirpich {min} min ×{factor}: {razon}',
  'Precip: {mm}mm | Balance: {bal}mm',
  'max − min',
  'IDE Uruguay MDT',
  // Las frecuencias de visita de cada zona, citadas del inglés en el original.
  'the house itself',
  'multiple times each day',
  'about once a day',
  'several times a week',
  'monthly or seasonally',
  'not managed at all, but a place to observe and learn from nature',
  'Taro / malanga',
  'Maguey / agave',
  'Yerba mate',
  'First Nations',
  'Costa Rica',
  'GDD (base 10)',
  'Cut & fill',
  'Copernicus GLO-30',
  'Terrarium (SRTM/GMTED)',
  'USGS 3DEP',
  'IGN RGE ALTI',
  'Eremochloa ophiuroides',
  'Buchloe dactyloides',
  'Poa pratensis',
  'Bouteloua gracilis',
  'Eragrostis curvula',
  'Bothriochloa ischaemum',
  'Lespedeza sericea',
  'Lespedeza striata',
]);

/** Números de ley: el punto no es de miles ni decimal. */
const LEYES = ['24.240', '26.160', '19.253', '11.723', '25.326'];

const leer = (rel: string) => readFileSync(resolve(__dirname, '../../..', rel), 'utf8');

/** Las claves de un catálogo, por sección, leídas del archivo. */
function secciones(rel: string): Map<string, string[]> {
  const out = new Map<string, string[]>();
  let actual = '';
  for (const linea of leer(rel).split('\n')) {
    if (/^\s*\/\/ ?─{2,}/.test(linea)) {
      actual = linea.replace(/─+/g, '').replace(/^[\s/]+|[\s/]+$/g, '');
      out.set(actual, []);
    }
    const clave = /^ {2}('(?:[^'\\]|\\.)*')\s*:/.exec(linea)?.[1];
    if (clave) out.get(actual)!.push(clave);
  }
  return out;
}

const pares = Object.entries(en);

describe('el catálogo inglés', () => {
  it('SIGUE APAGADO AUNQUE ESTÉ ENTERO', () => {
    // Antes de prenderlo faltan las seis oraciones con número adentro que lista
    // `_research/PLAN_INGLES_ACEQUIA.md`, una lectura corrida y alguien del oficio.
    expect(LOCALES_CON_INTERFAZ).not.toContain('en');
  });

  it('TRAE LAS MISMAS CLAVES QUE EL PORTUGUÉS, QUE ES EL QUE SIGUE A LA PANTALLA', () => {
    expect(pares.length).toBeGreaterThan(7300);
    expect(pares.map(([es]) => es).filter(es => !(es in pt))).toEqual([]);
    expect(Object.keys(pt).filter(es => !(es in en))).toEqual([]);
  });

  it('CADA CLAVE ESTÁ EN LA MISMA SECCIÓN QUE EN EL PORTUGUÉS', () => {
    const deEn = secciones('lib/textos/en.ts');
    const dePt = secciones('lib/textos/pt.ts');
    const faltan: string[] = [];
    for (const [nombre, claves] of deEn) {
      expect(dePt.has(nombre), nombre).toBe(true);
      const tiene = new Set(claves);
      const sin = dePt.get(nombre)!.filter(k => !tiene.has(k));
      faltan.push(...sin.map(k => `${nombre}: ${k}`));
    }
    expect(faltan).toEqual([]);
  });

  it('NINGUNA CLAVE ESTÁ ESCRITA DOS VECES', () => {
    const claves = [...secciones('lib/textos/en.ts').values()].flat();
    expect(claves.filter((k, i) => claves.indexOf(k) !== i)).toEqual([]);
  });

  it('LAS MARCAS Y EL ÉNFASIS SOBREVIVEN', () => {
    const fuertes = (s: string) => partirEnfasis(s).filter(t => t.fuerte).length;
    for (const [es, trad] of pares) {
      expect(marcasDe(trad).sort(), es).toEqual(marcasDe(es).sort());
      expect(fuertes(trad), es).toBe(fuertes(es));
      expect((trad.match(/\*/g) ?? []).length % 2, es).toBe(0);
    }
  });

  it('LOS NÚMEROS SON LOS MISMOS, CON EL PUNTO DE DECIMAL', () => {
    // El que miente: «0,8 %» que sale «0,8%» son ocho, y nadie lo ve.
    const alReves = (n: string) => n.replace(/[.,]/g, c => (c === '.' ? ',' : '.'));
    // Lo que lleva cifras y es un nombre: el escenario, una versión, una licencia,
    // la tabla de un manual, un indicador. Se escribe igual en los dos idiomas.
    const nombres = /SSP2-4\.5|v2\.0|v1\.1|BY(?:-ND)? [34]\.0|14\.7\.4|Etalab 2\.0|forecast 2\.0|15\.3\.1|GUM 4\.3\.4|(?:tabla|table) 8\.3|(?:ecuación|equation) 3\.5/g;
    const cifras = (s: string) => (s.replace(nombres, ' ').match(/\d+(?:[.,]\d+)*/g) ?? []).sort();
    const malas: string[] = [];
    for (const [es, trad] of pares) {
      // Una coordenada ya se escribe con punto en los dos idiomas, y el número
      // de una ley no es una cantidad.
      const esperadas = cifras(es).map(n =>
        /^\d{2}\.\d{6}$/.test(n) || LEYES.includes(n) ? n : alReves(n));
      if (cifras(trad).join(' ') !== esperadas.sort().join(' ')) malas.push(`${es} => ${trad}`);
    }
    expect(malas).toEqual([]);
  });

  it('EMPIEZA Y TERMINA CON LOS MISMOS ESPACIOS', () => {
    // « · {ha} ha» se pega a lo que viene antes.
    const bordes = (s: string) => [/^\s*/.exec(s)![0], /\s*$/.exec(s)![0]];
    for (const [es, trad] of pares) {
      expect(trad.trim().length, es).toBeGreaterThan(0);
      expect(bordes(trad), es).toEqual(bordes(es));
    }
  });

  it('LO QUE NO SE TRADUCE SIGUE AHÍ', () => {
    for (const [es, trad] of pares) {
      for (const plan of ['Semilla', 'Profesional', 'Estudio']) {
        if (es.includes(plan) && es !== 'Plano Profesional') expect(trad, es).toContain(plan);
      }
      if (es.includes('Ley 24.240')) expect(trad, es).toContain('Ley 24.240');
    }
  });

  it('NO QUEDÓ CASTELLANO', () => {
    const letras = /[áéíóúñ¿¡«»]/i;
    const propios = new RegExp([
      'Ana Pérez', 'Köppen', 'Jobbágy', 'Paraná', 'IGN España', 'Vázquez Arenas',
      'Asunción', 'Curacó', 'Chañar', 'Organización Pueblo Guaraní', 'Guaraní', 'Nivaclé',
      'Angaité', 'Awajún', 'Charrúa', 'Chaná', 'Métis',
      // La pregunta del censo brasileño, citada en su idioma.
      'cor ou raça indígena',
      // Una norma y un organismo se nombran como se llaman, o no se pueden buscar.
      'Resolución 424/2020', 'Agencia de Acceso a la Información Pública',
      'Servicio de Conciliación Previa en las Relaciones de Consumo', 'Córdoba',
    ].join('|'), 'g');
    expect(pares.filter(([, trad]) => letras.test(trad.replace(propios, ''))).map(([es]) => es))
      .toEqual([]);
    const palabras = (s: string) => (s.replace(/\{\w+\}/g, ' ').match(/\p{L}{3,}/gu) ?? []).length;
    expect(pares.filter(([es, trad]) => es === trad && palabras(es) > 1 && !IGUALES.has(es))
      .map(([es]) => es)).toEqual([]);
  });

  it('EL AVISO DE RESTAURAR PROMETE LOS NOMBRES QUE VAN A QUEDAR', () => {
    const [, aviso] = pares.find(([es]) => es.startsWith('Crea las 8 carpetas'))!;
    PLANTILLA_KEYLINE.forEach((nombre, i) => {
      const enElPanel = nombreDeCapa({ id: idKeyline(i), nombre: `${i + 1} · ${nombre}` }, textos('en'));
      expect(enElPanel).toBe(`${i + 1} · ${en[nombre]}`);
      expect(aviso).toContain(en[nombre]);
    });
  });
});

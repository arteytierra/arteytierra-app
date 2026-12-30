/**
 * El informe compartido degrada; no se cae.
 *
 * Lo que estaba mal: `app/informe/[token]/page.tsx` leía cada sección de
 * `metadatos` con un cast ciego (`meta['represa'] as RepresaResumen`). Un
 * `{"represa": true}` guardado —o cualquier forma distinta a la que afirma el
 * cast— no se salteaba esa sección: el render llegaba a
 * `formatearNumero(undefined)` y la pantalla entera contestaba 500 con el
 * cuerpo vacío. Es la única pantalla de acequia que se le manda a alguien de
 * afuera.
 */
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  FORMAS, FORMAS_ELEMENTO, cumpleForma, leerLista, leerSeccion,
  seccionesDescartadas, type ClaveSeccion, type Exigencia, type Forma,
} from '@/lib/informeMetadatos';
import type { CamellonResumen } from '@/lib/camellon';
import type { CaptacionSnapshot } from '@/lib/captacion';
import type { CarbonoResumen } from '@/lib/carbono';
import type { CalibracionPrecip, DatosClima } from '@/lib/clima';
import type { Extremos } from '@/lib/climaExtremos';
import type { DatosCobertura } from '@/lib/cobertura';
import type { EconomiaResumen } from '@/lib/economia';
import type { DatosEntorno } from '@/lib/entorno';
import type { RedAguaResumen } from '@/lib/hidraulica';
import type { RepresaResumen } from '@/lib/represa';
import type { RiegoResumen } from '@/lib/riego';
import type { DatosSuelo } from '@/lib/suelos';
import type { DatosTopografia } from '@/lib/topografia';
import type { Mojon } from '@/lib/types';
import type { Zona } from '@/lib/zonificacion';

// ── La forma contra el tipo, al compilar ─────────────────────────────────────
// La red de agua pasó a llevar el caudal como `Aviso` y su forma siguió pidiendo
// un texto: con artefactos cargados, el capítulo entero se caía del informe
// compartido y no fallaba nada. Esto no corre. Si un tipo permite una clase que
// su forma rechaza, `pnpm typecheck` corta acá y dice qué campo es.

type ClaseDe<T> =
  T extends number ? 'numero' : T extends string ? 'texto'
  : T extends boolean ? 'booleano' : T extends null ? 'nulo'
  : T extends undefined ? 'ausente'
  : T extends readonly unknown[] ? 'lista' : 'objeto';
type Partes<S> = S extends `${infer A}|${infer B}` ? A | Partes<B> : S;
type Acepta<E> =
  E extends string ? Partes<E> : E extends { cada: unknown } ? 'lista'
  : E extends { nulo: true } ? 'objeto' | 'nulo' : 'objeto';
type Adentro<T, E> =
  E extends { cada: infer F } ? (T extends readonly (infer U)[] ? Desacuerdo<U, F> : never)
  : E extends { forma: infer F } ? Desacuerdo<NonNullable<T>, F> : never;
type EnGrupo<T, X, Libre> = {
  [K in keyof X & string]: K extends keyof T
    ? [Exclude<ClaseDe<T[K]>, Acepta<X[K]> | Libre>] extends [never] ? Adentro<T[K], X[K]> : K
    : K;
}[keyof X & string];
/** Los campos cuyo tipo permite algo que la forma no acepta, a cualquier hondura. */
type Desacuerdo<T, F> =
  | (F extends { exige: infer X } ? EnGrupo<T, X, never> : never)
  | (F extends { siEsta: infer X } ? EnGrupo<T, X, 'ausente'> : never);

interface TipoDeSeccion {
  clima: DatosClima; calibracion_precip: CalibracionPrecip; topo: DatosTopografia;
  extremos: Extremos; captacion: CaptacionSnapshot; suelo: DatosSuelo;
  red_agua: RedAguaResumen; camellon: CamellonResumen; represa: RepresaResumen;
  riego: RiegoResumen; cobertura: DatosCobertura; entorno: DatosEntorno;
  economia: EconomiaResumen; carbono: CarbonoResumen;
}
type EnDesacuerdo =
  | { [S in ClaveSeccion]: Desacuerdo<TipoDeSeccion[S], (typeof FORMAS)[S]> }[ClaveSeccion]
  | Desacuerdo<Zona, typeof FORMAS_ELEMENTO.zona>
  | Desacuerdo<Mojon, typeof FORMAS_ELEMENTO.mojon>;
const NINGUN_DESACUERDO: [EnDesacuerdo] extends [never] ? true : EnDesacuerdo = true;

// ── Un ejemplo válido armado desde la propia declaración ─────────────────────
// Así una sección nueva queda cubierta por el solo hecho de declararla, que es
// lo contrario de lo que pasaba: una sección nueva nacía sin verificar.

function ejemploDe(e: Exigencia): unknown {
  if (typeof e === 'string') {
    const clases = e.split('|');
    if (clases.includes('numero')) return 1;
    if (clases.includes('texto')) return 'x';
    if (clases.includes('booleano')) return true;
    if (clases.includes('lista')) return [];
    if (clases.includes('objeto')) return {};
    return null;
  }
  if ('cada' in e) {
    return Array.from({ length: e.largo ?? 1 }, () => ejemploObjeto(e.cada));
  }
  return ejemploObjeto(e.forma);
}

function ejemploObjeto(f: Forma): Record<string, unknown> {
  const o: Record<string, unknown> = {};
  for (const [campo, e] of Object.entries(f.exige)) o[campo] = ejemploDe(e);
  return o;
}

/** Un valor de una clase que esa exigencia NO acepta. */
function valorQueNoCumple(e: Exigencia): unknown {
  const candidatos: unknown[] = [1, 'x', true, [], {}, null];
  for (const c of candidatos) {
    if (!cumpleForma({ v: c }, { exige: { v: e } })) return c;
  }
  throw new Error('una exigencia que acepta cualquier cosa no exige nada');
}

const SECCIONES = Object.entries(FORMAS) as Array<
  [keyof typeof FORMAS, Forma]
>;

describe('cada sección declarada se verifica entera', () => {
  it.each(SECCIONES)('%s acepta un ejemplo con todos sus campos', (_c, f) => {
    expect(cumpleForma(ejemploObjeto(f), f)).toBe(true);
  });

  it.each(SECCIONES)('a %s le falta cualquier campo y se descarta', (_c, f) => {
    const campos = Object.keys(f.exige);
    expect(campos.length).toBeGreaterThan(0);
    for (const falta of campos) {
      const o = ejemploObjeto(f);
      delete o[falta];
      expect(cumpleForma(o, f), `sin ${falta}`).toBe(false);
    }
  });

  it.each(SECCIONES)('a %s le cambia la clase de un campo y se descarta', (_c, f) => {
    for (const [campo, e] of Object.entries(f.exige)) {
      const o = ejemploObjeto(f);
      o[campo] = valorQueNoCumple(e);
      expect(cumpleForma(o, f), `${campo} de otra clase`).toBe(false);
    }
  });

  it.each(SECCIONES)('%s no acepta lo que no es un objeto', (_c, f) => {
    for (const v of [true, 1, 'x', [], null, undefined]) {
      expect(cumpleForma(v, f), String(v)).toBe(false);
    }
  });
});

describe('el caso que tiró la pantalla', () => {
  it('`{"represa": true}` omite la represa y no revienta', () => {
    const meta = { represa: true } as Record<string, unknown>;
    expect(leerSeccion(meta, 'represa')).toBeUndefined();
    expect(seccionesDescartadas(meta)).toEqual(['represa']);
  });

  it('una represa bien formada vuelve tal cual, sin copiarla', () => {
    const represa = ejemploObjeto(FORMAS.represa);
    const meta = { represa } as Record<string, unknown>;
    expect(leerSeccion(meta, 'represa')).toBe(represa);
  });

  it('una sección ausente no cuenta como descartada', () => {
    expect(seccionesDescartadas({})).toEqual([]);
    expect(seccionesDescartadas({ represa: null })).toEqual([]);
    // `metadatos` tiene veinte claves que el informe no lee (`capas`,
    // `rotulo`, `shader`…). Ninguna puede aparecer acá.
    expect(seccionesDescartadas({ shader: 'relieve', capas: [1, 2] })).toEqual([]);
  });
});

describe('la red de agua dimensionada por sus artefactos', () => {
  const red: RedAguaResumen = {
    camino: 'Línea 1', servicio: 'Agua', material: 'PEAD', diametro: 'DN 32',
    caudal: { clave: '{caudal} L/s ({artefactos} artefactos)', datos: { caudal: 0.42, artefactos: 9 } },
    caudal_ls: 0.42, longitud_m: 180, presion_final_mca: 12.4, presion_min_mca: 10.1,
    velocidad_ms: 0.8, pn_recomendado: 6, bomba_kw: null,
  };

  it('LLEGA AL INFORME, CON EL CAUDAL DICHO POR EL MOTOR O ESCRITO A MANO', () => {
    expect(leerSeccion({ red_agua: red }, 'red_agua')).toBe(red);
    const aMano = { ...red, caudal: '10 L/min' };
    expect(leerSeccion({ red_agua: aMano }, 'red_agua')).toBe(aMano);
  });

  it('Y LA GUARDADA ANTES, SIN EL NÚMERO, TAMBIÉN', () => {
    const { caudal_ls: _, ...vieja } = { ...red, caudal: '10 L/min' };
    expect(leerSeccion({ red_agua: vieja }, 'red_agua')).toBe(vieja);
  });

  it('ninguna forma rechaza lo que su tipo permite', () => {
    // Lo que vale es que esta línea compile: ver el encabezado del archivo.
    expect(NINGUN_DESACUERDO).toBe(true);
  });
});

describe('los números son números', () => {
  it('`NaN` e `Infinity` no pasan por número', () => {
    const f: Forma = { exige: { n: 'numero' } };
    expect(cumpleForma({ n: NaN }, f)).toBe(false);
    expect(cumpleForma({ n: Infinity }, f)).toBe(false);
    expect(cumpleForma({ n: 0 }, f)).toBe(true);
    expect(cumpleForma({ n: -1.5 }, f)).toBe(true);
  });

  it('`null` pasa sólo donde está declarado', () => {
    const represa = ejemploObjeto(FORMAS.represa);
    represa['capacidad_m3'] = null;
    expect(cumpleForma(represa, FORMAS.represa)).toBe(false);

    const red = ejemploObjeto(FORMAS.red_agua);
    red['bomba_kw'] = null;   // declarado `numero|nulo`: sin bombeo
    expect(cumpleForma(red, FORMAS.red_agua)).toBe(true);
  });
});

describe('el año de clima tiene doce meses', () => {
  /* De `meses` salen la lluvia anual, el mes más seco, el balance y la clase
     de Köppen. Once meses no son un año incompleto: son un año más seco, y
     eso sale impreso como si fuera el año entero. */
  it('once meses se descartan', () => {
    const clima = ejemploObjeto(FORMAS.clima);
    clima['meses'] = (clima['meses'] as unknown[]).slice(0, 11);
    expect(cumpleForma(clima, FORMAS.clima)).toBe(false);
  });

  it('un mes al que le falta la ETP descarta el clima entero', () => {
    const clima = ejemploObjeto(FORMAS.clima);
    const meses = clima['meses'] as Array<Record<string, unknown>>;
    delete meses[3]!['etp_mm'];
    expect(cumpleForma(clima, FORMAS.clima)).toBe(false);
  });
});

describe('una lista es entera o no está', () => {
  /* Filtrar los elementos que no cumplen deja una lista más corta que se
     imprime como si estuviera completa. Cuatro mojones menos uno no son un
     predio con un vértice menos: son otro predio, con otra superficie. */
  it('un mojón roto se lleva la lista', () => {
    const buenos = [
      { numero: 1, lat: -31.4, lng: -64.2 },
      { numero: 2, lat: -31.4, lng: -64.1 },
    ];
    expect(leerLista(buenos, FORMAS_ELEMENTO.mojon)).toBe(buenos);
    expect(leerLista([...buenos, { numero: 3, lat: -31.5 }],
      FORMAS_ELEMENTO.mojon)).toBeNull();
    expect(leerLista('no es una lista', FORMAS_ELEMENTO.mojon)).toBeNull();
    expect(leerLista([], FORMAS_ELEMENTO.mojon)).toEqual([]);
  });

  it('el mojón no exige `id`', () => {
    /* Los proyectos viejos guardaron mojones sin `id`. Exigirlo acá les
       borraría el polígono a todos, que es lo único del informe que no se
       puede perder. Ser más estricto en este módulo no es gratis: borra
       capítulos de informes que hoy andan. */
    expect(Object.keys(FORMAS_ELEMENTO.mojon.exige)).not.toContain('id');
    expect(cumpleForma({ numero: 1, lat: 0, lng: 0 },
      FORMAS_ELEMENTO.mojon)).toBe(true);
  });

  it('una zona sin vértices numéricos se descarta', () => {
    const zona = ejemploObjeto(FORMAS_ELEMENTO.zona);
    zona['vertices'] = [{ lat: '0', lng: 0 }];
    expect(leerLista([zona], FORMAS_ELEMENTO.zona)).toBeNull();
  });
});

describe('los cinco campos que voltean el render se miran por dentro', () => {
  /* Cuáles son salió de un barrido, no de leer los tipos: se vaciaron de a uno
     los veinticuatro campos declarados sólo como `objeto` o `lista`, contra
     informes publicados de verdad. Cinco se llevaron puesta la página. Si
     mañana alguno vuelve a quedar declarado sólo como `objeto`, la sección deja
     de degradar y la hoja vuelve a caer en la pantalla de error. */
  const hondos: Array<[keyof typeof FORMAS, string]> = [
    ['extremos', 'tormenta'],
    ['captacion', 'resultado'],
    ['suelo', 'interp'],
    ['suelo', 'grupo_hidro'],
  ];

  it.each(hondos)('%s.%s no se conforma con que sea un objeto', (clave, campo) => {
    const f: Forma = FORMAS[clave];
    const o = ejemploObjeto(f);
    o[campo] = {};
    expect(cumpleForma(o, f)).toBe(false);
  });

  it('`suelo.roca` se mira por dentro aunque sea opcional', () => {
    /* Es el quinto. Está en `siEsta` porque puede faltar y porque puede ser
       `null` —ningún mapa geológico cubre el punto—, pero si viene, viene
       entera: un `{}` tiraba la página. */
    const suelo = ejemploObjeto(FORMAS.suelo);
    expect(cumpleForma({ ...suelo, roca: null }, FORMAS.suelo)).toBe(true);
    expect(cumpleForma(suelo, FORMAS.suelo)).toBe(true);   // ausente
    expect(cumpleForma({ ...suelo, roca: {} }, FORMAS.suelo)).toBe(false);
  });

  it('los dos campos que ningún snapshot trae no se exigen', () => {
    /* `tanque_cierra` y `techo_necesario_m2` se agregaron después y no están en
       ninguno de los cuatro proyectos con captación guardada. Exigirlos les
       borraba el capítulo a los cuatro. */
    const cap = FORMAS.captacion.exige['resultado'];
    if (typeof cap === 'string' || 'cada' in cap) throw new Error('cambió la forma');
    expect(Object.keys(cap.forma.exige)).not.toContain('tanque_cierra');
    expect(Object.keys(cap.forma.exige)).not.toContain('techo_necesario_m2');
  });
});

describe('la página no vuelve a leer `metadatos` a ciegas', () => {
  const pagina = readFileSync(
    join(process.cwd(), 'app', 'informe', '[token]', 'page.tsx'), 'utf-8');

  it('no quedó ningún `meta[...] as`', () => {
    /* La forma exacta del bug. Si vuelve a aparecer, vuelve el 500. */
    expect(pagina).not.toMatch(/meta\[[^\]]+\]\s+as\s/);
  });

  it('`meta[` sólo aparece pasándoselo al lector', () => {
    const lineas = pagina.split('\n')
      .filter(l => l.includes('meta[') && !l.trimStart().startsWith('//'));
    for (const l of lineas) {
      expect(l, l.trim()).toMatch(/leerLista|leerSeccion/);
    }
  });

  it('el informe se renderiza adentro de un límite de Suspense', () => {
    /* Sin el límite, una excepción al renderizar en el servidor aborta el shell
       y Next contesta 500: `error.tsx` no llega a correr. Las dos cosas van
       juntas y por eso se verifican juntas. */
    expect(pagina).toMatch(/<Suspense[\s\S]*<InformeView/);
  });

  it('existe la pantalla de error del segmento', () => {
    /* La verificación de forma no baja hasta la última hoja de cada árbol de
       tipos. Lo que se escape abajo tiene que caer en una página que diga que
       el informe no se pudo mostrar, no en un 500 sin cuerpo. */
    const error = readFileSync(
      join(process.cwd(), 'app', 'informe', '[token]', 'error.tsx'), 'utf-8');
    expect(error).toContain("'use client'");
    expect(error).toContain('reset');
    // No puede mandar al mapa: quien abre un informe compartido no tiene
    // sesión y ahí lo espera un login.
    expect(error).not.toContain('/mapa');
  });
});

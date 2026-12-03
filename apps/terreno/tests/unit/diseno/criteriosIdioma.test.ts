import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { marcasDe } from '@arteytierra/i18n/catalogo';
import { textoDeAviso, type Aviso } from '../../../lib/aviso';
import {
  AVISOS_DECLARADOS, SUELOS_ESCURRIMIENTO,
  anchoCorona, claseSueloSugerida, escurrimientoAnual, evaluar,
  separacionVerticalZanjas, separacionZanjas, taludesSugeridos,
  type SueloEscurrimiento,
} from '../../../lib/criterios';
import { textos, traducirAviso } from '../../../lib/textos';

/**
 * Que los criterios de obra se lean enteros en un idioma, y que el motor siga
 * en castellano.
 *
 * Es la misma red que la del balance hídrico, la del alero y la de la
 * bioconstrucción, por los mismos agujeros que el guardia de
 * `tests/unit/estetica/textos.test.ts` no puede ver: una marca sin valor, un
 * aviso que nadie alcanza, una plantilla declarada que nadie devuelve.
 *
 * Y con uno propio, que es la deuda de esta rebanada. `represaDiseno.ts`
 * todavía escribe sus notas en prosa, así que `anchoCorona` y
 * `taludesSugeridos` las envuelven en `notaDeFuente: '{nota}'` —la marca
 * sola—. Esa oración **no se traduce**: sale en castellano en cualquier
 * idioma, y acá se exige que se vea, para que nadie la confunda con una
 * traducción que falta. El día que ese motor declare sus plantillas, la
 * entrada se va y este test se queda con una aserción menos.
 */

const pt = textos('pt');
const enPt = (a: Aviso) => traducirAviso(pt, a);

/** La única plantilla que no tiene nada que traducir: es la marca sola. */
const LA_NOTA_AJENA = '{nota}';

// ─── Todas las ramas, cada una al menos una vez ─────────────────────────────

const SUELOS = SUELOS_ESCURRIMIENTO.map(s => s.id);

/**
 * Todos los avisos que el motor puede devolver.
 *
 * Es la lista que se compara contra la tabla declarada en el código: si se
 * agrega un aviso y no se agrega acá la llamada que lo dispara, el test lo
 * dice por su texto.
 */
function todosLosAvisos(): Aviso[] {
  const out: Aviso[] = [];
  const empujar = (a: Aviso | null | undefined) => { if (a) out.push(a); };

  // ── La tabla de separación de zanjas, en sus tres salidas sin recomendación
  // y en las dos con ajuste.
  empujar(separacionZanjas({ pendiente_pct: NaN }).motivo);
  empujar(separacionZanjas({ pendiente_pct: 1 }).motivo);
  empujar(separacionZanjas({ pendiente_pct: 60 }).motivo);

  for (const infiltracion of ['rapida', 'media', 'lenta'] as const) {
    for (const cobertura of ['desnuda', 'parcial', 'buena'] as const) {
      const r = separacionZanjas({ pendiente_pct: 10, infiltracion, cobertura });
      out.push(...r.criterio, ...r.ajustes);
    }
  }

  // La vertical agrega la equivalencia en desnivel, que es la segunda oración
  // de un criterio compuesto.
  out.push(...separacionVerticalZanjas({ pendiente_pct: 10 }).criterio);

  // ── `evaluar`, en sus tres estados. El sugerido no dice nada: por eso el
  // mensaje es `null` y no la cadena vacía.
  const rec = separacionZanjas({ pendiente_pct: 10 });   // 20 m, rango 16–24
  empujar(evaluar(20, rec).mensaje);     // recomendado → null
  empujar(evaluar(23, rec).mensaje);     // en rango
  empujar(evaluar(2, rec).mensaje);      // por debajo del mínimo
  empujar(evaluar(80, rec).mensaje);     // pasa el máximo

  // ── La tabla 8.3 de escurrimiento, con sus cinco motivos y sus notas.
  empujar(escurrimientoAnual({
    precip_anual_mm: 0, evap_anual_mm: 1000, suelo: 'areno_arcilloso',
    confiabilidad: 8,
  }).motivo);
  empujar(escurrimientoAnual({
    precip_anual_mm: 120, evap_anual_mm: 1000, suelo: 'areno_arcilloso',
    confiabilidad: 8,
  }).motivo);
  // 400,5 mm cae en el hueco entre dos filas: la tabla está escrita en
  // enteros y la precipitación de un sitio no lo está.
  empujar(escurrimientoAnual({
    precip_anual_mm: 400.5, evap_anual_mm: 1000, suelo: 'areno_arcilloso',
    confiabilidad: 8,
  }).motivo);
  empujar(escurrimientoAnual({
    precip_anual_mm: 600, evap_anual_mm: null, suelo: 'areno_arcilloso',
    confiabilidad: 8,
  }).motivo);
  empujar(escurrimientoAnual({
    precip_anual_mm: 450, evap_anual_mm: 500, suelo: 'areno_arcilloso',
    confiabilidad: 8,
  }).motivo);

  for (const suelo of SUELOS) {
    for (const confiabilidad of [8, 9] as const) {
      for (const [precip_anual_mm, evap_anual_mm] of [
        [1500, null], [1000, null], [700, 900], [700, 1400],
        [450, 1600], [300, 1000], [300, 2000],
      ] as Array<[number, number | null]>) {
        out.push(...escurrimientoAnual({
          precip_anual_mm, evap_anual_mm, suelo, confiabilidad,
        }).nota);
      }
    }
  }

  // ── La clase de suelo sugerida desde la textura: las tres ramas.
  empujar(claseSueloSugerida(10, 70).nota);   // arenosa
  empujar(claseSueloSugerida(20, 30).nota);   // intermedia
  empujar(claseSueloSugerida(40, 20).nota);   // arcillosa

  // ── El ancho de corona: sin altura, corto, largo, muy largo, transitable y
  // fuera de la tabla del manual.
  empujar(anchoCorona({ alto_m: 0 }).motivo);
  for (const e of [
    { alto_m: 3 },
    { alto_m: 3, largo_m: 150 },
    { alto_m: 3, largo_m: 400 },
    { alto_m: 3, transitable: true },
    { alto_m: 40 },
  ]) {
    const r = anchoCorona(e);
    out.push(...r.criterio, ...r.ajustes);
  }

  // ── Los taludes: con y sin el ajuste de acequia, y sin material.
  for (const suelo of [...SUELOS, null] as Array<SueloEscurrimiento | null>) {
    for (const alto of [3, 8]) {
      out.push(...taludesSugeridos(suelo, alto).criterio);
    }
  }

  return out;
}

describe('el motor de los criterios no escribe oraciones', () => {
  it('TODO AVISO DEVUELTO TIENE VALOR PARA CADA MARCA', () => {
    // El agujero que el guardia no ve: si la plantilla dice `{base}` y el
    // motor no manda `base`, la pantalla imprime `{base}` tal cual.
    const huecos: string[] = [];
    for (const a of todosLosAvisos()) {
      const dados = new Set([
        ...Object.keys(a.datos ?? {}),
        ...Object.keys(a.rotulos ?? {}),
      ]);
      for (const m of marcasDe(a.clave)) {
        if (!dados.has(m)) huecos.push(`{${m}} en «${a.clave.slice(0, 50)}…»`);
      }
    }
    expect(huecos, `marcas sin valor:\n${huecos.join('\n')}`).toEqual([]);
  });

  it('NINGÚN AVISO DEVUELTO SALE CON UNA MARCA SIN INTERPOLAR', () => {
    for (const a of todosLosAvisos()) {
      expect(textoDeAviso(a), a.clave).not.toMatch(/\{[a-zA-Z]+\}/);
      expect(enPt(a), a.clave).not.toMatch(/\{[a-zA-Z]+\}/);
    }
  });

  it('LOS AVISOS DECLARADOS Y LOS ALCANZABLES SON LOS MISMOS', () => {
    const alcanzables = new Set(todosLosAvisos().map(a => a.clave));
    const declarados = new Set(AVISOS_DECLARADOS);

    // Una plantilla declarada y nunca devuelta es prosa traducida que se paga
    // y no se usa.
    const nuncaDevueltos = [...declarados].filter(c => !alcanzables.has(c));
    expect(nuncaDevueltos, `declarados y nunca devueltos:\n${nuncaDevueltos.join('\n')}`)
      .toEqual([]);

    // Y uno devuelto y no declarado es una oración escrita en el medio del
    // cálculo, que es lo que esta rebanada vino a sacar.
    const sinDeclarar = [...alcanzables].filter(c => !declarados.has(c));
    expect(sinDeclarar, `devueltos y sin declarar:\n${sinDeclarar.join('\n')}`)
      .toEqual([]);

    expect(declarados.size).toBe(30);
  });

  it('TODO AVISO DEL MOTOR TIENE PORTUGUÉS, MENOS LA NOTA AJENA', () => {
    const sinPt = AVISOS_DECLARADOS
      .filter(c => enPt({ clave: c }) === c)
      .filter(c => c !== LA_NOTA_AJENA);
    expect(sinPt, `sin traducir:\n${sinPt.join('\n')}`).toEqual([]);
  });

  it('LA NOTA DE OTRO MOTOR SALE EN CASTELLANO, Y SE VE QUE SALE ASÍ', () => {
    // La deuda acotada de esta rebanada, declarada en el tipo en vez de
    // escondida: `represaDiseno.ts` todavía escribe la oración entera.
    expect(AVISOS_DECLARADOS).toContain(LA_NOTA_AJENA);
    const criterio = anchoCorona({ alto_m: 3 }).criterio[0]!;
    expect(criterio.clave).toBe(LA_NOTA_AJENA);
    expect(enPt(criterio)).toBe(textoDeAviso(criterio));
    expect(textoDeAviso(criterio).length).toBeGreaterThan(20);
  });

  it('EL CASTELLANO NO SE MOVIÓ: TRES ORACIONES, CARÁCTER POR CARÁCTER', () => {
    expect(textoDeAviso(separacionZanjas({ pendiente_pct: 10 }).criterio[0]!)).toBe(
      'Con 10.0% de pendiente la tabla pide 20 m entre zanjas: a mayor '
      + 'pendiente el agua escurre más rápido y en mayor cantidad, así que las '
      + 'zanjas van más juntas para alcanzar a guardarla.',
    );

    const rec = separacionZanjas({ pendiente_pct: 10 });
    expect(textoDeAviso(evaluar(2, rec).mensaje!)).toBe(
      '2 m queda por debajo del mínimo de 16 m que admite el criterio.',
    );

    expect(textoDeAviso(claseSueloSugerida(10, 70).nota)).toBe(
      'Textura arenosa (70% de arena, 10% de arcilla).',
    );
  });

  it('UN CRITERIO COMPUESTO SON DOS ORACIONES, NO UNA PEGADA', () => {
    // Unir es una decisión de idioma y la toma el borde: por eso `criterio`
    // es un arreglo y no una cadena con un espacio en el medio.
    const v = separacionVerticalZanjas({ pendiente_pct: 10 });
    expect(v.criterio).toHaveLength(2);
    expect(textoDeAviso(v.criterio[1]!)).toBe(
      'Con esa pendiente, 20 m horizontales equivalen a 2 m de desnivel entre '
      + 'una zanja y la siguiente.',
    );
    for (const parte of v.criterio) expect(textoDeAviso(parte)).not.toContain('  ');
  });
});

describe('lo que el motor de los criterios NO traduce', () => {
  it('LAS CUATRO FUENTES SALEN EN CASTELLANO, PORQUE SON CITAS', () => {
    const fuentes = new Set([
      separacionZanjas({ pendiente_pct: 10 }).fuente,
      separacionVerticalZanjas({ pendiente_pct: 10 }).fuente,
      escurrimientoAnual({
        precip_anual_mm: 1200, evap_anual_mm: null, suelo: 'areno_arcilloso',
        confiabilidad: 8,
      }).fuente,
      anchoCorona({ alto_m: 3 }).fuente,
    ]);
    expect(fuentes.size).toBe(3);
    for (const f of fuentes) expect(pt(f), f).toBe(f);
  });

  it('LA TABLA DE AVISOS ESTÁ DECLARADA UNA ORACIÓN POR LÍNEA', () => {
    // El extractor del guardia no cruza saltos de línea: si alguien parte una
    // plantilla en dos, el guardia deja de pedirla y nadie se entera.
    const fuente = fs.readFileSync(
      path.resolve(__dirname, '../../../lib/criterios.ts'), 'utf8',
    );
    const tabla = /const AVISOS = \{\n([\s\S]*?)\n\} as const;/.exec(fuente);
    expect(tabla, 'no encontré la tabla AVISOS').not.toBeNull();
    const lineas = tabla![1]!.split('\n')
      .filter(l => l.trim())
      // El docblock de la nota ajena explica por qué esa entrada existe y por
      // qué se va a ir: es la única que necesita explicación propia.
      .filter(l => !/^\s*(\/\*\*|\*|\*\/)/.test(l));
    expect(lineas).toHaveLength(30);
    for (const l of lineas) {
      expect(l, l.slice(0, 40)).toMatch(/^ {2}[a-zA-Z0-9]+: '(?:[^'\\]|\\.)*',$/);
    }
  });
});

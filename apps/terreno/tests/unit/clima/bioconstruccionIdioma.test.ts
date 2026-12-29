import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { marcasDe } from '@arteytierra/i18n/catalogo';
import { textoDeAviso, type Aviso } from '../../../lib/aviso';
import { MESES, type MesDato } from '../../../lib/clima';
import {
  AVISOS_DECLARADOS, CORTES_DRI, LA_NORMA_LOCAL_PROHIBE,
  comparacionAridez, evaluarBioconstruccion, hieloDeshielo,
  indiceLluviaBatiente, zonaIECC,
} from '../../../lib/bioconstruccion';
import { textos, traducirAviso } from '../../../lib/textos/servidor';

/**
 * Que la bioconstrucción se lea entera en un idioma, y que el motor siga en
 * castellano.
 *
 * Es la misma red que la del balance hídrico y la del alero, por los mismos
 * tres agujeros que el guardia de `tests/unit/estetica/textos.test.ts` no
 * puede ver —una marca sin valor, un aviso que nadie alcanza, un rótulo que
 * quedó en castellano adentro de una oración portuguesa— y con uno propio de
 * esta rebanada:
 *
 * 4. **Dos plurales que eran un pedazo pegado.** `${n} mes${n === 1 ? '' :
 *    'es'}` armaba la palabra con una concatenación, así que la oración no
 *    existía escrita en ningún lado y no había clave que traducir. Ahora son
 *    dos oraciones enteras, y acá se exige que las dos sean alcanzables.
 */

const pt = textos('pt');
const enPt = (a: Aviso) => traducirAviso(pt, a);

/**
 * La única plantilla que el portugués escribe igual: «Zona climática» se
 * escribe así en los dos idiomas y el resto de la oración es una marca.
 */
const IGUALES_A_PROPOSITO = new Set(['Zona climática {codigo}.']);

// ─── Climas sintéticos, los mismos que usa el test del motor ────────────────

function serie(
  tmean: number[],
  precip: number[],
  opciones?: { amplitud?: number },
): MesDato[] {
  const amp = opciones?.amplitud ?? 10;
  return MESES.map((mes, i) => {
    const t = tmean[i] ?? 0;
    return {
      mes,
      precip_mm: precip[i] ?? 0,
      tmean_c:   t,
      tmin_c:    t - amp / 2,
      tmax_c:    t + amp / 2,
      etp_mm:    0,
      balance_mm: 0,
      viento_ms: 3,
    };
  });
}

const isoterma = (t: number, precip_anual = 1000) =>
  serie(new Array(12).fill(t), new Array(12).fill(precip_anual / 12));

/** Buenos Aires: templado, sin heladas, lluvia repartida. */
const TEMPLADO = {
  meses: serie(
    [24, 23, 21, 17, 14, 11, 10, 12, 14, 17, 20, 23],
    [120, 110, 120, 90, 75, 60, 60, 65, 80, 100, 100, 110],
  ),
  lat: -34.6,
  precip_anual_mm: 1090,
  tmean_anual_c: 17.2,
  viento_medio_ms: 3.5,
};

/** Patagonia austral: varios meses cruzan el cero en los dos sentidos. */
const FRIO = {
  ...TEMPLADO,
  meses: serie([2, 2, 0, -2, -5, -8, -8, -6, -3, 0, 1, 2], new Array(12).fill(40)),
  tmean_anual_c: -2.1,
  precip_anual_mm: 480,
  lat: -50,
};

/** Un monzón: Köppen dice árido y el código dice húmedo. */
const MONZON = {
  meses: serie(
    [26, 26, 25, 22, 19, 16, 15, 17, 20, 23, 25, 26],
    [120, 110, 90, 30, 15, 8, 8, 10, 25, 60, 54, 70],
  ),
  lat: -25,
  precip_anual_mm: 600,
  tmean_anual_c: 21.7,
  viento_medio_ms: 3,
};

/**
 * Todos los avisos que el motor puede devolver, cada rama al menos una vez.
 *
 * Es la lista que se compara contra la tabla declarada en el código. Si se
 * agrega un aviso y no se agrega acá la llamada que lo dispara, el test lo
 * dice por su texto.
 */
function todosLosAvisos(): Aviso[] {
  const out: Aviso[] = [];

  // La zona: el aviso de siempre, el de cerca del corte, la marina sin tabla
  // y la que cumple tres de las cuatro condiciones.
  out.push(...zonaIECC(isoterma(15), -34)!.advertencias);
  out.push(...zonaIECC(isoterma(18.333 - 3000 / 365.25), -35)!.advertencias);
  const inviernoLluvioso = [150, 120, 110, 60, 30, 10, 10, 10, 40, 100, 140, 150];
  out.push(...zonaIECC(
    serie([-2, -1, 2, 6, 11, 14, 15, 14, 11, 6, 1, -1], inviernoLluvioso), 45,
  )!.advertencias);
  out.push(...zonaIECC(
    serie([8, 9, 11, 13, 16, 18, 19, 19, 17, 14, 11, 9], new Array(12).fill(70)), 45,
  )!.advertencias);

  // Las dos líneas de aridez, en sus tres desenlaces.
  out.push(comparacionAridez(20, 600, 'verano').explicacion);
  out.push(comparacionAridez(20, 480, 'invierno').explicacion);
  out.push(comparacionAridez(20, 1200, 'repartida').explicacion);

  // El hielo: el indicio débil, un mes congelado, varios, y la cota superior.
  out.push(...hieloDeshielo(serie(new Array(12).fill(7), new Array(12).fill(30)))
    .advertencias);
  const unoHelado = [-10, 5, 8, 12, 15, 18, 19, 18, 15, 12, 8, 5];
  out.push(...hieloDeshielo(serie(unoHelado, new Array(12).fill(30))).advertencias);
  out.push(...hieloDeshielo(serie(new Array(12).fill(-10), new Array(12).fill(30)))
    .advertencias);
  out.push(...hieloDeshielo(serie(new Array(12).fill(-2), new Array(12).fill(30)), 120)
    .advertencias);

  // La lluvia batiente.
  out.push(...indiceLluviaBatiente(1090, 3.5)!.advertencias);

  // El relevamiento entero: el templado, el frío, el monzón y un ventoso
  // severo, que es el que activa las cláusulas de erosión.
  const ventoso = { ...TEMPLADO, viento_medio_ms: 9, precip_anual_mm: 1500 };
  const unMesDeCiclo = {
    ...TEMPLADO,
    meses: serie([4, 8, 12, 16, 20, 22, 23, 22, 18, 14, 10, 7],
                 new Array(12).fill(40)),
    tmean_anual_c: 14.7,
    precip_anual_mm: 480,
  };
  for (const clima of [TEMPLADO, FRIO, MONZON, ventoso, unMesDeCiclo]) {
    const r = evaluarBioconstruccion(clima)!;
    out.push(...r.advertencias);
    for (const ev of r.tecnicas) {
      if (ev.decide) out.push(ev.decide);
      out.push(...ev.condiciones, ...ev.pendientes);
    }
  }

  return out;
}

describe('el motor de la bioconstrucción no escribe oraciones', () => {
  it('TODO AVISO DEVUELTO TIENE VALOR PARA CADA MARCA', () => {
    // El agujero que el guardia no ve: si la plantilla dice `{meses}` y el
    // motor no manda `meses`, la pantalla imprime `{meses}` tal cual.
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

    expect(declarados.size).toBe(26);
  });

  it('TODO AVISO DEL MOTOR TIENE PORTUGUÉS', () => {
    const sinPt = AVISOS_DECLARADOS
      .filter(c => enPt({ clave: c }) === c)
      .filter(c => !IGUALES_A_PROPOSITO.has(c));
    expect(sinPt, `sin traducir:\n${sinPt.join('\n')}`).toEqual([]);
  });

  it('EL CASTELLANO NO SE MOVIÓ: TRES ORACIONES, CARÁCTER POR CARÁCTER', () => {
    const r = evaluarBioconstruccion(FRIO)!;

    const quemado = r.tecnicas.find(t => t.tecnica.id === 'adobe_quemado')!;
    expect(textoDeAviso(quemado.decide!)).toBe(
      'El código desaconseja el adobe quemado al aire libre «in climate zones '
      + 'with daily freeze-thaw cycles», y acá hay 8 meses que cruzan el cero '
      + 'en los dos sentidos: Ene, Feb, Mar, Abr, Sep, Oct, Nov, Dic.',
    );

    const cob = r.tecnicas.find(t => t.tecnica.id === 'cob')!;
    expect(textoDeAviso(cob.decide!)).toBe(
      'Categoría de diseño sísmico máxima C, que acequia no puede calcular.',
    );

    expect(textoDeAviso(comparacionAridez(20, 1200, 'repartida').explicacion))
      .toBe('Los dos sistemas coinciden en este punto.');
  });

  it('LOS DOS PLURALES DEL MES CONGELADO SON DOS ORACIONES ENTERAS', () => {
    // Antes era `${n} mes${n === 1 ? '' : 'es'}`: la palabra se armaba al
    // correr, así que no había clave que traducir. Ahora son dos.
    const uno = hieloDeshielo(serie(
      [-10, 5, 8, 12, 15, 18, 19, 18, 15, 12, 8, 5], new Array(12).fill(30),
    ));
    expect(uno.meses_congelados).toHaveLength(1);
    const unAviso = uno.advertencias.find(a => a.clave.startsWith('En un mes'))!;
    expect(textoDeAviso(unAviso)).toContain('En un mes');
    expect(enPt(unAviso)).toContain('Em um mês');

    const doce = hieloDeshielo(serie(
      new Array(12).fill(-10), new Array(12).fill(30),
    ));
    expect(doce.meses_congelados).toHaveLength(12);
    const doceAviso = doce.advertencias.find(a => a.clave.startsWith('En {cuantos}'))!;
    expect(textoDeAviso(doceAviso)).toContain('En 12 meses');
    expect(enPt(doceAviso)).toContain('Em 12 meses');
  });

  it('LOS MESES VAN COMO RÓTULOS SUELTOS Y SE TRADUCEN UNO POR UNO', () => {
    // «Abr, May, Jun» no es una entrada de catálogo ni puede serlo: las
    // combinaciones de doce meses son cuatro mil noventa y seis.
    const r = evaluarBioconstruccion(FRIO)!;
    const quemado = r.tecnicas.find(t => t.tecnica.id === 'adobe_quemado')!;
    const meses = quemado.decide!.rotulos!.meses as readonly string[];
    expect(meses.length).toBeGreaterThan(1);
    for (const m of meses) expect(MESES).toContain(m);

    const port = enPt(quemado.decide!);
    for (const m of meses) {
      expect(port, `${m} sin traducir en la lista`).toContain(pt(m));
      // Seis de los doce se escriben igual en portugués, así que de ésos no se
      // puede exigir que el castellano desaparezca.
      if (pt(m) !== m) expect(port).not.toContain(m);
    }
  });
});

describe('los rótulos de la bioconstrucción que el guardia no puede ver', () => {
  it('LOS TRES REGÍMENES DE HUMEDAD TIENEN PORTUGUÉS', () => {
    // Van adentro de «Régimen {regimen}.» y son una palabra en minúscula:
    // para el filtro de prosa del guardia eso es indistinguible de un `id`.
    const vistos = new Set<string>();
    vistos.add(zonaIECC(isoterma(20, 2000), -20)!.regimen);           // húmeda
    vistos.add(zonaIECC(isoterma(20, 200), -20)!.regimen);            // seca
    vistos.add(zonaIECC(
      serie([8, 9, 11, 13, 16, 18, 19, 19, 17, 14, 11, 9],
            [150, 120, 110, 60, 30, 10, 10, 10, 40, 100, 140, 150]), 45,
    )!.regimen);                                                      // marina
    expect([...vistos].sort()).toEqual(['húmeda', 'marina', 'seca']);
    expect(pt('húmeda')).toBe('úmida');
    expect(pt('marina')).toBe('marinha');
    // «seca» se escribe igual en portugués: lo único exigible es que esté.
    expect(pt('seca')).toBe('seca');
  });

  it('LAS CUATRO CLASES DE EXPOSICIÓN TIENEN PORTUGUÉS', () => {
    // Van adentro de «exposición {clase}» y de la cláusula de erosión.
    const vistas = new Set<string>();
    for (const dri of [1, CORTES_DRI[0]!, CORTES_DRI[1]!, CORTES_DRI[2]!]) {
      vistas.add(indiceLluviaBatiente(dri * 1000, 1)!.clase);
    }
    expect([...vistas].sort())
      .toEqual(['alto', 'moderado', 'resguardado', 'severo']);
    expect(pt('resguardado')).toBe('abrigado');
    // Las otras tres se escriben igual; lo exigible es que no degraden por
    // ausencia, que es lo que pasaría si nadie las hubiera puesto.
    for (const c of ['moderado', 'alto', 'severo']) expect(pt(c)).toBe(c);
  });

  it('LOS DOCE MESES CORTOS TIENEN PORTUGUÉS', () => {
    // Son los que van adentro de las oraciones del hielo.
    expect(MESES).toHaveLength(12);
    expect(MESES.filter(m => pt(m) === m))
      .toEqual(['Mar', 'Abr', 'Jun', 'Jul', 'Ago', 'Nov']);
  });
});

describe('lo que el motor NO traduce', () => {
  it('LAS SEIS FUENTES SALEN EN CASTELLANO, PORQUE SON CITAS', () => {
    const r = evaluarBioconstruccion(TEMPLADO)!;
    const fuentes = new Set(r.tecnicas.map(ev => ev.tecnica.fuente));
    expect(fuentes.size).toBe(3);
    for (const f of fuentes) expect(pt(f), f).toBe(f);
  });

  it('LA TABLA DE AVISOS ESTÁ DECLARADA UNA ORACIÓN POR LÍNEA', () => {
    // El extractor del guardia no cruza saltos de línea: si alguien parte una
    // plantilla en dos, el guardia deja de pedirla y nadie se entera.
    const fuente = fs.readFileSync(
      path.resolve(__dirname, '../../../lib/bioconstruccion.ts'), 'utf8',
    );
    const tabla = /const AVISOS = \{\n([\s\S]*?)\n\} as const;/.exec(fuente);
    expect(tabla, 'no encontré la tabla AVISOS').not.toBeNull();
    const lineas = tabla![1]!.split('\n').filter(l => l.trim());
    expect(lineas).toHaveLength(26);
    for (const l of lineas) {
      expect(l, l.slice(0, 40)).toMatch(/^ {2}[a-zA-Z0-9]+: '(?:[^'\\]|\\.)*',$/);
    }
  });

  it('Y LA NORMA LOCAL SIGUE SIENDO UNA DE ELLAS', () => {
    // Se exporta con su nombre porque la pantalla la imprime aparte, sin
    // condición, y los tests la nombran así.
    expect(AVISOS_DECLARADOS).toContain(LA_NORMA_LOCAL_PROHIBE);
    expect(pt(LA_NORMA_LOCAL_PROHIBE)).not.toBe(LA_NORMA_LOCAL_PROHIBE);
  });
});

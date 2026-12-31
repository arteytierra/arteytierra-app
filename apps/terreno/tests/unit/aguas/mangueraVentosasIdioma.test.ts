import { describe, expect, it } from 'vitest';
import { marcasDe } from '@arteytierra/i18n/catalogo';
import { textoDeAviso, type Aviso } from '@/lib/aviso';
import type { PuntoPerfilElevacion } from '@/lib/caminos';
import {
  AVISOS_DECLARADOS as AVISOS_MANGUERA,
  C_MEDIDO, C_CATALOGO_PLASTICO,
  coeficienteManguera, dimensionarManguera, perdidaManguera,
} from '@/lib/manguera';
import {
  AVISOS_DECLARADOS as AVISOS_VENTOSAS,
  FUENTE_NRCS_430, ESPACIADO_MAX_M, QUIEBRE_DESCENDENTE_GRADOS,
  ORIFICIO_CAV_MM, ventosasEnPerfil,
} from '@/lib/ventosas';
import { textos, traducirAviso } from '@/lib/textos/servidor';

/**
 * Que la manguera móvil y las trampas de aire se lean enteras en un idioma.
 *
 * Es la red que el guardia de `tests/unit/estetica/textos.test.ts` no puede
 * tender, por los tres agujeros de siempre —una marca sin valor, un aviso que
 * ninguna rama alcanza, el castellano que se mueve sin que nadie lo note— más
 * dos que trajo esta rebanada:
 *
 * 1. **El `detalle` de cada ventosa.** No es un aviso del conjunto: es una
 *    oración por fila de la tabla, con la prominencia o los grados adentro. Si
 *    se quedara sin valor, el renglón diría «Punto alto de {prominencia} m» y
 *    la cobertura seguiría en verde, porque la plantilla está traducida.
 *
 * 2. **El vocabulario de plomería de campo, que es donde un diccionario se
 *    equivoca.** La canilla no es «canela», los acoples no son «acoplamentos»
 *    y la tapada del caño enterrado no es «tapada»: es `recobrimento`, que es
 *    el término de obra. Cada una está clavada abajo, porque una traducción
 *    plausible y equivocada se lee bien y manda a comprar otra cosa.
 */

const pt = textos('pt');
const enPt = (a: Aviso) => traducirAviso(pt, a);

/** 10 m³/h, el mismo caudal del test del motor. */
const Q = 10 / 3600;

/** Perfil a partir de pares [distancia, cota]. */
const perfilDe = (pares: Array<[number, number]>): PuntoPerfilElevacion[] =>
  pares.map(([distancia_m, elevation]) => ({ distancia_m, elevation }));

/** Perfil parejo de `largo` metros con paso de 50 m. */
const plano = (largo: number, cota = 100): PuntoPerfilElevacion[] =>
  perfilDe(Array.from({ length: Math.floor(largo / 50) + 1 }, (_, i) => [i * 50, cota]));

/** Un punto alto de 12 m de prominencia a los 200 m. */
const CON_LOMA = perfilDe([[0, 100], [200, 112], [400, 99]]);

/**
 * Un quiebre hacia abajo **sin** loma: baja 0,6° y después baja 20°.
 *
 * El detalle importa y es fácil errarle: si el punto del medio fuera más alto
 * que el de antes sería un punto alto, el criterio del punto alto corre
 * primero y el del quiebre se saltea por no duplicar la ventosa. Con un perfil
 * así la plantilla del quiebre no se alcanza nunca.
 */
const CON_QUIEBRE = perfilDe([
  [0, 100], [200, 98], [400, 98 - 200 * Math.tan((20 * Math.PI) / 180)],
]);

/** El pie de página de la norma, que la pantalla cierra con `tr()`. */
const PIE_NRCS =
  '{nrcs}: ventosa en todos los puntos altos; una cada {espaciado} m'
  + ' (2.500 pies) en tramos parejos; y de doble efecto en los quiebres hacia'
  + ' abajo de más de {grados}°. El orificio de purga continua va de'
  + ' {orificioMin} a {orificioMax} mm. *CAV* purga aire con la línea en'
  + ' presión, *AVR* lo saca al llenar y lo deja entrar al vaciar. Si en un'
  + ' punto alto ya hay un bebedero o un hidrante, la salida ventea y la norma'
  + ' no pide ventosa. El perfil es el del terreno: la cañería se supone'
  + ' enterrada a tapada constante.';

const piePt = (): string => pt(PIE_NRCS, {
  nrcs:        FUENTE_NRCS_430,
  espaciado:   Math.round(ESPACIADO_MAX_M),
  grados:      QUIEBRE_DESCENDENTE_GRADOS,
  orificioMin: ORIFICIO_CAV_MM[0],
  orificioMax: ORIFICIO_CAV_MM[1],
});

/**
 * Valores para toda marca que alguna plantilla de los dos motores use.
 *
 * Sirve para traducir un aviso declarado sin tener que llegar a él por su
 * rama: el test de vocabulario pregunta por una palabra, no por un caso.
 */
const VALORES = {
  v: 1, tope: 1, carga: 1, pct: 1, c: 1, d: 1, prom: 1, largo: 1,
  prominencia: 1, grados: 1, pulgadas: '2"',
} as const;

/** La traducción del único aviso declarado que contiene este fragmento. */
function enPtPor(claves: readonly string[], fragmento: string): string {
  const cs = claves.filter(c => c.includes(fragmento));
  expect(cs, fragmento).toHaveLength(1);
  return enPt({ clave: cs[0]!, datos: VALORES });
}

/**
 * Todos los avisos que el motor de la manguera puede devolver, con la nota del
 * coeficiente adentro.
 *
 * La nota entra en la cuenta aunque no sea un aviso del resultado: es la misma
 * clase de oración —plantilla con el diámetro adentro— y una de sus tres ramas
 * sólo se alcanza desde `coeficienteManguera`, porque cuando el diámetro cae
 * entre los dos medidos el dimensionado no la publica.
 */
function avisosDeLaManguera(): Aviso[] {
  const out: Aviso[] = [];
  const junta = (av: readonly Aviso[]) => { for (const a of av) out.push(a); };

  // Las tres ramas del coeficiente: interpolado, por debajo y por encima.
  for (const d of [90, 25, 150]) out.push(coeficienteManguera(d).nota);

  // El techo de velocidad y el largo equivalente en cero.
  junta(perdidaManguera({ caudal_m3s: 0.01, diametro_interior_mm: 25, largo_m: 50 })!.avisos);

  const caso = {
    caudal_m3s: Q, largo_m: 200, carga_disponible_m: 12, carga_min_punta_m: 2,
  };
  // Los largos barridos son los del test del motor: con uno solo, el aviso de
  // «con el catálogo habría alcanzado la medida de menos» no se alcanza.
  for (const largo_m of [120, 150, 180, 200, 240, 300]) {
    const r = dimensionarManguera({ ...caso, largo_m });
    junta(r.avisos);
    for (const o of r.opciones) junta(o.perdida.avisos);
  }
  junta(dimensionarManguera({ ...caso, largo_m: 5000, carga_disponible_m: 3 }).avisos);
  return out;
}

/** Todos los avisos y todos los detalles que el motor de ventosas devuelve. */
function avisosDeLasVentosas(): Aviso[] {
  const out: Aviso[] = [];
  const casos = [
    { perfil: perfilDe([[0, 100]]) },                 // perfil que no alcanza
    { perfil: CON_LOMA },                             // punto alto
    { perfil: CON_LOMA, salidas_m: [205] },           // ya hay una salida ahí
    { perfil: CON_QUIEBRE },                          // quiebre hacia abajo
    { perfil: plano(2000) },                          // tramo largo y sin loma
  ];
  for (const c of casos) {
    const r = ventosasEnPerfil(c);
    for (const a of r.avisos) out.push(a);
    for (const q of r.puntos) out.push(q.detalle);
  }
  return out;
}

const todos = () => [...avisosDeLaManguera(), ...avisosDeLasVentosas()];

describe('la manguera y las ventosas en dos idiomas', () => {
  it('NINGUNA MARCA DE UN AVISO DEVUELTO SE QUEDA SIN VALOR', () => {
    const huecos: string[] = [];
    for (const a of todos()) {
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
    for (const a of todos()) {
      expect(textoDeAviso(a), a.clave).not.toMatch(/\{[a-zA-Z]+\}/);
      expect(enPt(a), a.clave).not.toMatch(/\{[a-zA-Z]+\}/);
    }
  });

  it('LOS AVISOS DECLARADOS Y LOS ALCANZABLES SON LOS MISMOS', () => {
    const declarados = new Set([...AVISOS_MANGUERA, ...AVISOS_VENTOSAS]);
    const alcanzables = new Set(todos().map(a => a.clave));

    const nuncaDevueltos = [...declarados].filter(c => !alcanzables.has(c));
    expect(nuncaDevueltos, `declarados y nunca devueltos:\n${nuncaDevueltos.join('\n')}`)
      .toEqual([]);

    const sinDeclarar = [...alcanzables].filter(c => !declarados.has(c));
    expect(sinDeclarar, `devueltos y sin declarar:\n${sinDeclarar.join('\n')}`)
      .toEqual([]);

    expect(AVISOS_MANGUERA.length).toBe(8);
    expect(AVISOS_VENTOSAS.length).toBe(9);
  });

  it('TODO AVISO DE LOS DOS MOTORES TIENE PORTUGUÉS', () => {
    const sinPt = [...AVISOS_MANGUERA, ...AVISOS_VENTOSAS]
      .filter(c => enPt({ clave: c }) === c);
    expect(sinPt, `sin traducir:\n${sinPt.join('\n')}`).toEqual([]);
  });

  it('EL DETALLE DE CADA VENTOSA SALE EN PORTUGUÉS Y CON SU NÚMERO', () => {
    // El caso que la cobertura no ve: la oración está traducida y el número
    // viaja aparte, así que una u otra cosa puede faltar sin que nada avise.
    const alto = ventosasEnPerfil({ perfil: CON_LOMA }).puntos
      .find(q => q.motivo === 'punto_alto')!;
    expect(alto.detalle.clave).toContain('{prominencia}');
    expect(alto.detalle.datos!.prominencia).toBe('12,0');
    expect(enPt(alto.detalle)).toBe(
      'Ponto alto de 12,0 m de proeminência. Aqui o ar se acumula enquanto a'
      + ' linha trabalha: vai uma purga contínua.',
    );

    const quiebre = ventosasEnPerfil({ perfil: CON_QUIEBRE }).puntos
      .find(q => q.motivo === 'quiebre_descendente')!;
    expect(enPt(quiebre.detalle)).toBe(
      'O traçado quebra 19° para baixo. Não é uma elevação, mas a norma pede'
      + ' ventosa de duplo efeito de todo jeito: no enchimento o ar fica aqui.',
    );
  });

  it('LOS CINCO RÓTULOS DE MOTIVO TIENEN PORTUGUÉS, Y LA ENTRADA DICE DE QUÉ', () => {
    expect(pt('Punto alto')).toBe('Ponto alto');
    expect(pt('Quiebre hacia abajo')).toBe('Quebra para baixo');
    expect(pt('Tramo largo')).toBe('Trecho longo');
    expect(pt('Extremo')).toBe('Extremidade');
    // «Entrada» a secas es la de un modelo en el anexo, que en inglés es otra
    // palabra. Con la misma clave, una de las dos salía mal.
    expect(pt('Entrada de la línea')).toBe('Entrada da linha');
  });

  it('EL RENGLÓN DE LA TABLA SE ARMA CON UNA PLANTILLA, NO CON UN GUIÓN EN EL JSX', () => {
    // El rótulo del motivo y el detalle del motor se traducen cada uno por su
    // lado; unirlos es una decisión de idioma y por eso hay plantilla. Es el
    // mismo caso que `{categoria}: {nota}` de la sombra para el ganado.
    const q = ventosasEnPerfil({ perfil: CON_LOMA }).puntos
      .find(x => x.motivo === 'punto_alto')!;
    expect(pt('*{motivo}* — {detalle}', {
      motivo: pt('Punto alto'), detalle: enPt(q.detalle),
    })).toBe(
      '*Ponto alto* — Ponto alto de 12,0 m de proeminência. Aqui o ar se'
      + ' acumula enquanto a linha trabalha: vai uma purga contínua.',
    );
  });

  it('EL PLURAL DE LA LISTA SON DOS ORACIONES ENTERAS, NO UNA CON UNA «S»', () => {
    expect(pt('Trampas de aire: 1 ventosa sobre esta traza'))
      .toBe('Bolsões de ar: 1 ventosa neste traçado');
    expect(pt('Trampas de aire: {n} ventosas sobre esta traza', { n: 7 }))
      .toBe('Bolsões de ar: 7 ventosas neste traçado');
  });

  it('LA CITA DE LA NORMA Y LAS DOS SIGLAS NO SE TRADUCEN', () => {
    const pie = piePt();
    // La cita entera, palabra por palabra: una cita traducida deja de poder
    // buscarse, que es para lo único que está.
    expect(pie).toContain(FUENTE_NRCS_430);
    expect(pie).toContain('*CAV*');
    expect(pie).toContain('*AVR*');
    // Y los dos números de la norma salen del módulo, no de la oración.
    expect(pie).toContain('762 m');
    expect(pie).toContain('10°');
  });

  it('LA TAPADA DEL CAÑO ENTERRADO ES EL RECOBRIMIENTO', () => {
    // La peor del lote, porque «tapada» existe en portugués y significa otra
    // cosa: el suelo que queda arriba de un caño enterrado es el
    // `recobrimento`, y es con esa palabra con la que se pide la zanja.
    expect(piePt()).toContain('recobrimento constante');
    expect(piePt()).not.toContain('tapada');
  });

  it('LAS PALABRAS DE PLOMERÍA QUE UN DICCIONARIO ERRA', () => {
    // La canilla es `torneira`. «Canela» es la pierna.
    expect(enPtPor(AVISOS_MANGUERA, 'golpe al cerrar')).toContain('torneira');
    // Los acoples son `conexões`, los codos `joelhos` y la fricción `atrito`.
    const locales = enPtPor(AVISOS_MANGUERA, 'pérdidas locales');
    expect(locales).toContain('conexões');
    expect(locales).toContain('joelhos');
    expect(locales).toContain('atrito');
    // El bebedero es `bebedouro`, no «bebedeiro».
    expect(enPtPor(AVISOS_VENTOSAS, 'Extremo de la línea')).toContain('bebedouro');
    // La cañería es `tubulação`: «canheria» no existe.
    expect(enPtPor(AVISOS_VENTOSAS, 'La línea mide')).toContain('tubulações');
    // Y el caudal es `vazão`, no «caudal».
    expect(pt('Una cañería que sube y baja junta aire en los puntos altos, y una'
      + ' burbuja atrapada estrangula la sección: la línea pierde caudal sin que'
      + ' se rompa nada y sin que haya nada que ver. Es la falla más difícil de'
      + ' encontrar de una red rural, porque el síntoma es «llega menos que'
      + ' antes» y la causa está enterrada en una loma. La norma da tres'
      + ' criterios geométricos y acequia los aplica sobre este perfil.'))
      .toContain('perde vazão');
  });

  it('EL CASTELLANO NO SE MOVIÓ: DOS ORACIONES, CARÁCTER POR CARÁCTER', () => {
    const r = ventosasEnPerfil({ perfil: plano(2000) });
    expect(r.puntos.map(q => textoDeAviso(q.detalle))).toContain(
      'Tramo largo sin punto alto: la norma pide una ventosa cada 762 m'
      + ' (2.500 pies) aunque el terreno sea parejo.',
    );
    expect(textoDeAviso(coeficienteManguera(25).nota)).toBe(
      'El ensayo midió 76 y 102 mm; 25 mm queda por debajo. Se usa C = 135, el'
      + ' más desfavorable de los dos medidos, en lugar de extrapolar.',
    );
  });

  it('EL 21 % DEL HALLAZGO SALE DE LOS DOS COEFICIENTES, NO DE UN NÚMERO A MANO', () => {
    // La pantalla imprime «pasar de 150 a 135». Los dos salen del módulo: el
    // día que el ensayo se reemplace por uno con más diámetros, la oración
    // sigue diciendo la verdad.
    expect(C_CATALOGO_PLASTICO).toBe(150);
    expect(C_MEDIDO[0]!.C).toBe(135);
    expect(pt('Una manguera no es un caño nuevo de catálogo. El único ensayo'
      + ' publicado que la midió da un coeficiente de rugosidad más desfavorable'
      + ' que el del caño, y la diferencia no es menor: la fórmula va a la'
      + ' potencia 1,852, así que pasar de {catalogo} a {medido} es un *21 % más'
      + ' de pérdida* sobre la misma manguera. Y el error está del lado'
      + ' peligroso: el número de catálogo hace parecer suficiente una manguera'
      + ' que no alcanza.',
      { catalogo: C_CATALOGO_PLASTICO, medido: C_MEDIDO[0]!.C }))
      .toContain('passar de 150 para 135');
  });
});

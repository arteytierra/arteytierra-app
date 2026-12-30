import { describe, expect, it } from 'vitest';
import { marcasDe } from '@arteytierra/i18n/catalogo';

import { textoDeAviso, textoDeParrafo, UNION_Y, type Aviso } from '@/lib/aviso';
import {
  AVISOS_DECLARADOS as AVISOS_MATERIALES, PLANTILLAS_MATERIALES,
  RUBRO, SALIDA_TEXTO, FORMA_TEXTO, BASE_TEXTO, ESTADO_TEXTO, ESTADO_QUE_SIGNIFICA,
  CHECKLIST_EFH5, MARGEN_DISPONIBLE, CALIDAD_POSTE, CALIDAD_ALAMBRE,
  armarLista, renglonesDeCierre, renglonesDeMuro, renglonesDeRed,
  renglonDeTierraSinMuro, renglonesDeCamellon, separacionDePostes,
  implementoDelPaso,
  type RenglonMaterial,
} from '@/lib/materiales';
import {
  AVISOS_DECLARADOS as AVISOS_ETAPAS, PLANTILLAS_ETAPAS,
  FACTOR_PERMANENCIA, FACTOR_EN_ORACION, CLASE_TEXTO, UNION_DE_OBRAS,
  ordenarEtapas, obrasDelProyecto, ventanaDeMovimientoDeSuelo, ventanaDeSiembra,
  ventanaCompuesta, precedenciasPublicadas,
  type Permanencia,
} from '@/lib/etapas';
import { balanceCiclico, type BalanceCiclico } from '@/lib/balanceHidrico';
import { textos, traducirAviso } from '@/lib/textos/servidor';
import type { ResultadoMuro, BalanceTierra, PartidasMuro } from '@/lib/cutfill';
import type { RedAguaResumen } from '@/lib/hidraulica';
import type { MetricasPoligono } from '@/lib/geometria';
import type { CamellonResumen, SalidaResumen } from '@/lib/camellon';
import {
  PASO_BBF_M, PASO_BBM_ILCA_M, PASO_MANUAL_MIN_M,
} from '@/lib/camellon';

/**
 * Que las otras dos entregas de papel se lean enteras en un idioma.
 *
 * La lista de materiales y el master plan por etapas, que hasta la 2d-38 eran
 * la última hoja castellana de un informe que desde la 2d-34 habla el idioma
 * del lector. Van los tres agujeros de siempre —una marca sin valor, un aviso
 * que ninguna rama alcanza, el castellano que se mueve sin que nadie lo note—
 * más cuatro que son propios de esta rebanada:
 *
 * 1. **La oración cortada con `+`.** Media docena de las oraciones de
 *    `materiales.ts` estaban partidas en tres o cuatro literales para no pasar
 *    los 79 caracteres, y al guardia de cobertura le llegaban así: «El rango
 *    publicado es de », «ha por jornada de ». Ninguna era una clave y ninguna
 *    se podía traducir. Acá se comprueba que cada plantilla es una oración
 *    entera, por el único rasgo que lo distingue sin ambigüedad: que el
 *    castellano no termine en un espacio ni empiece con una minúscula suelta.
 *
 * 2. **El `.toLowerCase()` sobre un rótulo traducido.** «Arranca con clima y
 *    agua» bajaba la mayúscula de `FACTOR_PERMANENCIA`, que es exactamente la
 *    falla de la clase de aridez y la de la magnitud declarada: fabrica una
 *    clave que no existe en ningún archivo. Ahora son dos tablas y el test las
 *    ata de a pares.
 *
 * 3. **La conjunción.** Esa misma oración une la lista con « y », y « y » es
 *    una palabra: en portugués es « e ». La une el borde, como cualquier otro
 *    texto de pantalla, y por eso el separador viaja en el aviso escrito en
 *    castellano. Lo que no es una palabra —el punto y coma de la lista de
 *    obras— vuelve tal cual del traductor.
 *
 * 4. **El orden interno de una etapa.** Se desempataba por el nombre de la
 *    obra, que es un rótulo: ordenar por él haría que el cronograma saliera en
 *    otro orden en otro idioma. Ahora desempata por `id`, y el test fija el
 *    orden del proyecto completo.
 */

const pt = textos('pt');

/**
 * Las plantillas que en portugués se escriben igual que en castellano.
 * «Bomba» es la misma palabra, «Etapa {n}» también, y en «Bloqueados:
 * {meses}.» el participio coincide. Van declaradas una por una y no con una
 * excepción general: el test que compara contra el castellano falla del lado
 * peligroso —una clave sin traducir pasaría por igual a propósito— y por eso
 * la lista tiene que ser corta y estar escrita.
 */
const IGUALES_EN_PORTUGUES = new Set([
  'Bomba',
  'Etapa {n}',
  'Bloqueados: {meses}.',
  'Sistemas',
]);
const enPt = (a: Aviso) => traducirAviso(pt, a);

// ─── Fábricas, las mismas que `materiales.test.ts` ───────────────────────────

function partidas(p: Partial<PartidasMuro> = {}): PartidasMuro {
  return {
    destape_m3: 0, zanjaExcavacion_m3: 0, zanjaArcilla_m3: 0,
    nucleo_m3: 0, espaldones_m3: 0, revestimiento_m3: 0, ...p,
  };
}

function muro(over: Partial<ResultadoMuro> = {}): ResultadoMuro {
  return {
    alto_m: 5, altoMedio_m: 3, anchoCorona_m: 3, anchoBase_m: 28, anchoBaseMedio_m: 18,
    anguloInterno_deg: 18, anguloExterno_deg: 27, seccion_m2: 78, seccionMedia_m2: 32,
    longitud_m: 60, volumenTierra_m3: 1920,
    partidas: partidas({ nucleo_m3: 600, espaldones_m3: 1200, destape_m3: 180 }),
    factorContraccion: 1.15, perfilUsado: true, sinMuro: false,
    cargaVertedero_m: 0.4, asentamiento_pct: 5, sobrealto_m: 0.25,
    cotaCoronaConstruida_m: 105.25, volumenTierraDisenado_m3: 1829,
    zanja: { anchoFondo_m: 2.44, anchoBoca_m: 5.44, talud: 1.5, prof_m: 1, capas: 5 },
    advertencias: [], ...over,
  };
}

function balanceT(over: Partial<BalanceTierra> = {}): BalanceTierra {
  return {
    compactado_m3: 1800, banco_m3: 2250, prestamoInterno_m3: 2070,
    capacidadExtra_m3: 2070, volumenAgua_m3: 12070, profundizacionMedia_m: 0.6,
    eficiencia: 5.4, viable: true, nota: { clave: '' }, ...over,
  };
}

const red: RedAguaResumen = {
  camino: 'Traza de agua', material: 'PEAD', diametro: 'DN 50', caudal: '1,2 L/s',
  longitud_m: 480, presion_final_mca: 22, presion_min_mca: 15, velocidad_ms: 0.8,
  pn_recomendado: 10, bomba_kw: 1.5,
};

const metricas: MetricasPoligono = {
  area_m2: 400_000, area_ha: 40, perimetro_m: 2600, linderos: [],
};

function salida(over: Partial<SalidaResumen> = {}): SalidaResumen {
  return {
    cual: 'cauce', largo_m: 972, pendiente_pct: 3, area_ha: 12,
    caudal_m3s: 1.365, lluvia_mm: 95, cn: 89, tc_min: 30.1,
    forma: 'parabolica', ancho_m: 6.68, anchoTotal_m: 6.68,
    profundidad_m: 0.3, profundidadTotal_m: 0.3, velocidad_ms: 1.03,
    taludOrilla: 5.64, excavacion_m3: 1283, empastado_m2: 6495,
    cobertura: 'Mezcla de gramíneas', claseCapacidad: 'C', claseEstabilidad: 'D',
    sueloAguanta: true, pastoAguanta: true,
    esfuerzoEfectivo_pa: 2.39, esfuerzoAdmisible_pa: 2.39, avisos: [],
    ...over,
  };
}

function camellon(over: Partial<CamellonResumen> = {}): CamellonResumen {
  return {
    pendienteTerreno_pct: 3, superficie_ha: 12, paso_m: PASO_BBF_M,
    grado_pct: 0.6,
    banda: { min_pct: 0.4, max_pct: 0.8, vacia: false, nota: 'nota de la banda' },
    guia: { largo_m: 540, grado_medido_pct: 0.6, corte: 'sin_dato' },
    anchoUnidad_m: 390, camellones: 260, surco_m: 80004,
    jornadasYunta: { min: 10, max: 30 },
    salidaDesague: salida({ cual: 'desague', largo_m: 1064, excavacion_m3: 1331, empastado_m2: 6653 }),
    salidaCauce: salida(),
    trazable: true, avisos: [], fuentes: ['ICRISAT'],
    ...over,
  };
}

/** Doce meses iguales, para mover después los que haga falta. */
function docemeses(precip: number, etp: number, awc = 150): BalanceCiclico {
  return balanceCiclico(
    Array.from({ length: 12 }, () => precip),
    Array.from({ length: 12 }, () => etp),
    awc,
  )!;
}

// ─── Los renglones, por todos los caminos ────────────────────────────────────

function renglones(): RenglonMaterial[] {
  const out: RenglonMaterial[] = [];
  // El cierre: cerrado y abierto, con y sin varillas, con y sin hilos.
  for (const e of [
    { largo_m: 2600, esquinas: 4, especie: 'bovino' as const, tipo: 'pua' as const,
      hilos: 5, cerrado: true, material: 'madera_tratada' as const },
    { largo_m: 800, esquinas: 2, especie: 'bovino' as const, tipo: 'pua' as const,
      conVarillas: true, cerrado: false, material: 'acero_t' as const },
    // Sin hilos: el renglón del alambre sale en cero y con el motivo.
    { largo_m: 800, esquinas: 0, especie: 'ovino' as const, tipo: 'tejido' as const,
      cerrado: false, material: 'madera_sin_tratar' as const },
    { largo_m: 500, esquinas: 1, especie: 'ovino' as const, tipo: 'tejido_alta_resistencia' as const,
      hilos: 8, cerrado: true, material: 'cano_acero' as const },
    // Tejido de alta resistencia: la tabla publica la columna sin varillas y
    // deja la otra en N/A, que es la rama espejo de la del cierre suspendido.
    { largo_m: 600, esquinas: 2, especie: 'bovino' as const,
      tipo: 'tejido_alta_resistencia' as const, hilos: 8, cerrado: false,
      material: 'madera_tratada' as const },
  ]) out.push(...renglonesDeCierre(e));

  out.push(...renglonesDeMuro(muro(), balanceT()));
  // Un muro que no se queda corto de tierra y otro sin destape.
  out.push(...renglonesDeMuro(muro({ factorContraccion: 1.6, partidas: partidas() }),
                              balanceT({ compactado_m3: 1000 })));
  out.push(renglonDeTierraSinMuro(12_070));
  out.push(...renglonesDeRed(red));
  out.push(...renglonesDeRed({ ...red, bomba_kw: 0 }));

  out.push(...renglonesDeCamellon(camellon()));
  // Sin grado: el surco sale sin cantidad, por sus dos motivos.
  out.push(...renglonesDeCamellon(camellon({ grado_pct: null })));
  out.push(...renglonesDeCamellon(camellon({
    grado_pct: null,
    banda: { min_pct: 0, max_pct: 0, vacia: true, nota: 'vacía' },
  })));
  // Un paso que ningún implemento publicado traza, y una sola salida.
  out.push(...renglonesDeCamellon(camellon({
    paso_m: 2.5, salidaDesague: null,
    salidaCauce: salida({ sueloAguanta: false }),
  })));
  out.push(...renglonesDeCamellon(camellon({
    salidaDesague: null,
    salidaCauce: salida({ cual: 'desague', pastoAguanta: false, forma: 'trapezoidal' }),
  })));
  // Sin superficie no hay metros de surco por hectárea que multiplicar.
  out.push(...renglonesDeCamellon(camellon({ superficie_ha: null })));
  // El paso en cero, que es la guarda del propio motor: `metrosDeSurcoPorHa`
  // devuelve `null` y el renglón sale sin la cuenta por hectárea. No lo
  // produce la pantalla, pero es la única rama de ese aviso y la alternativa
  // sería imprimir «{porHa} m de surco por hectárea» con un nulo adentro.
  out.push(...renglonesDeCamellon(camellon({ paso_m: 0 })));
  // Los otros dos implementos publicados, que también declaran su ancho.
  out.push(...renglonesDeCamellon(camellon({ paso_m: PASO_BBM_ILCA_M })));
  out.push(...renglonesDeCamellon(camellon({ paso_m: PASO_MANUAL_MIN_M })));
  return out;
}

/** Todo aviso que la lista de materiales devuelve, de donde sea que salga. */
function avisosDeMateriales(): Aviso[] {
  const out: Aviso[] = [MARGEN_DISPONIBLE.motivo];
  for (const r of renglones()) {
    out.push(r.concepto, r.deDonde);
    if (r.calidad) out.push(r.calidad);
    if (r.advertencia) out.push(r.advertencia);
    if (r.margen) out.push(r.margen.motivo);
  }
  // Las cuatro ramas de la separación de postes, que no cuelgan de un renglón.
  for (const [especie, tipo, conVarillas] of [
    ['bovino', 'pua', false], ['bovino', 'pua', true],
    ['ovino', 'tejido', true], ['caprino', 'tejido', false],
    ['bovino', 'pua_suspendido', false], ['bovino', 'pua_suspendido', true],
    ['equino', 'tejido', true], ['ciervo', 'tejido_alta_resistencia', true],
    ['bovino', 'electrico_liso', true], ['bovino', 'electrico_liso', false],
  ] as const) {
    const s = separacionDePostes(especie, tipo, conVarillas);
    if (s) out.push(s.porque);
  }
  // Las listas enteras, por sus propias advertencias.
  for (const l of [
    armarLista({ metricas, mojones: 4, cierre: { especie: 'bovino', tipo: 'pua', hilos: 5 },
                 red, camellon: camellon(), muro: { muro: muro(), balance: balanceT() } }),
    armarLista({ metricas, mojones: 4, cierre: { especie: 'caprino', tipo: 'electrico_liso' } }),
    // Una combinación que la tabla no publica: la lista sale sin postes.
    armarLista({ metricas, mojones: 4, cierre: { especie: 'ciervo', tipo: 'electrico_liso' } }),
    armarLista({ metricas, mojones: 4, cierre: { especie: 'bovino', tipo: 'pua' },
                 capacidadRepresa_m3: 12_070,
                 camellon: camellon({ salidaDesague: null, salidaCauce: null }) }),
    armarLista({ red }),
  ]) out.push(...l.advertencias);
  return out;
}

/** Todo aviso que el plan por etapas devuelve. */
function avisosDeEtapas(): Aviso[] {
  const out: Aviso[] = [];
  const todo = {
    represa: true, swales: true, keyline: true, caminos: true, redAgua: true,
    riego: true, estructuras: true, cierrePerimetral: true, potreros: true,
    cortinas: true, pasturas: true,
  };
  const obras = obrasDelProyecto(todo);
  for (const p of precedenciasPublicadas(obras)) out.push(p.porque);

  // Cuatro climas: uno con excedente todo el año, uno seco todo el año, uno
  // mezclado y uno sin balance.
  const climas: Array<BalanceCiclico | null> = [
    docemeses(300, 40),          // excedente los doce meses
    docemeses(5, 160),           // seco los doce
    docemeses(70, 70),           // entre los dos extremos
    null,
    // Un año con los tres estados a la vez: tres meses bloqueados, tres que
    // piden agua y seis en el medio. Es el único que alcanza las lecturas que
    // suman meses, las que listan los bloqueados y la ventana compuesta
    // parcial, que son justamente las que el informe imprime casi siempre.
    balanceCiclico(
      Array.from({ length: 12 }, (_, i) => (i < 3 ? 300 : i < 6 ? 5 : 70)),
      Array.from({ length: 12 }, () => 70), 150,
    ),
    // Y otro con un solo mes que pide agua, que es la rama del singular: un
    // mes de sequía fuerte que vacía la reserva y otro que la repone.
    balanceCiclico(
      Array.from({ length: 12 }, (_, i) => (i === 5 ? 0 : i === 6 ? 350 : 70)),
      Array.from({ length: 12 }, (_, i) => (i === 5 ? 250 : 70)), 150,
    ),
  ];
  for (const b of climas) {
    for (const v of [ventanaDeMovimientoDeSuelo(b), ventanaDeSiembra(b)]) {
      if (!v) continue;
      out.push(...v.lectura);
      for (const m of v.meses) out.push(m.porque);
    }
    const c = ventanaCompuesta(b);
    if (c) out.push(...c.lectura);
    const plan = ordenarEtapas(obras, b);
    if (plan) {
      out.push(...plan.advertencias);
      for (const e of plan.etapas) {
        out.push(e.porque, ...e.advertencias);
      }
    }
  }
  // Un mes bloqueado solo, que es la rama del singular.
  const unoSolo = balanceCiclico(
    Array.from({ length: 12 }, (_, i) => (i === 0 ? 400 : 60)),
    Array.from({ length: 12 }, () => 70), 150,
  );
  const plan = ordenarEtapas(obras, unoSolo);
  if (plan) for (const e of plan.etapas) out.push(...e.advertencias);

  // Una obra sola con cobertura propia, que es la otra rama del singular, y un
  // ciclo de dependencias de una obra y de dos.
  const sola = ordenarEtapas(
    [{ id: 'swales', nombre: 'Swales: excavación, camellón y empaste del cauce',
       permanencia: 3, clase: 'movimiento_de_suelo', rasgos: ['mueve_tierra', 'conduce_agua'] }],
    docemeses(70, 70),
  );
  if (sola) for (const e of sola.etapas) out.push(...e.advertencias);

  for (const ciclo of [
    [{ id: 'a', nombre: 'Caminos y alcantarillas', permanencia: 4 as Permanencia,
       clase: 'seca' as const, requiere: ['b'] },
     { id: 'b', nombre: 'Riego por sector', permanencia: 5 as Permanencia,
       clase: 'seca' as const, requiere: ['a'] }],
    [{ id: 'a', nombre: 'Caminos y alcantarillas', permanencia: 4 as Permanencia,
       clase: 'seca' as const, requiere: ['b'] },
     { id: 'b', nombre: 'Riego por sector', permanencia: 5 as Permanencia,
       clase: 'seca' as const, requiere: ['a'] },
     { id: 'c', nombre: 'Bomba', permanencia: 5 as Permanencia,
       clase: 'seca' as const, requiere: ['a'] }],
  ]) {
    const p = ordenarEtapas(ciclo, docemeses(70, 70));
    if (p) out.push(...p.advertencias);
  }
  return out;
}

function mirarMarcas(avisos: readonly Aviso[]) {
  for (const a of avisos) {
    for (const m of marcasDe(a.clave)) {
      const v = { ...(a.datos ?? {}), ...(a.rotulos ?? {}) }[m];
      expect(v, `${m} en «${a.clave.slice(0, 48)}…»`).not.toBeUndefined();
    }
    expect(textoDeAviso(a)).not.toMatch(/\{[a-zA-Z]/);
    expect(enPt(a)).not.toMatch(/\{[a-zA-Z]/);
  }
}

function mismoConjunto(alcanzados: readonly Aviso[], declarados: readonly string[]) {
  const alcanzadas = new Set(alcanzados.map(a => a.clave));
  const declaradas = new Set(declarados);
  expect([...declaradas].filter(c => !alcanzadas.has(c))).toEqual([]);
  expect([...alcanzadas].filter(c => !declaradas.has(c))).toEqual([]);
}

describe('la lista de materiales en portugués', () => {
  it('TODA MARCA DE UN AVISO ALCANZADO TIENE VALOR', () => {
    mirarMarcas(avisosDeMateriales());
  });

  it('LOS AVISOS DECLARADOS Y LOS ALCANZABLES SON EL MISMO CONJUNTO', () => {
    // La calidad publicada de cada poste y del alambre es una tabla propia
    // —son especificaciones de material, no oraciones del cálculo— y el motor
    // la devuelve tal cual en el campo `calidad`. Está declarada en el guardia
    // como tabla, así que acá entra como prestada.
    mismoConjunto(avisosDeMateriales(), [
      ...AVISOS_MATERIALES,
      ...Object.values(CALIDAD_POSTE), CALIDAD_ALAMBRE,
    ]);
  });

  it('TODA PLANTILLA DEL MOTOR ESTÁ EN EL CATÁLOGO', () => {
    for (const c of AVISOS_MATERIALES) {
      if (IGUALES_EN_PORTUGUES.has(c)) continue;
      expect(pt(c), c.slice(0, 48)).not.toBe(c);
    }
  });

  it('CADA ORACIÓN ES UNA ORACIÓN ENTERA, NO UN PEDAZO', () => {
    // Media docena estaban cortadas con `+` para no pasar los 79 caracteres, y
    // al guardia le llegaban como cuatro claves intraducibles. Un pedazo se
    // reconoce porque arranca o termina en el aire.
    for (const c of [...AVISOS_MATERIALES, ...AVISOS_ETAPAS]) {
      expect(c, 'arranca o termina en un espacio').toBe(c.trim());
      expect(c.length, c.slice(0, 30)).toBeGreaterThan(3);
    }
  });

  it('CADA RÓTULO DE LA LISTA TIENE PORTUGUÉS', () => {
    for (const r of [
      ...Object.values(RUBRO), ...Object.values(SALIDA_TEXTO),
      ...Object.values(FORMA_TEXTO), ...Object.values(BASE_TEXTO),
      ...Object.values(ESTADO_TEXTO), ...Object.values(ESTADO_QUE_SIGNIFICA),
    ]) {
      expect(pt(r), r).not.toBe('');
    }
    // Y los que de veras cambian, clavados: el vocabulario del alambrado y del
    // movimiento de tierra en Brasil no es el del castellano.
    expect(pt(RUBRO.cierres)).toBe('Cercas');
    expect(pt(RUBRO.tierra)).toBe('Movimento de terra');
    expect(pt(RUBRO.camellon)).toBe('Camalhão');
    expect(pt(BASE_TEXTO.disponible_en_prestamo)).toContain('empréstimo');
    expect(pt(BASE_TEXTO.banco_excavado)).toContain('corte');
    expect(pt(PLANTILLAS_MATERIALES.concepto_postes_de_linea)).toContain('Mourões');
    expect(pt(PLANTILLAS_MATERIALES.concepto_varillas)).toContain('Balancins');
    expect(pt(PLANTILLAS_MATERIALES.concepto_terraplen)).toContain('Aterro');
    expect(pt(PLANTILLAS_MATERIALES.concepto_destape)).toContain('Decapagem');
    // La unidad que es una palabra y no un símbolo del SI.
    expect(pt('jornadas')).toBe('diárias');
  });

  it('LAS OCHO PREGUNTAS DEL EFH ESTÁN TRADUCIDAS Y SIGUEN SIENDO OCHO', () => {
    expect(CHECKLIST_EFH5).toHaveLength(8);
    for (const it of CHECKLIST_EFH5) {
      expect(pt(it.pregunta), it.pregunta.slice(0, 30)).not.toBe(it.pregunta);
      expect(pt(it.comoSeContesta), String(it.n)).not.toBe(it.comoSeContesta);
    }
  });

  it('EL CASTELLANO NO SE MOVIÓ AL VOLVERSE PLANTILLA', () => {
    const rs = renglonesDeCierre({
      largo_m: 2600, esquinas: 4, especie: 'bovino', tipo: 'pua', hilos: 5,
      cerrado: true,
    });
    const linea = rs.find(r => textoDeAviso(r.concepto).startsWith('Postes'))!;
    expect(textoDeAviso(linea.concepto)).toBe('Postes de línea (cada 6,10 m como máximo)');
    expect(textoDeAviso(linea.deDonde)).toContain('y el cierre vuelve sobre sí mismo');
    expect(textoDeAviso(linea.advertencia!)).toContain('es el máximo sin varillas');

    const tierra = renglonesDeMuro(muro(), balanceT());
    expect(textoDeAviso(tierra[1]!.deDonde))
      .toBe('1800 m³ compactados × 1,15 de factor de contracción del proyecto.');
    expect(textoDeAviso(tierra[1]!.margen!.motivo))
      .toBe('Contracción del banco al compactarse.');
  });

  it('LAS CITAS DE LAS NORMAS NO SE TRADUCEN', () => {
    for (const clave of [
      PLANTILLAS_MATERIALES.calidad_terraplen,
      PLANTILLAS_MATERIALES.calidad_destape,
      PLANTILLAS_MATERIALES.esquinas_de_donde,
      PLANTILLAS_MATERIALES.un_renglon_sin_calidad,
    ]) {
      const cita = clave.match(/«([^»]*[a-z]{3} [a-z]{3}[^»]*)»/)![1]!;
      expect(pt(clave), clave.slice(0, 40)).toContain(cita);
    }
  });

  it('EL IMPLEMENTO QUE TRAZA EL PASO ES UN AVISO Y NO UNA ORACIÓN ARMADA', () => {
    const i = implementoDelPaso(PASO_BBF_M)!;
    expect(i.clave).toBe(PLANTILLAS_MATERIALES.implemento_carro_icrisat);
    expect(i.datos!.ancho).toBe(150);
    expect(enPt(i)).toContain('junta de bois');
    expect(implementoDelPaso(2.5)).toBeNull();
  });
});

describe('el master plan por etapas en portugués', () => {
  it('TODA MARCA DE UN AVISO ALCANZADO TIENE VALOR', () => {
    mirarMarcas(avisosDeEtapas());
  });

  it('LOS AVISOS DECLARADOS Y LOS ALCANZABLES SON EL MISMO CONJUNTO', () => {
    mismoConjunto(avisosDeEtapas(), AVISOS_ETAPAS);
  });

  it('TODA PLANTILLA DEL MOTOR ESTÁ EN EL CATÁLOGO', () => {
    for (const c of AVISOS_ETAPAS) {
      if (IGUALES_EN_PORTUGUES.has(c)) continue;
      expect(pt(c), c.slice(0, 48)).not.toBe(c);
    }
  });

  it('LA FORMA EN MINÚSCULA DE CADA FACTOR ESTÁ ESCRITA Y TRADUCIDA', () => {
    // Bajarle la mayúscula a un rótulo traducido fabrica una clave que no
    // existe en ningún archivo. Son dos tablas y dicen lo mismo.
    for (const p of [1, 2, 3, 4, 5, 6, 7, 8] as const) {
      const nombre = FACTOR_PERMANENCIA[p];
      const corta  = FACTOR_EN_ORACION[p];
      expect(corta).toBe(nombre.charAt(0).toLowerCase() + nombre.slice(1));
      expect(pt(nombre), nombre).not.toBe('');
      expect(pt(corta), corta).not.toBe('');
      // Y en portugués también arranca en minúscula, que es el punto.
      expect(pt(corta).charAt(0)).toBe(pt(corta).charAt(0).toLowerCase());
    }
  });

  it('LA CONJUNCIÓN DE LA LISTA SE TRADUCE Y EL PUNTO Y COMA NO', () => {
    // « y » es una palabra y en portugués es « e »; «; » no es una palabra y
    // vuelve tal cual del traductor, que es lo correcto.
    expect(pt(UNION_Y)).toBe(' e ');
    expect(pt(UNION_DE_OBRAS)).toBe(UNION_DE_OBRAS);

    const plan = ordenarEtapas(obrasDelProyecto({ represa: true, caminos: true }),
                               docemeses(70, 70))!;
    const primera = plan.etapas[0]!;
    expect(textoDeAviso(primera.porque)).toContain(' y ');
    expect(enPt(primera.porque)).not.toContain(' y ');
  });

  it('EL MÍNIMO DE UN CICLO SON DOS OBRAS, ASÍ QUE NO HAY PLANTILLA DE UNA', () => {
    // Una obra que se requiere a sí misma no forma ciclo: `deps` descarta el
    // auto-requisito. Y una que requiere algo que no está en la lista tampoco.
    for (const requiere of [['a'], ['no_existe']]) {
      const p = ordenarEtapas(
        [{ id: 'a', nombre: 'Caminos y alcantarillas', permanencia: 4 as Permanencia,
           clase: 'seca', requiere }],
        docemeses(70, 70),
      )!;
      expect(p.enCiclo).toEqual([]);
      expect(p.advertencias.map(a => a.clave))
        .not.toContain(PLANTILLAS_ETAPAS.varias_obras_en_ciclo);
    }
    const dos = ordenarEtapas([
      { id: 'a', nombre: 'Caminos y alcantarillas', permanencia: 4, clase: 'seca', requiere: ['b'] },
      { id: 'b', nombre: 'Riego por sector', permanencia: 5, clase: 'seca', requiere: ['a'] },
    ], docemeses(70, 70))!;
    expect(dos.enCiclo).toHaveLength(2);
    expect(textoDeAviso(dos.advertencias[0]!)).toContain('2 obras quedaron fuera');
  });

  it('EL ORDEN DE LAS OBRAS NO DEPENDE DEL IDIOMA', () => {
    // Se desempataba por el nombre, que es un rótulo: en portugués «Barragem»
    // y «Estradas» caen en otro lugar del alfabeto que «Represa» y «Caminos».
    const plan = ordenarEtapas(obrasDelProyecto({
      represa: true, swales: true, keyline: true, caminos: true, redAgua: true,
      riego: true, estructuras: true, cierrePerimetral: true, potreros: true,
      cortinas: true, pasturas: true,
    }), docemeses(70, 70))!;
    expect(plan.etapas.map(e => e.obras.map(o => o.id))).toEqual([
      ['replanteo', 'cierre'],
      ['keyline', 'represa', 'swales', 'caminos'],
      ['red_agua', 'cortinas', 'cobertura'],
      ['riego', 'estructuras', 'potreros'],
    ]);
  });

  it('CADA NOMBRE DE OBRA Y CADA CLASE DE TRABAJO TIENEN PORTUGUÉS', () => {
    for (const o of obrasDelProyecto({
      represa: true, swales: true, keyline: true, caminos: true, redAgua: true,
      riego: true, estructuras: true, cierrePerimetral: true, potreros: true,
      cortinas: true, pasturas: true,
    })) {
      expect(pt(o.nombre), o.id).not.toBe(o.nombre);
    }
    for (const c of Object.values(CLASE_TEXTO)) {
      expect(pt(c), c).not.toBe(c);
    }
    // El vocabulario del manejo en Brasil.
    expect(pt('Subdivisión en potreros y bebederos')).toContain('piquetes');
    expect(pt('Caminos y alcantarillas')).toContain('bueiros');
    expect(pt('Cortinas y montes de abrigo')).toContain('Quebra-ventos');
  });

  it('EL CASTELLANO NO SE MOVIÓ AL VOLVERSE PLANTILLA', () => {
    const v = ventanaDeMovimientoDeSuelo(docemeses(300, 40))!;
    expect(textoDeParrafo(v.lectura)).toBe(
      'Los doce meses cierran con excedente: no hay ventana de movimiento de'
      + ' suelo en el año promedio. El relleno se compacta con material traído'
      + ' o acondicionado, y eso cambia el presupuesto, no el calendario.',
    );
    expect(textoDeAviso(v.meses[0]!.porque)).toContain('le contesta esperar, no corregir');

    const p = precedenciasPublicadas(obrasDelProyecto({ represa: true, pasturas: true }));
    expect(textoDeAviso(p[0]!.porque)).toContain('before construction is started');
  });

  it('LA LECTURA DE UNA VENTANA ES UN PÁRRAFO DE ORACIONES ENTERAS', () => {
    // Se armaba pegando tramos con `${}` y ternarios: «La ventana son ene,
    // feb.» más « Se suman mar, con agua.» más « Bloqueados: …». Cada tramo es
    // ahora una oración con punto final, y el borde las une.
    const v = ventanaDeMovimientoDeSuelo(balanceCiclico(
      Array.from({ length: 12 }, (_, i) => (i < 3 ? 300 : i < 6 ? 5 : 70)),
      Array.from({ length: 12 }, () => 70), 150,
    ))!;
    expect(v.lectura.length).toBeGreaterThan(1);
    for (const a of v.lectura) {
      expect(textoDeAviso(a).trim()).toMatch(/\.$/);
      expect(enPt(a).trim()).toMatch(/\.$/);
    }
  });
});

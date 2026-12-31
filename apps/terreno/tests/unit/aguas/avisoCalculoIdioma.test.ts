import { describe, it, expect } from 'vitest';
import {
  AVISOS_DECLARADOS as AVISOS_HIDRO, avisosDeContexto, hidrologiaPredio,
  type AvisoCalculo, type ContextoHidro, type EntradaHidro,
} from '@/lib/hidrologiaPredio';
import {
  AVISOS_DECLARADOS as AVISOS_SALUD,
  confianzaCuenca, confianzaRepresa, confianzaErosion,
  avisoSwalesExpansivo, avisoKeylineExpansivo, avisoFlujoLaminar,
  type EntradaCuencaSalud, type EntradaRepresaSalud, type EntradaErosionSalud,
} from '@/lib/saludCalculo';
import {
  AVISOS_DECLARADOS as AVISOS_CAUCE, avisosCauce, dimensionarCauce,
  type EntradaCauce,
} from '@/lib/cauceEmpastado';
import {
  AVISOS_DECLARADOS as AVISOS_PAPEL, avisoPlanillaExpansivo,
  avisoMaterialesExpansivo, avisoEtapasExpansivo,
} from '@/lib/sueloEnElPapel';
import {
  AVISOS_DECLARADOS as AVISOS_CAMELLON, avisosCamellon, bandaCamellon,
  trazarCamellon, type EntradaCamellon,
} from '@/lib/camellon';
import { PLANTILLAS_NIVEL_MURO } from '@/lib/represa';
import { textoDeAviso, UNION_DE_LISTA, type Aviso } from '@/lib/aviso';
import { textos, traducirAviso, traducirParrafo } from '@/lib/textos/servidor';
import type { GrillaElevacion } from '@/lib/grillaElevacion';
import type { SueloExpansivo } from '@/lib/sueloExpansivo';
import type { FlujoLaminar } from '@/lib/biomaTipos';

/**
 * El test de idioma del contrato `AvisoCalculo` (2d-22).
 *
 * Los cinco motores juntos y no uno por archivo, porque lo que se prueba es el
 * contrato y no cada motor: que las ciento ochenta y una oraciones salgan de
 * una tabla declarada, que cada marca `{asi}`
 * tenga quién la llene, y que la prosa que estos motores **no** escriben
 * —la cautela del suelo expansivo, el mecanismo de una ficha, la nota de la
 * banda del camellón— sea exactamente la que está declarada como prestada.
 *
 * El modo de falla que busca es el que el guardia de textos no puede ver: una
 * plantilla que pide `{celdas}` y un motor que no manda `celdas` imprime
 * `{celdas}` en la pantalla, y las marcas del castellano y del portugués
 * coinciden igual.
 */

// ─── Lo prestado ─────────────────────────────────────────────────

/**
 * Las oraciones que estos motores imprimen y no escriben.
 *
 * Cada una es una deuda declarada con nombre y dueño, no un descuido: viaja
 * como un aviso cuya clave es su propio castellano, así que sale en castellano
 * hasta que su módulo adopte este contrato, y ese día se traduce sin tocar
 * nada de acá. El test las fija para que una sexta no se cuele sin que nadie
 * la nombre.
 */
const PRESTADA = {
  cautela: 'La cautela de `lib/sueloExpansivo.ts`.',
  efecto: 'El efecto hidrológico de `lib/sueloExpansivo.ts`.',
  notaCobertura: 'La nota de cobertura que arma el panel de erosión.',
  mecanismo: 'El mecanismo de la ficha de la ecorregión (fase 4).',
  cita: 'La cita textual de la ficha, que no se traduce nunca.',
  enCambio: 'Qué hacer en su lugar, de la ficha de la ecorregión.',
} as const;

// ─── Las entradas ───────────────────────────────────────────────

const expansivo = (nivel: 'medido' | 'posible', lep: number | null = 9.3): SueloExpansivo => ({
  nivel, criterio: nivel === 'medido' ? 'vertisol_ssurgo' : 'actividad_arcilla',
  arcilla_pct: 48, cec: 35, actividad: 73, lep_pct: lep,
  taxorder: 'Vertisols',
  cautela: [{ clave: PRESTADA.cautela }],
  detalle: [{ clave: 'El dato con su umbral.' }],
  efecto_hidrologico: [{ clave: PRESTADA.efecto }],
});

const CUENCA: EntradaCuencaSalud = {
  area_ha: 40, long_flujo_m: 900, cn: 78, precip_mm: 99,
  escurrimiento_mm: 42, precipDeClima: true, grupoDeSuelo: true,
  expandida: true, fuenteDem: 'usgs3dep',
};

const REPRESA: EntradaRepresaSalud = {
  hayClima: true, area_espejo_m2: 4_000, cuenca_ha: 30,
  cuencaCalculada: true, infiltracion_mm_dia: 3, grupo: 'C',
  fuenteDem: 'usgs3dep',
};

const EROSION: EntradaErosionSalud = {
  area_ha: 40, usle_c: 0.1, nota_cobertura: PRESTADA.notaCobertura,
  fuenteDem: 'usgs3dep',
};

const PAISAJE: FlujoLaminar = {
  mecanismo: PRESTADA.mecanismo,
  cita: PRESTADA.cita,
  fuente: 'Technical Bulletin 92, p. 47',
  obras: ['swales', 'keyline', 'camellon', 'curvas'],
  enCambio: PRESTADA.enCambio,
};

const CAUCE = {
  caudal_m3s: 2, pendiente_pct: 2, erodibilidad: 'resistente' as const,
};

/** Un plano inclinado exacto, como el del test del camellón. */
const LAT_MIN = -30.80, LAT_MAX = -30.79;
const LNG_MIN = -64.70, LNG_MAX = -64.68;

function plano(pendiente_pct: number, rows = 80, cols = 80): GrillaElevacion {
  const desnivel = (LAT_MAX - LAT_MIN) * 111_320 * (pendiente_pct / 100);
  const elev = new Float64Array(rows * cols);
  for (let r = 0; r < rows; r++) {
    const z = (r / (rows - 1)) * desnivel;
    for (let c = 0; c < cols; c++) elev[r * cols + c] = z;
  }
  return {
    rows, cols, latMin: LAT_MIN, latMax: LAT_MAX,
    lngMin: LNG_MIN, lngMax: LNG_MAX,
    elev, elev_min: 0, elev_max: desnivel,
  };
}

/** El mismo plano con una vaguada: hace falta para que haya cauce de salida. */
function valle(pendiente_pct: number, rows = 80, cols = 80): GrillaElevacion {
  const g = plano(pendiente_pct, rows, cols);
  const medio = (cols - 1) / 2;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) g.elev[r * cols + c]! += Math.abs(c - medio) * 0.4;
  }
  let min = Infinity, max = -Infinity;
  for (const z of g.elev) { if (z < min) min = z; if (z > max) max = z; }
  return { ...g, elev_min: min, elev_max: max };
}

const CAMELLON: EntradaCamellon = {
  pendienteTerreno_pct: 3, grupoHidro: 'D', lluviaAnual_mm: 900,
  sueloExpansivo: true, superficie_ha: 12,
  lluvia10a24h_mm: 95, textura: 'arcilloso',
};

// ─── El barrido ──────────────────────────────────────────────────

/**
 * Cada rama de cada motor, una vez. Devuelve las oraciones sueltas.
 *
 * Lo que decide si este test sirve es que las entradas de abajo sean las que
 * producen cada aviso de verdad: un barrido que no llega a una rama la deja
 * fuera del conjunto alcanzable y el primer `it` lo acusa.
 */
function todas(): { avisos: Aviso[]; rotulos: string[] } {
  const avisos: Aviso[] = [];
  const rotulos: string[] = [];

  const junta = (...xs: ReadonlyArray<AvisoCalculo | null | undefined>) => {
    for (const a of xs) {
      if (!a) continue;
      for (const x of [a.titulo, ...a.detalle]) {
        avisos.push(x);
        for (const v of Object.values(x.rotulos ?? {})) {
          for (const r of Array.isArray(v) ? v : [v as string]) rotulos.push(r);
        }
      }
    }
  };
  const juntaConfianza = (c: { avisos: readonly AvisoCalculo[] }) =>
    junta(...c.avisos);

  // ── hidrologiaPredio ──
  const hidro = (e: Partial<EntradaHidro>) =>
    juntaConfianza(hidrologiaPredio({
      suelo: { grupo: 'C', ksat_mm_h: 5, capa_limitante: 'ninguna' },
      cobertura: [{ wc: 30, pct: 100 }],
      tormenta: { recurrencias: [{ periodo_retorno: 10, mm: 99 }], anios: 30 },
      ...e,
    }).confianza);

  hidro({});                                    // completo + cobertura neutra
  hidro({ suelo: null });                       // sin suelo
  hidro({ cobertura: [] });                     // sin cobertura
  hidro({ cobertura: [{ wc: 30, pct: 80 }, { wc: 999, pct: 20 }] });  // parcial
  hidro({ tormenta: null });                    // sin clima
  hidro({ tormenta: { recurrencias: [{ periodo_retorno: 10, mm: 99 }], anios: 5 } });
  hidro({ tormenta: { recurrencias: [{ periodo_retorno: 10, mm: 99 }], anios: 15 } });
  hidro({ periodoRetorno: 10, tormenta: {
    recurrencias: [{ periodo_retorno: 10, mm: 99 }], anios: 30,
    factor_calibracion: 1.3,
  } });
  // Un CN bajo sobre una lluvia chica: el SCS se la come entera.
  hidro({
    suelo: { grupo: 'A', ksat_mm_h: 60, capa_limitante: 'ninguna' },
    cobertura: [{ wc: 10, pct: 100 }],
    tormenta: { recurrencias: [{ periodo_retorno: 10, mm: 8 }], anios: 30 },
  });

  const contexto = (c: ContextoHidro) => {
    const xs: AvisoCalculo[] = [];
    avisosDeContexto(c, xs);
    junta(...xs);
  };
  // El relieve escalonado, en sus dos causas.
  contexto({ relieve: { mesetas: 0.4, caida_por_nodo_m: 1.2, muestreo: 'por_nodo' } });
  contexto({ relieve: { mesetas: 0.4, caida_por_nodo_m: 1.2, muestreo: 'bilineal' } });
  contexto({ relieve: { arbolado_pct: 23.4 } });
  // Un DEM de 30 m sobre 10 ha entra en 10 celdas de lado; sobre 40, en 21.
  contexto({ fuenteDem: 'glo30', area_ha: 10, objeto: 'cuenca' });
  contexto({ fuenteDem: 'glo30', area_ha: 40, objeto: 'espejo' });
  contexto({ pendiente_pct: 22 });
  contexto({ pendiente_pct: 0.5 });
  contexto({ fueraDeGrilla: true });

  // ── saludCalculo · la cuenca ──
  const cuenca = (e: Partial<EntradaCuencaSalud>) =>
    juntaConfianza(confianzaCuenca({ ...CUENCA, ...e }));
  cuenca({});
  cuenca({ expandida: false });
  cuenca({ grupoDeSuelo: false });
  cuenca({ precipDeClima: false });
  cuenca({ cn: 30, precip_mm: 8, escurrimiento_mm: 0 });
  cuenca({ cn: 60, precip_mm: 60, escurrimiento_mm: 3.5 });   // poca agua
  cuenca({ area_ha: 120 });                       // fuera de Kirpich
  cuenca({ area_ha: 300 });                       // y del racional
  cuenca({ pendiente_m_m: 0.01 });                // llano
  cuenca({ pendiente_m_m: 0.3 });                 // empinado
  cuenca({ tc_factor: 2, tc_kirpich_min: 12, tc_min: 24 });
  cuenca({ cnPredio: 60 });                       // elegido escurre MÁS
  cuenca({ cn: 60, cnPredio: 78 });               // elegido escurre MENOS
  cuenca({ duracion_min: 25, intensidad_mm_h: 40 });
  cuenca({ duracion_min: 8, intensidad_mm_h: 90 });  // recortado al piso
  cuenca({ expansivo: expansivo('medido') });
  cuenca({ expansivo: expansivo('posible') });

  // ── saludCalculo · la represa ──
  const represa = (e: Partial<EntradaRepresaSalud>) =>
    juntaConfianza(confianzaRepresa({ ...REPRESA, ...e }));
  represa({});
  represa({ hayClima: false });
  represa({ sobreMuro: { nivel_m: 637.4, hasta_m: 634.3, nada: false } });
  represa({ sobreMuro: { nivel_m: 607.5, hasta_m: 601.8, nada: true, grueso: { paso_m: 30, muro_m: 45 } } });
  represa({ grupo: null });
  represa({ grupo: 'A' });
  represa({ grupo: 'B' });
  represa({ cuencaCalculada: false });
  represa({ expansivo: expansivo('medido') });
  represa({ expansivo: expansivo('posible') });

  // ── saludCalculo · la erosión ──
  const erosion = (e: Partial<EntradaErosionSalud>) =>
    juntaConfianza(confianzaErosion({ ...EROSION, ...e }));
  erosion({});
  erosion({ usle_c: null });
  erosion({ hayMagnitud: true, precipAnual_mm: 900, textura: 'Franco-limoso' });
  erosion({ hayMagnitud: true });                      // sin lluvia ni textura
  erosion({ textura: 'Franco-limoso' });               // sin USLE, con textura

  // ── saludCalculo · la obra sobre suelo expansivo ──
  junta(avisoSwalesExpansivo({ expansivo: expansivo('medido'), ksat_mm_h: 2 }));
  junta(avisoSwalesExpansivo({ expansivo: expansivo('posible') }));
  // Los dos extremos del vaciado, uno por vez. El caso en que ninguno llega a
  // 1,5 no existe: haría falta un Ksat mayor que 50,7 y menor que 0,32 mm/h a
  // la vez. La rama está igual, porque el día que esos dos números medidos
  // cambien deja de ser imposible.
  junta(avisoSwalesExpansivo({ expansivo: expansivo('medido'), ksat_mm_h: 0.3 }));
  junta(avisoSwalesExpansivo({ expansivo: expansivo('medido'), ksat_mm_h: 60 }));
  junta(avisoKeylineExpansivo({ expansivo: expansivo('medido') }));
  junta(avisoKeylineExpansivo({ expansivo: expansivo('posible') }));
  junta(avisoKeylineExpansivo({
    expansivo: expansivo('medido'), banda: { min_pct: 0.2, max_pct: 0.25 },
  }));
  junta(avisoKeylineExpansivo({
    expansivo: expansivo('medido'), banda: { min_pct: 0.2, max_pct: 0.6 },
  }));
  junta(avisoKeylineExpansivo({
    expansivo: expansivo('medido'), banda: { min_pct: 0.2, max_pct: 2 },
  }));
  for (const obra of ['swales', 'keyline', 'camellon', 'curvas'] as const) {
    junta(avisoFlujoLaminar({ flujoLaminar: PAISAJE, obra }));
  }
  junta(avisoFlujoLaminar({
    flujoLaminar: { ...PAISAJE, enCambio: null }, obra: 'swales',
  }));

  // ── cauceEmpastado ──
  const cauce = (e: Partial<EntradaCauce>) => {
    const s = dimensionarCauce({ ...CAUCE, ...e });
    if (s) junta(...s.avisos);
  };
  cauce({});                                   // tormenta + resguardo + textura
  cauce({ caudal_m3s: 0.01 });                 // fuera de las tablas
  cauce({ pendiente_pct: 14 });                // arriba del rango
  cauce({ pendiente_pct: 0.05 });              // abajo del rango
  cauce({ erodibilidad: 'facil', caudal_m3s: 12, pendiente_pct: 9 });
  cauce({ erodibilidad: 'muy_resistente', caudal_m3s: 40, pendiente_pct: 9, d75_mm: 80 });
  cauce({ forma: 'trapezoidal', talud_z: 2 });
  cauce({ resguardo_m: 0.2, d75_mm: 20 });
  // Las dos oraciones del suelo y del pasto que no aguantan no salen de
  // `dimensionarCauce`: la bisección sólo acepta un ancho que cumpla las dos
  // condiciones de estabilidad, y `sueloAguanta` y `pastoAguanta` son esas dos
  // condiciones evaluadas en el ancho elegido. Una sección devuelta siempre
  // aguanta. Son las que imprime el panel si alguna vez llega una sección con
  // el aguante en falso —una guardada de antes, o un cambio de los números
  // admisibles—, así que se barren pidiéndoselas a `avisosCauce` con la
  // sección forzada, que es la única forma de verlas sin fingir una física.
  const seccion = dimensionarCauce(CAUCE)!;
  junta(...avisosCauce(CAUCE, { ...seccion, sueloAguanta: false }));
  junta(...avisosCauce(CAUCE, { ...seccion, pastoAguanta: false }));

  // ── sueloEnElPapel ──
  for (const nivel of ['medido', 'posible'] as const) {
    junta(avisoPlanillaExpansivo({ expansivo: expansivo(nivel) }));
    junta(avisoMaterialesExpansivo({ expansivo: expansivo(nivel) }));
    junta(avisoEtapasExpansivo({ expansivo: expansivo(nivel) }));
  }
  junta(avisoPlanillaExpansivo({ expansivo: expansivo('posible', null) }));

  // ── camellon ──
  const chata = { pendienteTerreno_pct: 0.5, grupoHidro: 'D' as const, superficie_ha: 5 };
  // Las tres notas de la banda son tres pendientes distintas: abajo de 0,8 %
  // no hay banda, abajo de 1,2 % el techo del estándar recorta el grado
  // construido, y de ahí para arriba entra entera.
  const banda = (p: number) => bandaCamellon({ pendienteTerreno_pct: p });
  junta(...avisosCamellon(chata, banda(0.5)));                  // banda vacía
  junta(...avisosCamellon(
    { ...CAMELLON, pendienteTerreno_pct: 1 }, banda(1),
  ));                                                           // recortada
  junta(...avisosCamellon(
    { ...CAMELLON, pendienteTerreno_pct: 9 }, banda(9),
  ));                                                           // pendiente alta
  junta(...avisosCamellon(
    { ...CAMELLON, lluviaAnual_mm: 500 }, banda(3),
  ));                                                           // poca lluvia
  junta(...avisosCamellon(
    { ...CAMELLON, sueloExpansivo: false }, banda(3),
  ));
  // La nota de la banda entera no sale por ningun aviso, y es correcto: cuando
  // la banda entra completa no hay nada que advertir. La imprime el bloque por
  // su cuenta desde el resumen, asi que se barre pidiendosela a la banda.
  avisos.push(banda(3).nota);
  junta(...trazarCamellon(valle(3), CAMELLON).avisos);          // con sección
  junta(...trazarCamellon(plano(3), CAMELLON).avisos);          // sin cauce
  junta(...trazarCamellon(valle(3), {
    ...CAMELLON, lluvia10a24h_mm: null, textura: null, grupoHidro: null,
  }).avisos);                                                   // sin sección
  junta(...trazarCamellon(valle(0.9), {
    ...CAMELLON, pendienteTerreno_pct: 0.9,
  }).avisos);                                                   // banda recortada
  // Llano exacto: sin máxima pendiente no hay lado hacia el que trazar.
  junta(...trazarCamellon(plano(0), CAMELLON).avisos);          // sin guía
  // Una grilla más suave que el grado pedido —la pendiente del predio la trae
  // la entrada y el relieve local puede ser otro— deja todos los pasos
  // apoyados en el anterior y ninguno con pendiente propia.
  junta(...trazarCamellon(plano(0.3), CAMELLON).avisos);        // tramos suaves
  // Con los tres datos puestos y un pico que no alcanza, lo que falta no es un
  // dato: es el caudal.
  junta(...trazarCamellon(valle(3), {
    ...CAMELLON, lluvia10a24h_mm: 1, superficie_ha: 0.05,
  }).avisos);                                                   // sin pico

  return { avisos, rotulos };
}

const DECLARADAS = new Set<string>([
  ...AVISOS_HIDRO, ...AVISOS_SALUD, ...AVISOS_CAUCE,
  ...AVISOS_PAPEL, ...AVISOS_CAMELLON, ...Object.values(PLANTILLAS_NIVEL_MURO),
]);

describe('el contrato AvisoCalculo habla por plantillas', () => {
  it('NINGUNA PLANTILLA DECLARADA SE QUEDÓ SIN DEVOLVER', () => {
    const { avisos, rotulos } = todas();
    const vistas = new Set<string>([...avisos.map(a => a.clave), ...rotulos]);
    const muertas = [...DECLARADAS].filter(c => !vistas.has(c));
    expect(muertas, `declaradas y nunca devueltas:\n${muertas.join('\n')}`)
      .toEqual([]);
  });

  it('NINGÚN AVISO SALE CON UNA MARCA SIN VALOR', () => {
    const { avisos } = todas();
    const rotas = avisos
      .map(a => textoDeAviso(a))
      .filter(t => /[{}]/.test(t));
    expect(rotas, `marcas sin valor:\n${rotas.join('\n')}`).toEqual([]);
  });

  it('NINGUNA ORACIÓN SALE VACÍA', () => {
    for (const a of todas().avisos) {
      expect(textoDeAviso(a).trim().length, a.clave).toBeGreaterThan(0);
    }
  });

  it('LO QUE ESTOS MOTORES NO ESCRIBEN ESTÁ DECLARADO COMO PRESTADO', () => {
    // La red que atrapa una prosa nueva colada por la puerta de atrás: si
    // mañana un motor mete adentro de un aviso el texto de otro módulo, acá
    // aparece y hay que nombrarlo o declararlo.
    const { avisos } = todas();
    const ajenas = [...new Set(avisos.map(a => a.clave))]
      .filter(c => !DECLARADAS.has(c));
    expect(ajenas.sort()).toEqual(Object.values(PRESTADA).sort());
  });

  it('LAS CIENTO OCHENTA Y UNA ORACIONES SON LAS QUE DICEN SER', () => {
    // El recuento no es decoración: es el que dice cuántas oraciones hay que
    // escribir en portugués, y el que avisa que una plantilla nueva entró sin
    // que nadie la cuente.
    expect(AVISOS_HIDRO).toHaveLength(39);
    expect(AVISOS_SALUD).toHaveLength(84);
    expect(AVISOS_CAUCE).toHaveLength(16);
    expect(AVISOS_PAPEL).toHaveLength(12);
    expect(AVISOS_CAMELLON).toHaveLength(27);
    expect(Object.values(PLANTILLAS_NIVEL_MURO)).toHaveLength(3);
    expect(DECLARADAS.size).toBe(181);
  });
});

describe('las oraciones se cierran enteras', () => {
  it('EL PÁRRAFO DE UN AVISO SE UNE CON UN ESPACIO Y NADA MÁS', () => {
    const a = avisoPlanillaExpansivo({ expansivo: expansivo('medido') })!;
    expect(a.detalle.length).toBeGreaterThan(1);
    // Cada elemento termina en punto: es una oración, no un fragmento.
    for (const x of a.detalle) {
      expect(textoDeAviso(x).trim()).toMatch(/[.»]$/);
    }
  });

  it('LA LISTA DE LO QUE FALTA SE UNE EN EL BORDE, NO EN EL MOTOR', () => {
    const r = trazarCamellon(valle(3), {
      ...CAMELLON, lluvia10a24h_mm: null, textura: null, grupoHidro: null,
    });
    const a = r.avisos.find(x => x.id === 'camellon_salidas_sin_seccion')!;
    const falta = a.detalle[0]!.rotulos?.falta;
    expect(Array.isArray(falta)).toBe(true);
    expect((falta as readonly string[]).length).toBe(3);
    // Y la oración cerrada los trae unidos, con el separador de la casa.
    expect(textoDeAviso(a.detalle[0]!)).toContain(UNION_DE_LISTA);
  });

  it('EL CASTELLANO NO SE MOVIÓ: UNA ORACIÓN, CARÁCTER POR CARÁCTER', () => {
    const c = confianzaRepresa({ ...REPRESA, grupo: 'A' });
    const a = c.avisos.find(x => x.id === 'vaso_permeable')!;
    expect(textoDeAviso(a.titulo))
      .toBe('Suelo grupo A (arenoso): el vaso pierde agua');
    expect(textoDeAviso(a.detalle[0]!)).toBe(
      'Con 3 mm/día el modelo está siendo optimista para un suelo así — es de '
      + 'los que se vacían solos. Contá con impermeabilizar (arcilla '
      + 'compactada, bentonita o membrana) o subí la infiltración a 8–15 mm/día '
      + 'para ver el caso realista.',
    );
  });
});

const pt = textos('pt');
const enPt = (a: Aviso) => traducirAviso(pt, a);

describe('el camellón habla portugués', () => {
  /** Los avisos del camellón, los de la grilla y los de la banda. */
  const delCamellon = (): AvisoCalculo[] => [
    ...avisosCamellon(
      { ...CAMELLON, pendienteTerreno_pct: 9 },
      bandaCamellon({ pendienteTerreno_pct: 9 }),
    ),
    ...avisosCamellon(
      { ...CAMELLON, lluviaAnual_mm: 500, sueloExpansivo: false },
      bandaCamellon({ pendienteTerreno_pct: 1 }),
    ),
    ...trazarCamellon(valle(3), CAMELLON).avisos,
    ...trazarCamellon(plano(0), CAMELLON).avisos,
    ...trazarCamellon(plano(0.3), CAMELLON).avisos,
  ];

  it('LAS VEINTISIETE PLANTILLAS DEL CAMELLÓN TIENEN PORTUGUÉS', () => {
    const sinPt = AVISOS_CAMELLON.filter(c => enPt({ clave: c }) === c);
    expect(sinPt, `sin traducir:\n${sinPt.join('\n')}`).toEqual([]);
  });

  it('UN AVISO SALE EN PORTUGUÉS CON SUS NÚMEROS ADENTRO', () => {
    const a = avisosCamellon(
      { ...CAMELLON, pendienteTerreno_pct: 9 },
      bandaCamellon({ pendienteTerreno_pct: 9 }),
    ).find(x => x.id === 'camellon_pendiente_alta')!;
    expect(enPt(a.titulo)).toBe('Mais de 8 % de declividade');
    expect(traducirParrafo(pt, a.detalle)).toContain('declividade média é de 9 %');
    // La cita de la fuente no se traduce: es textual.
    expect(traducirParrafo(pt, a.detalle)).toContain('«seldom occur on slopes');
  });

  it('NINGUNA ORACIÓN TRADUCIDA DEJA UNA MARCA A LA VISTA', () => {
    for (const a of delCamellon()) {
      expect(enPt(a.titulo), a.id).not.toMatch(/[{}]/);
      expect(traducirParrafo(pt, a.detalle), a.id).not.toMatch(/[{}]/);
    }
  });

  it('LA LISTA DE LO QUE FALTA SE UNE TRADUCIDA, RÓTULO POR RÓTULO', () => {
    const r = trazarCamellon(valle(3), {
      ...CAMELLON, lluvia10a24h_mm: null, textura: null, grupoHidro: null,
    });
    const a = r.avisos.find(x => x.id === 'camellon_salidas_sin_seccion')!;
    const frase = traducirParrafo(pt, a.detalle);
    expect(frase).toContain('a lâmina da chuva');
    expect(frase).toContain('o grupo hidrológico do solo');
    expect(frase).toContain('a classe textural do solo do canal');
    expect(frase).toContain(UNION_DE_LISTA);
  });

  it('LA NOTA DE LA BANDA TAMBIÉN, Y LA GUARDADA DEGRADA', () => {
    const b = bandaCamellon({ pendienteTerreno_pct: 3 });
    expect(enPt(b.nota)).toContain('O sulco se traça a 0,6 %');
    // Un proyecto viejo trae la oración castellana ya cerrada. Sale como
    // vino: mostrar lo que hay, no inventar una traducción de una cadena que
    // no es clave de nada.
    expect(enPt({ clave: 'Una nota guardada en castellano.' }))
      .toBe('Una nota guardada en castellano.');
  });
});

/**
 * Las oraciones del contrato que en portugués se escriben igual.
 *
 * Una sola, y no es un olvido: en «DEM de {res} m para {objeto} de {area} ha»
 * las cuatro palabras —de, m, para, ha— se escriben igual en los dos
 * idiomas, y lo único que tiene palabras —qué se está midiendo— viaja ya
 * traducido adentro de la marca. Está en el catálogo igual, porque el día que
 * haya inglés el marco cambia entero.
 */
const IGUAL_EN_LOS_DOS = new Set([
  'DEM de {res} m para {objeto} de {area} ha',
]);

describe('los cuatro motores del bloque de confianza hablan portugués', () => {
  it('LAS CIENTO OCHENTA Y UNA ORACIONES DEL CONTRATO TIENEN PORTUGUÉS', () => {
    const sinPt = [...DECLARADAS]
      .filter(c => enPt({ clave: c }) === c && !IGUAL_EN_LOS_DOS.has(c));
    expect(sinPt, `sin traducir:\n${sinPt.join('\n')}`).toEqual([]);
  });

  it('LOS CINCO MOTORES JUNTOS NO DEJAN NINGUNA MARCA A LA VISTA', () => {
    // El mismo barrido que el del castellano, leído en portugués: una
    // traducción que se come una marca —o que la escribe `{assim}`— imprime
    // la llave en la pantalla, y el guardia de textos no puede verlo.
    const { avisos } = todas();
    const rotas = avisos
      .map(a => traducirAviso(pt, a))
      .filter(t => /[{}]/.test(t));
    expect(rotas, `marcas sin valor:\n${rotas.join('\n')}`).toEqual([]);
  });

  it('UN AVISO DE CADA MOTOR SALE EN PORTUGUÉS CON SUS NÚMEROS ADENTRO', () => {
    // hidrología del predio: un DEM de 30 m sobre 10 ha.
    const xs: AvisoCalculo[] = [];
    avisosDeContexto({ fuenteDem: 'glo30', area_ha: 10, objeto: 'cuenca' }, xs);
    const dem = xs.find(a => a.id === 'dem_grueso')!;
    expect(enPt(dem.titulo)).toContain('DEM de 30 m para uma bacia');
    // Con coma: el motor manda el número y la marca lo escribe en el idioma.
    expect(traducirParrafo(pt, dem.detalle))
      .toContain('células de lado: cada célula do modelo cobre 0,09 ha');

    // salud del cálculo: el vaso arenoso, la misma oración que el test del
    // castellano fija carácter por carácter.
    const vaso = confianzaRepresa({ ...REPRESA, grupo: 'A' })
      .avisos.find(a => a.id === 'vaso_permeable')!;
    expect(enPt(vaso.titulo)).toBe('Solo grupo A (arenoso): o reservatório perde água');
    expect(traducirParrafo(pt, vaso.detalle)).toContain('Com 3 mm/dia');

    // cauce empastado: la tormenta de diseño.
    const seccion = dimensionarCauce(CAUCE)!;
    const tormenta = seccion.avisos.find(a => a.id === 'cauce_tormenta_de_diseno')!;
    expect(enPt(tormenta.titulo))
      .toBe('Dimensionado para a chuva de 10 anos e 24 h');

    // el suelo en el papel: la planilla de replanteo.
    const planilla = avisoPlanillaExpansivo({ expansivo: expansivo('medido') })!;
    expect(enPt(planilla.titulo))
      .toBe('Solo expansivo: a cota de um marco não é um número fixo');
    expect(traducirParrafo(pt, planilla.detalle))
      .toContain('fendas a cada 20 a 30 cm');
  });

  it('LO QUE SE MIDE CON EL DEM VIAJA TRADUCIDO ADENTRO DE LA MARCA', () => {
    // Las tres son de dos o tres palabras en minúscula, que `esProsa` no
    // puede ver: si no estuvieran nombradas acá, el renglón portugués
    // imprimiría «para un predio» y los tests quedarían en verde.
    for (const [objeto, enPortugues] of [
      ['predio', 'uma propriedade'], ['cuenca', 'uma bacia'],
      ['espejo', 'um espelho de água'],
    ] as const) {
      const xs: AvisoCalculo[] = [];
      avisosDeContexto({ fuenteDem: 'glo30', area_ha: 10, objeto }, xs);
      expect(enPt(xs.find(a => a.id === 'dem_grueso')!.titulo), objeto)
        .toContain(enPortugues);
    }
  });

  it('LA CITA QUE EL CASTELLANO YA TRAE VERTIDA VIAJA TRADUCIDA', () => {
    // Regla de la casa: una cita textual en inglés se queda en inglés en
    // todos los idiomas. Esta no lo es: Escobedo 1988 publicó «not very
    // significant» y el castellano ya la trae vertida, así que dejarla en
    // castellano adentro del portugués sería citar una traducción ajena
    // como si fuera el original.
    const a = avisoMaterialesExpansivo({ expansivo: expansivo('medido') })!;
    expect(traducirParrafo(pt, a.detalle))
      .toContain('«não muito significativos»');
  });
});

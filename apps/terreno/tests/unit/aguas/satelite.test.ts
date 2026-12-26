import { describe, expect, it } from 'vitest';
import {
  aniosDeLaSerie, cuerpoDelPedido, esAgua, evalscriptAgua, evaluarEspejo,
  interpretarRespuesta, ndwi, rangoDeAnios,
  AREA_MINIMA_HA, BANDAS_SATELITE, CAMBIO_MINIMO_FRACCION, CLASES_SCL_EXCLUIDAS,
  COBERTURA_MINIMA_PCT, DIAS_INTERVALO, PLANTILLAS_IR_A_VER, PLANTILLAS_SATELITE,
  RESOLUCION_M, UMBRAL_NDWI_AGUA,
  type MedicionAgua,
} from '@/lib/satelite';

/**
 * Una respuesta de la Statistical API con una fecha.
 *
 * `agua` lleva la fracción de agua sobre lo despejado y `predio` la fracción
 * despejada del predio: son las dos salidas con máscaras distintas que el
 * evalscript declara.
 */
function intervalo(
  desde: string,
  fraccionAgua: number,
  fraccionDespejada: number,
  { muestras = 1000, fuera = 200 }: { muestras?: number; fuera?: number } = {},
) {
  return {
    interval: { from: desde, to: desde },
    outputs: {
      agua: { bands: { B0: { stats: { mean: fraccionAgua, sampleCount: muestras, noDataCount: fuera } } } },
      predio: { bands: { B0: { stats: { mean: fraccionDespejada, sampleCount: muestras, noDataCount: fuera } } } },
    },
  };
}

function respuesta(...intervalos: ReturnType<typeof intervalo>[]) {
  return { data: intervalos, status: 'OK' };
}

/** Una medición ya interpretada, para probar los avisos sin pasar por el parseo. */
function medicion(desde: string, espejo_ha: number | null, motivo: MedicionAgua['motivo'] = null): MedicionAgua {
  return {
    desde,
    cobertura_clara_pct: motivo === 'nube' ? 40 : 95,
    fraccion_agua: espejo_ha === null ? 0 : espejo_ha / 100,
    espejo_ha,
    motivo,
  };
}

describe('NDWI, el índice de McFeeters (1996)', () => {
  // Reflectancias de superficie típicas de cada cobertura. Las firmas y el
  // umbral 0 son los del trabajo original.
  it('da positivo sobre agua clara', () => {
    const v = ndwi(0.05, 0.01);
    expect(v).toBeCloseTo(0.667, 2);
    expect(esAgua(v)).toBe(true);
  });

  it('da muy negativo sobre vegetación sana', () => {
    const v = ndwi(0.05, 0.35);
    expect(v).toBeCloseTo(-0.75, 2);
    expect(esAgua(v)).toBe(false);
  });

  it('da negativo sobre suelo desnudo', () => {
    const v = ndwi(0.20, 0.30);
    expect(v).toBeCloseTo(-0.2, 2);
    expect(esAgua(v)).toBe(false);
  });

  it('devuelve null cuando no hay señal, en vez de cero', () => {
    expect(ndwi(0, 0)).toBeNull();
    expect(esAgua(null)).toBe(false);
  });

  it('respeta el umbral publicado, que es estricto', () => {
    expect(UMBRAL_NDWI_AGUA).toBe(0);
    expect(esAgua(0)).toBe(false);
    expect(esAgua(0.001)).toBe(true);
    expect(esAgua(-0.001)).toBe(false);
  });
});

describe('el evalscript', () => {
  const ev = evalscriptAgua();

  it('pide las bandas declaradas y nada más', () => {
    for (const banda of BANDAS_SATELITE) {
      expect(ev).toContain(`"${banda}"`);
    }
    // El SWIR no se usa: a 20 m una represa chica se pierde.
    expect(ev).not.toContain('B11');
  });

  it('lleva el umbral del motor, no uno escrito a mano', () => {
    expect(ev).toContain(`ndwi > ${UMBRAL_NDWI_AGUA}`);
  });

  it('excluye las clases de nube y nieve de la SCL', () => {
    expect(ev).toContain(`[${CLASES_SCL_EXCLUIDAS.join(', ')}]`);
    // La nieve da falso positivo de agua: tiene que estar en la lista.
    expect(CLASES_SCL_EXCLUIDAS).toContain(11);
  });

  it('da una máscara distinta a cada salida', () => {
    expect(ev).toContain('bands: ["agua", "predio"]');
    expect(ev).toContain('dataMask: [s.dataMask * tapado, s.dataMask]');
  });
});

describe('el cuerpo del pedido', () => {
  const contorno = [
    { lat: -31.42, lng: -64.18 },
    { lat: -31.42, lng: -64.17 },
    { lat: -31.43, lng: -64.17 },
    { lat: -31.43, lng: -64.18 },
  ];
  const cuerpo = cuerpoDelPedido(contorno, '2026-01-01T00:00:00Z', '2026-12-01T00:00:00Z');

  it('cierra el anillo, que el GeoJSON exige', () => {
    const input = cuerpo['input'] as Record<string, Record<string, Record<string, unknown>>>;
    const coords = (input['bounds']!['geometry'] as unknown as { coordinates: number[][][] }).coordinates[0]!;
    expect(coords).toHaveLength(contorno.length + 1);
    expect(coords[0]).toEqual(coords[coords.length - 1]);
    // GeoJSON es [lng, lat], no [lat, lng].
    expect(coords[0]).toEqual([-64.18, -31.42]);
  });

  it('pide la resolución en grados equivalentes a 10 m', () => {
    const agg = cuerpo['aggregation'] as Record<string, unknown>;
    const resy = agg['resy'] as number;
    const resx = agg['resx'] as number;
    expect(resy * 110_540).toBeCloseTo(RESOLUCION_M, 3);
    // A 31° de latitud el grado de longitud es más corto, así que el paso en
    // grados tiene que ser mayor que el de latitud para medir los mismos metros.
    expect(resx).toBeGreaterThan(resy);
  });

  it('agrupa por la revisita del satélite', () => {
    const agg = cuerpo['aggregation'] as Record<string, Record<string, unknown>>;
    expect(agg['aggregationInterval']!['of']).toBe(`P${DIAS_INTERVALO}D`);
  });

  it('declara el CRS en grados y el producto L2A', () => {
    const input = cuerpo['input'] as Record<string, unknown>;
    const bounds = input['bounds'] as Record<string, Record<string, unknown>>;
    expect(bounds['properties']!['crs']).toContain('CRS84');
    const data = input['data'] as Array<Record<string, unknown>>;
    expect(data[0]!['type']).toBe('sentinel-2-l2a');
  });

  it('no se cae con un contorno vacío', () => {
    expect(() => cuerpoDelPedido([], '2026-01-01T00:00:00Z', '2026-02-01T00:00:00Z')).not.toThrow();
  });
});

describe('interpretar la respuesta', () => {
  it('devuelve vacío cuando no hay datos', () => {
    expect(interpretarRespuesta(null, 100)).toEqual([]);
    expect(interpretarRespuesta({}, 100)).toEqual([]);
    expect(interpretarRespuesta({ data: 'no es un arreglo' }, 100)).toEqual([]);
  });

  it('la superficie sale de la fracción por el área del predio', () => {
    const r = interpretarRespuesta(respuesta(intervalo('2026-03-01T00:00:00Z', 0.2, 1)), 100);
    expect(r).toHaveLength(1);
    expect(r[0]!.espejo_ha).toBeCloseTo(20, 2);
    expect(r[0]!.cobertura_clara_pct).toBe(100);
    expect(r[0]!.motivo).toBeNull();
  });

  it('una nube parcial achica el área observada, no la inventa', () => {
    // 80 % del predio despejado y la mitad de eso con agua: 40 ha de 100.
    const r = interpretarRespuesta(respuesta(intervalo('2026-03-01T00:00:00Z', 0.5, 0.8)), 100);
    expect(r[0]!.espejo_ha).toBeCloseTo(40, 2);
    expect(r[0]!.cobertura_clara_pct).toBe(80);
  });

  it('con el predio mayormente tapado no hay medición', () => {
    const r = interpretarRespuesta(respuesta(intervalo('2026-03-01T00:00:00Z', 0.9, 0.4)), 100);
    expect(r[0]!.espejo_ha).toBeNull();
    expect(r[0]!.motivo).toBe('nube');
    expect(r[0]!.cobertura_clara_pct).toBeLessThan(COBERTURA_MINIMA_PCT);
  });

  it('una fecha tapada del todo queda en la serie, y no se saltea', () => {
    // Sin un solo píxel despejado la media es 0/0, y el servicio la manda como
    // el texto "NaN". Saltearla escondía justo las fechas más nubladas.
    const tapada = intervalo('2026-02-01T00:00:00Z', 0, 0);
    tapada.outputs.agua.bands.B0.stats.mean = 'NaN' as unknown as number;
    const [m] = interpretarRespuesta(respuesta(tapada), 100);
    expect(m).toEqual({
      desde: '2026-02-01T00:00:00Z', cobertura_clara_pct: 0,
      fraccion_agua: null, espejo_ha: null, motivo: 'nube',
    });
    expect(evaluarEspejo([m!])[0]!.aviso.clave).toBe(PLANTILLAS_SATELITE.solo_nube);
  });

  it('un espejo más chico que el error de borde se declara, no se mide', () => {
    // Un predio de 1 ha con el 5 % de agua son 0,05 ha: menos del mínimo.
    const r = interpretarRespuesta(respuesta(intervalo('2026-03-01T00:00:00Z', 0.05, 1)), 1);
    expect(r[0]!.espejo_ha).toBeNull();
    expect(r[0]!.motivo).toBe('espejo_chico');
    expect(0.05).toBeLessThan(AREA_MINIMA_HA);
  });

  it('cero agua es una medición y no un espejo chico', () => {
    const r = interpretarRespuesta(respuesta(intervalo('2026-03-01T00:00:00Z', 0, 1)), 100);
    expect(r[0]!.espejo_ha).toBe(0);
    expect(r[0]!.motivo).toBeNull();
  });

  it('se saltea un intervalo con error y uno sin píxeles del predio', () => {
    const crudo = {
      data: [
        { interval: { from: '2026-03-01T00:00:00Z' }, error: { type: 'BAD_REQUEST' } },
        intervalo('2026-03-06T00:00:00Z', 0.1, 1, { muestras: 100, fuera: 100 }),
        intervalo('2026-03-11T00:00:00Z', 0.1, 1),
      ],
    };
    const r = interpretarRespuesta(crudo, 100);
    expect(r.map((m) => m.desde)).toEqual(['2026-03-11T00:00:00Z']);
  });

  it('ordena la serie cronológicamente aunque venga desordenada', () => {
    const r = interpretarRespuesta(
      respuesta(
        intervalo('2026-05-01T00:00:00Z', 0.1, 1),
        intervalo('2026-03-01T00:00:00Z', 0.1, 1),
        intervalo('2026-04-01T00:00:00Z', 0.1, 1),
      ),
      100,
    );
    expect(r.map((m) => m.desde.slice(0, 7))).toEqual(['2026-03', '2026-04', '2026-05']);
  });
});

describe('lo que la serie tiene para decir', () => {
  it('sin fechas lo dice, en vez de callar', () => {
    const a = evaluarEspejo([]);
    expect(a).toHaveLength(1);
    expect(a[0]!.aviso.clave).toBe(PLANTILLAS_SATELITE.sin_fechas);
  });

  it('todo nublado no es ausencia de agua', () => {
    const a = evaluarEspejo([medicion('2026-03-01', null, 'nube'), medicion('2026-03-06', null, 'nube')]);
    expect(a[0]!.aviso.clave).toBe(PLANTILLAS_SATELITE.solo_nube);
    expect(a[0]!.aviso.datos?.['fechas']).toBe(2);
  });

  it('un espejo siempre chico se nombra como tal', () => {
    const a = evaluarEspejo([medicion('2026-03-01', null, 'espejo_chico')]);
    expect(a[0]!.aviso.clave).toBe(PLANTILLAS_SATELITE.espejo_chico);
    expect(a[0]!.aviso.datos?.['minimo']).toBe(AREA_MINIMA_HA);
  });

  it('sin agua en ninguna fecha despejada lo afirma', () => {
    const a = evaluarEspejo([medicion('2026-03-01', 0), medicion('2026-03-06', 0)]);
    expect(a).toHaveLength(1);
    expect(a[0]!.aviso.clave).toBe(PLANTILLAS_SATELITE.nada);
    expect(a[0]!.aviso.datos?.['fechas']).toBe(2);
  });

  it('con una sola medición dice la última y nada más', () => {
    const a = evaluarEspejo([medicion('2026-03-01', 2.5)]);
    expect(a).toHaveLength(1);
    expect(a[0]!.aviso.clave).toBe(PLANTILLAS_SATELITE.ultima);
    expect(a[0]!.aviso.datos?.['ha']).toBe(2.5);
    expect(a[0]!.mirar).toBeNull();
  });

  it('cuando sube manda a ver el vertedero', () => {
    const a = evaluarEspejo([medicion('2026-03-01', 1), medicion('2026-06-01', 2)]);
    expect(a.map((x) => x.aviso.clave)).toEqual([
      PLANTILLAS_SATELITE.ultima, PLANTILLAS_SATELITE.subio,
    ]);
    expect(a[1]!.aviso.datos).toMatchObject({ antes: 1, ahora: 2 });
    expect(a[1]!.mirar?.clave).toBe(PLANTILLAS_IR_A_VER.subio);
  });

  it('cuando baja manda a ver el muro', () => {
    const a = evaluarEspejo([medicion('2026-03-01', 2), medicion('2026-06-01', 1)]);
    expect(a[1]!.aviso.clave).toBe(PLANTILLAS_SATELITE.bajo);
    expect(a[1]!.mirar?.clave).toBe(PLANTILLAS_IR_A_VER.bajo);
  });

  it('un cambio dentro del error de borde se lee como estable', () => {
    // 5 % de diferencia: menos de lo que esta medición distingue.
    const a = evaluarEspejo([medicion('2026-03-01', 2), medicion('2026-06-01', 1.9)]);
    expect(0.05).toBeLessThan(CAMBIO_MINIMO_FRACCION);
    expect(a[1]!.aviso.clave).toBe(PLANTILLAS_SATELITE.estable);
    expect(a[1]!.mirar).toBeNull();
  });

  it('las fechas nubladas no entran en la comparación', () => {
    const a = evaluarEspejo([
      medicion('2026-03-01', 1),
      medicion('2026-04-01', null, 'nube'),
      medicion('2026-06-01', 3),
    ]);
    expect(a[1]!.aviso.datos).toMatchObject({
      antes: 1, ahora: 3, fecha_antes: '2026-03-01', fecha_ahora: '2026-06-01',
    });
  });
});

describe('el contrato de las plantillas', () => {
  /** Todas las plantillas que alguna rama puede devolver. */
  function alcanzables(): Set<string> {
    const casos: MedicionAgua[][] = [
      [],
      [medicion('2026-03-01', null, 'nube')],
      [medicion('2026-03-01', null, 'espejo_chico')],
      [medicion('2026-03-01', 0)],
      [medicion('2026-03-01', 2.5)],
      [medicion('2026-03-01', 1), medicion('2026-06-01', 2)],
      [medicion('2026-03-01', 2), medicion('2026-06-01', 1)],
      [medicion('2026-03-01', 2), medicion('2026-06-01', 1.95)],
    ];
    const vistas = new Set<string>();
    for (const caso of casos) {
      for (const a of evaluarEspejo(caso)) {
        vistas.add(a.aviso.clave);
        if (a.mirar) vistas.add(a.mirar.clave);
      }
    }
    return vistas;
  }

  it('no declara ninguna plantilla que no pueda salir', () => {
    const vistas = alcanzables();
    const declaradas = [
      ...Object.values(PLANTILLAS_SATELITE), ...Object.values(PLANTILLAS_IR_A_VER),
    ];
    expect([...declaradas].filter((p) => !vistas.has(p))).toEqual([]);
  });

  it('no devuelve ninguna plantilla sin declarar', () => {
    const declaradas = new Set<string>([
      ...Object.values(PLANTILLAS_SATELITE), ...Object.values(PLANTILLAS_IR_A_VER),
    ]);
    expect([...alcanzables()].filter((p) => !declaradas.has(p))).toEqual([]);
  });

  it('cada marca de cada aviso devuelto tiene valor', () => {
    const casos: MedicionAgua[][] = [
      [], [medicion('2026-03-01', null, 'nube')], [medicion('2026-03-01', null, 'espejo_chico')],
      [medicion('2026-03-01', 0)], [medicion('2026-03-01', 2.5)],
      [medicion('2026-03-01', 1), medicion('2026-06-01', 2)],
      [medicion('2026-03-01', 2), medicion('2026-06-01', 1)],
      [medicion('2026-03-01', 2), medicion('2026-06-01', 1.95)],
    ];
    for (const caso of casos) {
      for (const { aviso, mirar } of evaluarEspejo(caso)) {
        for (const uno of [aviso, mirar]) {
          if (!uno) continue;
          for (const marca of uno.clave.matchAll(/\{(\w+)\}/g)) {
            const nombre = marca[1]!;
            const valor = uno.datos?.[nombre] ?? uno.rotulos?.[nombre];
            expect(valor, `falta {${nombre}} en: ${uno.clave}`).toBeDefined();
          }
        }
      }
    }
  });
});

describe('los años de la serie, que la licencia pide nombrar', () => {
  it('junta los años distintos en orden', () => {
    expect(aniosDeLaSerie([
      medicion('2025-11-01T00:00:00Z', 1),
      medicion('2026-03-01T00:00:00Z', 1),
      medicion('2026-06-01T00:00:00Z', 1),
    ])).toEqual([2025, 2026]);
  });

  it('ignora una fecha que no es una fecha', () => {
    expect(aniosDeLaSerie([medicion('', 1), medicion('0001-01-01', 1)])).toEqual([]);
  });
});

describe('los años escritos', () => {
  it('una serie seguida se escribe de punta a punta, y el hueco se conserva', () => {
    expect(rangoDeAnios([2017, 2018, 2019, 2020])).toBe('2017–2020');
    expect(rangoDeAnios([2021, 2017, 2019, 2018])).toBe('2017–2019, 2021');
    expect(rangoDeAnios([2026])).toBe('2026');
    expect(rangoDeAnios([])).toBe('');
  });
});

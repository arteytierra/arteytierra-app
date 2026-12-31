import { describe, expect, it } from 'vitest';
import { marcasDe } from '@arteytierra/i18n/catalogo';

import { textoDeAviso, type Aviso } from '@/lib/aviso';
import { ETIQUETA_RELIEVE } from '@/lib/grillaElevacion';
import {
  AVISOS_DECLARADOS, PLANTILLAS_MODELO, MAGNITUD, ROTULO_ENTRADA, MEDICION,
  EXACTITUD_DEM, FUENTE_GUM, K_95, K_99, declarar,
  declararDesnivel, declararVolumenDeVaso, declararSuperficie,
  incertidumbreDeCota, leerDeclaracion,
  type ModeloDeclarado,
} from '@/lib/modeloDeclarado';
import { MAGNITUD_EN_ORACION } from '@/components/ModeloDeclaradoAnexo';
import { textos, traducirAviso } from '@/lib/textos/servidor';
import type { Mojon } from '@/lib/types';

/**
 * Que el anexo del modelo declarado se lea entero en un idioma.
 *
 * Es la red que el guardia de `tests/unit/estetica/textos.test.ts` no puede
 * tender. El guardia lee literales de archivos declarados; este motor arma
 * oraciones con números adentro y las cierra la pantalla, así que acá van los
 * tres agujeros de siempre —una marca sin valor, un aviso que ninguna rama
 * alcanza, el castellano que se mueve sin que nadie lo note— más dos que son
 * propios de esta rebanada:
 *
 * 1. **El vocabulario del GUM.** «Incertidumbre típica» no es «incerteza
 *    típica» y el factor de cobertura no es «fator de cobertura»: el VIM del
 *    INMETRO los fija como `incerteza-padrão` y `fator de abrangência`, y son
 *    los términos con los que un laboratorio de calibración lee el anexo.
 *    Cada uno está clavado abajo, porque una traducción plausible se lee bien
 *    y dice otra cosa.
 *
 * 2. **El nombre del modelo de elevación.** Nueve de los diez son nombres de
 *    producto y no se traducen; el décimo, «DEM propio», es prosa. La
 *    diferencia no la puede ver el guardia, que sólo compara la clave con su
 *    valor, así que la lista entera se mira acá: si mañana alguien agrega una
 *    etiqueta en prosa, tiene que estar traducida.
 */

const pt = textos('pt');
const es = textos('es');
const enPt = (a: Aviso) => traducirAviso(pt, a);

/** Un cuadrado de 1 ha, el mismo caso del test del motor. */
const CUADRADO: Mojon[] = [
  { lat: 0, lng: 0 }, { lat: 0, lng: 0.000898 },
  { lat: 0.000898, lng: 0.000898 }, { lat: 0.000898, lng: 0 },
].map((p, i) => ({ id: `m${i}`, ...p })) as Mojon[];

/**
 * Las tres magnitudes declaradas, por los caminos que hacen hablar a todas las
 * ramas: el desnivel corto —que avisa que los dos puntos caen en una celda—,
 * el desnivel largo, el vaso con celdas de 30 m —que avisa que todo lo de
 * adentro es interpolación— y el vaso con celdas chicas.
 */
function declaradas(): ModeloDeclarado[] {
  const d: Array<ModeloDeclarado | null> = [
    declararDesnivel({ cota_alta_m: 220, cota_baja_m: 200, distancia_m: 800, fuente: 'glo30' }),
    declararDesnivel({ cota_alta_m: 220, cota_baja_m: 219, distancia_m: 12, fuente: 'glo30' }),
    declararVolumenDeVaso({
      cota_agua_m: 102, cotas_fondo_m: [100, 100.5, 101], area_celda_m2: 900,
      fuente: 'glo30',
    }),
    declararVolumenDeVaso({
      cota_agua_m: 102, cotas_fondo_m: Array.from({ length: 400 }, () => 100),
      area_celda_m2: 4, fuente: 'glo30',
    }),
    declararSuperficie({ mojones: CUADRADO, sigma_vertice_m: 2 }),
    declararSuperficie({ mojones: CUADRADO, sigma_vertice_m: 60 }),
    // Un desnivel de cero: los dos puntos a la misma cota. La incertidumbre
    // relativa no existe —no se divide por cero— y la declaración sale por su
    // otra plantilla. Son dos plantillas y no una con un pedazo opcional,
    // porque a una oración a la que le falta un tramo en el medio le cambia
    // la concordancia en el otro idioma.
    declararDesnivel({ cota_alta_m: 200, cota_baja_m: 200, distancia_m: 800, fuente: 'glo30' }),
    // Diez cotas del mismo modelo, que es el caso de los diez resistores
    // calibrados contra el mismo patrón de GUM 5.2.2. El aviso de la
    // correlación no lo alcanza ninguna de las tres magnitudes de arriba
    // —ninguna agrupa entradas— pero sí cualquier magnitud nueva que se
    // declare por la puerta genérica, y el anexo la dibujaría igual.
    declarar({
      magnitud: 'Movimiento de suelo', unidad: 'm³',
      modelo: { clave: PLANTILLAS_MODELO.modelo_del_vaso, datos: { celdas: 10, area: '100' } },
      fuente: FUENTE_GUM,
      f: v => Object.values(v).reduce((a, b) => a + b, 0) * 100,
      entradas: Array.from({ length: 10 }, (_, i) => ({
        id: `h${i}`, rotulo: ROTULO_ENTRADA.cota_fondo, valor: 0.5, unidad: 'm',
        u: 0.2, tipo: 'B' as const, grupo: 'dem',
        origen: { clave: PLANTILLAS_MODELO.origen_misma_zona },
      })),
    }),
  ];
  const vivas = d.filter((x): x is ModeloDeclarado => x != null);
  expect(vivas).toHaveLength(d.length);
  return vivas;
}

/** Todo aviso que esas corridas devuelven, de donde sea que salga. */
function avisosAlcanzados(): Aviso[] {
  const out: Aviso[] = [];
  for (const d of declaradas()) {
    out.push(d.modelo, leerDeclaracion(d), ...d.advertencias);
    for (const e of d.entradas) out.push(e.origen);
  }
  // Las cinco ramas de la exactitud del relieve, que no cuelgan de una
  // magnitud: la que no publica base, la que no publica nada, la del mosaico, la
  // que publica sólo la absoluta y la del archivo propio.
  for (const f of ['srtm30', 'usgs3dep', 'terrarium', 'ideuy', 'usuario'] as const) {
    const m = incertidumbreDeCota(f).motivo;
    if (m) out.push(m);
  }
  return out;
}

describe('el anexo del modelo declarado en portugués', () => {
  it('TODA MARCA DE UN AVISO ALCANZADO TIENE VALOR', () => {
    // El modo de falla que ninguna otra red ve: si la plantilla dice
    // «{celdas} celdas» y el motor no manda `celdas`, la pantalla imprime
    // `{celdas}` tal cual, en los dos idiomas, y nada se pone rojo.
    for (const a of avisosAlcanzados()) {
      for (const m of marcasDe(a.clave)) {
        const v = { ...(a.datos ?? {}), ...(a.rotulos ?? {}) }[m];
        expect(v, `${m} en «${a.clave.slice(0, 48)}…»`).not.toBeUndefined();
      }
      expect(textoDeAviso(a)).not.toMatch(/\{[a-zA-Z]/);
      expect(enPt(a)).not.toMatch(/\{[a-zA-Z]/);
    }
  });

  it('LOS AVISOS DECLARADOS Y LOS ALCANZABLES SON EL MISMO CONJUNTO', () => {
    // Una plantilla que ninguna rama alcanza es una oración que nadie ve y que
    // nadie va a corregir; una que se alcanza sin estar declarada es una que
    // el guardia no vigila. Las dos cosas se miran juntas.
    const alcanzadas = new Set(avisosAlcanzados().map(a => a.clave));
    const declaradas = new Set<string>(AVISOS_DECLARADOS);
    expect([...declaradas].filter(c => !alcanzadas.has(c))).toEqual([]);
    expect([...alcanzadas].filter(c => !declaradas.has(c))).toEqual([]);
  });

  it('TODA PLANTILLA DEL MOTOR ESTÁ EN EL CATÁLOGO', () => {
    const faltan = AVISOS_DECLARADOS.filter(c => pt(c) === c && marcasDe(c).length === 0);
    expect(faltan).toEqual([]);
    // Y ninguna sale igual que su clave: son oraciones largas, no rótulos.
    for (const c of AVISOS_DECLARADOS) {
      expect(pt(c), c.slice(0, 40)).not.toBe(c);
    }
  });

  it('EL CASTELLANO NO SE MOVIÓ AL VOLVERSE PLANTILLA', () => {
    // Las oraciones del motor tal como salían antes de la 2d-37, palabra por
    // palabra. Si alguna cambia, es una decisión y no un efecto de traducir.
    const d = declararDesnivel({
      cota_alta_m: 220, cota_baja_m: 200, distancia_m: 800, fuente: 'glo30',
    })!;
    expect(textoDeAviso(d.modelo)).toBe(
      '(z_alta + b) − (z_baja + b), las dos cotas del mismo modelo de elevación'
      + ' y su sesgo común b',
    );
    expect(textoDeAviso(d.entradas[1]!.origen)).toBe('ídem, del mismo modelo y la misma zona');
    expect(textoDeAviso(d.advertencias[0]!)).toContain('se cancela entero en una resta');

    const s = declararSuperficie({ mojones: CUADRADO, sigma_vertice_m: 2 })!;
    expect(textoDeAviso(s.advertencias[0]!)).toBe(
      'Cada mojón pesa según la distancia entre sus DOS vecinos, que es lo que'
      + ' dice la derivada: un mojón en un tramo recto casi no mueve la'
      + ' superficie y uno en una punta la mueve mucho.',
    );
  });

  it('LA DECLARACIÓN DICE LA MAGNITUD, LA UNIDAD Y EL FACTOR', () => {
    const s = declararSuperficie({ mojones: CUADRADO, sigma_vertice_m: 2 })!;
    const l = leerDeclaracion(s);
    // La unidad va en `datos` y no en `rotulos`: «m²» es un símbolo del SI y
    // no una palabra, así que no pasa por el traductor ni puede ser una
    // entrada de catálogo.
    expect(l.datos!.unidad).toBe('m²');
    expect(l.rotulos!.magnitud).toBe(MAGNITUD.superficie);
    expect(enPt(l)).toContain('Superfície da propriedade');
    expect(enPt(l)).toContain('m²');
    expect(enPt(l)).toContain('confiança');
    expect([K_95, K_99]).toContain(s.k);
  });

  it('LA FORMA EN MINÚSCULA DE CADA MAGNITUD ESTÁ ESCRITA Y TRADUCIDA', () => {
    // Bajarle la mayúscula a un rótulo traducido es una decisión de idioma:
    // un `.toLowerCase()` fabrica una clave que no existe en ningún archivo y
    // que nadie puede traducir. Es la misma falla de la clase de aridez.
    for (const nombre of Object.values(MAGNITUD)) {
      const corta = MAGNITUD_EN_ORACION[nombre];
      expect(corta, nombre).toBeDefined();
      // La forma en oración dice lo mismo: es el nombre, en minúscula.
      expect(corta).toBe(nombre.charAt(0).toLowerCase() + nombre.slice(1));
      expect(pt(corta!), corta).not.toBe(corta);
      expect(pt(nombre), nombre).not.toBe(nombre);
      // Y en portugués también arranca en minúscula, que es el punto.
      expect(pt(corta!).charAt(0)).toBe(pt(corta!).charAt(0).toLowerCase());
    }
  });

  it('CADA RÓTULO Y CADA MEDICIÓN TIENEN PORTUGUÉS', () => {
    for (const r of Object.values(ROTULO_ENTRADA)) {
      expect(pt(r), r).not.toBe(r);
    }
    for (const m of Object.values(MEDICION)) {
      for (const t of [m.que, m.como, m.esfuerzo]) {
        if (t) expect(pt(t), t).not.toBe(t);
      }
    }
  });

  it('EL VOCABULARIO DEL GUM ES EL DEL INMETRO, NO EL DEL DICCIONARIO', () => {
    // «incertidumbre típica» → `incerteza-padrão`, y «factor de cobertura» →
    // `fator de abrangência`. Las dos están en el VIM del INMETRO y son las
    // que usa un laboratorio de calibración; «incerteza típica» y «fator de
    // cobertura» se entienden y no son los términos.
    const porqueElMas = pt(
      'Porque hay un estándar internacional que dice cómo se declara un'
      + ' resultado medido, y es el mismo que usa un laboratorio de'
      + ' calibración. De ahí sale todo: una cota publicada como «±a» se'
      + ' convierte en incertidumbre típica dividiendo por √3; un intervalo'
      + ' publicado al 90 % se divide por 1,64; las incertidumbres de las'
      + ' entradas se combinan por la ley de propagación, que compone las'
      + ' derivadas del modelo y no los números sueltos; el resultado se'
      + ' expande por k para dar un intervalo de confianza; y la incertidumbre'
      + ' se imprime con dos cifras significativas y el valor se redondea al'
      + ' mismo lugar.',
    );
    expect(porqueElMas).toContain('incerteza-padrão');
    expect(porqueElMas).toContain('algarismos significativos');
    expect(porqueElMas).not.toContain('incerteza típica');
    expect(pt('Factor de cobertura:')).toBe('Fator de abrangência:');
    expect(pt('Corrimiento de cada mojón:')).toContain('marco');
    expect(pt(ROTULO_ENTRADA.sesgo)).toContain('Viés');
    expect(pt(MEDICION.mojones_con_gps!.como)).toContain('levantamento topográfico');
  });

  it('EL NOMBRE DEL MODELO DE ELEVACIÓN NO SE TRADUCE, SALVO EL QUE ES PROSA', () => {
    // «Copernicus GLO-30» o «swissALTI3D» son nombres de producto: se nombran
    // como se llaman, igual que una ley. «DEM propio» no es un producto, es
    // una oración de dos palabras, y en portugués es «MDE próprio».
    expect(pt('DEM propio')).toBe('MDE próprio');
    for (const [id, etiqueta] of Object.entries(ETIQUETA_RELIEVE)) {
      // Todas están en el catálogo, que es lo que obliga a mirar una nueva.
      expect(pt(etiqueta), id).toBeTruthy();
      if (id !== 'usuario') expect(pt(etiqueta), id).toBe(etiqueta);
    }
  });

  it('LA BASE DE LA EXACTITUD RELATIVA SE TRADUCE Y LA CITA NO', () => {
    for (const [id, e] of Object.entries(EXACTITUD_DEM)) {
      if (!e) continue;
      // La cita del manual del proveedor queda igual en los dos idiomas: una
      // cita traducida deja de poder buscarse.
      expect(pt(e.fuente), id).toBe(e.fuente);
      expect(es(e.fuente), id).toBe(e.fuente);
      if (e.base_declarada) {
        expect(pt(e.base_declarada), id).not.toBe(e.base_declarada);
      }
      if (e.salvedad) expect(pt(e.salvedad), id).not.toBe(e.salvedad);
    }
    expect(pt(FUENTE_GUM)).toBe(FUENTE_GUM);
  });
});

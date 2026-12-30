import { describe, expect, it } from 'vitest';
import { marcasDe } from '@arteytierra/i18n/catalogo';

import { textoDeAviso, textoDeParrafo, type Aviso } from '@/lib/aviso';
import {
  AVISOS_DECLARADOS, PLANTILLAS_PLANILLA, ROTULO_ENTREGA, ROTULO_CSV,
  PROPOSITO_TEXTO, armarPlanilla, planillaDeCierre, planillaDeMuro,
  planillaDeSwale, planillaDeDirectriz, corrimientoDeTraza, planillaCSV,
  PRECISION_TIERRA_M,
  type Planilla, type PuntoEje,
} from '@/lib/planilla';
import {
  EXACTITUD_DEM, PLANTILLAS_MODELO, incertidumbreDeCota,
} from '@/lib/modeloDeclarado';
import type { FuenteRelieve } from '@/lib/grillaElevacion';
import { textos, traducirAviso } from '@/lib/textos/servidor';

/**
 * Que la planilla de replanteo se lea entera en un idioma.
 *
 * Es la red que el guardia de `tests/unit/estetica/textos.test.ts` no puede
 * tender: el guardia lee literales de archivos declarados, y este motor arma
 * oraciones con números adentro que cierra la pantalla. Van los tres agujeros
 * de siempre —una marca sin valor, un aviso que ninguna rama alcanza, el
 * castellano que se mueve sin que nadie lo note— más tres que son propios de
 * esta rebanada:
 *
 * 1. **El filtro por prefijo.** Tres de las cuatro obras descartan la
 *    advertencia de «sin rasante de diseño» porque su rasante existe o no
 *    corresponde, y hasta la 2d-38 lo hacían con `startsWith('Sin rasante de
 *    diseño')`. Un filtro por el principio de una oración en castellano no
 *    encuentra nada en portugués: la advertencia se habría quedado puesta,
 *    diciendo que la planilla del swale es un relevamiento. Acá se comprueba
 *    que el filtro corta en los dos idiomas, que es lo mismo que decir que
 *    corta por clave.
 *
 * 2. **El vocabulario de la locación de obra.** En portugués de Brasil
 *    replantear es *locar*, la rasante es el *greide*, el relleno es *aterro*,
 *    el mojón es el *marco*, el estribo de un muro es la *ombreira* y el
 *    asentamiento es el *recalque*. Cada uno está clavado abajo, porque una
 *    traducción plausible se lee bien y dice otra cosa.
 *
 * 3. **El CSV que se baja.** Es un archivo y no una pantalla, así que ninguna
 *    red de JSX lo mira; desde la 2d-38 sale en el idioma desde el que se
 *    pidió y sus cabeceras son entradas de catálogo como cualquier rótulo.
 */

const pt = textos('pt');
const enPt = (a: Aviso) => traducirAviso(pt, a);

/** Metros por grado de longitud en el ecuador, con el radio de la casa. */
const M_POR_GRADO = (6371000 * Math.PI) / 180;

const alEste = (s: number) => ({ lat: 0, lng: s / M_POR_GRADO });

const ejeRecto = (largo_m: number, n = 2, cota: number | null = 100): PuntoEje[] =>
  Array.from({ length: n }, (_, i) => ({
    ...alEste((i / (n - 1)) * largo_m), cota_m: cota,
  }));

const cuadrado = (lado_m: number) => {
  const g = lado_m / M_POR_GRADO;
  return [
    { lat: 0, lng: 0, cota_m: 100 }, { lat: 0, lng: g, cota_m: 100 },
    { lat: g, lng: g, cota_m: 100 }, { lat: g, lng: 0, cota_m: 100 },
  ];
};

/**
 * La plantilla de un valor de entrega que es puro número con su unidad.
 *
 * No está en la tabla y no es un olvido: «3.00 m» no tiene nada que traducir,
 * así que la marca sola es toda la plantilla y no entra al catálogo. Acá se
 * comprueba que de veras no tiene ni una palabra adentro.
 */
const SOLO_EL_VALOR = '{valor}';

/**
 * La única plantilla que ninguna corrida alcanza, y por qué no es texto muerto.
 *
 * `manda_la_norma` es la rama de «el dato es más fino que la norma», y hoy no
 * la alcanza ninguna fuente de relieve: la única que publica exactitud
 * relativa es el modelo global, con 1,22 m punto a punto contra los 3 cm que
 * TR-62 pide para una cota de movimiento de suelo —cuarenta veces más
 * gruesa—. La rama existe para la primera fuente nacional que la alcance, así
 * que la excepción no se da por sentada: el test «NINGUNA FUENTE PUBLICADA
 * LLEGA» fija el motivo, y el día que una llegue ese test se pone rojo y hay
 * que sacarla de acá.
 */
const TODAVIA_NO_ALCANZABLE: readonly string[] = [PLANTILLAS_PLANILLA.manda_la_norma];

/**
 * Las cuatro planillas, por los caminos que hacen hablar a todas las ramas.
 *
 * El muro va tres veces —con todo, sin cota de corona y sin perfil—, el swale
 * cuatro —con y sin profundidad, con pendiente y sin pendiente— y el cierre
 * dos, porque un claro más ancho que el tope de replanteo se parte y lo dice.
 */
function planillas(): Planilla[] {
  const muro = {
    a: alEste(0), b: alEste(120),
    perfil_m: [100, 99, 98, 99, 100],
    longitudDimensionada_m: 500,
    cotaCoronaConstruida_m: 105.5, cotaCoronaDiseno_m: 105,
    sobrealto_m: 0.5, cotaVertedero_m: 104, estriboVertedero: 'b' as const,
    anchoCorona_m: 3, taludInterno: 3, taludExterno: 2,
    zanja: { prof_m: 1.2, anchoFondo_m: 2.4 },
    fuenteRelieve: 'glo30' as const, pendienteTerreno_pct: 5,
  };
  const swale = {
    puntos: [alEste(0), alEste(50), alEste(100)],
    cota_m: 320, prof_m: 0.8,
    pendienteTerreno_pct: 5, fuenteRelieve: 'glo30' as const,
  };
  const directriz = {
    master: [alEste(0), alEste(150), alEste(300)],
    espaciado_m: 12, headland_m: 6, orientacion_deg: 92,
    deriva_media_pct: 1.4, verticesCerrados: 2,
    pendienteTerreno_pct: 7, fuenteRelieve: 'glo30' as const,
  };

  const todas: Array<Planilla | null> = [
    // El genérico, por sus dos avisos propios: el intervalo recortado y el
    // eje que llegó sin cotas de terreno.
    armarPlanilla({
      practica: { clave: PLANTILLAS_PLANILLA.practica_cierre },
      eje: ejeRecto(300, 2, null), intervalo_m: 50, proposito: 'diseno',
    }),
    // Un quiebre de un metro a mitad de camino, que entra con renglón propio.
    armarPlanilla({
      practica: { clave: PLANTILLAS_PLANILLA.practica_cierre },
      eje: [
        { ...alEste(0),  cota_m: 100 },
        { ...alEste(15), cota_m: 101 },
        { ...alEste(60), cota_m: 100 },
      ],
      intervalo_m: 30, obra: 'estructura', proposito: 'verificacion',
      diseno: { cota_inicial_m: 99, pendiente_pct: 0 },
      fuenteRelieve: 'glo30', pendienteTerreno_pct: 5,
    }),
    // Sin exactitud publicada: el motivo son dos oraciones.
    armarPlanilla({
      practica: { clave: PLANTILLAS_PLANILLA.practica_cierre },
      eje: ejeRecto(100), fuenteRelieve: 'srtm30',
    }),
    planillaDeCierre({ mojones: cuadrado(200), separacionPostes_m: 6.096 }),
    planillaDeCierre({ mojones: cuadrado(400), separacionPostes_m: 45.72 }),
    planillaDeMuro(muro),
    planillaDeMuro({ ...muro, cotaCoronaConstruida_m: null, longitudDimensionada_m: 120 }),
    planillaDeMuro({ ...muro, perfil_m: null }),
    // El vertedero en el estribo A, que cae en la progresiva 0, y un muro sin
    // sobrealto: la altura de relleno sale por su otra plantilla.
    planillaDeMuro({
      ...muro, estriboVertedero: 'a', sobrealto_m: null,
      cotaVertedero_m: null, anchoCorona_m: null, zanja: null,
      taludInterno: null, cotaCoronaDiseno_m: null,
    }),
    planillaDeSwale({ ...swale, longitud_m: 100 }),
    planillaDeSwale({ ...swale, prof_m: null, seccion: null }),
    // Terreno llano: hay incertidumbre vertical y no hay pendiente, así que
    // la traza no tiene posición definida y la zanja la ubica el nivel.
    planillaDeSwale({ ...swale, pendienteTerreno_pct: 0 }),
    planillaDeDirectriz(directriz),
    planillaDeDirectriz({ ...directriz, verticesCerrados: 0, espaciado_m: null }),
  ];
  const vivas = todas.filter((x): x is Planilla => x != null);
  expect(vivas).toHaveLength(todas.length);
  return vivas;
}

/** Todo aviso que esas corridas devuelven, de donde sea que salga. */
function avisosAlcanzados(): Aviso[] {
  const out: Aviso[] = [];
  for (const p of planillas()) {
    out.push(p.practica, ...p.notas, ...p.precision.motivo);
    for (const a of p.advertencias) out.push(...a);
    for (const m of p.mojones) out.push(m.rotulo);
    for (const r of p.renglones) if (r.nota) out.push(r.nota);
    for (const e of p.entrega) out.push(e.valor);
  }
  // El swale con el surco a nivel, que no cuelga de ninguna planilla.
  out.push(corrimientoDeTraza(1.22, 5)!.lectura);
  out.push(corrimientoDeTraza(1.22, 0)!.lectura);
  return out;
}

describe('la planilla de replanteo en portugués', () => {
  it('TODA MARCA DE UN AVISO ALCANZADO TIENE VALOR', () => {
    // El modo de falla que ninguna otra red ve: si la plantilla dice
    // «{sep} m» y el motor no manda `sep`, la pantalla imprime `{sep}` tal
    // cual, en los dos idiomas, y nada se pone rojo.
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
    alcanzadas.delete(SOLO_EL_VALOR);
    const declaradas = new Set<string>(AVISOS_DECLARADOS);
    for (const c of TODAVIA_NO_ALCANZABLE) declaradas.delete(c);
    // La primera oración del motivo de la exactitud la pone
    // `incertidumbreDeCota`, que es otro motor: sus plantillas están
    // declaradas y vigiladas en `modeloIdioma.test.ts`, y acá entran prestadas
    // para que la resta de abajo no las acuse como indeclaradas.
    const prestadas = new Set<string>(Object.values(PLANTILLAS_MODELO));
    const propias = [...alcanzadas].filter(c => !prestadas.has(c));
    expect([...declaradas].filter(c => !alcanzadas.has(c))).toEqual([]);
    expect(propias.filter(c => !declaradas.has(c))).toEqual([]);
    expect([...declaradas].filter(c => !alcanzadas.has(c))).toEqual([]);
  });

  it('TODA PLANTILLA DEL MOTOR ESTÁ EN EL CATÁLOGO', () => {
    for (const c of AVISOS_DECLARADOS) {
      expect(pt(c), c.slice(0, 48)).not.toBe(c);
    }
  });

  it('EL VALOR QUE ES PURO NÚMERO NO TIENE NI UNA PALABRA ADENTRO', () => {
    // Si alguna vez le cuelgan una unidad o un «de» a esta plantilla, deja de
    // ser un número y pasa a ser una oración que hay que traducir.
    expect(SOLO_EL_VALOR.replace('{valor}', '').trim()).toBe('');
    expect(marcasDe(SOLO_EL_VALOR)).toEqual(['valor']);
  });

  it('EL FILTRO DE «SIN RASANTE DE DISEÑO» CORTA EN LOS DOS IDIOMAS', () => {
    // Era un `startsWith` sobre el castellano: en portugués no encontraba
    // nada y la advertencia se quedaba puesta, diciendo que la planilla del
    // swale es un relevamiento cuando su rasante es el fondo de la zanja.
    const swale = planillaDeSwale({
      puntos: [alEste(0), alEste(100)], cota_m: 320, prof_m: 0.8,
      pendienteTerreno_pct: 5, fuenteRelieve: 'glo30',
    })!;
    const directriz = planillaDeDirectriz({
      master: [alEste(0), alEste(300)], pendienteTerreno_pct: 7,
    })!;
    const cierre = planillaDeCierre({
      mojones: cuadrado(200), separacionPostes_m: 6.096,
    })!;
    for (const p of [swale, directriz, cierre]) {
      const claves = p.advertencias.map(a => a[0]?.clave);
      expect(claves).not.toContain(PLANTILLAS_PLANILLA.sin_rasante_de_diseno);
      // Y tampoco está el texto, ni en castellano ni en portugués.
      for (const a of p.advertencias) {
        expect(textoDeParrafo(a)).not.toMatch(/^Sin rasante de diseño/);
        expect(a.map(enPt).join(' ')).not.toMatch(/^Sem greide de projeto/);
      }
    }
  });

  it('EL CASTELLANO NO SE MOVIÓ AL VOLVERSE PLANTILLA', () => {
    // Las oraciones tal como salían antes de la 2d-38, palabra por palabra.
    const cierre = planillaDeCierre({
      mojones: cuadrado(200), separacionPostes_m: 6.096,
    })!;
    expect(textoDeAviso(cierre.practica)).toBe('Cierre perimetral');
    expect(textoDeAviso(cierre.mojones[0]!.rotulo)).toBe('M1 en 0+00');
    expect(textoDeAviso(cierre.renglones[0]!.nota!))
      .toBe('Mojón 1 — conjunto de esquina arriostrado');
    expect(textoDeAviso(cierre.notas[0]!))
      .toContain('Los postes van cada 6,10 m como MÁXIMO');

    const swale = planillaDeSwale({
      puntos: [alEste(0), alEste(100)], cota_m: 320, prof_m: 0.8,
      seccion: { base_m: 0.6, talud_z: 1.5, ancho_sup_m: 3 },
      pendienteTerreno_pct: 5, fuenteRelieve: 'glo30',
    })!;
    expect(textoDeAviso(swale.practica)).toBe('Swale en la cota 320,00 m');
    expect(textoDeAviso(swale.entrega[0]!.valor))
      .toBe('−0,80 m, igual en toda la traza (zanja a nivel)');
    expect(textoDeAviso(swale.entrega[1]!.valor)).toBe('0,60 m');
    expect(textoDeParrafo(swale.advertencias[0]!))
      .toContain('la curva de nivel sobre la que se trazó el swale (320,00 m)');
  });

  it('EL VOCABULARIO DE LA LOCACIÓN DE OBRA ES EL DE BRASIL', () => {
    // Replantear es «locar» y no «replantear», la rasante es el «greide», el
    // relleno es «aterro» y el mojón es el «marco». Cada una de estas cuatro
    // tiene una traducción plausible que se lee bien y dice otra cosa.
    expect(pt(PROPOSITO_TEXTO.replanteo)).toBe('Locação de construção');
    expect(pt(PLANTILLAS_PLANILLA.sin_rasante_de_diseno)).toContain('greide');
    expect(pt(ROTULO_ENTREGA.altura_de_relleno)).toContain('aterro');
    expect(pt(PLANTILLAS_PLANILLA.mojon_en_progresiva)).toBe('{mojon} na {progresiva}');
    expect(pt(ROTULO_CSV.altura_sobre_mojon)).toContain('marco');
    // Y el muro de una represa tiene coroamento, ombreira y recalque.
    expect(pt(PLANTILLAS_PLANILLA.nota_corona_construida)).toContain('recalca');
    expect(pt(PLANTILLAS_PLANILLA.vertedero_en_el_fin)).toContain('ombreira');
    expect(pt(ROTULO_ENTREGA.ancho_de_corona)).toContain('coroamento');
    expect(pt(ROTULO_ENTREGA.zanja_de_anclaje).toLowerCase())
      .toContain('trincheira de vedação');
    // El poste de un alambrado es el mourão, que no es «poste».
    expect(pt(PLANTILLAS_PLANILLA.cierre_postes_maximo)).toContain('mourões');
  });

  it('NINGUNA FUENTE PUBLICADA LLEGA A LA PRECISIÓN QUE PIDE LA NORMA', () => {
    // Es el motivo por el que `manda_la_norma` no se alcanza, y conviene que
    // sea un test y no un comentario: de las tres fuentes con exactitud, una
    // sola declara sobre qué distancia vale su error relativo, y es cuarenta
    // veces más gruesa que los 3 cm de TR-62.
    const fuentes = Object.keys(EXACTITUD_DEM) as FuenteRelieve[];
    const conBase = fuentes.filter(f => EXACTITUD_DEM[f]?.base_declarada != null);
    expect(conBase.length).toBeGreaterThan(0);
    for (const f of conBase) {
      const u = incertidumbreDeCota(f).u_relativa!;
      expect(u / PRECISION_TIERRA_M, f).toBeGreaterThan(1);
    }
  });

  it('LAS CITAS DE LAS NORMAS NO SE TRADUCEN', () => {
    // Una cita traducida deja de poder buscarse, que es para lo único que está.
    for (const clave of [
      PLANTILLAS_PLANILLA.nota_cota_terminada,
      PLANTILLAS_PLANILLA.nota_antes_de_la_maquina,
      PLANTILLAS_PLANILLA.nota_humedad_del_relleno,
      PLANTILLAS_PLANILLA.cierre_esquinas_arriostradas,
    ]) {
      const es = clave.match(/«([^»]*[a-z]{3} [a-z]{3}[^»]*)»/)![1]!;
      expect(pt(clave), clave.slice(0, 40)).toContain(es);
    }
  });

  it('CADA RÓTULO DE LA ENTREGA Y DEL CSV TIENE PORTUGUÉS', () => {
    // Son nombres de dos o tres palabras y se traducen en el borde con `t()`:
    // el guardia los ve porque las dos tablas están declaradas, pero no sabe
    // que son los de esta planilla.
    for (const r of [...Object.values(ROTULO_ENTREGA), ...Object.values(ROTULO_CSV),
                     ...Object.values(PROPOSITO_TEXTO)]) {
      expect(pt(r), r).not.toBe('');
    }
    expect(pt(ROTULO_ENTREGA.separacion_lineas)).toBe('Espaçamento entre linhas');
    expect(pt(ROTULO_CSV.corte_relleno)).toBe('Corte (+) / aterro (-) (m)');
  });

  it('EL CSV QUE SE BAJA SALE EN EL IDIOMA DE LA PANTALLA', () => {
    // Es un archivo y no una pantalla: ninguna red de JSX lo mira. Hasta la
    // 2d-38 salía en castellano desde una pantalla portuguesa.
    const p = planillaDeSwale({
      puntos: [alEste(0), alEste(100)], cota_m: 320, prof_m: 0.8,
      pendienteTerreno_pct: 5, fuenteRelieve: 'glo30', longitud_m: 100,
    })!;
    const csv = planillaCSV(p, pt);
    expect(csv).toContain('"Prática","Swale na cota 320,00 m · 100 m"');
    expect(csv).toContain('"Locação de construção"');
    expect(csv).toContain('Progressiva');
    expect(csv).toContain('Altura sobre o marco (m)');
    // Y las fuentes siguen siendo las citas de las normas, en inglés.
    expect(csv).toContain('Technical Release 62');
  });
});

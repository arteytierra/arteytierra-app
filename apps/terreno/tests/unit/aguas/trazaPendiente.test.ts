import { describe, expect, it } from 'vitest';
import type { GrillaElevacion } from '@/lib/grillaElevacion';
import { avisoDeLlegada, avisosDeTraza, trazarPendienteFija, PLANTILLAS_TRAZA, type TrazaPendiente } from '@/lib/trazaPendiente';
import { gpxDeTraza } from '@/lib/exportar';

const LAT = -31.9, LNG = -65, M = 111_320, ML = M * Math.cos(LAT * Math.PI / 180);
/** Grilla de `n`×`n` nodos cada `paso` m, con `cota(x, y)` en metros desde el centro. */
function grilla(n: number, paso: number, cota: (x: number, y: number) => number): GrillaElevacion {
  const h = (n - 1) / 2 * paso;
  const elev = new Float64Array(n * n);
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) elev[r * n + c] = cota(c * paso - h, r * paso - h);
  return { rows: n, cols: n, latMin: LAT - h / M, latMax: LAT + h / M, lngMin: LNG - h / ML, lngMax: LNG + h / ML,
    elev, fuente: 'usuario', paso_fuente_m: paso } as GrillaElevacion;
}
const en = (x: number, y: number) => ({ lat: LAT + y / M, lng: LNG + x / ML });
const xy = (p: { lat: number; lng: number }) => ({ x: (p.lng - LNG) * ML, y: (p.lat - LAT) * M });
const ok = (r: unknown) => { expect(typeof r).toBe('object'); return r as TrazaPendiente; };

/** Ladera pareja al 10 %, que baja hacia el sur. */
const ladera = grilla(201, 2, (_, y) => 100 + y * 0.1);

describe('la tabla de la FAO: cuerda de 8 m, caída por estación', () => {
  it.each([[0.25, 2], [0.5, 4], [0.75, 6], [1, 8], [1.5, 12], [2.5, 20], [5, 40]])('%s %% son %s cm', (pct, cm) => {
    const r = ok(trazarPendienteFija(ladera, en(-150, 50), en(150, 40), pct));
    expect(r.paso_m).toBe(8);
    const e = r.estaciones;
    for (let i = 1; i < e.length; i++) {
      expect((e[i]!.baja_m - e[i - 1]!.baja_m) * 100).toBeCloseTo(cm, 6);
      expect((e[i - 1]!.cota_m - e[i]!.cota_m) * 100).toBeCloseTo(cm, 3);
    }
  });
});

describe('la línea contra la cuenta a mano', () => {
  it('en una ladera pareja forma con la curva de nivel el ángulo asin(g/S)', () => {
    const r = ok(trazarPendienteFija(ladera, en(-150, 50), en(150, 20), 2));
    const a = xy(r.estaciones[0]!), b = xy(r.estaciones.at(-1)!);
    expect(Math.atan2(a.y - b.y, b.x - a.x)).toBeCloseTo(Math.asin(0.2), 5);
  });

  it('el destino elige el lado', () => {
    const r = ok(trazarPendienteFija(ladera, en(0, 0), en(-100, -10), 1));
    expect(xy(r.estaciones.at(-1)!).x).toBeLessThan(-80);
  });

  it('en un cono a 0 % da la vuelta sobre la curva de nivel sin correrse', () => {
    const cono = grilla(201, 2, (x, y) => 200 - Math.hypot(x, y) * 0.1);
    const r = ok(trazarPendienteFija(cono, en(100, 0), en(-100, 0), 0));
    for (const e of r.estaciones) expect(Math.hypot(xy(e).x, xy(e).y)).toBeCloseTo(100, 0);
    expect(r.falta_m).toBeLessThan(8);
  });

  it('el error de una estación no se suma: en un terreno quebrado termina a la cota de diseño', () => {
    const quebrado = grilla(201, 2, (x, y) => 100 + y * 0.1 + Math.sin(x / 25) * 2);
    const r = ok(trazarPendienteFija(quebrado, en(-150, 30), en(150, 0), 1));
    const u = r.estaciones.at(-1)!;
    expect(u.distancia_m).toBeGreaterThan(250);
    expect(100 + 3 + Math.sin(-6) * 2 - u.cota_m).toBeCloseTo(u.baja_m, 1);
  });

  it('nunca da un paso más corto que el del relieve', () => {
    const r = ok(trazarPendienteFija(grilla(41, 30, (_, y) => 100 + y * 0.1), en(-300, 0), en(300, 0), 0.5));
    expect(r.paso_m).toBeCloseTo(30, 0);
    expect(avisoDeLlegada({ ...r, falta_m: 5 })).toEqual([]);
    expect(avisoDeLlegada({ ...r, falta_m: 40 })[0]!.clave).toBe(PLANTILLAS_TRAZA.lejos);
  });
});

describe('cuándo no hay línea', () => {
  const A = en(-50, 0), B = en(50, 0);
  it('afuera del rango, sin relieve, sin caída o con el destino arriba', () => {
    expect(trazarPendienteFija(ladera, A, B, -1)).toBe('pendiente');
    expect(trazarPendienteFija(ladera, A, B, 16)).toBe('pendiente');
    expect(trazarPendienteFija(ladera, A, B, NaN)).toBe('pendiente');
    expect(trazarPendienteFija(ladera, en(900, 0), B, 1)).toBe('sin_dato');
    expect(trazarPendienteFija(grilla(101, 2, (_, y) => 100 + y * 0.001), A, B, 2)).toBe('no_baja');
    expect(trazarPendienteFija(ladera, en(0, 0), en(0, 100), 9.5)).toBe('otro_lado');
  });
  it('con el destino a menos de un paso lo dice, y no que la línea se va para otro lado', () => {
    expect(trazarPendienteFija(ladera, en(0, 0), en(2, 0), 1)).toBe('cerca');
    ok(trazarPendienteFija(ladera, en(0, 0), en(9, 0), 1));
  });
});

describe('lo que se dice y lo que sale en el archivo', () => {
  const GLO = { fuente: 'glo30' as const, paso_fuente_m: 30, paso_m: 30 };
  const DRON = { fuente: 'usuario' as const, paso_fuente_m: 0.5, paso_m: 2 };
  const claves = (p: Parameters<typeof avisosDeTraza>[0], l: number) => avisosDeTraza(p, l).map(a => a.clave);

  it('avisa si la caída total es menor que el error del relieve', () => {
    expect(claves({ pendiente_pct: 0.5, paso_m: 30, relieve: GLO }, 300)).toContain(PLANTILLAS_TRAZA.desnivel);
    expect(claves({ pendiente_pct: 5, paso_m: 30, relieve: GLO }, 300)).not.toContain(PLANTILLAS_TRAZA.desnivel);
  });
  it('avisa si el error no se conoce', () => {
    expect(claves({ pendiente_pct: 1, paso_m: 8, relieve: DRON }, 300)).toEqual(
      [PLANTILLAS_TRAZA.sin_exactitud, PLANTILLAS_TRAZA.campo]);
  });

  const camino = { nombre: 'Canal <norte> & sur', vertices: [en(0, 0), en(8, 0), en(16, 0)] };
  it('EL GPX DICE PARA QUÉ ALCANZA EN EL NOMBRE DEL TRAZO, QUE ES LO QUE MUESTRA UN GPS', () => {
    const x = gpxDeTraza(camino, { pendiente_pct: 0.5, paso_m: 30, relieve: GLO });
    expect(x).toMatch(/<trk>\s*<name>Reconocimiento, no estacar · Canal &lt;norte&gt; &amp; sur · 0,5 %<\/name>/);
    expect(x).toContain('Copernicus');
    expect(x).not.toContain('<ele>');
    expect(x).toMatch(/<wpt [^>]+><name>30 m<\/name><desc>[^<]*15\scm/);
  });
  it('con un relevamiento propio fino dice replanteo', () => {
    const x = gpxDeTraza(camino, { pendiente_pct: 0.5, paso_m: 8, relieve: DRON });
    expect(x).toContain('<name>Replanteo de obra · Canal');
    expect(x).not.toContain('no estacar');
  });
  it('sin saber con qué se trazó, es un reconocimiento', () => {
    expect(gpxDeTraza(camino, { pendiente_pct: 1, paso_m: 8, relieve: null })).toContain('<name>Reconocimiento, no estacar');
  });
});

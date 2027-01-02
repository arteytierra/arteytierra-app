import { describe, expect, it } from 'vitest';
import { calcularEscorrentias } from '@/lib/escorrentias';
import { armarRedDeFlujo, puntoDelRecorrido, seguirAgua } from '@/lib/recorridoAgua';
import { shaderDesdeGrilla } from '@/lib/shaders';
import { grillaMetrica, puntoMetrico } from '../topografia/_grilla';

const PASO = 30;

/** Arma todo desde cotas escritas a mano, como en `/mapa`: grilla → sombreado → D8 → red. */
function red(filas: number[][], dentro?: (r: number, c: number) => boolean) {
  const g = grillaMetrica(filas.length, filas[0]!.length, PASO, (x, y) => filas[Math.round(y / PASO)]![Math.round(x / PASO)]!);
  if (dentro) g.dentro = Uint8Array.from({ length: g.rows * g.cols }, (_, i) => (dentro((i / g.cols) | 0, i % g.cols) ? 1 : 0));
  const shader = shaderDesdeGrilla(g)!;
  return { g, r: armarRedDeFlujo(shader, calcularEscorrentias(shader))! };
}
const en = (g: ReturnType<typeof red>['g'], fila: number, col: number) => puntoMetrico(g, col * PASO, fila * PASO);

/**
 * El ejemplo de Jenson y Domingue (1988), «Extracting topographic structure from
 * digital elevation data for GIS analysis», el mismo que reproduce la ayuda de
 * ArcGIS para la dirección de flujo. Desde la esquina de 78 las direcciones
 * publicadas son cuatro diagonales (código 2) y una recta (código 4).
 */
const JENSON_DOMINGUE = [
  [78, 72, 69, 71, 58, 49],
  [74, 67, 56, 49, 46, 50],
  [69, 53, 44, 37, 38, 48],
  [64, 58, 55, 22, 31, 24],
  [68, 61, 47, 21, 16, 19],
  [74, 53, 34, 12, 11, 12],
];

describe('seguir el agua', () => {
  it('SIGUE LAS DIRECCIONES PUBLICADAS DE JENSON Y DOMINGUE', () => {
    const { g, r } = red(JENSON_DOMINGUE);
    const rec = seguirAgua(r, en(g, 0, 0))!;
    expect(rec.perfil.puntos.map(p => p.elevation)).toEqual([78, 67, 44, 22, 16, 11]);
    expect(rec.perfil.longitud_m).toBe(Math.round(PASO * (4 * Math.SQRT2 + 1)));
    // 67 m de caída en 199,7 m.
    expect(rec.perfil.pendiente_media_pct).toBeCloseTo(33.5, 1);
    expect(rec.hoyas).toEqual([]);
  });

  // Un cauce en la columna del medio que baja hacia la fila 0, entre laderas altas.
  const cauce = (fondo: number[]) => fondo.map(z => [z + 40, z + 20, z, z + 20, z + 40]);

  it('CRUZA UNA HOYA POR DONDE DESBORDA Y DICE CUÁNTO TIENE DE HONDO', () => {
    const { g, r } = red(cauce([100, 101, 102, 100.5, 104, 105]));
    const rec = seguirAgua(r, en(g, 5, 2))!;
    // El perfil muestra la cota del modelo, con la subida a la vista.
    expect(rec.perfil.puntos.map(p => p.elevation)).toEqual([105, 104, 100.5, 102, 101, 100]);
    expect(rec.hoyas).toHaveLength(1);
    expect(rec.hoyas[0]!.distancia_m).toBeCloseTo(2 * PASO, 3);
    expect(rec.hoyas[0]!.profundidad_m).toBeCloseTo(1.5, 1);
    expect(rec.perfil.pendiente_media_pct).toBeCloseTo((5 / 150) * 100, 1);
  });

  it('un llano no es una hoya: se cruza sin anotar nada', () => {
    const { g, r } = red(cauce([100, 101, 101, 101, 102, 103]));
    const rec = seguirAgua(r, en(g, 5, 2))!;
    expect(rec.perfil.puntos.at(-1)!.elevation).toBe(100);
    expect(rec.hoyas).toEqual([]);
  });

  it('dice a qué distancia sale del predio, y nada si empieza afuera', () => {
    const { g, r } = red(cauce([100, 101, 102, 103, 104, 105]), fila => fila >= 3);
    expect(seguirAgua(r, en(g, 5, 2))!.sale_del_predio_m).toBeCloseTo(3 * PASO, 3);
    expect(seguirAgua(r, en(g, 2, 2))!.sale_del_predio_m).toBeNull();
  });

  it('SIN RELIEVE NO INVENTA: afuera de la grilla o en un hueco devuelve null', () => {
    const { g, r } = red(JENSON_DOMINGUE.map((f, i) => f.map((z, j) => (i === 0 && j === 5 ? NaN : z))));
    expect(seguirAgua(r, { lat: 10, lng: 10 })).toBeNull();
    expect(seguirAgua(r, en(g, 0, 5))).toBeNull();
  });

  it('SIEMPRE LLEGA AL BORDE, aun con un relieve lleno de hoyas', () => {
    const n = 40;
    const ruido = (r: number, c: number) => 100 + r * 0.2 + ((r * 7919 + c * 104729) % 97) / 20;
    const { g, r } = red(Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => ruido(i, j))));
    for (let k = 1; k < n - 1; k += 3) {
      const rec = seguirAgua(r, en(g, n - 5, k))!;
      const fin = rec.vertices.at(-1)!;
      const f = Math.round((fin.lat - g.latMin) / ((g.latMax - g.latMin) / (n - 1)));
      const c = Math.round((fin.lng - g.lngMin) / ((g.lngMax - g.lngMin) / (n - 1)));
      expect(f === 0 || c === 0 || f === n - 1 || c === n - 1).toBe(true);
      expect(rec.vertices.length).toBeLessThan(n * n);
    }
  });

  it('ubica un punto a mitad de camino', () => {
    const { g, r } = red(cauce([100, 101, 102, 103, 104, 105]));
    const rec = seguirAgua(r, en(g, 5, 2))!;
    expect(puntoDelRecorrido(rec, 45).lat).toBeCloseTo(en(g, 3.5, 2).lat, 8);
    expect(puntoDelRecorrido(rec, 0)).toEqual(rec.vertices[0]);
    expect(puntoDelRecorrido(rec, 9999)).toEqual(rec.vertices.at(-1));
  });
});

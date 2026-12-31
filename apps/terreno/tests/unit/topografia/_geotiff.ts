/**
 * Un GeoTIFF de mentira, para probar los importadores sin un archivo de verdad.
 *
 * Se escribe byte por byte y no con geotiff.js, que sólo sabe escribir píxeles de
 * 8 bits. Cubre lo que hace distinto a un archivo de otro: el sistema de
 * coordenadas, si el píxel se ancla en la esquina o en el centro, tiras o teselas,
 * el valor de «sin dato», varias bandas y copias reducidas.
 */
import { fromArrayBuffer, type GeoTIFF } from 'geotiff';

export interface Capa {
  ancho: number;
  alto:  number;
  /** Cota del centro del píxel, por columna y fila desde la esquina de arriba. */
  cota:  (col: number, fila: number) => number;
}

export interface GeoTIFFDePrueba extends Capa {
  /** Coordenada del punto de amarre, en las unidades del sistema del archivo. */
  x0: number;
  y0: number;
  /** Lado del píxel. */
  paso: number;
  /** Las claves GeoTIFF, por número. */
  claves: Record<number, number>;
  /** El punto de amarre es el centro del píxel, y no su esquina. */
  puntoEnElCentro?: boolean;
  sinDato?: number;
  bandas?: number;
  /** Lado de la tesela. Sin él se escribe en tiras. */
  tesela?: number;
  /** Copias reducidas, de mayor a menor. Una puede ser la máscara de transparencia. */
  reducidas?: Array<Capa & { mascara?: boolean }>;
}

/** Claves de un sistema proyectado con código EPSG. */
export const PROYECTADO = (epsg: number) => ({ 1024: 1, 3072: epsg });
export const GEOGRAFICO = (epsg: number) => ({ 1024: 2, 2048: epsg });

const TIPO = { ascii: 2, short: 3, long: 4, double: 12 } as const;
const BYTES = { 2: 1, 3: 2, 4: 4, 12: 8 } as const;
type Etiqueta = [id: number, tipo: 2 | 3 | 4 | 12, valores: number[]];

export function bytesGeoTIFF(p: GeoTIFFDePrueba): ArrayBuffer {
  const capas: Array<Capa & { mascara?: boolean }> = [p, ...(p.reducidas ?? [])];
  const bandas = p.bandas ?? 1;

  // Primero los píxeles de cada capa, en bloques; después los índices.
  const partes: Array<{ desde: number; datos: Uint8Array }> = [];
  let fin = 8;
  const agregar = (datos: Uint8Array) => {
    const desde = fin;
    partes.push({ desde, datos });
    fin += datos.length + (datos.length % 2);
    return desde;
  };

  const ifds = capas.map((capa, n) => {
    const bw = p.tesela ?? capa.ancho, bh = p.tesela ?? 16;
    const offsets: number[] = [], largos: number[] = [];
    for (let fy = 0; fy < capa.alto; fy += bh) {
      for (let fx = 0; fx < capa.ancho; fx += bw) {
        // La última tira es más corta; una tesela siempre se escribe entera.
        const alto = p.tesela ? bh : Math.min(bh, capa.alto - fy);
        const px = new Float32Array(bw * alto * bandas);
        for (let y = 0; y < alto; y++) {
          for (let x = 0; x < bw; x++) {
            const adentro = fx + x < capa.ancho && fy + y < capa.alto;
            px.fill(adentro ? capa.cota(fx + x, fy + y) : 0, (y * bw + x) * bandas, (y * bw + x + 1) * bandas);
          }
        }
        offsets.push(agregar(new Uint8Array(px.buffer)));
        largos.push(px.byteLength);
      }
    }
    const e: Etiqueta[] = [
      [254, TIPO.long, [n === 0 ? 0 : capa.mascara ? 5 : 1]],
      [256, TIPO.long, [capa.ancho]],
      [257, TIPO.long, [capa.alto]],
      [258, TIPO.short, Array<number>(bandas).fill(32)],
      [259, TIPO.short, [1]],
      [262, TIPO.short, [1]],
      [277, TIPO.short, [bandas]],
      [284, TIPO.short, [1]],
      [339, TIPO.short, Array<number>(bandas).fill(3)],
    ];
    if (p.tesela) e.push([322, TIPO.long, [bw]], [323, TIPO.long, [bh]], [324, TIPO.long, offsets], [325, TIPO.long, largos]);
    else e.push([273, TIPO.long, offsets], [278, TIPO.long, [bh]], [279, TIPO.long, largos]);
    if (n === 0) {
      const claves = { 1025: p.puntoEnElCentro ? 2 : 1, ...p.claves };
      const dir = Object.entries(claves).sort(([a], [b]) => Number(a) - Number(b))
        .flatMap(([k, v]) => [Number(k), 0, 1, v]);
      e.push(
        [33550, TIPO.double, [p.paso, p.paso, 0]],
        [33922, TIPO.double, [0, 0, 0, p.x0, p.y0, 0]],
        [34735, TIPO.short, [1, 1, 0, Object.keys(claves).length, ...dir]],
      );
      if (p.sinDato !== undefined) {
        e.push([42113, TIPO.ascii, [...new TextEncoder().encode(`${p.sinDato}\0`)]]);
      }
    }
    return e.sort((a, b) => a[0] - b[0]);
  });

  // Cada índice va seguido de los valores que no entran en su renglón.
  const lugares = ifds.map(e => {
    const desde = fin;
    fin += 2 + e.length * 12 + 4;
    const afuera = e.map(([, tipo, v]) => {
      const n = v.length * BYTES[tipo];
      if (n <= 4) return null;
      const aca = fin;
      fin += n + (n % 2);
      return aca;
    });
    return { desde, afuera };
  });

  const buf = new ArrayBuffer(fin), dv = new DataView(buf), u8 = new Uint8Array(buf);
  dv.setUint16(0, 0x4949, false);
  dv.setUint16(2, 42, true);
  dv.setUint32(4, lugares[0]!.desde, true);
  for (const { desde, datos } of partes) u8.set(datos, desde);
  const escribir = (pos: number, tipo: 2 | 3 | 4 | 12, v: number[]) => v.forEach((x, i) => {
    const q = pos + i * BYTES[tipo];
    if (tipo === 2) dv.setUint8(q, x);
    else if (tipo === 3) dv.setUint16(q, x, true);
    else if (tipo === 4) dv.setUint32(q, x, true);
    else dv.setFloat64(q, x, true);
  });
  ifds.forEach((e, n) => {
    const { desde, afuera } = lugares[n]!;
    dv.setUint16(desde, e.length, true);
    e.forEach(([id, tipo, v], i) => {
      const q = desde + 2 + i * 12;
      dv.setUint16(q, id, true);
      dv.setUint16(q + 2, tipo, true);
      dv.setUint32(q + 4, v.length, true);
      const aca = afuera[i];
      if (aca != null) dv.setUint32(q + 8, aca, true);
      escribir(aca ?? q + 8, tipo, v);
    });
    dv.setUint32(desde + 2 + e.length * 12, lugares[n + 1]?.desde ?? 0, true);
  });
  return buf;
}

export const abrir = (p: GeoTIFFDePrueba): Promise<GeoTIFF> => fromArrayBuffer(bytesGeoTIFF(p));

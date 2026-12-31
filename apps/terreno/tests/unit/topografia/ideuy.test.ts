/**
 * El relieve nacional de Uruguay, leído por tramos de bytes.
 *
 * El proveedor calcula solo dónde está cada fila adentro del archivo, y ésa es
 * la parte que puede salir mal sin avisar: una fila corrida, una hoja leída al
 * revés o medio píxel de más siguen dando cotas razonables de otro lugar. Por
 * eso acá no se mira que vuelva «un número»: el servidor es simulado, cada hoja
 * es un plano inclinado conocido en metros UTM, y cada nodo de la grilla tiene
 * que caer sobre ese plano.
 *
 * El formato que se simula es el medido el 31/12/2026 sobre 30 hojas reales:
 * float32 sin comprimir, una fila por tira, contiguas desde el byte 8, fila 0 al
 * norte y el origen en el centro del píxel.
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import proj4 from 'proj4';

const N_FILA0 = 8;             // byte donde empieza la primera fila
const SIN_DATO = -32767;

interface Hoja {
  e0: number; n0: number; ancho: number; alto: number; huso: number;
  cota: (este: number, norte: number) => number;
  compresion?: number;
}

const mundo = vi.hoisted(() => ({
  hojas: new Map<string, unknown>(),
  abiertas: [] as string[],
  pedidos: [] as string[],
  estado: 206,
  sinUltima: false,
}));

vi.mock('geotiff', () => ({
  fromUrl: async (url: string) => {
    mundo.abiertas.push(url);
    const h = mundo.hojas.get(url) as Hoja | undefined;
    if (!h) throw new Error('404');
    return {
      getImage: async () => ({
        littleEndian: true,
        getFileDirectory: () => ({
          Compression: h.compresion ?? 1, RowsPerStrip: 1,
          StripOffsets: Array.from({ length: h.alto }, (_, i) => N_FILA0 + i * h.ancho * 4),
        }),
        getGeoKeys: () => ({ GTRasterTypeGeoKey: 2, ProjectionGeoKey: 16100 + h.huso }),
        getWidth: () => h.ancho,
        getHeight: () => h.alto,
        getResolution: () => [2.5, -2.5, 0],
        getOrigin: () => [h.e0, h.n0, 0],
        getSamplesPerPixel: () => 1,
        getBitsPerSample: () => 32,
        getSampleFormat: () => 3,
      }),
    };
  },
}));

import {
  aUtmSur, cotaEnVentana, grillaIdeUy, saltoDePixeles, tramosDe206, urlHoja,
} from '@/lib/elevacion/proveedores/ideuy';
import type { BBox } from '@/lib/elevacion/tipos';

/** El archivo entero de una hoja, como está en el servidor. */
function archivo(h: Hoja): Uint8Array {
  const cotas = new Float32Array(h.ancho * h.alto);
  for (let y = 0; y < h.alto; y++) {
    for (let x = 0; x < h.ancho; x++) cotas[y * h.ancho + x] = h.cota(h.e0 + x * 2.5, h.n0 - y * 2.5);
  }
  const bytes = new Uint8Array(N_FILA0 + cotas.byteLength + 64);
  bytes.set(new Uint8Array(cotas.buffer), N_FILA0);
  return bytes;
}

/** Un 206 con el mismo armado que el servidor de la IDE. */
function responder(cuerpo: Uint8Array, rango: string): Response {
  const tramos = rango.replace('bytes=', '').split(',').map(t => t.split('-').map(Number) as [number, number]);
  const total = cuerpo.length;
  if (tramos.length === 1) {
    const [a, b] = tramos[0]!;
    return new Response(cuerpo.slice(a, b + 1), {
      status: 206, headers: { 'content-type': 'image/tiff', 'content-range': `bytes ${a}-${b}/${total}` },
    });
  }
  const partes: Uint8Array[] = [];
  const texto = new TextEncoder();
  for (const [a, b] of mundo.sinUltima ? tramos.slice(0, -1) : tramos) {
    partes.push(texto.encode(`\r\n--SEP\r\nContent-type: image/tiff\r\nContent-range: bytes ${a}-${b}/${total}\r\n\r\n`));
    partes.push(cuerpo.slice(a, b + 1));
  }
  partes.push(texto.encode('\r\n--SEP--\r\n'));
  const junto = new Uint8Array(partes.reduce((s, p) => s + p.length, 0));
  let p = 0;
  for (const x of partes) { junto.set(x, p); p += x.length; }
  return new Response(junto, {
    status: 206, headers: { 'content-type': 'multipart/byteranges; boundary=SEP' },
  });
}

/** Pone hojas en el servidor simulado; el WFS las nombra a todas. */
function publicar(...hojas: Hoja[]) {
  const nombres = hojas.map((_, i) => ({ nombre: `G27B${i + 1}`, remesa: '01' }));
  const archivos = new Map(hojas.map((h, i) => [urlHoja(nombres[i]!)!, archivo(h)]));
  mundo.hojas = new Map(hojas.map((h, i) => [urlHoja(nombres[i]!)!, h]));
  vi.stubGlobal('fetch', vi.fn(async (url: string, o?: { headers?: { Range?: string } }) => {
    if (String(url).includes('/wfs?')) {
      return Response.json({ features: nombres.map(properties => ({ properties })) });
    }
    const rango = o?.headers?.Range ?? '';
    mundo.pedidos.push(rango);
    return mundo.estado === 206
      ? responder(archivos.get(String(url))!, rango)
      : new Response('entero', { status: mundo.estado });
  }));
}

// Un plano que sube 2 cm por metro al este y 1 cm por metro al norte.
const E0 = 600_000, N0 = 6_350_000;
const plano = (e: number, n: number) => 100 + 0.02 * (e - E0) + 0.01 * (n - N0);
const hoja = (o: Partial<Hoja> = {}): Hoja => ({
  e0: E0 - 500, n0: N0 + 500, ancho: 400, alto: 400, huso: 21, cota: plano, ...o,
});

/** Un predio de `lado` metros con el centro en un punto UTM. */
function predio(lado: number, este = E0, norte = N0, huso = 21): BBox {
  const p = proj4(`+proj=utm +zone=${huso} +south +datum=WGS84 +units=m +no_defs`, 'EPSG:4326');
  const [w, s] = p.forward([este - lado / 2, norte - lado / 2]) as [number, number];
  const [e, n] = p.forward([este + lado / 2, norte + lado / 2]) as [number, number];
  return [w, s, e, n];
}

/** Lo peor que se aparta la grilla del plano, en metros. */
function mayorDesvio(elev: Float32Array, [w, s, e, n]: BBox, nodos: number, huso = 21): number {
  const aUtm = aUtmSur(huso);
  let peor = 0;
  for (let r = 0; r < nodos; r++) {
    for (let c = 0; c < nodos; c++) {
      const [E, N] = aUtm(w + (c / (nodos - 1)) * (e - w), s + (r / (nodos - 1)) * (n - s));
      peor = Math.max(peor, Math.abs(elev[r * nodos + c]! - plano(E, N)));
    }
  }
  return peor;
}

beforeEach(() => {
  mundo.hojas = new Map(); mundo.abiertas = []; mundo.pedidos = [];
  mundo.estado = 206; mundo.sinUltima = false;
});

describe('la dirección de una hoja', () => {
  it('ES LA DEL SERVIDOR DE LA IDE', () => {
    expect(urlHoja({ nombre: 'G27B1', remesa: '01' })).toBe(
      'https://visualizador.ide.uy/descargas/datos/CN_Remesa_01/01_MDT/'
      + '02_MDT_GeoTIFF_Resolucion_250cm/G27B1_MDT_Remesa_01.tif',
    );
  });

  it('Y UN NOMBRE QUE NO ES DEL CATÁLOGO NO LLEGA A SER UNA URL', () => {
    for (const nombre of ['', 'g27b1', 'G27B7', 'G27E1', '../G27B1', 'G27B1/x']) {
      expect(urlHoja({ nombre, remesa: '01' }), nombre).toBeNull();
    }
    expect(urlHoja({ nombre: 'G27B1', remesa: '1' })).toBeNull();
  });
});

describe('los tramos de una respuesta parcial', () => {
  it('UNO SOLO VIENE PELADO, CON SU RANGO EN EL ENCABEZADO', () => {
    const t = tramosDe206(new Uint8Array([1, 2, 3]), 'image/tiff', 'bytes 8-10/99');
    expect(t).toEqual([{ desde: 8, bytes: new Uint8Array([1, 2, 3]) }]);
  });

  it('CUATRO COTAS QUE PARECEN UN SEPARADOR NO CORTAN LA PARTE', async () => {
    // El contenido trae adentro el fin de encabezado (CR LF CR LF) y un
    // separador entero: buscarlos en vez de contar bytes partiría la fila.
    const trampa = new TextEncoder().encode('ab\r\n\r\n\r\n--SEP\r\nContent-range: bytes 0-1/9\r\n\r\n');
    const cuerpo = new Uint8Array(200).fill(7);
    cuerpo.set(trampa, 20);
    const r = responder(cuerpo, `bytes=20-${19 + trampa.length},150-159`);
    const t = tramosDe206(new Uint8Array(await r.arrayBuffer()), r.headers.get('content-type'), null);
    expect(t.map(x => x.desde)).toEqual([20, 150]);
    expect(Array.from(t[0]!.bytes)).toEqual(Array.from(trampa));
    expect(Array.from(t[1]!.bytes)).toEqual(new Array(10).fill(7));
  });

  it('SI LA CONEXIÓN SE CORTÓ A LA MITAD, LA PARTE INCOMPLETA NO CUENTA', async () => {
    const r = responder(new Uint8Array(100), 'bytes=0-9,50-59');
    const entero = new Uint8Array(await r.arrayBuffer());
    const t = tramosDe206(entero.subarray(0, entero.length - 15), r.headers.get('content-type'), null);
    expect(t.map(x => x.desde)).toEqual([0]);
  });
});

describe('la cota de un punto', () => {
  const v = {
    huso: 21, e0: 0, n0: 0, ancho: 3, y0: 0, salto: 1,
    datos: Float32Array.from([10, 20, 30, 40, 50, 60, 70, 80, SIN_DATO]),
  };

  it('EL ORIGEN ES EL CENTRO DEL PRIMER PÍXEL Y LA FILA 0 ES EL NORTE', () => {
    expect(cotaEnVentana(v, 0, 0)).toBe(10);
    expect(cotaEnVentana(v, 2.5, 0)).toBe(20);
    expect(cotaEnVentana(v, 0, -2.5)).toBe(40);
    expect(cotaEnVentana(v, 1.25, -1.25)).toBe(30);   // el medio de 10, 20, 40 y 50
  });

  it('SI FALTA UNA DE LAS CUATRO NO SE COMPLETA CON LAS OTRAS TRES', () => {
    expect(cotaEnVentana(v, 3.75, -3.75)).toBeNaN();
    expect(cotaEnVentana(v, -1, 0)).toBeNaN();
    expect(cotaEnVentana(v, 0, 1)).toBeNaN();
  });
});

describe('la grilla del predio', () => {
  it('UN PREDIO CHICO SALE DE UN SOLO TRAMO CORRIDO Y CADA NODO CAE SOBRE EL TERRENO', async () => {
    publicar(hoja());
    const b = predio(200);
    const g = (await grillaIdeUy(b, 81, 81))!;          // un nodo cada 2,5 m
    expect(mayorDesvio(g.elev, b, 81)).toBeLessThan(0.002);
    expect(mundo.pedidos).toHaveLength(1);
    expect(mundo.pedidos[0]).not.toContain(',');
    expect(g.pasoFuenteM).toBe(2.5);
    expect(g.muestreo).toBe('bilineal');
  });

  it('CON NODOS GRUESOS LEE FILAS SALTEADAS Y EL TERRENO ES EL MISMO', async () => {
    publicar(hoja());
    const b = predio(800);
    const g = (await grillaIdeUy(b, 41, 41))!;          // un nodo cada 20 m
    expect(saltoDePixeles(20)).toBe(8);
    expect(mayorDesvio(g.elev, b, 41)).toBeLessThan(0.002);
    const filas = mundo.pedidos[0]!.split(',').length;
    expect(filas).toBeGreaterThan(40);
    expect(filas).toBeLessThan(50);                      // y no las 320 que hay
  });

  it('LA FILA 0 ES EL SUR, COMO EN TODAS LAS FUENTES', async () => {
    publicar(hoja());
    const g = (await grillaIdeUy(predio(200), 21, 21))!;
    expect(g.elev[20 * 21]!).toBeGreaterThan(g.elev[0]!);   // el plano sube al norte
    expect(g.elev[20]!).toBeGreaterThan(g.elev[0]!);        // y al este
  });

  it('EN EL CRUCE, DONDE A UNA HOJA LE FALTA UN PEDAZO LO PONE LA DE AL LADO', async () => {
    // Las reales vienen con las esquinas en «sin dato» y se pisan unos 100 m.
    publicar(
      hoja({ ancho: 220, cota: (e, n) => (e > E0 + 20 ? SIN_DATO : plano(e, n)) }),
      hoja({ e0: E0 - 50 }),
    );
    const b = predio(300);
    const g = (await grillaIdeUy(b, 61, 61))!;
    expect(mayorDesvio(g.elev, b, 61)).toBeLessThan(0.002);
  });

  it('AL ESTE DEL PAÍS LA HOJA ESTÁ EN EL HUSO 22 Y SE LEE EN EL SUYO', async () => {
    publicar(hoja({ huso: 22 }));
    const b = predio(200, E0, N0, 22);
    const g = (await grillaIdeUy(b, 41, 41))!;
    expect(mayorDesvio(g.elev, b, 41, 22)).toBeLessThan(0.002);
  });
});

describe('cuando no hay relieve uruguayo para dar', () => {
  it('FUERA DEL PAÍS NO HAY HOJAS: NO CORRESPONDE, Y NO ABRE NINGUNA', async () => {
    publicar();
    expect(await grillaIdeUy(predio(200), 21, 21)).toBeNull();
    expect(mundo.abiertas).toEqual([]);
  });

  it('SI A MÁS DE MEDIO PREDIO LE FALTA EL DATO TAMPOCO CORRESPONDE', async () => {
    publicar(hoja({ cota: (e, n) => (e > E0 - 60 ? SIN_DATO : plano(e, n)) }));
    expect(await grillaIdeUy(predio(200), 41, 41)).toBeNull();
  });

  it('UN PREDIO DE MÁS DE 16 HOJAS VA CON EL GLOBAL, SIN BAJAR NADA', async () => {
    publicar(...Array.from({ length: 6 }, () => hoja({ ancho: 4, alto: 4 })));
    const seis = vi.mocked(fetch);
    seis.mockImplementationOnce(async () => Response.json({
      features: Array.from({ length: 17 }, () => ({ properties: { nombre: 'G27B1', remesa: '01' } })),
    }));
    expect(await grillaIdeUy(predio(25_000), 21, 21)).toBeNull();
    expect(mundo.abiertas).toEqual([]);
  });
});

describe('cuando el servidor no contesta bien TIRA, que no es lo mismo que «no corresponde»', () => {
  // Un `null` se guarda treinta días; una falla, una hora. Ver `/api/dem`.
  it('LA GRILLA DE HOJAS CAÍDA', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('', { status: 503 })));
    await expect(grillaIdeUy(predio(200), 21, 21)).rejects.toThrow('503');
  });

  it('UNA HOJA QUE NO ESTÁ', async () => {
    publicar(hoja());
    mundo.hojas = new Map();
    await expect(grillaIdeUy(predio(200), 21, 21)).rejects.toThrow();
  });

  it('EL ARCHIVO ENTERO EN LUGAR DE LOS TRAMOS', async () => {
    publicar(hoja());
    mundo.estado = 200;
    await expect(grillaIdeUy(predio(200), 21, 21)).rejects.toThrow('contestó 200');
  });

  it('UNA RESPUESTA A LA QUE LE FALTA UNA FILA', async () => {
    publicar(hoja());
    mundo.sinUltima = true;
    await expect(grillaIdeUy(predio(800), 41, 41)).rejects.toThrow('faltan filas');
  });

  it('SI ALGÚN DÍA LAS PUBLICAN COMPRIMIDAS, NO LEE RUIDO COMO SI FUERAN COTAS', async () => {
    publicar(hoja({ compresion: 5 }));
    await expect(grillaIdeUy(predio(200), 21, 21)).rejects.toThrow('formato');
    expect(mundo.pedidos).toEqual([]);
  });
});

/**
 * GEM-15 leído del archivo de su celda.
 *
 * Una ventana corrida o un huso equivocado dan cotas razonables de otro lugar. Por
 * eso el archivo de mentira es un plano inclinado en metros UTM y cada nodo tiene
 * que caer encima. Los husos y las rutas son los que se vieron en el depósito el
 * 31/12/2026.
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import proj4 from 'proj4';
import type { GeoTIFFDePrueba } from './_geotiff';

const mundo = vi.hoisted(() => ({ archivos: new Map<string, ArrayBuffer>(), estado: 404 }));
vi.mock('geotiff', async original => {
  const real = await original<typeof import('geotiff')>();
  return { ...real, fromUrl: (url: string) => real.fromArrayBuffer(mundo.archivos.get(url)!) };
});
import { bytesGeoTIFF, PROYECTADO } from './_geotiff';
import { grillaGem15, reduccionPara, urlGem15, utmDeEpsg } from '@/lib/elevacion/proveedores/gem15';
import type { BBox } from '@/lib/elevacion/tipos';

/** San Marcos Sierras, Córdoba: huso 20 sur. */
const PREDIO: BBox = [-64.655, -30.79, -64.645, -30.78];
const utm = proj4('EPSG:4326', utmDeEpsg(32720)!);
const [E0, N0] = (utm.forward([-64.65, -30.785]) as [number, number]).map(v => Math.round(v / 15) * 15) as [number, number];
const plano = (e: number, n: number) => 640 + (e - E0) * 0.03 - (n - N0) * 0.05;

const ORIGEN = { x0: E0 - 1500, y0: N0 + 1500 };
const capa = (lado: number, hueco = false) => ({
  ancho: 3000 / lado, alto: 3000 / lado,
  cota: (c: number, f: number) => (hueco && c * lado >= 1500 && c * lado < 1560 && f * lado >= 1500 && f * lado < 1560
    ? NaN : plano(ORIGEN.x0 + (c + 0.5) * lado, ORIGEN.y0 - (f + 0.5) * lado)),
});
const archivo = (extra: Partial<GeoTIFFDePrueba> = {}, hueco = false) => bytesGeoTIFF({
  ...capa(15, hueco), ...ORIGEN, paso: 15, claves: PROYECTADO(32720), reducidas: [capa(30, hueco), capa(60, hueco)], ...extra,
});

beforeEach(() => {
  mundo.archivos.clear(); mundo.estado = 404;
  vi.stubGlobal('fetch', async (url: string) => new Response(null, { status: mundo.archivos.has(url) ? 200 : mundo.estado }));
});

it('la ruta de cada celda, con sus signos', () => {
  const cola = (la: number, lo: number) => urlGem15(la, lo).split('v1.1.0/')[1];
  expect(cola(-30.79, -64.65)).toBe('m40_m70/wm65sm31/dtm/zall/mosaic.tif');
  expect(cola(40.5, -99.5)).toBe('p40_m100/wm100s40/dtm/zall/mosaic.tif');
  expect(cola(0.5, 10.5)).toBe('p0_p10/w10s0/dtm/zall/mosaic.tif');
});

it('el huso sale del archivo, y uno que no es UTM no se adivina', () => {
  expect(utmDeEpsg(32720)).toContain('+zone=20 +south');
  expect(utmDeEpsg(32632)).not.toContain('+south');
  for (const malo of [4326, 32661, 32700, NaN]) expect(utmDeEpsg(malo)).toBeNull();
});

it('se reduce sólo cuando los nodos quedan más separados que los píxeles', () => {
  expect([5, 15, 29, 30, 61, 130].map(reduccionPara)).toEqual([1, 1, 1, 2, 4, 8]);
});

describe('la grilla', () => {
  it.each([[90, '15 m'], [25, '30 m'], [12, '60 m']])('con %i nodos lee los píxeles de %s y CADA NODO CAE EN SU LUGAR', async cols => {
    mundo.archivos.set(urlGem15(-30.79, -64.65), archivo());
    const g = (await grillaGem15(PREDIO, cols, cols))!;
    expect(g).toMatchObject({ pasoFuenteM: 15, muestreo: 'bilineal' });
    let peor = 0;
    for (let r = 0; r < cols; r++) for (let c = 0; c < cols; c++) {
      const [e, n] = utm.forward([
        PREDIO[0] + (c / (cols - 1)) * 0.01, PREDIO[1] + (r / (cols - 1)) * 0.01,
      ]) as [number, number];
      peor = Math.max(peor, Math.abs(g.elev[r * cols + c]! - plano(e, n)));
    }
    // Medio píxel corrido serían 0,2 m o más.
    expect(peor).toBeLessThan(0.001);
  });

  it('UN ESPEJO DE AGUA ADENTRO ALCANZA PARA NO USARLO: EL ARROYO SE CORTARÍA AHÍ', async () => {
    mundo.archivos.set(urlGem15(-30.79, -64.65), archivo({}, true));
    expect(await grillaGem15(PREDIO, 90, 90)).toBeNull();
  });

  it('SI LA CELDA NO EXISTE ES `null`; SI EL DEPÓSITO NO CONTESTA, TIRA', async () => {
    expect(await grillaGem15(PREDIO, 20, 20)).toBeNull();
    mundo.estado = 503;
    await expect(grillaGem15(PREDIO, 20, 20)).rejects.toThrow('503');
  });

  it('fuera de la cobertura ni se pregunta', async () => {
    mundo.estado = 503;
    expect(await grillaGem15([10, 85, 10.1, 85.1], 20, 20)).toBeNull();
  });

  it('si el archivo cambia de paso o de sistema, tira en vez de leer corrido', async () => {
    mundo.archivos.set(urlGem15(-30.79, -64.65), archivo({ paso: 10 }));
    await expect(grillaGem15(PREDIO, 20, 20)).rejects.toThrow('formato');
  });
});

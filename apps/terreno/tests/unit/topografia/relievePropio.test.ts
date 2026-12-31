/**
 * El relieve propio: que cada cota quede en el lugar que mide.
 *
 * Un GeoTIFF mal ubicado no falla: se dibuja. Las curvas salen prolijas, las
 * pendientes parecen las del lugar y el swale queda marcado once metros al
 * costado. Por eso la prueba no mira que «cargue» sino que la cota de cada nodo
 * sea la del terreno en ese punto, contra una superficie que se conoce de
 * antemano: un plano inclinado en las coordenadas del propio archivo, que tiene
 * que salir exacto.
 */
import { describe, expect, it } from 'vitest';
import { fromArrayBuffer, type GeoTIFF } from 'geotiff';
import proj4 from 'proj4';
import { textoDeAviso, textoDeParrafo } from '@/lib/aviso';
import { elevacionEn } from '@/lib/cutfill';
import { grillaAGeoTIFF, grillaAXYZ } from '@/lib/demExport';
import { abrirDEM, avisosDeCarga, AVISOS_DEM, type DEMImportado } from '@/lib/demImport';
import { Falla } from '@/lib/falla';
import { enderezar } from '@/lib/geotiffImport';
import { FALLAS_GEOTIFF, proj4Def, reduccionQueAlcanza, ubicarGeoTIFF } from '@/lib/geotiffUbicacion';
import { pasoEfectivoM, recuadroDelPredio, ventanaDe } from '@/lib/grillaElevacion';
import { abrir, GEOGRAFICO, PROYECTADO, type GeoTIFFDePrueba } from './_geotiff';

type Punto = { lat: number; lng: number };

const GRADO_M = 111_320;

/** Un predio rectangular de `ancho` × `alto` metros centrado en un punto. */
function predioEn(lat: number, lng: number, ancho: number, alto = ancho): Punto[] {
  const dLat = alto / 2 / GRADO_M, dLng = ancho / 2 / (GRADO_M * Math.cos(lat * Math.PI / 180));
  return [
    { lat: lat - dLat, lng: lng - dLng }, { lat: lat - dLat, lng: lng + dLng },
    { lat: lat + dLat, lng: lng + dLng }, { lat: lat + dLat, lng: lng - dLng },
  ];
}

interface Plano { archivo: GeoTIFFDePrueba; cotaEn: (p: Punto) => number }

/**
 * Un archivo de `ancho` × `alto` metros centrado en un punto, con un plano que
 * sube 4 % hacia el este y baja 2,5 % hacia el norte.
 */
function plano(epsg: number, lat: number, lng: number, opciones: {
  ancho: number; alto?: number; paso: number; mas?: Partial<GeoTIFFDePrueba>;
}): Plano {
  const { ancho, alto = ancho, paso, mas = {} } = opciones;
  const [X, Y] = proj4(proj4Def(epsg)!).forward([lng, lat]) as [number, number];
  const cols = Math.round(ancho / paso), filas = Math.round(alto / paso);
  const x0 = X - cols * paso / 2, y0 = Y + filas * paso / 2;
  const medio = mas.puntoEnElCentro ? 0 : 0.5;
  const z = (x: number, y: number) => 500 + 0.04 * (x - X) - 0.025 * (y - Y);
  const cota = (c: number, f: number) => z(x0 + (c + medio) * paso, y0 - (f + medio) * paso);
  return {
    archivo: { x0, y0, paso, ancho: cols, alto: filas, cota, claves: PROYECTADO(epsg), ...mas },
    cotaEn: p => {
      const [x, y] = proj4(proj4Def(epsg)!).forward([p.lng, p.lat]) as [number, number];
      return z(x, y);
    },
  };
}

const importar = async (archivo: GeoTIFFDePrueba, mojones: Punto[], tanda?: number) =>
  abrirDEM(await abrir(archivo), 'vuelo.tif', mojones, tanda);

/** El peor error de la grilla contra la superficie que se conoce, y cuántos nodos se miraron. */
function peorError({ grilla: g }: DEMImportado, cotaEn: (p: Punto) => number) {
  let peor = 0, nodos = 0;
  for (let r = 0; r < g.rows; r++) {
    for (let c = 0; c < g.cols; c++) {
      const e = g.elev[r * g.cols + c]!;
      if (Number.isNaN(e)) continue;
      nodos++;
      peor = Math.max(peor, Math.abs(e - cotaEn({
        lat: g.latMin + (r / (g.rows - 1)) * (g.latMax - g.latMin),
        lng: g.lngMin + (c / (g.cols - 1)) * (g.lngMax - g.lngMin),
      })));
    }
  }
  return { peor, nodos };
}

/** Lo que dijo la app cuando no pudo. */
async function falla(promesa: Promise<unknown>) {
  const e = await promesa.then(() => null, (x: unknown) => x);
  expect(e).toBeInstanceOf(Falla);
  return (e as Falla).aviso;
}

const TRASLASIERRA = [-31.93, -65.04] as const;

describe('las proyecciones que se saben leer', () => {
  // https://epsg.io/<código>.proj4, leídas el 31/12/2026. El elipsoide va aparte
  // porque se usa siempre GRS80: contra el de WGS84 es una décima de milímetro.
  it.each([
    [5343, '+proj=tmerc +lat_0=-90 +lon_0=-72 +k=1 +x_0=1500000 +y_0=0'],
    [5349, '+proj=tmerc +lat_0=-90 +lon_0=-54 +k=1 +x_0=7500000 +y_0=0'],
    [22171, '+proj=tmerc +lat_0=-90 +lon_0=-72 +k=1 +x_0=1500000 +y_0=0'],
    [22173, '+proj=tmerc +lat_0=-90 +lon_0=-66 +k=1 +x_0=3500000 +y_0=0'],
    [22177, '+proj=tmerc +lat_0=-90 +lon_0=-54 +k=1 +x_0=7500000 +y_0=0'],
    [22183, '+proj=tmerc +lat_0=-90 +lon_0=-66 +k=1 +x_0=3500000 +y_0=0'],
    [31965, '+proj=utm +zone=11'],
    [31972, '+proj=utm +zone=18'],
    [31976, '+proj=utm +zone=22'],
    [31977, '+proj=utm +zone=17 +south'],
    [31982, '+proj=utm +zone=22 +south'],
    [31985, '+proj=utm +zone=25 +south'],
    [25828, '+proj=utm +zone=28'],
    [25838, '+proj=utm +zone=38'],
    [26913, '+proj=utm +zone=13'],
    [6366, '+proj=utm +zone=11'],
    [6371, '+proj=utm +zone=16'],
    [4487, '+proj=utm +zone=14'],
    [5355, '+proj=utm +zone=20 +south'],
    [5356, '+proj=utm +zone=19 +south'],
    [5357, '+proj=utm +zone=21 +south'],
    [5361, '+proj=utm +zone=19 +south'],
    [5362, '+proj=utm +zone=18 +south'],
    [5382, '+proj=utm +zone=21 +south'],
    [5383, '+proj=utm +zone=22 +south'],
    [5387, '+proj=utm +zone=18 +south'],
    [5389, '+proj=utm +zone=19 +south'],
    [9377, '+proj=tmerc +lat_0=4 +lon_0=-73 +k=0.9992 +x_0=5000000 +y_0=2000000'],
    [3116, '+proj=tmerc +lat_0=4.59620041666667 +lon_0=-74.0775079166667 +k=1 +x_0=1000000 +y_0=1000000'],
    [3763, '+proj=tmerc +lat_0=39.6682583333333 +lon_0=-8.13310833333333 +k=1 +x_0=0 +y_0=0'],
  ])('EPSG %i es la publicada', (epsg, publicada) => {
    expect(proj4Def(epsg)).toBe(`${publicada} +ellps=GRS80 +units=m +no_defs`);
  });

  it('CAMPO INCHAUSPE SE RECHAZA: leído como si fuera POSGAR queda corrido más de cien metros', async () => {
    expect(proj4Def(22193)).toBeNull();
    expect(proj4Def(4221)).toBeNull();
    const { archivo } = plano(22173, ...TRASLASIERRA, { ancho: 400, paso: 10 });
    const aviso = await falla(importar({ ...archivo, claves: PROYECTADO(22193) }, predioEn(...TRASLASIERRA, 200)));
    expect(aviso).toEqual({ clave: FALLAS_GEOTIFF.proyeccion, datos: { epsg: '22193' } });
  });
});

describe('cada cota queda en su lugar', () => {
  it.each([
    ['UTM 20 sur', 32720, ...TRASLASIERRA],
    ['POSGAR 2007 faja 3', 5345, ...TRASLASIERRA],
    ['SIRGAS 2000 UTM 22 sur', 31982, -27.6, -49.4],
    ['México ITRF2008 UTM 14 norte', 6369, 20.6, -101.2],
    ['Portugal PT-TM06', 3763, 38.6, -8.9],
    ['UTM 32 norte', 32632, 43.4, 11.3],
  ] as const)('%s', async (_nombre, epsg, lat, lng) => {
    const { archivo, cotaEn } = plano(epsg, lat, lng, { ancho: 1400, paso: 5 });
    const dem = await importar(archivo, predioEn(lat, lng, 1000));
    const { peor, nodos } = peorError(dem, cotaEn);
    expect(nodos).toBeGreaterThan(20_000);
    // Repartido entre las esquinas, como antes, este mismo vuelo se corría hasta
    // 18 m: con 4 % de pendiente, 70 cm de cota.
    expect(peor).toBeLessThan(0.001);
    expect(dem.epsg).toBe(epsg);
  });

  it('el que viene en grados, que es como los baja casi todo el mundo', async () => {
    const [lat, lng] = TRASLASIERRA;
    const paso = 0.0001, n = 160;
    const x0 = lng - n * paso / 2, y0 = lat + n * paso / 2;
    const cotaEn = (p: Punto) => 500 + 3000 * (p.lng - lng) - 2000 * (p.lat - lat);
    const dem = await importar({
      x0, y0, paso, ancho: n, alto: n, claves: GEOGRAFICO(4326),
      cota: (c, f) => cotaEn({ lng: x0 + (c + 0.5) * paso, lat: y0 - (f + 0.5) * paso }),
    }, predioEn(lat, lng, 900));
    expect(peorError(dem, cotaEn).peor).toBeLessThan(0.001);
  });

  it('anclado en el centro del píxel y no en la esquina, como Copernicus', async () => {
    const { archivo, cotaEn } = plano(32720, ...TRASLASIERRA, { ancho: 1400, paso: 10, mas: { puntoEnElCentro: true } });
    expect(peorError(await importar(archivo, predioEn(...TRASLASIERRA, 900)), cotaEn).peor).toBeLessThan(0.001);
    // Medio píxel de diferencia se ve: 5 m sobre una pendiente de 4 %.
    const mal = { ...archivo, puntoEnElCentro: false };
    expect(peorError(await importar(mal, predioEn(...TRASLASIERRA, 900)), cotaEn).peor).toBeGreaterThan(0.05);
  });

  it('en teselas, y con el borde del archivo a mitad de una', async () => {
    const { archivo, cotaEn } = plano(5345, ...TRASLASIERRA, { ancho: 1430, paso: 5, mas: { tesela: 64 } });
    expect(peorError(await importar(archivo, predioEn(...TRASLASIERRA, 1000)), cotaEn).peor).toBeLessThan(0.001);
  });

  it('sin código EPSG, como las hojas de Uruguay: el huso y el elipsoide alcanzan', async () => {
    const { archivo, cotaEn } = plano(32721, -32.4, -56.2, { ancho: 900, paso: 5 });
    const claves = { 1024: 1, 3072: 32767, 3074: 16121, 2048: 4326 };
    expect(peorError(await importar({ ...archivo, claves }, predioEn(-32.4, -56.2, 600)), cotaEn).peor).toBeLessThan(0.001);
    // El mismo huso sin decir sobre qué elipsoide puede ser uno viejo, corrido cien metros.
    const aviso = await falla(importar({ ...archivo, claves: { 1024: 1, 3072: 32767, 3074: 16121 } }, predioEn(-32.4, -56.2, 600)));
    expect(aviso.clave).toBe(FALLAS_GEOTIFF.sin_proyeccion);
  });
});

describe('leer de a pedazos no cambia el resultado', () => {
  it('EN CASI CIEN TANDAS DA LO MISMO QUE DE UNA', async () => {
    // Una franja de norte a sur con un nodo cada 2,7 píxeles: los de la costura
    // necesitan filas de las dos tandas.
    const { archivo } = plano(32720, ...TRASLASIERRA, { ancho: 260, alto: 1500, paso: 1 });
    // Con relieve de verdad y no un plano: sobre un plano, un nodo mal puesto en
    // la costura de dos tandas pasaría sin que se note.
    const rugoso = { ...archivo, cota: (c: number, f: number) => archivo.cota(c, f) + Math.sin(c / 7) * Math.cos(f / 5) * 3 };
    const predio = predioEn(...TRASLASIERRA, 150, 1200);
    const deUna = await importar(rugoso, predio);
    const enTandas = await importar(rugoso, predio, 1);
    // Al milmillonésimo, que es lo que cambia sumar las filas desde otro origen.
    const distintos = enTandas.grilla.elev.findIndex((z, i) => {
      const otra = deUna.grilla.elev[i]!;
      return Number.isNaN(z) !== Number.isNaN(otra) || Math.abs(z - otra) > 1e-9;
    });
    expect(distintos).toBe(-1);
    expect(deUna.cobertura).toBe(1);
  });

  it('de las copias reducidas elige la más chica que alcanza, y nunca la máscara', async () => {
    const { archivo } = plano(32720, ...TRASLASIERRA, { ancho: 512, paso: 1 });
    const copia = (n: number, mascara = false) => ({ ancho: n, alto: n, cota: () => n, mascara });
    const tiff = await abrir({ ...archivo, reducidas: [copia(256), copia(128), copia(100, true), copia(64)] });
    const original = await tiff.getImage();
    const ancho = async (minimo: number) => (await reduccionQueAlcanza(tiff, original, minimo)).getWidth();
    expect(await ancho(100)).toBe(128);
    expect(await ancho(128)).toBe(128);
    expect(await ancho(200)).toBe(256);
    expect(await ancho(400)).toBe(512);
    expect(await ancho(10)).toBe(64);
  });

  it('un vuelo de 7 cm leído de su copia reducida da la misma superficie', async () => {
    // Una franja, para que el archivo de prueba sea chico: 512 nodos de largo.
    const paso = 0.07, lado = { ancho: 640, alto: 26 };
    const base = plano(32720, ...TRASLASIERRA, { ...lado, paso });
    const { ancho, alto, cota } = base.archivo;
    const mitad = { ancho: ancho >> 1, alto: alto >> 1, cota: (c: number, f: number) => cota(2 * c + 0.5, 2 * f + 0.5) };
    const dem = await importar({ ...base.archivo, reducidas: [mitad] }, predioEn(...TRASLASIERRA, 520, 4));
    expect(dem.grilla.cols).toBe(512);
    expect(peorError(dem, base.cotaEn).peor).toBeLessThan(0.001);
  });
});

describe('el detalle del archivo llega al predio', () => {
  it('DE UNA HOJA DE 10 KM SE LEE EL PREDIO, no la hoja achicada', async () => {
    const { archivo, cotaEn } = plano(32720, ...TRASLASIERRA, { ancho: 10_000, paso: 10 });
    const dem = await importar(archivo, predioEn(...TRASLASIERRA, 500));
    // Achicada entera a 512 daba una cota cada 20 m; la hoja tiene una cada 10.
    expect(pasoEfectivoM(dem.grilla)).toBeCloseTo(10, 1);
    expect(dem.grilla.cols).toBeGreaterThanOrEqual(120);
    expect(peorError(dem, cotaEn).peor).toBeLessThan(0.002);
  });

  it('usa los nodos que da el archivo, hasta 512', async () => {
    const fino = plano(32720, ...TRASLASIERRA, { ancho: 400, paso: 1 });
    const dem = await importar(fino.archivo, predioEn(...TRASLASIERRA, 300));
    expect(pasoEfectivoM(dem.grilla)).toBeCloseTo(1, 1);
    expect(avisosDeCarga(dem).map(a => a.clave)).not.toContain(AVISOS_DEM.una_de_cada);

    const grande = await importar(plano(32720, ...TRASLASIERRA, { ancho: 1500, alto: 260, paso: 1 }).archivo, predioEn(...TRASLASIERRA, 1200, 150));
    expect(Math.max(grande.grilla.cols, grande.grilla.rows)).toBe(512);
    expect(avisosDeCarga(grande).map(textoDeAviso)).toContain(
      'Es más fino de lo que entra en un terreno de este tamaño, así que se usa una cota cada 2,8 m.');
  });

  it('el pasto de un vuelo no pasa a la pendiente: un nodo es el promedio de lo que tiene adentro', async () => {
    const { archivo, cotaEn } = plano(32720, ...TRASLASIERRA, { ancho: 1500, alto: 260, paso: 1 });
    // ±15 cm sin ningún patrón, que es lo que deja un pastizal bajo.
    const ruido = (c: number, f: number) => { const s = Math.sin(c * 12.9898 + f * 78.233) * 43758.5453; return (s - Math.floor(s) - 0.5) * 0.3; };
    const dem = await importar({ ...archivo, cota: (c, f) => archivo.cota(c, f) + ruido(c, f) }, predioEn(...TRASLASIERRA, 1200, 150));
    const { grilla: g } = dem;
    let suma = 0, n = 0;
    for (let i = 0; i < g.elev.length; i++) {
      if (Number.isNaN(g.elev[i]!)) continue;
      const r = Math.floor(i / g.cols), c = i % g.cols;
      suma += (g.elev[i]! - cotaEn({
        lat: g.latMin + (r / (g.rows - 1)) * (g.latMax - g.latMin),
        lng: g.lngMin + (c / (g.cols - 1)) * (g.lngMax - g.lngMin),
      })) ** 2;
      n++;
    }
    // Un solo píxel tiene 0,3/√12 = 8,7 cm de desvío.
    expect(Math.sqrt(suma / n)).toBeLessThan(0.03);
  });
});

describe('lo que el archivo no cubre queda vacío', () => {
  const [lat, lng] = TRASLASIERRA;

  it('medio predio cubierto se dice, y la otra mitad no se inventa', async () => {
    const predio = predioEn(lat, lng, 800);
    // El archivo termina en la mitad del predio.
    const { archivo } = plano(32720, lat, lng - 0.01, { ancho: 2 * 0.01 * GRADO_M * Math.cos(lat * Math.PI / 180), alto: 1400, paso: 5 });
    const dem = await importar(archivo, predio);
    expect(dem.cobertura).toBeGreaterThan(0.47);
    expect(dem.cobertura).toBeLessThan(0.53);
    const { grilla: g } = dem;
    expect(elevacionEn(g, lat, lng - 0.003)).not.toBeNull();
    expect(elevacionEn(g, lat, lng + 0.003)).toBeNull();
    const texto = textoDeParrafo(avisosDeCarga(dem));
    expect(texto).toMatch(/Cubre el (4[7-9]|5[0-3]) % del terreno/);
  });

  it('un agujero del archivo es un agujero, lo declare o no', async () => {
    const { archivo } = plano(32720, lat, lng, { ancho: 1200, paso: 5 });
    const { ancho, alto } = archivo;
    const enElMedio = (c: number, f: number) => Math.hypot(c - ancho / 2, f - alto / 2) < 20;
    for (const [vacio, sinDato] of [[-9999, -9999], [-32767, undefined], [3.4e38, undefined], [NaN, undefined], [0, 0]] as const) {
      const dem = await importar({
        ...archivo, ...(sinDato === undefined ? {} : { sinDato }),
        cota: (c, f) => (enElMedio(c, f) ? vacio : archivo.cota(c, f)),
      }, predioEn(lat, lng, 800));
      expect(elevacionEn(dem.grilla, lat, lng), `vacío ${vacio}`).toBeNull();
      expect(dem.grilla.elev_min, `vacío ${vacio}`).toBeGreaterThan(450);
      expect(dem.grilla.elev_max, `vacío ${vacio}`).toBeLessThan(550);
      expect(dem.cobertura).toBeLessThan(0.97);
    }
  });

  it('un archivo de otro lado se rechaza, y sin mojones se acepta entero', async () => {
    const { archivo } = plano(32720, lat, lng, { ancho: 1200, paso: 5 });
    expect(await falla(importar(archivo, predioEn(lat + 0.1, lng, 500)))).toEqual({ clave: FALLAS_GEOTIFF.no_cubre });
    const suelto = await importar(archivo, []);
    expect(suelto.cobertura).toBeNull();
    expect(suelto.clave).toBe('');
    expect(await falla(importar({ ...archivo, cota: () => -9999 }, []))).toEqual({ clave: FALLAS_GEOTIFF.sin_cotas });
  });

  it('una foto no es un relieve, y se dice sin llegar a leerla', async () => {
    // Si intentara cualquier otra cosa con esta imagen, sería un TypeError.
    const foto = { getImage: async () => ({ getSamplesPerPixel: () => 4 }) } as unknown as GeoTIFF;
    const aviso = await falla(abrirDEM(foto, 'ortofoto.tif', predioEn(lat, lng, 500)));
    expect(textoDeAviso(aviso)).toBe(
      'El archivo tiene 4 bandas: parece una imagen, no un modelo de elevación. Para calcarlo de fondo usá «Importar → GeoTIFF (dron / IGN)».');
  });

  it('sin proyección no se adivina', async () => {
    const { archivo } = plano(32720, lat, lng, { ancho: 1200, paso: 5 });
    // Sin claves se lee como grados, y 200.000 no es una longitud.
    expect(await falla(importar({ ...archivo, claves: {} }, predioEn(lat, lng, 500)))).toEqual({ clave: FALLAS_GEOTIFF.sin_proyeccion });
  });
});

describe('una grilla es de un predio', () => {
  it('con los mismos mojones no se vuelve a leer; con otros, sí', async () => {
    const [lat, lng] = TRASLASIERRA;
    const { archivo, cotaEn } = plano(32720, lat, lng, { ancho: 2400, paso: 5 });
    const uno = predioEn(lat, lng, 500), otro = predioEn(lat + 0.006, lng, 700);
    const dem = await importar(archivo, uno);
    expect(await dem.paraPredio([...uno])).toBe(dem);

    const nuevo = await dem.paraPredio(otro);
    expect(nuevo.clave).not.toBe(dem.clave);
    expect(nuevo.grilla.latMin).toBeCloseTo(recuadroDelPredio(otro).latMin, 9);
    expect(peorError(nuevo, cotaEn).peor).toBeLessThan(0.001);
    // Y desde el nuevo se puede volver.
    expect((await nuevo.paraPredio(uno)).grilla.elev).toEqual(dem.grilla.elev);
    expect(await falla(dem.paraPredio(predioEn(lat + 1, lng, 500)))).toEqual({ clave: FALLAS_GEOTIFF.no_cubre });
  });
});

describe('exportar y volver a importar', () => {
  const [lat, lng] = TRASLASIERRA;
  const predio = predioEn(lat, lng, 600);
  const v = ventanaDe(recuadroDelPredio(predio), 120);
  const cotaEn = (p: Punto) => 500 + 4000 * (p.lng - lng) - 2500 * (p.lat - lat);
  const elev = new Float64Array(v.rows * v.cols);
  for (let r = 0; r < v.rows; r++) {
    for (let c = 0; c < v.cols; c++) {
      elev[r * v.cols + c] = cotaEn({
        lat: v.latMin + (r / (v.rows - 1)) * (v.latMax - v.latMin),
        lng: v.lngMin + (c / (v.cols - 1)) * (v.lngMax - v.lngMin),
      });
    }
  }
  const g = { ...v, elev, elev_min: Math.min(...elev), elev_max: Math.max(...elev) };

  it('EL RELIEVE VUELVE AL MISMO LUGAR', async () => {
    const dem = await abrirDEM(await fromArrayBuffer(grillaAGeoTIFF(g)), 'ida-y-vuelta.tif', predio);
    // El exportador escribía los nodos corridos hasta medio paso: 2,7 m acá.
    expect(peorError(dem, cotaEn).peor).toBeLessThan(0.001);
    expect(dem.cobertura).toBe(1);
  });

  it('en texto, el primer punto es la esquina noroeste y el último la sudeste', () => {
    const filas = grillaAXYZ(g).trim().split('\n').map(f => f.split(' ').map(Number));
    expect(filas).toHaveLength(v.rows * v.cols);
    for (const [fila, p] of [[filas[0]!, { lat: v.latMax, lng: v.lngMin }], [filas.at(-1)!, { lat: v.latMin, lng: v.lngMax }]] as const) {
      expect(fila[0]).toBeCloseTo(p.lng, 6);
      expect(fila[1]).toBeCloseTo(p.lat, 6);
      expect(fila[2]).toBeCloseTo(cotaEn(p), 1);
    }
  });
});

describe('la foto de fondo se endereza', () => {
  it('CADA PÍXEL QUEDA SOBRE EL PUNTO QUE FOTOGRAFIÓ', async () => {
    const [lat, lng] = TRASLASIERRA;
    const paso = 2, lado = 1000;
    const { archivo } = plano(32720, lat, lng, { ancho: lado, paso });
    const u = ubicarGeoTIFF(await (await abrir(archivo)).getImage());
    const derecha = enderezar(u, u.ancho, u.alto);

    // Así la ubica el mapa: pareja en Mercator, entre las dos esquinas.
    const m = (p: Punto) => proj4('EPSG:3857').forward([p.lng, p.lat]) as [number, number];
    const [oeste, sur] = m({ lat: u.latMin, lng: u.lngMin }), [este, norte] = m({ lat: u.latMax, lng: u.lngMax });
    const utm = proj4(proj4Def(32720)!);
    let peor = 0;
    for (const dx of [-480, -300, 0, 250, 480]) {
      for (const dy of [-480, -200, 0, 300, 480]) {
        const x = archivo.x0 + lado / 2 + dx, y = archivo.y0 - lado / 2 + dy;
        const [lngP, latP] = utm.inverse([x, y]) as [number, number];
        const [mx, my] = m({ lat: latP, lng: lngP });
        const c = Math.floor((mx - oeste) / (este - oeste) * derecha.ancho);
        const f = Math.floor((norte - my) / (norte - sur) * derecha.alto);
        const i = derecha.indices[f * derecha.ancho + c]!;
        expect(i, `${dx}, ${dy}`).toBeGreaterThanOrEqual(0);
        // Dónde cae en la foto original lo que se ve en ese punto del mapa.
        const [xf, yf] = [archivo.x0 + (i % u.ancho + 0.5) * paso, archivo.y0 - (Math.floor(i / u.ancho) + 0.5) * paso];
        peor = Math.max(peor, Math.hypot(xf - x, yf - y));
      }
    }
    // Menos de dos píxeles; pegada entre las dos esquinas eran hasta 18 m.
    expect(peor).toBeLessThan(2 * paso);
    // Girada adentro de un recuadro derecho, en las esquinas no hay foto.
    expect(derecha.indices[0]).toBe(-1);
    expect(derecha.indices.at(-1)).toBe(-1);
  });
});

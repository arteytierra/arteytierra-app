/**
 * El borde del tile de Copernicus GLO-30, y la cobertura arriba de los 60° N.
 *
 * El encargo que abrió estos tests decía que la app no tenía fuente de
 * elevación arriba de 60° N, porque SRTM llega hasta ahí. Medido contra el
 * bucket el 20/12/2026, la premisa era falsa: `/api/elevacion` no usa SRTM
 * desde que existe `lib/elevacion/`, usa Copernicus GLO-30 leído de los COGs,
 * que cubre hasta los 90°, y SRTM quedó como tercer respaldo. Las cotas que
 * faltaban salían de un relevamiento hecho contra OpenTopoData directo, que no
 * es lo que la app consulta.
 *
 * Pero la verificación destapó un bug real, que es lo que estos tests fijan:
 * **un punto que cae exactamente sobre el borde sur u oeste del tile volvía sin
 * cota**. Cada COG cubre 1°×1° y los índices de píxel van de 0 a W-1 / H-1, así
 * que un punto en el grado entero daba `py = H` o `px = W` —la fila y la
 * columna que no existen— y se descartaba como «fuera del tile». Comprobado
 * contra el bucket: (62, 125), la esquina SO del tile N62/E125 en la taiga
 * siberiana oriental, devolvía `null` cinco veces de cinco, mientras
 * (62,001, 125,001) devolvía 204 m, el centro del tile 258 m y
 * (61,999, 124,999) —ya en el tile de abajo— 215 m. La cota estaba; la perdía
 * el redondeo del borde. Con el clamp puesto, ese punto devuelve 203 m.
 *
 * Importa más de lo que parece porque **no es un problema de latitudes altas**:
 * pasa en todo grado entero, que es justo donde caen los puntos cargados a mano
 * y los centroides redondeados.
 *
 * `grilla.ts` —la que alimenta curvas de nivel, keyline y cut/fill— nunca tuvo
 * esta falla: su `muestrear` acota con `Math.min(hh - 2, …)` antes de leer la
 * banda. Era el mismo criterio escrito en dos archivos, bien en uno y mal en el
 * otro, que es una forma de falla que este repo ya conoce.
 *
 * Los tests no tocan la red: el COG viene de un `geotiff` simulado cuyo píxel
 * codifica su propia posición, así que se puede afirmar QUÉ píxel se leyó y no
 * sólo que volvió un número.
 */
import { describe, it, expect, vi } from 'vitest';

/** Tile de juguete de 4×4 sobre [125, 62] – [126, 63], como el N62/E125 real. */
const W = 4, H = 4;
const BBOX: [number, number, number, number] = [125, 62, 126, 63];
const NO_DATA = -32768;

/** El valor del píxel dice dónde está: 100 + fila*10 + columna. */
const valorDe = (x: number, y: number) => 100 + y * 10 + x;

vi.mock('geotiff', () => ({
  fromUrl: async () => ({
    getImage: async () => ({
      getBoundingBox: () => BBOX,
      getWidth: () => W,
      getHeight: () => H,
      getGDALNoData: () => NO_DATA,
      readRasters: async ({ window }: { window: [number, number, number, number] }) => {
        const [x0, y0, x1, y1] = window;
        const ww = x1 - x0, hh = y1 - y0;
        const band = new Float32Array(ww * hh);
        for (let y = 0; y < hh; y++) {
          for (let x = 0; x < ww; x++) band[y * ww + x] = valorDe(x0 + x, y0 + y);
        }
        return [band];
      },
    }),
  }),
}));

const { puntosGlo30, tileUrl, validaCota } = await import('@/lib/elevacion/glo30');
const { ATRIBUCION, ATRIBUCION_CORTA } = await import('@/lib/elevacion/atribucion');

describe('el punto que cae en el borde del tile', () => {
  it('la esquina sur-oeste exacta devuelve cota, no null', async () => {
    // El caso medido: (62, 125) daba null cinco de cinco antes del clamp.
    const [cota] = await puntosGlo30([{ lat: 62, lng: 125 }]);
    expect(cota).not.toBeNull();
    // Fila de abajo (y = H-1 = 3), columna de la izquierda (x = 0).
    expect(cota).toBe(valorDe(0, H - 1));
  });

  it('el borde norte y el este también, que son el otro extremo', async () => {
    const cotas = await puntosGlo30([
      { lat: 63, lng: 125 },   // esquina NO: fila 0, columna 0
      { lat: 63, lng: 126 },   // esquina NE: fila 0, última columna
      { lat: 62, lng: 126 },   // esquina SE: última fila, última columna
    ]);
    expect(cotas[0]).toBe(valorDe(0, 0));
    expect(cotas[1]).toBe(valorDe(W - 1, 0));
    expect(cotas[2]).toBe(valorDe(W - 1, H - 1));
  });

  it('el centro del tile no se movió: el clamp no corre los puntos de adentro', async () => {
    // La garantía de que el arreglo no desplaza lo que ya andaba bien.
    const [cota] = await puntosGlo30([{ lat: 62.5, lng: 125.5 }]);
    expect(cota).toBe(valorDe(2, 2));
  });

  it('un lote con un punto de borde y uno de adentro resuelve los dos', async () => {
    // Van juntos a propósito: comparten tile, así que comparten la ventana que
    // los envuelve, y era ahí donde el punto del borde la dejaba con alto cero
    // y se volvía sin escribir ninguno de los dos.
    const cotas = await puntosGlo30([
      { lat: 62, lng: 125 },
      { lat: 62.5, lng: 125.5 },
    ]);
    expect(cotas.every(c => c != null)).toBe(true);
  });
});

describe('el nombre del tile arriba de los 60° N', () => {
  it('nombra el tile por su esquina sur-oeste en las latitudes donde SRTM no llega', () => {
    // Las cuatro verificadas contra el bucket: las cuatro respondieron 200.
    expect(tileUrl(66.5, 145.0)).toContain('N66_00_E145');
    expect(tileUrl(64.84, -147.72)).toContain('N64_00_W148');  // Fairbanks
    expect(tileUrl(69.65, 18.96)).toContain('N69_00_E018');    // Tromsø
    expect(tileUrl(78.22, 15.63)).toContain('N78_00_E015');    // Svalbard
  });

  it('el hemisferio sur sigue bien, que es donde está el predio de control', () => {
    // El punto que el comentario de glo30.ts cita como verificación original.
    expect(tileUrl(-26.59, -65.09)).toContain('S27_00_W066');
  });

  it('el relleno a dos y tres dígitos no se come un grado', () => {
    // Un bug de padding acá manda a leer el tile equivocado y devuelve la cota
    // de otro lugar del mundo, que es peor que no devolver nada.
    expect(tileUrl(5.5, 7.5)).toContain('N05_00_E007');
    expect(tileUrl(0.5, 0.5)).toContain('N00_00_E000');
  });
});

describe('validaCota', () => {
  it('descarta el NoData declarado y deja pasar la cota real', () => {
    expect(validaCota(NO_DATA, NO_DATA)).toBeNull();
    expect(validaCota(203, NO_DATA)).toBe(203);
  });

  it('descarta lo que ningún punto de la Tierra puede medir', () => {
    // La guarda contra un NoData sin declarar, que es como el océano se cuela.
    expect(validaCota(-9999, null)).toBeNull();
    expect(validaCota(99999, null)).toBeNull();
    // Pero el punto más alto y la depresión más honda del planeta pasan.
    expect(validaCota(8849, null)).toBe(8849);
    expect(validaCota(-430, null)).toBe(-430);
  });
});

describe('la atribución de cada fuente', () => {
  it('GLO-30 y GLO-90 no se nombran igual, porque no son el mismo dato', () => {
    // El bug que motivó el arreglo de index.ts: un lote mezclado salía
    // declarado GLO-30. Si las dos etiquetas fueran iguales, declarar bien la
    // fuente no cambiaría nada de lo que el usuario lee.
    expect(ATRIBUCION_CORTA.glo30).not.toBe(ATRIBUCION_CORTA.openmeteo);
    expect(ATRIBUCION_CORTA.glo30).toContain('GLO-30');
    expect(ATRIBUCION_CORTA.openmeteo).toContain('GLO-90');
  });

  it('Copernicus exige crédito y las dos entradas lo llevan', () => {
    expect(ATRIBUCION.glo30).toMatch(/Copernicus/);
    expect(ATRIBUCION.openmeteo).toMatch(/Copernicus/);
    // Open-Meteo pide el suyo además del de Copernicus.
    expect(ATRIBUCION.openmeteo).toMatch(/Open-Meteo/);
  });

  it('toda fuente declarada tiene crédito largo y corto', () => {
    expect(Object.keys(ATRIBUCION).sort()).toEqual(Object.keys(ATRIBUCION_CORTA).sort());
    for (const [f, texto] of Object.entries(ATRIBUCION)) {
      expect(texto.length, `${f} sin crédito`).toBeGreaterThan(10);
    }
  });
});

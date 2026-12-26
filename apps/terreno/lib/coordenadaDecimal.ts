/**
 * Leer una coordenada decimal escrita a mano.
 *
 * Vive aparte de `lib/coordenadas.ts` para que la bitácora y el prediagnóstico
 * no carguen proj4: son las dos pantallas que tienen que abrir con poca señal.
 */

export interface Coordenada {
  lat: number;
  lng: number;
}

/**
 * Estricto a propósito, en dos casos que salen como un punto creíble y
 * equivocado:
 *
 * - Vacío. `Number('')` es 0, y 0°, 0° es un lugar en el Atlántico.
 * - Grados y minutos. `parseFloat("31°14' S")` es 31: otro hemisferio.
 */
function leer(texto: string): number {
  const t = texto.trim().replace(',', '.').replace(/\s*°$/, '');
  return t === '' ? NaN : Number(t);
}

export function parsearDecimal(latStr: string, lngStr: string): Coordenada | null {
  const lat = leer(latStr);
  const lng = leer(lngStr);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  if (lat < -90 || lat > 90 || lng < -180 || lng > 180) return null;
  return { lat, lng };
}

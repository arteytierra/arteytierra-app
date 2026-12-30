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

/**
 * Una línea pegada con latitud y longitud, separadas como vengan.
 *
 * La coma es la dificultad: separa las dos coordenadas o es el decimal de cada
 * una. «-31,42 -64,18» partido en todas las comas da la latitud -31 y la
 * longitud 42, que es un punto en el mar y no un error. Con un punto en la
 * línea la coma sólo puede separar; sin punto, el espacio o el punto y coma
 * separan y la coma es decimal. Lo que siga —una altura, un nombre— se ignora.
 */
export function parsearPar(linea: string): Coordenada | null {
  const l = linea.trim();
  if (l.includes('.')) {
    const [lat, lng] = l.split(/[\s,;]+/);
    return parsearDecimal(lat ?? '', lng ?? '');
  }
  const partes = l.split(/\s*;\s*|,?\s+/);
  if (partes.length > 1) return parsearDecimal(partes[0]!, partes[1]!);
  // Todo pegado con comas: «-31,-64» son dos enteros y «-31,42,-64,18», dos
  // coordenadas con decimales. Con tres pedazos no se sabe cuál es cuál.
  const c = l.split(',');
  if (c.length === 2) return parsearDecimal(c[0]!, c[1]!);
  if (c.length === 4) return parsearDecimal(`${c[0]},${c[1]}`, `${c[2]},${c[3]}`);
  return null;
}

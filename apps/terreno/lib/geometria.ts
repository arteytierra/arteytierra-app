/**
 * Cálculos geodésicos del polígono usando @turf/turf (elipsoide WGS84).
 * Los resultados son aproximaciones basadas en el elipsoide terrestre — precisión
 * adecuada para predios rurales; no reemplaza un relevamiento topográfico oficial.
 */
import type { Locale } from '@arteytierra/i18n/config';
import { formatearDecimales } from '@arteytierra/i18n/numeros';
import * as turf from '@turf/turf';
import type { Mojon } from './types';

export interface Lindero {
  desde: number;   // número del mojón de origen
  hasta: number;   // número del mojón de destino
  longitud: number; // metros
  azimut: number;   // grados 0–360 (norte = 0, este = 90)
  rumbo: string;    // cuadrante: "N 45.0° E"
}

export interface MetricasPoligono {
  area_m2: number;
  area_ha: number;
  perimetro_m: number;
  linderos: Lindero[];
}

export function calcularMetricas(mojones: Mojon[]): MetricasPoligono | null {
  if (mojones.length < 3) return null;

  // Turf espera [lng, lat]
  const coords: [number, number][] = mojones.map(m => [m.lng, m.lat]);
  const first = coords[0];
  if (!first) return null;
  coords.push(first); // cerrar polígono

  const polygon = turf.polygon([coords]);
  const area_m2 = turf.area(polygon);
  const area_ha = area_m2 / 10_000;

  let perimetro_m = 0;
  const linderos: Lindero[] = [];

  for (let i = 0; i < mojones.length; i++) {
    const j = (i + 1) % mojones.length;
    const mFrom = mojones[i];
    const mTo   = mojones[j];
    if (!mFrom || !mTo) continue;

    const from = turf.point([mFrom.lng, mFrom.lat]);
    const to   = turf.point([mTo.lng, mTo.lat]);

    const dist   = turf.distance(from, to, { units: 'meters' });
    const bear   = turf.bearing(from, to);
    const azimut = (bear + 360) % 360;

    perimetro_m += dist;
    linderos.push({
      desde: mFrom.numero,
      hasta: mTo.numero,
      longitud: dist,
      azimut,
      rumbo: azimutARumbo(azimut),
    });
  }

  return { area_m2, area_ha, perimetro_m, linderos };
}

/** El azimut dicho por cuadrante. En inglés el oeste es W: una «O» no se lee. */
export function azimutARumbo(az: number, locale?: Locale): string {
  const f = (n: number) => formatearDecimales(n, 1, locale);
  const oeste = locale === 'en' ? 'W' : 'O';
  if (az <= 90)  return `N ${f(az)}° E`;
  if (az <= 180) return `S ${f(180 - az)}° E`;
  if (az <= 270) return `S ${f(az - 180)}° ${oeste}`;
  return `N ${f(360 - az)}° ${oeste}`;
}

/**
 * Un número con la cantidad de decimales pedida y sin unidad.
 *
 * Se llamaba `numeroAR` y el nombre dejó de ser cierto: el formato ya no
 * sale de un `es-AR` escrito acá sino de `formatearDecimales`, que escribe
 * en el idioma que se le pase. Un nombre que promete castellano arriba de
 * una función que no lo promete es la clase de cosa que después nadie
 * vuelve a mirar.
 */
export function numeroConDecimales(n: number, decimales: number, locale?: Locale): string {
  return formatearDecimales(n, decimales, locale);
}

/**
 * Una distancia como se escribe en castellano: coma decimal y punto para los
 * miles.
 *
 * No es una preferencia de estilo. Con `toFixed` el perímetro salía
 * «3.669 km», y en es-AR el punto es el separador de MILES: eso se lee tres mil
 * seiscientos sesenta y nueve kilómetros. En el mismo informe, unos renglones
 * más abajo, «840.800 m²» usa el punto con su significado de miles. El mismo
 * carácter queriendo decir dos cosas distintas en la misma página es una
 * trampa, y la unidad grande es justo la que se lee mal por mil.
 */
export function formatearDistancia(metros: number, locale?: Locale): string {
  if (metros >= 1000) return `${formatearDecimales(metros / 1000, 3, locale)} km`;
  return `${formatearDecimales(metros, 1, locale)} m`;
}

/** Siempre en metros, para las tablas donde todas las filas tienen que medir igual. */
export function formatearMetros(metros: number, locale?: Locale): string {
  return `${formatearDecimales(metros, 1, locale)} m`;
}

/**
 * Una superficie en hectáreas, con dos decimales: 100 m².
 *
 * Los cuatro decimales que había —«84,0769 ha»— son un metro cuadrado de
 * precisión, y el propio anexo del informe declara esa misma superficie como
 * 84,08 ± 0,52 ha. Imprimir cuatro decimales al lado de un intervalo de media
 * hectárea es exactamente lo que ese anexo llama, textual, cifras que son
 * «ruido con aspecto de dato».
 */
export function formatearHa(hectareas: number, locale?: Locale): string {
  return `${formatearDecimales(hectareas, 2, locale)} ha`;
}

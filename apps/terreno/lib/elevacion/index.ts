/**
 * Punto de entrada de la capa de elevación. Rutea la fuente y garantiza que
 * "todo lo que consume elevación sigue funcionando": si GLO-30 falla, cae a SRTM.
 *
 * GLO-30 cubre hasta los 90° de latitud, así que el único de los tres que tiene
 * borde geográfico es SRTM, que llega a 60° N y 56° S porque hasta ahí voló el
 * transbordador. Por eso SRTM es el último respaldo y no la fuente: un predio
 * en Alaska, el norte de Escandinavia o Siberia obtiene cota por GLO-30.
 * Verificado el 20/12/2026 leyendo el píxel a 66,5° N (1.726 m), 69,65° N (6 m)
 * y 78,22° N en Svalbard (20 m), donde SRTM devuelve null en los tres.
 *
 * La fuente que se devuelve vale para TODO el lote, así que cuando el lote sale
 * mezclado se declara por la fuente más gruesa que haya entrado.
 */
import type { LatLng, ResultadoPuntos } from './tipos';
import { puntosGlo30 } from './glo30';
import { puntosOpenMeteo } from './openmeteo';
import { puntosSrtm } from './srtm';

export type { BBox, LatLng, FuenteDEM, ResultadoPuntos } from './tipos';
export type { MuestreoDEM, DiagnosticoMuestreo } from './muestreo';
export { diagnosticarMuestreo, proporcionDeMesetas, UMBRAL_MESETAS } from './muestreo';

export async function obtenerElevacionPuntos(coords: LatLng[]): Promise<ResultadoPuntos> {
  if (coords.length === 0) return { elevaciones: [], fuente: 'glo30' };

  try {
    const g = await puntosGlo30(coords);
    const faltan: number[] = [];
    g.forEach((v, i) => { if (v == null) faltan.push(i); });

    // GLO-30 cubrió al menos parte: completar huecos puntuales con los respaldos.
    if (faltan.length < coords.length) {
      let mezclado = false;
      if (faltan.length > 0) {
        try {
          const s = await puntosOpenMeteo(faltan.map(i => coords[i]!));
          faltan.forEach((i, k) => {
            if (g[i] == null && s[k] != null) { g[i] = s[k]!; mezclado = true; }
          });
        } catch { /* deja los huecos como null */ }
      }
      // Si una sola cota vino del respaldo, el conjunto se declara por el
      // respaldo. Open-Meteo sirve GLO-90, que es el mismo modelo remuestreado
      // a 90 m: devolver el lote como 'glo30' prometía 30 m sobre cotas que no
      // los tienen, y la atribución de GLO-90 además pide crédito a Open-Meteo.
      // Es el criterio que PASO_RELIEVE ya declara en palabras —«el número
      // conservador, el que se puede prometer en cualquier punto de la
      // cobertura, no el del folleto»— aplicado a un lote de fuente mixta.
      // Cuando el respaldo tampoco contesta, los huecos quedan en null y la
      // fuente sigue siendo la que sí midió.
      return { elevaciones: g, fuente: mezclado ? 'openmeteo' : 'glo30' };
    }
  } catch { /* GLO-30 completamente caído → respaldos */ }

  // GLO-30 no devolvió nada. Open-Meteo (Copernicus GLO-90, estable) antes que
  // OpenTopoData, que rate-limitea la IP compartida de Vercel.
  try {
    const om = await puntosOpenMeteo(coords);
    if (om.some(v => v != null)) return { elevaciones: om, fuente: 'openmeteo' };
  } catch { /* Open-Meteo caído → SRTM/OpenTopoData */ }

  const s = await puntosSrtm(coords);
  return { elevaciones: s, fuente: 'srtm30' };
}

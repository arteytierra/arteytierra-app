/**
 * El clima de un proyecto guardado, con las dos correcciones repuestas.
 *
 * `metadatos.clima` es el dato **crudo**, tal como vino de POWER, y es a
 * propósito: la calibración de lluvia y la corrección de temperatura por altura
 * viajan aparte y el mapa se las vuelve a aplicar al abrir el proyecto. Quien lea
 * esa sección del lado del servidor tiene que hacer lo mismo.
 *
 * El informe compartido no lo hacía, así que el único artefacto que se le entrega
 * a un tercero imprimía la lluvia de la grilla de ~50 km aunque el predio tuviera
 * un pluviómetro cargado, y la temperatura de la altura media de la celda aunque
 * el predio estuviera 400 m más abajo. En el predio de prueba eso es la diferencia
 * entre semiárido y subhúmedo.
 *
 * Vive acá y no en la página del informe porque lo leen dos: el informe y el
 * indicador de regeneración. Escrito dos veces, uno de los dos vuelve a imprimir
 * la lluvia cruda el día que cambie el otro.
 */

import {
  aplicarCalibracionPrecip, aplicarCorreccionAltura,
  type CalibracionPrecip, type DatosClima,
} from './clima';
import { migrarRadiacionClima } from './climaMigracion';
import { leerSeccion } from './informeMetadatos';
import type { DatosTopografia } from './topografia';

/**
 * El orden es el mismo que el de `useCapaClima` y no es intercambiable: el
 * balance mensual es precip − ETP y cada corrección mueve un término, así que la
 * altura tiene que ver la lluvia ya calibrada.
 */
export function climaDelProyecto(meta: Record<string, unknown>): DatosClima | undefined {
  const crudo = migrarRadiacionClima(leerSeccion<DatosClima>(meta, 'clima'));
  if (!crudo) return undefined;
  return aplicarCorreccionAltura(
    aplicarCalibracionPrecip(crudo, leerSeccion<CalibracionPrecip>(meta, 'calibracion_precip')),
    leerSeccion<DatosTopografia>(meta, 'topo')?.elev_media ?? null,
  );
}

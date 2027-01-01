/**
 * El tope de superficie de la muestra de topografía, del lado de la pantalla.
 *
 * El servidor ya lo aplica en `/api/dem` y `/api/elevacion`, y no alcanzaba: un
 * relevamiento propio se lee en el navegador y no le pregunta a nadie, y cuando
 * `/api/dem` contesta 403 `obtenerGrillaDensa` lo lee como una falla y sigue con
 * las teselas Terrarium. Por los dos caminos Semilla veía las curvas de un
 * predio de cualquier tamaño.
 *
 * Por eso el tope no mira de dónde viene la cota: se aplica a lo que ya está
 * elegido, antes de dibujarlo. Lo que se guarda con el proyecto es lo crudo, así
 * quien baja de plan no pierde el relieve que tenía: deja de verlo.
 */
import { featureDeTab, type Feature } from '@/lib/entitlements';

/** El relieve que se puede usar: el que haya, o ninguno si el predio pasa el tope. */
export function relieveDeLaMuestra<T>(topoBloqueada: boolean, relieve: T | null): T | null {
  return topoBloqueada ? null : relieve;
}

/** Qué función nombra el candado del panel: en topografía puede ser el tamaño y no el plan. */
export function candadoDelPanel(tab: string, topoBloqueada: boolean): Feature | null {
  return tab === 'topo' && topoBloqueada ? 'analisis.topo_sin_limite' : featureDeTab(tab);
}

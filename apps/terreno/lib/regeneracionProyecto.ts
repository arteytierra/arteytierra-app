/**
 * Lo que el indicador de regeneración necesita de un proyecto guardado.
 *
 * Lo arma el servidor —`app/api/regeneracion/route.ts`— y al navegador le llega
 * una docena de números. La alternativa era mandarle `metadatos` entero, que trae
 * las grillas de relieve y las series de clima, a una pantalla que está hecha para
 * abrirse en el campo con una barra de señal.
 *
 * Cada parte se lee con su guardia y puede faltar por separado. Lo que falta va
 * como `null` y el indicador dice qué análisis hay que correr: no se rellena.
 */

import type { CarbonoResumen } from './carbono';
import type { Extremos } from './climaExtremos';
import { climaDelProyecto } from './climaProyecto';
import type { GrupoHidro } from './cuenca';
import { calcularMetricas } from './geometria';
import { leerLista, leerSeccion, type Forma } from './informeMetadatos';
import { PERIODO_TORMENTA, type DatosDelProyecto } from './regeneracion';
import { TIPOS_FUENTE, volumenUtil_m3, type FuenteAgua } from './reservaPredio';
import type { DatosSuelo } from './suelos';
import type { Mojon } from './types';

/** Lo mínimo para sumar una fuente. `volumenUtil_m3` ya se defiende de lo demás. */
const FUENTE: Forma = { exige: { tipo: 'texto' } };

const esGrupo = (g: string | undefined): g is GrupoHidro =>
  g === 'A' || g === 'B' || g === 'C' || g === 'D';

function reservaUtil_m3(meta: Record<string, unknown>): number {
  const reserva = meta['reserva'] as { fuentes?: unknown } | null | undefined;
  return (leerLista<FuenteAgua>(reserva?.fuentes, FUENTE) ?? [])
    .filter((f) => f.tipo in TIPOS_FUENTE)
    .reduce((suma, f) => suma + volumenUtil_m3(f), 0);
}

export function datosDelProyecto(
  mojones: Mojon[], meta: Record<string, unknown>,
): DatosDelProyecto {
  const clima = climaDelProyecto(meta);
  const suelo = leerSeccion<DatosSuelo>(meta, 'suelo');
  const carbono = leerSeccion<CarbonoResumen>(meta, 'carbono');
  // La tormenta sale de la serie cruda aunque la lluvia esté calibrada: es lo que
  // hace el resto de la app, y el porqué está en `lib/climaCalibracionSerie.ts`.
  const tormenta = leerSeccion<Extremos>(meta, 'extremos')?.tormenta.recurrencias
    .find((r) => r.periodo_retorno === PERIODO_TORMENTA)?.mm ?? null;
  const grupo = suelo?.grupo_hidro.grupo;

  return {
    area_ha: calcularMetricas(mojones)?.area_ha ?? null,
    lluvia_anual_mm: clima?.precip_anual_mm ?? null,
    aridez: clima && clima.etp_anual_mm > 0 ? clima.precip_anual_mm / clima.etp_anual_mm : null,
    tormenta_mm: tormenta !== null && tormenta > 0 ? tormenta : null,
    grupo: esGrupo(grupo) ? grupo : null,
    se_agrieta: !!suelo?.expansivo,
    reserva_m3: reservaUtil_m3(meta),
    carbono: carbono
      ? {
        stock_tCO2e_ha: carbono.stock_suelo_tCO2e_ha,
        captura_tCO2e_anio: carbono.captura_anual_tCO2e,
        cota_superior: !!carbono.cota_superior,
      }
      : null,
  };
}

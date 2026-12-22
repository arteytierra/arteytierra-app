import { ACEQUIA_APP_URL } from './app-url';
import type { RespuestaPrediagnostico } from '@arteytierra/types/prediagnostico';

/**
 * El prediagnóstico hídrico, pedido desde el servidor de arteytierra.org.
 *
 * Quien lo calcula es acequia: el motor, las fuentes y los avisos viven en
 * `apps/terreno/lib/prediagnostico.ts` y se sirven por `/api/prediagnostico`.
 * Acá no se calcula nada ni se vuelve a escribir un número — si este archivo
 * tuviera su propia cuenta, el sitio y la app podrían decir cosas distintas del
 * mismo predio, que es exactamente lo que pasó con el catálogo de planes.
 *
 * ## Por qué desde el servidor y no desde el navegador
 *
 * Tres razones, en orden:
 *
 * 1. **El resultado queda en el HTML.** Es una página que tiene que servir para
 *    que la encuentren, y un número que aparece después, por JavaScript, no lo
 *    lee ningún buscador.
 * 2. **Funciona sin JavaScript.** El formulario es un `form` con `method=get`:
 *    se elige el lugar, se manda, y la página siguiente ya trae la respuesta.
 * 3. **Se puede guardar.** Con los parámetros en la dirección, Next guarda la
 *    respuesta por URL durante un día, así que dos personas que pregunten por
 *    el mismo punto la misma semana cuestan una sola consulta.
 *
 * Nada de esto pasa por una clave: las dos rutas de acequia que se usan acá
 * —el buscador de lugares y el prediagnóstico— son públicas a propósito y se
 * cuidan con un límite por IP.
 */

/** Un día. Es climatología de cuarenta años: no cambia de un día para el otro. */
const REVALIDAR_S = 86_400;

export interface LugarEncontrado {
  nombre: string;
  lat: number;
  lng: number;
}

export type ResultadoBusqueda =
  | { ok: true; lugares: LugarEncontrado[] }
  | { ok: false; error: string };

export type ResultadoPrediagnostico =
  | { ok: true; datos: RespuestaPrediagnostico }
  | { ok: false; error: string };

/**
 * Busca un lugar por nombre con el mismo buscador que usa el mapa de acequia
 * (Nominatim, por el proxy de la app, que es quien cumple su política de uso).
 *
 * Nunca elige por su cuenta entre varias coincidencias: devuelve la lista y la
 * página la muestra. «San José» hay muchos, y resolver el primero en silencio
 * sería contestar por un predio que no es.
 */
export async function buscarLugar(consulta: string): Promise<ResultadoBusqueda> {
  const q = consulta.trim();
  if (q.length < 3) return { ok: true, lugares: [] };

  try {
    const r = await fetch(
      `${ACEQUIA_APP_URL}/api/geocoder?q=${encodeURIComponent(q)}`,
      { next: { revalidate: REVALIDAR_S } },
    );
    const j = await r.json() as { resultados?: LugarEncontrado[]; error?: string };
    if (j.error) return { ok: false, error: j.error };
    return { ok: true, lugares: j.resultados ?? [] };
  } catch {
    return {
      ok: false,
      error: 'No se pudo buscar el lugar. Probá de nuevo o escribí las coordenadas.',
    };
  }
}

/**
 * Pide el prediagnóstico de un punto.
 *
 * Va por `GET` y no por `POST` para que Next pueda guardarlo por dirección; la
 * ruta de acequia ofrece las dos puertas y explica ahí por qué.
 */
export async function pedirPrediagnostico(
  lat: number,
  lng: number,
  superficieHa: number,
): Promise<ResultadoPrediagnostico> {
  const url = `${ACEQUIA_APP_URL}/api/prediagnostico`
    + `?lat=${lat}&lng=${lng}&superficie_ha=${superficieHa}`;

  try {
    const r = await fetch(url, { next: { revalidate: REVALIDAR_S } });
    const j = await r.json() as RespuestaPrediagnostico & { error?: string };
    if (!r.ok || j.error) {
      return {
        ok: false,
        error: j.error ?? `acequia respondió ${r.status}. Reintentá en unos segundos.`,
      };
    }
    return { ok: true, datos: j };
  } catch {
    return {
      ok: false,
      error: 'No se pudo calcular el prediagnóstico. Reintentá en unos segundos.',
    };
  }
}

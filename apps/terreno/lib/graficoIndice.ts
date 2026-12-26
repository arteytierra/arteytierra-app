import type { Locale } from '@arteytierra/i18n/config';
import { formatearNumero } from '@arteytierra/i18n/numeros';

/**
 * El gráfico de un índice, sin dibujar: el eje, los tramos seguidos y cómo se
 * escribe un valor.
 *
 * Es puro para poder probarlo. Lo usan `components/BandaAnual.tsx` y la tabla
 * que lleva al lado, que tienen que escribir el mismo número igual.
 */

/** Dos decimales, sin el «-0,00» que deja un valor apenas negativo. */
export function escribirIndice(v: number, locale?: Locale): string {
  return formatearNumero(Math.round(v * 100) / 100 || 0, locale, { decimales: 2 });
}

export interface Dominio {
  desde: number;
  hasta: number;
  marcas: number[];
}

/**
 * Cuánto abarca el eje como mínimo, en décimas del índice.
 *
 * Sin un mínimo, un año sin novedades se estira hasta llenar el gráfico y dos
 * centésimas —menos de lo que el índice distingue— se ven como un derrumbe.
 */
const DECIMAS_MINIMAS = 4;

/** El eje de un índice que va de −1 a 1: décimas enteras, con aire arriba y abajo. */
export function dominioIndice(valores: readonly number[]): Dominio {
  const finitos = valores.filter((v) => Number.isFinite(v));
  if (finitos.length === 0) return { desde: 0, hasta: 1, marcas: [0, 0.2, 0.4, 0.6, 0.8, 1] };

  let a = Math.max(-10, Math.floor(Math.min(...finitos) * 10 + 1e-9));
  let b = Math.min(10, Math.ceil(Math.max(...finitos) * 10 - 1e-9));
  for (let arriba = true; b - a < DECIMAS_MINIMAS; arriba = !arriba) {
    if ((arriba && b < 10) || a <= -10) b += 1;
    else a -= 1;
  }
  const paso = b - a > 5 ? 2 : 1;
  if (paso === 2) {
    a = 2 * Math.floor(a / 2);
    b = 2 * Math.ceil(b / 2);
  }
  const marcas: number[] = [];
  for (let d = a; d <= b; d += paso) marcas.push(d / 10);
  return { desde: a / 10, hasta: b / 10, marcas };
}

export interface RotuloDelEje {
  /** Qué punto rotula. */
  i: number;
  /** El año, si va debajo de este mes. */
  anio: string | null;
}

/**
 * Qué meses se escriben al pie y debajo de cuál va el año.
 *
 * En una pantalla angosta entra uno de cada dos, contando desde el último, que
 * es el que se está leyendo. El año va debajo del primer mes **escrito** de cada
 * año: colgado de uno que no se muestra queda un 2026 suelto que no se sabe de
 * qué es. El del primer tramo se calla si quedaría pegado al siguiente.
 */
export function rotulosDelEje(meses: readonly string[], angosto: boolean): RotuloDelEje[] {
  const visibles = meses
    .map((mes, i) => ({ i, anio: mes.slice(0, 4) }))
    .filter(({ i }) => !angosto || (meses.length - 1 - i) % 2 === 0);
  const empieza = visibles.map((v, k) => k === 0 || visibles[k - 1]!.anio !== v.anio);
  const segundo = empieza.indexOf(true, 1);
  return visibles.map((v, k) => ({
    i: v.i,
    anio: empieza[k] && !(k === 0 && segundo > 0 && segundo < 2) ? v.anio : null,
  }));
}

/**
 * Los índices seguidos que tienen dato, agrupados.
 *
 * Donde falta un mes la línea se corta: unir los dos lados sería dibujar una
 * medición que no se hizo.
 */
export function tramosSeguidos(cuantos: number, tiene: (i: number) => boolean): number[][] {
  const tramos: number[][] = [];
  let actual: number[] = [];
  for (let i = 0; i < cuantos; i++) {
    if (tiene(i)) {
      actual.push(i);
    } else if (actual.length) {
      tramos.push(actual);
      actual = [];
    }
  }
  if (actual.length) tramos.push(actual);
  return tramos;
}

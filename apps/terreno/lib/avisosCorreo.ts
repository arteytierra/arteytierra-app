/**
 * Avisos por correo antes de una tormenta: qué se manda y cuándo.
 *
 * `lib/pronostico.ts` decide si una lluvia es grande **en ese punto**. Este
 * módulo decide lo que le falta para ser un correo: con cuántos días de
 * anticipación, y si ya se avisó.
 *
 * ## Cómo viaja un aviso
 *
 * 1. Quien quiere que le avisen lo prende en `/bitacora`, predio por predio. Eso
 *    guarda una fila en `terreno.avisos_correo` con el punto y dos números de su
 *    climatología. Sin fila no hay correo: es el consentimiento.
 * 2. Una vez por día la tarea `acequia-avisos-lluvia` —que corre en
 *    arteytierra.org, donde están los horarios y el correo— le pregunta a
 *    `/api/avisos-correo`.
 * 3. Acá se mira el pronóstico de cada predio y se contesta qué hay que avisar.
 * 4. La tarea manda, y recién con el correo afuera anota qué se avisó y la hora
 *    de la revisión.
 *
 * ## Por qué se guardan dos lluvias y no se vuelve a pedir la serie
 *
 * Decidir si una lluvia es grande pide la serie de 35 años del punto, y esa sale
 * de la API gratuita de Open-Meteo, que no admite uso comercial
 * (`_research/fuentes-suelo-clima/global/open-meteo-licencia.md`). Una tarea
 * diaria la pediría sola, para siempre. No hace falta: la serie es de años
 * cerrados y no cambia, así que alcanza con guardar las lluvias de 2 y de 100
 * años cuando se prende el aviso, que son los dos números con los que
 * `parametrosGumbel` recupera la curva entera.
 *
 * ## Dónde falla esto
 *
 * Un servicio que avisa y deja de andar no se nota: alguien cree que está
 * cubierto y no le llega nada. Por eso la hora de la última revisión es parte de
 * lo que se muestra, y cuando pasan dos días sin revisar la pantalla lo dice.
 */
import type { ClaseDeLluvia } from '@arteytierra/config/avisos-lluvia';
import {
  avisoDeLluvia, desfasePorLongitud, diaLocal, pronosticoHabilitado,
  RETORNO_MINIMO_ANIOS, RETORNO_TOPE_ANIOS,
  type AvisoDeLluvia, type DiaPronosticado,
} from './pronostico';
import type { TormentaDiseno } from './climaExtremos';

/**
 * Las dos banderas, y las dos fallan cerradas.
 *
 * Sin `PRONOSTICO_ENABLED` no hay pronóstico que mirar. La propia existe aparte
 * porque mandarle un correo a alguien es otra decisión que mostrarle un número.
 */
export function avisosCorreoHabilitados(): boolean {
  return pronosticoHabilitado() && process.env.AVISOS_CORREO_ENABLED === 'true';
}

/**
 * Con cuántos días de anticipación se avisa.
 *
 * Es criterio de esta app y no sale de una publicación: alcanza para organizar
 * el viaje o tapar un movimiento de tierra, y más lejos el pronóstico de lluvia
 * cambia tanto de un día al otro que el correo se desmentiría solo.
 */
export const DIAS_DE_ANTICIPACION = 3;

/**
 * Cuánto se puede correr el predio antes de que sus dos lluvias dejen de valer.
 *
 * Un décimo de grado, unos 11 km: la celda más fina de la serie de la que
 * salieron. Mover un mojón corre el punto unos cientos de metros y no cambia
 * nada; volver a dibujar el predio en otra provincia, sí.
 */
export const CORRIMIENTO_MAXIMO_GRADOS = 0.1;

/**
 * Cuándo deja de poder decirse que un predio está cubierto.
 *
 * La tarea corre una vez por día en algún momento de la hora pedida, así que
 * entre dos corridas pasan hasta 25 horas. Más de 50 es que faltaron dos.
 */
export const HORAS_SIN_REVISAR = 50;

/** De la helada no se manda correo: donde hiela, hiela todas las noches. */
export const GRAVEDAD: Readonly<Record<ClaseDeLluvia, number>> = {
  lluvia: 1, lluvia_fuerte: 2, lluvia_extrema: 3,
};

/** Lo que se le guarda a un predio cuando se prende el aviso. */
export interface UmbralesDeLluvia {
  /** La lluvia diaria que en ese punto vuelve cada 2 años. Desde ahí se avisa. */
  lluvia_t2_mm: number;
  /** La que vuelve cada 100, que es el tope del ajuste. */
  lluvia_t100_mm: number;
}

/** `null` si a la serie del punto le faltan los dos bordes de la curva. */
export function umbralesDe(t: Pick<TormentaDiseno, 'recurrencias'>): UmbralesDeLluvia | null {
  const de = (T: number) => t.recurrencias.find(r => r.periodo_retorno === T)?.mm;
  const t2 = de(RETORNO_MINIMO_ANIOS);
  const t100 = de(RETORNO_TOPE_ANIOS);
  return t2 && t100 && t100 > t2 ? { lluvia_t2_mm: t2, lluvia_t100_mm: t100 } : null;
}

/** Si el predio sigue donde estaba cuando se guardaron sus dos lluvias. */
export function sigueEnSuLugar(
  guardado: { lat: number; lng: number }, hoy: { lat: number; lng: number },
): boolean {
  return Math.abs(guardado.lat - hoy.lat) <= CORRIMIENTO_MAXIMO_GRADOS
    && Math.abs(guardado.lng - hoy.lng) <= CORRIMIENTO_MAXIMO_GRADOS;
}

/** Los dos números guardados, otra vez con la forma que lee el motor. */
const curvaDe = (u: UmbralesDeLluvia): Pick<TormentaDiseno, 'recurrencias'> => ({
  recurrencias: [
    { periodo_retorno: RETORNO_MINIMO_ANIOS, mm: u.lluvia_t2_mm },
    { periodo_retorno: RETORNO_TOPE_ANIOS, mm: u.lluvia_t100_mm },
  ],
});

/** Qué día es allá, con el mismo reloj solar con el que se arma el pronóstico. */
export function hoyEn(lng: number, ahora: Date): string {
  return diaLocal(ahora.toISOString(), desfasePorLongitud(lng));
}

function sumarDias(fecha: string, dias: number): string {
  return new Date(Date.parse(`${fecha}T12:00:00Z`) + dias * 86_400_000).toISOString().slice(0, 10);
}

/**
 * Lo que hay que avisar de un predio, sin repetir lo ya avisado.
 *
 * Una tormenta se avisa una sola vez, salvo que empeore: si el lunes se esperaba
 * la lluvia que vuelve cada 3 años y el martes la que vuelve cada 30, es otra
 * noticia. Si afloja no se manda nada, y por eso el correo dice que antes de
 * salir hay que volver a mirar.
 */
export function avisosPorMandar({
  dias, umbrales, hoy, enviados,
}: {
  dias: readonly DiaPronosticado[];
  umbrales: UmbralesDeLluvia;
  hoy: string;
  enviados: readonly { fecha: string; clase: ClaseDeLluvia }[];
}): AvisoDeLluvia[] {
  const hasta = sumarDias(hoy, DIAS_DE_ANTICIPACION);
  const curva = curvaDe(umbrales);

  return dias
    .filter(d => d.fecha >= hoy && d.fecha <= hasta)
    .map(d => avisoDeLluvia(d, curva))
    .filter(a => a !== null)
    .filter(a => {
      const yaDicho = enviados.filter(e => e.fecha === a.fecha).map(e => GRAVEDAD[e.clase]);
      return GRAVEDAD[a.clase] > Math.max(0, ...yaDicho);
    });
}

/**
 * Si se puede decir que el predio está cubierto.
 *
 * Cuenta desde que se prendió mientras no haya una primera revisión: recién
 * prendido no es una falla, y dos días después sin ninguna sí.
 */
export function estaAlDia(
  a: { activado_en: string; revisado_en: string | null }, ahora = Date.now(),
): boolean {
  const desde = Date.parse(a.revisado_en ?? a.activado_en);
  return Number.isFinite(desde) && ahora - desde <= HORAS_SIN_REVISAR * 3_600_000;
}

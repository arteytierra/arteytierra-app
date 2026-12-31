import { oracion, type Aviso } from './aviso';

/**
 * Un error que sabe decirse en el idioma de quien lo lee.
 *
 * Un `Error` común lleva un texto ya cerrado: «El servicio de suelo no respondió
 * (503)». Con el código adentro no hay clave que buscar en el catálogo, y la
 * pantalla que lo atrapa —que es la que sabe el idioma— ya no puede hacer nada.
 * Éste lleva el aviso sin cerrar, y además el texto en castellano, que es lo que
 * lee quien mira la consola.
 */
export class Falla extends Error {
  readonly aviso: Aviso;

  constructor(aviso: Aviso) {
    super(oracion(aviso));
    this.name = 'Falla';
    this.aviso = aviso;
  }
}

/** Lo que se dice cuando el pedido ni siquiera volvió. */
export const FALLAS_DE_RED = {
  sin_conexion: 'No hubo respuesta. Revisá la conexión y probá de nuevo.',
  demora: 'La consulta tardó demasiado. Probá de nuevo en unos segundos.',
} as const;

/**
 * Lo que se le muestra a alguien de un error atrapado.
 *
 * Los dos que arma el navegador se traducen acá, porque los escribe en inglés y
 * cada uno a su manera: sin señal en el campo, Chrome dice «Failed to fetch»,
 * Firefox «NetworkError when attempting to fetch resource» y Safari «Load
 * failed». El resto de los mensajes ajenos —la base, una ruta que ya contestó en
 * el idioma de quien pregunta— pasa tal cual: el catálogo no los tiene y el
 * traductor devuelve lo mismo que recibió.
 *
 * @param sino Lo que se dice cuando el error no trae nada que decir.
 */
export function avisoDeFalla(e: unknown, sino: string): Aviso {
  if (e instanceof Falla) return e.aviso;
  // Los errores de Supabase no son `Error`: son un objeto con `message`.
  const { name, message } = (e ?? {}) as { name?: unknown; message?: unknown };
  if (name === 'TimeoutError' || name === 'AbortError') return { clave: FALLAS_DE_RED.demora };
  if (typeof message !== 'string' || !message) return { clave: sino };
  if (/^TypeError\b/.test(String(name)) && /fetch|network|load failed/i.test(message)) {
    return { clave: FALLAS_DE_RED.sin_conexion };
  }
  return { clave: message };
}

/**
 * Lo mismo, cuando lo que falló fue leer un archivo. Los mensajes de la
 * biblioteca que lo abre vienen en inglés y hablan de bytes, así que de un error
 * que no sea nuestro sólo se dice `sino`.
 */
export function avisoDeArchivo(e: unknown, sino: string): Aviso {
  return e instanceof Falla ? e.aviso : { clave: sino };
}

/** Lo que se dice cuando la ruta de relieve no explica por qué falló. */
export const FALLAS_RELIEVE = {
  sin_respuesta: 'El servicio de relieve no contestó. Probá de nuevo en unos minutos.',
  demora: 'Pasaron 30 segundos sin respuesta. Intentá de nuevo.',
  sin_conexion: 'No se pudo consultar el relieve. Revisá la conexión y probá de nuevo.',
  sin_dato: 'Sin datos de elevación válidos.',
} as const;

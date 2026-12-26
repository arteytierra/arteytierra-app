/**
 * La firma de un pedido entre nuestras dos apps.
 *
 * El sitio tiene los horarios y el correo; acequia tiene los motores. Cuando la
 * tarea de los avisos de lluvia le pregunta a acequia qué hay que avisar, la
 * respuesta lleva predios de otra gente: no la puede pedir cualquiera, y no hay
 * sesión de nadie del otro lado.
 *
 * Se firma con la service-role key, que los dos proyectos ya tienen, así no hay
 * una variable más que cargar ni dos valores que puedan no coincidir. **La clave
 * no viaja**: viaja un HMAC-SHA256 del destino y de la hora, que vence a los
 * cinco minutos y del que la clave no se puede sacar.
 *
 * Vive acá porque los dos lados tienen que escribir exactamente el mismo
 * mensaje. Con una copia en cada app, el día que difieran la tarea deja de
 * correr y lo único que se ve es un 401.
 */
import { igualesEnTiempoConstante, limpio } from './porton';

/** En qué cabecera viaja. */
export const CABECERA_FIRMA = 'x-firma-interna';

/** Cuánto vale, para los dos lados: los relojes de dos servidores no coinciden. */
export const FIRMA_VIGENCIA_MS = 5 * 60_000;

async function hmac(secreto: string, mensaje: string): Promise<string> {
  const texto = new TextEncoder();
  const clave = await crypto.subtle.importKey(
    'raw', texto.encode(secreto), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'],
  );
  const firma = await crypto.subtle.sign('HMAC', clave, texto.encode(mensaje));
  return [...new Uint8Array(firma)].map(b => b.toString(16).padStart(2, '0')).join('');
}

/** El destino va adentro: una firma para una ruta no abre otra. */
const mensaje = (ruta: string, momento: string) => `interno-v1:${ruta}:${momento}`;

/** `null` si falta el secreto: sin él no hay nada que valga la pena mandar. */
export async function firmarPedido(
  ruta: string, secreto: string | null | undefined, ahora = Date.now(),
): Promise<string | null> {
  const clave = limpio(secreto);
  if (!clave) return null;
  const momento = String(ahora);
  return `${momento}.${await hmac(clave, mensaje(ruta, momento))}`;
}

/** Sin secreto de este lado no vale ninguna: no se puede comprobar. */
export async function firmaValida(
  firma: string | null | undefined, ruta: string, secreto: string | null | undefined,
  ahora = Date.now(),
): Promise<boolean> {
  const clave = limpio(secreto);
  const partes = /^(\d{13})\.([0-9a-f]{64})$/.exec(firma ?? '');
  if (!clave || !partes) return false;
  const [, momento = '', dada = ''] = partes;
  if (Math.abs(ahora - Number(momento)) > FIRMA_VIGENCIA_MS) return false;
  return igualesEnTiempoConstante(dada, await hmac(clave, mensaje(ruta, momento)));
}

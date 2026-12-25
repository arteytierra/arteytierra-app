import 'server-only';

/**
 * El interruptor del chat del sitio.
 *
 * Vive solo, en su propio archivo, porque lo miran dos lugares: la ruta
 * `/api/chat`, que gasta plata, y el layout, que decide si montar la burbuja.
 * Repetir la condición en los dos era pedir que algún día una dijera 'true' y
 * la otra `!== 'false'`, que es exactamente el error que el bot de Meta ya tuvo
 * y que lo dejaba hablándoles a los clientes sin que nadie lo hubiera decidido.
 *
 * Falla cerrada: la variable ausente, vacía o con cualquier otra cosa deja el
 * chat apagado. Hay que escribir 'true'.
 *
 * Es propia y no `BOT_ENABLED` a propósito: prender el bot de WhatsApp no tiene
 * por qué poner a hablar un chat público en la portada, ni al revés.
 */
export function chatSitioHabilitado(): boolean {
  return process.env.CHAT_SITIO_ENABLED === 'true';
}

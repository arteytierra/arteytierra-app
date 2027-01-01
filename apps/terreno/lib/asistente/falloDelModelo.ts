import { esFallaDeConfiguracion } from '@arteytierra/ia/claude';
import type { Decir } from '@/lib/idiomaRuta';

/**
 * Qué se le dice a quien preguntó cuando el modelo no contestó.
 *
 * Lo usan las dos rutas, la del asistente y la de la guía. Son dos mensajes
 * porque son dos cosas: un tropiezo se arregla reintentando y una clave vencida
 * no. El 01/01/2027 la clave caducó y la pantalla decía «Probá de nuevo»: se
 * probó tres veces, que fueron tres llamadas fallidas y tres códigos para el
 * mismo problema.
 *
 * El detalle va al log de Vercel y no al cliente: el mensaje de la API puede
 * traer fragmentos de la configuración. Por lo mismo el texto no dice qué falla.
 *
 * Los dos van con 502. Un 503 le dice a la pantalla que el asistente está
 * apagado: lo esconde, y se pierden el mensaje y el código.
 */
export function falloDelModelo(e: unknown, ruta: 'asistente' | 'guia'): { decir: Decir; status: 502 } {
  const ref = Math.random().toString(36).slice(2, 8).toUpperCase();
  console.error(`[${ruta} ${ref}]`, e);
  if (esFallaDeConfiguracion(e)) {
    return {
      status: 502,
      decir: t => t('El asistente está fuera de servicio. Avisanos con el código {codigo}.', { codigo: ref }),
    };
  }
  return {
    status: 502,
    decir: t => t('No se pudo responder ahora. Probá de nuevo; si sigue pasando, avisanos con el código {codigo}.', { codigo: ref }),
  };
}

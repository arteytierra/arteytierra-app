/**
 * Lo que se dicen las dos apps sobre los avisos de lluvia.
 *
 * La tarea corre en el sitio, que tiene los horarios y el correo. Acequia tiene
 * el pronóstico y sabe qué lluvia es grande en cada predio. El sitio pregunta en
 * `RUTA_AVISOS`, con el pedido firmado (`firma-interna.ts`), y manda lo que
 * acequia le conteste, con las oraciones ya escritas.
 *
 * Vive acá porque ninguna de las dos puede importar de la otra. Con el tipo
 * escrito dos veces, un campo renombrado de un lado llega `undefined` al otro y
 * el correo sale con un hueco.
 */

/** La ruta de acequia. Va adentro de la firma: una firma para ésta no abre otra. */
export const RUTA_AVISOS = '/api/avisos-correo';

export type ClaseDeLluvia = 'lluvia' | 'lluvia_fuerte' | 'lluvia_extrema';

export interface AvisoDeLluviaPorMandar {
  /** El día de la lluvia, `YYYY-MM-DD`. */
  fecha: string;
  /** El mismo día, para leer: «mié 30 dic». */
  dia: string;
  clase: ClaseDeLluvia;
  aviso: string;
}

export interface PredioRevisado {
  proyecto_id: string;
  user_id: string;
  nombre: string;
  /**
   * - `revisado`: se miró el pronóstico. Puede no haber nada que avisar.
   * - `sin_pronostico`: el servicio no contestó. Mañana se vuelve a intentar.
   * - `mudado`: el predio ya no está donde se calculó qué lluvia es grande. Se
   *   arregla solo cuando su dueño abre la bitácora, así que no es una falla.
   */
  estado: 'revisado' | 'sin_pronostico' | 'mudado';
  avisos: AvisoDeLluviaPorMandar[];
}

export type RespuestaDeAvisos =
  | { habilitado: false }
  | {
      habilitado: true;
      /** Qué conviene ir a mirar. Es el mismo consejo para cualquier lluvia. */
      mirar: string;
      /**
       * La que exige la licencia del pronóstico: tiene que ir en el correo, tal
       * cual. Es un párrafo entero, con su punto final.
       */
      atribucion: string;
      predios: PredioRevisado[];
      /** Los que no entraron en esta corrida. */
      quedan: number;
    };

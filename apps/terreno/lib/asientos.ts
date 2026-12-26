import { ACEQUIA_PLANS } from '@arteytierra/config/acequia';
import type { Aviso } from './aviso';

/**
 * Los asientos del plan Estudio: el dominio, sin red y sin base.
 *
 * ## Qué es un asiento
 *
 * Estudio incluye cinco cuentas **independientes**, cada una con su propio tope
 * de proyectos. No son cinco personas editando el mismo predio: un asiento no
 * da acceso a ningún proyecto ajeno. Por eso acá no hay roles ni permisos, y
 * por eso tampoco hace falta decidir «qué ve y qué edita una cuenta invitada»:
 * ve lo suyo, como cualquier otra cuenta.
 *
 * Esa forma estaba decidida en el catálogo desde que el plan existe
 * (`seats: 5`, con el comentario que lo dice). Lo que faltaba era
 * implementarla: hasta hoy las cinco cuentas se daban de alta a mano.
 *
 * ## El titular es uno de los cinco
 *
 * Por eso invita cuatro, y el número no se escribe a mano en ningún lado: sale
 * de `seats - 1`. El trigger `terreno.limite_asientos()` (migración 0069) lo
 * repite con un literal, porque el SQL no puede importar el catálogo, y hay un
 * test que compara los dos.
 *
 * ## Qué se rompe si cambia
 *
 * Subir `seats` del catálogo sube solo el tope del lado del servidor y de la
 * UI, pero NO el del trigger: hay que tocar la migración también, y el test de
 * `tests/unit/planes/asientos.test.ts` es el que avisa.
 */

/** Cuántas cuentas puede invitar el titular de un Estudio.
 *
 *  `seats` cuenta cuentas, no invitaciones, y la del titular es una de ellas.
 *  Restarle uno acá es lo que hace que «cinco cuentas» en la vidriera y
 *  «cuatro invitaciones» en la pantalla sean el mismo número. */
export const ASIENTOS_POR_ESTUDIO = ACEQUIA_PLANS.estudio.seats - 1;

/** Una fila de `terreno.asientos` como la lee la pantalla del titular. */
export interface Asiento {
  id: string;
  email: string;
  nota: string | null;
  invitadoEl: string;
  revocadoEl: string | null;
}

/**
 * El mail tal como lo guarda la base, o `null` si no sirve.
 *
 * La base exige el mail ya normalizado (un CHECK, no un trigger que lo
 * arregle), así que la normalización tiene que pasar sí o sí antes del INSERT:
 * `Juan@Example.com ` y `juan@example.com` son la misma persona y ocuparían
 * dos de los cuatro asientos.
 *
 * La validación es deliberadamente mínima —no hay regex que acierte el RFC—
 * pero exige un punto después de la arroba. Es más estricto que el estándar:
 * un dominio sin punto es válido en teoría y en la práctica es un error de
 * tipeo. El costo de rechazarlo es escribirlo de nuevo; el de aceptarlo es un
 * asiento gastado en una dirección que no existe, que el titular descubre
 * cuando la persona le dice que no puede entrar.
 */
export function normalizarMail(valor: unknown): string | null {
  if (typeof valor !== 'string') return null;
  const mail = valor.trim().toLowerCase();
  if (mail.length < 3 || mail.length > 254) return null;
  if (/\s/.test(mail)) return null;
  const partes = mail.split('@');
  if (partes.length !== 2) return null;
  const [usuario, dominio] = partes;
  if (!usuario || !dominio) return null;
  if (!dominio.includes('.')) return null;
  if (dominio.startsWith('.') || dominio.endsWith('.') || dominio.includes('..')) return null;
  return mail;
}

/** La nota que el titular le pone a un asiento para reconocerlo, recortada al
 *  tope de la base. Vacía es `null` y no cadena vacía: la columna es opcional
 *  y una cadena vacía se vería en la pantalla como un renglón en blanco. */
export function normalizarNota(valor: unknown): string | null {
  if (typeof valor !== 'string') return null;
  const nota = valor.trim().replace(/\s+/g, ' ').slice(0, 120);
  return nota.length > 0 ? nota : null;
}

/** Lo que se le puede contestar a quien administra los asientos. */
export const PLANTILLAS_ASIENTO = {
  repetido: 'Ese mail ya tiene un asiento. Revisá la lista de abajo.',
  mail: 'Ese mail no parece válido. Revisalo y probá de nuevo.',
  sin_plan: 'Los asientos los incluye el plan Estudio.',
  propio: 'Tu cuenta ya es una de las {cuentas}; los asientos son para las otras {asientos}.',
  lleno: 'Estudio incluye {cuentas} cuentas (la tuya y {asientos} asientos). Revocá uno para invitar a otra persona.',
  no_se_invito: 'No se pudo invitar.',
  falta: 'Falta el asiento.',
  no_se_revoco: 'No se pudo revocar.',
  no_vigente: 'Ese asiento no está vigente.',
} as const;

/** El identificador con el que rechaza el trigger, y qué se dice de cada uno. */
const RECHAZOS_DEL_TRIGGER: Record<string, string> = {
  asientos_sin_plan: PLANTILLAS_ASIENTO.sin_plan,
  asiento_propio:    PLANTILLAS_ASIENTO.propio,
  limite_asientos:   PLANTILLAS_ASIENTO.lleno,
};

/**
 * Lo que lee el titular cuando la base rechaza una invitación.
 *
 * El trigger `terreno.limite_asientos()` rechaza con `check_violation`, que es
 * el mismo código (23514) que usa Postgres para el CHECK del mail. Mirar sólo
 * el código junta cosas que no tienen nada que ver: con el tope lleno, la
 * pantalla decía «ese mail no parece válido». Se distinguen por el mensaje: los
 * del trigger empiezan con un identificador y dos puntos.
 *
 * Lo que sigue a los dos puntos ya viene escrito para leerse, pero en
 * castellano y sólo en castellano: el SQL no sabe quién pregunta. Por eso del
 * mensaje se usa el identificador y la oración es la de acá. Si la base
 * incorpora un rechazo que este archivo todavía no conoce, sale como vino: en
 * castellano, y no como un error de mail que no es.
 */
export function mensajeDeRechazo(error: { code?: string; message?: string }): Aviso {
  const mensaje = error.message ?? '';
  // 23505: el índice único parcial sobre el mail vigente. Puede ser un asiento
  // propio repetido o uno de otro estudio, y no se distingue a propósito: decir
  // «esa persona ya tiene un asiento en otro estudio» contaría algo de un
  // tercero.
  if (error.code === '23505') return { clave: PLANTILLAS_ASIENTO.repetido };
  if (error.code === '23514') {
    const delTrigger = /^([a-z_]+): (.+)$/.exec(mensaje);
    if (delTrigger?.[1] && delTrigger[2]) {
      const clave = RECHAZOS_DEL_TRIGGER[delTrigger[1]];
      if (!clave) return { clave: delTrigger[2].charAt(0).toUpperCase() + delTrigger[2].slice(1) };
      return { clave, datos: { cuentas: ACEQUIA_PLANS.estudio.seats, asientos: ASIENTOS_POR_ESTUDIO } };
    }
    // El CHECK del mail. No debería llegar —la API normaliza antes— pero si
    // llega, el mensaje de Postgres nombra la constraint y no sirve.
    return { clave: PLANTILLAS_ASIENTO.mail };
  }
  return { clave: mensaje || PLANTILLAS_ASIENTO.no_se_invito };
}

/** Cuántos asientos quedan libres, dado cuántos hay vigentes. */
export function asientosLibres(vigentes: number): number {
  return Math.max(0, ASIENTOS_POR_ESTUDIO - vigentes);
}

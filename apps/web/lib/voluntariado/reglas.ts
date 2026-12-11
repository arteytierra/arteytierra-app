import { CONVOCATORIA_VOLUNTARIADO as C } from '@/lib/courses/data';

/**
 * Las reglas de la postulación al voluntariado, en funciones puras.
 *
 * Viven afuera de `actions.ts` por dos razones. La primera es que un archivo
 * con `'use server'` sólo puede exportar funciones asíncronas, así que no se
 * pueden probar desde un test sin arrastrar Supabase y Resend. La segunda es
 * peor: el formulario del navegador también valida, y si cada lado escribe su
 * propia cuenta de días y de años, un día se corren uno del otro y el cliente
 * deja mandar algo que el servidor rechaza — o al revés, que es peor, porque
 * alguien queda afuera sin entender por qué.
 *
 * Acá se escribe una vez y la usan los dos.
 *
 * Todas las fechas se manejan en UTC a propósito, igual que en
 * `lib/courses/formato.ts`: `'2026-12-16'` parseado en hora de Argentina cae el
 * 15, y con eso el primer día de la convocatoria queda fuera de su propia
 * ventana.
 *
 * Lo que **no** está acá son las dos preguntas de salud. No son reglas: nada
 * se valida con ellas y nada se rechaza por lo que contesten. Son un dato que
 * el equipo necesita el día que alguien se descompone, y se piden como
 * opcionales. Meterlas en `primerProblema` sería convertir una enfermedad en
 * un requisito de admisión.
 */

/** Milisegundos UTC de una fecha `YYYY-MM-DD`. */
export function dia(iso: string): number {
  return new Date(`${iso}T00:00:00Z`).getTime();
}

/** Días entre dos fechas ISO, contando de la primera a la segunda. */
export function diasEntre(desde: string, hasta: string): number {
  return Math.round((dia(hasta) - dia(desde)) / (1000 * 60 * 60 * 24));
}

/** Cuánto dura la convocatoria, contando el primer y el último día. */
export const DIAS_DEL_PERIODO = diasEntre(C.fechas.desde, C.fechas.hasta) + 1;

/**
 * Años cumplidos **al empezar la convocatoria**, no al momento de postularse.
 * Alguien que cumple 18 entre la postulación y la llegada entra.
 */
export function edadAlEmpezar(fechaNacimiento: string): number {
  const nac = new Date(`${fechaNacimiento}T00:00:00Z`);
  const ref = new Date(`${C.fechas.desde}T00:00:00Z`);
  let edad = ref.getUTCFullYear() - nac.getUTCFullYear();
  const cumpleDespues =
    ref.getUTCMonth() < nac.getUTCMonth() ||
    (ref.getUTCMonth() === nac.getUTCMonth() && ref.getUTCDate() < nac.getUTCDate());
  if (cumpleDespues) edad -= 1;
  return edad;
}

/**
 * Última fecha de nacimiento que llega a la edad mínima el primer día.
 * Es lo que el formulario le pone de tope al calendario, para que el navegador
 * no deje elegir una fecha que el servidor va a rechazar.
 */
export function nacimientoMaximo(): string {
  const d = new Date(`${C.fechas.desde}T00:00:00Z`);
  d.setUTCFullYear(d.getUTCFullYear() - C.edadMinima);
  return d.toISOString().slice(0, 10);
}

/**
 * ¿La convocatoria sigue recibiendo postulaciones?
 *
 * Es una pregunta aparte de `primerProblema` a propósito. Las reglas de quién
 * califica no cambian cuando el lugar se cubre —la edad, el período completo,
 * el documento siguen valiendo tal cual—; lo que se cierra es la puerta. Si el
 * cupo lleno se metiera adentro de la validación, el día que se abra de nuevo
 * habría que desarmarla en vez de bajar una bandera, y los tests de las reglas
 * empezarían a fallar por algo que no tiene nada que ver con ellas.
 */
export function recibePostulaciones(): boolean {
  return !C.cupoLleno;
}

/**
 * Lo que se le contesta a quien llega con la puerta cerrada.
 *
 * Lo dicen los dos lados: el panel que reemplaza al formulario y la acción de
 * servidor, que es la que no se puede saltear.
 */
export const MOTIVO_CUPO_LLENO =
  C.cupos === 1
    ? 'El lugar de esta convocatoria ya está cubierto.'
    : `Los ${C.cupos} lugares de esta convocatoria ya están cubiertos.`;

export interface DatosPostulacion {
  nombre: string;
  /** DNI, cédula o pasaporte. Documento, no identidad: no se valida el formato. */
  documento: string;
  email: string;
  /** Teléfono o celular propio. */
  telefono: string;
  /** Lugar de residencia: ciudad y país. */
  residencia: string;
  fechaNacimiento: string;
  emergenciaNombre: string;
  emergenciaTelefono: string;
  motivacion: string;
  /** Que puede estar el período completo, que es excluyente. */
  periodoCompleto: boolean;
}

/**
 * El primer problema que encuentra, o `null` si la postulación sirve.
 *
 * El documento no se valida por formato a propósito: un DNI argentino tiene
 * ocho dígitos, una cédula uruguaya siete con verificador y un pasaporte
 * mezcla letras. Cualquier expresión regular que los cubra a los tres acepta
 * casi todo, y una que no, deja afuera a alguien real. Se pide que esté y que
 * tenga largo de documento; que sea el suyo lo confirma el pasaporte cuando
 * llega.
 */
export function primerProblema(d: DatosPostulacion): string | null {
  if (!d.nombre || d.nombre.trim().length < 2) return 'Falta el nombre completo';
  if (!d.email.match(/.+@.+\..+/)) return 'Email inválido';
  if (!d.telefono.trim()) return 'Falta un teléfono o celular propio';
  if (!d.residencia.trim()) return 'Falta el lugar de residencia';
  if (d.documento.replace(/[\s.-]/g, '').length < 6) {
    return 'Falta el número de DNI, cédula o pasaporte';
  }
  if (!d.fechaNacimiento) return 'Falta la fecha de nacimiento';
  if (edadAlEmpezar(d.fechaNacimiento) < C.edadMinima) {
    return `La convocatoria es para mayores de ${C.edadMinima} años. Escribinos por WhatsApp y lo vemos.`;
  }
  if (!d.emergenciaNombre.trim() || !d.emergenciaTelefono.trim()) {
    return 'Falta el nombre y el teléfono de un contacto en caso de emergencia';
  }
  // Un contacto de emergencia con tu propio número no sirve para nada, y es un
  // error de copiar y pegar, no de mala fe: se avisa en vez de aceptarlo.
  if (soloDigitos(d.emergenciaTelefono) === soloDigitos(d.telefono)) {
    return 'El teléfono de emergencia tiene que ser de otra persona, no el tuyo';
  }
  if (d.motivacion.trim().length < 30) return 'Contanos un poco más sobre por qué querés venir';
  if (!d.periodoCompleto) {
    return `Hay que poder estar el período completo: ${C.rango}. Es excluyente.`;
  }
  return null;
}

/** Un teléfono sin espacios, guiones ni paréntesis, para poder compararlo. */
function soloDigitos(tel: string): string {
  return tel.replace(/\D/g, '');
}

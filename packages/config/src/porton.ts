/**
 * El portón: quién puede ver acequia mientras esté en desarrollo.
 *
 * Decidido el 21/12/2026. Las tres superficies de acequia —la vidriera
 * `acequia.app`, la app `app.acequia.app` y la ficha `arteytierra.org/acequia`—
 * dejan de responderle a cualquiera. Quien no trae la llave recibe un 404 pelado:
 * sin cuerpo, sin marca y sin pedir contraseña. Un formulario de contraseña
 * anuncia que hay algo detrás; un 404 no dice nada, que es justo lo que se pidió.
 *
 * Son dos cerrojos distintos y hacen falta los dos:
 *
 *   1. **La llave** (`PORTON_LLAVE`) — un secreto compartido que viaja en una
 *      cookie. Es lo único que puede tapar una vidriera sin login.
 *   2. **La lista de cuentas** (`PORTON_CUENTAS`) — qué mails pueden tener sesión
 *      adentro de la app. Es lo que sigue en pie el día que la llave se filtre, y
 *      lo que deja afuera a las 18 cuentas que se habían registrado solas.
 *
 * ── Qué pasa si falta una variable ─────────────────────────────────────────
 *
 * Las dos fallan para lados distintos, y es a propósito:
 *
 *   · Sin `PORTON_LLAVE` el portón **no se arma**. Es el interruptor: una sola
 *     cosa que poner. Si en cambio cerrara, cualquier entorno nuevo de Vercel
 *     —un preview, un proyecto recién creado— nacería devolviendo 404 sin que
 *     nadie entienda por qué, y no habría forma de entrar ni con la llave,
 *     porque no hay llave contra la cual comparar. Esta puerta se verifica
 *     preguntándole al dominio después de cada deploy, no confiando en que la
 *     variable esté.
 *   · Con la llave puesta y `PORTON_CUENTAS` vacía, **no entra nadie**. Ahí el
 *     sitio ya está tapado, así que el único significado posible de la lista
 *     vacía es «alguien puso la llave y se olvidó la lista», y dejar pasar a
 *     todas las sesiones existentes sería abrir en silencio. El default de algo
 *     que decide un permiso va al valor más restrictivo.
 *
 * Ni la llave ni los mails se escriben en este repositorio: las dos salen del
 * entorno. Los mails además son datos personales de cinco personas y el repo
 * estuvo público.
 */

/** La cookie que marca a un navegador como autorizado. */
export const COOKIE_PORTON = 'porton';

/** El parámetro con el que se entrega la llave, una sola vez por dominio. */
export const PARAM_LLAVE = 'llave';

/** Un año: la llave se pone una vez por navegador y no se vuelve a pensar. */
export const PORTON_MAX_AGE = 365 * 24 * 60 * 60;

/** Limpia un valor de entorno (BOM y comillas, como en `lib/db/cache.ts`). */
export function limpio(valor: string | undefined | null): string {
  return (valor ?? '').replace(/[\uFEFF\u200B]/g, '').replace(/^["']|["']$/g, '').trim();
}

/**
 * ¿Hay portón? Sin llave declarada no hay nada que cerrar.
 *
 * El mínimo de 24 caracteres no es decoración: una llave corta se adivina a
 * fuerza de pedidos y el portón no tiene —ni puede tener— límite de intentos,
 * porque un límite por IP necesita estado y esto corre en el borde. Una llave
 * demasiado corta se trata como ausente y **se avisa**, en vez de dar una
 * sensación de encierro que no existe.
 */
export function portonArmado(llave: string | undefined | null): boolean {
  return limpio(llave).length >= 24;
}

/** Una llave declarada pero impresentable: el portón queda abierto y hay que decirlo. */
export function llaveInsuficiente(llave: string | undefined | null): boolean {
  const l = limpio(llave);
  return l.length > 0 && l.length < 24;
}

/**
 * Compara dos secretos sin que el tiempo delate cuántos caracteres coinciden.
 *
 * Por la red la diferencia es irrisoria y nadie la va a medir, pero escribir
 * `a === b` acá deja escrito que el detalle no se miró. No hay
 * `timingSafeEqual` en el runtime del borde, así que se hace a mano: siempre se
 * recorre el largo de los dos y la salida es un acumulador, no un `return`
 * temprano.
 */
export function igualesEnTiempoConstante(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let acumulado = 0;
  for (let i = 0; i < a.length; i++) {
    acumulado |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return acumulado === 0;
}

/** ¿Este valor —venga de la cookie o del parámetro— es la llave? */
export function llaveCorrecta(
  valor: string | undefined | null,
  llave: string | undefined | null,
): boolean {
  const esperada = limpio(llave);
  const dada = limpio(valor);
  if (!portonArmado(esperada) || dada.length === 0) return false;
  return igualesEnTiempoConstante(dada, esperada);
}

/**
 * Los mails habilitados, normalizados. Vienen separados por coma.
 *
 * El mail se compara en minúscula y sin espacios porque así lo guarda Supabase,
 * y porque `Duena.Cuenta@Example.com` y `duena.cuenta@example.com` son la misma
 * persona en cualquier lectura que no sea la de un `===`.
 */
export function cuentasPermitidas(lista: string | undefined | null): string[] {
  return limpio(lista)
    .split(',')
    .map(m => m.trim().toLowerCase())
    .filter(m => m.includes('@'));
}

/**
 * ¿Esta cuenta puede tener sesión adentro de acequia?
 *
 * Sin mail no se entra: una sesión sin dirección no se puede cotejar contra
 * nada, y eso es exactamente lo que no se deja pasar.
 */
export function cuentaPermitida(
  email: string | undefined | null,
  lista: string | undefined | null,
): boolean {
  const mail = limpio(email).toLowerCase();
  if (!mail) return false;
  return cuentasPermitidas(lista).includes(mail);
}

/**
 * Qué hacer con un pedido. Framework aparte: entra lo que se puede leer de
 * cualquier petición y sale una decisión, así los tres bordes que la aplican
 * —`apps/terreno/middleware.ts`, `apps/web/middleware.ts` y el `proxy.ts` de la
 * landing, que vive en otro repositorio— comparten el criterio y no cada uno su
 * versión. Es la misma razón por la que los planes viven en `acequia.ts`.
 */
export type DecisionPorton =
  | { tipo: 'pasa' }
  | { tipo: 'guardar-llave'; destino: string }
  | { tipo: 'cerrado' };

export function decidirPorton(entrada: {
  /** La URL completa del pedido. */
  url: string;
  /** El valor de la cookie `porton`, si vino. */
  cookie: string | undefined | null;
  /** Rutas que el portón no mira (webhooks, callbacks, informes compartidos). */
  exento: boolean;
  /** `PORTON_LLAVE` del entorno. */
  llave: string | undefined | null;
}): DecisionPorton {
  if (!portonArmado(entrada.llave)) return { tipo: 'pasa' };
  if (entrada.exento) return { tipo: 'pasa' };
  if (llaveCorrecta(entrada.cookie, entrada.llave)) return { tipo: 'pasa' };

  const url = new URL(entrada.url);
  const enElParametro = url.searchParams.get(PARAM_LLAVE);
  if (llaveCorrecta(enElParametro, entrada.llave)) {
    // La llave se guarda en la cookie y se saca de la URL en el mismo
    // movimiento: si quedara en la barra se iría al historial, al título de la
    // pestaña y —lo peor— al `Referer` del primer enlace externo que alguien
    // toque. Se escribe una vez y no se vuelve a ver.
    url.searchParams.delete(PARAM_LLAVE);
    return { tipo: 'guardar-llave', destino: url.toString() };
  }

  return { tipo: 'cerrado' };
}

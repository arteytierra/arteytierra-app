import { redirect } from 'next/navigation';

/**
 * `/acequia` fue la vidriera del producto hasta el 31/12/2026. Desde que existe
 * `acequia.app` contaba lo mismo por segunda vez, con los planes y las preguntas
 * escritos a mano, y Jonatan pidió sacarla. La dirección se queda para los
 * enlaces que ya andan dando vueltas.
 *
 * El salto va acá y no en `redirects()` de `next.config.ts` a propósito: ésas
 * corren antes que el middleware, y con el portón armado le dirían a cualquiera
 * que detrás de esta ruta está `acequia.app`.
 *
 * Lo que cuelga de `/acequia` sigue: `/acequia/agua` es el prediagnóstico, que
 * el bot ofrece, y `/acequia/gracias` es la vuelta de un pago.
 */
export const dynamic = 'force-dynamic';

export default function Acequia() {
  redirect(process.env.NEXT_PUBLIC_ACEQUIA_SITE_URL ?? 'https://acequia.app');
}

/**
 * Qué rutas de acequia quedan afuera del portón.
 *
 * Vive acá y no adentro de `middleware.ts` para que haya un test: el criterio
 * es de los que se rompen sin que nadie se entere —un `startsWith` de más y la
 * app vuelve a contestarle a cualquiera— y un comentario no es un criterio.
 *
 *   · `/informe/<token>` es la única pantalla del producto hecha para que la
 *     abra alguien de afuera: Jonatan le manda el enlace a un cliente y el
 *     token ya la protege. Taparla rompería la única función que mira hacia
 *     afuera.
 *   · `/auth/<...>` es el callback que vuelve de Supabase con el código. Quien
 *     llega ahí ya pasó por `/login` y trae la cookie igual; se exime para que
 *     una cookie vencida a mitad del rulo no deje a nadie trabado en un 404 sin
 *     forma de volver a entrar.
 *
 * `/api` **no** está exento: son proxies a datos abiertos que el navegador
 * llama con la cookie puesta, y el informe compartido no pide nada de ahí
 * (comprobado el 21/12/2026). Si algún día lo necesita, hay que eximir ese
 * path o el informe sale sin ese dato.
 */
export const EXENTAS = ['/informe', '/auth'] as const;

/**
 * Exenta `/informe/<algo>` y `/auth/<algo>`, pero **no** `/informe` ni `/auth`
 * pelados.
 *
 * Verificado en producción el 21/12/2026: con el prefijo pelado exento,
 * `app.acequia.app/informe` devolvía el 404 propio de Next —10 kB con el
 * `<title>` «acequia · Diseño ecosistémico del territorio» y «Arte y Tierra»
 * dos veces—. Dos palabras tipeadas y el que probaba se enteraba del nombre
 * del producto, del lema y de quién está atrás, que es justo lo que el portón
 * vino a tapar. Un prefijo pelado no lleva token ni código, así que ningún
 * cliente legítimo lo pide: no se pierde nada cerrándolo.
 *
 * El techo de esto, y queda escrito: `/informe/<token-equivocado>` contesta
 * igual con una página con marca, porque esa ruta tiene que abrirle a un
 * cliente de verdad y al que se equivoca hay que decirle algo legible. Quien
 * adivine la ruta exacta se entera del nombre. Taparlo sería dejar al cliente
 * que tipeó mal frente a una página en blanco.
 */
export function esExenta(pathname: string): boolean {
  return EXENTAS.some(
    (r) => pathname.startsWith(r + '/') && pathname.length > r.length + 1,
  );
}

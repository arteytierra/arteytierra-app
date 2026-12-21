/**
 * Qué rutas de acequia quedan afuera del portón.
 *
 * Vive acá y no adentro de `middleware.ts` para que haya un test: el criterio
 * es de los que se rompen sin que nadie se entere —un `startsWith` de más y la
 * app vuelve a contestarle a cualquiera—, no tira excepción, y el sitio se
 * sigue viendo igual. Un comentario no es un criterio.
 *
 * Son de dos formas distintas y por eso son dos listas.
 */

/**
 * Prefijos: lo que viene después no se puede escribir de antemano.
 *
 * `/informe/<token>` es la única pantalla del producto hecha para que la abra
 * alguien de afuera: Jonatan le manda el enlace a un cliente y el token ya la
 * protege. Taparla rompería la única función que mira hacia afuera. El token
 * lo genera la base, así que acá sólo puede ir el prefijo.
 *
 * `/marca/<archivo>` son las imágenes de marca que ese mismo informe pide de
 * `public/`: `InformeView.tsx` las trae con dos `<img src="/marca/...">`, así que
 * un cliente sin llave las necesita o el documento le llega con dos cuadritos
 * rotos. Es el precio de que el informe siga siendo compartible: quien adivine
 * `/marca/logo-negro.png` ve el logo. Adivinar eso es bastante más difícil que
 * escribir cualquier nombre con `.png` al final, que era lo que pasaba antes.
 */
const EXENTAS_PREFIJO = ['/informe', '/marca'] as const;

/**
 * Rutas exactas: una sola, está escrita en el código y se puede nombrar.
 *
 * `/auth/callback` es donde vuelve Supabase con el código; lo arman
 * `LoginForm.tsx` y `RegistroForm.tsx` como `redirectTo`. Se exime para que una
 * cookie vencida a mitad del rulo no deje a nadie trabado sin forma de volver a
 * entrar, y no filtra nada: contesta un 307 sin cuerpo.
 *
 * `/auth/nueva-password` **no** está exenta, y es una decisión con un costo.
 * Servía una página entera con marca —`<title>` «acequia · Nueva contraseña» y
 * «acequia» siete veces— a cualquiera que adivinara dos palabras, que es la
 * misma filtración que el portón vino a tapar. Lo que cuesta cerrarla: quien
 * restablezca la clave desde una máquina que no tiene la cookie va a caer en un
 * 404 en blanco después de clickear el mail. Se arregla abriendo primero el
 * enlace con `?llave=` en esa máquina; está anotado en el instructivo de la
 * llave. Se prefiere esa molestia, que pasa una vez cada mucho y se resuelve
 * sola, a una página con el nombre del producto servida a cualquiera.
 *
 * Si mañana aparece una ruta nueva bajo `/auth`, hay que agregarla acá o va a
 * devolver un 404 pelado y quien la debuguee no va a entender por qué: ese es
 * el precio de nombrarlas una por una, y se paga a propósito (ver abajo).
 */
const EXENTAS_EXACTAS = ['/auth/callback'] as const;

/**
 * Exenta `/informe/<algo>` y las dos rutas de `/auth`, y nada más.
 *
 * Verificado en producción el 21/12/2026, dos veces. Primero eximía el prefijo
 * pelado y `app.acequia.app/informe`, sin token, contestaba el 404 propio de
 * Next: 10 kB con el `<title>` «acequia · Diseño ecosistémico del territorio»
 * y «Arte y Tierra» dos veces. Cerrado eso, `/auth/loquesea` seguía sirviendo
 * la misma página, porque eximir `/auth/` entero es eximir todo lo que alguien
 * quiera tipear ahí abajo. Las dos veces alcanzaba con adivinar una palabra
 * para enterarse del nombre del producto, del lema y de quién está atrás, que
 * es justo lo que el portón vino a tapar.
 *
 * Por eso bajo `/auth` van las rutas exactas y no el prefijo: son dos, están
 * escritas en el código, y nombrarlas cuesta acordarse de agregar la tercera
 * —que falla ruidosamente, del lado seguro— mientras que el prefijo cuesta una
 * filtración silenciosa.
 *
 * El techo de todo esto, y queda escrito: `/informe/<token-equivocado>`
 * contesta igual con una página con marca, porque esa ruta tiene que abrirle a
 * un cliente de verdad y al que copió mal el enlace hay que decirle algo
 * legible. Quien adivine la ruta exacta se entera del nombre. Taparlo sería
 * dejar al cliente que tipeó mal frente a una página en blanco.
 *
 * `/api` tampoco está exento: son proxies a datos abiertos que el navegador
 * llama con la cookie puesta, y el informe compartido no pide nada de ahí
 * (comprobado el 21/12/2026). Si algún día lo necesita, hay que eximir ese
 * path o el informe sale sin ese dato.
 */
export function esExenta(pathname: string): boolean {
  if ((EXENTAS_EXACTAS as readonly string[]).includes(pathname)) return true;
  return EXENTAS_PREFIJO.some(
    (r) => pathname.startsWith(r + '/') && pathname.length > r.length + 1,
  );
}

/**
 * Si el path pide un archivo y no una pantalla.
 *
 * Hasta el 21/12/2026 estos paths ni entraban al middleware: el `matcher` los
 * sacaba por la extensión. Entraron para que el portón los tape, y sin este
 * corte cada imagen de `public/` pasaría además por `getUser()`, que es una
 * llamada a Supabase por archivo. Un archivo no es una navegación: no hay token
 * que refrescar ni ruta protegida que cuidar.
 *
 * Mira sólo el último segmento, porque el punto puede estar en una carpeta.
 */
export function esArchivo(pathname: string): boolean {
  return pathname.slice(pathname.lastIndexOf('/') + 1).includes('.');
}

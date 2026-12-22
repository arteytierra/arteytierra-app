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
 * Lo que cuelga de un prefijo exento y aun así no se exime.
 *
 * `/informe/borrador` no es el informe de un cliente: es la vista previa del
 * dueño, y sus datos salen del almacenamiento del navegador, no de un token.
 * Para un desconocido renderiza la cáscara vacía —y con marca—, así que el
 * 21/12/2026 contestaba 200 con 10 kB a cualquiera sólo por caer bajo
 * `/informe/`. Quien lo usa de verdad es Jonatan, que siempre trae la cookie.
 *
 * Es el quinto agujero del mismo día y el patrón ya tiene nombre: **cada vez
 * que se exime algo se exime de más**. El prefijo era `/informe` en vez de
 * `/informe/<token>`, después `/auth/` en vez de `/auth/callback`, después
 * todas las extensiones de imagen, después la pantalla de al lado. Ninguno
 * tiraba excepción; los cinco salieron preguntándole al dominio con `curl`.
 * Por eso lo exento se nombra y lo que queda adentro de un prefijo se revisa
 * uno por uno: `app/informe/` tiene exactamente dos hijos, `[token]` y
 * `borrador`, y sólo el primero mira hacia afuera.
 */
export const NO_EXENTAS = ['/informe/borrador'] as const;

/**
 * Si el portón la deja pasar sin llave.
 *
 * Primero lo que no, porque una excepción adentro de un prefijo exento es
 * justamente lo que no se ve leyendo las listas de arriba.
 */
export function esExenta(pathname: string): boolean {
  if ((NO_EXENTAS as readonly string[]).includes(pathname)) return false;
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

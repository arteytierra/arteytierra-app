import { DEFAULT_LOCALE, LOCALE_NATIVE_TAGS, etiquetaIntl, type Locale } from '@arteytierra/i18n/config';
import { EtiquetaIdioma } from './EtiquetaIdioma';

/**
 * El `lang` del documento, resuelto antes de pintar.
 *
 * **Por qué no lo pone el layout.** La fase 1 lo derivaba en el servidor con
 * `idiomaDeRenderizado()`, y funcionaba porque la interfaz existía en un
 * idioma solo: la función cortaba antes de leer nada. En cuanto hay dos, leer
 * la cookie en el layout raíz saca de prerenderizado **todas** las páginas de
 * acequia —`/terminos`, `/privacidad` y `/guia` incluidas—, que es el error
 * que la fase 0 evitó en el pie del sitio y el que `apps/web` resolvió con
 * `components/site/ScriptArranque.tsx`.
 *
 * Así que el servidor sirve siempre `es-AR` y este script lo corrige en el
 * navegador, antes de la primera pintura. Va inline a propósito: si esperara
 * a que React hidrate, el atributo cambiaría a la vista.
 *
 * ## Las dos formas de usarlo, y por qué hacen falta las dos
 *
 * **Sin `locale`, en el layout raíz:** saca el idioma de la cookie
 * `NEXT_LOCALE`. Sirve para las páginas estáticas —la guía, los términos—,
 * que no pueden consultar nada sin dejar de ser estáticas.
 *
 * **Con `locale`, en una página que ya es dinámica:** estampa ese idioma y
 * además escribe la cookie. Esto no es redundante: tapa el agujero del
 * `Accept-Language`. Un visitante brasileño que cae en `/login` sin cookie y
 * sin cuenta recibe el texto en portugués —el servidor negocia por el
 * encabezado—, y el script del layout no tendría de dónde sacarlo: el
 * documento quedaría con texto portugués y `lang="es-AR"`, que es
 * exactamente la mentira que esta fase existe para no decir. Con la cookie
 * escrita acá, la navegación siguiente —incluida una página estática— ya
 * coincide. Y si el idioma cambia con la página ya abierta, el script no
 * vuelve a correr: de eso se ocupa `EtiquetaIdioma`.
 *
 * La cookie no es `httpOnly` porque la tiene que leer este script, y no hay
 * nada sensible en saber en qué idioma lee alguien. Es la misma decisión que
 * toma Next con ese nombre.
 *
 * **Lo que sigue sin resolverse, y está dicho:** quien tenga portugués en el
 * perfil y entre desde un navegador nuevo a una página **estática** ve
 * `lang="es-AR"` hasta que pase por una dinámica, porque un script del
 * navegador no puede consultar el perfil. En la práctica el camino siempre
 * pasa por `/login` o `/mapa` primero. La alternativa —estampar la cookie en
 * el middleware— le pone `Set-Cookie` a las páginas públicas y las saca del
 * CDN, que es el precio que este archivo existe para no pagar.
 *
 * El mapa de etiquetas se arma desde `LOCALE_NATIVE_TAGS` para que no haya
 * una segunda copia: la fase 1 dejó una escrita a mano adentro del script del
 * sitio, y es justamente lo que no hay que repetir.
 */
const MAPA = JSON.stringify(
  Object.fromEntries(
    Object.entries(LOCALE_NATIVE_TAGS).filter(([k]) => k !== DEFAULT_LOCALE),
  ),
);

const DESDE_COOKIE = `(function(){try{
var m=${MAPA},c=/(?:^|;\\s*)NEXT_LOCALE=([a-z-]{2,5})/.exec(document.cookie);
if(c&&m[c[1]])document.documentElement.lang=m[c[1]];
}catch(e){}})();`;

const UN_ANIO = 60 * 60 * 24 * 365;

function resuelto(locale: Locale, recordar: boolean): string {
  const etiqueta = `document.documentElement.lang=${JSON.stringify(etiquetaIntl(locale))};`;
  if (!recordar) return `(function(){try{${etiqueta}}catch(e){}})();`;
  return `(function(){try{
${etiqueta}
document.cookie='NEXT_LOCALE=${locale};path=/;max-age=${UN_ANIO};samesite=lax'
+(location.protocol==='https:'?';secure':'');
}catch(e){}})();`;
}

/**
 * Con `recordar={false}` estampa la etiqueta y no toca la cookie: el idioma del
 * informe compartido lo eligió el dueño, y quien lo abre no tiene por qué
 * llevárselo a su propia sesión.
 */
export function ScriptIdioma(
  { locale, recordar = true }: { locale?: Locale; recordar?: boolean } = {},
) {
  // Con `locale` se estampa siempre, incluido el castellano, y no es de más:
  // el perfil le gana a la cookie, así que una cookie `pt` vieja en el
  // navegador de quien tiene castellano en el perfil pondría `lang="pt-BR"`
  // arriba de texto castellano. Estampar hace que la cookie converja a lo que
  // el servidor decidió.
  if (locale === undefined) {
    return <script dangerouslySetInnerHTML={{ __html: DESDE_COOKIE }} />;
  }
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: resuelto(locale, recordar) }} />
      <EtiquetaIdioma locale={locale} />
    </>
  );
}

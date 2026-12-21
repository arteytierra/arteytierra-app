import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient, type CookieOptions } from '@supabase/ssr';
import {
  COOKIE_PORTON,
  PORTON_MAX_AGE,
  cuentaPermitida,
  decidirPorton,
  portonArmado,
} from '@arteytierra/config/porton';

const RUTAS_PROTEGIDAS = ['/mapa'];

/**
 * Lo que el portón deja pasar sin llave, y por qué cada una.
 *
 *   · `/informe` — el informe compartido es la única pantalla de acequia hecha
 *     para que la abra alguien de afuera: Jonatan le manda el enlace a un
 *     cliente. Taparla no esconde nada que él no esté mostrando a propósito, y
 *     el token de la URL ya la protege de todos los demás. Si cayera acá, el
 *     portón rompería la única función del producto que mira hacia afuera.
 *   · `/auth` — el callback que vuelve de Supabase con el código. Quien llega
 *     ahí ya pasó por `/login`, así que trae la cookie igual; se exime para que
 *     una cookie vencida a mitad del rulo no deje a nadie trabado en un 404 sin
 *     forma de volver a entrar.
 *
 * `/api` **no** está exento. Son proxies a datos abiertos que el navegador
 * llama con la cookie puesta, y el informe compartido no los usa —lo comprobado
 * el 21/12/2026: `InformeView` no pide nada a `/api`—. Si algún día el informe
 * necesita uno, hay que eximir ese path acá o el informe sale sin ese dato.
 */
const EXENTAS = ['/informe', '/auth'];

/** 404 pelado: sin cuerpo, sin marca, sin pedir nada. No dice que haya algo. */
function cerrado(): NextResponse {
  return new NextResponse(null, { status: 404 });
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // ── El portón, antes que nada ────────────────────────────────────────────
  // Va arriba de todo a propósito: si corriera después de la sesión, cada 404
  // de un desconocido pagaría igual la llamada a Supabase de `getUser()`.
  const llave = process.env.PORTON_LLAVE;
  const hayPorton = portonArmado(llave);
  const decision = decidirPorton({
    url: request.url,
    cookie: request.cookies.get(COOKIE_PORTON)?.value,
    exento: EXENTAS.some(r => pathname === r || pathname.startsWith(r + '/')),
    llave,
  });

  if (decision.tipo === 'cerrado') return cerrado();
  if (decision.tipo === 'guardar-llave') {
    const guardada = NextResponse.redirect(decision.destino, 307);
    guardada.cookies.set(COOKIE_PORTON, (llave ?? '').trim(), {
      httpOnly: true,
      sameSite: 'lax',
      secure: true,
      maxAge: PORTON_MAX_AGE,
      path: '/',
    });
    return guardada;
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookies: Array<{ name: string; value: string; options?: CookieOptions }>) {
          cookies.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookies.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // getUser() refresca el token y propaga cookies
  const { data: { user } } = await supabase.auth.getUser();

  /*
   * El segundo cerrojo: con el portón armado, tener cuenta no alcanza.
   *
   * El 21/12/2026 había 23 cuentas registradas y ninguna de las 18 ajenas había
   * dibujado un proyecto: entraron una vez el día del alta y no volvieron. La
   * lista de mails sale del entorno y una sesión que no está en ella se trata
   * como si no hubiera sesión, que es lo único que no abre un rulo: si acá se
   * la mandara a `/login` siendo `user` cierto, la regla de abajo —logueado en
   * `/login` va al mapa— la devolvería, y así para siempre.
   */
  const sesion = !hayPorton || cuentaPermitida(user?.email, process.env.PORTON_CUENTAS)
    ? user
    : null;

  const esProtegida = RUTAS_PROTEGIDAS.some(
    r => pathname === r || pathname.startsWith(r + '/'),
  );

  if (esProtegida && !sesion) {
    const url = request.nextUrl.clone();
    url.pathname = '/login';
    // Con sesión pero fuera de la lista no es «te falta entrar»: es otra cosa, y
    // la pantalla tiene que poder decirlo en vez de pedir de nuevo la clave que
    // esa persona ya puso bien.
    if (user) url.searchParams.set('acceso', 'cerrado');
    return NextResponse.redirect(url);
  }

  // Si ya está logueado y va a /login, redirigir al mapa
  if (sesion && pathname === '/login') {
    const url = request.nextUrl.clone();
    url.pathname = '/mapa';
    return NextResponse.redirect(url);
  }

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|webp|ico)$).*)',
  ],
};

import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient, type CookieOptions } from '@supabase/ssr';
import {
  COOKIE_PORTON,
  PORTON_MAX_AGE,
  cuentaPermitida,
  decidirPorton,
  portonArmado,
} from '@arteytierra/config/porton';
import { esArchivo, esExenta } from '@/lib/porton-rutas';

const RUTAS_PROTEGIDAS = ['/mapa'];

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
    exento: esExenta(pathname),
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

  // Un archivo no paga la sesión: ver `esArchivo` en `lib/porton-rutas.ts`.
  if (esArchivo(pathname)) return NextResponse.next({ request });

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

/*
 * Hasta el 21/12/2026 el matcher dejaba afuera, además, `favicon.ico` y todo lo
 * que terminara en `.svg .png .jpg .jpeg .webp .ico`. Con el portón puesto eso
 * era un agujero de una sola adivinanza: `app.acequia.app/cualquiera.png` no
 * pasaba por el middleware y contestaba el 404 propio de Next —10 kB con el
 * `<title>` «acequia · Diseño ecosistémico del territorio» y «Arte y Tierra»
 * dos veces—, mientras que `/`, `/login` y `/mapa` devolvían cero bytes.
 * Cualquier nombre inventado con `.png` al final servía.
 *
 * Quedan afuera sólo `_next/static` y `_next/image`, que son los que el
 * informe compartido necesita para dibujarse en la máquina de un cliente que
 * no tiene la llave. Las dos imágenes que ese informe pide de `public/`
 * —`/marca/firma-negro.png` y `/marca/logo-negro.png`, los dos `<img>` de
 * `InformeView.tsx`— ahora pasan por el portón y las exime `esExenta`.
 */
export const config = {
  matcher: ['/((?!_next/static|_next/image).*)'],
};

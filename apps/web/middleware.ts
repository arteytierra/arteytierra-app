import { NextResponse, type NextRequest } from 'next/server';
import { enabledLocales } from '@/lib/i18n/config';
import {
  COOKIE_PORTON,
  PORTON_MAX_AGE,
  decidirPorton,
} from '@arteytierra/config/porton';
// `@supabase/ssr` se carga cuando hace falta: el middleware corre en cada
// request del sitio y la enorme mayoria son visitas anonimas a paginas publicas,
// que ni siquiera llegan hasta aca.

const PROTECTED_PREFIXES = [
  '/mi-cuenta',
  '/mis-cursos',
  '/mis-reservas',
  '/mis-descargas',
  '/mis-pedidos',
  '/mis-referidos',
  '/mi-saldo',
  '/mis-becas',
  '/partners/dashboard',
  '/instructor',
  '/certificados',
  '/auth/nueva-password',
];

const STAFF_PREFIXES = ['/admin'];

const LOCALES = ['en', 'fr', 'pt'] as const;
type Extra = 'en' | 'fr' | 'pt';
// La lista sale de `enabledLocales()`, que cruza la bandera con los idiomas que
// tienen páginas: si no, `ENABLE_LOCALES=pt` dejaba pasar `/pt` a un 404.
const ENABLED_LOCALES = new Set(
  enabledLocales().filter((l): l is Extra => l !== 'es'),
);

/*
 * La ficha de acequia, detrás del portón (21/12/2026).
 *
 * Es la única parte de arteytierra.org que queda tapada: el prediagnóstico y la
 * vuelta del pago nombran el producto, y `/acequia` lleva a `acequia.app`. Hasta
 * hoy alcanzaba con tipear la URL.
 * Era `noindex, nofollow`, estaba en el `Disallow` del robots y no la enlazaba
 * nada, pero eso esconde de los buscadores, no de una persona.
 *
 * El resto del sitio no se toca: los cursos, el hospedaje y la tienda tienen
 * que seguir respondiéndole a cualquiera. Y los webhooks de Mercado Pago,
 * PayPal y Stripe ni se enteran, porque el `matcher` de abajo deja `/api`
 * afuera del middleware entero.
 */
const PORTON_PREFIJOS = ['/acequia'];

export async function middleware(request: NextRequest) {
  // El portón va antes que todo: un 404 no necesita locale ni atribución.
  const llavePorton = process.env.PORTON_LLAVE;
  const decisionPorton = decidirPorton({
    url: request.url,
    cookie: request.cookies.get(COOKIE_PORTON)?.value,
    exento: !PORTON_PREFIJOS.some(
      (p) => request.nextUrl.pathname === p || request.nextUrl.pathname.startsWith(p + '/'),
    ),
    llave: llavePorton,
  });
  if (decisionPorton.tipo === 'cerrado') return new NextResponse(null, { status: 404 });
  if (decisionPorton.tipo === 'guardar-llave') {
    const guardada = NextResponse.redirect(decisionPorton.destino, 307);
    guardada.cookies.set(COOKIE_PORTON, (llavePorton ?? '').trim(), {
      httpOnly: true,
      sameSite: 'lax',
      secure: true,
      maxAge: PORTON_MAX_AGE,
      path: '/',
    });
    return guardada;
  }

  // Propagar pathname al server vía header (consumido por getLocale)
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-pathname', request.nextUrl.pathname);

  let response = NextResponse.next({ request: { headers: requestHeaders } });

  // Captura de código de referido: ?ref=CODE → cookie ay_ref por 30 días.
  // First-touch attribution (no sobreescribimos si ya existe cookie).
  const refParam = request.nextUrl.searchParams.get('ref');
  if (refParam && !request.cookies.get('ay_ref')) {
    const cleaned = refParam.trim().toUpperCase();
    if (/^[A-Z0-9_-]{3,32}$/.test(cleaned)) {
      response.cookies.set('ay_ref', cleaned, {
        httpOnly: false,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        maxAge: 30 * 24 * 60 * 60,
        path: '/',
      });
    }
  }

  // Partner ref code: ?partner=CODE → cookie ay_partner_ref 90 días.
  // No solapa con ay_ref personal — ambos pueden coexistir.
  const partnerParam = request.nextUrl.searchParams.get('partner');
  if (partnerParam && !request.cookies.get('ay_partner_ref')) {
    const cleaned = partnerParam.trim().toUpperCase();
    if (/^[A-Z0-9_-]{4,32}$/.test(cleaned)) {
      response.cookies.set('ay_partner_ref', cleaned, {
        httpOnly: false,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        maxAge: 90 * 24 * 60 * 60,
        path: '/',
      });
    }
  }

  // UTM tracking: persistir cada parámetro en cookie 90 días para atribución.
  // Marcamos last-touch sobreescribiendo, y first-touch solo si no existe.
  const utmFields = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;
  const utmCookieMax = 90 * 24 * 60 * 60;
  let utmTouched = false;
  for (const f of utmFields) {
    const raw = request.nextUrl.searchParams.get(f);
    if (!raw) continue;
    const cleaned = raw.trim().slice(0, 80);
    if (!cleaned) continue;
    utmTouched = true;
    response.cookies.set(`ay_${f}`, cleaned, {
      httpOnly: false,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: utmCookieMax,
      path: '/',
    });
    // First-touch: solo si no existe
    if (!request.cookies.get(`ay_first_${f}`)) {
      response.cookies.set(`ay_first_${f}`, cleaned, {
        httpOnly: false,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        maxAge: utmCookieMax,
        path: '/',
      });
    }
  }

  // `ay_vid` (visitante anónimo) ya no se estampa acá: la crea `ScriptArranque`
  // en el navegador. Una respuesta con `Set-Cookie` no la cachea el CDN, así que
  // estamparla en toda primera visita le costaba el cache justo a la visita que
  // más importa. El servidor la sigue leyendo igual donde ya la leía.

  // Si hay un touch UTM, marcar last-touch landing por header para que el RSC pueda registrarlo
  if (utmTouched) {
    requestHeaders.set('x-ay-utm-touched', '1');
  }

  // Locale: si la ruta empieza con un locale deshabilitado, redirigir a default.
  // Si está habilitado, marcamos para rewrite al final del middleware (después
  // de auth) — así no perdemos los cookies que pueda setear supabase.
  const firstSeg = request.nextUrl.pathname.split('/')[1];

  // Auto-redirect en primera visita a la home raíz cuando hay locales habilitados.
  // Si Accept-Language sugiere en/pt y el usuario no fijó NEXT_LOCALE, redirigimos.
  if (
    request.nextUrl.pathname === '/' &&
    !request.cookies.get('NEXT_LOCALE') &&
    ENABLED_LOCALES.size > 0
  ) {
    const al = request.headers.get('accept-language') ?? '';
    const top = al.split(',')[0]?.split(';')[0]?.trim().slice(0, 2).toLowerCase();
    if ((top === 'en' || top === 'fr' || top === 'pt') && ENABLED_LOCALES.has(top)) {
      const url = request.nextUrl.clone();
      url.pathname = `/${top}`;
      return NextResponse.redirect(url, 307);
    }
  }

  if (firstSeg && (LOCALES as readonly string[]).includes(firstSeg)) {
    // Locale deshabilitado → redirigir a la versión ES (sin prefijo).
    // Locale habilitado → dejamos que Next resuelva app/<locale>/... directamente
    //   (NO reescribimos a la raíz: eso servía siempre el contenido en español).
    if (!ENABLED_LOCALES.has(firstSeg as Extra)) {
      const url = request.nextUrl.clone();
      url.pathname = request.nextUrl.pathname.slice(3) || '/';
      return NextResponse.redirect(url);
    }
  }

  const { pathname } = request.nextUrl;
  const isProtected = PROTECTED_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + '/'));
  const isStaffOnly = STAFF_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + '/'));
  const esPuertaDeAuth = pathname === '/auth/login' || pathname === '/auth/registro';

  // Sin cookie de Supabase no hay sesión que refrescar, y `getUser()` es una
  // llamada de red: pagarla en cada visita anónima a una página pública le
  // ponía piso a la latencia de todo el sitio, cache o no cache. Una ruta
  // privada sin cookie tampoco necesita preguntar: no hay a quién autenticar.
  const tieneCookieDeSesion = request.cookies.getAll().some((c) => c.name.startsWith('sb-'));
  if (!tieneCookieDeSesion) {
    if (isProtected || isStaffOnly) {
      const url = request.nextUrl.clone();
      url.pathname = '/auth/login';
      url.searchParams.set('next', pathname);
      return NextResponse.redirect(url);
    }
    if (!esPuertaDeAuth) return response;
  }

  const { createServerClient } = await import('@supabase/ssr');
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookies: Array<{ name: string; value: string; options?: import('@supabase/ssr').CookieOptions }>) {
          cookies.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request: { headers: requestHeaders } });
          cookies.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // IMPORTANTE: getUser() refresca el token y propaga las cookies via setAll
  const { data: { user } } = await supabase.auth.getUser();

  if ((isProtected || isStaffOnly) && !user) {
    const url = request.nextUrl.clone();
    url.pathname = '/auth/login';
    url.searchParams.set('next', pathname);
    return NextResponse.redirect(url);
  }

  if (isStaffOnly && user) {
    const { data: profile } = await supabase.rpc('get_my_profile');
    const role = (profile as { role?: string } | null)?.role;
    if (role !== 'admin' && role !== 'staff') {
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  // Si está logueado y entra a /auth/login o /auth/registro, redirigir
  if (user && (pathname === '/auth/login' || pathname === '/auth/registro')) {
    const next = request.nextUrl.searchParams.get('next') ?? '/mi-cuenta';
    return NextResponse.redirect(new URL(next, request.url));
  }

  return response;
}

export const config = {
  matcher: [
    // Excluimos `api` además de los estáticos: las rutas /api manejan su propia
    // sesión (getUser propio), no necesitan la lógica de locale/atribución del
    // middleware, y así no gastan una llamada a Supabase por cada beacon/poll.
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|woff2?)$).*)',
  ],
};

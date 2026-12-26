import type { NextConfig } from 'next';

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  productionBrowserSourceMaps: false,

  // `/api/health` informa qué build está vivo. Venía diciendo "dev" en
  // producción porque NEXT_PUBLIC_APP_VERSION no estaba definida en ningún lado,
  // así que para saber qué commit estaba sirviendo había que cruzar timestamps
  // del `vercel inspect` contra el `git log`. VERCEL_GIT_COMMIT_SHA la pone
  // Vercel sola en cada build; los siete caracteres alcanzan para identificarlo.
  env: {
    NEXT_PUBLIC_APP_VERSION:
      process.env.NEXT_PUBLIC_APP_VERSION ??
      process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ??
      'dev',
  },
  experimental: {
    // typedRoutes desactivado: las rutas dinámicas con interpolación de strings
    // (ej. `/admin/crm/usuarios/${id}`) generan falsos errores TS2322/TS2345.
    // El routing sigue funcionando perfectamente en runtime — sólo es DX.
    typedRoutes: false,
    optimizePackageImports: ['lucide-react', 'framer-motion', '@arteytierra/ui'],
    serverActions: {
      bodySizeLimit: '4mb',
    },
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    // 24 horas significaba que una imagen que se mira seguido se volvia a
    // transformar todos los dias, y cada transformacion se cuenta contra el
    // tope del plan. Nada de public/img cambia sin un deploy, y el deploy
    // invalida la cache igual.
    minimumCacheTTL: 60 * 60 * 24 * 31,
    // Eran diez anchos. Con dos formatos eso es hasta veinte transformaciones
    // por imagen, y hay 236 imagenes en public. Estos cinco cubren telefono,
    // tablet, notebook y pantalla grande; el navegador elige el mas chico que
    // le sirva, asi que sacar los intermedios no cambia lo que se ve.
    deviceSizes: [480, 640, 828, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      { protocol: 'https', hostname: '**.supabase.co' },
      { protocol: 'https', hostname: 'imagedelivery.net' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'placehold.co' },
      { protocol: 'https', hostname: 'img.youtube.com' },
      { protocol: 'https', hostname: 'drive.google.com' },
    ],
  },
  async headers() {
    // `upgrade-insecure-requests` sólo sirve en https. Cuando el sitio corre en
    // http://localhost (el e2e del CI), WebKit la aplica igual a localhost y
    // pide los chunks de /_next a https://localhost, que no existe: la página
    // queda sin JS y nada hidrata. Chromium exime a localhost, por eso sólo
    // fallaban las pruebas de mobile-safari. Si NEXT_PUBLIC_SITE_URL falta o
    // es https, la directiva queda como siempre.
    const sitioLocalSinTls = /^http:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/.test(
      process.env.NEXT_PUBLIC_SITE_URL ?? '',
    );
    const csp = [
      "default-src 'self'",
      // `static.cloudflareinsights.com` lo inyecta solo el proxy de Cloudflare
      // cuando está en Proxied: sin esto, el beacon de analytics se bloquea en
      // cada carga y llena la consola de producción con un error de CSP.
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://connect.facebook.net https://static.cloudflareinsights.com https://js.stripe.com https://www.youtube-nocookie.com https://player.vimeo.com https://sdk.mercadopago.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data:",
      "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://www.google-analytics.com https://www.facebook.com https://api.stripe.com https://api.mercadopago.com",
      "frame-src https://js.stripe.com https://hooks.stripe.com https://www.youtube-nocookie.com https://player.vimeo.com https://www.facebook.com https://www.mercadopago.com https://cal.com https://app.cal.com",
      "media-src 'self' blob: https:",
      "worker-src 'self' blob:",
      "manifest-src 'self'",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      // El píxel de Meta, cuando el evento no entra en una URL, lo manda armando
      // un <form> contra facebook.com/tr. Sin este origen acá, `form-action` lo
      // bloqueaba y esos eventos — los más gordos, los de compra — no llegaban
      // nunca, con las campañas optimizando sobre datos incompletos.
      "form-action 'self' https://checkout.stripe.com https://www.mercadopago.com https://www.facebook.com",
      ...(sitioLocalSinTls ? [] : ['upgrade-insecure-requests']),
    ].join('; ');

    const security = [
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      {
        key: 'Permissions-Policy',
        value: 'camera=(), microphone=(), geolocation=(self), interest-cohort=()',
      },
      {
        key: 'Strict-Transport-Security',
        value: 'max-age=63072000; includeSubDomains; preload',
      },
      { key: 'Content-Security-Policy', value: csp },
    ];

    return [
      { source: '/:path*', headers: security },
      // SW: cache cero (siempre fresh)
      {
        source: '/sw.js',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' }],
      },
      // Assets versionados de Next: cache largo inmutable
      {
        source: '/_next/static/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      // Fuentes propias: cache largo
      {
        source: '/fonts/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
  transpilePackages: ['@arteytierra/config', '@arteytierra/types', '@arteytierra/ui'],
  async redirects() {
    return [
      // Terreno se renombró a acequia (ago 2026). Los links viejos siguen andando.
      { source: '/terreno', destination: '/acequia', permanent: true },
      { source: '/terreno/gracias', destination: '/acequia/gracias', permanent: true },
      // Las dos ediciones 2026 de la Formación Integral terminaron y sus fichas
      // salieron del sitio (21/12/2026). El link sigue andando: en vez de un 404
      // lleva al listado, donde las dos figuran en «Próximamente» con el botón
      // para pedir las nuevas fechas. `permanent: false` a propósito — un 308
      // le diría a Google que la URL no vuelve, y la formación sí vuelve.
      { source: '/cursos/formacion-construccion-natural', destination: '/cursos', permanent: false },
      { source: '/cursos/formacion-integral-intensivo', destination: '/cursos', permanent: false },
    ];
  },
};

export default config;

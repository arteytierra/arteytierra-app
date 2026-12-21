/**
 * El portón, pieza por pieza.
 *
 * Es código de permiso, y el código de permiso falla de dos maneras opuestas y
 * las dos silenciosas: dejando pasar a quien no va —y entonces el encierro es
 * una sensación, no un hecho— o cerrándole la puerta al dueño, que es lo que
 * pasa el día que alguien renombra una variable de entorno. Ninguna de las dos
 * se nota mirando la pantalla, porque las dos devuelven una página.
 *
 * Lo que más importa de todo esto es lo de abajo de todo: los dos literales que
 * también están escritos a mano en `lib/porton.ts` de la landing `acequia.app`,
 * que vive en otro repositorio. Si alguno cambia de un lado y no del otro, la
 * misma llave abre un dominio y no el otro.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it, expect } from 'vitest';
import {
  COOKIE_PORTON,
  PARAM_LLAVE,
  cuentaPermitida,
  cuentasPermitidas,
  decidirPorton,
  llaveCorrecta,
  llaveInsuficiente,
  portonArmado,
} from '@arteytierra/config/porton';
import { NO_EXENTAS, esArchivo, esExenta } from '@/lib/porton-rutas';

/** Una llave de las que de verdad se usan: 32 caracteres. */
const LLAVE = 'K7mQ2xZv9Lpa4RtN6wYc8EjH3bUd5SgF';

const pedido = (ruta: string, extra?: Partial<Parameters<typeof decidirPorton>[0]>) =>
  decidirPorton({
    url: `https://app.acequia.app${ruta}`,
    cookie: undefined,
    exento: false,
    llave: LLAVE,
    ...extra,
  });

describe('el interruptor del portón es la llave misma', () => {
  it('sin llave en el entorno no hay portón', () => {
    // Si esto cerrara, un preview recién creado nacería devolviendo 404 y no
    // habría con qué entrar: no hay llave contra la cual comparar.
    expect(portonArmado(undefined)).toBe(false);
    expect(portonArmado('')).toBe(false);
    expect(pedido('/mapa', { llave: undefined }).tipo).toBe('pasa');
  });

  it('una llave corta no es un portón, y se avisa', () => {
    expect(portonArmado('corta')).toBe(false);
    expect(llaveInsuficiente('corta')).toBe(true);
    // Lo que no puede pasar es que una llave corta dé sensación de encierro.
    expect(pedido('/mapa', { llave: 'corta' }).tipo).toBe('pasa');
    // Ausente no es insuficiente: no hay nada que avisar.
    expect(llaveInsuficiente(undefined)).toBe(false);
    expect(llaveInsuficiente('')).toBe(false);
  });

  it('una llave de 24 ya arma, una de 23 todavía no', () => {
    expect(portonArmado('a'.repeat(24))).toBe(true);
    expect(portonArmado('a'.repeat(23))).toBe(false);
  });
});

describe('quién pasa y quién no', () => {
  it('con la cookie buena, pasa', () => {
    expect(pedido('/mapa', { cookie: LLAVE }).tipo).toBe('pasa');
  });

  it('sin nada, 404', () => {
    expect(pedido('/mapa').tipo).toBe('cerrado');
    expect(pedido('/').tipo).toBe('cerrado');
    expect(pedido('/planes').tipo).toBe('cerrado');
  });

  it('con una cookie parecida, 404', () => {
    expect(pedido('/mapa', { cookie: LLAVE.slice(0, -1) }).tipo).toBe('cerrado');
    expect(pedido('/mapa', { cookie: LLAVE + 'x' }).tipo).toBe('cerrado');
    expect(pedido('/mapa', { cookie: LLAVE.toLowerCase() }).tipo).toBe('cerrado');
  });

  it('lo exento pasa aunque no traiga nada', () => {
    // El informe compartido y el callback de Supabase.
    expect(pedido('/informe/abc123', { exento: true }).tipo).toBe('pasa');
  });

  it('la llave se compara saneada: un BOM pegado no deja a nadie afuera', () => {
    expect(llaveCorrecta(`\uFEFF${LLAVE}`, LLAVE)).toBe(true);
    expect(llaveCorrecta(`"${LLAVE}"`, LLAVE)).toBe(true);
    expect(llaveCorrecta(` ${LLAVE} `, LLAVE)).toBe(true);
  });

  it('una cookie vacía no es una llave', () => {
    expect(llaveCorrecta('', LLAVE)).toBe(false);
    expect(llaveCorrecta(undefined, LLAVE)).toBe(false);
  });
});

describe('la llave entra por la URL una sola vez', () => {
  it('con el parámetro correcto se guarda y se va de la URL', () => {
    const d = decidirPorton({
      url: `https://app.acequia.app/mapa?${PARAM_LLAVE}=${LLAVE}&zoom=14`,
      cookie: undefined,
      exento: false,
      llave: LLAVE,
    });
    expect(d.tipo).toBe('guardar-llave');
    if (d.tipo !== 'guardar-llave') return;
    // Si la llave quedara en la barra se iría al historial y al `Referer`.
    expect(d.destino).not.toContain(PARAM_LLAVE);
    expect(d.destino).not.toContain(LLAVE);
    // Y lo que el visitante pidió de verdad se conserva.
    expect(d.destino).toContain('/mapa');
    expect(d.destino).toContain('zoom=14');
  });

  it('con el parámetro equivocado, 404 y ninguna cookie', () => {
    const d = pedido(`/?${PARAM_LLAVE}=nopeNopeNopeNopeNopeNope00`);
    expect(d.tipo).toBe('cerrado');
  });

  it('la cookie gana antes de mirar el parámetro', () => {
    const d = decidirPorton({
      url: `https://app.acequia.app/mapa?${PARAM_LLAVE}=cualquiera`,
      cookie: LLAVE,
      exento: false,
      llave: LLAVE,
    });
    expect(d.tipo).toBe('pasa');
  });
});

describe('la lista de cuentas', () => {
  /* Los mails de acá son inventados, y el dominio `example.com` está reservado
     por la RFC 2606 justamente para que no pueda ser el buzón de nadie. Los
     cinco de verdad son datos personales y viven sólo en `PORTON_CUENTAS` de
     Vercel: este repositorio estuvo público, y un test es el lugar más fácil
     del mundo para filtrar una lista sin darse cuenta. Lo que el test tiene
     que probar es el criterio —plegar mayúsculas, recortar espacios, dejar
     afuera al que no está—, y para eso da igual quién sea. */
  const LISTA = 'duena@example.com, Segunda.Cuenta@Example.com';

  it('el mail se cuenta en minúscula y sin espacios', () => {
    // Supabase lo guarda en minúscula, y `Segunda.Cuenta@Example.com` es la
    // misma persona en cualquier lectura que no sea la de un `===`.
    expect(cuentaPermitida('segunda.cuenta@example.com', LISTA)).toBe(true);
    expect(cuentaPermitida('  DUENA@EXAMPLE.COM ', LISTA)).toBe(true);
    expect(cuentasPermitidas(LISTA)).toEqual([
      'duena@example.com',
      'segunda.cuenta@example.com',
    ]);
  });

  it('quien no está, no entra', () => {
    // La forma de las 18 cuentas que se habían registrado solas: existen en la
    // base, tienen sesión válida, y con el portón armado eso ya no alcanza.
    expect(cuentaPermitida('ajena@example.com', LISTA)).toBe(false);
  });

  it('sin lista no entra nadie', () => {
    // Con el portón armado, lista vacía sólo puede significar «alguien puso la
    // llave y se olvidó la lista». Dejar pasar a todas las sesiones que ya
    // existen sería abrir en silencio, que es la dirección peligrosa.
    expect(cuentaPermitida('duena@example.com', undefined)).toBe(false);
    expect(cuentaPermitida('duena@example.com', '')).toBe(false);
    expect(cuentasPermitidas(undefined)).toEqual([]);
  });

  it('una sesión sin mail no se puede cotejar contra nada', () => {
    expect(cuentaPermitida(undefined, LISTA)).toBe(false);
    expect(cuentaPermitida('', LISTA)).toBe(false);
  });

  it('la basura de la lista se descarta sin llevarse puesto el resto', () => {
    expect(cuentasPermitidas('uno@example.com, , sin-arroba, dos@example.com')).toEqual([
      'uno@example.com',
      'dos@example.com',
    ]);
  });
});

describe('los dos literales que también están en el otro repositorio', () => {
  it('la cookie se llama `porton` y el parámetro `llave`', () => {
    // Están copiados a mano en `lib/porton.ts` de `arteytierra/acequia-landing`.
    // Si acá cambian y allá no, la misma llave abre `app.acequia.app` y no
    // `acequia.app`, y nadie entiende por qué. Cambiar esto obliga a tocar el
    // otro repositorio en el mismo movimiento.
    expect(COOKIE_PORTON).toBe('porton');
    expect(PARAM_LLAVE).toBe('llave');
  });
});

describe('qué rutas de acequia quedan afuera del portón', () => {
  it('el informe compartido pasa, con el token que sea', () => {
    expect(esExenta('/informe/abc123')).toBe(true);
  });

  it('el callback de Supabase pasa, nombrado', () => {
    // Contesta un 307 sin cuerpo: no filtra nada y sin él una cookie vencida
    // a mitad del rulo deja a alguien trabado sin forma de volver a entrar.
    expect(esExenta('/auth/callback')).toBe(true);
  });

  it('la pantalla de nueva contraseña no pasa, y es a propósito', () => {
    /* Servía una página entera con marca a quien adivinara dos palabras. El
       costo de cerrarla está asumido y escrito: restablecer la clave desde una
       máquina sin la cookie cae en un 404 en blanco, y se arregla abriendo
       primero el enlace con la llave en esa máquina. */
    expect(esExenta('/auth/nueva-password')).toBe(false);
  });

  it('el borrador del informe no se exime, aunque cuelgue del prefijo', () => {
    /* No es el informe de un cliente: es la vista previa del dueño y sus datos
       salen del almacenamiento del navegador, no de un token. Para un
       desconocido renderizaba la cáscara vacía y con marca, 200 con 10 kB,
       sólo por caer bajo un prefijo exento. */
    expect(esExenta('/informe/borrador')).toBe(false);
  });

  it('el prefijo pelado no se exime', () => {
    /* Lo que estaba mal el 21/12/2026 y se vio en producción:
       `app.acequia.app/informe`, sin token, caía en la exención y contestaba
       el 404 propio de Next, 10 kB con el nombre del producto, el lema y
       «Arte y Tierra» dos veces. Una palabra tipeada y el portón no servía de
       nada. Un prefijo pelado no lleva token: nadie legítimo lo pide. La barra
       sola tampoco, que es la misma ruta escrita distinto. */
    expect(esExenta('/informe')).toBe(false);
    expect(esExenta('/informe/')).toBe(false);
    expect(esExenta('/auth')).toBe(false);
    expect(esExenta('/auth/')).toBe(false);
  });

  it('bajo `/auth` no pasa nada que no esté nombrado', () => {
    /* El segundo agujero del mismo día: cerrado el prefijo pelado,
       `/auth/loquesea` seguía sirviendo la misma página con marca, porque
       eximir `/auth/` entero es eximir todo lo que alguien quiera tipear ahí
       abajo. Son dos rutas, están escritas en el código, y nombrarlas cuesta
       acordarse de agregar la tercera —que falla ruidosamente— mientras que el
       prefijo cuesta una filtración callada. */
    expect(esExenta('/auth/loquesea')).toBe(false);
    expect(esExenta('/auth/callback/extra')).toBe(false);
    expect(esExenta('/auth/callback/extra')).toBe(false);
  });

  it('las dos imágenes de marca que el informe pide pasan', () => {
    // `InformeView.tsx` las trae con `<img src="/marca/...">`. Sin esto, el
    // informe compartido le llega al cliente con dos cuadritos rotos.
    expect(esExenta('/marca/firma-negro.png')).toBe(true);
    expect(esExenta('/marca/logo-negro.png')).toBe(true);
    expect(esExenta('/marca')).toBe(false);
  });

  it('nada más se exime, y `/api` menos que nada', () => {
    // `/api` son proxies a datos abiertos que el navegador llama con la cookie
    // puesta; el informe compartido no pide nada de ahí.
    expect(esExenta('/')).toBe(false);
    expect(esExenta('/mapa')).toBe(false);
    expect(esExenta('/login')).toBe(false);
    expect(esExenta('/registro')).toBe(false);
    expect(esExenta('/api/clima')).toBe(false);
    // El agujero de la tercera vuelta: cualquier nombre con `.png` al final
    // salteaba el middleware entero por el `matcher`, y contestaba con la
    // página con marca mientras `/login` devolvía cero bytes.
    expect(esExenta('/cualquiera.png')).toBe(false);
    expect(esExenta('/favicon.ico')).toBe(false);
    expect(esExenta('/img/guia/algo.png')).toBe(false);
    // Un prefijo que apenas empieza igual no es el prefijo.
    expect(esExenta('/informes/abc')).toBe(false);
    expect(esExenta('/authorize/abc')).toBe(false);
  });
});

describe('un archivo no paga la llamada a Supabase', () => {
  it('distingue un archivo de una pantalla', () => {
    expect(esArchivo('/marca/logo-negro.png')).toBe(true);
    expect(esArchivo('/favicon.ico')).toBe(true);
    expect(esArchivo('/sw.js')).toBe(true);
    expect(esArchivo('/mapa')).toBe(false);
    expect(esArchivo('/')).toBe(false);
    expect(esArchivo('/informe/abc123')).toBe(false);
  });

  it('el punto de una carpeta no convierte la pantalla en archivo', () => {
    // Mira sólo el último segmento.
    expect(esArchivo('/carpeta.vieja/mapa')).toBe(false);
  });
});

describe('el matcher del middleware no deja agujeros por extensión', () => {
  /* `esExenta` sola no alcanza: una ruta que el `matcher` deja afuera no llega
     nunca al portón, por más que `esExenta` diga que no está exenta. Ese fue
     el tercer agujero del 21/12/2026 —cualquier nombre con `.png` al final
     salteaba el middleware entero— y es invisible desde los tests de la
     función. Por eso éste lee el archivo. */
  const middleware = readFileSync(join(process.cwd(), 'middleware.ts'), 'utf8');

  /** Sin comentarios: el de arriba del matcher cita las extensiones viejas. */
  const sinComentarios = middleware
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '');

  const matcher = sinComentarios.match(/matcher: \[([^\]]*)\]/)?.[1] ?? '';

  it('ninguna extensión de imagen queda afuera del portón', () => {
    // Se mira el matcher y no el archivo entero: «ico» es una sílaba, un
    // identificador cualquiera la tendría y el test fallaría por nada.
    expect(matcher).not.toBe('');
    for (const ext of ['svg', 'png', 'jpg', 'jpeg', 'webp', 'ico']) {
      expect(matcher).not.toContain(ext);
    }
    expect(matcher).not.toContain('favicon');
  });

  it('sólo `_next/static` y `_next/image` quedan afuera', () => {
    // Son los dos que el informe compartido necesita para dibujarse en la
    // máquina de un cliente que no trae la llave.
    expect(matcher).toContain('_next/static');
    expect(matcher).toContain('_next/image');
    expect(matcher.match(/_next\//g)).toHaveLength(2);
  });
});

describe('nada nuevo bajo `/informe` se exime sin decidirlo', () => {
  /* El quinto agujero del 21/12/2026 fue `/informe/borrador`: cayó adentro de
     un prefijo exento sin que nadie lo decidiera. Mañana un hijo nuevo de
     `app/informe/` entraría igual, callado. Esto lee la carpeta: si aparece
     uno, el test falla y hay que decidir si mira hacia afuera o no. */
  const hijos = readdirSync(join(process.cwd(), 'app', 'informe'), {
    withFileTypes: true,
  })
    .filter((e) => e.isDirectory())
    .map((e) => e.name);

  it('`app/informe/` tiene el token y lo que esté declarado, nada más', () => {
    const declarados = NO_EXENTAS.filter((r) => r.startsWith('/informe/')).map(
      (r) => r.slice('/informe/'.length),
    );
    // Que la carpeta se haya leído de verdad: sin esto el test pasa vacío.
    expect(hijos).toContain('[token]');
    const sinDecidir = hijos.filter(
      (h) => h !== '[token]' && !declarados.includes(h),
    );
    expect(sinDecidir).toEqual([]);
  });
});

import Link from 'next/link';
import {
  ACEQUIA_PLANS, ACEQUIA_FEATURES, ACEQUIA_PLAN_ORDER, ACEQUIA_TRIAL_DAYS,
  ACEQUIA_TRIAL_PLAN,
  ACEQUIA_BITACORA_SEMILLA,
  ACEQUIA_PREGUNTAS_MES,
  ACEQUIA_TOPO_SEMILLA_HA,
  type AcequiaPlanId, type AcequiaFeature, type AcequiaPlanDefinition,
} from '@arteytierra/config/acequia';
import {
  ETIQUETA_RELIEVE, PASO_RELIEVE, PASO_FINO_RELIEVE, CREDITO_RELIEVE, type FuenteRelieve,
} from '@/lib/grillaElevacion';
import {
  PERFILES, PELDANOS, PRIMEROS_PASOS, HERRAMIENTAS, REGLAS_DE_LECTURA, LIMITES, SINTOMAS,
  GLOSARIO, ROTULO_FEATURE, ROTULO_HERRAMIENTA, TERRITORIO_DEM, DEM_PARA_IMPORTAR,
  CAPTURAS, DATOS_GUIA,
} from '@/lib/guia';
import { idiomaDeRenderizado } from '@/lib/i18n';
import { textos } from '@/lib/textos/servidor';
import { rico, type TraductorRico } from '@/lib/enfasis';
import { PROVEEDOR } from '@/lib/titular';
import { ScriptIdioma } from '@/components/ScriptIdioma';
import type { Metadata } from 'next';
import type { Traductor } from '@arteytierra/i18n/catalogo';

/**
 * El título de la pestaña y la descripción que ve quien comparte el enlace.
 *
 * Es la primera página de acequia con `generateMetadata` y no fue una
 * decisión de diseño: la pidió el guardia. Las otras siete páginas traducidas
 * tienen un `metadata` estático en castellano y pasan porque su título es una
 * palabra —«Ingresar», «Mi cuenta»— y la red que busca oraciones sueltas
 * arranca en dos. Acá el título tiene tres y la descripción es un párrafo, así
 * que quedaban declaradas como prosa sin traducir, y tenía razón: la
 * descripción es exactamente el texto que aparece cuando alguien pega el
 * enlace de la guía en un chat, que es el uso que esta página tiene.
 *
 * No cuesta un renderizado: con la bandera apagada `idiomaDeRenderizado()`
 * corta antes de leer la cookie, igual que abajo.
 */
export async function generateMetadata(): Promise<Metadata> {
  const t = textos(await idiomaDeRenderizado());
  return {
    title: t('Guía de uso'),
    description: t('Cómo se lee un predio con acequia: para quién es, en qué orden trabajar, qué hace cada herramienta, de dónde sale cada dato y qué no hace la app.'),
  };
}

/**
 * La guía de uso.
 *
 * Es pública a propósito. Reemplaza a `public/guia.html`, que se servía sin
 * sesión, y no muestra ningún dato de nadie: es el manual. Una guía detrás de
 * login no se puede compartir con un cliente ni leer antes de decidir si la
 * app sirve, que son sus dos usos más frecuentes.
 *
 * El contenido vive en `lib/guia.ts`; acá sólo se dibuja. Los planes y las
 * fuentes de relieve se arman leyendo los mismos módulos que usa la app, así
 * que no hay forma de que la guía anuncie un precio o una resolución que el
 * producto ya no tiene.
 *
 * ## El idioma (2d-35)
 *
 * El manual habla portugués, y es la primera página **estática** que se
 * traduce. Las otras siete del camino de la cuenta ya consultaban la sesión,
 * así que resolver el idioma no les agregaba ningún renderizado; ésta no
 * consulta nada y sale `○ (Static)` en el build.
 *
 * Sigue saliendo así, y por el mismo atajo que `/auth/nueva-password`:
 * mientras `ENABLE_LOCALES` esté apagada, `idiomaDeRenderizado()` corta antes
 * de leer la cookie y Next puede prerenderizarla igual. **Lo que cambia el
 * día que se prenda el portugués:** `/guia` pasa a dinámica, y de las tres
 * públicas de verdad es la más visitada —es la que se linkea y la que se
 * comparte con un cliente—. Se acepta, con el precio dicho: cada visita pasa
 * a costar un render y una consulta de sesión que hoy no se hacen. La salida,
 * si el tráfico lo pide, es un segmento por idioma con `generateStaticParams`
 * —`/guia` y `/pt/guia`, las dos prerenderizadas—, y eso es una decisión de
 * URL que no se toma adentro de una rebanada de traducción.
 */

const SECCIONES: Array<{ id: string; label: string }> = [
  { id: 'perfiles',     label: 'Para quién es' },
  { id: 'orden',        label: 'El orden de trabajo' },
  { id: 'herramientas', label: 'Las herramientas' },
  { id: 'lectura',      label: 'Cómo se lee un número' },
  { id: 'limites',      label: 'Lo que no hace' },
  { id: 'informe',      label: 'El informe' },
  { id: 'planes',       label: 'Los planes' },
  { id: 'relieve',      label: 'De dónde sale el relieve' },
  { id: 'problemas',    label: 'Si algo no aparece' },
  { id: 'glosario',     label: 'Glosario' },
];

/**
 * Las secciones del informe, en el orden en que salen impresas.
 *
 * Estaba escrita como un arreglo anónimo adentro del JSX. Se sacó acá para
 * que el guardia la pueda leer por su nombre: una tabla de rótulos que vive
 * adentro de un `.map()` es, para la red que lee la pantalla, seis pares de
 * literales sueltos que nadie declaró.
 */
const SECCIONES_DEL_INFORME: Array<[string, string]> = [
  ['Portada', 'Nombre del predio, ubicación, superficie, perímetro, clima Köppen y el plano. Con tu logo y tus datos si tu plan lo incluye.'],
  ['Resumen ejecutivo', 'Los indicadores clave y los aspectos a considerar, según los umbrales de cada análisis.'],
  ['Una sección por análisis', 'Clima, suelo, agua, relieve, contexto… en orden, cada uno con la fuente del dato registrada.'],
  ['Economía y carbono', 'El presupuesto con su retorno, y el carbono con su equivalencia.'],
  ['Anexo', 'Fuentes, métodos, licencias y notas. Acá queda registrado, por ejemplo, si calibraste la lluvia con una estación propia.'],
  ['Exportaciones', 'Además del informe: imagen del plano, DXF para CAD, GeoJSON, KML y GPX.'],
];

/**
 * El precio de un plan, dicho como lo lee una persona.
 *
 * Los dos importes son `number | null` y viajan juntos: o el plan es gratis y
 * los dos son nulos, o se cobra y los dos son números. Se pregunta por los
 * dos igual, porque la plantilla de arriba imprimía «US$ null/año» sin que
 * nada se pusiera rojo, y en este repo un número plausible y equivocado es
 * peor que una pantalla vacía.
 */
function precioDe(plan: AcequiaPlanDefinition, t: Traductor): string {
  return plan.monthlyUsd === null || plan.annualUsd === null
    ? t('gratis')
    : t('US$ {mes}/mes · US$ {anual}/año', {
        mes: plan.monthlyUsd, anual: plan.annualUsd,
      });
}

/** Los permisos que cada plan agrega respecto del anterior. */
function loQueSuma(plan: AcequiaPlanId): AcequiaFeature[] {
  return (Object.keys(ACEQUIA_FEATURES) as AcequiaFeature[])
    .filter(f => ACEQUIA_FEATURES[f] === plan);
}

/**
 * El salto de capacidad respecto del plan anterior, dicho como frase.
 *
 * Sin esto la tarjeta de Profesional muestra un solo renglón —el informe con
 * marca propia— y parece que no agrega nada, cuando lo que se paga ahí es
 * pasar de dos proyectos a diez. Sale de los mismos números del catálogo, así
 * que no hay nada escrito a mano que pueda quedar viejo.
 *
 * Recibe el traductor porque **arma una oración**, y una oración armada en
 * pedazos no se traduce: cada mitad viaja entera al catálogo con su marca
 * adentro y lo único que pone este código es el `·` que las separa, que no es
 * una palabra de nadie.
 */
function saltoDeCapacidad(plan: AcequiaPlanId, t: Traductor): string | null {
  const orden = (Object.values(ACEQUIA_PLANS))
    .sort((a, b) => ACEQUIA_PLAN_ORDER[a.id] - ACEQUIA_PLAN_ORDER[b.id]);
  const i = orden.findIndex(p => p.id === plan);
  const previo = i > 0 ? orden[i - 1] : undefined;
  const actual = orden[i];
  if (!previo || !actual) return null;

  const partes: string[] = [];
  if (actual.projects > previo.projects) {
    partes.push(t('{proyectos} proyectos activos en vez de {antes}', {
      proyectos: actual.projects, antes: previo.projects,
    }));
  }
  if (actual.seats > previo.seats) {
    partes.push(t('{cuentas} cuentas en vez de {antes}', {
      cuentas: actual.seats, antes: previo.seats,
    }));
  }
  return partes.length > 0 ? partes.join(' · ') : null;
}

/** Las fuentes de relieve que se le pueden explicar a alguien, en orden útil. */
const FUENTES_DEM: FuenteRelieve[] = (
  ['gem15', 'glo30', 'usgs3dep', 'ignfr', 'ignes', 'hrdemca', 'ahnnl', 'swisstopo', 'ideuy', 'usuario'] as const
).filter(f => TERRITORIO_DEM[f] !== null);

function Seccion({ id, num, titulo, bajada, children }: {
  id: string; num: string; titulo: string; bajada: string; children: React.ReactNode;
}) {
  return (
    <section id={id} className="border-bone-200 scroll-mt-20 border-t py-12">
      <div className="flex items-baseline gap-3">
        <span className="font-display text-water-500 text-base font-semibold">{num}</span>
        <h2 className="font-display text-ink-950 text-3xl leading-tight">{titulo}</h2>
      </div>
      <p className="text-ink-700/70 mt-3 max-w-3xl text-base leading-relaxed">{bajada}</p>
      <div className="mt-8">{children}</div>
    </section>
  );
}

export default async function GuidePage() {
  const locale = await idiomaDeRenderizado();
  const t = textos(locale);
  /** Todo lo que sale de `lib/guia.ts` se traduce acá, con su dato. */
  const tg = (es: string) => t(es, DATOS_GUIA);
  /**
   * Las cuatro oraciones que resaltan una palabra adentro.
   *
   * Se llama `tr` y no se pasa `rico(t, ...)` directo a propósito: el
   * guardia busca las claves con `\btr?\(`, así que una oración escrita
   * dentro de `rico(t, '...')` queda fuera de su cobertura. El nombre es
   * parte del contrato.
   */
  const tr: TraductorRico = (es, valores, fuerte) => rico(t, es, valores, fuerte);

  const porPeldano = PELDANOS.map(p => ({
    peldano: p,
    tools: HERRAMIENTAS.filter(h => h.peldano === p.id),
  }));

  return (
    <main className="bg-bone-50 min-h-screen px-4 py-10">
      <ScriptIdioma locale={locale} />
      <div className="mx-auto max-w-5xl">
        <header className="mb-12 flex flex-wrap items-center justify-between gap-4">
          <img
            src="/marca/logo-color.png"
            alt="acequia"
            width={1200}
            height={395}
            className="h-9 w-auto"
          />
          {/* Los dos destinos valen con sesión y sin ella: quien no entró
              todavía cae en el login y vuelve acá después. Preguntar por la
              sesión sólo para elegir el texto del enlace volvería dinámica una
              página que es texto y puede vivir en el CDN. */}
          <div className="flex gap-4 text-sm">
            <Link href="/bienvenida" className="text-moss-700 hover:underline">{t('Primeros pasos')}</Link>
            <Link href="/mapa" className="text-moss-700 hover:underline">{t('Ir al mapa')}</Link>
          </div>
        </header>

        <section className="max-w-3xl">
          <p className="eyebrow">{t('Manual de uso')}</p>
          <h1 className="font-display text-ink-950 mt-3 text-4xl leading-tight md:text-5xl">
            {t('Cómo leer un predio.')}
          </h1>
          <p className="text-ink-700/75 mt-5 text-lg leading-relaxed">
            {t('acequia no es una lista de botones sueltos: es una cadena.')}{' '}
            {tr(
              'Los mojones dibujan el predio, el *clima* y el *relieve* son las dos raíces, y de ellas se desprende casi todo lo demás.',
              undefined,
              texto => <strong className="text-ink-950">{texto}</strong>,
            )}{' '}
            {t('Si entendés esas dos raíces, entendés la app entera.')}
          </p>
          <div className="border-water-200 text-ink-700/75 mt-7 rounded-xl border bg-white p-5 text-sm leading-relaxed shadow-paper">
            <strong className="text-ink-950">{t('Antes de empezar, escribí tu pregunta.')}</strong>{' '}
            {t('Por dónde captar agua, dónde ubicar la casa, cuántos animales entran, qué sector observar de cerca. Una lectura territorial sin pregunta devuelve muchos números y ninguna decisión.')}
          </div>
        </section>

        <nav aria-label={t('Secciones de la guía')} className="mt-10 flex flex-wrap gap-2">
          {SECCIONES.map(s => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="border-bone-200 text-ink-700/75 hover:border-moss-500 hover:text-moss-700 rounded-lg border bg-white px-3 py-1.5 text-xs font-medium transition-colors"
            >
              {t(s.label)}
            </a>
          ))}
        </nav>

        {/* ── 01 · Para quién es ───────────────────────────────────────── */}
        <Seccion
          id="perfiles"
          num="01"
          titulo={t('Para quién es esto')}
          bajada={t('La misma lectura sirve a gente que llega con preguntas muy distintas. Estos son los recorridos más frecuentes, cada uno con lo que conviene mirar primero y con lo que esa persona en particular va a esperar y acequia no hace.')}
        >
          <div className="grid gap-4 md:grid-cols-2">
            {PERFILES.map(p => (
              <article key={p.id} className="border-bone-200 rounded-2xl border bg-white p-6">
                <h3 className="font-display text-ink-950 text-xl leading-snug">{tg(p.titulo)}</h3>
                <p className="text-ink-700/70 mt-3 text-sm leading-relaxed">{tg(p.llega)}</p>
                <p className="text-ink-700/75 mt-4 text-sm leading-relaxed">
                  <span className="text-water-500 font-semibold">{t('Recorrido')} · </span>
                  {tg(p.recorrido)}
                </p>
                <p className="border-sun-300 bg-sun-50 text-ink-700/80 mt-4 rounded-lg border-l-2 px-3 py-2 text-sm leading-relaxed">
                  <span className="text-ink-950 font-semibold">{t('Ojo')} · </span>
                  {tg(p.ojo)}
                </p>
              </article>
            ))}
          </div>
        </Seccion>

        {/* ── 02 · El orden ────────────────────────────────────────────── */}
        <Seccion
          id="orden"
          num="02"
          titulo={t('El orden de trabajo')}
          bajada={t('El riel de herramientas de /mapa está ordenado según la Escala de Permanencia de P. A. Yeomans: de lo que no se puede cambiar a lo que cambia todos los años. No hace falta hacer todo, pero sí en este orden — cada peldaño deja habilitado el siguiente.')}
        >
          <ol className="divide-bone-200 border-bone-200 divide-y border-y">
            {PELDANOS.map((p, i) => (
              <li key={p.id} className="grid grid-cols-[2.5rem_1fr] gap-4 py-5">
                <span className="font-display text-water-500 text-xl">
                  {String(i).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-ink-950 text-lg font-semibold">{tg(p.titulo)}</h3>
                  <p className="text-ink-700/70 mt-1 text-sm leading-relaxed">{tg(p.que)}</p>
                  <p className="text-ink-700/55 mt-2 text-sm leading-relaxed">
                    <span className="font-medium">{t('Por qué acá')} · </span>{tg(p.porque)}
                  </p>
                  {PRIMEROS_PASOS.filter(x => x.peldano === p.id).map(x => (
                    <p key={x.id} className="text-ink-700/70 mt-2 text-sm leading-relaxed">
                      <span className="text-moss-700 font-medium">{t('Para empezar')} · </span>{tg(x.ahora)}
                    </p>
                  ))}
                </div>
              </li>
            ))}
          </ol>
          <div className="border-moss-300 bg-moss-50 text-ink-700/80 mt-7 rounded-xl border p-5 text-sm leading-relaxed">
            <strong className="text-ink-950">{t('La lección práctica.')}</strong>{' '}
            {t('Si abrís un panel de diseño y aparece vacío o te manda a calcular otra cosa, casi siempre falta una de las dos raíces.')}{' '}
            {tr(
              'Corré *Clima* y *Topografía* y el resto se enciende solo.',
              undefined,
              texto => <strong className="text-ink-950">{texto}</strong>,
            )}
          </div>
        </Seccion>

        {/* ── 03 · Las herramientas ────────────────────────────────────── */}
        <Seccion
          id="herramientas"
          num="03"
          titulo={t('Las herramientas, una por una')}
          bajada={t('Qué hace cada una, qué necesita tener calculado antes y qué deja disponible para las demás. Están agrupadas igual que en el riel del mapa.')}
        >
          <div className="space-y-10">
            {porPeldano.map(({ peldano, tools }) => (
              <div key={peldano.id}>
                <h3 className="text-water-500 border-bone-200 border-b pb-2 text-xs font-semibold tracking-[0.18em] uppercase">
                  {tg(peldano.titulo)}
                </h3>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {tools.map(h => (
                    <article key={h.id} className="border-bone-200 rounded-2xl border bg-white p-5">
                      <h4 className="font-display text-ink-950 text-lg">
                        {tg(ROTULO_HERRAMIENTA[h.id])}
                      </h4>
                      <p className="text-ink-700/70 mt-2 text-sm leading-relaxed">{tg(h.que)}</p>
                      <dl className="border-bone-200 mt-4 space-y-1.5 border-t pt-3 text-xs">
                        <div className="flex gap-2">
                          <dt className="text-ink-700/50 w-16 shrink-0">{t('Necesita')}</dt>
                          <dd className="text-ink-700/75">{h.necesita ? tg(h.necesita) : t('nada — es el punto de partida')}</dd>
                        </div>
                        <div className="flex gap-2">
                          <dt className="text-ink-700/50 w-16 shrink-0">{t('Produce')}</dt>
                          <dd className="text-ink-700/75">{tg(h.produce)}</dd>
                        </div>
                      </dl>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Seccion>

        {/* ── 04 · Cómo se lee un número ───────────────────────────────── */}
        <Seccion
          id="lectura"
          num="04"
          titulo={t('Cómo se lee un número de acequia')}
          bajada={t('Esta app no falla estrellándose: fallaría imprimiendo un número plausible y equivocado, que alguien usaría para excavar. Por eso cada resultado viene con la información necesaria para saber cuánto pesa. Estas seis reglas valen para todos los paneles.')}
        >
          <div className="grid gap-4 md:grid-cols-2">
            {REGLAS_DE_LECTURA.map(r => (
              <article key={r.titulo} className="border-bone-200 rounded-2xl border bg-white p-6">
                <h3 className="text-ink-950 text-base font-semibold">{tg(r.titulo)}</h3>
                <p className="text-ink-700/70 mt-2 text-sm leading-relaxed">{tg(r.texto)}</p>
              </article>
            ))}
          </div>
        </Seccion>

        {/* ── 05 · Límites ─────────────────────────────────────────────── */}
        <Seccion
          id="limites"
          num="05"
          titulo={t('Lo que acequia no hace')}
          bajada={t('Dicho en una lista y no escondido en la letra chica, porque es lo que evita que alguien tome una decisión cara con la herramienta equivocada.')}
        >
          <ul className="divide-bone-200 border-bone-200 divide-y overflow-hidden rounded-2xl border bg-white">
            {LIMITES.map(l => (
              <li key={l} className="text-ink-700/75 px-6 py-4 text-sm leading-relaxed">{tg(l)}</li>
            ))}
          </ul>
        </Seccion>

        {/* ── 06 · El informe ──────────────────────────────────────────── */}
        <Seccion
          id="informe"
          num="06"
          titulo={t('El informe: donde todo se junta')}
          bajada={t('El producto final. Cada análisis que corriste aporta su sección; lo que no corriste, simplemente no aparece. Por eso conviene recorrer las dos raíces antes de generarlo.')}
        >
          <div className="grid gap-4 md:grid-cols-2">
            {SECCIONES_DEL_INFORME.map(([titulo, detalle]) => (
              <article key={titulo} className="border-bone-200 rounded-2xl border bg-white p-5">
                <h3 className="text-ink-950 text-base font-semibold">{t(titulo)}</h3>
                <p className="text-ink-700/70 mt-2 text-sm leading-relaxed">{t(detalle)}</p>
              </article>
            ))}
          </div>
          <div className="bg-ink-950 text-bone-50 mt-7 rounded-2xl p-6">
            <p className="eyebrow !text-water-300">{t('Regla de oro')}</p>
            <p className="text-bone-50/80 mt-3 max-w-3xl text-sm leading-relaxed">
              {t('El informe refleja exactamente lo que calculaste. Y en el informe nada queda plegado: todas las cautelas se imprimen enteras, porque el papel se lee sin hacer clic.')}
            </p>
          </div>
        </Seccion>

        {/* ── 07 · Capturas ────────────────────────────────────────────── */}
        <section className="border-bone-200 border-t py-12">
          <h2 className="font-display text-ink-950 text-2xl">{t('Así se ve')}</h2>
          <p className="text-ink-700/70 mt-2 max-w-3xl text-sm leading-relaxed">
            {t('Capturas sobre un predio de prueba. Hacé clic para verlas en grande.')}
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
            {CAPTURAS.map(c => (
              <a
                key={c.archivo}
                href={`/img/guia/${c.archivo}`}
                target="_blank"
                rel="noopener"
                className="border-bone-200 hover:border-moss-500 block overflow-hidden rounded-xl border bg-white transition-colors"
              >
                <img src={`/img/guia/${c.archivo}`} alt={tg(c.alt)} loading="lazy" className="w-full" />
              </a>
            ))}
          </div>
        </section>

        {/* ── 08 · Los planes ──────────────────────────────────────────── */}
        <Seccion
          id="planes"
          num="07"
          titulo={t('Los planes')}
          bajada={t('El plan {plan} empieza con {dias} días de acceso completo; si cancelás antes del primer cobro, la cuenta sigue en Semilla. Profesional y Estudio se cobran desde el primer día, y se puede pasar a ellos durante la prueba o después. Esta tabla se arma leyendo el mismo catálogo que aplica los permisos, así que no puede decir un precio que no sea el que se cobra.', {
            plan: ACEQUIA_PLANS[ACEQUIA_TRIAL_PLAN].name,
            dias: ACEQUIA_TRIAL_DAYS,
          })}
        >
          <div className="grid gap-4 md:grid-cols-2">
            {(Object.values(ACEQUIA_PLANS)
              .sort((a, b) => ACEQUIA_PLAN_ORDER[a.id] - ACEQUIA_PLAN_ORDER[b.id]))
              .map(plan => (
                <article key={plan.id} className="border-bone-200 rounded-2xl border bg-white p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-ink-950 text-2xl">{plan.name}</h3>
                    <span className="text-water-500 text-sm font-semibold">
                      {precioDe(plan, t)}
                    </span>
                  </div>
                  <p className="text-ink-700/70 mt-2 text-sm">
                    {plan.projects === 1
                      ? t('1 proyecto activo')
                      : t('{n} proyectos activos', { n: plan.projects })}
                    {plan.seats > 1 ? ` · ${t('{n} cuentas', { n: plan.seats })}` : ''}
                    {plan.id === 'semilla'
                      ? ` · ${t('el relieve, hasta {ha} ha', {
                          ha: ACEQUIA_TOPO_SEMILLA_HA,
                        })}`
                      : ''}
                    {` · ${t('{n} preguntas al asistente por mes', { n: ACEQUIA_PREGUNTAS_MES[plan.id] })}`}
                    {` · ${plan.id === 'semilla'
                      ? t('{n} anotaciones en la bitácora', { n: ACEQUIA_BITACORA_SEMILLA })
                      : t('bitácora sin tope')}`}
                  </p>
                  <p className="text-ink-700/55 mt-3 text-xs font-medium tracking-wide uppercase">
                    {plan.id === 'semilla' ? t('Incluye') : t('Suma al plan anterior')}
                  </p>
                  <ul className="text-ink-700/75 mt-2 space-y-1 text-sm">
                    {saltoDeCapacidad(plan.id, t) && (
                      <li className="text-ink-950 flex gap-2 leading-relaxed font-medium">
                        <span className="text-moss-500 shrink-0">·</span>
                        {saltoDeCapacidad(plan.id, t)}
                      </li>
                    )}
                    {loQueSuma(plan.id).map(f => (
                      <li key={f} className="flex gap-2 leading-relaxed">
                        <span className="text-moss-500 shrink-0">·</span>
                        {tg(ROTULO_FEATURE[f])}
                      </li>
                    ))}
                  </ul>
                  {!plan.selfCheckout && plan.monthlyUsd !== null && (
                    <p className="border-bone-200 text-ink-700/60 mt-4 border-t pt-3 text-xs leading-relaxed">
                      {t('El alta de este plan pasa por una persona: escribinos y lo damos de alta.')}
                    </p>
                  )}
                </article>
              ))}
          </div>
        </Seccion>

        {/* ── 09 · Relieve ─────────────────────────────────────────────── */}
        <Seccion
          id="relieve"
          num="08"
          titulo={t('De dónde sale el relieve')}
          bajada={t('Todo lo topográfico —curvas, escorrentías, cuencas, aptitud, keyline, master plan— sale de un modelo de elevación. Por defecto se usa el global; donde hay un servicio nacional de mayor resolución con licencia clara, la app lo elige sola. La fuente activa se muestra en el mapa y en el informe.')}
        >
          <div className="divide-bone-200 border-bone-200 divide-y overflow-hidden rounded-2xl border bg-white">
            {FUENTES_DEM.map(f => (
              <div key={f} className="px-6 py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  {/* La línea de atribución de abajo no pasa por el traductor:
                      es la que cada licencia exige, y por el §4.2 del plan de
                      idiomas se reproduce como se publicó. El nombre corto sí:
                      varios llevan un país adentro. */}
                  <h3 className="text-ink-950 text-base font-semibold">{t(ETIQUETA_RELIEVE[f])}</h3>
                  <span className="text-water-500 text-xs font-semibold">
                    {f === 'usuario'
                      ? t('el paso del archivo que subas')
                      : PASO_FINO_RELIEVE[f] != null
                        ? t('~{fino} a {grueso} m de paso', {
                            fino: PASO_FINO_RELIEVE[f],
                            grueso: PASO_RELIEVE[f],
                          })
                        : t('~{paso} m de paso', {
                            paso: PASO_RELIEVE[f],
                          })}
                  </span>
                </div>
                <p className="text-ink-700/70 mt-1 text-sm leading-relaxed">{tg(TERRITORIO_DEM[f] ?? '')}</p>
                <p className="text-ink-700/50 mt-1 text-xs leading-relaxed">{t(CREDITO_RELIEVE[f])}</p>
              </div>
            ))}
          </div>
          <p className="text-ink-700/70 mt-6 max-w-3xl text-sm leading-relaxed">
            {t('El paso que figura arriba es el conservador: el que se puede prometer en cualquier punto de la cobertura, no el del folleto. Donde aparecen dos números es porque esa fuente publica las dos resoluciones del mismo lugar y la app pide la fina cuando el predio es lo bastante chico como para que la grilla la resuelva; cuál se usó lo dice el panel de topografía.')}{' '}
            {tr(
              'Y el paso *efectivo* de tu predio puede ser mayor, porque también depende de cuántos nodos se muestrean sobre esa superficie.',
              undefined,
              texto => <em>{texto}</em>,
            )}{' '}
            {t('Ese es el número que decide hasta qué intervalo de curvas tiene sentido dibujar.')}
          </p>
          <h3 className="text-ink-950 mt-8 text-base font-semibold">
            {t('¿Tu país no está en la lista?')}
          </h3>
          <p className="text-ink-700/70 mt-2 max-w-3xl text-sm leading-relaxed">
            {tr(
              'Conseguí el modelo oficial y cargalo desde *{menu} → {item}*: de ahí salen las curvas, los swales, el keyline y la represa. Tiene que ser un GeoTIFF; si viene en otro formato se convierte con QGIS, que es gratis.',
              { menu: t('Importar'), item: t('MDE propio (relieve)') },
              texto => <strong className="text-ink-950">{texto}</strong>,
            )}
          </p>
          <ul className="divide-bone-200 border-bone-200 mt-4 divide-y overflow-hidden rounded-2xl border bg-white">
            {DEM_PARA_IMPORTAR.map(d => (
              <li key={d.fuente} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 px-6 py-3 text-sm">
                <span className="text-ink-950 w-24 shrink-0 font-semibold">{tg(d.pais)}</span>
                <span className="text-ink-700/75">{d.fuente}</span>
                <span className="text-ink-700/50 text-xs">{tg(d.donde)}</span>
              </li>
            ))}
          </ul>
          <p className="text-ink-700/70 mt-4 max-w-3xl text-sm leading-relaxed">
            {t('Uno de LiDAR mide el suelo entre los árboles; uno hecho con fotos aéreas lo estima. Y hay dos que circulan mucho y no suman nada: el de 12,5 m que acompaña a las imágenes de ALOS PALSAR y el TOPODATA de Brasil son el SRTM, de 30 y de 90 m, repartido en píxeles más chicos.')}
          </p>
        </Seccion>

        {/* ── 10 · Problemas ───────────────────────────────────────────── */}
        <Seccion
          id="problemas"
          num="09"
          titulo={t('Si algo no aparece')}
          bajada={t('Casi todas las veces que la app parece rota, en realidad está avisando el límite del dato. Estos son los casos frecuentes.')}
        >
          <div className="space-y-3">
            {SINTOMAS.map(s => (
              <article key={s.sintoma} className="border-bone-200 rounded-2xl border bg-white p-5">
                <h3 className="text-ink-950 text-base font-semibold">«{tg(s.sintoma)}»</h3>
                <p className="text-ink-700/70 mt-2 text-sm leading-relaxed">{tg(s.porque)}</p>
                <p className="text-moss-700 mt-2 text-sm leading-relaxed">
                  <span className="font-semibold">{t('Qué hacer')} · </span>{tg(s.hacer)}
                </p>
              </article>
            ))}
          </div>
        </Seccion>

        {/* ── 11 · Glosario ────────────────────────────────────────────── */}
        <Seccion
          id="glosario"
          num="10"
          titulo={t('Glosario')}
          bajada={t('Las palabras que la app usa sin explicar cada vez. Están acá porque la misma pantalla la lee alguien que diseña en permacultura y alguien que dimensiona una cañería, y no comparten vocabulario.')}
        >
          <dl className="divide-bone-200 border-bone-200 divide-y overflow-hidden rounded-2xl border bg-white">
            {GLOSARIO.map(gl => (
              <div key={gl.termino} className="px-6 py-4">
                <dt className="text-ink-950 text-sm font-semibold">{tg(gl.termino)}</dt>
                <dd className="text-ink-700/70 mt-1 text-sm leading-relaxed">{tg(gl.definicion)}</dd>
              </div>
            ))}
          </dl>
        </Seccion>

        <section className="border-bone-200 flex flex-wrap items-center gap-3 border-t pt-10">
          <Link
            href="/mapa"
            className="bg-moss-700 hover:bg-moss-900 rounded-lg px-5 py-3 text-sm font-semibold text-white transition-colors"
          >
            {t('Aplicarlo en el mapa')}
          </Link>
          <a
            href={`mailto:${PROVEEDOR.email}?subject=Consulta%20sobre%20acequia`}
            className="border-bone-200 text-ink-700 hover:border-moss-500 rounded-lg border bg-white px-5 py-3 text-sm font-semibold transition-colors"
          >
            {t('Preguntar por una fuente')}
          </a>
          <span className="text-ink-700/55 text-xs">
            {t('Dentro del mapa, Ctrl+K abre el buscador de herramientas y atajos.')}
          </span>
        </section>
      </div>
    </main>
  );
}

import Link from 'next/link';
import { Container, Section, Eyebrow } from '@arteytierra/ui';
import { Droplets, CloudRain, Waves, Sprout } from 'lucide-react';
import { formatearNumero } from '@arteytierra/i18n/numeros';
import { leerNumeroEscrito, numeroParaEditar } from '@arteytierra/i18n/numeroEscrito';
import { buildMetadata } from '@/lib/seo/meta';
import { ACEQUIA_APP_URL } from '@/lib/terreno/app-url';
import { buscarLugar, pedirPrediagnostico } from '@/lib/terreno/prediagnostico';

/**
 * «¿Cuánta agua tiene tu campo?» — el prediagnóstico hídrico en el sitio.
 *
 * Es la misma pregunta que contesta `app.acequia.app/prediagnostico` y los
 * números son exactamente los mismos: los calcula acequia y esta página los
 * pide desde el servidor. Lo que cambia es el alcance, y es deliberado: acá va
 * el resumen —lluvia, déficit, agua que se podría juntar, ecorregión y una
 * práctica del lugar— y el detalle, con los doce meses y los avisos completos,
 * está en la app. La vidriera muestra; la herramienta trabaja.
 *
 * ## Por qué existe
 *
 * Hasta hoy arteytierra.org no tenía una sola página de acequia que se pudiera
 * probar: `/acequia` es un folleto y la app empieza en un login. Ésta devuelve
 * un resultado del campo de quien entra, sin pedirle nada, y por eso es también
 * la única de las dos que un buscador puede traer por una pregunta real.
 *
 * ## Sin JavaScript
 *
 * Todo el camino es `form` + `GET`: se busca el lugar, se elige entre las
 * coincidencias y se ve el resultado, tres páginas, ningún script. No es
 * nostalgia: es lo que hace que el número esté en el HTML.
 */

export const metadata = buildMetadata({
  title: '¿Cuánta agua tiene tu campo? Prediagnóstico hídrico gratis',
  eyebrow: 'acequia',
  path: '/acequia/agua',
  description:
    'Poné dónde está el predio y cuántas hectáreas tiene: cuánto llueve ahí, en '
    + 'qué parte del año cae, cuánta agua falta, cuánta se podría juntar y en qué '
    + 'ecorregión estás. Con las fuentes a la vista y sin crear cuenta.',
});

/**
 * NASA POWER puede tardar hasta medio minuto en un punto que nadie consultó
 * antes, y este render espera esa respuesta. Sin esta línea rige el default de
 * la plataforma y la página muere antes de tener qué mostrar.
 */
export const maxDuration = 60;

interface Params {
  lugar?: string;
  lat?: string;
  lng?: string;
  ha?: string;
  nombre?: string;
}

/** Una coordenada va con punto en todos los idiomas: «-31.423» no son miles. */
function coordenada(v: string | undefined): number | null {
  if (v === undefined || v.trim() === '') return null;
  const n = Number(v.replace(',', '.'));
  return Number.isFinite(n) ? n : null;
}

export default async function AguaDelCampoPage({
  searchParams,
}: {
  searchParams: Promise<Params>;
}) {
  const sp = await searchParams;
  const haEscrita = sp.ha?.trim() ?? '';
  const haLeida = leerNumeroEscrito(haEscrita);
  const ha = haLeida ?? 10;
  const lat = coordenada(sp.lat);
  const lng = coordenada(sp.lng);
  const consulta = sp.lugar?.trim() ?? '';

  // Tres estados, en el orden en que los ve quien entra: el formulario vacío,
  // la lista de coincidencias y el resultado.
  const busqueda = lat === null && consulta.length >= 3 ? await buscarLugar(consulta) : null;
  const resultado = lat !== null && lng !== null ? await pedirPrediagnostico(lat, lng, ha) : null;

  return (
    <Section>
      <Container className="max-w-3xl">
        <Eyebrow>acequia · gratis y sin cuenta</Eyebrow>
        <h1 className="mt-2 font-display text-4xl md:text-5xl text-ink-950">
          ¿Cuánta agua tiene tu campo?
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-800/70">
          Poné dónde está el predio y cuántas hectáreas tiene. Te decimos cuánto
          llueve ahí, en qué parte del año cae, cuánta agua falta, cuánta se
          podría juntar y en qué ecorregión estás parado —con la fuente de cada
          número y con lo que cada número no sabe.
        </p>

        <form method="get" className="mt-8 flex flex-wrap items-end gap-3">
          <label className="min-w-[15rem] flex-1">
            <span className="block text-sm font-medium text-ink-800/70">Dónde está el predio</span>
            <input
              type="text"
              name="lugar"
              defaultValue={sp.nombre ?? consulta}
              placeholder="Localidad, paraje o departamento"
              className="mt-1 w-full rounded-xl border border-ink-950/10 bg-bone-50 px-3 py-2 text-ink-950"
            />
          </label>
          <label>
            <span className="block text-sm font-medium text-ink-800/70">Superficie (ha)</span>
            <input
              type="text"
              name="ha"
              inputMode="decimal"
              defaultValue={numeroParaEditar(ha, 4)}
              className="mt-1 w-28 rounded-xl border border-ink-950/10 bg-bone-50 px-3 py-2 text-ink-950"
            />
          </label>
          <button
            type="submit"
            className="rounded-xl bg-moss-700 px-5 py-2 text-sm font-medium text-white"
          >
            Ver el agua
          </button>
        </form>

        {haEscrita !== '' && haLeida === null && (
          <p className="mt-6 text-sm text-ink-950">
            No entendimos «{haEscrita}» como superficie, así que va con {ha} hectáreas. Escribí
            sólo el número, por ejemplo 1.200 o 12,5.
          </p>
        )}

        {busqueda && !busqueda.ok && (
          <p className="mt-6 rounded-xl border border-ink-950/10 bg-bone-50 p-4 text-sm text-ink-950">
            {busqueda.error}
          </p>
        )}

        {busqueda?.ok && busqueda.lugares.length === 0 && (
          <p className="mt-6 text-sm text-ink-800/70">
            No encontramos ese lugar. Probá con la localidad más cercana.
          </p>
        )}

        {busqueda?.ok && busqueda.lugares.length > 0 && (
          <div className="mt-6">
            <p className="text-sm text-ink-800/70">Elegí cuál es:</p>
            <ul className="mt-2 divide-y divide-ink-950/10 rounded-xl border border-ink-950/10 bg-bone-50">
              {busqueda.lugares.map(l => (
                <li key={`${l.lat},${l.lng}`}>
                  <Link
                    href={`/acequia/agua?lat=${l.lat}&lng=${l.lng}&ha=${encodeURIComponent(numeroParaEditar(ha, 4))}&nombre=${encodeURIComponent(l.nombre)}`}
                    className="block px-3 py-2 text-sm text-ink-950 hover:text-moss-700"
                  >
                    {l.nombre}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {resultado && !resultado.ok && (
          <p className="mt-8 rounded-xl border border-ink-950/10 bg-bone-50 p-4 text-sm text-ink-950">
            {resultado.error}
          </p>
        )}

        {resultado?.ok && (() => {
          const { prediagnostico: p, ecorregion, ficha, practica, atribuciones } = resultado.datos;
          return (
            <div className="mt-10 space-y-6">
              <p className="text-sm text-ink-800/70">
                {sp.nombre ? `${sp.nombre} · ` : ''}
                {p.lat.toFixed(4)}, {p.lng.toFixed(4)} · {formatearNumero(p.superficie_ha)} ha
              </p>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-ink-950/10 bg-bone-50 p-5">
                  <CloudRain className="h-5 w-5 text-moss-700" aria-hidden="true" />
                  <p className="mt-3 text-sm text-ink-800/70">Lluvia del año</p>
                  <p className="font-display text-3xl text-ink-950">
                    {formatearNumero(p.lluvia_anual_mm)} mm
                  </p>
                </div>
                <div className="rounded-2xl border border-ink-950/10 bg-bone-50 p-5">
                  <Droplets className="h-5 w-5 text-moss-700" aria-hidden="true" />
                  <p className="mt-3 text-sm text-ink-800/70">Agua que falta en el año</p>
                  <p className="font-display text-3xl text-ink-950">
                    {formatearNumero(p.balance.deficit_anual_mm)} mm
                  </p>
                  <p className="mt-1 text-xs text-ink-800/70">
                    {p.balance.meses_con_deficit} de 12 meses con déficit
                  </p>
                </div>
                <div className="rounded-2xl border border-ink-950/10 bg-bone-50 p-5">
                  <Waves className="h-5 w-5 text-moss-700" aria-hidden="true" />
                  <p className="mt-3 text-sm text-ink-800/70">Se podría juntar</p>
                  <p className="font-display text-2xl text-ink-950">
                    {formatearNumero(p.cosecha.volumen_min_m3)} a{' '}
                    {formatearNumero(p.cosecha.volumen_max_m3)} m³
                  </p>
                  <p className="mt-1 text-xs text-ink-800/70">por año</p>
                </div>
              </div>

              <div className="rounded-2xl border border-ink-950/10 bg-bone-50 p-5">
                <h2 className="font-display text-xl text-ink-950">Cuándo llueve</h2>
                <table className="mt-3 w-full text-sm">
                  <tbody className="text-ink-950">
                    {p.temporadas.map(t => (
                      <tr key={t.meses} className="border-t border-ink-950/10 first:border-0">
                        <td className="py-1.5">{t.nombre}</td>
                        <td className="py-1.5 text-ink-800/70">{t.meses}</td>
                        <td className="py-1.5 text-right">{formatearNumero(t.precip_mm)} mm</td>
                        <td className="py-1.5 text-right">{Math.round(t.fraccion * 100)} %</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-3 text-sm text-ink-800/70">
                  El mes más seco es {p.mes_mas_seco} y el más húmedo {p.mes_mas_humedo}.
                  El clima, medido por la relación entre lo que llueve y lo que la
                  atmósfera pide, es {p.aridez.clase.toLowerCase()}.
                </p>
              </div>

              {ecorregion && (
                <div className="rounded-2xl border border-ink-950/10 bg-bone-50 p-5">
                  <Sprout className="h-5 w-5 text-moss-700" aria-hidden="true" />
                  <h2 className="mt-3 font-display text-xl text-ink-950">
                    {ecorregion.emoji} {ecorregion.eco_name}
                  </h2>
                  <p className="mt-1 text-sm text-ink-800/70">{ecorregion.bioma}</p>
                  {ficha && (
                    <p className="mt-3 text-sm leading-relaxed text-ink-800/70">{ficha.resumen}</p>
                  )}
                </div>
              )}

              {practica && (
                <div className="rounded-2xl border border-moss-700/30 bg-bone-50 p-5">
                  <p className="text-sm text-ink-800/70">Acá ya se hizo antes</p>
                  <h2 className="mt-1 font-display text-xl text-ink-950">{practica.practica}</h2>
                  <p className="mt-1 text-sm text-ink-800/70">{practica.periodo}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-800/70">{practica.detalle}</p>
                </div>
              )}

              <div className="rounded-2xl border border-ink-950/10 p-5">
                <h2 className="font-display text-lg text-ink-950">
                  Lo que hay que saber de estos números
                </h2>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-800/70">
                  {p.avisos.map(a => <li key={a}>· {a}</li>)}
                  <li>· {p.cosecha.aviso}</li>
                </ul>
                <h3 className="mt-4 text-sm font-medium text-ink-950">De dónde salen</h3>
                <ul className="mt-2 space-y-1 text-xs text-ink-800/70">
                  {p.fuentes.map(f => (
                    <li key={f.label}>
                      {f.url
                        ? <a href={f.url} target="_blank" rel="noreferrer" className="text-moss-700 hover:underline">{f.label}</a>
                        : f.label}
                    </li>
                  ))}
                  {atribuciones.map(a => <li key={a}>{a}</li>)}
                </ul>
              </div>

              <div className="rounded-2xl border border-moss-700/30 bg-bone-50 p-6">
                <h2 className="font-display text-2xl text-ink-950">Y esto es sólo el punto</h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-800/70">
                  Dibujando el predio, acequia calcula por dónde corre el agua:
                  la cuenca que aporta a cada punto, cuánto escurre, dónde da el
                  nivel para una represa y cuánta tierra hay que mover, las
                  líneas clave con los criterios de Yeomans, el riego desde la
                  evapotranspiración, el suelo con datos y el master plan por
                  etapas. El primer proyecto es gratis.
                </p>
                <div className="mt-5 flex flex-wrap gap-3 text-sm">
                  <a
                    href={`${ACEQUIA_APP_URL}/registro`}
                    className="rounded-xl bg-moss-700 px-4 py-2 font-medium text-white"
                  >
                    Dibujar el predio en acequia
                  </a>
                  <a
                    href={`${ACEQUIA_APP_URL}/prediagnostico`}
                    className="px-2 py-2 text-moss-700 hover:underline"
                  >
                    Ver el detalle mes a mes
                  </a>
                </div>
              </div>
            </div>
          );
        })()}

        {!resultado && (
          <p className="mt-8 rounded-xl border border-ink-950/10 bg-bone-50 p-5 text-sm leading-relaxed text-ink-800/70">
            <strong className="text-ink-950">Es un prediagnóstico de un punto, no el análisis del predio.</strong>{' '}
            Alcanza para saber con qué agua se cuenta y si vale la pena seguir; no
            alcanza para dimensionar una obra. Para eso hay que dibujar el campo,
            y eso se hace en{' '}
            <a href={ACEQUIA_APP_URL} className="text-moss-700 hover:underline">la app</a>.
          </p>
        )}
      </Container>
    </Section>
  );
}

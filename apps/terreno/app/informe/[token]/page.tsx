import { Suspense, cache } from 'react';
import { createClient } from '@supabase/supabase-js';
import { notFound } from 'next/navigation';
import { InformeView } from '@/components/InformeView';
import { ScriptIdioma } from '@/components/ScriptIdioma';
import { idiomaDelInforme, idiomasHabilitados } from '@/lib/idiomas';
import { textos } from '@/lib/textos/servidor';
import type { InformeData } from '@/lib/informe';
import type { CalibracionPrecip } from '@/lib/clima';
import { calibrarExtremos } from '@/lib/climaCalibracionSerie';
import type { Extremos } from '@/lib/climaExtremos';
import { climaDelProyecto } from '@/lib/climaProyecto';
import type { DatosTopografia } from '@/lib/topografia';
import type { CaptacionSnapshot } from '@/lib/captacion';
import type { DatosSuelo } from '@/lib/suelos';
import type { RedAguaResumen } from '@/lib/hidraulica';
import type { CamellonResumen } from '@/lib/camellon';
import { nivelDelProyecto } from '@/lib/nivelRelieve';
import type { RepresaResumen } from '@/lib/represa';
import type { RiegoResumen } from '@/lib/riego';
import { resumirCobertura, type DatosCobertura } from '@/lib/cobertura';
import { resumirEntorno, type DatosEntorno } from '@/lib/entorno';
import { getPlanServiceRole } from '@/lib/auth/plan';
import { can } from '@/lib/entitlements';
import type { EconomiaResumen } from '@/lib/economia';
import type { CarbonoResumen } from '@/lib/carbono';
import type { Zona } from '@/lib/zonificacion';
import type { Mojon } from '@/lib/types';
import { calcularMetricas } from '@/lib/geometria';
import {
  FORMAS_ELEMENTO, leerLista, leerSeccion, seccionesDescartadas,
} from '@/lib/informeMetadatos';
import { metadatosDelInforme } from '../metadatosDeLaPagina';

// El idioma ya no sale de la request, así que nada más obliga a renderizar en
// cada visita: un informe que el dueño dejó de compartir no puede seguir en caché.
export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ token: string }>;
}

/** La fila del informe publicado, una vez por visita: la piden el título y el cuerpo. */
const leerInforme = cache(async (token: string) => {
  // ── Esta pantalla le contestaba 404 a todo el que no tuviera sesión, que es
  //    exactamente la gente para la que existe.
  //
  //    Leía la tabla con la clave anónima confiando en la política RLS
  //    «Informe público legible» de la migración 0037, que dice
  //    `informe_publico = true` y no nombra el token. Pero RLS filtra filas
  //    *después* del permiso de tabla, y la 0036 le dio a `anon` el USAGE del
  //    esquema y nunca el SELECT: `GRANT ALL ON terreno.proyectos` nombra sólo
  //    a `authenticated` y a `service_role`. Así que el pedido moría en un
  //    42501 «permission denied for table proyectos», la respuesta venía vacía
  //    y la página caía en `notFound()`. Funcionaba sólo para quien ya tenía
  //    sesión abierta en acequia —que es quien la probaba— y, de paso, a ése
  //    la política abierta le dejaba leer los informes publicados de todos los
  //    demás sin conocer ningún token.
  //
  //    Ahora el token es la credencial y no un adorno de la URL: la función
  //    `terreno.informe_por_token` (migración 0066) es SECURITY DEFINER, pide
  //    el token y devuelve una fila o ninguna. La política abierta se quita en
  //    una migración posterior, cuando esto esté desplegado y visto.
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );

  // Un token que no es un UUID lo rechaza PostgREST antes de la base, y acá
  // llega como respuesta vacía: el 404 de abajo lo cubre igual.
  const { data: filas } = await (supabase as any)
    .schema('terreno')
    .rpc('informe_por_token', { p_token: token });

  const data = Array.isArray(filas) ? filas[0] : null;
  return data?.informe_publico ? data : null;
});

export async function generateMetadata({ params }: PageProps) {
  const data = await leerInforme((await params).token);
  return metadatosDelInforme(textos(idiomaDelInforme(data?.metadatos, idiomasHabilitados())));
}

export default async function InformeTokenPage({ params }: PageProps) {
  const { token } = await params;
  const data = await leerInforme(token);
  if (!data) return notFound();

  const meta = (data.metadatos ?? {}) as Record<string, unknown>;

  // ── Lo que sigue se leía con un cast ciego por sección y por eso esta
  //    pantalla contestaba 500 con el cuerpo vacío ante un `metadatos` con
  //    otra forma. Ahora cada sección se verifica contra `lib/informeMetadatos`
  //    y la que no cumple se omite, como si el proyecto no la tuviera: el
  //    resto del informe se imprime igual. El porqué largo está en ese módulo.
  //
  //    Los mojones son la excepción que no puede degradar: sin polígono no hay
  //    predio, así que si la lista no cumple el informe no existe. Es un 404 y
  //    no una hoja a medias.
  const mojones = leerLista<Mojon>(data.mojones ?? [], FORMAS_ELEMENTO.mojon);
  if (!mojones) return notFound();

  // Queda en el log del servidor, con el nombre del proyecto, para que se
  // pueda ir a arreglar el dato. El lector no tiene cómo saber que le falta un
  // capítulo, y el dueño es el único que puede corregirlo desde /mapa.
  const descartadas = seccionesDescartadas(meta);
  if (descartadas.length) {
    console.warn(
      `[informe] «${String(data.nombre ?? '?')}»: secciones con forma `
      + `inesperada, omitidas: ${descartadas.join(', ')}`,
    );
  }

  // Marca de agua según el plan del dueño del proyecto (Semilla → con marca).
  const planDueno = data.user_id ? await getPlanServiceRole(String(data.user_id)) : 'semilla';

  // El clima guardado es el crudo: `climaDelProyecto` le repone la calibración de
  // lluvia y la corrección por altura, que viajan aparte.
  const calibracion = leerSeccion<CalibracionPrecip>(meta, 'calibracion_precip');

  // El que eligió el dueño al compartir, y no el del navegador de quien abre:
  // el lector no elige, pero tampoco puede recibir un idioma que nadie eligió.
  const locale = idiomaDelInforme(meta, idiomasHabilitados());
  const t = textos(locale);

  const topo = leerSeccion<DatosTopografia>(meta, 'topo');
  const informeData: InformeData = {
    nombre:   String(data.nombre ?? t('Terreno sin nombre')),
    fecha:    String(data.updated_at ?? new Date().toISOString()),
    mojones,
    metricas: calcularMetricas(mojones) ?? undefined,
    clima: climaDelProyecto(meta),
    // Y la serie diaria se escala al mismo dato local, que es lo que hace que
    // el capítulo de clima y el del balance hídrico hablen de la misma lluvia.
    // Es idempotente: un snapshot que ya la traiga vuelve intacto.
    extremos: calibrarExtremos(leerSeccion<Extremos>(meta, 'extremos') ?? null, calibracion) ?? undefined,
    topo,
    nivelRelieve: nivelDelProyecto(meta, topo, mojones) ?? undefined,
    captacion: leerSeccion<CaptacionSnapshot>(meta, 'captacion'),
    suelo:    leerSeccion<DatosSuelo>(meta, 'suelo'),
    redAgua:  leerSeccion<RedAguaResumen>(meta, 'red_agua'),
    camellon: leerSeccion<CamellonResumen>(meta, 'camellon'),
    represa:  leerSeccion<RepresaResumen>(meta, 'represa'),
    riego:    leerSeccion<RiegoResumen>(meta, 'riego'),
    cobertura: (() => {
      const c = leerSeccion<DatosCobertura>(meta, 'cobertura');
      return c ? resumirCobertura(c) : undefined;
    })(),
    entorno: (() => {
      const e = leerSeccion<DatosEntorno>(meta, 'entorno');
      // Las dos capas son opcionales por separado, pero un entorno sin ninguna
      // de las dos no tiene nada que contar.
      return e && (e.biodiversidad || e.ubicacion) ? resumirEntorno(e) : undefined;
    })(),
    economia: leerSeccion<EconomiaResumen>(meta, 'economia'),
    carbono:  leerSeccion<CarbonoResumen>(meta, 'carbono'),
    zonas:    leerLista<Zona>(meta['zonas'], FORMAS_ELEMENTO.zona) ?? undefined,
    conMarca: planDueno === 'semilla',
    sinRumbos: !can(planDueno, 'catastro.rumbos'),
    // El plan que manda es el del dueño del proyecto, no el de quien abre el
    // link. Si no fuera así, el informe de un Semilla se bajaría desde su
    // propio link compartido y el candado de la app no serviría para nada.
    sinDescarga: !can(planDueno, 'informe.descarga'),
    sinAprobacion: !can(planDueno, 'informe.aprobacion'),
  };

  // ── El `Suspense` es lo que hace que `error.tsx` sirva de algo.
  //
  //    Sin él, una excepción al renderizar `InformeView` en el servidor aborta
  //    el shell: Next contesta 500 y el límite de error nunca corre. Probado
  //    contra el servidor local con un `extremos.tormenta` vacío: 500 y una
  //    hoja que no dice nada. Adentro de un límite de Suspense, React manda el
  //    fallback, el navegador vuelve a renderizar ese pedazo y ahí sí lo ataja
  //    `error.tsx`: 200 y la pantalla que explica que el enlace está bien.
  //    Verificado en el navegador, no deducido del HTML.
  //
  //    En el camino bueno no cambia nada: el informe se sigue renderizando en
  //    el servidor y el fallback no se ve, por eso está vacío. La única vez que
  //    sale es el primer informe en portugués de un servidor recién arrancado:
  //    mientras lee el catálogo manda el hueco, y el informe llega atrás en la
  //    misma respuesta.
  return (
    <>
      <ScriptIdioma locale={locale} recordar={false} />
      <Suspense fallback={<div />}>
        <InformeView datos={informeData} locale={locale} token={token} compartido />
      </Suspense>
    </>
  );
}

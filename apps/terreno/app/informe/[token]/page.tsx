import { createClient } from '@supabase/supabase-js';
import { notFound } from 'next/navigation';
import { InformeView } from '@/components/InformeView';
import { ScriptIdioma } from '@/components/ScriptIdioma';
import { idiomaDeRenderizado } from '@/lib/i18n';
import type { InformeData } from '@/lib/informe';
import {
  aplicarCalibracionPrecip, aplicarCorreccionAltura,
  type CalibracionPrecip, type DatosClima,
} from '@/lib/clima';
import { migrarRadiacionClima } from '@/lib/climaMigracion';
import { calibrarExtremos } from '@/lib/climaCalibracionSerie';
import type { Extremos } from '@/lib/climaExtremos';
import type { DatosTopografia } from '@/lib/topografia';
import type { CaptacionSnapshot } from '@/lib/captacion';
import type { DatosSuelo } from '@/lib/suelos';
import type { RedAguaResumen } from '@/lib/hidraulica';
import type { CamellonResumen } from '@/lib/camellon';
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

interface PageProps {
  params: Promise<{ token: string }>;
}

export default async function InformeTokenPage({ params }: PageProps) {
  const { token } = await params;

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

  if (!data || !data.informe_publico) return notFound();

  const meta = (data.metadatos ?? {}) as Record<string, unknown>;
  const mojones = (data.mojones ?? []) as Mojon[];

  // Marca de agua según el plan del dueño del proyecto (Semilla → con marca).
  const planDueno = data.user_id ? await getPlanServiceRole(String(data.user_id)) : 'semilla';

  // ── El clima guardado es el CRUDO, y acá había que reponerle las dos
  //    correcciones. No se reponían.
  //
  //    `metadatos.clima` es el dato tal como vino de POWER, a propósito: la
  //    calibración de lluvia y la corrección de temperatura por altura viajan
  //    aparte y el mapa se las vuelve a aplicar al abrir el proyecto. Esta
  //    página no lo hacía, así que el informe compartido —el único artefacto que
  //    se le entrega a un tercero— imprimía la lluvia de la grilla de ~50 km
  //    aunque el predio tuviera un pluviómetro cargado, y la temperatura de la
  //    altura media de la celda aunque el predio estuviera 400 m más abajo. En
  //    el predio de prueba eso es la diferencia entre semiárido y subhúmedo.
  //
  //    El orden es el mismo que el de `useCapaClima` y no es intercambiable: el
  //    balance mensual es precip − ETP y cada corrección mueve un término, así
  //    que la altura tiene que ver la lluvia ya calibrada.
  const calibracion = meta['calibracion_precip'] as CalibracionPrecip | undefined;
  const topo = meta['topo'] as DatosTopografia | undefined;
  const climaCrudo = migrarRadiacionClima(meta['clima'] as DatosClima | undefined);
  const clima = climaCrudo
    ? aplicarCorreccionAltura(
        aplicarCalibracionPrecip(climaCrudo, calibracion),
        topo?.elev_media ?? null,
      )
    : undefined;

  const informeData: InformeData = {
    nombre:   String(data.nombre ?? 'Terreno sin nombre'),
    fecha:    String(data.updated_at ?? new Date().toISOString()),
    mojones,
    metricas: calcularMetricas(mojones) ?? undefined,
    clima,
    // Y la serie diaria se escala al mismo dato local, que es lo que hace que
    // el capítulo de clima y el del balance hídrico hablen de la misma lluvia.
    // Es idempotente: un snapshot que ya la traiga vuelve intacto.
    extremos: calibrarExtremos(meta['extremos'] as Extremos | undefined ?? null, calibracion) ?? undefined,
    topo,
    captacion: meta['captacion'] as CaptacionSnapshot | undefined,
    suelo:    meta['suelo'] as DatosSuelo | undefined,
    redAgua:  meta['red_agua'] as RedAguaResumen | undefined,
    camellon: meta['camellon'] as CamellonResumen | undefined,
    represa:  meta['represa'] as RepresaResumen | undefined,
    riego:    meta['riego'] as RiegoResumen | undefined,
    cobertura: (() => {
      const c = meta['cobertura'] as DatosCobertura | undefined;
      return c && Array.isArray(c.items) ? resumirCobertura(c) : undefined;
    })(),
    entorno: (() => {
      const e = meta['entorno'] as DatosEntorno | undefined;
      return e && (e.biodiversidad || e.ubicacion) ? resumirEntorno(e) : undefined;
    })(),
    economia: meta['economia'] as EconomiaResumen | undefined,
    carbono:  meta['carbono'] as CarbonoResumen | undefined,
    zonas:    meta['zonas'] as Zona[] | undefined,
    conMarca: planDueno === 'semilla',
    sinRumbos: !can(planDueno, 'catastro.rumbos'),
    // El plan que manda es el del dueño del proyecto, no el de quien abre el
    // link. Si no fuera así, el informe de un Semilla se bajaría desde su
    // propio link compartido y el candado de la app no serviría para nada.
    sinDescarga: !can(planDueno, 'informe.descarga'),
  };

  // El idioma se resuelve acá porque es la última capa de servidor. Y para
  // quien abre el link no hay perfil, así que la cadena cae en la cookie y en
  // el `Accept-Language` del navegador: el informe compartido se lee en el
  // idioma del lector, que es lo que corresponde —el dueño no es el lector—.
  const locale = await idiomaDeRenderizado();

  return (
    <>
      <ScriptIdioma locale={locale} />
      <InformeView datos={informeData} locale={locale} token={token} compartido />
    </>
  );
}

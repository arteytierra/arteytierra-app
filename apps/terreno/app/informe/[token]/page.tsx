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

  // Cliente anónimo — la política RLS permite SELECT donde informe_publico = true
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );

  const { data } = await (supabase as any)
    .schema('terreno')
    .from('proyectos')
    .select('nombre, updated_at, mojones, metadatos, informe_publico, user_id')
    .eq('informe_token', token)
    .single();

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
      <InformeView datos={informeData} locale={locale} compartido />
    </>
  );
}

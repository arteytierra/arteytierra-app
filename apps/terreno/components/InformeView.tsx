'use client';

import { formatearFechaLarga } from '@arteytierra/i18n/fechas';
import { formatearDecimales, formatearHasta, formatearNumero, reescribirNumero } from '@arteytierra/i18n/numeros';
import { FileDown, ArrowLeft, Lock } from 'lucide-react';
import type { InformeData } from '@/lib/informe';
import { ACEQUIA_APP_HOST } from '@/lib/sitio';
import { azimutARumbo, calcularMetricas, formatearDistancia, formatearMetros, formatearHa, numeroConDecimales, type MetricasPoligono } from '@/lib/geometria';
import {
  balanceDelPredio, contrastarPrecip, partesDeDekada, rotuloDelPeriodo,
  DIF_PRECIP_SIGNIFICATIVA_PCT, EXCEDENTE_NO_ES_RECARGA, FUENTE_FAO25, FUENTE_GAEZ4, FUENTE_TM,
} from '@/lib/balanceHidrico';
import { MESES, centroide } from '@/lib/clima';
import { textoKoppen } from '@/lib/koppenTexto';
import { aspectosAConsiderar } from '@/lib/aspectosInforme';
import { CATEGORIAS_ZONA } from '@/lib/zonificacion';
import { resolverBioma, analogosDeKoppen } from '@/lib/contexto';
import { ATRIBUCION_RESOLVE } from '@/lib/ecorregiones';
import { useEcorregion } from '@/lib/useEcorregion';
import { useSaberes } from '@/lib/useSaberes';
import {
  porQueEsteSuelo, ROTULO_HUMEDAD, ROTULO_TERMICO, INTENSIDAD_SOLA, FUENTES_POR_QUE,
} from '@/lib/sueloPorQue';
import {
  CONSECUENCIA, confianzaDelMapa, ladoEquivalenteKm,
  ROTULO_CONFIANZA, ROCA_NO_ES_MATERIAL_PARENTAL, FUENTE_MACROSTRAT,
} from '@/lib/rocaMadre';
import { conceptoDelRubro, formatearMoneda, formatearPrecio, notasDePrecio, rubrosSinPrecio } from '@/lib/economia';
import { volumenM3, volumenEnLitros } from '@/lib/unidades';
import { ROTULO_CLASE, titulo, ubicacionTexto, cantidadTexto, RADIO_CULTIVO_KM, RADIO_INFRAESTRUCTURA_KM } from '@/lib/contextoActual';
import {
  registroDelPunto, censoDelPunto, censoChilenoDelPunto, censoParaguayoDelPunto,
  censoPeruanoDelPunto, censoBrasilenoDelPunto, censoMexicanoDelPunto,
  porcentaje, pueblosDestacados, pueblosDelDepartamentoPy, pueblosDeLocalidadPy,
  localidadesDestacadas, lenguasDelDepartamentoPe,
  FECHA_REGISTRO_AR, FUENTE_REGISTRO_AR, FUENTE_CENSO_2022,
  FUENTE_CENSO_2024_CL, REGISTRO_CL_FALTANTE, PORCENTAJE_PAIS_CL,
  FUENTE_CENSO_2022_PY, REGISTRO_PY_FALTANTE, PORCENTAJE_PAIS_PY,
  FUENTE_CENSO_2017_PE, REGISTRO_PE_FALTANTE, PORCENTAJE_PAIS_PE,
  FUENTE_CENSO_2022_BR, REGISTRO_BR_FALTANTE, PORCENTAJE_PAIS_BR,
  FUENTE_CENSO_2020_MX, REGISTRO_MX_FALTANTE, PORCENTAJE_PAIS_MX,
  FUENTE_CENSO_2018_GT, REGISTRO_GT_FALTANTE, PORCENTAJES_PAIS_GT, ROTULO_PUEBLO_GT,
  censoGuatemaltecoDelPunto, comunidadesDestacadasGt, puebloMayorGt, municipiosDestacadosGt,
} from '@/lib/pueblosOriginarios';
import { paisNacionalDelPunto, porcentajeNacional } from '@/lib/pueblosOriginariosNacional';
import { CENSO_PAIS } from '@/lib/censoIndigena2022Ar';
import { CENSO_CL_PAIS } from '@/lib/censoIndigena2024Cl';
import { CENSO_PY_PAIS } from '@/lib/censoIndigena2022Py';
import { CENSO_PE_PAIS } from '@/lib/censoIndigena2017Pe';
import { CENSO_BR_PAIS } from '@/lib/censoIndigena2022Br';
import { CENSO_MX_PAIS, AUTOADSCRIPCION_MX } from '@/lib/censoIndigena2020Mx';
import { CENSO_GT_PAIS } from '@/lib/censoIndigena2018Gt';
import { DEFAULT_LOCALE, type Locale } from '@arteytierra/i18n/config';
import { TIPOS_SUPERFICIE } from '@/lib/captacion';
import { FUENTE_CONDUCCION } from '@/lib/riego';
import { rotuloResolucion } from '@/lib/topografia';
import { avisosNivelSobreMuro } from '@/lib/represa';
import { ProveedorIdioma, useLocale, useOracion, useTextos, useTextosRicos } from '@/lib/contextoIdioma';
import { traducirAviso, traducirParrafo } from '@/lib/textos';
import { avisoGuardado, avisosGuardados } from '@/lib/aviso';
import { diaYMes } from '@/lib/fechaCorta';
import { decirFuente } from '@/lib/fuenteDicha';
import { NivelRelieveBloque } from './NivelRelieveBloque';
import { ModeloDeclaradoAnexo } from './ModeloDeclaradoAnexo';
import { PlanillaDeReplanteo, ListaDeMaterialesSeccion, PlanDeEtapas } from './EntregasDePapel';

/**
 * El título de cada capítulo, para el índice y para el encabezado.
 *
 * Está arriba del componente y no adentro porque el guardia de la traducción
 * declara **nombres de módulo**: una tabla escrita dentro de una función es,
 * para él, igual a una que no existe (la lección de la 2d-18). Se traduce en
 * el borde, donde se dibuja.
 */
const TITULOS: Record<string, string> = {
  clima: 'Clima', extremos: 'Extremos y riesgo climático', balance: 'Balance hídrico del suelo',
  contexto: 'Contexto ecológico y cultural',
  entorno: 'Contexto vivo (biodiversidad)', topo: 'Topografía', captacion: 'Captación de agua de lluvia',
  suelo: 'Suelo', cobertura: 'Cobertura del suelo', carbono: 'Carbono', redAgua: 'Red de agua por tubería',
  represa: 'Represa / reservorio', riego: 'Riego por sector', economia: 'Presupuesto y retorno',
  zonas: 'Zonificación predial',
};

interface Props {
  datos: InformeData;
  compartido?: boolean; // true → oculta el botón "Volver al mapa"
  /**
   * El idioma, resuelto en el servidor y bajado por prop. Es la última capa de
   * servidor la que lo sabe: acá abajo empieza el árbol cliente, que no puede
   * consultar el perfil. Ver `lib/i18n.ts`.
   */
  locale?: Locale;
  /**
   * El token del informe compartido, cuando esta pantalla es el enlace que
   * recibió un comitente. Con él aparece el control para aprobar etapas; en el
   * borrador del dueño no va, porque ahí no hay comitente.
   *
   * Es la credencial de lectura, no un secreto adicional: quien ve esta
   * pantalla ya la tiene en su barra de direcciones.
   */
  token?: string;
}

/**
 * El informe, con su propio proveedor de idioma.
 *
 * El proveedor se monta acá y no en cada página por dos razones. Una: las dos
 * rutas del informe —el borrador y el link compartido— lo necesitan igual.
 * Dos, y es la que importa: sin proveedor `useTextos()` devuelve castellano
 * **en silencio**, porque su valor por omisión es `DEFAULT_LOCALE`. No falla
 * ni avisa, sólo no traduce, y eso es exactamente lo que pasaba en estas dos
 * rutas antes de la 2d-34: `ProveedorIdioma` lo montaba únicamente
 * `MapaTerrenoApp`.
 *
 * Y el informe compartido habla el idioma de **quien lo abre**, no el del
 * dueño del proyecto. No hay que hacer nada para que sea así —la cadena de
 * `idiomaDeRenderizado()` es perfil, cookie, `Accept-Language`— pero conviene
 * decirlo, porque el plan que decide la marca de agua y la descarga sí es el
 * del dueño. Son dos preguntas distintas: lo que se puede hacer con el informe
 * lo pagó el dueño; en qué idioma se lee es de quien lee.
 */
export function InformeView({ datos, compartido = false, locale = DEFAULT_LOCALE, token }: Props) {
  return (
    <ProveedorIdioma locale={locale}>
      <InformeCuerpo datos={datos} compartido={compartido} token={token} />
    </ProveedorIdioma>
  );
}

function InformeCuerpo({ datos, compartido, token }: { datos: InformeData; compartido: boolean; token?: string }) {
  const t = useTextos();
  const tr = useTextosRicos();
  // El único uso de `useLocale()` del informe, y es el legítimo: la nota al pie
  // de «Contexto» habla *de* la ficha del territorio, que no se traduce en esta
  // fase, y en castellano no hay nada que avisar.
  const locale = useLocale();
  const oracion = useOracion();
  const enOtroIdioma = locale !== DEFAULT_LOCALE;
  const parrafo = (x: Parameters<typeof avisosGuardados>[0]) => avisosGuardados(x).map(a => oracion(a)).join(' ');

  /**
   * Un renglón del anexo: «rótulo: fuente», con el rótulo en negrita.
   *
   * La plantilla no tiene palabras propias —las dos mitades llegan ya
   * resueltas—, que es la regla de la 2d-26: dos pedazos traducidos no se
   * pegan en el JSX, se pegan con una plantilla.
   */
  const fuente = (categoria: string, nota: string) =>
    tr('*{categoria}:* {nota}', { categoria, nota },
      (txt) => <span className="font-medium">{txt}</span>);
  const metricas = datos.metricas ?? calcularMetricas(datos.mojones);
  const preciosQueFaltan = rubrosSinPrecio(datos.economia?.rubros ?? []).length;

  // La ecorregión es un hook: va acá arriba, no dentro de la sección Contexto.
  const centroPredio = datos.mojones.length >= 3 ? centroide(datos.mojones) : null;
  const { eco, resolviendo: resolviendoEco } = useEcorregion(centroPredio?.lat ?? null, centroPredio?.lng ?? null);
  // Los saberes territoriales también son un hook y por la misma razón van acá.
  // Esperan a la ecorregión: la compuerta del saber evalúa el ECO_ID.
  const saberesTerritorio = useSaberes(centroPredio?.lat ?? null, centroPredio?.lng ?? null, {
    ecoId: eco?.eco_id,
    listo: !resolviendoEco,
  });
  // Los pueblos con comunidades registradas no salen de la ecorregión: salen de
  // la provincia y el departamento que resolvió el análisis de Entorno. Un
  // proyecto guardado antes de esta capa no trae `admin` y la sección no sale.
  const registroPueblos = registroDelPunto(datos.entorno?.admin ?? null);
  // El censo contesta la otra mitad: cuánta gente se reconoce indígena acá. Va
  // aunque el registro no tenga comunidades, porque son dos cosas distintas.
  const censoPueblos = censoDelPunto(datos.entorno?.admin ?? null);
  const censoLista = censoPueblos.estado === 'con_censo'
    ? pueblosDestacados(censoPueblos.provincia.pueblos, 8)
    : null;
  // Chile tiene el censo del INE y no el registro de CONADI, y el informe dice
  // las dos cosas. Es su propia tabla: nada se promedia entre países.
  const censoCl = censoChilenoDelPunto(datos.entorno?.admin ?? null);
  const censoClLista = censoCl.estado === 'con_censo'
    ? pueblosDestacados(censoCl.region.pueblos, 8)
    : null;
  // Paraguay tiene el censo del INE y no el registro del INDI, que existe por
  // ley y no está publicado. Y su censo indígena es un operativo aparte del
  // nacional, así que el informe habla de personas y no de porcentajes.
  const censoPy = censoParaguayoDelPunto(datos.entorno?.admin ?? null);
  const censoPyLista = censoPy.estado === 'con_censo'
    ? pueblosDestacados(pueblosDelDepartamentoPy(censoPy.departamento), 8)
    : null;
  const censoPyLocalidades = censoPy.estado === 'con_censo' && censoPy.distrito
    ? localidadesDestacadas(censoPy.distrito, 5)
    : null;
  // Perú tiene el censo del INEI y no la BDPI del Ministerio de Cultura, que se
  // baja entera y no declara licencia. Y contesta por departamento y nada más:
  // los anexos no bajan a provincia ni a distrito.
  const censoPe = censoPeruanoDelPunto(datos.entorno?.admin ?? null);
  const censoBr = censoBrasilenoDelPunto(datos.entorno?.admin ?? null);
  const censoMx = censoMexicanoDelPunto(datos.entorno?.admin ?? null);
  const censoGt = censoGuatemaltecoDelPunto(datos.entorno?.admin ?? null);
  // Doce paises entran solo con la cifra nacional: cuatro sudamericanos, Canada
  // y Estados Unidos, y seis de Centroamerica y el Caribe.
  // Ver lib/pueblosOriginariosNacional.ts.
  const paisNac = paisNacionalDelPunto(datos.entorno?.admin ?? null);
  const lenguasPe = censoPe.estado === 'con_censo'
    ? lenguasDelDepartamentoPe(censoPe.departamento)
    : null;

  // Por qué el suelo del predio es como es. Necesita el clima y el suelo:
  // sin los dos devuelve null y la subsección no se imprime.
  const porQue = porQueEsteSuelo(datos.suelo ?? null, datos.clima ?? null);

  // El balance del suelo sale de la serie diaria de los extremos y del agua útil
  // del suelo. Un proyecto guardado sin la serie por década no lo tiene.
  const balance = balanceDelPredio(datos.extremos?.dekadal, datos.suelo?.agua_util?.total_mm_100);

  // Numeración dinámica de secciones según las presentes
  const presente = {
    clima:     !!datos.clima,
    extremos:  !!datos.extremos,
    balance:   !!balance,
    contexto:  !!(datos.clima?.koppen && datos.mojones.length >= 3),
    topo:      !!datos.topo,
    captacion: !!datos.captacion?.resultado,
    suelo:     !!datos.suelo,
    cobertura: !!datos.cobertura,
    entorno:   !!datos.entorno,
    carbono:   !!datos.carbono,
    redAgua:   !!datos.redAgua,
    represa:   !!datos.represa,
    riego:     !!datos.riego,
    economia:  !!datos.economia,
    zonas:     !!(datos.zonas && datos.zonas.length),
  };
  const sec: Record<string, number> = {};
  let _c = 1; // 1 = Datos del terreno
  (['clima', 'extremos', 'balance', 'contexto', 'entorno', 'topo', 'captacion', 'suelo', 'cobertura', 'redAgua', 'represa', 'riego', 'zonas', 'carbono', 'economia'] as const).forEach(k => {
    if (presente[k]) sec[k] = ++_c;
  });

  const indice = Object.entries(sec)
    .sort((a, b) => a[1] - b[1])
    .map(([k, n]) => ({ n, titulo: TITULOS[k] ? t(TITULOS[k]) : k }));

  const fechaLarga = (() => {
    try {
      return formatearFechaLarga(datos.fecha, locale);
    } catch { return datos.fecha; }
  })();

  return (
    <>
      <style>{`
        @media print {
          .no-print { display: none !important; }
          body { background: white !important; }
          * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
          @page { margin: 2cm; size: A4; }
          .page-break-before { page-break-before: always; }
        }
      `}</style>
      {/* Sin `informe.descarga` el informe se mira, no se baja. Esconder el
          botón solo sería decorativo —Ctrl+P sigue ahí—, así que al imprimir se
          reemplaza el cuerpo por el aviso. No es una barrera criptográfica y no
          pretende serlo: es que la acción diga la verdad en vez de entregar el
          archivo por una puerta lateral. */}
      {datos.sinDescarga && (
        <style>{`
          #informe-sin-descarga { display: none; }
          @media print {
            .informe-cuerpo, .informe-marca { display: none !important; }
            #informe-sin-descarga { display: flex !important; }
          }
        `}</style>
      )}

      {/* ── Barra de acciones (no impresa) ──────────────────────────────────── */}
      <div className="no-print sticky top-0 z-10 bg-white border-b border-bone-200 px-6 py-3 flex items-center gap-3 shadow-sm">
        {!compartido && (
          <a
            href="/mapa"
            className="flex items-center gap-1.5 text-xs text-ink-700/60 hover:text-ink-700 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {t('Volver al mapa')}
          </a>
        )}
        <div className="flex-1" />
        {datos.sinDescarga ? (
          <p className="flex items-center gap-1.5 text-xs text-ink-700/55">
            <Lock className="w-3.5 h-3.5 shrink-0" />
            <span>
              {t('Bajar el informe es del plan Personal.')}{' '}
              {!compartido && <a href="/suscribir?plan=personal&periodo=anual" className="text-moss-700 hover:text-moss-900 underline">{t('Ver planes')}</a>}
            </span>
          </p>
        ) : (
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-4 py-2 bg-moss-700 hover:bg-moss-900 text-bone-50 rounded-lg text-sm font-medium transition-colors"
          >
            <FileDown className="w-4 h-4" />
            {t('Descargar PDF')}
          </button>
        )}
      </div>

      {/* Lo que sale si alguien imprime un informe que no se puede bajar. En
          pantalla no se ve: lo muestra la regla @media print de más arriba. */}
      {datos.sinDescarga && (
        <div id="informe-sin-descarga" className="fixed inset-0 items-center justify-center p-16 text-center">
          <div className="space-y-3">
            <p className="text-lg font-semibold text-ink-900">{t('Este informe no se puede descargar.')}</p>
            <p className="text-sm text-ink-700/70 max-w-sm mx-auto leading-relaxed">
              {t('El análisis se mira en pantalla y se comparte por link. Bajarlo en PDF forma parte del plan Personal de acequia.')}
            </p>
            <p className="text-xs text-ink-700/50">{ACEQUIA_APP_HOST}</p>
          </div>
        </div>
      )}

      {/* ── Cuerpo del informe ───────────────────────────────────────────────── */}
      {datos.conMarca && <MarcaAgua />}
      <div className="informe-cuerpo max-w-3xl mx-auto px-8 py-10 space-y-8 text-ink-900">

        {/* Portada + resumen ejecutivo */}
        <Portada datos={datos} metricas={metricas} fechaLarga={fechaLarga} />
        <ResumenEjecutivo datos={datos} metricas={metricas} />

        {/* Índice */}
        {indice.length > 0 && (
          <div className="space-y-2">
            <p className="eyebrow">{t('Contenido')}</p>
            <ul className="text-sm text-ink-800">
              <li className="flex items-baseline gap-2 py-0.5">
                <span className="font-mono text-ink-700/50 w-5">1</span>
                <span>{t('Datos del terreno')}</span>
              </li>
              {indice.map(({ n, titulo }) => (
                <li key={n} className="flex items-baseline gap-2 py-0.5">
                  <span className="font-mono text-ink-700/50 w-5">{n}</span>
                  <span>{titulo}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Encabezado */}
        <header className="border-b-2 border-moss-700 pb-6 page-break-before">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-moss-700 uppercase tracking-widest mb-1">
                Arte y Tierra
              </p>
              <h1 className="font-display text-3xl text-ink-950 leading-tight">
                {/* Lockup rasterizado: el SVG del wordmark depende de Century Gothic
                    y en impresión caería a Arial. Ver public/marca/LEEME.md. */}
                <img src="/marca/firma-negro.png" alt="acequia" width={800} height={282} style={{ width: 'auto' }} className="h-8" />
              </h1>
              <p className="text-lg text-ink-700 mt-1">{datos.nombre}</p>
            </div>
            <div className="text-right text-xs text-ink-700/60 shrink-0">
              <p className="font-medium">{fechaLarga}</p>
              <p className="mt-1">arteytierra.org</p>
            </div>
          </div>
        </header>

        {/* ── 1. Datos del terreno ── */}
        <Section numero="1" titulo={t('Datos del terreno')}>
          {datos.mojones.length === 0 ? (
            <p className="text-sm text-ink-700/50">{t('Sin mojones registrados.')}</p>
          ) : (
            <>
              {metricas && (
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <StatBlock label={t('Área')} value={formatearHa(metricas.area_ha, locale)} sub={`${formatearNumero(Math.round(metricas.area_m2), locale)} m²`} />
                  <StatBlock label={t('Perímetro')} value={formatearDistancia(metricas.perimetro_m, locale)} sub={formatearMetros(metricas.perimetro_m, locale)} />
                  <StatBlock label={t('Mojones')} value={`${datos.mojones.length}`} sub={t('vértices')} />
                </div>
              )}

              <Table
                head={['#', t('Latitud'), t('Longitud')]}
                rows={datos.mojones.map(m => [
                  `M${m.numero}`,
                  m.lat.toFixed(6),
                  m.lng.toFixed(6),
                ])}
              />

              {metricas && metricas.linderos.length > 0 && (
                <div className="mt-4">
                  <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide mb-2">{t('Linderos')}</p>
                  {/* Azimut y rumbo son datos de replanteo (`catastro.rumbos`);
                      sin ese plan el informe lista sólo tramo y largo. */}
                  <Table
                    head={datos.sinRumbos
                      ? [t('Tramo'), t('Largo')]
                      : [t('Tramo'), t('Largo'), t('Azimut'), t('Rumbo cuadrantal')]}
                    rows={metricas.linderos.map(l => datos.sinRumbos
                      ? [`M${l.desde} → M${l.hasta}`, formatearMetros(l.longitud, locale)]
                      : [
                          `M${l.desde} → M${l.hasta}`,
                          formatearMetros(l.longitud, locale),
                          `${formatearDecimales(l.azimut, 1, locale)}°`,
                          azimutARumbo(l.azimut, locale),
                        ])}
                  />
                </div>
              )}
            </>
          )}
        </Section>

        {/* ── 2. Clima ── */}
        {datos.clima && (
          <Section numero={sec.clima!} titulo={t('Clima')}>
            {datos.clima.koppen && (
              <div className="mb-4 rounded-lg border border-moss-200 bg-moss-50 p-3 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-ink-700/60 uppercase tracking-wide">{t('Clasificación climática')}</p>
                  <p className="font-mono font-bold text-lg text-moss-900">{datos.clima.koppen.codigo}
                    <span className="text-sm font-normal text-ink-700 ml-2">{t(datos.clima.koppen.descripcion)}</span></p>
                  <p className="text-[10px] text-ink-700/60 mt-0.5">
                    {datos.clima.koppen_fuente === 'mapa'
                      ? t('Mapa de 1 km — Beck et al. (2023), período 1991–2020')
                      : t('Calculado con las medias mensuales del predio')}
                    {datos.clima.koppen_calculado && ' ' +
                      t('· con las medias daría {codigo}: el predio está sobre un límite',
                        { codigo: datos.clima.koppen_calculado.codigo })}
                  </p>
                </div>
                {datos.clima.aridez && (
                  <div className="text-right">
                    <p className="text-xs text-ink-700/60 uppercase tracking-wide">{t('Aridez (P/ETP)')}</p>
                    <p className="font-mono font-bold text-sm text-ink-950">{t(datos.clima.aridez.clase)} · {formatearNumero(datos.clima.aridez.valor, locale)}</p>
                  </div>
                )}
              </div>
            )}
            {/* Qué quiere decir la clase, en palabras. En un informe impreso
                pesa más que en el panel: el lector no tiene a quién
                preguntarle qué es un «Cwa». Ver lib/koppenTexto.ts. */}
            {datos.clima.koppen && (() => {
              const kop = textoKoppen(datos.clima.koppen.codigo);
              return kop && (
                <p className="mb-4 text-xs text-ink-700/80 leading-relaxed">
                  {kop.criterios.map((c) => t(c)).join(' ')}
                </p>
              );
            })()}
            {/* Deriva climática. En el informe pesa más que en el panel: quien lo
                lee está por decidir qué plantar, y un monte se elige para el
                clima que va a haber. Se omite donde la clase no se mueve. */}
            {datos.clima.koppen && datos.clima.koppen_deriva
              && (datos.clima.koppen_deriva.yaCambio || datos.clima.koppen_deriva.vaACambiar) && (
              <div className="mb-4 rounded-lg border border-bone-200 bg-bone-50 p-3">
                <p className="text-xs text-ink-700/60 uppercase tracking-wide mb-1.5">{t('Cómo se mueve este clima')}</p>
                <p className="font-mono text-sm text-ink-950">
                  {datos.clima.koppen_deriva.pasado?.codigo ?? '—'}
                  <span className="text-ink-700/40 mx-1.5">→</span>
                  <span className="font-bold text-moss-900">{datos.clima.koppen.codigo}</span>
                  <span className="text-ink-700/40 mx-1.5">→</span>
                  {datos.clima.koppen_deriva.futuro?.codigo ?? '—'}
                </p>
                <p className="text-[10px] text-ink-700/60 mt-0.5">
                  {datos.clima.koppen_deriva.etiquetas.pasado} ·{' '}
                  {t('{periodo} (hoy)', { periodo: datos.clima.koppen_deriva.etiquetas.presente })} ·{' '}
                  {datos.clima.koppen_deriva.etiquetas.futuro}
                </p>
                {datos.clima.koppen_deriva.queCambia && (
                  <p className="text-xs text-ink-700 mt-1.5 leading-relaxed">
                    {t('Lo que se mueve es {que}.', { que: t(datos.clima.koppen_deriva.queCambia) })}{' '}
                    {datos.clima.koppen_deriva.vaACambiar
                      ? t('Las especies de ciclo largo conviene elegirlas para ese clima y no para el actual.')
                      : t('El salto ya ocurrió: lo que anduvo históricamente en este lugar puede no ser lo que ande hoy.')}
                  </p>
                )}
                {/* Y qué clima es ése, dicho igual que el de hoy. */}
                {datos.clima.koppen_deriva.futuro
                  && datos.clima.koppen_deriva.futuro.codigo !== datos.clima.koppen.codigo
                  && (() => {
                    const kop = textoKoppen(datos.clima.koppen_deriva.futuro.codigo);
                    return kop && (
                      <p className="text-xs text-ink-700/80 mt-1.5 leading-relaxed">
                        <span className="font-semibold">{kop.codigo}, {t(kop.titulo)}:</span>{' '}
                        {kop.criterios.map((c) => t(c)).join(' ')}
                      </p>
                    );
                  })()}
                <p className="text-[10px] text-ink-700/50 mt-1 leading-relaxed">
                  {t('Beck et al. (2023), mismo mapa de 1 km leído en tres períodos. El futuro es el escenario intermedio SSP2-4.5: es una proyección climática, no un pronóstico.')}
                </p>
              </div>
            )}
            <div className="grid grid-cols-4 gap-3 mb-4">
              <StatBlock label={t('Precipitación')} value={`${formatearNumero(datos.clima.precip_anual_mm, locale)} mm`} sub={t('anual')} />
              <StatBlock label={t('Temperatura')} value={`${formatearNumero(datos.clima.tmean_anual_c, locale)}°C`} sub={t('media anual')} />
              <StatBlock label={t('ETP Hargreaves')} value={`${formatearNumero(datos.clima.etp_anual_mm, locale)} mm`} sub={t('anual')} />
              {datos.clima.rh_anual_pct !== undefined
                ? <StatBlock label={t('Humedad rel.')} value={`${formatearNumero(datos.clima.rh_anual_pct, locale)}%`} sub={t('media anual')} />
                : <StatBlock label={t('Viento ppal.')} value={t(datos.clima.viento_dir_ppal)} sub={t('dirección')} />}
              {datos.clima.rad_anual_kwh !== undefined && <StatBlock label={t('Radiación')} value={`${formatearNumero(datos.clima.rad_anual_kwh, locale)}`} sub={t('kWh/m²/día')} />}
              {datos.clima.gdd_anual !== undefined && <StatBlock label={t('GDD (base 10)')} value={`${formatearNumero(datos.clima.gdd_anual, locale)}`} sub={t('grados-día anuales')} />}
              {datos.clima.viento_medio_ms !== undefined && <StatBlock label={t('Viento')} value={t(datos.clima.viento_dir_ppal)} sub={t('{v} m/s medio', { v: datos.clima.viento_medio_ms })} />}
              {datos.clima.amplitud_anual_c !== undefined && <StatBlock label={t('Amplitud térmica')} value={`${formatearNumero(datos.clima.amplitud_anual_c, locale)}°C`} sub={t('media diaria')} />}
            </div>
            <Table
              head={[t('Mes'), t('Precip.'), t('ETP'), t('P − ETP'), t('T med.'), t('HR'), t('Viento')]}
              rows={datos.clima.meses.map(m => [
                t(m.mes),
                formatearNumero(m.precip_mm, locale),
                formatearNumero(m.etp_mm, locale),
                `${m.balance_mm > 0 ? '+' : ''}${formatearNumero(m.balance_mm, locale)}`,
                `${formatearNumero(m.tmean_c, locale)}°`,
                m.rh_pct !== undefined ? `${formatearNumero(m.rh_pct, locale)}%` : '—',
                m.viento_dir ? `${t(m.viento_dir)} ${formatearNumero(m.viento_ms, locale)}` : `${formatearNumero(m.viento_ms, locale)}`,
              ])}
              colAlign={['left', 'right', 'right', 'right', 'right', 'right', 'right']}
            />
            {datos.clima.heladas && (
              <p className="text-xs text-ink-700/70 mt-2">
                <span className="font-semibold">{t('Heladas:')}</span> {oracion(avisoGuardado(datos.clima.heladas.periodo_libre))}
                {datos.clima.heladas.meses_riesgo.length > 0 && ' '
                  + t('Meses con riesgo: {meses}.',
                      { meses: datos.clima.heladas.meses_riesgo.map(m => t(m)).join(', ') })}
              </p>
            )}
            <p className="text-xs text-ink-700/50 mt-2 italic">
              {t('Fuente: {fuente}.', { fuente: decirFuente(datos.clima.fuente, oracion) })}{' '}
              {t('ETP por Hargreaves y Köppen-Geiger (Peel et al. 2007) — orientativos.')}
            </p>
          </Section>
        )}

        {/* ── Extremos y riesgo climático ── */}
        {datos.extremos && (() => {
          const ex = datos.extremos;
          const mmT = (n: number) => {
            const mm = ex.tormenta.recurrencias.find(r => r.periodo_retorno === n)?.mm;
            return mm != null ? `${formatearNumero(mm, locale)} mm` : '—';
          };
          return (
            <Section numero={sec.extremos!} titulo={t('Extremos y riesgo climático')}>
              <div className="grid grid-cols-4 gap-3 mb-4">
                <StatBlock label={t('Tormenta T10')} value={mmT(10)} sub={t('24 h · retorno 10 años')} />
                <StatBlock label={t('Tormenta T100')} value={mmT(100)} sub={t('24 h · retorno 100 años')} />
                <StatBlock label={t('Racha seca máx.')} value={`${ex.sequia.racha_max_dias} d`} sub={t('sin lluvia (histórica)')} />
                <StatBlock label={t('Días ≥ 35 °C')} value={`${ex.calor.dias_ge_35}`} sub={t('media anual')} />
              </div>

              <Table
                head={[t('Período de retorno'), t('Lluvia máx. 24 h (mm)')]}
                rows={ex.tormenta.recurrencias.map(r => [
                  t('T{n} (1 en {n} años)', { n: r.periodo_retorno }),
                  formatearNumero(r.mm, locale),
                ])}
                colAlign={['left', 'right']}
              />

              {ex.heladas.hay_heladas ? (
                <p className="text-sm text-ink-700/80 mt-3">
                  {tr('*Heladas:* ~{dias} días/año (tmín ≤ {umbral} °C).', {
                    dias: ex.heladas.dias_helada_anio, umbral: ex.heladas.umbral_c,
                  })}
                  {ex.heladas.ultima_helada && ' '
                    + t('Última típica: {fecha}.', { fecha: diaYMes(ex.heladas.ultima_helada.p50, t) })}
                  {ex.heladas.primera_helada && ' '
                    + t('Primera típica: {fecha}.', { fecha: diaYMes(ex.heladas.primera_helada.p50, t) })}
                  {ex.heladas.periodo_libre_dias && ' '
                    + t('Período libre de heladas: ~{dias} días.', { dias: ex.heladas.periodo_libre_dias.p50 })}
                </p>
              ) : (
                <p className="text-sm text-ink-700/80 mt-3">{tr('*Heladas:* sin heladas significativas en el registro.')}</p>
              )}

              <p className="text-sm text-ink-700/80 mt-1">
                {tr('*Precipitación interanual de esta serie:* media {media} mm (mín {min} · máx {max} · variabilidad CV {cv} %).', {
                  media: ex.precip_anual.media_mm, min: ex.precip_anual.min_mm,
                  max: ex.precip_anual.max_mm, cv: ex.precip_anual.cv_pct,
                })}
              </p>

              {/* Las dos lluvias del informe, dichas donde aparece la segunda.
                  La sección 2 imprime la climatología del predio y ésta la media del
                  reanálisis: en Traslasierra eran 595 y 943 mm a una página de
                  distancia, sin que nada dijera que eran dos fuentes distintas. */}
              {(() => {
                const cp = datos.clima
                  ? contrastarPrecip(datos.clima.precip_anual_mm, ex.precip_anual.media_mm, datos.clima.calibracion !== undefined)
                  : null;
                if (!cp || Math.abs(cp.dif_pct) <= DIF_PRECIP_SIGNIFICATIVA_PCT) return null;
                return (
                  <div className="mt-2 rounded-lg border border-ink-700/15 bg-bone-50 p-2.5">
                    <p className="text-xs text-ink-700/80 leading-relaxed">
                      {tr('*Las dos lluvias de este informe no coinciden.*')}{' '}
                      {tr('El capítulo de clima da *{climatologia} mm/año* y esta serie, *{serie} mm/año*: {dif} % de diferencia.', {
                        climatologia: Math.round(cp.climatologia_mm),
                        serie: Math.round(cp.serie_mm),
                        dif: Math.abs(Math.round(cp.dif_pct)),
                      })}{' '}
                      {t('Son dos fuentes para el mismo punto, y cada mitad del análisis usa una: la aridez, la receptividad, el escurrimiento y la captación salen de la primera; la variabilidad entre años, las rachas secas y las tormentas de diseño, de la segunda.')}{' '}
                      {cp.calibrada
                        ? t('Para el total anual pesa más la del capítulo de clima, que está anclada a pluviómetros; el reanálisis no asimila observaciones de lluvia.')
                        : t('Ninguna de las dos está anclada a pluviómetros acá, así que la diferencia no tiene un lado preferido.')}{' '}
                      {t('Lo decide el registro de una estación cercana. Mientras no esté, de qué lado conviene equivocarse depende de qué se dimensione: para saber si el agua alcanza, la lluvia menor; para dimensionar lo que tiene que aguantarla, la mayor.')}
                    </p>
                  </div>
                );
              })()}

              {/* Cuando la serie se escaló a un pluviómetro, el recuadro de arriba
                  desaparece solo —las dos lluvias ya coinciden— y entonces hay que
                  decir la otra mitad: qué quedó escalado y qué no. La tormenta de
                  diseño de este mismo capítulo es lo que no. */}
              {ex.calibracion_serie && (
                <div className="mt-2 rounded-lg border border-moss-200 bg-moss-50 p-2.5">
                  <p className="text-xs text-ink-700/80 leading-relaxed">
                    {tr('*Esta serie está escalada al dato local.*')}{' '}
                    {ex.calibracion_serie.fuente
                      ? t('De {antes} a {despues} mm/año con {fuente}, que es lo que hace que este capítulo y el de clima hablen de la misma lluvia.', {
                          antes: ex.calibracion_serie.antes_mm,
                          despues: ex.calibracion_serie.despues_mm,
                          fuente: decirFuente(ex.calibracion_serie.fuente, oracion),
                        })
                      : t('De {antes} a {despues} mm/año, que es lo que hace que este capítulo y el de clima hablen de la misma lluvia.', {
                          antes: ex.calibracion_serie.antes_mm,
                          despues: ex.calibracion_serie.despues_mm,
                        })}{' '}
                    {tr('Se escalaron las acumulaciones —el balance hídrico y los totales del año— *y no la tormenta de diseño*, que sigue saliendo de la serie cruda: el escalado lineal corrige la media y no la distribución, así que multiplicar el cuantil de Gumbel por el mismo factor no tendría respaldo.')}
                    {ex.calibracion_serie.factor_anual > 1
                      ? <>{' '}{t('Como el dato local llueve más que el reanálisis, esa tormenta queda del lado corto: para vertederos y alcantarillas conviene subir un escalón el período de retorno.')}</>
                      : null}
                  </p>
                </div>
              )}

              <p className="text-xs text-ink-700/50 mt-2 italic">
                {t('Fuente: {fuente} ({periodo}, {anios} años).', {
                  fuente: decirFuente(ex.fuente, oracion), periodo: ex.periodo, anios: ex.anios,
                })}{' '}
                {t('Tormenta de diseño por {metodo}.', { metodo: t(ex.tormenta.metodo) })}{' '}
                {t('ERA5 (~10 km) puede subestimar heladas en valles — orientativo.')}
              </p>
            </Section>
          );
        })()}

        {/* ── Balance hídrico del suelo ── */}
        {balance && (() => {
          const { porAnios, promedio, periodo, reglas } = balance;
          const mm = (x: number) => formatearNumero(Math.round(x), locale);
          const fecha = (i: number) => {
            const { dia, mes } = partesDeDekada(i);
            return `${dia} ${t(mes)}`;
          };
          const anioSeco = balance.lluvias.find(l => l.chance_pct === 80)?.mm ?? null;
          return (
            <Section numero={sec.balance!} titulo={t('Balance hídrico del suelo')}>
              <div className="grid grid-cols-4 gap-3 mb-4">
                <StatBlock label={t('Déficit')} value={`${mm(porAnios.deficit.p50)} mm`}
                  sub={t('de {p10} a {p90} en ocho de cada diez años', { p10: mm(porAnios.deficit.p10), p90: mm(porAnios.deficit.p90) })} />
                <StatBlock label={t('Excedente')} value={`${mm(porAnios.excedente.p50)} mm`}
                  sub={t('de {p10} a {p90} en ocho de cada diez años', { p10: mm(porAnios.excedente.p10), p90: mm(porAnios.excedente.p90) })} />
                <StatBlock label={t('Período de crecimiento')} value={t('{dias} días', { dias: periodo.dias })} sub={t(rotuloDelPeriodo(periodo))} />
                <StatBlock label={t('Lluvia de un año seco')} value={anioSeco === null ? '—' : `${mm(anioSeco)} mm`} sub={t('cuatro años de cada cinco llueve eso o más')} />
              </div>

              <p className="text-sm text-ink-700/80">
                {t('El déficit es el agua que les falta a las plantas y el excedente, la que el suelo ya no puede guardar. Los dos salen de hacer la cuenta año por año, con la serie de {desde} a {hasta}, y tomar el año del medio. El año promedio, que es el de la tabla, daría {deficit} mm de déficit y {excedente} de excedente: promediar la lluvia antes de hacer la cuenta tapa los años secos y los húmedos.', {
                  // Los años van como texto: «2025» no lleva punto de miles.
                  desde: String(balance.desde), hasta: String(balance.hasta),
                  deficit: mm(porAnios.anioPromedio.deficit_mm), excedente: mm(porAnios.anioPromedio.excedente_mm),
                })}
              </p>
              <p className="text-sm text-ink-700/80">
                {periodo.dias >= 365
                  ? t('Sin riego, un cultivo puede crecer todo el año.')
                  : periodo.tramos.length > 0
                  ? <>
                      {tr('*Sin riego, un cultivo puede crecer:* {tramos}.', {
                        tramos: periodo.tramos
                          .map(x => `${fecha(x.desde_dekada)} → ${fecha(x.hasta_dekada)} (${t('{dias} días', { dias: x.dias })})`)
                          .join(' · '),
                      })}{' '}
                      {t('Las fechas son el primer día de cada período de diez días, y el último entra entero.')}
                    </>
                  : periodo.dekadas_frias > 0
                    ? t('Sin período de crecimiento: cuando el agua alcanza hace demasiado frío, y cuando no hace frío el agua no alcanza.')
                    : t('Sin período de crecimiento de secano: la lluvia nunca llega a la mitad de la demanda.')}
              </p>

              <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide mb-2 mt-4">{t('La forma del año promedio (mm por mes)')}</p>
              <Table
                head={[t('Mes'), t('Precip.'), t('ETP'), t('ETR'), t('Déficit'), t('Excedente'), t('Reserva')]}
                rows={promedio.meses.map(m => [
                  t(MESES[m.mesIndex] ?? ''),
                  mm(m.precip_mm), mm(m.etp_mm), mm(m.etr_mm), mm(m.deficit_mm), mm(m.excedente_mm), mm(m.almacenaje_mm),
                ])}
                colAlign={['left', 'right', 'right', 'right', 'right', 'right', 'right']}
              />
              <p className="text-xs text-ink-700/60 mt-1">
                {t('ETP es lo que el aire podría evaporar y ETR, lo que evapora con el agua que hay. La reserva es el agua útil que queda en el suelo al cerrar el mes.')}{' '}
                {balance.awcDelSuelo
                  ? t('Corre con {mm} mm de agua útil en el primer metro, que salen del capítulo de suelo.', { mm: mm(balance.awc_mm) })
                  : t('Corre con {mm} mm de agua útil, que es el valor por defecto del USGS: el suelo de este predio no se calculó y es el número que más mueve el resultado.', { mm: mm(balance.awc_mm) })}
                {reglas.factor_deficit !== null && reglas.factor_deficit > 1.2 && ' '
                  + t('Con la otra regla publicada, la de FAO-56, el déficit del año promedio sería de {fao} mm: ninguna de las dos es la correcta, y la distancia entre ellas es el margen de este número.', { fao: mm(reglas.fao56.deficit_mm) })}
              </p>

              <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide mb-2 mt-4">{t('Con qué lluvia conviene dimensionar')}</p>
              <Table
                head={[t('Chance'), t('Lluvia del año'), t('Para qué')]}
                rows={balance.lluvias.map(l => [`${formatearNumero(l.chance_pct, locale)} %`, l.mm === null ? '—' : `${mm(l.mm)} mm`, t(l.para)])}
                colAlign={['left', 'right', 'left']}
              />

              {balance.cuidados.map((a, i) => (
                <p key={i} className="text-xs text-ink-700/70 mt-1">{oracion(a)}</p>
              ))}
              <p className="text-xs text-ink-700/60 mt-2">{oracion(EXCEDENTE_NO_ES_RECARGA)}</p>
              <p className="text-xs text-ink-700/50 mt-2 italic">
                {t('Corre sobre la misma serie diaria del capítulo de extremos, con la ETP de Penman-Monteith.')}{' '}
                {[FUENTE_TM, FUENTE_GAEZ4, FUENTE_FAO25].join('. ')}.
              </p>
            </Section>
          );
        })()}

        {/* ── Contexto ecológico y cultural ── */}
        {presente.contexto && datos.clima?.koppen && (() => {
          const centro = centroide(datos.mojones);
          const res = resolverBioma(datos.clima.koppen, centro.lat, centro.lng, datos.topo?.elev_media, eco);
          const bioma = res.ficha;
          const analogos = analogosDeKoppen(datos.clima.koppen);
          return (
            <Section numero={sec.contexto!} titulo={t('Contexto ecológico y cultural')}>
              <div className="mb-3">
                <p className="font-semibold text-base text-ink-950">{res.emoji} {res.titulo}</p>
                {bioma && <p className="text-sm text-ink-700/80 mt-0.5">{bioma.resumen}</p>}
                {res.ecorregion && (
                  <p className="text-xs text-ink-700/60 mt-1">
                    {t('Ecorregión {id} · {nombre}', {
                      id: res.ecorregion.eco_id, nombre: res.ecorregion.eco_name,
                    })}
                  </p>
                )}
                {res.aviso && <p className="text-sm text-ink-700/70 mt-2">{oracion(res.aviso)}</p>}
              </div>
              {/* La columna de la derecha es la ficha de la ecorregión:
                  contenido, no cáscara, y sale en castellano en cualquier
                  idioma. Lo dice la nota al pie de la sección. */}
              {bioma && <Table
                head={[t('Aspecto'), t('Descripción')]}
                rows={[
                  [t('Vegetación'), bioma.vegetacion],
                  [t('Fauna'), bioma.fauna],
                  [t('Suelos'), bioma.suelos],
                  ...(bioma.especies.length ? [[t('Especies clave'), bioma.especies.join(', ')]] : []),
                ]}
                colAlign={['left', 'left']}
              />}
              {/* Prácticas documentadas: fechadas y sin atribuir. Van antes de los
                  saberes porque son la capa que sí existe en casi cualquier predio.
                  El informe se lee en voz alta delante de gente, así que el período y
                  la fuente viajan con cada una. Ver lib/practicasHistoricas.ts. */}
              {bioma?.practicas?.length ? <>
              <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide mb-2 mt-4">{t('Prácticas documentadas en el territorio')}</p>
              <div className="space-y-2">
                {bioma.practicas.map((pr, i) => (
                  <div key={i} className="text-sm">
                    <span className="font-semibold text-moss-700">{pr.practica}</span>
                    <span className="text-ink-700/60"> · {pr.periodo}</span>
                    <p className="text-ink-700/80">{pr.detalle}</p>
                    <p className="text-[10px] text-ink-700/50 mt-0.5">
                      {t('Fuente: {fuente}', { fuente: pr.fuentes.map(f => f.label).join(' · ') })}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-ink-700/50 mt-1.5">{t('Fechadas y sin atribución de autoría: el registro data la obra, no quién la hizo.')}</p>
              </> : null}
              {/* Pueblos originarios con comunidades registradas. Va acá, pegado a
                  las prácticas, pero no sale de la ficha del bioma: sale del
                  registro del INAI por provincia y departamento. Es el dato del
                  presente —quiénes están hoy, y si su territorio está relevado—
                  mientras las prácticas de arriba son el del pasado.

                  El informe se lee en voz alta, así que la advertencia sobre lo que
                  el registro no dice viaja siempre con los números. Ver
                  lib/pueblosOriginarios.ts. */}
              {registroPueblos.estado === 'con_registro' && <>
              <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide mb-2 mt-4">{t('Pueblos originarios con comunidades registradas')}</p>
              {registroPueblos.departamento && (
                <p className="text-sm text-ink-700/80">
                  {registroPueblos.departamento.comunidades === 1
                    ? t('En {departamento}, {provincia}: una comunidad registrada, de {pueblos}.', {
                        departamento: registroPueblos.departamento.departamento,
                        provincia: registroPueblos.provincia.provincia,
                        pueblos: registroPueblos.departamento.pueblos.map(p => p.pueblo).join(', '),
                      })
                    : t('En {departamento}, {provincia}: {comunidades} comunidades registradas, de {pueblos}.', {
                        departamento: registroPueblos.departamento.departamento,
                        provincia: registroPueblos.provincia.provincia,
                        comunidades: registroPueblos.departamento.comunidades,
                        pueblos: registroPueblos.departamento.pueblos.map(p => p.pueblo).join(', '),
                      })}
                </p>
              )}
              <p className="text-sm text-ink-700/80 mt-1">
                {t('En toda la provincia de {provincia}: {comunidades} comunidades registradas de {pueblos} pueblos, con el relevamiento territorial de la Ley 26.160 culminado en {culminado} y sin iniciar en {sinRelevar}.', {
                  provincia: registroPueblos.provincia.provincia,
                  comunidades: registroPueblos.provincia.comunidades,
                  pueblos: registroPueblos.provincia.pueblos.length,
                  culminado: registroPueblos.provincia.relevamiento.culminado,
                  sinRelevar: registroPueblos.provincia.relevamiento.sin_relevar,
                })}
              </p>
              <p className="text-sm text-ink-700/80 mt-1">
                {t('Pueblos: {pueblos}.', {
                  pueblos: registroPueblos.provincia.pueblos.map(p => p.pueblo).join(', '),
                })}
              </p>
              <p className="text-[10px] text-ink-700/50 mt-1.5">
                {t('Fuente: {fuente} · {licencia}.', {
                  fuente: FUENTE_REGISTRO_AR.label, licencia: FUENTE_REGISTRO_AR.licencia,
                })}{' '}
                {t('Foto del registro al {fecha}.', { fecha: t(FECHA_REGISTRO_AR) })}{' '}
                {t('Que un departamento no figure no significa que no haya pueblos originarios: significa que no hay comunidades registradas, y el registro depende de un trámite ante el Estado.')}
              </p>
              </>}

              {/* La misma sección, la otra fuente. El registro cuenta trámites y
                  el censo cuenta gente, y en el informe conviene que se lean
                  juntas: en la Ciudad de Buenos Aires el registro no tiene
                  ninguna comunidad y el censo cuenta 74.724 personas. */}
              {censoPueblos.estado === 'con_censo' && censoLista && <>
              <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide mb-2 mt-4">{t('Personas que se reconocen indígenas (Censo 2022)')}</p>
              {censoPueblos.departamento && (
                <p className="text-sm text-ink-700/80">
                  {t('En {departamento}, {provincia}: {personas} personas se reconocen indígenas o descendientes de pueblos originarios, el {porcentaje}% de la población en viviendas particulares.', {
                    departamento: censoPueblos.departamento.departamento,
                    provincia: censoPueblos.provincia.provincia,
                    personas: formatearNumero(censoPueblos.departamento.indigena, locale),
                    porcentaje: porcentaje(censoPueblos.departamento.indigena, censoPueblos.departamento.poblacion, locale),
                  })}
                </p>
              )}
              <p className="text-sm text-ink-700/80 mt-1">
                {t('En toda la provincia de {provincia}: {personas} personas, el {porcentaje}% de la población en viviendas particulares, contra {pais}% en todo el país.', {
                  provincia: censoPueblos.provincia.provincia,
                  personas: formatearNumero(censoPueblos.provincia.indigena, locale),
                  porcentaje: porcentaje(censoPueblos.provincia.indigena, censoPueblos.provincia.poblacion, locale),
                  pais: porcentaje(CENSO_PAIS.indigena, CENSO_PAIS.poblacion, locale),
                })}
              </p>
              <p className="text-sm text-ink-700/80 mt-1">
                {censoLista.resto.pueblos > 0
                  ? t('Pueblos con más población declarada: {lista}, y {resto} pueblos más.', {
                      lista: censoLista.visibles.map(p => `${p.pueblo} (${formatearNumero(p.personas, locale)})`).join(', '),
                      resto: censoLista.resto.pueblos,
                    })
                  : t('Pueblos con más población declarada: {lista}.', {
                      lista: censoLista.visibles.map(p => `${p.pueblo} (${formatearNumero(p.personas, locale)})`).join(', '),
                    })}{' '}
                {censoPueblos.provincia.sinInformacion > 0
                  && t('Otras {personas} personas no declararon a qué pueblo pertenecen.', {
                    personas: formatearNumero(censoPueblos.provincia.sinInformacion, locale),
                  })}
              </p>
              <p className="text-[10px] text-ink-700/50 mt-1.5">
                {t('Fuente: {fuente}.', { fuente: FUENTE_CENSO_2022.label })}{' '}
                {t('El censo cuenta autorreconocimiento donde la persona vive, no territorio: no dice de quién es la tierra ni quién estuvo antes.')}
              </p>
              </>}

              {/* Chile, con una sola de las dos fuentes. El informe lo dice: el
                  registro de CONADI no está, y por qué. Callarlo dejaría creer
                  que el censo es todo lo que hay. */}
              {censoCl.estado === 'con_censo' && censoClLista && <>
              <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide mb-2 mt-4">{t('Pertenencia a un pueblo indígena u originario (Censo 2024, Chile)')}</p>
              {censoCl.comuna ? (
                <p className="text-sm text-ink-700/80">
                  {t('En la comuna de {comuna}, {region}: {personas} personas son o se consideran pertenecientes a un pueblo indígena u originario, el {porcentaje}% de las {poblacion} censadas ahí.', {
                    comuna: censoCl.comuna.comuna,
                    region: censoCl.region.region,
                    personas: formatearNumero(censoCl.comuna.indigena, locale),
                    porcentaje: porcentaje(censoCl.comuna.indigena, censoCl.comuna.poblacion, locale),
                    poblacion: formatearNumero(censoCl.comuna.poblacion, locale),
                  })}
                </p>
              ) : censoCl.provincia && (
                <p className="text-sm text-ink-700/80">
                  {t('En la provincia de {provincia}, {region}: {personas} personas, el {porcentaje}% de la población censada en sus {comunas} comunas.', {
                    provincia: censoCl.provincia.provincia,
                    region: censoCl.region.region,
                    personas: formatearNumero(censoCl.provincia.indigena, locale),
                    porcentaje: porcentaje(censoCl.provincia.indigena, censoCl.provincia.poblacion, locale),
                    comunas: censoCl.provincia.comunas,
                  })}{' '}
                  {t('La comuna exacta no se pudo determinar.')}
                </p>
              )}
              <p className="text-sm text-ink-700/80 mt-1">
                {t('En toda la región {region}: {personas} personas, el {porcentaje}% de la población censada, contra {pais}% en todo Chile.', {
                  region: censoCl.region.region,
                  personas: formatearNumero(censoCl.region.indigena, locale),
                  porcentaje: porcentaje(censoCl.region.indigena, censoCl.region.poblacion, locale),
                  pais: reescribirNumero(PORCENTAJE_PAIS_CL, locale),
                })}
              </p>
              <p className="text-sm text-ink-700/80 mt-1">
                {t('Pueblos con más población declarada: {lista}.', {
                  lista: censoClLista.visibles.map(p => `${p.pueblo} (${formatearNumero(p.personas, locale)})`).join(', '),
                })}{' '}
                {censoCl.region.otroPueblo > 0
                  && t('Otras {personas} personas marcaron «otro pueblo»: la lista del censo chileno es cerrada, son las {alternativas} alternativas reconocidas por la ley 19.253 y sus modificaciones.', {
                    personas: formatearNumero(censoCl.region.otroPueblo, locale),
                    alternativas: CENSO_CL_PAIS.pueblos,
                  })}
              </p>
              <p className="text-[10px] text-ink-700/50 mt-1.5">
                {t('Fuente: {fuente} · {licencia}.', {
                  fuente: FUENTE_CENSO_2024_CL.label, licencia: FUENTE_CENSO_2024_CL.licencia,
                })}{' '}
                {t('El porcentaje se calcula sobre la población censada; el INE publica {porcentajeIne}% para el país porque divide por quienes respondieron la pregunta, y ese denominador no está publicado por comuna.', {
                  porcentajeIne: CENSO_CL_PAIS.porcentajeIne,
                })}{' '}
                {t('El censo cuenta personas donde viven, no territorio.')}{' '}
                {t('La segunda fuente —el {organismo}— no está incluida: {motivo}.', {
                  organismo: REGISTRO_CL_FALTANTE.organismo, motivo: t(REGISTRO_CL_FALTANTE.motivo),
                })}
              </p>
              </>}

              {/* Paraguay. También con una sola fuente, y con un censo que es
                  un operativo aparte del nacional: el informe dice las personas
                  y no inventa un porcentaje que mezclaría dos relevamientos. */}
              {censoPy.estado === 'sin_comunidades' && <>
              <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide mb-2 mt-4">{t('Población indígena (IV Censo Indígena 2022, Paraguay)')}</p>
              <p className="text-sm text-ink-700/80">
                {t('El operativo del IV Censo Indígena 2022 no relevó comunidades en {jurisdiccion}: salió a censar catorce de los diecisiete departamentos del país, más Asunción.', {
                  jurisdiccion: censoPy.departamento,
                })}{' '}
                {t('Eso dice adónde fue el operativo, no que no haya gente.')}{' '}
                {t('Las {porCarnet} personas que el Censo Nacional contó aparte, por declarar que tienen carnet indígena, no están abiertas por departamento en ningún cuadro.', {
                  porCarnet: formatearNumero(CENSO_PY_PAIS.porCarnet, locale),
                })}
              </p>
              </>}

              {censoPy.estado === 'con_censo' && censoPyLista && <>
              <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide mb-2 mt-4">{t('Población indígena (IV Censo Indígena 2022, Paraguay)')}</p>
              {censoPy.distrito && censoPyLocalidades ? (
                <>
                  <p className="text-sm text-ink-700/80">
                    {censoPy.distrito.localidades.length === 1
                      ? t('En el distrito de {distrito}, {departamento}: {personas} personas censadas en una comunidad, aldea, barrio o núcleo de familias.', {
                          distrito: censoPy.distrito.distrito,
                          departamento: censoPy.departamento.departamento,
                          personas: formatearNumero(censoPy.distrito.censadas, locale),
                        })
                      : t('En el distrito de {distrito}, {departamento}: {personas} personas censadas en {localidades} comunidades, aldeas, barrios o núcleos de familias.', {
                          distrito: censoPy.distrito.distrito,
                          departamento: censoPy.departamento.departamento,
                          personas: formatearNumero(censoPy.distrito.censadas, locale),
                          localidades: censoPy.distrito.localidades.length,
                        })}
                  </p>
                  {(() => {
                    const lista = censoPyLocalidades.visibles.map(l => {
                      const { pueblos } = pueblosDeLocalidadPy(l);
                      return t('{nombre} ({censadas} personas: {pueblos})', {
                        nombre: l.nombre,
                        censadas: formatearNumero(l.censadas, locale),
                        pueblos: pueblos.join(', '),
                      });
                    }).join('; ');
                    return (
                      <p className="text-sm text-ink-700/80 mt-1">
                        {censoPyLocalidades.resto.localidades > 0
                          ? t('{lista}; y {resto} más, con {personas} personas entre todas.', {
                              lista,
                              resto: censoPyLocalidades.resto.localidades,
                              personas: formatearNumero(censoPyLocalidades.resto.personas, locale),
                            })
                          : `${lista}.`}
                      </p>
                    );
                  })()}
                </>
              ) : (
                <p className="text-sm text-ink-700/80">
                  {t('El distrito exacto no se pudo determinar, así que la respuesta es departamental.')}
                </p>
              )}
              <p className="text-sm text-ink-700/80 mt-1">
                {t('En todo {departamento}: {personas} personas indígenas en {distritos} distritos.', {
                  departamento: censoPy.departamento.departamento,
                  personas: formatearNumero(censoPy.departamento.indigena, locale),
                  distritos: censoPy.departamento.distritos.length,
                })}
                {censoPy.departamento.noIndigena > 0 && ' '
                  + t('Otras {personas} personas viven en esas mismas comunidades y el censo las cuenta como no indígenas.', {
                    personas: formatearNumero(censoPy.departamento.noIndigena, locale),
                  })}
              </p>
              <p className="text-sm text-ink-700/80 mt-1">
                {censoPyLista.resto.pueblos > 0
                  ? t('Pueblos con más población censada: {lista}, y {resto} pueblos más.', {
                      lista: censoPyLista.visibles.map(p => `${p.pueblo} (${formatearNumero(p.personas, locale)})`).join(', '),
                      resto: censoPyLista.resto.pueblos,
                    })
                  : t('Pueblos con más población censada: {lista}.', {
                      lista: censoPyLista.visibles.map(p => `${p.pueblo} (${formatearNumero(p.personas, locale)})`).join(', '),
                    })}{' '}
                {t('Los nombres con barra son un pueblo y no dos: el INE conserva las dos formas porque el pueblo se cambió el nombre y no quiere perder la comparación con los censos anteriores.')}
              </p>
              <p className="text-[10px] text-ink-700/50 mt-1.5">
                {t('Fuente: {fuente} · {licencia}.', {
                  fuente: FUENTE_CENSO_2022_PY.label, licencia: t(FUENTE_CENSO_2022_PY.licencia),
                })}{' '}
                {t('Relevado desde el 9 de noviembre de 2022, durante quince días.')}{' '}
                {t('No se publica porcentaje por departamento a propósito: este censo es un operativo aparte del censo nacional, así que el único denominador disponible mediría otra cosa que el numerador.')}{' '}
                {t('El total oficial del país es {total} personas —el {porcentajePais}% de {poblacionPais}—, que suma {operativo} del operativo indígena y {porCarnet} captadas por el Censo Nacional por tenencia de carnet, que ningún cuadro abre por departamento.', {
                  total: formatearNumero(CENSO_PY_PAIS.total, locale),
                  porcentajePais: reescribirNumero(PORCENTAJE_PAIS_PY, locale),
                  poblacionPais: formatearNumero(CENSO_PY_PAIS.poblacionPais, locale),
                  operativo: formatearNumero(CENSO_PY_PAIS.operativo, locale),
                  porCarnet: formatearNumero(CENSO_PY_PAIS.porCarnet, locale),
                })}{' '}
                {t('El censo cuenta personas donde viven, no territorio.')}{' '}
                {t('La segunda fuente —el {organismo}— no está incluida: {motivo}.', {
                  organismo: REGISTRO_PY_FALTANTE.organismo, motivo: t(REGISTRO_PY_FALTANTE.motivo),
                })}
              </p>
              </>}

              {/* Perú. Una sola fuente otra vez, y una sola escala: el INEI no
                  baja del departamento. El informe lo dice en vez de sugerir
                  una precisión que no tiene. */}
              {censoPe.estado === 'con_censo' && lenguasPe && <>
              <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide mb-2 mt-4">{t('Población indígena u originaria (Censo 2017, Perú)')}</p>
              <p className="text-sm text-ink-700/80">
                {t('En {departamento}: {personas} personas se declararon indígenas u originarias, el {porcentaje}% de las {censadas} censadas de 12 y más años, contra {pais}% en todo el Perú.', {
                  departamento: censoPe.departamento.departamento,
                  personas: formatearNumero(censoPe.departamento.indigena, locale),
                  porcentaje: porcentaje(censoPe.departamento.indigena, censoPe.departamento.censada12, locale),
                  censadas: formatearNumero(censoPe.departamento.censada12, locale),
                  pais: reescribirNumero(PORCENTAJE_PAIS_PE, locale),
                })}{' '}
                {t('De los Andes {andes} y de la Amazonía {amazonia}; el INEI las publica separadas y el total es esa suma.', {
                  andes: formatearNumero(censoPe.departamento.andes, locale),
                  amazonia: formatearNumero(censoPe.departamento.amazonia, locale),
                })}
              </p>
              {lenguasPe.originarias.length > 0 && (
                <p className="text-sm text-ink-700/80 mt-1">
                  {lenguasPe.castellano > 0
                    ? t('Lengua materna de esa población: {lista}, y castellano {castellano}.', {
                        lista: lenguasPe.originarias.map(l => `${l.lengua} (${formatearNumero(l.personas, locale)})`).join(', '),
                        castellano: formatearNumero(lenguasPe.castellano, locale),
                      })
                    : t('Lengua materna de esa población: {lista}.', {
                        lista: lenguasPe.originarias.map(l => `${l.lengua} (${formatearNumero(l.personas, locale)})`).join(', '),
                      })}{' '}
                  {t('La lengua materna no es el pueblo: es la que se aprendió en la niñez.')}
                </p>
              )}
              <p className="text-[10px] text-ink-700/50 mt-1.5">
                {t('Fuente: {fuente} · {licencia}.', {
                  fuente: FUENTE_CENSO_2017_PE.label, licencia: t(FUENTE_CENSO_2017_PE.licencia),
                })}{' '}
                {t('Momento censal del 22 de octubre de 2017.')}{' '}
                {t('El universo son las personas de 12 y más años, que es a quienes se les hizo la pregunta: en todo el país {indigena} de {censadas}.', {
                  indigena: formatearNumero(CENSO_PE_PAIS.indigena, locale),
                  censadas: formatearNumero(CENSO_PE_PAIS.censada12, locale),
                })}{' '}
                {t('La respuesta es departamental porque los anexos del INEI no bajan a provincia ni a distrito, y el censo no publica un conteo comparable para cada uno de los 55 pueblos que reconoce el Ministerio de Cultura.')}{' '}
                {t('La segunda fuente —la {organismo}— no está incluida: {motivo}.', {
                  organismo: REGISTRO_PE_FALTANTE.organismo, motivo: t(REGISTRO_PE_FALTANTE.motivo),
                })}
              </p>
              </>}

              {/* Brasil. La primera respuesta a escala de municipio, y la
                  primera que puede ser de dos niveles: si el municipio no se
                  resuelve, el informe da el estado y dice que es mas grueso.
                  Un informe que promete precision que no tiene es peor que uno
                  que admite la que tiene. */}
              {(censoBr.estado === 'con_censo' || censoBr.estado === 'con_estado') && <>
              <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide mb-2 mt-4">{t('População indígena (Censo 2022, Brasil)')}</p>
              {censoBr.estado === 'con_censo' ? (
                <p className="text-sm text-ink-700/80">
                  {t('En {municipio} ({sigla}): {personas} personas indígenas sobre {poblacion} habitantes, el {porcentaje}%.', {
                    municipio: censoBr.municipio.municipio,
                    sigla: censoBr.uf.sigla,
                    personas: formatearNumero(censoBr.municipio.indigena, locale),
                    poblacion: formatearNumero(censoBr.municipio.poblacion, locale),
                    porcentaje: porcentaje(censoBr.municipio.indigena, censoBr.municipio.poblacion, locale),
                  })}{' '}
                  {t('En todo {estado} son {personas} sobre {poblacion} —el {porcentaje}%—, contra {pais}% en todo Brasil.', {
                    estado: censoBr.uf.estado,
                    personas: formatearNumero(censoBr.uf.indigena, locale),
                    poblacion: formatearNumero(censoBr.uf.poblacion, locale),
                    porcentaje: porcentaje(censoBr.uf.indigena, censoBr.uf.poblacion, locale),
                    pais: reescribirNumero(PORCENTAJE_PAIS_BR, locale),
                  })}{' '}
                  {t('El municipio brasileño incluye la ciudad y toda su zona rural, así que es la escala que le corresponde a un campo.')}
                </p>
              ) : (
                <p className="text-sm text-ink-700/80">
                  {t('En {estado} ({sigla}): {personas} personas indígenas sobre {poblacion} habitantes, el {porcentaje}%, contra {pais}% en todo Brasil.', {
                    estado: censoBr.uf.estado,
                    sigla: censoBr.uf.sigla,
                    personas: formatearNumero(censoBr.uf.indigena, locale),
                    poblacion: formatearNumero(censoBr.uf.poblacion, locale),
                    porcentaje: porcentaje(censoBr.uf.indigena, censoBr.uf.poblacion, locale),
                    pais: reescribirNumero(PORCENTAJE_PAIS_BR, locale),
                  })}{' '}
                  {censoBr.municipioBuscado
                    ? tr('*Este dato es del estado entero y no del municipio*: el geocodificador devolvió «{buscado}», que no es ninguno de los {municipios} municipios de {estado}.', {
                        buscado: censoBr.municipioBuscado,
                        municipios: censoBr.uf.municipios.length,
                        estado: censoBr.uf.estado,
                      }, (txt) => <strong>{txt}</strong>)
                    : tr('*Este dato es del estado entero y no del municipio*: no se pudo determinar la localidad del punto.',
                        undefined, (txt) => <strong>{txt}</strong>)}{' '}
                  {t('A escala de estado el número dice poco, porque la población indígena de Brasil está muy concentrada.')}
                </p>
              )}
              <p className="text-[10px] text-ink-700/50 mt-1.5">
                {t('Fuente: {fuente} · {licencia}.', {
                  fuente: FUENTE_CENSO_2022_BR.label, licencia: t(FUENTE_CENSO_2022_BR.licencia),
                })}{' '}
                {t('En todo el país son {personas} personas sobre {poblacion} habitantes, en {municipios} municipios —{sinIndigenas} de ellos sin ninguna persona indígena censada—.', {
                  personas: formatearNumero(CENSO_BR_PAIS.indigena, locale),
                  poblacion: formatearNumero(CENSO_BR_PAIS.poblacion, locale),
                  municipios: formatearNumero(CENSO_BR_PAIS.municipios, locale),
                  sinIndigenas: formatearNumero(CENSO_BR_PAIS.municipiosSinIndigenas, locale),
                })}{' '}
                {t('El total combina dos preguntas: {corRaca} declararon «cor ou raça indígena» y {seConsidera} no la declararon pero dijeron considerarse indígenas, pregunta que sólo se hizo dentro de tierras y localidades indígenas.', {
                  corRaca: formatearNumero(CENSO_BR_PAIS.corRaca, locale),
                  seConsidera: formatearNumero(CENSO_BR_PAIS.seConsidera, locale),
                })}{' '}
                {t('Las tierras indígenas no están incluidas: las publica la {organismo} y {motivo}.', {
                  organismo: REGISTRO_BR_FALTANTE.organismo, motivo: t(REGISTRO_BR_FALTANTE.motivo),
                })}
              </p>
              </>}

              {/* Mexico. El informe se imprime y se discute sin nosotros, asi
                  que la aclaracion de que esto cuenta lengua y no identidad va
                  en la misma oracion que el numero: son 7,4 millones de
                  hablantes contra unos 23,2 millones que se consideran
                  indigenas, y un informe que muestre el primero sin el segundo
                  esta subestimando por tres a quien tiene enfrente. */}
              {(censoMx.estado === 'con_censo' || censoMx.estado === 'con_entidad'
                || censoMx.estado === 'municipio_ambiguo') && <>
              <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide mb-2 mt-4">{t('Hablantes de lengua indígena (Censo 2020, México)')}</p>
              {censoMx.estado === 'con_censo' ? (
                <p className="text-sm text-ink-700/80">
                  {censoMx.municipio.monolingues > 0
                    ? t('En {municipio} ({entidad}): {hablantes} personas de 3 años y más hablan una lengua indígena, sobre {tresYMas} de esa edad en el municipio, el {porcentaje}%, y de ésas {monolingues} no hablan español.', {
                        municipio: censoMx.municipio.municipio,
                        entidad: censoMx.entidad.entidad,
                        hablantes: formatearNumero(censoMx.municipio.hablantes, locale),
                        tresYMas: formatearNumero(censoMx.municipio.tresYMas, locale),
                        porcentaje: porcentaje(censoMx.municipio.hablantes, censoMx.municipio.tresYMas, locale),
                        monolingues: formatearNumero(censoMx.municipio.monolingues, locale),
                      })
                    : t('En {municipio} ({entidad}): {hablantes} personas de 3 años y más hablan una lengua indígena, sobre {tresYMas} de esa edad en el municipio, el {porcentaje}%.', {
                        municipio: censoMx.municipio.municipio,
                        entidad: censoMx.entidad.entidad,
                        hablantes: formatearNumero(censoMx.municipio.hablantes, locale),
                        tresYMas: formatearNumero(censoMx.municipio.tresYMas, locale),
                        porcentaje: porcentaje(censoMx.municipio.hablantes, censoMx.municipio.tresYMas, locale),
                      })}{' '}
                  {t('En todo {entidad} son {hablantes} —el {porcentaje}%—, contra {pais}% en todo México.', {
                    entidad: censoMx.entidad.entidad,
                    hablantes: formatearNumero(censoMx.entidad.hablantes, locale),
                    porcentaje: porcentaje(censoMx.entidad.hablantes, censoMx.entidad.tresYMas, locale),
                    pais: reescribirNumero(PORCENTAJE_PAIS_MX, locale),
                  })}
                </p>
              ) : censoMx.estado === 'municipio_ambiguo' ? (
                <p className="text-sm text-ink-700/80">
                  {t('En {entidad}: {hablantes} personas de 3 años y más hablan una lengua indígena, el {porcentaje}%, contra {pais}% en todo México.', {
                    entidad: censoMx.entidad.entidad,
                    hablantes: formatearNumero(censoMx.entidad.hablantes, locale),
                    porcentaje: porcentaje(censoMx.entidad.hablantes, censoMx.entidad.tresYMas, locale),
                    pais: reescribirNumero(PORCENTAJE_PAIS_MX, locale),
                  })}{' '}
                  {tr('*Este dato es de la entidad entera y no del municipio*: hay {cuantos} municipios llamados «{nombre}» —el censo escribe el nombre sin el distrito que los distingue— y entre ellos la proporción de hablantes va del 4 % al 95 %, así que elegir uno sería arriesgar un número muy equivocado.', {
                    cuantos: censoMx.cuantos, nombre: censoMx.nombre,
                  }, (txt) => <strong>{txt}</strong>)}
                </p>
              ) : (
                <p className="text-sm text-ink-700/80">
                  {t('En {entidad}: {hablantes} personas de 3 años y más hablan una lengua indígena, sobre {tresYMas} de esa edad, el {porcentaje}%, contra {pais}% en todo México.', {
                    entidad: censoMx.entidad.entidad,
                    hablantes: formatearNumero(censoMx.entidad.hablantes, locale),
                    tresYMas: formatearNumero(censoMx.entidad.tresYMas, locale),
                    porcentaje: porcentaje(censoMx.entidad.hablantes, censoMx.entidad.tresYMas, locale),
                    pais: reescribirNumero(PORCENTAJE_PAIS_MX, locale),
                  })}{' '}
                  {censoMx.municipioBuscado
                    ? tr('*Este dato es de la entidad entera y no del municipio*: el geocodificador devolvió «{buscado}», que no es ninguno de los {municipios} municipios de {entidad}.', {
                        buscado: censoMx.municipioBuscado,
                        municipios: censoMx.entidad.municipios.length,
                        entidad: censoMx.entidad.entidad,
                      }, (txt) => <strong>{txt}</strong>)
                    : tr('*Este dato es de la entidad entera y no del municipio*: no se pudo determinar el municipio del punto.',
                        undefined, (txt) => <strong>{txt}</strong>)}{' '}
                  {t('A escala de entidad el número dice poco: en Oaxaca hay municipios del 4 % y municipios del 99 %.')}
                </p>
              )}
              <p className="text-sm text-ink-700/80 mt-1.5">
                {tr('*Esto cuenta lengua, no identidad, y la diferencia es grande.*',
                    undefined, (txt) => <strong>{txt}</strong>)}{' '}
                {t('El censo le preguntó a toda la población si habla una lengua indígena: {hablantes} personas en el país.', {
                  hablantes: formatearNumero(CENSO_MX_PAIS.hablantes, locale),
                })}{' '}
                {t('La pregunta por considerarse indígena se hizo en el cuestionario ampliado, que es una muestra, y da alrededor de {aproximado}, cerca de tres veces más.', {
                  aproximado: t(AUTOADSCRIPCION_MX.aproximado),
                })}{' '}
                {t('Esa cifra no se puede repartir por municipio porque el INEGI la publica redondeada, así que el número de arriba deja afuera a la mayoría de las personas indígenas de México.')}
              </p>
              <p className="text-[10px] text-ink-700/50 mt-1.5">
                {t('{atribucion} · {licencia}.', {
                  atribucion: FUENTE_CENSO_2020_MX.atribucion, licencia: t(FUENTE_CENSO_2020_MX.licencia),
                })}{' '}
                {t('En todo el país son {hablantes} personas sobre {tresYMas} de 3 años y más, en {municipios} municipios —{sinHablantes} de ellos sin ningún hablante—.', {
                  hablantes: formatearNumero(CENSO_MX_PAIS.hablantes, locale),
                  tresYMas: formatearNumero(CENSO_MX_PAIS.tresYMas, locale),
                  municipios: formatearNumero(CENSO_MX_PAIS.municipios, locale),
                  sinHablantes: CENSO_MX_PAIS.municipiosSinHablantes,
                })}{' '}
                {t(FUENTE_CENSO_2020_MX.transformacion)}.{' '}
                {t('Aparte, y sin sumarse, {afro} personas del país se consideran afromexicanas.', {
                  afro: formatearNumero(CENSO_MX_PAIS.afro, locale),
                })}{' '}
                {t('El censo no desagrega por pueblo: la lista de los 71 pueblos la publica el {organismo} y {motivo}.', {
                  organismo: REGISTRO_MX_FALTANTE.organismo, motivo: t(REGISTRO_MX_FALTANTE.motivo),
                })}
              </p>
              </>}

              {/* Guatemala. Lo que el informe tiene que hacer bien aca es no
                  sumar: el INE cuenta Maya, Garifuna y Xinka por separado y no
                  publica el total. Un informe impreso se discute despues sin
                  nosotros, asi que la frase va pegada al numero y no al pie. */}
              {(censoGt.estado === 'con_censo' || censoGt.estado === 'con_departamento') && (() => {
                const depto = censoGt.departamento;
                const jur = censoGt.estado === 'con_censo' ? censoGt.municipio : depto;
                const donde = censoGt.estado === 'con_censo'
                  ? `${censoGt.municipio.municipio} (${depto.departamento})`
                  : depto.departamento;
                const mayor = puebloMayorGt(depto);
                const top = comunidadesDestacadasGt(jur.comunidades, 4);
                return <>
                <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide mb-2 mt-4">
                  {t('Pueblo de pertenencia (Censo 2018, Guatemala)')}
                </p>
                <p className="text-sm text-ink-700/80">
                  {t('En {donde}, sobre {poblacion} personas censadas: {maya} del pueblo Maya —el {porcentaje}%, contra {pais}% en todo el país—, {xinka} Xinka y {garifuna} Garífuna.', {
                    donde,
                    poblacion: formatearNumero(jur.poblacion, locale),
                    maya: formatearNumero(jur.maya, locale),
                    porcentaje: porcentaje(jur.maya, jur.poblacion, locale),
                    pais: reescribirNumero(PORCENTAJES_PAIS_GT.maya, locale),
                    xinka: formatearNumero(jur.xinka, locale),
                    garifuna: formatearNumero(jur.garifuna, locale),
                  })}
                  {censoGt.estado === 'con_departamento' && <>
                    {' '}
                    {censoGt.municipioBuscado
                      ? tr('*Este dato es del departamento entero y no del municipio*: el geocodificador devolvió «{buscado}», que no es ninguno de los {municipios} municipios de {departamento}.', {
                          buscado: censoGt.municipioBuscado,
                          municipios: depto.municipios.length,
                          departamento: depto.departamento,
                        }, (txt) => <strong>{txt}</strong>)
                      : tr('*Este dato es del departamento entero y no del municipio*: no se pudo determinar el municipio del punto.',
                          undefined, (txt) => <strong>{txt}</strong>)}
                  </>}
                </p>
                <p className="text-sm text-ink-700/80 mt-1.5">
                  {tr('*Los tres no se suman acá, y no es un olvido.*',
                      undefined, (txt) => <strong>{txt}</strong>)}{' '}
                  {t('El INE publica cada pueblo por su cuenta y no publica un total «indígena»; sumarlos daría un número que se vería igual de oficial que los otros y que ningún cuadro del censo avala.')}
                  {top.length > 0 && <>
                    {' '}
                    {t('Dentro del pueblo Maya, las comunidades lingüísticas más numerosas de {donde} son {lista}.', {
                      donde: censoGt.estado === 'con_censo' ? censoGt.municipio.municipio : depto.departamento,
                      lista: top.map(([n, pers]) => `${n} (${formatearNumero(pers, locale)})`).join(', '),
                    })}{' '}
                    {t('Son una subdivisión de esos {maya} mayas y suman exactamente ese número: no se agregan.', {
                      maya: formatearNumero(jur.maya, locale),
                    })}
                  </>}
                </p>
                {censoGt.estado === 'con_censo' && (() => {
                  const otros = municipiosDestacadosGt(depto, mayor, 4)
                    .filter(m => m.codigo !== censoGt.municipio.codigo);
                  return otros.length > 0 ? (
                    <p className="text-sm text-ink-700/80 mt-1.5">
                      {t('Los municipios con más población {pueblo} de {departamento} son {lista}.', {
                        pueblo: ROTULO_PUEBLO_GT[mayor],
                        departamento: depto.departamento,
                        lista: otros.map(m => `${m.municipio} (${formatearNumero(m[mayor], locale)})`).join(', '),
                      })}
                    </p>
                  ) : null;
                })()}
                <p className="text-[10px] text-ink-700/50 mt-1.5">
                  {t('{atribucion} · {licencia}.', {
                    atribucion: FUENTE_CENSO_2018_GT.atribucion, licencia: t(FUENTE_CENSO_2018_GT.licencia),
                  })}{' '}
                  {t('La pregunta por pueblo de pertenencia se le hizo a toda la población censada —{poblacion} personas en {municipios} municipios— y las categorías del cuadro suman exactamente ese total: no hay «no declarado», así que el porcentaje es directo.', {
                    poblacion: formatearNumero(CENSO_GT_PAIS.poblacion, locale),
                    municipios: CENSO_GT_PAIS.municipios,
                  })}{' '}
                  {t('El censo baja hasta lugar poblado y trae el centroide de cada uno; eso no se usa, porque un centroide censal no dibuja dónde vive un pueblo.')}{' '}
                  {t('No se encontró {organismo}: {motivo}.', {
                    organismo: t(REGISTRO_GT_FALTANTE.organismo), motivo: t(REGISTRO_GT_FALTANTE.motivo),
                  })}
                </p>
                </>;
              })()}

              {/* Los paises que entran solo con la cifra nacional. En el informe
                  importa mas que en el panel que no se lea como un dato del
                  predio, porque el informe se imprime y despues se discute sin
                  nosotros: de ahi que la advertencia vaya en la misma oracion
                  que el numero y no en una nota al pie. */}
              {paisNac && <>
              <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide mb-2 mt-4">
                {t('Pueblos originarios en {pais} ({operativo})', {
                  pais: t(paisNac.pais), operativo: paisNac.operativo,
                })}
              </p>
              <p className="text-sm text-ink-700/80">
                {paisNac.total !== null ? (() => {
                  const pct = reescribirNumero(porcentajeNacional(paisNac) ?? '', locale) || null;
                  // Las tres formas de la misma oración: con la base publicada,
                  // con el porcentaje del organismo y sin porcentaje. Cada una
                  // es una oración entera, que es lo que la hace traducible.
                  if (!pct) {
                    return t('En todo {pais} son {personas} personas, en respuesta a «{pregunta}».', {
                      pais: t(paisNac.pais),
                      personas: formatearNumero(paisNac.total, locale),
                      pregunta: paisNac.pregunta,
                    });
                  }
                  return paisNac.base !== null && paisNac.baseDice !== null
                    ? t('En todo {pais} son {personas} personas, el {porcentaje}% de {base} {baseDice}, en respuesta a «{pregunta}».', {
                        pais: t(paisNac.pais),
                        personas: formatearNumero(paisNac.total, locale),
                        porcentaje: pct,
                        base: formatearNumero(paisNac.base, locale),
                        baseDice: t(paisNac.baseDice),
                        pregunta: paisNac.pregunta,
                      })
                    : t('En todo {pais} son {personas} personas, el {porcentaje}% segun {organismo}, en respuesta a «{pregunta}».', {
                        pais: t(paisNac.pais),
                        personas: formatearNumero(paisNac.total, locale),
                        porcentaje: pct,
                        organismo: paisNac.organismoSigla,
                        pregunta: paisNac.pregunta,
                      });
                })() : (() => {
                  // La invariante del módulo: cuando no hay total, hay
                  // porcentaje publicado, base y universo —hoy es un solo
                  // país, Uruguay—. Si alguna vez entra uno que la rompa, acá
                  // sale lo único cierto en vez de una oración con un hueco,
                  // que es lo mismo que decide el panel.
                  const { porcentajePublicado: pct, base, baseDice } = paisNac;
                  if (pct === null || base === null || baseDice === null) {
                    return t('{organismo} no publica un total de personas y acá no se calcula uno.', {
                      organismo: paisNac.organismoSigla,
                    });
                  }
                  return <>
                    {t('En todo {pais}, el {porcentaje}% de las {base} {baseDice} contestó que sí a «{pregunta}».', {
                      pais: t(paisNac.pais),
                      porcentaje: pct,
                      base: formatearNumero(base, locale),
                      baseDice: t(baseDice),
                      pregunta: paisNac.pregunta,
                    })}{' '}
                    {t('{organismo} no publica un total de personas y acá no se calcula uno.', {
                      organismo: paisNac.organismoSigla,
                    })}
                  </>;
                })()}{' '}
                {tr('*Este número es de todo el país y no del lugar del predio*: {porQue}.', {
                  porQue: t(paisNac.porQueNoHayDatoLocal),
                }, (txt) => <strong>{txt}</strong>)}
              </p>
              <ul className="mt-1.5 space-y-0.5">
                {paisNac.loQueNoDice.map((linea, i) => (
                  <li key={i} className="text-[10px] text-ink-700/55 leading-relaxed">· {t(linea)}</li>
                ))}
              </ul>
              <p className="text-[10px] text-ink-700/50 mt-1.5">
                {t('Fuente: {fuente} · {organismo} ({sigla}).', {
                  fuente: paisNac.fuente.label,
                  organismo: paisNac.organismo,
                  sigla: paisNac.organismoSigla,
                })}{' '}
                {t(paisNac.licencia)}.
                {paisNac.desglose.length > 0 && ' '
                  + t('Desglose que publica la fuente: {desglose}.', {
                    desglose: paisNac.desglose.map(d => `${t(d.etiqueta)} ${formatearNumero(d.personas, locale)}`).join(' · '),
                  })}
                {paisNac.atribucionExigida && <> {paisNac.atribucionExigida}</>}
              </p>
              </>}

              {bioma && bioma.saberes.length > 0 && <>
              <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide mb-2 mt-4">{t('Saberes ancestrales y tradicionales')}</p>
              <div className="space-y-2">
                {bioma.saberes.map((s, i) => (
                  <div key={i} className="text-sm">
                    <span className="font-semibold text-moss-700">{s.cultura}: </span>
                    <span className="text-ink-700/80">{s.practicas}</span>
                  </div>
                ))}
              </div>
              </>}
              {/* Saberes territoriales — no salen de la ficha del bioma sino de un
                  polígono con licencia en el que el predio cae adentro. Por eso van
                  después y con su propio encabezado: no son lo mismo. */}
              {saberesTerritorio.length > 0 && <>
              <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide mb-2 mt-4">{t('Saber territorial documentado en este predio')}</p>
              <div className="space-y-3">
                {saberesTerritorio.map(({ saber, geometria }) => (
                  <div key={saber.id} className="text-sm">
                    <p className="font-semibold text-ink-950">{saber.nombre}</p>
                    <p className="text-xs text-ink-700/60">{t('Portan: {portadores}', { portadores: saber.portadores })}</p>
                    <p className="text-ink-700/80 mt-1">{saber.sintesisPublica}</p>
                    {saber.cautelas.map((c, i) => (
                      <p key={i} className="text-xs text-clay-700 mt-1">{t('Cautela: {cautela}', { cautela: c })}</p>
                    ))}
                    <p className="text-xs text-ink-700/55 mt-1">
                      {t('Fuentes: {citas}', { citas: saber.fuentes.map(f => f.label).join(' · ') })}.{' '}
                      {t('Territorio según {fuente} ({licencia}).', {
                        fuente: geometria.fuente, licencia: geometria.licencia,
                      })}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-ink-700/55 mt-2">
                {t('Aparece por caer dentro del territorio documentado, no por el país ni por la ecorregión.')}{' '}
                {t('Es una descripción publicada, no una recomendación de manejo.')}
              </p>
              </>}
              {analogos && <>
              <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide mb-2 mt-4">
                {t('Análogos en el mundo · {titulo} ({clase})', {
                  titulo: analogos.titulo, clase: analogos.clase,
                })}
              </p>
              <p className="text-sm text-ink-700/80">
                {tr('*Regiones similares:* {regiones}.', { regiones: analogos.regiones.join(', ') })}
              </p>
              <ul className="mt-1 space-y-0.5">
                {analogos.tecnicas.map((tec, i) => (
                  <li key={i} className="text-sm text-ink-700/80 flex gap-1.5"><span className="text-moss-700 shrink-0">→</span>{tec}</li>
                ))}
              </ul>
              {analogos.aviso && <p className="text-xs text-ink-700/60 mt-1">{oracion(analogos.aviso)}</p>}
              <p className="text-xs text-ink-700/60 mt-1">
                {t('Fuentes: {citas}', { citas: analogos.fuentes.map(f => f.label).join(' · ') })}.
              </p>
              </>}
              <p className="text-xs text-ink-700/50 mt-3 italic">
                {t('Contenido de divulgación derivado del clima y la ubicación. Orientativo — verificá los saberes locales con las comunidades de la zona.')}
                {res.ecorregion && ` ${t(ATRIBUCION_RESOLVE)}`}
                {/* La ficha del territorio es contenido y no cáscara: se dice
                    acá, en una oración, y no con una marca al lado de cada
                    párrafo como en el panel. Un informe se imprime: un sello
                    «ES» repetido veinte veces es ruido, y una nota al pie es
                    exactamente lo que un documento sabe hacer. */}
                {enOtroIdioma && ' ' + t('La ficha del territorio —el ecosistema, las prácticas, los saberes y los análogos— está en castellano: todavía no se tradujo.')}
              </p>
            </Section>
          );
        })()}

        {/* ── Contexto vivo (biodiversidad y entorno) ── */}
        {datos.entorno && (
          <Section numero={sec.entorno!} titulo={t('Contexto vivo (biodiversidad y entorno)')}>
            <div className="grid grid-cols-4 gap-3 mb-4">
              <StatBlock label={t('Registros GBIF')} value={formatearNumero(datos.entorno.total_bio, locale)} sub={t('en {km} km', { km: datos.entorno.radio_km })} />
              <StatBlock label={t('Fauna')} value={formatearNumero(datos.entorno.fauna, locale)} sub={t('registros')} />
              <StatBlock label={t('Flora')} value={formatearNumero(datos.entorno.flora, locale)} sub={t('registros')} />
              <StatBlock label={t('Amenazadas')} value={String(datos.entorno.amenazadas)} sub={t('registros IUCN')} />
            </div>
            {datos.entorno.ubicacion && (
              <p className="text-sm text-ink-700/80 mb-3">
                {t('Ubicación: {ubicacion}.', { ubicacion: datos.entorno.ubicacion })}
              </p>
            )}
            {datos.entorno.especies_top.length > 0 && (
              <Table
                head={[t('Especie más observada'), t('Registros')]}
                rows={datos.entorno.especies_top.map(e => [e.nombre, formatearNumero(e.obs, locale)])}
                colAlign={['left', 'right']}
              />
            )}
            {datos.entorno.areas_protegidas.length > 0 && (
              <p className="text-xs text-ink-700/70 mt-2">
                {t('Áreas protegidas cercanas: {areas}.', {
                  areas: datos.entorno.areas_protegidas.slice(0, 4).join(', '),
                })}
              </p>
            )}

            {/* Contexto actual: la actividad, nunca quién la realiza. Ver lib/contextoActual.ts. */}
            {datos.entorno.contexto_actual?.consultado && (
              <div className="mt-4">
                <p className="text-sm font-medium text-ink-900 mb-2">
                  {t('Contexto actual: actividad industrial, agroindustria e infraestructura en {km} km, y qué se cultiva en {kmCultivo} km', {
                    km: datos.entorno.contexto_actual.radio_km, kmCultivo: RADIO_CULTIVO_KM,
                  })}
                </p>
                {datos.entorno.contexto_actual.presencias.length > 0 ? (
                  <>
                    <Table
                      head={[t('Actividad'), t('Cuántos'), t('Distancia y rumbo')]}
                      rows={datos.entorno.contexto_actual.presencias.map(p => [
                        `${t(ROTULO_CLASE[p.clase])} — ${oracion(titulo(p))}`,
                        oracion(cantidadTexto(p)),
                        oracion(ubicacionTexto(p)),
                      ])}
                      colAlign={['left', 'right', 'right']}
                    />
                    <p className="text-xs text-ink-700/70 mt-2">
                      {t('Distancia al borde del rasgo mapeado y rumbo hacia su centro; en ductos y líneas de alta tensión, al punto más cercano de la traza.')}{' '}
                      {t('La infraestructura eléctrica y los ductos se buscan en un radio de {km} km y no en el del resto: no contaminan, restringen, y una restricción lejos no restringe.', {
                        km: RADIO_INFRAESTRUCTURA_KM,
                      })}{' '}
                      {t('Los cultivos se buscan en un radio menor, de {km} km, y sólo figuran los campos que declaran qué se siembra en ellos, que son una minoría: es un radio de vecindad y no un modelo de deriva de agroquímicos.', {
                        km: RADIO_CULTIVO_KM,
                      })}{' '}
                      {t('Se nombra la actividad y no a quien la realiza.')}
                      {datos.entorno.contexto_actual.truncado && ' '
                        + t('Las cantidades son un piso: hay más de los que entran en una consulta.')}
                    </p>
                  </>
                ) : (
                  <p className="text-xs text-ink-700/70">
                    {t('No hay actividad industrial, agroindustria ni infraestructura de paso mapeada en OpenStreetMap dentro del radio, ni campos que declaren qué se siembra en ellos.')}{' '}
                    {t('La cobertura del mapa es despareja y se releva a mano: que no figure no significa que no exista.')}
                  </p>
                )}
              </div>
            )}

            <p className="text-xs text-ink-700/50 mt-2 italic">
              {t('GBIF (biodiversidad) + OpenStreetMap — datos abiertos de ciencia ciudadana, orientativos.')}
            </p>
          </Section>
        )}

        {/* ── 3. Topografía ── */}
        {datos.topo && (
          <Section numero={sec.topo!} titulo={t('Topografía')}>
            <div className="grid grid-cols-4 gap-3 mb-4">
              <StatBlock label={t('Elev. mínima')} value={`${formatearDecimales(datos.topo.elev_min, 0, locale)} m`} sub={t('s.n.m.')} />
              <StatBlock label={t('Elev. máxima')} value={`${formatearDecimales(datos.topo.elev_max, 0, locale)} m`} sub={t('s.n.m.')} />
              <StatBlock label={t('Desnivel')} value={`${formatearDecimales(datos.topo.desnivel, 1, locale)} m`} sub={t('máx − mín')} />
              <StatBlock label={t('Pendiente general')} value={`${formatearDecimales(datos.topo.pendiente_pct, 1, locale)}%`}
                         sub={t('{grados}° · de la punta más alta a la más baja', { grados: formatearDecimales(datos.topo.pendiente_grados, 1, locale) })} />
            </div>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <StatBlock label={t('Elev. media')} value={`${formatearDecimales(datos.topo.elev_media, 0, locale)} m`}
                         sub={datos.topo.base === 'grilla_densa' ? t('de las celdas del predio') : t('de los puntos muestreados')} />
              <StatBlock label={t('Escurrimiento')} value={t(datos.topo.orientacion)}
                         sub={t('fluye hacia el {rumbo}', { rumbo: t(datos.topo.orientacion) })} />
            </div>
            {/* De qué está hablando la tabla de arriba. Un informe que dice
                «Elev. máxima 391 m» sin decir que salió de diecisiete puntos es
                un número plausible y equivocado con sello: el máximo real del
                mismo predio eran 441 m, y la pendiente general pasaba de 20,2 %
                a 30,8 %. */}
            {datos.topo.base === 'grilla_densa' ? (
              <p className="text-xs text-ink-700/60 mb-4">
                {t('Medido sobre {celdas} celdas del modelo de elevación que caen adentro del perímetro —el mismo relieve con el que se trazan las curvas de nivel—.', {
                  celdas: formatearNumero(datos.topo.celdas_densas ?? 0, locale),
                })}
              </p>
            ) : (
              <p className="text-xs text-ink-700/60 mb-4">
                {tr('*Medido sobre una muestra* de {puntos} puntos —los mojones, el centro y una grilla interior—, y no sobre el relieve completo: un pico o una vaguada que caiga entre dos puntos no entra en estas cifras, y la pendiente general se calcula entre los dos extremos de esa muestra.', {
                  puntos: datos.topo.muestra_n ?? '—',
                }, (txt) => <strong>{txt}</strong>)}
              </p>
            )}
            <Table
              head={[t('Mojón'), t('Elevación (m s.n.m.)')]}
              rows={datos.topo.puntos.map(p => [p.etiqueta ?? '', `${formatearDecimales(p.elevation, 0, locale)} m`])}
              colAlign={['left', 'right']}
            />
            <p className="text-xs text-ink-700/50 mt-2 italic">
              {t('Fuente: {fuente}.', { fuente: t(datos.topo.fuente) })}{' '}
              {t('Resolución {resolucion}.', { resolucion: oracion(rotuloResolucion(datos.topo.resolucion)) })}
            </p>
            {datos.nivelRelieve && <div className="mt-3"><NivelRelieveBloque nivel={datos.nivelRelieve} enPapel /></div>}
          </Section>
        )}

        {/* ── 4. Captación pluvial ── */}
        {datos.captacion?.resultado && (
          <Section
            numero={sec.captacion!}
            titulo={t('Captación de agua de lluvia')}
          >
            {/* Consumo total */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <StatBlock
                label={t('Consumo total')}
                value={t('{litros} L/día', { litros: formatearDecimales(datos.captacion.resultado.consumo_total_litros_dia, 0, locale) })}
                sub={t('{volumen} m³/año', { volumen: formatearDecimales(datos.captacion.resultado.consumo_anual_m3, 1, locale) })}
              />
              <StatBlock
                label={t('Categorías')}
                value={`${datos.captacion.consumoCategorias.length}`}
                sub={t('tipos de uso registrados')}
              />
            </div>

            {/* Categorías de consumo. El nombre de cada una se guarda con el
                proyecto: es de quien la cargó y sale como lo dejó. */}
            <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide mb-2">{t('Consumo por categoría')}</p>
            <Table
              head={[t('Categoría'), t('Cantidad'), t('L/día'), t('Anual (m³)')]}
              rows={datos.captacion.consumoCategorias.map(c => [
                c.nombre,
                `${formatearNumero(c.cantidad, locale)} ${c.tipo === 'domestico' ? 'p' : c.tipo === 'huerta' || c.tipo === 'cultivo_extensivo' ? (c.tipo === 'huerta' ? 'm²' : 'ha') : 'anim.'}`,
                formatearDecimales(c.cantidad * c.litros_dia_por_unidad, 1, locale),
                formatearDecimales((c.cantidad * c.litros_dia_por_unidad * 365) / 1000, 1, locale),
              ])}
              colAlign={['left', 'right', 'right', 'right']}
            />

            {/* Superficies */}
            <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide mb-2 mt-4">{t('Superficies de captación')}</p>
            <Table
              head={[t('Nombre'), t('Tipo'), t('Área (m²)'), t('Coef.'), t('Anual (m³)')]}
              rows={datos.captacion.resultado.captacion_por_superficie.map(s => {
                const sup = datos.captacion!.superficies.find(x => x.id === s.id);
                return [
                  s.nombre,
                  sup ? t(TIPOS_SUPERFICIE[sup.tipo]?.label ?? sup.tipo) : '—',
                  String(sup?.area_m2 ?? '—'),
                  String(sup?.coef ?? '—'),
                  formatearDecimales(s.anual_m3, 1, locale),
                ];
              })}
              colAlign={['left', 'left', 'right', 'right', 'right']}
            />

            {/* Resultados anuales */}
            <div className="grid grid-cols-4 gap-3 mt-4 mb-4">
              <StatBlock label={t('Captación anual')} value={`${formatearDecimales(datos.captacion.resultado.captacion_anual_m3, 1, locale)} m³`} sub={`${formatearNumero(datos.captacion.resultado.captacion_anual_litros, locale)} L`} />
              <StatBlock label={t('Consumo anual')} value={`${formatearDecimales(datos.captacion.resultado.consumo_anual_m3, 1, locale)} m³`} sub={t('estimado')} />
              <StatBlock label={t('Balance anual')} value={`${datos.captacion.resultado.balance_anual_m3 > 0 ? '+' : ''}${formatearDecimales(datos.captacion.resultado.balance_anual_m3, 1, locale)} m³`}
                         sub={datos.captacion.resultado.meses_deficit === 1
                           ? t('1 mes con déficit')
                           : t('{meses} meses con déficit', { meses: datos.captacion.resultado.meses_deficit })} />
              {/* Con el año cerrado esto es un tanque. Sin cerrar es el faltante
                  del año, y sale con otro rótulo: un proyecto guardado antes del
                  09/10/2026 no trae `tanque_cierra`, así que se deduce del balance. */}
              {(datos.captacion.resultado.tanque_cierra ?? datos.captacion.resultado.balance_anual_m3 >= 0)
                ? <StatBlock label={t('Tanque recomendado')} value={`${formatearDecimales(datos.captacion.resultado.tanque_recomendado_m3, 1, locale)} m³`} sub={`${formatearNumero(Math.round(datos.captacion.resultado.tanque_recomendado_m3 * 1000), locale)} L`} />
                : <StatBlock label={t('Lo que falta en el año')} value={`${formatearDecimales(datos.captacion.resultado.tanque_recomendado_m3, 1, locale)} m³`} sub={t('no es un tanque')} />}
            </div>

            {!(datos.captacion.resultado.tanque_cierra ?? datos.captacion.resultado.balance_anual_m3 >= 0) && (
              <p className="text-xs text-ink-700/70 leading-relaxed mb-4">
                {t('El año no cierra: entra menos agua de la que sale, así que la curva de masa con la que se dimensiona una cisterna nunca vuelve a llenarse y lo de arriba no es un tanque sino el faltante del año.')}{' '}
                {t('Con {captacion} m³ de captación anual, un depósito más grande que eso no se llena nunca.', {
                  captacion: formatearDecimales(datos.captacion.resultado.captacion_anual_m3, 1, locale),
                })}
                {datos.captacion.resultado.techo_necesario_m2 != null && <>{' '}
                  {tr('Para que cierre con el consumo declarado harían falta unos *{techo} m²* de superficie captante con los mismos coeficientes; si no, hay que bajar el consumo o traer agua de otra fuente.', {
                    techo: formatearNumero(datos.captacion.resultado.techo_necesario_m2, locale),
                  })}
                </>}
              </p>
            )}

            {/* Balance estacional */}
            <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide mb-2">{t('Balance estacional')}</p>
            <Table
              head={[t('Temporada'), t('Meses'), t('Captación (m³)'), t('Consumo (m³)'), t('Balance (m³)')]}
              rows={datos.captacion.resultado.balance_trimestral.map(tri => [
                t(tri.nombre),
                t(tri.meses_label),
                formatearDecimales(tri.captacion_m3, 1, locale),
                formatearDecimales(tri.consumo_m3, 1, locale),
                `${tri.balance_m3 > 0 ? '+' : ''}${formatearDecimales(tri.balance_m3, 1, locale)}`,
              ])}
              colAlign={['left', 'left', 'right', 'right', 'right']}
            />

            {/* Tabla mensual */}
            <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide mb-2 mt-4">{t('Detalle mensual')}</p>
            <Table
              head={[t('Mes'), t('Captación (m³)'), t('Consumo (m³)'), t('Balance (m³)')]}
              rows={MESES.map((mes, i) => {
                const b = datos.captacion!.resultado!.balance_mensual_m3[i] ?? 0;
                return [
                  t(mes),
                  formatearDecimales(datos.captacion!.resultado!.captacion_mensual_m3[i] ?? 0, 1, locale),
                  formatearDecimales(datos.captacion!.resultado!.consumo_mensual_m3[i] ?? 0, 1, locale),
                  `${b > 0 ? '+' : ''}${formatearDecimales(b, 1, locale)}`,
                ];
              })}
              colAlign={['left', 'right', 'right', 'right']}
            />
          </Section>
        )}

        {/* ── 5. Suelo ── */}
        {datos.suelo && (
          <Section
            numero={sec.suelo!}
            titulo={t('Análisis de suelo')}
          >
            {/* El aviso de turba va antes de cualquier número: el informe se
                imprime y se discute sin nosotros al lado, y "no drenar" no puede
                quedar debajo de una tabla de texturas. */}
            {datos.suelo.organico && (
              <div className="mb-4 border-l-4 border-clay-700 bg-clay-100 px-3 py-2">
                <p className="text-[11px] font-semibold text-clay-700 uppercase tracking-wide">
                  {datos.suelo.organico.nivel === 'turba' ? t('Turba: no drenar') : t('Suelo orgánico')}
                </p>
                <p className="text-xs text-ink-900 leading-relaxed mt-0.5">{parrafo(datos.suelo.organico.cautela)}</p>
                <p className="text-[10px] text-ink-700/70 leading-relaxed mt-1">{parrafo(datos.suelo.organico.detalle)}</p>
              </div>
            )}
            {/* Y el de suelo expansivo, por lo mismo: el informe se discute sin
                nosotros al lado, y el número de la represa que está unas páginas
                más adelante depende de esto. */}
            {datos.suelo.expansivo && (
              <div className="mb-4 border-l-4 border-clay-700 bg-clay-100 px-3 py-2">
                <p className="text-[11px] font-semibold text-clay-700 uppercase tracking-wide">
                  {datos.suelo.expansivo.nivel === 'medido' ? t('Suelo expansivo') : t('Puede ser suelo expansivo')}
                </p>
                <p className="text-xs text-ink-900 leading-relaxed mt-0.5">{parrafo(datos.suelo.expansivo.cautela)}</p>
                <p className="text-[10px] text-ink-700/70 leading-relaxed mt-1">{parrafo(datos.suelo.expansivo.detalle)}</p>
                <p className="text-[10px] text-ink-700/70 leading-relaxed mt-1">{parrafo(datos.suelo.expansivo.efecto_hidrologico)}</p>
              </div>
            )}
            <div className="grid grid-cols-4 gap-3 mb-4">
              <StatBlock label={t('pH (0–5 cm)')} value={formatearNumero(datos.suelo.ph, locale)} sub={t(datos.suelo.interp.ph.clase)} />
              <StatBlock label={t('C. orgánico')} value={`${formatearNumero(datos.suelo.carbono_org, locale)} g/kg`} sub={t(datos.suelo.interp.carbono.clase)} />
              <StatBlock label={t('Textura')} value={t(datos.suelo.interp.textura.clase)} sub={t('{arcilla}% arc · {arena}% are', { arcilla: datos.suelo.arcilla, arena: datos.suelo.arena })} />
              <StatBlock label={t('Fertilidad')} value={t(datos.suelo.interp.fertilidad.clase)} sub={t('estimada')} />
            </div>
            <Table
              head={[t('Propiedad'), t('Valor'), t('Detalle')]}
              rows={[
                [t('pH (0–5 cm)'),       formatearNumero(datos.suelo.ph, locale),                      t(datos.suelo.interp.ph.descripcion)],
                [t('C. orgánico (SOC)'), `${formatearNumero(datos.suelo.carbono_org, locale)} g/kg`,           t(datos.suelo.interp.carbono.descripcion)],
                [t('Arcilla'),          `${formatearNumero(datos.suelo.arcilla, locale)}%`,                    t('% vol. 0–5 cm')],
                [t('Limo'),             `${formatearNumero(datos.suelo.limo, locale)}%`,                       t('% vol. 0–5 cm')],
                [t('Arena'),            `${formatearNumero(datos.suelo.arena, locale)}%`,                      t('% vol. 0–5 cm')],
                [t('Dens. aparente'),   `${formatearNumero(datos.suelo.densidad_ap, locale)} kg/dm³`,          '0–5 cm'],
                [t('Nitrógeno total'),  `${formatearNumero(datos.suelo.nitrogeno, locale)} g/kg`,              '0–5 cm'],
              ]}
              colAlign={['left', 'right', 'left']}
            />

            {/* Agua útil y grupo hidrológico (perfil completo) */}
            {datos.suelo.agua_util && datos.suelo.grupo_hidro && (
              <>
                <div className="grid grid-cols-4 gap-3 mt-4 mb-3">
                  <StatBlock label={t('Agua útil 0–100 cm')} value={`${formatearNumero(datos.suelo.agua_util.total_mm_100, locale)} mm`} sub={t(datos.suelo.agua_util.clase)} />
                  <StatBlock label={t('Agua útil 0–200 cm')} value={`${formatearNumero(datos.suelo.agua_util.total_mm_200, locale)} mm`} sub={t('perfil total')} />
                  <StatBlock label={t('Grupo hidrológico')} value={datos.suelo.grupo_hidro.grupo}
                             sub={t('Infiltr. {clase}', { clase: t(datos.suelo.grupo_hidro.infiltracion).toLowerCase() })} />
                  <StatBlock label={t('CN referencia')} value={formatearNumero(datos.suelo.grupo_hidro.cn_pastura, locale)} sub={t('pastura buena')} />
                </div>
                {datos.suelo.perfil && datos.suelo.perfil.length > 0 && (
                  <Table
                    head={[t('Profundidad'), t('Textura'), t('Arc/Are %'), t('Agua útil'), 'Ksat mm/h']}
                    rows={datos.suelo.perfil.map(c => [
                      c.label,
                      t(c.clase_textura),
                      `${formatearNumero(c.arcilla, locale)}/${formatearNumero(c.arena, locale)}`,
                      `${formatearNumero(c.awc_mm, locale)} mm`,
                      formatearNumero(c.ksat, locale),
                    ])}
                    colAlign={['left', 'left', 'right', 'right', 'right']}
                  />
                )}
              </>
            )}

            {/* La roca de abajo. Antes del «por qué», que la usa: cuando el
                suelo no sigue al clima, el material parental suele ser la
                explicación. */}
            {datos.suelo.roca && (
              <div className="mt-3 space-y-2">
                <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide">{t('La roca de abajo')}</p>
                <div className="grid grid-cols-3 gap-2">
                  <StatBlock
                    label={t('Unidad geológica')}
                    value={t(datos.suelo.roca.unidad)}
                    sub={datos.suelo.roca.edad.periodo ?? t('período no declarado')}
                  />
                  <StatBlock
                    label={t('Edad')}
                    value={datos.suelo.roca.edad.desde_ma != null && datos.suelo.roca.edad.hasta_ma != null
                      ? `${Math.round(datos.suelo.roca.edad.desde_ma)}–${Math.round(datos.suelo.roca.edad.hasta_ma)} Ma`
                      : t('s/d')}
                    sub={t('millones de años')}
                  />
                  <StatBlock
                    label={t('Detalle del mapa')}
                    value={datos.suelo.roca.mapa.poligono_km2 != null
                      ? `~${formatearNumero(ladoEquivalenteKm(datos.suelo.roca.mapa.poligono_km2), locale)} km`
                      : t('s/d')}
                    sub={t('lado del polígono medio')}
                  />
                </div>
                {datos.suelo.roca.litologias.length > 0 && (
                  <p className="text-xs text-ink-700/70">
                    {t('Litologías declaradas: {litologias}.', {
                      litologias: datos.suelo.roca.litologias.join(', '),
                    })}
                  </p>
                )}
                {datos.suelo.roca.familia && (
                  <>
                    <p className="text-xs font-semibold text-ink-800">
                      {t(CONSECUENCIA[datos.suelo.roca.familia].titulo)}
                    </p>
                    <p className="text-xs text-ink-700/80 leading-relaxed">
                      {tr(CONSECUENCIA[datos.suelo.roca.familia].hereda)}
                    </p>
                    <p className="text-xs text-clay-700 leading-relaxed">
                      → {tr(CONSECUENCIA[datos.suelo.roca.familia].cuidado)}
                    </p>
                  </>
                )}
                <p className="text-xs text-ink-700/70 leading-relaxed">
                  {t(ROTULO_CONFIANZA[confianzaDelMapa(datos.suelo.roca.mapa.poligono_km2)])}
                  {datos.suelo.roca.mapa.poligono_km2 != null && ' '
                    + t('En este mapa el polígono promedio cubre {km2} km².', {
                      km2: formatearNumero(datos.suelo.roca.mapa.poligono_km2, locale),
                    })}
                </p>
                <p className="text-xs text-ink-700/70 leading-relaxed">
                  {t(ROCA_NO_ES_MATERIAL_PARENTAL)}
                </p>
                <p className="text-[10px] text-ink-700/50 leading-relaxed italic">
                  {t('{nombre} · {cita} — vía {fuente}, {licencia}.', {
                    nombre: t(datos.suelo.roca.mapa.nombre),
                    cita: t(datos.suelo.roca.mapa.cita),
                    fuente: t(FUENTE_MACROSTRAT.label),
                    licencia: t(FUENTE_MACROSTRAT.licencia),
                  })}
                </p>
              </div>
            )}

            {/* Por qué el suelo es así. En el informe no hay «desplegar»: esto
                se imprime y se discute sin nosotros, así que cada cautela va
                entera y a la vista. */}
            {porQue && (
              <div className="mt-3 space-y-2">
                <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide">
                  {t('Por qué este suelo es así')}
                </p>
                <p className="text-xs text-ink-700/80 leading-relaxed">
                  {t('Un suelo es el resultado de cinco factores: clima, organismos, relieve, material parental y tiempo (Jenny, 1941).')}{' '}
                  {t('De los cinco, este informe conoce bien uno —el clima del punto, medido mes por mes—, así que lo que sigue no explica: predice qué suelo haría este clima y lo compara con el medido.')}{' '}
                  {t('Donde no coinciden, manda el material parental, la edad de la superficie o la posición en la ladera, y eso se dice en vez de inventar una causa.')}
                </p>
                <div className="grid grid-cols-3 gap-2">
                  <StatBlock label={t('Balance P/ETP')} value={formatearDecimales(porQue.aridez.valor, 2, locale)} sub={t(ROTULO_HUMEDAD[porQue.humedad])} />
                  <StatBlock label={t('Media anual')} value={`${formatearDecimales(porQue.tmedia_c, 1, locale)} °C`} sub={t(ROTULO_TERMICO[porQue.termico])} />
                  {/* El rótulo de al lado ya dice «Meteorización», así que acá va
                      el adjetivo solo. Sacarle una palabra al rótulo traducido
                      —`replace('Meteorización ', '')`, que es lo que había— es
                      la misma falla que bajarle la mayúscula: en portugués no
                      encuentra qué recortar y queda la frase entera. La tabla
                      corta vive en la lib, declarada, y un test la ata a la
                      larga para que no se puedan desincronizar. */}
                  <StatBlock label={t('Meteorización')} value={t(INTENSIDAD_SOLA[porQue.intensidad])}
                             sub={porQue.koppen ? `Köppen ${porQue.koppen}` : t('del clima del punto')} />
                </div>

                {porQue.lecturas.map((l, i) => (
                  <div key={i} className="border-l-2 border-bone-200 pl-2.5">
                    <p className="text-xs font-semibold text-ink-800">{t(l.titulo)}</p>
                    <p className="text-xs text-ink-700/80 leading-relaxed mt-0.5">{tr(l.porque)}</p>
                    <p className="text-xs text-ink-700/70 leading-relaxed mt-1">
                      {tr('*Este clima haría:* {esperado} *El predio mide:* {medido}', {
                        esperado: t(l.esperado), medido: oracion(l.medido),
                      }, (txt) => <span className="font-medium text-ink-700">{txt}</span>)}
                    </p>
                    {l.acuerdo === 'discrepa' && l.quienManda && (
                      <p className="text-xs text-clay-700 leading-relaxed mt-1">
                        {t('No coinciden, y ahí está lo interesante: {quienManda}', {
                          quienManda: oracion(l.quienManda),
                        })}
                      </p>
                    )}
                    {l.acuerdo === 'sin_prediccion' && (
                      <p className="text-xs text-ink-700/60 mt-1">
                        {t('En este régimen el clima no permite predecir esta propiedad, así que no se predice.')}
                      </p>
                    )}
                  </div>
                ))}

                {porQue.bt && (
                  <p className="text-xs text-ink-700/80 leading-relaxed">
                    {tr('*La arcilla bajó.*', undefined,
                        (txt) => <span className="font-semibold text-ink-800">{txt}</span>)}{' '}
                    {t('La capa {capa} tiene {razon} veces la arcilla de la superficie: agua arrastrando arcilla hacia abajo durante mucho tiempo, que donde se deposita arma una capa más pesada y frena el agua y las raíces.', {
                      capa: porQue.bt.capa,
                      razon: formatearDecimales(porQue.bt.razon, 1, locale),
                    })}{' '}
                    {t('Es una sospecha y no un diagnóstico — el criterio del horizonte argílico (USDA) pide 1,2× dentro de 30 cm verticales, sobre horizontes descriptos a campo, y acá se compara entre profundidades fijas y suavizadas.')}
                  </p>
                )}

                <div className="border-l-2 border-moss-200 pl-2.5">
                  <p className="text-xs font-semibold text-ink-800">
                    {t('La vida del suelo: {regimen}', {
                      regimen: t(porQue.biologia.regimen).toLowerCase(),
                    })}
                  </p>
                  {porQue.biologia.velocidad && (
                    <p className="text-xs text-ink-700/80 mt-0.5">
                      {/* La oración es la del panel y por eso lleva la marca de
                          énfasis adentro; acá no se resalta nada, así que el
                          envoltorio no dibuja. Reusar la clave es lo que evita
                          dos copias de la misma oración. */}
                      {tr('A esta temperatura la materia orgánica se descompone *{min}× a {max}×* respecto de un sitio de 10 °C.', {
                        min: formatearDecimales(porQue.biologia.velocidad.min, 2, locale),
                        max: formatearDecimales(porQue.biologia.velocidad.max, 2, locale),
                      }, (txt) => <>{txt}</>)}{' '}
                      {t('La banda es ancha a propósito: el factor Q10 está entre 1,5 y 2,5 según el sustrato y el sitio, y un solo número sería precisión falsa.')}
                    </p>
                  )}
                  <p className="text-xs text-ink-700/80 leading-relaxed mt-1">{porQue.biologia.detalle.map(d => t(d)).join(' ')}</p>
                  <p className="text-xs text-moss-700 leading-relaxed mt-1">→ {t(porQue.biologia.manejo)}</p>
                </div>

                {porQue.huella && (
                  <div className="border-l-2 border-moss-200 pl-2.5">
                    <p className="text-xs font-semibold text-ink-800">
                      {porQue.huella.parecido === 'bosque' ? t('Este suelo lo construyó el monte')
                        : porQue.huella.parecido === 'pastizal' ? t('Este suelo lo construyó el pasto')
                        : porQue.huella.parecido === 'matorral' ? t('Este suelo lo construyó un matorral de raíz profunda')
                        : t('Este suelo lo construyó algo que no es la vegetación de arriba')}
                    </p>
                    <p className="text-xs text-ink-700/80 leading-relaxed mt-0.5">
                      {t('El {fraccion} % del carbono del primer metro está en los primeros 20 cm, sobre un stock de {stock} t/ha.', {
                        fraccion: porQue.huella.fraccion_0_20_pct,
                        stock: porQue.huella.stock_t_ha_100,
                      })}{' '}
                      {t(porQue.huella.lectura)}
                    </p>
                    <p className="text-xs text-ink-700/60 leading-relaxed mt-1">
                      {t('La referencia son 2.700 perfiles y no este predio: Jobbágy y Jackson (2000) midieron cerca del 50 % en bosques, 42 % en pastizales y 33 % en matorrales.')}{' '}
                      {t('La distribución dice quién puso el carbono, no qué especie había; un suelo arado durante décadas puede haber perdido la firma original.')}
                    </p>
                  </div>
                )}

                <p className="text-[10px] text-ink-700/50 leading-relaxed">
                  {t('Fuentes de esta sección: {citas}', {
                    citas: FUENTES_POR_QUE.map(f => f.cita).join(' · '),
                  })}
                </p>
              </div>
            )}

            {datos.suelo.interp.recomendaciones.length > 0 && (
              <div className="mt-3 space-y-1">
                <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide">{t('Recomendaciones')}</p>
                {datos.suelo.interp.recomendaciones.map((r: string, i: number) => (
                  <p key={i} className="text-xs text-ink-700/80 flex gap-1.5">
                    <span className="text-moss-700 shrink-0">→</span>{t(r)}
                  </p>
                ))}
              </div>
            )}
            {/*
              La fuente la trae el dato, no este renglón: dice si contestó
              SoilGrids o un relevamiento nacional, y con qué paso de grilla.
              Acá estuvo tipeado «~250 m» hasta el 04/11/2026, cuando el camino
              principal ya era el de 1 km. Un informe guardado antes de que
              `fuente` existiera no la trae, y ahí vale el texto de entonces.
            */}
            <p className="text-xs text-ink-700/50 mt-2 italic">
              {t('Fuente: {fuente}.', {
                fuente: datos.suelo.fuente
                  ? decirFuente(datos.suelo.fuente, oracion)
                  : t('SoilGrids (ISRIC) · agua útil, Ksat y grupo hidrológico por pedotransferencia Saxton-Rawls (2006)'),
              })}{' '}
              {t('No reemplaza un análisis de laboratorio.')}
            </p>
          </Section>
        )}

        {/* ── Red de agua por tubería ── */}
        {/* ── Cobertura del suelo ── */}
        {datos.cobertura && (
          <Section numero={sec.cobertura!} titulo={t('Cobertura del suelo (satelital)')}>
            <div className="grid grid-cols-4 gap-3 mb-4">
              <StatBlock label={t('Dominante')} value={t(datos.cobertura.dominante)} sub={`ESA WorldCover ${datos.cobertura.anio}`} />
              <StatBlock label={t('Vegetación')} value={`${formatearNumero(datos.cobertura.veg_pct, locale)}%`} sub={t('cobertura vegetal')} />
              <StatBlock label={t('Arbolado')} value={`${formatearNumero(datos.cobertura.arbolado_pct, locale)}%`} sub={t('bosque/arbolado')} />
              <StatBlock label={t('Suelo desnudo')} value={`${formatearNumero(datos.cobertura.suelo_pct, locale)}%`} sub={t('ralo/expuesto')} />
            </div>
            <Table
              head={[t('Clase de cobertura'), t('% del predio')]}
              rows={datos.cobertura.top.map(cl => [t(cl.nombre), `${formatearNumero(cl.pct, locale)} %`])}
              colAlign={['left', 'right']}
            />
            <p className="text-xs text-ink-700/50 mt-2 italic">
              {t('ESA WorldCover 10 m ({anio}) vía Microsoft Planetary Computer — clasificación satelital, orientativo.', {
                anio: datos.cobertura.anio,
              })}
            </p>
          </Section>
        )}

        {datos.redAgua && (
          <Section numero={sec.redAgua!} titulo={t('Red de agua por tubería')}>
            <div className="grid grid-cols-4 gap-3 mb-4">
              <StatBlock label={t('Presión en extremo')} value={`${formatearNumero(datos.redAgua.presion_final_mca, locale)} m.c.a.`} sub={t('dinámica residual')} />
              <StatBlock label={t('Presión mínima')} value={`${formatearNumero(datos.redAgua.presion_min_mca, locale)} m.c.a.`} sub={t('punto más exigido')} />
              <StatBlock label={t('Velocidad')} value={`${formatearNumero(datos.redAgua.velocidad_ms, locale)} m/s`} sub={t('en la tubería')} />
              <StatBlock label={t('Clase de caño')} value={`PN ${datos.redAgua.pn_recomendado}`} sub={t('recomendada')} />
            </div>
            <Table
              head={[t('Parámetro'), t('Valor')]}
              rows={[
                [t('Traza (camino)'), datos.redAgua.camino],
                [t('Material'), t(datos.redAgua.material)],
                [t('Diámetro nominal'), `DN ${datos.redAgua.diametro}`],
                [t('Caudal de diseño'), traducirAviso(t, avisoGuardado(datos.redAgua.caudal))],
                [t('Largo'), `${formatearNumero(datos.redAgua.longitud_m, locale)} m`],
                ...(datos.redAgua.bomba_kw != null ? [[t('Bombeo requerido'), `${formatearNumero(datos.redAgua.bomba_kw, locale)} kW`]] : []),
              ]}
              colAlign={['left', 'right']}
            />
            <p className="text-xs text-ink-700/50 mt-2 italic">
              {datos.topo?.fuente
                ? t('Pérdida de carga por Hazen-Williams · cotas de {fuente}.', { fuente: datos.topo.fuente })
                : t('Pérdida de carga por Hazen-Williams · cotas del modelo de elevación.')}{' '}
              {t('Diseño preliminar.')}
            </p>
          </Section>
        )}

        {/* ── Simulación de represa ── */}
        {datos.represa && (
          <Section numero={sec.represa!} titulo={t('Represa / reservorio — balance anual')}>
            {/* Antes de los números, por lo mismo que la turba. */}
            {datos.represa.sobre_muro && (
              <div className="mb-4 border-l-4 border-clay-700 bg-clay-100 px-3 py-2">
                <p className="text-[11px] font-semibold text-clay-700 uppercase tracking-wide">{t('El muro no retiene el nivel elegido')}</p>
                <p className="text-xs text-ink-900 leading-relaxed mt-0.5">{parrafo(avisosNivelSobreMuro(datos.represa.sobre_muro))}</p>
              </div>
            )}
            <div className="grid grid-cols-4 gap-3 mb-4">
              <StatBlock label={t('Confiabilidad')} value={`${formatearNumero(datos.represa.confiabilidad_pct, locale)}%`} sub={datos.represa.aguanta ? t('aguanta el año') : t('con déficit')} />
              <StatBlock label={t('Capacidad')} value={volumenM3(datos.represa.capacidad_m3, locale)} sub={volumenEnLitros(datos.represa.capacidad_m3, t)} />
              <StatBlock label={t('Cuenca de aporte')} value={`${formatearNumero(datos.represa.cuenca_ha, locale)} ha`} sub={t('escurrimiento')} />
              <StatBlock label={t('Demanda')} value={`${formatearNumero(datos.represa.demanda_m3_mes, locale)} m³`} sub={t('promedio por mes')} />
            </div>
            <Table
              head={[t('Parámetro'), t('Valor')]}
              rows={[
                [t('Aporte anual estimado'), `${formatearNumero(datos.represa.aporte_anual_m3, locale)} m³`],
                [t('Volumen mínimo (mes crítico)'), `${formatearNumero(datos.represa.volumen_min_m3, locale)} m³`],
                [t('Demanda anual'), `${formatearNumero(datos.represa.demanda_m3_mes * 12, locale)} m³`],
                // El consumo del rodeo sale de la temperatura de cada mes, así que
                // el mes de más calor pide bastante más que el promedio. Mostrar
                // sólo el promedio escondía justo el mes que dimensiona la obra.
                ...(datos.represa.demanda_m3_mes_max !== undefined && datos.represa.mes_demanda_max !== undefined
                  ? [[t('Demanda del mes de más calor ({mes})', {
                        mes: t(MESES[datos.represa.mes_demanda_max] ?? ''),
                      }),
                      `${formatearNumero(datos.represa.demanda_m3_mes_max, locale)} m³`]] as Array<[string, string]>
                  : []),
              ]}
              colAlign={['left', 'right']}
            />
            <p className="text-xs text-ink-700/50 mt-2 italic">
              {t('Balance mensual SCS + evaporación (ETP) + infiltración − demanda, convergido a ciclo estable.')}{' '}
              {t('Clima NASA POWER — orientativo.')}
            </p>
          </Section>
        )}

        {/* ── Riego por sector ── */}
        {datos.riego && (
          <Section numero={sec.riego!} titulo={t('Riego por sector')}>
            <div className="grid grid-cols-4 gap-3 mb-4">
              <StatBlock label={t('Necesidad pico')} value={`${formatearNumero(datos.riego.neto_pico_mm_dia, locale)} mm/d`}
                         sub={t('neto · {mes}', { mes: t(datos.riego.mes_pico) })} />
              <StatBlock label={t('Caudal continuo')} value={`${formatearNumero(datos.riego.caudal_continuo_ls, locale)} L/s`} sub={t('nodo de consumo (red)')} />
              <StatBlock label={t('Volumen anual')} value={`${formatearNumero(datos.riego.volumen_anual_m3, locale)} m³`} sub={t('bruto de riego')} />
              <StatBlock label={t('Turno de riego')} value={t('c/{dias} d', { dias: formatearNumero(datos.riego.intervalo_dias, locale) })}
                         sub={t('lámina {mm} mm', { mm: datos.riego.lamina_neta_mm })} />
            </div>
            <Table
              head={[t('Parámetro'), t('Valor')]}
              rows={[
                [t('Cultivo'), t(datos.riego.cultivo)],
                [t('Sistema de riego'), t(datos.riego.sistema)],
                [t('Superficie del sector'), `${formatearNumero(datos.riego.area_ha, locale)} ha`],
                [t('Mes de mayor demanda'), t(datos.riego.mes_pico)],
                [t('Lámina neta por turno'), `${formatearNumero(datos.riego.lamina_neta_mm, locale)} mm`],
                ...(datos.riego.conduccion ? [
                  [t('Cómo llega el agua al sector'), oracion(datos.riego.conduccion.como)],
                  [t('Lo que llega de cada 100 litros que salen de la fuente'), `${formatearNumero(Math.round(datos.riego.conduccion.eficiencia * 100), locale)} L`],
                  [t('Caudal continuo que hay que sacar de la fuente'), `${formatearNumero(datos.riego.conduccion.caudal_toma_ls, locale)} L/s`],
                  [t('Volumen anual que hay que sacar de la fuente'), `${formatearNumero(datos.riego.conduccion.volumen_toma_m3, locale)} m³`],
                ] as Array<[string, string]> : []),
              ]}
              colAlign={['left', 'right']}
            />
            {(datos.riego.conduccion?.eficiencia ?? 0) < 1 && (
              <p className="text-xs text-ink-700/60 mt-2">
                {datos.riego.conduccion
                  ? <>{t('Lo que se pierde en el canal sale de una tabla de la FAO para canales bien mantenidos, según el suelo y el largo. Mal mantenido, la misma tabla avisa que puede rendir hasta la mitad.')}{' '}{FUENTE_CONDUCCION.cita}</>
                  : t('El caudal y el volumen son los que tienen que llegar al sector: no descuentan lo que se pierde en el camino desde la fuente.')}
              </p>
            )}
            <p className="text-xs text-ink-700/50 mt-2 italic">
              {t('FAO-56 · ETc = ETo·Kc, precipitación efectiva y lámina según agua útil del suelo.')}{' '}
              {t('El caudal continuo dimensiona el consumo en la red de agua — orientativo.')}
            </p>
          </Section>
        )}

        {/* ── 6. Zonificación ── */}
        {datos.zonas && datos.zonas.length > 0 && (
          <Section
            numero={sec.zonas!}
            titulo={t('Zonificación predial')}
          >
            {/* El nombre y las notas de cada zona los escribió el usuario, así
                que viajan tal cual; la categoría es nuestra y se traduce. */}
            <Table
              head={[t('Zona'), t('Categoría'), t('Área (ha)'), t('Área (m²)'), t('Notas')]}
              rows={datos.zonas.map(z => [
                z.nombre,
                t(CATEGORIAS_ZONA[z.categoria].label),
                numeroConDecimales(z.area_ha, 2, locale),
                formatearNumero(Math.round(z.area_m2), locale),
                z.notas || '—',
              ])}
              colAlign={['left', 'left', 'right', 'right', 'left']}
            />
            {(() => {
              const total = datos.zonas.reduce((s, z) => s + z.area_m2, 0);
              const porCategoria: Record<string, number> = {};
              datos.zonas.forEach(z => {
                porCategoria[z.categoria] = (porCategoria[z.categoria] ?? 0) + z.area_m2;
              });
              return (
                <div className="mt-3">
                  <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide mb-2">{t('Resumen por categoría')}</p>
                  <Table
                    head={[t('Categoría'), t('Área (ha)'), t('% del total')]}
                    rows={Object.entries(porCategoria).map(([cat, area]) => [
                      t(CATEGORIAS_ZONA[cat as keyof typeof CATEGORIAS_ZONA]?.label ?? cat),
                      numeroConDecimales(area / 10000, 2, locale),
                      total > 0 ? `${formatearDecimales((area / total) * 100, 1, locale)}%` : '—',
                    ])}
                    colAlign={['left', 'right', 'right']}
                  />
                </div>
              );
            })()}
          </Section>
        )}

        {/* ── Carbono ── */}
        {datos.carbono && (
          <Section numero={sec.carbono!} titulo={t('Carbono')}>
            <div className="grid grid-cols-3 gap-4 mb-3">
              {datos.carbono.stock_suelo_tCO2e != null && (
                <StatBlock label={t('Stock en suelo')} value={`${formatearNumero(Math.round(datos.carbono.stock_suelo_tCO2e), locale)} t`} sub={t('CO₂e (0–30 cm)')} />
              )}
              <StatBlock label={t('Captura potencial')} value={t('{toneladas} t/año', { toneladas: formatearDecimales(datos.carbono.captura_anual_tCO2e, 1, locale) })} sub="CO₂e" />
              <StatBlock label={t('En 10 años')} value={`${formatearNumero(Math.round(datos.carbono.captura_10anios_tCO2e), locale)} t`} sub="CO₂e" />
            </div>
            {datos.carbono.practicas.length > 0 && (
              <p className="text-sm text-ink-700/80">
                {tr('*Prácticas consideradas:* {practicas}.', {
                  practicas: datos.carbono.practicas.map(p => t(p)).join(', '),
                }, (txt) => <span className="font-semibold">{txt}</span>)}
              </p>
            )}
            {(datos.carbono.pulso_unico_tCO2e ?? 0) > 0 && (
              <p className="text-sm text-ink-700/80 mt-1">
                {t('Más {pulso} t CO₂e por cada aplicación de enmienda, que no se repite sola: ya está contada una vez en el total de diez años.', {
                  pulso: formatearNumero(Math.round(datos.carbono.pulso_unico_tCO2e ?? 0), locale),
                })}
              </p>
            )}
            {datos.carbono.cota_superior && (
              <p className="text-sm text-ink-700/80 mt-1">{t('Con tres o más prácticas de manejo a la vez, este total es un techo y no una expectativa: la literatura muestra sinergia entre pares de prácticas, pero nadie publicó el apilado de todas.')}</p>
            )}
            {(datos.carbono.sin_captura?.length ?? 0) > 0 && (
              <p className="text-sm text-ink-700/80 mt-1">
                {t('No suma carbono al perfil: {practicas}. Con muestreo profundo la siembra directa redistribuye el carbono —gana arriba y pierde abajo— en vez de agregarlo; vale por la erosión, la infiltración y la estructura, no por el carbono.', {
                  practicas: (datos.carbono.sin_captura ?? []).map(n => t(n)).join(', '),
                })}
              </p>
            )}
            <p className="text-xs text-ink-700/50 mt-2">{t('Estimación orientativa. Cada tasa viaja con su fuente y su rango publicado al pie del informe, y ninguna de esas fuentes es argentina. Para créditos de carbono se requiere muestreo y una metodología certificada.')}</p>
          </Section>
        )}

        {/* ── Presupuesto y retorno ── */}
        {datos.economia && (
          <Section numero={sec.economia!} titulo={t('Presupuesto y retorno')}>
            {/* El concepto que escribió una persona sale como lo escribió. El que puso
                la app, en el idioma de quien lee: ver `conceptoDelRubro`. */}
            <Table
              head={[t('Concepto'), t('Cantidad'), t('Precio'), t('Subtotal')]}
              rows={datos.economia.rubros.map(r => [
                conceptoDelRubro(t, r) || '—',
                `${formatearNumero(r.cantidad, locale)} ${t(r.unidad)}`,
                r.precioUnit === 0 ? t('sin precio') : formatearPrecio(r.precioUnit, datos.economia!.moneda, locale),
                r.precioUnit === 0 ? '—' : formatearMoneda(r.subtotal, datos.economia!.moneda, locale),
              ])}
              colAlign={['left', 'right', 'right', 'right']}
            />
            <div className="grid grid-cols-3 gap-4 mt-4">
              {/* Con un renglón sin precio esto no es la inversión: es la parte
                  que se conoce, y el retorno que sale de ahí es un mínimo. */}
              <StatBlock
                label={preciosQueFaltan > 0 ? t('Inversión parcial') : t('Inversión total')}
                value={datos.economia.total === 0 ? '—' : formatearMoneda(datos.economia.total, datos.economia.moneda, locale)}
                sub={preciosQueFaltan === 0 ? t('obras')
                  : preciosQueFaltan === 1 ? t('falta el precio de 1 renglón')
                  : t('faltan los precios de {n} renglones', { n: preciosQueFaltan })}
              />
              {datos.economia.margenAnual > 0 && (
                <StatBlock label={t('Margen anual')} value={formatearMoneda(datos.economia.margenAnual, datos.economia.moneda, locale)} sub={t('ingreso − costo')} />
              )}
              {datos.economia.payback_anios != null && (
                <StatBlock
                  label={t('Recuperación')}
                  value={preciosQueFaltan > 0
                    ? t('al menos {anios} años', { anios: formatearDecimales(datos.economia.payback_anios, 1, locale) })
                    : t('{anios} años', { anios: formatearDecimales(datos.economia.payback_anios, 1, locale) })}
                  sub={t('repago de la inversión')}
                />
              )}
            </div>
            <div className="text-xs text-ink-700/50 mt-2 space-y-1">
              {notasDePrecio(datos.economia.rubros).map(n => <p key={n}>{t(n)}</p>)}
              {datos.economia.arsPorUsd != null && (
                <p>{t('Los importes cargados en otra moneda se pasaron con un dólar de {pesos} pesos argentinos.', { pesos: formatearHasta(datos.economia.arsPorUsd, 2, locale) })}</p>
              )}
              <p>{t('Precios orientativos; validar con proveedores de la zona.')}</p>
            </div>
          </Section>
        )}

        {/* ── Las tres entregas de papel ──
            Van DESPUES de todo el analisis y ANTES de los anexos, porque no son
            anexos: son lo que el productor se lleva al campo. La planilla se
            llena con un nivel, la lista se lleva a la ferreteria con el estado
            de cada renglon marcado a lapiz, y el plan por etapas contesta la
            pregunta del lunes. Cada una arranca en pagina nueva al imprimir.
            La cuenta esta en lib/planilla.ts, lib/materiales.ts y lib/etapas.ts,
            y el aviso de suelo de las tres en lib/sueloEnElPapel.ts. */}
        {datos.mojones.length >= 3 && (
          <PlanillaDeReplanteo
            mojones={datos.mojones}
            topo={datos.topo ?? null}
            suelo={datos.suelo ?? null}
            fecha={datos.fecha}
            numero="P"
          />
        )}
        <ListaDeMaterialesSeccion
          metricas={datos.metricas ?? null}
          mojones={datos.mojones}
          red={datos.redAgua ?? null}
          suelo={datos.suelo ?? null}
          capacidadRepresa_m3={datos.represa?.capacidad_m3 ?? null}
          camellon={datos.camellon ?? null}
          numero="M"
        />
        <PlanDeEtapas
          token={token}
          sinAprobacion={datos.sinAprobacion}
          clima={datos.clima ?? null}
          suelo={datos.suelo ?? null}
          hay={{
            represa:          !!datos.represa,
            redAgua:          !!datos.redAgua,
            riego:            !!datos.riego,
            cierrePerimetral: datos.mojones.length >= 3,
            estructuras:      !!(datos.zonas && datos.zonas.length),
            pasturas:         !!datos.cobertura,
          }}
          numero="E"
        />

        {/* ── Anexo: fuentes y metodología ── */}
        <Section numero="A" titulo={t('Anexo — fuentes y metodología')}>
          {/* Cada renglón es «rótulo: fuente», y los dos pedazos no se pegan en
              el JSX: la plantilla «{categoria}: {nota}» de la 2d-26 es la que
              los une, con el rótulo en negrita por la marca de énfasis. */}
          <ul className="text-xs text-ink-700/70 space-y-1 leading-relaxed list-disc pl-4">
            <li>{fuente(t('Imagen satelital'), 'Esri World Imagery.')}</li>
            <li>
              {fuente(t('Topografía'), datos.topo
                ? `${t(datos.topo.fuente)} (${oracion(rotuloResolucion(datos.topo.resolucion))}).`
                : t('modelo de elevación Copernicus GLO-30 (~30 m) — © DLR/Airbus (COPERNICUS · UE · ESA).'))}{' '}
              {t('La app elige el mejor modelo disponible del lugar: servicios nacionales donde existen, GEM-15 o Copernicus GLO-30 en el resto y SRTM de respaldo.')}
            </li>
            {datos.clima && <li>{fuente(t('Clima'), `${datos.clima.fuente ? decirFuente(datos.clima.fuente, oracion) : 'NASA POWER / Open-Meteo'}.`)}</li>}
            {datos.extremos && <li>{fuente(t('Extremos'), `${decirFuente(datos.extremos.fuente, oracion)} (${datos.extremos.periodo}).`)}</li>}
            {datos.suelo && <li>{fuente(t('Suelo'), t('SoilGrids (ISRIC); agua útil por pedotransferencia Saxton-Rawls (2006).'))}</li>}
            {datos.suelo?.roca && <li>{fuente(t('Geología'), `${t(FUENTE_MACROSTRAT.atribucion)}. ${t(datos.suelo.roca.mapa.cita)}`)}</li>}
            {datos.cobertura && <li>{fuente(t('Cobertura'), `ESA WorldCover 10 m (${datos.cobertura.anio}).`)}</li>}
            {datos.entorno && <li>{fuente(t('Biodiversidad'), t('GBIF; entorno OpenStreetMap.'))}</li>}
            {datos.carbono && (
              <li>
                {fuente(
                  t('Carbono'),
                  // Las fuentes son citas y viajan como dato: se nombran como
                  // se llaman, igual que una norma.
                  (datos.carbono.fuentes?.length ?? 0) > 0
                    ? `${t('cada práctica con su fuente:')} ${(datos.carbono.fuentes ?? []).join('; ')}.`
                    : t('cada práctica con su fuente:'),
                )}
              </li>
            )}
          </ul>
          <p className="text-xs text-ink-700/50 mt-3 leading-relaxed">
            {t('Los valores son orientativos y no reemplazan un relevamiento topográfico, edafológico o climático profesional.')}{' '}
            {t('Verificar en campo antes de ejecutar obras.')}
          </p>
        </Section>

        {/* ── Anexo B: el modelo declarado ──
            Va DESPUES del anexo A y no adentro, porque contesta otra pregunta:
            el A dice de donde salio cada dato y el B dice cuanto puede valer
            cada numero. Se monta siempre que haya predio dibujado; si el modelo
            de elevacion del lugar no publica una exactitud vertical, el anexo lo
            dice en vez de declarar una incertidumbre inventada. */}
        {datos.mojones.length >= 3 && (
          <ModeloDeclaradoAnexo mojones={datos.mojones} topo={datos.topo ?? null} arboladoPct={datos.cobertura?.arbolado_pct ?? null} nivel={datos.topo ? null : datos.nivelRelieve ?? null} numero="B" />
        )}

        {/* Pie de página */}
        <footer className="border-t-2 border-bone-200 pt-6 text-xs text-ink-700/50 leading-relaxed">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-semibold text-ink-700 mb-1">Arte y Tierra · arteytierra.org</p>
              <p>
                {t('Informe generado con la herramienta acequia.')}{' '}
                {t('Los datos son orientativos y no reemplazan un relevamiento topográfico o climático profesional.')}
              </p>
            </div>
            <p className="shrink-0">{fechaLarga}</p>
          </div>
        </footer>
      </div>
    </>
  );
}

// ─── Componentes internos ────────────────────────────────────────────────────

/** Página de portada: marca, nombre del predio, ubicación, plano y datos clave. */
function Portada({ datos, metricas, fechaLarga }: { datos: InformeData; metricas: MetricasPoligono | null; fechaLarga: string }) {
  const locale = useLocale();
  const t = useTextos();
  const c = datos.mojones.length >= 3 ? centroide(datos.mojones) : null;
  const ubic = datos.entorno?.ubicacion ?? (c ? `${c.lat.toFixed(5)}, ${c.lng.toFixed(5)}` : null);
  return (
    <div style={{ pageBreakAfter: 'always' }} className="min-h-[86vh] flex flex-col">
      <div className="flex items-start justify-between">
        <p className="eyebrow">Arte y Tierra</p>
        <p className="text-xs text-ink-700/50">{fechaLarga}</p>
      </div>

      <div className="mt-10">
        <img src="/marca/logo-negro.png" alt="acequia" width={1200} height={395} style={{ width: 'auto' }} className="h-9" />
        <h1 className="font-display text-4xl text-ink-950 leading-tight mt-2">{datos.nombre}</h1>
        {ubic && <p className="text-base text-ink-700 mt-2">{ubic}</p>}
      </div>

      {datos.mapaDataUrl && (
        <img
          src={datos.mapaDataUrl}
          alt={t('Plano del predio')}
          className="mt-8 w-full rounded-xl border border-bone-200 shadow object-cover"
          style={{ maxHeight: '46vh' }}
        />
      )}

      <div className="mt-8 grid grid-cols-3 gap-4">
        {metricas && <StatBlock label={t('Superficie')} value={`${formatearDecimales(metricas.area_ha, 2, locale)} ha`} sub={`${formatearNumero(Math.round(metricas.area_m2), locale)} m²`} />}
        {metricas && <StatBlock label={t('Perímetro')} value={formatearDistancia(metricas.perimetro_m, locale)}
                                sub={datos.mojones.length === 1 ? t('1 mojón') : t('{mojones} mojones', { mojones: datos.mojones.length })} />}
        {datos.clima?.koppen && <StatBlock label={t('Clima')} value={datos.clima.koppen.codigo} sub={t(datos.clima.koppen.descripcion)} />}
      </div>

      <div className="flex-1" />

      <div className="mt-10 pt-6 border-t border-bone-200 flex items-end justify-between gap-6">
        <div className="flex items-center gap-3">
          {datos.profesional?.logoDataUrl && (
            <img src={datos.profesional.logoDataUrl} alt="" className="h-12 w-12 object-contain shrink-0" />
          )}
          <div>
            <p className="text-[10px] uppercase tracking-wide text-ink-700/40">{t('Elaborado por')}</p>
            {datos.profesional ? (
              <>
                <p className="text-sm font-semibold text-ink-950 mt-0.5">{datos.profesional.nombre}</p>
                {datos.profesional.matricula && <p className="text-xs text-ink-700/70">{datos.profesional.matricula}</p>}
                {(datos.profesional.contacto || datos.profesional.web) && (
                  <p className="text-xs text-ink-700/60">{[datos.profesional.contacto, datos.profesional.web].filter(Boolean).join(' · ')}</p>
                )}
              </>
            ) : (
              <>
                <p className="text-sm font-semibold text-ink-950 mt-0.5">Arte y Tierra</p>
                <p className="text-xs text-ink-700/60">arteytierra.org</p>
              </>
            )}
          </div>
        </div>
        <p className="text-[10px] text-ink-700/40 text-right max-w-[45%]">
          {datos.profesional && <>{t('Con tecnología de acequia · un desarrollo de Arte y Tierra.')}{' '}</>}
          {t('Análisis orientativo a partir de imágenes satelitales y modelos públicos.')}{' '}
          {t('Verificar en campo antes de ejecutar obras.')}
        </p>
      </div>
    </div>
  );
}

/** Segunda página: indicadores clave del predio + aspectos a considerar. */
function ResumenEjecutivo({ datos, metricas }: { datos: InformeData; metricas: MetricasPoligono | null }) {
  const locale = useLocale();
  const t = useTextos();
  const ind: Array<{ label: string; value: string; sub: string; tono?: Tono }> = [];
  if (metricas) ind.push({ label: t('Superficie'), value: `${formatearDecimales(metricas.area_ha, 2, locale)} ha`, sub: t('del predio') });
  if (datos.clima) {
    ind.push({ label: t('Precipitación'), value: `${Math.round(datos.clima.precip_anual_mm)} mm`, sub: t('media anual') });
    if (datos.clima.aridez) {
      // El tono lo decide la clase **sin traducir**, que es la clave: la
      // palabra que se compara es siempre la castellana, pase lo que pase con
      // el idioma de la pantalla.
      const seco = /árid|arid|semi/.test(datos.clima.aridez.clase.toLowerCase());
      ind.push({ label: t('Aridez'), value: t(datos.clima.aridez.clase), sub: t('índice {valor}', { valor: formatearDecimales(datos.clima.aridez.valor, 2, locale) }), tono: seco ? 'warn' : 'ok' });
    }
  }
  if (datos.topo) {
    const p = datos.topo.pendiente_pct;
    // «General»: desnivel entre las dos puntas sobre su distancia. Ver el
    // comentario de `pendiente_pct` en `lib/topografia.ts`.
    // La orientación es una sigla de la rosa (N, NNE, SO…): se guarda en
    // castellano, porque `azimutDeRumbo` la vuelve a leer, y se traduce acá.
    ind.push({ label: t('Pendiente general'), value: `${formatearDecimales(p, 1, locale)} %`, sub: datos.topo.orientacion ? t(datos.topo.orientacion) : t('orientación s/d'), tono: p > 15 ? 'alert' : p > 8 ? 'warn' : 'ok' });
  }
  if (datos.suelo) {
    const aw = datos.suelo.agua_util.total_mm_100;
    ind.push({ label: t('Agua útil'), value: `${Math.round(aw)} mm`, sub: t(datos.suelo.agua_util.clase), tono: aw < 100 ? 'warn' : 'ok' });
    const g = datos.suelo.grupo_hidro.grupo;
    ind.push({ label: t('Suelo'), value: t(datos.suelo.interp.textura.clase), sub: t('grupo hidro. {grupo}', { grupo: g }), tono: g === 'D' ? 'alert' : g === 'C' ? 'warn' : 'ok' });
  }
  if (datos.cobertura) ind.push({ label: t('Cobertura'), value: t(datos.cobertura.dominante), sub: t('veg. {pct} %', { pct: Math.round(datos.cobertura.veg_pct) }) });

  // Aspectos a considerar. Las frases salen de `lib/aspectosInforme.ts` y no
  // de acá porque recomiendan una obra, y sobre un suelo expansivo dos de
  // ellas decían lo contrario de lo que publica la bibliografía: eso necesita
  // una fuente citada y un test, que en un componente no vivían.
  // Cada renglón es un párrafo de oraciones enteras: el motor declara las
  // plantillas y la pantalla las cierra. Ver `lib/aviso.ts`.
  const notas = aspectosAConsiderar(datos).map(p => traducirParrafo(t, p));

  if (!ind.length) return null;

  return (
    <div className="page-break-before space-y-5">
      <div>
        <p className="eyebrow">{t('Síntesis')}</p>
        <h2 className="font-display text-2xl text-ink-950 mt-1">{t('Resumen ejecutivo')}</h2>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {ind.map((it, i) => <StatBlock key={i} label={it.label} value={it.value} sub={it.sub} tono={it.tono} />)}
      </div>

      {notas.length > 0 && (
        <div className="rounded-lg border border-moss-200 bg-moss-50 p-4">
          <p className="text-xs font-semibold text-moss-900 uppercase tracking-wide mb-2">{t('Aspectos a considerar')}</p>
          <ul className="space-y-1.5">
            {notas.map((n, i) => (
              <li key={i} className="text-sm text-ink-800 flex gap-2">
                <span className="text-moss-700 mt-0.5">•</span><span>{n}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function Section({ numero, titulo, children }: { numero: number | string; titulo: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <div className="flex items-baseline gap-2 border-b border-bone-200 pb-2">
        <span className="text-xs font-bold text-moss-700 bg-moss-100 rounded px-1.5 py-0.5">{numero}</span>
        <h2 className="font-semibold text-base text-ink-950 uppercase tracking-wide">{titulo}</h2>
      </div>
      {children}
    </section>
  );
}

type Tono = 'ok' | 'warn' | 'alert';
const TONO_STAT: Record<Tono, string> = {
  ok:    'bg-moss-50 border-moss-200',
  warn:  'bg-sun-500/10 border-sun-500/30',
  alert: 'bg-clay-700/10 border-clay-700/30',
};

function StatBlock({ label, value, sub, tono }: { label: string; value: string; sub: string; tono?: Tono }) {
  return (
    <div className={`rounded-lg p-3 border ${tono ? TONO_STAT[tono] : 'bg-bone-50 border-bone-200'}`}>
      <p className="text-xs text-ink-700/60 mb-0.5">{label}</p>
      <p className="font-mono font-bold text-sm text-ink-950">{value}</p>
      <p className="text-xs text-ink-700/40 mt-0.5">{sub}</p>
    </div>
  );
}

function Table({
  head, rows, colAlign,
}: {
  head: string[];
  rows: string[][];
  colAlign?: ('left' | 'right' | 'center')[];
}) {
  const align = (i: number) => colAlign?.[i] ?? 'left';
  const thCls = (i: number) => `py-1.5 px-3 text-xs font-semibold text-ink-700/60 ${align(i) === 'right' ? 'text-right' : align(i) === 'center' ? 'text-center' : 'text-left'}`;
  const tdCls = (i: number) => `py-1.5 px-3 text-xs font-mono text-ink-800 ${align(i) === 'right' ? 'text-right' : align(i) === 'center' ? 'text-center' : 'text-left'}`;

  return (
    <div className="rounded-lg border border-bone-200 overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="bg-bone-100">
            {head.map((h, i) => <th key={i} className={thCls(i)}>{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri} className={`border-t border-bone-100 ${ri % 2 === 1 ? 'bg-bone-50/60' : 'bg-white'}`}>
              {row.map((cell, ci) => <td key={ci} className={tdCls(ci)}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Marca de agua (plan Semilla) ──────────────────────────────────────────────
// Diagonal repetida, tenue y no removible desde la UI. Fija: se repite en cada
// página al imprimir a PDF. print-color-adjust para que salga en el PDF.
function MarcaAgua() {
  const filas = Array.from({ length: 9 });
  // El host sale de `lib/sitio.ts` y no de la env var a secas: el valor por
  // defecto que había acá era `terreno.arteytierra.org`, el dominio anterior a
  // la mudanza, así que cualquier entorno sin la variable estampaba la marca de
  // agua con una dirección vieja.
  const texto = `acequia · ${ACEQUIA_APP_HOST}`;
  return (
    <div
      aria-hidden
      className="informe-marca pointer-events-none fixed inset-0 z-[5] overflow-hidden select-none"
      style={{ printColorAdjust: 'exact', WebkitPrintColorAdjust: 'exact' }}
    >
      <div className="absolute inset-[-25%] flex flex-col justify-around -rotate-[28deg]">
        {filas.map((_, i) => (
          <p key={i} className="whitespace-nowrap text-center text-[30px] font-bold tracking-[0.25em]"
            style={{ color: 'rgba(58,90,64,0.06)' }}>
            {`${texto}\u00A0\u00A0\u00A0\u00A0${texto}\u00A0\u00A0\u00A0\u00A0${texto}`}
          </p>
        ))}
      </div>
    </div>
  );
}

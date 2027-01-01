'use client';

/**
 * Las tres entregas de papel del informe: la planilla, la lista de materiales y
 * el plan por etapas.
 *
 * No son anexos y por eso no van al final con letra: son **lo que el productor
 * se lleva**. El informe explica el predio; estas tres hojas son con las que se
 * trabaja. La planilla va al lado del plano y se llena con un nivel, la lista se
 * lleva a la ferretería con el estado de cada renglón marcado a lápiz, y el plan
 * por etapas es la respuesta a la pregunta del lunes.
 *
 * Están pensadas para imprimirse: nada se despliega, todo se ve, y los cuadros
 * tienen líneas porque se escribe encima. El informe se baja en PDF y se lleva
 * al campo, y una tabla que hay que desplegar en el papel es una tabla que no
 * existe.
 *
 * La cuenta de cada una vive en `lib/planilla.ts`, `lib/materiales.ts` y
 * `lib/etapas.ts`, cada una con sus fuentes en el encabezado.
 *
 * ## Por qué las tres hablaban castellano hasta la 2d-38
 *
 * Porque eran la última pantalla del informe que no se compartía con nadie:
 * mientras el informe entero estuvo en castellano, estas hojas también. La
 * 2d-34 lo dio vuelta —el informe resuelve el idioma del **lector**— y desde
 * entonces estas tres eran la única hoja que salía en castellano adentro de un
 * informe en portugués, que es peor que no estar traducida: no se nota.
 *
 * Los tres motores pasaron al contrato del aviso en la misma rebanada, así que
 * acá no se arma ninguna oración: se cierran las que ellos declaran. Lo único
 * que se escribe en este archivo es la cáscara —los títulos, los rótulos de
 * cada campo y los párrafos que explican qué es cada hoja— y cada oración va
 * entera por `t()` o por `tr()`, nunca partida en el JSX.
 */
import { useEffect, useState } from 'react';
import { formatearDecimales } from '@arteytierra/i18n/numeros';
import { ClipboardList, PackageCheck, CalendarRange, AlertTriangle } from 'lucide-react';

import { fechaDelDia, planillaDeCierre, type Planilla } from '../lib/planilla';
// El nombre va aliasado porque en este archivo `Aviso` ya es el recuadro de
// advertencia.
import {
  traducirAviso as traducirTitulo, traducirParrafo,
} from '../lib/textos';
import { useLocale, useTextos, useTextosRicos } from '@/lib/contextoIdioma';
import { PlanillaBloque } from './PlanillaBloque';
import {
  armarLista, separacionDePostes, BASE_TEXTO, ESTADO_TEXTO, ESTADO_QUE_SIGNIFICA,
  type ListaDeMateriales, type EspecieCierre, type TipoDeCierre,
} from '../lib/materiales';
import {
  ordenarEtapas, obrasDelProyecto, CLASE_TEXTO, FACTOR_PERMANENCIA, UNION_DE_OBRAS,
  type PlanPorEtapas, type QueHayEnElProyecto,
} from '../lib/etapas';
import { AprobarEtapa } from './AprobarEtapa';
import { estadoDeEtapa, contarAprobadas, type AprobacionEtapa } from '../lib/aprobacion';
import { listarAprobaciones, aprobarObra } from '../lib/aprobacionCliente';
import { balanceCiclico, MESES_CORTOS } from '../lib/balanceHidrico';
import type { DatosTopografia } from '../lib/topografia';
import type { DatosClima } from '../lib/clima';
import type { DatosSuelo } from '../lib/suelos';
import type { AvisoCalculo } from '../lib/hidrologiaPredio';
import {
  avisoPlanillaExpansivo, avisoMaterialesExpansivo, avisoEtapasExpansivo,
} from '../lib/sueloEnElPapel';
import type { MetricasPoligono } from '../lib/geometria';
import type { RedAguaResumen } from '../lib/hidraulica';
import type { CamellonResumen } from '../lib/camellon';
import type { Mojon } from '../lib/types';
import type { Locale } from '@arteytierra/i18n/config';

/**
 * El cierre que el informe supone cuando nadie eligió uno.
 *
 * Púa para bovinos sin varillas es el caso más común y el que la tabla de la
 * especificación cubre primero. **Es un supuesto y va impreso**, porque cambia
 * la cantidad de postes casi al doble: un cierre de caprinos pide un 75 % más y
 * un eléctrico liso cuatro veces menos.
 */
const CIERRE_SUPUESTO: { especie: EspecieCierre; tipo: TipoDeCierre } = { especie: 'bovino', tipo: 'pua' };

/**
 * Cuántas estaciones se imprimen.
 *
 * `armarPlanilla` devuelve todas, que es lo correcto: un poste cada 6,10 m en un
 * perímetro de dos kilómetros son más de trescientas. Pero una planilla de
 * treinta páginas no se lleva a un alambrado, así que el informe imprime un
 * tramo y dice cuántas quedan. Replantear por tramos es lo que se hace igual: se
 * repone el mojón de referencia y se sigue.
 */
const MAX_RENGLONES = 150;

const fmt = (n: number, d = 0, locale: Locale) =>
  formatearDecimales(n, d, locale);

function Encabezado({ numero, titulo, icono }: { numero: string; titulo: string; icono: React.ReactNode }) {
  return (
    <div className="flex items-baseline gap-2 border-b border-bone-200 pb-2">
      <span className="text-xs font-bold text-moss-700 bg-moss-100 rounded px-1.5 py-0.5">{numero}</span>
      <h2 className="font-semibold text-base text-ink-950 uppercase tracking-wide flex items-center gap-1.5">
        <span className="text-moss-700">{icono}</span>{titulo}
      </h2>
    </div>
  );
}

function Aviso({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] text-clay-800 bg-clay-500/5 border border-clay-500/20 rounded-lg px-2.5 py-2 leading-relaxed flex gap-1.5">
      <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
      <span>{children}</span>
    </p>
  );
}

/**
 * El aviso de suelo de una hoja de papel.
 *
 * Usa el mismo recuadro de advertencia que el resto de la sección y no un
 * color por nivel: impreso en blanco y negro, un naranja y un rojo son el
 * mismo gris. O es una advertencia o no está. Las frases salen de
 * `lib/sueloEnElPapel.ts`, con su fuente y sus tests.
 */
function AvisoSuelo({ aviso }: { aviso: AvisoCalculo | null }) {
  const t = useTextos();
  if (!aviso) return null;
  return (
    <Aviso>
      <strong>{traducirTitulo(t, aviso.titulo)}.</strong> {traducirParrafo(t, aviso.detalle)}
    </Aviso>
  );
}

// ─── 1 · La planilla de replanteo ─────────────────────────────────────────────

export function PlanillaDeReplanteo({
  mojones, topo, suelo, fecha, numero = 'P',
}: {
  mojones: readonly Mojon[];
  topo?:   DatosTopografia | null;
  suelo?:  DatosSuelo | null;
  /** La del informe: la hoja se imprime con él y no puede llevar otro día. */
  fecha?:  string;
  numero?: string;
}) {
  const locale = useLocale();
  const t  = useTextos();
  const tr = useTextosRicos();
  if (mojones.length < 3) return null;

  const sep = separacionDePostes(CIERRE_SUPUESTO.especie, CIERRE_SUPUESTO.tipo);
  if (!sep) return null;

  // Las cotas de cada mojón las trae la topografía, en el mismo orden.
  const conCota = mojones.map((m, i) => ({
    lat: m.lat, lng: m.lng,
    cota_m: topo?.puntos?.[i]?.elevation ?? null,
  }));

  const planilla: Planilla | null = planillaDeCierre({
    mojones: conCota,
    separacionPostes_m: sep.maximo_m,
    ...(fecha ? { fecha: fechaDelDia(new Date(fecha)) } : {}),
    ...(topo?.fuenteRelieve != null ? { fuenteRelieve: topo.fuenteRelieve } : {}),
    ...(topo?.pasoFuenteM != null ? { pasoFuenteRelieveM: topo.pasoFuenteM } : {}),
    ...(topo?.pendiente_pct != null ? { pendienteTerreno_pct: topo.pendiente_pct } : {}),
  });
  if (!planilla) return null;

  const p = planilla.precision;

  return (
    <section className="space-y-3 page-break-before">
      <Encabezado numero={numero} titulo={t('Planilla de replanteo')} icono={<ClipboardList className="w-4 h-4" />} />

      <p className="text-xs text-ink-700 leading-relaxed">
        {tr('Esta hoja va al lado del plano, no dentro del informe. Replantear es el acto de pasar el plano al suelo: lo que la planilla hace es decir dónde va cada estaca, qué mojón de referencia la gobierna y cuánto hay que subir o bajar desde ese mojón. El replanteo que trae el informe es el del *cierre perimetral*, que es el único que se puede armar con los mojones del predio y además es el primero que se hace en el campo. Los del muro de la represa, de cada swale y de la directriz keyline salen de las pestañas que tienen esa geometría, con la misma tabla.')}
      </p>

      {/* Va antes de la tabla porque cambia cómo se replantea, no cómo se lee:
          en un suelo que se mueve, la cota del mojón depende del día. */}
      <AvisoSuelo aviso={avisoPlanillaExpansivo({ expansivo: suelo?.expansivo ?? null })} />

      {/* El mismo renderizador que usan los paneles: una planilla se lee igual
          siempre, así que la tabla, el orden de las columnas y el lugar de las
          dos celdas vacías son parte del contrato y no del estilo. Ver
          `PlanillaBloque`. */}
      <PlanillaBloque planilla={planilla} max={MAX_RENGLONES} descargable={false}>
        <div className="bg-bone-50 border border-bone-200 rounded-xl p-3 space-y-1.5">
          <p className="text-[10px] uppercase tracking-wide text-ink-700/50 font-semibold">{t('Lo que se asumió')}</p>
          <ul className="text-[11px] text-ink-800 space-y-1 leading-relaxed">
            {/* El motivo de la separación lo escribe el motor y llega traducido:
                se pasa por parámetro y no se pega en el JSX, que es la regla de
                los dos pedazos traducidos. */}
            <li>
              {tr('*Cierre de púa para bovinos sin varillas*, que da postes cada {sep} m. Es un supuesto: {motivo} Un cierre de caprinos o uno eléctrico cambian la cantidad de postes y por lo tanto las progresivas de esta planilla.',
                  { sep: fmt(sep.maximo_m, 2, locale), motivo: traducirTitulo(t, sep.porque) })}
            </li>
            <li>
              {tr('Las estacas van cada *{intervalo} m* y los mojones de referencia cada *150 m o menos*: los dos son máximos publicados.',
                  { intervalo: fmt(planilla.intervalo_m, 2, locale) })}
            </li>
            <li>
              {tr('Relieve: *{exactitud}*.', {
                exactitud: p.disponible_m != null
                  ? t('± {u} m punto a punto', { u: fmt(p.disponible_m, 2, locale) })
                  : t('sin exactitud publicada'),
              })}
            </li>
          </ul>
        </div>
      </PlanillaBloque>

      {planilla.renglones.length > MAX_RENGLONES && (
        <p className="text-[10px] text-ink-700/70 leading-relaxed">
          {t('Un cierre de {largo} m lleva {estaciones} estaciones, que son más páginas de las que se llevan a un alambrado. El informe imprime las primeras {tope} y el resto se replantea por tramos, reponiendo el mojón de referencia: la planilla de un tramo se lee igual que la del primero.',
             { largo: fmt(planilla.largo_m, undefined, locale), estaciones: planilla.renglones.length, tope: MAX_RENGLONES })}
        </p>
      )}
    </section>
  );
}

// ─── 2 · La lista de materiales ───────────────────────────────────────────────

export function ListaDeMaterialesSeccion({
  metricas, mojones, red, suelo, capacidadRepresa_m3, camellon, numero = 'M',
}: {
  metricas?: MetricasPoligono | null;
  mojones:   readonly Mojon[];
  red?:      RedAguaResumen | null;
  suelo?:    DatosSuelo | null;
  capacidadRepresa_m3?: number | null;
  /** El camellón trazado, si hay: trae el surco, la yunta y las dos salidas. */
  camellon?: CamellonResumen | null;
  numero?:   string;
}) {
  const locale = useLocale();
  const t  = useTextos();
  const tr = useTextosRicos();
  const lista: ListaDeMateriales = armarLista({
    metricas: metricas ?? null,
    mojones: mojones.length,
    cierre: metricas ? CIERRE_SUPUESTO : null,
    red: red ?? null,
    capacidadRepresa_m3: capacidadRepresa_m3 ?? null,
    camellon: camellon ?? null,
  });
  if (lista.renglones.length === 0) return null;

  return (
    <section className="space-y-3 page-break-before">
      <Encabezado numero={numero} titulo={t('Lista de materiales')} icono={<PackageCheck className="w-4 h-4" />} />

      <p className="text-xs text-ink-700 leading-relaxed">
        {tr('No es el presupuesto. El presupuesto pone precios; esto pone *cantidad, dónde se mide esa cantidad y qué calidad tiene que cumplir el material*, que son las tres cosas con las que se compra. Un renglón que dice «cañería 480 m» es una longitud; lo que lo vuelve una lista de materiales es la clase de presión que ese caño tiene que aguantar.')}
      </p>

      {/* Arriba de todo: lo que cambia no es un renglón sino cuál es la obra
          que hay que comprar. */}
      <AvisoSuelo aviso={avisoMaterialesExpansivo({ expansivo: suelo?.expansivo ?? null })} />

      <div className="flex flex-wrap gap-2 text-[10px]">
        {(['necesario', 'repuesto', 'pedido'] as const).map(e => (
          <span key={e} className="border border-bone-200 rounded px-1.5 py-0.5 bg-bone-50">
            <strong>{t(ESTADO_TEXTO[e])}</strong> · {t(ESTADO_QUE_SIGNIFICA[e])}
          </span>
        ))}
      </div>

      {lista.porRubro.map(g => (
        <div key={g.rubro}>
          <p className="text-[10px] uppercase tracking-wide text-moss-700 font-semibold mb-1">{t(g.rubro)}</p>
          <div className="space-y-1.5">
            {g.renglones.map(r => (
              <div key={r.id} className="border border-bone-200 rounded-lg p-2 space-y-1">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-[11px] font-semibold text-ink-950">{traducirTitulo(t, r.concepto)}</p>
                  <p className="text-[11px] font-mono font-semibold text-ink-950 shrink-0">
                    {/* La unidad pasa por el traductor como cualquier rótulo: casi
                        todas son símbolos del SI y vuelven tal cual, pero
                        «jornadas» es una palabra. */}
                    {r.cantidad > 0 ? `${fmt(r.cantidad, undefined, locale)} ${t(r.unidad)}` : `— ${t(r.unidad)}`}
                  </p>
                </div>
                <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-[10px] text-ink-700/70">
                  <span>{tr('Se mide: *{base}*', { base: t(BASE_TEXTO[r.base]) })}</span>
                  {r.margen && <span>{tr('Margen: *× {factor}*', { factor: fmt(r.margen.factor, 2, locale) })}</span>}
                  <span className="flex gap-1 items-center">
                    {t('Estado:')}
                    {(['necesario', 'repuesto', 'pedido'] as const).map(e => (
                      <span key={e} className={`px-1 rounded border ${r.estado === e ? 'bg-ink-950 text-bone-50 border-ink-950' : 'border-bone-300'}`}>
                        {t(ESTADO_TEXTO[e])}
                      </span>
                    ))}
                  </span>
                </div>
                <p className="text-[10px] text-ink-700/60 leading-relaxed">
                  {t('De dónde sale: {de}', { de: traducirTitulo(t, r.deDonde) })}
                </p>
                {r.calidad
                  ? <p className="text-[10px] text-ink-800 leading-relaxed bg-moss-50 border border-moss-200 rounded px-1.5 py-1">
                      {tr('*Calidad requerida:* {calidad}', { calidad: traducirTitulo(t, r.calidad) })}
                    </p>
                  : <p className="text-[10px] text-clay-800 leading-relaxed">
                      {tr('*Sin calidad declarada.* La norma pide especificar la calidad del material manufacturado; este renglón tiene cantidad y todavía no tiene especificación.')}
                    </p>}
                {r.advertencia && <p className="text-[10px] text-clay-800 leading-relaxed">{traducirTitulo(t, r.advertencia)}</p>}
              </div>
            ))}
          </div>
        </div>
      ))}

      {lista.advertencias.map((a, i) => <Aviso key={i}>{traducirTitulo(t, a)}</Aviso>)}

      {/* La verificación publicada */}
      <div>
        <p className="text-[10px] uppercase tracking-wide text-ink-700/50 font-semibold mb-1">
          {t('Las ocho preguntas con las que se revisa un juego de planos')}
        </p>
        <p className="text-[11px] text-ink-700 leading-relaxed mb-1.5">
          {t('No son de acequia: son la lista con la que la norma dice que hay que revisar un plano antes de entregarlo. Va acá, con los puntos que un programa no puede contestar marcados como lo que son.')}
        </p>
        <table className="w-full text-[10px] border-collapse">
          <tbody>
            {lista.checklist.map(it => (
              <tr key={it.n} className={it.n % 2 ? 'bg-bone-50' : ''}>
                <td className="px-1.5 py-1 align-top font-mono border-b border-bone-200 w-5">{it.n}</td>
                <td className="px-1.5 py-1 align-top border-b border-bone-200">
                  <p className="text-ink-950">{t(it.pregunta)}</p>
                  <p className="text-ink-700/60 leading-relaxed">{t(it.comoSeContesta)}</p>
                </td>
                <td className="px-1.5 py-1 align-top border-b border-bone-200 w-16 text-right">
                  <span className={`px-1 rounded text-[9px] font-semibold ${
                    it.quien === 'acequia' ? 'bg-moss-100 text-moss-900'
                      : it.quien === 'parcial' ? 'bg-sun-500/20 text-ink-900'
                      : 'bg-clay-700/15 text-clay-800'}`}>
                    {/* La marca va pelada y sin traducir; las otras dos son
                        prosa. */}
                    {it.quien === 'acequia' ? 'acequia'
                      : it.quien === 'parcial' ? t('a medias') : t('una persona')}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="border-t border-bone-200 pt-2">
        <p className="text-[9px] uppercase tracking-wide text-ink-700/40 font-semibold mb-1">{t('Fuentes')}</p>
        <ul className="text-[9px] text-ink-700/60 space-y-0.5 leading-relaxed">
          {lista.fuentes.map((f, i) => <li key={i}>{f}</li>)}
        </ul>
      </div>
    </section>
  );
}

// ─── 3 · El plan por etapas ───────────────────────────────────────────────────

export function PlanDeEtapas({
  clima, suelo, hay, numero = 'E', token, sinAprobacion = false,
}: {
  clima?: DatosClima | null;
  suelo?: DatosSuelo | null;
  hay:    QueHayEnElProyecto;
  numero?: string;
  /**
   * El token del informe compartido. Con él aparece el control con el que el
   * comitente aprueba cada etapa; sin él —en el borrador del dueño— no, porque
   * ahí no hay comitente a quien preguntarle.
   */
  token?: string;
  /** El plan del dueño no la incluye: lo ya aprobado se lee y no se aprueba más. */
  sinAprobacion?: boolean;
}) {
  const t  = useTextos();
  const tr = useTextosRicos();

  // Las aprobaciones que ya están. Se leen una vez para todo el plan y no una
  // por etapa: es una sola llamada y el estado de cada etapa se deriva.
  const [aprobaciones, setAprobaciones] = useState<AprobacionEtapa[]>([]);
  useEffect(() => {
    if (!token) return;
    let vivo = true;
    listarAprobaciones(token)
      .then(as => { if (vivo) setAprobaciones(as); })
      // Un informe que ya no se comparte, o la migración sin correr, dejan la
      // lista vacía y el control igual se puede intentar: la base decide.
      .catch(() => { if (vivo) setAprobaciones([]); });
    return () => { vivo = false; };
  }, [token]);

  const obras = obrasDelProyecto(hay);
  if (obras.length === 0) return null;

  const balance = clima && clima.meses.length === 12
    ? balanceCiclico(
        clima.meses.map(m => m.precip_mm),
        clima.meses.map(m => m.etp_mm),
        suelo?.agua_util?.total_mm_100 ?? 150,
      )
    : null;

  const plan: PlanPorEtapas | null = ordenarEtapas(obras, balance);
  if (!plan) return null;

  const avisoSuelo = avisoEtapasExpansivo({ expansivo: suelo?.expansivo ?? null });

  return (
    <section className="space-y-3 page-break-before">
      <Encabezado numero={numero} titulo={t('Master plan por etapas')} icono={<CalendarRange className="w-4 h-4" />} />

      <p className="text-xs text-ink-700 leading-relaxed">
        {/* Dos énfasis en la misma oración, los dos en bastardilla: el
            envoltorio recibe el orden aunque acá los dibuje igual. */}
        {tr('El informe dice *dónde*. Esto dice *cuándo*, que es la pregunta del lunes. El orden no es una opinión: sale de la escala de permanencia —de lo más permanente a lo más cambiable— y de las precedencias que las normas publican, cada una con su fuente. Los meses salen del balance de agua del suelo del predio.',
            undefined, (x, i) => <em key={i}>{x}</em>)}
      </p>

      {/* La asimetría, que es lo que hay que entender antes de leer el calendario.
          Sobre un suelo expansivo la mitad seca de esta asimetría es falsa: el
          agua de aspersión se va por las grietas y la superficie queda seca. Por
          eso el aviso de `lib/sueloEnElPapel.ts` va EN LUGAR de este recuadro y
          no debajo. Imprimir los dos sería dejar el consejo viejo arriba. */}
      {avisoSuelo ? <AvisoSuelo aviso={avisoSuelo} /> : (
        <div className="border border-sun-500/30 bg-sun-500/10 rounded-xl p-3">
          <p className="text-[10px] uppercase tracking-wide text-ink-900/60 font-semibold mb-1">
            {t('Los dos modos de equivocarse con el mes no cuestan lo mismo')}
          </p>
          <p className="text-[11px] text-ink-800 leading-relaxed">
            {tr('Si el suelo está *demasiado seco*, la norma dice mojarlo por aspersión: es una partida de la lista de materiales y un camión. Si está *demasiado mojado*, la norma dice esperar: es un mes perdido, y si el que sigue también está mojado, son dos. Por eso el calendario no es una banda de meses buenos con los costados peor: es un conjunto de meses bloqueados, que no se discuten, y un resto en el que algunos piden agua.')}
          </p>
        </div>
      )}

      {token && plan.etapas.length > 0 && (!sinAprobacion || aprobaciones.length > 0) && (
        <p className="text-[11px] text-ink-800">
          {t('Aprobadas {hechas} de {total} etapas.', {
            hechas: String(contarAprobadas(plan.etapas, aprobaciones)),
            total:  String(plan.etapas.length),
          })}
        </p>
      )}

      {plan.etapas.map(e => (
        <div key={e.numero} className="border border-bone-200 rounded-xl overflow-hidden">
          <div className="bg-ink-950 text-bone-100 px-2.5 py-1.5 flex items-baseline justify-between gap-2">
            <p className="text-xs font-semibold">{t('Etapa {n}', { n: e.numero })}</p>
            <p className="text-[10px] text-bone-300">{t(CLASE_TEXTO[e.clase])}</p>
          </div>
          <div className="p-2.5 space-y-2">
            <ul className="text-[11px] text-ink-900 space-y-1">
              {e.obras.map(o => (
                <li key={o.id} className="flex gap-1.5">
                  <span className="text-[9px] font-mono bg-bone-100 border border-bone-200 rounded px-1 py-0.5 shrink-0 h-fit">
                    {o.permanencia} · {t(FACTOR_PERMANENCIA[o.permanencia])}
                  </span>
                  <span className="leading-relaxed">{t(o.nombre)}</span>
                </li>
              ))}
            </ul>
            <p className="text-[10px] text-ink-700/60 leading-relaxed">{traducirTitulo(t, e.porque)}</p>

            {/* El calendario */}
            {e.ventana && (
              <div className="space-y-1">
                <div className="flex gap-0.5">
                  {e.ventana.meses.map(m => (
                    <div key={m.mesIndex} className="flex-1 text-center">
                      <div className={`h-4 rounded-sm border ${
                        m.estado === 'bloqueado' ? 'bg-clay-700/40 border-clay-700/50'
                          : m.estado === 'pide_agua' ? 'bg-sun-500/40 border-sun-500/50'
                          : 'bg-moss-500/40 border-moss-500/50'}`} />
                      {/* La inicial del mes se toma del nombre ya traducido:
                          recortar el castellano dejaría «Ene» arriba de una
                          columna portuguesa. */}
                      <p className="text-[8px] text-ink-700/60 mt-0.5">{t(MESES_CORTOS[m.mesIndex] ?? '').slice(0, 3)}</p>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2 text-[9px] text-ink-700/60">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-moss-500/40 border border-moss-500/50 inline-block" /> {t('se puede')}</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-sun-500/40 border border-sun-500/50 inline-block" /> {t('hay que mojar')}</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-clay-700/40 border border-clay-700/50 inline-block" /> {t('bloqueado: se espera')}</span>
                </div>
                <p className="text-[10px] text-ink-800 leading-relaxed">{traducirParrafo(t, e.ventana.lectura)}</p>
              </div>
            )}

            {/* La ventana compuesta, cuando la etapa tiene una obra que no termina con la tierra */}
            {e.compuesta && (
              <div className="bg-bone-50 border border-bone-200 rounded-lg p-2 space-y-1">
                <p className="text-[10px] uppercase tracking-wide text-ink-700/50 font-semibold">
                  {t('En qué meses se puede CERRAR la obra')}
                </p>
                {/* El singular y el plural son dos oraciones enteras: hasta la
                    2d-38 la concordancia se armaba en el JSX con tres ternarios,
                    y una oración cosida así no se puede traducir. */}
                {/* El ternario va AFUERA de `tr()` y no adentro: el guardia
                    busca las claves con `\btr?\(` seguido del literal, y una
                    oración escrita detrás de un `?` queda fuera de su vista. Es
                    el mismo agujero que el del nombre del ayudante. */}
                <p className="text-[10px] text-ink-700 leading-relaxed">
                  {e.conCobertura.length > 1
                    ? tr('{obras} no están terminadas sin su cobertura o su protección, así que hace falta un mes en que se pueda mover la tierra *y* que la cobertura prenda enseguida. No son los mismos meses.',
                         { obras: e.conCobertura.map(n => t(n)).join(UNION_DE_OBRAS) })
                    : tr('{obras} no está terminada sin su cobertura o su protección, así que hace falta un mes en que se pueda mover la tierra *y* que la cobertura prenda enseguida. No son los mismos meses.',
                         { obras: e.conCobertura.map(n => t(n)).join(UNION_DE_OBRAS) })}
                </p>
                <div className="flex flex-wrap gap-1">
                  {e.compuesta.cierran.length === 0
                    ? <span className="text-[10px] font-semibold text-clay-800">{t('Ninguno')}</span>
                    : e.compuesta.cierran.map(i => (
                        <span key={i} className="text-[9px] font-mono bg-moss-100 border border-moss-200 rounded px-1 py-0.5">
                          {t(MESES_CORTOS[i] ?? '')}
                        </span>
                      ))}
                </div>
                <p className="text-[10px] text-ink-800 leading-relaxed">{traducirParrafo(t, e.compuesta.lectura)}</p>
              </div>
            )}

            {e.advertencias.map((a, i) => (
              <p key={i} className="text-[10px] text-clay-800 leading-relaxed">{traducirTitulo(t, a)}</p>
            ))}

            {/* La aprobación del comitente, sólo sobre el informe compartido.
                Se aprueban las obras de la etapa una por una porque el número
                de etapa se recalcula y el id de obra no; ver
                `lib/aprobacion.ts`. */}
            {token && (!sinAprobacion || estadoDeEtapa(e.obras, aprobaciones).aprobada) && (
              <div className="border-t border-bone-200 pt-2">
                <AprobarEtapa
                  estado={estadoDeEtapa(e.obras, aprobaciones)}
                  onAprobar={async (nombre) => {
                    const hechas = await Promise.all(
                      e.obras.map(o => aprobarObra(token, o.id, nombre)),
                    );
                    // Se relee en vez de armar el estado a mano: si otra
                    // persona ya había aprobado una obra de esta etapa, el
                    // nombre que queda es el de ella y no el que se acaba de
                    // escribir.
                    setAprobaciones(await listarAprobaciones(token));
                    return hechas.every(Boolean);
                  }}
                />
              </div>
            )}
          </div>
        </div>
      ))}

      {/* Las precedencias, con su fuente */}
      <div>
        <p className="text-[10px] uppercase tracking-wide text-ink-700/50 font-semibold mb-1">
          {t('Por qué este orden y no otro')}
        </p>
        <ul className="text-[10px] text-ink-700 space-y-1 leading-relaxed">
          {/* Se juntan por CLAVE y no por el objeto: cada precedencia trae su
              propio aviso, así que dos precedencias con el mismo motivo son dos
              objetos distintos y el `Map` no los uniría. */}
          {[...new Map(plan.precedencias.map(p => [p.porque.clave, p])).values()].map((p, i) => (
            <li key={i}>• {traducirTitulo(t, p.porque)}</li>
          ))}
        </ul>
      </div>

      {plan.advertencias.map((a, i) => <Aviso key={i}>{traducirTitulo(t, a)}</Aviso>)}

      <div className="border-t border-bone-200 pt-2">
        <p className="text-[9px] uppercase tracking-wide text-ink-700/40 font-semibold mb-1">{t('Fuentes')}</p>
        <ul className="text-[9px] text-ink-700/60 space-y-0.5 leading-relaxed">
          {plan.fuentes.map((f, i) => <li key={i}>{f}</li>)}
        </ul>
      </div>
    </section>
  );
}

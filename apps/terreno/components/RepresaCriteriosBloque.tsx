'use client';

/**
 * Los criterios publicados de la represa, en pantalla.
 *
 * Tres cosas que el panel no decía y que deciden si la obra sirve:
 *
 *  1. La cota a la que hay que construir la corona, con sus cuatro términos
 *     separados. El que faltaba es la carga sobre el vertedero: la revancha se
 *     mide desde el pelo de agua CON la crecida pasando, no desde el nivel
 *     normal, y en el ejemplo de AH-590 esa carga es más grande que la propia
 *     revancha.
 *  2. La profundidad de agua permanente que pide el clima del predio, que es lo
 *     que decide si el agua llega a fin de verano.
 *  3. El factor de evaporación del espejo y qué fila de FAO-56 se aplicó, que es
 *     distinta para un vaso somero y para un embalse hondo en clima templado.
 *
 * Los tres salen de `lib/represaDiseno.ts`. Acá no se calcula nada: se muestra,
 * con la cita al lado.
 */

import { formatearDecimales, formatearHasta, formatearNumero } from '@arteytierra/i18n/numeros';
import { useMemo } from 'react';
import { Info, TriangleAlert } from 'lucide-react';
import {
  cotaCoronamiento, profundidadUtilMinima, factorEvaporacionEspejo,
  compararCotas, revanchaMinima,
  FUENTE_AH590, FUENTE_FAO56, PIE_M,
  ASENTAMIENTO_RODILLO_PCT, ASENTAMIENTO_SIN_RODILLO_PCT,
  type CandidatoCota,
} from '@/lib/represaDiseno';
import { MESES_NOMBRE } from '@/lib/represa';
import type { ResultadoEmbalse, ResultadoMuro } from '@/lib/cutfill';
import type { DatosClima } from '@/lib/clima';
import type { RepresaGuardada } from '@/lib/represasGuardadas';
import { useLocale, useOracion, useTextos, useTextosRicos } from '@/lib/contextoIdioma';
import { CampoNumero } from './CampoNumero';
import { EntradaNumero } from './EntradaNumero';
import type { Locale } from '@arteytierra/i18n/config';

const n1 = (v: number, locale: Locale) => formatearHasta(v, 1, locale);
const n2 = (v: number, locale: Locale) => formatearDecimales(v, 2, locale);
const n0 = (v: number, locale: Locale) => formatearNumero(Math.round(v), locale);

function Fila({ rotulo, valor, detalle, fuerte }: { rotulo: string; valor: string; detalle?: string; fuerte?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-2 py-0.5">
      <span className={`text-[10px] ${fuerte ? 'font-semibold text-ink-900' : 'text-ink-700/65'}`}>
        {rotulo}
        {detalle && <span className="text-ink-700/40"> · {detalle}</span>}
      </span>
      <span className={`shrink-0 font-mono text-[10px] ${fuerte ? 'font-bold text-ink-900' : 'text-ink-700/80'}`}>{valor}</span>
    </div>
  );
}

function Aviso({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[9px] text-clay-700/90 leading-relaxed flex gap-1">
      <TriangleAlert className="w-2.5 h-2.5 mt-[2px] shrink-0" />
      <span>{children}</span>
    </p>
  );
}

// ─────────────────────────────────────────────────────────────────────────────

export interface Props {
  res:    ResultadoEmbalse;
  muro:   ResultadoMuro;
  /** Cota del pelo de agua normal, que es la cresta del vertedero. */
  nivel:  number;
  datosClima: DatosClima | null;
  cargaVertedero: number;
  onCargaVertedero: (v: number) => void;
  compactadoEnCapas: boolean;
  onCompactado: (v: boolean) => void;
  /** Infiltración del vaso en mm/día, para el control de las 3 pulgadas/mes. */
  infiltracion_mm_dia?: number | null;
}

export function RepresaCriteriosBloque({
  res, muro, nivel, datosClima,
  cargaVertedero, onCargaVertedero, compactadoEnCapas, onCompactado,
  infiltracion_mm_dia = null,
}: Props) {
  const locale = useLocale();
  const t  = useTextos();
  const tr = useTextosRicos();
  const oracion = useOracion();
  const cota = useMemo(() => cotaCoronamiento({
    cotaVertedero_m:  nivel,
    cargaVertedero_m: cargaVertedero,
    largoVaso_m:      res.ancho_max_m,
    revancha_m:       null,
    cotaFundacion_m:  res.elev_min,
    compactadoEnCapas,
  }), [nivel, cargaVertedero, res.ancho_max_m, res.elev_min, compactadoEnCapas]);

  const rMin = useMemo(() => revanchaMinima(res.ancho_max_m), [res.ancho_max_m]);

  const profUtil = useMemo(() => profundidadUtilMinima(
    datosClima?.aridez?.clase ?? null,
    infiltracion_mm_dia != null ? infiltracion_mm_dia * 30 : null,
  ), [datosClima?.aridez?.clase, infiltracion_mm_dia]);

  const espejo = useMemo(() => factorEvaporacionEspejo({
    profMedia_m:    res.prof_media_m,
    lat:            datosClima?.lat ?? null,
    claseAridez:    datosClima?.aridez?.clase ?? null,
    temp_mensual_c: datosClima ? datosClima.meses.map(m => m.tmean_c) : null,
  }), [res.prof_media_m, datosClima]);

  const evap = useMemo(() => {
    if (!datosClima) return null;
    let lamina = 0;
    for (let m = 0; m < 12; m++) {
      lamina += (datosClima.meses[m]?.etp_mm ?? 0) * espejo.factor_mensual[m]!;
    }
    const m3 = res.area_inundada_m2 * (lamina / 1000);
    return { lamina_mm: lamina, m3, frac: res.volumen_m3 > 0 ? m3 / res.volumen_m3 : 0 };
  }, [datosClima, espejo, res.area_inundada_m2, res.volumen_m3]);

  const alcanza = res.prof_max_m >= profUtil.minimo_m;

  return (
    <details className="bg-white rounded-xl border border-bone-200 overflow-hidden">
      <summary className="cursor-pointer select-none px-3 py-2 text-[10px] font-semibold text-ink-700 uppercase tracking-wide hover:bg-bone-50">
        {t('Criterios publicados del muro y del vaso')}
      </summary>

      <div className="px-3 pb-3 space-y-3">

        {/* ── 1 · La cota del coronamiento ── */}
        <div className="space-y-1">
          <p className="text-[10px] font-semibold text-ink-900">{t('A qué cota se construye la corona')}</p>
          <p className="text-[9px] text-ink-700/75 leading-relaxed">
            {tr('Entre el pelo de agua normal y la corona hay *tres* cosas apiladas, no una. AH-590 define la revancha como la distancia entre el pelo de agua *con el vertedero descargando a su carga de diseño* y la corona *después de todo el asentamiento*. acequia sumaba sólo la revancha.', {}, texto => <b>{texto}</b>)}
          </p>

          <div className="border-t border-bone-100 pt-1">
            <Fila rotulo={t('Cresta del vertedero')} detalle={t('nivel normal')} valor={`${n2(nivel, locale)} m`} />
            <Fila rotulo={t('+ carga de la crecida sobre el vertedero')} valor={`${n2(cota.cargaVertedero_m, locale)} m`} />
            <Fila rotulo={t('= pelo de agua con la crecida pasando')} valor={`${n2(cota.cotaCrecida_m, locale)} m`} />
            <Fila rotulo={t('+ revancha')} detalle={t('mínimo {m} m por el largo del vaso', {
              m: n2(cota.revanchaMinima_m, locale),
            })} valor={`${n2(cota.revancha_m, locale)} m`} />
            <Fila rotulo={t('= corona, ya asentada')} valor={`${n2(cota.cotaAsentada_m, locale)} m`} fuerte />
            <Fila rotulo={t('+ sobrealto por asentamiento ({pct} %)', {
              pct: cota.asentamiento.pct,
            })} valor={`${n2(cota.sobrealto_m, locale)} m`} />
            <Fila rotulo={t('= corona como se construye')} valor={`${n2(cota.cotaConstruida_m, locale)} m`} fuerte />
          </div>

          <label className="flex items-center justify-between gap-2 pt-1">
            <span className="text-[10px] text-ink-700/70">{t('Carga sobre el vertedero (m)')}</span>
            <EntradaNumero
              valor={cargaVertedero} min={0} max={3} paso={0.05}
              alCambiar={n => onCargaVertedero(n ?? 0)}
              className="w-20 px-1.5 py-0.5 text-[10px] font-mono text-right rounded border border-bone-200 focus:outline-none focus:border-moss-600"
            />
          </label>
          <p className="text-[9px] text-ink-700/75 leading-relaxed">
            {tr('Es cuánto deja subir el agua el vertedero cuando pasa la crecida de diseño: una decisión de obra, no un dato del predio. La pestaña *{cuenca}* calcula el ancho de vertedero que hace falta para esa carga y para el caudal de pico de la cuenca de aporte, así que los dos números van juntos: más carga, vertedero más angosto y muro más alto.', {
              cuenca: t('Cuenca'),
            }, texto => <b>{texto}</b>)}
          </p>

          <label className="flex items-center gap-1.5 pt-0.5">
            <input type="checkbox" checked={compactadoEnCapas} onChange={e => onCompactado(e.target.checked)} className="accent-moss-700" />
            <span className="text-[10px] text-ink-700/70">{t('Terraplén compactado en capas con rodillo')}</span>
          </label>
          <p className="text-[9px] text-ink-700/75 leading-relaxed">
            {compactadoEnCapas
              ? t('Con rodillo y control de humedad el sobrealto baja al {pct} %.', {
                pct: ASENTAMIENTO_RODILLO_PCT,
              })
              : t('Sin rodillo el sobrealto es del {pct} %, que es lo que el manual asume para casi toda represa de predio: «Most pond dams less than 20 feet high, however, are not rolled fill».', {
                pct: ASENTAMIENTO_SIN_RODILLO_PCT,
              })}
          </p>

          {cota.advertencias.map((a, i) => <Aviso key={i}>{oracion(a)}</Aviso>)}
          {rMin.fueraDeTabla || (
            <p className="text-[9px] text-ink-700/75 leading-relaxed">{oracion(rMin.nota)}</p>
          )}
        </div>

        {/* ── 2 · Profundidad útil ── */}
        <div className="space-y-1 border-t border-bone-100 pt-2">
          <p className="text-[10px] font-semibold text-ink-900">{t('Cuánta agua permanente pide este clima')}</p>
          <div className="grid grid-cols-2 gap-1.5">
            <Fila rotulo={t('Pide')} detalle={t(profUtil.rotulo)} valor={`${n1(profUtil.minimo_m, locale)} m`} fuerte />
            <Fila rotulo={t('Tiene')} detalle={t('profundidad máxima')} valor={`${n1(res.prof_max_m, locale)} m`} fuerte />
          </div>
          <p className={`text-[9px] leading-relaxed ${alcanza ? 'text-moss-800' : 'text-clay-700'}`}>
            {alcanza
              ? t('El vaso llega a los {pide} m que la tabla pide para un clima {clima}. No es la profundidad media: es que haya un sector hondo que no se seque.', {
                pide: n1(profUtil.minimo_m, locale),
                clima: t(profUtil.rotulo).toLowerCase(),
              })
              : t('El vaso se queda en {tiene} m y la tabla pide {pide} m de agua permanente para este clima. Un vaso más chato no es sólo menos agua: la lámina que queda se calienta, se evapora más rápido y se termina antes de la punta seca. Subir la cota o profundizar el sector del muro es lo que lo arregla.', {
                tiene: n1(res.prof_max_m, locale), pide: n1(profUtil.minimo_m, locale),
              })}
          </p>
          <p className="text-[9px] text-ink-700/75 leading-relaxed">{profUtil.nota.map(a => oracion(a)).join(' ')}</p>
          {profUtil.advertencias.map((a, i) => <Aviso key={i}>{oracion(a)}</Aviso>)}
        </div>

        {/* ── 3 · Evaporación del espejo ── */}
        <div className="space-y-1 border-t border-bone-100 pt-2">
          <p className="text-[10px] font-semibold text-ink-900">{t('La evaporación del espejo no es la ETP')}</p>
          <div className="grid grid-cols-2 gap-1.5">
            <Fila rotulo={t('Profundidad media')} valor={`${n1(res.prof_media_m, locale)} m`} />
            <Fila
              rotulo={t('Factor sobre la ETP')}
              valor={espejo.regimen === 'profundo_templado'
                ? `${n2(Math.min(...espejo.factor_mensual), locale)}–${n2(Math.max(...espejo.factor_mensual), locale)}`
                : n2(espejo.factor_mensual[0]!, locale)}
              fuerte
            />
          </div>
          <p className="text-[9px] text-ink-700/75 leading-relaxed">{espejo.nota.map(a => oracion(a)).join(' ')}</p>

          {espejo.regimen === 'profundo_templado' && (
            <div className="flex flex-wrap gap-x-2 gap-y-0.5 pt-0.5">
              {espejo.factor_mensual.map((f, m) => (
                <span key={m} className="text-[9px] font-mono text-ink-700/75">
                  {t(MESES_NOMBRE[m] ?? '')} <b className={f > 1 ? 'text-clay-700' : 'text-moss-700'}>{n2(f, locale)}</b>
                </span>
              ))}
            </div>
          )}

          {evap && (
            <>
              <div className="grid grid-cols-2 gap-1.5 border-t border-bone-100 pt-1">
                <Fila rotulo={t('Lámina evaporada al año')} valor={`${n0(evap.lamina_mm, locale)} mm`} />
                <Fila rotulo={t('Sobre el espejo lleno')} valor={`${n0(evap.m3, locale)} m³`} />
              </div>
              <p className={`text-[9px] leading-relaxed ${evap.frac > 0.5 ? 'text-clay-700' : 'text-ink-700/75'}`}>
                {tr('Es el *{pct} %* de lo embalsado, en un año, si el espejo se mantuviera lleno.', {
                  pct: formatearDecimales(evap.frac * 100, 0, locale),
                }, texto => <b>{texto}</b>)}{' '}
                {evap.frac > 0.5
                  ? t('Con una fracción así la evaporación deja de ser una corrección y pasa a ser el problema de diseño: el mismo volumen en un vaso más angosto y más hondo pierde bastante menos.')
                  : t('La simulación anual lo reparte mes a mes y lo descuenta sobre el espejo que haya en cada momento, no sobre el lleno.')}
              </p>
            </>
          )}
          {!datosClima && (
            <p className="text-[9px] text-ink-700/75 leading-relaxed">
              {t('Sin clima cargado no hay ETP mensual: el factor se informa igual, pero la lámina evaporada sale de la pestaña Clima.')}
            </p>
          )}
          {espejo.advertencias.map((a, i) => <Aviso key={i}>{oracion(a)}</Aviso>)}
        </div>

        {/* ── El terraplén, con el sobrealto a la vista ── */}
        <div className="space-y-1 border-t border-bone-100 pt-2">
          <p className="text-[10px] font-semibold text-ink-900">{t('El terraplén que se construye')}</p>
          <Fila rotulo={t('De proyecto')} valor={`${n0(muro.volumenTierraDisenado_m3, locale)} m³`} />
          <Fila rotulo={t('+ sobrealto por asentamiento ({pct} %)', {
            pct: muro.asentamiento_pct,
          })} valor={`${n0(muro.volumenTierra_m3 - muro.volumenTierraDisenado_m3, locale)} m³`} />
          <Fila rotulo={t('Total compactado en obra')} valor={`${n0(muro.volumenTierra_m3, locale)} m³`} fuerte />
          <p className="text-[9px] text-ink-700/75 leading-relaxed">
            {t('El sobrealto no es lo mismo que el factor de contracción, que ya estaba: ése dice cuánta tierra en banco hay que mover para dejar un metro cúbico compactado. Éste dice que el muro terminado es más grande que el dibujado, porque la fundación cede. El ejemplo de cómputo del manual cierra así: 7.029 yd³ + 10 % = 7.732 yd³.')}
          </p>
          <Fila
            rotulo={t('Zanja de anclaje')}
            detalle={t('fondo {fondo} m · boca {boca} m · {talud}:1', {
              fondo: n2(muro.zanja.anchoFondo_m, locale),
              boca: n2(muro.zanja.anchoBoca_m, locale),
              talud: muro.zanja.talud,
            })}
            valor={t('{capas} capas', { capas: muro.zanja.capas })}
          />
          <p className="text-[9px] text-ink-700/75 leading-relaxed">
            {t('El fondo no baja de {m} m —8 pies, ancho de hoja de topadora— porque más angosto no se puede compactar, y una zanja sin compactar es un camino para el agua: exactamente lo que vino a cortar. El relleno va en capas de 23 cm, que es lo que una pasada de compactador densifica de verdad.', {
              m: n2(8 * PIE_M, locale),
            })}
          </p>
          {muro.advertencias.map((a, i) => <Aviso key={i}>{oracion(a)}</Aviso>)}
        </div>

        <details className="text-[9px]">
          <summary className="cursor-pointer select-none text-ink-700/45 hover:text-ink-700/70">{t('de dónde salen estos números')}</summary>
          <div className="pt-1 space-y-1 text-ink-700/55 leading-relaxed">
            <p><b>{t('Muro, revancha, asentamiento, zanja y profundidad útil:')}</b> {FUENTE_AH590}.{' '}
              {t('Los mínimos de corona salen de «Top width and alignment», los taludes del cuadro 16, la revancha y el asentamiento de «Freeboard» y «Settlement allowance», la zanja de «Cutoffs» y la profundidad de agua de la figura 12.')}</p>
            <p><b>{t('Evaporación del espejo:')}</b> {FUENTE_FAO56}.</p>
            <p>{t('La correspondencia entre las bandas de humedad de la figura 12 y las clases de aridez que calcula acequia es nuestra: los nombres coinciden pero las dos clasificaciones no se definen igual, así que donde hay duda se toma el extremo profundo.')}</p>
          </div>
        </details>
      </div>
    </details>
  );
}

// ─────────────────────────────────────────────────────────────────────────────

export interface PropsComparacion {
  guardadas:  RepresaGuardada[];
  datosClima: DatosClima | null;
  /** Precio del m³ de tierra movida. Lo pone el usuario; `null` mientras no lo puso. */
  precio_m3_tierra: number | null;
  onPrecio: (v: number | null) => void;
}

/**
 * Comparar los candidatos archivados por cota.
 *
 * El archivo ya los ordenaba por agua sobre tierra movida, que es el costo en
 * unidades de obra. Lo que agrega esto es la otra mitad de la decisión: cuánta
 * de esa agua se va por evaporación en el año, que depende del espejo y no del
 * volumen. Los dos mejores casi nunca son el mismo candidato, y cuál pesa
 * depende de si en el predio lo escaso es el agua o la plata.
 */
export function ComparacionCandidatos({ guardadas, datosClima, precio_m3_tierra, onPrecio }: PropsComparacion) {
  const locale = useLocale();
  const t  = useTextos();
  const tr = useTextosRicos();
  const oracion = useOracion();
  const comp = useMemo(() => {
    if (!datosClima || guardadas.length < 2) return null;
    const candidatos: CandidatoCota[] = guardadas.map(g => ({
      etiqueta:       g.nombre,
      nivel_m:        g.ficha.nivel_m,
      volumen_m3:     g.ficha.capacidad_m3,
      area_espejo_m2: g.ficha.area_espejo_m2,
      banco_m3:       g.ficha.banco_m3,
    }));
    return compararCotas({
      candidatos,
      etp_mensual_mm: datosClima.meses.map(m => m.etp_mm),
      lat: datosClima.lat,
      claseAridez: datosClima.aridez?.clase ?? null,
      temp_mensual_c: datosClima.meses.map(m => m.tmean_c),
      precio_m3_tierra,
    });
  }, [guardadas, datosClima, precio_m3_tierra]);

  if (!comp) return null;

  const ordenados = [...comp.candidatos].sort((a, b) => a.perdida_anual_frac - b.perdida_anual_frac);

  return (
    <div className="bg-white rounded-xl border border-bone-200 p-3 space-y-2">
      <p className="text-[10px] font-semibold text-ink-700 uppercase tracking-wide">
        {t('Comparar candidatos por cota')}
      </p>
      <p className="text-[9px] text-ink-700/75 leading-relaxed">
        {tr('El archivo los ordena por agua sobre tierra movida. Acá se agrega la otra mitad: cuánta de esa agua se evapora en el año, que depende del *espejo* y no del volumen. Para el mismo volumen conviene el vaso concentrado, porque la evaporación se cobra por metro cuadrado y el almacenamiento se paga por metro cúbico.', {}, texto => <b>{texto}</b>)}
      </p>

      <div className="space-y-1 border-t border-bone-100 pt-1.5">
        {ordenados.map(c => (
          <div key={c.etiqueta} className="flex items-baseline justify-between gap-2">
            <span className="text-[10px] text-ink-900 truncate">{c.etiqueta}</span>
            <span className="shrink-0 font-mono text-[9px] text-ink-700/75">
              {t('{m3} m³/año · {pct} %', {
                m3:  n0(c.evaporacion_anual_m3, locale),
                pct: formatearDecimales(c.perdida_anual_frac * 100, 0, locale),
              })}
              {c.tierra_por_agua !== null && t(' · {v} m³ tierra/m³ agua', { v: n2(c.tierra_por_agua, locale) })}
              {c.costo_por_m3_agua !== null && ` · ${n2(c.costo_por_m3_agua, locale)}/m³`}
            </span>
          </div>
        ))}
      </div>

      <label className="flex items-center justify-between gap-2 border-t border-bone-100 pt-1.5">
        <span className="text-[10px] text-ink-700/70">{t('Movimiento de suelo (por m³)')}</span>
        <CampoNumero valor={precio_m3_tierra ?? 0} alCambiar={v => onPrecio(v > 0 ? v : null)}
          rotulo={t('Movimiento de suelo (por m³)')} vacio="—" />
      </label>
      <p className="text-[9px] text-ink-700/75 leading-relaxed flex gap-1">
        <Info className="w-2.5 h-2.5 mt-[2px] shrink-0" />
        <span>
          {tr('El precio lo pone el usuario: cuánto cuesta mover un metro cúbico depende de la máquina, la distancia y el país, y eso no hay fuente que lo publique. Lo que sí es transferible es el número de al lado, *metros cúbicos de tierra por metro cúbico de agua*, que compara dos emplazamientos sin pasar por la moneda.', {}, texto => <b>{texto}</b>)}
        </span>
      </p>

      {comp.nota.length > 0 && (
        <p className="text-[9px] text-ink-700/75 leading-relaxed">{comp.nota.map(a => oracion(a)).join(' ')}</p>
      )}
    </div>
  );
}

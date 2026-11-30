'use client';

import { formatearDecimales, formatearNumero } from '@arteytierra/i18n/numeros';
import { useMemo, useState } from 'react';
import { Droplets, Sprout, Scale, Info, ChevronDown, Gauge } from 'lucide-react';
import { useTextos, useTextosRicos } from '@/lib/contextoIdioma';
import { traducirAviso } from '@/lib/textos';
import type { Extremos } from '@/lib/climaExtremos';
import {
  balanceCiclico, balanceDeLosAnios, compararReglas, costoDeNoIterar,
  periodoDeCrecimiento, lluviasDependientes, contrastarEtp, contrastarPrecip, partesDeDekada,
  DIF_PRECIP_SIGNIFICATIVA_PCT,
  AWC_POR_DEFECTO_MM, AWC_REFERENCIA_GAEZ_MM, FRAC_AGOTAMIENTO_FAO56,
  FUENTE_TM, FUENTE_USGS_WB, FUENTE_SWB, FUENTE_DOURADO, FUENTE_FAO56,
  FUENTE_FAO52, FUENTE_GAEZ4, FUENTE_FAO25, EXCEDENTE_NO_ES_RECARGA, MESES_CORTOS,
  type AnioMensual, type Aviso, type ReglaAgotamiento, type SerieDekadal,
} from '@/lib/balanceHidrico';

/**
 * El balance hídrico del suelo, adentro del panel de clima.
 *
 * ## El idioma
 *
 * Esta pantalla es la primera que **dibuja prosa escrita por un motor**, y por
 * eso es la que define cómo se traduce eso. El motor no termina las oraciones:
 * `lib/balanceHidrico.ts` devuelve `Aviso` —la plantilla en castellano más los
 * valores— y acá se cierra con `t()`. Un aviso puede traer tres clases de
 * valor y sólo una se traduce:
 *
 * - **números** —milímetros, años, por ciento—, que pasan tal cual;
 * - **citas** —«FAO Soils Bulletin 52, §A.1.1»—, que no se traducen nunca,
 *   porque una cita traducida deja de poder buscarse;
 * - **rótulos** —el nombre de un mes—, que sí.
 *
 * Lo que tampoco se traduce, y no es olvido: los ocho nombres de fuente del
 * pie, por lo mismo que las citas; «Thornthwaite-Mather», que es un apellido;
 * y «FAO-56 (p = 0,5)», que es una cita con un número adentro.
 *
 * Lo que se traduce **en el borde** son tres tablas que viven en el motor y
 * devuelven castellano siempre: `MESES_CORTOS` —que además de rótulo es dato,
 * porque `lib/etapas.ts` lo guarda como nombre del mes en el calendario del
 * plan—, los siete regímenes de humedad y los cuatro niveles de lluvia
 * dependiente. Las tres están declaradas como bloques en
 * `tests/unit/estetica/textos.test.ts`.
 *
 * ## Una oración traducida tiene un solo énfasis
 *
 * Tres párrafos de acá mezclaban `<span className="font-mono">` en los números
 * y `<b>` en el remate, dentro de la misma oración. `tr()` aplica un solo
 * marcador a toda la oración, así que esos números pasaron a salir en negrita
 * monoespaciada: el énfasis se unificó y no se perdió ninguno. Es la
 * alternativa a partir la oración en pedazos, que es justo lo que esta fase no
 * hace.
 */

interface Props {
  /** La serie diaria ya calculada. El bloque no tiene botón propio: usa ésta. */
  extremos:         Extremos | null;
  /** ETP anual de Hargreaves, la que muestra el panel de clima. */
  etpHargreaves_mm: number | null;
  viento_ms:        number | null;
  rh_pct:           number | null;
  /** Agua útil 0–100 cm del panel de suelo. `null` si el panel no corrió. */
  aguaUtil_mm:      number | null;
  /**
   * La lluvia anual que muestra el panel de clima, para poder contrastarla con
   * la de la serie que corre este balance. Son dos fuentes distintas y pueden
   * diferir mucho; sin este dato el bloque no puede avisarlo.
   */
  precipClimatologia_mm: number | null;
  /** La climatología está anclada a pluviómetros (CHIRPS o una estación). */
  precipCalibrada:       boolean;
}

const n0 = (x: number) => formatearNumero(Math.round(x));
const n1 = (x: number) => formatearDecimales(Math.round(x * 10) / 10, 1);

/** Suma las tres décadas de cada mes para pasar de 36 a 12. */
function mensualizar(dek: readonly number[]): number[] {
  return Array.from({ length: 12 }, (_, m) => (dek[m * 3] ?? 0) + (dek[m * 3 + 1] ?? 0) + (dek[m * 3 + 2] ?? 0));
}

export function BalanceHidricoBloque({
  extremos, etpHargreaves_mm, viento_ms, rh_pct, aguaUtil_mm,
  precipClimatologia_mm, precipCalibrada,
}: Props) {
  const [awcManual, setAwcManual] = useState<number | null>(null);
  const [regla, setRegla]         = useState<ReglaAgotamiento>('thornthwaite');
  const [porQue, setPorQue]       = useState(false);

  const t  = useTextos();
  const tr = useTextosRicos();

  /** Los números de este bloque van en negrita monoespaciada. */
  const mono = (x: string) => <b className="font-mono">{x}</b>;

  /**
   * Un aviso del motor, cerrado acá.
   *
   * Los números y las citas pasan tal cual; los rótulos pasan por el
   * traductor. Es la única diferencia entre los dos campos y es la que hace
   * que «el año se corta en septiembre» salga entero en portugués sin que
   * nada de lo que el motor compara cambie de idioma. El cómo está en
   * `traducirAviso`, que es lo que también mira el test.
   */
  const aviso = (a: Aviso) => traducirAviso(t, a);

  /**
   * La fecha de una década: un número y un rótulo, traducido el rótulo.
   *
   * El orden —día y después mes— es el mismo en castellano y en portugués, así
   * que la fecha se arma acá y no hace falta una clave para el formato. Un
   * idioma que la escriba al revés la necesitaría.
   */
  const fecha = (i: number) => {
    const { dia, mes } = partesDeDekada(i);
    return `${dia} ${t(mes)}`;
  };

  const awcSuelo = aguaUtil_mm !== null && aguaUtil_mm > 0 ? aguaUtil_mm : null;
  const awc = awcManual ?? awcSuelo ?? AWC_POR_DEFECTO_MM;
  const origenAwc = awcManual !== null ? t('editado a mano')
    : awcSuelo !== null ? t('del panel de suelo, 0–100 cm')
    : t('valor por defecto del USGS ({mm} mm)', { mm: AWC_POR_DEFECTO_MM });

  const dek = extremos?.dekadal ?? null;

  // Años mensuales, que salen de sumar las décadas de tres en tres.
  const anios = useMemo<AnioMensual[]>(() => {
    if (!dek) return [];
    return dek.anios.map((anio, i) => ({
      anio,
      precip: mensualizar(dek.precip[i] ?? []),
      etp:    mensualizar(dek.etp[i] ?? []),
    }));
  }, [dek]);

  // Climatología dekadal: la media de cada década entre todos los años.
  const climDekadal = useMemo<SerieDekadal | null>(() => {
    if (!dek || dek.anios.length === 0) return null;
    const med = (xs: number[][], i: number) => xs.reduce((s, f) => s + (f[i] ?? 0), 0) / xs.length;
    return {
      precip: Array.from({ length: 36 }, (_, i) => med(dek.precip, i)),
      etp:    Array.from({ length: 36 }, (_, i) => med(dek.etp, i)),
      tmean:  Array.from({ length: 36 }, (_, i) => med(dek.tmean, i)),
    };
  }, [dek]);

  const climMensual = useMemo(() => {
    if (!climDekadal) return null;
    return { precip: mensualizar(climDekadal.precip), etp: mensualizar(climDekadal.etp) };
  }, [climDekadal]);

  const balance   = useMemo(() => (climMensual ? balanceCiclico(climMensual.precip, climMensual.etp, awc, { regla }) : null), [climMensual, awc, regla]);
  const porAnios  = useMemo(() => (anios.length >= 3 ? balanceDeLosAnios(anios, awc, { regla }) : null), [anios, awc, regla]);
  const reglas    = useMemo(() => (climMensual ? compararReglas(climMensual.precip, climMensual.etp, awc) : null), [climMensual, awc]);
  const costo     = useMemo(() => (climMensual ? costoDeNoIterar(climMensual.precip, climMensual.etp, awc, { regla }) : null), [climMensual, awc, regla]);
  const periodo   = useMemo(() => (climDekadal ? periodoDeCrecimiento(climDekadal, awc, { regla }) : null), [climDekadal, awc, regla]);
  const periodoRef = useMemo(() => (climDekadal ? periodoDeCrecimiento(climDekadal, AWC_REFERENCIA_GAEZ_MM, { regla }) : null), [climDekadal, regla]);
  const lluvias   = useMemo(() => {
    if (anios.length < 3) return [];
    return lluviasDependientes(anios.map(a => a.precip.reduce((s, x) => s + x, 0)));
  }, [anios]);
  const contraste = useMemo(
    () => (etpHargreaves_mm !== null && extremos ? contrastarEtp(etpHargreaves_mm, extremos.et0_anual_mm, viento_ms, rh_pct) : null),
    [etpHargreaves_mm, extremos, viento_ms, rh_pct],
  );
  // La misma verificación que la de la ETP, sobre la lluvia. Hace más falta
  // todavía: la de la ETP compara dos números que se muestran, y esta compara
  // dos que además se CALCULAN con, cada uno en la mitad de la app.
  const contPrecip = useMemo(
    () => (precipClimatologia_mm !== null && extremos
      ? contrastarPrecip(precipClimatologia_mm, extremos.precip_anual.media_mm, precipCalibrada)
      : null),
    [precipClimatologia_mm, extremos, precipCalibrada],
  );
  const lluviasDiscrepan = contPrecip !== null
    && Math.abs(contPrecip.dif_pct) > DIF_PRECIP_SIGNIFICATIVA_PCT;

  if (!extremos) {
    return (
      <div className="bg-moss-500/5 rounded-xl border border-moss-500/20 p-3">
        <div className="flex items-center gap-1.5 mb-1">
          <Scale className="w-3.5 h-3.5 text-moss-700" />
          <p className="text-xs font-semibold text-ink-700">{t('Balance hídrico y variabilidad entre años')}</p>
        </div>
        <p className="text-[11px] text-ink-700/60 leading-snug">
          {t('Calculá primero los extremos (el botón de arriba): el balance se corre año por año sobre esa misma serie diaria, porque el balance del año promedio no es el promedio de los balances.')}
        </p>
      </div>
    );
  }

  if (!dek || !balance || !porAnios || !periodo) {
    return (
      <div className="bg-clay-500/5 rounded-xl border border-clay-500/20 p-3">
        <div className="flex items-center gap-1.5 mb-1">
          <Scale className="w-3.5 h-3.5 text-clay-700" />
          <p className="text-xs font-semibold text-ink-700">{t('Balance hídrico y variabilidad entre años')}</p>
        </div>
        <p className="text-[11px] text-ink-700/70 leading-snug">
          {t('Esta serie se descargó antes de que el balance existiera y no trae los datos por década. Volvé a calcular los extremos para que aparezca.')}
        </p>
      </div>
    );
  }

  const maxBarra = Math.max(...balance.meses.map(m => Math.max(m.etp_mm, m.precip_mm)), 1);

  return (
    <div className="bg-white rounded-xl border border-bone-200 overflow-hidden">
      <div className="px-3 py-2 bg-moss-800 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Scale className="w-3.5 h-3.5 text-bone-200" />
          <p className="text-[11px] font-bold text-bone-50 uppercase tracking-wide">{t('Balance hídrico del suelo')}</p>
        </div>
        <p className="text-[9px] font-mono text-bone-300">
          {t('{anios} años', { anios: porAnios.anios })} · {dek.anios[0]}–{dek.anios[dek.anios.length - 1]}
        </p>
      </div>

      <div className="p-3 space-y-3">
        {/* La discrepancia va ANTES de los números y a la vista, no detrás de
            «por qué»: lo que sigue está calculado con una lluvia distinta de la
            que el panel de arriba imprime como la del predio. El desarrollo
            completo —cuál conviene para qué— sí va en «por qué». */}
        {lluviasDiscrepan && contPrecip && (
          <div className="rounded-lg bg-sun-300/15 border border-sun-300/60 p-2">
            <p className="text-[10px] text-ink-800 leading-snug">
              <b>{t('Esto corre sobre otra lluvia que el panel de arriba.')}</b>{' '}
              {tr('La climatología del predio da *{clim} mm/año* y la serie diaria de este balance, *{serie} mm/año*: *{dif} % de diferencia*. Son dos fuentes para el mismo punto. La aridez, la receptividad y la captación usan la primera; el período de crecimiento y las lluvias dependientes de acá, la segunda.',
                  { clim: n0(contPrecip.climatologia_mm), serie: n0(contPrecip.serie_mm),
                    dif: n0(Math.abs(contPrecip.dif_pct)) }, mono)}
            </p>
          </div>
        )}

        {/* ── El año que no es el promedio ── */}
        <div>
          <p className="text-[11px] font-semibold text-ink-700 mb-1.5">
            {t('Déficit y excedente: el año promedio contra los años')}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {/* Las clases van escritas enteras y no armadas con una variable:
                Tailwind lee el código fuente, así que una clase interpolada no
                genera CSS y el recuadro sale sin color ni borde.

                Y el `key` va con el castellano, no con el rótulo traducido: la
                identidad de la fila no cambia con el idioma. */}
            {([
              ['Déficit', porAnios.deficit, porAnios.anioPromedio.deficit_mm, porAnios.brecha_deficit_mm,
               'rounded-lg p-2 bg-clay-500/8 border border-clay-500/20', 'font-mono text-sm font-bold text-clay-800'],
              ['Excedente', porAnios.excedente, porAnios.anioPromedio.excedente_mm, porAnios.brecha_excedente_mm,
               'rounded-lg p-2 bg-water-500/8 border border-water-500/20', 'font-mono text-sm font-bold text-water-800'],
            ] as const).map(([rotulo, q, promedio, brecha, claseCaja, claseNumero]) => (
              <div key={rotulo} className={claseCaja}>
                <p className="text-[9px] uppercase text-ink-700/55 tracking-wide">{t(rotulo)}</p>
                <p className={claseNumero}>{n0(q.p50)} mm</p>
                <p className="text-[9px] text-ink-700/55 font-mono">
                  {t('{p10}–{p90} entre el año de cada diez', { p10: n0(q.p10), p90: n0(q.p90) })}
                </p>
                <p className="text-[9px] text-ink-700/70 mt-1 leading-tight">
                  {tr('El año promedio dice *{promedio}*', { promedio: n0(promedio) }, mono)}
                  {Math.abs(brecha) >= 5 && <> · {tr('esconde *{brecha} mm*', { brecha: n0(Math.abs(brecha)) }, mono)}</>}
                </p>
              </div>
            ))}
          </div>
          <p className="text-[9px] text-ink-700/50 mt-1.5 leading-tight">
            {t('Mismo clima y misma lluvia media: {serie} mm/año contra {promedio} del año promedio. Lo que cambia es que acá los años existen de a uno. El año arranca en {mes} y no en enero, para que la temporada seca entre entera en un año.',
               { serie: n0(porAnios.precip.media), promedio: n0(porAnios.anioPromedio.precip_mm),
                 mes: t(MESES_CORTOS[porAnios.mesInicio] ?? '') })}
          </p>
        </div>

        {/* ── La forma del año ── */}
        <div className="border-t border-bone-200 pt-2">
          <p className="text-[11px] font-semibold text-ink-700 mb-1">
            {t('La forma del año promedio (mm por mes)')}
          </p>
          <div className="flex items-stretch gap-0.5" style={{ height: 56 }}>
            {balance.meses.map(m => {
              const h = (v: number) => `${(v / maxBarra) * 100}%`;
              return (
                <div
                  key={m.mesIndex}
                  className="flex-1 flex flex-col justify-end gap-px"
                  title={t('{mes}: ETR {etr} · déficit {deficit} · excedente {excedente} · reserva {reserva} mm', {
                    mes:       t(MESES_CORTOS[m.mesIndex] ?? ''),
                    etr:       n1(m.etr_mm),
                    deficit:   n1(m.deficit_mm),
                    excedente: n1(m.excedente_mm),
                    reserva:   n1(m.almacenaje_mm),
                  })}
                >
                  {m.excedente_mm > 0 && <div className="w-full bg-water-500 rounded-t-sm" style={{ height: h(m.excedente_mm) }} />}
                  {m.deficit_mm > 0 && <div className="w-full bg-clay-500/80" style={{ height: h(m.deficit_mm) }} />}
                  <div className="w-full bg-moss-500/80" style={{ height: h(m.etr_mm) }} />
                </div>
              );
            })}
          </div>
          <div className="flex mt-0.5">
            {balance.meses.map(m => (
              <div key={m.mesIndex} className="flex-1 text-center">
                {/* La inicial sale del mes YA traducido: en portugués no son
                    las mismas doce letras. */}
                <span className="text-[9px] text-ink-700/50">{t(MESES_CORTOS[m.mesIndex] ?? '').slice(0, 1).toUpperCase()}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-[9px] text-ink-700/60 mt-1">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-moss-500/80 inline-block" />{t('Lo que se evaporó de verdad')}</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-clay-500/80 inline-block" />{t('Déficit (ETP − ETR)')}</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-water-500 inline-block" />{t('Excedente')}</span>
          </div>
          <p className="text-[9px] text-ink-700/50 mt-1 leading-tight">
            {t('Reserva del suelo al cierre de cada mes, en mm:')}{' '}
            <span className="font-mono">{balance.meses.map(m => n0(m.almacenaje_mm)).join(' · ')}</span>.{' '}
            {/* Singular y plural como dos oraciones enteras: un plural armado
                con una concatenación no se puede traducir a un idioma que lo
                resuelva en otro lugar de la frase. */}
            {balance.ciclos === 1
              ? t('Convergió en 1 vuelta al año.')
              : t('Convergió en {ciclos} vueltas al año.', { ciclos: balance.ciclos })}
          </p>
        </div>

        {/* ── Período de crecimiento ── */}
        <div className="border-t border-bone-200 pt-2">
          <div className="flex items-center gap-1 mb-1 text-moss-700">
            <Sprout className="w-3 h-3" />
            <p className="text-[11px] font-semibold">{t('Cuándo se puede sembrar')}</p>
          </div>
          <div className="flex items-baseline gap-2">
            <p className="font-mono text-sm font-bold text-moss-800">{t('{dias} días', { dias: periodo.dias })}</p>
            <p className="text-[10px] text-ink-700/70">{t(periodo.regimen)}</p>
          </div>
          {periodo.tramos.length > 0 ? (
            <ul className="mt-1 space-y-0.5 text-[10px] text-ink-700/80">
              {/* El tramo se llama `tramo` y no `t`: el traductor se llama así,
                  y es el mismo tropiezo que ya hubo dos veces en esta fase. */}
              {periodo.tramos.map((tramo, i) => (
                <li key={i} className="font-mono">
                  {fecha(tramo.desde_dekada)} → {fecha(tramo.hasta_dekada)}{' '}
                  <span className="text-ink-700/50">({t('{dias} días', { dias: tramo.dias })})</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-[10px] text-ink-700/70 mt-1">
              {t('Sin período de crecimiento de secano: la lluvia nunca llega a la mitad de la demanda.')}
            </p>
          )}
          {periodo.dif_criterios_dekadas !== null && periodo.dif_criterios_dekadas !== 0 && (
            <p className="text-[9px] text-ink-700/55 mt-1 leading-tight">
              {/* Cuatro oraciones enteras y no una armada con pedazos: el plural
                  y la dirección caen en lugares distintos según el idioma, y un
                  fragmento no se puede traducir solo. */}
              {Math.abs(periodo.dif_criterios_dekadas) === 1
                ? (periodo.dif_criterios_dekadas > 0
                  ? t('El criterio de 1983 (lluvia ≥ media ETP) arrancaría el {fecha}, o sea 1 década más tarde que el vigente. Son dos criterios publicados de FAO sobre esta misma serie.', { fecha: fecha(periodo.inicio_fao52!) })
                  : t('El criterio de 1983 (lluvia ≥ media ETP) arrancaría el {fecha}, o sea 1 década más temprano que el vigente. Son dos criterios publicados de FAO sobre esta misma serie.', { fecha: fecha(periodo.inicio_fao52!) }))
                : (periodo.dif_criterios_dekadas > 0
                  ? t('El criterio de 1983 (lluvia ≥ media ETP) arrancaría el {fecha}, o sea {cuantas} décadas más tarde que el vigente. Son dos criterios publicados de FAO sobre esta misma serie.', { fecha: fecha(periodo.inicio_fao52!), cuantas: Math.abs(periodo.dif_criterios_dekadas) })
                  : t('El criterio de 1983 (lluvia ≥ media ETP) arrancaría el {fecha}, o sea {cuantas} décadas más temprano que el vigente. Son dos criterios publicados de FAO sobre esta misma serie.', { fecha: fecha(periodo.inicio_fao52!), cuantas: Math.abs(periodo.dif_criterios_dekadas) }))}
            </p>
          )}
          {periodoRef && periodoRef.dias !== periodo.dias && (
            <p className="text-[9px] text-ink-700/55 mt-1 leading-tight">
              {tr('Con el suelo de referencia de los mapas globales ({ref} mm) serían *{dias} días* y régimen {regimen}. La diferencia es el suelo de este predio, que el mapa no conoce.',
                  { ref: AWC_REFERENCIA_GAEZ_MM, dias: periodoRef.dias,
                    regimen: t(periodoRef.regimen).toLowerCase() }, mono)}
            </p>
          )}
        </div>

        {/* ── Lluvia con chance de ocurrencia ── */}
        {lluvias.length > 0 && (
          <div className="border-t border-bone-200 pt-2">
            <div className="flex items-center gap-1 mb-1 text-water-700">
              <Droplets className="w-3 h-3" />
              <p className="text-[11px] font-semibold">{t('Con qué lluvia conviene dimensionar')}</p>
            </div>
            <div className="grid grid-cols-4 gap-1">
              {lluvias.map(l => (
                <div key={l.chance_pct} className="bg-water-500/8 rounded-lg py-1.5 text-center" title={t(l.para)}>
                  <p className="text-[9px] text-ink-700/60">{t('{pct} % chance', { pct: l.chance_pct })}</p>
                  <p className="font-mono text-xs font-bold text-water-800">{l.mm === null ? '—' : `${n0(l.mm)} mm`}</p>
                </div>
              ))}
            </div>
            <p className="text-[9px] text-ink-700/50 mt-1 leading-tight">
              {tr('El 80 % de chance es un número *chico*: es la lluvia que se iguala o supera en cuatro años de cada cinco. La media anual ({media} mm) se supera en menos de la mitad de los años, así que dimensionar con la media deja el proyecto corto la mitad del tiempo.',
                  { media: n0(porAnios.precip.media) })}
            </p>
          </div>
        )}

        {/* ── Las dos reglas ── */}
        {reglas && (
          <div className="border-t border-bone-200 pt-2">
            <p className="text-[11px] font-semibold text-ink-700 mb-1">{t('Las dos reglas publicadas')}</p>
            <div className="grid grid-cols-2 gap-2 text-center">
              {/* Los dos rótulos no se traducen: uno es un apellido y el otro
                  una cita con un número adentro. */}
              {([
                ['Thornthwaite-Mather', reglas.thornthwaite, 'thornthwaite'],
                [`FAO-56 (p = ${n1(FRAC_AGOTAMIENTO_FAO56).replace('.', ',')})`, reglas.fao56, 'fao56'],
              ] as const).map(([rotulo, b, id]) => (
                <button
                  key={id}
                  onClick={() => setRegla(id)}
                  className={`rounded-lg p-2 border text-left transition-colors ${
                    regla === id ? 'bg-ink-950 border-ink-950 text-bone-50' : 'bg-bone-50 border-bone-200 hover:border-ink-700/30'
                  }`}
                >
                  <p className="text-[9px] uppercase tracking-wide opacity-70">{rotulo}</p>
                  <p className="font-mono text-xs font-bold">{t('{mm} mm de déficit', { mm: n0(b.deficit_mm) })}</p>
                  <p className="text-[9px] opacity-60 font-mono">{t('{mm} mm de excedente', { mm: n0(b.excedente_mm) })}</p>
                </button>
              ))}
            </div>
            <p className="text-[9px] text-ink-700/55 mt-1 leading-tight">
              {reglas.factor_deficit !== null && reglas.factor_deficit > 1.2
                ? <>{tr('Difieren por un factor *{factor}*.', { factor: n1(reglas.factor_deficit).replace('.', ',') })} </>
                : <>{t('Acá las dos casi coinciden.')} </>}
              {aviso(reglas.porque)}
            </p>
          </div>
        )}

        {/* ── El agua útil del suelo ── */}
        <div className="border-t border-bone-200 pt-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1 text-ink-700">
              <Gauge className="w-3 h-3" />
              <p className="text-[11px] font-semibold">{t('Agua útil del suelo')}</p>
            </div>
            <div className="flex items-center gap-1">
              <input
                type="number" min={0} max={600} step={10}
                value={Math.round(awc)}
                onChange={e => setAwcManual(e.target.value === '' ? null : Math.max(0, Number(e.target.value)))}
                className="w-16 px-1.5 py-0.5 text-right font-mono text-[11px] border border-bone-300 rounded"
              />
              <span className="text-[10px] text-ink-700/60">mm</span>
            </div>
          </div>
          <p className="text-[9px] text-ink-700/55 mt-1 leading-tight">
            {t('{origen}. Es el número que más mueve el resultado: con un suelo más profundo el déficit baja, el excedente baja y la temporada se estira.',
               { origen: origenAwc })}
            {awcManual !== null && awcSuelo !== null && (
              <> <button onClick={() => setAwcManual(null)} className="underline">
                {t('Volver al {mm} mm del panel de suelo', { mm: n0(awcSuelo) })}
              </button>.</>
            )}
          </p>
        </div>

        {/* ── Por qué ── */}
        <button
          onClick={() => setPorQue(v => !v)}
          className="w-full flex items-center justify-center gap-1 pt-1 text-[10px] text-ink-700/60 hover:text-ink-700"
        >
          <Info className="w-3 h-3" />
          {t('Por qué estos números')}
          <ChevronDown className={`w-3 h-3 transition-transform ${porQue ? 'rotate-180' : ''}`} />
        </button>

        {porQue && (
          <div className="space-y-2 text-[9px] text-ink-700/70 leading-relaxed border-t border-bone-200 pt-2">
            {costo && Math.abs(costo.agua_fantasma_mm) >= 1 && (
              <p>
                <b>{t('El suelo que se regala.')}</b>{' '}
                {tr('El balance se itera hasta que la reserva deja de moverse de un año al siguiente. Corrido una sola vez desde capacidad de campo —que es lo que sale de no iterar— inventaría *{fantasma} mm* de evapotranspiración por año y daría un déficit de {sinIterar} mm en vez de {conIterar}.',
                    { fantasma: n0(costo.agua_fantasma_mm),
                      sinIterar: n0(costo.deficit_sin_iterar_mm),
                      conIterar: n0(costo.deficit_mm) }, mono)}
              </p>
            )}
            {contraste && (
              <p>
                <b>{t('Las dos ETP de la app.')}</b>{' '}
                {tr('El panel de clima usa Hargreaves (FAO-56 ec. 52): *{hargreaves} mm/año*. Esta serie trae Penman-Monteith, que usa además viento, humedad y radiación: *{penman} mm/año*. Difieren *{dif} %*. El balance de acá usa la segunda.',
                    { hargreaves: n0(contraste.hargreaves_mm), penman: n0(contraste.penman_mm),
                      dif: n0(Math.abs(contraste.dif_pct)) }, mono)}
                {contraste.sesgo_esperado && <> {aviso(contraste.sesgo_esperado)}</>}
                {contraste.coincide === false && <> {t('Acá el sesgo medido va para el otro lado que el anticipado.')}</>}
              </p>
            )}
            <p>
              <b>{t('La columna «P − ETP» del gráfico de arriba no es esto.')}</b>{' '}
              {t('Es lluvia menos demanda, el primer paso del procedimiento. El déficit es ETP menos lo que el agua del suelo alcanzó a satisfacer, y el excedente es lo que pasó la capacidad del suelo. Un mes con P − ETP muy negativo sobre un suelo lleno puede no tener déficit.')}
            </p>
            <p>{aviso(EXCEDENTE_NO_ES_RECARGA)}</p>
            {[...porAnios.advertencias, ...periodo.advertencias, ...balance.advertencias,
              ...(reglas?.advertencias ?? []), ...(contraste?.advertencias ?? []),
              ...(contPrecip?.advertencias ?? [])].map((a, i) => (
              <p key={i}>{aviso(a)}</p>
            ))}
            <div className="pt-1 border-t border-bone-200 space-y-0.5">
              <p className="font-semibold text-ink-700/80">{t('Fuentes')}</p>
              {/* Las ocho citas no se traducen: una cita traducida deja de
                  poder buscarse, que es para lo único que sirve. */}
              {[FUENTE_TM, FUENTE_USGS_WB, FUENTE_SWB, FUENTE_DOURADO, FUENTE_FAO56, FUENTE_FAO52, FUENTE_GAEZ4, FUENTE_FAO25].map(f => (
                <p key={f} className="text-ink-700/55">· {f}</p>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

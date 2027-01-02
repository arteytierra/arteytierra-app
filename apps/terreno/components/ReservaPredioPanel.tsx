'use client';

/**
 * «¿Alcanza el agua?» — el panel de resumen que cruza todo lo que entra, todo lo
 * que se guarda y todo lo que se gasta.
 *
 * Es el único panel de acequia cuyo trabajo es *no* calcular nada nuevo: la
 * captación la calcula `captacion.ts`, el consumo también, la racha seca
 * `climaExtremos.ts`, la ETP `clima.ts` y el vaciado `reservaPredio.ts`. Lo que
 * hace es ponerlos en la misma pantalla, que es donde la pregunta del dueño del
 * predio existe y donde no estaba.
 *
 * El orden de lectura es deliberado y es el inverso del que tendría un panel de
 * cálculo: primero el veredicto —cuántos días aguanta y si eso alcanza—, después
 * el inventario que lo produjo, y al final los cuatro trimestres. Un panel que
 * abre con una tabla de fuentes obliga a cargar seis campos para recién entonces
 * enterarse de qué pregunta estaba contestando.
 */

import { formatearDecimales, formatearNumero } from '@arteytierra/i18n/numeros';
import { useMemo, useState } from 'react';
import {
  ChevronDown, Droplets, Info, Plus, Trash2, TriangleAlert, Waves,
} from 'lucide-react';
import type { DatosClima } from '@/lib/clima';
import type { Extremos } from '@/lib/climaExtremos';
import type { CaptacionSnapshot } from '@/lib/captacion';
import { MESES_POR_TRIMESTRE } from '@/lib/estaciones';
import {
  ROTULO_ORIGEN, contrastarRed, mesAbr, reunirDemandas, reunirFuentes,
} from '@/lib/balanceAgua';
import type { Rodeo } from '@/lib/rodeo';
import type { RiegoResumen } from '@/lib/riego';
import type { RedAguaResumen } from '@/lib/hidraulica';
import type { RepresaGuardada } from '@/lib/represasGuardadas';
import type { ElementoAguada } from '@/lib/aguadas';
import {
  ESCENARIOS_RACHA, FUENTE_AH590_RESERVA, FUENTE_FAO56_ESPEJO, FUENTE_RACHA,
  TIPOS_FUENTE, etpCritica, nuevaFuenteDefault, rachaDeDiseno, resumenReserva,
  volumenUtil_m3,
  type EscenarioRacha, type FuenteAgua, type ReservaSnapshot, type TipoFuente,
} from '@/lib/reservaPredio';
import { Cautela } from './Cautela';
import { EntradaNumero } from './EntradaNumero';
import { avisoGuardado } from '@/lib/aviso';
import { useLocale, useOracion, useTextos, useTextosRicos } from '@/lib/contextoIdioma';
import type { Locale } from '@arteytierra/i18n/config';

interface Props {
  clima:     DatosClima | null;
  extremos:  Extremos | null;
  captacion: CaptacionSnapshot | null;
  /** El rodeo del predio, que es quien manda en el agua de la hacienda. */
  rodeo?:    Rodeo | null;
  /** El riego calculado mes a mes, que manda sobre la fila «huerta». */
  riego?:    RiegoResumen | null;
  /** La traza de agua, para cruzar el caño contra el día pico. */
  red?:      RedAguaResumen | null;
  /** Las represas ya dimensionadas, para traerlas al inventario. */
  represas?: readonly RepresaGuardada[] | null;
  /** Los marcadores del plano: se cuentan, no se convierten. */
  aguadas?:  readonly ElementoAguada[] | null;
  snapshotInicial?: ReservaSnapshot | null;
  onSnapshot?: (s: ReservaSnapshot | null) => void;
  /** Para mandar al usuario a traer lo que falta. */
  onIrAClima?: () => void;
  onIrACaptacion?: () => void;
}

const n0 = (x: number, locale: Locale) => formatearNumero(Math.round(x), locale);
const n1 = (x: number, locale: Locale) => formatearDecimales(Math.round(x * 10) / 10, 1, locale);

/** Los tipos agrupados, para que el selector no sea una lista de nueve. */
// Los títulos se traducen donde se dibujan, igual que los nueve tipos: esta
// tabla está declarada en el guardia como bloque indirecto.
const GRUPOS: ReadonlyArray<{ titulo: string; tipos: readonly TipoFuente[] }> = [
  { titulo: 'Almacenaje al aire',  tipos: ['represa', 'tajamar', 'aguada'] },
  { titulo: 'Almacenaje cerrado',  tipos: ['cisterna', 'ecocisterna', 'tanque'] },
  { titulo: 'Caudal',              tipos: ['naciente', 'vertiente', 'pozo'] },
];

function NumeroCampo({ label, valor, sufijo, onCambio, paso = 1 }: {
  label: string; valor: number; sufijo: string; onCambio: (v: number) => void; paso?: number;
}) {
  return (
    <label className="flex flex-col gap-0.5 min-w-0">
      <span className="text-[9px] uppercase text-ink-700/75 tracking-wide truncate">{label}</span>
      <span className="flex items-baseline gap-1">
        <EntradaNumero
          valor={Number.isFinite(valor) ? valor : 0} min={0} paso={paso}
          alCambiar={n => onCambio(Math.max(0, n ?? 0))}
          className="w-full min-w-0 text-[11px] font-mono rounded border border-bone-300 px-1.5 py-1 focus:border-water-500 focus:outline-none"
        />
        <span className="text-[9px] text-ink-700/75 shrink-0">{sufijo}</span>
      </span>
    </label>
  );
}

export function ReservaPredioPanel({
  clima, extremos, captacion, rodeo, riego, red, represas, aguadas,
  snapshotInicial, onSnapshot, onIrAClima, onIrACaptacion,
}: Props) {
  const locale = useLocale();
  const t  = useTextos();
  const tr = useTextosRicos();
  const oracion = useOracion();
  const [fuentes, setFuentes] = useState<FuenteAgua[]>(() => snapshotInicial?.fuentes ?? []);
  const [escenario, setEscenario] = useState<EscenarioRacha>(() => snapshotInicial?.escenario ?? 'seco');
  const [abierta, setAbierta] = useState<string | null>(null);
  const [porQue, setPorQue] = useState(false);
  const [verSerie, setVerSerie] = useState(false);

  /** Toda mutación pasa por acá, así el snapshot nunca se olvida de emitirse. */
  const aplicar = (fs: FuenteAgua[], esc: EscenarioRacha = escenario) => {
    setFuentes(fs);
    setEscenario(esc);
    onSnapshot?.(fs.length > 0 ? { fuentes: fs, escenario: esc } : null);
  };

  const etp = useMemo(() => etpCritica(clima?.meses ?? null), [clima]);
  const racha = useMemo(() => rachaDeDiseno(extremos?.sequia ?? null, escenario), [extremos, escenario]);

  // La demanda ya no sale de una sola pestaña: se reúne de todas y se
  // reconcilia, para que las mismas vacas no se cuenten dos veces. Ver
  // `lib/balanceAgua.ts`.
  const demanda = useMemo(() => reunirDemandas({
    captacion,
    rodeo,
    tmean_c: clima?.meses.map(m => m.tmean_c) ?? null,
    riego,
  }), [captacion, rodeo, clima, riego]);

  const egresoTrimestral_m3 = useMemo(
    () => MESES_POR_TRIMESTRE.map(meses =>
      meses.reduce((s, mi) => s + (demanda.mensual_m3[mi] ?? 0), 0)),
    [demanda],
  );

  const contRed = useMemo(
    () => contrastarRed(red, demanda.pico_l_dia),
    [red, demanda.pico_l_dia],
  );

  const delPredio = useMemo(
    () => reunirFuentes({ represas, aguadas, yaCargadas: fuentes }),
    [represas, aguadas, fuentes],
  );

  const r = useMemo(() => resumenReserva({
    fuentes,
    // El PICO y no el promedio: una racha seca cae en la seca, que es cuando
    // el riego está al máximo y la hacienda toma más.
    demanda_l_dia: demanda.pico_l_dia,
    etp_mm_dia: etp?.mm_dia ?? 0,
    racha,
    trimestresCaptacion: captacion?.resultado?.balance_trimestral ?? null,
    egresoTrimestral_m3,
  }), [fuentes, demanda.pico_l_dia, etp, racha, captacion, egresoTrimestral_m3]);

  const v = r.gastandoEspejo;

  return (
    <div className="space-y-3">
      {/* ── El veredicto ── */}
      <div className="bg-white rounded-xl border border-bone-200 overflow-hidden">
        <div className="px-3 py-2 bg-water-800 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Droplets className="w-3.5 h-3.5 text-bone-200" />
            <p className="text-[11px] font-bold text-bone-50 uppercase tracking-wide">{t('¿Alcanza el agua?')}</p>
          </div>
          {racha && (
            <p className="text-[9px] font-mono text-bone-300">{t('racha de {dias} días', { dias: racha.dias })}</p>
          )}
        </div>

        <div className="p-3 space-y-3">
          {racha && v.dias !== null ? (
            <div>
              <div className={v.aguanta
                ? 'rounded-lg p-2.5 bg-moss-500/10 border border-moss-500/25'
                : 'rounded-lg p-2.5 bg-clay-500/10 border border-clay-500/25'}>
                <p className="text-[11px] font-semibold text-ink-700 leading-snug">
                  {v.aguanta
                    ? (v.llegoAlTope
                      ? tr('La reserva aguanta los *{racha} días* de racha seca y bastante más.', {
                        racha: racha.dias,
                      }, texto => <b className="font-mono">{texto}</b>)
                      : tr('La reserva aguanta los *{racha} días* de racha seca y da para *{dias} días*.', {
                        racha: racha.dias, dias: v.dias,
                      }, texto => <b className="font-mono">{texto}</b>))
                    : (v.dias === 1
                      ? tr('La reserva aguanta *1 día* y la racha seca de este predio es de *{racha}*.', {
                        racha: racha.dias,
                      }, texto => <b className="font-mono">{texto}</b>)
                      : tr('La reserva aguanta *{dias} días* y la racha seca de este predio es de *{racha}*.', {
                        dias: v.dias, racha: racha.dias,
                      }, texto => <b className="font-mono">{texto}</b>))}
                </p>
                {!v.aguanta && (
                  <p className="text-[10px] text-clay-800 mt-0.5 leading-snug">
                    {t('Faltan {dias} días de reserva. Eso se cubre con más volumen, con menos espejo por metro cúbico —un vaso más hondo pierde menos— o bajando la demanda del período seco.', {
                      dias: racha.dias - (v.dias ?? 0),
                    })}
                  </p>
                )}
                {v.aguanta && v.queda_al_final_m3 != null && (
                  <p className="text-[10px] text-ink-700/65 mt-0.5 leading-snug">
                    {tr('Al terminar la racha quedarían *{m3} m³* útiles.', {
                      m3: n1(v.queda_al_final_m3, locale),
                    }, texto => <b className="font-mono">{texto}</b>)}
                  </p>
                )}
              </div>

              {/* El número que la cuenta ingenua deja afuera. */}
              {v.perdida_dia1_m3 > 0 && (
                <div className="mt-2 grid grid-cols-3 gap-2">
                  <div className="rounded-lg p-2 bg-bone-100 border border-bone-300">
                    <p className="text-[9px] uppercase text-ink-700/75 tracking-wide">{t('Se consume')}</p>
                    <p className="font-mono text-sm font-bold text-ink-700">{n1(r.demanda_m3_dia, locale)}</p>
                    <p className="text-[9px] text-ink-700/75">{t('m³ el día pico')}</p>
                  </div>
                  <div className="rounded-lg p-2 bg-clay-500/10 border border-clay-500/20">
                    <p className="text-[9px] uppercase text-ink-700/75 tracking-wide">{t('Se pierde')}</p>
                    <p className="font-mono text-sm font-bold text-clay-800">{n1(v.perdida_dia1_m3, locale)}</p>
                    <p className="text-[9px] text-ink-700/75">{t('m³ el primer día')}</p>
                  </div>
                  <div className="rounded-lg p-2 bg-moss-500/10 border border-moss-500/20">
                    <p className="text-[9px] uppercase text-ink-700/75 tracking-wide">{t('Entra firme')}</p>
                    <p className="font-mono text-sm font-bold text-moss-800">{n1(r.caudal_firme_m3_dia, locale)}</p>
                    <p className="text-[9px] text-ink-700/75">{t('m³ por día')}</p>
                  </div>
                </div>
              )}

              {v.perdida_dia1_m3 > r.demanda_m3_dia && r.demanda_m3_dia > 0 && (
                <p className="text-[10px] text-clay-800 leading-snug mt-1.5 flex gap-1">
                  <TriangleAlert className="w-3 h-3 shrink-0 mt-px" />
                  <span>
                    {t('El espejo pierde más de lo que consume todo el predio. Acá la autonomía no se arregla gastando menos: se arregla tapando la reserva o haciéndola más honda.')}
                  </span>
                </p>
              )}

              <Cautela claim={t('La autonomía no es el volumen dividido por el consumo.')}>
                {tr('Dividir los *{util} m³* útiles por los *{demanda} m³* que se consumen por día daría *{ingenua} días*, y es optimista: deja afuera la evaporación del espejo y la infiltración del vaso, que son superficie por lámina y no dependen de cuánta agua haya debajo.', {
                  util:    n1(r.util_m3, locale),
                  demanda: n1(r.demanda_m3_dia, locale),
                  ingenua: r.demanda_m3_dia > 0 ? n0(r.util_m3 / r.demanda_m3_dia, locale) : '—',
                }, texto => <b className="font-mono">{texto}</b>)}{' '}
                {etp
                  ? tr('Con *{espejo} m²* de espejo al aire y la ETP de {mes}, el primer día se van *{perdida} m³* sin que nadie abra una canilla.', {
                    espejo: n0(r.espejo_total_m2, locale), mes: t(etp.mes),
                    perdida: n1(v.perdida_dia1_m3, locale),
                  }, texto => <b className="font-mono">{texto}</b>)
                  : tr('Con *{espejo} m²* de espejo al aire, el primer día se van *{perdida} m³* sin que nadie abra una canilla.', {
                    espejo: n0(r.espejo_total_m2, locale), perdida: n1(v.perdida_dia1_m3, locale),
                  }, texto => <b className="font-mono">{texto}</b>)}{' '}
                {t('La pérdida baja a medida que el espejo se encoge, y por eso la cuenta va día por día.')}
              </Cautela>

              {r.dias_por_el_orden != null && r.dias_por_el_orden !== 0 && (
                <Cautela claim={Math.abs(r.dias_por_el_orden) === 1
                  ? t('Gastar primero la reserva al aire da 1 día más, con la misma agua.')
                  : t('Gastar primero la reserva al aire da {dias} días más, con la misma agua.', {
                    dias: Math.abs(r.dias_por_el_orden),
                  })}>
                  {tr('El litro que queda en una represa abierta se evapora en parte; el que queda en una cisterna, no. Así que el orden de uso cambia el resultado sin cambiar el agua: gastando primero el espejo aguanta *{abierto}* días y guardándolo para el final, *{cerrado}*. La cuenta de arriba usa el orden que rinde más, así que supone que el manejo se hace así.', {
                    abierto: v.dias ?? '—', cerrado: r.gastandoCerrado.dias ?? '—',
                  }, texto => <b className="font-mono">{texto}</b>)}
                </Cautela>
              )}

              {v.serie.length > 0 && (
                <>
                  <button
                    onClick={() => setVerSerie(s => !s)}
                    className="text-[10px] text-water-600 hover:underline font-semibold"
                  >
                    {verSerie ? t('Ocultar el vaciado día por día') : t('Ver el vaciado día por día')}
                  </button>
                  {verSerie && (
                    <div className="overflow-x-auto mt-1 rounded-lg border border-bone-200">
                      <table className="w-full text-[9px]">
                        <thead className="bg-bone-100">
                          <tr className="text-ink-700/60 text-left">
                            <th className="px-1.5 py-1 font-semibold">{t('Día')}</th>
                            <th className="px-1.5 py-1 font-semibold">{t('Queda')}</th>
                            <th className="px-1.5 py-1 font-semibold">{t('Evap.')}</th>
                            <th className="px-1.5 py-1 font-semibold">{t('Infiltr.')}</th>
                            <th className="px-1.5 py-1 font-semibold">{t('Consumo')}</th>
                          </tr>
                        </thead>
                        <tbody className="font-mono">
                          {v.serie.slice(0, Math.max(racha.dias + 2, 10)).map(d => (
                            <tr key={d.dia} className={d.falto ? 'bg-clay-500/10' : 'border-t border-bone-200'}>
                              <td className="px-1.5 py-0.5">{d.dia}</td>
                              <td className="px-1.5 py-0.5">{n1(d.queda_m3, locale)}</td>
                              <td className="px-1.5 py-0.5 text-ink-700/60">{n1(d.evaporado_m3, locale)}</td>
                              <td className="px-1.5 py-0.5 text-ink-700/60">{n1(d.infiltrado_m3, locale)}</td>
                              <td className="px-1.5 py-0.5">{n1(d.consumido_m3, locale)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </>
              )}
            </div>
          ) : (
            <p className="text-[11px] text-ink-700/65 leading-snug">
              {fuentes.length === 0
                ? t('Cargá abajo las fuentes de agua del predio —las represas que ya diseñaste, las cisternas, y las nacientes o pozos con su caudal— y acá aparece cuántos días aguantan la racha seca de este lugar.')
                : v.dias === null
                  ? t('No hay demanda declarada ni pérdidas, así que la autonomía no es un número grande: es una pregunta sin plantear. Cargá los consumos en Captación.')
                  : t('Falta la racha seca medida. Traé los extremos climáticos desde Clima.')}
            </p>
          )}

          {/* El período de diseño */}
          <div className="border-t border-bone-200 pt-2">
            <p className="text-[10px] font-semibold text-ink-700 mb-1">
              {t('¿Contra qué racha seca se compara?')}
            </p>
            <div className="flex flex-wrap gap-1">
              {(['tipico', 'seco', 'peor'] as const).map(k => {
                const dias = rachaDeDiseno(extremos?.sequia ?? null, k)?.dias ?? null;
                return (
                  <button
                    key={k}
                    onClick={() => aplicar(fuentes, k)}
                    disabled={dias === null}
                    className={escenario === k
                      ? 'text-[9px] px-1.5 py-0.5 rounded border font-medium bg-water-500/15 text-water-800 border-water-500/40'
                      : 'text-[9px] px-1.5 py-0.5 rounded border font-medium bg-white text-ink-700/75 border-bone-300 hover:border-bone-400 disabled:opacity-40'}
                  >
                    {t(ESCENARIOS_RACHA[k].rotulo)}{dias !== null && <> · {dias} d</>}
                  </button>
                );
              })}
            </div>
            {racha && (
              <p className="text-[9px] text-ink-700/75 mt-1 leading-snug">{t(racha.lectura)}</p>
            )}
          </div>
        </div>
      </div>

      {/* ── Lo que ya está cargado en otros paneles ──
          Jonatan, 10/10/2026: «cuando la abre debería tener toda la data de los
          paneles anteriores precargada y ahí ver la unificación de todos los
          sistemas de captación de agua y todas las necesidades de
          abastecimiento». Esto es eso, y la parte que no se ve es la que más
          importa: los aportes que NO suman porque otra pestaña ya los cuenta
          mejor quedan listados igual, con el motivo. */}
      <div className="bg-white rounded-xl border border-bone-200 overflow-hidden">
        <div className="px-3 py-2 bg-bone-100 border-b border-bone-200 flex items-center justify-between">
          <p className="text-[11px] font-semibold text-ink-700">{t('Lo que el predio consume')}</p>
          <p className="text-[9px] font-mono text-ink-700/75">
            {t('{total} L/día · pico {pico}', {
              total: n0(demanda.total_l_dia, locale), pico: n0(demanda.pico_l_dia, locale),
            })}
          </p>
        </div>

        <div className="p-3 space-y-2">
          {demanda.aportes.length === 0 ? (
            <p className="text-[10px] text-ink-700/65 leading-snug">
              {tr('Todavía no hay ningún consumo declarado. Sale solo de tres lados: los consumos de *{captacion}*, el rodeo de *{produccion}* y la lámina de *{riego}*. Lo que cargues allá aparece acá sin volver a escribirlo.', {
                captacion: t('Captación'), produccion: t('Producción'), riego: t('Riego'),
              }, texto => <b>{texto}</b>)}
            </p>
          ) : (
            <div className="space-y-1">
              {demanda.aportes.map(ap => (
                <div key={ap.id}
                  className={`rounded-lg border px-2 py-1.5 ${ap.descartado
                    ? 'border-bone-200 bg-bone-50'
                    : 'border-bone-200 bg-white'}`}>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className={`text-[10px] min-w-0 truncate ${ap.descartado
                      ? 'text-ink-700/40 line-through'
                      : 'font-semibold text-ink-700'}`}>
                      {oracion(avisoGuardado(ap.rotulo))}
                    </span>
                    <span className={`font-mono text-[10px] shrink-0 ${ap.descartado
                      ? 'text-ink-700/35 line-through'
                      : 'text-ink-900'}`}>
                      {t('{litros} L/día', { litros: n0(ap.l_dia, locale) })}
                    </span>
                  </div>
                  <p className="text-[9px] text-ink-700/75">
                    {t(ROTULO_ORIGEN[ap.origen])}
                    {!ap.descartado && ap.pico_l_dia > ap.l_dia * 1.05 && (
                      <> · {ap.mes_pico !== null
                        ? t('pico {litros} L/día en {mes}', {
                          litros: n0(ap.pico_l_dia, locale), mes: t(mesAbr(ap.mes_pico) ?? ''),
                        })
                        : t('pico {litros} L/día', { litros: n0(ap.pico_l_dia, locale) })}</>
                    )}
                  </p>
                  {ap.descartado && (
                    <p className="text-[9px] text-clay-800 leading-snug mt-0.5">{oracion(ap.descartado)}</p>
                  )}
                </div>
              ))}
            </div>
          )}

          {demanda.advertencias.map((aviso, i) => (
            <p key={i} className="text-[9px] text-ink-700/75 leading-snug flex gap-1">
              <Info className="w-3 h-3 shrink-0 mt-px text-ink-700/40" />
              <span>{oracion(aviso)}</span>
            </p>
          ))}

          {/* El caño, que no es un consumo pero puede ser el cuello. */}
          {contRed && (
            <p className={`text-[9px] leading-snug flex gap-1 ${contRed.estrangula
              ? 'text-clay-800' : 'text-ink-700/60'}`}>
              {contRed.estrangula
                ? <TriangleAlert className="w-3 h-3 shrink-0 mt-px" />
                : <Waves className="w-3 h-3 shrink-0 mt-px text-ink-700/40" />}
              <span>
                <b>{t('La red de servicios.')}</b> {oracion(contRed.lectura)}{' '}
                {t('El caudal de una traza es un caudal de diseño del caño y no un consumo: no se suma a lo de arriba.')}
              </span>
            </p>
          )}

          {/* Las represas ya diseñadas, a un clic. */}
          {delPredio.sugeridas.length > 0 && (
            <div className="rounded-lg border border-water-500/30 bg-water-500/5 px-2 py-1.5">
              <p className="text-[10px] text-ink-800 leading-snug">
                {delPredio.sugeridas.length === 1
                  ? t('Hay 1 represa dimensionada que todavía no está en el inventario de abajo.')
                  : t('Hay {cuantas} represas dimensionadas que todavía no están en el inventario de abajo.', {
                    cuantas: delPredio.sugeridas.length,
                  })}
              </p>
              <button
                onClick={() => aplicar([...fuentes, ...delPredio.sugeridas.map(x => x.fuente)])}
                className="mt-1 text-[10px] px-2 py-1 rounded-lg bg-water-700 hover:bg-water-800 text-bone-50 font-medium transition-colors flex items-center gap-1"
              >
                <Plus className="w-3 h-3" />
                {t('Traer {cuales}', {
                  cuales: delPredio.sugeridas.map(x => x.fuente.nombre).join(', '),
                })}
              </button>
              <p className="text-[9px] text-ink-700/75 leading-snug mt-1">
                {tr('Entra el volumen y el espejo que calculó Represas. El *volumen muerto* hay que ponerlo a mano: es la lámina que no se puede usar y sale de la misma pestaña.',
                  undefined, texto => <b>{texto}</b>)}
              </p>
            </div>
          )}
          {delPredio.advertencias.map((aviso, i) => (
            <p key={i} className="text-[9px] text-ink-700/75 leading-snug flex gap-1">
              <Info className="w-3 h-3 shrink-0 mt-px text-ink-700/40" />
              <span>{oracion(aviso)}</span>
            </p>
          ))}
        </div>
      </div>

      {/* ── El inventario ── */}
      <div className="bg-white rounded-xl border border-bone-200 overflow-hidden">
        <div className="px-3 py-2 bg-bone-100 border-b border-bone-200 flex items-center justify-between">
          <p className="text-[11px] font-semibold text-ink-700">{t('Las fuentes del predio')}</p>
          <p className="text-[9px] font-mono text-ink-700/75">
            {r.muerto_m3 > 0
              ? t('{m3} m³ útiles · {muertos} muertos', { m3: n1(r.util_m3, locale), muertos: n1(r.muerto_m3, locale) })
              : t('{m3} m³ útiles', { m3: n1(r.util_m3, locale) })}
          </p>
        </div>

        <div className="p-3 space-y-2">
          {fuentes.length > 0 && (
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg p-2 bg-water-500/10 border border-water-500/20">
                <p className="text-[9px] uppercase text-ink-700/75 tracking-wide">{t('Al aire')}</p>
                <p className="font-mono text-sm font-bold text-water-800">{n1(r.util_abierto_m3, locale)}</p>
                <p className="text-[9px] text-ink-700/75">{t('m³ útiles · {espejo} m² de espejo', {
                  espejo: n0(r.espejo_total_m2, locale),
                })}</p>
              </div>
              <div className="rounded-lg p-2 bg-moss-500/10 border border-moss-500/20">
                <p className="text-[9px] uppercase text-ink-700/75 tracking-wide">{t('Tapado')}</p>
                <p className="font-mono text-sm font-bold text-moss-800">{n1(r.util_cerrado_m3, locale)}</p>
                <p className="text-[9px] text-ink-700/75">{t('m³ útiles · no evapora')}</p>
              </div>
            </div>
          )}

          <div className="space-y-1">
            {fuentes.map(f => {
              const ficha = TIPOS_FUENTE[f.tipo];
              const open = abierta === f.id;
              const cambiar = (patch: Partial<FuenteAgua>) =>
                aplicar(fuentes.map(x => (x.id === f.id ? { ...x, ...patch } : x)));
              return (
                <div key={f.id} className="rounded-lg border border-bone-200 overflow-hidden">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setAbierta(open ? null : f.id)}
                      className="flex-1 min-w-0 px-2 py-1.5 flex items-center justify-between gap-2 hover:bg-bone-50 text-left"
                    >
                      <span className="min-w-0">
                        <span className="text-[10px] font-semibold text-ink-700 block truncate">{f.nombre}</span>
                        <span className="text-[9px] text-ink-700/75">
                          {t(ficha.label)} ·{' '}
                          {ficha.clase === 'caudal'
                            ? <>{t('{caudal} L/min', { caudal: n1(f.caudal_l_min, locale) })}{!f.medidoEnSeca && <span className="text-clay-800"> · {t('sin medir en la seca')}</span>}</>
                            : <>{ficha.abierta
                              ? t('{m3} m³ útiles · {espejo} m² de espejo', {
                                m3: n1(volumenUtil_m3(f), locale), espejo: n0(f.espejo_m2, locale),
                              })
                              : t('{m3} m³ útiles', { m3: n1(volumenUtil_m3(f), locale) })}</>}
                        </span>
                      </span>
                      <ChevronDown className={`w-3 h-3 text-ink-700/40 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
                    </button>
                    <button
                      onClick={() => aplicar(fuentes.filter(x => x.id !== f.id))}
                      className="px-2 text-ink-700/30 hover:text-clay-700 transition-colors"
                      title={t('Quitar')}
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>

                  {open && (
                    <div className="px-2 pb-2 space-y-2">
                      <label className="flex flex-col gap-0.5">
                        <span className="text-[9px] uppercase text-ink-700/75 tracking-wide">{t('Nombre')}</span>
                        <input
                          type="text" value={f.nombre}
                          onChange={e => cambiar({ nombre: e.target.value })}
                          className="text-[11px] rounded border border-bone-300 px-1.5 py-1 focus:border-water-500 focus:outline-none"
                        />
                      </label>

                      {ficha.clase === 'almacenaje' ? (
                        <div className="grid grid-cols-2 gap-2">
                          <NumeroCampo label={t('Volumen')} sufijo="m³" valor={f.volumen_m3}
                            onCambio={volumen_m3 => cambiar({ volumen_m3 })} />
                          <NumeroCampo label={t('Volumen muerto')} sufijo="m³" valor={f.volumenMuerto_m3}
                            onCambio={volumenMuerto_m3 => cambiar({ volumenMuerto_m3 })} />
                          {ficha.abierta && (
                            <>
                              <NumeroCampo label={t('Espejo')} sufijo="m²" valor={f.espejo_m2}
                                onCambio={espejo_m2 => cambiar({ espejo_m2 })} paso={10} />
                              <NumeroCampo label={t('Infiltración')} sufijo={t('mm/día')} valor={f.infiltracion_mm_dia}
                                onCambio={infiltracion_mm_dia => cambiar({ infiltracion_mm_dia })} paso={0.5} />
                            </>
                          )}
                        </div>
                      ) : (
                        <div className="space-y-1.5">
                          <NumeroCampo label={t('Caudal')} sufijo="L/min" valor={f.caudal_l_min}
                            onCambio={caudal_l_min => cambiar({ caudal_l_min })} paso={0.5} />
                          <label className="flex items-start gap-1.5 text-[10px] text-ink-700/80 leading-snug">
                            <input
                              type="checkbox" checked={f.medidoEnSeca}
                              onChange={e => cambiar({ medidoEnSeca: e.target.checked })}
                              className="w-3 h-3 accent-water-600 mt-0.5 shrink-0"
                            />
                            <span>
                              {tr('Este caudal se midió *en la época seca*. Sin esto no entra en la cuenta de autonomía: lo que da en primavera no dice nada de febrero.',
                                undefined, texto => <b>{texto}</b>)}
                            </span>
                          </label>
                        </div>
                      )}

                      <p className="text-[9px] text-ink-700/75 leading-snug">{t(ficha.nota)}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div>
            <p className="text-[9px] uppercase tracking-wide text-ink-700/75 mb-1">{t('Agregar')}</p>
            {GRUPOS.map(g => (
              <div key={g.titulo} className="mb-1">
                <p className="text-[9px] text-ink-700/75">{t(g.titulo)}</p>
                <div className="flex flex-wrap gap-1 mt-0.5">
                  {g.tipos.map(tipo => (
                    <button
                      key={tipo}
                      onClick={() => aplicar([...fuentes, nuevaFuenteDefault(tipo, t(TIPOS_FUENTE[tipo].label))])}
                      className="text-[9px] px-1.5 py-0.5 rounded border font-medium bg-white text-ink-700/75 border-bone-300 hover:border-water-500 hover:text-water-800 transition-colors flex items-center gap-0.5"
                    >
                      <Plus className="w-2.5 h-2.5" />
                      {t(TIPOS_FUENTE[tipo].label)}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Los cuatro trimestres ── */}
      <div className="bg-white rounded-xl border border-bone-200 overflow-hidden">
        <div className="px-3 py-2 bg-bone-100 border-b border-bone-200">
          <p className="text-[11px] font-semibold text-ink-700">{t('Ingresos y egresos, por trimestre')}</p>
        </div>
        <div className="p-3">
          {r.trimestres.length > 0 ? (
            <>
              <div className="overflow-x-auto rounded-lg border border-bone-200">
                <table className="w-full text-[10px]">
                  <thead className="bg-bone-100">
                    <tr className="text-ink-700/60 text-left">
                      <th className="px-2 py-1 font-semibold">{t('Trimestre')}</th>
                      <th className="px-2 py-1 font-semibold text-right">{t('Lluvia')}</th>
                      <th className="px-2 py-1 font-semibold text-right">{t('Caudal firme')}</th>
                      <th className="px-2 py-1 font-semibold text-right">{t('Egreso')}</th>
                      <th className="px-2 py-1 font-semibold text-right">{t('Balance')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {r.trimestres.map(trimestre => (
                      <tr key={trimestre.nombre} className="border-t border-bone-200">
                        <td className="px-2 py-1">
                          {/* El nombre del trimestre sale de `NOMBRES_SUR` y
                              compañía, declaradas desde la 2d-3. */}
                          <span className="font-semibold text-ink-700">{t(trimestre.nombre)}</span>
                          <span className="text-ink-700/45"> {t(trimestre.meses_label)}</span>
                        </td>
                        <td className="px-2 py-1 text-right font-mono text-ink-700/70">{n1(trimestre.captado_m3, locale)}</td>
                        <td className="px-2 py-1 text-right font-mono text-ink-700/70">{n1(trimestre.caudales_firmes_m3, locale)}</td>
                        <td className="px-2 py-1 text-right font-mono text-ink-700/70">{n1(trimestre.egreso_m3, locale)}</td>
                        <td className={`px-2 py-1 text-right font-mono font-bold ${trimestre.balance_m3 < 0 ? 'text-clay-800' : 'text-moss-800'}`}>
                          {trimestre.balance_m3 > 0 ? '+' : ''}{n1(trimestre.balance_m3, locale)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[9px] text-ink-700/75 mt-1 leading-snug">
                {t('Todo en m³. Un trimestre negativo no es un problema por sí mismo: es lo que la reserva tiene que cubrir, y es exactamente para eso que existe. El problema aparece cuando la suma del año no cierra, o cuando el déficit de un trimestre supera lo guardado.')}
              </p>
              {/* Un saldo positivo grande es casi siempre un caudal, y un caudal
                  que pasa no es agua guardada: lo que no entra en la reserva se
                  va igual. Sin esta línea, una naciente de 4 L/min pintaba los
                  cuatro trimestres en verde con +500 m³ sobre un predio que
                  guarda 570 en total, y el verde se lee como «alcanza». */}
              {r.trimestres.some(q => q.balance_m3 > r.util_m3 && r.util_m3 > 0) && (
                <p className="text-[9px] text-ink-700/75 mt-1 leading-snug">
                  {t('Hay trimestres cuyo saldo positivo supera todo lo que el predio puede guardar ({util} m³). Un caudal que pasa no es agua almacenada: lo que no entra en la reserva sigue de largo, así que ese sobrante no se acumula para el trimestre siguiente. Para aprovecharlo hay que agrandar el almacenaje o usarlo cuando pasa.', {
                    util: n1(r.util_m3, locale),
                  })}
                </p>
              )}
              {r.caudal_declarado_m3_dia > r.caudal_firme_m3_dia && (
                <p className="text-[9px] text-clay-800 mt-1 leading-snug">
                  {t('La columna de caudal cuenta sólo lo medido en la seca. Declarado hay {declarado} m³/día y firme {firme}.', {
                    declarado: n1(r.caudal_declarado_m3_dia, locale),
                    firme:     n1(r.caudal_firme_m3_dia, locale),
                  })}
                </p>
              )}
            </>
          ) : (
            <p className="text-[11px] text-ink-700/65 leading-snug">
              {tr('Los trimestres salen de las superficies y los consumos de *Captación*, que es la pestaña que los tiene. Sin eso acá sólo está la reserva, y falta la mitad de la pregunta.',
                undefined,
                x => onIrACaptacion
                  ? <button onClick={onIrACaptacion} className="text-water-600 hover:underline font-semibold">{x}</button>
                  : <b>{x}</b>)}
            </p>
          )}
        </div>
      </div>

      {/* ── Lo que hay que saber ── */}
      {r.advertencias.length > 0 && (
        <div className="bg-clay-500/5 rounded-xl border border-clay-500/20 p-3">
          <div className="flex items-center gap-1.5 mb-1">
            <TriangleAlert className="w-3.5 h-3.5 text-clay-700" />
            <p className="text-[11px] font-semibold text-ink-700">{t('Lo que hay que saber antes de creerle')}</p>
          </div>
          <ul className="space-y-1">
            {r.advertencias.map((a, i) => (
              <li key={i} className="text-[10px] text-ink-700/75 leading-snug">· {oracion(a)}</li>
            ))}
          </ul>
          {!clima && onIrAClima && (
            <button onClick={onIrAClima} className="text-[10px] text-water-600 hover:underline font-semibold mt-1.5">
              {t('Traer el clima')}
            </button>
          )}
        </div>
      )}

      {/* ── Por qué ── */}
      <button
        onClick={() => setPorQue(v2 => !v2)}
        className="w-full flex items-center justify-center gap-1 pt-1 text-[10px] text-ink-700/60 hover:text-ink-700"
      >
        <Info className="w-3 h-3" />
        {t('Por qué estos números')}
        <ChevronDown className={`w-3 h-3 transition-transform ${porQue ? 'rotate-180' : ''}`} />
      </button>

      {porQue && (
        <div className="space-y-2 text-[9px] text-ink-700/75 leading-relaxed border-t border-bone-200 pt-2">
          <p>
            <b>{t('Este panel no calcula nada nuevo.')}</b>{' '}
            {t('La captación y el consumo salen de la pestaña Captación con sus fuentes publicadas; la racha seca, de la serie diaria del predio; la ETP, del clima; y la evaporación del espejo, del coeficiente de FAO-56 que la pestaña Represas ya usaba. Lo único que estaba faltando era sumarlos.')}
          </p>
          <p>
            <b>{t('La autonomía no es volumen sobre consumo.')}</b>{' '}
            {t('La evaporación y la infiltración son superficie por lámina: no les importa cuánta agua haya abajo. En una represa somera de verano pueden superar la demanda de todo el predio, y una cuenta que las ignora da un número grande y equivocado del lado peligroso.')}
          </p>
          <p>
            <b>{t('El volumen útil no es el volumen.')}</b> {t(FUENTE_AH590_RESERVA)}{' '}
            {t('Esa lámina permanente no es reserva: es lo que tiene que seguir habiendo para que la represa no se arruine. La pestaña Represas calcula cuánta pide este clima.')}
          </p>
          <p>
            <b>{t('Una naciente no es firme hasta que se mide en la seca.')}</b>{' '}
            {t('Es la fuente que más se sobreestima, y el error va del lado caro: se dimensiona la reserva contando con un caudal que en febrero no está. Medirla es barato —un balde de volumen conocido y un reloj— y hay que hacerlo dos veces en la parte seca del año.')}
          </p>
          <p>
            <b>{t('El período de diseño sale del dato.')}</b> {t(FUENTE_RACHA)}
          </p>
          {etp && <p><b>{t('La ETP que se usa.')}</b> {oracion(etp.lectura)}</p>}
          <p>
            <b>{t('Lo que este panel no sabe.')}</b>{' '}
            {t('No modela la napa que puede alimentar un vaso ni la que puede vaciarlo, no sabe la calidad del agua —dos represas con el mismo volumen pueden no servir para lo mismo—, no considera la pérdida en la conducción entre la fuente y el punto de uso, y toma el espejo proporcional al llenado, que es la misma aproximación de la simulación anual de la represa.')}
          </p>
          <div className="pt-1 border-t border-bone-200 space-y-0.5">
            <p className="font-semibold text-ink-700/80">{t('Fuentes')}</p>
            <p className="text-ink-700/55">· {t(FUENTE_AH590_RESERVA)}</p>
            <p className="text-ink-700/55">· {t(FUENTE_FAO56_ESPEJO)}</p>
            <p className="text-ink-700/55">
              · {t('Los consumos por categoría y la captación por superficie salen de la pestaña Captación, con sus propias fuentes publicadas.')}
            </p>
          </div>
        </div>
      )}

      <p className="text-[9px] text-ink-700/75 leading-snug flex items-start gap-1">
        <Waves className="w-3 h-3 shrink-0 mt-px" />
        <span>
          {t('Las fuentes cargadas acá se guardan con el proyecto. La autonomía se recalcula al abrirlo, porque depende del clima y de la captación: guardar el número sería guardar una conclusión vieja.')}
        </span>
      </p>
    </div>
  );
}

'use client';

/**
 * Calendario agroclimático: cuándo se siembra, qué se planta y cuánta agua falta.
 *
 * Todo el cálculo está en cuatro motores puros —`lib/calendario.ts`,
 * `lib/horasFrio.ts`, `lib/fotoperiodo.ts` y `lib/especies.ts`—. Esta pantalla
 * decide el orden en que se leen y nada más.
 *
 * ## Lo que no se traduce acá, y por qué
 *
 * El **nombre científico** de cada especie sale tal cual: `Coffea arabica` es
 * latín y es con lo que se la busca en cualquier idioma. Es el mismo criterio
 * que el de las citas de fuente del contrato de `lib/aviso.ts`.
 *
 * El **nombre y la nota de cada especie** —«Café arábigo», «Quiere sombra: a
 * pleno sol produce más años pero se agota antes.»— viajan como rótulos y
 * desde la 2d-28 están en el catálogo: las 218 entradas de las 109 especies.
 * Esta pantalla no cambió para eso —ya las envolvía con `t()`—, y sí cambió
 * para ordenarlas: ver `porNombre`.
 *
 * Lo mismo con el **detalle de la ficha del ecosistema**, que viaja adentro del
 * aviso de la caída al catálogo climático: la prosa de las fichas es la fase 4.
 */

import { formatearNumero } from '@arteytierra/i18n/numeros';
import { useMemo, useState, useEffect } from 'react';
import { Cloud, Sprout } from 'lucide-react';
import type { Aviso } from '@/lib/aviso';
import {
  calcularCalendario,
  calcularGDD,
  calcularBalanceCultivo,
  cultivosDeFicha,
  FAMILIAS,
  LABEL_BANDA_FRIO,
  LUZ_MINIMA_H,
  LUZ_NULA_H,
  type AptitudMes,
} from '@/lib/calendario';
import type { DatosClima } from '@/lib/clima';
import { MESES } from '@/lib/clima';
import { useLocale, useTextos, useTextosRicos } from '@/lib/contextoIdioma';
import {
  LABEL_ROL, ordenVisible, type EvaluacionEspecie, type RolEspecie,
} from '@/lib/especies';
import { traducirAviso, traducirParrafo } from '@/lib/textos';
import { useFichaBioma } from '@/lib/useFichaBioma';

/** Lo que el usuario ajusta acá; se guarda para no perderlo al cambiar de pestaña. */
export interface CalendarioInputs { gdBase: number; cultivoId: string }

/**
 * Los tres veredictos de la tabla de familias.
 *
 * En una tabla con nombre y no en un ternario adentro del JSX: la misma
 * palabra la usan la leyenda y el `title` de cada celda, y escrita dos veces
 * son dos claves que se pueden desincronizar.
 */
const APTITUD_NOMBRE: Record<AptitudMes, string> = {
  optimo:  'Óptimo',
  posible: 'Posible',
  no_apto: 'No apto',
};

/**
 * La leyenda de la franja mensual.
 *
 * El sexto renglón va acá adentro, con su bandera, y no suelto en el JSX: un
 * rótulo de dos palabras escrito en el medio del JSX no es un bloque declarado
 * y el guardia de `tests/unit/estetica/textos.test.ts` lo acusa, con razón.
 */
const LEYENDA = [
  { cls: 'bg-blue-200',     label: 'Helada',    soloDiaCorto: false },
  { cls: 'bg-orange-200',   label: 'Calor',     soloDiaCorto: false },
  { cls: 'bg-moss-100',     label: 'Óptimo',    soloDiaCorto: false },
  { cls: 'bg-water-500/30', label: 'Lluv.',     soloDiaCorto: false },
  { cls: 'bg-clay-200/60',  label: 'Seco',      soloDiaCorto: false },
  { cls: 'bg-ink-700/10',   label: 'Día corto', soloDiaCorto: true  },
];

interface Props {
  datosClima:  DatosClima | null;
  onIrAClima:  () => void;
  inicial?:    CalendarioInputs | null;
  onInputs?:   (i: CalendarioInputs) => void;
}

export function CalendarioPanel({ datosClima, onIrAClima, inicial, onInputs }: Props) {
  const t  = useTextos();
  const tr = useTextosRicos();
  /** Los avisos de los motores vienen como plantilla más valores; acá se cierran. */
  const aviso   = (a: Aviso) => traducirAviso(t, a);
  const parrafo = (as: readonly Aviso[]) => traducirParrafo(t, as);
  /** El nombre del mes, que es un rótulo de `lib/clima.ts`. */
  const mes = (i: number) => t(MESES[i] ?? '');

  /**
   * El orden con el que se dibuja la lista de especies. El comparador vive en
   * `lib/especies.ts`, al lado del `ordenar` del motor, porque las dos mitades
   * se leen juntas; acá sólo se le pasa el traductor y el idioma.
   *
   * El `locale` entra como criterio de cotejo, que es el tercer uso legítimo
   * de `useLocale()`: no elige otra oración ni habla de un texto sin traducir,
   * ordena --y la ñ y la ç no caen en el mismo lugar en los dos idiomas--.
   */
  const locale = useLocale();
  const porNombre = (xs: readonly EvaluacionEspecie[]) =>
    [...xs].sort(ordenVisible(t, locale));

  const [gdBase,    setGdBase]    = useState(inicial?.gdBase ?? 10);
  const [cultivoId, setCultivoId] = useState(inicial?.cultivoId ?? 'huerta');
  useEffect(() => { onInputs?.({ gdBase, cultivoId }); }, [gdBase, cultivoId, onInputs]);

  // La ficha del ecosistema es la que aporta los cultivos de la ecorregión. Es
  // opcional: sin ella el calendario se arma igual y la lista sale del catálogo
  // por clase climática.
  const { ficha, resolviendo } = useFichaBioma(datosClima);

  const cal = useMemo(
    () => datosClima ? calcularCalendario(datosClima, ficha) : null,
    [datosClima, ficha],
  );
  const gdd = useMemo(
    () => datosClima ? calcularGDD(datosClima.meses, gdBase) : null,
    [datosClima, gdBase],
  );
  // Los cultivos del balance salen de la ficha de la ecorregión cuando la hay.
  // El id guardado puede ser de otra ecorregión —el usuario movió el predio—,
  // así que se valida contra la lista vigente y no contra lo que quedó guardado.
  //
  // Viene con el origen pegado, y eso es lo que arregla el agujero: cuando no
  // hay lista curada, el `<select>` ofrecía soja y olivo en un manglar sin
  // decir que eran la lista genérica del Cono Sur. Ahora el motivo de la caída
  // viaja en `aviso` y se imprime abajo de la tabla.
  const cultivosPredio = useMemo(
    () => cultivosDeFicha(ficha?.cultivos, ficha?.sinCultivos),
    [ficha],
  );
  const cultivos = cultivosPredio.lista;
  const cultivo  = useMemo(
    () => cultivos.find(c => c.id === cultivoId) ?? cultivos[0]!,
    [cultivos, cultivoId],
  );

  const balanceCultivo = useMemo(
    () => datosClima ? calcularBalanceCultivo(datosClima.meses, cultivo.kc) : null,
    [datosClima, cultivo],
  );

  // Familias que tienen al menos un mes no descartado. Sin esto la tabla suma
  // trece filas y en Ushuaia nueve están en gris, mientras que en Java las
  // templadas ocupan el lugar de las que sí importan.
  const familias      = useMemo(() => {
    if (!cal) return FAMILIAS;
    const sirve = (id: string) => cal.meses.some(m => m.aptitud[id] !== 'no_apto');
    const vivas = FAMILIAS.filter(f => sirve(f.id));
    return vivas.length > 0 ? vivas : FAMILIAS;
  }, [cal]);
  const familiasOcultas = FAMILIAS.length - familias.length;

  // La ficha decide qué cultivos se listan y con qué Kc se arma el balance.
  // Mientras la ecorregión está en vuelo, esa lista sale de la heurística
  // Köppen y después la reemplaza otra: el cultivo elegido se perdía solo y el
  // balance cambiaba sin que nadie tocara nada.
  if (datosClima && resolviendo) {
    return (
      <div className="text-center py-8 px-4 space-y-3">
        <Cloud className="w-8 h-8 text-moss-700/40 mx-auto animate-pulse" />
        <p className="text-xs text-ink-700/60 leading-relaxed">
          {t('Identificando la ecorregión: de ahí sale la lista de cultivos del lugar.')}
        </p>
      </div>
    );
  }

  if (!datosClima || !cal) {
    return (
      <div className="text-center py-8 px-4 space-y-3">
        <Cloud className="w-8 h-8 text-moss-700/40 mx-auto" />
        <p className="text-xs text-ink-700/60 leading-relaxed">
          {t('Necesitás cargar los datos climáticos para ver el calendario.')}
        </p>
        <button
          onClick={onIrAClima}
          className="mx-auto flex items-center gap-1.5 px-4 py-2 bg-moss-700 hover:bg-moss-900 text-bone-50 rounded-lg text-xs font-medium transition-colors"
        >
          <Cloud className="w-3.5 h-3.5" />
          {t('Ir a Clima')}
        </button>
      </div>
    );
  }

  const plh = cal.periodo_libre_heladas;

  return (
    <div className="space-y-4">
      <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide">
        {t('Calendario agroclimático')}
      </p>

      {/* ── Resumen del año ──────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 gap-2">
        <StatChip
          label={t('Sin heladas')}
          value={plh ? t('{n} meses', { n: plh.duracion }) : '—'}
          sub={plh
            ? `${mes(plh.inicio)} → ${mes(plh.fin)}`
            : t('heladas todo el año')}
          color={plh && plh.duracion >= 8 ? 'verde' : plh ? 'amarillo' : 'rojo'}
        />
        <StatChip
          label={t('Meses secos')}
          value={`${cal.meses_secos_count}`}
          sub={12 - cal.meses_secos_count === 1
            ? t('1 mes con superávit')
            : t('{n} meses con superávit', { n: 12 - cal.meses_secos_count })}
          color={cal.meses_secos_count <= 3 ? 'verde' : cal.meses_secos_count <= 6 ? 'amarillo' : 'rojo'}
        />
        <StatChip
          label={t('Mes más cálido')}
          value={mes(cal.mes_mas_calido) || '—'}
          sub={t('{temp}°C media', { temp: datosClima.meses[cal.mes_mas_calido]?.tmean_c ?? '—' })}
          color="neutro"
        />
        <StatChip
          label={t('Mes más frío')}
          value={mes(cal.mes_mas_frio) || '—'}
          sub={t('{temp}°C media', { temp: datosClima.meses[cal.mes_mas_frio]?.tmean_c ?? '—' })}
          color="neutro"
        />
      </div>

      {/* ── Horas de frío ────────────────────────────────────────────────────────
          El período libre de heladas dice cuánto verano hay. Éste dice si hubo
          invierno: sin frío acumulado el frutal de hoja caduca vive y no cuaja,
          y es lo primero que hay que saber antes de plantar un monte. */}
      {cal.horas_frio && (
        <div className="bg-white rounded-xl border border-bone-200 overflow-hidden">
          <div className="px-3 py-2 border-b border-bone-200 flex items-center justify-between gap-2 flex-wrap">
            <p className="text-xs font-medium text-ink-700">{t('Frío invernal')}</p>
            <span className={`text-[10px] font-semibold ${
              cal.horas_frio.banda === 'nulo'  ? 'text-clay-600'
              : cal.horas_frio.banda === 'bajo'  ? 'text-sun-600'
              : 'text-moss-700'
            }`}>
              {`${formatearNumero(cal.horas_frio.total, locale)} h · ${t(LABEL_BANDA_FRIO[cal.horas_frio.banda])}`}
            </span>
          </div>
          <div className="px-3 py-2 space-y-1.5">
            <p className="text-[10px] text-ink-700/70 leading-relaxed">
              {t(cal.horas_frio.lectura)}
            </p>
            <p className="text-[9px] text-ink-700/75 leading-relaxed">
              {t('Horas entre 0 y 7,2 °C acumuladas de {desde} a {hasta}, estimadas desde las medias mensuales. Es el modelo en el que están publicados los requerimientos del frutal caduco, y sirve para comparar y descartar — no reemplaza una medición con registro horario en el predio.', {
                desde: mes(cal.horas_frio.ventana.inicio),
                hasta: mes(cal.horas_frio.ventana.fin),
              })}
            </p>
          </div>
        </div>
      )}

      {/* ── Timeline mensual ─────────────────────────────────────────────────── */}
      <div className="bg-white rounded-xl border border-bone-200 overflow-hidden">
        <div className="px-3 py-2 border-b border-bone-200">
          <p className="text-xs font-medium text-ink-700">{t('Condiciones mensuales')}</p>
        </div>
        <div className="p-2 overflow-x-auto">
          <div className="flex gap-0.5 min-w-[280px]">
            {cal.meses.map(m => (
              <div key={m.index} className="flex-1 space-y-0.5">
                {/* Nombre */}
                <p className="text-[9px] text-center text-ink-700/75 font-medium">{mes(m.index)}</p>

                {/* Barra de temperatura */}
                <div
                  title={t('T: {min}–{max}°C (media {media}°C)', {
                    min: m.tmin, max: m.tmax, media: m.tmean,
                  })}
                  className={`h-6 rounded-sm flex items-center justify-center text-[8px] font-bold
                    ${m.helada     ? 'bg-blue-200 text-blue-800'
                    : m.helada_p  ? 'bg-blue-100 text-blue-700'
                    : m.tmean > 25 ? 'bg-orange-200 text-orange-800'
                    : 'bg-moss-100 text-moss-700'}`}
                >
                  {formatearNumero(m.tmean, locale)}°
                </div>

                {/* Barra de lluvia */}
                <div
                  title={t('Precip: {mm}mm | Balance: {bal}mm', {
                    mm: m.precip, bal: m.balance,
                  })}
                  className={`h-4 rounded-sm flex items-center justify-center text-[7px] font-medium
                    ${m.lluvioso  ? 'bg-water-500/30 text-water-700'
                    : m.seco      ? 'bg-clay-200/60 text-clay-700'
                    : 'bg-bone-200 text-ink-700/40'}`}
                >
                  {formatearNumero(m.precip, locale)}
                </div>

                {/* Barra de luz — sólo donde el día llega a ser corto. En
                    latitud media o baja no aporta y ocupa lugar. */}
                {cal.fotoperiodo.limita && (
                  <div
                    title={t('Luz: {h} h de día', { h: m.luz_h })}
                    className={`h-3 rounded-sm flex items-center justify-center text-[7px] font-medium
                      ${m.luz_h < LUZ_NULA_H   ? 'bg-ink-700/25 text-ink-700/70'
                      : m.luz_h < LUZ_MINIMA_H ? 'bg-ink-700/10 text-ink-700/50'
                      : 'bg-sun-100 text-sun-700'}`}
                  >
                    {Math.round(m.luz_h)}h
                  </div>
                )}

                {/* Ícono helada */}
                {m.helada && (
                  <p className="text-center text-[8px]">❄</p>
                )}
              </div>
            ))}
          </div>

          {/* Leyenda */}
          <div className="flex flex-wrap gap-2 mt-2 px-1">
            {LEYENDA
              .filter(l => !l.soloDiaCorto || cal.fotoperiodo.limita)
              .map(l => (
                <span key={l.label} className="flex items-center gap-1 text-[9px] text-ink-700/75">
                  <span className={`w-2.5 h-2.5 rounded-sm ${l.cls} inline-block`} />
                  {t(l.label)}
                </span>
              ))}
          </div>
        </div>
      </div>

      {/* ── Calendario de cultivos ───────────────────────────────────────────── */}
      <div className="bg-white rounded-xl border border-bone-200 overflow-hidden">
        <div className="px-3 py-2 border-b border-bone-200 flex items-center justify-between">
          <p className="text-xs font-medium text-ink-700">{t('Ventanas de siembra')}</p>
          <div className="flex items-center gap-2 text-[9px] text-ink-700/75">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-sm bg-moss-400 inline-block" />{t(APTITUD_NOMBRE.optimo)}
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-sm bg-sun-400 inline-block" />{t(APTITUD_NOMBRE.posible)}
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-sm bg-bone-300 inline-block" />{t(APTITUD_NOMBRE.no_apto)}
            </span>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-[400px] w-full text-[9px]">
            <thead>
              <tr className="bg-bone-50 border-b border-bone-200">
                <th className="text-left px-3 py-1.5 text-ink-700/60 font-medium w-28">{t('Familia')}</th>
                {MESES.map((m, i) => (
                  <th key={m} className="text-center px-0.5 py-1.5 text-ink-700/50 font-medium w-7">{mes(i)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {familias.map((f, fi) => (
                <tr key={f.id} className={`border-t border-bone-200/50 ${fi % 2 === 0 ? '' : 'bg-bone-50/40'}`}>
                  <td className="px-3 py-1 text-ink-700 font-medium whitespace-nowrap" title={t(f.ejemplos)}>
                    {t(f.nombre)}
                  </td>
                  {cal.meses.map(m => {
                    const apt = m.aptitud[f.id] as AptitudMes;
                    return (
                      <td key={m.index} className="px-0.5 py-1 text-center">
                        <div
                          title={t('{familia} en {mes}: {veredicto}', {
                            familia:   t(f.nombre),
                            mes:       mes(m.index),
                            veredicto: t(APTITUD_NOMBRE[apt]),
                          })}
                          className={`w-5 h-5 mx-auto rounded-sm ${
                            apt === 'optimo'  ? 'bg-moss-400'
                            : apt === 'posible' ? 'bg-sun-400'
                            : 'bg-bone-200'
                          }`}
                        />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Ejemplos de cada familia */}
        <div className="px-3 py-2 border-t border-bone-200 space-y-1">
          {familias.map(f => (
            <p key={f.id} className="text-[9px] text-ink-700/75">
              <span className="font-medium text-ink-700/70">{t(f.nombre)}:</span>{' '}
              {t(f.ejemplos)}
            </p>
          ))}
          {familiasOcultas > 0 && (
            <p className="text-[9px] text-ink-700/75 pt-1">
              {familiasOcultas === 1
                ? t('No se lista 1 familia más: en este clima no tiene ningún mes posible.')
                : t('No se listan {n} familias más: en este clima no tienen ningún mes posible.', { n: familiasOcultas })}
            </p>
          )}
          {cal.fotoperiodo.limita && (
            <p className="text-[9px] text-ink-700/75 pt-1 leading-relaxed">
              {aviso(cal.fotoperiodo.lectura)}{' '}
              {t('Los meses de día corto ya están descontados de la tabla: la temperatura sola los daba por buenos.')}
            </p>
          )}
        </div>
      </div>

      {/* ── En esta ecorregión: qué plantar y con qué acompañarlo ──────────────
          La tabla de familias de arriba responde "cuándo"; ésta responde "qué".
          Van juntas y separadas: la de arriba sirve para la huerta del año, ésta
          para el sistema que se planta una vez y dura. */}
      {cal.ecorregion && (
        <div className="bg-white rounded-xl border border-bone-200 overflow-hidden">
          <div className="px-3 py-2 border-b border-bone-200 flex items-center gap-1.5 text-moss-700">
            <Sprout className="w-3.5 h-3.5" />
            <p className="text-xs font-medium text-ink-700">{t('En esta ecorregión')}</p>
            <span className="ml-auto text-[9px] text-ink-700/75">
              {t('{viables} de {total} cierran acá', {
                viables: cal.ecorregion.viables,
                total:   cal.ecorregion.evaluadas.length,
              })}
            </span>
          </div>

          <div className="p-3 space-y-3">
            <p className="text-[10px] text-ink-700/55 leading-relaxed">
              {t('Cada especie se cruza con los doce meses del predio en el orden en que decide cualquiera que planifica: primero si sobrevive a la mínima, después si junta el calor que su ciclo pide, y recién al final cuánta agua falta. Un cultivo que no sobrevive no se salva con riego, así que el agua no decide.')}
            </p>

            {cal.ecorregion.porRol.map(g => (
              <div key={g.rol}>
                <p className="text-[10px] uppercase tracking-wide text-ink-700/50 mb-1">
                  {t(LABEL_ROL[g.rol as RolEspecie])}
                </p>
                <div className="space-y-1.5">
                  {porNombre(g.especies).map(e => <Cultivo key={e.especie.id} e={e} />)}
                </div>
              </div>
            ))}

            {/* Lo que el clima banca y la ficha no nombra.
                Va aparte y rotulado distinto porque es otra afirmación: arriba
                dice "acá se cultiva esto", documentado para la ecorregión; acá
                dice "el clima lo permite", que es más ancho y más flojo. Existe
                porque el borde de un polígono de RESOLVE no es el borde de un
                sistema productivo, y con la lista cerrada un cafetal que caía en
                el valle de al lado no tenía forma de recuperar el café. */}
            {cal.ecorregion.tambienPorClima.length > 0 && (
              <div className="border-t border-bone-200 pt-2.5">
                <p className="text-[10px] uppercase tracking-wide text-ink-700/50 mb-1">
                  {t('El clima también permite')}
                </p>
                <p className="text-[10px] text-ink-700/55 leading-relaxed mb-1.5">
                  {t('Estas no figuran en la ficha de la ecorregión y el clima del predio las banca. Son una pista, no una recomendación: preguntá en la zona antes de plantar cualquiera de éstas.')}
                </p>
                <div className="space-y-1.5">
                  {porNombre(cal.ecorregion.tambienPorClima).map(e => <Cultivo key={e.especie.id} e={e} />)}
                </div>
              </div>
            )}

            {cal.ecorregion.aviso.length > 0 && (
              <p className="text-[9px] text-clay-700/80 leading-relaxed border-t border-bone-200 pt-2">
                {parrafo(cal.ecorregion.aviso)}
              </p>
            )}
          </div>
        </div>
      )}

      {/* ── Grados-día de crecimiento (GDD) ─────────────────────────────────── */}
      {gdd && (() => {
        const maxGdd = Math.max(...gdd.map(m => m.gdd), 1);
        const gddAnual = gdd[gdd.length - 1]?.acumulado ?? 0;
        return (
          <div className="bg-white rounded-xl border border-bone-200 overflow-hidden">
            <div className="px-3 py-2 border-b border-bone-200 flex items-center justify-between gap-2 flex-wrap">
              <p className="text-xs font-medium text-ink-700">{t('Grados-día de crecimiento')}</p>
              <div className="flex items-center gap-1.5">
                <span className="text-[9px] text-ink-700/75">{t('Base:')}</span>
                {[5, 7, 10, 15].map(b => (
                  <button
                    key={b}
                    onClick={() => setGdBase(b)}
                    className={`text-[9px] px-1.5 py-0.5 rounded font-mono font-semibold transition-colors ${
                      gdBase === b ? 'bg-moss-700 text-bone-50' : 'bg-bone-100 text-ink-700 hover:bg-bone-200'
                    }`}
                  >{b}°C</button>
                ))}
              </div>
            </div>
            <div className="px-3 py-2">
              <p className="text-[10px] text-ink-700/60 mb-2">
                {tr('GDD anual: *{gdd}* °C·día',
                  { gdd: formatearNumero(gddAnual, locale) },
                  s => <span className="font-bold text-moss-700 font-mono">{s}</span>)}
              </p>
              <div className="flex items-end gap-0.5 h-16">
                {gdd.map(m => (
                  <div key={m.index} className="flex-1 flex flex-col items-center gap-0.5">
                    <div
                      className="w-full rounded-t-sm bg-moss-400/80"
                      style={{ height: `${Math.round((m.gdd / maxGdd) * 52)}px` }}
                      title={`${mes(m.index)}: ${formatearNumero(m.gdd, locale)} GDD`}
                    />
                    {/* La inicial, del nombre **ya traducido**: la de «Enero» es
                        E y la de «Janeiro» es J. Tomarla antes de traducir deja
                        la letra del castellano en la pantalla portuguesa. */}
                    <span className="text-[7px] text-ink-700/40 font-medium">{mes(m.index)[0]}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-3 mt-1.5 text-[9px] text-ink-700/75 flex-wrap">
                {gdd.map(m => m.gdd > 0 && (
                  <span key={m.index} className="font-mono">{mes(m.index)}: {formatearNumero(m.gdd, locale)}</span>
                ))}
              </div>
            </div>
          </div>
        );
      })()}

      {/* ── Balance hídrico por cultivo ──────────────────────────────────────── */}
      {balanceCultivo && (() => {
        const mesesDeficit = balanceCultivo.filter(m => m.balance < 0).length;
        const clsDeficit = mesesDeficit >= 6 ? 'text-clay-600 font-semibold'
          : mesesDeficit >= 3 ? 'text-sun-600 font-semibold'
          : 'text-moss-700 font-semibold';
        const fuerte = (s: string) => <span className={clsDeficit}>{s}</span>;
        return (
          <div className="bg-white rounded-xl border border-bone-200 overflow-hidden">
            <div className="px-3 py-2 border-b border-bone-200 flex items-center justify-between gap-2 flex-wrap">
              <p className="text-xs font-medium text-ink-700">{t('Balance hídrico por cultivo')}</p>
              <select
                value={cultivoId}
                onChange={e => setCultivoId(e.target.value)}
                className="text-[10px] border border-bone-200 rounded px-1.5 py-0.5 bg-white text-ink-700 focus:outline-none focus:ring-1 focus:ring-moss-500"
              >
                {cultivos.map(c => (
                  <option key={c.id} value={c.id}>{`${t(c.nombre)} (Kc ${formatearNumero(c.kc, locale)})`}</option>
                ))}
              </select>
            </div>
            <div className="px-3 py-2 space-y-2">
              {/* De dónde salieron los cultivos de ese selector. Va arriba de la
                  tabla porque cambia cómo se lee cada número de abajo: con la
                  lista genérica, el déficit es el de un cultivo que acá puede
                  no plantarse. */}
              {cultivosPredio.aviso.length > 0 && (
                <p className="text-[10px] leading-relaxed rounded-lg px-2 py-1.5 bg-sun-300/20 border border-sun-300 text-clay-800">
                  <b>{t('De dónde salen estos cultivos.')}</b>{' '}
                  {parrafo(cultivosPredio.aviso)}
                </p>
              )}
              <p className="text-[10px] text-ink-700/60">
                {mesesDeficit === 0
                  ? tr('ETc = ETP × Kc {kc} — *Sin déficit hídrico*', { kc: cultivo.kc }, fuerte)
                  : mesesDeficit === 1
                    ? tr('ETc = ETP × Kc {kc} — *1 mes con déficit*', { kc: cultivo.kc }, fuerte)
                    : tr('ETc = ETP × Kc {kc} — *{n} meses con déficit*', { kc: cultivo.kc, n: mesesDeficit }, fuerte)}
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-[9px] min-w-[320px]">
                  <thead>
                    <tr className="bg-bone-50 border-b border-bone-200">
                      <th className="text-left px-2 py-1 text-ink-700/50 font-medium">{t('Mes')}</th>
                      <th className="text-right px-2 py-1 text-water-500 font-medium">{t('Lluvia')}</th>
                      <th className="text-right px-2 py-1 text-moss-600 font-medium">ETc</th>
                      <th className="text-right px-2 py-1 text-ink-700/50 font-medium">{t('Balance')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {balanceCultivo.map((m, i) => (
                      <tr key={i} className={`border-t border-bone-200/50 ${i % 2 === 0 ? '' : 'bg-bone-50/40'}`}>
                        <td className="px-2 py-1 font-medium text-ink-700">{mes(m.index)}</td>
                        <td className="px-2 py-1 text-right font-mono text-water-500">{formatearNumero(m.precip_mm, locale)} mm</td>
                        <td className="px-2 py-1 text-right font-mono text-moss-600">{formatearNumero(m.etc_mm, locale)} mm</td>
                        <td className={`px-2 py-1 text-right font-mono font-semibold ${m.balance >= 0 ? 'text-moss-700' : 'text-clay-600'}`}>
                          {m.balance > 0 ? '+' : ''}{formatearNumero(m.balance, locale)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[8px] text-ink-700/40 italic">
                {t('Kc promedio FAO-56 simplificado. No reemplaza diseño agronómico específico.')}
              </p>
            </div>
          </div>
        );
      })()}

      {/* ── Temperaturas mensuales ───────────────────────────────────────────── */}
      <div className="bg-white rounded-xl border border-bone-200 overflow-hidden">
        <div className="px-3 py-2 border-b border-bone-200">
          <p className="text-xs font-medium text-ink-700">{t('Detalle mensual')}</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs min-w-[360px]">
            <thead>
              <tr className="bg-bone-50 border-b border-bone-200">
                <th className="text-left px-3 py-1.5 text-ink-700/60 font-medium">{t('Mes')}</th>
                <th className="text-right px-2 py-1.5 text-blue-600 font-medium">Tmin</th>
                <th className="text-right px-2 py-1.5 text-ink-700/60 font-medium">Tmed</th>
                <th className="text-right px-2 py-1.5 text-orange-500 font-medium">Tmax</th>
                <th className="text-right px-2 py-1.5 text-water-500 font-medium">Precip</th>
                <th className="text-right px-3 py-1.5 text-ink-700/50 font-medium">Bal.</th>
              </tr>
            </thead>
            <tbody>
              {cal.meses.map((m, i) => (
                <tr key={i} className={`border-t border-bone-200/50 ${i % 2 === 0 ? '' : 'bg-bone-50/60'}`}>
                  <td className="px-3 py-1.5 font-medium text-ink-700 flex items-center gap-1">
                    {mes(m.index)}
                    {m.helada && <span className="text-blue-500 text-[10px]">❄</span>}
                  </td>
                  <td className={`px-2 py-1.5 text-right font-mono ${m.tmin <= 0 ? 'text-blue-600 font-bold' : 'text-blue-500'}`}>{formatearNumero(m.tmin, locale)}°</td>
                  <td className="px-2 py-1.5 text-right font-mono text-ink-700">{formatearNumero(m.tmean, locale)}°</td>
                  <td className={`px-2 py-1.5 text-right font-mono ${m.tmax >= 35 ? 'text-orange-600 font-bold' : 'text-orange-500'}`}>{formatearNumero(m.tmax, locale)}°</td>
                  <td className="px-2 py-1.5 text-right font-mono text-water-500">{formatearNumero(m.precip, locale)} mm</td>
                  <td className={`px-3 py-1.5 text-right font-mono font-semibold ${m.balance >= 0 ? 'text-moss-700' : 'text-clay-700'}`}>
                    {m.balance > 0 ? '+' : ''}{formatearNumero(m.balance, locale)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="px-3 pb-2 text-[9px] text-ink-700/75 italic">
          {t('Fuente: {fuente}. Temperaturas promedio históricas — orientativas.', {
            fuente: datosClima.fuente,
          })}
        </p>
      </div>
    </div>
  );
}

// ─── StatChip ─────────────────────────────────────────────────────────────────

function StatChip({
  label, value, sub, color,
}: {
  label: string;
  value: string;
  sub: string;
  color: 'verde' | 'amarillo' | 'rojo' | 'neutro';
}) {
  const cls = {
    verde:    'bg-moss-50 border-moss-200',
    amarillo: 'bg-sun-300/20 border-sun-300',
    rojo:     'bg-clay-100 border-clay-200',
    neutro:   'bg-white border-bone-200',
  }[color];
  const txt = {
    verde: 'text-moss-700', amarillo: 'text-clay-700',
    rojo: 'text-clay-700', neutro: 'text-ink-900',
  }[color];

  return (
    <div className={`rounded-xl border p-2.5 ${cls}`}>
      <p className="text-[10px] text-ink-700/60 mb-0.5">{label}</p>
      <p className={`font-mono text-sm font-bold ${txt}`}>{value}</p>
      <p className="text-[9px] text-ink-700/75 mt-0.5">{sub}</p>
    </div>
  );
}

/**
 * Una especie del sistema: nombre, rol y el veredicto con su porqué.
 *
 * La que no cierra en este clima se muestra igual, apagada. Sacarla de la lista
 * escondería la mitad de la información útil —saber que el cacao NO va acá, y
 * por cuántos grados-día no va, vale tanto como saber que el café sí.
 *
 * El nombre científico no pasa por el traductor: es latín, y es con lo que se
 * busca la especie en cualquier idioma.
 */
function Cultivo({ e }: { e: EvaluacionEspecie }) {
  const t = useTextos();
  const { especie: sp } = e;
  return (
    <div className={`rounded-lg border p-2 ${e.viable ? 'bg-moss-50 border-moss-200' : 'bg-bone-50 border-bone-200'}`}>
      <div className="flex items-baseline justify-between gap-2">
        <p className={`text-xs font-semibold ${e.viable ? 'text-moss-900' : 'text-ink-700/45'}`}>
          {t(sp.nombre)}
        </p>
        <span className="text-[9px] italic text-ink-700/75 shrink-0">{sp.cientifico}</span>
      </div>
      <p className={`text-[10px] leading-relaxed ${e.viable ? 'text-ink-700/70' : 'text-ink-700/45'}`}>
        {traducirParrafo(t, e.razon)}
      </p>
      {e.viable && <p className="text-[9px] text-ink-700/75 leading-relaxed mt-0.5">{t(sp.nota)}</p>}
    </div>
  );
}

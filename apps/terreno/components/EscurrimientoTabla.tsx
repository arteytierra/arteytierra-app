'use client';

import { formatearNumero } from '@arteytierra/i18n/numeros';
import { useEffect, useMemo, useRef, useState } from 'react';
import { TableProperties, ChevronDown } from 'lucide-react';
import {
  escurrimientoAnual, claseSueloSugerida, SUELOS_ESCURRIMIENTO,
  type SueloEscurrimiento, type Confiabilidad,
} from '@/lib/criterios';
import { useLocale, useTextos } from '@/lib/contextoIdioma';
import { traducirAviso } from '@/lib/textos';
import { type Aviso } from '@/lib/aviso';

/**
 * Segundo método para estimar el agua que junta un área de captación de ladera.
 *
 * Por qué un segundo método. El aporte anual de la app sale de un coeficiente de
 * escorrentía (suelo × cobertura) multiplicado por la lluvia: es el camino
 * corriente y funciona, pero el coeficiente es un número solo y esconde cuánto
 * puede variar la realidad. La tabla 8.3 llega al mismo número por otro lado
 * —clima, evaporación y clase de suelo— y sobre todo devuelve un RANGO. Cuando
 * los dos métodos coinciden, el número está firme; cuando se separan, eso mismo
 * es el dato: hay que salir a mirar el campo antes de dimensionar una obra.
 *
 * No reemplaza al cálculo principal ni lo corrige. Se muestra al lado, con su
 * fuente, y el usuario decide.
 */

interface Props {
  /** Precipitación anual del sitio, en mm. */
  precipAnualMm: number;
  /** Evaporación (o ETP, como proxy) anual en mm. Las filas de menos de 900 mm la necesitan. */
  evapAnualMm: number | null;
  /** Área de captación de ladera, en hectáreas. */
  areaHa: number;
  /** Textura del suelo del predio, si el análisis la trajo: sugiere la clase. */
  texturaSuelo?: { arcilla_pct: number; arena_pct: number } | null;
  /** El resultado del método principal, para poner los dos lado a lado. */
  comparar?: { label: string; m3: number } | null;
  /**
   * Qué se está captando, para que el texto hable del caso. Es un rótulo:
   * llega en castellano, escrito entero en el llamador, y se traduce acá.
   */
  queCapta?: string;
}

export function EscurrimientoTabla({
  precipAnualMm, evapAnualMm, areaHa, texturaSuelo = null, comparar = null,
  queCapta = 'la cuenca de aporte',
}: Props) {
  const locale = useLocale();
  const t = useTextos();
  const [abierto, setAbierto] = useState(false);
  const [clase, setClase] = useState<SueloEscurrimiento>('areno_arcilloso');
  const [conf, setConf]   = useState<Confiabilidad>(8);

  // La textura llega después que el panel (el análisis de suelo es asincrónico),
  // así que la clase se autocompleta cuando aparece — pero sólo mientras el
  // usuario no la haya elegido a mano. Las dependencias son los dos números y no
  // el objeto: `texturaSuelo` se arma en el render del contenedor, así que
  // cambia de identidad en cada pasada aunque los valores sean los mismos.
  const elegidaAMano = useRef(false);
  const arcilla = texturaSuelo?.arcilla_pct ?? null;
  const arena   = texturaSuelo?.arena_pct ?? null;
  useEffect(() => {
    if (elegidaAMano.current || arcilla === null || arena === null) return;
    setClase(claseSueloSugerida(arcilla, arena).clase);
  }, [arcilla, arena]);

  const sugerida = useMemo(
    () => (arcilla !== null && arena !== null ? claseSueloSugerida(arcilla, arena) : null),
    [arcilla, arena],
  );

  const r = useMemo(() => escurrimientoAnual({
    precip_anual_mm: precipAnualMm,
    evap_anual_mm:   evapAnualMm,
    suelo:           clase,
    confiabilidad:   conf,
  }), [precipAnualMm, evapAnualMm, clase, conf]);

  // 1 mm de lámina sobre 1 ha son 10 m³. El rango se calcula de los extremos de
  // la celda y no del punto medio: mostrar sólo el promedio le daría al número
  // una precisión que la tabla no tiene.
  const m3 = (pct: number) => Math.round((pct / 100) * precipAnualMm * 10 * areaHa);
  const m3Min = m3(r.pct_min);
  const m3Max = m3(r.pct_max);

  // La comparación entre métodos es lo que hace útil a este bloque: si el
  // principal cae dentro del rango de la tabla, los dos caminos se dan la razón.
  const dentro = comparar ? comparar.m3 >= m3Min && comparar.m3 <= m3Max : null;

  return (
    <div className="border border-bone-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setAbierto(v => !v)}
        className="w-full flex items-center gap-1.5 px-2.5 py-2 bg-bone-50 hover:bg-bone-100 transition-colors text-left"
      >
        <TableProperties className="w-3 h-3 text-moss-700 shrink-0" />
        <span className="text-[10px] font-semibold text-ink-700 uppercase tracking-wide">
          {t('Segundo método · tabla 8.3')}
        </span>
        {!abierto && r.aplica && (
          <span className="ml-auto font-mono text-[10px] text-moss-700">
            {formatearNumero(m3Min, locale)}–{formatearNumero(m3Max, locale)} m³
          </span>
        )}
        <ChevronDown className={`w-3 h-3 text-ink-700/40 transition-transform ${abierto ? 'rotate-180' : ''} ${!abierto && r.aplica ? '' : 'ml-auto'}`} />
      </button>

      {abierto && (
        <div className="p-2.5 space-y-2">
          <p className="text-[10px] text-ink-700/75 leading-relaxed">
            {t('Otra manera de estimar lo mismo: en vez de un coeficiente de escorrentía, la tabla entra por la lluvia, la evaporación y la clase de suelo, y devuelve un rango.')}
          </p>

          <div className="flex items-center justify-between gap-2 bg-bone-50 rounded-lg px-2 py-1.5">
            <span className="text-[10px] text-ink-700/75 shrink-0">{t('Suelo')}</span>
            <select
              value={clase}
              onChange={e => { elegidaAMano.current = true; setClase(e.target.value as SueloEscurrimiento); }}
              className="text-[10px] bg-white border border-bone-200 rounded px-1.5 py-0.5 text-ink-900 focus:outline-none focus:border-moss-500 max-w-[62%]"
            >
              {SUELOS_ESCURRIMIENTO.map(s => (
                <option key={s.id} value={s.id}>{t(s.nombre)}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-between gap-2 bg-bone-50 rounded-lg px-2 py-1.5">
            <span className="text-[10px] text-ink-700/75 shrink-0">{t('Confiabilidad')}</span>
            <div className="flex gap-1">
              {([8, 9] as const).map(c => (
                <button
                  key={c}
                  onClick={() => setConf(c)}
                  className={`text-[10px] px-2 py-0.5 rounded border transition-colors ${
                    conf === c ? 'bg-moss-700 border-moss-700 text-bone-50' : 'bg-white border-bone-200 text-ink-700/70 hover:border-moss-500'
                  }`}
                >
                  {t('{c} de 10 años', { c })}
                </button>
              ))}
            </div>
          </div>

          {!r.aplica ? (
            <p className="text-[10px] text-clay-700 leading-relaxed bg-clay-100 rounded-lg px-2 py-1.5">
              {r.motivo ? traducirAviso(t, r.motivo) : null}
            </p>
          ) : (
            <>
              <div className="rounded-xl border border-moss-200 bg-moss-50 p-2.5">
                <p className="text-[9px] uppercase tracking-wide text-ink-700/75">
                  {t('Escurrimiento anual de {queCapta}', { queCapta: t(queCapta) })}
                </p>
                <p className="font-mono text-base font-bold text-moss-700 leading-tight">
                  {formatearNumero(m3Min, locale)} – {formatearNumero(m3Max, locale)} <span className="text-xs font-sans font-normal text-ink-700/60">{t('m³/año')}</span>
                </p>
                <p className="text-[9px] text-ink-700/75 mt-0.5">
                  {t('{lo}–{hi}% de la lluvia · {mm} mm de lámina en el punto medio · {ha} ha', {
                    lo: r.pct_min, hi: r.pct_max,
                    mm: Math.round(r.lamina_mm), ha: formatearNumero(areaHa, locale),
                  })}
                </p>
              </div>

              {comparar && (
                <div className={`rounded-lg px-2 py-1.5 text-[10px] leading-relaxed border ${
                  dentro ? 'bg-moss-50 border-moss-200 text-ink-700/75' : 'bg-clay-100 border-clay-200 text-clay-700'
                }`}>
                  {dentro
                    ? t('El {metodo} da {m3} m³ y cae dentro de este rango: los dos métodos se dan la razón.', {
                        metodo: t(comparar.label), m3: formatearNumero(comparar.m3, locale),
                      })
                    : comparar.m3 > m3Max
                      ? t('El {metodo} da {m3} m³, por encima de lo que da la tabla. No quiere decir que uno esté mal: quiere decir que el número todavía no está firme y conviene mirar el campo antes de dimensionar la obra.', {
                          metodo: t(comparar.label), m3: formatearNumero(comparar.m3, locale),
                        })
                      : t('El {metodo} da {m3} m³, por debajo de lo que da la tabla. No quiere decir que uno esté mal: quiere decir que el número todavía no está firme y conviene mirar el campo antes de dimensionar la obra.', {
                          metodo: t(comparar.label), m3: formatearNumero(comparar.m3, locale),
                        })}
                </div>
              )}

              {sugerida && !elegidaAMano.current && (
                <p className="text-[9px] text-ink-700/75 leading-relaxed">
                  {traducirAviso(t, sugerida.nota)}
                </p>
              )}
              {r.nota.map((parte: Aviso, i: number) => (
                <p key={i} className="text-[9px] text-ink-700/75 leading-relaxed">
                  {traducirAviso(t, parte)}
                </p>
              ))}
            </>
          )}

          <p className="text-[9px] text-ink-700/75 italic leading-relaxed">{r.fuente}</p>
        </div>
      )}
    </div>
  );
}

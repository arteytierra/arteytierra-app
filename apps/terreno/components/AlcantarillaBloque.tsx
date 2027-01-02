/**
 * La alcantarilla del cruce, colgada del caudal pico de la cuenca.
 *
 * Vive como bloque aparte y no dentro de `CuencaPanel` porque la cuenca es
 * hidrología —cuánta agua llega— y esto es obra —qué caño se compra—. El panel
 * de cuenca le pasa el único dato que comparten, que es el pico.
 *
 * Ver `lib/alcantarilla.ts` para el método y las fuentes.
 */
'use client';

import { formatearDecimales } from '@arteytierra/i18n/numeros';
import { useMemo, useState } from 'react';
import { ArrowRightLeft, TriangleAlert } from 'lucide-react';
import { diametroAlcantarilla, BOCAS, HW_SOBRE_D_HABITUAL, FUENTE_HDS5 } from '@/lib/alcantarilla';
import { useLocale, useTextos, useTextosRicos } from '@/lib/contextoIdioma';
import { EntradaNumero } from './EntradaNumero';
import { traducirAviso } from '@/lib/textos';

export function AlcantarillaBloque({ caudal_pico_m3s }: { caudal_pico_m3s: number }) {
  const locale = useLocale();
  const t  = useTextos();
  const tr = useTextosRicos();
  const [largo, setLargo]   = useState<number | null>(12);
  const [pend, setPend]     = useState<number | null>(2);
  const [carga, setCarga]   = useState<number | null>(0.8);
  const [bocaId, setBocaId] = useState('hormigon_campana');

  const res = useMemo(() => diametroAlcantarilla({
    caudal_m3s:        caudal_pico_m3s,
    largo_m:           Math.max(1, largo || 12),
    pendiente_m_m:     Math.max(0, (pend || 0) / 100),
    carga_admisible_m: Math.max(0.1, carga || 0.8),
    boca_id:           bocaId,
  }), [caudal_pico_m3s, largo, pend, carga, bocaId]);

  if (caudal_pico_m3s <= 0) return null;
  const e = res.elegido;

  return (
    <details className="bg-white rounded-xl border border-bone-200 overflow-hidden group">
      <summary className="px-3 py-2 text-[11px] font-medium text-ink-700 cursor-pointer select-none flex items-center gap-1.5 hover:bg-bone-50">
        <ArrowRightLeft className="w-3 h-3 text-[#1565C0]" />
        {t('Si acá cruza un camino: ¿qué caño va?')}
      </summary>

      <div className="px-3 pb-3 space-y-3">
        <p className="text-[10px] text-ink-700/70 leading-relaxed">
          {tr('Con el caudal pico de esta cuenca, el método estándar de alcantarillas devuelve el diámetro. Calcula las *dos* formas de ahogarse que tiene un caño —que la boca no deje entrar el agua, o que el caño no la pueda sacar— y manda la peor, porque es la razón por la que un caño que «da bien» por una cuenta rebalsa el camino.')}
        </p>

        <div className="grid grid-cols-3 gap-2">
          <Campo label={t('Largo del caño (m)')}>
            <EntradaNumero valor={largo} alCambiar={setLargo} min={1}
              className="w-full px-2 py-1.5 text-xs rounded-lg border border-bone-200 bg-white" />
          </Campo>
          <Campo label={t('Pendiente (%)')}>
            <EntradaNumero valor={pend} alCambiar={setPend} min={0} max={100} paso={0.5}
              className="w-full px-2 py-1.5 text-xs rounded-lg border border-bone-200 bg-white" />
          </Campo>
          <Campo label={t('Agua admisible (m)')}>
            <EntradaNumero valor={carga} alCambiar={setCarga} min={0.1} max={50} paso={0.1}
              className="w-full px-2 py-1.5 text-xs rounded-lg border border-bone-200 bg-white" />
          </Campo>
        </div>
        <p className="text-[9px] text-ink-700/75 leading-relaxed -mt-1">
          {t('«Agua admisible» es cuánto se puede dejar embalsar arriba del cruce antes de que moje la calzada: la altura del terraplén menos una revancha. El manual usa 0,61 m de revancha bajo el hombro del camino.')}
        </p>

        <Campo label={t('Boca del caño')}>
          <select value={bocaId} onChange={ev => setBocaId(ev.target.value)}
            className="w-full px-2 py-1.5 text-xs rounded-lg border border-bone-200 bg-white">
            {BOCAS.map(b => <option key={b.id} value={b.id}>{t(b.nombre)}</option>)}
          </select>
        </Campo>
        <p className="text-[9px] text-ink-700/75 leading-relaxed -mt-1">
          {t(res.boca.nota)}
        </p>

        {e ? (
          <>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-xl border bg-[#1565C0] border-[#1565C0] text-bone-50 p-2.5">
                <p className="text-[10px] opacity-70 mb-0.5">{t('Diámetro')}</p>
                <p className="font-mono text-sm font-bold leading-tight">{e.diametro_mm} mm</p>
                <p className="text-[9px] opacity-70 mt-0.5">
                  {t('{pulgadas}″ · el menor de la serie que cumple', {
                    pulgadas: formatearDecimales(e.diametro_mm / 25.4, 0, locale),
                  })}
                </p>
              </div>
              <div className="rounded-xl border border-bone-200 bg-white p-2.5">
                <p className="text-[10px] text-ink-700/60 mb-0.5">{t('Agua arriba del cruce')}</p>
                <p className="font-mono text-sm font-bold leading-tight">{formatearDecimales(e.hw_m, 2, locale)} m</p>
                <p className="text-[9px] text-ink-700/75 mt-0.5">
                  {e.hw_sobre_d > HW_SOBRE_D_HABITUAL[1]
                    ? t('{veces} veces el diámetro — alto', { veces: formatearDecimales(e.hw_sobre_d, 2, locale) })
                    : t('{veces} veces el diámetro', { veces: formatearDecimales(e.hw_sobre_d, 2, locale) })}
                </p>
              </div>
              <div className="rounded-xl border border-bone-200 bg-white p-2.5">
                <p className="text-[10px] text-ink-700/60 mb-0.5">{t('Manda')}</p>
                <p className="font-mono text-sm font-bold leading-tight">
                  {e.manda === 'entrada' ? t('La boca') : t('El caño')}
                </p>
                <p className="text-[9px] text-ink-700/75 mt-0.5">
                  {t('entrada {entrada} m · salida {salida} m', {
                    entrada: formatearDecimales(e.entrada.hw_m, 2, locale), salida: formatearDecimales(e.salida.hw_m, 2, locale),
                  })}
                </p>
              </div>
              <div className="rounded-xl border border-bone-200 bg-white p-2.5">
                <p className="text-[10px] text-ink-700/60 mb-0.5">{t('Sale a')}</p>
                <p className="font-mono text-sm font-bold leading-tight">
                  {e.vel_salida_ms ? `${formatearDecimales(e.vel_salida_ms, 1, locale)} m/s` : '—'}
                </p>
                <p className="text-[9px] text-ink-700/75 mt-0.5">
                  {t('al tirante normal, no a sección llena ({llena} m/s)', {
                    llena: formatearDecimales(e.salida.vel_llena_ms, 1, locale),
                  })}
                </p>
              </div>
            </div>

            {e.vel_salida_ms !== null && e.vel_salida_ms > 3 && (
              <p className="text-[10px] text-ink-700/70 leading-relaxed bg-bone-50 rounded-lg px-2.5 py-2">
                {t('A {vel} m/s el agua sale con fuerza suficiente para cavar la salida. Ahí va enrocado, un cuenco disipador o un caño más rugoso — y el número que importa es éste, no el de sección llena, que da un tercio menos.', {
                  vel: formatearDecimales(e.vel_salida_ms, 1, locale),
                })}
              </p>
            )}

            {e.avisos.map((a, i) => (
              <p key={i} className="text-[10px] text-ink-700/70 leading-relaxed flex gap-1.5">
                <TriangleAlert className="w-3 h-3 shrink-0 mt-0.5 text-amber-600" />{traducirAviso(t, a)}
              </p>
            ))}
          </>
        ) : (
          <p className="text-[10px] text-ink-700/70 leading-relaxed bg-amber-50 rounded-lg px-2.5 py-2">
            {t('Ningún diámetro de la serie entra con esa agua admisible.')}
          </p>
        )}

        {res.avisos.map((a, i) => (
          <p key={i} className="text-[10px] text-ink-700/70 leading-relaxed">{traducirAviso(t, a)}</p>
        ))}

        <p className="text-[9px] text-ink-700/75 italic leading-relaxed">
          {t('{fuente}. Control de entrada por las ecuaciones del apéndice A con los coeficientes de la tabla A.1; control de salida por la ecuación 3.5 con los ke de la tabla C.2; n de Manning de la tabla B.1, en el extremo rugoso del rango. El manual avisa que el tope de agua embalsada —entre 1 y 1,5 diámetros— lo fija cada repartición de caminos; en un camino interno lo decide el dueño. Diseño preliminar.', { fuente: FUENTE_HDS5 })}
        </p>
      </div>
    </details>
  );
}

function Campo({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <label className="text-[10px] text-ink-700/60 block">{label}</label>
      {children}
    </div>
  );
}

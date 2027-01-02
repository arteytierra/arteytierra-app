'use client';

/**
 * La tormenta de diseño al pie de la Vista 3D: un solo número —cuánta agua se
 * queda en el predio— y lo que hace falta para creerle o no.
 */
import { CloudRain, Pause, Play, X } from 'lucide-react';
import { formatearEntero } from '@arteytierra/i18n/numeros';
import { useLocale, useTextos } from '@/lib/contextoIdioma';
import type { HidrologiaPredio } from '@/lib/hidrologiaPredio';
import { PASO_MIN, volumenRedondo } from '@/lib/tormentaPredio';
import type { useTormenta } from '@/hooks/useTormenta';
import { SaludCalculo } from './SaludCalculo';

interface Props {
  tormenta: ReturnType<typeof useTormenta>;
  hidro: HidrologiaPredio;
  /** La represa pide un nivel que su muro no retiene: no entra en la cuenta. */
  represaNoCuenta: boolean;
}

const NIVELES = [
  [0, 'vacía'],
  [0.5, 'a la mitad'],
  [1, 'llena'],
] as const;

export function TormentaDock({ tormenta, hidro, represaNoCuenta }: Props) {
  const t = useTextos();
  const locale = useLocale();
  const { cuenta, momento, andando, conObras, lleno, zanjas, hayRepresa } = tormenta;
  if (!cuenta) return null;
  const m3 = (x: number) => formatearEntero(volumenRedondo(x), locale);
  const hayObras = zanjas > 0 || hayRepresa;
  const tramos = conObras ? cuenta.con : cuenta.sin;
  const ahora = tramos[momento]!, fin = tramos.at(-1)!;
  const seQueda = (k: typeof fin) => k.absorbido_m3 + k.retenido_m3;
  const minutos = (momento + 1) * PASO_MIN;
  const hora = `${Math.floor(minutos / 60)}:${String(minutos % 60).padStart(2, '0')}`;
  const pico = Math.max(...cuenta.lluvia);
  const boton = (prendido: boolean) =>
    `px-2 py-1 text-[10px] transition-colors ${prendido ? 'bg-water-700 text-white' : 'bg-white text-ink-700 hover:bg-bone-100'}`;

  return (
    <div className="absolute left-0 right-0 bottom-0 z-[1150] no-print bg-white/95 backdrop-blur-sm border-t-2 border-ink-200 max-h-[45vh] overflow-y-auto">
      <div className="flex items-center justify-between gap-2 px-3 py-1.5 border-b border-bone-200">
        <div className="flex items-center gap-2 min-w-0">
          <CloudRain className="w-3.5 h-3.5 shrink-0 text-water-700" />
          <span className="text-xs font-semibold text-ink-800">
            {hidro.precipAsumida
              ? t('{mm} mm en un día (supuesto: no hay serie de lluvia cargada)', { mm: formatearEntero(hidro.precip_mm, locale) })
              : t('{mm} mm en un día: la tormenta de 1 cada {anios} años', { mm: formatearEntero(hidro.precip_mm, locale), anios: hidro.periodoRetorno })}
          </span>
        </div>
        <button onClick={tormenta.apagar} title={t('Cerrar la tormenta')} className="text-ink-700/60 hover:text-ink-800">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="grid gap-3 px-3 py-2 md:grid-cols-[minmax(220px,280px)_1fr_minmax(220px,300px)]">
        <div>
          <p className="text-[10px] text-ink-700/70">{t('De esta tormenta se queda en el predio')}</p>
          <p className="text-2xl font-bold text-water-800 leading-tight">
            {t('{m3} m³', { m3: m3(seQueda(fin)) })}{' '}
            <span className="text-sm font-medium text-ink-700/70">{t('{pct} % de lo que cae', { pct: Math.round((seQueda(fin) / fin.llovido_m3) * 100) })}</span>
          </p>
          {hayObras ? (
            <>
              <p className="text-[10px] text-ink-700/70">
                {conObras
                  ? t('De eso, {obras} m³ los frenan las obras; el resto lo absorbe el suelo.', { obras: m3(fin.retenido_m3) })
                  : t('Sin contar las obras: sólo lo que absorbe el suelo.')}
              </p>
              <div className="mt-1.5 inline-flex rounded-lg border border-ink-200 overflow-hidden">
                <button className={boton(!conObras)} aria-pressed={!conObras} onClick={() => tormenta.setConObras(false)}>{t('Sin obras')}</button>
                <button className={boton(conObras)} aria-pressed={conObras} onClick={() => tormenta.setConObras(true)}>{t('Con obras')}</button>
              </div>
            </>
          ) : (
            <p className="text-[10px] text-ink-700/70">{t('Es lo que absorbe el suelo. Para comparar con obras, trazá swales o calculá una represa.')}</p>
          )}
        </div>

        <div className="min-w-0">
          <div className="flex items-end gap-2">
            <button onClick={tormenta.alternarMarcha} title={andando ? t('Pausar la tormenta') : t('Correr la tormenta')}
              className="flex items-center justify-center w-7 h-7 shrink-0 rounded-full border border-ink-200 text-ink-800 hover:bg-bone-100 transition-colors">
              {andando ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <div className="flex-1 min-w-0">
              <div className="flex items-end gap-px h-10" aria-hidden>
                {cuenta.lluvia.map((mm, k) => (
                  <div key={k} className="flex-1 rounded-t-sm"
                    style={{ height: `${Math.max(3, (mm / pico) * 100)}%`, background: k <= momento ? '#1E88E5' : '#CFD8DC' }} />
                ))}
              </div>
              <input type="range" min={0} max={cuenta.lluvia.length - 1} step={1} value={momento}
                onChange={e => tormenta.irA(parseInt(e.target.value, 10))}
                aria-label={t('Momento de la tormenta')} className="w-full accent-water-700" />
            </div>
          </div>
          <p className="text-[10px] text-ink-700/80">
            {t('A las {hora} de empezada: cayeron {llovido} m³ y se fueron {salio} m³.', {
              hora, llovido: m3(ahora.llovido_m3), salio: m3(ahora.salio_m3),
            })}
          </p>
        </div>

        <div className="space-y-1.5">
          {hayRepresa && (
            <div>
              <p className="text-[10px] text-ink-700/70">{t('La represa, cuando empieza a llover, está:')}</p>
              <div className="inline-flex rounded-lg border border-ink-200 overflow-hidden">
                {NIVELES.map(([v, rotulo]) => (
                  <button key={v} className={boton(lleno === v)} aria-pressed={lleno === v} onClick={() => tormenta.setLleno(v)}>{t(rotulo)}</button>
                ))}
              </div>
            </div>
          )}
          {represaNoCuenta && (
            <p className="text-[10px] text-clay-800">{t('La represa no entra en la cuenta: el nivel elegido está arriba de lo que su muro retiene.')}</p>
          )}
          <SaludCalculo confianza={hidro.confianza} plegada />
        </div>
      </div>

      <p className="px-3 pb-2 text-[9px] text-ink-700/75 leading-snug">
        {t('Cuenta sólo la lluvia que cae adentro: si una ladera vecina descarga en tus obras, les queda menos lugar y el número baja. Cómo se reparte la lluvia en el día es un supuesto. No dice caudales ni a qué hora llega el agua, y no sirve para dimensionar un vertedero.')}
      </p>
    </div>
  );
}

'use client';

/**
 * El llenado de la represa al pie de la Vista 3D: en cuántos meses se llena
 * recién hecha, o cómo le va en un año cualquiera.
 */
import { Pause, Play, Waves, X } from 'lucide-react';
import { formatearEntero } from '@arteytierra/i18n/numeros';
import { useLocale, useOracion, useTextos } from '@/lib/contextoIdioma';
import { MESES_TOPE } from '@/lib/llenadoRepresa';
import { MESES_NOMBRE, avisosNivelSobreMuro, type MesRepresa, type RepresaResumen } from '@/lib/represa';
import { volumenRedondo } from '@/lib/tormentaPredio';
import type { useLlenado } from '@/hooks/useLlenado';
import { SaludCalculo } from './SaludCalculo';

interface Props {
  llenado: ReturnType<typeof useLlenado>;
  represa: RepresaResumen;
}

/** Rojo el mes en que no alcanza para el consumo. */
const colorDelMes = (m: MesRepresa) => (m.deficit_m3 ? '#C62828' : '#1E88E5');

export function LlenadoDock({ llenado, represa }: Props) {
  const t = useTextos();
  const oracion = useOracion();
  const locale = useLocale();
  const { meses, ahora, momento, andando, nueva, mesInicio, desdeVacia, datos } = llenado;
  if (!datos) return null;
  const m3 = (x: number) => formatearEntero(volumenRedondo(x), locale);
  const cap = datos.params.capacidad_m3;
  const sobreMuro = represa.sobre_muro;
  const peor = meses?.reduce((a, b) => (b.volumen_m3 < a.volumen_m3 ? b : a));
  const boton = (prendido: boolean) =>
    `px-2 py-1 text-[10px] transition-colors ${prendido ? 'bg-water-700 text-white' : 'bg-white text-ink-700 hover:bg-bone-100'}`;

  return (
    <div className="absolute left-0 right-0 bottom-0 z-[1150] no-print bg-white/95 backdrop-blur-sm border-t-2 border-ink-200 max-h-[45vh] overflow-y-auto">
      <div className="flex items-center justify-between gap-2 px-3 py-1.5 border-b border-bone-200">
        <div className="flex items-center gap-2 min-w-0">
          <Waves className="w-3.5 h-3.5 shrink-0 text-water-700" />
          <span className="text-xs font-semibold text-ink-800">{t('Llenado de la represa: entran {m3} m³', { m3: m3(cap) })}</span>
        </div>
        <button onClick={llenado.apagar} title={t('Cerrar el llenado')} className="text-ink-700/60 hover:text-ink-800">
          <X className="w-4 h-4" />
        </button>
      </div>

      {sobreMuro ? (
        <div className="px-3 py-2 space-y-1 text-[11px] text-clay-800">
          {avisosNivelSobreMuro(sobreMuro).map(a => <p key={a.clave}>{oracion(a)}</p>)}
        </div>
      ) : !meses || !ahora || !peor ? (
        <p className="px-3 py-2 text-[11px] text-clay-800">{t('Faltan datos para la cuenta: revisá la cuenca de aporte y el coeficiente en la pestaña Represa.')}</p>
      ) : (
        <div className="grid gap-3 px-3 py-2 md:grid-cols-[minmax(220px,280px)_1fr_minmax(220px,300px)]">
          <div>
            <div className="mb-1.5 inline-flex rounded-lg border border-ink-200 overflow-hidden">
              <button className={boton(nueva)} aria-pressed={nueva} onClick={() => llenado.elegir(true)}>{t('Recién hecha')}</button>
              <button className={boton(!nueva)} aria-pressed={!nueva} onClick={() => llenado.elegir(false)}>{t('Un año cualquiera')}</button>
            </div>
            {nueva && desdeVacia ? (
              <>
                <p className="text-[10px] text-ink-700/70">{t('Vacía, con años promedio, se llena en')}</p>
                <p className="text-2xl font-bold text-water-800 leading-tight">
                  {desdeVacia.seLlenaEn === null
                    ? t('No se llena')
                    : desdeVacia.seLlenaEn === 1 ? t('1 mes') : t('{n} meses', { n: desdeVacia.seLlenaEn })}
                </p>
                {desdeVacia.seLlenaEn === null && (
                  <p className="text-[10px] text-ink-700/70">
                    {t('En {n} meses lo más que junta es el {pct} % de lo que entra.', { n: MESES_TOPE, pct: Math.round(desdeVacia.maximo * 100) })}
                  </p>
                )}
                <label className="mt-1 flex items-center gap-1.5 text-[10px] text-ink-700/70">
                  {t('La obra se termina en')}
                  <select value={mesInicio} onChange={e => llenado.empezarEn(parseInt(e.target.value, 10))}
                    className="bg-white border border-bone-200 rounded px-1.5 py-0.5 text-ink-900">
                    {MESES_NOMBRE.map((n, i) => <option key={n} value={i}>{t(n)}</option>)}
                  </select>
                </label>
              </>
            ) : (
              <>
                <p className="text-[10px] text-ink-700/70">{t('En el peor mes, {mes}, le queda', { mes: t(MESES_NOMBRE[peor.mes]!) })}</p>
                <p className="text-2xl font-bold text-water-800 leading-tight">{t('{m3} m³', { m3: m3(peor.volumen_m3) })}</p>
                <p className="text-[10px] text-ink-700/70">{t('{pct} % de lo que entra', { pct: peor.llenado_pct })}</p>
              </>
            )}
          </div>

          <div className="min-w-0">
            <div className="flex items-end gap-2">
              <button onClick={llenado.alternarMarcha} title={andando ? t('Pausar el llenado') : t('Correr el llenado')}
                className="flex items-center justify-center w-7 h-7 shrink-0 rounded-full border border-ink-200 text-ink-800 hover:bg-bone-100 transition-colors">
                {andando ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>
              <div className="flex-1 min-w-0">
                <div className="flex items-end gap-px h-12" aria-hidden>
                  {meses.map((m, k) => (
                    <div key={k} className="flex-1 rounded-t-sm" style={{
                      height: `${Math.max(3, m.llenado_pct)}%`,
                      background: colorDelMes(m), opacity: k <= momento ? 1 : 0.3,
                    }} />
                  ))}
                </div>
                <input type="range" min={0} max={meses.length - 1} step={1} value={momento}
                  onChange={e => llenado.irA(parseInt(e.target.value, 10))}
                  aria-label={t('Mes del llenado')} className="w-full accent-water-700" />
              </div>
            </div>
            <p className="text-[10px] text-ink-700/80">
              {t('Fin de {mes}: {volumen} m³ ({pct} %). Entraron {aporte} m³; se fueron {perdida} m³ por evaporación e infiltración y {uso} m³ de consumo.', {
                mes: t(MESES_NOMBRE[ahora.mes]!), volumen: m3(ahora.volumen_m3), pct: ahora.llenado_pct, aporte: m3(ahora.aporte_m3),
                perdida: m3(ahora.evap_m3 + ahora.infiltr_m3), uso: m3(ahora.demanda_m3 - ahora.deficit_m3),
              })}
              {ahora.deficit_m3 > 0 && <b className="text-clay-800"> {t('Faltan {m3} m³ para lo que se consume.', { m3: m3(ahora.deficit_m3) })}</b>}
            </p>
          </div>

          <div className="space-y-1.5">
            {!llenado.seDibuja && (
              <p className="text-[10px] text-clay-800">{t('El agua no se dibuja: el relieve cargado no da la misma represa que la calculada. Volvé a calcularla en la pestaña Represa.')}</p>
            )}
            <SaludCalculo confianza={datos.confianza} plegada />
          </div>
        </div>
      )}

      <p className="px-3 pb-2 text-[9px] text-ink-700/65 leading-snug">
        {t('Son doce meses promedio repetidos: un año seco tarda más y uno lluvioso, menos. El consumo cuenta desde el primer mes. El borde del agua tiene la precisión del relieve y no sirve para replantear la obra.')}
      </p>
    </div>
  );
}

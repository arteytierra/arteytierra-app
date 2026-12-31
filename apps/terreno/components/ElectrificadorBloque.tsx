/**
 * El electrificador, colgado de los metros de alambrado del menú de manejos.
 *
 * Bloque aparte de `PastoreoPanel` porque es la otra mitad de la compra: el
 * panel dice cuántos metros de alambre, esto dice qué equipo los sostiene y las
 * dos cosas que lo hacen fallar aunque el equipo esté bien.
 *
 * Ver `lib/electrificador.ts` para las fuentes y para la contradicción entre dos
 * de ellas, que acá se muestra en pantalla en vez de resolverse a escondidas.
 */
'use client';

import { formatearDecimales, formatearNumero } from '@arteytierra/i18n/numeros';
import { useMemo, useState } from 'react';
import { Zap, TriangleAlert } from 'lucide-react';
import {
  dimensionarElectrificador, ALAMBRES, VOLTAJE_PUNTA, BANDAS_VEGETACION,
  type CargaVegetacion,
  FUENTE_NRCS_382, FUENTE_KURTZ_FREY, FUENTE_BOOHER, FUENTE_ONTARIO,
} from '@/lib/electrificador';
import { useLocale, useOracion, useTextos, useTextosRicos } from '@/lib/contextoIdioma';
import { EntradaNumero } from './EntradaNumero';

export function ElectrificadorBloque({ alambrado_m }: { alambrado_m: number }) {
  const locale = useLocale();
  const t = useTextos();
  const tr = useTextosRicos();
  const oracion = useOracion();
  const [hilos, setHilos]   = useState<number | null>(2);
  const [veg, setVeg]       = useState<CargaVegetacion>('media');
  const [alam, setAlam]     = useState('cal12_5');
  const [animal, setAnimal] = useState('vacunos');

  const r = useMemo(() => dimensionarElectrificador({
    largo_cerco_m: Math.max(0, alambrado_m),
    hilos:         Math.max(1, hilos || 1),
    vegetacion:    veg,
    alambre_id:    alam,
    animal_id:     animal,
  }), [alambrado_m, hilos, veg, alam, animal]);

  if (alambrado_m <= 0) return null;

  return (
    <details className="bg-white rounded-xl border border-bone-200 overflow-hidden group">
      <summary className="px-3 py-2 text-[11px] font-medium text-ink-700 cursor-pointer select-none flex items-center gap-1.5 hover:bg-bone-50">
        <Zap className="w-3 h-3 text-amber-600" />
        {t('El electrificador para esos {alambrado} m', { alambrado: formatearNumero(alambrado_m, locale) })}
      </summary>

      <div className="px-3 pb-3 space-y-3">
        <div className="grid grid-cols-2 gap-2">
          <Campo label={t('Hilos electrificados')}>
            <EntradaNumero valor={hilos} alCambiar={setHilos} min={1} max={12}
              className="w-full px-2 py-1.5 text-xs rounded-lg border border-bone-200 bg-white" />
          </Campo>
          <Campo label={t('Vegetación sobre el alambre')}>
            <select value={veg} onChange={e => setVeg(e.target.value as CargaVegetacion)}
              className="w-full px-2 py-1.5 text-xs rounded-lg border border-bone-200 bg-white">
              {BANDAS_VEGETACION.map(b => <option key={b.id} value={b.id}>{t(b.nombre)}</option>)}
            </select>
          </Campo>
          <Campo label={t('Alambre')}>
            <select value={alam} onChange={e => setAlam(e.target.value)}
              className="w-full px-2 py-1.5 text-xs rounded-lg border border-bone-200 bg-white">
              {ALAMBRES.map(a => <option key={a.id} value={a.id}>{t(a.nombre)}</option>)}
            </select>
          </Campo>
          <Campo label={t('Animal a contener')}>
            <select value={animal} onChange={e => setAnimal(e.target.value)}
              className="w-full px-2 py-1.5 text-xs rounded-lg border border-bone-200 bg-white">
              {VOLTAJE_PUNTA.map(v => <option key={v.id} value={v.id}>{t(v.nombre)}</option>)}
            </select>
          </Campo>
        </div>

        {/* ── Energía: las dos cotas publicadas, y por qué son dos ───────── */}
        <div className="grid grid-cols-3 gap-2">
          <Caja label={t('Equipo')} valor={`${formatearDecimales(r.joules.recomendado_j, 1, locale)} J`}
            sub={t('joules de SALIDA, no almacenados')} fuerte />
          <Caja label={t('Varilla de tierra')} valor={`${formatearDecimales(r.tierra.metros_varilla, 1, locale)} m`}
            sub={t('{varillas} varillas de {largo_varilla} m, cada {separacion} m', { varillas: r.tierra.varillas, largo_varilla: formatearDecimales(r.tierra.largo_varilla_m, 2, locale), separacion: formatearDecimales(r.tierra.separacion_m, 1, locale) })} />
          <Caja label={t('A medir en la punta')} valor={`${formatearNumero(r.objetivo.volts, locale)} V`}
            sub={t('con voltímetro, no con la cuenta')} />
        </div>

        <p className="text-[10px] text-ink-700/70 leading-relaxed bg-bone-50 rounded-lg px-2.5 py-2">
          {tr('*Las dos fuentes publicadas no coinciden, y las dos tienen razón.* Por recorrido de cerco —hilos unidos en las puntas, que trabajan en paralelo— dan *{cota_cerco_j} J*; por alambre energizado y fuga de vegetación dan *{cota_alambre_j} J*. La primera mira la resistencia del conductor, la segunda la fuga: con el alambre limpio manda una y con pasto encima manda la otra. {explicacion} Se recomienda la mayor.', {
            cota_cerco_j: formatearDecimales(r.joules.cota_cerco_j, 1, locale),
            cota_alambre_j: formatearDecimales(r.joules.cota_alambre_j, 1, locale),
            explicacion: oracion(r.joules.explicacion),
          })}
        </p>

        <p className="text-[10px] text-ink-700/70 leading-relaxed">
          {tr('*El alambre pesa más que el equipo en una tirada larga.*')}{' '}
          {r.conductor.veces_referencia < 1.05
            ? t('Este alambre tiene la resistencia del calibre 12,5 que la fuente recomienda para alambrado permanente.')
            : t('Este alambre tiene {veces} veces la resistencia del calibre 12,5 que la fuente recomienda para alambrado permanente.', {
                veces: r.conductor.veces_referencia < 10
                  ? formatearDecimales(r.conductor.veces_referencia, 1, locale)
                  : Math.round(r.conductor.veces_referencia),
              })}{' '}
          {tr('Con {metros} m de alambre energizado, el circuito queda en *{ohm} Ω*.', {
            metros: formatearNumero(r.conductor.alambre_total_m, locale),
            ohm: formatearDecimales(r.conductor.resistencia_ohm, 0, locale),
          })}
        </p>

        <p className="text-[10px] text-ink-700/70 leading-relaxed">{oracion(r.a_medir)}</p>

        <p className="text-[10px] text-ink-700/70 leading-relaxed bg-bone-50 rounded-lg px-2.5 py-2">
          {tr('*El ensayo de la tierra*, que es la única verificación publicada que existe y la que casi nadie hace: {ensayo}', {
            ensayo: oracion(r.tierra.ensayo),
          })}
        </p>

        {r.avisos.map((a, i) => (
          <p key={i} className="text-[10px] text-ink-700/70 leading-relaxed flex gap-1.5">
            <TriangleAlert className="w-3 h-3 shrink-0 mt-0.5 text-amber-600" />{oracion(a)}
          </p>
        ))}

        <p className="text-[9px] text-ink-700/45 italic leading-relaxed">
          {t('Voltaje en la punta, salida mínima bajo carga y mínimo de varillas: {fuente_nrcs_382}. Resistencia por calibre, regla de varilla por joule y ensayo de la tierra: {fuente_kurtz_frey}. Las dos lecturas sobre los hilos: {fuente_booher} y {fuente_ontario}. El equipo tiene que entregar al menos {salida_min_bajo_carga_v} V con el alambrado cargado, y los aisladores aguantar 10.000 V.', {
            fuente_nrcs_382: FUENTE_NRCS_382, fuente_kurtz_frey: FUENTE_KURTZ_FREY,
            fuente_booher: FUENTE_BOOHER, fuente_ontario: FUENTE_ONTARIO,
            salida_min_bajo_carga_v: formatearNumero(r.salida_min_bajo_carga_v, locale),
          })}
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

function Caja({ label, valor, sub, fuerte }: {
  label: string; valor: string; sub: string; fuerte?: boolean;
}) {
  return (
    <div className={`rounded-xl border p-2.5 ${fuerte ? 'bg-moss-700 border-moss-700 text-bone-50' : 'bg-white border-bone-200 text-ink-900'}`}>
      <p className="text-[10px] opacity-70 mb-0.5">{label}</p>
      <p className="font-mono text-sm font-bold leading-tight">{valor}</p>
      <p className="text-[9px] opacity-70 mt-0.5 leading-tight">{sub}</p>
    </div>
  );
}

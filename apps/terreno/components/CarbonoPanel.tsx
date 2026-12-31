'use client';

/**
 * Pestaña "Carbono": stock actual en el suelo + captura adicional según las
 * prácticas regenerativas que se activen. Gancho de MRV, orientativo.
 *
 * Cada práctica muestra su valor con la unidad que le corresponde: las de
 * manejo entregan una tasa por año mientras duren, y las enmiendas una
 * cantidad por aplicación que no se repite sola. La distinción está explicada
 * en `lib/carbono.ts`; mezclarlas era lo que inflaba la proyección.
 */
import { formatearHasta } from '@arteytierra/i18n/numeros';
import { useMemo, useEffect } from 'react';
import { useState } from 'react';
import { Wind, Info } from 'lucide-react';
import { calcularCarbono, PRACTICAS, type CarbonoResumen } from '@/lib/carbono';
import type { DatosSuelo } from '@/lib/suelos';
import type { DatosCobertura } from '@/lib/cobertura';
import { useLocale, useTextos, useTextosRicos } from '@/lib/contextoIdioma';

interface Props {
  areaHa: number;
  datosSuelo: DatosSuelo | null;
  datosCobertura: DatosCobertura | null;
  onResumen: (r: CarbonoResumen | null) => void;
}

export function CarbonoPanel({ areaHa, datosSuelo, datosCobertura, onResumen }: Props) {
  const locale = useLocale();
  const t = useTextos();
  const tr = useTextosRicos();
  const [activas, setActivas] = useState<string[]>(['pastoreo', 'cobertura']);

  const resumen = useMemo(() => {
    if (areaHa <= 0) return null;
    return calcularCarbono(
      areaHa,
      datosSuelo?.carbono_org ?? null,
      datosSuelo?.densidad_ap ?? null,
      activas,
    );
  }, [areaHa, datosSuelo, activas]);

  useEffect(() => { onResumen(resumen); }, [resumen, onResumen]);

  const toggle = (id: string) => setActivas(a => a.includes(id) ? a.filter(x => x !== id) : [...a, id]);

  const fmt = (v: number) => formatearHasta(v, 1, locale);

  if (areaHa <= 0) {
    return <p className="text-sm text-ink-700/50">{t('Dibujá el predio (3+ mojones) para estimar el carbono.')}</p>;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Wind className="w-4 h-4 text-moss-700" />
        <h3 className="text-sm font-semibold text-ink-950">{t('Carbono del predio')}</h3>
      </div>

      {/* Stock actual del suelo */}
      <div className="rounded-lg border border-bone-200 bg-white p-3">
        <p className="text-[10px] uppercase tracking-wide text-ink-700/50 mb-1">{t('Stock actual en el suelo (0–30 cm)')}</p>
        {resumen?.stock_suelo_tCO2e != null ? (
          <div className="flex items-end justify-between">
            <p className="text-2xl font-semibold text-moss-900">{fmt(resumen.stock_suelo_tCO2e)} <span className="text-sm font-normal text-ink-700/60">t CO₂e</span></p>
            <p className="text-xs text-ink-700/60">{fmt(resumen.stock_suelo_tCO2e_ha ?? 0)} t CO₂e/ha</p>
          </div>
        ) : (
          <p className="text-xs text-ink-700/50">{tr('Cargá el análisis de *Suelo* para estimar el stock (usa carbono orgánico y densidad aparente).', undefined, (x) => <span className="font-medium">{x}</span>)}</p>
        )}
      </div>

      {/* Prácticas regenerativas */}
      <div>
        <p className="text-[10px] uppercase tracking-wide text-ink-700/50 mb-1.5">{t('Prácticas a implementar')}</p>
        <div className="space-y-1">
          {PRACTICAS.map(p => (
            <label key={p.id} className="flex items-start gap-2 text-sm text-ink-800 cursor-pointer">
              <input type="checkbox" checked={activas.includes(p.id)} onChange={() => toggle(p.id)} className="accent-moss-700 mt-1" />
              <span className="flex-1">
                {t(p.nombre)}
                <span className="block text-[10px] text-ink-700/50 leading-snug">{t(p.fuente)}</span>
              </span>
              <span className="text-[11px] font-mono text-ink-700/50 shrink-0 text-right">
                {fmt(p.valor_tC_ha)}
                <span className="block text-[9px] font-sans">
                  {p.forma === 'pulso' ? t('tC/ha por aplicación') : 'tC/ha·a'}
                </span>
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Captura potencial */}
      <div className="rounded-lg border border-moss-200 bg-moss-50 p-3 space-y-2">
        <p className="text-[10px] uppercase tracking-wide text-moss-900/70">{t('Potencial de captura')}</p>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className="text-xl font-semibold text-moss-900">{fmt(resumen?.captura_anual_tCO2e ?? 0)}</p>
            <p className="text-[10px] text-ink-700/60">{t('t CO₂e / año')}</p>
          </div>
          <div>
            <p className="text-xl font-semibold text-moss-900">{fmt(resumen?.captura_10anios_tCO2e ?? 0)}</p>
            <p className="text-[10px] text-ink-700/60">{t('t CO₂e en 10 años')}</p>
          </div>
        </div>
        {resumen != null && (resumen.pulso_unico_tCO2e ?? 0) > 0 && (
          <p className="text-[11px] text-ink-700/70">
            {tr('Más *{pulso_unico} t CO₂e* por cada aplicación de enmienda, que no se repite sola: ya está contada una vez en los diez años.', {
              pulso_unico: fmt(resumen.pulso_unico_tCO2e ?? 0),
            }, (x) => <span className="font-medium">{x}</span>)}
          </p>
        )}
        {resumen && resumen.captura_anual_tCO2e > 0 && (
          <p className="text-[11px] text-ink-700/70">{t('≈ compensar {autos} autos por año.', {
            autos: fmt(resumen.autos_equiv_anio),
          })}</p>
        )}
        {resumen?.cota_superior && (
          <p className="text-[11px] text-ink-700/70">
            {tr('Con tres o más prácticas de manejo a la vez, este total es un *techo y no una expectativa*: la literatura muestra sinergia entre pares de prácticas, pero nadie publicó el apilado de todas, y sumar las tasas da por encima de lo observado.', undefined, (x) => <span className="font-medium">{x}</span>)}
          </p>
        )}
        {resumen != null && (resumen.sin_captura?.length ?? 0) > 0 && (
          <p className="text-[11px] text-ink-700/70">
            {tr('No suma carbono al perfil: *{sin_captura}*. Con muestreo profundo la siembra directa redistribuye el carbono —gana arriba y pierde abajo— en vez de agregarlo. Vale por la erosión, la infiltración y la estructura, no por el carbono.', {
              sin_captura: (resumen.sin_captura ?? []).map(n => t(n)).join(', '),
            }, (x) => <span className="font-medium">{x}</span>)}
          </p>
        )}
      </div>

      {datosCobertura && (
        <p className="text-[11px] text-ink-700/60">
          {tr('Cobertura arbolada actual: *{arbolado} %* del predio (contexto para agroforestería).', {
            arbolado: Math.round(datosCobertura.arbolado_pct),
          }, (x) => <span className="font-medium">{x}</span>)}
        </p>
      )}

      <p className="text-[10px] text-ink-700/50 flex gap-1.5 leading-relaxed">
        <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
        {t('Estimación orientativa. Cada tasa viaja con su fuente y su rango publicado, y ninguna fuente es argentina: en agroforestería el rango abarca un factor 20, así que el valor del medio no se lee solo. Para créditos de carbono o reportes formales se requiere muestreo de suelo y una metodología certificada.')}
      </p>
    </div>
  );
}

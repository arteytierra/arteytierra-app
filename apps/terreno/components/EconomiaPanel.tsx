'use client';

/**
 * Pestaña "Economía": presupuesto de obras (con cantidades traídas del proyecto)
 * y retorno simple (payback).
 *
 * El precio viene cargado sólo donde hay uno publicado, y abajo dice cuál es y
 * qué incluye. En el resto el campo queda vacío y a la vista, y el total se
 * anuncia como parcial hasta que alguien lo complete. Ver `lib/economia.ts`.
 */
import { useMemo, useEffect, useState } from 'react';
import { DollarSign, Plus, Trash2, Wand2 } from 'lucide-react';
import { formatearDecimales } from '@arteytierra/i18n/numeros';
import {
  calcularEconomia, entradaDesdeResumen, formatearMoneda, necesitaDolar, notasDePrecio,
  nuevoRubro, rubrosDesdeProyecto, rubrosSinPrecio, traerCantidades, SIGNO,
  type EconomiaResumen, type EntradaEconomia, type RubroPresupuesto, type Importe, type Moneda,
} from '@/lib/economia';
import type { MetricasPoligono } from '@/lib/geometria';
import type { RedAguaResumen } from '@/lib/hidraulica';
import type { RepresaResumen } from '@/lib/represa';
import type { RiegoResumen } from '@/lib/riego';
import { useLocale, useOracion, useTextos } from '@/lib/contextoIdioma';
import { CampoNumero } from './CampoNumero';

interface Props {
  metricas: MetricasPoligono | null;
  redAgua:  RedAguaResumen | null;
  represa:  RepresaResumen | null;
  riego:    RiegoResumen | null;
  /** El dólar con el que cobra acequia, de arranque. `null` si la web no contestó. */
  arsPorUsd: number | null;
  resumenInicial: EconomiaResumen | null;
  onResumen: (r: EconomiaResumen | null) => void;
}

const SIN_IMPORTE: Importe = { valor: 0, moneda: 'USD' };

export function EconomiaPanel({ metricas, redAgua, represa, riego, arsPorUsd, resumenInicial, onResumen }: Props) {
  const t = useTextos();
  const locale = useLocale();
  const oracion = useOracion();
  // Un presupuesto guardado conserva su dólar: abrirlo otro día no lo mueve solo.
  const [entrada, setEntrada] = useState<EntradaEconomia>(() => {
    const e = resumenInicial ? entradaDesdeResumen(resumenInicial)
      : { rubros: [], moneda: 'USD' as Moneda, ingreso: SIN_IMPORTE, costoOperativo: SIN_IMPORTE, arsPorUsd: null };
    return { ...e, arsPorUsd: e.arsPorUsd ?? arsPorUsd };
  });
  const { moneda } = entrada;

  const resumen = useMemo(() => calcularEconomia(entrada), [entrada]);
  const hayRubros = entrada.rubros.length > 0;
  useEffect(() => { onResumen(hayRubros ? resumen : null); }, [resumen, hayRubros, onResumen]);

  const cambiar = (c: Partial<EntradaEconomia>) => setEntrada(e => ({ ...e, ...c }));
  const conRubros = (f: (rs: readonly RubroPresupuesto[]) => RubroPresupuesto[]) =>
    setEntrada(e => ({ ...e, rubros: f(e.rubros) }));
  const editar = (id: string, c: Partial<RubroPresupuesto>) =>
    conRubros(rs => rs.map(r => r.id === id ? { ...r, ...c } : r));
  const traer = () =>
    conRubros(rs => traerCantidades(rs, rubrosDesdeProyecto({ metricas, redAgua, represa, riego }, a => oracion(a))));

  const faltan = rubrosSinPrecio(resumen.rubros).length;
  const notas = notasDePrecio(entrada.rubros);
  const plata = (v: number) => v === 0 ? '—' : formatearMoneda(v, moneda, locale);
  const anios = resumen.payback_anios != null ? formatearDecimales(resumen.payback_anios, 1, locale) : null;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-moss-700" />
          <h3 className="text-sm font-semibold text-ink-950">{t('Presupuesto')}</h3>
        </div>
        <div className="flex rounded-lg border border-bone-200 overflow-hidden text-[11px]">
          {(['USD', 'ARS'] as Moneda[]).map(m => (
            <button key={m} onClick={() => cambiar({ moneda: m })}
              className={`px-2 py-1 transition-colors ${moneda === m ? 'bg-moss-700 text-bone-50' : 'text-ink-700/60 hover:bg-bone-50'}`}>{m}</button>
          ))}
        </div>
      </div>

      {necesitaDolar(entrada) && (
        <div className="rounded-lg border border-bone-200 bg-bone-50/50 px-2.5 py-2 space-y-1">
          <label className="flex items-center justify-between text-[11px] text-ink-700/70">
            {t('Pesos por dólar')}
            <CampoNumero valor={entrada.arsPorUsd ?? 0} alCambiar={n => cambiar({ arsPorUsd: n > 0 ? n : null })}
              rotulo={t('Pesos por dólar')} vacio="$" falta={entrada.arsPorUsd === null} />
          </label>
          <p className="text-[10px] text-ink-700/75 leading-relaxed">
            {arsPorUsd !== null
              ? t('Con este valor se pasa de una moneda a la otra. De entrada viene el que usa acequia para cobrar: cambialo por el tuyo.')
              : t('Poné a cuánto está el dólar para pasar los precios de una moneda a la otra.')}
          </p>
        </div>
      )}

      <div className="flex gap-2">
        <button onClick={traer} className="flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg bg-moss-100 hover:bg-moss-200 text-moss-900 transition-colors">
          <Wand2 className="w-3.5 h-3.5" />{' '}{t('Traer cantidades del proyecto')}
        </button>
        <button onClick={() => conRubros(rs => [...rs, nuevoRubro()])} className="flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-bone-200 hover:bg-bone-50 text-ink-700 transition-colors">
          <Plus className="w-3.5 h-3.5" />{' '}{t('Fila')}
        </button>
      </div>

      {/* El renglón de movimiento de suelo tomaba su cantidad de la capacidad
          embalsada, que es el AGUA. Ahora no sale sin el volumen calculado del
          muro, y el aviso reemplaza al número equivocado. Ver `materiales.ts`. */}
      {represa && (
        <p className="text-[11px] text-clay-800 bg-clay-500/5 border border-clay-500/20 rounded-lg px-2.5 py-2 leading-relaxed">
          {t('El movimiento de suelo de la represa no entra acá: el volumen de tierra del muro no se puede deducir de la capacidad embalsada. Dimensioná el muro en la pestaña Represa y traé el volumen medido en banco desde ahí.')}
        </p>
      )}

      {!hayRubros ? (
        <p className="text-xs text-ink-700/50">{t('Traé las cantidades del proyecto (perímetro, cañerías, represa, riego) o agregá filas manualmente. Los precios son editables.')}</p>
      ) : (
        // Dos líneas por renglón. En una sola, con el panel en su ancho de
        // siempre, al concepto le quedaban unos treinta píxeles.
        <div className="space-y-2.5">
          {resumen.rubros.map(r => (
            <div key={r.id} className="space-y-1">
              <div className="flex items-center gap-1">
                <input value={r.concepto} onChange={e => editar(r.id, { concepto: e.target.value })} placeholder={t('Concepto')}
                  className="flex-1 min-w-0 text-[11px] bg-white border border-bone-200 rounded px-1.5 py-0.5 text-ink-900 focus:outline-none focus:border-moss-500" />
                <button onClick={() => conRubros(rs => rs.filter(x => x.id !== r.id))} className="w-4 text-ink-700/30 hover:text-clay-600 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
              <div className="flex items-center gap-1 text-[11px] text-ink-700/60">
                <CampoNumero valor={r.cantidad} alCambiar={n => editar(r.id, { cantidad: n })}
                  rotulo={`${t('Cantidad')} (${t(r.unidad)})`} />
                <span className="min-w-8">{t(r.unidad)} ×</span>
                {/* Un precio escrito a mano deja de ser el publicado, y su nota se va con él. */}
                <CampoNumero valor={r.precioUnit} alCambiar={n => editar(r.id, { precio: { valor: n, moneda }, precioRef: undefined })}
                  rotulo={`${t('Precio')} (${SIGNO[moneda]}/${t(r.unidad)})`} vacio={`${SIGNO[moneda]}/${t(r.unidad)}`} falta={r.precioUnit === 0} />
                <span className="ml-auto font-mono text-ink-900 whitespace-nowrap">{plata(r.subtotal)}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {hayRubros && (
        <>
          {/* Por categoría */}
          <div className="rounded-lg border border-bone-200 bg-bone-50/50 p-2.5 space-y-1">
            {resumen.porCategoria.map(c => (
              <div key={c.categoria} className="flex items-center justify-between text-[11px]">
                <span className="text-ink-700/60">{t(c.categoria)}</span>
                <span className="font-mono text-ink-800">{plata(c.subtotal)}</span>
              </div>
            ))}
            <div className="flex items-center justify-between pt-1 mt-1 border-t border-bone-200">
              <span className="text-sm font-semibold text-ink-950">{faltan > 0 ? t('Total parcial') : t('Total')}</span>
              <span className="text-sm font-semibold text-moss-900">{plata(resumen.total)}</span>
            </div>
            {faltan > 0 && (
              <p className="text-[11px] text-clay-800 leading-relaxed">
                {faltan === 1
                  ? t('Falta el precio de 1 renglón: la inversión es mayor que este total.')
                  : t('Faltan los precios de {n} renglones: la inversión es mayor que este total.', { n: faltan })}
              </p>
            )}
          </div>

          {/* Retorno */}
          <div className="rounded-lg border border-bone-200 bg-white p-3 space-y-2">
            <p className="text-[10px] uppercase tracking-wide text-ink-700/75">{t('Retorno estimado')}</p>
            <label className="flex items-center justify-between text-[11px] text-ink-700/70">
              {t('Ingreso anual esperado')}
              <CampoNumero valor={resumen.ingresoAnual} alCambiar={valor => cambiar({ ingreso: { valor, moneda } })}
                rotulo={t('Ingreso anual esperado')} />
            </label>
            <label className="flex items-center justify-between text-[11px] text-ink-700/70">
              {t('Costo operativo anual')}
              <CampoNumero valor={resumen.costoOperativoAnual} alCambiar={valor => cambiar({ costoOperativo: { valor, moneda } })}
                rotulo={t('Costo operativo anual')} />
            </label>
            <div className="flex items-center justify-between pt-1 border-t border-bone-100">
              <span className="text-[11px] text-ink-700/60">{t('Recuperación de la inversión')}</span>
              <span className="text-sm font-semibold text-moss-900">
                {anios === null ? '—' : faltan > 0 ? t('al menos {payback} años', { payback: anios }) : t('{payback} años', { payback: anios })}
              </span>
            </div>
            {anios === null && resumen.total > 0 && (
              <p className="text-[10px] text-ink-700/75">{t('Cargá un margen anual positivo (ingreso > costo) para calcular el repago.')}</p>
            )}
          </div>
        </>
      )}

      {notas.length > 0 && (
        <div className="space-y-1">
          <p className="text-[10px] uppercase tracking-wide text-ink-700/75">{t('De dónde salen los precios')}</p>
          {notas.map(n => <p key={n} className="text-[10px] text-ink-700/75 leading-relaxed">{t(n)}</p>)}
        </div>
      )}
      <p className="text-[10px] text-ink-700/75 leading-relaxed">
        {t('Las cantidades salen de lo ya calculado en el proyecto. Viene con precio sólo lo que tiene uno publicado, y es de Argentina: ajustalo a tu zona y a tus proveedores.')}
      </p>
    </div>
  );
}

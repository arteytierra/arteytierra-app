'use client';

import { formatearDecimales, formatearNumero } from '@arteytierra/i18n/numeros';
import { useState, useMemo, useCallback, useEffect } from 'react';
import { Plus, Trash2, Droplets, Cloud } from 'lucide-react';
import {
  calcularCaptacion,
  coefDeSuperficie,
  nuevaSuperficieDefault,
  nuevaConsumoDefault,
  TIPOS_SUPERFICIE,
  CONSUMO_REFS,
  FUENTES_CONSUMO,
  type Superficie,
  type TipoSuperficie,
  type ConsumoCategoria,
  type TipoConsumo,
  type CaptacionSnapshot,
} from '@/lib/captacion';
import type { GrupoHidro } from '@/lib/cuenca';
import type { DatosClima } from '@/lib/clima';
import { MESES } from '@/lib/clima';
import { EntradaNumero } from './EntradaNumero';
import { EscurrimientoTabla } from './EscurrimientoTabla';
import { useLocale, useOracion, useTextos, useTextosRicos } from '@/lib/contextoIdioma';

/** Superficies que son ladera y no obra: las únicas que la tabla 8.3 cubre. */
const SUELO_NATURAL = new Set<TipoSuperficie>(['suelo_pasto', 'suelo_bosque', 'suelo_cultivo']);

interface Props {
  datosClima:  DatosClima | null;
  onIrAClima:  () => void;
  /** Textura del suelo (% arcilla / % arena): sugiere la clase de la tabla 8.3. */
  texturaSuelo?: { arcilla_pct: number; arena_pct: number } | null;
  /**
   * Grupo hidrológico del suelo del predio (A a D), de SoilGrids por
   * Saxton-Rawls. Es lo que hace que las tres superficies de ladera dejen de
   * usar un coeficiente plano: sobre suelo arenoso el plano sobreestimaba la
   * captación hasta 3,9 veces. `null` mientras el análisis de suelo no llegó,
   * y ahí el panel lo dice en vez de disimularlo.
   */
  grupoHidro?: GrupoHidro | null;
  onSnapshot?: (snap: CaptacionSnapshot | null) => void;
  /** Datos cargados antes: al cambiar de pestaña el panel se desmonta, así
   *  vuelve con lo que había en vez de reiniciarse a los valores por defecto. */
  snapshotInicial?: CaptacionSnapshot | null;
}

export function CaptacionPanel({ datosClima, onIrAClima, texturaSuelo = null, grupoHidro = null, onSnapshot, snapshotInicial }: Props) {
  const locale = useLocale();
  const t = useTextos();
  const tr = useTextosRicos();
  // El nombre de cada fila nace en el idioma de la pantalla y se guarda así: desde
  // que existe es de quien lo cargó, que lo puede cambiar.
  const [superficies, setSuperficies] = useState<Superficie[]>(() => {
    if (snapshotInicial?.superficies?.length) return snapshotInicial.superficies;
    const una = nuevaSuperficieDefault();
    return [{ ...una, nombre: t(una.nombre) }];
  });
  const [consumos,    setConsumos]    = useState<ConsumoCategoria[]>(() => {
    if (snapshotInicial?.consumoCategorias?.length) return snapshotInicial.consumoCategorias;
    const uno = nuevaConsumoDefault();
    return [{ ...uno, nombre: t(uno.nombre) }];
  });

  // ── Superficies ─────────────────────────────────────────────────────────────
  const agregarSuperficie = useCallback(() => {
    setSuperficies(prev => [...prev, {
      ...nuevaSuperficieDefault(),
      id: crypto.randomUUID(),
      nombre: t('Superficie {n}', { n: prev.length + 1 }),
    }]);
  }, [t]);

  const eliminarSuperficie = useCallback((id: string) => {
    setSuperficies(prev => prev.filter(s => s.id !== id));
  }, []);

  const actualizarSuperficie = useCallback((id: string, campo: Partial<Superficie>) => {
    setSuperficies(prev => prev.map(s => {
      if (s.id !== id) return s;
      const next = { ...s, ...campo };
      if (campo.tipo && campo.tipo !== 'personalizado') {
        next.coef = coefDeSuperficie(campo.tipo, grupoHidro).coef;
      }
      return next;
    }));
  }, [grupoHidro]);

  // ── Consumos ────────────────────────────────────────────────────────────────
  const agregarConsumo = useCallback((tipo: TipoConsumo) => {
    const ref = CONSUMO_REFS[tipo];
    setConsumos(prev => [...prev, {
      id:                    crypto.randomUUID(),
      tipo,
      nombre:                t(ref.label),
      cantidad:              tipo === 'domestico' ? 4 : tipo === 'huerta' ? 50 : tipo === 'cultivo_extensivo' ? 1 : 10,
      litros_dia_por_unidad: ref.litros_dia_por_unidad,
    }]);
  }, [t]);

  const eliminarConsumo = useCallback((id: string) => {
    setConsumos(prev => prev.filter(c => c.id !== id));
  }, []);

  const actualizarConsumo = useCallback((id: string, campo: Partial<ConsumoCategoria>) => {
    setConsumos(prev => prev.map(c => {
      if (c.id !== id) return c;
      const next = { ...c, ...campo };
      if (campo.tipo) {
        next.litros_dia_por_unidad = CONSUMO_REFS[campo.tipo].litros_dia_por_unidad;
        next.nombre = t(CONSUMO_REFS[campo.tipo].label);
      }
      return next;
    }));
  }, [t]);

  // ── Cálculo ─────────────────────────────────────────────────────────────────
  const precipMensual = useMemo(
    () => datosClima?.meses.map(m => m.precip_mm) ?? Array(12).fill(0),
    [datosClima],
  );

  /**
   * Lo que se junta del suelo, separado de lo que se junta de los techos.
   *
   * La tabla 8.3 es de escurrimiento de ladera: entra por el clima y el suelo, y
   * no tiene nada que decir sobre una chapa. Por eso el segundo método sólo se
   * ofrece cuando hay superficie de suelo natural cargada, y compara únicamente
   * contra esa parte del cálculo.
   */
  const ladera = useMemo(() => {
    const ids = new Set(superficies.filter(s => SUELO_NATURAL.has(s.tipo)).map(s => s.id));
    const area_m2 = superficies.filter(s => ids.has(s.id)).reduce((a, s) => a + s.area_m2, 0);
    return { ids, ha: area_m2 / 10000 };
  }, [superficies]);

  const resultado = useMemo(() => {
    if (!datosClima || superficies.length === 0) return null;
    return calcularCaptacion(superficies, precipMensual, consumos, datosClima.lat);
  }, [superficies, precipMensual, consumos, datosClima]);

  /**
   * Emite el snapshot aunque todavía no haya cálculo. Antes salía `null` sin
   * clima cargado, y como el panel se desmonta al cambiar de pestaña, quien
   * tipeaba primero las superficies y los consumos —que se cargan uno por uno,
   * a mano— los perdía enteros sin ningún aviso.
   */
  useEffect(() => {
    if (!onSnapshot) return;
    const hayCarga = superficies.length > 0 || consumos.length > 0;
    onSnapshot(resultado || hayCarga ? { superficies, consumoCategorias: consumos, resultado } : null);
  }, [resultado, superficies, consumos, onSnapshot]);

  const inputCls =
    'w-full px-2.5 py-1.5 rounded-lg border border-bone-200 bg-white text-ink-950 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-moss-500/30 focus:border-moss-500 transition-colors';

  // ── Sin datos climáticos ─────────────────────────────────────────────────────
  if (!datosClima) {
    return (
      <div className="text-center py-8 px-4 space-y-3">
        <Cloud className="w-8 h-8 text-moss-700/40 mx-auto" />
        <p className="text-xs text-ink-700/60 leading-relaxed">
          {t('Para calcular la captación necesitás cargar los datos climáticos del terreno.')}
        </p>
        <button
          onClick={onIrAClima}
          className="mx-auto flex items-center gap-1.5 px-4 py-2 bg-moss-700 hover:bg-moss-900 text-bone-50 rounded-lg text-xs font-medium transition-colors"
        >
          <Cloud className="w-3.5 h-3.5" />
          {t('Ir a Clima y cargar datos')}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide">
        {t('Captación de agua de lluvia')}
      </p>

      {/* ── Superficies de captación ─────────────────────────────────────────── */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium text-ink-700">{t('Superficies de captación')}</p>
          <button
            onClick={agregarSuperficie}
            className="flex items-center gap-1 text-xs text-moss-700 hover:text-moss-900 transition-colors"
          >
            <Plus className="w-3 h-3" />{t('Agregar')}
          </button>
        </div>
        {superficies.map(s => (
          <SuperficieRow
            grupoHidro={grupoHidro}
            key={s.id}
            superficie={s}
            onUpdate={campo => actualizarSuperficie(s.id, campo)}
            onDelete={() => eliminarSuperficie(s.id)}
            soloUna={superficies.length === 1}
          />
        ))}
      </div>

      {/* ── Categorías de consumo ────────────────────────────────────────────── */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium text-ink-700">{t('Consumo por categoría')}</p>
          <AgregarConsumoMenu onAgregar={agregarConsumo} />
        </div>
        {consumos.map(c => (
          <ConsumoRow
            key={c.id}
            consumo={c}
            onUpdate={campo => actualizarConsumo(c.id, campo)}
            onDelete={() => eliminarConsumo(c.id)}
            soloUna={consumos.length === 1}
          />
        ))}
        {resultado && (
          <p className="text-xs text-ink-700/50 text-right">
            {tr('Total consumo: *{consumo_total_litros_dia} L/día · {consumo_anual} m³/año*', {
              consumo_total_litros_dia: formatearDecimales(resultado.consumo_total_litros_dia, 0, locale),
              consumo_anual: formatearDecimales(resultado.consumo_anual_m3, 1, locale),
            }, (x) => <span className="font-mono font-medium text-ink-900">{x}</span>)}
          </p>
        )}
      </div>

      {/* ── Resultados ──────────────────────────────────────────────────────── */}
      {resultado && (
        <>
          {/* Resumen anual */}
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-white rounded-xl p-3 border border-bone-200">
              <p className="text-xs text-water-500 flex items-center gap-1 mb-1">
                <Droplets className="w-3 h-3" />{t('Captación anual')}
              </p>
              <p className="font-mono text-sm font-bold text-ink-900">
                {formatearDecimales(resultado.captacion_anual_m3, 1, locale)} m³
              </p>
              <p className="text-xs text-ink-700/50">
                {formatearNumero(resultado.captacion_anual_litros, locale)} L
              </p>
            </div>
            <div className={`rounded-xl p-3 border ${resultado.balance_anual_m3 >= 0 ? 'bg-moss-50 border-moss-200' : 'bg-clay-100 border-clay-200'}`}>
              <p className="text-xs text-ink-700/60 mb-1">{t('Balance anual')}</p>
              <p className={`font-mono text-sm font-bold ${resultado.balance_anual_m3 >= 0 ? 'text-moss-700' : 'text-clay-700'}`}>
                {resultado.balance_anual_m3 > 0 ? '+' : ''}{formatearDecimales(resultado.balance_anual_m3, 1, locale)} m³
              </p>
              <p className="text-xs text-ink-700/50">
                {resultado.meses_deficit === 1
                  ? t('1 mes con déficit')
                  : t('{meses} meses con déficit', { meses: resultado.meses_deficit })}
              </p>
            </div>
          </div>

          {/* Segundo método, sólo para la parte que se junta del suelo. */}
          {ladera.ha > 0 && datosClima && (
            <EscurrimientoTabla
              precipAnualMm={precipMensual.reduce((s, p) => s + p, 0)}
              evapAnualMm={datosClima.meses.reduce((s, m) => s + m.etp_mm, 0)}
              areaHa={Math.round(ladera.ha * 100) / 100}
              texturaSuelo={texturaSuelo}
              comparar={{
                label: t('coeficiente de escorrentía'),
                m3: Math.round(resultado.captacion_por_superficie
                  .filter(s => ladera.ids.has(s.id))
                  .reduce((a, s) => a + s.anual_m3, 0)),
              }}
              queCapta={t('las superficies de suelo')}
            />
          )}

          {/* Desglose por superficie */}
          {resultado.captacion_por_superficie.length > 1 && (
            <div className="bg-white rounded-xl border border-bone-200 overflow-hidden">
              <div className="px-3 py-2 border-b border-bone-200">
                <p className="text-xs font-medium text-ink-700">{t('Captación por superficie')}</p>
              </div>
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-bone-50 border-b border-bone-200">
                    <th className="text-left px-3 py-1.5 text-ink-700/60 font-medium">{t('Superficie')}</th>
                    <th className="text-right px-2 py-1.5 text-water-500 font-medium">{t('Anual (m³)')}</th>
                    <th className="text-right px-3 py-1.5 text-ink-700/60 font-medium">%</th>
                  </tr>
                </thead>
                <tbody>
                  {resultado.captacion_por_superficie.map((s, i) => (
                    <tr key={s.id} className={`border-t border-bone-200/50 ${i % 2 === 0 ? '' : 'bg-bone-50/60'}`}>
                      <td className="px-3 py-1.5 text-ink-700 truncate max-w-[120px]">{s.nombre}</td>
                      <td className="px-2 py-1.5 text-right font-mono text-water-500">{formatearDecimales(s.anual_m3, 1, locale)}</td>
                      <td className="px-3 py-1.5 text-right font-mono text-ink-700/60">{formatearNumero(s.porcentaje, locale)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Desglose por categoría de consumo */}
          {resultado.consumo_por_categoria.length > 1 && (
            <div className="bg-white rounded-xl border border-bone-200 overflow-hidden">
              <div className="px-3 py-2 border-b border-bone-200">
                <p className="text-xs font-medium text-ink-700">{t('Consumo por categoría')}</p>
              </div>
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-bone-50 border-b border-bone-200">
                    <th className="text-left px-3 py-1.5 text-ink-700/60 font-medium">{t('Categoría')}</th>
                    <th className="text-right px-2 py-1.5 text-clay-700 font-medium">{t('L/día')}</th>
                    <th className="text-right px-2 py-1.5 text-clay-700 font-medium">{t('Anual (m³)')}</th>
                    <th className="text-right px-3 py-1.5 text-ink-700/60 font-medium">%</th>
                  </tr>
                </thead>
                <tbody>
                  {resultado.consumo_por_categoria.map((c, i) => (
                    <tr key={c.id} className={`border-t border-bone-200/50 ${i % 2 === 0 ? '' : 'bg-bone-50/60'}`}>
                      <td className="px-3 py-1.5 text-ink-700 truncate max-w-[100px]">{c.nombre}</td>
                      <td className="px-2 py-1.5 text-right font-mono text-clay-600">{formatearDecimales(c.litros_dia, 0, locale)}</td>
                      <td className="px-2 py-1.5 text-right font-mono text-clay-700">{formatearDecimales(c.anual_m3, 1, locale)}</td>
                      <td className="px-3 py-1.5 text-right font-mono text-ink-700/60">{formatearNumero(c.porcentaje, locale)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Balance estacional */}
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-ink-700">{t('Balance estacional')}</p>
            <div className="grid grid-cols-2 gap-2">
              {resultado.balance_trimestral.map(tri => {
                const ok = tri.balance_m3 >= 0;
                return (
                  <div
                    key={tri.nombre}
                    className={`rounded-xl p-2.5 border ${ok ? 'bg-moss-50 border-moss-200' : 'bg-clay-100 border-clay-200'}`}
                  >
                    <p className="text-[10px] font-semibold text-ink-700 uppercase tracking-wide">{t(tri.nombre)}</p>
                    <p className="text-[9px] text-ink-700/75 mb-1">{t(tri.meses_label)}</p>
                    <p className={`font-mono text-xs font-bold ${ok ? 'text-moss-700' : 'text-clay-700'}`}>
                      {tri.balance_m3 > 0 ? '+' : ''}{formatearDecimales(tri.balance_m3, 1, locale)} m³
                    </p>
                    <div className="text-[9px] text-ink-700/75 mt-0.5 space-y-0.5">
                      <div>{t('↓ {captacion} m³ capt.', { captacion: formatearDecimales(tri.captacion_m3, 1, locale) })}</div>
                      <div>{t('↑ {consumo} m³ cons.', { consumo: formatearDecimales(tri.consumo_m3, 1, locale) })}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tanque */}
          <TanqueCard
            volumen={resultado.tanque_recomendado_m3}
            diasCobertura={resultado.cobertura_minima_dias}
            mesesDeficit={resultado.meses_deficit}
            cierra={resultado.tanque_cierra}
            captacionAnual={resultado.captacion_anual_m3}
            techoNecesario={resultado.techo_necesario_m2}
          />

          {/* Gráfico mensual */}
          <GraficoCaptacion
            captacion={resultado.captacion_mensual_m3}
            consumo={resultado.consumo_mensual_m3}
          />

          {/* Tabla mensual */}
          <TablaMensual
            captacion={resultado.captacion_mensual_m3}
            consumo={resultado.consumo_mensual_m3}
            balance={resultado.balance_mensual_m3}
          />
        </>
      )}
    </div>
  );
}

// ─── Menú para agregar categoría de consumo ───────────────────────────────────

function AgregarConsumoMenu({ onAgregar }: { onAgregar: (t: TipoConsumo) => void }) {
  const t = useTextos();
  const [abierto, setAbierto] = useState(false);
  const tipos = Object.entries(CONSUMO_REFS) as [TipoConsumo, typeof CONSUMO_REFS[TipoConsumo]][];

  return (
    <div className="relative">
      <button
        onClick={() => setAbierto(v => !v)}
        className="flex items-center gap-1 text-xs text-moss-700 hover:text-moss-900 transition-colors"
      >
        <Plus className="w-3 h-3" />{t('Agregar')}
      </button>
      {abierto && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setAbierto(false)} />
          <div className="absolute right-0 top-6 z-20 bg-white rounded-xl border border-bone-200 shadow-lg py-1 min-w-[200px]">
            {tipos.map(([key, info]) => (
              <button
                key={key}
                onClick={() => { onAgregar(key); setAbierto(false); }}
                className="w-full text-left px-3 py-2 text-xs hover:bg-bone-50 transition-colors"
              >
                <span className="font-medium text-ink-900">{t(info.label)}</span>
                <span className="block text-ink-700/75 text-[10px]">{t(info.descripcion)}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// ─── Fila de superficie ───────────────────────────────────────────────────────

function SuperficieRow({
  superficie, onUpdate, onDelete, soloUna, grupoHidro,
}: {
  superficie: Superficie;
  onUpdate: (campo: Partial<Superficie>) => void;
  onDelete: () => void;
  soloUna: boolean;
  grupoHidro: GrupoHidro | null;
}) {
  const locale = useLocale();
  const t = useTextos();
  const oracion = useOracion();
  const inputCls =
    'w-full px-2 py-1.5 rounded-md border border-bone-200 bg-white text-ink-950 text-xs focus:outline-none focus:ring-2 focus:ring-moss-500/30 focus:border-moss-500 transition-colors';

  // El coeficiente que le corresponde HOY a cada tipo, con el suelo de este
  // predio. El del catálogo sólo vale para techos y pavimentos.
  const resuelto = coefDeSuperficie(superficie.tipo, grupoHidro);
  const editado = superficie.tipo !== 'personalizado'
    && Math.abs(superficie.coef - resuelto.coef) > 0.001;

  return (
    <div className="bg-white rounded-xl border border-bone-200 p-3 space-y-2">
      <div className="flex items-center gap-2">
        <input
          className="flex-1 px-2 py-1.5 rounded-md border border-bone-200 bg-white text-ink-950 text-xs focus:outline-none focus:ring-2 focus:ring-moss-500/30 focus:border-moss-500 transition-colors font-medium"
          placeholder={t('Nombre')}
          value={superficie.nombre}
          onChange={e => onUpdate({ nombre: e.target.value })}
        />
        {!soloUna && (
          <button
            onClick={onDelete}
            className="shrink-0 text-ink-700/30 hover:text-danger-500 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
      <select
        value={superficie.tipo}
        onChange={e => onUpdate({ tipo: e.target.value as TipoSuperficie })}
        className={inputCls}
      >
        {/* El C del rótulo es el que se va a aplicar, no el del catálogo: para
            una ladera los dos son distintos apenas hay análisis de suelo. */}
        {(Object.entries(TIPOS_SUPERFICIE) as [TipoSuperficie, typeof TIPOS_SUPERFICIE[TipoSuperficie]][]).map(
          ([key, info]) => (
            <option key={key} value={key}>
              {t(info.label)} (C={formatearNumero(coefDeSuperficie(key, grupoHidro).coef, locale)})
            </option>
          ),
        )}
      </select>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="block text-xs text-ink-700/60 mb-1">{t('Área (m²)')}</label>
          <EntradaNumero
            valor={superficie.area_m2} min={0.1} paso={0.5}
            alCambiar={n => onUpdate({ area_m2: n ?? 0 })}
            className={inputCls}
          />
        </div>
        <div>
          <label className="block text-xs text-ink-700/60 mb-1">{t('Coef. escorrentía')}</label>
          <EntradaNumero
            valor={superficie.coef} min={0} max={1} paso={0.05}
            alCambiar={n => onUpdate({ coef: n ?? 0, tipo: 'personalizado' })}
            className={inputCls}
          />
        </div>
      </div>

      {resuelto.origen === 'predio' && !editado && (
        <p className="text-[10px] leading-relaxed text-moss-700">
          {t('C = {coef} sale del suelo de este predio (grupo hidrológico {grupo}), no de una tabla general.', {
            coef: resuelto.coef, grupo: grupoHidro ?? '—',
          })}
        </p>
      )}
      {resuelto.aviso && !editado && (
        <p className="text-[10px] leading-relaxed text-ink-700/75">{oracion(resuelto.aviso)}</p>
      )}
      {editado && (
        <p className="text-[10px] leading-relaxed text-ink-700/75">
          {t('Coeficiente puesto a mano. Para «{superficie}», acá corresponde {coef}.', {
            superficie: t(TIPOS_SUPERFICIE[superficie.tipo].label), coef: resuelto.coef,
          })}
        </p>
      )}
    </div>
  );
}

// ─── Fila de categoría de consumo ─────────────────────────────────────────────

function ConsumoRow({
  consumo, onUpdate, onDelete, soloUna,
}: {
  consumo: ConsumoCategoria;
  onUpdate: (campo: Partial<ConsumoCategoria>) => void;
  onDelete: () => void;
  soloUna: boolean;
}) {
  const locale = useLocale();
  const t = useTextos();
  const tr = useTextosRicos();
  const inputCls =
    'w-full px-2 py-1.5 rounded-md border border-bone-200 bg-white text-ink-950 text-xs focus:outline-none focus:ring-2 focus:ring-moss-500/30 focus:border-moss-500 transition-colors';

  const ref = CONSUMO_REFS[consumo.tipo];
  const totalLitros = consumo.cantidad * consumo.litros_dia_por_unidad;

  return (
    <div className="bg-white rounded-xl border border-bone-200 p-3 space-y-2">
      <div className="flex items-center gap-2">
        <input
          className="flex-1 px-2 py-1.5 rounded-md border border-bone-200 bg-white text-ink-950 text-xs focus:outline-none focus:ring-2 focus:ring-moss-500/30 focus:border-moss-500 transition-colors font-medium"
          placeholder={t('Nombre')}
          value={consumo.nombre}
          onChange={e => onUpdate({ nombre: e.target.value })}
        />
        {!soloUna && (
          <button onClick={onDelete} className="shrink-0 text-ink-700/30 hover:text-danger-500 transition-colors">
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
      <select
        value={consumo.tipo}
        onChange={e => onUpdate({ tipo: e.target.value as TipoConsumo })}
        className={inputCls}
      >
        {(Object.entries(CONSUMO_REFS) as [TipoConsumo, typeof CONSUMO_REFS[TipoConsumo]][]).map(
          ([key, info]) => (
            <option key={key} value={key}>{t(info.label)}</option>
          ),
        )}
      </select>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="block text-xs text-ink-700/60 mb-1">
            {t('Cantidad ({unidad})', { unidad: t(ref.unidad) })}
          </label>
          <EntradaNumero
            valor={consumo.cantidad}
            min={0.1} paso={consumo.tipo === 'huerta' || consumo.tipo === 'cultivo_extensivo' ? 0.5 : 1}
            alCambiar={n => onUpdate({ cantidad: n ?? 0 })}
            className={inputCls}
          />
        </div>
        <div>
          <label className="block text-xs text-ink-700/60 mb-1">{t('L/día por unidad')}</label>
          <EntradaNumero
            valor={consumo.litros_dia_por_unidad} min={0.01} paso={0.1}
            alCambiar={n => onUpdate({ litros_dia_por_unidad: n ?? 0 })}
            className={inputCls}
          />
        </div>
      </div>
      <p className="text-xs text-ink-700/50">
        {tr('Total: *{litros} L/día* · *{volumen} m³/año*', {
          litros: formatearDecimales(totalLitros, 1, locale),
          volumen: formatearDecimales(totalLitros * 365 / 1000, 1, locale),
        }, (x, i) => (i === 0 ? <span className="font-mono font-medium text-clay-700">{x}</span> : <span className="font-mono text-ink-700/40">{x}</span>))}
      </p>
      {consumo.tipo !== 'personalizado' && (
        <details className="text-[10px]">
          <summary className="cursor-pointer select-none text-ink-700/45 hover:text-ink-700/70">{t('qué supone el valor que viene puesto')}</summary>
          <p className="pt-1 text-ink-700/55 leading-relaxed">
            {t(ref.supuesto)}{' '}
            {ref.fuente && ref.rango
              ? <>
                  {t('Lo publicado va de {min} a {max} L por día.', { min: ref.rango[0], max: ref.rango[1] })}{' '}
                  <a href={FUENTES_CONSUMO[ref.fuente].url} target="_blank" rel="noreferrer" className="underline text-ink-700/45 hover:text-ink-700/70">{FUENTES_CONSUMO[ref.fuente].label}</a>
                </>
              : t('Es un orden de magnitud para arrancar: no sale de una publicación.')}
          </p>
        </details>
      )}
    </div>
  );
}

// ─── Recomendación de tanque ──────────────────────────────────────────────────

function TanqueCard({
  volumen, diasCobertura, mesesDeficit, cierra, captacionAnual, techoNecesario,
}: {
  volumen: number;
  diasCobertura: number;
  mesesDeficit: number;
  cierra: boolean;
  captacionAnual: number;
  techoNecesario: number | null;
}) {
  const locale = useLocale();
  const t = useTextos();
  const tr = useTextosRicos();
  const color = mesesDeficit === 0 ? 'moss' : mesesDeficit <= 3 ? 'sun' : 'clay';
  const bgMap  = { moss: 'bg-moss-50 border-moss-200', sun: 'bg-sun-300/20 border-sun-300', clay: 'bg-clay-100 border-clay-200' };
  const txtMap = { moss: 'text-moss-700', sun: 'text-clay-700', clay: 'text-clay-700' };

  return (
    <div className={`rounded-xl border p-3 ${bgMap[color]}`}>
      <p className="text-xs font-semibold text-ink-700 mb-2">
        {cierra ? t('Tanque / cisterna recomendado') : t('Lo que falta en el año')}
      </p>
      <p className={`font-mono text-xl font-bold ${txtMap[color]}`}>{formatearDecimales(volumen, 1, locale)} m³</p>
      <p className="text-xs text-ink-700/60 mt-0.5">{t('= {volumen} litros', {
        volumen: formatearNumero(Math.round(volumen * 1000), locale),
      })}</p>
      {diasCobertura > 0 && (
        <p className="text-xs text-ink-700/70 mt-2">
          {diasCobertura === 1
            ? tr('En el mes más seco, la captación cubre alrededor de *1 día* de consumo.', undefined, x => <span className="font-semibold">{x}</span>)
            : tr('En el mes más seco, la captación cubre alrededor de *{dias} días* de consumo.', { dias: diasCobertura }, x => <span className="font-semibold">{x}</span>)}
        </p>
      )}
      {mesesDeficit === 0 && (
        <p className="text-xs text-moss-700 mt-1">{t('✓ La captación supera el consumo todos los meses.')}</p>
      )}
      {!cierra && (
        <p className="text-xs text-ink-700/70 mt-2 leading-snug">
          {tr('Esto *no es un tanque*: sale de la misma cuenta, pero el año no cierra. Con {captacionAnual} m³ de captación anual, una cisterna más grande que eso no se llena nunca, y el problema no es dónde guardar el agua sino que no llega.', {
            captacionAnual: formatearDecimales(captacionAnual, 1, locale),
          })}
          {techoNecesario != null && <>{' '}{tr('Para que cierre con lo que hoy se consume hacen falta unos *{techoNecesario} m²* de superficie captante —la que hay rinde eso—, o bajar el consumo, o traer agua de otro lado.', {
            techoNecesario: formatearNumero(techoNecesario, locale),
          }, (x) => <b className="font-mono">{x}</b>)}</>}
        </p>
      )}
    </div>
  );
}

// ─── Gráfico captación vs consumo ────────────────────────────────────────────

function GraficoCaptacion({ captacion, consumo }: { captacion: number[]; consumo: number[] }) {
  const t = useTextos();
  const maxVal = Math.max(...captacion, ...consumo, 0.1);
  const HEIGHT = 72;

  return (
    <div className="bg-white rounded-xl border border-bone-200 overflow-hidden">
      <div className="px-3 py-2 border-b border-bone-200 flex items-center justify-between">
        <p className="text-xs font-medium text-ink-700">{t('Captación vs Consumo mensual (m³)')}</p>
        <div className="flex items-center gap-3 text-xs text-ink-700/60">
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-sm bg-water-500 inline-block" />{t('Capt.')}
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-sm bg-clay-500 inline-block" />{t('Cons.')}
          </span>
        </div>
      </div>
      <div className="px-2 pt-2 pb-1">
        <div className="flex items-end gap-0.5" style={{ height: HEIGHT }}>
          {captacion.map((c, i) => {
            const cons = consumo[i] ?? 0;
            return (
              <div key={i} className="flex-1 flex items-end gap-px">
                <div className="flex-1 flex flex-col justify-end" title={t('Captación {mes}: {volumen} m³', { mes: t(MESES[i] ?? ''), volumen: c })}>
                  <div className="bg-water-500 rounded-t-sm opacity-80" style={{ height: (c / maxVal) * HEIGHT, minHeight: 1 }} />
                </div>
                <div className="flex-1 flex flex-col justify-end" title={t('Consumo {mes}: {volumen} m³', { mes: t(MESES[i] ?? ''), volumen: cons })}>
                  <div className="bg-clay-500 rounded-t-sm opacity-80" style={{ height: (cons / maxVal) * HEIGHT, minHeight: 1 }} />
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex mt-1">
          {MESES.map((m, i) => (
            <div key={i} className="flex-1 text-center">
              <span className="text-[9px] text-ink-700/75">{t(m).slice(0, 1)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Tabla mensual ────────────────────────────────────────────────────────────

function TablaMensual({
  captacion, consumo, balance,
}: {
  captacion: number[];
  consumo: number[];
  balance: number[];
}) {
  const locale = useLocale();
  const t = useTextos();
  return (
    <div className="bg-white rounded-xl border border-bone-200 overflow-hidden">
      <div className="px-3 py-2 border-b border-bone-200">
        <p className="text-xs font-medium text-ink-700">{t('Detalle mensual (m³)')}</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs min-w-[280px]">
          <thead>
            <tr className="bg-bone-50 border-b border-bone-200">
              <th className="text-left px-3 py-1.5 text-ink-700/60 font-medium">{t('Mes')}</th>
              <th className="text-right px-2 py-1.5 text-water-500 font-medium">{t('Capt.')}</th>
              <th className="text-right px-2 py-1.5 text-clay-700 font-medium">{t('Cons.')}</th>
              <th className="text-right px-3 py-1.5 text-ink-700/60 font-medium">{t('Bal.')}</th>
            </tr>
          </thead>
          <tbody>
            {MESES.map((mes, i) => {
              const b = balance[i] ?? 0;
              return (
                <tr key={i} className={`border-t border-bone-200/50 ${i % 2 === 0 ? '' : 'bg-bone-50/60'}`}>
                  <td className="px-3 py-1.5 font-medium text-ink-700">{t(mes)}</td>
                  <td className="px-2 py-1.5 text-right font-mono text-water-500">{formatearDecimales(captacion[i] ?? 0, 1, locale)}</td>
                  <td className="px-2 py-1.5 text-right font-mono text-clay-700">{formatearDecimales(consumo[i] ?? 0, 1, locale)}</td>
                  <td className={`px-3 py-1.5 text-right font-mono font-semibold ${b >= 0 ? 'text-moss-700' : 'text-clay-700'}`}>
                    {b > 0 ? '+' : ''}{formatearDecimales(b, 1, locale)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

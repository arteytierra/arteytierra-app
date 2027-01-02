'use client';

import { formatearNumero } from '@arteytierra/i18n/numeros';
import { useState, useCallback, useMemo, useEffect } from 'react';
import { Plus, Trash2, PenLine, Check, X, ChevronDown, Info, RotateCcw, MapPin, Home, Loader2 } from 'lucide-react';
import {
  TIPOS_SECTOR,
  calcularSectoresAuto,
  generarVerticesSector,
  type Sector,
  type SectorAuto,
  type TipoSector,
} from '@/lib/sectores';
import type { DatosClima } from '@/lib/clima';
import type { DatosTopografia } from '@/lib/topografia';
import type { Mojon } from '@/lib/types';
import { centroide } from '@/lib/clima';
import { calcularRadioArco } from '@/lib/arco_solar';
import { sugerirViviendas, type ZonaVivienda } from '@/lib/cuencaHidro';
import { useLocale, useOracion, useTextos } from '@/lib/contextoIdioma';

interface ModoSector {
  tipo:     TipoSector;
  vertices: Array<{ lat: number; lng: number }>;
}

interface Props {
  mojones:       Mojon[];
  datosClima:    DatosClima | null;
  datosTopografia: DatosTopografia | null;
  sectores:      Sector[];
  onSectores:    (s: Sector[]) => void;
  modoSector:    ModoSector | null;
  onIniciarDibujo:   (tipo: TipoSector) => void;
  onFinalizarSector: (color?: string) => void;
  onCancelarSector:  () => void;
  onAplicarSector?:  (sector: Sector) => void;
  /** Coloca las zonas de vivienda sugeridas como pines en el plano. */
  onAplicarViviendas?: (viviendas: ZonaVivienda[]) => void;
  inicial?:  SectoresInputs | null;
  onInputs?: (i: SectoresInputs) => void;
}

/**
 * Las zonas de vivienda salen de un análisis de relieve que tarda: se guardan,
 * junto con qué sectores ya se aplicaron al plano.
 */
export interface SectoresInputs {
  mostrarAuto:  boolean;
  colorModo:    string;
  aplicadosIds: string[];
  viviendas:    ZonaVivienda[] | null;
  vivAplicado:  boolean;
}

export function SectoresPanel({
  mojones, datosClima, datosTopografia,
  sectores, onSectores, modoSector,
  onIniciarDibujo, onFinalizarSector, onCancelarSector, onAplicarSector, onAplicarViviendas,
  inicial, onInputs,
}: Props) {
  const locale = useLocale();
  const t = useTextos();
  const oracion = useOracion();
  const [menuAbierto,  setMenuAbierto]  = useState(false);
  const [editandoId,   setEditandoId]   = useState<string | null>(null);
  const [mostrarAuto,  setMostrarAuto]  = useState(inicial?.mostrarAuto ?? true);
  const [colorModo,    setColorModo]    = useState<string>(inicial?.colorModo ?? TIPOS_SECTOR.personalizado.color);
  const [aplicadosIds, setAplicadosIds] = useState<Set<string>>(new Set(inicial?.aplicadosIds ?? []));
  // Zona de vivienda (motor de relieve)
  const [vivCargando, setVivCargando] = useState(false);
  const [vivError,    setVivError]    = useState<string | null>(null);
  const [viviendas,   setViviendas]   = useState<ZonaVivienda[] | null>(inicial?.viviendas ?? null);
  const [vivAplicado, setVivAplicado] = useState(inicial?.vivAplicado ?? false);

  useEffect(() => {
    onInputs?.({ mostrarAuto, colorModo, aplicadosIds: [...aplicadosIds], viviendas, vivAplicado });
  }, [mostrarAuto, colorModo, aplicadosIds, viviendas, vivAplicado, onInputs]);

  const sugerirVivienda = useCallback(async () => {
    if (mojones.length < 3) { setVivError(t('Cargá el terreno (al menos 3 mojones) primero.')); return; }
    setVivCargando(true); setVivError(null); setViviendas(null); setVivAplicado(false);
    try {
      const r = await sugerirViviendas(mojones, 3);
      if (!r || r.length === 0) { setVivError(t('El relieve es muy plano o uniforme: sin sitios claros.')); return; }
      setViviendas(r);
    } catch {
      setVivError(t('Hubo un error al analizar el relieve. Reintentá.'));
    } finally {
      setVivCargando(false);
    }
  }, [mojones, t]);

  // Sincronizar color default cuando cambia el tipo en modo dibujo
  useEffect(() => {
    if (modoSector) setColorModo(TIPOS_SECTOR[modoSector.tipo].color);
  }, [modoSector?.tipo]);

  const centro = mojones.length > 0 ? centroide(mojones) : null;

  const handleAplicar = useCallback((s: SectorAuto) => {
    if (!centro || !onAplicarSector) return;
    const radio  = calcularRadioArco(mojones, centro.lat);
    const verts  = generarVerticesSector(s.tipo, centro.lat, centro.lng, radio, datosClima, datosTopografia);
    if (verts.length < 3) return;
    // Al plano va escrito, en el idioma de la pantalla: desde acá es un sector
    // del usuario, con un nombre y una nota que puede cambiar.
    const nuevo: Sector = {
      ...s, id: crypto.randomUUID(), vertices: verts, auto: false,
      nombre: oracion(s.nombre), notas: s.notas.map(a => oracion(a)).join(' '),
    };
    onAplicarSector(nuevo);
    setAplicadosIds(prev => new Set([...prev, s.id]));
  }, [centro, mojones, datosClima, datosTopografia, onAplicarSector, oracion]);

  const sectoresAuto = useMemo(() => {
    if (!centro) return [];
    return calcularSectoresAuto(centro.lat, datosClima, datosTopografia);
  }, [centro, datosClima, datosTopografia]);

  const GEOM_SECTOR = ['sol_verano', 'sol_invierno', 'viento_ppal', 'viento_frio', 'fuego', 'inundacion'];
  const handleAplicarTodos = useCallback(() => {
    sectoresAuto.filter(s => GEOM_SECTOR.includes(s.tipo)).forEach(handleAplicar);
  }, [sectoresAuto, handleAplicar]);

  const eliminarSector = useCallback((id: string) => {
    onSectores(sectores.filter(s => s.id !== id));
  }, [sectores, onSectores]);

  const actualizarSector = useCallback((id: string, campo: Partial<Sector>) => {
    onSectores(sectores.map(s => s.id === id ? { ...s, ...campo } : s));
  }, [sectores, onSectores]);

  const inputCls = 'w-full px-2 py-1.5 rounded-md border border-bone-200 bg-white text-ink-950 text-xs focus:outline-none focus:ring-2 focus:ring-moss-500/30 focus:border-moss-500 transition-colors';

  return (
    <div className="space-y-4">
      <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide">
        {t('Análisis de sectores')}
      </p>

      {/* ── Zona de vivienda (motor de relieve) ──────────────────────────────── */}
      <div className="bg-white rounded-xl border border-bone-200 p-3 space-y-2">
        <p className="text-xs font-semibold text-moss-800 flex items-center gap-1.5">
          <Home className="w-3.5 h-3.5" />{' '}{t('Emplazamiento de vivienda')}
        </p>
        <p className="text-[10px] text-ink-700/75 leading-relaxed">
          {t('La casa es la zona 0 del diseño. Sugerimos los mejores sitios por pendiente suave, orientación al sol, fuera de drenajes y posición media-alta.')}
        </p>
        <button
          onClick={sugerirVivienda}
          disabled={vivCargando || mojones.length < 3}
          className="w-full flex items-center justify-center gap-1.5 py-2 bg-moss-700 hover:bg-moss-900 disabled:opacity-40 text-bone-50 rounded-xl text-xs font-medium transition-colors"
        >
          {vivCargando ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Home className="w-3.5 h-3.5" />}
          {vivCargando ? t('Analizando relieve…') : t('Sugerir zona de vivienda')}
        </button>
        {mojones.length < 3 && <p className="text-[10px] text-ink-700/75 text-center">{t('Necesitás al menos 3 mojones.')}</p>}
        {vivError && <p className="text-[10px] text-clay-600 leading-tight">{vivError}</p>}

        {viviendas && viviendas.length > 0 && (
          <div className="space-y-1.5">
            {viviendas.map((v, i) => (
              <div key={i} className="bg-bone-50 rounded-lg px-2.5 py-1.5">
                <p className="text-[11px] font-semibold text-ink-900 flex items-center justify-between">
                  <span>{t('🏠 Vivienda {n}', { n: i + 1 })}</span>
                  <span className="font-mono text-moss-700">{formatearNumero(v.score, locale)}%</span>
                </p>
                <p className="text-[9px] text-ink-700/75 leading-tight">{t('pend. {pendiente}% · {motivos}', {
                  pendiente: v.pendiente_pct, motivos: v.motivos.slice(0, 3).map(m => t(m)).join(', '),
                })}</p>
              </div>
            ))}
            {onAplicarViviendas && (
              <button
                onClick={() => { onAplicarViviendas(viviendas); setVivAplicado(true); }}
                disabled={vivAplicado}
                className={`w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${vivAplicado ? 'bg-moss-100 text-moss-700' : 'bg-ink-900 hover:bg-ink-700 text-bone-50'}`}
              >
                {vivAplicado ? t('Colocadas en el plano ✓') : t('Colocar {viviendas} en el plano', { viviendas: viviendas.length })}
              </button>
            )}
          </div>
        )}
      </div>

      {/* ── Modo dibujo activo ───────────────────────────────────────────────── */}
      {modoSector ? (
        <div className="bg-sun-300/20 rounded-xl border border-sun-300 p-3 space-y-2.5">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-sm shrink-0" style={{ background: colorModo }} />
            <p className="text-xs font-semibold text-ink-900">
              {t('{icono} Dibujando: {label}', {
                icono: TIPOS_SECTOR[modoSector.tipo].icono,
                label: t(TIPOS_SECTOR[modoSector.tipo].label),
              })}
            </p>
          </div>

          {/* Color picker en modo dibujo */}
          <div className="flex items-center gap-2">
            <label className="text-[10px] text-ink-700/75 shrink-0">{t('Color:')}</label>
            <input
              type="color"
              value={colorModo}
              onChange={e => setColorModo(e.target.value)}
              className="w-7 h-7 rounded cursor-pointer border border-bone-200 p-0.5 bg-white"
            />
            <button
              onClick={() => setColorModo(TIPOS_SECTOR[modoSector.tipo].color)}
              title={t('Restaurar color por defecto')}
              className="text-ink-700/40 hover:text-ink-700 transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
            <span className="text-[10px] font-mono text-ink-700/75">{colorModo}</span>
          </div>

          <p className="text-[10px] text-ink-700/75">
            {t('Hacé clic en el mapa para delimitar el sector.')}{' '}
            {modoSector.vertices.length < 3
              ? t('({vertices}/3 mínimo)', { vertices: modoSector.vertices.length })
              : t('{vertices} vértices — listo', { vertices: modoSector.vertices.length })}
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => onFinalizarSector(colorModo)}
              disabled={modoSector.vertices.length < 3}
              className="flex-1 flex items-center justify-center gap-1 py-1.5 bg-moss-700 hover:bg-moss-900 disabled:opacity-40 text-bone-50 rounded-lg text-xs font-medium transition-colors"
            >
              <Check className="w-3 h-3" />
              {t('Guardar sector ({vertices} vért.)', { vertices: modoSector.vertices.length })}
            </button>
            <button onClick={onCancelarSector} className="px-3 py-1.5 bg-white border border-bone-200 hover:border-clay-300 text-ink-700 rounded-lg text-xs transition-colors">
              <X className="w-3 h-3" />
            </button>
          </div>
        </div>
      ) : (
        /* ── Agregar sector dibujado ────────────────────────────────────────── */
        <div className="relative">
          <button
            onClick={() => setMenuAbierto(v => !v)}
            className="w-full flex items-center justify-between gap-2 px-3 py-2 bg-moss-700 hover:bg-moss-900 text-bone-50 rounded-xl text-xs font-medium transition-colors"
          >
            <span className="flex items-center gap-1.5">
              <Plus className="w-3.5 h-3.5" />
              {t('Marcar sector en mapa')}
            </span>
            <ChevronDown className="w-3 h-3 opacity-70" />
          </button>
          {menuAbierto && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setMenuAbierto(false)} />
              <div className="absolute left-0 right-0 top-9 z-20 bg-white rounded-xl border border-bone-200 shadow-lg py-1 max-h-64 overflow-y-auto">
                {(Object.entries(TIPOS_SECTOR) as [TipoSector, typeof TIPOS_SECTOR[TipoSector]][]).map(([key, info]) => (
                  <button
                    key={key}
                    onClick={() => { setMenuAbierto(false); onIniciarDibujo(key); }}
                    className="w-full text-left px-3 py-2 text-xs hover:bg-bone-50 flex items-center gap-2 transition-colors"
                  >
                    <span className="w-3 h-3 rounded-sm shrink-0" style={{ background: info.color }} />
                    <div>
                      <span className="font-medium text-ink-900">{info.icono} {t(info.label)}</span>
                      <span className="block text-ink-700/75 text-[10px]">{t(info.descripcion)}</span>
                    </div>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* ── Sectores automáticos ─────────────────────────────────────────────── */}
      {sectoresAuto.length > 0 && (
        <div className="bg-white rounded-xl border border-bone-200 overflow-hidden">
          <button
            onClick={() => setMostrarAuto(v => !v)}
            className="w-full flex items-center justify-between px-3 py-2 text-xs font-medium text-ink-700 hover:bg-bone-50 transition-colors"
          >
            <span className="flex items-center gap-1.5">
              <Info className="w-3 h-3 text-water-500" />
              {t('Sectores detectados automáticamente ({n})', { n: sectoresAuto.length })}
            </span>
            <ChevronDown className={`w-3.5 h-3.5 text-ink-700/50 transition-transform ${mostrarAuto ? 'rotate-180' : ''}`} />
          </button>
          {mostrarAuto && (
            <div className="border-t border-bone-200 divide-y divide-bone-200">
              {onAplicarSector && centro && (
                <button
                  onClick={handleAplicarTodos}
                  className="w-full flex items-center justify-center gap-1 py-1.5 text-[10px] font-semibold text-moss-700 hover:bg-moss-100 transition-colors"
                >
                  <MapPin className="w-2.5 h-2.5" />{' '}{t('Aplicar todos al plano')}
                </button>
              )}
              {sectoresAuto.map(s => {
                const info      = TIPOS_SECTOR[s.tipo];
                const aplicado  = aplicadosIds.has(s.id);
                const soportaGeom = ['sol_verano','sol_invierno','viento_ppal','viento_frio','fuego','inundacion'].includes(s.tipo);
                return (
                  <div key={s.id} className="px-3 py-2.5 space-y-1">
                    <p className="text-xs font-medium text-ink-900 flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ background: info.color }} />
                      {info.icono} {oracion(s.nombre)}
                    </p>
                    <p className="text-[10px] text-ink-700/75 leading-relaxed ml-4">{s.notas.map(a => oracion(a)).join(' ')}</p>
                    {soportaGeom && onAplicarSector && (
                      <button
                        onClick={() => handleAplicar(s)}
                        disabled={!centro}
                        className={`ml-4 flex items-center gap-1 text-[10px] font-semibold py-0.5 px-2 rounded transition-colors ${
                          aplicado
                            ? 'bg-moss-100 text-moss-700'
                            : 'bg-bone-100 hover:bg-moss-100 text-ink-700 hover:text-moss-700'
                        } disabled:opacity-40`}
                      >
                        <MapPin className="w-2.5 h-2.5" />
                        {aplicado ? t('Aplicado al plano ✓') : t('+ Aplicar al plano')}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ── Sectores dibujados manualmente ──────────────────────────────────── */}
      {sectores.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-medium text-ink-700">{t('Sectores marcados')}</p>
          {sectores.map(s => {
            const info = TIPOS_SECTOR[s.tipo];
            return (
              <div key={s.id} className="bg-white rounded-xl border border-bone-200 overflow-hidden">
                <div className="flex items-center gap-2 p-2.5">
                  <span className="w-3 h-3 rounded-sm shrink-0 border border-black/10" style={{ background: s.color ?? info.color }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-ink-900 truncate">{s.nombre}</p>
                    <p className="text-[9px] text-ink-700/75">{t('{vertices} vértices', {
                      vertices: s.vertices.length,
                    })}</p>
                  </div>
                  <button onClick={() => setEditandoId(id => id === s.id ? null : s.id)} className="shrink-0 text-ink-700/30 hover:text-moss-700 transition-colors">
                    <PenLine className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => eliminarSector(s.id)} className="shrink-0 text-ink-700/30 hover:text-clay-500 transition-colors">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                {editandoId === s.id && (
                  <div className="border-t border-bone-200 p-2.5 space-y-2">
                    <div>
                      <label className="block text-[10px] text-ink-700/75 mb-1">{t('Nombre')}</label>
                      <input className={inputCls} value={s.nombre} onChange={e => actualizarSector(s.id, { nombre: e.target.value })} />
                    </div>
                    <div>
                      <label className="block text-[10px] text-ink-700/75 mb-1">{t('Tipo')}</label>
                      <select className={inputCls} value={s.tipo} onChange={e => actualizarSector(s.id, { tipo: e.target.value as TipoSector })}>
                        {(Object.entries(TIPOS_SECTOR) as [TipoSector, typeof TIPOS_SECTOR[TipoSector]][]).map(([key, inf]) => (
                          <option key={key} value={key}>{inf.icono} {t(inf.label)}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] text-ink-700/75 mb-1">{t('Color personalizado')}</label>
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={s.color ?? TIPOS_SECTOR[s.tipo].color}
                          onChange={e => actualizarSector(s.id, { color: e.target.value })}
                          className="w-8 h-8 rounded cursor-pointer border border-bone-200 p-0.5 bg-white"
                        />
                        <span className="text-[10px] font-mono text-ink-700/75">{s.color ?? TIPOS_SECTOR[s.tipo].color}</span>
                        {s.color && (
                          <button
                            onClick={() => actualizarSector(s.id, { color: undefined })}
                            className="text-[10px] text-ink-700/75 hover:text-ink-700 flex items-center gap-1 transition-colors"
                          >
                            <RotateCcw className="w-3 h-3" />{' '}{t('restaurar')}
                          </button>
                        )}
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] text-ink-700/75 mb-1">{t('Notas')}</label>
                      <textarea className={inputCls + ' resize-none'} rows={2} value={s.notas} onChange={e => actualizarSector(s.id, { notas: e.target.value })} />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {sectores.length === 0 && !modoSector && (
        <p className="text-xs text-ink-700/50 text-center py-2">
          {t('Usá el botón de arriba para marcar sectores en el mapa.')}
        </p>
      )}
    </div>
  );
}

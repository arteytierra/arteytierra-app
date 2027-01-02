'use client';

/**
 * Riego por sector (C2) — diseño de riego a partir de la evapotranspiración.
 * ETc = ETo·Kc → necesidad neta/bruta → caudal (nodo de consumo de la red B1),
 * diseño de goteo y calendario de riego según el agua útil del suelo.
 */
import { formatearDecimales, formatearNumero } from '@arteytierra/i18n/numeros';
import { useMemo, useState, useEffect } from 'react';
import { Droplets, TriangleAlert, Gauge, CalendarClock } from 'lucide-react';
import {
  calcularRiego, seriesClima, aguaUtilPorMetro, CULTIVOS, SISTEMAS,
  AGUA_UTIL_ASUMIDA_MM_M, sueloDeAcequia,
  FORMAS_DE_LLEGAR, SUELOS_DE_ACEQUIA, LARGOS_DE_ACEQUIA, FUENTES_EFICIENCIA, FUENTE_CONDUCCION,
  type ResultadoRiego, type RiegoResumen, type RiegoInputs, type Conduccion,
} from '@/lib/riego';
import type { DatosClima } from '@/lib/clima';
import type { DatosSuelo } from '@/lib/suelos';
import { useLocale, useOracion, useTextos, useTextosRicos } from '@/lib/contextoIdioma';
import { EntradaNumero } from './EntradaNumero';

interface ParcelaRiego { id: string; nombre: string; vertices: Array<{ lat: number; lng: number }> }

/**
 * Con qué área abre el panel: mil metros cuadrados, una huerta familiar.
 *
 * Antes abría con la superficie del predio ENTERO, y eso era inocuo mientras el
 * riego no salía de esta pestaña. Desde que su demanda entra al balance de agua
 * (lib/balanceAgua.ts), un predio de 9,56 ha donde alguien abrió Riego una vez
 * y no tocó nada quedaba pidiendo 278.000 L/día — un número enorme, plausible y
 * que nadie escribió. El área de riego la decide quien riega: se tipea, o se
 * elige un polígono dibujado en el mapa.
 */
const AREA_INICIAL_HA = 0.1;

interface Props {
  datosClima: DatosClima | null;
  datosSuelo: DatosSuelo | null;
  onIrAClima: () => void;
  onResumen?: (r: RiegoResumen | null) => void;
  /** Polígonos dibujados para tomar el área de la zona de riego (en vez de tipear ha). */
  parcelas?:  ParcelaRiego[];
  /** Campos cargados antes: al cambiar de pestaña el panel se desmonta, así
   *  vuelve con lo que había en vez de reiniciarse a los valores por defecto. */
  inicial?:   RiegoInputs | null;
  onInputs?:  (i: RiegoInputs) => void;
}

/** Área en ha de un polígono lat/lng (shoelace equirectangular). */
function areaHaDe(v: Array<{ lat: number; lng: number }>): number {
  if (v.length < 3) return 0;
  const R = 6371000, latMid = v.reduce((s, p) => s + p.lat, 0) / v.length * Math.PI / 180;
  const xy = v.map(p => ({ x: p.lng * Math.PI / 180 * R * Math.cos(latMid), y: p.lat * Math.PI / 180 * R }));
  let a = 0;
  for (let i = 0, j = xy.length - 1; i < xy.length; j = i++) a += xy[j]!.x * xy[i]!.y - xy[i]!.x * xy[j]!.y;
  return Math.abs(a / 2) / 10000;
}

export function RiegoPanel({ datosClima, datosSuelo, onIrAClima, onResumen, parcelas = [], inicial, onInputs }: Props) {
  const locale = useLocale();
  const t = useTextos();
  const oracion = useOracion();
  const tr = useTextosRicos();
  const [area,      setArea]      = useState(inicial?.area ?? AREA_INICIAL_HA);
  const [cultivoId, setCultivoId] = useState(inicial?.cultivoId ?? CULTIVOS[0]!.id);
  const [sistemaId, setSistemaId] = useState(inicial?.sistemaId ?? SISTEMAS[0]!.id);
  const [horas,     setHoras]     = useState(inicial?.horas ?? 8);
  const [conduccion, setConduccion] = useState<Conduccion>(inicial?.conduccion ?? { como: 'sin_dato' });
  const [zonaSel,   setZonaSel]   = useState('manual');   // 'manual' o id de parcela dibujada

  useEffect(() => { onInputs?.({ area, cultivoId, sistemaId, horas, conduccion }); }, [area, cultivoId, sistemaId, horas, conduccion, onInputs]);

  const cultivo = CULTIVOS.find(c => c.id === cultivoId)!;
  const sistema = SISTEMAS.find(s => s.id === sistemaId)!;
  const aguaUtil = datosSuelo ? aguaUtilPorMetro(datosSuelo) : AGUA_UTIL_ASUMIDA_MM_M;

  // El suelo de la acequia lo da la pestaña Suelo mientras nadie elija otro. No
  // se guarda como elegido: si después se carga un suelo mejor, cambia solo.
  const sueloDelPredio = useMemo(() => sueloDeAcequia(datosSuelo), [datosSuelo]);
  const sueloAcequia = conduccion.suelo ?? sueloDelPredio ?? undefined;
  const llega = useMemo<Conduccion>(() => ({ ...conduccion, suelo: sueloAcequia }), [conduccion, sueloAcequia]);

  const res: ResultadoRiego | null = useMemo(() => {
    if (!datosClima) return null;
    const { eto, precip } = seriesClima(datosClima);
    return calcularRiego({
      area_ha: area, cultivo, sistema,
      eto_mes_mm: eto, precip_mes_mm: precip,
      agua_util_mm_m: aguaUtil, horas_dia: horas, conduccion: llega,
    });
  }, [datosClima, area, cultivo, sistema, aguaUtil, horas, llega]);

  const resumen: RiegoResumen | null = useMemo(() => res ? {
    cultivo: cultivo.nombre, sistema: sistema.nombre, area_ha: area,
    mes_pico: res.mes_pico, neto_pico_mm_dia: res.neto_pico_mm_dia,
    bruto_pico_mm_dia: res.bruto_pico_mm_dia,
    caudal_continuo_ls: res.caudal_continuo_ls, volumen_anual_m3: res.volumen_anual_m3,
    intervalo_dias: res.intervalo_dias, lamina_neta_mm: res.lamina_neta_mm,
    caudal_operativo_ls: res.caudal_operativo_ls, horas_dia: res.horas_dia,
    conduccion: res.conduccion ?? undefined,
  } : null, [res, cultivo.nombre, sistema.nombre, area]);

  useEffect(() => { onResumen?.(resumen); }, [resumen, onResumen]);
  // (Antes había un cleanup que ponía el resumen en null al desmontar: borraba
  //  el riego del informe apenas cambiabas de pestaña. El resumen se recalcula
  //  solo desde los inputs restaurados, así que no hace falta.)

  const maxVol = res ? Math.max(...res.meses.map(m => m.volumen_m3), 1) : 1;

  return (
    <div className="space-y-4">
      <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide">
        {t('Riego por sector (ETc → caudal)')}
      </p>

      {!datosClima && (
        <p className="text-[11px] text-ink-700/60 bg-bone-50 border border-bone-200 rounded-xl p-3 flex gap-2">
          <TriangleAlert className="w-4 h-4 shrink-0 text-sun-500" />
          <span>{tr('Cargá el *clima* para tomar la evapotranspiración (ETo) y la lluvia mensual. El riego se calcula sobre esos datos.', undefined, (x) => <button onClick={onIrAClima} className="underline text-moss-700">{x}</button>)}</span>
        </p>
      )}

      {/* Parámetros */}
      <div className="bg-white rounded-xl border border-bone-200 p-3 space-y-2.5">
        {parcelas.length > 0 && (
          <Campo label={t('Zona de riego')}>
            <select
              value={zonaSel}
              onChange={e => {
                const val = e.target.value;
                setZonaSel(val);
                if (val !== 'manual') {
                  const p = parcelas.find(x => x.id === val);
                  if (p) setArea(Math.round(areaHaDe(p.vertices) * 100) / 100);
                }
              }}
              className="w-full text-xs rounded-lg border border-bone-200 px-2 py-1.5 bg-white">
              <option value="manual">{t('Manual (ingresar ha)')}</option>
              {parcelas.map(p => <option key={p.id} value={p.id}>{p.nombre} · {formatearDecimales(areaHaDe(p.vertices), 2, locale)} ha</option>)}
            </select>
          </Campo>
        )}
        <div className="grid grid-cols-2 gap-2.5">
          <Campo label={zonaSel === 'manual' ? t('Sector (ha)') : t('Sector (ha) · de la zona')}><Num v={area} set={setArea} step={0.1} /></Campo>
          <Campo label={t('Horas de riego/día')}><Num v={horas} set={setHoras} step={1} max={24} /></Campo>
        </div>
        <Campo label={t('Cultivo')}>
          <Sel v={cultivoId} set={setCultivoId} opts={CULTIVOS.map(c => ({ v: c.id, l: `${t(c.nombre)} · Kc ${formatearNumero(c.kc, locale)}` }))} />
        </Campo>
        <Campo label={t('Sistema de riego')}>
          <Sel v={sistemaId} set={setSistemaId} opts={SISTEMAS.map(s => ({ v: s.id, l: `${t(s.nombre)} · ${Math.round(s.eficiencia * 100)} %` }))} />
        </Campo>
        <Campo label={t('Cómo llega el agua al sector')}>
          <Sel v={conduccion.como} set={v => setConduccion(c => ({ ...c, como: v as Conduccion['como'] }))}
            opts={FORMAS_DE_LLEGAR.map(f => ({ v: f.id, l: t(f.nombre) }))} />
        </Campo>
        {conduccion.como === 'tierra' && (
          <>
            <div className="grid grid-cols-2 gap-2.5">
              <Campo label={t('Suelo de la acequia')}>
                <Sel v={sueloAcequia ?? ''} set={v => setConduccion(c => ({ ...c, suelo: (v || undefined) as Conduccion['suelo'] }))}
                  opts={[{ v: '', l: t('Elegí uno') }, ...SUELOS_DE_ACEQUIA.map(s => ({ v: s.id, l: t(s.nombre) }))]} />
              </Campo>
              <Campo label={t('Largo de la acequia')}>
                <Sel v={conduccion.tramo ?? ''} set={v => setConduccion(c => ({ ...c, tramo: (v || undefined) as Conduccion['tramo'] }))}
                  opts={[{ v: '', l: t('Elegí uno') }, ...LARGOS_DE_ACEQUIA.map(l => ({ v: l.id, l: t(l.nombre) }))]} />
              </Campo>
            </div>
            {conduccion.suelo === undefined && sueloDelPredio && (
              <p className="text-[9px] text-ink-700/75 leading-relaxed">
                {t('El suelo sale de la textura que trae la pestaña Suelo. Si la acequia corre por otro terreno, elegilo vos.')}
              </p>
            )}
          </>
        )}
      </div>
      <p className="text-[10px] text-ink-700/55 flex gap-1.5">
        <Droplets className="w-3.5 h-3.5 shrink-0 text-moss-600" />
        {datosSuelo
          ? t('Agua útil del suelo: {agua} mm/m (de Suelo → agua útil 0–100 cm).', { agua: aguaUtil })
          : t('Agua útil asumida {agua} mm/m. Cargá Suelo para afinar el turno de riego.', { agua: AGUA_UTIL_ASUMIDA_MM_M })}
      </p>

      {res && (
        <>
          {/* Diseño en el mes pico */}
          <div className="grid grid-cols-2 gap-2">
            <Stat label={t('Pico ({mes})', { mes: t(res.mes_pico) })} value={`${formatearNumero(res.neto_pico_mm_dia, locale)} mm/d`} color="moss" sub={t('necesidad neta de riego')} icon="drop" />
            <Stat label={t('Caudal continuo')} value={`${formatearNumero(res.caudal_continuo_ls, locale)} L/s`} sub={t('nodo de consumo (red B1)')} icon="gauge" />
            <Stat label={t('Caudal en {horas} h', { horas })} value={`${formatearNumero(res.caudal_operativo_ls, locale)} L/s`} sub={t('si regás por turnos')} icon="gauge" />
            <Stat label={t('Volumen anual')} value={`${formatearNumero(res.volumen_anual_m3, locale)} m³`} sub={t('{neto} mm/año netos', { neto: res.neto_anual_mm })} icon="drop" />
          </div>

          {/* Lo que hay que sacar de la fuente */}
          {res.conduccion && res.conduccion.eficiencia < 1 && (
            <div className="bg-white rounded-xl border border-bone-200 p-3 space-y-2">
              <p className="text-xs font-medium text-ink-700 flex items-center gap-1.5"><Droplets className="w-3.5 h-3.5 text-moss-600" />{t('Lo que hay que sacar de la fuente')}</p>
              <div className="grid grid-cols-3 gap-2 text-center">
                <MiniStat label={t('Caudal continuo')} value={`${formatearNumero(res.conduccion.caudal_toma_ls, locale)} L/s`} />
                <MiniStat label={t('Volumen anual')} value={`${formatearNumero(res.conduccion.volumen_toma_m3, locale)} m³`} />
                <MiniStat label={t('Llega al sector')} value={`${Math.round(res.conduccion.eficiencia * 100)} %`} />
              </div>
              <p className="text-[9px] text-ink-700/75 leading-relaxed">
                {t('De cada 100 litros que salen de la fuente, {llegan} llegan al sector y {usa} los aprovecha el cultivo: {conduccion} % de conducción por {aplicacion} % de aplicación del sistema.', {
                  llegan: Math.round(res.conduccion.eficiencia * 100),
                  usa: Math.round(res.conduccion.eficiencia_total * 100),
                  conduccion: Math.round(res.conduccion.eficiencia * 100),
                  aplicacion: Math.round(sistema.eficiencia * 100),
                })}
              </p>
            </div>
          )}

          {/* Turno de riego */}
          <div className="bg-white rounded-xl border border-bone-200 p-3 space-y-2">
            <p className="text-xs font-medium text-ink-700 flex items-center gap-1.5"><CalendarClock className="w-3.5 h-3.5 text-moss-600" />{t('Turno de riego (mes pico)')}</p>
            <div className="grid grid-cols-3 gap-2 text-center">
              <MiniStat label={t('Cada')} value={`${formatearNumero(res.intervalo_dias, locale)} d`} />
              <MiniStat label={t('Lámina neta')} value={`${formatearNumero(res.lamina_neta_mm, locale)} mm`} />
              <MiniStat label={t('Lámina bruta')} value={`${formatearNumero(res.lamina_bruta_mm, locale)} mm`} />
            </div>
            <p className="text-[9px] text-ink-700/75 leading-relaxed">
              {t('La lámina neta = agua útil de la zona radicular × agotamiento permitido ({agotamiento} %). El intervalo se ajusta al consumo del mes de mayor demanda.', {
                agotamiento: Math.round(cultivo.agotamiento * 100),
              })}
            </p>
          </div>

          {/* Diseño de emisores */}
          {res.n_emisores !== null && (
            <div className="grid grid-cols-3 gap-2">
              <Stat label={t('Emisores')} value={formatearNumero(res.n_emisores, locale)} sub={t('{caudal} L/h cada uno', { caudal: sistema.caudal_lh })} />
              <Stat label={t('Caudal sistema')} value={`${formatearNumero((res.caudal_sistema_lh ?? 0) / 1000, locale)} m³/h`} sub={`${formatearNumero(res.caudal_sistema_lh ?? 0, locale)} L/h`} />
              <Stat label={t('Riego/día pico')} value={res.horas_riego_dia !== null ? `${formatearNumero(res.horas_riego_dia, locale)} h` : '—'} sub={res.tiempo_turno_h !== null ? t('{horas} h por turno', { horas: res.tiempo_turno_h }) : undefined} />
            </div>
          )}

          {/* Balance mensual */}
          <div className="bg-white rounded-xl border border-bone-200 p-3 space-y-1.5">
            <p className="text-xs font-medium text-ink-700">{t('Necesidad de riego por mes')}</p>
            <div className="space-y-1">
              {res.meses.map(m => (
                <div key={m.mes} className="flex items-center gap-2 text-[10px]">
                  <span className="w-7 text-ink-700/60">{t(m.mes)}</span>
                  <div className="flex-1 h-3 bg-bone-100 rounded-full overflow-hidden">
                    <div className="h-full bg-moss-500 rounded-full" style={{ width: `${(m.volumen_m3 / maxVol) * 100}%` }} />
                  </div>
                  <span className="w-12 text-right font-mono text-ink-700/70">{formatearNumero(m.neto_mm, locale)} mm</span>
                  <span className="w-16 text-right font-mono text-ink-700/50">{formatearNumero(m.volumen_m3, locale)} m³</span>
                </div>
              ))}
            </div>
          </div>

          {/* Advertencias */}
          <div className="rounded-xl border border-moss-200 bg-moss-50 p-3 space-y-1.5">
            {res.advertencias.map((a, i) => (
              <p key={i} className="text-[11px] text-moss-700 flex gap-1.5"><span className="shrink-0 mt-0.5">→</span>{oracion(a)}</p>
            ))}
          </div>

          <p className="text-[9px] text-ink-700/75 italic leading-relaxed">
            {t('FAO-56 · ETc = ETo·Kc, precipitación efectiva USDA-SCS, lámina por agua útil (Saxton-Rawls). El caudal continuo puede cargarse como consumo en la Red de agua para dimensionar la cañería.')}
          </p>

          <details className="text-[9px]">
            <summary className="cursor-pointer select-none text-ink-700/45 hover:text-ink-700/70">{t('de dónde salen las eficiencias')}</summary>
            <div className="pt-1 space-y-1 text-ink-700/55 leading-relaxed">
              <p>
                {sistema.rango[1] < 1
                  ? t('{sistema}: {usa} %. Lo publicado para {fila} va de {piso} a {techo} %, con equipos bien diseñados y bien manejados.', {
                      sistema: t(sistema.nombre), fila: t(sistema.fila), usa: Math.round(sistema.eficiencia * 100),
                      piso: Math.round(sistema.rango[0] * 100), techo: Math.round(sistema.rango[1] * 100),
                    })
                  : t('{sistema}: {usa} %. Lo publicado para {fila} es más de {piso} %, con equipos bien diseñados y bien manejados.', {
                      sistema: t(sistema.nombre), fila: t(sistema.fila), usa: Math.round(sistema.eficiencia * 100),
                      piso: Math.round(sistema.rango[0] * 100),
                    })}
                {sistema.prestada && <> {t('La tabla no trae una fila para este sistema: se usa la más parecida.')}</>}
                {' '}<Cita de={FUENTES_EFICIENCIA[sistema.fuente]} />
              </p>
              <p>
                {t('Lo que se pierde en el canal sale de una tabla de la FAO, según el suelo y el largo. La cañería cerrada se cuenta sin pérdida.')}
                {' '}<Cita de={FUENTE_CONDUCCION} />
              </p>
            </div>
          </details>
        </>
      )}
    </div>
  );
}

// ─── Internos ─────────────────────────────────────────────────────────────────

/** Una cita con su enlace. No se traduce: traducida deja de poder buscarse. */
function Cita({ de }: { de: { cita: string; url: string } }) {
  return <a href={de.url} target="_blank" rel="noreferrer" className="underline text-ink-700/45 hover:text-ink-700/70">{de.cita}</a>;
}

function Campo({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <label className="text-[10px] text-ink-700/60 block leading-tight">{label}</label>
      {children}
    </div>
  );
}

function Num({ v, set, step, max }: { v: number; set: (n: number) => void; step: number; max?: number }) {
  return (
    <EntradaNumero valor={v} alCambiar={n => { if (n !== null) set(n); }} min={0} max={max} paso={step}
      className="w-full text-xs rounded-lg border border-bone-200 px-2 py-1.5 font-mono" />
  );
}

function Sel({ v, set, opts }: { v: string; set: (s: string) => void; opts: Array<{ v: string; l: string }> }) {
  return (
    <select value={v} onChange={e => set(e.target.value)}
      className="w-full text-xs rounded-lg border border-bone-200 px-2 py-1.5 bg-white">
      {opts.map(o => <option key={o.v} value={o.v}>{o.l}</option>)}
    </select>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-bone-50 rounded-lg p-1.5">
      <p className="text-[9px] text-ink-700/75">{label}</p>
      <p className="font-mono text-xs font-bold text-moss-700">{value}</p>
    </div>
  );
}

function Stat({ label, value, sub, color, icon }: {
  label: string; value: string; sub?: string;
  color?: 'moss'; icon?: 'drop' | 'gauge';
}) {
  const cls = color === 'moss' ? 'bg-moss-700 border-moss-700 text-bone-50' : 'bg-white border-bone-200 text-ink-900';
  const Ico = icon === 'gauge' ? Gauge : Droplets;
  return (
    <div className={`rounded-xl border p-2.5 ${cls}`}>
      <p className="text-[10px] opacity-70 mb-0.5 flex items-center gap-1"><Ico className="w-2.5 h-2.5" />{label}</p>
      <p className="font-mono text-sm font-bold leading-tight">{value}</p>
      {sub && <p className="text-[9px] opacity-70 mt-0.5">{sub}</p>}
    </div>
  );
}

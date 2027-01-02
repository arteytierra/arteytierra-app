'use client';

import { formatearDecimales, formatearNumero } from '@arteytierra/i18n/numeros';
import { useState, useEffect, useMemo } from 'react';
import { Ruler, Droplets, ArrowRight, AlertTriangle, Sparkles, SlidersHorizontal, Timer, Shovel, TriangleAlert, BookOpen } from 'lucide-react';
import type {
  ResultadoSwalesMulti, BloqueSwales, OpcionesSwales, SeccionSwale, InfiltracionSwale,
  AreaSwales, AnalisisArea,
} from '@/lib/swales';
import type { Recomendacion } from '@/lib/criterios';
import type { HidrologiaPredio } from '@/lib/hidrologiaPredio';
import type { SueloExpansivo } from '@/lib/sueloExpansivo';
import { avisoSwalesExpansivo, avisoFlujoLaminar } from '@/lib/saludCalculo';
import type { FlujoLaminar } from '@/lib/biomaTipos';
import { PERIODOS_RETORNO } from '@/lib/hidrologiaPredio';
import { planillaDeSwale } from '@/lib/planilla';
import type { FuenteRelieve } from '@/lib/grillaElevacion';
import { SaludCalculo } from './SaludCalculo';
import { AvisoSueloObra } from './AvisoSueloObra';
import { PlanillaBloque } from './PlanillaBloque';
import { useLocale, useTextos, useTextosRicos } from '@/lib/contextoIdioma';
import { traducirAviso } from '@/lib/textos';
import { type Aviso } from '@/lib/aviso';

type OpcionesGlobales = Omit<OpcionesSwales, 'intervaloV' | 'pendiente_pct'>;

interface Props {
  grillaLista: boolean;
  /** Resultado del último trazado, con el detalle por parcela. */
  multi:       ResultadoSwalesMulti | null;
  /** Motor hidrológico compartido: CN, tormenta y coeficiente del predio. */
  hidro:       HidrologiaPredio;
  /**
   * Pendiente y separación recomendada de cada área candidata (el predio y cada
   * parcela dibujada). Lo calcula el contenedor, que es quien tiene la grilla.
   */
  analisis:    AnalisisArea[];
  /**
   * Fuente del relieve en uso. No cambia el trazado: decide con qué
   * incertidumbre vertical se declara la planilla de replanteo, y de ahí sale
   * cuánto puede estar corrida la traza de la zanja.
   */
  fuenteRelieve?: FuenteRelieve | null;
  /** Paso del ráster leído (m), si la fuente publica más de uno (swissALTI3D). */
  pasoFuenteRelieveM?: number | null;
  /**
   * Suelo expansivo en el punto (A4), si se pudo reconocer. Es el dato que
   * más cambia la lectura de este panel: una zanja a nivel es una obra de
   * retención, y para este suelo lo que la bibliografía publica es un surco
   * a pendiente que saca el agua. Ver `avisoSwalesExpansivo`.
   */
  expansivo?:  SueloExpansivo | null;
  /**
   * El paisaje donde interceptar el escurrimiento laminar es el error, si la
   * ficha de la ecorregión lo declara. Se lee ANTES de dibujar: no cambia
   * ningún número de la obra, cambia si la obra corresponde.
   */
  flujoLaminar?: FlujoLaminar | null;
  onPeriodoRetorno: (T: number) => void;
  onGenerar:   (areas: AreaSwales[], intervalos: Record<string, number>, opts: OpcionesGlobales) => void;
  onColocar:   () => void;
  onIrATopo:   () => void;
  onIrAClima:  () => void;
  onIrASuelo:  () => void;
  inicial?:    SwalesInputs | null;
  onInputs?:   (i: SwalesInputs) => void;
}

/** Qué parcelas se eligieron y con qué separación; se guarda con el proyecto. */
export interface SwalesInputs {
  profMax:    number;
  elegidas:   string[];
  intervalos: Record<string, number>;
  manual:     boolean;
  precipMm:   number;
  coef:       number;
}

export function SwalesPanel({
  grillaLista, multi, hidro, analisis, fuenteRelieve = null, pasoFuenteRelieveM = null,
  expansivo = null, flujoLaminar = null,
  onPeriodoRetorno, onGenerar, onColocar, onIrATopo, onIrAClima, onIrASuelo,
  inicial, onInputs,
}: Props) {
  const locale = useLocale();
  const t = useTextos();
  const [profMax, setProfMax] = useState(inicial?.profMax ?? 0.8);

  // Qué áreas se trazan y con qué separación cada una. La separación arranca en
  // la recomendada de su propia pendiente: es la diferencia con el panel viejo,
  // donde un único deslizador global arrancaba en 1,5 m porque sí.
  const [elegidas,   setElegidas]   = useState<string[]>(inicial?.elegidas ?? []);
  const [intervalos, setIntervalos] = useState<Record<string, number>>(inicial?.intervalos ?? {});

  // Cuando cambia la topografía o se dibuja una parcela nueva, las áreas que
  // todavía no tocó el usuario se recargan con su valor recomendado.
  useEffect(() => {
    setIntervalos(prev => {
      const next = { ...prev };
      for (const a of analisis) {
        if (next[a.id] === undefined && a.recomendacion.aplica) next[a.id] = a.recomendacion.valor;
      }
      return next;
    });
    setElegidas(prev => {
      const vivos = prev.filter(id => analisis.some(a => a.id === id));
      if (vivos.length > 0) return vivos;
      const primera = analisis.find(a => a.recomendacion.aplica);
      return primera ? [primera.id] : [];
    });
  }, [analisis]);

  // Override manual de la hidrología: los valores automáticos son el default,
  // pero quien tiene un dato mejor (un ensayo, una serie de estación) los pisa.
  const [manual,   setManual]   = useState(inicial?.manual ?? false);
  const [precipMm, setPrecipMm] = useState(inicial?.precipMm ?? Math.round(hidro.precip_mm));
  const [coef,     setCoef]     = useState(inicial?.coef ?? hidro.coef);

  useEffect(() => {
    onInputs?.({ profMax, elegidas, intervalos, manual, precipMm, coef });
  }, [profMax, elegidas, intervalos, manual, precipMm, coef, onInputs]);

  // El aviso de suelo expansivo. Se calcula acá arriba y no junto al
  // resultado porque tiene que leerse ANTES del primer trazado: el tiempo de
  // vaciado que el panel muestra más abajo sale de un solo Ksat, y este suelo
  // tiene dos separados por un factor 360.
  const avisoExpansivo = useMemo(
    () => avisoSwalesExpansivo({ expansivo, ksat_mm_h: hidro.ksat_mm_h }),
    [expansivo, hidro.ksat_mm_h],
  );

  // Y el aviso del paisaje, que va todavía más arriba: el de suelo expansivo
  // discute cómo se comporta la zanja, este discute si va la zanja.
  const avisoLamina = useMemo(
    () => avisoFlujoLaminar({ flujoLaminar, obra: 'swales' }),
    [flujoLaminar],
  );

  const precipEfectiva = manual ? precipMm : Math.round(hidro.precip_mm);
  const coefEfectivo   = manual ? coef     : hidro.coef;

  function activarManual() {
    setPrecipMm(Math.round(hidro.precip_mm));
    setCoef(hidro.coef);
    setManual(true);
  }

  if (!grillaLista) {
    return (
      <div className="space-y-3">
        <Encabezado />
        <div className="rounded-lg border border-bone-200 bg-bone-50 p-3 text-[11px] text-ink-700/70">
          {t('Primero calculá la topografía del predio para trazar los swales sobre las curvas de nivel.')}
          <button onClick={onIrATopo} className="mt-2 flex items-center gap-1 text-teal-700 font-semibold hover:underline">
            {t('Ir a Topografía')} <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    );
  }

  const trazables = analisis.filter(a => a.recomendacion.aplica);
  const activas   = elegidas.filter(id => trazables.some(a => a.id === id));

  function alternar(id: string) {
    setElegidas(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  }

  function generar() {
    const areas: AreaSwales[] = activas.map(id => {
      const a = analisis.find(x => x.id === id)!;
      return { id: a.id, nombre: a.nombre, vertices: null };   // el contenedor resuelve los vértices
    });
    onGenerar(areas, intervalos, {
      precipMm:  precipEfectiva,
      coef:      coefEfectivo,
      profMax_m: profMax,
      ksat_mm_h: hidro.ksat_mm_h,
    });
  }

  return (
    <div className="space-y-3">
      <Encabezado />

      {/* `key` por nivel: si aparece una alerta nueva (subir a T100 con serie
          corta, por ejemplo) el bloque se remonta abierto en vez de esconderla
          debajo de un plegado que el usuario había cerrado. */}
      <SaludCalculo key={hidro.confianza.nivel} confianza={hidro.confianza} />

      {(!hidro.confianza.fuentes.clima || !hidro.confianza.fuentes.suelo) && (
        <div className="flex gap-1.5">
          {!hidro.confianza.fuentes.clima && (
            <button onClick={onIrAClima} className="flex-1 flex items-center justify-center gap-1 rounded-md border border-bone-300 text-[10px] font-semibold text-ink-700/80 py-1.5 hover:border-teal-600 hover:text-teal-700 transition-colors">
              {t('Cargar Clima')} <ArrowRight className="w-3 h-3" />
            </button>
          )}
          {!hidro.confianza.fuentes.suelo && (
            <button onClick={onIrASuelo} className="flex-1 flex items-center justify-center gap-1 rounded-md border border-bone-300 text-[10px] font-semibold text-ink-700/80 py-1.5 hover:border-teal-600 hover:text-teal-700 transition-colors">
              {t('Cargar Suelo')} <ArrowRight className="w-3 h-3" />
            </button>
          )}
        </div>
      )}

      {avisoLamina && <AvisoSueloObra aviso={avisoLamina} />}
      {avisoExpansivo && <AvisoSueloObra aviso={avisoExpansivo} />}

      {/* ── Tormenta de diseño ─────────────────────────────────────────────── */}
      <label className="block">
        <span className="text-[10px] text-ink-700/75 block mb-0.5">{t('Tormenta de diseño')}</span>
        <select
          value={hidro.periodoRetorno}
          onChange={e => onPeriodoRetorno(+e.target.value)}
          className="w-full rounded-md border border-bone-300 bg-white px-2 py-1.5 text-[11px] text-ink-900"
        >
          {PERIODOS_RETORNO.map(T => (
            <option key={T} value={T}>{t('Recurrencia {T} años (T{T})', { T })}</option>
          ))}
        </select>
        <span className="text-[9px] text-ink-700/75 leading-tight block mt-0.5">
          {t('Cada cuánto se espera una lluvia así. T10 es el estándar para obras rurales de conservación.')}
        </span>
      </label>

      {/* ── Lo que el motor dedujo ─────────────────────────────────────────── */}
      <div className="rounded-lg border border-bone-200 bg-bone-50/70 p-2.5 space-y-2">
        <p className="text-[10px] font-semibold text-ink-900 flex items-center gap-1.5">
          <Sparkles className="w-3 h-3 text-teal-700" />
          {manual ? t('Calculado del predio (referencia)') : t('Calculado de tu predio')}
        </p>
        <div className="grid grid-cols-3 gap-1.5 text-center">
          <Auto n={formatearDecimales(hidro.cn, 0, locale)} u={t('CN compuesto')}
            nota={hidro.grupoAsumido
              ? t('grupo {grupo} (asumido)', { grupo: hidro.grupo })
              : t('grupo {grupo}', { grupo: hidro.grupo })} />
          <Auto n={Math.round(hidro.precip_mm).toString()} u={t('mm de lluvia')}
            nota={t('T{T} en 24 h', { T: hidro.periodoRetorno })} />
          <Auto n={formatearDecimales(hidro.coef, 2, locale)} u={t('coef. escorrentía')}
            nota={t('escurren {mm} mm', { mm: hidro.escurrimiento_mm })} />
        </div>
        {hidro.composicion.length > 0 && (
          <p className="text-[9px] text-ink-700/75 leading-tight">
            {t('CN ponderado por cobertura: {lista}', {
              lista: hidro.composicion.slice(0, 3)
                .map(c => `${t(c.nombre)} ${formatearNumero(c.pct, locale)}% (CN ${formatearNumero(c.cn, locale)})`).join(' · ')
                + (hidro.composicion.length > 3 ? ' …' : ''),
            })}
          </p>
        )}
        {!manual ? (
          <button onClick={activarManual} className="flex items-center gap-1 text-[10px] text-teal-700 font-semibold hover:underline">
            <SlidersHorizontal className="w-3 h-3" /> {t('Ajustar a mano')}
          </button>
        ) : (
          <button onClick={() => setManual(false)} className="flex items-center gap-1 text-[10px] text-teal-700 font-semibold hover:underline">
            <Sparkles className="w-3 h-3" /> {t('Volver a los valores calculados')}
          </button>
        )}
      </div>

      {/* ── Áreas, cada una con su pendiente y su separación ───────────────── */}
      <div className="space-y-2">
        <p className="text-[11px] font-semibold text-ink-900">{t('Dónde trazar')}</p>
        <p className="text-[9px] text-ink-700/75 leading-tight -mt-1">
          {t('Cada ladera pide su propia separación: cuanto más empinada, más rápido y más agua escurre, así que las zanjas van más juntas. Podés marcar varias parcelas y se trazan todas de una vez, cada una con su criterio.')}
        </p>
        {analisis.map(a => (
          <AreaFila
            key={a.id}
            a={a}
            elegida={elegidas.includes(a.id)}
            valor={intervalos[a.id] ?? (a.recomendacion.aplica ? a.recomendacion.valor : 0)}
            onAlternar={() => alternar(a.id)}
            onValor={v => setIntervalos(prev => ({ ...prev, [a.id]: v }))}
          />
        ))}
      </div>

      {/* ── Parámetro constructivo global ──────────────────────────────────── */}
      <Campo label={t('Profundidad máxima de zanja')} sufijo="m"
        value={profMax} min={0.3} max={1.2} step={0.1} onChange={setProfMax}
        ayuda={t('Tope constructivo, igual para todas las parcelas. Más de 1 m pide entibado y se vuelve peligroso de mantener.')} />

      {manual && (
        <div className="space-y-2">
          <Campo label={t('Lluvia de diseño (evento)')} sufijo="mm"
            value={precipMm} min={5} max={300} step={5} onChange={v => setPrecipMm(Math.round(v))}
            ayuda={t('Automático sería {mm} mm (T{T} de tu clima).', {
              mm: Math.round(hidro.precip_mm), T: hidro.periodoRetorno })} />
          <Campo label={t('Coeficiente de escorrentía')} sufijo=""
            value={coef} min={0.05} max={0.95} step={0.05} onChange={setCoef}
            ayuda={t('Automático sería {coef} (SCS-CN {cn} sobre {mm} mm).', {
              coef: formatearDecimales(hidro.coef, 2, locale), cn: formatearDecimales(hidro.cn, 0, locale),
              mm: Math.round(hidro.precip_mm) })} />
        </div>
      )}

      <button
        onClick={generar}
        disabled={activas.length === 0}
        className="w-full flex items-center justify-center gap-1.5 rounded-lg bg-teal-700 text-white text-[12px] font-semibold py-2 hover:bg-teal-800 transition-colors disabled:bg-bone-300 disabled:text-ink-700/40"
      >
        <Ruler className="w-3.5 h-3.5" />
        {activas.length > 1
          ? t('Generar y dimensionar ({cuantas} parcelas)', { cuantas: activas.length })
          : t('Generar y dimensionar swales')}
      </button>

      {activas.length === 0 && (
        <p className="text-[10px] text-amber-800 leading-snug">
          {trazables.length === 0
            ? t('Ninguna de las áreas tiene una pendiente que admita zanjas de infiltración. Mirá el motivo en cada una.')
            : t('Marcá al menos un área para trazar.')}
        </p>
      )}

      {multi && <Resultados multi={multi} onColocar={onColocar} fuenteRelieve={fuenteRelieve} pasoFuenteRelieveM={pasoFuenteRelieveM} />}
    </div>
  );
}

// ─── Un área con su pendiente y su separación ────────────────────────────────

function AreaFila({ a, elegida, valor, onAlternar, onValor }: {
  a: AnalisisArea;
  elegida: boolean;
  valor: number;
  onAlternar: () => void;
  onValor: (v: number) => void;
}) {
  const locale = useLocale();
  const t  = useTextos();
  const tr = useTextosRicos();
  const [verCriterio, setVerCriterio] = useState(false);
  const rec = a.recomendacion;

  if (!rec.aplica) {
    return (
      <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5 space-y-1">
        <p className="text-[11px] font-semibold text-ink-900 flex items-center gap-1.5">
          <TriangleAlert className="w-3.5 h-3.5 text-amber-600 shrink-0" />
          {t('{nombre} — no corresponden swales acá', { nombre: a.nombre })}
        </p>
        <p className="text-[10px] text-amber-900 leading-snug">
          {rec.motivo ? traducirAviso(t, rec.motivo) : null}
        </p>
        <p className="text-[9px] text-ink-700/75">
          {t('Pendiente media medida: {pct}% · desnivel {m} m.',
             { pct: a.pendiente_pct, m: a.desnivel_m })}
        </p>
      </div>
    );
  }

  const enSugerido = Math.abs(valor - rec.valor) < 0.01;
  const distancia_m = a.pendiente_pct > 0 ? Math.round((valor / (a.pendiente_pct / 100))) : 0;

  return (
    <div className={`rounded-lg border p-2.5 space-y-1.5 transition-colors ${elegida ? 'border-teal-300 bg-teal-50/50' : 'border-bone-200 bg-white'}`}>
      <label className="flex items-start gap-2 cursor-pointer">
        <input type="checkbox" checked={elegida} onChange={onAlternar} className="mt-0.5 accent-teal-700" />
        <span className="flex-1">
          <span className="text-[11px] font-semibold text-ink-900 block leading-tight">{a.nombre}</span>
          <span className="text-[9px] text-ink-700/75">
            {t('pendiente media {pct}% · desnivel {m} m',
               { pct: a.pendiente_pct, m: a.desnivel_m })}
          </span>
        </span>
      </label>

      {elegida && (
        <>
          <div>
            <span className="flex items-center justify-between text-[10px] text-ink-700/80">
              <span>{t('Separación entre zanjas')}</span>
              <span className="tabular-nums font-semibold text-ink-900">
                {t('{v} m de desnivel ≈ {d} m en el terreno',
                   { v: valor, d: distancia_m })}
              </span>
            </span>
            <input
              type="range" min={rec.min} max={rec.max} step={0.25} value={valor}
              onChange={e => onValor(+e.target.value)}
              className="w-full accent-teal-700 mt-1"
            />
            <span className="flex items-center justify-between text-[8px] text-ink-700/75 tabular-nums">
              <span>{formatearNumero(rec.min, locale)} m</span>
              <span className={enSugerido ? 'text-teal-700 font-semibold' : ''}>
                {enSugerido
                  ? t('valor recomendado')
                  : t('recomendado {m} m', { m: rec.valor })}
              </span>
              <span>{formatearNumero(rec.max, locale)} m</span>
            </span>
          </div>

          {!enSugerido && (
            <button
              onClick={() => onValor(rec.valor)}
              className="w-full rounded border border-teal-600 text-teal-800 text-[10px] font-semibold py-1 hover:bg-teal-100 transition-colors"
            >
              {t('Volver a los {m} m que pide la tabla', { m: rec.valor })}
            </button>
          )}

          <button onClick={() => setVerCriterio(v => !v)} className="flex items-center gap-1 text-[9px] text-teal-700 font-semibold hover:underline">
            <BookOpen className="w-3 h-3" />{' '}
            {verCriterio ? t('Ocultar el criterio') : t('Por qué esta separación')}
          </button>
          {verCriterio && (
            <div className="rounded bg-white/80 p-2 space-y-1">
              {rec.criterio.map((parte: Aviso, i: number) => (
                <p key={i} className="text-[9px] text-ink-700/75 leading-snug">
                  {traducirAviso(t, parte)}
                </p>
              ))}
              {rec.ajustes.map((ajuste: Aviso, i: number) => (
                <p key={i} className="text-[9px] text-ink-700/75 leading-snug">
                  · {traducirAviso(t, ajuste)}
                </p>
              ))}
              <p className="text-[8px] text-ink-700/75 leading-tight">
                {t('El deslizador se mueve entre {min} y {max} m: es el margen que admite el criterio.',
                   { min: rec.min, max: rec.max })}{' '}
                {t('Fuente: {fuente}.', { fuente: rec.fuente })}
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}

// ─── Resultados ──────────────────────────────────────────────────────────────

function Resultados({ multi, onColocar, fuenteRelieve, pasoFuenteRelieveM }: {
  multi: ResultadoSwalesMulti; onColocar: () => void; fuenteRelieve: FuenteRelieve | null;
  pasoFuenteRelieveM: number | null;
}) {
  const t = useTextos();
  const salieron = multi.bloques.filter(b => b.resultado);
  if (salieron.length === 0) {
    return (
      <div className="rounded-lg border border-amber-300 bg-amber-50 p-3 space-y-2">
        <p className="text-[11px] text-ink-900 font-semibold flex items-center gap-1.5">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" /> {t('No se trazaron swales')}
        </p>
        {multi.bloques.map(b => <Fallo key={b.id} b={b} />)}
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-teal-200 bg-teal-50/60 p-3 space-y-2">
      <div className="grid grid-cols-2 gap-2 text-center">
        <Stat n={multi.total_swales} u={t('swales')} />
        <Stat n={multi.total_long_m} u={t('m lineales')} />
        <Stat n={multi.total_vol_m3} u={t('m³ interceptados')} />
        <Stat n={multi.total_excavacion_m3} u={t('m³ a excavar')} />
      </div>
      <p className="text-[10px] text-ink-700/75 leading-snug">
        {salieron.length === 1
          ? t('{ha} ha de captación en un área.', { ha: multi.total_capt_ha })
          : t('{ha} ha de captación en {cuantas} áreas.',
              { ha: multi.total_capt_ha, cuantas: salieron.length })}{' '}
        {t('Lo que se excava es exactamente lo que la zanja almacena.')}
      </p>

      {multi.bloques.map(b => b.resultado
        ? <BloqueDetalle key={b.id} b={b} solo={multi.bloques.length === 1} fuenteRelieve={fuenteRelieve} pasoFuenteRelieveM={pasoFuenteRelieveM} />
        : <Fallo key={b.id} b={b} />)}

      <button
        onClick={onColocar}
        className="w-full flex items-center justify-center gap-1.5 rounded-lg border border-teal-700 text-teal-800 text-[12px] font-semibold py-1.5 hover:bg-teal-100 transition-colors"
      >
        <Droplets className="w-3.5 h-3.5" /> {t('Colocar en el plano')}
      </button>
    </div>
  );
}

function BloqueDetalle({ b, solo, fuenteRelieve, pasoFuenteRelieveM }: {
  b: BloqueSwales; solo: boolean; fuenteRelieve: FuenteRelieve | null;
  pasoFuenteRelieveM: number | null;
}) {
  const locale = useLocale();
  const t = useTextos();
  const r = b.resultado!;
  return (
    <div className="rounded-md bg-white/70 p-2.5 space-y-1.5">
      {!solo && (
        <p className="text-[10px] font-semibold text-ink-900">
          {b.nombre} <span className="font-normal text-ink-700/55">{t('· pendiente {pct}%', { pct: b.pendiente_pct })}</span>
        </p>
      )}
      <p className="text-[10px] text-ink-700/75 tabular-nums leading-snug">
        {t('{n} swales · {largo} m lineales · separación {sep} m de desnivel ({franja} m de franja) · {vol} m³ interceptados', {
          n: r.swales.length, largo: formatearNumero(r.total_long_m, locale),
          sep: r.intervaloV, franja: r.ancho_franja_m,
          vol: formatearNumero(r.total_vol_m3, locale),
        })}
      </p>
      {r.seccion && <Seccion s={r.seccion} rec={b.recomendacion} />}
      {r.infiltracion && <Infiltracion i={r.infiltracion} />}
      <ReplanteoSwales b={b} fuenteRelieve={fuenteRelieve} pasoFuenteRelieveM={pasoFuenteRelieveM} />
    </div>
  );
}

/**
 * El replanteo de las zanjas de un bloque.
 *
 * Una planilla por swale, porque cada zanja es un eje con su propia progresiva y
 * su propio mojón de referencia: no hay forma de replantear veinte zanjas con
 * una tabla. El selector arranca en la más larga, que es la que más trabajo
 * lleva, y el CSV baja la que está a la vista.
 *
 * Lo que esta pantalla destapó —y no se veía mientras el swale era una línea en
 * el mapa— es el corrimiento horizontal de la traza: la zanja se traza sobre una
 * curva de nivel leída del modelo de elevación, y si la cota de esa curva puede
 * estar corrida, la curva está dibujada en otro lugar. En una ladera suave eso
 * son decenas de metros. Va impreso en la planilla.
 */
function ReplanteoSwales({ b, fuenteRelieve, pasoFuenteRelieveM }: {
  b: BloqueSwales; fuenteRelieve: FuenteRelieve | null; pasoFuenteRelieveM: number | null;
}) {
  const locale = useLocale();
  const t = useTextos();
  const r = b.resultado!;
  const orden = useMemo(
    () => r.swales
      .map((s, i) => ({ s, i }))
      .sort((x, y) => y.s.longitud_m - x.s.longitud_m),
    [r.swales],
  );
  const [elegido, setElegido] = useState(0);
  // Si el trazado cambió y quedó con menos zanjas, el índice viejo no existe.
  const idx = elegido < orden.length ? elegido : 0;
  const sw = orden[idx]?.s;

  const planilla = useMemo(() => {
    if (!sw) return null;
    return planillaDeSwale({
      puntos: sw.puntos,
      cota_m: sw.cota,
      prof_m: r.seccion?.prof_m ?? null,
      seccion: r.seccion
        ? { base_m: r.seccion.base_m, talud_z: r.seccion.talud_z, ancho_sup_m: r.seccion.ancho_sup_m }
        : null,
      // El nombre de la planilla lo arma el motor: desde la 2d-38 es una
      // plantilla suya y no una oración cerrada acá, porque el título y el
      // nombre del CSV tienen que salir del mismo aviso. Lo único que el
      // panel aporta es el largo, que lo mide el trazado.
      longitud_m: sw.longitud_m,
      pendienteTerreno_pct: b.pendiente_pct,
      fuenteRelieve,
      pasoFuenteRelieveM,
    });
  }, [sw, r.seccion, b.pendiente_pct, fuenteRelieve, pasoFuenteRelieveM]);

  if (!sw || !planilla) return null;

  return (
    <div className="border-t border-teal-700/15 pt-2 mt-1 space-y-2">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[10px] font-semibold text-ink-900">{t('Replanteo de la zanja')}</p>
        {orden.length > 1 && (
          <select
            value={idx}
            onChange={e => setElegido(Number(e.target.value))}
            className="text-[10px] border border-bone-200 rounded px-1 py-0.5 bg-white max-w-[9.5rem]"
          >
            {orden.map((o, k) => (
              <option key={o.i} value={k}>
                {t('Cota {cota} m · {largo} m',
                   { cota: formatearDecimales(o.s.cota, 2, locale), largo: Math.round(o.s.longitud_m) })}
              </option>
            ))}
          </select>
        )}
      </div>
      <PlanillaBloque planilla={planilla} nombreArchivo={`swale_${sw.cota.toFixed(2)}`}>
        <p className="text-[10px] text-ink-700/75 leading-relaxed">
          {t('La zanja va a nivel, así que toda la planilla se lee contra el mojón de referencia y no hace falta ninguna cota absoluta: la altura sobre el mojón es la profundidad, igual en todas las estaciones.')}
          {orden.length > 1 && <>{' '}{t('Hay {n} zanjas en {nombre} y cada una lleva su planilla.',
            { n: orden.length, nombre: b.nombre.toLowerCase() })}</>}
        </p>
      </PlanillaBloque>
    </div>
  );
}

function Fallo({ b }: { b: BloqueSwales }) {
  const t = useTextos();
  const d = b.diagnostico;
  if (!d) return null;
  return (
    <div className="rounded-md border border-amber-300 bg-amber-50 p-2 space-y-1">
      <p className="text-[10px] font-semibold text-ink-900">{t('{nombre}: sin trazado', { nombre: b.nombre })}</p>
      {d.motivo === 'demasiados_swales' && (
        <p className="text-[9px] text-ink-700/75 leading-snug">
          {t('Tiene {m} m de desnivel. Con {sep} m de separación saldrían {niveles} swales, más de los {tope} que se pueden trazar de una vez. Dibujá parcelas más chicas y trazá por partes.', {
            m: d.desnivel_m, sep: b.intervaloV, niveles: d.niveles, tope: d.max_niveles })}
        </p>
      )}
      {d.motivo === 'sin_relieve' && (
        <p className="text-[9px] text-ink-700/75 leading-snug">
          {t('Tiene apenas {m} m de desnivel, menos que la separación de {sep} m.',
             { m: d.desnivel_m, sep: b.intervaloV })}
        </p>
      )}
      {d.motivo === 'sin_tramos' && (
        <p className="text-[9px] text-ink-700/75 leading-snug">
          {t('Las curvas a {sep} m no dejan ningún tramo largo adentro del área. Probá con un área más grande.',
             { sep: b.intervaloV })}
        </p>
      )}
    </div>
  );
}

// ─── Sección dimensionada ────────────────────────────────────────────────────

function Seccion({ s, rec }: { s: SeccionSwale; rec: Recomendacion }) {
  const locale = useLocale();
  const t  = useTextos();
  const tr = useTextosRicos();
  return (
    <div className="space-y-1.5">
      <p className="text-[10px] font-semibold text-ink-900 flex items-center gap-1.5">
        <Shovel className="w-3 h-3 text-teal-700" /> {t('Sección de la zanja')}
      </p>
      <p className="text-[11px] text-ink-900 tabular-nums">
        {tr('*{base} m* de fondo × *{prof} m* de profundidad, taludes 1:{talud} → boca de {boca} m.',
            { base: s.base_m, prof: s.prof_m, talud: s.talud_z, boca: s.ancho_sup_m },
            texto => <strong>{texto}</strong>)}
      </p>
      <p className="text-[9px] text-ink-700/75 leading-snug">
        {t('Sección {area} m² · {vol} m³ de movimiento de suelo.',
           { area: s.area_m2, vol: formatearNumero(s.capacidad_m3, locale) })}
      </p>
      {!s.suficiente && (
        <div className="rounded border border-amber-300 bg-amber-50 p-2 space-y-1">
          <p className="text-[10px] text-amber-900 leading-snug">
            {tr('Con el tope de profundidad elegido la zanja entra *{pct} %* del agua interceptada (haría falta una sección de {req} m²). El excedente rebalsa hacia el swale de abajo.',
                { pct: s.cobertura_pct, req: s.area_req_m2 },
                texto => <strong>{texto}</strong>)}
          </p>
          <p className="text-[9px] text-amber-900/85 leading-snug">
            {s.intervalo_sugerido !== null && s.intervalo_sugerido >= rec.min
              ? t('Bajá la separación de esta parcela a {m} m: entra en el rango del criterio y cada zanja recibe menos agua.',
                  { m: s.intervalo_sugerido })
              : t('Achicar la separación no alcanza sin salirse del criterio (mínimo {min} m). Subí la profundidad máxima o aceptá el rebalse controlado hacia el swale de abajo.',
                  { min: rec.min })}
          </p>
        </div>
      )}
    </div>
  );
}

// ─── Verificación de infiltración ────────────────────────────────────────────

const INFIL: Record<InfiltracionSwale['clase'], { txt: string; cls: string }> = {
  rapida:    { txt: 'Se vacía muy rápido: el suelo infiltra tanto que la zanja casi no llega a llenarse. Funciona más como esparcidor que como almacenamiento.', cls: 'text-teal-800' },
  ok:        { txt: 'Se vacía dentro de las 24 h. Es el rango de diseño buscado.', cls: 'text-teal-800' },
  lenta:     { txt: 'Entre 24 y 48 h. Aceptable, pero dos lluvias seguidas la encuentran llena. Considerá menos profundidad o más swales.', cls: 'text-amber-800' },
  muy_lenta: { txt: 'Más de 48 h de agua estancada: mosquitos, anaerobiosis y muerte de la vegetación de la zanja. Este suelo no es apto para infiltrar así — replanteá con más swales chicos, o llevá el agua a una represa.', cls: 'text-orange-800' },
};

function Infiltracion({ i }: { i: InfiltracionSwale }) {
  const t = useTextos();
  const d = INFIL[i.clase];
  return (
    <div className="space-y-1 pt-1 border-t border-bone-200">
      <p className="text-[10px] font-semibold text-ink-900 flex items-center gap-1.5">
        <Timer className="w-3 h-3 text-teal-700" /> {t('Tiempo de vaciado')}
      </p>
      <p className={`text-[11px] font-semibold tabular-nums ${d.cls}`}>
        {t('{h} h para infiltrar la zanja llena', { h: i.horas_vaciado })}
      </p>
      <p className={`text-[9px] leading-snug ${d.cls}`}>{t(d.txt)}</p>
      <p className="text-[9px] text-ink-700/75 leading-tight">
        {t('Ksat del perfil {perfil} mm/h, de diseño {diseno} mm/h (factor de seguridad 2: en campo siempre infiltra menos que en la estimación).', {
          perfil: i.ksat_suelo_mm_h, diseno: i.ksat_diseno_mm_h })}{' '}
        {t('El agua se va por el fondo y por los taludes —éstos contados al 50 %—, así que el tiempo baja a medida que el pelo de agua desciende y la zanja se angosta.')}
      </p>
    </div>
  );
}

// ─── Piezas ──────────────────────────────────────────────────────────────────

function Encabezado() {
  const t = useTextos();
  return (
    <div>
      <h3 className="text-[13px] font-bold text-ink-900 flex items-center gap-1.5">
        <Ruler className="w-4 h-4 text-teal-700" /> {t('Zanjas de infiltración (swales)')}
      </h3>
      <p className="text-[11px] text-ink-700/60 mt-0.5 leading-snug">
        {t('Zanjas a nivel que interceptan la escorrentía y la hacen infiltrar. La separación sale de la pendiente de cada ladera, la sección se dimensiona para el agua que capta y se verifica que el suelo alcance a vaciarla.')}
      </p>
    </div>
  );
}

function Auto({ n, u, nota }: { n: string; u: string; nota: string }) {
  return (
    <div className="rounded bg-white/80 py-1.5 px-1">
      <div className="text-[14px] font-bold text-teal-800 tabular-nums leading-none">{n}</div>
      <div className="text-[9px] text-ink-700/75 mt-0.5 leading-tight">{u}</div>
      <div className="text-[8px] text-ink-700/75 leading-tight">{nota}</div>
    </div>
  );
}

function Campo({ label, sufijo, value, min, max, step, onChange, ayuda }: {
  label: string; sufijo: string; value: number; min: number; max: number; step: number;
  onChange: (v: number) => void; ayuda: string;
}) {
  const locale = useLocale();
  return (
    <label className="block">
      <span className="flex items-center justify-between text-[11px] text-ink-700/80">
        <span>{label}</span>
        <span className="tabular-nums font-semibold text-ink-900">{formatearNumero(value, locale)}{sufijo && ` ${sufijo}`}</span>
      </span>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={e => onChange(+e.target.value)}
        className="w-full accent-teal-700 mt-1" />
      <span className="text-[9px] text-ink-700/75 leading-tight block">{ayuda}</span>
    </label>
  );
}

function Stat({ n, u }: { n: number; u: string }) {
  const locale = useLocale();
  return (
    <div className="rounded-md bg-white/70 py-1.5">
      <div className="text-[15px] font-bold text-teal-800 tabular-nums leading-none">{formatearNumero(n, locale)}</div>
      <div className="text-[9px] text-ink-700/75 mt-0.5">{u}</div>
    </div>
  );
}

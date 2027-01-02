'use client';

/**
 * Red de servicios — trazado y dimensionado (B1a).
 *
 * Una misma traza sirve para cualquier servicio del predio: agua, riego, gas,
 * electricidad, cloacas o datos. Cada uno se dibuja con su color de obra y se
 * mide su recorrido. El dimensionado hidráulico —caudal, diámetro, presión,
 * bombeo— corre sólo para las redes de agua y riego: gas y electricidad se
 * rigen por otra física y otras normas, y preferimos no dar un número que no
 * podamos sostener.
 *
 * El caudal ya no se escribe a ojo: se arma con los artefactos que van a
 * colgar de la red y la app calcula cuánto tiene que circular por el caño.
 */
import { formatearDecimales, formatearHasta, formatearNumero } from '@arteytierra/i18n/numeros';
import { useMemo, useState, useCallback, useEffect } from 'react';
import {
  Droplet, Loader2, TriangleAlert, Gauge, Ruler, ArrowLeftRight, Zap,
  Plus, Minus, Calculator, Pencil, Sprout,
} from 'lucide-react';
import type { Camino, PerfilElevacion } from '@/lib/caminos';
import { useLocale, useOracion, useTextos, useTextosRicos } from '@/lib/contextoIdioma';
import {
  analizarLinea, diametroMinimo, calcularBomba, MATERIALES, DIAMETROS, CAUDAL_UNIDADES,
  type ResultadoLinea, type RedAguaResumen, type RedAguaInputs,
} from '@/lib/hidraulica';
import { SERVICIOS, servicioPorId, type TipoServicio } from '@/lib/servicios';
import { MangueraVentosasBloque } from './MangueraVentosasBloque';
import { EntradaNumero } from './EntradaNumero';
import { numeroParaGuardar } from '@arteytierra/i18n/numeroEscrito';
import {
  ARTEFACTOS_DOMESTICOS, ARTEFACTOS_PRODUCCION, ARTEFACTOS_RIEGO,
  demandaRed, demandaConjunto, simultaneidadConjunto,
  KV_MINIMO, MAYORACION_HORA_PUNTA,
  type ItemArtefacto, type Artefacto, type DemandaConjunto,
} from '@/lib/artefactos';

interface Props {
  caminos:        Camino[];
  onCargarPerfil: (id: string) => Promise<PerfilElevacion | null>;
  onIrACaminos:   () => void;
  /** Marca una traza como red de un servicio (le pone el color que le toca). */
  onMarcarServicio?: (id: string, servicio: TipoServicio) => void;
  /**
   * El sector de riego ya calculado, para sumarlo como nodo: el caudal si corre
   * las 24 horas y el que hace falta en las horas de riego. Los dos últimos
   * faltan en un proyecto guardado antes del 30/12/2026.
   */
  riego?:         { nombre: string; caudal_ls: number; operativo_ls?: number; horas?: number } | null;
  onIrARiego?:    () => void;
  onResumen?:     (r: RedAguaResumen | null) => void;
  /** Campos guardados: al volver a la pestaña vuelve lo que había, no se resetea. */
  inicial?:       RedAguaInputs | null;
  onInputs?:      (i: RedAguaInputs) => void;
}

/**
 * Los tres grupos en los que se agrupan los artefactos de la lista. El valor
 * viaja como prop hasta `ListaArtefactos`, que lo envuelve con `t()`: acá es
 * una clave y no lo que se muestra. Vive en el módulo, y no suelto en el JSX,
 * para que el guardia de textos lo pueda declarar por nombre.
 */
const GRUPOS_ARTEFACTOS = {
  domestico:  'Uso doméstico',
  produccion: 'Producción',
  riego:      'Riego',
} as const;

/** El caudal del informe, cuando sale de contar artefactos y no de un número. */
const CAUDAL_DE_ARTEFACTOS = {
  una:      '{caudal} L/s ({artefactos} artefactos)',
  conjunto: '{caudal} L/s ({artefactos} artefactos × {viviendas} viviendas)',
} as const;

export function RedServiciosPanel({
  caminos, onCargarPerfil, onIrACaminos, onMarcarServicio, riego, onIrARiego,
  onResumen, inicial, onInputs,
}: Props) {
  const locale = useLocale();
  const t  = useTextos();
  const tr = useTextosRicos();
  const oracion = useOracion();
  const [servicio, setServicio]   = useState<TipoServicio>((inicial?.servicio as TipoServicio) ?? 'agua');
  const [caminoId, setCaminoId]   = useState<string>(inicial?.caminoId ?? '');
  const [cargando, setCargando]   = useState(false);
  const [invertir, setInvertir]   = useState(inicial?.invertir ?? false);

  // Caudal: de los artefactos conectados o escrito a mano.
  const [modoCaudal, setModoCaudal] = useState<'artefactos' | 'manual'>(inicial?.modoCaudal ?? 'artefactos');
  const [items, setItems]           = useState<ItemArtefacto[]>(inicial?.artefactos ?? []);
  const [sumarRiego, setSumarRiego] = useState(inicial?.sumarRiego ?? false);
  const [riegoDirecto, setRiegoDirecto] = useState(inicial?.riegoDirecto ?? true);
  /**
   * Cuántas viviendas iguales cuelga esta red. 1 = la de siempre, y entonces el
   * cálculo es el que ya había. Con más de una entra el segundo nivel de
   * simultaneidad, que es lo que abre el caso del loteo.
   */
  const [viviendas, setViviendas] = useState(Math.max(1, Math.round(inicial?.viviendas ?? 1)));

  // Parámetros hidráulicos
  const [caudal, setCaudal]       = useState(inicial?.caudal ?? '1');
  const [unidad, setUnidad]       = useState<string>(inicial?.unidad ?? 'lmin');
  const [materialId, setMaterialId] = useState(inicial?.materialId ?? 'pvc');
  const [dn, setDn]               = useState(inicial?.dn ?? 50);
  const [cargaOrigen, setCargaOrigen] = useState(inicial?.cargaOrigen ?? '10');
  const [perdidasLocal, setPerdidasLocal] = useState(inicial?.perdidasLocal ?? '10');
  const [presionMinManual, setPresionMinManual] = useState(inicial?.presionMin ?? '10');

  const ficha = servicioPorId(servicio)!;

  // ── Demanda desde los artefactos ────────────────────────────────────────────
  // `demanda` es siempre la de UNA vivienda: es la que alimenta la lista de
  // artefactos. `conjunto` aparece sólo cuando la red sirve a varias iguales, y
  // entonces es el que manda el caudal de diseño.
  const demanda = useMemo(() => demandaRed(items), [items]);
  const conjunto = useMemo(
    () => (viviendas > 1 && items.length > 0
      ? demandaConjunto([{ nombre: 'Viviendas iguales', items, viviendas }])
      : null),
    [items, viviendas],
  );
  // Regando menos de 24 horas, el caño tiene que mover lo del día en ese rato.
  const enHoras = riego?.operativo_ls && riego.horas && riego.horas < 24
    ? { ls: riego.operativo_ls, horas: riego.horas } : null;
  const riegoLs = !sumarRiego || !riego ? 0 : riegoDirecto && enHoras ? enHoras.ls : riego.caudal_ls;
  const disenoLs = Math.round(((conjunto?.diseno_ls ?? demanda.diseno_ls) + riegoLs) * 1000) / 1000;

  // Presión requerida: la del artefacto más exigente, salvo que se pise a mano.
  const presionMin = modoCaudal === 'artefactos' && demanda.presion_min_mca > 0
    ? String(demanda.presion_min_mca)
    : presionMinManual;

  useEffect(() => {
    onInputs?.({
      caminoId, invertir, caudal, unidad, materialId, dn, cargaOrigen, perdidasLocal,
      presionMin: presionMinManual, servicio, modoCaudal, artefactos: items, sumarRiego,
      riegoDirecto, viviendas,
    });
  }, [caminoId, invertir, caudal, unidad, materialId, dn, cargaOrigen, perdidasLocal,
      presionMinManual, servicio, modoCaudal, items, sumarRiego, riegoDirecto, viviendas, onInputs]);

  const camino = caminos.find(c => c.id === caminoId) ?? null;
  const material = MATERIALES.find(m => m.id === materialId)!;
  const diametro = DIAMETROS.find(d => d.dn === dn)!;
  const unidadCaudal = CAUDAL_UNIDADES.find(u => u.id === unidad)!;

  const Q_m3s = modoCaudal === 'artefactos'
    ? disenoLs / 1000
    : unidadCaudal.aM3s(parseFloat(caudal) || 0);

  // Trazas: primero las ya marcadas para este servicio, después el resto.
  const trazasPropias = caminos.filter(c => c.servicio === servicio);
  const trazasOtras   = caminos.filter(c => c.servicio !== servicio);

  // Perfil orientado según sentido de flujo elegido
  const perfilOrientado = useMemo(() => {
    if (!camino?.perfil) return null;
    const pts = camino.perfil.puntos;
    if (!invertir) return pts;
    const total = camino.perfil.longitud_m;
    return [...pts].reverse().map(p => ({ distancia_m: total - p.distancia_m, elevation: p.elevation }));
  }, [camino, invertir]);

  const base = useMemo(() => perfilOrientado ? {
    perfil:            perfilOrientado,
    cargaOrigen_m:     parseFloat(cargaOrigen) || 0,
    Q_m3s,
    C:                 material.C,
    perdidasLocal_pct: parseFloat(perdidasLocal) || 0,
    presionMin_mca:    parseFloat(presionMin) || 0,
  } : null, [perfilOrientado, cargaOrigen, Q_m3s, material.C, perdidasLocal, presionMin]);

  const resultado: ResultadoLinea | null = useMemo(() =>
    base ? analizarLinea({ ...base, D_interior_m: diametro.interior_mm / 1000 }) : null,
    [base, diametro],
  );

  const sugerencia = useMemo(() =>
    base && Q_m3s > 0 ? diametroMinimo(base, parseFloat(presionMin) || 0) : null,
    [base, Q_m3s, presionMin],
  );

  // Bombeo: dimensiona una bomba para vencer la subida + fricción + presión requerida.
  const bomba = useMemo(() =>
    resultado && Q_m3s > 0 ? calcularBomba(
      Q_m3s, -resultado.desnivel_m, resultado.perdida_total_m, parseFloat(presionMin) || 0,
    ) : null,
    [resultado, Q_m3s, presionMin],
  );

  // Emite el resumen hacia arriba (para informe/snapshot).
  const necesitaBomba = !!resultado && resultado.presion_min_mca < (parseFloat(presionMin) || 0);
  // El rótulo que va al informe tiene que decir SOBRE QUÉ se calculó: "0,5 L/s
  // (6 artefactos)" y "1,3 L/s (6 artefactos x 10 viviendas)" son dos obras
  // distintas, y la segunda no se puede leer sin el "x 10".
  //
  // Memoizado, porque el resumen de abajo depende de él y es un objeto: uno
  // nuevo por render haría que el panel le avisara a la app en cada render.
  const artefactos = demanda.n_total;
  const caudalTexto = useMemo((): RedAguaResumen['caudal'] => {
    if (modoCaudal !== 'artefactos') return `${formatearNumero(parseFloat(caudal) || 0, locale)} ${t(unidadCaudal.label)}`;
    return viviendas > 1
      ? { clave: CAUDAL_DE_ARTEFACTOS.conjunto, datos: { caudal: disenoLs, artefactos, viviendas } }
      : { clave: CAUDAL_DE_ARTEFACTOS.una, datos: { caudal: disenoLs, artefactos } };
  }, [modoCaudal, caudal, unidadCaudal.label, disenoLs, artefactos, viviendas, t, locale]);
  const resumen: RedAguaResumen | null = useMemo(() =>
    camino && resultado && Q_m3s > 0 ? {
      camino:            camino.nombre,
      servicio:          ficha.nombre,
      material:          material.nombre,
      diametro:          diametro.etiqueta,
      caudal:            caudalTexto,
      caudal_ls:         Q_m3s * 1000,
      longitud_m:        resultado.estaciones[resultado.estaciones.length - 1]?.distancia_m ?? 0,
      presion_final_mca: resultado.presion_final_mca,
      presion_min_mca:   resultado.presion_min_mca,
      velocidad_ms:      resultado.velocidad_ms,
      pn_recomendado:    resultado.pn_recomendado,
      bomba_kw:          necesitaBomba && bomba ? Math.round(bomba.potencia_elec_w / 10) / 100 : null,
    } : null,
    [camino, resultado, Q_m3s, ficha.nombre, material.nombre, diametro.etiqueta, caudalTexto, necesitaBomba, bomba],
  );
  useEffect(() => { onResumen?.(resumen); }, [resumen, onResumen]);

  const handleSeleccionar = useCallback(async (id: string) => {
    setCaminoId(id);
    if (!id) return;
    const c = caminos.find(x => x.id === id);
    if (c && !c.perfil) {
      setCargando(true);
      await onCargarPerfil(id);
      setCargando(false);
    }
  }, [caminos, onCargarPerfil]);

  const cambiarCantidad = useCallback((artefactoId: string, delta: number) => {
    setItems(prev => {
      const i = prev.findIndex(x => x.artefactoId === artefactoId);
      if (i === -1) return delta > 0 ? [...prev, { artefactoId, cantidad: delta }] : prev;
      const n = prev[i]!.cantidad + delta;
      if (n <= 0) return prev.filter((_, j) => j !== i);
      return prev.map((x, j) => j === i ? { ...x, cantidad: n } : x);
    });
  }, []);

  return (
    <div className="space-y-4">
      <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide">
        {t('Red de servicios')}
      </p>

      {/* ── Qué servicio se está trazando ── */}
      <div className="bg-white rounded-xl border border-bone-200 p-3 space-y-2">
        <label className="text-[10px] text-ink-700/75">{t('Servicio')}</label>
        <div className="flex flex-wrap gap-1.5">
          {SERVICIOS.map(s => (
            <button
              key={s.id}
              onClick={() => setServicio(s.id)}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors ${
                servicio === s.id ? 'border-ink-900 bg-ink-900 text-bone-50' : 'border-bone-300 text-ink-700/70 hover:border-ink-400'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full border border-white/40" style={{ background: s.color }} />
              {t(s.nombre)}
            </button>
          ))}
        </div>
        <p className="text-[10px] text-ink-700/75 leading-relaxed">{t(ficha.nota)}</p>
      </div>

      {caminos.length === 0 ? (
        <div className="text-center py-8 px-4 space-y-2">
          <Droplet className="w-8 h-8 text-moss-700/40 mx-auto" />
          <p className="text-xs text-ink-700/60">
            {t('La red sigue una traza dibujada sobre el mapa. Dibujá el recorrido en la pestaña Caminos.')}
          </p>
          <button onClick={onIrACaminos} className="text-xs text-moss-700 hover:text-moss-900 underline">
            {t('Ir a Caminos')}
          </button>
        </div>
      ) : (
        <>
          {/* Selección de traza */}
          <div className="bg-white rounded-xl border border-bone-200 p-3 space-y-2">
            <label className="text-[10px] text-ink-700/75">{t('Traza de la red')}</label>
            <select
              value={caminoId}
              onChange={e => handleSeleccionar(e.target.value)}
              className="w-full text-xs rounded-lg border border-bone-200 px-2 py-1.5 bg-white"
            >
              <option value="">{t('— Elegí una traza —')}</option>
              {trazasPropias.length > 0 && (
                <optgroup label={t('Red de {servicio}', { servicio: t(ficha.nombre).toLowerCase() })}>
                  {trazasPropias.map(c => (
                    <option key={c.id} value={c.id}>{c.nombre} ({c.longitud_m != null ? formatearNumero(c.longitud_m, locale) : '?'} m)</option>
                  ))}
                </optgroup>
              )}
              {trazasOtras.length > 0 && (
                <optgroup label={t('Otras trazas del predio')}>
                  {trazasOtras.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.nombre} ({c.longitud_m != null ? formatearNumero(c.longitud_m, locale) : '?'} m)
                      {c.servicio ? ` · ${t(servicioPorId(c.servicio)?.nombre ?? c.servicio)}` : ''}
                    </option>
                  ))}
                </optgroup>
              )}
            </select>
            {cargando && (
              <p className="text-[10px] text-ink-700/75 flex items-center gap-1">
                <Loader2 className="w-3 h-3 animate-spin" /> {t('Cargando cotas del terreno…')}
              </p>
            )}
            {camino && camino.servicio !== servicio && onMarcarServicio && (
              <button
                onClick={() => onMarcarServicio(camino.id, servicio)}
                className="w-full py-1.5 rounded-lg border border-bone-300 text-[10px] font-medium text-ink-700/75 hover:border-moss-500 hover:text-moss-700 transition-colors"
              >
                {t('Marcar esta traza como red de {servicio} (se dibuja en su color)', {
                  servicio: t(ficha.nombre).toLowerCase(),
                })}
              </button>
            )}
            {camino && !camino.perfil && !cargando && (
              <button onClick={() => handleSeleccionar(camino.id)} className="text-[10px] text-moss-700 underline">
                {t('Cargar cotas del DEM')}
              </button>
            )}
            {camino?.perfil && ficha.calcula && (
              <button
                onClick={() => setInvertir(v => !v)}
                className="text-[10px] text-ink-700/75 hover:text-ink-900 flex items-center gap-1"
              >
                <ArrowLeftRight className="w-3 h-3" />
                {invertir
                  ? t('Origen: fin → inicio (invertir)')
                  : t('Origen: inicio → fin (invertir)')}
              </button>
            )}
          </div>

          {!ficha.calcula ? (
            <div className="bg-bone-50 border border-bone-200 rounded-xl p-3 space-y-1.5">
              <p className="text-xs font-medium text-ink-900">{t('Sólo trazado')}</p>
              <p className="text-[11px] text-ink-700/65 leading-relaxed">{t(ficha.nota)}</p>
              {camino && (
                <p className="text-[11px] text-ink-700/75">
                  {camino.perfil
                    ? tr('*{largo} m* de recorrido · desnivel {desnivel} m.', {
                        largo: camino.longitud_m ?? '?',
                        desnivel: Math.round(camino.perfil.elev_max - camino.perfil.elev_min),
                      })
                    : tr('*{largo} m* de recorrido.', { largo: camino.longitud_m ?? '?' })}
                </p>
              )}
            </div>
          ) : (
            <>
              {/* ── Caudal: de los artefactos o a mano ── */}
              <div className="bg-white rounded-xl border border-bone-200 p-3 space-y-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] text-ink-700/75 mr-auto">
                    {t('¿Cuánta agua pide la red?')}
                  </span>
                  <button onClick={() => setModoCaudal('artefactos')}
                    className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] border transition-colors ${modoCaudal === 'artefactos' ? 'border-moss-700 bg-moss-700 text-bone-50' : 'border-bone-300 text-ink-700/75'}`}>
                    <Calculator className="w-2.5 h-2.5" /> {t('Por artefactos')}
                  </button>
                  <button onClick={() => setModoCaudal('manual')}
                    className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] border transition-colors ${modoCaudal === 'manual' ? 'border-moss-700 bg-moss-700 text-bone-50' : 'border-bone-300 text-ink-700/75'}`}>
                    <Pencil className="w-2.5 h-2.5" /> {t('A mano')}
                  </button>
                </div>

                {modoCaudal === 'manual' ? (
                  <>
                    <div className="flex gap-1">
                      <EntradaNumero valor={caudal} alCambiar={n => setCaudal(numeroParaGuardar(n))} min={0} paso={0.1}
                        className="w-full text-xs rounded-lg border border-bone-200 px-2 py-1.5" />
                      <select value={unidad} onChange={e => setUnidad(e.target.value)}
                        className="text-xs rounded-lg border border-bone-200 px-1 py-1.5 bg-white">
                        {CAUDAL_UNIDADES.map(u => (
                          <option key={u.id} value={u.id}>{t(u.label)}</option>
                        ))}
                      </select>
                    </div>
                    <p className="text-[10px] text-ink-700/75 leading-relaxed">
                      {tr('Este número es el que *circula por el caño*: el caudal de diseño, no lo que entrega la fuente. Si no sabés cuánto poner, armalo con los artefactos.')}
                    </p>
                  </>
                ) : (
                  <>
                    <ListaArtefactos titulo={GRUPOS_ARTEFACTOS.domestico} artefactos={ARTEFACTOS_DOMESTICOS} items={items} onCambiar={cambiarCantidad} />
                    <ListaArtefactos titulo={GRUPOS_ARTEFACTOS.produccion} artefactos={ARTEFACTOS_PRODUCCION} items={items} onCambiar={cambiarCantidad} />
                    <ListaArtefactos titulo={GRUPOS_ARTEFACTOS.riego} artefactos={ARTEFACTOS_RIEGO} items={items} onCambiar={cambiarCantidad} />

                    {riego && riego.caudal_ls > 0 && (
                      <label className="flex items-start gap-2 text-[11px] text-ink-700/75 bg-moss-50 border border-moss-200 rounded-lg px-2.5 py-2 cursor-pointer">
                        <input type="checkbox" checked={sumarRiego} onChange={e => setSumarRiego(e.target.checked)}
                          className="mt-0.5 accent-moss-700" />
                        <span>
                          <Sprout className="inline w-3 h-3 mr-1 -mt-0.5 text-moss-700" />
                          {tr('Sumar el sector de riego ya calculado: *{nombre}*, {ls} L/s continuos.', {
                            nombre: riego.nombre, ls: riego.caudal_ls,
                          })}
                        </span>
                      </label>
                    )}
                    {sumarRiego && riego && enHoras && (
                      <div className="bg-bone-50 border border-bone-200 rounded-lg px-2.5 py-2 space-y-1">
                        <label className="flex items-start gap-2 text-[11px] text-ink-700/75 cursor-pointer">
                          <input type="checkbox" checked={riegoDirecto} onChange={e => setRiegoDirecto(e.target.checked)}
                            className="mt-0.5 accent-moss-700" />
                          <span>
                            {tr('El riego sale *directo del caño*, sin un tanque en el sector: {ls} L/s durante {horas} h por día.', {
                              ls: enHoras.ls, horas: enHoras.horas,
                            })}
                          </span>
                        </label>
                        {riegoDirecto && (
                          <p className="text-[9px] text-ink-700/75 leading-relaxed">
                            {t('Si el sector va a tener un tanque que se llena las 24 horas, desmarcalo: alcanza con {ls} L/s.', { ls: riego.caudal_ls })}
                          </p>
                        )}
                        {!riegoDirecto && (
                          <p className="text-[9px] text-clay-700/80 leading-relaxed">
                            {t('Con {ls} L/s el caño tiene que correr las 24 horas y juntar el agua en un tanque en el sector. Si no va a haber tanque, marcalo: el agua del día pasa en {horas} h y hace falta un caño más grande.', {
                              ls: riego.caudal_ls, horas: enHoras.horas,
                            })}
                          </p>
                        )}
                      </div>
                    )}

                    {/* ── Cuántas viviendas iguales cuelgan de esta red ──
                        Es el caso del loteo, las cabañas o las casas del
                        personal, que acequia no resolvía: la lista de arriba es
                        de UNA vivienda, y multiplicarla por N sin el
                        coeficiente de conjunto dimensiona N redes de una. */}
                    {demanda.n_total > 0 && (
                      <div className="bg-bone-50 rounded-lg border border-bone-200 px-2.5 py-2 space-y-1.5">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-ink-700/75 mr-auto">
                            {tr('¿A cuántas viviendas *iguales* sirve esta red?')}
                          </span>
                          <EntradaNumero valor={viviendas} min={1}
                            alCambiar={n => setViviendas(Math.max(1, Math.round(n ?? 1)))}
                            className="w-16 text-[11px] font-mono text-right bg-white border border-bone-200 rounded px-1.5 py-0.5 text-ink-900 focus:outline-none focus:border-moss-500" />
                        </div>
                        <p className="text-[9px] text-ink-700/75 leading-relaxed">
                          {tr('La lista de arriba es la de *una* vivienda. Si la red alimenta un loteo, cabañas o las casas del personal, acá va cuántas hay: diez casas no piden diez veces una, porque no tienen el pico a la misma hora. Es el mismo argumento que adentro de cada casa, un nivel más arriba.')}
                        </p>
                        {viviendas > 1 && conjunto && <BloqueConjunto conjunto={conjunto} />}
                      </div>
                    )}

                    <ResumenDemanda demanda={demanda} riegoLs={riegoLs} disenoLs={disenoLs} conjunto={conjunto} />

                    {demanda.n_total === 0 && (
                      <p className="text-[10px] text-ink-700/75 italic">
                        {t('Sumá lo que va a colgar de esta red y la app calcula el caudal.')}
                        {onIrARiego && ` ${t('Los sectores de riego se cargan en la pestaña Riego.')}`}
                      </p>
                    )}
                  </>
                )}
              </div>

              {/* Parámetros */}
              <div className="bg-white rounded-xl border border-bone-200 p-3 grid grid-cols-2 gap-2.5">
                <Campo label={t('Material')}>
                  <select value={materialId} onChange={e => setMaterialId(e.target.value)}
                    className="w-full text-xs rounded-lg border border-bone-200 px-2 py-1.5 bg-white">
                    {MATERIALES.map(m => (
                      <option key={m.id} value={m.id}>
                        {t('{material} (C={c})', { material: t(m.nombre), c: m.C })}
                      </option>
                    ))}
                  </select>
                </Campo>
                <Campo label={t('Diámetro nominal')}>
                  <select value={dn} onChange={e => setDn(Number(e.target.value))}
                    className="w-full text-xs rounded-lg border border-bone-200 px-2 py-1.5 bg-white">
                    {DIAMETROS.map(d => (
                      <option key={d.dn} value={d.dn}>
                        {t('{etiqueta} · int {mm} mm', { etiqueta: d.etiqueta, mm: d.interior_mm })}
                      </option>
                    ))}
                  </select>
                </Campo>
                <Campo label={t('Carga en origen (m)')}>
                  <EntradaNumero valor={cargaOrigen} alCambiar={n => setCargaOrigen(numeroParaGuardar(n))} min={0}
                    className="w-full text-xs rounded-lg border border-bone-200 px-2 py-1.5" />
                </Campo>
                <Campo label={t('Pérdidas locales (%)')}>
                  <EntradaNumero valor={perdidasLocal} alCambiar={n => setPerdidasLocal(numeroParaGuardar(n))} min={0} paso={5}
                    className="w-full text-xs rounded-lg border border-bone-200 px-2 py-1.5" />
                </Campo>
                <div className="col-span-2">
                  <Campo label={t('Presión mínima en el extremo (m.c.a.)')}>
                    {modoCaudal === 'artefactos' && demanda.presion_min_mca > 0 ? (
                      <p className="text-[11px] text-ink-700/75 bg-bone-50 border border-bone-200 rounded-lg px-2.5 py-1.5">
                        <span className="font-mono font-bold text-ink-900">
                          {t('{mca} m.c.a.', { mca: demanda.presion_min_mca })}
                        </span>
                        {demanda.presion_manda && (
                          <> {t('— la pide {artefacto}, que es lo más exigente de la lista.', {
                            artefacto: t(demanda.presion_manda).toLowerCase(),
                          })}</>
                        )}
                      </p>
                    ) : (
                      <EntradaNumero valor={presionMinManual} alCambiar={n => setPresionMinManual(numeroParaGuardar(n))} min={0}
                        className="w-full text-xs rounded-lg border border-bone-200 px-2 py-1.5" />
                    )}
                  </Campo>
                </div>
              </div>

              {!camino?.perfil ? (
                <p className="text-[10px] text-ink-700/75 italic">
                  {t('Elegí una traza y cargá sus cotas para calcular.')}
                </p>
              ) : Q_m3s <= 0 ? (
                <p className="text-[10px] text-ink-700/75 italic">
                  {modoCaudal === 'artefactos'
                    ? t('Agregá al menos un artefacto.')
                    : t('Ingresá un caudal mayor a cero.')}
                </p>
              ) : resultado ? (
                <>
                  {/* Resultados */}
                  <div className="grid grid-cols-2 gap-2">
                    <Stat label={t('Presión en extremo')} value={`${formatearNumero(resultado.presion_final_mca, locale)} m`}
                      color={resultado.presion_final_mca >= (parseFloat(presionMin) || 0) ? 'verde' : 'rojo'} />
                    <Stat label={t('Presión mínima')} value={`${formatearNumero(resultado.presion_min_mca, locale)} m`}
                      sub={`@ ${Math.round(resultado.estacion_min)} m`}
                      color={resultado.presion_min_mca >= (parseFloat(presionMin) || 0) ? 'verde' : 'rojo'} />
                    <Stat label={t('Velocidad')} value={`${formatearNumero(resultado.velocidad_ms, locale)} m/s`}
                      color={resultado.velocidad_ms > 2 ? 'rojo' : resultado.velocidad_ms < 0.5 ? 'amarillo' : 'verde'} />
                    <Stat label={t('Pérdida de carga')} value={`${formatearNumero(resultado.perdida_total_m, locale)} m`} />
                    <Stat label={t('Estática máx.')} value={`${formatearNumero(resultado.presion_estatica_max, locale)} m`}
                      sub={t('para clase de caño')} />
                    <Stat label={t('Caño recomendado')} value={`PN ${resultado.pn_recomendado}`} color="moss" />
                  </div>

                  {/* Línea piezométrica */}
                  <PiezometricaChart resultado={resultado} />

                  {/* Advertencias */}
                  {resultado.advertencias.length > 0 && (
                    <div className="bg-sun-300/15 border border-sun-300/50 rounded-xl p-3 space-y-1.5">
                      {resultado.advertencias.map((a, i) => (
                        <p key={i} className="text-[11px] text-clay-700 flex gap-1.5">
                          <TriangleAlert className="w-3.5 h-3.5 shrink-0 mt-0.5" /> {oracion(a)}
                        </p>
                      ))}
                    </div>
                  )}

                  {/* Dimensionado inverso */}
                  <div className="bg-moss-50 rounded-xl border border-moss-200 p-3 space-y-1">
                    <p className="text-xs font-medium text-moss-900 flex items-center gap-1.5">
                      <Ruler className="w-3.5 h-3.5" /> {t('¿Qué diámetro comprar?')}
                    </p>
                    {sugerencia ? (
                      <p className="text-xs text-moss-700">
                        {tr('Para {presion} m.c.a. en el extremo con {caudal} L/s, el mínimo comercial es *DN {dn}* ({velocidad} m/s, presión final {final} m).', {
                          presion: presionMin,
                          caudal: Math.round(Q_m3s * 1000 * 100) / 100,
                          dn: sugerencia.diametro.etiqueta,
                          velocidad: sugerencia.resultado.velocidad_ms,
                          final: sugerencia.resultado.presion_final_mca,
                        })}
                      </p>
                    ) : (
                      <p className="text-xs text-clay-700">
                        {t('Ningún diámetro comercial alcanza {presion} m.c.a. sin superar 2 m/s. Necesitás más carga (tanque más alto o bombeo) o dividir el caudal.', {
                          presion: presionMin,
                        })}
                      </p>
                    )}
                  </div>

                  {/* Bombeo */}
                  {bomba && (
                    <div className="bg-white rounded-xl border border-bone-200 p-3 space-y-2">
                      <p className="text-xs font-medium text-ink-700 flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5 text-sun-500" />{' '}
                        {t('Bombeo (si hiciera falta subir el agua)')}
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        <Stat label={t('Altura dinámica (TDH)')} value={`${formatearNumero(bomba.altura_dinamica_m, locale)} m`}
                          sub={t('subida + fricción + presión')} />
                        <Stat label={t('Potencia eléctrica')} value={`${formatearDecimales(bomba.potencia_elec_w / 1000, 2, locale)} kW`}
                          sub={t('≈ {hp} HP', { hp: bomba.potencia_hp })} />
                        <Stat label={t('Energía diaria')} value={`${formatearDecimales(bomba.energia_dia_wh / 1000, 1, locale)} kWh`}
                          sub={t('a 6 h/día')} />
                        <Stat label={t('Solar FV')} value={`${formatearNumero(bomba.paneles_wp, locale)} Wp`}
                          sub={t('~5 h sol pico')} />
                      </div>
                      <p className="text-[9px] text-ink-700/75">
                        {t('η bomba 60% × motor 90%. Referencia para bomba centrífuga / solar; para ariete o sifón el criterio cambia.')}
                      </p>
                    </div>
                  )}

                  {/* Las dos piezas chicas que cuelgan de la misma traza:
                      ver `components/MangueraVentosasBloque.tsx`. */}
                  {perfilOrientado && (
                    <MangueraVentosasBloque
                      perfil={perfilOrientado}
                      caudal_m3s={Q_m3s}
                      carga_origen_m={parseFloat(cargaOrigen) || 0}
                    />
                  )}

                  <p className="text-[9px] text-ink-700/75 italic">
                    {t('Hazen-Williams (C={c}) · cotas del DEM · valores orientativos de diseño preliminar.', {
                      c: material.C,
                    })}
                  </p>
                </>
              ) : (
                <p className="text-[10px] text-ink-700/75 italic">
                  {t('Perfil insuficiente para calcular.')}
                </p>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}

// ─── Componentes internos ─────────────────────────────────────────────────────

function ListaArtefactos({ titulo, artefactos, items, onCambiar }: {
  titulo: string;
  artefactos: Artefacto[];
  items: ItemArtefacto[];
  onCambiar: (id: string, delta: number) => void;
}) {
  const t = useTextos();
  // La comparación es contra el castellano a propósito: el título que llega es
  // la clave, no lo que se muestra.
  const [abierto, setAbierto] = useState(titulo === GRUPOS_ARTEFACTOS.domestico);
  const cuenta = artefactos.reduce((s, a) => s + (items.find(i => i.artefactoId === a.id)?.cantidad ?? 0), 0);

  return (
    <div className="border border-bone-200 rounded-lg overflow-hidden">
      <button onClick={() => setAbierto(v => !v)}
        className="w-full flex items-center justify-between px-2.5 py-1.5 bg-bone-50 text-[11px] font-medium text-ink-700">
        <span>{t(titulo)}</span>
        <span className="text-[10px] text-ink-700/75">
          {cuenta > 0 ? t('{cuantos} conectados', { cuantos: cuenta }) : t('ninguno')}
          {' '}{abierto ? '−' : '+'}
        </span>
      </button>
      {abierto && (
        <div className="divide-y divide-bone-100">
          {artefactos.map(a => {
            const n = items.find(i => i.artefactoId === a.id)?.cantidad ?? 0;
            return (
              <div key={a.id} className={`flex items-center gap-2 px-2.5 py-1.5 ${n > 0 ? 'bg-moss-50/50' : ''}`}>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] text-ink-900 leading-tight truncate">{t(a.nombre)}</p>
                  <p className="text-[9px] text-ink-700/75 font-mono">
                    {a.caudal_ls < 0.1
                      ? t('{lh} L/h', { lh: Math.round(a.caudal_ls * 3600) })
                      : t('{ls} L/s', { ls: a.caudal_ls })}
                    {a.continuo
                      ? t(' · continuo')
                      : t(' · {ug} UG', { ug: a.ug })}
                    {t(' · {mca} m.c.a.', { mca: a.presion_min_mca })}
                  </p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button onClick={() => onCambiar(a.id, -1)} disabled={n === 0}
                    className="w-5 h-5 rounded border border-bone-300 flex items-center justify-center disabled:opacity-30 hover:border-ink-400">
                    <Minus className="w-2.5 h-2.5" />
                  </button>
                  <span className="w-6 text-center font-mono text-[11px] text-ink-900">{n}</span>
                  <button onClick={() => onCambiar(a.id, 1)}
                    className="w-5 h-5 rounded border border-bone-300 flex items-center justify-center hover:border-moss-500 hover:text-moss-700">
                    <Plus className="w-2.5 h-2.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/**
 * El coeficiente de simultaneidad entre viviendas, con su piso publicado.
 *
 * Lo que hay que poder leer acá es por qué el número no es N veces una
 * vivienda, y —cuando el piso muerde— por qué no es el que da la fórmula.
 */
function BloqueConjunto({ conjunto }: { conjunto: DemandaConjunto }) {
  const locale = useLocale();
  const t  = useTextos();
  const tr = useTextosRicos();
  const oracion = useOracion();
  const g = conjunto.grupos[0];
  if (!g) return null;
  const kv = g.kv;
  const n3 = (v: number) => formatearHasta(v, 3, locale);

  return (
    <div className="space-y-1 border-t border-bone-200 pt-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-[10px] text-ink-700/75">
          {t('Coeficiente entre viviendas')} <span className="text-ink-700/45">(Kv)</span>
        </span>
        <span className="font-mono text-[11px] font-bold text-ink-900">
          {n3(kv.kv)}
          <span className="ml-1 font-normal text-ink-700/45">
            {t('→ {cuantas} viviendas equivalentes', { cuantas: n3(kv.equivalentes) })}
          </span>
        </span>
      </div>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-[10px] text-ink-700/75">{t('Caudal de la red del conjunto')}</span>
        <span className="font-mono text-[11px] font-bold text-moss-800">
          {t('{ls} L/s', { ls: n3(conjunto.diseno_ls) })}
          <span className="ml-1 font-normal text-ink-700/45">
            {t('(sin descontar: {ls})', { ls: n3(conjunto.sinCoeficiente_ls) })}
          </span>
        </span>
      </div>
      {kv.pisoAplicado && (
        <p className="text-[9px] text-clay-700/90 leading-relaxed">
          {t('La fórmula sola da {crudo} y el piso publicado es {piso}: se usa el piso. La fórmula tiende a 0,10 cuando el conjunto crece, así que por abajo se escapa del rango en el que la publicaron, y el error va para el lado del caño chico.', {
            crudo: n3(kv.kvCrudo), piso: KV_MINIMO,
          })}
        </p>
      )}
      <p className="text-[9px] text-ink-700/75 leading-relaxed">{oracion(kv.nota)}</p>
      {kv.advertencias.map((a, i) => (
        <p key={i} className="text-[9px] text-clay-700/90 leading-relaxed">{oracion(a)}</p>
      ))}
      <p className="text-[9px] text-ink-700/75 leading-relaxed">
        {tr('Kv = (19 + N) / (10·(N + 1)), acotado a {piso}. Se aplica *encima* de la simultaneidad de los artefactos de cada vivienda, no en su lugar. Las viviendas tienen que ser del mismo tipo: ocho cabañas más la casa principal son dos conjuntos y no uno de nueve. Fuente: {fuente}.', {
          piso: KV_MINIMO, fuente: t(kv.fuente),
        })}
      </p>
    </div>
  );
}

function ResumenDemanda({ demanda, riegoLs, disenoLs, conjunto = null }: {
  demanda: ReturnType<typeof demandaRed>;
  riegoLs: number;
  disenoLs: number;
  conjunto?: DemandaConjunto | null;
}) {
  const t  = useTextos();
  const tr = useTextosRicos();
  const oracion = useOracion();
  const [porQue, setPorQue] = useState(false);
  if (demanda.n_total === 0 && riegoLs === 0) return null;
  // Con los mismos decimales que el de diseño: van uno al lado del otro.
  const maximo = Math.round(((conjunto
    ? demanda.maximo_ls * conjunto.viviendas_total
    : demanda.maximo_ls) + riegoLs) * 1000) / 1000;

  return (
    <div className="bg-moss-50 border border-moss-200 rounded-lg p-2.5 space-y-1.5">
      <div className="grid grid-cols-2 gap-2">
        <div>
          <p className="text-[9px] text-moss-700/70">{t('Todas las llaves abiertas')}</p>
          <p className="font-mono text-sm font-bold text-ink-900">
            {t('{ls} L/s', { ls: maximo })}
          </p>
          <p className="text-[9px] text-ink-700/75">
            {t('{lmin} L/min', { lmin: Math.round(maximo * 60 * 10) / 10 })}
          </p>
        </div>
        <div>
          <p className="text-[9px] text-moss-700/70">{t('Caudal de diseño del caño')}</p>
          <p className="font-mono text-sm font-bold text-moss-800">
            {t('{ls} L/s', { ls: disenoLs })}
          </p>
          <p className="text-[9px] text-ink-700/75">
            {t('{lmin} L/min', { lmin: Math.round(disenoLs * 60 * 10) / 10 })}
          </p>
        </div>
      </div>
      <p className="text-[10px] text-ink-700/75 leading-relaxed">
        {oracion(conjunto ? conjunto.nota : demanda.nota)}
      </p>
      <button onClick={() => setPorQue(v => !v)} className="text-[10px] text-moss-700 underline">
        {porQue ? t('ocultar') : t('por qué no se suma todo')}
      </button>
      {porQue && (
        <div className="text-[10px] text-ink-700/75 leading-relaxed space-y-1 pt-1 border-t border-moss-200">
          <p>
            {t('El caño no se dimensiona por la suma de todas las canillas: la probabilidad de que se abran todas en el mismo segundo es ínfima, y ese caño sería caro, pesado y tan lento por dentro que sedimenta. Se dimensiona por el caudal que sí tiene chance de darse.')}
          </p>
          <p>
            {tr('*Hunter* (unidades de gasto): {ug} UG de {cuantos} artefactos intermitentes → {ls} L/s.', {
              ug: demanda.ug_total, cuantos: demanda.n_intermitentes,
              ls: demanda.hunter_ls,
            })}
          </p>
          <p>
            {tr('*K = 1/√(n−1)* sobre los caudales instantáneos → {raiz} L/s, y {mayorada} L/s con la mayoración de hora punta. Se muestran para contrastar; el diseño toma el de Hunter. Los dos números están porque las dos fuentes que publican esta fórmula no coinciden: una pide aumentar el resultado un {pct} % como factor de seguridad para las horas punta y la otra publica la misma expresión sin mayoración ninguna.', {
              raiz: demanda.raiz_ls, mayorada: demanda.raizMayorada_ls,
              pct: Math.round((MAYORACION_HORA_PUNTA - 1) * 100),
            })}
          </p>
          {conjunto && conjunto.grupos[0] && (
            <p>
              {tr('*Kv entre viviendas*: {cuantas} viviendas iguales valen {equivalentes} a la hora de dimensionar. Es una segunda simultaneidad, arriba de la de los artefactos: la de abajo dice que no se abren todas las canillas de una casa, ésta dice que no todas las casas tienen el pico a la misma hora.', {
                cuantas: conjunto.viviendas_total,
                equivalentes: conjunto.grupos[0].kv.equivalentes,
              })}
            </p>
          )}
          {demanda.continuo_ls > 0 && (
            <p>
              {tr('*Consumo continuo* (riego, llenado de tanque): {ls} L/s, se suma entero — mientras corre, corre.', {
                ls: Math.round((demanda.continuo_ls + riegoLs) * 1000) / 1000,
              })}{' '}
              {t('Si el riego va por turnos, cargá sólo los emisores del turno que corre y no los de todos los sectores: el caudal de un sistema sale de regar toda la superficie adentro del intervalo, con los sectores turnándose (FAO, «Handbook on Pressurized Irrigation Techniques», 2007, capítulo 6).')}
            </p>
          )}
          {demanda.advertencias.map((a, i) => (
            <p key={i} className="text-clay-700/90">{oracion(a)}</p>
          ))}
          <p className="text-ink-700/50">
            {t('Fuente: Hunter, «Methods for Estimating Loads in Plumbing Systems», NBS BMS65 (1940), base de los códigos de instalaciones sanitarias. El coeficiente de simultaneidad de artefactos es NF P 41-201; el de entre viviendas, {fuente}.', {
              fuente: t(simultaneidadConjunto(2).fuente),
            })}
          </p>
        </div>
      )}
    </div>
  );
}

function Campo({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <label className="text-[10px] text-ink-700/75 block">{label}</label>
      {children}
    </div>
  );
}

function Stat({ label, value, sub, color }: {
  label: string; value: string; sub?: string;
  color?: 'verde' | 'amarillo' | 'rojo' | 'moss';
}) {
  const cls =
    color === 'verde' ? 'bg-moss-50 border-moss-200 text-moss-700' :
    color === 'amarillo' ? 'bg-sun-300/20 border-sun-300 text-clay-700' :
    color === 'rojo' ? 'bg-clay-100 border-clay-200 text-clay-700' :
    color === 'moss' ? 'bg-moss-700 border-moss-700 text-bone-50' :
    'bg-white border-bone-200 text-ink-900';
  return (
    <div className={`rounded-xl border p-2.5 ${cls}`}>
      <p className="text-[10px] opacity-70 mb-0.5 flex items-center gap-1"><Gauge className="w-2.5 h-2.5" />{label}</p>
      <p className="font-mono text-sm font-bold leading-tight">{value}</p>
      {sub && <p className="text-[9px] opacity-70 mt-0.5">{sub}</p>}
    </div>
  );
}

function PiezometricaChart({ resultado }: { resultado: ResultadoLinea }) {
  const locale = useLocale();
  const t = useTextos();
  const W = 320, H = 150, PAD_L = 30, PAD_R = 8, PAD_T = 10, PAD_B = 20;
  const plotW = W - PAD_L - PAD_R, plotH = H - PAD_T - PAD_B;
  const est = resultado.estaciones;
  const distMax = est[est.length - 1]!.distancia_m || 1;

  const elevs = est.map(e => e.elevacion_m);
  const piezos = est.map(e => e.piezo_m);
  const yMin = Math.min(...elevs);
  const yMax = Math.max(...piezos, ...elevs);
  const rango = Math.max(1, yMax - yMin);

  const xAt = (d: number) => PAD_L + (d / distMax) * plotW;
  const yAt = (v: number) => PAD_T + (1 - (v - yMin) / rango) * plotH;

  const terreno = est.map(e => `${xAt(e.distancia_m).toFixed(1)},${yAt(e.elevacion_m).toFixed(1)}`).join(' ');
  const terrenoArea = `${PAD_L},${H - PAD_B} ${terreno} ${(PAD_L + plotW)},${H - PAD_B}`;
  const piezo = est.map(e => `${xAt(e.distancia_m).toFixed(1)},${yAt(e.piezo_m).toFixed(1)}`).join(' ');

  return (
    <div className="bg-white rounded-xl border border-bone-200 p-2">
      <p className="text-[10px] text-ink-700/75 px-1 pb-1">
        {t('Línea piezométrica (azul) sobre el terreno (marrón)')}
      </p>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full block" style={{ height: 150 }}>
        {[yMin, (yMin + yMax) / 2, yMax].map((v, i) => (
          <g key={i}>
            <line x1={PAD_L} y1={yAt(v)} x2={W - PAD_R} y2={yAt(v)} stroke="#eee7dc" strokeWidth={1} />
            <text x={PAD_L - 3} y={yAt(v) + 3} textAnchor="end" fontSize={7} fill="#9a958c" fontFamily="monospace">{formatearNumero(Math.round(v), locale)}</text>
          </g>
        ))}
        <polygon points={terrenoArea} fill="#8B4513" fillOpacity={0.12} />
        <polyline points={terreno} fill="none" stroke="#8B4513" strokeWidth={1.5} />
        <polyline points={piezo} fill="none" stroke="#1565C0" strokeWidth={1.5} strokeDasharray="none" />
        {/* Punto de presión mínima */}
        {(() => {
          const m = est.reduce((a, b) => b.presion_mca < a.presion_mca ? b : a, est[0]!);
          return <circle cx={xAt(m.distancia_m)} cy={yAt(m.elevacion_m)} r={2.5} fill="#C62828" />;
        })()}
        <text x={PAD_L} y={H - 6} fontSize={7} fill="#9a958c" fontFamily="monospace">0</text>
        <text x={W - PAD_R} y={H - 6} textAnchor="end" fontSize={7} fill="#9a958c" fontFamily="monospace">
          {distMax >= 1000 ? `${formatearDecimales(distMax / 1000, 1, locale)} km` : `${Math.round(distMax)} m`}
        </text>
      </svg>
    </div>
  );
}

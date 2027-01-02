'use client';

/**
 * Cuenca de aporte (B2). El usuario marca un punto de salida en el mapa; la
 * cuenca aguas-arriba se delinea sobre la grilla densa (D8). Con el grupo
 * hidrológico (A4) y la cobertura se calcula la curva número, el escurrimiento
 * por el método SCS para una tormenta de diseño, el caudal pico y el ancho de
 * vertedero.
 */
import { formatearDecimales, formatearNumero } from '@arteytierra/i18n/numeros';
import { useMemo, useState, useEffect, useRef } from 'react';
import { Waves, MousePointerClick, Trash2, TriangleAlert, PenLine, Pencil, Maximize2, Archive, Check, Sparkles, SlidersHorizontal } from 'lucide-react';
import {
  analizarCuenca, COBERTURAS, type Cuenca, type GrupoHidro, type ResultadoCuenca,
} from '@/lib/cuenca';
import {
  yaArchivada, resumenCuenca, type CuencaGuardada, type ParamsCuenca,
} from '@/lib/cuencasGuardadas';
import { confianzaCuenca } from '@/lib/saludCalculo';
import { PERIODOS_RETORNO, type HidrologiaPredio, type RelieveMedido } from '@/lib/hidrologiaPredio';
import { volumenM3, volumenEnLitros, caudalM3s, duracionMin } from '@/lib/unidades';
import type { FuenteRelieve } from '@/lib/grillaElevacion';
import type { SueloExpansivo } from '@/lib/sueloExpansivo';
import { useLocale, useTextos, useTextosRicos } from '@/lib/contextoIdioma';
import { SaludCalculo } from './SaludCalculo';
import { EntradaNumero } from './EntradaNumero';
import { numeroParaGuardar } from '@arteytierra/i18n/numeroEscrito';
import { AlcantarillaBloque } from './AlcantarillaBloque';

interface PoligonoOpcion { id: string; nombre: string; vertices: Array<{ lat: number; lng: number }> }

interface PropsArchivo {
  /** cuencas ya archivadas, para listarlas y no duplicar */
  guardadas?:  CuencaGuardada[];
  onGuardar?:  (params: ParamsCuenca, resultado: ResultadoCuenca) => void;
  onAbrir?:    (g: CuencaGuardada) => void;
  onEliminar?: (id: string) => void;
}

interface Props {
  tieneShader: boolean;
  cuenca:      Cuenca | null;
  grupoHidro:  GrupoHidro | null;   // de A4 (SuelosPanel), si está
  /** Suelo expansivo del punto (A4), para la salud del cálculo. */
  expansivo?:  SueloExpansivo | null;
  precipT10:   number | null;       // tormenta de diseño T10 de A3 (extremos), si está
  modoActivo:  boolean;
  cargando?:   boolean;             // delineación adaptativa en curso
  aviso?:      string | null;       // cuenca incompleta / sin resultado
  poligonos?:  PoligonoOpcion[];    // polígonos dibujados, para usar como cuenca manual
  expandida?:  boolean;             // la cuenca actual ya está extendida a la divisoria real
  fuenteDem?:  FuenteRelieve | null;// de qué DEM salió el relieve, para la salud del cálculo
  /** cómo llegó muestreado ese relieve: una grilla escalonada vacía el D8 */
  relieve?:    RelieveMedido | null;
  /**
   * Motor hidrológico compartido (H0): el mismo CN compuesto, la misma tormenta
   * y el mismo grupo de suelo que usan Swales, Represa y Erosión.
   *
   * Antes esta pestaña armaba su propia hidrología con dos desplegables —una
   * cobertura única para todo el predio y un grupo elegido a mano— así que el
   * mismo terreno podía dar un CN acá y otro en Swales, sin que nada avisara.
   * Ahora el número compartido es el default y los desplegables son el override.
   */
  hidro:       HidrologiaPredio;
  /** Cambiar la recurrencia es global: la misma tormenta dimensiona todo el predio. */
  onPeriodoRetorno: (T: number) => void;
  onMarcar:    () => void;
  onLimpiar:   () => void;
  onIrATopo:   () => void;
  onUsarPoligono?: (vertices: Array<{ lat: number; lng: number }>) => void;
  onEditarCuenca?: () => void;      // materializa la cuenca calculada en un polígono editable
  onExtender?: () => void;          // recalcula hasta la divisoria real
  inicial?:    CuencaInputs | null;
  onInputs?:   (i: CuencaInputs) => void;
}

/** Lo que el usuario elige acá; se guarda para no perderlo al cambiar de pestaña. */
export interface CuencaInputs {
  coberturaId: string;
  grupo:       GrupoHidro;
  precip:      string;
  head:        string;
  /** `undefined` en proyectos viejos: se toma como automático. */
  auto?:       boolean;
}

export function CuencaPanel({ tieneShader, cuenca, grupoHidro, expansivo = null, precipT10, modoActivo, cargando, aviso, poligonos = [], expandida, fuenteDem = null, relieve = null, hidro, onPeriodoRetorno, onMarcar, onLimpiar, onIrATopo, onUsarPoligono, onEditarCuenca, onExtender, inicial, onInputs, guardadas = [], onGuardar, onAbrir, onEliminar }: Props & PropsArchivo) {
  const locale = useLocale();
  const t  = useTextos();
  const tr = useTextosRicos();
  const [coberturaId, setCoberturaId] = useState(inicial?.coberturaId ?? 'pastura_regular');
  const [selManual, setSelManual] = useState('');
  const [grupo, setGrupo]     = useState<GrupoHidro>(inicial?.grupo ?? grupoHidro ?? 'B');
  const [precip, setPrecip]   = useState(inicial?.precip ?? (precipT10 ? String(precipT10) : '75'));
  const [head, setHead]       = useState(inicial?.head ?? '0.3');
  /** `true` = CN y tormenta salen del motor compartido; `false` = los ponés vos. */
  const [auto, setAuto]       = useState(inicial?.auto ?? true);

  useEffect(() => { onInputs?.({ coberturaId, grupo, precip, head, auto }); }, [coberturaId, grupo, precip, head, auto, onInputs]);

  // Autocompleta la tormenta de diseño con el T10 de A3 cuando llega — salvo que
  // la persona ya haya elegido un valor, que no queremos pisarle al volver.
  const tocoPrecip = useRef(!!inicial?.precip);
  const tocoGrupo  = useRef(!!inicial?.grupo);
  useEffect(() => { if (precipT10 && !tocoPrecip.current) setPrecip(String(precipT10)); }, [precipT10]);
  // Ídem el grupo hidrológico cuando termina el análisis de suelo: sin esto el
  // CN seguía saliendo del grupo B por defecto aunque el perfil dijera otra cosa.
  useEffect(() => { if (grupoHidro && !tocoGrupo.current) setGrupo(grupoHidro); }, [grupoHidro]);

  const cobertura = COBERTURAS.find(c => c.id === coberturaId)!;
  // En automático manda el motor compartido; a mano, los dos desplegables.
  const cn         = auto ? hidro.cn : cobertura.cn[grupo];
  const precip_mm  = auto ? hidro.precip_mm : (parseFloat(precip) || 0);

  // La cobertura manda dos veces: el CN (cuánto escurre) y el ajuste de Kirpich
  // (cuánto tarda en llegar). En automático sale de la cobertura satelital; a
  // mano, del desplegable.
  const coberturaTc = auto ? hidro.coberturaId : coberturaId;

  const resultado = useMemo(() =>
    cuenca ? analizarCuenca(cuenca, cn, precip_mm, parseFloat(head) || 0.3, { coberturaId: coberturaTc }) : null,
    [cuenca, cn, precip_mm, head, coberturaTc],
  );

  // La tormenta cuenta como dato del lugar sólo mientras no la hayas tocado.
  const precipDeClima = auto
    ? !hidro.precipAsumida
    : (precipT10 != null && Math.abs((parseFloat(precip) || 0) - precipT10) < 0.5);
  const grupoDeSuelo  = auto
    ? !hidro.grupoAsumido
    : (grupoHidro != null && grupo === grupoHidro);

  /** Pasar a mano arranca de los valores calculados, no de los de fábrica. */
  function activarManual() {
    setCoberturaId(coberturaId);
    setGrupo(hidro.grupo);
    setPrecip(String(Math.round(hidro.precip_mm)));
    setAuto(false);
  }

  const salud = useMemo(() =>
    cuenca && resultado
      ? confianzaCuenca({
          area_ha: cuenca.area_ha, long_flujo_m: cuenca.long_flujo_m,
          cn: resultado.cn, precip_mm: resultado.precip_mm,
          escurrimiento_mm: resultado.escurrimiento_mm,
          precipDeClima, grupoDeSuelo,
          expandida: !!expandida, fuenteDem, relieve, cnPredio: hidro.cn,
          duracion_min: resultado.duracion_min, intensidad_mm_h: resultado.intensidad_mm_h,
          pendiente_m_m: cuenca.pendiente_m_m,
          tc_factor: resultado.tc_factor, tc_kirpich_min: resultado.tc_kirpich_min,
          tc_min: resultado.tc_min,
          expansivo,
        })
      : null,
    [cuenca, resultado, precipDeClima, grupoDeSuelo, expandida, fuenteDem, relieve, hidro.cn, expansivo],
  );

  // ── Archivo de cuencas ──
  const params: ParamsCuenca = useMemo(() => ({
    coberturaId, grupo, precip_mm, head_m: parseFloat(head) || 0.3,
  }), [coberturaId, grupo, precip_mm, head]);

  const yaEsta = cuenca ? yaArchivada(cuenca, params, guardadas) : null;

  /**
   * Abrir una archivada restaura TAMBIÉN los parámetros con los que se calculó.
   * Sin eso volvería la geometría pero con la cobertura y la tormenta de la
   * cuenca anterior, y los números de la ficha no coincidirían con lo guardado.
   */
  const abrirGuardada = (g: CuencaGuardada) => {
    setCoberturaId(g.params.coberturaId);
    setGrupo(g.params.grupo);
    setPrecip(String(g.params.precip_mm));
    // Lo archivado son valores fijos: restaurarlos y dejar el automático prendido
    // los pisaría con los del predio de hoy y la ficha dejaría de coincidir.
    setAuto(false);
    tocoPrecip.current = true;
    tocoGrupo.current  = true;
    setHead(String(g.params.head_m));
    onAbrir?.(g);
  };

  return (
    <div className="space-y-4">
      <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide">
        {t('Cuenca de aporte')}
      </p>

      {!tieneShader ? (
        <div className="text-center py-8 px-4 space-y-2">
          <Waves className="w-8 h-8 text-moss-700/40 mx-auto" />
          <p className="text-xs text-ink-700/60">
            {t('Necesitás el relieve cargado. Andá a Topografía y generá la grilla de elevación.')}
          </p>
          <button onClick={onIrATopo} className="text-xs text-moss-700 hover:text-moss-900 underline">
            {t('Ir a Topografía')}
          </button>
        </div>
      ) : (
        <>
          {/* Marcar salida */}
          <div className="bg-white rounded-xl border border-bone-200 p-3 space-y-2">
            <button
              onClick={onMarcar}
              disabled={cargando}
              className={`w-full flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium transition-colors disabled:opacity-60 ${
                modoActivo ? 'bg-clay-600 text-bone-50' : 'bg-moss-700 hover:bg-moss-900 text-bone-50'
              }`}
            >
              {cargando
                ? <><span className="w-3.5 h-3.5 border-2 border-bone-50 border-t-transparent rounded-full animate-spin" />{t('Calculando cuenca…')}</>
                : <><MousePointerClick className="w-3.5 h-3.5" />{modoActivo ? t('Hacé clic en el punto de salida…') : cuenca ? t('Marcar otra salida') : t('Marcar punto de salida')}</>}
            </button>
            <p className="text-[10px] text-ink-700/75 leading-relaxed">
              {t('Marcá dónde cierra la cuenca (donde iría la represa o el cruce de camino). El clic se ajusta al cauce más cercano y sube hasta la divisoria, aunque pase los límites del terreno.')}
            </p>
            {aviso && (
              <p className="text-[10px] text-clay-800 bg-clay-600/10 border border-clay-600/25 rounded-lg px-2.5 py-1.5 flex gap-1.5 leading-relaxed">
                <TriangleAlert className="w-3.5 h-3.5 shrink-0 text-clay-700 mt-px" />
                {t(aviso)}
              </p>
            )}
            {cuenca && (
              <button onClick={onLimpiar} className="text-[10px] text-clay-700 hover:text-clay-900 flex items-center gap-1">
                <Trash2 className="w-3 h-3" /> {t('Borrar cuenca')}
              </button>
            )}
          </div>

          {/* Cuenca a mano / editar la calculada (A2) */}
          {(onUsarPoligono || onEditarCuenca) && (
            <div className="bg-white rounded-xl border border-bone-200 p-3 space-y-2">
              <p className="text-[10px] font-semibold text-ink-700 uppercase tracking-wide flex items-center gap-1">
                <PenLine className="w-3 h-3" /> {t('A mano')}
              </p>
              {onUsarPoligono && (
                poligonos.length === 0 ? (
                  <p className="text-[10px] text-ink-700/75 leading-relaxed">
                    {t('Dibujá un polígono con la herramienta de dibujo (o editá la calculada) y elegilo acá para usarlo como cuenca.')}
                  </p>
                ) : (
                  <>
                    <select
                      value={selManual}
                      onChange={e => setSelManual(e.target.value)}
                      className="w-full text-xs bg-white border border-bone-200 rounded-lg px-2 py-1.5 text-ink-900 focus:outline-none focus:border-moss-500"
                    >
                      <option value="">{t('Elegí un polígono dibujado…')}</option>
                      {poligonos.map(p => <option key={p.id} value={p.id}>{p.nombre}</option>)}
                    </select>
                    <button
                      onClick={() => { const p = poligonos.find(x => x.id === selManual); if (p) onUsarPoligono(p.vertices); }}
                      disabled={!selManual || cargando}
                      className="w-full flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium bg-moss-700 hover:bg-moss-900 disabled:opacity-40 text-bone-50 transition-colors"
                    >
                      <Waves className="w-3.5 h-3.5" /> {t('Usar como cuenca de aporte')}
                    </button>
                  </>
                )
              )}
              {cuenca && onEditarCuenca && (
                <button
                  onClick={onEditarCuenca}
                  className="w-full flex items-center justify-center gap-1.5 text-[10px] text-moss-700 hover:text-moss-900 py-1"
                >
                  <Pencil className="w-3 h-3" /> {t('Editar la cuenca calculada (pasa a polígono editable)')}
                </button>
              )}
            </div>
          )}

          {/* Archivo. Va arriba de los resultados a propósito: se puede volver
              a una cuenca guardada sin tener ninguna activa. */}
          {guardadas.length > 0 && (
            <div className="bg-white rounded-xl border border-bone-200 p-3 space-y-2">
              <p className="text-[10px] font-semibold text-ink-700 uppercase tracking-wide flex items-center gap-1">
                <Archive className="w-3 h-3" /> {t('Cuencas archivadas ({n})', { n: guardadas.length })}
              </p>
              {guardadas.map(g => (
                <div key={g.id} className="flex items-start gap-2 border-t border-bone-100 pt-2 first:border-0 first:pt-0">
                  <span className="w-2.5 h-2.5 rounded-sm shrink-0 mt-1 border" style={{ background: `${g.color}44`, borderColor: g.color }} />
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-semibold text-ink-900 truncate leading-tight">{g.nombre}</p>
                    <p className="text-[9px] text-ink-700/75 leading-tight">{resumenCuenca(g, t)}</p>
                    <p className="text-[9px] text-ink-700/75 leading-tight">
                      {t('{mm} mm · CN según {cobertura} (grupo {grupo})', {
                        mm: g.params.precip_mm,
                        cobertura: t(COBERTURAS.find(c => c.id === g.params.coberturaId)?.nombre ?? g.params.coberturaId),
                        grupo: g.params.grupo,
                      })}
                      {!g.expandida && t(' · acotada al terreno')}
                    </p>
                  </div>
                  <div className="flex flex-col gap-0.5 shrink-0">
                    <button onClick={() => abrirGuardada(g)} className="text-[9px] text-moss-700 hover:text-moss-900 font-medium">{t('Abrir')}</button>
                    {onEliminar && (
                      <button onClick={() => onEliminar(g.id)} className="text-[9px] text-clay-700/70 hover:text-clay-900">{t('Borrar')}</button>
                    )}
                  </div>
                </div>
              ))}
              <p className="text-[9px] text-ink-700/75 leading-relaxed">
                {tr('Se dibujan todas juntas en el mapa. El ojo, el nombre y la carpeta se manejan desde *Capas*.')}
              </p>
            </div>
          )}

          {cuenca && (
            <>
              {/* Geometría */}
              <div className="grid grid-cols-2 gap-2">
                <Stat label={t('Área de cuenca')} value={`${formatearNumero(cuenca.area_ha, locale)} ha`} />
                <Stat label={t('Recorrido de flujo')} value={`${formatearNumero(cuenca.long_flujo_m, locale)} m`} />
                <Stat label={t('Desnivel')} value={`${formatearNumero(cuenca.elev_max - cuenca.elev_salida, locale)} m`} sub={`${formatearNumero(cuenca.elev_salida, locale)}–${formatearNumero(cuenca.elev_max, locale)} m`} />
                <Stat label={t('Pendiente media')} value={`${formatearDecimales(cuenca.pendiente_m_m * 100, 1, locale)} %`} />
              </div>

              {/* Acotada al terreno / extender a la divisoria real */}
              {onExtender && !expandida && (
                <button
                  onClick={onExtender}
                  disabled={cargando}
                  className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-[10px] font-medium bg-[#1565C0]/10 hover:bg-[#1565C0]/20 text-[#1565C0] border border-[#1565C0]/30 disabled:opacity-50 transition-colors"
                >
                  <Maximize2 className="w-3 h-3" /> {t('Extender hasta la divisoria real')}
                </button>
              )}
              {expandida && (
                <p className="text-[9px] text-ink-700/75 text-center">{t('Cuenca completa hasta la divisoria. Puede exceder el terreno.')}</p>
              )}
              {onExtender && !expandida && (
                <p className="text-[9px] text-ink-700/75 leading-relaxed text-center">{t('Acotada al terreno. Extendé si querés el aporte de toda la cuenca aguas-arriba.')}</p>
              )}

              {/* Parámetros hidrológicos.
                  El CN y la tormenta salen del motor compartido (H0), el mismo
                  que dimensiona swales y represas. Los desplegables siguen ahí
                  para pisarlos, pero dejaron de ser el punto de partida. */}
              <label className={auto ? 'block' : 'hidden'}>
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
                  {t('El vertedero se dimensiona con el evento raro: T50 o T100 si abajo hay gente o camino.')}
                </span>
              </label>

              <div className="rounded-xl border border-bone-200 bg-bone-50/70 p-2.5 space-y-2">
                <p className="text-[10px] font-semibold text-ink-900 flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-moss-700" />
                  {auto ? t('Calculado de tu predio') : t('Calculado del predio (referencia)')}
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
                      lista: hidro.composicion.slice(0, 3).map(c => `${t(c.nombre)} ${formatearNumero(c.pct, locale)}% (CN ${formatearNumero(c.cn, locale)})`).join(' · '),
                    })}
                    {hidro.composicion.length > 3 && ' …'}
                  </p>
                )}
                {auto ? (
                  <button onClick={activarManual} className="flex items-center gap-1 text-[10px] text-moss-700 font-semibold hover:underline">
                    <SlidersHorizontal className="w-3 h-3" /> {t('Ajustar a mano')}
                  </button>
                ) : (
                  <button onClick={() => setAuto(true)} className="flex items-center gap-1 text-[10px] text-moss-700 font-semibold hover:underline">
                    <Sparkles className="w-3 h-3" /> {t('Volver a los valores calculados')}
                  </button>
                )}
              </div>

              <div className={`bg-white rounded-xl border border-bone-200 p-3 grid gap-2.5 ${auto ? 'grid-cols-1' : 'grid-cols-2'}`}>
                <div className={auto ? 'hidden' : 'contents'}>
                <Campo label={t('Cobertura del suelo')}>
                  <select value={coberturaId} onChange={e => setCoberturaId(e.target.value)}
                    className="w-full text-xs rounded-lg border border-bone-200 px-2 py-1.5 bg-white">
                    {COBERTURAS.map(c => <option key={c.id} value={c.id}>{t(c.nombre)}</option>)}
                  </select>
                </Campo>
                <Campo label={t('Grupo hidrológico')}>
                  <select value={grupo} onChange={e => setGrupo(e.target.value as GrupoHidro)}
                    className="w-full text-xs rounded-lg border border-bone-200 px-2 py-1.5 bg-white">
                    {(['A', 'B', 'C', 'D'] as GrupoHidro[]).map(g => (
                      <option key={g} value={g}>{g}{grupoHidro === g ? t(' (suelo)') : ''}</option>
                    ))}
                  </select>
                </Campo>
                <Campo label={t('Tormenta diseño (mm)')}>
                  <EntradaNumero valor={precip} alCambiar={n => setPrecip(numeroParaGuardar(n))} min={0} paso={5}
                    className="w-full text-xs rounded-lg border border-bone-200 px-2 py-1.5" />
                </Campo>
                </div>
                {/* El vertedero es geometría de la obra, no hidrología del predio:
                    no lo decide el motor compartido y se edita siempre. */}
                <Campo label={t('Carga s/ vertedero (m)')}>
                  <EntradaNumero valor={head} alCambiar={n => setHead(numeroParaGuardar(n))} min={0.05} max={50} paso={0.05}
                    className="w-full text-xs rounded-lg border border-bone-200 px-2 py-1.5" />
                </Campo>
              </div>

              {/* Lo que falta o se asumió sale por la salud del cálculo, más abajo. */}
              {!auto && precipT10 != null && (
                <p className="text-[10px] text-moss-700/80">
                  {t('Tormenta autocompletada con el T10 de Clima → Extremos ({mm} mm). Podés poner el T100 para el evento extremo.', { mm: precipT10 })}
                </p>
              )}

              {/* Resultados.
                  Cada número dice en qué intervalo de tiempo vive: el volumen
                  es de todo el evento de 24 h, el caudal pico es un instante
                  dentro de una ráfaga de minutos. Mezclarlos es el error de
                  lectura más fácil de cometer, así que va escrito. */}
              {resultado && (
                <>
                  <p className="text-[9px] text-ink-700/75 leading-relaxed">
                    {tr('Dos escalas de tiempo distintas: el *volumen* es todo lo que escurre en el evento de 24 h; el *caudal pico* es el instante de máximo, dentro de la ráfaga corta.')}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <Stat label={t('Curva número (CN)')} value={formatearNumero(resultado.cn, locale)} color="moss" />
                    <Stat label={t('Escurre')} value={`${formatearNumero(resultado.escurrimiento_mm, locale)} mm`}
                      sub={t('de {mm} mm de lluvia · {pct} %', {
                        mm: resultado.precip_mm, pct: Math.round(resultado.coef_evento * 100),
                      })} />
                    <Stat label={t('Volumen que escurre')} value={volumenM3(resultado.volumen_m3, locale)}
                      sub={t('{litros} · todo el evento de 24 h', { litros: volumenEnLitros(resultado.volumen_m3, t) })} />
                    <Stat label={t('Tiempo de concentración')} value={duracionMin(resultado.tc_min, locale)}
                      sub={resultado.tc_factor === 1
                        ? t('del punto más lejano hasta la salida')
                        : t('Kirpich {min} min ×{factor}: {razon}', {
                            min: resultado.tc_kirpich_min, factor: resultado.tc_factor,
                            razon: t(resultado.tc_razon),
                          })} />
                    <Stat label={t('Ráfaga de diseño')} value={duracionMin(resultado.duracion_min, locale)}
                      sub={t('{int} mm/h · {lamina} mm — es la que hace el pico', {
                        int: resultado.intensidad_mm_h, lamina: resultado.lamina_rafaga_mm,
                      })} />
                    <Stat label={t('Caudal pico')} value={caudalM3s(resultado.caudal_pico_m3s, locale)}
                      sub={t('{ls} L/s por hectárea', {
                        ls: Math.round(resultado.caudal_pico_m3s * 1000 / Math.max(0.01, cuenca.area_ha)),
                      })} color="agua" />
                    <Stat label={t('Ancho de vertedero')} value={`${formatearNumero(resultado.vertedero_m, locale)} m`}
                      sub={t('para pasar el pico con {m} m de carga', { m: resultado.head_vertedero_m })} color="agua" />
                  </div>

                  {/* La alcantarilla cuelga del pico y no de la hidrología:
                      ver `components/AlcantarillaBloque.tsx`. */}
                  <AlcantarillaBloque caudal_pico_m3s={resultado.caudal_pico_m3s} />

                  {/* ── Qué es el CN ─────────────────────────────────────────
                      "Curva número 69" no le dice nada a nadie que no venga de
                      la hidrología, y es EL número del que cuelgan los otros
                      cinco. Se explica acá, con los valores de esta cuenca
                      calculados en vivo: la retención S y la abstracción
                      inicial son las dos cantidades en milímetros que hacen
                      entender por qué una lluvia chica no escurre nada. */}
                  <details className="bg-white rounded-xl border border-bone-200 overflow-hidden group">
                    <summary className="px-3 py-2 text-[11px] font-medium text-ink-700 cursor-pointer select-none flex items-center gap-1.5 hover:bg-bone-50">
                      <Waves className="w-3 h-3 text-moss-700" />
                      {t('¿Qué significa CN {cn}?', { cn: resultado.cn })}
                    </summary>
                    <div className="px-3 pb-3 space-y-2 text-[10px] text-ink-700/75 leading-relaxed">
                      <p>
                        {tr('La *curva número* es un índice de 30 a 98 que resume, en un solo valor, cuánta lluvia se va por arriba y cuánta entra en el suelo. Lo armó el Servicio de Conservación de Suelos de Estados Unidos cruzando el tipo de suelo con lo que hay plantado encima. *30* es monte sobre arena: se chupa casi todo. *98* es hormigón: no entra nada. No es un porcentaje y no se lee como tal.')}
                      </p>
                      <p>
                        {tr('Del CN sale *S*, que sí está en milímetros y es la parte que se entiende: cuánta agua puede guardar este suelo antes de que empiece a correr. S = 25.400 / {cn} − 254 = *{s} mm*.', {
                          cn: resultado.cn, s: Math.round(25400 / resultado.cn - 254),
                        })}
                      </p>
                      <p>
                        {tr('De esos, los primeros *{ia} mm* —el 20 % de S— se van en mojar el pasto, llenar los charcos y humedecer la superficie *antes* de que escurra una gota. Por eso una llovizna no hace nada y esta tormenta de {precip} mm escurre {escurre} mm: no es que se pierda el {resto} % en el aire, es que el suelo se lo queda.', {
                          ia: Math.round((25400 / resultado.cn - 254) * 0.2),
                          precip: resultado.precip_mm,
                          escurre: resultado.escurrimiento_mm,
                          resto: 100 - Math.round(resultado.coef_evento * 100),
                        })}
                      </p>
                      <p className="text-ink-700/55">
                        {t('Un CN más alto no es «peor»: es un suelo más duro o una cobertura más rala. La manera de bajarlo es cobertura viva, materia orgánica y menos compactación — y eso baja el pico y el volumen a la vez.')}
                      </p>
                    </div>
                  </details>

                  {/* `key` por nivel: si aparece una alerta nueva —cortaste la
                      cuenca en el límite, o borraste la tormenta— el bloque se
                      remonta abierto en vez de esconderla bajo un plegado. */}
                  {salud && <SaludCalculo key={salud.nivel} confianza={salud} />}

                  {/* Archivar. Marcar otra salida borraba la cuenca anterior con
                      todos sus números; volcarla a polígono guardaba el DIBUJO y
                      perdía el cálculo. Un predio tiene varias cuencas que
                      interesan —la de la represa, la del cruce de camino, la de
                      la vaguada que se lava— y compararlas es el trabajo. */}
                  {onGuardar && (
                    <button
                      onClick={() => onGuardar(params, resultado)}
                      disabled={!!yaEsta}
                      className={`w-full flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-medium border transition-colors ${
                        yaEsta
                          ? 'bg-moss-50 text-moss-700 border-moss-200 cursor-default'
                          : 'bg-moss-700 hover:bg-moss-900 text-bone-50 border-transparent'
                      }`}
                    >
                      {yaEsta
                        ? <><Check className="w-3.5 h-3.5" /> {t('Archivada como «{nombre}»', { nombre: yaEsta.nombre })}</>
                        : <><Archive className="w-3.5 h-3.5" /> {t('Guardar esta cuenca como capa')}</>}
                    </button>
                  )}
                  {onGuardar && !yaEsta && (
                    <p className="text-[9px] text-ink-700/75 leading-relaxed text-center">
                      {tr('Queda en la carpeta *3 · Agua* con el contorno y toda la ficha: cobertura, grupo, tormenta y resultados.')}
                    </p>
                  )}

                  <p className="text-[9px] text-ink-700/75 italic leading-relaxed">
                    {t('Volumen por SCS-CN (AMC II) · tc de Kirpich (1940) con el factor de ajuste por tipo de recorrido de FHWA HEC-22 · caudal pico por método racional sobre la ráfaga de duración tc, desagregada de la lámina de 24 h · vertedero de cresta ancha (C=1,7). Diseño preliminar — verificá con estudio hidrológico local.')}
                  </p>
                </>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}

// ─── Internos ─────────────────────────────────────────────────────────────────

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
  color?: 'moss' | 'agua';
}) {
  const cls =
    color === 'moss' ? 'bg-moss-700 border-moss-700 text-bone-50' :
    color === 'agua' ? 'bg-[#1565C0] border-[#1565C0] text-bone-50' :
    'bg-white border-bone-200 text-ink-900';
  return (
    <div className={`rounded-xl border p-2.5 ${cls}`}>
      <p className="text-[10px] opacity-70 mb-0.5">{label}</p>
      <p className="font-mono text-sm font-bold leading-tight">{value}</p>
      {sub && <p className="text-[9px] opacity-70 mt-0.5">{sub}</p>}
    </div>
  );
}

/** Un número que la app dedujo sola, con su unidad y de dónde salió. */
function Auto({ n, u, nota }: { n: string; u: string; nota: string }) {
  return (
    <div className="rounded bg-white/80 py-1.5 px-1">
      <div className="text-[14px] font-bold text-moss-800 tabular-nums leading-none">{n}</div>
      <div className="text-[9px] text-ink-700/75 mt-0.5 leading-tight">{u}</div>
      <div className="text-[8px] text-ink-700/75 leading-tight">{nota}</div>
    </div>
  );
}

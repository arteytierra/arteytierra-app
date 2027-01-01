'use client';

import { formatearDecimales, formatearNumero } from '@arteytierra/i18n/numeros';
import { useState, useCallback, useEffect, useMemo } from 'react';
import { Waypoints, Loader2, MapPin, Info, Grid3x3, TriangleAlert } from 'lucide-react';
import { obtenerGrillaDensa, grillaDesdeShader, type GrillaElevacion } from '@/lib/grillaElevacion';
import { analizarKeyline, generarPatronCultivo, type ResultadoKeyline, type ResultadoPatron } from '@/lib/keyline';
import type { Mojon } from '@/lib/types';
import type { DatosShader } from '@/lib/shaders';
import type { PoligonoCutFill } from './CutFillPanel';
import type { GrupoHidro } from '@/lib/cuenca';
import type { VeredictoPatron } from '@/lib/keylineGeometria';
import { elevacionEn } from '@/lib/cutfill';
import { planillaDeDirectriz } from '@/lib/planilla';
import { ValidacionPatronBloque } from './ValidacionPatronBloque';
import { PlanillaBloque } from './PlanillaBloque';
import { AvisoSueloObra } from './AvisoSueloObra';
import { avisoRelieveConArboles, type RelieveMedido } from '@/lib/hidrologiaPredio';
import { NivelRelieveBloque } from './NivelRelieveBloque';
import { relieveDeGrilla, type NivelDeclarado, type RelieveUsado } from '@/lib/nivelRelieve';
import { CamellonBloque } from './CamellonBloque';
import { EntradaNumero } from './EntradaNumero';
import { numeroParaEditar } from '@arteytierra/i18n/numeroEscrito';
import { avisoKeylineExpansivo, avisoFlujoLaminar } from '@/lib/saludCalculo';
import type { FlujoLaminar } from '@/lib/biomaTipos';
import type { SueloExpansivo } from '@/lib/sueloExpansivo';
import type { ClaseUSDA } from '@/lib/textura';
import type { CamellonResumen, ResultadoCamellon } from '@/lib/camellon';
import { useLocale, useTextos, useTextosRicos } from '@/lib/contextoIdioma';
import { traducirAviso } from '@/lib/textos';
import { avisoGuardado, avisosGuardados } from '@/lib/aviso';

/**
 * Detectar el keypoint descarga relieve y tarda: se guarda el resultado, no
 * sólo los parámetros del patrón. La grilla de elevación no se guarda —pesa
 * demasiado— y se vuelve a pedir si hace falta.
 */
export interface KeylineInputs {
  res:         ResultadoKeyline | null;
  aplicado:    boolean;
  parcelaId:   string;
  espaciado:   number;
  /**
   * @deprecated El suavizado 0–100. Cortaba la esquina en proporción al tramo,
   * así que sobre una directriz simplificada se comía la forma. Lo reemplaza
   * `radio`, que es un radio de giro en metros. Se conserva en el tipo para no
   * romper la lectura de un proyecto viejo.
   */
  suavizado:   number;
  /**
   * Los cuatro campos que entraron el 04/10/2026 con la corrección de la
   * geometría. Son opcionales porque un proyecto guardado antes no los trae, y
   * ahí valen los defaults: la tolerancia sale del espaciado y el radio del
   * ancho del implemento. Lo que NO se supone es el veredicto del patrón
   * guardado —ver `patronAlDia`—.
   */
  tolerancia?: number;
  implemento?: number;
  radio?:      number;
  lado?:       'arriba' | 'abajo' | 'ambos';
  /**
   * El patrón dibujado, tal como quedó guardado.
   *
   * Un patrón guardado antes del 03/12/2026 trae la nota, la lectura, la nota
   * de la banda y los motivos de aptitud como **oraciones ya terminadas en
   * castellano**, porque ese día el motor las escribía así. Por eso la
   * pantalla las lee con `avisosGuardados`, que imprime tal cual lo que no es
   * una plantilla: traducir un texto que ya se guardó no se puede, y
   * recalcularlo solo tampoco corresponde —las líneas del plano son del
   * usuario—.
   */
  patron:      ResultadoPatron | null;
  patronAplic: boolean;
  /** Con qué relieve se calculó cada uno. Ver `lib/nivelRelieve.ts`. */
  relieveRes?:    RelieveUsado | null;
  relievePatron?: RelieveUsado | null;
}

/**
 * Rótulo y color de cada veredicto del patrón.
 *
 * El rótulo se traduce donde se imprime y no acá: la tabla es un dato del
 * módulo y el traductor es un hook, que sólo existe adentro del componente.
 */
const VEREDICTO: Record<VeredictoPatron, { rotulo: string; clase: string }> = {
  keyline:  { rotulo: 'patrón Keyline',   clase: 'bg-moss-100 text-moss-800' },
  contorno: { rotulo: 'sólo en contorno', clase: 'bg-sun-200 text-clay-800' },
  reversa:  { rotulo: 'deriva invertida', clase: 'bg-clay-100 text-clay-800' },
  excede:   { rotulo: 'deriva excedida',  clase: 'bg-clay-100 text-clay-800' },
};

/**
 * Los seis errores de esta pantalla.
 *
 * Viven en una tabla del módulo porque el estado guarda la **plantilla** y la
 * traducción pasa al imprimir: así un cambio de idioma con el error en
 * pantalla lo cambia también, y el guardia de textos puede exigirlos —una
 * oración escrita adentro de un `useCallback` no se puede leer desde afuera—.
 */
const ERRORES = {
  sinMojones: 'Necesitás al menos 3 mojones.',
  sinElevacion: 'No se pudo obtener la elevación del terreno.',
  sinValle: 'No se detectó un valle claro para trazar keyline (terreno muy plano o uniforme).',
  alAnalizar: 'Error al analizar la topografía.',
  sinParcela: 'Elegí una parcela.',
  sinPatron: 'No se pudo calcular el patrón (parcela muy chica o sin datos de elevación).',
  alCalcular: 'Error al calcular el patrón.',
} as const;

interface Props {
  mojones:      Mojon[];
  datosShader:  DatosShader | null;
  /** La grilla del relieve que cargó el usuario. Si está, se traza con ésa. */
  grillaPropia?: GrillaElevacion | null;
  /** Cómo llegó el relieve: de acá sale si está midiendo copas de árboles. */
  relieve?: RelieveMedido | null;
  /** Para qué alcanza el relieve. Llega hecho: es el mismo que imprime el informe. */
  nivel?: NivelDeclarado | null;
  parcelas:     PoligonoCutFill[];
  /**
   * Grupo hidrológico del suelo. Decide el piso de la banda de deriva: en un
   * suelo de infiltración lenta el surco tiene que correr con al menos 0,2 %
   * para no encharcar. El dato ya estaba en la app, en la pestaña de suelo.
   */
  grupoHidro?:  GrupoHidro | null;
  /**
   * Lámina de la tormenta de 10 años y 24 h (mm). Es un límite de efectividad
   * publicado y acequia ya lo calcula en la pestaña de tormenta.
   */
  lluvia10a24h_mm?: number | null;
  /**
   * Suelo expansivo en el punto (A4), si se pudo reconocer. Acá no invalida
   * la geometría —el patrón mueve el agua con una deriva, que es justamente
   * la idea correcta para este suelo— pero sí el piso de esa deriva: el
   * diseño publicado corre entre el 0,4 y el 0,8 %, no al 0,2 % del
   * estándar. Ver `avisoKeylineExpansivo`.
   */
  expansivo?:   SueloExpansivo | null;
  /**
   * Clase textural del suelo. La usa el camellón y sólo el camellón: de ella
   * sale el esfuerzo que el suelo del cauce de salida aguanta, y sin ella el
   * desagüe y el cauce salen trazados pero sin sección.
   */
  textura?:     ClaseUSDA | null;
  /**
   * El paisaje donde interceptar el escurrimiento laminar es el error, si la
   * ficha de la ecorregión lo declara. Se lee ANTES de dibujar: no cambia
   * ningún número de la obra, cambia si la obra corresponde.
   */
  flujoLaminar?: FlujoLaminar | null;
  onAplicarGuias: (res: ResultadoKeyline) => void;
  /** Salida opcional: colocar también las guías como caminos transitables. */
  onAplicarComoCaminos?: (res: ResultadoKeyline) => void;
  onAplicarPatron: (res: ResultadoPatron) => void;
  /** El resumen del camellón, que viaja al proyecto, al informe y a la lista. */
  onCamellon?: (r: CamellonResumen | null) => void;
  /** Lleva la guía, el desagüe y el cauce al plano. */
  onAplicarCamellon?: (r: ResultadoCamellon) => void;
  inicial?:  KeylineInputs | null;
  onInputs?: (i: KeylineInputs) => void;
}

export function KeylinePanel({ mojones, datosShader, grillaPropia = null, relieve = null, nivel = null, parcelas, grupoHidro = null, lluvia10a24h_mm = null, expansivo = null, textura = null, flujoLaminar = null, onAplicarGuias, onAplicarComoCaminos, onAplicarPatron, onCamellon, onAplicarCamellon, inicial, onInputs }: Props) {
  const locale = useLocale();
  const t  = useTextos();
  const tr = useTextosRicos();
  const [cargando, setCargando] = useState(false);
  const [error,    setError]    = useState<string | null>(null);
  const [res,      setRes]      = useState<ResultadoKeyline | null>(inicial?.res ?? null);
  const [aplicado, setAplicado] = useState(inicial?.aplicado ?? false);
  const [grillaServidor, setGrillaServidor] = useState<GrillaElevacion | null>(null);
  const grilla = grillaPropia ?? grillaServidor;
  // Patrón de cultivo por parcela
  const [parcelaId,   setParcelaId]   = useState(inicial?.parcelaId ?? '');
  const [espaciado,   setEspaciado]   = useState(inicial?.espaciado ?? 12);
  // El suavizado 0–100 ya no se usa: lo reemplazó el radio de redondeo. El valor
  // guardado se arrastra tal cual para no perderlo si el proyecto se abre con una
  // versión anterior de la app.
  const suavizado = inicial?.suavizado ?? 50;
  const [cargandoPat, setCargandoPat] = useState(false);
  const [errorPat,    setErrorPat]    = useState<string | null>(null);
  const [patron,      setPatron]      = useState<ResultadoPatron | null>(inicial?.patron ?? null);
  const [patronAplic, setPatronAplic] = useState(inicial?.patronAplic ?? false);
  const [relieveRes,    setRelieveRes]    = useState(inicial?.relieveRes ?? null);
  const [relievePatron, setRelievePatron] = useState(inicial?.relievePatron ?? null);
  const [tolerancia,  setTolerancia]  = useState<number | null>(inicial?.tolerancia ?? null);
  const [implemento,  setImplemento]  = useState(inicial?.implemento ?? 3);
  const [radio,       setRadio]       = useState<number | null>(inicial?.radio ?? null);
  const [lado,        setLado]        = useState<'arriba' | 'abajo' | 'ambos'>(inicial?.lado ?? 'ambos');

  /**
   * Un patrón guardado antes del 04/10/2026 se dibujó haciendo el offset de la
   * curva de nivel cruda y se puntuó por la pendiente residual, que es el
   * criterio opuesto al del método. No se lo redibuja solo —las líneas que ya
   * están en el plano son del usuario— pero tampoco se le muestra un veredicto
   * que nunca se midió: se avisa y se ofrece recalcular.
   */
  const patronAlDia = patron != null && (patron as Partial<ResultadoPatron>).version === 2;

  /**
   * El aviso de suelo expansivo. La banda de deriva sale del patrón si ya se
   * generó uno, y si no el aviso dice qué pendiente de terreno hace falta
   * para que la banda publicada entre: el techo es la mitad de la pendiente,
   * así que abajo del 1,6 % no hay surco que drene como ese diseño pide.
   */
  const avisoExpansivo = useMemo(
    () => avisoKeylineExpansivo({
      expansivo,
      banda: patron && patronAlDia ? patron.banda : null,
    }),
    [expansivo, patron, patronAlDia],
  );

  const avisoLamina = useMemo(
    () => avisoFlujoLaminar({ flujoLaminar, obra: 'keyline' }),
    [flujoLaminar],
  );

  const avisoArboles = useMemo(() => avisoRelieveConArboles(relieve?.arbolado_pct), [relieve]);

  useEffect(() => {
    onInputs?.({
      res, aplicado, parcelaId, espaciado, suavizado,
      tolerancia: tolerancia ?? undefined, implemento, radio: radio ?? undefined, lado,
      patron, patronAplic, relieveRes, relievePatron,
    });
  }, [res, aplicado, parcelaId, espaciado, suavizado, tolerancia, implemento, radio, lado, patron, patronAplic, relieveRes, relievePatron, onInputs]);

  const obtenerGrilla = useCallback(async (): Promise<GrillaElevacion | null> => {
    if (grilla) return grilla;
    const g = (await obtenerGrillaDensa(mojones)) ?? (datosShader ? grillaDesdeShader(datosShader) : null);
    if (g) setGrillaServidor(g);
    return g;
  }, [grilla, mojones, datosShader]);

  const analizar = useCallback(async () => {
    if (mojones.length < 3) { setError(ERRORES.sinMojones); return; }
    setCargando(true); setError(null); setRes(null); setAplicado(false);
    try {
      const g = await obtenerGrilla();
      if (!g) { setError(ERRORES.sinElevacion); return; }
      const r = analizarKeyline(g);
      if (!r) { setError(ERRORES.sinValle); return; }
      setRes(r); setRelieveRes(relieveDeGrilla(g));
    } catch {
      setError(ERRORES.alAnalizar);
    } finally {
      setCargando(false);
    }
  }, [mojones, obtenerGrilla]);

  const calcularPatron = useCallback(async () => {
    const parcela = parcelas.find(p => p.id === parcelaId);
    if (!parcela) { setErrorPat(ERRORES.sinParcela); return; }
    setCargandoPat(true); setErrorPat(null); setPatron(null); setPatronAplic(false);
    try {
      const g = await obtenerGrilla();
      if (!g) { setErrorPat(ERRORES.sinElevacion); return; }
      const p = generarPatronCultivo(g, parcela.vertices, {
        espaciado_m: espaciado,
        toleranciaDirectriz_m: tolerancia ?? undefined,
        radioRedondeo_m: radio ?? undefined,
        anchoImplemento_m: implemento,
        grupoHidro,
        lluvia10a24h_mm,
        lado,
      });
      if (!p) { setErrorPat(ERRORES.sinPatron); return; }
      setPatron(p); setRelievePatron(relieveDeGrilla(g));
    } catch {
      setErrorPat(ERRORES.alCalcular);
    } finally {
      setCargandoPat(false);
    }
  }, [parcelas, parcelaId, espaciado, tolerancia, radio, implemento, lado, grupoHidro, lluvia10a24h_mm, obtenerGrilla]);

  /**
   * La planilla de replanteo de la directriz.
   *
   * Es la única de las planillas de acequia que NO lleva cota de diseño, y no por
   * falta de dato: un surco del patrón sigue el terreno con la deriva que el
   * método busca, así que no hay rasante que replantear. Lo que se replantea es la
   * traza de la directriz, y con eso alcanza porque todas las demás líneas salen
   * de ella por paralelismo: un error en la directriz se copia en todo el lote.
   *
   * Las cotas se leen de la grilla si está en memoria. Un patrón restaurado de un
   * proyecto guardado no la trae —la grilla no se guarda, pesa demasiado— y ahí
   * la columna de cota sale vacía, que es lo que corresponde: se llena con el
   * nivel igual.
   */
  const planillaDirectriz = useMemo(() => {
    if (!patron || !patronAlDia || patron.master.length < 2) return null;
    const cotas = grilla ? patron.master.map(q => elevacionEn(grilla, q.lat, q.lng)) : null;
    return planillaDeDirectriz({
      master: patron.master,
      cotas_m: cotas,
      espaciado_m: patron.espaciado_m,
      headland_m: patron.headland_m,
      orientacion_deg: patron.orientacion_deg,
      deriva_media_pct: patron.resumen.deriva_media_pct,
      verticesCerrados: patron.verticesCerrados.length,
      pendienteTerreno_pct: patron.pendiente_media_pct,
      fuenteRelieve: grilla?.fuente ?? null,
      pasoFuenteRelieveM: grilla?.paso_fuente_m ?? null,
    });
  }, [patron, patronAlDia, grilla]);

  return (
    <div className="space-y-4">
      {/* El paisaje antes del suelo, y el suelo antes de la geometría: el
          primero decide si la obra corresponde, el segundo si retiene o drena. */}
      {avisoLamina && <AvisoSueloObra aviso={avisoLamina} />}
      {avisoExpansivo && <AvisoSueloObra aviso={avisoExpansivo} />}
      {avisoArboles && <AvisoSueloObra aviso={avisoArboles} />}
      {nivel && <NivelRelieveBloque nivel={nivel} />}

      {/* ── Keyline real desde topografía ── */}
      <div>
        <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide mb-2">{t('Keyline desde topografía')}</p>
        <button
          onClick={analizar}
          disabled={cargando || mojones.length < 3}
          className="w-full flex items-center justify-center gap-1.5 py-2 bg-moss-700 hover:bg-moss-900 disabled:opacity-40 text-bone-50 rounded-xl text-xs font-medium transition-colors"
        >
          {cargando ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Waypoints className="w-3.5 h-3.5" />}
          {cargando ? t('Analizando relieve…') : t('Detectar keypoint y keylines')}
        </button>
        {mojones.length < 3 && <p className="text-[10px] text-ink-700/40 text-center mt-1">{t(ERRORES.sinMojones)}</p>}
        {error && <p className="text-[10px] text-clay-600 mt-2 leading-tight">{t(error)}</p>}

        {res && (
          <div className="mt-3 space-y-2 bg-white rounded-xl border border-bone-200 p-3">
            <p className="text-xs font-semibold text-ink-900 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-moss-700" /> {t('Keypoint ~{cota} m', { cota: formatearDecimales(res.keypoint.elevation, 0, locale) })}
            </p>
            <div className="grid grid-cols-2 gap-1.5 text-[10px]">
              <div className="bg-bone-50 rounded px-2 py-1"><span className="text-ink-700/50">{t('Pend. arriba')}</span><br /><span className="font-mono font-bold text-ink-900">{formatearNumero(res.pendienteArriba_pct, locale)}%</span></div>
              <div className="bg-bone-50 rounded px-2 py-1"><span className="text-ink-700/50">{t('Pend. abajo')}</span><br /><span className="font-mono font-bold text-ink-900">{formatearNumero(res.pendienteAbajo_pct, locale)}%</span></div>
            </div>
            <p className="text-[10px] text-ink-700/60 leading-relaxed flex gap-1"><Info className="w-3 h-3 shrink-0 mt-0.5 text-water-500" />{traducirAviso(t, avisoGuardado(res.nota))}</p>
            <button
              onClick={() => { onAplicarGuias(res); setAplicado(true); }}
              disabled={aplicado}
              className={`w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${aplicado ? 'bg-moss-100 text-moss-700' : 'bg-ink-900 hover:bg-ink-700 text-bone-50'}`}
            >
              {aplicado
                ? t('Guías aplicadas al plano ✓')
                : t('Aplicar {cuantas} guías + keypoint al plano', { cuantas: res.guias.length })}
            </button>
            <p className="text-[9px] text-ink-700/45 leading-relaxed">
              {t('Las guías van a su propia capa («Keyline — guías»), no a la lista de caminos: son líneas de referencia para arar y orientar cultivos, no trazas para transitar. El keypoint sí queda como pin.')}
            </p>
            {aplicado && onAplicarComoCaminos && (
              <button
                onClick={() => onAplicarComoCaminos(res)}
                className="w-full py-1 rounded-lg border border-bone-300 text-[10px] font-medium text-ink-700/70 hover:border-moss-500 hover:text-moss-700 transition-colors"
              >
                {t('Además, colocarlas como caminos (si alguna se va a transitar)')}
              </button>
            )}
          </div>
        )}
      </div>

      {/* ── Patrón de cultivo por parcela ── */}
      <div className="border-t border-bone-200 pt-4">
        <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide mb-1">{t('Patrón de cultivo por parcela')}</p>
        <p className="text-[10px] text-ink-700/55 mb-2 leading-relaxed">
          {tr('Líneas paralelas a una *directriz simplificada* —no a la curva de nivel cruda, que es lo que la fuente dice que no se haga—. Al correrse de la curva, el surco desarrolla una pendiente propia, y eso no es el error del método: es el método. Esa deriva es la que saca el agua del eje del valle y la reparte en el lomo.')}
        </p>
        {parcelas.length === 0 ? (
          <p className="text-[11px] text-ink-700/50 bg-bone-100 rounded-lg px-3 py-2">{t('Dibujá un polígono o zona (la parcela) para calcular su patrón.')}</p>
        ) : (
          <div className="space-y-2">
            <select value={parcelaId} onChange={e => setParcelaId(e.target.value)}
              className="w-full text-xs bg-white border border-bone-200 rounded-lg px-2 py-1.5 text-ink-900 focus:outline-none focus:border-moss-500">
              <option value="">{t('Elegí la parcela…')}</option>
              {parcelas.map(p => <option key={p.id} value={p.id}>{p.nombre}</option>)}
            </select>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-ink-700/60 shrink-0">{t('Espaciado')}</span>
              <EntradaNumero valor={espaciado} min={2}
                alCambiar={n => { if (n !== null && n >= 2) setEspaciado(n); }}
                className="w-16 text-[10px] font-mono bg-white border border-bone-200 rounded px-1.5 py-0.5 text-ink-900 focus:outline-none focus:border-moss-500" />
              <span className="text-[10px] text-ink-700/40">m</span>
              <button onClick={calcularPatron} disabled={cargandoPat || !parcelaId}
                className="ml-auto flex items-center gap-1.5 px-3 py-1.5 bg-moss-700 hover:bg-moss-900 disabled:opacity-40 text-bone-50 rounded-lg text-xs font-medium transition-colors">
                {cargandoPat ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Grid3x3 className="w-3.5 h-3.5" />}
                {cargandoPat ? '…' : t('Calcular')}
              </button>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-ink-700/60 shrink-0 w-16">{t('Directriz')}</span>
              <EntradaNumero valor={tolerancia} min={0} vacio={String(Math.max(2, Math.round(espaciado * 0.75)))}
                alCambiar={n => setTolerancia(n !== null && n >= 0 ? n : null)}
                className="w-16 text-[10px] font-mono bg-white border border-bone-200 rounded px-1.5 py-0.5 text-ink-900 focus:outline-none focus:border-moss-500" />
              <span className="text-[10px] text-ink-700/40">{t('m de tolerancia')}</span>
              <span className="ml-auto text-[9px] text-ink-700/40">{t('0 = la curva cruda')}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-ink-700/60 shrink-0 w-16">{t('Implemento')}</span>
              <EntradaNumero valor={implemento} min={1} paso={0.5}
                alCambiar={n => { if (n !== null && n > 0) setImplemento(n); }}
                className="w-16 text-[10px] font-mono bg-white border border-bone-200 rounded px-1.5 py-0.5 text-ink-900 focus:outline-none focus:border-moss-500" />
              <span className="text-[10px] text-ink-700/40">{t('m de ancho')}</span>
              <span className="ml-auto text-[9px] text-ink-700/40">{t('de ahí sale la maniobra')}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-ink-700/60 shrink-0 w-16">{t('Pareo')}</span>
              <div className="flex-1 flex gap-1 bg-bone-100 rounded-lg p-0.5">
                {([['ambos', 'los dos lados'], ['arriba', 'hacia arriba'], ['abajo', 'hacia abajo']] as const).map(([v, rot]) => (
                  <button key={v} onClick={() => setLado(v)}
                    className={`flex-1 text-[9px] font-medium py-1 rounded-md transition-colors ${lado === v ? 'bg-white text-ink-900 shadow-sm' : 'text-ink-700/55 hover:text-ink-700'}`}>
                    {t(rot)}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-ink-700/60 shrink-0 w-16">{t('Redondeo')}</span>
              <EntradaNumero valor={radio} min={0} paso={0.5} vacio={numeroParaEditar(implemento, 2, locale)}
                alCambiar={n => setRadio(n !== null && n >= 0 ? n : null)}
                className="w-16 text-[10px] font-mono bg-white border border-bone-200 rounded px-1.5 py-0.5 text-ink-900 focus:outline-none focus:border-moss-500" />
              <span className="text-[10px] text-ink-700/40">{t('m de radio en los vértices')}</span>
            </div>
            <p className="text-[9px] text-ink-700/45 leading-relaxed">
              {tr('Primero se simplifica la directriz a las formas principales del terreno y después se redondea: son dos pasos distintos y en ese orden. Suavizar sin simplificar deja los cincuenta vértices de la curva y el offset arrastra cada ondulación; y el redondeo tiene que ser *un radio acotado* y no un corte de esquina proporcional al tramo, porque sobre una directriz de tres vértices eso se come media arma y da vuelta la deriva. El radio por defecto es el ancho del implemento, que es más o menos lo que la máquina puede girar.')}
            </p>
            <p className="text-[9px] text-ink-700/45 leading-relaxed">
              {t('Del lado del pareo las fuentes no coinciden: Yeomans pide parear hacia arriba en los lomos y hacia abajo en las vertientes por debajo de la keyline, porque de cada lado la deriva sale con el signo contrario; Pavlov dice que con una directriz bien elegida se cubren los dos a la vez. El default son los dos y abajo figura qué fracción terminó derivando para el lado que corresponde.')}
            </p>
            {errorPat && <p className="text-[10px] text-clay-600 leading-tight">{t(errorPat)}</p>}

            {patron && !patronAlDia && (
              <div className="space-y-2 bg-white rounded-xl border border-clay-200 p-3">
                <p className="text-[10px] text-clay-700/90 leading-relaxed flex gap-1">
                  <TriangleAlert className="w-3 h-3 shrink-0 mt-0.5" />
                  <span>
                    {tr('Este patrón se generó con los criterios anteriores: el offset salía de la curva de nivel cruda y la calidad se puntuaba por la pendiente residual, o sea premiando lo contrario de lo que el método busca. *Las líneas que ya están en el plano no se tocaron* —son tuyas— pero el veredicto no se puede mostrar porque nunca se midió así. Volvé a calcular para medirlo contra la fuente.')}
                  </span>
                </p>
                <div className="grid grid-cols-2 gap-1.5 text-[10px]">
                  <div className="bg-bone-50 rounded px-2 py-1"><span className="text-ink-700/50">{t('Líneas')}</span><br /><span className="font-mono font-bold text-ink-900">{patron.lineas.length}</span></div>
                  <div className="bg-bone-50 rounded px-2 py-1"><span className="text-ink-700/50">{t('Orient.')}</span><br /><span className="font-mono font-bold text-ink-900">{formatearNumero(patron.orientacion_deg, locale)}°</span></div>
                </div>
              </div>
            )}

            {patron && patronAlDia && (
              <div className="space-y-2 bg-white rounded-xl border border-bone-200 p-3">
                <div className="grid grid-cols-3 gap-1.5 text-[10px]">
                  <div className="bg-bone-50 rounded px-2 py-1"><span className="text-ink-700/50">{t('Líneas')}</span><br /><span className="font-mono font-bold text-ink-900">{patron.lineas.length}</span></div>
                  <div className="bg-bone-50 rounded px-2 py-1"><span className="text-ink-700/50">{t('Deriva media')}</span><br /><span className="font-mono font-bold text-ink-900">{formatearNumero(patron.resumen.deriva_media_pct, locale)}%</span></div>
                  <div className="bg-bone-50 rounded px-2 py-1"><span className="text-ink-700/50">{t('Maniobra')}</span><br /><span className="font-mono font-bold text-ink-900">{formatearNumero(patron.headland_m, locale)} m</span></div>
                </div>
                <div className="flex items-center gap-2 text-[10px] flex-wrap">
                  <span className={`px-2 py-0.5 rounded-full font-semibold ${VEREDICTO[patron.resumen.veredicto].clase}`}>
                    {t(VEREDICTO[patron.resumen.veredicto].rotulo)}
                  </span>
                  <span className="text-ink-700/45">
                    {t('{ladera}% hacia la ladera · pend. {pendiente}% · directriz de {vertices} vértices', {
                      ladera: Math.round(patron.resumen.fraccionHaciaLadera * 100),
                      pendiente: patron.pendiente_media_pct,
                      vertices: patron.verticesDirectriz,
                    })}
                  </span>
                </div>
                <p className="text-[10px] text-ink-700/70 leading-relaxed">{traducirAviso(t, avisoGuardado(patron.lectura))}</p>
                <p className="text-[9px] text-ink-700/55 leading-relaxed border-t border-bone-200 pt-2">{traducirAviso(t, avisoGuardado(patron.banda.nota))}</p>

                {/* Etapa I — el patrón validado contra el terreno, surco por surco.
                    Va DESPUÉS del veredicto del conjunto a propósito: lo primero
                    que hace es poner al lado de ese promedio el conteo por fila,
                    que es lo que el estándar limita. `undefined` es un patrón
                    guardado antes del 06/10/2026, que no se validó nunca: ahí no
                    se muestra nada en vez de inventarle un resultado. */}
                {patron.validacion !== undefined && (
                  <ValidacionPatronBloque
                    validacion={patron.validacion} banda={patron.banda} resumen={patron.resumen}
                  />
                )}
                {patron.verticesCerrados.length > 0 && (
                  <p className="text-[9px] text-clay-700/90 leading-relaxed flex gap-1">
                    <TriangleAlert className="w-2.5 h-2.5 mt-[2px] shrink-0" />
                    <span>
                      {t('{cuantos} vértice(s) de la directriz piden hasta {giro}° de giro, más de los 50–55° que puede la mayoría de los tractores. A campo esos vértices no se trazan: hay que redondearlos o correr la directriz.', {
                        cuantos: patron.verticesCerrados.length,
                        giro: formatearDecimales(Math.max(...patron.verticesCerrados.map(v => v.giro_deg)), 0, locale),
                      })}
                    </span>
                  </p>
                )}
                {avisosGuardados(patron.aptitud.motivos).map((m, i) => (
                  <p key={i} className="text-[9px] text-clay-700/90 leading-relaxed flex gap-1">
                    <TriangleAlert className="w-2.5 h-2.5 mt-[2px] shrink-0" />
                    <span>{traducirAviso(t, m)}</span>
                  </p>
                ))}
                <p className="text-[10px] text-ink-700/60 leading-relaxed flex gap-1">
                  <Info className="w-3 h-3 shrink-0 mt-0.5 text-water-500" />
                  <span>{avisosGuardados(patron.nota).map(n => traducirAviso(t, n)).join(' ')}</span>
                </p>
                <button onClick={() => { onAplicarPatron(patron); setPatronAplic(true); }} disabled={patronAplic}
                  className={`w-full flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${patronAplic ? 'bg-moss-100 text-moss-700' : 'bg-ink-900 hover:bg-ink-700 text-bone-50'}`}>
                  {patronAplic ? t('Patrón aplicado al plano ✓') : t('Aplicar patrón al plano')}
                </button>

                {/* ── El replanteo de la directriz ──
                    El patrón se dibuja solo una vez que la directriz está marcada
                    en el terreno: la máquina copia la directriz con su propio
                    ancho. Por eso la única línea que hay que replantear es esta. */}
                {planillaDirectriz && (
                  <div className="border-t border-bone-200 pt-2 space-y-2">
                    <p className="text-[10px] font-semibold text-ink-700 uppercase tracking-wide">
                      {t('Replanteo de la directriz')}
                    </p>
                    <PlanillaBloque planilla={planillaDirectriz} nombreArchivo="directriz_keyline">
                      <p className="text-[10px] text-ink-700/70 leading-relaxed">
                        {t('La directriz es la única línea que se mide: las otras {cuantas} salen de ella por paralelismo con el ancho del implemento. Conviene marcarla con algo que sobreviva a la labor, porque se vuelve a usar cada temporada.', {
                          cuantas: patron.lineas.length - 1,
                        })}
                      </p>
                    </PlanillaBloque>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* ── El camellón ──
          Último porque es la variante del patrón para suelo expansivo: se lee
          después de haber visto la deriva del patrón, y usa la misma parcela
          elegida arriba. */}
      {parcelas.length > 0 && (
        <CamellonBloque
          parcelas={parcelas}
          parcelaId={parcelaId}
          obtenerGrilla={obtenerGrilla}
          grupoHidro={grupoHidro}
          lluvia10a24h_mm={lluvia10a24h_mm}
          textura={textura}
          // `null` y no `false`: que el diagnóstico no pueda afirmar que el
          // suelo es expansivo no afirma que no lo sea —la fuente puede no
          // traer CEC, o la celda puede promediar—, y decirle al motor que no
          // lo es le haría imprimir un aviso que nadie midió.
          sueloExpansivo={expansivo != null ? true : null}
          flujoLaminar={flujoLaminar}
          onResumen={onCamellon}
          onAplicar={onAplicarCamellon}
        />
      )}
    </div>
  );
}

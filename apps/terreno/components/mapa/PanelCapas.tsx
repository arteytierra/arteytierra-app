'use client';

import { formatearNumero } from '@arteytierra/i18n/numeros';
import { useState, useEffect } from 'react';
import { Trash2, ChevronRight, Mountain, Droplets, Layers, Sun, Waves, Eye, EyeOff, X, GripVertical, Trees, TriangleAlert, Flame, Fence, Shapes, Target, Sparkles, ClipboardList } from 'lucide-react';
import { useCapasDnD } from '@/hooks/useCapasDnD';
import { CATEGORIAS_ZONA } from '@/lib/zonificacion';
import { type Pin } from '@/lib/pines';
import { type Camino } from '@/lib/caminos';
import { type DatosArcoSolar } from '@/lib/arco_solar';
import { gradienteCss, PALETAS_ELEV, PALETAS_PEND, RAMPA_HUMEDAD, type DatosShader, type Paleta, type PaletaElev, type PaletaPend } from '@/lib/shaders';

import type { BitacoraEnMapa } from '@/hooks/useBitacoraEnMapa';
import { CATEGORIAS_BITACORA } from '@/lib/bitacora';
import { categoriasAnotadas, claveDeCategoria, ICONOS_BITACORA } from '@/lib/bitacoraEnMapa';
import type { DEMImportado } from '@/lib/demImport';
import { fmtPaso } from '@/lib/contextoRelieve';
import { humedadDelPredio } from '@/lib/humedadTopografica';
import type { BiomaFicha } from '@/lib/biomaTipos';
import { LecturaHumedad } from './LecturaHumedad';
import { CLASES_EROSION, type DatosErosion } from '@/lib/erosion';
import { type Confianza } from '@/lib/hidrologiaPredio';
import { type CorrimientoDeTraza } from '@/lib/planilla';
import { Cautela } from '../Cautela';
import { EntradaNumero } from '../EntradaNumero';
import { SaludCalculo } from '../SaludCalculo';
import { type CuencaGuardada } from '@/lib/cuencasGuardadas';
import { TOLERANCIA_T_HA, type PerdidaSuelo } from '@/lib/usle';
import { CAPA_DEFAULT_ID, capaDeElemento, carpetaEscalaPara, nombreDeCapa, tieneEscalaCompleta, type CapaUsuario, type TipoElementoCapa } from '@/lib/capasUsuario';
import { TIPOS_ITEM, type ElementoMasterPlan } from '@/lib/masterplan';
import type { ElementoAguada } from '@/lib/aguadas';
import type { Mojon } from '@/lib/types';
import type { Zona } from '@/lib/zonificacion';
import type { Sector } from '@/lib/sectores';
import { TIPOS_SECTOR } from '@/lib/sectores';
import type { CapasVisibles } from '../MapLeaflet';
import type { Tab } from './riel';
import { useLocale, useTextos, useTextosRicos } from '@/lib/contextoIdioma';
import { traducirAviso } from '@/lib/textos';
/**
 * El panel de capas de /mapa —el árbol tipo Photoshop— y las filas que lo
 * componen.
 *
 * Es el bloque más grande que salió de MapaTerrenoApp. No guarda nada: todo lo
 * que muestra y todo lo que hace le llega por props, así que se mudó tal cual.
 *
 * **El idioma llega por contexto** (`lib/contextoIdioma.tsx`), no por prop: el
 * panel cuelga cuatro niveles abajo de `MapaTerrenoApp` y ninguna capa
 * intermedia tiene nada que ver con idiomas. Cada componente de acá pide su
 * propio `useTextos()`.
 *
 * **Lo que se muestra se traduce; lo que se guarda o se compara, no.** Acá la
 * regla manda tres veces:
 *
 * - Los nombres de los elementos archivados (`z.nombre`, `a.nombre`) salen del
 *   proyecto guardado y se muestran tal cual.
 * - Las carpetas se guardan en castellano y se escriben con `nombreDeCapa`, que
 *   traduce las que trae la app y deja como están las que alguien renombró.
 * - `ORDEN_ANALISIS` compara contra `pin.capa`, que viene del proyecto: el
 *   castellano es la clave y la traducción pasa donde se dibuja.
 *
 * El único nombre que se arma acá y no viene guardado es el rótulo por defecto
 * de un dibujo sin nombre —«Línea 3»—: ese se traduce, porque se calcula al
 * dibujar y nunca se persiste.
 */

function SelectorPaleta<K extends string>({ paletas, valor, onElegir }: {
  paletas:  Record<K, Paleta>;
  valor:    K;
  onElegir: (k: K) => void;
}) {
  const t = useTextos();
  return (
    <div className="mx-3 mb-2 flex items-start gap-2">
      <span className="text-[9px] text-ink-700/75 w-16 shrink-0 pt-0.5">{t('Paleta:')}</span>
      <div className="flex-1 flex gap-1">
        {(Object.keys(paletas) as K[]).map(k => {
          const p = paletas[k];
          const activa = k === valor;
          return (
            <button
              key={k}
              onClick={() => onElegir(k)}
              title={t(p.nota)}
              aria-pressed={activa}
              className={`flex-1 min-w-0 rounded-sm overflow-hidden transition-opacity ${
                activa ? 'ring-1 ring-moss-700' : 'opacity-55 hover:opacity-100'}`}
            >
              <span className="block h-2.5" style={{ background: gradienteCss(p.ramp) }} />
              <span className="block px-0.5 text-[8px] leading-tight text-ink-700/75 truncate">{t(p.nombre)}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── Panel de capas estilo Photoshop ─────────────────────────────────────────

interface PanelCapasProps {
  capas:               CapasVisibles;
  onCapas:             (c: CapasVisibles) => void;
  intervaloContorno:   number | null;
  setIntervaloContorno:(v: number | null) => void;
  intervaloCurvas:     number | null;
  demPropio:           DEMImportado | null;
  /** Paso horizontal efectivo del relieve en uso (m); null si todavía no hay grilla. */
  pasoRelieveM:        number | null;
  /** Nombre de la fuente de relieve en uso ("swissALTI3D", "Copernicus GLO-30"…). */
  fuenteRelieveNombre: string | null;
  pisoIntervalo:       number;
  /**
   * Cuánto puede estar corrida en HORIZONTAL la posición de estas curvas, que
   * no es lo mismo que cada cuántos metros se dibujan. `null` cuando no se
   * puede declarar —sin exactitud publicada del modelo, o sin pendiente
   * calculada—, y entonces no se dice nada.
   */
  corrimientoCurvas:   CorrimientoDeTraza | null;
  curvasMuchas:        number | null;
  /** Fracción calculada (0 a 1) mientras se dibujan las curvas, o null si no
   *  hay nada en curso. Ver `calcularCurvasProgresivo`. */
  progresoCurvas:      number | null;
  curvasLoading:       boolean;
  datosArcoSolar:      DatosArcoSolar | null;
  zonas:               Zona[];
  sectores:            Sector[];
  pines:               Pin[];
  caminos:             Camino[];
  dibujos:             import('@/lib/dibujos').ElementoDibujo[];
  aguadasLayer:        ElementoAguada[];
  ocultosIds:          Set<string>;
  onToggle:            (id: string) => void;
  onRenombrarPin:      (id: string, nombre: string) => void;
  onEliminarPin:       (id: string) => void;
  onRenombrarZona:     (id: string, nombre: string) => void;
  onEliminarZona:      (id: string) => void;
  onRenombrarSector:   (id: string, nombre: string) => void;
  onEliminarSector:    (id: string) => void;
  onRenombrarCamino:   (id: string, nombre: string) => void;
  onEliminarCamino:    (id: string) => void;
  onRenombrarDibujo:   (id: string, nombre: string) => void;
  onEliminarDibujo:    (id: string) => void;
  onRenombrarAguada:   (id: string, nombre: string) => void;
  onEliminarAguada:    (id: string) => void;
  cuencasGuardadas:    CuencaGuardada[];
  onRenombrarCuenca:   (id: string, nombre: string) => void;
  onEliminarCuenca:    (id: string) => void;
  capasUsuario:        CapaUsuario[];
  capasOcultas:        Set<string>;
  capaActivaId:        string;
  onSetCapaActiva:     (id: string) => void;
  onToggleCapaOculta:  (id: string) => void;
  onRenombrarCapa:     (id: string, nombre: string) => void;
  onEliminarCapa:      (id: string) => void;
  onColorCapa:         (id: string, color: string) => void;
  onReordenarCapa:     (id: string, dir: -1 | 1) => void;
  onMoverDibujoACapa:  (dibujoId: string, capaId: string) => void;
  onMoverElemento:     (tipo: TipoElementoCapa, id: string, capaId: string) => void;
  aislado:             string | null;
  onAislarCarpeta:     (id: string) => void;
  onAislarAnalisis:    () => void;
  onFlyTo:             (lat: number, lng: number) => void;
  onCrearCapa:         () => void;
  onCargarPlantillaKeyline: () => void;
  datosShader:         DatosShader | null;
  ficha:               BiomaFicha | null;
  datosErosion:        DatosErosion | null;
  saludErosion:        Confianza | null;
  perdidaErosion:      Record<number, PerdidaSuelo> | null;
  haySwales:           boolean;
  hayCortinas:         boolean;
  hayCortafuegos:      boolean;
  haySilvopastura:     boolean;
  analisisHecho:       boolean;
  onIrATopo:           () => void;
  mojones:             Mojon[];
  masterPlanHay:       boolean;
  masterPlan:          ElementoMasterPlan[] | null;
  hayConectoresMP:     boolean;
  subCapasOcultas:     Set<string>;
  onToggleSubCapa:     (key: string) => void;
  onCerrar:            () => void;
  escalaAbierta:       boolean;
  onEscala:            () => void;
  terrariumElevMin:    number;
  terrariumElevMax:    number;
  colorCurvas:         { normal: string; maestra: string };
  onColorCurvas:       (c: { normal: string; maestra: string }) => void;
  opacidadShader:      { elev: number; pend: number };
  onOpacidadShader:    (v: { elev: number; pend: number }) => void;
  paletaShader:        { elev: PaletaElev; pend: PaletaPend };
  onPaletaShader:      (v: { elev: PaletaElev; pend: PaletaPend }) => void;
  onResetTerrariumRango: () => void;
  bitacora:            BitacoraEnMapa;
}

export function PanelCapas({
  capas, onCapas, datosArcoSolar, zonas, sectores, pines, caminos, dibujos, aguadasLayer,
  ocultosIds, onToggle,
  onRenombrarPin, onEliminarPin,
  onRenombrarZona, onEliminarZona,
  onRenombrarSector, onEliminarSector,
  onRenombrarCamino, onEliminarCamino,
  onRenombrarDibujo, onEliminarDibujo,
  onRenombrarAguada, onEliminarAguada,
  cuencasGuardadas, onRenombrarCuenca, onEliminarCuenca,
  capasUsuario, capasOcultas, capaActivaId, onSetCapaActiva,
  onToggleCapaOculta, onRenombrarCapa, onEliminarCapa, onColorCapa, onReordenarCapa, onMoverDibujoACapa, onMoverElemento, aislado, onAislarCarpeta, onAislarAnalisis, onFlyTo, onCrearCapa, onCargarPlantillaKeyline,
  datosShader, ficha, datosErosion, saludErosion, perdidaErosion, haySwales, hayCortinas, hayCortafuegos, haySilvopastura, analisisHecho, onIrATopo, mojones,
  masterPlanHay, masterPlan, hayConectoresMP, subCapasOcultas, onToggleSubCapa,
  onCerrar, escalaAbierta, onEscala,
  terrariumElevMin, terrariumElevMax,
  intervaloContorno, setIntervaloContorno, demPropio, pasoRelieveM, fuenteRelieveNombre, pisoIntervalo, curvasMuchas, progresoCurvas,
  corrimientoCurvas,
  intervaloCurvas, curvasLoading,
  colorCurvas, onColorCurvas,
  opacidadShader, onOpacidadShader,
  paletaShader, onPaletaShader,
  onResetTerrariumRango,
  bitacora,
}: PanelCapasProps) {
  const locale = useLocale();
  const t  = useTextos();
  const tr = useTextosRicos();
  // El énfasis de este panel ya venía en `<strong>`; se lo pasa explícito para
  // no cambiar el marcado al traducir.
  const fuerte = (x: string) => <strong>{x}</strong>;
  const [exp, setExp] = useState({ topo: true, terreno: false, zonas: true, sectores: true, caminos: true, pines: true, hidrico: true, erosion: true, swales: true, cortinas: true, cortafuegos: true, silvopastura: true, sugerencias: true, analisis: true, aguadas: true, dibujos: true, arcSolar: true, bitacora: true });
  const tog = (k: keyof typeof exp) => setExp(p => ({ ...p, [k]: !p[k] }));

  // ¿Hay sugerencias volcadas por el Análisis del predio? (para ofrecer ocultarlas en bloque)
  const hayAnalisisPredio = pines.some(p => p.origen === 'analisis') || caminos.some(c => c.origen === 'analisis');

  // Pines/caminos manuales (los del Análisis viven en su propia carpeta por categoría).
  const pinesManuales   = pines.filter(p => p.origen !== 'analisis');
  const caminosManuales = caminos.filter(c => c.origen !== 'analisis');

  // Sub-capas del Análisis del predio: categorías presentes entre las
  // sugerencias.
  //
  // El castellano de este array **es la clave**: se compara contra `pin.capa` y
  // `camino.capa`, que vienen del proyecto guardado. Traducirlo haría que las
  // sugerencias de un proyecto viejo no entraran en ninguna categoría y la
  // carpeta apareciera vacía. La traducción pasa donde se dibuja, con `t(cat)`.
  const ORDEN_ANALISIS = ['Viviendas', 'Represas', 'Caminos y accesos'];
  const EMOJI_ANALISIS: Record<string, string> = { Viviendas: '🏠', Represas: '💧', 'Caminos y accesos': '🚪' };
  const categoriasAnalisis = ORDEN_ANALISIS.filter(cat =>
    pines.some(p => p.origen === 'analisis' && p.capa === cat) ||
    caminos.some(c => c.origen === 'analisis' && c.capa === cat));

  // Sub-capas del Master plan: tipos de elemento presentes (orden de aparición).
  const tiposMasterPlan = masterPlan ? [...new Set(masterPlan.map(el => el.tipo))] : [];

  // El drag & drop del panel (reordenar grupos + arrastrar elementos/overlays a
  // carpetas) vive en useCapasDnD; se cablea más abajo, una vez disponible `linkablesKeys`.

  // Carpeta efectiva de un elemento (su capaId o la carpeta de la Escala por tipo).
  const folderEf = (capaId: string | undefined, tipo: TipoElementoCapa) =>
    capaDeElemento(capaId ?? carpetaEscalaPara(tipo), capasUsuario);
  // ¿Está prendida la capa maestra del tipo? (el ojo global por tipo sigue mandando)
  const masterVisible: Record<TipoElementoCapa, boolean> = {
    dibujo: capas.dibujos, camino: capas.caminos, aguada: capas.aguadas,
    zona: capas.zonas, sector: capas.sectores, pin: capas.pines,
    cuenca: capas.aguadas,   // cuelgan del mismo maestro que el resto del agua
  };
  const capasOrdenadas = [...capasUsuario].sort((a, b) => a.orden - b.orden);
  const escalaCompleta = tieneEscalaCompleta(capasUsuario);

  // ── Overlays de análisis vinculables a una carpeta ──
  // Cada overlay de una sola llave puede "archivarse" en una carpeta: aparece
  // como acceso (con su ojo) dentro de la carpeta, sin sacar sus controles de
  // "Análisis del mapa". Se arrastra el grupo a la carpeta o se usa el desplegable.
  // `key` y `flag` son la identidad; `label` es lo único que se lee, así que
  // es lo único que se traduce.
  type OverlayLink = { key: string; flag: keyof CapasVisibles; label: string; icon: React.ReactNode; disponible: boolean };
  const OVERLAYS_LINKABLES: OverlayLink[] = [
    { key: 'escorrentias', flag: 'escorrentias', label: t('Escorrentías'),        icon: <Droplets className="w-3 h-3" style={{ color: '#1E88E5' }} />,     disponible: !!datosShader },
    { key: 'erosion',      flag: 'erosion',      label: t('Erosión (RUSLE)'),     icon: <TriangleAlert className="w-3 h-3" style={{ color: '#E65100' }} />, disponible: !!datosErosion },
    { key: 'swales',       flag: 'swales',       label: t('Swales'),              icon: <Waves className="w-3 h-3" style={{ color: '#26A69A' }} />,        disponible: haySwales },
    { key: 'cortinas',     flag: 'cortinas',     label: t('Cortinas'),            icon: <Fence className="w-3 h-3" style={{ color: '#33691E' }} />,        disponible: hayCortinas },
    { key: 'cortafuegos',  flag: 'cortafuegos',  label: t('Cortafuegos'),         icon: <Flame className="w-3 h-3" style={{ color: '#BF360C' }} />,        disponible: hayCortafuegos },
    { key: 'silvopastura', flag: 'silvopastura', label: t('Silvopastura'),        icon: <Trees className="w-3 h-3" style={{ color: '#558B2F' }} />,        disponible: haySilvopastura },
    { key: 'sugerencias',  flag: 'sugerencias',  label: t('Master plan'),         icon: <Sparkles className="w-3 h-3" style={{ color: '#8E24AA' }} />,     disponible: masterPlanHay },
    { key: 'arcSolar',     flag: 'arcSolar',     label: t('Arco solar'),          icon: <Sun className="w-3 h-3" style={{ color: '#F9A825' }} />,          disponible: !!datosArcoSolar },
    { key: 'terreno',      flag: 'terreno',      label: t('Polígono del predio'), icon: <Shapes className="w-3 h-3" style={{ color: '#D9A441' }} />,       disponible: true },
  ];
  const linkablesKeys = new Set(OVERLAYS_LINKABLES.map(o => o.key));
  const {
    bloquearDrag, makeDrag, dragFila, dropEnCarpeta,
    overlayFolder, setOverlayFolder, dropCapa,
  } = useCapasDnD(onMoverElemento, linkablesKeys);
  const toggleOverlayLink  = (o: OverlayLink) => onCapas({ ...capas, [o.flag]: !capas[o.flag] });
  const desvincularOverlay = (key: string) => setOverlayFolder(prev => { const n = { ...prev }; delete n[key]; return n; });

  return (
    <div className="ay-legible w-full h-full bg-bone-50 flex flex-col overflow-hidden">
      {/* Header — el acceso a Escala/Capas vive acá (ya no flota sobre el mapa) */}
      <div className="flex items-center justify-between px-3 py-2 bg-ink-950 border-b border-ink-800 shrink-0">
        <div className="flex items-center gap-1.5">
          <Layers className="w-3 h-3 text-bone-300" />
          <span className="text-[10px] font-bold text-bone-100 uppercase tracking-widest">{t('Capas')}</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={onEscala}
            title={t('Escala de permanencia (bitácora de diseño)')}
            className={`flex items-center gap-1 px-1.5 py-1 rounded-md text-[10px] font-semibold transition-colors ${escalaAbierta ? 'bg-moss-700 text-bone-50' : 'text-bone-300 hover:text-bone-50 hover:bg-ink-800'}`}
          >
            <ClipboardList className="w-3 h-3" />
            {t('Escala')}
          </button>
          <button onClick={onCerrar} title={t('Cerrar capas')} className="text-bone-400 hover:text-bone-100 transition-colors p-1">
            <X className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Grupos */}
      <div className="flex-1 overflow-y-auto flex flex-col">

        {/* ── Encabezado: Análisis del mapa ──
            Los overlays de análisis (topografía, curvas, hídrico, erosión…) viven
            acá por defecto. El botón "aislar" muestra sólo el análisis y esconde
            las carpetas de trabajo. */}
        <div style={{ order: -1 }} className="px-3 pt-2 pb-1 flex items-center gap-1.5 border-b border-bone-100">
          <Mountain className="w-2.5 h-2.5 text-ink-700/40" />
          <p className="text-[8px] font-bold uppercase tracking-widest text-ink-700/75 flex-1">{t('Análisis del mapa')}</p>
          <button
            onClick={onAislarAnalisis}
            title={aislado === '__analisis__' ? t('Mostrar todo de nuevo') : t('Aislar: ver sólo el análisis (esconde tus carpetas)')}
            className={`shrink-0 flex items-center gap-0.5 px-1 py-0.5 rounded text-[8px] font-semibold transition-colors ${aislado === '__analisis__' ? 'bg-moss-700 text-bone-50' : 'text-ink-700/75 hover:text-moss-700 hover:bg-bone-100'}`}
          >
            <Target className="w-2.5 h-2.5" />
            {aislado === '__analisis__' ? t('Aislado') : t('Aislar')}
          </button>
        </div>
        <p style={{ order: -1 }} className="px-3 pb-1 text-[8px] text-ink-700/75 italic leading-tight">
          {t('Arrastrá un análisis (escorrentías, erosión, swales…) a una de tus carpetas para archivarlo ahí.')}
        </p>

        {/* ── Topografía ── */}
        <div {...makeDrag('topo')}>
        <CapaGrupo
          label={t('Topografía')}
          visible={capas.shaderElev || capas.shaderPend || capas.shaderHumedad || capas.terrariumElev}
          onToggleVisible={() => onCapas({ ...capas, shaderElev: false, shaderPend: false, shaderHumedad: false, terrariumElev: false })}
          expanded={exp.topo} onExpand={() => tog('topo')}
        >
          {/* Terrarium: siempre disponible, no requiere cálculo */}
          <CapaItem
            visible={capas.terrariumElev}
            onToggle={() => onCapas({ ...capas, terrariumElev: !capas.terrariumElev })}
            label={capas.terrariumElev
              ? t('Hipsométrico global · altitud absoluta ({min}–{max} m)', { min: terrariumElevMin, max: terrariumElevMax })
              : t('Hipsométrico global · altitud absoluta')}
            swatch={<span className="w-5 h-2.5 rounded-sm shrink-0" style={{ background: 'linear-gradient(90deg,#1565C0,#66BB6A,#FFEE58,#8D6E63)' }} />}
          />
          {capas.terrariumElev && (
            <div className="mx-3 mb-2 space-y-1">
              <button
                onClick={onResetTerrariumRango}
                className="text-[9px] text-moss-700 hover:underline"
              >
                {t('↺ Recalcular rango desde vista actual')}
              </button>
              {terrariumElevMin === 0 && terrariumElevMax === 500 && (
                <p className="text-[9px] text-ink-700/75 leading-tight">{t('Sin topografía calculada, el rango es 0–500 m. Acercate al terreno y recalculá, o calculá la topografía primero.')}</p>
              )}
            </div>
          )}
          {datosShader ? (
            <>
              <CapaItem
                visible={capas.shaderElev}
                onToggle={() => capas.shaderElev
                  ? onCapas({ ...capas, shaderElev: false })
                  : onCapas({ ...capas, shaderElev: true, shaderPend: false, shaderHumedad: false })}
                label={t('Elevación del predio ({min}–{max} m)', { min: Math.round(datosShader.elev_min), max: Math.round(datosShader.elev_max) })}
                swatch={<span className="w-5 h-2.5 rounded-sm shrink-0" style={{ background: gradienteCss(PALETAS_ELEV[paletaShader.elev].ramp) }} />}
              />
              {capas.shaderElev && (
                <>
                  <div className="mx-3 mb-1 flex items-center gap-2">
                    <span className="text-[9px] text-ink-700/75 w-16 shrink-0">{t('Intensidad:')}</span>
                    <input type="range" min="0.1" max="1" step="0.05" {...bloquearDrag}
                      value={opacidadShader.elev}
                      onChange={e => onOpacidadShader({ ...opacidadShader, elev: parseFloat(e.target.value) })}
                      className="flex-1 h-1.5 accent-moss-700 cursor-pointer" />
                    <span className="text-[9px] font-mono text-ink-700/75 w-8 text-right">{Math.round(opacidadShader.elev * 100)}%</span>
                  </div>
                  <SelectorPaleta
                    paletas={PALETAS_ELEV}
                    valor={paletaShader.elev}
                    onElegir={p => onPaletaShader({ ...paletaShader, elev: p })}
                  />
                </>
              )}
              <CapaItem
                visible={capas.shaderPend}
                onToggle={() => capas.shaderPend
                  ? onCapas({ ...capas, shaderPend: false })
                  : onCapas({ ...capas, shaderPend: true, shaderElev: false, shaderHumedad: false })}
                label={t('Pendiente (0–{max} %)', { max: Math.round(datosShader.pend_max) })}
                swatch={<span className="w-5 h-2.5 rounded-sm shrink-0" style={{ background: gradienteCss(PALETAS_PEND[paletaShader.pend].ramp) }} />}
              />
              {capas.shaderPend && (
                <>
                  <div className="mx-3 mb-1 flex items-center gap-2">
                    <span className="text-[9px] text-ink-700/75 w-16 shrink-0">{t('Intensidad:')}</span>
                    <input type="range" min="0.1" max="1" step="0.05" {...bloquearDrag}
                      value={opacidadShader.pend}
                      onChange={e => onOpacidadShader({ ...opacidadShader, pend: parseFloat(e.target.value) })}
                      className="flex-1 h-1.5 accent-moss-700 cursor-pointer" />
                    <span className="text-[9px] font-mono text-ink-700/75 w-8 text-right">{Math.round(opacidadShader.pend * 100)}%</span>
                  </div>
                  <SelectorPaleta
                    paletas={PALETAS_PEND}
                    valor={paletaShader.pend}
                    onElegir={p => onPaletaShader({ ...paletaShader, pend: p })}
                  />
                </>
              )}
              <CapaItem
                visible={capas.shaderHumedad}
                onToggle={() => onCapas(capas.shaderHumedad
                  ? { ...capas, shaderHumedad: false }
                  : { ...capas, shaderHumedad: true, shaderElev: false, shaderPend: false })}
                label={t('Dónde se junta la humedad (de seco a húmedo)')}
                swatch={<span className="w-5 h-2.5 rounded-sm shrink-0" style={{ background: gradienteCss(RAMPA_HUMEDAD) }} />}
              />
              {capas.shaderHumedad && <LecturaHumedad humedad={humedadDelPredio(datosShader)} ficha={ficha} />}
              {/* El relieve se computa desde Topo (motor único); acá solo se muestra/oculta. */}
              <button
                onClick={onIrATopo}
                className="mx-3 mb-2 mt-0.5 w-[calc(100%-24px)] flex items-center justify-center gap-1 py-1 bg-bone-100 hover:bg-bone-200 text-ink-700 rounded text-[9px] font-medium transition-colors"
              >
                <Mountain className="w-2.5 h-2.5" />{t('Recalcular en Topo →')}
              </button>
            </>
          ) : (
            <div className="px-3 pt-1 pb-2.5 space-y-1.5">
              <p className="text-[9px] text-ink-700/75 leading-tight">
                {tr('El relieve (shader de altura, pendiente y curvas) se calcula desde la herramienta *Topo*.',
                  undefined,
                  (x) => <span className="font-semibold text-moss-700">{x}</span>)}
              </p>
              <button
                onClick={onIrATopo}
                className="w-full flex items-center justify-center gap-1.5 py-1.5 bg-moss-700 hover:bg-moss-900 text-bone-50 rounded-lg text-[10px] font-medium transition-colors"
              >
                <Mountain className="w-2.5 h-2.5" />{t('Ir a Topo')}
              </button>
            </div>
          )}
        </CapaGrupo>
        </div>{/* /topo */}

        {/* ── Plano Profesional ── */}
        <div {...makeDrag('plano')}>
        <CapaGrupo
          label={t('Plano Profesional')}
          visible={capas.linderoLabels || capas.curvasNivel || capas.cotas || capas.medidas}
          onToggleVisible={() => onCapas({ ...capas, linderoLabels: false, curvasNivel: false, cotas: false, medidas: false })}
          expanded={exp.topo} onExpand={() => tog('topo')}
        >
          <CapaItem
            visible={capas.linderoLabels}
            onToggle={() => onCapas({ ...capas, linderoLabels: !capas.linderoLabels })}
            label={t('Etiquetas de lindero')}
            swatch={<span className="w-5 h-2 rounded-sm shrink-0 border border-moss-500 bg-white flex items-center justify-center text-[7px] font-bold text-moss-700">m</span>}
          />
          <CapaItem
            visible={capas.cotas}
            onToggle={() => onCapas({ ...capas, cotas: !capas.cotas })}
            label={t('Cotas (dimensiones)')}
            swatch={<span className="w-5 h-2 shrink-0 flex items-center justify-center text-[8px] font-bold text-ink-700">⊢⊣</span>}
          />
          <CapaItem
            visible={capas.cotasAuto}
            onToggle={() => onCapas({ ...capas, cotasAuto: !capas.cotasAuto })}
            label={t('Cotas automáticas (linderos)')}
            swatch={<span className="w-5 h-2 shrink-0 flex items-center justify-center text-[8px] font-bold" style={{ color: '#0277BD' }}>↦⊣</span>}
          />
          <CapaItem
            visible={capas.medidas}
            onToggle={() => onCapas({ ...capas, medidas: !capas.medidas })}
            label={t('Medidas de figuras')}
            swatch={<span className="w-5 h-2 rounded-sm shrink-0 border border-bone-300 bg-white flex items-center justify-center text-[6px] font-bold text-ink-700">ha</span>}
          />
          {mojones.length >= 3 ? (
            <>
              <CapaItem
                visible={capas.curvasNivel}
                onToggle={() => onCapas({ ...capas, curvasNivel: !capas.curvasNivel })}
                label={curvasLoading
                  ? t('Curvas de nivel (calculando…)')
                  : intervaloCurvas !== null && capas.curvasNivel
                  ? t('Curvas de nivel (cada {metros} m)', { metros: intervaloCurvas })
                  : t('Curvas de nivel')}
                swatch={<span className="w-5 h-2 shrink-0 border-t-2 border-dashed" style={{ borderColor: colorCurvas.normal }} />}
              />
              {capas.curvasNivel && (
                <div className="mx-3 mb-2 space-y-1.5">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[9px] text-ink-700/75">{t('Cada:')}</span>
                    {[0.1, 0.25, 0.5, 1, 2, 5, 10, 20, 50].map(v => (
                      <button key={v}
                        onClick={() => setIntervaloContorno(v)}
                        className={`text-[9px] px-1.5 py-0.5 rounded font-mono font-semibold transition-colors ${intervaloContorno === v ? 'bg-moss-700 text-bone-50' : 'bg-bone-100 text-ink-700 hover:bg-bone-200'}`}
                      >{v < 1 ? `${formatearNumero(v * 100, locale)}cm` : `${formatearNumero(v, locale)}m`}</button>
                    ))}
                    <button onClick={() => setIntervaloContorno(null)} className={`text-[9px] px-1.5 py-0.5 rounded font-semibold transition-colors ${intervaloContorno === null ? 'bg-moss-700 text-bone-50' : 'bg-bone-100 text-ink-700 hover:bg-bone-200'}`}>{t('Auto')}</button>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] text-ink-700/75 shrink-0">{t('Otro:')}</span>
                    <EntradaNumero
                      valor={intervaloContorno} min={0.05} max={500} paso={0.05} vacio="m"
                      alCambiar={n => setIntervaloContorno(n !== null && n > 0 ? n : null)}
                      className="w-16 px-1.5 py-0.5 rounded border border-bone-200 bg-white text-ink-900 text-[9px] font-mono focus:outline-none focus:border-moss-500"
                    />
                  </div>
                  {progresoCurvas !== null && (
                    <div className="flex items-center gap-1.5" role="status" aria-live="polite">
                      <div
                        className="h-1 flex-1 rounded-full bg-bone-200 overflow-hidden"
                        role="progressbar"
                        aria-valuenow={Math.round(progresoCurvas * 100)}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={t('Calculando las curvas de nivel')}
                      >
                        <div
                          className="h-full bg-moss-600 transition-[width] duration-150 ease-linear"
                          style={{ width: `${Math.round(progresoCurvas * 100)}%` }}
                        />
                      </div>
                      <span className="text-[9px] font-mono text-ink-700/75 tabular-nums shrink-0">
                        {Math.round(progresoCurvas * 100)}%
                      </span>
                    </div>
                  )}
                  {curvasMuchas && (
                    <p className="text-[9px] text-clay-700 leading-relaxed flex gap-1">
                      <TriangleAlert className="w-3 h-3 shrink-0 mt-px" />
                      <span>
                        {tr('Ese intervalo pide *{cuantas} curvas*. Se dibujan igual, pero el mapa puede tardar unos segundos y verse cargado.',
                          { cuantas: curvasMuchas }, fuerte)}
                      </span>
                    </p>
                  )}
                  {fuenteRelieveNombre && (
                    <p className="text-[9px] text-moss-900 leading-relaxed">
                      {pasoRelieveM != null
                        ? tr('Fuente: *{fuente}* (paso ≈ {paso}).', { fuente: fuenteRelieveNombre, paso: fmtPaso(pasoRelieveM, locale) }, fuerte)
                        : tr('Fuente: *{fuente}*.', { fuente: fuenteRelieveNombre }, fuerte)}
                      {' '}{t('Confiable hasta {piso}.', { piso: fmtPaso(pisoIntervalo, locale) })}
                    </p>
                  )}
                  {intervaloCurvas !== null && intervaloCurvas < pisoIntervalo && (
                    <p className="text-[9px] text-clay-700 leading-relaxed flex gap-1">
                      <TriangleAlert className="w-3 h-3 shrink-0 mt-px" />
                      <span>
                        {!demPropio && fuenteRelieveNombre && pasoRelieveM != null
                          ? t('Por debajo de {piso} estas curvas ya no describen el terreno: el relieve es {fuente}, muestreado cada ~{paso}, y a esta escala lo que se dibuja es la interpolación.',
                            { piso: fmtPaso(pisoIntervalo, locale), fuente: fuenteRelieveNombre, paso: fmtPaso(pasoRelieveM, locale) })
                          : t('Por debajo de {piso} estas curvas ya no describen el terreno.', { piso: fmtPaso(pisoIntervalo, locale) })}
                        {' '}{tr('Sirve para intuir la forma, *no para replantear*.', undefined, fuerte)}
                        {/* El camino del menú no se escribe a mano: se interpola
                            de los mismos rótulos que dibuja la barra, así no
                            puede quedar desfasado y en otro idioma dice lo que
                            el menú dice de verdad. Acá decía «Exportar → Modelo
                            de elevación», que es el menú de bajar un modelo y
                            no el de cargarlo, y con un nombre que ya no
                            existe. */}
                        {demPropio ? null : <> {tr('Cargá un relevamiento propio desde *{menu} → {item}*.',
                          { menu: t('Importar'), item: t('MDE propio (relieve)') }, fuerte)}</>}
                      </span>
                    </p>
                  )}
                  {corrimientoCurvas && (
                    <Cautela claim={corrimientoCurvas.corrimiento_m != null
                      ? t('Estas curvas pueden estar corridas hasta {cuanto} en horizontal.', { cuanto: fmtPaso(corrimientoCurvas.corrimiento_m, locale) })
                      : t('En terreno plano estas curvas no tienen una posición definida.')}>
                      {traducirAviso(t, corrimientoCurvas.lectura)}
                      {' '}{t('El intervalo dice cada cuántos metros de altura se dibuja una curva; esto dice cuánto puede estar corrida de lugar. Son dos cosas distintas, y bajar el intervalo no mejora esto.')}
                      {/* De qué pendiente habla. Sin esta frase la pantalla mostraba
                          dos pendientes distintas del mismo predio sin decir que
                          miden cosas distintas: acá la media celda a celda, en
                          Topografía el desnivel entre las dos puntas. */}
                      {corrimientoCurvas.corrimiento_m != null && (
                        <> {t('La pendiente de esa cuenta es la media de las celdas del modelo, y es más grande que la «pendiente general» de Topografía: ésa mide el desnivel entre las dos puntas del predio, y las ondas del terreno se le cancelan.')}</>
                      )}
                    </Cautela>
                  )}
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] text-ink-700/75 w-14">{t('Normal:')}</span>
                    <input type="color" value={colorCurvas.normal} {...bloquearDrag}
                      onChange={e => onColorCurvas({ ...colorCurvas, normal: e.target.value })}
                      className="w-6 h-5 rounded cursor-pointer border border-bone-200 p-0" title={t('Color curvas normales')} />
                    <span className="text-[9px] text-ink-700/75 w-14">{t('Maestra:')}</span>
                    <input type="color" value={colorCurvas.maestra} {...bloquearDrag}
                      onChange={e => onColorCurvas({ ...colorCurvas, maestra: e.target.value })}
                      className="w-6 h-5 rounded cursor-pointer border border-bone-200 p-0" title={t('Color curvas maestras (cada 5)')} />
                  </div>
                </div>
              )}
            </>
          ) : (
            <p className="px-3 pb-2 text-[9px] text-ink-700/75">{t('Agregá al menos 3 mojones para ver curvas de nivel.')}</p>
          )}
        </CapaGrupo>
        </div>{/* /plano */}

        {/* ── Análisis Hídrico ── */}
        <div {...makeDrag('hidrico')}>
        {datosShader && analisisHecho && (
          <CapaGrupo
            label={t('Análisis Hídrico')}
            visible={capas.escorrentias}
            onToggleVisible={() => onCapas({ ...capas, escorrentias: !capas.escorrentias })}
            expanded={exp.hidrico} onExpand={() => tog('hidrico')}
          >
            <CapaItem
              visible={capas.escorrentias}
              onToggle={() => onCapas({ ...capas, escorrentias: !capas.escorrentias })}
              label={t('Escorrentías de agua')}
              swatch={<span className="w-5 h-2.5 rounded-sm shrink-0" style={{ background: 'linear-gradient(90deg,#64B5F6,#0D47A1)' }} />}
            />
          </CapaGrupo>
        )}
        </div>{/* /hidrico */}

        {/* ── Riesgo de erosión ── */}
        <div {...makeDrag('erosion')}>
        {datosErosion && (
          <CapaGrupo
            label={t('Riesgo de erosión')}
            visible={capas.erosion}
            onToggleVisible={() => onCapas({ ...capas, erosion: !capas.erosion })}
            expanded={exp.erosion} onExpand={() => tog('erosion')}
          >
            <div className="pl-7 pr-3 pb-2 pt-1 space-y-1">
              {/* Con clima + suelo + cobertura la USLE se cierra y cada clase
                  deja de ser "relativo al predio" para tener magnitud: la
                  pregunta que el índice no podía contestar era si hay que
                  actuar o si el suelo aguanta. Va como banda ×÷2 y comparada
                  contra la tolerancia, no como número puntual. */}
              {CLASES_EROSION.map(cl => {
                const r = datosErosion.resumen.find(x => x.clase === cl.clase);
                const p = r && r.pct > 0 ? perdidaErosion?.[cl.clase] : null;
                return (
                  <div key={cl.clase} className="flex items-baseline gap-2">
                    <span className="w-3 h-3 rounded-sm shrink-0 self-center" style={{ background: cl.color }} />
                    <span className="text-[10px] text-ink-700/75 flex-1 min-w-0">
                      {t(cl.label)}
                      {p && <span className="block text-[9px] text-ink-700/75 tabular-nums leading-tight">
                        {p.veces_tolerancia >= 1
                          ? t('{min}–{max} t/ha/año · {veces}× la tolerancia', { min: p.min_t_ha, max: p.max_t_ha, veces: p.veces_tolerancia })
                          : t('{min}–{max} t/ha/año', { min: p.min_t_ha, max: p.max_t_ha })}
                      </span>}
                    </span>
                    <span className="text-[10px] text-ink-700/75 tabular-nums shrink-0">{formatearNumero(r?.pct ?? 0, locale)}% · {formatearNumero(r?.ha ?? 0, locale)} ha</span>
                  </div>
                );
              })}
              <p className="text-[9px] text-ink-700/75 pt-1 leading-snug">
                {datosErosion.usle_c !== null
                  ? t('Pendiente × flujo acumulado (relativo al predio) × factor C de cobertura.')
                  : t('Pendiente × flujo acumulado (relativo al predio).')}
                {' '}
                {perdidaErosion
                  ? t('La pérdida sale de la USLE completa (R·K·LS·C) con la lluvia anual y tu suelo; tolerancia de referencia {tolerancia} t/ha/año.', { tolerancia: TOLERANCIA_T_HA })
                  : t('Orientativo — señala dónde proteger el suelo con swales y cobertura.')}
              </p>
              {/* El detalle de qué entró y qué falta (incluida la nota de
                  cobertura) vive acá: es el mismo bloque que Swales, Cuenca y
                  Represa, para que la lectura sea siempre la misma. */}
              {saludErosion && <SaludCalculo key={saludErosion.nivel} confianza={saludErosion} />}
            </div>
          </CapaGrupo>
        )}
        </div>{/* /erosión */}

        {/* ── Swales ── */}
        <div {...makeDrag('swales')}>
        {haySwales && (
          <CapaGrupo
            label={t('Swales')}
            visible={capas.swales}
            onToggleVisible={() => onCapas({ ...capas, swales: !capas.swales })}
            expanded={exp.swales} onExpand={() => tog('swales')}
          >
            <CapaItem visible={capas.swales}
              onToggle={() => onCapas({ ...capas, swales: !capas.swales })}
              label={t('Zanjas de infiltración')}
              swatch={<span className="w-5 h-0 border-t-[3px] shrink-0" style={{ borderColor: '#00838F' }} />}
            />
          </CapaGrupo>
        )}
        </div>{/* /swales */}

        {/* ── Cortinas rompevientos ── */}
        <div {...makeDrag('cortinas')}>
        {hayCortinas && (
          <CapaGrupo
            label={t('Cortinas rompevientos')}
            visible={capas.cortinas}
            onToggleVisible={() => onCapas({ ...capas, cortinas: !capas.cortinas })}
            expanded={exp.cortinas} onExpand={() => tog('cortinas')}
          >
            <CapaItem visible={capas.cortinas}
              onToggle={() => onCapas({ ...capas, cortinas: !capas.cortinas })}
              label={t('Franja + zona protegida')}
              swatch={<span className="w-4 h-3 rounded-sm shrink-0" style={{ background: '#2E7D32', opacity: 0.7 }} />}
            />
          </CapaGrupo>
        )}
        </div>{/* /cortinas */}

        {/* ── Cortafuegos ── */}
        <div {...makeDrag('cortafuegos')}>
        {hayCortafuegos && (
          <CapaGrupo
            label={t('Cortafuegos')}
            visible={capas.cortafuegos}
            onToggleVisible={() => onCapas({ ...capas, cortafuegos: !capas.cortafuegos })}
            expanded={exp.cortafuegos} onExpand={() => tog('cortafuegos')}
          >
            <CapaItem visible={capas.cortafuegos}
              onToggle={() => onCapas({ ...capas, cortafuegos: !capas.cortafuegos })}
              label={t('Fajas sobre crestas')}
              swatch={<span className="w-5 h-0 border-t-[5px] shrink-0" style={{ borderColor: '#E65100', opacity: 0.6 }} />}
            />
          </CapaGrupo>
        )}
        </div>{/* /cortafuegos */}

        {/* ── Silvopastura ── */}
        <div {...makeDrag('silvopastura')}>
        {haySilvopastura && (
          <CapaGrupo
            label={t('Silvopastura')}
            visible={capas.silvopastura}
            onToggleVisible={() => onCapas({ ...capas, silvopastura: !capas.silvopastura })}
            expanded={exp.silvopastura} onExpand={() => tog('silvopastura')}
          >
            <CapaItem visible={capas.silvopastura}
              onToggle={() => onCapas({ ...capas, silvopastura: !capas.silvopastura })}
              label={t('Hileras de árboles')}
              swatch={<span className="text-sm leading-none">🌳</span>}
            />
          </CapaGrupo>
        )}
        </div>{/* /silvopastura */}

        {/* ── Master plan ── */}
        <div {...makeDrag('sugerencias')}>
        {masterPlanHay && (
          <CapaGrupo
            label={t('Master plan')}
            visible={capas.sugerencias}
            onToggleVisible={() => onCapas({ ...capas, sugerencias: !capas.sugerencias })}
            expanded={exp.sugerencias} onExpand={() => tog('sugerencias')}
          >
            {tiposMasterPlan.map(tipo => {
              const def = TIPOS_ITEM[tipo];
              const key = `mp:${tipo}`;
              return (
                <CapaItem key={key}
                  visible={capas.sugerencias && !subCapasOcultas.has(key)}
                  onToggle={() => onToggleSubCapa(key)}
                  label={t(def.label)}
                  swatch={<span className="text-sm leading-none">{def.emoji}</span>}
                />
              );
            })}
            {hayConectoresMP && (
              <CapaItem key="mp:__caminos"
                visible={capas.sugerencias && !subCapasOcultas.has('mp:__caminos')}
                onToggle={() => onToggleSubCapa('mp:__caminos')}
                label={t('Caminos conectores')}
                swatch={<span className="w-5 h-0 border-t-2 border-dashed shrink-0" style={{ borderColor: '#6D4C41' }} />}
              />
            )}
          </CapaGrupo>
        )}
        </div>{/* /master plan */}

        {/* ── Análisis del predio (sugerencias automáticas) ── */}
        <div {...makeDrag('analisis')}>
        {hayAnalisisPredio && (
          <CapaGrupo
            label={t('Análisis del predio')}
            visible={capas.analisisPredio}
            onToggleVisible={() => onCapas({ ...capas, analisisPredio: !capas.analisisPredio })}
            expanded={exp.analisis} onExpand={() => tog('analisis')}
          >
            {categoriasAnalisis.map(cat => {
              const key = `an:${cat}`;
              return (
                <CapaItem key={key}
                  visible={capas.analisisPredio && !subCapasOcultas.has(key)}
                  onToggle={() => onToggleSubCapa(key)}
                  label={t(cat)}
                  swatch={<span className="text-sm leading-none">{EMOJI_ANALISIS[cat] ?? '📍'}</span>}
                />
              );
            })}
          </CapaGrupo>
        )}
        </div>{/* /análisis del predio */}

        {/* ── Terreno ── */}
        <div {...makeDrag('terreno')}>
        <CapaGrupo
          label={t('Terreno')}
          visible={capas.terreno}
          onToggleVisible={() => onCapas({ ...capas, terreno: !capas.terreno })}
          expanded={exp.terreno} onExpand={() => tog('terreno')}
        >
          <div className="flex items-center gap-2 pl-7 pr-3 py-1 pb-2">
            <span className="w-5 h-3 rounded-sm shrink-0 border-2" style={{ borderColor: '#D9A441', background: 'rgba(58,90,64,0.15)' }} />
            <span className="text-[10px] text-ink-700/75">{t('Polígono del predio')}</span>
          </div>
        </CapaGrupo>
        </div>{/* /terreno */}

        {/* ── Bitácora de campo ── */}
        <div {...makeDrag('bitacora')}>
        {(bitacora.entradas.length > 0 || bitacora.fallo) && (
          <CapaGrupo
            label={t('Bitácora de campo')} count={bitacora.entradas.length}
            visible={capas.bitacora}
            onToggleVisible={() => onCapas({ ...capas, bitacora: !capas.bitacora })}
            expanded={exp.bitacora} onExpand={() => tog('bitacora')}
          >
            {categoriasAnotadas(bitacora.entradas).map(cat => {
              const key = claveDeCategoria(cat);
              return (
                <CapaItem key={key}
                  visible={capas.bitacora && !subCapasOcultas.has(key)}
                  onToggle={() => onToggleSubCapa(key)}
                  label={t(CATEGORIAS_BITACORA[cat].etiqueta)}
                  swatch={<span className="text-sm leading-none">{ICONOS_BITACORA[cat]}</span>}
                />
              );
            })}
            <p className="pl-6 pr-3 pb-2 pt-1 text-[9px] text-ink-700/75 leading-relaxed">
              {bitacora.fallo ? (
                <>
                  {t('No se pudo leer lo que anotaste en este predio.')}{' '}
                  <button onClick={bitacora.releer} disabled={bitacora.leyendo} className="text-moss-700 underline">
                    {bitacora.leyendo ? t('Leyendo…') : t('Probar de nuevo')}
                  </button>
                </>
              ) : (
                <>
                  {t('Es para mirar: no sale en el plano que se exporta.')}{' '}
                  <a href="/bitacora" target="_blank" rel="noopener" className="text-moss-700 underline">
                    {t('Anotar o borrar')}
                  </a>
                </>
              )}
            </p>
          </CapaGrupo>
        )}
        </div>{/* /bitácora */}

        {/* ── Tus capas: carpetas de la Escala con TODO lo archivado ──
            Cada herramienta deja su salida en la carpeta que le toca (auto-archivado
            por tipo); podés reubicar cualquier capa arrastrándola a otra carpeta o
            con el desplegable. Doble clic en una capa = centrar en el mapa. */}
        <div {...makeDrag('dibujos')}>
        <div className="px-3 pt-2 pb-1 flex items-center gap-1.5">
          <Layers className="w-2.5 h-2.5 text-ink-700/40" />
          <p className="text-[8px] font-bold uppercase tracking-widest text-ink-700/75">{t('Tus capas')}</p>
        </div>
        {capasOrdenadas.map((capa, idx, arr) => {
          type Fila = { id: string; tipo: TipoElementoCapa; label: string; swatch: React.ReactNode; onRen: (n: string) => void; onDel: () => void; pt: { lat: number; lng: number } | null };
          const filas: Fila[] = [];
          // Dibujos
          dibujos.filter(d => folderEf(d.capaId, 'dibujo') === capa.id).forEach((d, i) => {
            // Este rótulo SÍ se traduce, al revés que el resto de los nombres
            // de la lista: no viene del proyecto, se calcula acá cada vez que
            // se dibuja la fila, y es lo que se muestra mientras el dibujo no
            // tiene nombre propio. Renombrar escribe lo que la persona tipea.
            const label = d.nombre || (
              d.tipo === 'linea'    ? t('Línea {n}', { n: i + 1 }) :
              d.tipo === 'poligono' ? t('Polígono {n}', { n: i + 1 }) :
              d.tipo === 'circulo'  ? t('Círculo {n}', { n: i + 1 }) :
              d.tipo === 'curva'    ? t('Curva {n}', { n: i + 1 }) :
              d.tipo === 'cota'     ? t('Cota {n}', { n: i + 1 }) :
              d.tipo === 'texto'    ? `"${d.texto.slice(0, 12)}"` :
              t('Dibujo {n}', { n: i + 1 }));
            const swatch = d.tipo === 'linea' || d.tipo === 'curva' || d.tipo === 'cota'
              ? <span className="w-5 h-0 border-t-2 shrink-0" style={{ borderColor: d.color }} />
              : d.tipo === 'texto'
              ? <span className="text-[11px] font-bold leading-none px-0.5" style={{ color: d.color }}>T</span>
              : <span className="w-3 h-3 rounded-sm shrink-0 border" style={{ background: d.color + '44', borderColor: d.color }} />;
            const pt = ('lat' in d && d.lat != null) ? { lat: d.lat, lng: d.lng }
              : ('vertices' in d && d.vertices[0]) ? d.vertices[0] : null;
            filas.push({ id: d.id, tipo: 'dibujo', label, swatch, onRen: n => onRenombrarDibujo(d.id, n), onDel: () => onEliminarDibujo(d.id), pt });
          });
          // Caminos (manuales)
          caminosManuales.filter(c => folderEf(c.capaId, 'camino') === capa.id).forEach(c => {
            filas.push({ id: c.id, tipo: 'camino', label: c.nombre, swatch: <span className="w-5 h-0 border-t-2 shrink-0" style={{ borderColor: c.color }} />, onRen: n => onRenombrarCamino(c.id, n), onDel: () => onEliminarCamino(c.id), pt: c.vertices[0] ?? null });
          });
          // Aguadas / represas / swales
          aguadasLayer.filter(a => folderEf(a.capaId, 'aguada') === capa.id).forEach(a => {
            const swatch = a.tipo === 'represa'
              ? <span className="text-sm leading-none">🏊</span>
              : <span className="w-5 h-0 border-t-2 border-dashed shrink-0" style={{ borderColor: a.tipo === 'swale' ? '#26A69A' : '#66BB6A' }} />;
            const pt = (a.lat != null && a.lng != null) ? { lat: a.lat, lng: a.lng } : (a.vertices?.[0] ?? null);
            filas.push({ id: a.id, tipo: 'aguada', label: a.nombre, swatch, onRen: n => onRenombrarAguada(a.id, n), onDel: () => onEliminarAguada(a.id), pt });
          });
          // Cuencas archivadas: cada una es una capa con su ficha, no sólo un
          // contorno. El label lleva el área para poder distinguirlas de un vistazo.
          cuencasGuardadas.filter(g => folderEf(g.capaId, 'cuenca') === capa.id).forEach(g => {
            filas.push({
              id: g.id, tipo: 'cuenca',
              label: t('{nombre} · {area} ha', { nombre: g.nombre, area: g.cuenca.area_ha }),
              swatch: <span className="w-3 h-3 rounded-sm shrink-0 border" style={{ background: `${g.color}44`, borderColor: g.color }} />,
              onRen: n => onRenombrarCuenca(g.id, n),
              onDel: () => onEliminarCuenca(g.id),
              pt: g.cuenca.outlet,
            });
          });
          // Zonas
          zonas.filter(z => folderEf(z.capaId, 'zona') === capa.id).forEach(z => {
            filas.push({ id: z.id, tipo: 'zona', label: z.nombre, swatch: <span className="w-3 h-3 rounded-sm shrink-0" style={{ background: z.color ?? CATEGORIAS_ZONA[z.categoria].color }} />, onRen: n => onRenombrarZona(z.id, n), onDel: () => onEliminarZona(z.id), pt: z.vertices[0] ?? null });
          });
          // Sectores
          sectores.filter(s => folderEf(s.capaId, 'sector') === capa.id).forEach(s => {
            filas.push({ id: s.id, tipo: 'sector', label: s.nombre, swatch: <span className="w-3 h-3 rounded-sm shrink-0 border border-dashed" style={{ borderColor: s.color ?? TIPOS_SECTOR[s.tipo].color, background: `${s.color ?? TIPOS_SECTOR[s.tipo].color}22` }} />, onRen: n => onRenombrarSector(s.id, n), onDel: () => onEliminarSector(s.id), pt: s.vertices[0] ?? null });
          });
          // Pines (manuales)
          pinesManuales.filter(p => folderEf(p.capaId, 'pin') === capa.id).forEach(p => {
            filas.push({ id: p.id, tipo: 'pin', label: p.nombre, swatch: <span className="text-sm leading-none">{p.icono}</span>, onRen: n => onRenombrarPin(p.id, n), onDel: () => onEliminarPin(p.id), pt: { lat: p.lat, lng: p.lng } });
          });
          // Overlays de análisis vinculados a esta carpeta
          const overlaysDeCarpeta = OVERLAYS_LINKABLES.filter(o => overlayFolder[o.key] === capa.id);

          return (
            <div key={capa.id} {...dropEnCarpeta(capa.id)} className={dropCapa === capa.id ? 'ring-2 ring-inset ring-moss-500/60 bg-moss-500/5' : ''}>
              <CapaUsuarioGrupo
                capa={capa}
                count={filas.length + overlaysDeCarpeta.length}
                visible={!capasOcultas.has(capa.id)}
                activa={capaActivaId === capa.id}
                esDefault={capa.id === CAPA_DEFAULT_ID}
                aislada={aislado === capa.id}
                onAislar={() => onAislarCarpeta(capa.id)}
                puedeSubir={idx > 0}
                puedeBajar={idx < arr.length - 1}
                onSubir={() => onReordenarCapa(capa.id, -1)}
                onBajar={() => onReordenarCapa(capa.id, 1)}
                onColor={color => onColorCapa(capa.id, color)}
                onToggleVisible={() => onToggleCapaOculta(capa.id)}
                onActivar={() => onSetCapaActiva(capa.id)}
                onRenombrar={nombre => onRenombrarCapa(capa.id, nombre)}
                onEliminar={() => onEliminarCapa(capa.id)}
              >
                {filas.map(fila => (
                  <div key={fila.id} {...dragFila(fila.tipo, fila.id)}
                    onDoubleClick={() => { if (fila.pt) onFlyTo(fila.pt.lat, fila.pt.lng); }}
                    title={t('Doble clic: centrar en el mapa · arrastrar: mover de carpeta')}
                    className="cursor-grab active:cursor-grabbing"
                  >
                    <CapaItem
                      visible={!ocultosIds.has(fila.id) && !capasOcultas.has(capa.id) && masterVisible[fila.tipo]}
                      onToggle={() => onToggle(fila.id)}
                      label={fila.label}
                      swatch={fila.swatch}
                      onRenombrar={fila.onRen}
                      onEliminar={fila.onDel}
                      extraSiempre={
                        <select
                          value={capa.id}
                          onChange={e => onMoverElemento(fila.tipo, fila.id, e.target.value)}
                          title={t('Mover a otra carpeta')}
                          className="shrink-0 text-[8px] bg-bone-50 border border-bone-200 rounded px-0.5 py-0 max-w-[56px] text-ink-700/75 focus:outline-none cursor-pointer"
                          onClick={e => e.stopPropagation()}
                          onMouseDown={e => e.stopPropagation()}
                        >
                          {capasOrdenadas.map(c => (
                            <option key={c.id} value={c.id}>{nombreDeCapa(c, t)}</option>
                          ))}
                        </select>
                      }
                    />
                  </div>
                ))}
                {/* Overlays de análisis archivados en esta carpeta (acceso; los
                    controles finos siguen en "Análisis del mapa") */}
                {overlaysDeCarpeta.map(o => (
                  <div key={`ov-${o.key}`} className="flex items-center gap-2 pl-7 pr-2 py-1 hover:bg-bone-100">
                    <button
                      onClick={() => o.disponible && toggleOverlayLink(o)}
                      disabled={!o.disponible}
                      title={o.disponible ? (capas[o.flag] ? t('Ocultar') : t('Mostrar')) : t('Calculá esta capa primero')}
                      className={`shrink-0 transition-colors disabled:opacity-30 ${capas[o.flag] ? 'text-moss-700' : 'text-ink-700/25'}`}
                    >
                      {capas[o.flag] ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                    </button>
                    <span className="shrink-0">{o.icon}</span>
                    <span className="flex-1 text-[10px] text-ink-800 truncate min-w-0">
                      {o.label}<span className="text-ink-700/30"> {t('· análisis')}</span>
                    </span>
                    <select
                      value={capa.id}
                      onChange={e => e.target.value === '__analisis__' ? desvincularOverlay(o.key) : setOverlayFolder(prev => ({ ...prev, [o.key]: e.target.value }))}
                      title={t('Mover a otra carpeta o devolver al análisis')}
                      className="shrink-0 text-[8px] bg-bone-50 border border-bone-200 rounded px-0.5 py-0 max-w-[56px] text-ink-700/75 focus:outline-none cursor-pointer"
                      onClick={e => e.stopPropagation()}
                      onMouseDown={e => e.stopPropagation()}
                    >
                      <option value="__analisis__">{t('Análisis')}</option>
                      {capasOrdenadas.map(c => (
                        <option key={c.id} value={c.id}>{nombreDeCapa(c, t)}</option>
                      ))}
                    </select>
                    <button onClick={() => desvincularOverlay(o.key)} title={t('Sacar de la carpeta (vuelve al análisis)')} className="shrink-0 text-ink-700/20 hover:text-clay-500 transition-colors">
                      <X className="w-2.5 h-2.5" />
                    </button>
                  </div>
                ))}
                {filas.length === 0 && overlaysDeCarpeta.length === 0 && (
                  <p className="pl-7 pr-3 py-1 text-[9px] text-ink-700/75 italic">{t('Carpeta vacía · soltá una capa o un análisis acá')}</p>
                )}
              </CapaUsuarioGrupo>
            </div>
          );
        })}

        {/* ── Nueva capa + plantilla ── */}
        <div className="px-2 py-1.5 border-b border-bone-100 space-y-1">
          <button
            onClick={onCrearCapa}
            className="w-full flex items-center justify-center gap-1 py-1 rounded text-[9px] text-moss-700 hover:bg-bone-100 transition-colors border border-dashed border-bone-200 font-semibold"
          >
            {t('+ Nueva carpeta')}
          </button>
          {!escalaCompleta && (
            <button
              onClick={onCargarPlantillaKeyline}
              // Los ocho nombres van en castellano adentro de la clave, y
              // no es un olvido: son los nombres con los que las carpetas
              // quedan escritas en el proyecto. El aviso dice cómo van a
              // llamarse de verdad.
              title={t('Crea las 8 carpetas en orden de permanencia: Clima, Geografía, Agua, Accesos, Sistemas, Estructuras, Subdivisiones, Suelo')}
              className="w-full flex items-center justify-center gap-1 py-1 rounded text-[9px] text-water-700 hover:bg-water-500/5 transition-colors border border-dashed border-water-500/30 font-semibold"
            >
              {t('+ Restaurar carpetas de la Escala')}
            </button>
          )}
        </div>
        </div>{/* /dibujos */}

        {/* ── Arco Solar ── */}
        <div {...makeDrag('arcSolar')}>
        {datosArcoSolar && (
          <CapaGrupo
            label={t('Arco Solar')}
            visible={capas.arcSolar}
            onToggleVisible={() => onCapas({ ...capas, arcSolar: !capas.arcSolar })}
            expanded={exp.arcSolar} onExpand={() => tog('arcSolar')}
          >
            {datosArcoSolar.arcos.map(arco => (
              <div key={arco.fecha} className="flex items-center gap-2 pl-6 pr-3 py-1">
                <span className="w-5 h-0 border-t-2 shrink-0" style={{ borderColor: arco.color }} />
                {/* El rótulo lo arma `lib/estaciones.ts` concatenando
                    «Solsticio de» + la estación + la fecha, así que todavía no
                    puede ser una clave: hay que partirlo en oraciones enteras
                    primero, y lo dibujan también `vectorLayers` e `iconos`.
                    La cañería queda puesta; el catálogo viene con esa
                    rebanada. */}
                <span className="text-[10px] text-ink-700/75 leading-tight">{t(arco.label)}</span>
              </div>
            ))}
            <div className="px-3 pb-2 pt-1">
              <p className="text-[9px] text-ink-700/75 leading-tight">
                {t('Radio: {radio} m · Centro: {lat}°', { radio: datosArcoSolar.radio_m, lat: datosArcoSolar.centro.lat.toFixed(4) })}
              </p>
            </div>
          </CapaGrupo>
        )}
        </div>{/* /arcSolar */}
      </div>
    </div>
  );
}


// ─── Filas del panel de capas ───────────────────────────────────────────────
function CapaGrupo({ label, count, visible, onToggleVisible, expanded, onExpand, children }: {
  label: string; count?: number; visible: boolean;
  onToggleVisible: () => void; expanded: boolean; onExpand: () => void;
  children: React.ReactNode;
}) {
  const t = useTextos();
  return (
    <div className="border-b border-bone-100">
      <div className="flex items-center gap-1 px-2 py-1.5 hover:bg-bone-100 select-none">
        <button
          onClick={e => { e.stopPropagation(); onToggleVisible(); }}
          className={`shrink-0 transition-colors ${visible ? 'text-moss-700' : 'text-ink-700/45'}`}
          title={visible ? t('Ocultar grupo') : t('Mostrar grupo')}
        >
          {visible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
        </button>
        <button onClick={onExpand} className="flex-1 flex items-center gap-1 min-w-0">
          <ChevronRight className={`w-2.5 h-2.5 text-ink-700/30 shrink-0 transition-transform ${expanded ? 'rotate-90' : ''}`} />
          <span className="text-[10px] font-semibold text-ink-800 uppercase tracking-wider truncate">{label}</span>
          {count != null && count > 0 && (
            <span className="text-[8px] bg-bone-200 text-ink-700/75 px-1 py-0.5 rounded-full shrink-0">{count}</span>
          )}
        </button>
        <span title={t('Arrastrar para reordenar')} className="shrink-0 cursor-grab"><GripVertical className="w-3 h-3 text-ink-700/35" /></span>
      </div>
      {expanded && <div>{children}</div>}
    </div>
  );
}

function CapaItem({ visible, onToggle, label, swatch, onRenombrar, onEliminar, extra, extraSiempre }: {
  visible: boolean; onToggle: () => void; label: string; swatch?: React.ReactNode;
  onRenombrar?: (nombre: string) => void;
  onEliminar?: () => void;
  extra?: React.ReactNode;
  extraSiempre?: React.ReactNode;
}) {
  const t = useTextos();
  const [editando, setEditando] = useState(false);
  const [nombre, setNombre] = useState(label);
  useEffect(() => setNombre(label), [label]);

  return (
    <div className="flex items-center gap-1.5 pl-6 pr-3 py-1 hover:bg-bone-100 group">
      <button onClick={onToggle} className={`shrink-0 transition-colors ${visible ? 'text-moss-600' : 'text-ink-700/45'}`}>
        {visible ? <Eye className="w-2.5 h-2.5" /> : <EyeOff className="w-2.5 h-2.5" />}
      </button>
      {swatch && <span className="shrink-0 flex items-center">{swatch}</span>}
      {editando ? (
        <input
          autoFocus
          value={nombre}
          onChange={e => setNombre(e.target.value)}
          onBlur={() => { setEditando(false); if (nombre !== label) onRenombrar?.(nombre); }}
          onKeyDown={e => {
            // El mismo resguardo que el `onBlur`, que no estaba: con Enter sin
            // haber tocado nada, el rótulo que se ve se guardaba como nombre.
            // Para un dibujo sin nombre eso convierte un rótulo calculado
            // —«Línea 3»— en un nombre del proyecto, y en otro idioma el
            // proyecto terminaba con los nombres mezclados.
            if (e.key === 'Enter') { setEditando(false); if (nombre !== label) onRenombrar?.(nombre); }
            if (e.key === 'Escape') { setEditando(false); setNombre(label); }
          }}
          className="flex-1 text-[10px] bg-white border border-moss-300 rounded px-1 py-0.5 focus:outline-none min-w-0"
        />
      ) : (
        <span
          className={`flex-1 text-[10px] truncate leading-tight min-w-0 ${visible ? 'text-ink-800' : 'text-ink-700/75'}`}
          onDoubleClick={() => onRenombrar && setEditando(true)}
          title={onRenombrar ? t('Doble clic para renombrar') : undefined}
        >{label}</span>
      )}
      {extraSiempre && !editando && <span className="shrink-0">{extraSiempre}</span>}
      {extra && !editando && <span className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">{extra}</span>}
      {onEliminar && !editando && (
        <button onClick={onEliminar} className="shrink-0 text-ink-700/35 hover:text-clay-500 transition-colors">
          <Trash2 className="w-2.5 h-2.5" />
        </button>
      )}
    </div>
  );
}

// ─── Grupo de capa de usuario (dibujos) ──────────────────────────────────────

function CapaUsuarioGrupo({ capa, count, visible, activa, esDefault, aislada, onAislar, puedeSubir, puedeBajar, onSubir, onBajar, onColor, onToggleVisible, onActivar, onRenombrar, onEliminar, children }: {
  capa: CapaUsuario; count: number; visible: boolean; activa: boolean; esDefault: boolean;
  aislada: boolean; onAislar: () => void;
  puedeSubir: boolean; puedeBajar: boolean;
  onSubir: () => void; onBajar: () => void; onColor: (color: string) => void;
  onToggleVisible: () => void; onActivar: () => void;
  onRenombrar: (nombre: string) => void; onEliminar: () => void;
  children: React.ReactNode;
}) {
  const t = useTextos();
  const [expanded, setExpanded] = useState(true);
  const [editando, setEditando] = useState(false);
  const rotulo = nombreDeCapa(capa, t);
  const [nombre, setNombre]     = useState(rotulo);
  useEffect(() => setNombre(rotulo), [rotulo]);

  return (
    <div className="border-b border-bone-100">
      <div className="flex items-center gap-1 px-2 py-1.5 hover:bg-bone-100 select-none">
        <button
          onClick={e => { e.stopPropagation(); onToggleVisible(); }}
          className={`shrink-0 transition-colors ${visible ? 'text-moss-700' : 'text-ink-700/20'}`}
          title={visible ? t('Ocultar capa') : t('Mostrar capa')}
        >
          {visible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
        </button>
        <button
          onClick={e => { e.stopPropagation(); onActivar(); }}
          title={activa ? t('Capa activa (los nuevos dibujos van acá)') : t('Hacer capa activa')}
          className="shrink-0 w-3 h-3 flex items-center justify-center"
        >
          <span className={`w-2 h-2 rounded-full transition-colors ${activa ? 'bg-sun-500 ring-1 ring-sun-600' : 'border border-bone-300 bg-white hover:border-sun-500'}`} />
        </button>
        {editando ? (
          <input
            autoFocus
            value={nombre}
            onChange={e => setNombre(e.target.value)}
            onBlur={() => { setEditando(false); if (nombre !== rotulo) onRenombrar(nombre); }}
            onKeyDown={e => {
              // Igual que arriba: el resguardo del `onBlur` también acá.
              if (e.key === 'Enter') { setEditando(false); if (nombre !== rotulo) onRenombrar(nombre); }
              if (e.key === 'Escape') { setEditando(false); setNombre(rotulo); }
            }}
            className="flex-1 text-[10px] bg-white border border-moss-300 rounded px-1 py-0.5 focus:outline-none min-w-0 font-semibold uppercase tracking-wider"
          />
        ) : (
          <button onClick={() => setExpanded(p => !p)} className="flex-1 flex items-center gap-1 min-w-0">
            <ChevronRight className={`w-2.5 h-2.5 text-ink-700/30 shrink-0 transition-transform ${expanded ? 'rotate-90' : ''}`} />
            <span
              className="text-[10px] font-semibold text-ink-800 uppercase tracking-wider truncate"
              onDoubleClick={e => { e.stopPropagation(); setEditando(true); }}
              title={t('Doble clic para renombrar')}
            >{rotulo}</span>
            {count > 0 && (
              <span className="text-[8px] bg-bone-200 text-ink-700/75 px-1 py-0.5 rounded-full shrink-0">{count}</span>
            )}
          </button>
        )}
        {!editando && (
          <>
            {/* Color de la capa */}
            <label className="shrink-0 w-3.5 h-3.5 rounded-sm border border-bone-300 cursor-pointer relative overflow-hidden" title={t('Color de la capa (recolorea sus dibujos)')} style={{ background: capa.color ?? 'repeating-linear-gradient(45deg,#ddd,#ddd 2px,#fff 2px,#fff 4px)' }}>
              <input type="color" value={capa.color ?? '#3A5A40'} onChange={e => onColor(e.target.value)} onClick={e => e.stopPropagation()} className="absolute inset-0 opacity-0 cursor-pointer" />
            </label>
            {/* Aislar (solo): ver sólo esta carpeta */}
            <button
              onClick={e => { e.stopPropagation(); onAislar(); }}
              title={aislada ? t('Mostrar todas las carpetas') : t('Aislar: ver sólo esta carpeta')}
              className={`shrink-0 transition-colors ${aislada ? 'text-moss-700' : 'text-ink-700/25 hover:text-moss-700'}`}
            >
              <Target className="w-2.5 h-2.5" />
            </button>
            {/* Reordenar */}
            <button onClick={e => { e.stopPropagation(); onSubir(); }} disabled={!puedeSubir} title={t('Subir capa')} className="shrink-0 text-ink-700/75 hover:text-ink-700 disabled:opacity-20 leading-none text-[9px]">▲</button>
            <button onClick={e => { e.stopPropagation(); onBajar(); }} disabled={!puedeBajar} title={t('Bajar capa')} className="shrink-0 text-ink-700/75 hover:text-ink-700 disabled:opacity-20 leading-none text-[9px]">▼</button>
          </>
        )}
        {!esDefault && !editando && (
          <button onClick={onEliminar} title={t('Eliminar capa (los dibujos pasan a la capa principal)')}
            className="shrink-0 text-ink-700/15 hover:text-clay-500 transition-colors">
            <Trash2 className="w-2.5 h-2.5" />
          </button>
        )}
      </div>
      {expanded && <div>{children}</div>}
    </div>
  );
}


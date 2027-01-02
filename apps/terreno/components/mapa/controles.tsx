'use client';

import { formatearDecimales } from '@arteytierra/i18n/numeros';
import { useLocale, useTextos } from '@/lib/contextoIdioma';
import { useState, useEffect, useRef } from 'react';
import { Trash2, Mountain, X, PenLine, FileDown, FileUp, ImagePlus } from 'lucide-react';
import { decimalAGMS, parsearDecimal } from '@/lib/coordenadas';
import { leerNumeroEscrito } from '@arteytierra/i18n/numeroEscrito';
import { ICONOS_PIN, paraMirar, type Pin } from '@/lib/pines';
import type { OverlayImagen } from '../MapLeaflet';
import type { Mojon } from '@/lib/types';

/**
 * Los controles chicos de /mapa: la barra de estado de abajo (estilo CAD), la
 * entrada por coordenadas y las filas de mojón, pin y exportación.
 *
 * Todos son de dibujo —reciben lo que muestran y avisan lo que el usuario
 * hizo—, así que salieron de MapaTerrenoApp sin tocarles una línea.
 */

// ─── Ítem del menú Exportar ───────────────────────────────────────────────────
export function ExportItem({ icon, label, onClick }: { icon: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="w-full flex items-center gap-2 px-3 py-1.5 text-xs text-ink-700 hover:bg-bone-50 transition-colors text-left">
      <span className="text-ink-700/50 shrink-0">{icon}</span>{label}
    </button>
  );
}

// ─── Fila de mojón ────────────────────────────────────────────────────────────

export function MojonItem({ mojon, seleccionado, onSelect, onDelete }: {
  mojon: Mojon; seleccionado: boolean; onSelect: () => void; onDelete: () => void;
}) {
  return (
    <div onClick={onSelect} className={`flex items-center gap-2.5 px-3 py-2 rounded-xl border cursor-pointer transition-all ${seleccionado ? 'bg-moss-100 border-moss-300' : 'bg-white border-bone-200 hover:border-moss-200'}`}>
      <span className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${seleccionado ? 'bg-sun-500 text-ink-950' : 'bg-moss-700 text-bone-50'}`}>
        {mojon.numero}
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-mono text-ink-700 leading-none truncate">{decimalAGMS(mojon.lat, true)} {decimalAGMS(mojon.lng, false)}</p>
        <p className="text-xs font-mono text-ink-700/50 leading-none mt-0.5 truncate">{mojon.lat.toFixed(5)}, {mojon.lng.toFixed(5)}</p>
      </div>
      <button onClick={e => { e.stopPropagation(); onDelete(); }} className="shrink-0 text-ink-700/25 hover:text-danger-500 transition-colors">
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

// ─── Fila de pin ──────────────────────────────────────────────────────────────

/**
 * La latitud o la longitud de un pin, corregida a mano.
 *
 * Se aplica al salir del campo o con Enter, y no tecla por tecla: a medio
 * escribir, -31.42 es la latitud -3 y el pin cruzaría el mapa. Va con punto en
 * todos los idiomas, que es como se pega en cualquier otro mapa.
 *
 * No es un `<input type="number">` porque ahí no se podía corregir: un signo menos
 * solo no es un número, React reponía el valor de antes y lo tipeado quedaba
 * pegado atrás («-31.423453155555»).
 */
function CampoGrados({ valor, rotulo, className, alAplicar }: {
  valor: string; rotulo: string; className: string; alAplicar: (texto: string) => void;
}) {
  const [texto, setTexto] = useState<string | null>(null);
  return (
    // Sin `inputMode="decimal"`: el teclado decimal del iPhone no trae el signo menos.
    <input type="text" autoComplete="off" title={rotulo} aria-label={rotulo} className={className}
      value={texto ?? valor}
      onChange={e => setTexto(e.target.value)}
      onBlur={() => { if (texto !== null) alAplicar(texto); setTexto(null); }}
      onKeyDown={e => { if (e.key === 'Enter') e.currentTarget.blur(); }}
    />
  );
}

export function PinItem({ pin, editando, onEdit, onUpdate, onDelete }: {
  pin: Pin; editando: boolean; onEdit: () => void;
  onUpdate: (campo: Partial<Pin>) => void; onDelete: () => void;
}) {
  const t = useTextos();
  const inputCls = 'w-full px-2 py-1.5 rounded-md border border-bone-200 bg-white text-ink-950 text-xs focus:outline-none focus:ring-2 focus:ring-moss-500/30 focus:border-moss-500 transition-colors';
  // Si lo escrito no es un punto del planeta, el pin se queda donde está.
  const mover = (lat: string, lng: string) => {
    const punto = parsearDecimal(lat, lng);
    if (punto) onUpdate(punto);
  };
  return (
    <div className="bg-white rounded-xl border border-bone-200 overflow-hidden">
      <div className="flex items-center gap-2 p-2.5">
        <span className="text-base leading-none">{pin.icono}</span>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-ink-900 truncate">{pin.nombre}</p>
          <p className="text-[9px] font-mono text-ink-700/75">{pin.lat.toFixed(5)}, {pin.lng.toFixed(5)}</p>
        </div>
        <button onClick={onEdit} className="shrink-0 text-ink-700/30 hover:text-moss-700 transition-colors">
          <PenLine className="w-3.5 h-3.5" />
        </button>
        <button onClick={onDelete} className="shrink-0 text-ink-700/30 hover:text-clay-500 transition-colors">
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
      {editando && (
        <div className="border-t border-bone-200 p-2.5 space-y-2">
          <div>
            <label className="block text-[10px] text-ink-700/60 mb-1">{t('Nombre')}</label>
            <input className={inputCls} value={pin.nombre} onChange={e => onUpdate({ nombre: e.target.value })} />
          </div>
          <div>
            <label className="block text-[10px] text-ink-700/60 mb-1">{t('Ícono')}</label>
            <div className="flex flex-wrap gap-1">
              {ICONOS_PIN.map(ic => (
                <button key={ic} onClick={() => onUpdate({ icono: ic })}
                  className={`text-base px-1.5 py-0.5 rounded transition-colors ${pin.icono === ic ? 'bg-moss-100 ring-1 ring-moss-400' : 'hover:bg-bone-100'}`}>
                  {ic}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-[10px] text-ink-700/60 mb-1">{t('Color del marcador')}</label>
            <div className="flex items-center gap-2">
              <input type="color" value={pin.color} onChange={e => onUpdate({ color: e.target.value })} className="w-8 h-8 rounded cursor-pointer border border-bone-200 p-0.5" />
              <span className="text-[10px] font-mono text-ink-700/50">{pin.color}</span>
            </div>
          </div>
          <div>
            <label className="block text-[10px] text-ink-700/60 mb-1">{t('Notas')}</label>
            <textarea className={inputCls + ' resize-none'} rows={2} value={pin.notas} onChange={e => onUpdate({ notas: e.target.value })} />
          </div>
          <label className="flex items-start gap-2 text-[11px] leading-snug text-ink-700">
            <input type="checkbox" className="mt-0.5" checked={!!pin.mirar} onChange={e => onUpdate({ mirar: e.target.checked ? paraMirar('otro') : undefined })} />
            {t('Ir a verlo después de la lluvia. Queda en la bitácora hasta que anotes algo ahí.')}
          </label>
          <div>
            <label className="block text-[10px] text-ink-700/60 mb-1">{t('Coordenadas')}</label>
            <div className="flex gap-1">
              <CampoGrados valor={pin.lat.toFixed(6)} rotulo={t('Latitud')} className={inputCls + ' w-1/2'}
                alAplicar={lat => mover(lat, String(pin.lng))} />
              <CampoGrados valor={pin.lng.toFixed(6)} rotulo={t('Longitud')} className={inputCls + ' w-1/2'}
                alAplicar={lng => mover(String(pin.lat), lng)} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Elegir la rampa de color de un shader.
 *
 * Muestra el degradé de cada opción en vez de sólo su nombre: la pregunta que se
 * está contestando es «¿cómo se va a ver?», y un nombre no la contesta. La nota
 * de cada paleta va como `title`, para el caso en que dos se parezcan de lejos.
 */

// ─── Entrada por coordenadas relativas (distancia<azimut) ──────────────────────
function EntradaCoordenada({ onEnviar }: { onEnviar: (distM: number, azDeg: number | null) => boolean }) {
  const locale = useLocale();
  const t = useTextos();
  const [valor, setValor] = useState('');
  const [error, setError] = useState(false);

  const enviar = () => {
    const txt = valor.trim();
    // Con ángulo: "20<90", "20 90", "20@90"  ·  Solo largo: "20" (usa dirección del cursor)
    // El largo puede traer miles; el ángulo no, y «45.125» son 45 grados y pico.
    const conAng = txt.match(/^([\d.,]+)\s*[<@ ]\s*(-?\d+(?:[.,]\d+)?)$/);
    const soloLargo = txt.match(/^([\d.,]+)$/);
    let dist: number | null, az: number | null;
    if (conAng) { dist = leerNumeroEscrito(conAng[1]!, locale); az = parseFloat(conAng[2]!.replace(',', '.')); }
    else if (soloLargo) { dist = leerNumeroEscrito(soloLargo[1]!, locale); az = null; }
    else { setError(true); return; }
    if (dist === null || dist <= 0) { setError(true); return; }
    const ok = onEnviar(dist, az);
    if (ok) { setValor(''); setError(false); } else { setError(true); }
  };

  return (
    <div className="flex items-center gap-1.5" style={{ pointerEvents: 'auto' }}>
      <span className="text-[10px] text-bone-50/50 font-mono" title={t('Escribí el largo en metros (usa la dirección del cursor) o largo<ángulo')}>m / m&lt;°</span>
      <input
        value={valor}
        onChange={e => { setValor(e.target.value); setError(false); }}
        onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); enviar(); } e.stopPropagation(); }}
        placeholder={t('20 · 20<90')}
        className={`w-24 text-[11px] font-mono bg-white/95 rounded px-2 py-0.5 text-ink-900 focus:outline-none ${error ? 'ring-1 ring-clay-500' : ''}`}
      />
      <button onClick={enviar} className="text-[10px] font-semibold text-bone-50 bg-moss-700 hover:bg-moss-600 rounded px-2 py-0.5 transition-colors">
        {t('+punto')}
      </button>
    </div>
  );
}

// ─── Coordenadas del cursor (lee un ref por rAF → aísla los re-renders) ─────────
function CursorCoords({ cursorRef }: { cursorRef: React.RefObject<{ lat: number; lng: number } | null> }) {
  const t = useTextos();
  const [pos, setPos] = useState<{ lat: number; lng: number } | null>(null);
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const c = cursorRef.current;
      setPos(prev => {
        if (!c) return prev;
        if (prev && Math.abs(prev.lat - c.lat) < 1e-7 && Math.abs(prev.lng - c.lng) < 1e-7) return prev;
        return { lat: c.lat, lng: c.lng };
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [cursorRef]);
  return (
    <span className="tabular-nums whitespace-nowrap" title={t('Coordenadas del cursor')}>
      {pos ? `${pos.lat.toFixed(5)}, ${pos.lng.toFixed(5)}` : '—, —'}
    </span>
  );
}

// ─── Barra de estado inferior (estilo CAD) ──────────────────────────────────────
export function BarraEstado({
  cursorRef, escala, snapActivo, orthoActivo, onToggleSnap, onToggleOrtho,
  modoLabel, modoEnReposo, entradaActiva, onEntradaCoord, areaHa, nMojones,
  onExportarDXF, onImportarDXF, overlay, onCargarImagen, onCargarGeoTIFF, onOpacidadOverlay, onQuitarOverlay,
  onCargarDEM, onQuitarDEM, demCargado,
  onAbrirPaleta, onAbrirAyuda,
}: {
  cursorRef:        React.RefObject<{ lat: number; lng: number } | null>;
  escala:           { metros: number; pixeles: number; label: string };
  snapActivo:       boolean;
  orthoActivo:      boolean;
  onToggleSnap:     () => void;
  onToggleOrtho:    () => void;
  modoLabel:        string;
  /** Si el mapa no espera ningún clic. Antes se deducía comparando `modoLabel`
   *  con la palabra «Listo», que es inferir el estado del texto que se muestra:
   *  traducido, el rótulo deja de coincidir y el punto late con el mapa
   *  quieto. */
  modoEnReposo:     boolean;
  entradaActiva:    boolean;
  onEntradaCoord:   (distM: number, azDeg: number | null) => boolean;
  areaHa:           number | null;
  nMojones:         number;
  onExportarDXF:    () => void;
  onImportarDXF:    (file: File) => void;
  overlay:          OverlayImagen | null;
  onCargarImagen:   (file: File) => void;
  onCargarGeoTIFF:  (file: File) => void;
  onOpacidadOverlay:(op: number) => void;
  onQuitarOverlay:  () => void;
  onCargarDEM:      (file: File) => void;
  onQuitarDEM:      () => void;
  demCargado:       boolean;
  onAbrirPaleta:    () => void;
  onAbrirAyuda:     () => void;
}) {
  const locale = useLocale();
  const t = useTextos();
  const [cadOpen, setCadOpen] = useState(false);
  const tog = 'flex items-center gap-1 px-2 h-5 rounded text-[10px] font-bold tracking-wide transition-colors';

  return (
    <footer className="relative flex items-center gap-2.5 h-7 px-3 bg-ink-950 text-bone-50/75 text-[11px] font-mono shrink-0 border-t border-ink-800 z-[1200] no-print">
      {/* Modo activo */}
      <span className="flex items-center gap-1.5 min-w-0">
        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${modoEnReposo ? 'bg-bone-50/30' : 'bg-moss-400 animate-pulse'}`} />
        <span className="truncate text-bone-50/90">{modoLabel}</span>
      </span>

      <span className="w-px h-3.5 bg-ink-700" />

      {/* SNAP / ORTO */}
      <button onClick={onToggleSnap} title={t('Snap a puntos (F3)')}
        className={`${tog} ${snapActivo ? 'bg-moss-700 text-bone-50' : 'text-bone-50/40 hover:bg-ink-800'}`}>
        SNAP
      </button>
      <button onClick={onToggleOrtho} title={t('Modo ortogonal 90° (F8)')}
        className={`${tog} ${orthoActivo ? 'bg-moss-700 text-bone-50' : 'text-bone-50/40 hover:bg-ink-800'}`}>
        {t('ORTO')}
      </button>

      {/* Entrada dinámica de medidas (solo dibujando/midiendo) */}
      {entradaActiva && (
        <>
          <span className="w-px h-3.5 bg-ink-700" />
          <EntradaCoordenada onEnviar={onEntradaCoord} />
        </>
      )}

      <div className="flex-1" />

      {/* Resumen del predio */}
      {nMojones > 0 && (
        <span className="hidden sm:inline text-bone-50/55 whitespace-nowrap">
          {/* La palabra entera y no un sufijo: el plural de «mojón» mueve el
              acento y lo pierde, así que pegarle «es» imprimía «4 mojónes».
              Y la superficie con coma, que es el separador decimal de acá. */}
          {nMojones === 1
            ? t('1 mojón{area}', { area: areaHa ? t(' · {ha} ha', { ha: formatearDecimales(areaHa, 2, locale) }) : '' })
            : t('{cuantos} mojones{area}', {
                cuantos: nMojones,
                area: areaHa ? t(' · {ha} ha', { ha: formatearDecimales(areaHa, 2, locale) }) : '',
              })}
        </span>
      )}
      <span className="w-px h-3.5 bg-ink-700 hidden sm:inline-block" />

      {/* Coordenadas del cursor */}
      <CursorCoords cursorRef={cursorRef} />

      <span className="w-px h-3.5 bg-ink-700" />

      {/* Escala */}
      <span className="flex items-center gap-1.5 whitespace-nowrap" title={t('Escala gráfica aproximada')}>
        <span className="inline-block border-l-2 border-r-2 border-b-2 border-bone-50/60 h-1.5" style={{ width: Math.min(escala.pixeles, 60) }} />
        {escala.label}
      </span>

      <span className="w-px h-3.5 bg-ink-700" />

      {/* Paleta de comandos + ayuda */}
      <button onClick={onAbrirPaleta} title={t('Paleta de comandos (Ctrl+K)')}
        className={`${tog} text-bone-50/55 hover:bg-ink-800`}>
        ⌘K
      </button>
      <button onClick={onAbrirAyuda} title={t('Atajos de teclado (?)')}
        className={`${tog} text-bone-50/55 hover:bg-ink-800`}>
        ?
      </button>

      <span className="w-px h-3.5 bg-ink-700" />

      {/* Archivo CAD / plano (popover) */}
      <div className="relative">
        <button onClick={() => setCadOpen(o => !o)} title={t('Archivo CAD / plano de referencia')}
          className={`${tog} ${cadOpen || overlay ? 'bg-ink-700 text-bone-50' : 'text-bone-50/55 hover:bg-ink-800'}`}>
          <FileDown className="w-3 h-3" /> CAD
        </button>
        {cadOpen && (
          <>
            <div className="fixed inset-0 z-[1250]" onClick={() => setCadOpen(false)} />
            <div className="absolute bottom-7 right-0 z-[1300]">
              <PanelArchivoCAD
                onExportarDXF={() => { onExportarDXF(); setCadOpen(false); }}
                onImportarDXF={onImportarDXF}
                overlay={overlay}
                onCargarImagen={onCargarImagen}
                onCargarGeoTIFF={onCargarGeoTIFF}
                onOpacidad={onOpacidadOverlay}
                onQuitarImagen={onQuitarOverlay}
                onCargarDEM={onCargarDEM}
                onQuitarDEM={onQuitarDEM}
                demCargado={demCargado}
              />
            </div>
          </>
        )}
      </div>
    </footer>
  );
}

// ─── Panel de archivo CAD / plano de referencia ────────────────────────────────
function PanelArchivoCAD({
  onExportarDXF, onImportarDXF, overlay, onCargarImagen, onCargarGeoTIFF, onOpacidad, onQuitarImagen,
  onCargarDEM, onQuitarDEM, demCargado,
}: {
  onExportarDXF:  () => void;
  onImportarDXF:  (file: File) => void;
  overlay:        OverlayImagen | null;
  onCargarImagen: (file: File) => void;
  onCargarGeoTIFF: (file: File) => void;
  onOpacidad:     (op: number) => void;
  onQuitarImagen: () => void;
  onCargarDEM:    (file: File) => void;
  onQuitarDEM:    () => void;
  demCargado:     boolean;
}) {
  const t = useTextos();
  const dxfRef = useRef<HTMLInputElement>(null);
  const imgRef = useRef<HTMLInputElement>(null);
  const tifRef = useRef<HTMLInputElement>(null);
  const demRef = useRef<HTMLInputElement>(null);
  const btn = 'flex-1 flex items-center justify-center gap-1 px-1.5 py-1 rounded-md text-[10px] font-medium transition-colors';

  return (
    <div className="flex flex-col gap-1 p-1.5 bg-white/95 backdrop-blur-sm rounded-xl shadow-paper border border-bone-200 w-44">
      <p className="text-[8px] uppercase tracking-wide text-ink-700/50 px-0.5">{t('Archivo CAD / plano')}</p>
      <div className="flex gap-1">
        <button onClick={onExportarDXF} title={t('Exportar dibujos a DXF (AutoCAD)')} className={`${btn} bg-moss-700 hover:bg-moss-600 text-white`}>
          <FileDown className="w-3 h-3" /> DXF
        </button>
        <button onClick={() => dxfRef.current?.click()} title={t('Importar un archivo DXF')} className={`${btn} bg-bone-100 hover:bg-bone-200 text-ink-700`}>
          <FileUp className="w-3 h-3" /> DXF
        </button>
      </div>
      <input ref={dxfRef} type="file" accept=".dxf" className="hidden"
        onChange={e => { const f = e.target.files?.[0]; if (f) onImportarDXF(f); e.target.value = ''; }} />

      {!overlay ? (
        <button onClick={() => imgRef.current?.click()} title={t('Pegar una imagen de plano para calcar encima')}
          className={`${btn} bg-bone-100 hover:bg-bone-200 text-ink-700`}>
          <ImagePlus className="w-3 h-3" /> {t('Pegar plano')}
        </button>
      ) : (
        <div className="space-y-1 px-0.5 pt-0.5 border-t border-bone-200">
          <div className="flex items-center justify-between">
            <span className="text-[9px] text-ink-700/75">{t('Opacidad plano')}</span>
            <button onClick={onQuitarImagen} title={t('Quitar plano')} className="text-ink-700/40 hover:text-clay-500">
              <X className="w-3 h-3" />
            </button>
          </div>
          <input type="range" min={0} max={1} step={0.05} value={overlay.opacidad}
            onChange={e => onOpacidad(parseFloat(e.target.value))} className="w-full accent-moss-700" />
          <p className="text-[8px] text-ink-700/40 leading-tight">{t('Arrastrá ↙ ↗ para escalar y ✥ para mover.')}</p>
        </div>
      )}
      <input ref={imgRef} type="file" accept="image/*" className="hidden"
        onChange={e => { const f = e.target.files?.[0]; if (f) onCargarImagen(f); e.target.value = ''; }} />

      <button onClick={() => tifRef.current?.click()} title={t('Importar un GeoTIFF de dron o IGN (se georreferencia solo)')}
        className={`${btn} bg-bone-100 hover:bg-bone-200 text-ink-700`}>
        <ImagePlus className="w-3 h-3" /> GeoTIFF
      </button>
      <input ref={tifRef} type="file" accept=".tif,.tiff,image/tiff" className="hidden"
        onChange={e => { const f = e.target.files?.[0]; if (f) onCargarGeoTIFF(f); e.target.value = ''; }} />

      <button onClick={() => demRef.current?.click()}
        title={t('Importar un modelo de elevación propio (dron RTK, estación total, MDE oficial). Reemplaza al satelital para las curvas de nivel.')}
        className={`${btn} ${demCargado ? 'bg-moss-100 text-moss-900 hover:bg-moss-200' : 'bg-bone-100 hover:bg-bone-200 text-ink-700'}`}>
        <Mountain className="w-3 h-3" /> {demCargado ? t('MDE propio ✓') : t('MDE propio')}
      </button>
      {demCargado && (
        <button onClick={onQuitarDEM} className="text-[9px] text-clay-700 hover:underline px-0.5 text-left">
          {t('Volver al modelo satelital')}
        </button>
      )}
      <input ref={demRef} type="file" accept=".tif,.tiff,image/tiff" className="hidden"
        onChange={e => { const f = e.target.files?.[0]; if (f) onCargarDEM(f); e.target.value = ''; }} />
    </div>
  );
}

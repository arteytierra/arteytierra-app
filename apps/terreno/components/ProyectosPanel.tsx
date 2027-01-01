'use client';

import { DEFAULT_LOCALE, LOCALE_LABELS, etiquetaIntl, type Locale } from '@arteytierra/i18n/config';
import { useState, useEffect, useCallback } from 'react';
import { Save, FolderOpen, Trash2, Download, Upload, Plus, Share2, Copy, Check, HardDrive } from 'lucide-react';
import {
  listarProyectos,
  guardarProyecto,
  actualizarProyecto,
  eliminarProyecto,
  publicarInforme,
  type Proyecto,
} from '@/lib/proyectos';
import { importarKML, importarKMZ, importarCSV, exportarCSV } from '@/lib/importar';
import { exportarGeoJSON, exportarKML, exportarGPX, importarGeoJSON, importarGPX } from '@/lib/exportar';
import { urlInforme } from '@/lib/informe';
import { CLAVE_IDIOMA_INFORME, idiomaDelInforme } from '@/lib/idiomas';
import type { Mojon } from '@/lib/types';
import type { Zona } from '@/lib/zonificacion';
import type { Pin } from '@/lib/pines';
import type { Camino } from '@/lib/caminos';
import type { Sector } from '@/lib/sectores';
import type { Plan } from '@/lib/entitlements';
import { useFalla, useLocale, useTextos } from '@/lib/contextoIdioma';

/**
 * El motivo legible de cualquier error, en el idioma de la pantalla.
 *
 * Los de Supabase no son `Error` y traen más que un mensaje: el detalle y el
 * código son lo que permite encontrar qué pasó, así que se muestran enteros.
 */
function motivo(err: unknown, falla: ReturnType<typeof useFalla>): string {
  if (err instanceof Error) return falla(err, err.message);
  if (err && typeof err === 'object') {
    const o = err as Record<string, unknown>;
    const parts = [o['message'], o['details'], o['hint'], o['code']].filter(Boolean).map(String);
    if (parts.length) return parts.join(' · ');
    try { return JSON.stringify(o); } catch { return String(err); }
  }
  return String(err);
}

interface Props {
  mojones:  Mojon[];
  zonas?:   Zona[];
  sectores?: Sector[];
  pines?:   Pin[];
  caminos?: Camino[];
  proyectoActual: Proyecto | null;
  onCargarProyecto: (p: Proyecto) => void;
  onProyectoActualChange: (p: Proyecto | null) => void;
  metadatos?: Record<string, unknown>;
  onConfirm?: (message: string, onConfirm: () => void) => void;
  plan?: Plan;
  /** Cuenta interna del estudio: sin tope de proyectos (ver migración 0063). */
  sinTope?: boolean;
  /** Los idiomas que se sirven hoy, que son los que se le pueden dar al informe. */
  idiomas?: readonly Locale[];
}

export function ProyectosPanel({
  mojones, zonas = [], sectores = [], pines = [], caminos = [],
  proyectoActual,
  onCargarProyecto,
  onProyectoActualChange,
  metadatos,
  onConfirm,
  plan = 'estudio',
  sinTope = false,
  idiomas = [DEFAULT_LOCALE],
}: Props) {
  const t = useTextos();
  const locale = useLocale();
  const falla = useFalla();
  const [proyectos, setProyectos]     = useState<Proyecto[]>([]);
  const [cargando, setCargando]       = useState(true);
  const [guardando, setGuardando]     = useState(false);
  const [nombre, setNombre]           = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [error, setError]             = useState<string | null>(null);
  const [importando, setImportando]   = useState(false);
  const [compartiendo, setCompartiendo] = useState(false);
  const [copiado, setCopiado]         = useState(false);
  const urlCompartida = proyectoActual?.informe_publico && proyectoActual.informe_token
    ? urlInforme(proyectoActual.informe_token)
    : null;
  // Lo que se tocó en el selector y todavía no se guardó. Sin tocar, vale el
  // idioma con que ya se abre el link y, si nunca se compartió, el de la pantalla.
  const [idiomaElegido, setIdiomaElegido] = useState<Locale | null>(null);
  const idiomaDelLink = proyectoActual?.informe_publico
    ? idiomaDelInforme(proyectoActual.metadatos, idiomas)
    : null;
  const idiomaInforme = idiomaElegido ?? idiomaDelLink ?? locale;

  const recargar = useCallback(async () => {
    try {
      const data = await listarProyectos();
      setProyectos(data);
    } catch (err) {
      setError(t('No se pudieron cargar los proyectos: {motivo}', { motivo: motivo(err, falla) }));
    } finally {
      setCargando(false);
    }
  }, [t, falla]);

  useEffect(() => { recargar(); }, [recargar]);

  useEffect(() => {
    setIdiomaElegido(null);
    if (proyectoActual) {
      setNombre(proyectoActual.nombre);
      setDescripcion(proyectoActual.descripcion ?? '');
    }
  }, [proyectoActual]);

  async function handleGuardar() {
    if (!nombre.trim()) { setError(t('Escribí un nombre para el proyecto.')); return; }
    if (mojones.length === 0) { setError(t('No hay mojones para guardar.')); return; }
    setGuardando(true);
    setError(null);
    try {
      if (proyectoActual) {
        await actualizarProyecto(proyectoActual.id, nombre.trim(), descripcion, mojones, metadatos);
        onProyectoActualChange({ ...proyectoActual, nombre: nombre.trim(), descripcion, mojones, metadatos: metadatos ?? null });
      } else {
        const p = await guardarProyecto(nombre.trim(), descripcion, mojones, metadatos, plan, sinTope);
        onProyectoActualChange(p);
      }
      await recargar();
    } catch (err) {
      setError(t('Error al guardar: {motivo}', { motivo: motivo(err, falla) }));
    } finally {
      setGuardando(false);
    }
  }

  async function handleCompartir() {
    if (!proyectoActual?.id) {
      setError(t('Primero guardá el proyecto para poder compartirlo.'));
      return;
    }
    setCompartiendo(true);
    setError(null);
    try {
      // Actualizar con los metadatos más recientes antes de publicar
      const conIdioma = { ...metadatos, [CLAVE_IDIOMA_INFORME]: idiomaInforme };
      await actualizarProyecto(proyectoActual.id, proyectoActual.nombre, proyectoActual.descripcion ?? '', mojones, conIdioma);
      const token = await publicarInforme(proyectoActual.id);
      onProyectoActualChange({ ...proyectoActual, metadatos: conIdioma, informe_publico: true, informe_token: token });
      // Sin esto, volver a abrirlo desde la lista traía el de antes, sin el idioma.
      await recargar();
    } catch (err) {
      setError(t('No se pudo generar el link: {motivo}', { motivo: motivo(err, falla) }));
    } finally {
      setCompartiendo(false);
    }
  }

  async function handleCopiar() {
    if (!urlCompartida) return;
    try {
      await navigator.clipboard.writeText(urlCompartida);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      // fallback: seleccionar texto del input
    }
  }

  function handleNuevo() {
    setNombre('');
    setDescripcion('');
    onProyectoActualChange(null);
  }

  /**
   * El nombre va en la pregunta, y no es un detalle de redacción.
   *
   * El tacho es un ícono de 14 px repetido en cada fila de una lista que puede
   * tener diez proyectos, y lo que sigue es irreversible. Preguntar «¿eliminar
   * este proyecto?» no le da a nadie forma de darse cuenta de que le erró a la
   * fila: la última pantalla antes de perder el trabajo era la única que podía
   * avisarlo y no decía nada.
   */
  async function handleEliminar(id: string, nombreProyecto: string, e: React.MouseEvent) {
    e.stopPropagation();
    const doEliminar = async () => {
      try {
        await eliminarProyecto(id);
        if (proyectoActual?.id === id) {
          onProyectoActualChange(null);
          setNombre('');
        }
        await recargar();
      } catch (err) {
        setError(t('No se pudo eliminar el proyecto: {motivo}', { motivo: motivo(err, falla) }));
      }
    };
    const pregunta = t('¿Eliminar «{nombre}»? Esta acción no se puede deshacer.', { nombre: nombreProyecto });
    if (onConfirm) {
      onConfirm(pregunta, doEliminar);
    } else {
      if (!confirm(pregunta)) return;
      await doEliminar();
    }
  }

  async function handleImportar(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportando(true);
    setError(null);
    try {
      let coords: Array<{ lat: number; lng: number }> = [];
      if (file.name.endsWith('.kmz')) {
        const mojs = await importarKMZ(file); coords = mojs;
      } else if (file.name.endsWith('.kml')) {
        const mojs = await importarKML(file); coords = mojs;
      } else if (file.name.endsWith('.csv')) {
        const mojs = await importarCSV(file); coords = mojs;
      } else if (file.name.endsWith('.geojson') || file.name.endsWith('.json')) {
        coords = importarGeoJSON(await file.text());
      } else if (file.name.endsWith('.gpx')) {
        coords = importarGPX(await file.text());
      } else {
        setError(t('Formato no soportado. Usá .kml, .kmz, .csv, .geojson o .gpx'));
        return;
      }
      const mojonesImport: Mojon[] = coords.map((c, i) => ({ id: crypto.randomUUID(), numero: i + 1, lat: c.lat, lng: c.lng }));
      const nom = file.name.replace(/\.(kml|kmz|csv|geojson|gpx|json)$/i, '');
      const p: Proyecto = {
        id: '', nombre: nom, descripcion: null,
        mojones: mojonesImport, metadatos: null,
        informe_token: '', informe_publico: false,
        created_at: '', updated_at: '',
      };
      onCargarProyecto(p);
      setNombre(nom);
    } catch (err) {
      setError(falla(err, 'Error al importar el archivo.'));
    } finally {
      setImportando(false);
      e.target.value = '';
    }
  }

  function handleExportar() {
    if (mojones.length === 0) return;
    exportarCSV(mojones, nombre || 'terreno');
  }

  function handleExportarGeoJSON() {
    if (mojones.length === 0) return;
    exportarGeoJSON({ mojones, zonas, sectores, pines, caminos, nombre: nombre || 'terreno' });
  }

  function handleExportarKML() {
    if (mojones.length === 0) return;
    exportarKML(mojones, nombre || 'terreno', t);
  }

  function handleExportarGPX() {
    if (mojones.length === 0) return;
    exportarGPX(mojones, nombre || 'terreno', t);
  }

  function handleExportarJSON() {
    if (mojones.length === 0) return;
    const data = { nombre: nombre || 'terreno', descripcion, mojones, metadatos: metadatos ?? null };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(nombre || 'terreno').replace(/[^a-zA-Z0-9_-]/g, '_')}.terreno.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleImportarJSON(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const data = JSON.parse(text) as { nombre?: string; descripcion?: string; mojones?: Mojon[]; metadatos?: Record<string, unknown> | null };
      if (!Array.isArray(data.mojones)) { setError(t('Archivo JSON inválido: falta "mojones".')); return; }
      const p: Proyecto = {
        id: '', nombre: data.nombre ?? file.name.replace('.terreno.json', ''),
        descripcion: data.descripcion ?? null,
        mojones: data.mojones, metadatos: data.metadatos ?? null,
        informe_token: '', informe_publico: false,
        created_at: '', updated_at: '',
      };
      onCargarProyecto(p);
      setNombre(p.nombre);
      setDescripcion(p.descripcion ?? '');
    } catch (err) {
      setError(falla(err, 'Error al leer el archivo JSON.'));
    } finally {
      e.target.value = '';
    }
  }

  const inputClass =
    'w-full px-3 py-2 rounded-lg border border-bone-200 bg-white text-ink-950 placeholder:text-ink-700/30 focus:outline-none focus:ring-2 focus:ring-moss-500/30 focus:border-moss-500 transition-colors text-xs';

  return (
    <div className="space-y-4">
      {/* Guardar / Nuevo */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold text-ink-700 uppercase tracking-wide">
            {proyectoActual ? t('Proyecto actual') : t('Guardar proyecto')}
          </h3>
          {proyectoActual && (
            <button
              onClick={handleNuevo}
              className="flex items-center gap-1 text-xs text-moss-700 hover:text-moss-900 transition-colors"
            >
              <Plus className="w-3 h-3" />
              {t('Nuevo')}
            </button>
          )}
        </div>

        <input
          className={inputClass}
          placeholder={t('Nombre del terreno')}
          value={nombre}
          onChange={e => setNombre(e.target.value)}
        />
        <input
          className={inputClass}
          placeholder={t('Descripción (opcional)')}
          value={descripcion}
          onChange={e => setDescripcion(e.target.value)}
        />

        {error && <p className="text-xs text-danger-500 leading-snug">{error}</p>}

        <div className="flex gap-2">
          <button
            onClick={handleGuardar}
            disabled={guardando || mojones.length === 0}
            title={t('Guardar proyecto en la nube')}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-moss-700 hover:bg-moss-900 text-bone-50 rounded-lg text-xs font-medium transition-colors disabled:opacity-40"
          >
            <Save className="w-3.5 h-3.5" />
            {guardando ? t('Guardando…') : proyectoActual ? t('Actualizar') : t('Guardar')}
          </button>
          <button
            onClick={handleExportarJSON}
            disabled={mojones.length === 0}
            title={t('Guardar proyecto completo como archivo JSON local')}
            className="p-2 border border-bone-200 hover:border-moss-300 text-moss-700 rounded-lg transition-colors disabled:opacity-40"
          >
            <HardDrive className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleExportar}
            disabled={mojones.length === 0}
            title={t('Exportar mojones como CSV')}
            className="p-2 border border-bone-200 hover:border-moss-300 text-moss-700 rounded-lg transition-colors disabled:opacity-40"
          >
            <Download className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleExportarGeoJSON}
            disabled={mojones.length === 0}
            title={t('Exportar como GeoJSON (predio + capas)')}
            className="p-2 border border-bone-200 hover:border-moss-300 text-moss-700 rounded-lg transition-colors disabled:opacity-40 text-[9px] font-bold"
          >
            GJ
          </button>
          <button
            onClick={handleExportarKML}
            disabled={mojones.length === 0}
            title={t('Exportar mojones como KML (Google Earth)')}
            className="p-2 border border-bone-200 hover:border-moss-300 text-moss-700 rounded-lg transition-colors disabled:opacity-40 text-[9px] font-bold"
          >
            KML
          </button>
          <button
            onClick={handleExportarGPX}
            disabled={mojones.length === 0}
            title={t('Exportar mojones como GPX (GPS)')}
            className="p-2 border border-bone-200 hover:border-moss-300 text-moss-700 rounded-lg transition-colors disabled:opacity-40 text-[9px] font-bold"
          >
            GPX
          </button>
        </div>

        {/* Idioma del informe compartido */}
        {proyectoActual?.id && idiomas.length > 1 && (
          <label className="flex items-center justify-between gap-2 text-xs text-ink-700">
            {t('Idioma del informe')}
            <select
              value={idiomaInforme}
              onChange={e => setIdiomaElegido(e.target.value as Locale)}
              disabled={compartiendo}
              className="text-xs bg-white border border-bone-200 rounded-lg px-2 py-1.5 text-ink-900 focus:outline-none focus:border-moss-500"
            >
              {idiomas.map(l => <option key={l} value={l}>{LOCALE_LABELS[l]}</option>)}
            </select>
          </label>
        )}

        {/* Botón compartir informe */}
        {proyectoActual?.id && (
          <button
            onClick={handleCompartir}
            disabled={compartiendo}
            title={t('Generar link público de sólo lectura')}
            className="w-full flex items-center justify-center gap-1.5 py-2 border border-moss-300 hover:bg-moss-50 text-moss-700 rounded-lg text-xs font-medium transition-colors disabled:opacity-40"
          >
            <Share2 className="w-3.5 h-3.5" />
            {compartiendo ? t('Generando link…') : t('Compartir informe')}
          </button>
        )}

        {/* El link no se ofrece mientras diga un idioma y abra en otro */}
        {urlCompartida && idiomaInforme !== idiomaDelLink && (
          <p className="text-xs text-moss-700/70">
            {t('Tocá «Compartir informe» para que el link se abra en este idioma.')}
          </p>
        )}

        {/* URL compartida */}
        {urlCompartida && idiomaInforme === idiomaDelLink && (
          <div className="rounded-lg border border-moss-200 bg-moss-50 p-2.5 space-y-1.5">
            <p className="text-xs font-medium text-moss-700">{t('Link de sólo lectura:')}</p>
            <div className="flex items-center gap-1.5">
              <input
                readOnly
                value={urlCompartida}
                className="flex-1 text-xs font-mono bg-white border border-moss-200 rounded px-2 py-1 text-ink-700 focus:outline-none"
                onClick={e => (e.target as HTMLInputElement).select()}
              />
              <button
                onClick={handleCopiar}
                title={t('Copiar link')}
                className="shrink-0 p-1.5 bg-moss-700 hover:bg-moss-900 text-bone-50 rounded transition-colors"
              >
                {copiado ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              </button>
            </div>
            <p className="text-xs text-moss-700/70">
              {t('Cualquier persona con este link puede ver el informe.')}
            </p>
            <p className="text-xs font-medium text-moss-700">
              {t('Se abre en este idioma: {idioma}.', { idioma: LOCALE_LABELS[idiomaInforme] })}
            </p>
          </div>
        )}
      </div>

      {/* Importar */}
      <div className="space-y-1.5">
        <label className="w-full flex items-center justify-center gap-2 py-2 border border-dashed border-bone-200 hover:border-moss-300 text-moss-700 rounded-lg text-xs font-medium transition-colors cursor-pointer">
          <Upload className="w-3.5 h-3.5" />
          {importando ? t('Importando…') : t('Importar KML / KMZ / CSV')}
          <input
            type="file"
            accept=".kml,.kmz,.csv"
            className="hidden"
            onChange={handleImportar}
            disabled={importando}
          />
        </label>
        <label className="w-full flex items-center justify-center gap-2 py-2 border border-dashed border-bone-200 hover:border-moss-300 text-moss-700 rounded-lg text-xs font-medium transition-colors cursor-pointer">
          <HardDrive className="w-3.5 h-3.5" />
          {t('Cargar proyecto JSON local')}
          <input
            type="file"
            accept=".json"
            className="hidden"
            onChange={handleImportarJSON}
          />
        </label>
      </div>

      {/* Lista de proyectos */}
      <div>
        <h3 className="text-xs font-semibold text-ink-700 uppercase tracking-wide mb-2">
          {t('Mis proyectos')}
        </h3>

        {cargando ? (
          <p className="text-xs text-ink-700/50 text-center py-4">{t('Cargando…')}</p>
        ) : proyectos.length === 0 ? (
          <p className="text-xs text-ink-700/50 text-center py-4">
            {t('Todavía no guardaste ningún proyecto.')}
          </p>
        ) : (
          <div className="space-y-1.5">
            {proyectos.map(p => (
              <div
                key={p.id}
                onClick={() => onCargarProyecto(p)}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl border cursor-pointer transition-all ${
                  proyectoActual?.id === p.id
                    ? 'bg-moss-100 border-moss-300'
                    : 'bg-white border-bone-200 hover:border-moss-200'
                }`}
              >
                <FolderOpen className="w-4 h-4 text-moss-700 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-ink-900 truncate">{p.nombre}</p>
                  <p className="text-xs text-ink-700/50 truncate">
                    {[
                      p.mojones.length === 1 ? t('1 mojón') : t('{n} mojones', { n: p.mojones.length }),
                      p.informe_publico ? t('compartido') : null,
                      new Date(p.updated_at).toLocaleDateString(etiquetaIntl(locale), {
                        day: '2-digit', month: '2-digit', year: '2-digit',
                      }),
                    ].filter(Boolean).join(' · ')}
                  </p>
                </div>
                <button
                  onClick={e => handleEliminar(p.id, p.nombre, e)}
                  title={t('Eliminar «{nombre}»', { nombre: p.nombre })}
                  aria-label={t('Eliminar «{nombre}»', { nombre: p.nombre })}
                  className="shrink-0 text-ink-700/25 hover:text-danger-500 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

'use client';

/**
 * Trazar a pendiente fija: se elige la pendiente, se marcan arranque y destino, y la
 * línea queda como un camino más. Vive adentro del panel de Caminos.
 */
import { useEffect, useState } from 'react';
import { Download, Spline, X } from 'lucide-react';
import { formatearNumero } from '@arteytierra/i18n/numeros';
import { EntradaNumero } from './EntradaNumero';
import { NivelRelieveBloque } from './NivelRelieveBloque';
import type { Aviso } from '@/lib/aviso';
import { crearCamino, type Camino } from '@/lib/caminos';
import { useLocale, useOracion, useTextos } from '@/lib/contextoIdioma';
import type { GrillaElevacion } from '@/lib/grillaElevacion';
import { exportarTrazaGPX } from '@/lib/exportar';
import { nivelDeRelieve, relieveDeGrilla } from '@/lib/nivelRelieve';
import { avisoDeLlegada, avisosDeTraza, motivoSinTraza, trazarPendienteFija, PENDIENTE_MAX_PCT, type TrazaGuardada } from '@/lib/trazaPendiente';

const COLOR = '#0284c7';

export function TrazaPendienteBloque({ grilla, vertices, onIniciar, onCancelar, onCamino }: {
  grilla: GrillaElevacion | null;
  /** Lo marcado hasta ahora; `null` cuando no se está trazando. */
  vertices: Array<{ lat: number; lng: number }> | null;
  onIniciar: () => void;
  onCancelar: () => void;
  onCamino: (c: Camino) => void;
}) {
  const t = useTextos();
  const oracion = useOracion();
  const [pendiente, setPendiente] = useState(0.5);
  const [avisos, setAvisos] = useState<Aviso[]>([]);

  // Con el segundo clic alcanza: no hace falta cerrar la línea a mano.
  useEffect(() => {
    const [a, b] = vertices ?? [];
    if (!a || !b || !grilla) return;
    const r = trazarPendienteFija(grilla, a, b, pendiente);
    onCancelar();
    if (typeof r === 'string') { setAvisos([motivoSinTraza(r, pendiente)]); return; }
    const traza: TrazaGuardada = { pendiente_pct: pendiente, paso_m: r.paso_m, relieve: relieveDeGrilla(grilla) };
    const c = crearCamino(r.estaciones.map(({ lat, lng }) => ({ lat, lng })));
    onCamino({ ...c, nombre: t('Línea a pendiente'), color: COLOR, traza });
    setAvisos(avisoDeLlegada(r));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vertices]);

  return (
    <div className="rounded-xl border border-water-200 bg-water-50 p-3 space-y-2">
      <p className="text-xs font-semibold text-ink-900">{t('Línea a pendiente fija')}</p>
      {vertices ? (
        <div className="flex items-center gap-2">
          <p className="flex-1 text-[11px] text-ink-700">
            {vertices.length === 0 ? t('Tocá en el mapa dónde arranca, del lado alto.') : t('Ahora tocá hacia dónde va.')}
          </p>
          <button onClick={onCancelar} aria-label={t('Cancelar')} className="p-1.5 bg-white border border-bone-200 rounded-lg text-ink-700"><X className="w-3 h-3" /></button>
        </div>
      ) : (
        <>
          <p className="text-[11px] leading-snug text-ink-700">{t('Para un canal, una acequia o un camino que baje siempre igual. Con 0 % sigue la curva de nivel.')}</p>
          <div className="flex items-end gap-2">
            <label className="text-[11px] text-ink-700">
              {t('Pendiente (%)')}
              <EntradaNumero valor={pendiente} alCambiar={n => setPendiente(n ?? 0)} min={0} max={PENDIENTE_MAX_PCT} decimales={2} rotulo={t('Pendiente (%)')}
                className="block w-20 mt-0.5 px-2 py-1.5 rounded-md border border-bone-200 bg-white text-xs text-ink-950" />
            </label>
            <button onClick={() => { setAvisos([]); onIniciar(); }} disabled={!grilla}
              className="flex-1 flex items-center justify-center gap-1.5 py-1.5 bg-water-700 hover:bg-water-800 disabled:opacity-40 text-bone-50 rounded-lg text-xs font-medium transition-colors">
              <Spline className="w-3.5 h-3.5" />{t('Trazar en el mapa')}
            </button>
          </div>
          {!grilla && <p className="text-[11px] text-clay-800">{t('Primero cargá el relieve, en Topografía.')}</p>}
        </>
      )}
      {!vertices && avisos.map(a => <p key={a.clave} className="text-[11px] leading-snug text-clay-800">{oracion(a)}</p>)}
    </div>
  );
}

/** Lo que una línea a pendiente agrega en la lista: para qué alcanza y el archivo para el GPS. */
export function FichaTraza({ camino, traza, onPedirPlan }: {
  camino: Camino; traza: TrazaGuardada;
  /** `true` si el plan no incluye la descarga; muestra él mismo el aviso. */
  onPedirPlan?: () => boolean;
}) {
  const t = useTextos();
  const locale = useLocale();
  const oracion = useOracion();
  const nivel = traza.relieve && nivelDeRelieve(traza.relieve);
  return (
    <div className="border-t border-bone-200 p-2.5 space-y-2 text-[11px] leading-snug text-ink-700">
      <p>{t('Baja al {pendiente} %, con un punto cada {paso} m.', {
        pendiente: formatearNumero(traza.pendiente_pct, locale), paso: Math.round(traza.paso_m),
      })}</p>
      {nivel && <NivelRelieveBloque nivel={nivel} />}
      {avisosDeTraza(traza, camino.longitud_m ?? 0).map(a => <p key={a.clave}>{oracion(a)}</p>)}
      <button onClick={() => { if (!onPedirPlan?.()) exportarTrazaGPX(camino, traza, t, locale); }}
        className="w-full flex items-center justify-center gap-1.5 py-1.5 border border-water-300 text-water-800 hover:bg-water-50 rounded-lg font-medium transition-colors">
        <Download className="w-3 h-3" />{t('Descargar GPX')}
      </button>
    </div>
  );
}

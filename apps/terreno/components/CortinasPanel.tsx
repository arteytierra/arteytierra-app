'use client';

import { formatearNumero } from '@arteytierra/i18n/numeros';
import { useState, useEffect } from 'react';
import { Fence, MapPin, Sparkles, Pencil, X, AlertTriangle } from 'lucide-react';
import type { CortinaResultado } from '@/lib/cortinas';
import { FACTOR_PROTECCION, LARGO_MINIMO_H } from '@/lib/cortinas';
import { useLocale, useTextos, useTextosRicos } from '@/lib/contextoIdioma';
import { RUMBOS, type RosaFria } from '@/lib/viento';

/** Lo que el usuario ajusta acá; se guarda para no perderlo al cambiar de pestaña. */
export interface CortinasInputs { ancho: number; alto: number }

interface Props {
  terrenoListo: boolean;
  tieneCasa:    boolean;
  dibujando:    boolean;
  cortina:      CortinaResultado | null;
  /** El viento medido del trimestre más frío, o `null` si no hay clima cargado. */
  viento:       RosaFria | null;
  /** El rumbo que eligió el usuario, que pisa al medido. `null` = usar el medido. */
  rumboElegido: string | null;
  onRumbo:      (rumbo: string | null) => void;
  onIrAClima:   () => void;
  onSugerir:    (ancho_m: number, alto_m: number) => void;
  onDibujar:    (ancho_m: number, alto_m: number) => void;
  onCancelarDibujo: () => void;
  onColocar:    () => void;
  inicial?:     CortinasInputs | null;
  onInputs?:    (i: CortinasInputs) => void;
}

export function CortinasPanel({ terrenoListo, tieneCasa, dibujando, cortina, viento, rumboElegido, onRumbo, onIrAClima, onSugerir, onDibujar, onCancelarDibujo, onColocar, inicial, onInputs }: Props) {
  const t  = useTextos();
  const tr = useTextosRicos();
  const [ancho, setAncho] = useState(inicial?.ancho ?? 8);
  const [alto,  setAlto]  = useState(inicial?.alto ?? 10);
  useEffect(() => { onInputs?.({ ancho, alto }); }, [ancho, alto, onInputs]);

  const hayRumbo = rumboElegido !== null || viento !== null;

  return (
    <div className="space-y-3">
      <div>
        <h3 className="text-[13px] font-bold text-ink-900 flex items-center gap-1.5">
          <Fence className="w-4 h-4 text-green-800" /> {t('Cortinas rompevientos')}
        </h3>
        <p className="text-[11px] text-ink-700/60 mt-0.5 leading-snug">
          {tr('Franja multiestrato de árboles y arbustos (varias alturas) que frena el viento de forma porosa. Diseñá su *ancho* y *altura* y el sistema calcula los metros de protección a sotavento.')}
        </p>
      </div>

      {!terrenoListo ? (
        <div className="rounded-lg border border-bone-200 bg-bone-50 p-3 text-[11px] text-ink-700/70">
          {t('Cargá el terreno (al menos 3 mojones) para diseñar cortinas.')}
        </div>
      ) : (
        <>
          {/* ── Contra qué viento ── */}
          <ContraQueViento
            viento={viento}
            rumboElegido={rumboElegido}
            onRumbo={onRumbo}
            onIrAClima={onIrAClima}
          />

          {/* ── Diseño de la cortina ── */}
          <div className="space-y-2">
            <Campo label={t('Ancho de la franja')} sufijo="m"
              value={ancho} min={2} max={30} step={1} onChange={setAncho}
              ayuda={t('Cuántos metros de ancho ocupa la plantación (varias hileras).')} />
            <Campo label={t('Altura a la madurez (estrato más alto)')} sufijo="m"
              value={alto} min={3} max={25} step={1} onChange={setAlto}
              ayuda={t('Define el alcance del reparo: la protección llega a ~{factor}× la altura.', { factor: FACTOR_PROTECCION })} />
            <div className="rounded-md bg-green-50/60 border border-green-200 px-2.5 py-1.5 text-[10px] text-ink-700/70">
              {tr('Protección estimada a sotavento: *{alcance} m* (≈{factor}× la altura). Y para que el aire no dé la vuelta por las puntas, la cortina tendría que medir al menos *{largo} m* de largo.', {
                alcance: alto * FACTOR_PROTECCION,
                factor:  FACTOR_PROTECCION,
                largo:   alto * LARGO_MINIMO_H,
              }, texto => <b className="text-green-900 tabular-nums">{texto}</b>)}
            </div>
          </div>

          {/* ── Acciones ── */}
          {dibujando ? (
            <div className="rounded-lg border border-green-300 bg-green-50/60 p-3 space-y-2">
              <p className="text-[11px] text-ink-900 leading-snug">
                {tr('Hacé clic en el mapa para marcar el *eje* de la cortina. *Enter* finaliza · *Esc* cancela.')}
              </p>
              <button onClick={onCancelarDibujo}
                className="w-full flex items-center justify-center gap-1.5 rounded-lg border border-ink-300 text-ink-700 text-[12px] font-semibold py-1.5 hover:bg-bone-100 transition-colors">
                <X className="w-3.5 h-3.5" /> {t('Cancelar dibujo')}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-1.5">
              <button onClick={() => onSugerir(ancho, alto)} disabled={!hayRumbo}
                className="flex items-center justify-center gap-1.5 rounded-lg bg-green-800 text-white text-[11px] font-semibold py-2 hover:bg-green-900 transition-colors disabled:opacity-40 disabled:hover:bg-green-800">
                <Sparkles className="w-3.5 h-3.5" /> {t('Sugerir')}
              </button>
              <button onClick={() => onDibujar(ancho, alto)} disabled={!hayRumbo}
                className="flex items-center justify-center gap-1.5 rounded-lg border border-green-800 text-green-900 text-[11px] font-semibold py-2 hover:bg-green-100 transition-colors disabled:opacity-40 disabled:hover:bg-transparent">
                <Pencil className="w-3.5 h-3.5" /> {t('Dibujar')}
              </button>
            </div>
          )}
          {!dibujando && (
            <p className="text-[9px] text-ink-700/45 leading-tight">
              {tieneCasa
                ? t('«Sugerir» ubica la cortina aguas arriba de tu casa (zona 0) para protegerla del viento.')
                : t('«Sugerir» ubica la cortina aguas arriba del centro del predio para protegerlo del viento; marcá la zona 0 en Master Plan para apuntar a la casa.')}
            </p>
          )}

          {/* ── Resultado ── */}
          {cortina && (
            <div className="rounded-lg border border-green-200 bg-green-50/60 p-3 space-y-2">
              <div className="grid grid-cols-3 gap-2 text-center">
                <Stat n={cortina.longitud_m} u={t('m de cortina')} />
                <Stat n={cortina.proteccion_m} u={t('m protegidos')} />
                <Stat n={cortina.area_protegida_ha} u={t('ha resguardadas')} />
              </div>
              <p className="text-[10px] text-ink-700/60 leading-snug">
                {t('Franja de {ancho} m · altura {alto} m · reparo del viento que entra del {rumbo} ({az}°).', {
                  ancho: cortina.ancho_m, alto: cortina.alto_m,
                  rumbo: cortina.dir_viento_frio, az: cortina.viento_az,
                })}
                {cortina.origen === 'sugerida'
                  ? ' ' + t('Ubicación sugerida — ajustala o redibujala.')
                  : ''}
              </p>

              {cortina.corta && (
                <p className="flex gap-1.5 rounded-md bg-amber-50 border border-amber-200 px-2 py-1.5 text-[10px] text-amber-900 leading-snug">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-px" />
                  <span>
                    {tr('Le faltan *{falta} m* de largo para llegar a {veces} veces su altura. Por debajo de eso el aire da la vuelta por las puntas, así que las *hectáreas resguardadas de arriba están sobreestimadas*.', {
                      falta: cortina.falta_largo_m, veces: LARGO_MINIMO_H,
                    }, texto => <b className="tabular-nums">{texto}</b>)}
                  </span>
                </p>
              )}

              <div className="space-y-1">
                <p className="text-[10px] font-semibold text-ink-900">{t('Los tres estratos, y para qué sirve cada uno')}</p>
                {cortina.estratos.map((e, i) => (
                  <div key={i} className="text-[9px] text-ink-700/70 leading-snug">
                    <span className="font-semibold text-ink-800">{t(e.estrato)}</span> <span className="text-ink-700/40">({t(e.altura)})</span>: {t(e.funcion)}
                  </div>
                ))}
              </div>

              {cortina.flora_nativa.length > 0 ? (
                <div className="space-y-0.5">
                  <p className="text-[10px] font-semibold text-ink-900">{t('Flora nativa de este ecosistema')}</p>
                  <p className="text-[9px] text-ink-700/70 leading-snug">
                    {cortina.flora_nativa.map(s => s.split(' (')[0]).join(', ')}.
                  </p>
                  <p className="text-[9px] text-ink-700/45 leading-tight">
                    {t('Sale de la ficha del ecosistema del predio (pestaña Contexto), que no dice la altura de cada una: cuál va en cada estrato lo decide el vivero, no la app.')}
                  </p>
                </div>
              ) : (
                <p className="text-[9px] text-ink-700/45 leading-tight">
                  {t('Las especies no se sugieren: la ficha del ecosistema de este predio todavía no trae flora nativa, y una lista de otra región no es una lista de nativas.')}
                </p>
              )}

              <button onClick={onColocar}
                className="w-full flex items-center justify-center gap-1.5 rounded-lg border border-green-800 text-green-900 text-[12px] font-semibold py-1.5 hover:bg-green-100 transition-colors">
                <MapPin className="w-3.5 h-3.5" /> {t('Colocar en el plano')}
              </button>
              <p className="text-[9px] text-ink-700/45 leading-tight">
                {t('Orientativo — no elige el vivero real ni valida densidades. La protección es una estimación (≈{factor}× la altura, dentro de la banda de 10 a 30 que publica la literatura).', { factor: FACTOR_PROTECCION })}
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}

/**
 * De dónde entra el viento, y de dónde salió esa respuesta.
 *
 * Esto es nuevo del 30/10/2026 y antes no existía porque no hacía falta: el
 * azimut lo ponía `azimutVientoFrio(lat)`, que devolvía el norte o el sur según
 * el hemisferio sin mirar ningún dato. Ahora sale de la serie medida, así que
 * hay que decir de qué meses y con cuánta concentración —y dejar que lo cambie
 * quien vive ahí, que sabe más que una celda de 50 km—.
 *
 * ## Las dos siglas que no se traducen, y por qué
 *
 * El rumbo corto —«NNO»— es **dato**: `azimutDeRumbo` lo vuelve a leer para
 * orientar la cortina, así que sale igual en todos los idiomas. La decisión y
 * su motivo están en `NOMBRE_ORIENTACION`, en `lib/alero.ts`. Los nombres de
 * mes de `viento.meses`, en cambio, son pantalla y pasan por `t()`: son los
 * abreviados de `MESES` de `lib/clima.ts`, que el catálogo traduce.
 */
function ContraQueViento({ viento, rumboElegido, onRumbo, onIrAClima }: {
  viento: RosaFria | null;
  rumboElegido: string | null;
  onRumbo: (r: string | null) => void;
  onIrAClima: () => void;
}) {
  const t  = useTextos();
  const tr = useTextosRicos();
  const usado = rumboElegido ?? viento?.rumbo ?? null;
  const fuerte = (texto: string) => <b className="text-ink-900">{texto}</b>;

  return (
    <div className="rounded-lg border border-bone-200 bg-bone-50 p-2.5 space-y-1.5">
      <p className="text-[10px] font-semibold text-ink-900">{t('Contra qué viento se orienta')}</p>

      {viento ? (
        <p className="text-[10px] text-ink-700/70 leading-snug">
          {viento.periodo === 'trimestre_frio'
            ? tr('Medido: el viento entra del *{rumbo}* ({az}°), promedio del trimestre más frío ({meses}).', {
                rumbo: viento.rumbo, az: viento.az_deg,
                meses: viento.meses.map(m => t(m)).join(', '),
              }, fuerte)
            : tr('Medido: el viento entra del *{rumbo}* ({az}°), promedio del año, porque los meses fríos no traen dirección.', {
                rumbo: viento.rumbo, az: viento.az_deg,
              }, fuerte)}
          {' '}
          {viento.disperso
            ? t('La rosa de esos meses está partida (concentración {r} de 1): entra por más de un lado, y una sola cortina no alcanza.', { r: viento.concentracion })
            : t('Concentración {r} de 1.', { r: viento.concentracion })}
        </p>
      ) : (
        <p className="text-[10px] text-ink-700/70 leading-snug">
          {tr('No hay viento medido todavía. *Calculá el clima* o elegí abajo el rumbo del que entra. Sin una de las dos cosas la cortina no se dibuja: el default por hemisferio que había acá erraba por más de 130° en dos de los tres predios que la app tiene medidos.', {}, texto => (
            <button onClick={onIrAClima} className="text-water-600 hover:underline font-semibold">
              {texto}
            </button>
          ))}
        </p>
      )}

      <label className="block">
        <span className="text-[10px] text-ink-700/80">
          {viento ? t('Corregilo si conocés el predio') : t('Rumbo del que entra el viento')}
        </span>
        <select
          value={rumboElegido ?? ''}
          onChange={e => onRumbo(e.target.value === '' ? null : e.target.value)}
          className="mt-1 w-full rounded-md border border-bone-300 bg-white px-2 py-1 text-[11px] text-ink-900"
        >
          <option value="">
            {viento ? t('Usar el medido ({rumbo})', { rumbo: viento.rumbo }) : t('Elegí un rumbo…')}
          </option>
          {RUMBOS.map(r => <option key={r} value={r}>{r}</option>)}
        </select>
      </label>

      {rumboElegido !== null && viento !== null && rumboElegido !== viento.rumbo && (
        <p className="text-[9px] text-ink-700/45 leading-tight">
          {t('Se usa el {elegido}, que elegiste vos, y no el {medido} que mide la serie.', {
            elegido: rumboElegido, medido: viento.rumbo,
          })}
        </p>
      )}
      {usado === null && (
        <p className="text-[9px] text-ink-700/45 leading-tight">
          {t('Falta esto para poder sugerir o dibujar.')}
        </p>
      )}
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
        onChange={e => onChange(+e.target.value)} className="w-full accent-green-800 mt-1" />
      <span className="text-[9px] text-ink-700/45 leading-tight block">{ayuda}</span>
    </label>
  );
}

function Stat({ n, u }: { n: number; u: string }) {
  const locale = useLocale();
  return (
    <div className="rounded-md bg-white/70 py-1.5">
      <div className="text-[15px] font-bold text-green-900 tabular-nums leading-none">{formatearNumero(n, locale)}</div>
      <div className="text-[9px] text-ink-700/60 mt-0.5">{u}</div>
    </div>
  );
}

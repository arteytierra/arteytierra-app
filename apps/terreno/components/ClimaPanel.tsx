'use client';

import { formatearHasta, formatearNumero } from '@arteytierra/i18n/numeros';
import { useState, useCallback } from 'react';
import { Cloud, Loader2, ExternalLink, Wind, Thermometer, Droplets, Sun, Snowflake, Gauge, Navigation, CloudRain, TriangleAlert, CalendarClock, Mountain } from 'lucide-react';
import { obtenerClima, centroide, weatherSparkURL, type DatosClima, type MesDato, type CalibracionPrecip } from '@/lib/clima';
import { textoKoppen } from '@/lib/koppenTexto';
import { obtenerExtremos, type Extremos } from '@/lib/climaExtremos';
import { FUENTE_ESCALADO_LINEAL } from '@/lib/climaCalibracionSerie';
import { CONCENTRACION_MINIMA } from '@/lib/viento';
import { BalanceHidricoBloque } from './BalanceHidricoBloque';
import { Cautela } from './Cautela';
import type { Mojon } from '@/lib/types';

interface Props {
  mojones:     Mojon[];
  datos:       DatosClima | null;
  onDatos:     (d: DatosClima) => void;
  extremos:    Extremos | null;
  onExtremos:  (e: Extremos | null) => void;
  /** Calibración manual de la lluvia (ver CalibracionPrecipBloque). */
  calibracion:   CalibracionPrecip | null;
  onCalibracion: (c: CalibracionPrecip | null) => void;
  /** Precipitación anual SIN calibrar, para mostrar la comparación. */
  precipCruda:   number | null;
  /** Pendiente media del predio: si es alta, avisamos del sesgo de la grilla. */
  pendientePct:  number | null;
  /** La app está buscando la lluvia de CHIRPS (~5 km) para este punto. */
  buscandoCHIRPS: boolean;
  /**
   * Agua útil del suelo, 0–100 cm, del panel de suelo. `null` si todavía no
   * corrió: el balance usa entonces el valor por defecto publicado y lo dice.
   * Es el número que más mueve el déficit, así que vale pedirlo prestado al
   * panel de al lado en vez de inventarlo.
   */
  aguaUtil_mm:    number | null;
}

export function ClimaPanel({ mojones, datos, onDatos, extremos, onExtremos, calibracion, onCalibracion, precipCruda, pendientePct, buscandoCHIRPS, aguaUtil_mm }: Props) {
  const [cargando, setCargando] = useState(false);
  const [error,    setError]    = useState<string | null>(null);

  const [cargandoExt, setCargandoExt] = useState(false);
  const [errorExt,    setErrorExt]    = useState<string | null>(null);

  const centro = centroide(mojones);

  const handleCargarExtremos = useCallback(async () => {
    setCargandoExt(true);
    setErrorExt(null);
    try {
      onExtremos(await obtenerExtremos(centro.lat, centro.lng));
    } catch (e) {
      setErrorExt(e instanceof Error ? e.message : 'No se pudieron calcular los extremos.');
    } finally {
      setCargandoExt(false);
    }
  }, [centro.lat, centro.lng, onExtremos]);

  const handleCargar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      const data = await obtenerClima(centro.lat, centro.lng);
      onDatos(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'No se pudo obtener los datos climáticos.');
    } finally {
      setCargando(false);
    }
  }, [centro.lat, centro.lng, onDatos]);

  if (mojones.length < 3) {
    return (
      <div className="text-center py-8 px-4">
        <Cloud className="w-8 h-8 text-moss-700/40 mx-auto mb-2" />
        <p className="text-xs text-ink-700/50 leading-relaxed">
          Trazá al menos 3 mojones para consultar el clima del centroide del terreno.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Ubicación + botón */}
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide">
            Clima del terreno
          </p>
          <p className="text-xs font-mono text-ink-700/60 mt-0.5">
            {centro.lat.toFixed(4)}, {centro.lng.toFixed(4)}
          </p>
        </div>
        <button
          onClick={handleCargar}
          disabled={cargando}
          className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 bg-moss-700 hover:bg-moss-900 text-bone-50 rounded-lg text-xs font-medium transition-colors disabled:opacity-50"
        >
          {cargando ? <Loader2 className="w-3 h-3 animate-spin" /> : <Cloud className="w-3 h-3" />}
          {cargando ? 'Cargando…' : datos ? 'Actualizar' : 'Cargar'}
        </button>
      </div>

      {error && (
        <p className="text-xs text-danger-500 bg-danger-500/8 px-3 py-2 rounded-lg">{error}</p>
      )}

      {datos && (
        <>
          {/* Banner Köppen + aridez */}
          {datos.koppen && (
            <div className="bg-gradient-to-br from-moss-700 to-moss-900 rounded-xl p-3 text-bone-50">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-[10px] uppercase tracking-wide text-bone-50/70">Clasificación climática</p>
                  <p className="text-lg font-bold leading-tight">
                    {datos.koppen.codigo}
                    <span className="text-xs font-normal text-bone-50/80 ml-2">{datos.koppen.grupo}</span>
                  </p>
                  <p className="text-xs text-bone-50/90">{datos.koppen.descripcion}</p>
                  {/* De dónde salió la clase, y si el otro método no coincide.
                      La diferencia se muestra en vez de esconderse: el mapa da
                      la clase pero no dice por qué, y ver que el predio está
                      sobre un límite es en sí un dato del lugar. */}
                  <p className="text-[10px] text-bone-50/70 mt-1 leading-snug">
                    {datos.koppen_fuente === 'mapa'
                      ? 'Mapa de 1 km (Beck et al., 1991–2020)'
                      : 'Calculado con las medias mensuales del predio'}
                    {datos.koppen_calculado &&
                      ` · con las medias daría ${datos.koppen_calculado.codigo}: estás sobre un límite`}
                    {/* El caso simétrico: la lluvia se calibró, el cálculo local
                        pisó al mapa y los dos no coinciden. Decirlo importa más
                        que al revés, porque acá la clase que se muestra cambió
                        de método a mitad de camino y la tira de deriva —que son
                        tres lecturas del mapa— sigue hablando del mapa. */}
                    {datos.koppen_fuente === 'calculado' && datos.koppen_mapa
                      && datos.koppen_mapa.codigo !== datos.koppen.codigo &&
                      ` · el mapa de 1 km dice ${datos.koppen_mapa.codigo}: estás sobre un límite y tu lluvia lo cruza`}
                  </p>
                  {/* El mapa falló y por eso no hay proyección a futuro. Sin
                      esta línea la sección simplemente no aparece y el predio
                      parece climáticamente estable, que es la conclusión
                      opuesta a la que corresponde. */}
                  {datos.koppen_mapa_falla && (
                    <p className="text-[10px] text-clay-100/90 mt-1 leading-snug">
                      Sin proyección a futuro: {datos.koppen_mapa_falla}. La clase de arriba
                      es la calculada; volvé a actualizar el clima en un rato.
                    </p>
                  )}
                </div>
                {datos.aridez && (
                  <div className="text-right shrink-0">
                    <p className="text-[10px] uppercase tracking-wide text-bone-50/70">Aridez</p>
                    <p className="text-sm font-bold">{datos.aridez.clase}</p>
                    <p className="text-[10px] font-mono text-bone-50/70">P/ETP {datos.aridez.valor}</p>
                  </div>
                )}
              </div>

              {/* Qué quiere decir la clase.
                  Hasta acá la pantalla decía «Cwa · Subtropical de invierno
                  seco» y se terminaba: para quien no tiene la tabla de Köppen
                  en la cabeza eso es una sigla. Cada letra es una regla con un
                  número —el mes más cálido pasa de 22 °C, el mes más seco del
                  invierno recibe menos de un décimo del mes más lluvioso del
                  verano— y eso es lo que se escribe. Describe la CLASE, no este
                  predio: los grados y los milímetros de acá están abajo. */}
              {(() => {
                const t = textoKoppen(datos.koppen.codigo);
                return t && (
                  <p className="text-[11px] text-bone-50/85 leading-relaxed mt-2.5 pt-2.5 border-t border-bone-50/20">
                    {t.prosa}
                  </p>
                );
              })()}

              {/* Deriva climática: dónde estaba, dónde está, a dónde va.
                  Los tres valores salen del mismo mapa leído en tres períodos,
                  así que son comparables entre sí.

                  Aparecía sólo cuando la clase se movía en algún tramo. Ahora
                  aparece siempre que el mapa contestó, porque «no se mueve» es
                  una respuesta —y es la que le interesa a quien está por
                  plantar un monte—: sin la línea, el predio estable y el predio
                  que nadie miró se veían exactamente igual. */}
              {datos.koppen_deriva && (() => {
                /* El «hoy» de la tira es el del MAPA, no el de arriba.
                   Los tres períodos son tres lecturas del mismo mapa de Beck y
                   por eso son comparables; `yaCambio`, `vaACambiar` y `queCambia`
                   se calculan con ese presente. Cuando se calibra la lluvia, la
                   clase de arriba pasa a salir de las medias del predio, y
                   meterla acá rompía la tira: llegó a mostrar «Cwa → BSk → Cwa»
                   con «la clase es la misma en los tres períodos» debajo. La
                   diferencia entre la clase local y la del mapa se dice arriba,
                   que es donde significa algo. */
                const hoy = datos.koppen_mapa ?? datos.koppen;
                /* Y los dos veredictos se vuelven a sacar de los tres códigos que
                   esta tira muestra, en vez de confiar en los del motor. No es
                   desconfianza: un proyecto guardado antes de que existiera
                   `koppen_mapa` no lo trae, y ahí `hoy` cae en la clase local.
                   Recalculando acá, la tira no puede contradecirse a sí misma
                   venga de donde venga el dato. */
                const codPasado = datos.koppen_deriva.pasado?.codigo;
                const codFuturo = datos.koppen_deriva.futuro?.codigo;
                const yaCambio   = !!codPasado && codPasado !== hoy.codigo;
                const vaACambiar = !!codFuturo && codFuturo !== hoy.codigo;
                return (
                <div className="mt-2.5 pt-2.5 border-t border-bone-50/20">
                  <p className="text-[10px] uppercase tracking-wide text-bone-50/70 mb-1">
                    Cómo se mueve este clima
                  </p>
                  <div className="flex items-center gap-1.5 text-xs">
                    <Deriva
                      codigo={datos.koppen_deriva.pasado?.codigo}
                      periodo={datos.koppen_deriva.etiquetas.pasado}
                      apagado
                    />
                    <span className="text-bone-50/40">→</span>
                    <Deriva codigo={hoy.codigo} periodo="hoy" />
                    <span className="text-bone-50/40">→</span>
                    <Deriva
                      codigo={datos.koppen_deriva.futuro?.codigo}
                      periodo={datos.koppen_deriva.etiquetas.futuro}
                      apagado
                    />
                  </div>
                  {datos.koppen_deriva.queCambia && (yaCambio || vaACambiar) && (
                    <p className="text-[10px] text-bone-50/70 mt-1.5 leading-snug">
                      Lo que se mueve es {datos.koppen_deriva.queCambia}.
                      {vaACambiar
                        ? ' Un monte tarda treinta años en ser monte: la especie conviene elegirla para ese clima, no para el de hoy.'
                        : ' El salto ya ocurrió: lo que anduvo históricamente acá puede no ser lo que ande ahora.'}
                    </p>
                  )}

                  {/* La clase no se mueve. Se dice, en vez de callarlo: es un
                      resultado, y el que más tranquiliza a quien planta. */}
                  {!yaCambio && !vaACambiar && (
                    <p className="text-[10px] text-bone-50/70 mt-1.5 leading-snug">
                      La clase es la misma en los tres períodos: el tipo de clima del predio no
                      cambia. Adentro de una clase igual se mueven los números —una clase abarca
                      un rango ancho—, pero el régimen de fondo se mantiene.
                    </p>
                  )}

                  {/* Y qué era, y qué va a ser, en palabras. Sólo de los
                      períodos cuya clase es distinta de la de hoy: repetir el
                      mismo párrafo tres veces no informa nada. */}
                  {datos.koppen_deriva.pasado
                    && datos.koppen_deriva.pasado.codigo !== hoy.codigo && (
                    <ClaseDeOtroPeriodo
                      rotulo={`Era ${datos.koppen_deriva.etiquetas.pasado}`}
                      codigo={datos.koppen_deriva.pasado.codigo}
                    />
                  )}
                  {datos.koppen_deriva.futuro
                    && datos.koppen_deriva.futuro.codigo !== hoy.codigo && (
                    <ClaseDeOtroPeriodo
                      rotulo={`Va a ser ${datos.koppen_deriva.etiquetas.futuro}`}
                      codigo={datos.koppen_deriva.futuro.codigo}
                    />
                  )}

                  <p className="text-[9px] text-bone-50/50 mt-1.5 leading-snug">
                    Escenario intermedio (SSP2-4.5), el que se usa de referencia
                    para planificar. Es una proyección, no un pronóstico.
                  </p>
                </div>
                );
              })()}
            </div>
          )}

          {/* Resumen anual */}
          <div className="grid grid-cols-2 gap-2">
            {/* La lluvia es el único de estos números que todavía se puede mover:
                mientras CHIRPS está en vuelo, el valor que se muestra es el de la
                grilla de ~50 km de POWER y al llegar el satelital de ~5 km cambia.
                Decirlo acá y no sólo abajo en el bloque de calibración, que queda
                fuera de pantalla: el número que se lee es el de arriba. */}
            <StatCard
              icon={<Droplets className="w-3.5 h-3.5" />}
              label="Precipitación"
              value={`${datos.precip_anual_mm} mm`}
              sub={buscandoCHIRPS && !calibracion ? "anual · afinando…" : "anual"}
              color="water"
            />
            <StatCard icon={<Thermometer className="w-3.5 h-3.5" />} label="Temperatura" value={`${datos.tmean_anual_c}°C`}    sub="media anual" color="sun" />
            {datos.rh_anual_pct !== undefined && (
              <StatCard icon={<Droplets className="w-3.5 h-3.5" />} label="Humedad rel." value={`${datos.rh_anual_pct}%`}    sub="media anual" color="water" />
            )}
            <StatCard icon={<Droplets className="w-3.5 h-3.5" />} label="ETP"           value={`${datos.etp_anual_mm} mm`}     sub="anual Hargreaves" color="clay" />
            {datos.rad_anual_kwh !== undefined && (
              <StatCard icon={<Sun className="w-3.5 h-3.5" />}    label="Radiación"      value={`${datos.rad_anual_kwh}`}        sub="kWh/m²/día" color="sun" />
            )}
            <StatCard icon={<Wind className="w-3.5 h-3.5" />}    label="Viento ppal."   value={datos.viento_dir_ppal}          sub={datos.viento_medio_ms !== undefined ? `${datos.viento_medio_ms} m/s medio` : 'dirección'} color="moss" />
          </div>

          {/* Una dirección predominante sin su concentración engaña: un predio
              donde el viento entra siempre por el mismo lado y uno donde entra
              por dos lados opuestos muestran la misma flecha. La concentración
              es la longitud resultante media de la rosa de los doce meses
              (ver `lib/viento.ts`), y debajo de 0,66 la flecha deja de
              describir el año; el umbral es CONCENTRACION_MINIMA. */}
          {datos.viento_concentracion !== undefined && datos.viento_concentracion < CONCENTRACION_MINIMA && (
            <p className="mt-2 text-[10px] text-ink-700/70 leading-snug rounded-md bg-amber-50 border border-amber-200 px-2.5 py-1.5">
              La rosa del viento está partida (concentración{' '}
              <b className="tabular-nums">{datos.viento_concentracion}</b> de 1): el viento no entra
              siempre por el mismo lado, así que «{datos.viento_dir_ppal}» es un promedio de
              direcciones distintas. Mirá la columna de dirección mes a mes, y para orientar una
              cortina usá la pestaña Cortinas, que lee el trimestre más frío.
            </p>
          )}

          {/* Corrección de temperatura por altura.
              Va acá, pegada a los números que modifica, y no en una nota al pie:
              la temperatura, la ETP, el GDD y las heladas que se están leyendo
              arriba son las corregidas. Aparece sólo cuando hubo corrección —si
              el desnivel contra la celda es despreciable no hay nada que contar—.
              Ver lib/climaAltura.ts. */}
          {datos.correccion_altura && (
            <div className={`rounded-lg p-2.5 border ${
              datos.correccion_altura.confianza === 'gruesa'
                ? 'bg-clay-50 border-clay-200'
                : 'bg-bone-50 border-bone-200'
            }`}>
              <div className="flex items-start gap-2">
                <Mountain className="w-3.5 h-3.5 mt-0.5 shrink-0 text-ink-700/60" />
                <div>
                  <p className="text-xs font-semibold text-ink-900">
                    Temperatura corregida por altura
                    <span className="ml-1.5 font-mono font-normal text-ink-700/70">
                      {datos.correccion_altura.delta_c > 0 ? '+' : ''}
                      {formatearNumero(datos.correccion_altura.delta_c)} °C
                    </span>
                  </p>
                  <p className="text-[10px] text-ink-700/70 leading-relaxed mt-0.5">
                    {datos.correccion_altura.leyenda}
                  </p>
                  <p className="text-[10px] text-ink-700/50 leading-relaxed mt-1">
                    La lluvia no se corrige así: cambia con la altura pero no con un
                    gradiente, y eso lo resuelve la calibración de abajo.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Indicadores agronómicos */}
          <div className="grid grid-cols-3 gap-2">
            {datos.gdd_anual !== undefined && (
              <MiniStat icon={<Gauge className="w-3 h-3" />} label="GDD" value={`${datos.gdd_anual}`} sub="base 10°C" />
            )}
            {datos.amplitud_anual_c !== undefined && (
              <MiniStat icon={<Thermometer className="w-3 h-3" />} label="Amplitud" value={`${datos.amplitud_anual_c}°C`} sub="térmica" />
            )}
            {datos.viento_max_ms !== undefined && (
              <MiniStat icon={<Wind className="w-3 h-3" />} label="Racha máx." value={`${datos.viento_max_ms}`} sub="m/s" />
            )}
          </div>

          <GraficoMensual meses={datos.meses} />
          <RosaVientos meses={datos.meses} />
          {datos.heladas && <Heladas heladas={datos.heladas} />}
          <BalanceHidrico meses={datos.meses} />

          {/* Extremos y riesgo (serie diaria Open-Meteo/ERA5) */}
          <ExtremosBloque
            extremos={extremos} cargando={cargandoExt} error={errorExt}
            onCargar={handleCargarExtremos}
          />

          {/* Etapa G — el balance hídrico de verdad y la variabilidad entre años.
              Va después de Extremos y no antes porque se corre sobre la misma
              serie diaria: sin ella no hay años, y sin años el balance sería el
              del año promedio, que es justamente lo que este bloque desmiente. */}
          <BalanceHidricoBloque
            extremos={extremos}
            etpHargreaves_mm={datos.etp_anual_mm}
            viento_ms={datos.viento_medio_ms ?? null}
            rh_pct={datos.rh_anual_pct ?? null}
            aguaUtil_mm={aguaUtil_mm}
            precipClimatologia_mm={datos.precip_anual_mm}
            precipCalibrada={datos.calibracion !== undefined}
          />

          {/* La bioconstrucción se mudó a Infraestructuras (grupo 4 · Zonas) el
              07/10/2026. Estaba acá porque las tres variables que los códigos
              usan de verdad —zona del IECC, hielo-deshielo y lluvia batiente—
              salen de esta misma serie, pero eso es de dónde sale el dato y no
              dónde se toma la decisión: nadie entra a Clima a elegir con qué
              levanta una pared. Sigue alimentándose de esta serie, desde allá. */}
          <p className="text-[10px] text-ink-700/50 leading-snug">
            Con qué técnica de tierra o de paja se puede construir con este clima se ve en{' '}
            <b className="text-ink-700/70">Zonas · Infraestructuras</b>, que es donde se decide.
          </p>

          <CalibracionPrecipBloque
            calibracion={calibracion}
            onCalibracion={onCalibracion}
            precipCruda={precipCruda}
            precipActual={datos.precip_anual_mm}
            pendientePct={pendientePct}
            buscandoCHIRPS={buscandoCHIRPS}
          />

          {/* Fuente + Weather Spark */}
          <div className="text-xs text-ink-700/50 leading-relaxed pt-1 border-t border-bone-200">
            <p className="mb-1">📡 {datos.fuente}</p>
            <p className="italic mb-2">ETP por Hargreaves y Köppen-Geiger (Peel et al. 2007) — orientativos.</p>
            <a
              href={weatherSparkURL(datos.lat, datos.lng)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-water-500 hover:text-water-700 font-medium transition-colors"
            >
              <ExternalLink className="w-3 h-3" />
              Ver en Weather Spark
            </a>
          </div>
        </>
      )}
    </div>
  );
}

// ─── Stat Card ────────────────────────────────────────────────────────────────

function StatCard({ icon, label, value, sub, color }: {
  icon: React.ReactNode; label: string; value: string; sub: string;
  color: 'water' | 'sun' | 'clay' | 'moss';
}) {
  const colors = { water: 'text-water-500', sun: 'text-sun-500', clay: 'text-clay-700', moss: 'text-moss-700' };
  return (
    <div className="bg-white rounded-xl p-3 border border-bone-200">
      <div className={`flex items-center gap-1 mb-1 ${colors[color]}`}>{icon}<p className="text-xs">{label}</p></div>
      <p className="font-mono text-sm font-bold text-ink-900">{value}</p>
      <p className="text-xs text-ink-700/50">{sub}</p>
    </div>
  );
}

function MiniStat({ icon, label, value, sub }: { icon: React.ReactNode; label: string; value: string; sub: string }) {
  return (
    <div className="bg-bone-50 rounded-lg p-2 border border-bone-200 text-center">
      <div className="flex items-center justify-center gap-1 text-ink-700/60 mb-0.5">{icon}<span className="text-[9px] uppercase">{label}</span></div>
      <p className="font-mono text-xs font-bold text-ink-900">{value}</p>
      <p className="text-[9px] text-ink-700/50">{sub}</p>
    </div>
  );
}

// ─── Extremos y clima de riesgo ─────────────────────────────────────────────────

function ExtremosBloque({ extremos, cargando, error, onCargar }: {
  extremos: Extremos | null; cargando: boolean; error: string | null; onCargar: () => void;
}) {
  if (!extremos) {
    return (
      <div className="bg-water-500/5 rounded-xl border border-water-500/20 p-3">
        <div className="flex items-center gap-1.5 mb-1">
          <TriangleAlert className="w-3.5 h-3.5 text-water-700" />
          <p className="text-xs font-semibold text-ink-700">Extremos y clima de riesgo</p>
        </div>
        <p className="text-[11px] text-ink-700/60 leading-snug mb-2">
          Serie diaria (ERA5, 1991–2025): tormenta de diseño, heladas con percentiles, rachas
          secas y variabilidad — para dimensionar represas, vertederos y swales con criterio.
        </p>
        {error && <p className="text-[10px] text-clay-600 mb-2 leading-tight">{error}</p>}
        <button
          onClick={onCargar}
          disabled={cargando}
          className="w-full flex items-center justify-center gap-1.5 py-1.5 bg-water-700 hover:bg-water-800 disabled:opacity-50 text-bone-50 rounded-lg text-[11px] font-medium transition-colors"
        >
          {cargando ? <Loader2 className="w-3 h-3 animate-spin" /> : <CloudRain className="w-3 h-3" />}
          {cargando ? 'Calculando 35 años…' : 'Calcular extremos y riesgo'}
        </button>
      </div>
    );
  }

  const { heladas, tormenta, sequia, precip_anual, calor, calibracion_serie: cs } = extremos;

  return (
    <div className="bg-white rounded-xl border border-bone-200 overflow-hidden">
      <div className="px-3 py-2 bg-ink-950 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <TriangleAlert className="w-3.5 h-3.5 text-bone-300" />
          <p className="text-[11px] font-bold text-bone-100 uppercase tracking-wide">Extremos y riesgo</p>
        </div>
        <p className="text-[9px] font-mono text-bone-400">{extremos.periodo} · {extremos.anios} años</p>
      </div>

      <div className="p-3 space-y-3">
        {/* La calibración llegó hasta acá —y hasta dónde no—.
            Va arriba de todo y a la vista: lo que sigue está mitad escalado al
            dato local y mitad no, y cuál es cuál decide con qué número se
            dimensiona un vertedero. Ver lib/climaCalibracionSerie.ts. */}
        {cs && (
          <div className="rounded-lg bg-moss-50 border border-moss-200 px-2.5 py-2">
            <p className="text-[10px] text-ink-800 leading-snug">
              <b>Esta serie está escalada al dato local.</b> De{' '}
              <span className="font-mono">{formatearNumero(cs.antes_mm)}</span> a{' '}
              <span className="font-mono">{formatearNumero(cs.despues_mm)} mm/año</span>
              {cs.fuente ? <> con {cs.fuente}</> : null} (×
              {formatearHasta(cs.factor_anual, 2)}
              {cs.modo === 'mensual' ? ', mes por mes' : ''}). Lo escalado son las
              acumulaciones: el balance hídrico y los totales del año.{' '}
              <b>La tormenta de diseño de acá abajo no.</b>
            </p>
            <Cautela claim="Por qué la tormenta queda sin calibrar.">
              {cs.advertencias.map((a, i) => <p key={i} className="mb-1">{a}</p>)}
              <p className="text-[9px] text-ink-700/45 mt-1">{FUENTE_ESCALADO_LINEAL}</p>
            </Cautela>
          </div>
        )}

        {/* Tormenta de diseño */}
        <div>
          <div className="flex items-center gap-1 mb-1 text-water-700">
            <CloudRain className="w-3 h-3" />
            <p className="text-[11px] font-semibold">
              Tormenta de diseño (P24h){cs ? <span className="font-normal text-ink-700/50"> · sin calibrar</span> : null}
            </p>
          </div>
          <div className="grid grid-cols-3 gap-1">
            {tormenta.recurrencias.map(r => (
              <div key={r.periodo_retorno} className="bg-water-500/8 rounded-lg py-1.5 text-center">
                <p className="text-[9px] text-ink-700/60">T {r.periodo_retorno} años</p>
                <p className="font-mono text-xs font-bold text-water-800">{r.mm} mm</p>
              </div>
            ))}
          </div>
          <p className="text-[9px] text-ink-700/50 mt-1 leading-tight">
            Máx. registrada {tormenta.p24h_max_registrada} mm. Base para vertederos, alcantarillas
            y separación de swales.
          </p>
        </div>

        {/* Heladas */}
        <div className="border-t border-bone-200 pt-2">
          <div className="flex items-center gap-1 mb-1 text-ink-700">
            <Snowflake className="w-3 h-3" />
            <p className="text-[11px] font-semibold">Heladas (tmin ≤ 0 °C)</p>
          </div>
          {heladas.hay_heladas ? (
            <div className="space-y-1 text-[10px] text-ink-700/80">
              {heladas.ultima_helada && (
                <p><span className="text-ink-700/50">Última (fin invierno):</span>{' '}
                  <b className="font-mono">{heladas.ultima_helada.p50}</b>{' '}
                  <span className="text-ink-700/40">({heladas.ultima_helada.p10}–{heladas.ultima_helada.p90})</span></p>
              )}
              {heladas.primera_helada && (
                <p><span className="text-ink-700/50">Primera (otoño):</span>{' '}
                  <b className="font-mono">{heladas.primera_helada.p50}</b>{' '}
                  <span className="text-ink-700/40">({heladas.primera_helada.p10}–{heladas.primera_helada.p90})</span></p>
              )}
              {heladas.periodo_libre_dias && (
                <p><span className="text-ink-700/50">Período libre de heladas:</span>{' '}
                  <b className="font-mono">{heladas.periodo_libre_dias.p50} días</b>{' '}
                  <span className="text-ink-700/40">({heladas.periodo_libre_dias.p10}–{heladas.periodo_libre_dias.p90})</span></p>
              )}
              <p className="text-ink-700/50">{heladas.dias_helada_anio} días de helada/año promedio.</p>
              <p className="text-[9px] text-ink-700/40 italic leading-tight">El reanálisis (~10 km) suele
                subestimar heladas en valles y hondonadas — verificá con registros locales.</p>
            </div>
          ) : (
            <p className="text-[10px] text-ink-700/60">Sin heladas registradas en el período (zona libre de heladas según ERA5).</p>
          )}
        </div>

        {/* Sequía + variabilidad + calor */}
        <div className="border-t border-bone-200 pt-2 grid grid-cols-3 gap-2">
          <MiniStat icon={<CalendarClock className="w-3 h-3" />} label="Racha seca" value={`${sequia.racha_anual_p50}d`} sub={`máx ${sequia.racha_max_dias}d`} />
          <MiniStat icon={<Droplets className="w-3 h-3" />} label="Lluvia CV" value={`${precip_anual.cv_pct}%`} sub={`${precip_anual.min_mm}–${precip_anual.max_mm}mm`} />
          <MiniStat icon={<Thermometer className="w-3 h-3" />} label="Calor" value={`${calor.dias_ge_35}d`} sub="≥35°C/año" />
        </div>

        <p className="text-[9px] text-ink-700/45 italic leading-tight border-t border-bone-200 pt-2">
          {/* «de esta serie» y no «del predio»: estos dos números salen del reanálisis y
              no de la climatología que imprime el panel unos centímetros más arriba.
              Sin esa aclaración se leían como el mismo dato, y acá diferían un 59 %. */}
          {extremos.fuente}. Tormenta: {tormenta.metodo}. Precip. media de esta serie{' '}
          {precip_anual.media_mm} mm/año, ET0 {extremos.et0_anual_mm} mm/año.
          Orientativo — verificar con estaciones locales.
        </p>
      </div>
    </div>
  );
}

// ─── Gráfico mensual ──────────────────────────────────────────────────────────

/**
 * Un eslabón de la deriva climática: la clase y de qué período es. El presente
 * va destacado y los otros dos apagados, para que se lea de un vistazo dónde
 * está parado el predio hoy dentro de la trayectoria.
 */
/**
 * Qué clima era, o qué clima va a ser, dicho en palabras. Va debajo de la
 * cadena de códigos: el `Dfb → Cfb` de arriba es exacto y no se entiende solo.
 */
function ClaseDeOtroPeriodo({ rotulo, codigo }: { rotulo: string; codigo: string }) {
  const t = textoKoppen(codigo);
  if (!t) return null;
  return (
    <div className="mt-2 pt-2 border-t border-bone-50/15">
      <p className="text-[10px] font-semibold text-bone-50/85 leading-snug">
        {rotulo} · <span className="font-mono">{t.codigo}</span>, {t.titulo}
      </p>
      <p className="text-[10px] text-bone-50/65 leading-relaxed mt-0.5">{t.prosa}</p>
    </div>
  );
}

function Deriva({ codigo, periodo, apagado }: { codigo?: string; periodo: string; apagado?: boolean }) {
  return (
    <div className={`text-center px-1.5 py-1 rounded ${apagado ? 'bg-bone-50/10' : 'bg-bone-50/25'}`}>
      <p className={`font-bold leading-none ${apagado ? 'text-bone-50/70' : 'text-bone-50'}`}>
        {codigo ?? '—'}
      </p>
      <p className="text-[9px] text-bone-50/60 leading-none mt-0.5">{periodo}</p>
    </div>
  );
}

function GraficoMensual({ meses }: { meses: MesDato[] }) {
  const maxVal = Math.max(...meses.map(m => Math.max(m.precip_mm, m.etp_mm)), 1);
  const H = 72;
  return (
    <div className="bg-white rounded-xl border border-bone-200 overflow-hidden">
      <div className="px-3 py-2 border-b border-bone-200 flex items-center justify-between">
        <p className="text-xs font-medium text-ink-700">Precipitación vs ETP mensual</p>
        <div className="flex items-center gap-3 text-xs text-ink-700/60">
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-water-500 inline-block" />Precip.</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-clay-500 inline-block" />ETP</span>
        </div>
      </div>
      <div className="px-2 pt-2 pb-1">
        <div className="flex items-end gap-0.5" style={{ height: H }}>
          {meses.map((m, i) => (
            <div key={i} className="flex-1 flex items-end gap-px">
              <div className="flex-1 flex flex-col justify-end" title={`${m.mes}: ${m.precip_mm} mm`}>
                <div className="bg-water-500 rounded-t-sm opacity-80" style={{ height: (m.precip_mm / maxVal) * H, minHeight: 1 }} />
              </div>
              <div className="flex-1 flex flex-col justify-end" title={`ETP ${m.mes}: ${m.etp_mm} mm`}>
                <div className="bg-clay-500 rounded-t-sm opacity-80" style={{ height: (m.etp_mm / maxVal) * H, minHeight: 1 }} />
              </div>
            </div>
          ))}
        </div>
        <div className="flex mt-1">
          {meses.map((m, i) => <div key={i} className="flex-1 text-center"><span className="text-[9px] text-ink-700/50">{m.mes.slice(0,1)}</span></div>)}
        </div>
      </div>
    </div>
  );
}

// ─── Rosa de vientos mensual ──────────────────────────────────────────────────

function RosaVientos({ meses }: { meses: MesDato[] }) {
  const hayDir = meses.some(m => m.viento_dir_deg !== undefined);
  if (!hayDir) return null;
  const maxV = Math.max(...meses.map(m => m.viento_ms), 1);
  return (
    <div className="bg-white rounded-xl border border-bone-200 overflow-hidden">
      <div className="px-3 py-2 border-b border-bone-200 flex items-center gap-1.5">
        <Navigation className="w-3.5 h-3.5 text-moss-700" />
        <p className="text-xs font-medium text-ink-700">Viento predominante por mes</p>
      </div>
      <div className="grid grid-cols-6 gap-1 p-2">
        {meses.map((m, i) => {
          const intensidad = m.viento_ms / maxV; // 0..1
          return (
            <div key={i} className="flex flex-col items-center gap-0.5 py-1 rounded-lg bg-bone-50" title={`${m.mes}: ${m.viento_dir ?? '—'} · ${m.viento_ms} m/s${m.viento_max_ms ? ` (máx ${m.viento_max_ms})` : ''}`}>
              <span className="text-[9px] text-ink-700/60 font-medium">{m.mes}</span>
              {/* Flecha de procedencia del viento */}
              <svg viewBox="0 0 24 24" className="w-5 h-5" style={{ transform: `rotate(${(m.viento_dir_deg ?? 0)}deg)` }}>
                <path d="M12 3 L12 21 M12 3 L8 8 M12 3 L16 8" stroke="#2E7D32" strokeWidth={2} fill="none"
                  strokeLinecap="round" strokeLinejoin="round" opacity={0.4 + intensidad * 0.6} />
              </svg>
              <span className="text-[9px] font-semibold text-moss-900">{m.viento_dir ?? '—'}</span>
              <span className="text-[8px] font-mono text-ink-700/50">{m.viento_ms}</span>
            </div>
          );
        })}
      </div>
      <p className="px-3 pb-2 text-[9px] text-ink-700/45 leading-tight">
        La flecha indica la dirección desde la que sopla el viento (procedencia). Intensidad de color ∝ velocidad media (m/s).
      </p>
    </div>
  );
}

// ─── Heladas ──────────────────────────────────────────────────────────────────

function Heladas({ heladas }: { heladas: NonNullable<DatosClima['heladas']> }) {
  return (
    <div className="bg-white rounded-xl border border-bone-200 p-3">
      <div className="flex items-center gap-1.5 mb-2">
        <Snowflake className="w-3.5 h-3.5 text-water-500" />
        <p className="text-xs font-medium text-ink-700">Heladas (estimación)</p>
      </div>
      <p className="text-xs text-ink-700/70 mb-2">{heladas.periodo_libre}</p>
      {heladas.meses_riesgo.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {heladas.meses_riesgo.map(m => (
            <span key={m} className={`text-[9px] px-1.5 py-0.5 rounded ${heladas.meses_seguras.includes(m) ? 'bg-water-500/15 text-water-700 font-semibold' : 'bg-bone-100 text-ink-700/60'}`}>
              {m}
            </span>
          ))}
        </div>
      )}
      <p className="text-[9px] text-ink-700/45 mt-2 leading-tight">
        Riesgo estimado a partir de la temperatura mínima media mensual (azul intenso = mínima media ≤ 0 °C). Orientativo.
      </p>
    </div>
  );
}

// ─── Balance hídrico ──────────────────────────────────────────────────────────

function BalanceHidrico({ meses }: { meses: MesDato[] }) {
  const maxAbs = Math.max(...meses.map(m => Math.abs(m.balance_mm)), 1);
  const H = 48;
  const hayRH = meses.some(m => m.rh_pct !== undefined);
  return (
    <div className="bg-white rounded-xl border border-bone-200 overflow-hidden">
      <div className="px-3 py-2 border-b border-bone-200">
        <p className="text-xs font-medium text-ink-700">Lluvia menos demanda mensual (P − ETP)</p>
      </div>
      <div className="px-2 pt-2 pb-1">
        <div className="relative" style={{ height: H * 2 }}>
          <div className="absolute w-full h-px bg-bone-200" style={{ top: H }} />
          <div className="flex items-stretch gap-0.5 h-full">
            {meses.map((m, i) => {
              const pos = m.balance_mm >= 0;
              const h = (Math.abs(m.balance_mm) / maxAbs) * H;
              return (
                <div key={i} className="flex-1 flex flex-col" title={`${m.mes}: ${m.balance_mm > 0 ? '+' : ''}${m.balance_mm} mm`}>
                  <div className="flex-none flex items-end justify-center" style={{ height: H }}>
                    {pos && <div className="w-full bg-moss-500 rounded-t-sm opacity-80" style={{ height: h, minHeight: pos ? 1 : 0 }} />}
                  </div>
                  <div className="flex-none flex items-start justify-center" style={{ height: H }}>
                    {!pos && <div className="w-full bg-clay-500 rounded-b-sm opacity-80" style={{ height: h, minHeight: !pos ? 1 : 0 }} />}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="flex mt-0.5">
          {meses.map((m, i) => <div key={i} className="flex-1 text-center"><span className="text-[9px] text-ink-700/50">{m.mes.slice(0,1)}</span></div>)}
        </div>
        {/* Estas barras NO son el excedente ni el déficit, y así se llamaban.
            Son lluvia menos demanda: el primer paso del procedimiento, antes de
            que el suelo entre en el medio. El excedente y el déficit están en el
            bloque de balance hídrico, y pueden ser muy distintos de esto. */}
        <div className="flex justify-between text-xs text-ink-700/50 mt-0.5 px-0.5">
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-moss-500 inline-block opacity-80" />Llueve más que la demanda</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-clay-500 inline-block opacity-80" />La demanda supera la lluvia</span>
        </div>
      </div>
      <div className="border-t border-bone-200 overflow-x-auto">
        <table className="w-full text-xs min-w-[440px]">
          <thead>
            <tr className="bg-bone-50">
              <th className="text-left px-3 py-1.5 text-ink-700/60 font-medium">Mes</th>
              <th className="text-right px-2 py-1.5 text-water-500 font-medium">Precip.</th>
              <th className="text-right px-2 py-1.5 text-clay-700 font-medium">ETP</th>
              <th className="text-right px-2 py-1.5 text-ink-700/60 font-medium">Balance</th>
              <th className="text-right px-2 py-1.5 text-ink-700/60 font-medium">T med.</th>
              {hayRH && <th className="text-right px-3 py-1.5 text-water-500 font-medium">HR</th>}
            </tr>
          </thead>
          <tbody>
            {meses.map((m, i) => (
              <tr key={i} className={`border-t border-bone-200/50 ${i % 2 === 0 ? '' : 'bg-bone-50/60'}`}>
                <td className="px-3 py-1.5 font-medium text-ink-700">{m.mes}</td>
                <td className="px-2 py-1.5 text-right font-mono text-water-500">{m.precip_mm}</td>
                <td className="px-2 py-1.5 text-right font-mono text-clay-700">{m.etp_mm}</td>
                <td className={`px-2 py-1.5 text-right font-mono font-semibold ${m.balance_mm >= 0 ? 'text-moss-700' : 'text-clay-700'}`}>
                  {m.balance_mm > 0 ? '+' : ''}{m.balance_mm}
                </td>
                <td className="px-2 py-1.5 text-right font-mono text-ink-700/70">{m.tmean_c}°C</td>
                {hayRH && <td className="px-3 py-1.5 text-right font-mono text-water-500">{m.rh_pct !== undefined ? `${m.rh_pct}%` : '—'}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/**
 * Calibración manual de la precipitación.
 *
 * Por qué existe: la lluvia de los reanálisis de grilla gruesa (NASA POWER
 * ~50 km) borra el efecto orográfico. Medido en Aguas Buenas (PR): la grilla da
 * 1121 mm/año donde llueven ~1879 mm, y por eso el balance hídrico daba negativo
 * incluso en climas muy húmedos. El sesgo varía según el sitio (0.58×–1.42× en
 * las pruebas), así que no hay factor global: lo corrige el dato de la estación
 * que el profesional conoce.
 */
function CalibracionPrecipBloque({
  calibracion, onCalibracion, precipCruda, precipActual, pendientePct, buscandoCHIRPS,
}: {
  calibracion:   CalibracionPrecip | null;
  onCalibracion: (c: CalibracionPrecip | null) => void;
  precipCruda:   number | null;
  precipActual:  number;
  pendientePct:  number | null;
  buscandoCHIRPS: boolean;
}) {
  const [anual, setAnual]   = useState(calibracion?.anual_mm ? String(calibracion.anual_mm) : '');
  const [fuente, setFuente] = useState(calibracion?.fuente ?? '');
  const [abierto, setAbierto] = useState(false);
  const [mensual, setMensual] = useState<string[]>(
    calibracion?.mensual_mm?.map(String) ?? Array(12).fill(''),
  );

  const factor = calibracion && precipCruda ? precipActual / precipCruda : null;
  const quebrado = (pendientePct ?? 0) > 8;

  const aplicarAnual = () => {
    const v = parseFloat(anual.replace(',', '.'));
    if (Number.isFinite(v) && v > 0) onCalibracion({ modo: 'anual', anual_mm: v, fuente: fuente.trim() || undefined, origen: 'manual' });
  };
  const aplicarMensual = () => {
    const vals = mensual.map(s => parseFloat(s.replace(',', '.')));
    if (vals.every(v => Number.isFinite(v) && v >= 0)) {
      onCalibracion({ modo: 'mensual', mensual_mm: vals, fuente: fuente.trim() || undefined, origen: 'manual' });
    }
  };

  const esAuto = calibracion?.origen === 'chirps';

  const inputCls = 'w-full px-2 py-1 rounded border border-bone-200 bg-white text-ink-900 text-xs placeholder-ink-700/30 focus:outline-none focus:border-moss-500';

  return (
    <div className="rounded-lg border border-bone-200 bg-bone-50/60 p-3 space-y-2">
      <div className="flex items-center gap-1.5">
        <CloudRain className="w-3.5 h-3.5 text-water-500" />
        <p className="text-xs font-semibold text-ink-900">Calibrar precipitación</p>
      </div>

      {buscandoCHIRPS && !calibracion && (
        <p className="text-[11px] text-ink-700/60 flex items-center gap-1.5">
          <CloudRain className="w-3.5 h-3.5 shrink-0 animate-pulse text-water-500" />
          Buscando la lluvia de CHIRPS (~5 km) para este punto…
        </p>
      )}

      {calibracion ? (
        <div className="rounded border border-moss-200 bg-moss-50 px-2 py-1.5 space-y-1">
          <p className="text-[11px] text-moss-900">
            {esAuto ? 'Afinada a ' : 'Calibrada a '}
            <span className="font-semibold">{precipActual} mm/año</span>
            {precipCruda ? <> · la grilla de ~50 km daba {precipCruda} mm</> : null}
            {factor ? <> (×{factor.toFixed(2)})</> : null}
          </p>
          {calibracion.fuente && <p className="text-[10px] text-ink-700/60">Fuente: {calibracion.fuente}</p>}
          {esAuto && (
            <p className="text-[10px] text-ink-700/60 leading-relaxed">
              Dato satelital de ~5 km, mucho más fino que el de POWER. Si tenés el de una
              estación cercana, cargalo abajo y tiene prioridad.
            </p>
          )}
          <button
            onClick={() => { onCalibracion(null); setAnual(''); }}
            className="text-[10px] text-clay-700 hover:underline"
          >
            {esAuto ? 'Volver al dato crudo (~50 km)' : 'Quitar calibración'}
          </button>
        </div>
      ) : null}

      {(!calibracion || esAuto) && (
        <>
          <p className="text-[11px] text-ink-700/60 leading-relaxed">
            {esAuto
              ? <>Un dato medido en el campo siempre gana. Si tenés el de una estación cercana o tu propio
                  pluviómetro, cargalo acá y reemplaza al satelital.</>
              : <>El dato satelital es de grilla gruesa (~50 km) y suele <strong>subestimar la lluvia</strong> en
                  terreno quebrado. Si conocés el valor de una estación cercana, cargalo y se re-escala la curva mensual.</>}
          </p>
          {quebrado && !esAuto && (
            <p className="text-[11px] text-clay-700 flex gap-1.5">
              <TriangleAlert className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              Pendiente media {pendientePct!.toFixed(0)} %: terreno quebrado, conviene calibrar.
            </p>
          )}
          <div className="flex items-end gap-1.5">
            <label className="flex-1">
              <span className="block text-[10px] text-ink-700/50 uppercase tracking-wide mb-0.5">Lluvia anual conocida (mm)</span>
              <input className={inputCls} value={anual} onChange={e => setAnual(e.target.value)} placeholder={precipCruda ? String(precipCruda) : '850'} inputMode="decimal" />
            </label>
            <button onClick={aplicarAnual} className="px-2.5 py-1 rounded bg-moss-700 hover:bg-moss-900 text-bone-50 text-xs font-medium transition-colors">
              Aplicar
            </button>
          </div>
          <label className="block">
            <span className="block text-[10px] text-ink-700/50 uppercase tracking-wide mb-0.5">Fuente del dato (opcional)</span>
            <input className={inputCls} value={fuente} onChange={e => setFuente(e.target.value)} placeholder="Estación INTA, vecino, pluviómetro propio…" />
          </label>

          <button onClick={() => setAbierto(a => !a)} className="text-[10px] text-water-500 hover:underline">
            {abierto ? '− Ocultar' : '+ Cargar los 12 meses'} (más preciso)
          </button>
          {abierto && (
            <div className="space-y-1.5">
              <div className="grid grid-cols-6 gap-1">
                {['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'].map((m, i) => (
                  <label key={m} className="block">
                    <span className="block text-[9px] text-ink-700/40 text-center">{m}</span>
                    <input
                      className="w-full px-1 py-0.5 rounded border border-bone-200 bg-white text-ink-900 text-[10px] font-mono text-center focus:outline-none focus:border-moss-500"
                      value={mensual[i]}
                      onChange={e => setMensual(v => v.map((x, j) => (j === i ? e.target.value : x)))}
                      inputMode="decimal"
                    />
                  </label>
                ))}
              </div>
              <button onClick={aplicarMensual} className="w-full px-2.5 py-1 rounded bg-moss-700 hover:bg-moss-900 text-bone-50 text-xs font-medium transition-colors">
                Aplicar los 12 meses
              </button>
            </div>
          )}
        </>
      )}
      <p className="text-[10px] text-ink-700/40 leading-relaxed">
        Sólo cambia la lluvia. La ETP no se toca, y el balance, la aridez y el Köppen se recalculan.
      </p>
    </div>
  );
}

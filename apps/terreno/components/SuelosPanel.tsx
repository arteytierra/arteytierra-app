'use client';

import { formatearDecimales, formatearNumero } from '@arteytierra/i18n/numeros';
import { useCallback } from 'react';
import { Layers, MapPin, Droplets, Waves, AlertTriangle, Cloud, Sprout, Bug, TreePine, Mountain } from 'lucide-react';
import { obtenerSuelo, type DatosSuelo, type InterpItem, type CapaSuelo } from '@/lib/suelos';
import { PASO_SUELO_HABITUAL } from '@/lib/sueloFuentes';
import {
  porQueEsteSuelo, ROTULO_HUMEDAD, ROTULO_TERMICO, ROTULO_INTENSIDAD, FUENTES_POR_QUE,
  type PorQueEsteSuelo, type LecturaSuelo,
} from '@/lib/sueloPorQue';
import {
  CONSECUENCIA, confianzaDelMapa, ladoEquivalenteKm,
  ROTULO_CONFIANZA, ROCA_NO_ES_MATERIAL_PARENTAL, FUENTE_MACROSTRAT,
  type RocaMadre,
} from '@/lib/rocaMadre';
import { centroide, type DatosClima } from '@/lib/clima';
import { avisosGuardados } from '@/lib/aviso';
import { decirFuente } from '@/lib/fuenteDicha';
import { useLocale, useFalla, useOracion, useTextos, useTextosRicos } from '@/lib/contextoIdioma';
import { Cautela } from './Cautela';
import type { Mojon } from '@/lib/types';
import type { Locale } from '@arteytierra/i18n/config';

interface Props {
  mojones:    Mojon[];
  datos:      DatosSuelo | null;
  onDatos:    (d: DatosSuelo) => void;
  cargando:   boolean;
  onCargando: (v: boolean) => void;
  error:      string | null;
  onError:    (e: string | null) => void;
  /** Para explicar por qué el suelo es así. Sin esto la sección no aparece. */
  datosClima:  DatosClima | null;
  onIrAClima:  () => void;
}

export function SuelosPanel({
  mojones, datos, onDatos, cargando, onCargando, error, onError, datosClima, onIrAClima,
}: Props) {

  const locale = useLocale();
  const t  = useTextos();
  const tr = useTextosRicos();
  const falla = useFalla();
  const oracion = useOracion();
  const parrafo = (x: Parameters<typeof avisosGuardados>[0]) => avisosGuardados(x).map(a => oracion(a)).join(' ');
  const centro = mojones.length > 0 ? centroide(mojones) : null;
  const porQue = porQueEsteSuelo(datos, datosClima);

  const handleAnalizar = useCallback(async () => {
    if (!centro) return;
    onCargando(true);
    onError(null);
    try {
      const d = await obtenerSuelo(centro.lat, centro.lng);
      onDatos(d);
    } catch (e) {
      onError(falla(e, 'No se pudo consultar SoilGrids.'));
    } finally {
      onCargando(false);
    }
  }, [centro, onDatos, onCargando, onError, falla]);

  return (
    <div className="space-y-4">
      <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide">
        {t('Análisis de suelo')}
      </p>

      {/* ── Sin mojones ──────────────────────────────────────────────────────── */}
      {!centro ? (
        <div className="text-center py-8 px-4 space-y-2">
          <MapPin className="w-8 h-8 text-moss-700/40 mx-auto" />
          <p className="text-xs text-ink-700/60">
            {t('Agregá mojones al terreno para analizar su suelo.')}
          </p>
        </div>
      ) : (
        <>
          {/* Encabezado del análisis */}
          <div className="bg-white rounded-xl border border-bone-200 p-3 space-y-2">
            <p className="text-xs text-ink-700/60">
              {t('Centroide del predio')}
            </p>
            <p className="font-mono text-xs text-ink-900">
              {centro.lat.toFixed(5)}, {centro.lng.toFixed(5)}
            </p>
            {/*
              Antes de consultar no se sabe qué fuente le toca al punto —donde
              hay relevamiento nacional manda ése— ni por cuál de los dos
              caminos va a contestar SoilGrids. Así que acá va lo único cierto,
              y la fuente exacta la imprime el resultado más abajo.
            */}
            <p className="text-[10px] text-ink-700/75 leading-relaxed">
              {t('Piso global: ISRIC SoilGrids v2.0, grilla de {paso}; donde hay relevamiento nacional de campo se usa ése. Valores orientativos — no reemplazan análisis de laboratorio.', {
                paso: PASO_SUELO_HABITUAL,
              })}
            </p>
            <button
              onClick={handleAnalizar}
              disabled={cargando}
              className="w-full flex items-center justify-center gap-1.5 px-4 py-2 bg-moss-700 hover:bg-moss-900 disabled:opacity-50 text-bone-50 rounded-lg text-xs font-medium transition-colors"
            >
              <Layers className="w-3.5 h-3.5" />
              {cargando
                ? t('Consultando SoilGrids…')
                : datos ? t('Actualizar datos') : t('Analizar suelo')}
            </button>
            {error && (
              <p className="text-xs text-clay-700 bg-clay-100 rounded-lg p-2">{error}</p>
            )}
          </div>

          {/* ── Resultados ───────────────────────────────────────────────────── */}
          {datos && !cargando && (
            <>
              {/* Propiedades principales */}
              <div className="grid grid-cols-2 gap-2">
                <SueloStat label={t('pH')} value={formatearDecimales(datos.ph, 1, locale)} interp={datos.interp.ph} />
                <SueloStat label={t('Carbono org.')} value={`${formatearDecimales(datos.carbono_org, 1, locale)} g/kg`} interp={datos.interp.carbono} />
                <SueloStat label={t('Fertilidad')} value={t(datos.interp.fertilidad.clase)} interp={datos.interp.fertilidad} />
                <SueloStat label={t('Densidad ap.')} value={`${formatearDecimales(datos.densidad_ap, 2, locale)} g/cm³`} interp={null} />
              </div>

              {/* Textura */}
              <div className="bg-white rounded-xl border border-bone-200 p-3 space-y-2">
                <p className="text-xs font-medium text-ink-700">{t('Textura del suelo')}</p>
                <p className="font-mono text-base font-bold text-ink-900">
                  {t(datos.clase_textura)}
                </p>
                <div className="space-y-1">
                  <TexturaBar label={t('Arcilla')} valor={datos.arcilla} color="bg-clay-500" />
                  <TexturaBar label={t('Limo')}    valor={datos.limo}    color="bg-sun-500" />
                  <TexturaBar label={t('Arena')}   valor={datos.arena}   color="bg-bone-400" />
                </div>
                <p className="text-[10px] text-ink-700/75 leading-relaxed">
                  {t(datos.interp.textura.descripcion)}
                </p>
              </div>

              {/* Nitrógeno */}
              <div className="bg-white rounded-xl border border-bone-200 p-3">
                <p className="text-xs font-medium text-ink-700 mb-1">{t('Nitrógeno total')}</p>
                <p className="font-mono text-sm font-bold text-ink-900">
                  {formatearDecimales(datos.nitrogeno, 2, locale)} g/kg
                </p>
                <p className="text-[10px] text-ink-700/75 mt-0.5">
                  {datos.nitrogeno >= 1
                    ? t('Nivel adecuado')
                    : datos.nitrogeno >= 0.5
                      ? t('Nivel medio — incorporar leguminosas')
                      : t('Nivel bajo — enriquecer con N orgánico')}
                </p>
              </div>

              {/* Turba o suelo orgánico — antes que el perfil a propósito: si el
                  predio está sobre turba, eso manda sobre todos los demás
                  números del panel. */}
              {datos.organico && (
              <div className={`rounded-xl border p-3 space-y-1.5 ${
                datos.organico.nivel === 'turba'
                  ? 'bg-clay-100 border-clay-300'
                  : 'bg-sun-300/20 border-sun-300'
              }`}>
                <p className="text-xs font-semibold text-clay-700 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  {datos.organico.nivel === 'turba' ? t('Turba: no drenar') : t('Suelo orgánico')}
                </p>
                <p className="text-[11px] text-ink-900 leading-relaxed">{parrafo(datos.organico.cautela)}</p>
                <p className="text-[10px] text-ink-700/75 leading-relaxed">{parrafo(datos.organico.detalle)}</p>
              </div>
              )}

              {/* Suelo expansivo. Va junto al de turba y antes del perfil por la
                  misma razón: contradice a los números de agua que vienen
                  después, y hay que leerlo antes de usarlos. */}
              {datos.expansivo && (
              <div className={`rounded-xl border p-3 space-y-1.5 ${
                datos.expansivo.nivel === 'medido'
                  ? 'bg-clay-100 border-clay-300'
                  : 'bg-sun-300/20 border-sun-300'
              }`}>
                <p className="text-xs font-semibold text-clay-700 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  {datos.expansivo.nivel === 'medido' ? t('Suelo expansivo') : t('Puede ser suelo expansivo')}
                </p>
                <p className="text-[11px] text-ink-900 leading-relaxed">{parrafo(datos.expansivo.cautela)}</p>
                <p className="text-[10px] text-ink-700/75 leading-relaxed">{parrafo(datos.expansivo.detalle)}</p>
                <p className="text-[10px] text-ink-700/75 leading-relaxed">{parrafo(datos.expansivo.efecto_hidrologico)}</p>
              </div>
              )}

              {/* Perfil vertical 0–200 cm */}
              {datos.perfil?.length > 0 && <PerfilSueloChart perfil={datos.perfil} />}

              {/* La roca de abajo. Va antes del «por qué» y no después porque es
                  una de las respuestas que el «por qué» anda buscando: cuando el
                  suelo no sigue al clima, el material parental suele ser la
                  explicación, y conviene tenerla leída. */}
              {datos.roca && <RocaMadreCard r={datos.roca} />}

              {/* Por qué este suelo es así. Va acá, después de los números y del
                  perfil, porque explica los dos: el pH y la textura de arriba, y
                  la forma de la curva de carbono del perfil. */}
              {porQue
                ? <PorQueSuelo p={porQue} />
                : (
                  <div className="bg-bone-50 rounded-xl border border-bone-200 p-3 text-center space-y-2">
                    <p className="text-xs text-ink-700/70 leading-relaxed">
                      {tr('Con el clima del predio esta pantalla puede explicar *por qué* el suelo es así: por qué tiene ese pH, esa textura y esa materia orgánica.')}
                    </p>
                    <button
                      onClick={onIrAClima}
                      className="mx-auto flex items-center gap-1.5 px-4 py-2 bg-moss-700 hover:bg-moss-900 text-bone-50 rounded-lg text-xs font-medium transition-colors"
                    >
                      <Cloud className="w-3.5 h-3.5" />
                      {t('Ir a Clima')}
                    </button>
                  </div>
                )}

              {/* Agua útil */}
              {datos.agua_util && (
              <div className="bg-white rounded-xl border border-bone-200 p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-ink-700 flex items-center gap-1.5">
                    <Droplets className="w-3.5 h-3.5 text-moss-700" /> {t('Agua útil disponible')}
                  </p>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                    datos.agua_util.color === 'verde' ? 'bg-moss-50 text-moss-700' :
                    datos.agua_util.color === 'amarillo' ? 'bg-sun-300/30 text-clay-700' : 'bg-clay-100 text-clay-700'
                  }`}>
                    {t(datos.agua_util.clase)}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-bone-50 rounded-lg p-2">
                    <p className="text-[9px] text-ink-700/75">{t('0–100 cm · zona radicular')}</p>
                    <p className="font-mono text-sm font-bold text-moss-700">{formatearNumero(datos.agua_util.total_mm_100, locale)} mm</p>
                  </div>
                  <div className="bg-bone-50 rounded-lg p-2">
                    <p className="text-[9px] text-ink-700/75">{t('0–200 cm · perfil total')}</p>
                    <p className="font-mono text-sm font-bold text-ink-900">{formatearNumero(datos.agua_util.total_mm_200, locale)} mm</p>
                  </div>
                </div>
                <p className="text-[10px] text-ink-700/75 leading-relaxed">{t(datos.agua_util.descripcion)}</p>
              </div>
              )}

              {/* Grupo hidrológico SCS */}
              {datos.grupo_hidro && (
              <div className="bg-white rounded-xl border border-bone-200 p-3 space-y-1.5">
                <p className="text-xs font-medium text-ink-700 flex items-center gap-1.5">
                  <Waves className="w-3.5 h-3.5 text-moss-700" /> {t('Grupo hidrológico (SCS)')}
                </p>
                <div className="flex items-center gap-3">
                  <span className={`text-3xl font-bold font-mono leading-none ${
                    datos.grupo_hidro.grupo === 'A' ? 'text-moss-700' :
                    datos.grupo_hidro.grupo === 'B' ? 'text-moss-900' :
                    datos.grupo_hidro.grupo === 'C' ? 'text-clay-700' : 'text-clay-700'
                  }`}>
                    {datos.grupo_hidro.grupo}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-ink-800">
                      {t('Infiltración {clase}', {
                        clase: t(datos.grupo_hidro.infiltracion).toLowerCase(),
                      })}
                    </p>
                    <p className="font-mono text-[10px] text-ink-700/75">
                      {t('Ksat mín {ksat} mm/h · capa {capa}', {
                        ksat: datos.grupo_hidro.ksat_min,
                        capa: datos.grupo_hidro.capa_limitante,
                      })}
                    </p>
                  </div>
                </div>
                <p className="text-[10px] text-ink-700/75 leading-relaxed">{t(datos.grupo_hidro.descripcion)}</p>
                <p className="text-[10px] text-ink-700/75 bg-bone-50 rounded-lg p-1.5">
                  {tr('CN referencia (pastura en buen estado): *{cn}* — base para cálculo de escorrentía y diseño hidrológico.', {
                    cn: datos.grupo_hidro.cn_pastura,
                  })}
                </p>
              </div>
              )}

              {/* Recomendaciones */}
              <div className="bg-moss-50 rounded-xl border border-moss-200 p-3 space-y-1.5">
                <p className="text-xs font-medium text-moss-900">{t('Recomendaciones')}</p>
                {datos.interp.recomendaciones.map((r, i) => (
                  <p key={i} className="text-xs text-moss-700 flex gap-1.5">
                    <span className="shrink-0 mt-0.5">→</span>
                    {t(r)}
                  </p>
                ))}
              </div>

              <p className="text-[9px] text-ink-700/75 italic">{decirFuente(datos.fuente, oracion)}</p>
            </>
          )}
        </>
      )}
    </div>
  );
}

// ─── Componentes internos ─────────────────────────────────────────────────────

/** Coma decimal, que es como se escribe un número en castellano. */
const coma = (n: number, dec = 2, locale: Locale) => formatearDecimales(n, dec, locale);

/**
 * Una lectura: lo que el clima predice, lo que el dato mide, y qué significa que
 * no coincidan.
 *
 * El acuerdo se pinta, y se pinta al revés de lo que uno esperaría: la
 * discrepancia **no es roja**. Que el suelo no siga al clima no es un problema
 * del predio ni un error del dato; es el material parental hablando, y suele ser
 * la parte más informativa de toda la sección. Rojo diría "esto está mal".
 */
function Lectura({ l }: { l: LecturaSuelo }) {
  const t = useTextos();
  const tr = useTextosRicos();
  const oracion = useOracion();
  return (
    <div className="bg-bone-50 rounded-lg p-2.5 space-y-1.5">
      <p className="text-[11px] font-semibold text-ink-800 leading-snug">{t(l.titulo)}</p>
      <p className="text-[10px] text-ink-700/75 leading-relaxed">{tr(l.porque)}</p>

      <div className="grid grid-cols-2 gap-1.5 pt-0.5">
        <div className="bg-white rounded-md border border-bone-200 p-1.5">
          <p className="text-[9px] text-ink-700/75 mb-0.5">{t('Lo que haría este clima')}</p>
          <p className="text-[10px] text-ink-800 leading-snug">{t(l.esperado)}</p>
        </div>
        <div className="bg-white rounded-md border border-bone-200 p-1.5">
          <p className="text-[9px] text-ink-700/75 mb-0.5">{t('Lo que mide el predio')}</p>
          <p className="text-[10px] text-ink-800 leading-snug">{oracion(l.medido)}</p>
        </div>
      </div>

      {l.acuerdo === 'coincide' && (
        <p className="text-[10px] text-moss-700">
          {t('Coinciden: acá el clima alcanza para explicar el número.')}
        </p>
      )}
      {l.acuerdo === 'sin_prediccion' && (
        <p className="text-[10px] text-ink-700/75">
          {t('En este régimen el clima no permite predecir esta propiedad, así que no se predice.')}
        </p>
      )}
      {l.acuerdo === 'discrepa' && l.quienManda && (
        <Cautela claim={t('No coinciden, y ahí está lo interesante.')}>
          {oracion(l.quienManda)}
        </Cautela>
      )}
    </div>
  );
}

/**
 * La roca de abajo, y qué le heredaría al suelo.
 *
 * Tres cosas tienen que leerse sí o sí, y por eso ninguna está detrás de un
 * clic: qué unidad es, **de qué mapa salió y con qué detalle**, y que la roca de
 * base no es necesariamente el material parental del suelo. Las dos últimas son
 * las que impiden que alguien lea un polígono de 16.000 km² como el dato de su
 * campo.
 */
function RocaMadreCard({ r }: { r: RocaMadre }) {
  const locale = useLocale();
  const t  = useTextos();
  const tr = useTextosRicos();
  const conf = confianzaDelMapa(r.mapa.poligono_km2);
  const cons = r.familia ? CONSECUENCIA[r.familia] : null;

  return (
    <div className="bg-white rounded-xl border border-bone-200 p-3 space-y-2.5">
      <p className="text-xs font-medium text-ink-700 flex items-center gap-1.5">
        <Mountain className="w-3.5 h-3.5 text-clay-700" /> {t('La roca de abajo')}
      </p>

      <div>
        <p className="text-sm font-semibold text-ink-900 leading-snug">{t(r.unidad)}</p>
        {r.formacion && r.formacion !== r.unidad && (
          <p className="text-[10px] text-ink-700/75">{r.formacion}</p>
        )}
        <p className="text-[10px] text-ink-700/75 mt-0.5">
          {r.edad.periodo ? `${r.edad.periodo} · ` : ''}
          {r.edad.desde_ma != null && r.edad.hasta_ma != null
            ? t('entre {desde} y {hasta} millones de años', {
                desde: Math.round(r.edad.desde_ma),
                hasta: Math.round(r.edad.hasta_ma),
              })
            : t('edad no declarada por el mapa')}
        </p>
      </div>

      {r.litologias.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {r.litologias.map((l, i) => (
            <span key={i} className="text-[10px] bg-bone-100 text-ink-700/80 rounded-full px-2 py-0.5">{l}</span>
          ))}
        </div>
      )}

      {cons ? (
        <div className="bg-bone-50 rounded-lg p-2.5 space-y-1.5">
          <p className="text-[11px] font-semibold text-ink-800 leading-snug">{t(cons.titulo)}</p>
          <p className="text-[10px] text-ink-700/75 leading-relaxed">{tr(cons.hereda)}</p>
          <p className="text-[10px] text-clay-700 leading-relaxed flex gap-1.5">
            <span className="shrink-0 mt-0.5">→</span><span>{tr(cons.cuidado)}</span>
          </p>
        </div>
      ) : (
        <p className="text-[10px] text-ink-700/75 leading-relaxed bg-bone-50 rounded-lg p-2">
          {t('El mapa nombra la unidad pero no alcanza a decir de qué familia de roca es, así que no se anuncia ninguna herencia. Queda el nombre, que sirve para buscarlo.')}
        </p>
      )}

      {/* El detalle del mapa, que es lo que decide cuánto de todo esto se puede
          creer. Nunca detrás de un clic. */}
      <div className={`rounded-lg p-2 text-[10px] leading-relaxed ${
        conf === 'predio' ? 'bg-moss-50 text-moss-900' : 'bg-sun-300/20 text-ink-800'
      }`}>
        {t(ROTULO_CONFIANZA[conf])}
        {r.mapa.poligono_km2 != null && (
          <> {tr('En este mapa el polígono promedio cubre *{km2} km²*, unos {lado} km de lado.', {
            km2:  formatearNumero(r.mapa.poligono_km2, locale),
            lado: ladoEquivalenteKm(r.mapa.poligono_km2),
          })}</>
        )}
      </div>

      <Cautela claim={t('Esto es la roca de base, no necesariamente el material del suelo.')}>
        {t(ROCA_NO_ES_MATERIAL_PARENTAL)}
      </Cautela>

      {r.descripcion && (
        <details className="group">
          <summary className="list-none cursor-pointer text-[10px] text-water-500 marker:content-none [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">{t('Ver la descripción del mapa original')}</span>
            <span className="hidden group-open:inline">{t('Cerrar la descripción')}</span>
          </summary>
          <p className="text-[10px] text-ink-700/75 leading-relaxed mt-1">{r.descripcion}</p>
        </details>
      )}

      <p className="text-[9px] text-ink-700/75 leading-relaxed italic">
        {t('{mapa} · {cita} — vía {fuente}, {licencia}.', {
          mapa:     t(r.mapa.nombre),
          cita:     t(r.mapa.cita),
          fuente:   t(FUENTE_MACROSTRAT.label),
          licencia: t(FUENTE_MACROSTRAT.licencia),
        })}
      </p>
    </div>
  );
}

/**
 * «Por qué este suelo es así»: el eslabón que faltaba entre el panel de clima y
 * el de suelo.
 *
 * El panel contestaba muy bien *qué* hay y nunca *por qué*, y el por qué es lo
 * único que permite anticipar. La sección entera se apoya en `lib/sueloPorQue.ts`
 * y no decide nada por su cuenta: acá sólo se elige el orden de lectura, que va
 * del marco (los cinco factores) al mecanismo (agua y calor), de ahí a las dos
 * propiedades que se pueden contrastar, y termina en lo que el propio perfil
 * delata sobre la vegetación que lo construyó.
 */
function PorQueSuelo({ p }: { p: PorQueEsteSuelo }) {
  const locale = useLocale();
  const t  = useTextos();
  const tr = useTextosRicos();
  const v = p.biologia.velocidad;

  return (
    <div className="bg-white rounded-xl border border-bone-200 p-3 space-y-3">
      <p className="text-xs font-medium text-ink-700 flex items-center gap-1.5">
        <Sprout className="w-3.5 h-3.5 text-moss-700" /> {t('Por qué este suelo es así')}
      </p>

      <p className="text-[10px] text-ink-700/75 leading-relaxed">
        {tr('Un suelo es el resultado de cinco factores: clima, organismos, relieve, material parental y tiempo (Jenny, 1941). De los cinco, acequia conoce bien uno —el clima—, así que *no explica: predice y compara*. Dice qué suelo haría este clima, muestra el que hay, y cuando no coinciden nombra a los sospechosos.')}
      </p>

      {/* ── Los dos manubrios ───────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 gap-2">
        <div className="bg-water-500/10 rounded-lg p-2">
          <p className="text-[9px] text-ink-700/75">{t('Agua · P/ETP')}</p>
          <p className="font-mono text-sm font-bold text-water-500">{coma(p.aridez.valor, undefined, locale)}</p>
          <p className="text-[9px] text-ink-700/75 leading-snug mt-0.5">{t(ROTULO_HUMEDAD[p.humedad])}</p>
        </div>
        <div className="bg-sun-300/20 rounded-lg p-2">
          <p className="text-[9px] text-ink-700/75">{t('Calor · media anual')}</p>
          <p className="font-mono text-sm font-bold text-clay-700">{coma(p.tmedia_c, 1, locale)} °C</p>
          <p className="text-[9px] text-ink-700/75 leading-snug mt-0.5">{t(ROTULO_TERMICO[p.termico])}</p>
        </div>
      </div>
      <p className="text-[9px] text-ink-700/75 leading-relaxed">
        {p.koppen
          ? t('{lluvia} mm de lluvia contra {etp} mm que el sol y el aire pueden evaporar · Köppen {koppen} · {intensidad}.', {
              lluvia: Math.round(p.precip_mm),
              etp: Math.round(p.etp_mm),
              koppen: p.koppen,
              intensidad: t(ROTULO_INTENSIDAD[p.intensidad]).toLowerCase(),
            })
          : t('{lluvia} mm de lluvia contra {etp} mm que el sol y el aire pueden evaporar · {intensidad}.', {
              lluvia: Math.round(p.precip_mm),
              etp: Math.round(p.etp_mm),
              intensidad: t(ROTULO_INTENSIDAD[p.intensidad]).toLowerCase(),
            })}
      </p>

      {/* ── Las lecturas contrastables ──────────────────────────────────────── */}
      {p.lecturas.map((l, i) => <Lectura key={i} l={l} />)}

      {/* `div` y no `p`: adentro va una Cautela, que es un `<details>`, y un
          `details` dentro de un `p` es HTML inválido que React desarma. */}
      {p.bt && (
        <div className="bg-bone-50 rounded-lg p-2">
          <p className="text-[10px] text-ink-700/75 leading-relaxed">
            {tr('*La arcilla bajó.* La capa {capa} tiene {razon} veces la arcilla de la superficie. Eso es el agua arrastrando arcilla hacia abajo durante mucho tiempo, y donde se deposita arma una capa más pesada que frena el agua y las raíces.', {
              capa: p.bt.capa,
              razon: coma(p.bt.razon, 1, locale),
            })}
          </p>
          <Cautela claim={t('Es una sospecha, no un diagnóstico.')}>
            {t('El criterio del horizonte argílico de la taxonomía del USDA pide un aumento de al menos 1,2× y que ocurra dentro de 30 cm verticales, sobre horizontes descriptos a campo. Acá se compara entre las seis profundidades fijas de la fuente, que ya vienen suavizadas. Confirmarlo requiere abrir una calicata.')}
          </Cautela>
        </div>
      )}

      {/* ── La vida del suelo ───────────────────────────────────────────────── */}
      <div className="bg-moss-50 rounded-lg border border-moss-200 p-2.5 space-y-1.5">
        <p className="text-[11px] font-semibold text-moss-900 flex items-center gap-1.5">
          <Bug className="w-3.5 h-3.5 shrink-0" />{' '}
          {t('La vida del suelo: {regimen}', {
            regimen: t(p.biologia.regimen).toLowerCase(),
          })}
        </p>
        {v && (
          <p className="text-[10px] text-moss-700">
            {tr('A esta temperatura la materia orgánica se descompone *{min}× a {max}×* respecto de un sitio de 10 °C.', {
              min: coma(v.min, undefined, locale), max: coma(v.max, undefined, locale),
            })}
          </p>
        )}
        <p className="text-[10px] text-ink-700/75 leading-relaxed">{p.biologia.detalle.map(d => t(d)).join(' ')}</p>
        <p className="text-[10px] text-moss-700 leading-relaxed flex gap-1.5">
          <span className="shrink-0 mt-0.5">→</span>{t(p.biologia.manejo)}
        </p>
        {v && (
          <Cautela claim={t('La banda es ancha a propósito.')}>
            {t('La descomposición aproximadamente se duplica cada 10 °C, pero el factor exacto (Q10) está entre 1,5 y 2,5 según el sustrato y el sitio, y además baja a temperaturas altas. Un solo número acá sería precisión falsa: se informan los dos extremos.')}
          </Cautela>
        )}
      </div>

      {/* ── La huella de la vegetación ──────────────────────────────────────── */}
      {p.huella && (
        <div className="bg-bone-50 rounded-lg p-2.5 space-y-1.5">
          <p className="text-[11px] font-semibold text-ink-800 flex items-center gap-1.5">
            <TreePine className="w-3.5 h-3.5 shrink-0 text-moss-700" />
            {p.huella.parecido === 'bosque'   ? t('Este suelo lo construyó el monte')
              : p.huella.parecido === 'pastizal' ? t('Este suelo lo construyó el pasto')
              : p.huella.parecido === 'matorral' ? t('Este suelo lo construyó un matorral de raíz profunda')
              : t('Este suelo lo construyó algo que no es la vegetación de arriba')}
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            <div className="bg-white rounded-md border border-bone-200 p-1.5">
              <p className="text-[9px] text-ink-700/75">{t('Carbono en los primeros 20 cm')}</p>
              <p className="font-mono text-sm font-bold text-ink-900">{formatearNumero(p.huella.fraccion_0_20_pct, locale)} %</p>
              <p className="text-[9px] text-ink-700/75">{t('del primer metro')}</p>
            </div>
            <div className="bg-white rounded-md border border-bone-200 p-1.5">
              <p className="text-[9px] text-ink-700/75">{t('Stock 0–100 cm')}</p>
              <p className="font-mono text-sm font-bold text-moss-700">{formatearNumero(p.huella.stock_t_ha_100, locale)} t/ha</p>
              <p className="text-[9px] text-ink-700/75">{t('de carbono orgánico')}</p>
            </div>
          </div>
          <p className="text-[10px] text-ink-700/75 leading-relaxed">{t(p.huella.lectura)}</p>
          <Cautela claim={t('La referencia son 2.700 perfiles, no este predio.')}>
            {t('Jobbágy y Jackson (2000) midieron que del carbono del primer metro está en los primeros 20 cm cerca del 50 % en bosques, el 42 % en pastizales y el 33 % en matorrales. Acá se compara contra esos valores. La distribución dice quién puso el carbono, no qué especie había: un suelo arado durante décadas puede haber perdido la firma original.')}
          </Cautela>
        </div>
      )}

      {/* ── De dónde sale cada afirmación ───────────────────────────────────── */}
      <details className="group">
        <summary className="list-none cursor-pointer text-[10px] text-water-500 marker:content-none [&::-webkit-details-marker]:hidden">
          <span className="group-open:hidden">{t('Ver las fuentes de esta sección')}</span>
          <span className="hidden group-open:inline">{t('Cerrar las fuentes')}</span>
        </summary>
        <ul className="mt-1.5 space-y-1">
          {FUENTES_POR_QUE.map((f, i) => (
            <li key={i} className="text-[9px] text-ink-700/75 leading-relaxed">
              <span className="text-ink-700/80">{t(f.tema)}:</span> {f.cita}
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}

function SueloStat({
  label, value, interp,
}: {
  label: string;
  value: string;
  interp: InterpItem | null;
}) {
  const colorMap = {
    verde:    'bg-moss-50 border-moss-200',
    amarillo: 'bg-sun-300/20 border-sun-300',
    rojo:     'bg-clay-100 border-clay-200',
  };
  const txtMap = {
    verde: 'text-moss-700', amarillo: 'text-clay-700', rojo: 'text-clay-700',
  };
  const t     = useTextos();
  const cls   = interp ? colorMap[interp.color] : 'bg-white border-bone-200';
  const txtcl = interp ? txtMap[interp.color] : 'text-ink-900';

  return (
    <div className={`rounded-xl border p-2.5 ${cls}`}>
      <p className="text-[10px] text-ink-700/75 mb-0.5">{label}</p>
      <p className={`font-mono text-sm font-bold leading-tight ${txtcl}`}>{value}</p>
      {interp && (
        <p className={`text-[9px] mt-0.5 ${txtcl} opacity-80`}>{t(interp.clase)}</p>
      )}
    </div>
  );
}

// Color de banda según composición textural (perfil vertical).
function colorTextura(c: CapaSuelo): string {
  if (c.arena >= 65)   return '#e0cfa0';  // arenoso
  if (c.arcilla >= 40) return '#b5765a';  // arcilloso
  if (c.arcilla >= 27) return '#c39070';  // franco-arcilloso
  if (c.limo >= 50)    return '#cbb489';  // franco-limoso
  return '#a8ad7a';                         // franco
}

function PerfilSueloChart({ perfil }: { perfil: CapaSuelo[] }) {
  const locale = useLocale();
  const t = useTextos();
  const H = 232, top = 6;
  const cmToPx = (H - top * 2) / 200;
  const yTop = (cm: number) => top + cm * cmToPx;

  return (
    <div className="bg-white rounded-xl border border-bone-200 p-3 space-y-2">
      <p className="text-xs font-medium text-ink-700">{t('Perfil del suelo · 0–200 cm')}</p>
      <div className="flex gap-3">
        {/* Columna a escala de profundidad */}
        <svg viewBox={`0 0 60 ${H}`} width={56} height={H} className="shrink-0">
          {perfil.map((c, i) => {
            const y = yTop(c.prof_top);
            const h = (c.prof_bot - c.prof_top) * cmToPx;
            return (
              <rect key={i} x={16} y={y} width={40} height={h}
                fill={colorTextura(c)} stroke="#fff" strokeWidth={0.75} />
            );
          })}
          {[0, 30, 60, 100, 200].map(d => (
            <g key={d}>
              <line x1={12} x2={16} y1={yTop(d)} y2={yTop(d)} stroke="#9a958c" strokeWidth={0.75} />
              <text x={10} y={yTop(d) + 3} textAnchor="end" fontSize={7.5} fill="#9a958c" fontFamily="monospace">{d}</text>
            </g>
          ))}
        </svg>

        {/* Detalle por capa */}
        <div className="flex-1 min-w-0 space-y-1.5">
          {perfil.map((c, i) => (
            <div key={i} className="flex items-center gap-1.5 text-[10px]">
              <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ background: colorTextura(c) }} />
              <span className="font-mono text-ink-700/70 w-[52px] shrink-0">{c.label}</span>
              <span className="flex-1 truncate text-ink-800" title={t(c.clase_textura)}>{t(c.clase_textura)}</span>
              <span className="font-mono text-moss-700 shrink-0 w-12 text-right">{formatearNumero(c.awc_mm, locale)} mm</span>
            </div>
          ))}
        </div>
      </div>
      <p className="text-[9px] text-ink-700/75 leading-relaxed">
        {t('Franja izquierda a escala de profundidad (cm). Color por textura; mm = agua útil de cada capa.')}
      </p>
    </div>
  );
}

function TexturaBar({ label, valor, color }: { label: string; valor: number; color: string }) {
  const locale = useLocale();
  return (
    <div className="flex items-center gap-2">
      <span className="text-[10px] text-ink-700/75 w-12 shrink-0">{label}</span>
      <div className="flex-1 h-3 bg-bone-200 rounded-full overflow-hidden">
        <div
          className={`h-full ${color} rounded-full transition-all`}
          style={{ width: `${Math.min(valor, 100)}%` }}
        />
      </div>
      <span className="text-[10px] font-mono text-ink-700/75 w-8 text-right">{formatearDecimales(valor, 0, locale)}%</span>
    </div>
  );
}

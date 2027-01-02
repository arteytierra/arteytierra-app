'use client';

/**
 * Sombra para el ganado: cuánta, en qué meses y dónde.
 *
 * Lo único que esta pantalla decide es el orden en que se leen los números, y
 * ese orden importa: **primero la banda**, porque las tres tablas publicadas no
 * coinciden y mostrar un número solo sería elegir por el usuario sin decírselo.
 * Después con qué se construye, que es el presupuesto. Y al final dónde va, que
 * es la parte donde la regla publicada va al revés de la intuición.
 *
 * Todo el cálculo está en `lib/sombraGanado.ts`.
 *
 * ## Lo que no se traduce acá, y por qué
 *
 * Las **citas de fuente** salen tal cual: `FUENTE_AEN99` y las otras cinco son
 * el nombre con el que la publicación se busca, y una cita traducida deja de
 * poder buscarse. Viajan como dato y no como rótulo, que es la diferencia que
 * el contrato de `lib/aviso.ts` hace con dos campos en vez de uno.
 *
 * El **nombre de la categoría** del rodeo —«Toro», «Vaca con cría al pie»— sí
 * es rótulo y viaja como tal, pero todavía sale en castellano: `lib/categorias.ts`
 * no está traducido y es una rebanada propia, con el panel del rodeo. El día que
 * entre, estas oraciones empiezan a hablar portugués solas y acá no hay que
 * tocar nada. Lo mira `tests/unit/diseno/sombraGanadoIdioma.test.ts`.
 */

import { formatearHasta } from '@arteytierra/i18n/numeros';
import { useMemo, useState } from 'react';
import { Sun, TriangleAlert, Trees, MapPin } from 'lucide-react';
import { useLocale, useTextos, useTextosRicos } from '@/lib/contextoIdioma';
import { EntradaNumero } from './EntradaNumero';
import { traducirAviso } from '@/lib/textos';
import type { Aviso } from '@/lib/aviso';
import {
  sombraDelRodeo, estructurasPortatiles, arbolesEquivalentes,
  mesesQuePidenSombra, umbralDelRodeo, sombraEnElPiso, ubicacionDeLaSombra,
  OPTIMO_VACA_FT2, FRAC_RODEO, UMBRAL_NOMBRE,
  PORTATIL_AEN99_PIE, PORTATIL_NRCS_PIE, CORTE_LUZ_MIN_PCT, BAJA_CARGA_TERMICA_PCT,
} from '@/lib/sombraGanado';
import type { Rodeo } from '@/lib/rodeo';
import type { MesDato } from '@/lib/clima';
import type { Locale } from '@arteytierra/i18n/config';

const n0 = (v: number, locale: Locale) => formatearHasta(v, 0, locale);
const n1 = (v: number, locale: Locale) => formatearHasta(v, 1, locale);

export interface Props {
  rodeo: Rodeo;
  meses: readonly MesDato[] | null;
  lat: number;
}

export function SombraGanadoBloque({ rodeo, meses, lat }: Props) {
  const locale = useLocale();
  const t  = useTextos();
  const tr = useTextosRicos();
  /** Los avisos del motor vienen como plantilla más valores; acá se cierran. */
  const aviso = (a: Aviso) => traducirAviso(t, a);

  const [copa, setCopa]     = useState(8);
  const [altura, setAltura] = useState(3);
  const [porQue, setPorQue] = useState(false);

  const sombra = useMemo(() => sombraDelRodeo(rodeo), [rodeo]);
  const umbral = useMemo(() => umbralDelRodeo(rodeo), [rodeo]);
  const clima  = useMemo(
    () => (meses && meses.length > 0 ? mesesQuePidenSombra(meses, umbral?.tipo ?? 'bovino_carne') : null),
    [meses, umbral],
  );
  const estruct = useMemo(() => estructurasPortatiles(sombra.aen99_m2), [sombra]);
  const arboles = useMemo(() => arbolesEquivalentes(sombra.aen99_m2, copa), [sombra, copa]);
  // El mes del pico es el que vale para la geometría: es el que manda la sombra.
  const piso = useMemo(
    () => (clima?.pico ? sombraEnElPiso(lat, clima.pico.mesIndex, altura) : null),
    [clima, lat, altura],
  );
  const ubic = useMemo(() => ubicacionDeLaSombra(), []);

  if (sombra.cabezasConFila === 0 && sombra.cabezasSinFila === 0) return null;

  const porQueNoHayFila = sombra.advertencias[0];

  return (
    <div className="bg-white rounded-xl border border-bone-200 p-2.5 space-y-2">
      <p className="text-[10px] font-semibold text-ink-700 flex items-center gap-1.5">
        <Sun className="w-3 h-3 text-sun-400" /> {t('Sombra para el ganado')}
      </p>

      {sombra.cabezasConFila === 0 ? (
        <p className="text-[9px] text-clay-700 leading-relaxed">
          {t('Ninguna de las categorías cargadas tiene superficie de sombra publicada en las tres tablas leídas, así que acá no hay número.')}
          {porQueNoHayFila && <> {aviso(porQueNoHayFila)}</>}
        </p>
      ) : (
        <>
          {/* ── La banda, que es el número de diseño ── */}
          <div className="bg-sun-300/15 border border-sun-300/60 rounded-lg px-2.5 py-2 space-y-1">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[10px] text-ink-700/70">
                {t('Sombra que pide el rodeo')}{' '}
                <span className="text-ink-700/45">
                  {t('({cabezas} cabezas)', { cabezas: sombra.cabezasConFila })}
                </span>
              </span>
              <span className="font-mono text-sm font-bold text-ink-900">
                {n1(sombra.aen99_m2[0], locale)}–{n1(sombra.aen99_m2[1], locale)} m²
              </span>
            </div>
            <p className="text-[9px] text-ink-700/75 leading-relaxed">
              {tr('La banda es de la fuente que las otras dos citan y la única que explica de dónde sale su tabla. Las otras dos publican *{arizona} m²* y *{nrcs} m²* para el mismo rodeo, y las dos se presentan como mínimo.', {
                arizona: n1(sombra.arizona_m2, locale),
                nrcs:    n1(sombra.nrcs_m2, locale),
              })}
            </p>
            {sombra.optimo_m2 && (
              <p className="text-[9px] text-ink-700/75 leading-relaxed">
                {tr('Y lo que la misma publicación llama *óptimo* —{min}–{max} pies² por cabeza para vaca adulta a campo— son *{m2Min}–{m2Max} m²* para las {cabezas} adultas. El número más alto de la banda de arriba es el más bajo de este óptimo: no es un techo, es donde el óptimo empieza.', {
                  min:     OPTIMO_VACA_FT2[0],
                  max:     OPTIMO_VACA_FT2[1],
                  m2Min:   n1(sombra.optimo_m2[0], locale),
                  m2Max:   n1(sombra.optimo_m2[1], locale),
                  cabezas: sombra.cabezasConOptimo,
                })}
              </p>
            )}
            <p className="text-[9px] text-ink-700/75 leading-relaxed">
              {t('Si se le da sombra al {pct} % del rodeo y no a todo —que es lo que la fuente pide como mínimo para animales de alta producción— son {min}–{max} m².', {
                pct: Math.round(FRAC_RODEO * 100),
                min: n1(sombra.parcial_m2[0], locale),
                max: n1(sombra.parcial_m2[1], locale),
              })}
            </p>
          </div>

          {/* ── Los meses ── */}
          {clima && (
            <div className="space-y-1">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[10px] text-ink-700/70">
                  {t('Meses que la piden')}{' '}
                  <span className="text-ink-700/45">
                    {t('(umbral {umbral}, {categoria})', {
                      umbral:    clima.umbral,
                      categoria: t(UMBRAL_NOMBRE[clima.tipo]),
                    })}
                  </span>
                </span>
                <span className="font-mono text-[11px] font-bold text-ink-900">
                  {t('{piden} de {total}', { piden: clima.piden.length, total: clima.meses.length })}
                </span>
              </div>
              <div className="grid grid-cols-12 gap-px">
                {clima.meses.map(m => {
                  const pide = m.thi > clima.umbral;
                  return (
                    <div key={m.mesIndex}
                      title={t('{mes}: índice {thi} · máxima {tmax} °C · humedad a esa hora {rh} %', {
                        mes:  t(m.mes),
                        thi:  n1(m.thi, locale),
                        tmax: n1(m.tmax_c, locale),
                        rh:   m.rh_pico_pct,
                      })}
                      className={`text-center py-0.5 rounded-sm ${pide ? 'bg-clay-200' : 'bg-bone-100'}`}>
                      <p className="text-[8px] text-ink-700/60 leading-none">{t(m.mes)[0]}</p>
                      <p className={`text-[9px] font-mono leading-tight ${pide ? 'font-bold text-clay-800' : 'text-ink-700/75'}`}>
                        {Math.round(m.thi)}
                      </p>
                    </div>
                  );
                })}
              </div>
              {clima.pico && (
                <p className="text-[9px] text-ink-700/75 leading-relaxed">
                  {tr('El peor es {mes}, con índice {thi} —{margen} puntos arriba del umbral— con {tmax} °C de máxima media y {rh} % de humedad *a esa hora*.', {
                    mes:    t(clima.pico.mes),
                    thi:    n1(clima.pico.thi, locale),
                    margen: n1(clima.margen_pico ?? 0, locale),
                    tmax:   n1(clima.pico.tmax_c, locale),
                    rh:     clima.pico.rh_pico_pct,
                  })}
                  {clima.pico.thi_humedad_media !== null && (
                    <> {t('Con la humedad media del día ({rhMedia} %) el índice daría {thi}: ésa es la cuenta que sobreestima, porque la humedad baja justo cuando sube la temperatura.', {
                      rhMedia: clima.pico.rh_media_pct ?? 0,
                      thi:     n1(clima.pico.thi_humedad_media, locale),
                    })}</>
                  )}
                </p>
              )}
            </div>
          )}
          {!clima && (
            <p className="text-[9px] text-ink-700/75 leading-relaxed">
              {t('Para decir en qué meses hace falta hay que cargar el clima del predio.')}
            </p>
          )}

          {/* ── Con qué se hace ── */}
          <div className="bg-bone-50 rounded-lg border border-bone-200 px-2.5 py-2 space-y-1.5">
            <p className="text-[10px] font-semibold text-ink-700/80">{t('Con qué se hace esa sombra')}</p>
            <div className="grid grid-cols-2 gap-1.5 text-[9px]">
              <div>
                <p className="text-ink-700/55">
                  {t('Sombras de {ancho} × {largo} pies', {
                    ancho: PORTATIL_AEN99_PIE[0], largo: PORTATIL_AEN99_PIE[1],
                  })}
                </p>
                <p className="font-mono text-[11px] font-bold text-ink-900">
                  {estruct.n_aen99[0]}–{estruct.n_aen99[1]}
                  <span className="ml-1 font-normal text-ink-700/45">
                    {t('de {m2} m²', { m2: n1(estruct.unidad_aen99_m2, locale) })}
                  </span>
                </p>
              </div>
              <div>
                <p className="text-ink-700/55">
                  {t('O de {ancho} × {largo} pies', {
                    ancho: PORTATIL_NRCS_PIE[0], largo: PORTATIL_NRCS_PIE[1],
                  })}
                </p>
                <p className="font-mono text-[11px] font-bold text-ink-900">
                  {estruct.n_nrcs[0]}–{estruct.n_nrcs[1]}
                  <span className="ml-1 font-normal text-ink-700/45">
                    {t('de {m2} m²', { m2: n1(estruct.unidad_nrcs_m2, locale) })}
                  </span>
                </p>
              </div>
            </div>
            <p className="text-[9px] text-ink-700/75 leading-relaxed">
              {t('Los dos topes son publicados y miden cosas distintas: uno es lo que resiste el marco de caño y el otro lo que una persona puede mover entre potreros.')}{' '}
              {t('La tela tiene que cortar al menos el {pct} % de la luz; bien hecha, la sombra portátil baja la carga térmica del animal entre {min} y {max} %.', {
                pct: CORTE_LUZ_MIN_PCT,
                min: BAJA_CARGA_TERMICA_PCT[0],
                max: BAJA_CARGA_TERMICA_PCT[1],
              })}
            </p>

            {arboles && (
              <div className="flex items-center gap-2 pt-1 border-t border-bone-200">
                <Trees className="w-3 h-3 text-moss-600 shrink-0" />
                <span className="text-[9px] text-ink-700/75 mr-auto tabular-nums">
                  {tr('O *{min}–{max} árboles* de copa madura de {copa} m ({area} m² cada uno)', {
                    min:  arboles.n[0],
                    max:  arboles.n[1],
                    copa: n0(arboles.copa_m, locale),
                    area: n1(arboles.area_copa_m2, locale),
                  })}
                </span>
                <EntradaNumero valor={copa} min={1} max={40}
                  alCambiar={n => setCopa(n !== null && n > 0 ? n : 8)}
                  className="w-12 text-[10px] font-mono text-right bg-white border border-bone-200 rounded px-1 py-0.5 text-ink-900 focus:outline-none focus:border-moss-500" />
              </div>
            )}
            {arboles?.advertencias[0] && (
              <p className="text-[9px] text-clay-700/90 leading-relaxed">{aviso(arboles.advertencias[0])}</p>
            )}
          </div>

          {/* ── Dónde cae ── */}
          {piso && (
            <div className="bg-bone-50 rounded-lg border border-bone-200 px-2.5 py-2 space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-semibold text-ink-700/80 mr-auto">
                  {t('Dónde cae la sombra en {mes}', { mes: t(piso.mes) })}
                </span>
                <span className="text-[9px] text-ink-700/75">{t('altura del techo')}</span>
                <EntradaNumero valor={altura} min={1} max={12} paso={0.1}
                  alCambiar={n => setAltura(n !== null && n > 0 ? n : 3)}
                  className="w-12 text-[10px] font-mono text-right bg-white border border-bone-200 rounded px-1 py-0.5 text-ink-900 focus:outline-none focus:border-moss-500" />
                <span className="text-[9px] text-ink-700/75">m</span>
              </div>
              <p className="text-[9px] text-ink-700/75 leading-relaxed">
                {tr('Al mediodía solar el sol está a {elevacion}° y la sombra queda *{corrimiento}* corrida.', {
                  elevacion:   n0(piso.elevacion_mediodia, locale),
                  corrimiento: piso.corrimiento_mediodia_m === null ? '—' : `${n1(piso.corrimiento_mediodia_m, locale)} m`,
                })}{' '}
                {tr('Tres horas después el sol está a {elevacion}° y la sombra está a *{corrimiento}*, hacia el este.', {
                  elevacion:   n0(piso.elevacion_tarde, locale),
                  corrimiento: piso.corrimiento_tarde_m === null ? '—' : `${n1(piso.corrimiento_tarde_m, locale)} m`,
                })}{' '}
                {t('La máxima de temperatura del aire llega después del mediodía, así que la sombra que el animal usa es la segunda: si el techo es angosto, a esa hora no está debajo de la estructura.')}
              </p>
              {sombra.alturaMin_m !== null && (
                <p className="text-[9px] text-ink-700/75 leading-relaxed">
                  {t('La altura mínima libre que publica la fuente para esta hacienda es {m} m, y no es por la cabeza del animal: es para que el aire corra.', {
                    m: n1(sombra.alturaMin_m, locale),
                  })}
                </p>
              )}
            </div>
          )}

          {/* ── Dónde va ── */}
          <div className="bg-bone-50 rounded-lg border border-bone-200 px-2.5 py-2 space-y-1">
            <p className="text-[10px] font-semibold text-ink-700/80 flex items-center gap-1.5">
              <MapPin className="w-3 h-3 text-water-600" /> {t('Dónde va')}
            </p>
            {ubic.reglas.map((r, i) => (
              <p key={i} className="text-[9px] text-ink-700/75 leading-relaxed">· {aviso(r)}</p>
            ))}
            {ubic.advertencias.map((a, i) => (
              <p key={i} className="text-[9px] text-clay-700/90 leading-relaxed">{aviso(a)}</p>
            ))}
          </div>

          {/* ── Las cautelas y las fuentes ── */}
          <button onClick={() => setPorQue(v => !v)} className="text-[10px] text-moss-700 underline">
            {porQue ? t('ocultar') : t('qué hay que mirar con cuidado acá')}
          </button>
          {porQue && (
            <div className="text-[9px] text-ink-700/75 leading-relaxed space-y-1 pt-1 border-t border-bone-200">
              {sombra.advertencias.map((a, i) => (
                <p key={i} className="flex gap-1.5">
                  <TriangleAlert className="w-3 h-3 text-clay-600 shrink-0 mt-px" /><span>{aviso(a)}</span>
                </p>
              ))}
              {clima?.advertencias.map((a, i) => (
                <p key={`c${i}`} className="flex gap-1.5">
                  <TriangleAlert className="w-3 h-3 text-clay-600 shrink-0 mt-px" /><span>{aviso(a)}</span>
                </p>
              ))}
              <p className="text-ink-700/45 pt-1">
                {/* Las citas van como dato y no como rótulo: una cita traducida
                    deja de poder buscarse, que es para lo único que está. */}
                {t('Fuentes: {citas}', {
                  citas: [...sombra.fuentes, ...(clima?.fuentes ?? [])].join(' · '),
                })}
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}

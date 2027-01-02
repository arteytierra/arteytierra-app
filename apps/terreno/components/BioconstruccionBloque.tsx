'use client';

import { formatearDecimales, formatearNumero } from '@arteytierra/i18n/numeros';
import { useMemo, useState } from 'react';
import { BrickWall, ChevronDown, Info, Ruler, Snowflake, Umbrella } from 'lucide-react';
import type { DatosClima } from '@/lib/clima';
import type { Extremos } from '@/lib/climaExtremos';
import { Cautela } from './Cautela';
import { useLocale, useTextos, useTextosRicos } from '@/lib/contextoIdioma';
import { traducirAviso } from '@/lib/textos';
import type { Aviso } from '@/lib/aviso';
import {
  ESPESORES_TABLA1_PULG, FUENTE_IECC, FUENTE_IRC_AS, FUENTE_IRC_AU, FUENTE_LACY,
  FUENTE_NM1474, FUENTE_PEEL, LA_NORMA_LOCAL_PROHIBE, SDS_TABLA1,
  ZONAS_MARINAS_TABULADAS, alturaMaximaMuroTierra, evaluarBioconstruccion,
  perdidaPorSismo, type IdTecnica, type Veredicto,
} from '@/lib/bioconstruccion';
import type { Locale } from '@arteytierra/i18n/config';

interface Props {
  /** La serie climática mensual del panel. Sin ella no hay nada que evaluar. */
  datos:    DatosClima | null;
  /**
   * La serie diaria, sólo para los días de helada: son la **cota superior** de
   * los ciclos de hielo-deshielo, no los ciclos. Si no está, el bloque igual
   * corre: las medias mensuales alcanzan para el gate del adobe quemado.
   */
  extremos: Extremos | null;
}

const n0 = (x: number, locale: Locale) => formatearNumero(Math.round(x), locale);
const n1 = (x: number, locale: Locale) => formatearDecimales(Math.round(x * 10) / 10, 1, locale);

/**
 * Las clases van escritas enteras y no armadas con una variable: Tailwind lee
 * el código fuente, así que una clase interpolada no genera CSS y el chip sale
 * sin color.
 */
const CHIP_VEREDICTO: Readonly<Record<Veredicto, { clase: string; rotulo: string }>> = {
  apta:            { clase: 'bg-moss-500/10 text-moss-800 border-moss-500/30',  rotulo: 'Admitida' },
  con_condiciones: { clase: 'bg-sun-500/10 text-sun-700 border-sun-500/30',     rotulo: 'Con condiciones' },
  desaconsejada:   { clase: 'bg-clay-500/10 text-clay-800 border-clay-500/30',  rotulo: 'Desaconsejada' },
  no_evaluable:    { clase: 'bg-bone-200 text-ink-700/70 border-bone-300',      rotulo: 'No evaluable acá' },
};

/** Lo resaltado de una oración, dibujado en monoespaciada. */
const MONO = (texto: string) => <span className="font-mono">{texto}</span>;

const CLASE_EXPOSICION: Readonly<Record<string, string>> = {
  resguardado: 'font-mono text-sm font-bold text-moss-800',
  moderado:    'font-mono text-sm font-bold text-moss-700',
  alto:        'font-mono text-sm font-bold text-sun-700',
  severo:      'font-mono text-sm font-bold text-clay-800',
};

/** Las cinco variables a las que estos códigos atan sus cláusulas. */
const LAS_CINCO: readonly { que: string; puede: boolean; porque: string }[] = [
  { que: 'Zona climática del IECC', puede: true,
    porque: 'sale de los grados-día de la serie mensual' },
  { que: 'Ciclos de hielo y deshielo', puede: true,
    porque: 'salen de las mínimas y máximas medias de cada mes' },
  { que: 'Exposición a la lluvia batiente', puede: true,
    porque: 'es lluvia anual por viento medio, y los dos están' },
  { que: 'Categoría de diseño sísmico', puede: false,
    porque: 'sale de un mapa nacional de amenaza sísmica que acequia no tiene' },
  { que: 'Zona inundable de diseño', puede: false,
    porque: 'el modelo de elevación no trae la mancha de inundación' },
];

export function BioconstruccionBloque({ datos, extremos }: Props) {
  const locale = useLocale();
  const t  = useTextos();
  const tr = useTextosRicos();
  /** El motor no escribe oraciones: manda plantilla y valores. */
  const aviso = (a: Aviso) => traducirAviso(t, a);
  /**
   * Una lista de meses, traducida mes por mes y unida acá: «Jun · Jul» no es
   * una entrada de catálogo ni puede serlo, y unir es decisión de idioma.
   */
  const mesesEnLinea = (xs: readonly string[]) => xs.map(m => t(m)).join(' · ');
  const [abierta,  setAbierta]  = useState<IdTecnica | null>(null);
  const [espesor,  setEspesor]  = useState<number>(10);
  const [sds,      setSds]      = useState<number>(0.5);
  const [porQue,   setPorQue]   = useState(false);

  const bio = useMemo(() => {
    if (!datos) return null;
    return evaluarBioconstruccion({
      meses:            datos.meses,
      lat:              datos.lat,
      precip_anual_mm:  datos.precip_anual_mm,
      tmean_anual_c:    datos.tmean_anual_c,
      viento_medio_ms:  datos.viento_medio_ms ?? null,
      dias_helada_anio: extremos?.heladas.dias_helada_anio ?? null,
    });
  }, [datos, extremos]);

  const altura  = useMemo(() => alturaMaximaMuroTierra(espesor, sds), [espesor, sds]);
  const perdida = useMemo(() => perdidaPorSismo(espesor), [espesor]);

  if (!datos) return null;

  if (!bio) {
    return (
      <div className="bg-clay-500/5 rounded-xl border border-clay-500/20 p-3">
        <div className="flex items-center gap-1.5 mb-1">
          <BrickWall className="w-3.5 h-3.5 text-clay-700" />
          <p className="text-xs font-semibold text-ink-700">{t('Bioconstrucción: tierra y paja')}</p>
        </div>
        <p className="text-[11px] text-ink-700/70 leading-snug">
          {t('La serie de este punto no trae los doce meses completos, y la zona climática del código no se arma con lo que haya: los grados-día son una suma anual y faltarían meses enteros.')}
        </p>
      </div>
    );
  }

  const { zona, aridez, hielo, lluvia, tecnicas } = bio;
  const marinaSinTabla = zona.humedad === 'C' && !ZONAS_MARINAS_TABULADAS.includes(zona.zona);

  // El conteo por veredicto: es el renglon que abre el bloque. Se arma aca y no
  // con cuatro `filter` en el JSX para recorrer la lista una sola vez.
  const cuenta = tecnicas.reduce(
    (a, ev) => ({ ...a, [ev.veredicto]: a[ev.veredicto] + 1 }),
    { apta: 0, con_condiciones: 0, desaconsejada: 0, no_evaluable: 0 } as Record<Veredicto, number>,
  );

  return (
    <div className="bg-white rounded-xl border border-bone-200 overflow-hidden">
      <div className="px-3 py-2 bg-clay-800 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <BrickWall className="w-3.5 h-3.5 text-bone-200" />
          <p className="text-[11px] font-bold text-bone-50 uppercase tracking-wide">{t('Bioconstrucción: tierra y paja')}</p>
        </div>
        <p className="text-[9px] font-mono text-bone-300">{t('zona {codigo}', { codigo: zona.codigo })}</p>
      </div>

      <div className="p-3 space-y-3">
        {/* ── La respuesta, primero ── */}
        {/* Este bloque vivía en el panel de Clima y abría con un argumento de
            método —«la técnica no se decide por Köppen»— seguido de cuatro
            secciones de aritmética del código. El veredicto, que es lo único que
            alguien viene a buscar, quedaba quinto. Ahora el conteo abre el
            bloque, las ocho técnicas van abajo del conteo, y las cuatro
            secciones que las alimentan quedan detrás de «De dónde sale esto».
            Ningún dato se fue: cambió el orden de lectura. */}
        <div>
          <p className="text-[11px] font-semibold text-ink-700 mb-1">
            {t('Con este clima, de las ocho técnicas publicadas:')}
          </p>
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-lg p-2 bg-moss-500/10 border border-moss-500/20">
              <p className="font-mono text-base font-bold text-moss-800">{cuenta.apta}</p>
              <p className="text-[9px] text-ink-700/75 leading-tight">{t('admitidas sin condición climática')}</p>
            </div>
            <div className="rounded-lg p-2 bg-sun-500/10 border border-sun-500/20">
              <p className="font-mono text-base font-bold text-sun-700">{cuenta.con_condiciones}</p>
              <p className="text-[9px] text-ink-700/75 leading-tight">{t('sólo con condiciones')}</p>
            </div>
            <div className="rounded-lg p-2 bg-clay-500/10 border border-clay-500/20">
              <p className="font-mono text-base font-bold text-clay-800">{cuenta.desaconsejada}</p>
              <p className="text-[9px] text-ink-700/75 leading-tight">{t('desaconsejadas acá')}</p>
            </div>
          </div>
          {cuenta.no_evaluable > 0 && (
            <p className="text-[9px] text-ink-700/75 mt-1 leading-tight">
              {cuenta.no_evaluable === 1
                ? t('Y una queda sin evaluar: su cláusula se ata a una variable que acequia no calcula, no a este clima.')
                : t('Y {cuantas} quedan sin evaluar: su cláusula se ata a una variable que acequia no calcula, no a este clima.', { cuantas: cuenta.no_evaluable })}
            </p>
          )}
          <Cautela claim={t('Dos de las cinco variables que mandan acá no las calcula acequia.')}>
            {datos.koppen
              ? tr('Se leyeron los códigos que de verdad regulan estas técnicas y ninguno condiciona nada a una clase de Köppen —la de este predio es *{codigo}*—. Condicionan a estas cinco cosas:',
                   { codigo: datos.koppen.codigo }, MONO)
              : t('Se leyeron los códigos que de verdad regulan estas técnicas y ninguno condiciona nada a una clase de Köppen. Condicionan a estas cinco cosas:')}
            <ul className="mt-1 space-y-0.5">
              {LAS_CINCO.map(v => (
                <li key={v.que} className="flex items-start gap-1.5 leading-snug">
                  <span className={v.puede ? 'text-moss-700 font-bold' : 'text-clay-700 font-bold'}>
                    {v.puede ? '✓' : '✗'}
                  </span>
                  <span>
                    <b className="font-semibold">{t(v.que)}</b>
                    <span className="text-ink-700/55"> — {t(v.porque)}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Cautela>
        </div>

        {/* ── Las ocho técnicas ── */}
        <div className="border-t border-bone-200 pt-2">
          <p className="text-[11px] font-semibold text-ink-700 mb-1.5">
            {t('Una por una')}
          </p>
          <div className="space-y-1">
            {tecnicas.map(ev => {
              const chip = CHIP_VEREDICTO[ev.veredicto];
              const open = abierta === ev.tecnica.id;
              return (
                <div key={ev.tecnica.id} className="rounded-lg border border-bone-200 overflow-hidden">
                  <button
                    onClick={() => setAbierta(open ? null : ev.tecnica.id)}
                    className="w-full px-2 py-1.5 flex items-center justify-between gap-2 hover:bg-bone-50 text-left"
                  >
                    <span className="text-[10px] font-semibold text-ink-700">{t(ev.tecnica.nombre)}</span>
                    <span className="flex items-center gap-1 shrink-0">
                      <span className={`text-[9px] px-1.5 py-0.5 rounded border font-medium ${chip.clase}`}>
                        {t(chip.rotulo)}
                      </span>
                      <ChevronDown className={`w-3 h-3 text-ink-700/40 transition-transform ${open ? 'rotate-180' : ''}`} />
                    </span>
                  </button>
                  {open && (
                    <div className="px-2 pb-2 space-y-1.5 text-[9px] leading-relaxed">
                      {ev.decide && (
                        <p className="text-ink-700/85">
                          <b className="font-semibold">{t('Lo que decide:')}</b> {aviso(ev.decide)}
                        </p>
                      )}
                      {ev.condiciones.length > 0 && (
                        <div>
                          <p className="font-semibold text-ink-700/80">{t('Condiciones que se activan acá')}</p>
                          {ev.condiciones.map((c, i) => (
                            <p key={i} className="text-ink-700/70">· {aviso(c)}</p>
                          ))}
                        </div>
                      )}
                      <div>
                        <p className="font-semibold text-ink-700/80">{t('Lo que el código fija, llueva o no')}</p>
                        {ev.tecnica.limites.map((l, i) => (
                          <p key={i} className="text-ink-700/70">· {t(l)}</p>
                        ))}
                      </div>
                      {ev.pendientes.length > 0 && (
                        <div>
                          <p className="font-semibold text-clay-800">{t('Lo que acequia no puede verificar')}</p>
                          {ev.pendientes.map((p, i) => (
                            <p key={i} className="text-ink-700/70">· {aviso(p)}</p>
                          ))}
                        </div>
                      )}
                      <p className="text-ink-700/45 pt-0.5">{ev.tecnica.fuente}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* ── De dónde sale: las cuatro entradas del veredicto ── */}
        <details className="group border-t border-bone-200 pt-2">
          <summary className="list-none cursor-pointer text-[10px] text-ink-700/75 marker:content-none [&::-webkit-details-marker]:hidden">
            <span className="font-semibold text-ink-700/80">
              {t('De dónde sale esto: zona {codigo}, aridez, hielo y lluvia batiente.', { codigo: zona.codigo })}
            </span>{' '}
            <span className="text-water-500 group-open:hidden">{t('ver')}</span>
            <span className="text-water-500 hidden group-open:inline">{t('cerrar')}</span>
          </summary>
          <p className="text-[9px] text-ink-700/75 leading-snug mt-1">
            {tr('Las cuatro cosas de acá abajo no son el resultado: son las entradas con las que las tablas del código habilitan o condicionan cada técnica. La zona *{codigo}* sola no dice si se puede construir de tierra; dice en qué fila de la tabla hay que mirar.',
                { codigo: zona.codigo }, MONO)}
          </p>
          <div className="space-y-3 mt-1">
        {/* ── La zona del IECC ── */}
        <div className="border-t border-bone-200 pt-2">
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-[11px] font-semibold text-ink-700">{t('Zona climática del código')}</p>
            <p className="font-mono text-base font-bold text-water-700">{zona.codigo}</p>
          </div>
          <div className="grid grid-cols-3 gap-2 mt-1">
            <div className="rounded-lg p-1.5 bg-clay-500/10 border border-clay-500/20">
              <p className="text-[9px] uppercase text-ink-700/75 tracking-wide">{t('Calefacción')}</p>
              <p className="font-mono text-xs font-bold text-clay-800">{n0(zona.hdd18, locale)}</p>
              <p className="text-[9px] text-ink-700/75">{t('K·día, base 18,3 °C')}</p>
            </div>
            <div className="rounded-lg p-1.5 bg-water-500/10 border border-water-500/20">
              <p className="text-[9px] uppercase text-ink-700/75 tracking-wide">{t('Refrigeración')}</p>
              <p className="font-mono text-xs font-bold text-water-800">{n0(zona.cdd10, locale)}</p>
              <p className="text-[9px] text-ink-700/75">{t('K·día, base 10 °C')}</p>
            </div>
            <div className="rounded-lg p-1.5 bg-bone-100 border border-bone-300">
              <p className="text-[9px] uppercase text-ink-700/75 tracking-wide">{t('Al corte')}</p>
              <p className="font-mono text-xs font-bold text-ink-700">{n0(zona.margen_al_limite, locale)}</p>
              <p className="text-[9px] text-ink-700/75">{t('K·día de margen')}</p>
            </div>
          </div>
          <p className="text-[9px] text-ink-700/75 mt-1 leading-tight">
            {t('Régimen {regimen}. El número es puramente térmico y la letra se le agrega: la definición de seca dice literalmente «not marine», así que es un orden y no tres pruebas en paralelo.',
               { regimen: t(zona.regimen) })}
            {marinaSinTabla && (
              <>{' '}{tr('Y acá sale *{codigo}*, que el clima admite y la tabla del código no lista.',
                         { codigo: zona.codigo }, MONO)}</>
            )}
          </p>
        </div>

        {/* ── Las dos líneas de aridez ── */}
        <div className="border-t border-bone-200 pt-2">
          <p className="text-[11px] font-semibold text-ink-700 mb-1">
            {t('Köppen y el código no trazan la misma línea de aridez')}
          </p>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg p-2 bg-bone-100 border border-bone-300">
              <p className="text-[9px] uppercase text-ink-700/75 tracking-wide">{t('Línea del código')}</p>
              <p className="font-mono text-sm font-bold text-ink-700">{n0(aridez.linea_codigo_mm, locale)} mm</p>
              <p className="text-[9px] text-ink-700/75">P &lt; 20·(T + 7)</p>
            </div>
            <div className="rounded-lg p-2 bg-bone-100 border border-bone-300">
              <p className="text-[9px] uppercase text-ink-700/75 tracking-wide">{t('Línea de Köppen')}</p>
              <p className="font-mono text-sm font-bold text-ink-700">{n0(aridez.linea_koppen_mm, locale)} mm</p>
              <p className="text-[9px] text-ink-700/75">
                {aridez.brecha_mm === 0
                  ? t('la misma línea, exactamente')
                  : t('{mm} mm de diferencia', { mm: n0(aridez.brecha_mm, locale) })}
              </p>
            </div>
          </div>
          <p className="text-[10px] text-ink-700/75 mt-1 leading-snug">
            {t('Con {mm} mm al año y {grados} °C de media, las dos líneas caen así.',
               { mm: n0(datos.precip_anual_mm, locale), grados: n1(datos.tmean_anual_c, locale) })}{' '}
            {aviso(aridez.explicacion)}
          </p>
        </div>

        {/* ── Hielo y deshielo ── */}
        <div className="border-t border-bone-200 pt-2">
          <div className="flex items-center gap-1 mb-1 text-water-700">
            <Snowflake className="w-3 h-3" />
            <p className="text-[11px] font-semibold">{t('Ciclos de hielo y deshielo')}</p>
          </div>
          {hielo.hay_ciclo_diario ? (
            <p className="text-[10px] text-ink-700/80 leading-snug">
              {hielo.meses_con_ciclo.length === 1
                ? tr('*{cuantos}* mes cruza el cero en los dos sentidos: *{meses}*. Es el único gate explícitamente climático de estos códigos, y el que desaconseja el adobe quemado al aire libre.',
                     { cuantos: hielo.meses_con_ciclo.length, meses: mesesEnLinea(hielo.meses_con_ciclo) }, MONO)
                : tr('*{cuantos}* meses cruzan el cero en los dos sentidos: *{meses}*. Es el único gate explícitamente climático de estos códigos, y el que desaconseja el adobe quemado al aire libre.',
                     { cuantos: hielo.meses_con_ciclo.length, meses: mesesEnLinea(hielo.meses_con_ciclo) }, MONO)}
            </p>
          ) : (
            <p className="text-[10px] text-ink-700/80 leading-snug">
              {t('Ningún mes cruza el cero en los dos sentidos con las medias mensuales. Eso levanta el gate del adobe quemado, con la reserva de que las medias de un mes esconden los días: un mes de media 2 °C tiene noches bajo cero.')}
            </p>
          )}
          {hielo.meses_congelados.length > 0 && (
            <p className="text-[9px] text-ink-700/75 mt-1 leading-tight">
              {tr('Y en *{meses}* la máxima media tampoco pasa de cero: ahí el muro queda congelado y no cicla, que es menos destructivo que alternar.',
                  { meses: mesesEnLinea(hielo.meses_congelados) }, MONO)}
            </p>
          )}
          {hielo.dias_cota_sup !== null && hielo.dias_cota_sup > 0 && (
            <p className="text-[9px] text-ink-700/75 mt-1 leading-tight">
              {tr('La serie diaria da *{dias}* días de helada al año: es una cota superior de los ciclos, porque un día de helada es un ciclo sólo si además deshiela.',
                  { dias: n1(hielo.dias_cota_sup, locale) }, MONO)}
            </p>
          )}
        </div>

        {/* ── Lluvia batiente ── */}
        <div className="border-t border-bone-200 pt-2">
          <div className="flex items-center gap-1 mb-1 text-water-700">
            <Umbrella className="w-3 h-3" />
            <p className="text-[11px] font-semibold">{t('Lluvia batiente (índice de Lacy)')}</p>
          </div>
          {lluvia ? (
            <>
              <div className="flex items-baseline gap-2">
                <p className={CLASE_EXPOSICION[lluvia.clase] ?? 'font-mono text-sm font-bold text-ink-700'}>
                  {n1(lluvia.dri_m2s, locale)} m²/s
                </p>
                <p className="text-[10px] text-ink-700/75">{t('exposición {clase}', { clase: t(lluvia.clase) })}</p>
              </div>
              <p className="text-[9px] text-ink-700/75 mt-1 leading-tight">
                {tr('Es un *producto* de lluvia por viento: {mm} mm con {viento} m/s. Poca lluvia con mucho viento da lo mismo que mucha lluvia con aire quieto, así que «acá llueve poco» no alcanza como argumento. Cortes en 3 · 7 · 11.',
                    { mm: n0(datos.precip_anual_mm, locale), viento: n1(datos.viento_medio_ms ?? 0, locale) })}
              </p>
            </>
          ) : (
            <p className="text-[10px] text-ink-700/75 leading-snug">
              {t('Esta serie no trae viento medio anual, y el índice es el producto de la lluvia por el viento: sin uno de los dos factores no hay índice. No se rellena con un viento típico.')}
            </p>
          )}
        </div>

          </div>
        </details>

        {/* ── El espesor contra el sismo ── */}
        <div className="border-t border-bone-200 pt-2">
          <div className="flex items-center gap-1 mb-1 text-clay-700">
            <Ruler className="w-3 h-3" />
            <p className="text-[11px] font-semibold">{t('El espesor compra tolerancia sísmica')}</p>
          </div>
          <div className="flex flex-wrap items-end gap-2">
            <label className="flex flex-col gap-0.5">
              <span className="text-[9px] uppercase text-ink-700/75 tracking-wide">{t('Espesor')}</span>
              <select
                value={espesor}
                onChange={e => setEspesor(Number(e.target.value))}
                className="px-1.5 py-0.5 font-mono text-[11px] border border-bone-300 rounded bg-white"
              >
                {ESPESORES_TABLA1_PULG.map(p => (
                  <option key={p} value={p}>{p}″ · {n0(p * 2.54, locale)} cm</option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-0.5">
              <span className="text-[9px] uppercase text-ink-700/75 tracking-wide">{t('Sds')}</span>
              <select
                value={sds}
                onChange={e => setSds(Number(e.target.value))}
                className="px-1.5 py-0.5 font-mono text-[11px] border border-bone-300 rounded bg-white"
              >
                {SDS_TABLA1.map(s => (
                  <option key={s} value={s}>{formatearNumero(s, locale)}</option>
                ))}
              </select>
            </label>
            <div className="rounded-lg p-1.5 bg-clay-500/10 border border-clay-500/20">
              <p className="text-[9px] uppercase text-ink-700/75 tracking-wide">{t('Altura admisible')}</p>
              <p className="font-mono text-sm font-bold text-clay-800">
                {altura ? `${n1(altura.altura_m, locale)} m` : '—'}
              </p>
            </div>
          </div>
          <p className="text-[9px] text-ink-700/75 mt-1 leading-tight">
            {t('Tabla 1 de 14.7.4 NMAC, para hasta dos pisos, vivienda uni o bifamiliar y sitio sísmico clase D1. No se extrapola: fuera de los seis espesores y los seis valores de Sds publicados devuelve vacío.')}
            {perdida !== null && (
              <>{' '}{perdida === 0
                ? tr('Del Sds más bajo al más alto, un muro de {espesor}″ pierde *{pct} %* de altura admisible —o sea, nada: el muro grueso no es prolijidad, es lo que mantiene la altura cuando el sismo aprieta—.',
                     { espesor, pct: n1(perdida, locale) }, MONO)
                : tr('Del Sds más bajo al más alto, un muro de {espesor}″ pierde *{pct} %* de altura admisible.',
                     { espesor, pct: n1(perdida, locale) }, MONO)}</>
            )}
          </p>
          <p className="text-[9px] text-clay-800 mt-1 leading-tight">
            {t('El Sds es un dato del mapa sísmico nacional y acequia no lo tiene: el selector sirve para leer la tabla, no para decir en qué fila cae este predio.')}
          </p>
        </div>

        {/* ── Por qué ── */}
        <button
          onClick={() => setPorQue(v => !v)}
          className="w-full flex items-center justify-center gap-1 pt-1 text-[10px] text-ink-700/75 hover:text-ink-700"
        >
          <Info className="w-3 h-3" />
          {t('Por qué estos números')}
          <ChevronDown className={`w-3 h-3 transition-transform ${porQue ? 'rotate-180' : ''}`} />
        </button>

        {porQue && (
          <div className="space-y-2 text-[9px] text-ink-700/75 leading-relaxed border-t border-bone-200 pt-2">
            <p>
              {tr('*Los cortes están en SI y son exactos.* Las zonas del IECC se publican en °F·día y acá se usan en K·día: son exactamente cinco novenos de los valores imperiales (5.400 °F·d = 3.000 K·d). No hay redondeo de por medio.')}
            </p>
            <p>
              {tr('*Las dos líneas de aridez, con aritmética y no con ejemplos.* El código define seca como P < 20·T + 140 mm. Köppen define árido como P < 20·T + 280 si llueve en verano, 20·T si llueve en invierno y 20·T + 140 si está repartida. Así que son *la misma línea* con lluvia repartida y se separan *exactamente 140 mm* cuando es estacional, con el signo dado por la estación en que llueve.')}
            </p>
            <p>
              {tr('*Las medias mensuales subestiman los grados-día,* y más donde la amplitud térmica es grande, que es justamente el desierto, que es justamente donde se construye con tierra. Por eso el bloque publica el margen al corte: cerca del límite, la zona es una conjetura.')}
            </p>
            {marinaSinTabla && (
              <p>
                {tr('*Una zona que el clima admite y la tabla no lista.* La definición de clima marino son cuatro condiciones climáticas y no trae tope de zona.')}{' '}
                {tr('Así que puede salir *{codigo}*: el código sólo tabula 3C, 4C y 5C, y para esta combinación no hay prescripciones escritas.',
                    { codigo: zona.codigo }, MONO)}
              </p>
            )}
            {[...zona.advertencias, ...hielo.advertencias, ...(lluvia?.advertencias ?? [])].map((a, i) => (
              <p key={i}>{aviso(a)}</p>
            ))}
            <p className="text-clay-800">{t(LA_NORMA_LOCAL_PROHIBE)}</p>
            <div className="pt-1 border-t border-bone-200 space-y-0.5">
              <p className="font-semibold text-ink-700/80">{t('Fuentes')}</p>
              {[FUENTE_NM1474, FUENTE_IRC_AS, FUENTE_IRC_AU, FUENTE_IECC, FUENTE_LACY, FUENTE_PEEL].map(f => (
                <p key={f} className="text-ink-700/55">· {f}</p>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

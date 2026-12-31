'use client';

/**
 * El vaso real, al lado del vaso dibujado.
 *
 * Mientras los dos cálculos convivan —el paso 2 del plan
 * `PLAN-embalse-vaso-real.md`— este bloque es el que permite validarlos con
 * predios de verdad: muestra el mismo nivel de agua medido de las dos formas y
 * **escribe la diferencia**. Si discrepan mucho, eso mismo es información, y
 * hay dos lecturas posibles según el signo: o el usuario dibujó de menos y el
 * muro inunda una hoya que él no vio, o dibujó de más y parte de lo que trazó
 * no se moja.
 *
 * Y trae un número que la pestaña no tenía: **la cota de derrame**, que es la
 * respuesta a «¿hasta dónde puedo llenar esto?». El tope del slider de nivel
 * dice hoy «borde» y es la celda más alta del polígono, o sea una ladera; el
 * límite físico es la silla de montar más baja del contorno que no sea el muro.
 * Mientras el principal siga siendo el cálculo por polígono, acá al menos el
 * número está, con el punto marcado.
 *
 * Acá no se calcula nada: todo sale de `lib/vaso.ts`.
 */

import { formatearHasta, formatearNumero } from '@arteytierra/i18n/numeros';
import { Info, TriangleAlert, ArrowDownToLine } from 'lucide-react';
import { compararConPoligono, type Vaso, type NivelVaso } from '@/lib/vaso';
import type { ResultadoEmbalse } from '@/lib/cutfill';
import { useLocale, useOracion, useTextos, useTextosRicos } from '@/lib/contextoIdioma';
import type { Locale } from '@arteytierra/i18n/config';

const n0 = (v: number, locale: Locale) => formatearNumero(Math.round(v), locale);
const ha = (m2: number, locale: Locale) => formatearHasta(m2 / 10_000, 2, locale);

export interface Props {
  vaso:  Vaso;
  /** El vaso real al nivel de agua que el usuario está mirando. */
  nivelVaso: NivelVaso;
  /** El mismo nivel, calculado como se calculaba hasta ahora. */
  res:   ResultadoEmbalse;
  nivel: number;
}

export function VasoRealBloque({ vaso, nivelVaso: nv, res, nivel }: Props) {
  const locale = useLocale();
  const t = useTextos();
  const tr = useTextosRicos();
  const oracion = useOracion();
  const cmp = compararConPoligono({
    nivelMuro: nv,
    volumenPoligono_m3: res.volumen_m3,
    areaPoligono_m2: res.area_inundada_m2,
  });

  const derrama = nv.derrama;
  const margen = vaso.cotaDerrame_m - nivel;

  // Por dónde se va el agua arriba de esa cota. No es lo mismo: por una silla del
  // terreno va el vertedero; por la punta del muro, lo que falta es muro.
  const porDonde = vaso.derramePorEstribo === true
    ? t('Hasta ahí el muro retiene. Por encima el agua le da la vuelta por la punta, y eso no se arregla con un vertedero: para llenar más hay que alargarlo. El punto está marcado en el mapa.')
    : vaso.derramePorEstribo === null
      ? t('Por encima de esa cota el agua encuentra por dónde irse y el embalse no existe. El punto está marcado en el mapa.')
      : t('Por encima de esa cota el agua se va por la silla de montar más baja del contorno y el embalse no existe. Ahí va el vertedero: el punto está marcado en el mapa.');

  return (
    <details className="bg-white rounded-xl border border-bone-200 overflow-hidden">
      <summary className="cursor-pointer select-none px-3 py-2 flex items-baseline justify-between gap-2 hover:bg-bone-50">
        <span className="text-[10px] font-semibold text-ink-700 uppercase tracking-wide">
          {t('El vaso que encuentra el terreno')}
        </span>
        <span className="shrink-0 font-mono text-[10px] font-bold text-ink-900">
          {n0(nv.volumen_m3, locale)} m³
          <span className="ml-1 font-normal text-ink-700/45">
            {t('({veces}× el dibujado)', { veces: formatearHasta(cmp.razonVolumen, 2, locale) })}
          </span>
        </span>
      </summary>

      <div className="px-3 pb-3 space-y-2.5 border-t border-bone-200 pt-2">
        {/* ── Los dos cálculos, al mismo nivel ── */}
        <div className="grid grid-cols-2 gap-1.5 text-[10px]">
          <div className="bg-bone-50 rounded px-2 py-1">
            <span className="text-ink-700/50">{t('Vaso real · agua')}</span><br />
            <span className="font-mono font-bold text-ink-900">{n0(nv.volumen_m3, locale)} m³</span>
          </div>
          <div className="bg-bone-50 rounded px-2 py-1">
            <span className="text-ink-700/50">{t('Polígono · agua')}</span><br />
            <span className="font-mono font-bold text-ink-900">{n0(res.volumen_m3, locale)} m³</span>
          </div>
          <div className="bg-bone-50 rounded px-2 py-1">
            <span className="text-ink-700/50">{t('Vaso real · espejo')}</span><br />
            <span className="font-mono font-bold text-ink-900">{ha(nv.area_inundada_m2, locale)} ha</span>
          </div>
          <div className="bg-bone-50 rounded px-2 py-1">
            <span className="text-ink-700/50">{t('Polígono · espejo')}</span><br />
            <span className="font-mono font-bold text-ink-900">{ha(res.area_inundada_m2, locale)} ha</span>
          </div>
        </div>

        <p className="text-[10px] text-ink-700/70 leading-relaxed">{oracion(cmp.lectura)}</p>

        {/* ── Hasta dónde se puede llenar ── */}
        <div className="border-t border-bone-200 pt-2 space-y-1">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[10px] font-semibold text-ink-900 flex items-center gap-1">
              <ArrowDownToLine className="w-3 h-3 text-water-500" />
              {vaso.tipoTope === 'derrame' ? t('Cota de derrame') : t('Límite del relieve disponible')}
            </span>
            <span className="shrink-0 font-mono text-[10px] font-bold text-ink-900">
              {formatearHasta(vaso.cotaDerrame_m, 1, locale)} m
            </span>
          </div>
          {/* Un muro que no retiene nada no tiene margen ni vertedero: lo que hay
              que leer es la advertencia de abajo. */}
          {!vaso.noCierra && (
            <p className="text-[9px] text-ink-700/55 leading-relaxed">
              {vaso.tipoTope === 'derrame'
                ? <>{porDonde}
                    {!derrama && margen >= 0 && <>{' '}{t('Al nivel actual quedan {margen} m de margen.', {
                      margen: formatearHasta(margen, 1, locale),
                    })}</>}</>
                : <>{t('El vaso llega al límite de la ventana de relieve antes de encontrar por dónde derramar, así que esa cota es lo que el modelo alcanza a ver y no la cota de derrame del terreno.')}
                    {vaso.cotaVuelta_m !== null && <>{' '}{t('Lo seguro es que arriba de los {cota} m no retiene: ahí el agua le da la vuelta al muro.', {
                      cota: formatearHasta(vaso.cotaVuelta_m, 1, locale),
                    })}</>}</>}
            </p>
          )}
          {derrama && !vaso.noCierra && (
            <p className="text-[9px] text-clay-700/90 leading-relaxed flex gap-1">
              <TriangleAlert className="w-2.5 h-2.5 mt-[2px] shrink-0" />
              <span>
                {t('El nivel que estás mirando está por encima de ese tope: el agua se iría antes de llegar ahí. Los números del vaso real son los del vaso lleno hasta el tope.')}
              </span>
            </p>
          )}
        </div>

        {/* ── La profundidad que manda la altura del muro ── */}
        <div className="border-t border-bone-200 pt-2 grid grid-cols-2 gap-1.5 text-[10px]">
          <div className="bg-bone-50 rounded px-2 py-1">
            <span className="text-ink-700/50">{t('Prof. contra el muro')}</span><br />
            <span className="font-mono font-bold text-ink-900">{formatearNumero(nv.profEnMuro_m, locale)} m</span>
          </div>
          <div className="bg-bone-50 rounded px-2 py-1">
            <span className="text-ink-700/50">{t('Prof. máxima del vaso')}</span><br />
            <span className="font-mono font-bold text-ink-900">{formatearNumero(nv.prof_max_m, locale)} m</span>
          </div>
        </div>
        {nv.prof_max_m > nv.profEnMuro_m && (
          <p className="text-[9px] text-ink-700/55 leading-relaxed">
            {t('No son el mismo número y el que decide la altura del muro es el primero. En un cuello de botella con hoya, el punto más hondo del vaso está lejos del muro; el muro sólo tiene que llegar al pelo de agua que toca su cara interna. El dimensionamiento de abajo todavía usa la profundidad máxima, que lo engorda.')}
          </p>
        )}

        {vaso.advertencias.map((a, i) => (
          <p key={i} className="text-[9px] text-clay-700/90 leading-relaxed flex gap-1">
            <TriangleAlert className="w-2.5 h-2.5 mt-[2px] shrink-0" />
            <span>{oracion(a)}</span>
          </p>
        ))}

        <p className="text-[9px] text-ink-700/45 leading-relaxed flex gap-1 border-t border-bone-200 pt-2">
          <Info className="w-2.5 h-2.5 mt-[2px] shrink-0" />
          <span>
            {tr('El vaso real se inunda desde el muro con el método Priority-Flood (Barnes, Lehman y Mulla, 2014: *Computers & Geosciences* 62: 117–127) sobre {celdas} celdas de {paso} m. El polígono dibujado no define el volumen: define de qué lado del muro está el agua. *Los dos números se muestran juntos a propósito*, hasta validar el nuevo con predios medidos; el que sigue alimentando el movimiento de tierra y la simulación anual es el del polígono.', {
              celdas: n0(nv.celdas, locale), paso: formatearHasta(vaso.paso_m, 0, locale),
            }, (x, i) => (i === 0 ? <i>{x}</i> : <b>{x}</b>))}
          </span>
        </p>
      </div>
    </details>
  );
}

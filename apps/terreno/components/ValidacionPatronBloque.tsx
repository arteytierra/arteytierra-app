'use client';

import { formatearDecimales } from '@arteytierra/i18n/numeros';
import { useState } from 'react';
import { ChevronDown, Info, TriangleAlert, Compass, Droplets, Ruler } from 'lucide-react';
import type { ValidacionPatron, VeredictoFila } from '@/lib/validacionPatron';
import { D8_ERROR_MAX_DEG, D8_SEPARACION_DEG, EL_PROMEDIO_ESCONDE_LA_FILA, leerValidacion } from '@/lib/validacionPatron';
import type { BandaDeriva, ResumenPatron } from '@/lib/keylineGeometria';
import { useLocale, useTextos, useTextosRicos } from '@/lib/contextoIdioma';
import { traducirAviso } from '@/lib/textos';
import { avisoGuardado, avisosGuardados } from '@/lib/aviso';

/**
 * El patrón, verificado contra el terreno surco por surco.
 *
 * Va debajo del veredicto del conjunto a propósito: lo primero que hace es
 * poner al lado de ese veredicto —que promedia largos— el conteo por fila, que
 * es lo que el estándar limita. Las clases de Tailwind van literales porque el
 * compilador sólo ve strings literales.
 */
interface Props {
  validacion: ValidacionPatron | null;
  banda: BandaDeriva;
  resumen: ResumenPatron;
}

/**
 * Rótulo, color y rótulo corto de cada veredicto de fila.
 *
 * Los dos rótulos se traducen donde se imprimen y no acá: la tabla es un dato
 * del módulo y el traductor es un hook. El `corto` es el que entra en la
 * píldora de la fila, donde no hay lugar para la oración entera.
 */
const FILA: Record<VeredictoFila, { rotulo: string; clase: string; corto: string }> = {
  drena:          { rotulo: 'drena',             clase: 'bg-moss-100 text-moss-800',  corto: 'drena' },
  no_medible:     { rotulo: 'no se puede medir', clase: 'bg-bone-200 text-ink-700',   corto: 'sin dato' },
  sin_drenaje:    { rotulo: 'debajo del piso',   clase: 'bg-sun-200 text-clay-800',   corto: 'piso' },
  excede:         { rotulo: 'pasa el techo',     clase: 'bg-clay-100 text-clay-800',  corto: 'techo' },
  a_la_vertiente: { rotulo: 'va a la vertiente', clase: 'bg-clay-100 text-clay-800',  corto: 'vertiente' },
  encharca:       { rotulo: 'encharca',          clase: 'bg-clay-100 text-clay-800',  corto: 'encharca' },
};

const ORDEN: VeredictoFila[] = ['encharca', 'a_la_vertiente', 'excede', 'sin_drenaje', 'no_medible', 'drena'];

/**
 * Adónde va el agua que sale del surco, una oración por final.
 *
 * Son cuatro entradas y no un ternario adentro de una oración: el ternario
 * partía la frase en pedazos —«se mete en el eje de un valle», «se va del
 * terreno relevado»— y un pedazo no se traduce, porque en otro idioma la
 * concordancia cae en otro lugar.
 */
const DESTINO: Record<string, string> = {
  eje_de_valle: 'El agua que sale por acá baja {largo} m y se mete en el eje de un valle ({caida} m de caída).',
  borde: 'El agua que sale por acá recorre {largo} m y se va del terreno relevado.',
  sin_pendiente: 'El agua que sale por acá se queda sin pendiente a los {largo} m: un llano o un hoyo del modelo.',
  sigue: 'El agua que sale por acá sigue bajando más allá de los {largo} m que se miraron.',
};

export function ValidacionPatronBloque({ validacion, banda, resumen }: Props) {
  const locale = useLocale();
  const t  = useTextos();
  const tr = useTextosRicos();
  const [abierta, setAbierta] = useState<number | null>(null);
  const [porQue, setPorQue] = useState(false);

  if (!validacion) {
    return (
      <p className="text-[10px] text-ink-700/60 leading-relaxed flex gap-1 border-t border-bone-200 pt-2">
        <Info className="w-3 h-3 shrink-0 mt-0.5 text-water-500" />
        {t('No se pudo medir ninguna fila contra el terreno: sin eso acequia no inventa un veredicto por surco.')}
      </p>
    );
  }

  const v = validacion;
  const esconde = v.filasFuera > 0 && resumen.veredicto === 'keyline';

  return (
    <div className="border-t border-bone-200 pt-2 space-y-2">
      <p className="text-[10px] font-semibold text-ink-700 uppercase tracking-wide">{t('Lo que el terreno dice, fila por fila')}</p>
      <p className="text-[10px] text-ink-700/55 leading-relaxed">
        {tr('Arriba está lo que el patrón *dice* que hace, promediado sobre todas las líneas. Acá se fue a *verificar* surco por surco: por dónde baja cada uno, dónde entrega el agua y adónde va esa agua después, con la dirección resuelta por facetas triangulares —que no redondea a ocho rumbos—.')}
      </p>

      <div className="flex flex-wrap gap-1">
        {ORDEN.filter(k => v.conteo[k] > 0).map(k => (
          <span key={k} className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${FILA[k].clase}`}>
            {v.conteo[k]} {t(FILA[k].rotulo)}
          </span>
        ))}
      </div>

      {esconde && (
        <p className="text-[10px] text-clay-700/90 leading-relaxed flex gap-1 bg-clay-50 rounded-lg px-2 py-1.5">
          <TriangleAlert className="w-3 h-3 shrink-0 mt-0.5" />
          <span>
            {tr('El veredicto de arriba dice que el patrón está bien y *{fuera} fila(s) no lo están*. No es una contradicción: ese veredicto suma largos y éste cuenta surcos.', { fuera: v.filasFuera })}
            {' '}{t(EL_PROMEDIO_ESCONDE_LA_FILA)}
          </span>
        </p>
      )}

      <p className="text-[10px] text-ink-700/70 leading-relaxed">
        {leerValidacion(v).map(a => traducirAviso(t, a)).join(' ')}
      </p>

      <div className="rounded-lg border border-bone-200 overflow-hidden">
        {v.filas.map(f => (
          <div key={f.i} className="border-b border-bone-100 last:border-b-0">
            <button
              onClick={() => setAbierta(abierta === f.i ? null : f.i)}
              className="w-full flex items-center gap-2 px-2 py-1 text-[10px] hover:bg-bone-50 transition-colors text-left"
            >
              <span className="font-mono text-ink-700/45 w-8 shrink-0">#{f.i + 1}</span>
              <span className="font-mono text-ink-900 w-14 shrink-0">{formatearDecimales(f.largo_m, 0, locale)} m</span>
              <span className="font-mono text-ink-900 w-14 shrink-0">
                {f.medible ? `${formatearDecimales(f.deriva_max_pct, 2, locale)} %` : '—'}
              </span>
              <span className={`px-1.5 py-0.5 rounded-full font-semibold ${FILA[f.veredicto].clase}`}>
                {t(FILA[f.veredicto].corto)}
              </span>
              <ChevronDown className={`w-3 h-3 ml-auto shrink-0 text-ink-700/40 transition-transform ${abierta === f.i ? 'rotate-180' : ''}`} />
            </button>
            {abierta === f.i && (
              <div className="px-2 pb-2 space-y-1.5 bg-bone-50">
                <p className="text-[10px] text-ink-700/75 leading-relaxed">{traducirAviso(t, avisoGuardado(f.motivo))}</p>
                <div className="grid grid-cols-3 gap-1 text-[9px]">
                  <div className="bg-white rounded px-1.5 py-1">
                    <span className="text-ink-700/45">{t('Desnivel')}</span><br />
                    <span className="font-mono font-bold text-ink-900">{formatearDecimales(f.desnivel_m, 2, locale)} m</span>
                  </div>
                  <div className="bg-white rounded px-1.5 py-1">
                    <span className="text-ink-700/45">{t('Tramos')}</span><br />
                    <span className="font-mono font-bold text-ink-900">{f.ramas}</span>
                  </div>
                  <div className="bg-white rounded px-1.5 py-1">
                    <span className="text-ink-700/45">{t('Mínimo medible')}</span><br />
                    <span className="font-mono font-bold text-ink-900">{formatearDecimales(f.resolucion_pct, 2, locale)} %</span>
                  </div>
                </div>
                {f.sumideros.length > 0 && (
                  <p className="text-[9px] text-clay-700/90 leading-relaxed flex gap-1">
                    <Droplets className="w-2.5 h-2.5 mt-[2px] shrink-0" />
                    <span>
                      {t('{cuantos} punto(s) bajo(s) adentro del surco. El más hondo pide {agua} m de agua para rebalsar.', {
                        cuantos: f.sumideros.length,
                        agua: formatearDecimales(Math.max(...f.sumideros.map(s => s.prominencia_m)), 2, locale),
                      })}
                    </span>
                  </p>
                )}
                {f.destinos.map((d, k) => (
                  <p key={k} className="text-[9px] text-ink-700/75 leading-relaxed flex gap-1">
                    <Compass className="w-2.5 h-2.5 mt-[2px] shrink-0" />
                    <span>
                      {t(DESTINO[d.final] ?? DESTINO['sigue']!, {
                        largo: d.largo_m, caida: formatearDecimales(d.caida_m, 1, locale),
                      })}
                    </span>
                  </p>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 text-[9px] text-ink-700/75">
        <Ruler className="w-2.5 h-2.5 shrink-0" />
        <span>
          {t('Banda {min}–{max} % · el modelo resuelve {resolucion} m de desnivel', {
            min: formatearDecimales(banda.min_pct, 1, locale),
            max: formatearDecimales(banda.max_pct, 2, locale),
            resolucion: formatearDecimales(v.resolucion_m, 1, locale),
          })}
          {v.largoParaElPiso_m !== null
            && t(' · el piso necesita {largo} m de surco', { largo: v.largoParaElPiso_m })}
          {v.sesgoD8
            && t(' · D8 se desvía {desvio}° de media acá', { desvio: formatearDecimales(v.sesgoD8.desvio_medio_deg, 1, locale) })}
        </span>
      </div>

      {avisosGuardados(v.advertencias).map((a, i) => (
        <p key={i} className="text-[9px] text-ink-700/75 leading-relaxed flex gap-1">
          <Info className="w-2.5 h-2.5 mt-[2px] shrink-0 text-water-500" />
          <span>{traducirAviso(t, a)}</span>
        </p>
      ))}

      <button
        onClick={() => setPorQue(!porQue)}
        className="w-full flex items-center justify-center gap-1 py-1 text-[10px] text-ink-700/50 hover:text-moss-700 transition-colors"
      >
        {t('Por qué se mide así')}
        <ChevronDown className={`w-3 h-3 transition-transform ${porQue ? 'rotate-180' : ''}`} />
      </button>
      {porQue && (
        <div className="space-y-1.5 text-[9px] text-ink-700/75 leading-relaxed bg-bone-50 rounded-lg p-2">
          <p>
            {tr('*Por facetas triangulares y no por ocho rumbos.* El «hacia qué lado» del veredicto de arriba sale de una acumulación de flujo que manda toda el agua de cada celda a uno de sus ocho vecinos, separados por {separacion}°: una ladera que mira al {error}° se resuelve como si mirara al 0 o al 45. El método de las ocho facetas arma planos exactos por tres puntos y devuelve un ángulo continuo.', {
              separacion: D8_SEPARACION_DEG, error: D8_ERROR_MAX_DEG,
            })}
          </p>
          <p>
            {tr('*Fila por fila y no un promedio.* El estándar limita el grado de cada surco, uno por uno. Un surco entero fuera de grado pesa 1/N del largo del patrón, así que con 40 líneas diez pueden estar enteras fuera y el conjunto sigue leyéndose bien.')}
          </p>
          <p>
            {tr('*Un surco puede tener toda su deriva en la banda y no desaguar.* Si baja hacia un punto de su propio recorrido, el agua se junta ahí. Por eso se mira el perfil entero y no el valor absoluto de cada tramo.')}
          </p>
          <p>
            {tr('*Y hay un piso que no es del método, es del dato.* Con {resolucion} m de resolución vertical, una deriva chica no se distingue de cero hasta que el surco es largo. Cuando no se distingue, acequia no imprime el número: dice que no lo puede medir.', {
              resolucion: formatearDecimales(v.resolucion_m, 1, locale),
            })}
          </p>
          {v.fuentes.map((f, i) => <p key={i} className="text-ink-700/50">{f}</p>)}
        </div>
      )}
    </div>
  );
}

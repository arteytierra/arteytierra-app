'use client';

import { useState } from 'react';
import { formatearNumero } from '@arteytierra/i18n/numeros';
import type { Aviso } from '@/lib/aviso';
import type { CategoriaBitacora } from '@/lib/bitacora';
import { useLocale, useOracion, useTextos, useTextosRicos } from '@/lib/contextoIdioma';
import { fechaCorta, MESES_ABR } from '@/lib/fechaCorta';
import { escribirIndice } from '@/lib/graficoIndice';
import { rangoDeAnios } from '@/lib/satelite';
import {
  leerVegetacion, ultimoAnio,
  CAMBIO_MINIMO_INDICE, DESPEJADO_MINIMO_PCT,
  type PuntoDelAnio, type SerieVegetacion,
} from '@/lib/vegetacion';
import type { Pedido } from '@/hooks/useSatelite';
import { BandaAnual } from './BandaAnual';

/**
 * Cómo viene la vegetación: el vigor y la humedad del predio, por fecha.
 *
 * La segunda mitad de la quinta etapa. Va debajo del agua porque completa el
 * mismo circuito: el pronóstico avisa, la persona va a ver, el espejo dice si
 * el agua quedó y esto dice si el campo la usó.
 *
 * ## El orden de lo que se lee
 *
 * Primero la oración, después el dibujo y al final la tabla. La oración compara
 * con los mismos meses de otros años y dice qué hizo la lluvia; el número solo,
 * sin eso, no se muestra en ningún lado. Las razones están en el encabezado de
 * `lib/vegetacion.ts`.
 *
 * ## Lo que no llegó
 *
 * La serie se arma pidiendo un año por vez y el servicio puede no alcanzar a
 * contestar todos. Los que faltan se nombran, porque una comparación contra
 * tres años no pesa lo mismo que contra nueve.
 */

const CELDA = 'py-1.5 pl-3 text-right tabular-nums whitespace-nowrap';
const ENCABEZADO = 'pb-2 pl-3 text-right font-medium whitespace-nowrap';

export function ComoVieneLaVegetacion({
  pedido, onAnotar,
}: {
  pedido: Pedido<SerieVegetacion>;
  /** Deja el formulario de abajo listo para anotar lo que se vaya a ver. */
  onAnotar?: (categoria: CategoriaBitacora) => void;
}) {
  const t = useTextos();
  const tr = useTextosRicos();
  const locale = useLocale();
  const cerrar = useOracion();
  const [hoy] = useState(() => new Date());

  const decir = (a: Aviso) => cerrar(a, { decimales: 2 });
  const n2 = (v: number | null) => (v === null ? '—' : escribirIndice(v, locale));
  const entre = (p: PuntoDelAnio | undefined) =>
    (!p || p.min === null ? '—' : t('{min} a {max}', { min: n2(p.min), max: n2(p.max) }));
  const nombreMes = (mes: string) =>
    `${t(MESES_ABR[Number(mes.slice(5, 7)) - 1] ?? '')} ${mes.slice(0, 4)}`;

  // Con la bandera apagada no se dibuja nada: no hay falla que contar.
  // Y si falta el plan, ya lo dice el bloque del agua, que pide el mismo.
  if (pedido.estado === 'no_hay' || pedido.estado === 'plan') return null;

  if (pedido.estado !== 'listo') {
    return (
      <section className="border-bone-200 mt-6 rounded-xl border bg-white p-5 shadow-paper">
        <p className="eyebrow">{t('Cómo viene la vegetación')}</p>
        <p className="text-ink-700/75 mt-2 text-sm leading-relaxed">
          {pedido.estado === 'error'
            ? t(pedido.mensaje)
            : t('Midiendo el vigor de la vegetación. La primera vez puede tardar casi un minuto: son unos diez años de imágenes de este predio.')}
        </p>
      </section>
    );
  }

  const { serie } = pedido;
  const lectura = leerVegetacion(serie, hoy);
  const vigor = ultimoAnio(serie, lectura.mes, 'vigor');
  const humedad = ultimoAnio(serie, lectura.mes, 'humedad');
  const hayMeses = vigor.some((p) => p.valor !== null);

  return (
    <section className="border-moss-200 mt-6 rounded-xl border bg-white p-5 shadow-paper">
      <p className="eyebrow">{t('Cómo viene la vegetación')}</p>
      <h2 className="font-display text-ink-950 mt-2 text-2xl leading-tight">
        {t('El vigor del campo, contra sus propios años')}
      </h2>

      <ul className="mt-4 space-y-3">
        {lectura.avisos.map((a) => (
          <li
            key={a.aviso.clave}
            className="border-moss-200 bg-moss-50/40 rounded-lg border p-4"
          >
            <p className="text-ink-950 text-sm font-semibold">{decir(a.aviso)}</p>
            {a.porque && (
              <p className="text-ink-700 mt-1 text-sm leading-relaxed">{decir(a.porque)}</p>
            )}
            {a.mirar && (
              <>
                <p className="text-ink-700 mt-1 text-sm leading-relaxed">{decir(a.mirar)}</p>
                {onAnotar && (
                  <button
                    type="button"
                    onClick={() => onAnotar('vegetacion')}
                    className="text-moss-700 mt-2 text-sm underline underline-offset-2"
                  >
                    {t('Anotar lo que viste')}
                  </button>
                )}
              </>
            )}
          </li>
        ))}
      </ul>

      {serie.faltan.length > 0 && (
        <p className="text-ink-700/80 mt-3 text-sm leading-relaxed">
          {t('El servicio no alcanzó a entregar {anios}, así que la comparación está hecha con menos años. Volvé a abrir esta pantalla en un rato: lo que ya llegó queda guardado y se piden sólo los que faltan.', {
            anios: rangoDeAnios(serie.faltan),
          })}
        </p>
      )}

      {hayMeses && (
        <div className="mt-6 space-y-6">
          <BandaAnual puntos={vigor} titulo={t('Vigor, mes por mes')} medida="vigor" />
          <BandaAnual puntos={humedad} titulo={t('Agua en la vegetación, mes por mes')} medida="humedad" />

          <details className="text-sm">
            <summary className="text-moss-700 cursor-pointer">{t('Los mismos datos, en una tabla')}</summary>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-ink-700/70 text-left text-xs">
                    <th className="pb-2 font-medium">{t('Mes')}</th>
                    <th className={ENCABEZADO}>{t('Vigor')}</th>
                    <th className={ENCABEZADO}>{t('Otros años')}</th>
                    <th className={ENCABEZADO}>{t('Agua')}</th>
                    <th className={ENCABEZADO}>{t('Otros años')}</th>
                    <th className={ENCABEZADO}>{t('Lluvia')}</th>
                  </tr>
                </thead>
                <tbody className="text-ink-950">
                  {vigor.map((p, i) => (
                    <tr key={p.mes} className="border-bone-200 border-t">
                      <td className="py-1.5 whitespace-nowrap">{nombreMes(p.mes)}</td>
                      <td className={CELDA}>{n2(p.valor)}</td>
                      <td className={`${CELDA} text-ink-700/80`}>{entre(p)}</td>
                      <td className={CELDA}>{n2(humedad[i]?.valor ?? null)}</td>
                      <td className={`${CELDA} text-ink-700/80`}>{entre(humedad[i])}</td>
                      <td className={CELDA}>
                        {p.lluvia_mm === null ? '—' : `${formatearNumero(Math.round(p.lluvia_mm), locale)} mm`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>

          <details className="text-sm">
            <summary className="text-moss-700 cursor-pointer">{t('Fecha por fecha')}</summary>
            <p className="text-ink-700/80 mt-3 text-xs leading-relaxed">
              {t('Cada fila es una pasada del satélite. Las que dicen «tapado» tenían menos del {minimo} % del predio a la vista y no entran en ninguna cuenta.', {
                minimo: DESPEJADO_MINIMO_PCT,
              })}
            </p>
            <table className="mt-3 w-full text-sm">
              <thead>
                <tr className="text-ink-700/70 text-left text-xs">
                  <th className="pb-2 font-medium">{t('Fecha')}</th>
                  <th className={ENCABEZADO}>{t('Vigor')}</th>
                  <th className={ENCABEZADO}>{t('Agua')}</th>
                  <th className={ENCABEZADO}>{t('Despejado')}</th>
                </tr>
              </thead>
              <tbody className="text-ink-950">
                {[...serie.fechas].reverse().map((f) => (
                  <tr key={f.desde} className="border-bone-200 border-t">
                    <td className="py-1.5 whitespace-nowrap">{fechaCorta(f.desde, t)}</td>
                    <td className={CELDA}>{f.vigor === null ? t('tapado') : n2(f.vigor)}</td>
                    <td className={CELDA}>{f.humedad === null ? '—' : n2(f.humedad)}</td>
                    <td className={CELDA}>{formatearNumero(f.despejado_pct, locale)} %</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
        </div>
      )}

      <div className="text-ink-700/80 mt-5 space-y-2 text-xs leading-relaxed">
        <p>
          {tr('*El vigor no tiene un valor bueno.* Es el índice NDVI: qué tan verde y tupida está la vegetación, de 0 en el suelo pelado a cerca de 1 en un monte en plena hoja. Un pastizal sano de una zona seca da un número que en una húmeda sería malo, y por eso se compara con este mismo campo en los mismos meses. Un cambio se nombra recién cuando pasa de {cambio}, que es lo que la medición distingue.', {
            cambio: n2(CAMBIO_MINIMO_INDICE),
          }, (x) => <strong className="text-ink-950">{x}</strong>)}
        </p>
        <p>
          {t('Es el promedio de todo el predio, sin el agua, en píxeles de {lado} m. Una cosecha, un lote arado o un cambio de cultivo lo mueven igual que una seca. El agua es el índice NDMI: la que hay en las hojas y en el suelo a la vista, no la que hay en profundidad. La lluvia sale de una grilla de unos 50 km: sirve para saber si llovió más o menos que otros años, no cuánto llovió en tu predio.', {
            lado: serie.resolucion_m,
          })}
        </p>
      </div>

      <p className="text-ink-700/70 mt-3 text-xs leading-relaxed">
        {serie.atribucion} {rangoDeAnios(serie.anios)}
        {' · '}
        {t(serie.fuente)}
        {' · '}
        {t(serie.fuente_lluvia)}
      </p>
    </section>
  );
}

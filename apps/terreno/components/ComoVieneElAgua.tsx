'use client';

import { formatearNumero } from '@arteytierra/i18n/numeros';
import { NOMBRE_PLAN } from '@/lib/entitlements';
import { useLocale, useOracion, useTextos } from '@/lib/contextoIdioma';
import { fechaCorta } from '@/lib/fechaCorta';
import {
  evaluarEspejo, rangoDeAnios,
  COBERTURA_MINIMA_PCT,
  type MedicionAgua, type SerieEspejo,
} from '@/lib/satelite';
import type { CategoriaBitacora } from '@/lib/bitacora';
import type { Pedido } from '@/hooks/useSatelite';

/**
 * Cómo viene el agua: el espejo del predio medido desde Sentinel-2.
 *
 * La quinta etapa del plan, y la primera mitad: **verificar la obra**. Está
 * acá, debajo del pronóstico, porque las tres cosas son el mismo circuito —la
 * app avisa que viene la lluvia, la persona va y saca la foto, y el satélite
 * dice si el agua quedó— y porque el satélite no sirve para diseñar: sirve para
 * mirar lo que ya se construyó.
 *
 * ## Qué muestra y qué calla
 *
 * Muestra hectáreas de espejo fecha por fecha, y sólo de las fechas en que la
 * medición vale. Una fecha con el predio tapado por nubes aparece en la tabla
 * **dicha como tapada**, no como cero: «no se vio» y «no hay agua» son dos
 * afirmaciones distintas y confundirlas, en una represa, es decirle a alguien
 * que se le secó.
 *
 * ## La atribución no es decorado
 *
 * La licencia de Copernicus exige la leyenda «Contains modified Copernicus
 * Sentinel data» con el año de las imágenes cuando los datos se modifican, y
 * calcular un índice sobre ellos los modifica. Por eso el pie se arma con los
 * años que trae la serie y no con el año de hoy: una serie de dos años lleva
 * los dos. Sacar ese pie es incumplir la licencia, no afear la pantalla.
 *
 * ## Lo que todavía no está
 *
 * Mientras `SATELITE_ENABLED` esté apagada —o falten las credenciales del
 * Copernicus Data Space Ecosystem— la ruta contesta 404 y este bloque no se
 * dibuja, igual que el pronóstico.
 */

export function ComoVieneElAgua({
  pedido, onAnotar,
}: {
  pedido: Pedido<SerieEspejo>;
  /** Deja el formulario de abajo listo para anotar lo que se vaya a ver. */
  onAnotar?: (categoria: CategoriaBitacora) => void;
}) {
  const t = useTextos();
  const locale = useLocale();
  const decir = useOracion();

  // Con la bandera apagada no se dibuja nada: no hay falla que contar.
  if (pedido.estado === 'no_hay') return null;

  // Habla también por el bloque de la vegetación, que en este caso no se dibuja.
  if (pedido.estado === 'plan') {
    return (
      <section className="border-bone-200 mt-6 rounded-xl border bg-white p-5 shadow-paper">
        <p className="eyebrow">{t('Cómo viene el agua')}</p>
        <p className="text-ink-700/75 mt-2 text-sm leading-relaxed">
          {t('El espejo de agua y el vigor de la vegetación, medidos desde satélite, están incluidos en el plan {plan}.', { plan: NOMBRE_PLAN[pedido.plan] })}
        </p>
        <a href={`/suscribir?plan=${pedido.plan}&periodo=anual`} className="text-moss-700 mt-3 inline-block text-sm underline underline-offset-2">
          {t('Ver planes')}
        </a>
      </section>
    );
  }

  if (pedido.estado === 'error') {
    return (
      <section className="border-bone-200 mt-6 rounded-xl border bg-white p-5 shadow-paper">
        <p className="eyebrow">{t('Cómo viene el agua')}</p>
        <p className="text-ink-700/75 mt-2 text-sm leading-relaxed">{t(pedido.mensaje)}</p>
      </section>
    );
  }

  if (pedido.estado === 'cargando') {
    return (
      <section className="border-bone-200 mt-6 rounded-xl border bg-white p-5 shadow-paper">
        <p className="eyebrow">{t('Cómo viene el agua')}</p>
        <p className="text-ink-700/75 mt-2 text-sm">
          {t('Midiendo el espejo de agua del predio desde satélite…')}
        </p>
      </section>
    );
  }

  const { serie } = pedido;
  const avisos = evaluarEspejo(serie.mediciones);

  return (
    <section className="border-water-200 mt-6 rounded-xl border bg-white p-5 shadow-paper">
      <p className="eyebrow">{t('Cómo viene el agua')}</p>
      <h2 className="font-display text-ink-950 mt-2 text-2xl leading-tight">
        {t('El espejo de agua del predio')}
      </h2>

      <ul className="mt-4 space-y-3">
        {avisos.map((a, i) => (
          <li
            key={`${a.aviso.clave}-${i}`}
            className="border-water-200 bg-water-50/50 rounded-lg border p-4"
          >
            <p className="text-ink-950 text-sm font-semibold">{decir(a.aviso)}</p>
            {a.mirar && (
              <>
                <p className="text-ink-700/80 mt-1 text-sm leading-relaxed">
                  {decir(a.mirar)}
                </p>
                {onAnotar && (
                  <button
                    type="button"
                    onClick={() => onAnotar('agua')}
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

      {serie.mediciones.length > 0 && (
        <table className="mt-5 w-full text-sm">
          <thead>
            <tr className="text-ink-700/60 text-left text-xs uppercase tracking-wide">
              <th className="pb-2 font-medium">{t('Fecha')}</th>
              <th className="pb-2 text-right font-medium">{t('Espejo')}</th>
              <th className="pb-2 text-right font-medium">{t('Despejado')}</th>
            </tr>
          </thead>
          <tbody className="text-ink-950">
            {serie.mediciones.map((m: MedicionAgua) => (
              <tr key={m.desde} className="border-bone-200 border-t">
                <td className="py-1.5">{fechaCorta(m.desde, t)}</td>
                <td className="py-1.5 text-right tabular-nums">
                  {m.espejo_ha !== null
                    ? `${formatearNumero(m.espejo_ha, locale, { decimalesMax: 2 })} ha`
                    : m.motivo === 'nube' ? t('tapado') : t('muy chico')}
                </td>
                <td className="py-1.5 text-right tabular-nums">
                  {formatearNumero(m.cobertura_clara_pct, locale)} %
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <p className="text-ink-700/75 mt-4 text-xs leading-relaxed">
        {t('Se mide con el índice NDWI sobre imágenes de 10 m por píxel, descartando las fechas con menos del {minimo} % del predio despejado. Un techo metálico o un manto de nieve pueden contarse como agua, y un espejo chico queda dentro del error de borde: esto dice cómo viene, no reemplaza ir a medir.', {
          minimo: COBERTURA_MINIMA_PCT,
        })}
      </p>

      <p className="text-ink-700/60 mt-3 text-xs leading-relaxed">
        {serie.atribucion} {rangoDeAnios(serie.anios)}
        {' · '}
        {t(serie.fuente)}
      </p>
    </section>
  );
}

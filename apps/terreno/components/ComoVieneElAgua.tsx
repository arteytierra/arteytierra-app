'use client';

import { useEffect, useState } from 'react';
import { textoDeAviso } from '@/lib/aviso';
import { fechaCorta } from '@/lib/fechaCorta';
import {
  evaluarEspejo, obtenerEspejo,
  COBERTURA_MINIMA_PCT,
  type MedicionAgua, type SerieEspejo,
} from '@/lib/satelite';
import type { CategoriaBitacora } from '@/lib/bitacora';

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
 *
 * ## El idioma
 *
 * Castellano y **no** declarado en el guardia de
 * `tests/unit/estetica/textos.test.ts`, como el resto de las etapas 1 a 5.
 * Deuda anotada.
 */

export function ComoVieneElAgua({
  proyectoId, onAnotar,
}: {
  proyectoId: string;
  /** Deja el formulario de abajo listo para anotar lo que se vaya a ver. */
  onAnotar?: (categoria: CategoriaBitacora) => void;
}) {
  const [serie, setSerie] = useState<SerieEspejo | null>(null);
  /** Distinto de «todavía no llegó»: la ruta dijo que el satélite no está. */
  const [noHay, setNoHay] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let vivo = true;
    setSerie(null); setError(null); setNoHay(false);

    void (async () => {
      try {
        const s = await obtenerEspejo(proyectoId);
        if (!vivo) return;
        if (s === null) { setNoHay(true); return; }
        setSerie(s);
      } catch (e) {
        if (vivo) {
          setError(e instanceof Error ? e.message : 'No se pudo medir el espejo de agua.');
        }
      }
    })();

    return () => { vivo = false; };
  }, [proyectoId]);

  // Con la bandera apagada no se dibuja nada: no hay falla que contar.
  if (noHay) return null;

  if (error) {
    return (
      <section className="border-bone-200 mt-6 rounded-xl border bg-white p-5 shadow-paper">
        <p className="eyebrow">Cómo viene el agua</p>
        <p className="text-ink-700/75 mt-2 text-sm leading-relaxed">{error}</p>
      </section>
    );
  }

  if (!serie) {
    return (
      <section className="border-bone-200 mt-6 rounded-xl border bg-white p-5 shadow-paper">
        <p className="eyebrow">Cómo viene el agua</p>
        <p className="text-ink-700/75 mt-2 text-sm">
          Midiendo el espejo de agua del predio desde satélite…
        </p>
      </section>
    );
  }

  const avisos = evaluarEspejo(serie.mediciones);
  const anios = serie.anios.join(', ');

  return (
    <section className="border-water-200 mt-6 rounded-xl border bg-white p-5 shadow-paper">
      <p className="eyebrow">Cómo viene el agua</p>
      <h2 className="font-display text-ink-950 mt-2 text-2xl leading-tight">
        El espejo de agua del predio
      </h2>

      <ul className="mt-4 space-y-3">
        {avisos.map((a, i) => (
          <li
            key={`${a.aviso.clave}-${i}`}
            className="border-water-200 bg-water-50/50 rounded-lg border p-4"
          >
            <p className="text-ink-950 text-sm font-semibold">{textoDeAviso(a.aviso)}</p>
            {a.mirar && (
              <>
                <p className="text-ink-700/80 mt-1 text-sm leading-relaxed">
                  {textoDeAviso(a.mirar)}
                </p>
                {onAnotar && (
                  <button
                    type="button"
                    onClick={() => onAnotar('agua')}
                    className="text-moss-700 mt-2 text-sm underline underline-offset-2"
                  >
                    Anotar lo que viste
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
              <th className="pb-2 font-medium">Fecha</th>
              <th className="pb-2 text-right font-medium">Espejo</th>
              <th className="pb-2 text-right font-medium">Despejado</th>
            </tr>
          </thead>
          <tbody className="text-ink-950">
            {serie.mediciones.map((m: MedicionAgua) => (
              <tr key={m.desde} className="border-bone-200 border-t">
                <td className="py-1.5">{fechaCorta(m.desde)}</td>
                <td className="py-1.5 text-right tabular-nums">
                  {m.espejo_ha !== null
                    ? `${m.espejo_ha} ha`
                    : m.motivo === 'nube' ? 'tapado' : 'muy chico'}
                </td>
                <td className="py-1.5 text-right tabular-nums">
                  {m.cobertura_clara_pct} %
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <p className="text-ink-700/75 mt-4 text-xs leading-relaxed">
        Se mide con el índice NDWI sobre imágenes de 10 m por píxel, descartando
        las fechas con menos del {COBERTURA_MINIMA_PCT} % del predio despejado.
        Un techo metálico o un manto de nieve pueden contarse como agua, y un
        espejo chico queda dentro del error de borde: esto dice cómo viene, no
        reemplaza ir a medir.
      </p>

      <p className="text-ink-700/60 mt-3 text-xs leading-relaxed">
        {serie.atribucion}
        {anios && <> {anios}</>}
        {' · '}
        {serie.fuente}
      </p>
    </section>
  );
}

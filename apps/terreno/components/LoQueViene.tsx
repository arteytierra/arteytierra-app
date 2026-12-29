'use client';

import { useEffect, useState } from 'react';
import { formatearNumero } from '@arteytierra/i18n/numeros';
import { obtenerExtremos, type Extremos } from '@/lib/climaExtremos';
import { useFalla, useLocale, useOracion, useTextos } from '@/lib/contextoIdioma';
import {
  DERIVADO_PRONOSTICO, evaluarPronostico, LICENCIA_PRONOSTICO, obtenerPronostico,
  type AvisoDePronostico, type DiaPronosticado, type Pronostico,
} from '@/lib/pronostico';
import type { CategoriaBitacora } from '@/lib/bitacora';
import { diaCorto, haceCuanto } from '@/lib/fechaCorta';
import { AvisosPorCorreo } from './AvisosPorCorreo';

/**
 * Lo que viene: el pronóstico del predio y qué amerita ir a ver.
 *
 * La tercera etapa del plan, y vive acá, arriba de la bitácora, porque es donde
 * cierra el circuito: la app avisa, la persona va, saca la foto, y la anota en
 * la misma pantalla donde leyó el aviso. Un panel en el mapa sería otra cosa —
 * ahí se diseña, no se registra— y además `MapaTerrenoApp.tsx` está a diecisiete
 * líneas de su techo.
 *
 * ## Las dos llamadas, y por qué una puede faltar
 *
 * El pronóstico dice cuántos milímetros caen. Si eso es mucho o poco **para
 * este punto** lo dice la climatología de 35 años, que es otra llamada. Salen
 * las dos juntas y el pronóstico se dibuja apenas llega: los avisos aparecen
 * después, cuando llega la serie. Si la serie no llega, el bloque muestra los
 * milímetros y dice que sin ella no puede decir si son muchos acá, que es la
 * regla de degradar avisando. Lo que no hace nunca es comparar contra un umbral
 * inventado.
 *
 * ## Lo que todavía no está
 *
 * Mientras `PRONOSTICO_ENABLED` esté apagada la ruta contesta 404 y este
 * bloque no se dibuja. Es deliberado: un usuario no tiene por qué leer el
 * aviso de una función que todavía no se prendió, y una falla de red sí se
 * cuenta, porque ahí hay algo que anda mal.
 */

export function LoQueViene({
  lat, lng, altitudM, onAnotar, avisosDe,
}: {
  lat: number;
  lng: number;
  altitudM?: number | null;
  /** Deja el formulario de abajo listo para anotar lo que se vaya a ver. */
  onAnotar?: (categoria: CategoriaBitacora) => void;
  /** De qué predio y a qué correo. Sin esto no se ofrecen los avisos por correo. */
  avisosDe?: { proyectoId: string; correo: string } | null;
}) {
  const t = useTextos();
  const locale = useLocale();
  const decir = useOracion();
  const falla = useFalla();
  const [pronostico, setPronostico] = useState<Pronostico | null>(null);
  /** Distinto de «todavía no llegó»: la ruta dijo que el pronóstico no está. */
  const [noHay, setNoHay] = useState(false);
  const [extremos, setExtremos] = useState<Extremos | null>(null);
  const [sinSerie, setSinSerie] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let vivo = true;
    setPronostico(null); setExtremos(null); setError(null); setSinSerie(false);
    setNoHay(false);

    void (async () => {
      let hay: Pronostico;
      try {
        const p = await obtenerPronostico(lat, lng, altitudM);
        if (!vivo) return;
        if (p === null) { setNoHay(true); return; }
        setPronostico(p);
        hay = p;
      } catch (e) {
        if (vivo) setError(falla(e, 'No se pudo traer el pronóstico.'));
        return;
      }

      // La serie climática va después y no en paralelo, aunque sea la lenta de
      // las dos. Con la bandera apagada no hay pronóstico que comparar, y 35
      // años de reanálisis es un pedido caro para pedirlo igual y tirarlo. El
      // pronóstico ya está dibujado mientras ésta llega.
      // Sin días no hay nada que comparar, y la nota de «buscando la serie»
      // se quedaría colgada para siempre.
      if (hay.dias.length === 0) { setSinSerie(true); return; }
      try {
        const ex = await obtenerExtremos(lat, lng);
        if (vivo) setExtremos(ex);
      } catch {
        if (vivo) setSinSerie(true);
      }
    })();

    return () => { vivo = false; };
  }, [lat, lng, altitudM, t]);

  // Con la bandera apagada no se dibuja nada: no hay falla que contar.
  if (noHay) return null;

  const porCorreo = avisosDe && (
    <AvisosPorCorreo key={avisosDe.proyectoId} {...avisosDe} lat={lat} lng={lng} extremos={extremos} />
  );

  if (error) {
    return (
      <section className="border-bone-200 mt-6 rounded-xl border bg-white p-5 shadow-paper">
        <p className="eyebrow">{t('Lo que viene')}</p>
        <p className="text-ink-700/75 mt-2 text-sm leading-relaxed">{t(error)}</p>
        {porCorreo}
      </section>
    );
  }

  if (!pronostico) {
    return (
      <section className="border-bone-200 mt-6 rounded-xl border bg-white p-5 shadow-paper">
        <p className="eyebrow">{t('Lo que viene')}</p>
        <p className="text-ink-700/75 mt-2 text-sm">{t('Trayendo el pronóstico del predio…')}</p>
      </section>
    );
  }

  const avisos = evaluarPronostico(pronostico.dias, extremos);
  const porFecha = new Map<string, AvisoDePronostico[]>();
  for (const a of avisos) {
    porFecha.set(a.fecha, [...(porFecha.get(a.fecha) ?? []), a]);
  }
  const corrido = haceCuanto(pronostico.corrido_utc, t);
  const grados = (v: number | null) => (v === null ? '—' : `${formatearNumero(v, locale)} °C`);

  return (
    <section className="border-water-200 mt-6 rounded-xl border bg-white p-5 shadow-paper">
      <p className="eyebrow">{t('Lo que viene')}</p>
      <h2 className="font-display text-ink-950 mt-2 text-2xl leading-tight">
        {t('Pronóstico del predio')}
      </h2>

      {avisos.length === 0 ? (
        <p className="text-ink-700/75 mt-3 text-sm leading-relaxed">
          {t('Nada que amerite ir a ver: no se pronostican lluvias grandes para este punto ni mínimas bajo cero en los próximos días.')}
        </p>
      ) : (
        <ul className="mt-4 space-y-3">
          {avisos.map((a, i) => (
            <li
              key={`${a.fecha}-${a.clase}-${i}`}
              className="border-water-200 bg-water-50/50 rounded-lg border p-4"
            >
              <p className="text-ink-950 text-sm font-semibold">
                {diaCorto(a.fecha, t)} · {decir(a.aviso)}
              </p>
              <p className="text-ink-700/80 mt-1 text-sm leading-relaxed">
                {decir(a.mirar)}
              </p>
              {onAnotar && (
                <button
                  type="button"
                  onClick={() => onAnotar(a.categoria)}
                  className="text-moss-700 mt-2 text-sm underline underline-offset-2"
                >
                  {t('Anotar lo que viste')}
                </button>
              )}
            </li>
          ))}
        </ul>
      )}

      <table className="mt-5 w-full text-sm">
        <thead>
          <tr className="text-ink-700/60 text-left text-xs uppercase tracking-wide">
            <th className="pb-2 font-medium">{t('Día')}</th>
            <th className="pb-2 text-right font-medium">{t('Lluvia')}</th>
            <th className="pb-2 text-right font-medium">{t('Mínima')}</th>
            <th className="pb-2 text-right font-medium">{t('Máxima')}</th>
          </tr>
        </thead>
        <tbody className="text-ink-950">
          {pronostico.dias.map((d: DiaPronosticado) => (
            <tr key={d.fecha} className="border-bone-200 border-t">
              <td className="py-1.5">
                {diaCorto(d.fecha, t)}
                {porFecha.has(d.fecha) && <span className="text-water-700 ml-1">•</span>}
              </td>
              <td className="py-1.5 text-right tabular-nums">
                {d.lluvia_mm > 0 ? `${formatearNumero(d.lluvia_mm, locale)} mm` : '—'}
              </td>
              <td className="py-1.5 text-right tabular-nums">{grados(d.tmin_c)}</td>
              <td className="py-1.5 text-right tabular-nums">{grados(d.tmax_c)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {(sinSerie || !extremos) && (
        <p className="text-ink-700/75 mt-4 text-xs leading-relaxed">
          {sinSerie
            ? t('Sin la serie climática de este punto no se puede decir si una lluvia es grande acá: los milímetros están, los avisos de lluvia no. Los de helada no la necesitan.')
            : t('Buscando la serie climática del punto para saber si esta lluvia es grande acá…')}
        </p>
      )}

      {porCorreo}

      <p className="text-ink-700/60 mt-4 text-xs leading-relaxed">
        {t(pronostico.atribucion)}
        {' · '}
        <a
          href={LICENCIA_PRONOSTICO.url}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2"
        >
          {LICENCIA_PRONOSTICO.nombre}
        </a>
        {corrido && <> · {t('modelo corrido {cuando}', { cuando: corrido })}</>}
        {' · '}
        <a
          href={pronostico.url_fuente}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2"
        >
          {t(pronostico.fuente)}
        </a>
        {'. '}
        {t(DERIVADO_PRONOSTICO)}
      </p>
    </section>
  );
}

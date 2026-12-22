'use client';

import { useEffect, useState } from 'react';
import { textoDeAviso } from '@/lib/aviso';
import { obtenerExtremos, type Extremos } from '@/lib/climaExtremos';
import {
  evaluarPronostico, obtenerPronostico,
  type AvisoDePronostico, type DiaPronosticado, type Pronostico,
} from '@/lib/pronostico';
import type { CategoriaBitacora } from '@/lib/bitacora';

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
 *
 * ## El idioma
 *
 * Castellano y **no** declarado en el guardia de
 * `tests/unit/estetica/textos.test.ts`, igual que el resto de lo que entró en
 * las etapas 1, 2 y 3. Deuda anotada. Los nombres de los días son una tabla
 * propia y no `toLocaleDateString`: el runtime de producción puede venir con un
 * ICU recortado, y ahí un día en castellano sale en inglés sin que falle nada.
 */

const DIAS_SEMANA = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'] as const;
const MESES_ABR = [
  'ene', 'feb', 'mar', 'abr', 'may', 'jun',
  'jul', 'ago', 'sep', 'oct', 'nov', 'dic',
] as const;

/** `2026-12-25` → `jue 25 dic`. El mediodía UTC evita el corrimiento de un día. */
function diaCorto(iso: string): string {
  const d = new Date(`${iso}T12:00:00Z`);
  const semana = DIAS_SEMANA[d.getUTCDay()] ?? '';
  const mes = MESES_ABR[d.getUTCMonth()] ?? '';
  return `${semana} ${d.getUTCDate()} ${mes}`;
}

/** La hora del modelo, dicha para que se vea si el dato quedó viejo. */
function corridoEn(iso: string): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  const hs = Math.round((Date.now() - d.getTime()) / 3_600_000);
  if (hs < 1) return 'hace menos de una hora';
  if (hs === 1) return 'hace una hora';
  return `hace ${hs} horas`;
}

export function LoQueViene({
  lat, lng, altitudM, onAnotar,
}: {
  lat: number;
  lng: number;
  altitudM?: number | null;
  /** Deja el formulario de abajo listo para anotar lo que se vaya a ver. */
  onAnotar?: (categoria: CategoriaBitacora) => void;
}) {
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
        if (vivo) setError(e instanceof Error ? e.message : 'No se pudo traer el pronóstico.');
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
  }, [lat, lng, altitudM]);

  // Con la bandera apagada no se dibuja nada: no hay falla que contar.
  if (noHay) return null;

  if (error) {
    return (
      <section className="border-bone-200 mt-6 rounded-xl border bg-white p-5 shadow-paper">
        <p className="eyebrow">Lo que viene</p>
        <p className="text-ink-700/75 mt-2 text-sm leading-relaxed">{error}</p>
      </section>
    );
  }

  if (!pronostico) {
    return (
      <section className="border-bone-200 mt-6 rounded-xl border bg-white p-5 shadow-paper">
        <p className="eyebrow">Lo que viene</p>
        <p className="text-ink-700/75 mt-2 text-sm">Trayendo el pronóstico del predio…</p>
      </section>
    );
  }

  const avisos = evaluarPronostico(pronostico.dias, extremos);
  const porFecha = new Map<string, AvisoDePronostico[]>();
  for (const a of avisos) {
    porFecha.set(a.fecha, [...(porFecha.get(a.fecha) ?? []), a]);
  }
  const corrido = corridoEn(pronostico.corrido_utc);

  return (
    <section className="border-water-200 mt-6 rounded-xl border bg-white p-5 shadow-paper">
      <p className="eyebrow">Lo que viene</p>
      <h2 className="font-display text-ink-950 mt-2 text-2xl leading-tight">
        Pronóstico del predio
      </h2>

      {avisos.length === 0 ? (
        <p className="text-ink-700/75 mt-3 text-sm leading-relaxed">
          Nada que amerite ir a ver: no se pronostican lluvias grandes para este
          punto ni mínimas bajo cero en los próximos días.
        </p>
      ) : (
        <ul className="mt-4 space-y-3">
          {avisos.map((a, i) => (
            <li
              key={`${a.fecha}-${a.clase}-${i}`}
              className="border-water-200 bg-water-50/50 rounded-lg border p-4"
            >
              <p className="text-ink-950 text-sm font-semibold">
                {diaCorto(a.fecha)} · {textoDeAviso(a.aviso)}
              </p>
              <p className="text-ink-700/80 mt-1 text-sm leading-relaxed">
                {textoDeAviso(a.mirar)}
              </p>
              {onAnotar && (
                <button
                  type="button"
                  onClick={() => onAnotar(a.categoria)}
                  className="text-moss-700 mt-2 text-sm underline underline-offset-2"
                >
                  Anotar lo que viste
                </button>
              )}
            </li>
          ))}
        </ul>
      )}

      <table className="mt-5 w-full text-sm">
        <thead>
          <tr className="text-ink-700/60 text-left text-xs uppercase tracking-wide">
            <th className="pb-2 font-medium">Día</th>
            <th className="pb-2 text-right font-medium">Lluvia</th>
            <th className="pb-2 text-right font-medium">Mínima</th>
            <th className="pb-2 text-right font-medium">Máxima</th>
          </tr>
        </thead>
        <tbody className="text-ink-950">
          {pronostico.dias.map((d: DiaPronosticado) => (
            <tr key={d.fecha} className="border-bone-200 border-t">
              <td className="py-1.5">
                {diaCorto(d.fecha)}
                {porFecha.has(d.fecha) && <span className="text-water-700 ml-1">•</span>}
              </td>
              <td className="py-1.5 text-right tabular-nums">
                {d.lluvia_mm > 0 ? `${d.lluvia_mm} mm` : '—'}
              </td>
              <td className="py-1.5 text-right tabular-nums">
                {d.tmin_c === null ? '—' : `${d.tmin_c} °C`}
              </td>
              <td className="py-1.5 text-right tabular-nums">
                {d.tmax_c === null ? '—' : `${d.tmax_c} °C`}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {(sinSerie || !extremos) && (
        <p className="text-ink-700/75 mt-4 text-xs leading-relaxed">
          {sinSerie
            ? 'Sin la serie climática de este punto no se puede decir si una lluvia es grande acá: los milímetros están, los avisos de lluvia no. Los de helada no la necesitan.'
            : 'Buscando la serie climática del punto para saber si esta lluvia es grande acá…'}
        </p>
      )}

      <p className="text-ink-700/60 mt-4 text-xs leading-relaxed">
        {pronostico.atribucion}
        {corrido && <> · modelo corrido {corrido}</>}
        {' · '}
        <a
          href={pronostico.url_fuente}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2"
        >
          {pronostico.fuente}
        </a>
      </p>
    </section>
  );
}

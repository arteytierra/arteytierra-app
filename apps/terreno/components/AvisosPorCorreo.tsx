'use client';

import { useEffect, useMemo, useState } from 'react';
import { formatearNumero } from '@arteytierra/i18n/numeros';
import { DIAS_DE_ANTICIPACION, estaAlDia, umbralesDe } from '@/lib/avisosCorreo';
import {
  actualizarAvisos, apagarAvisos, leerAvisos, prenderAvisos, type AvisosPrendidos,
} from '@/lib/avisosCorreoCliente';
import type { Extremos } from '@/lib/climaExtremos';
import { haceCuanto } from '@/lib/fechaCorta';
import { RETORNO_MINIMO_ANIOS } from '@/lib/pronostico';

/**
 * El interruptor de los avisos por correo de un predio.
 *
 * Nace apagado y dice las tres cosas que hay que saber antes de prenderlo: a qué
 * correo llega, desde cuántos milímetros y con cuánta anticipación. Los
 * milímetros son los de este punto, no un número redondo.
 *
 * Prendido, muestra cuándo se revisó por última vez. Es la parte que importa: si
 * la tarea deja de correr no llega ningún correo, y ningún correo se lee igual
 * que «no viene ninguna tormenta».
 *
 * Castellano y sin declarar en el guardia de textos, como el resto de la
 * bitácora: deuda anotada.
 */
export function AvisosPorCorreo({
  proyectoId, lat, lng, extremos, correo,
}: {
  proyectoId: string;
  lat: number;
  lng: number;
  /** `null` mientras no llegó. Sin ella no se pueden prender; apagar, siempre. */
  extremos: Extremos | null;
  correo: string;
}) {
  /** `undefined` mientras no se leyó, `null` si están apagados. */
  const [avisos, setAvisos] = useState<AvisosPrendidos | null>();
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const datos = useMemo(() => {
    const umbrales = extremos && umbralesDe(extremos.tormenta);
    return umbrales ? { lat, lng, ...umbrales } : null;
  }, [extremos, lat, lng]);

  useEffect(() => {
    let vivo = true;
    leerAvisos(proyectoId)
      .then(a => { if (vivo) setAvisos(a); })
      .catch(() => {
        if (vivo) setError('No se pudo leer si los tenés prendidos. Recargá la página para probar de nuevo.');
      });
    return () => { vivo = false; };
  }, [proyectoId]);

  // El predio se movió desde que se prendieron: se guardan los números de acá.
  useEffect(() => {
    if (!avisos || !datos) return;
    const claves = Object.keys(datos) as (keyof typeof datos)[];
    if (claves.every(k => Math.abs(avisos[k] - datos[k]) < 1e-6)) return;
    let vivo = true;
    actualizarAvisos(proyectoId, datos)
      .then(a => { if (vivo) setAvisos(a); })
      .catch(() => {
        if (vivo) setError('No se pudieron actualizar los avisos con el lugar nuevo del predio.');
      });
    return () => { vivo = false; };
  }, [avisos, datos, proyectoId]);

  const cambiar = async () => {
    setGuardando(true);
    setError(null);
    try {
      if (avisos) {
        await apagarAvisos(proyectoId);
        setAvisos(null);
      } else if (datos) {
        setAvisos(await prenderAvisos(proyectoId, datos));
      }
    } catch {
      setError(avisos
        ? 'No se pudieron apagar. Siguen prendidos: probá de nuevo.'
        : 'No se pudieron prender. Probá de nuevo.');
    } finally {
      setGuardando(false);
    }
  };

  const mm = (avisos ?? datos)?.lluvia_t2_mm;

  return (
    <div className="border-bone-200 mt-5 border-t pt-4">
      <label className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={!!avisos}
          disabled={avisos === undefined || guardando || (!avisos && !datos)}
          onChange={() => void cambiar()}
          className="accent-moss-700 mt-0.5 h-5 w-5 shrink-0"
        />
        <span className="text-sm leading-relaxed">
          <span className="text-ink-950 block font-semibold">
            Avisame por correo antes de una lluvia grande
          </span>
          <span className="text-ink-700/80">
            {mm === undefined
              ? 'Para prenderlos hace falta la serie climática de este punto, que dice qué lluvia es grande acá.'
              : `A ${correo}, hasta ${DIAS_DE_ANTICIPACION} días antes, si se pronostican ${formatearNumero(mm)} mm o más en un día: la lluvia que acá vuelve cada ${RETORNO_MINIMO_ANIOS} años. Es un pronóstico, no una alerta oficial.`}
          </span>
        </span>
      </label>

      {avisos && (estaAlDia(avisos) ? (
        <p className="text-ink-700/75 mt-2 pl-8 text-xs">
          {avisos.revisado_en
            ? `Última revisión: ${haceCuanto(avisos.revisado_en)}. Se revisa una vez por día.`
            : 'Todavía no se revisó: se revisa una vez por día.'}
        </p>
      ) : (
        <p className="border-clay-300 bg-clay-50 text-ink-950 mt-3 rounded-lg border p-3 text-sm">
          Hace más de dos días que no se puede revisar este predio. Por ahora no
          cuentes con el correo: seguí el pronóstico por tu cuenta.
        </p>
      ))}
      {error && <p className="text-clay-700 mt-2 pl-8 text-sm" role="alert">{error}</p>}
    </div>
  );
}

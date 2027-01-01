'use client';

import { HERRAMIENTAS, ROTULO_HERRAMIENTA, type PrimerPaso } from '@/lib/guia';
import type { PiezaDeLaBase } from '@/lib/asistente/base';
import { useTextos } from '@/lib/contextoIdioma';

/** La solapa «Preguntar» antes de tener base: qué falta y dónde se carga. */
export function FaltaParaPreguntar({ faltan, onAbrir }: {
  faltan: PiezaDeLaBase[];
  onAbrir: (destino: PrimerPaso['abre']) => void;
}) {
  const t = useTextos();
  return (
    <div className="space-y-3">
      <p className="text-ink-700/80">
        {t('El asistente contesta con lo que la app ya calculó de este predio. Para que la respuesta sirva, todavía falta:')}
      </p>
      <ul className="space-y-3">
        {faltan.map(p => (
          <li key={p.nombre}>
            <p className="font-semibold text-ink-950 first-letter:uppercase">{t(p.nombre)}</p>
            {p.abre.length > 1 && (
              <p className="text-xs text-ink-700/60">{t('Alcanza con una de estas herramientas.')}</p>
            )}
            <div className="mt-1 space-y-1.5">
              {p.abre.map(tab => {
                const necesita = HERRAMIENTAS.find(h => h.id === tab)?.necesita;
                return (
                  <div key={tab} className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <button
                      type="button" onClick={() => onAbrir(tab)}
                      className="rounded-lg border border-bone-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-ink-700 hover:border-moss-700/40"
                    >
                      {t('Abrir {herramienta}', { herramienta: t(ROTULO_HERRAMIENTA[tab]) })}
                    </button>
                    {necesita && (
                      <span className="text-[11px] text-ink-700/60">{t('Necesita')}: {t(necesita)}</span>
                    )}
                  </div>
                );
              })}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

'use client';

import type { ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { DATOS_GUIA, ROTULO_HERRAMIENTA, SINTOMAS, type PrimerPaso } from '@/lib/guia';
import { herramientasDelPaso } from '@/lib/primerosPasos';
import { useTextos } from '@/lib/contextoIdioma';

/**
 * Las respuestas que ya están escritas: qué hace cada herramienta del paso y qué
 * hacer cuando algo no aparece.
 *
 * No llama a ningún modelo ni gasta una pregunta del mes. Todo sale de
 * `lib/guia.ts`, así que no puede mandar a nadie a un botón que no existe.
 */
export function RespuestasDeLaGuia({ paso, onAbrir }: {
  paso: PrimerPaso;
  onAbrir: (destino: PrimerPaso['abre']) => void;
}) {
  const t = useTextos();
  const tg = (es: string) => t(es, DATOS_GUIA);
  return (
    <div className="space-y-3 border-t border-bone-200 pt-3">
      <Grupo titulo={t('Las herramientas de este paso')}>
        {herramientasDelPaso(paso).map(h => (
          <Plegable key={h.id} titulo={t(ROTULO_HERRAMIENTA[h.id])}>
            <p>{tg(h.que)}</p>
            {h.necesita && <p className="mt-1 text-ink-700/60">{t('Necesita')}: {t(h.necesita)}</p>}
            <button
              type="button" onClick={() => onAbrir(h.id)}
              className="mt-1.5 font-semibold text-moss-700 hover:underline"
            >
              {t('Abrir {herramienta}', { herramienta: t(ROTULO_HERRAMIENTA[h.id]) })}
            </button>
          </Plegable>
        ))}
      </Grupo>
      <Grupo titulo={t('Si algo no aparece')}>
        {SINTOMAS.map(s => (
          <Plegable key={s.sintoma} titulo={tg(s.sintoma)}>
            <p>{tg(s.porque)}</p>
            <p className="mt-1 font-medium text-ink-950">{tg(s.hacer)}</p>
          </Plegable>
        ))}
      </Grupo>
    </div>
  );
}

function Grupo({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section>
      <h4 className="text-[11px] font-semibold text-ink-700/60">{titulo}</h4>
      <div className="mt-1 divide-y divide-bone-200">{children}</div>
    </section>
  );
}

function Plegable({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <details className="group py-1.5 text-xs">
      <summary className="flex cursor-pointer list-none items-start gap-1 font-medium text-ink-950 hover:text-water-700 [&::-webkit-details-marker]:hidden">
        <ChevronDown className="mt-px h-3.5 w-3.5 shrink-0 -rotate-90 transition-transform group-open:rotate-0" />
        {titulo}
      </summary>
      <div className="pl-[1.125rem] pt-1 leading-relaxed text-ink-700/80">{children}</div>
    </details>
  );
}

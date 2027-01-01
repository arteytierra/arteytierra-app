'use client';

import type { NivelDeclarado, NivelRelieve } from '@/lib/nivelRelieve';
import { ROTULO_NIVEL } from '@/lib/nivelRelieve';
import { useTextos } from '@/lib/contextoIdioma';
import { traducirAviso, traducirParrafo } from '@/lib/textos';

const LUCES: NivelRelieve[] = ['reconocimiento', 'anteproyecto', 'replanteo'];

const COLOR: Record<NivelRelieve, { caja: string; luz: string }> = {
  reconocimiento: { caja: 'bg-clay-100 border-clay-300',     luz: 'bg-clay-600' },
  anteproyecto:   { caja: 'bg-sun-300/20 border-sun-300',    luz: 'bg-sun-500' },
  replanteo:      { caja: 'bg-moss-100 border-moss-300',     luz: 'bg-moss-700' },
};

/**
 * Para qué alcanza el relieve. El panel de Keyline y el informe muestran este
 * mismo bloque con el mismo nivel; en el papel la letra es más grande.
 */
export function NivelRelieveBloque({ nivel, enPapel = false }: { nivel: NivelDeclarado; enPapel?: boolean }) {
  const t = useTextos();
  const letra = enPapel ? 'text-xs' : 'text-[10px]';
  return (
    <div className={`rounded-xl border p-3 space-y-1.5 ${COLOR[nivel.nivel].caja}`}>
      <p className="text-xs font-semibold text-ink-900 flex items-center gap-2">
        <span className="flex gap-1" aria-hidden="true">
          {LUCES.map(l => (
            <span key={l} className={`w-2 h-2 rounded-full ${l === nivel.nivel ? COLOR[l].luz : 'bg-ink-700/15'}`} />
          ))}
        </span>
        <span>{t('Este relieve alcanza para: {nivel}', { nivel: t(ROTULO_NIVEL[nivel.nivel]) })}</span>
      </p>
      <p className={`${letra} text-ink-700/75 leading-relaxed`}>{traducirAviso(t, nivel.alcanza)}</p>
      <p className={`${letra} text-ink-700/75 leading-relaxed`}>{traducirParrafo(t, nivel.porque)}</p>
      <p className={`${letra} text-ink-700/75 leading-relaxed`}>{traducirAviso(t, nivel.siguiente)}</p>
    </div>
  );
}

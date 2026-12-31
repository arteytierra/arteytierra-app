'use client';

/**
 * El campo de plata y de cantidad del presupuesto: un `EntradaNumero` donde el
 * cero se ve vacío, porque ahí un cero es «nadie lo cargó», y donde se puede
 * marcar que falta.
 */
import { EntradaNumero } from './EntradaNumero';

export function CampoNumero({ valor, alCambiar, rotulo, vacio = '0', falta = false }: {
  /** Cero se ve vacío, con `vacio` de fondo. */
  valor: number;
  alCambiar: (n: number) => void;
  /** Qué es, para quien no lo ve y para quien le pasa el cursor. */
  rotulo: string;
  vacio?: string;
  /** Marcarlo: hace falta y nadie lo cargó. */
  falta?: boolean;
}) {
  return (
    <EntradaNumero
      valor={valor === 0 ? null : valor}
      alCambiar={n => alCambiar(n ?? 0)}
      min={0}
      decimales={2}
      rotulo={rotulo}
      vacio={vacio}
      className={`w-[4.5rem] shrink-0 text-[11px] font-mono bg-white border rounded px-1 py-0.5 text-ink-900 focus:outline-none focus:border-moss-500 text-right ${falta ? 'border-clay-400 placeholder:text-clay-700/60' : 'border-bone-200'}`}
    />
  );
}

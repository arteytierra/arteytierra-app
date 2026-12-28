'use client';

/**
 * Un campo de número que se deja escribir como se escribe acá: «17.046,50».
 *
 * Un `<input type="number">` lee «17.046» como diecisiete. Y con el número como
 * `value`, «10,» volvía a «10» antes de llegar al decimal: por eso, mientras se
 * tipea, manda el texto. Al salir se ve con los miles separados, que es como se
 * nota si se leyó lo que uno quiso poner. Lo ilegible no pisa el valor anterior.
 */
import { useState } from 'react';
import { formatearHasta } from '@arteytierra/i18n/numeros';
import { leerNumeroEscrito } from '@/lib/numeroEscrito';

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
  const [texto, setTexto] = useState<string | null>(null);
  return (
    <input
      inputMode="decimal"
      aria-label={rotulo}
      title={rotulo}
      placeholder={vacio}
      value={texto ?? (valor === 0 ? '' : formatearHasta(valor, 2))}
      onFocus={() => setTexto(valor === 0 ? '' : String(Math.round(valor * 100) / 100).replace('.', ','))}
      onBlur={() => setTexto(null)}
      onChange={e => {
        setTexto(e.target.value);
        const n = e.target.value.trim() === '' ? 0 : leerNumeroEscrito(e.target.value);
        if (n !== null) alCambiar(n);
      }}
      className={`w-[4.5rem] shrink-0 text-[11px] font-mono bg-white border rounded px-1 py-0.5 text-ink-900 focus:outline-none focus:border-moss-500 text-right ${falta ? 'border-clay-400 placeholder:text-clay-700/60' : 'border-bone-200'}`}
    />
  );
}

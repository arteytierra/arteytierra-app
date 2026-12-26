'use client';

import { PUNTOS_AL_PASO } from '@/lib/regeneracion';

/**
 * Cómo medir el suelo cubierto caminando.
 *
 * Es el método del punto al paso (Evans y Love, 1957) y lo que cuenta como
 * cubierto es lo que cuenta la tabla de TR-55 con la que después se calcula el
 * agua que entra: pasto, hojarasca y la copa de un arbusto. La piedra no, aunque
 * también frene la gota, porque la tabla no la incluye.
 */
export function GuiaSueloCubierto({ onCerrar }: { onCerrar: () => void }) {
  return (
    <div className="border-moss-200 bg-moss-50/60 mt-4 rounded-lg border p-4">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-ink-950 text-base font-semibold">Cómo medir el suelo cubierto</h3>
        <button type="button" onClick={onCerrar} className="text-ink-700/80 text-sm underline">
          cerrar
        </button>
      </div>
      <ol className="text-ink-700 mt-2 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed">
        <li>
          Elegí un lugar que represente al campo, parate donde vas a empezar y tocá
          «Estoy acá».
        </li>
        <li>
          Hacé una marca en la punta de la bota y caminá derecho. Cada dos pasos, mirá
          qué hay debajo de la marca.
        </li>
        <li>
          Si hay pasto u hojarasca, o lo tapa un arbusto, está cubierto. Si es tierra o
          piedra a la vista, no.
        </li>
        <li>
          Contá {PUNTOS_AL_PASO} puntos. Los que estaban cubiertos son el porcentaje:
          anotalo donde dice «¿Mediste algo?».
        </li>
        <li>
          Agregá en la nota para qué lado caminaste. El año que viene repetilo igual, en
          la misma época y desde el mismo punto.
        </li>
      </ol>
      <p className="text-ink-700/80 mt-2 text-xs leading-relaxed">
        Es el método del punto al paso (Evans y Love, 1957).
      </p>
    </div>
  );
}

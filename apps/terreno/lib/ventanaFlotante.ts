/**
 * Dónde queda un panel que se puede arrastrar sobre el mapa.
 *
 * La posición se mide desde la esquina inferior derecha, que es donde el panel
 * nace: así, cuando la conversación crece, crece para arriba y no se va por
 * abajo. Lo que se guarda es **lo que eligió la persona**, sin acotar; lo que se
 * dibuja es eso acotado a la ventana de este momento. Por eso achicar la ventana
 * no le hace perder el lugar: cuando vuelve a agrandarse, el panel vuelve.
 */

export interface Posicion { derecha: number; abajo: number }
export interface Tamano { ancho: number; alto: number }

/** Aire contra los bordes, en píxeles. Es el `bottom-3 right-3` de siempre. */
export const MARGEN = 12;
export const ESQUINA: Posicion = { derecha: MARGEN, abajo: MARGEN };

/** Cuánto lo mueve una flecha del teclado, en píxeles. */
export const PASO_TECLA = 24;

/**
 * La posición más parecida a la pedida que deja el panel entero en la ventana.
 * Si no entra, queda contra la esquina inferior derecha.
 */
export function acotar(p: Posicion, panel: Tamano, ventana: Tamano): Posicion {
  const eje = (v: number, lado: number, total: number) =>
    Math.max(MARGEN, Math.min(v, total - lado - MARGEN));
  return {
    derecha: eje(p.derecha, panel.ancho, ventana.ancho),
    abajo:   eje(p.abajo, panel.alto, ventana.alto),
  };
}

/** A dónde va con una flecha, o `null` si la tecla no es una flecha. */
export function conFlecha(p: Posicion, tecla: string): Posicion | null {
  switch (tecla) {
    case 'ArrowLeft':  return { ...p, derecha: p.derecha + PASO_TECLA };
    case 'ArrowRight': return { ...p, derecha: p.derecha - PASO_TECLA };
    case 'ArrowUp':    return { ...p, abajo: p.abajo + PASO_TECLA };
    case 'ArrowDown':  return { ...p, abajo: p.abajo - PASO_TECLA };
    default: return null;
  }
}

/** Lo guardado, o la esquina si no hay nada que se pueda usar. */
export function leerPosicion(crudo: string | null): Posicion {
  try {
    const v = JSON.parse(crudo ?? 'null') as Partial<Posicion> | null;
    if (Number.isFinite(v?.derecha) && Number.isFinite(v?.abajo)) {
      return { derecha: v!.derecha!, abajo: v!.abajo! };
    }
  } catch { /* guardado por otra versión, o a mano */ }
  return ESQUINA;
}

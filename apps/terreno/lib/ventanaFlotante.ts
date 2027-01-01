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

/** El logo arranca más arriba: no tapa la barra de estado ni el crédito del mapa. */
export const ESQUINA_LOGO: Posicion = { derecha: MARGEN, abajo: 52 };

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

/** Lo guardado, o el lugar inicial si no hay nada que se pueda usar. */
export function leerPosicion(crudo: string | null, siNo: Posicion = ESQUINA): Posicion {
  try {
    const v = JSON.parse(crudo ?? 'null') as Partial<Posicion> | null;
    if (Number.isFinite(v?.derecha) && Number.isFinite(v?.abajo)) {
      return { derecha: v!.derecha!, abajo: v!.abajo! };
    }
  } catch { /* guardado por otra versión, o a mano */ }
  return siNo;
}

/** Lo que eligió la persona. `null` = nunca lo tocó: manda el contenido. */
export interface TamanoElegido { ancho: number | null; alto: number | null }
export const SIN_ELEGIR: TamanoElegido = { ancho: null, alto: null };

/** Abajo del mínimo no queda de dónde agarrarlo; arriba del máximo tapa el mapa. */
export const MINIMO: Tamano = { ancho: 288, alto: 260 };
export const MAXIMO: Tamano = { ancho: 720, alto: 900 };

/** El tope de un lado. En una ventana muy chica gana la ventana, no el mínimo. */
function medida(v: number, eje: keyof Tamano, lugar: number): number {
  return Math.min(lugar, Math.max(MINIMO[eje], Math.min(v, MAXIMO[eje])));
}

/** El tamaño elegido, acotado a la ventana de este momento. */
export function acotarTamano(t: TamanoElegido, ventana: Tamano): TamanoElegido {
  const lado = (eje: keyof Tamano) =>
    t[eje] === null ? null : medida(t[eje], eje, ventana[eje] - 2 * MARGEN);
  return { ancho: lado('ancho'), alto: lado('alto') };
}

/** De qué borde se tira: norte, sur, este, oeste y las cuatro esquinas. */
export const BORDES = ['n', 's', 'e', 'o', 'ne', 'no', 'se', 'so'] as const;
export type Borde = (typeof BORDES)[number];

/**
 * La caja después de tirar de un borde. El borde de enfrente no se mueve, ni
 * siquiera cuando el que se arrastra llega a un tope: si no, seguir empujando
 * contra el mínimo arrastraría el panel entero.
 */
export function redimensionar(
  caja: Posicion & Tamano, borde: Borde, dx: number, dy: number, ventana: Tamano,
): Posicion & Tamano {
  const q = { ...caja };
  if (borde.includes('o')) q.ancho = medida(caja.ancho - dx, 'ancho', ventana.ancho - caja.derecha - MARGEN);
  if (borde.includes('n')) q.alto  = medida(caja.alto - dy, 'alto', ventana.alto - caja.abajo - MARGEN);
  if (borde.includes('e')) {
    q.ancho = medida(caja.ancho + dx, 'ancho', caja.ancho + caja.derecha - MARGEN);
    q.derecha = caja.derecha + caja.ancho - q.ancho;
  }
  if (borde.includes('s')) {
    q.alto = medida(caja.alto + dy, 'alto', caja.alto + caja.abajo - MARGEN);
    q.abajo = caja.abajo + caja.alto - q.alto;
  }
  return q;
}

/** Lo guardado, o nada elegido. Un lado roto no arrastra al otro. */
export function leerTamano(crudo: string | null): TamanoElegido {
  try {
    const v = JSON.parse(crudo ?? 'null') as Partial<TamanoElegido> | null;
    const lado = (n: unknown) => (typeof n === 'number' && Number.isFinite(n) && n > 0 ? n : null);
    return { ancho: lado(v?.ancho), alto: lado(v?.alto) };
  } catch { return SIN_ELEGIR; }
}

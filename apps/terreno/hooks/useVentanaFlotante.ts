'use client';

import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent, MouseEvent, PointerEvent } from 'react';
import {
  acotar, acotarTamano, conFlecha, leerPosicion, leerTamano, redimensionar,
  ESQUINA, ESQUINA_LOGO, PASO_TECLA, SIN_ELEGIR,
  type Borde, type Posicion, type Tamano, type TamanoElegido,
} from '@/lib/ventanaFlotante';

/** El `sm` de Tailwind: más angosto que esto es un teléfono. */
const ANCHO_SM = '(min-width: 640px)';
/** Menos que esto es un clic con el pulso de una persona, no un arrastre. */
const TEMBLOR = 4;

/**
 * - `abierta`: se arrastra del encabezado y se estira de los bordes. En el
 *   teléfono ocupa el ancho y queda quieta.
 * - `mini`: un botón redondo que se arrastra entero, también en el teléfono.
 * - `oculta`: no hay nada dibujado.
 */
export type ModoVentana = 'abierta' | 'mini' | 'oculta';

const ventanaActual = (): Tamano => ({
  ancho: document.documentElement.clientWidth, alto: window.innerHeight,
});
const leer = (clave: string) => {
  try { return localStorage.getItem(clave); } catch { return null; /* modo privado */ }
};
const anotar = (clave: string, valor: unknown) => {
  try { localStorage.setItem(clave, JSON.stringify(valor)); } catch { /* modo privado */ }
};

/**
 * Un panel que se arrastra, se estira y se achica a un botón, y que recuerda
 * dónde quedó y de qué tamaño. Cada modo recuerda su lugar: el botón va a un
 * rincón donde no tape nada, y el panel, a donde se lea cómodo.
 */
export function useVentanaFlotante(clave: string, modo: ModoVentana) {
  const nodo = useRef<HTMLElement | null>(null);
  const panel = useCallback((el: HTMLElement | null) => { nodo.current = el; }, []);
  const claveLugar = modo === 'mini' ? `${clave}:logo` : clave;
  const elegida = useRef<Posicion | null>(null);
  const tamElegido = useRef<TamanoElegido>(SIN_ELEGIR);
  const agarre = useRef<{
    x: number; y: number; caja: Posicion & Tamano; borde: Borde | null; movio: boolean;
  } | null>(null);
  const recienArrastrado = useRef(false);
  /** `null` = teléfono, o todavía sin medir: valen las clases del panel. */
  const [pos, setPos] = useState<Posicion | null>(null);
  const [tam, setTam] = useState<TamanoElegido>(SIN_ELEGIR);

  const ubicar = useCallback(() => {
    const el = nodo.current;
    if (!el || (modo === 'abierta' && !window.matchMedia(ANCHO_SM).matches)) {
      setPos(null); setTam(SIN_ELEGIR); return;
    }
    if (!elegida.current) {
      elegida.current = leerPosicion(leer(claveLugar), modo === 'mini' ? ESQUINA_LOGO : ESQUINA);
      tamElegido.current = leerTamano(leer(`${clave}:tamano`));
    }
    const v = ventanaActual();
    const m = modo === 'abierta' ? acotarTamano(tamElegido.current, v) : SIN_ELEGIR;
    const q = acotar(
      elegida.current, { ancho: m.ancho ?? el.offsetWidth, alto: m.alto ?? el.offsetHeight }, v,
    );
    setTam(x => (x.ancho === m.ancho && x.alto === m.alto ? x : m));
    setPos(p => (p && p.derecha === q.derecha && p.abajo === q.abajo ? p : q));
  }, [clave, claveLugar, modo]);

  useLayoutEffect(() => {
    agarre.current = null;
    elegida.current = null;
    if (!nodo.current) return;
    ubicar();
    // El panel también cambia de alto solo, cada vez que llega una respuesta.
    const mira = new ResizeObserver(ubicar);
    mira.observe(nodo.current);
    window.addEventListener('resize', ubicar);
    return () => { mira.disconnect(); window.removeEventListener('resize', ubicar); };
  }, [modo, ubicar]);

  const cajaDe = (p: Posicion): Posicion & Tamano =>
    ({ ...p, ancho: nodo.current!.offsetWidth, alto: nodo.current!.offsetHeight });

  // Se acota lo elegido y no sólo lo dibujado: si no, después de empujar contra
  // un borde habría que desandar el camino invisible antes de que se mueva.
  const mover = (caja: Posicion & Tamano, dx: number, dy: number) => {
    elegida.current = acotar({ derecha: caja.derecha - dx, abajo: caja.abajo - dy }, caja, ventanaActual());
    ubicar();
  };

  const estirarA = (caja: Posicion & Tamano, borde: Borde, dx: number, dy: number) => {
    const q = redimensionar(caja, borde, dx, dy, ventanaActual());
    elegida.current = { derecha: q.derecha, abajo: q.abajo };
    // Tirar de un costado no fija el alto: el panel sigue creciendo con la charla.
    tamElegido.current = {
      ancho: /[eo]/.test(borde) ? q.ancho : tamElegido.current.ancho,
      alto:  /[ns]/.test(borde) ? q.alto  : tamElegido.current.alto,
    };
    ubicar();
  };

  const guardar = () => {
    anotar(claveLugar, elegida.current);
    anotar(`${clave}:tamano`, tamElegido.current);
  };

  const soltar = () => {
    const movio = agarre.current?.movio ?? false;
    agarre.current = null;
    recienArrastrado.current = movio;
    // Un clic no es elegir un lugar nuevo.
    if (movio) guardar();
  };

  const enBoton = (e: { target: EventTarget }) =>
    (e.target as HTMLElement).closest('button[data-no-arrastra]') != null;

  const agarrar = (borde: Borde | null) => ({
    // Sin esto, apretar en el encabezado le saca el foco al campo de texto.
    onMouseDown: (e: MouseEvent) => { if (pos && !enBoton(e)) e.preventDefault(); },
    onPointerDown: (e: PointerEvent<HTMLElement>) => {
      recienArrastrado.current = false;
      if (!pos || e.button !== 0 || enBoton(e)) return;
      agarre.current = { x: e.clientX, y: e.clientY, caja: cajaDe(pos), borde, movio: false };
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    onPointerMove: (e: PointerEvent<HTMLElement>) => {
      const a = agarre.current;
      if (!a) return;
      const dx = e.clientX - a.x, dy = e.clientY - a.y;
      if (!a.movio && Math.hypot(dx, dy) < TEMBLOR) return;
      a.movio = true;
      if (a.borde) estirarA(a.caja, a.borde, dx, dy); else mover(a.caja, dx, dy);
    },
    onPointerUp: soltar,
    onPointerCancel: soltar,
  });

  return {
    panel,
    seMueve: pos != null,
    /** El alto lo eligió la persona: adentro no van topes propios. */
    altoFijo: tam.alto !== null,
    estilo: (pos ? {
      right: pos.derecha, bottom: pos.abajo,
      ...(tam.ancho !== null && { width: tam.ancho }),
      ...(tam.alto !== null && { height: tam.alto }),
    } : undefined) as CSSProperties | undefined,
    /** Para el encabezado, o para el botón entero si está achicada. */
    arrastre: agarrar(null),
    /** Para cada borde. */
    estirar: (borde: Borde) => agarrar(borde),
    /** El navegador manda un clic al soltar: el de un arrastre no cuenta. */
    fueArrastre: () => {
      const fue = recienArrastrado.current;
      recienArrastrado.current = false;
      return fue;
    },
    /** Para lo que recibe el foco: flechas mueven, con Mayúsculas estiran. */
    teclas: (e: KeyboardEvent) => {
      const q = pos && conFlecha(pos, e.key);
      if (!q || !nodo.current) return;
      e.preventDefault();
      if (e.shiftKey && modo === 'abierta') {
        // Hacia arriba y a la izquierda crece: la esquina de abajo queda quieta.
        const horizontal = e.key === 'ArrowLeft' || e.key === 'ArrowRight';
        const d = e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -PASO_TECLA : PASO_TECLA;
        estirarA(cajaDe(pos!), horizontal ? 'o' : 'n', horizontal ? d : 0, horizontal ? 0 : d);
      } else {
        mover(cajaDe(q), 0, 0);
      }
      guardar();
    },
  };
}

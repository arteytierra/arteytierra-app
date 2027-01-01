'use client';

import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent, MouseEvent, PointerEvent } from 'react';
import { acotar, conFlecha, leerPosicion, type Posicion } from '@/lib/ventanaFlotante';

/** El `sm` de Tailwind: más angosto que esto es un teléfono y no se arrastra. */
const ANCHO_SM = '(min-width: 640px)';

/**
 * Un panel que se arrastra de su encabezado y recuerda dónde quedó.
 *
 * `abierto` hace falta porque el panel no existe mientras está cerrado: recién al
 * abrirse hay algo que medir.
 */
export function useVentanaFlotante(clave: string, abierto: boolean) {
  const panel = useRef<HTMLDivElement>(null);
  const elegida = useRef<Posicion | null>(null);
  const agarre = useRef<{ x: number; y: number; desde: Posicion; movio: boolean } | null>(null);
  /** `null` = teléfono, o todavía sin medir: valen las clases del panel. */
  const [pos, setPos] = useState<Posicion | null>(null);

  const ubicar = useCallback(() => {
    const el = panel.current;
    if (!el || !window.matchMedia(ANCHO_SM).matches) { setPos(null); return; }
    if (!elegida.current) {
      let crudo: string | null = null;
      try { crudo = localStorage.getItem(clave); } catch { /* modo privado */ }
      elegida.current = leerPosicion(crudo);
    }
    const q = acotar(
      elegida.current,
      { ancho: el.offsetWidth, alto: el.offsetHeight },
      { ancho: document.documentElement.clientWidth, alto: window.innerHeight },
    );
    setPos(p => (p && p.derecha === q.derecha && p.abajo === q.abajo ? p : q));
  }, [clave]);

  useLayoutEffect(() => {
    if (!abierto || !panel.current) return;
    ubicar();
    // El panel también cambia de alto solo, cada vez que llega una respuesta.
    const mira = new ResizeObserver(ubicar);
    mira.observe(panel.current);
    window.addEventListener('resize', ubicar);
    return () => { mira.disconnect(); window.removeEventListener('resize', ubicar); };
  }, [abierto, ubicar]);

  /** Mueve y, si `guardar`, deja anotado dónde se lo ve. */
  const mover = (p: Posicion, guardar: boolean) => {
    const el = panel.current;
    if (!el) return;
    // Se acota lo elegido y no sólo lo dibujado: si no, después de empujar contra
    // un borde habría que desandar el camino invisible antes de que se mueva.
    elegida.current = acotar(
      p,
      { ancho: el.offsetWidth, alto: el.offsetHeight },
      { ancho: document.documentElement.clientWidth, alto: window.innerHeight },
    );
    ubicar();
    if (guardar) {
      try { localStorage.setItem(clave, JSON.stringify(elegida.current)); } catch { /* modo privado */ }
    }
  };

  const soltar = () => {
    const movio = agarre.current?.movio;
    agarre.current = null;
    // Un clic en el encabezado no es elegir un lugar nuevo.
    if (movio && elegida.current) mover(elegida.current, true);
  };

  const enBoton = (e: { target: EventTarget }) =>
    (e.target as HTMLElement).closest('button[data-no-arrastra]') != null;

  return {
    panel,
    seMueve: pos != null,
    estilo: (pos ? { right: pos.derecha, bottom: pos.abajo } : undefined) as CSSProperties | undefined,
    /** Para el encabezado. */
    arrastre: {
      // Sin esto, apretar en el encabezado le saca el foco al campo de texto.
      onMouseDown: (e: MouseEvent) => { if (pos && !enBoton(e)) e.preventDefault(); },
      onPointerDown: (e: PointerEvent<HTMLElement>) => {
        if (!pos || e.button !== 0 || enBoton(e)) return;
        agarre.current = { x: e.clientX, y: e.clientY, desde: pos, movio: false };
        e.currentTarget.setPointerCapture(e.pointerId);
      },
      onPointerMove: (e: PointerEvent<HTMLElement>) => {
        const a = agarre.current;
        if (!a) return;
        a.movio = true;
        mover({ derecha: a.desde.derecha - (e.clientX - a.x), abajo: a.desde.abajo - (e.clientY - a.y) }, false);
      },
      onPointerUp: soltar,
      onPointerCancel: soltar,
    },
    /** Para la manija, que es lo que recibe el foco. */
    teclas: (e: KeyboardEvent) => {
      const q = pos && conFlecha(pos, e.key);
      if (!q) return;
      e.preventDefault();
      mover(q, true);
    },
  };
}

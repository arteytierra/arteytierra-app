'use client';

/**
 * El campo de número de la app: lee lo que se tipea como se escribe en
 * el idioma de la pantalla.
 *
 * Un `<input type="number">` no lo hace, y no avisa. Medido en Chrome 156 en
 * español, con los paneles que lo usaban:
 *
 * - «1.200» metros de manguera se calculaban como 1,2: salía un caño de ¾ de
 *   pulgada donde va uno de 1½, con el campo mostrando «1.200».
 * - «0,5» hectáreas quedaban en 1,5, y «0,35» EV por hectárea en 0,735: el cero
 *   del principio traía el valor por defecto y lo demás se escribía atrás.
 * - «12.75» quedaba en 1275: el punto deja al campo sin valor, y React lo borra.
 *
 * Por eso mientras se tipea manda el texto, y no el número que se va leyendo. Al
 * salir se ve el número con los miles separados, que es como se nota si se leyó lo
 * que uno quiso poner. Lo ilegible no pisa el valor anterior.
 *
 * Las flechas del teclado suben y bajan de a un `paso`, como en el campo nativo.
 */
import { useLayoutEffect, useRef, useState } from 'react';
import { formatearHasta } from '@arteytierra/i18n/numeros';
import { useLocale } from '@/lib/contextoIdioma';
import { leerNumeroHasta, moverPorPaso, numeroParaEditar } from '@arteytierra/i18n/numeroEscrito';

export function EntradaNumero({ valor, alCambiar, min, max, paso = 1, decimales = 4, rotulo, vacio, className }: {
  /** El número, o el texto con el que la pantalla lo guarda («0.5»). Vacío es `null` o `''`. */
  valor: number | string | null;
  /** Recibe `null` cuando el campo queda vacío: qué significa lo decide la pantalla. */
  alCambiar: (n: number | null) => void;
  min?: number;
  /** El tope del campo. Sirve además para leer «1.250» donde mil no entra. */
  max?: number;
  /** De a cuánto mueven las flechas. */
  paso?: number;
  /** Con cuántos decimales se muestra, a lo sumo. */
  decimales?: number;
  /** Qué es, si no hay un rótulo visible al lado. */
  rotulo?: string;
  vacio?: string;
  className?: string;
}) {
  const locale = useLocale();
  const campo = useRef<HTMLInputElement>(null);
  const todoElegido = useRef(false);
  const [texto, setTexto] = useState<string | null>(null);
  const editando = texto !== null;
  const n = valor === null || valor === '' ? null : Number(valor);
  const actual = n !== null && Number.isFinite(n) ? n : null;

  // Al entrar se sacan los puntos, y eso suelta la selección que deja el Tab: escribir
  // 850 sobre «1.200» daba 1200850.
  useLayoutEffect(() => {
    if (editando && todoElegido.current) campo.current?.select();
  }, [editando]);

  return (
    <input
      ref={campo}
      type="text"
      // El teclado decimal del iPhone no trae el signo menos.
      inputMode={min !== undefined && min < 0 ? 'text' : 'decimal'}
      autoComplete="off"
      aria-label={rotulo}
      title={rotulo}
      placeholder={vacio}
      value={texto ?? (actual === null ? '' : formatearHasta(actual, decimales, locale))}
      onFocus={e => {
        if (editando) return;
        todoElegido.current = e.target.selectionEnd! - e.target.selectionStart! === e.target.value.length;
        setTexto(actual === null ? '' : numeroParaEditar(actual, decimales, locale));
      }}
      // Cambiar de ventana no es salir: el campo sigue siendo el activo.
      onBlur={e => { if (document.activeElement !== e.target) setTexto(null); }}
      onChange={e => {
        setTexto(e.target.value);
        if (e.target.value.trim() === '') { alCambiar(null); return; }
        const leido = leerNumeroHasta(e.target.value, max ?? Infinity, locale);
        if (leido !== null) alCambiar(leido);
      }}
      onKeyDown={e => {
        if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
        e.preventDefault();
        const nuevo = moverPorPaso(actual, e.key === 'ArrowUp' ? paso : -paso, min, max);
        setTexto(numeroParaEditar(nuevo, decimales, locale));
        alCambiar(nuevo);
      }}
      className={className}
    />
  );
}

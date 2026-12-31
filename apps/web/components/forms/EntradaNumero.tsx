'use client';

/**
 * Los campos de plata y de cantidad del sitio. Leen lo que se tipea como se escribe
 * acá, dicen abajo qué entendieron y no dejan guardar lo que no entienden.
 *
 * Un `<input type="number">` no hace ninguna de las tres cosas, y no avisa. Medido en
 * Chrome 156 en español, con los formularios que lo usaban:
 *
 * - «14.490» en un movimiento de Finanzas se guardaba como $ 14,49.
 * - «-1.500» en un ajuste de saldo descontaba $ 1,50.
 * - «500.000» en el precio de un producto terminaba en cero.
 *
 * El de acequia es hermano de éste, y el lector es el mismo.
 */
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Input } from '@arteytierra/ui';
import { etiquetaIntl } from '@arteytierra/i18n/config';
import { leerExacto, numeroParaEditar } from '@arteytierra/i18n/numeroEscrito';
import { MONTO_MAXIMO, numeroParaMostrar, queTieneDeMalo } from '@/lib/forms/numeros';

interface Comun {
  id?: string;
  /** Con `name` viaja en el `FormData`, y viaja el texto: del otro lado se lee igual. */
  name?: string;
  required?: boolean;
  placeholder?: string;
  /** Qué es, si no hay un rótulo visible al lado. */
  rotulo?: string;
  min?: number;
  max?: number;
  /** Al salir del campo, si lo escrito se entiende. */
  alSalir?: () => void;
}

interface Props extends Comun {
  /** `null` es el campo vacío. */
  valor: number | null;
  /** Mientras lo escrito no se entiende, llega lo que había antes de escribir. */
  alCambiar: (n: number | null) => void;
  decimales?: number;
  /** Lo que se lee debajo del campo cuando lo escrito está bien. */
  lectura?: (n: number) => string;
}

export function EntradaNumero({
  valor, alCambiar, alSalir, decimales = 0, min, max, lectura, id, name, required, placeholder, rotulo,
}: Props) {
  const campo = useRef<HTMLInputElement>(null);
  const inicial = useRef(valor);
  const anterior = useRef(valor);
  const todoElegido = useRef(false);
  // Lo tipeado manda sobre el valor mientras se escribe, y después si no se entiende.
  const [texto, setTexto] = useState<string | null>(null);
  // Recién al salir o al querer guardar: a mitad de camino todavía no es un error.
  const [avisar, setAvisar] = useState(false);
  const editando = texto !== null;
  const queError = (t: string) => queTieneDeMalo(t, { decimales, min, max });
  const error = texto === null ? null : queError(texto);

  // Al entrar se sacan los puntos, y eso suelta la selección que deja el Tab: escribir
  // 500 sobre «14.490» daba 14490500.
  useLayoutEffect(() => {
    if (editando && todoElegido.current) campo.current?.select();
  }, [editando]);

  // Con esto es el navegador el que frena el envío y señala el campo.
  useEffect(() => campo.current?.setCustomValidity(error ?? ''), [error]);

  // React vacía el `<form action>` después de cada envío, y esto se vacía con él.
  useEffect(() => {
    const form = campo.current?.form;
    const vaciar = () => { setTexto(null); alCambiar(inicial.current); };
    form?.addEventListener('reset', vaciar);
    return () => form?.removeEventListener('reset', vaciar);
  }, [alCambiar]);

  const aviso = avisar ? error : null;
  const abajo = aviso ?? (error === null && valor !== null ? lectura?.(valor) : null);
  return (
    <div className="flex flex-col gap-1">
      <Input
        ref={campo}
        id={id}
        name={name}
        type="text"
        // El teclado de números del iPhone no trae el signo menos.
        inputMode={min === undefined || min < 0 ? 'text' : decimales > 0 ? 'decimal' : 'numeric'}
        autoComplete="off"
        required={required}
        placeholder={placeholder}
        aria-label={rotulo}
        aria-invalid={aviso ? true : undefined}
        aria-describedby={id && abajo ? `${id}-abajo` : undefined}
        value={texto ?? (valor === null ? '' : numeroParaMostrar(valor, decimales))}
        onInvalid={() => setAvisar(true)}
        onFocus={(e) => {
          if (editando) return;
          anterior.current = valor;
          todoElegido.current = e.target.selectionEnd! - e.target.selectionStart! === e.target.value.length;
          setAvisar(false);
          setTexto(valor === null ? '' : numeroParaEditar(valor, decimales));
        }}
        onBlur={(e) => {
          // Cambiar de ventana no es salir: el campo sigue siendo el activo.
          if (document.activeElement === e.target) return;
          setAvisar(true);
          if (error !== null) return;
          setTexto(null);
          alSalir?.();
        }}
        onChange={(e) => {
          const t = e.target.value;
          setTexto(t);
          if (t.trim() === '') alCambiar(null);
          else alCambiar(queError(t) === null ? leerExacto(t, decimales) : anterior.current);
        }}
      />
      {abajo && (
        <p id={id && `${id}-abajo`} className={`text-xs ${aviso ? 'text-danger-500' : 'text-ink-800/60'}`}>
          {abajo}
        </p>
      )}
    </div>
  );
}

/** Un importe. Se escribe en pesos y se maneja en centavos, que es como lo guarda la base. */
export function EntradaMonto({
  centavos, alCambiar, moneda, max = MONTO_MAXIMO, ...resto
}: Comun & {
  centavos: number | null;
  alCambiar: (centavos: number | null) => void;
  moneda: string;
}) {
  const plata = new Intl.NumberFormat(etiquetaIntl(), { style: 'currency', currency: moneda });
  return (
    <EntradaNumero
      {...resto}
      max={max}
      decimales={2}
      valor={centavos === null ? null : centavos / 100}
      alCambiar={(n) => alCambiar(n === null ? null : Math.round(n * 100))}
      lectura={(n) => `Son ${plata.format(n)}`}
    />
  );
}

/**
 * Si quedó algo mal escrito, lo señala y devuelve `true`. Es para las pantallas que
 * guardan con un botón suelto: adentro de un `<form>` lo hace solo el navegador.
 */
export function hayAlgoMalEscrito(raiz: HTMLElement | null): boolean {
  const mal = Array.from(raiz?.querySelectorAll('input') ?? [])
    .find((i) => i.validity.customError || i.validity.valueMissing);
  mal?.reportValidity();
  return mal !== undefined;
}

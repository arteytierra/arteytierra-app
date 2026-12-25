'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

/**
 * El asistente de Arte y Tierra, en una burbuja del sitio.
 *
 * Habla con `/api/chat`, que es el mismo cerebro que contesta por WhatsApp.
 * Esta pantalla no sabe nada de Claude: manda el hilo y muestra lo que vuelve.
 *
 * ## Tres cosas que parecen detalles y no lo son
 *
 * **El hilo vive acá y en ningún otro lado.** No hay sesión, ni cookie, ni
 * fila en la base: si la persona cierra la pestaña, se terminó. Está dicho en
 * la pantalla, porque alguien que cuenta dónde queda su campo merece saber si
 * eso queda guardado.
 *
 * **Lo que contesta el modelo se muestra como texto, nunca como HTML.** Un
 * `dangerouslySetInnerHTML` con la salida de un modelo es una inyección
 * esperando a alguien que le pida "escribime un div". Los enlaces se arman acá
 * y sólo para los dominios propios: el href lo construye este archivo a partir
 * de lo que matcheó, así que el modelo no puede elegir a dónde apunta.
 *
 * **Cuando el bot deriva, aparecen los dos caminos que sí registran.** El chat
 * no junta teléfonos ni mails; el formulario de /contacto sí, y el WhatsApp
 * deja a la persona hablando con alguien. Terminar una consulta de obra con un
 * "te contactamos" y nada más sería perderla.
 *
 * Por ahora sólo en castellano: bajo /en y /fr no se monta, porque un chat que
 * saluda en español a quien está leyendo en francés es peor que no estar.
 */

interface Turno {
  de: 'persona' | 'bot';
  texto: string;
  derivar?: boolean;
}

const SALUDO =
  '¡Hola! 🌱 Soy el asistente de Arte y Tierra. Te puedo contar de los cursos, la Inmersión Viva, el hospedaje en Tay Pichín o cómo inscribirte. ¿Qué andabas buscando?';

const WHATSAPP = 'https://wa.me/5493549431594';

/** Los dominios cuyos enlaces esta pantalla arma sola. */
const DOMINIOS = /\b((?:www\.)?arteytierra\.org|app\.acequia\.app|acequia\.app)((?:\/[\w\-./]*)?)/g;

/**
 * Texto del modelo → pedazos para pintar.
 *
 * Saca los asteriscos del markdown (el prompt pide negritas y acá no hay dónde
 * ponerlas) y separa los enlaces de los dominios propios.
 */
function pedazos(texto: string): Array<{ t: string; href?: string }> {
  const limpio = texto.replace(/\*\*(.+?)\*\*/g, '$1');
  const salida: Array<{ t: string; href?: string }> = [];
  let ultimo = 0;
  for (const m of limpio.matchAll(DOMINIOS)) {
    const i = m.index ?? 0;
    if (i > ultimo) salida.push({ t: limpio.slice(ultimo, i) });
    // El href se arma acá con lo que matcheó, que por la regex sólo puede ser
    // un dominio propio y un camino.
    const host = m[1] ?? '';
    const ruta = (m[2] ?? '').replace(/[.,;:)]+$/, '');
    salida.push({ t: `${host}${ruta}`, href: `https://${host}${ruta}` });
    ultimo = i + host.length + ruta.length;
  }
  if (ultimo < limpio.length) salida.push({ t: limpio.slice(ultimo) });
  return salida;
}

export default function ChatAsistente() {
  const ruta = usePathname() ?? '/';
  const [abierto, setAbierto] = useState(false);
  const [turnos, setTurnos] = useState<Turno[]>([{ de: 'bot', texto: SALUDO }]);
  const [borrador, setBorrador] = useState('');
  const [pensando, setPensando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const finRef = useRef<HTMLDivElement>(null);
  const campoRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (abierto) campoRef.current?.focus();
  }, [abierto]);

  useEffect(() => {
    if (abierto) finRef.current?.scrollIntoView({ block: 'end' });
  }, [turnos, pensando, abierto]);

  useEffect(() => {
    if (!abierto) return;
    const cerrarConEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAbierto(false);
    };
    window.addEventListener('keydown', cerrarConEsc);
    return () => window.removeEventListener('keydown', cerrarConEsc);
  }, [abierto]);

  if (ruta.startsWith('/en') || ruta.startsWith('/fr') || ruta.startsWith('/admin')) return null;

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    const mensaje = borrador.trim();
    if (!mensaje || pensando) return;

    const hilo: Turno[] = [...turnos, { de: 'persona', texto: mensaje }];
    setTurnos(hilo);
    setBorrador('');
    setPensando(true);
    setError(null);

    try {
      const r = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mensaje,
          // El saludo no viaja: lo escribió esta pantalla, no el modelo.
          historial: hilo
            .slice(1, -1)
            .map((t) => ({ role: t.de === 'persona' ? 'user' : 'assistant', content: t.texto })),
        }),
      });
      const data = (await r.json()) as { respuesta?: string; derivar?: boolean; error?: string };
      if (!r.ok || !data.respuesta) {
        setError(data.error ?? 'No se pudo responder ahora. Probá de nuevo en un momento.');
        return;
      }
      const respuesta = data.respuesta;
      setTurnos((t) => [...t, { de: 'bot', texto: respuesta, derivar: data.derivar }]);
    } catch {
      setError('Se cortó la conexión. Probá de nuevo.');
    } finally {
      setPensando(false);
    }
  }

  if (!abierto) {
    return (
      <button
        type="button"
        onClick={() => setAbierto(true)}
        aria-label="Abrir el chat con el asistente de Arte y Tierra"
        className="fixed bottom-5 right-5 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-moss-700 text-bone-50 shadow-lg transition hover:bg-moss-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-moss-300 focus-visible:ring-offset-2"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6" aria-hidden="true">
          <path d="M21 12a8 8 0 1 1-3.2-6.4" strokeLinecap="round" />
          <path d="M8 11h8M8 14.5h5" strokeLinecap="round" />
        </svg>
      </button>
    );
  }

  return (
    <div
      role="dialog"
      aria-label="Asistente de Arte y Tierra"
      className="fixed bottom-5 right-5 z-[60] flex h-[32rem] max-h-[calc(100dvh-2.5rem)] w-[22rem] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-xl border border-clay-200 bg-bone-50 shadow-xl"
    >
      <header className="flex items-center justify-between gap-2 border-b border-clay-200 bg-moss-900 px-4 py-3 text-bone-50">
        <div>
          <p className="font-display text-base leading-tight">Asistente de Arte y Tierra</p>
          <p className="text-xs text-moss-100">Respuestas automáticas · no guardamos esta charla</p>
        </div>
        <button
          type="button"
          onClick={() => setAbierto(false)}
          aria-label="Cerrar el chat"
          className="rounded-md p-1 text-moss-100 transition hover:bg-moss-700 hover:text-bone-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-moss-300"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        </button>
      </header>

      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
        {turnos.map((t, i) => (
          <div key={i} className={t.de === 'persona' ? 'flex justify-end' : 'flex justify-start'}>
            <div
              className={
                t.de === 'persona'
                  ? 'max-w-[85%] whitespace-pre-wrap rounded-xl bg-moss-700 px-3 py-2 text-sm text-bone-50'
                  : 'max-w-[90%] whitespace-pre-wrap rounded-xl bg-bone-100 px-3 py-2 text-sm text-ink-800'
              }
            >
              {t.de === 'bot'
                ? pedazos(t.texto).map((p, j) =>
                    p.href ? (
                      <a
                        key={j}
                        href={p.href}
                        className="underline decoration-moss-500 underline-offset-2 hover:text-moss-700"
                      >
                        {p.t}
                      </a>
                    ) : (
                      <span key={j}>{p.t}</span>
                    ),
                  )
                : t.texto}

              {t.derivar && (
                <div className="mt-3 border-t border-clay-200 pt-3">
                  <p className="text-xs text-ink-700">
                    Para que alguien del equipo te escriba, dejanos tus datos o hablanos directo:
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <a
                      href="/contacto"
                      className="rounded-md bg-moss-700 px-3 py-1.5 text-xs text-bone-50 transition hover:bg-moss-900"
                    >
                      Dejar mis datos
                    </a>
                    <a
                      href={WHATSAPP}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-md border border-moss-500 px-3 py-1.5 text-xs text-moss-900 transition hover:bg-moss-100"
                    >
                      Escribir por WhatsApp
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}

        {pensando && (
          <p className="text-xs text-ink-700" role="status">
            Escribiendo…
          </p>
        )}
        {error && (
          <p className="rounded-md bg-clay-100 px-3 py-2 text-xs text-clay-900">{error}</p>
        )}
        <div ref={finRef} />
      </div>

      <form onSubmit={enviar} className="flex items-center gap-2 border-t border-clay-200 px-3 py-3">
        <label htmlFor="chat-mensaje" className="sr-only">
          Tu mensaje
        </label>
        <input
          id="chat-mensaje"
          ref={campoRef}
          value={borrador}
          onChange={(e) => setBorrador(e.target.value)}
          maxLength={600}
          placeholder="Escribí tu consulta…"
          autoComplete="off"
          className="min-w-0 flex-1 rounded-md border border-clay-200 bg-white px-3 py-2 text-sm text-ink-800 placeholder:text-clay-500 focus:border-moss-500 focus:outline-none"
        />
        <button
          type="submit"
          disabled={pensando || !borrador.trim()}
          className="rounded-md bg-moss-700 px-3 py-2 text-sm text-bone-50 transition hover:bg-moss-900 disabled:opacity-40"
        >
          Enviar
        </button>
      </form>
    </div>
  );
}

'use client';

import { useState, useRef, useEffect } from 'react';
import { MessageCircleQuestion, X, CornerDownLeft } from 'lucide-react';
import type { InformeData } from '@/lib/informe';
import type { ClaudeMessage } from '@arteytierra/ia/claude';

/**
 * El asistente del agua: la ventanita que pregunta sobre ESTE predio.
 *
 * No sabe nada por su cuenta. Le manda al servidor el análisis que la app ya
 * calculó —el mismo objeto con el que se arma el informe— y el servidor arma el
 * contexto y aplica el contrato (`lib/asistente/contrato.ts`), que es lo que le
 * prohíbe calcular, lo obliga a citar el módulo de cada número y lo manda a
 * decir «no lo sé» cuando el módulo no corrió.
 *
 * ## Dos decisiones de esta pantalla
 *
 * **El pie que dice qué es.** Un chat al lado de una app de cálculo invita a
 * preguntarle cuentas, y la respuesta correcta a casi todas esas es «eso lo hace
 * tal panel». Que esté escrito abajo, siempre visible, ahorra la mitad de esas
 * preguntas y deja claro de dónde sale lo que contesta.
 *
 * **Los módulos leídos se muestran.** Cada respuesta viene con la lista de lo
 * que el asistente tenía delante y de lo que le faltaba. Es lo que permite
 * discutirle: si contestó sobre el agua sin tener el suelo, se ve.
 *
 * ## Todavía no está declarada traducida
 *
 * Esta pantalla está en castellano y no figura en la lista del guardia de
 * `tests/unit/estetica/textos.test.ts`. Es deuda anotada, igual que
 * `/prediagnostico`: el asistente contesta en el idioma en el que se le
 * pregunta, pero la cáscara —estos cinco rótulos— no.
 */

interface Props {
  /** El análisis del proyecto abierto, armado por `MapaTerrenoApp`. */
  informe: InformeData;
  /**
   * El id del proyecto guardado, si está guardado.
   *
   * Es lo único que el servidor necesita para leer la bitácora de campo, que
   * es el único pedazo del contexto que no viaja en el análisis: las entradas
   * se cargan desde el teléfono y esta pantalla no las tiene.
   */
  proyectoId?: string;
}

/**
 * Cómo se nombra cada módulo en el pie de una respuesta.
 *
 * El servidor devuelve las claves del informe (`redAgua`, `topo`), que son
 * nombres de campo y no de pantalla. Mostrarlas crudas obligaría a quien lee a
 * traducir del esquema a la app.
 */
const NOMBRE_MODULO: Record<string, string> = {
  clima: 'clima',
  topo: 'relieve',
  suelo: 'suelo',
  captacion: 'captación',
  represa: 'represa',
  riego: 'riego',
  cobertura: 'cobertura',
  carbono: 'carbono',
  entorno: 'entorno',
  redAgua: 'red de servicios',
  camellon: 'camellones',
  zonas: 'zonificación',
};

function nombrar(claves: string[]): string {
  return claves.map(k => NOMBRE_MODULO[k] ?? k).join(', ');
}

interface Turno {
  rol: 'user' | 'assistant';
  texto: string;
  /** Qué módulos leyó para contestar. Sólo en las respuestas. */
  leidos?: string[];
  faltaron?: string[];
}

export default function AsistenteDelAgua({ informe, proyectoId }: Props) {
  const [abierto, setAbierto] = useState(false);
  const [turnos, setTurnos] = useState<Turno[]>([]);
  const [pregunta, setPregunta] = useState('');
  const [esperando, setEsperando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  /** El servidor dijo que el asistente no está prendido: el botón se va. */
  const [noDisponible, setNoDisponible] = useState(false);
  const finRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    finRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [turnos, esperando]);

  if (noDisponible) return null;

  async function preguntar() {
    const texto = pregunta.trim();
    if (!texto || esperando) return;

    setPregunta('');
    setError(null);
    setEsperando(true);
    const nuevos: Turno[] = [...turnos, { rol: 'user', texto }];
    setTurnos(nuevos);

    // El historial va sin los metadatos de pantalla: al modelo le llega lo que
    // se dijo, no de qué módulos salió.
    const historial: ClaudeMessage[] = turnos.map(t => ({ role: t.rol, content: t.texto }));

    try {
      const res = await fetch('/api/asistente', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ informe, proyectoId, pregunta: texto, historial }),
      });
      const data = await res.json() as {
        respuesta?: string; error?: string;
        modulos_presentes?: string[]; modulos_ausentes?: string[];
      };

      if (res.status === 503) { setNoDisponible(true); return; }
      if (!res.ok || !data.respuesta) {
        setError(data.error ?? 'No se pudo responder.');
        return;
      }

      setTurnos([...nuevos, {
        rol: 'assistant',
        texto: data.respuesta,
        leidos: data.modulos_presentes,
        faltaron: data.modulos_ausentes,
      }]);
    } catch {
      setError('Se cortó la conexión. Probá de nuevo.');
    } finally {
      setEsperando(false);
    }
  }

  if (!abierto) {
    return (
      <button
        type="button"
        onClick={() => setAbierto(true)}
        title="Preguntar sobre este predio"
        className="no-print fixed bottom-3 right-3 z-[1200] flex items-center gap-2 px-3 py-2
                   bg-white border border-bone-200 rounded-full shadow-raised
                   text-xs text-ink-700 hover:text-moss-700 hover:border-moss-700/40"
      >
        <MessageCircleQuestion className="w-4 h-4" />
        Preguntar sobre este predio
      </button>
    );
  }

  return (
    <div className="no-print fixed bottom-3 right-3 z-[1200] w-[22rem] max-w-[calc(100vw-1.5rem)]
                    flex flex-col bg-bone-50 border border-bone-200 rounded-xl shadow-raised">
      <header className="flex items-center justify-between px-3 py-2 border-b border-bone-200">
        <span className="eyebrow text-ink-700/70">Asistente del agua</span>
        <button
          type="button"
          onClick={() => setAbierto(false)}
          title="Cerrar"
          className="text-ink-700/60 hover:text-ink-950"
        >
          <X className="w-4 h-4" />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto max-h-[22rem] px-3 py-2 space-y-3 text-sm">
        {turnos.length === 0 && (
          <p className="text-ink-700/70">
            Preguntá sobre el análisis de este predio: qué significa un número, de
            dónde sale, qué conviene correr después.
          </p>
        )}

        {turnos.map((t, i) => (
          <div key={i} className={t.rol === 'user' ? 'text-ink-950' : 'text-ink-700'}>
            {t.rol === 'user'
              ? <p className="font-medium">{t.texto}</p>
              : (
                <>
                  <p className="whitespace-pre-wrap">{t.texto}</p>
                  {t.leidos && t.leidos.length > 0 && (
                    <p className="mt-1 text-[11px] text-ink-700/60">
                      Leyó: {nombrar(t.leidos)}
                      {t.faltaron && t.faltaron.length > 0
                        ? ` · le faltó: ${nombrar(t.faltaron)}`
                        : ''}
                    </p>
                  )}
                </>
              )}
          </div>
        ))}

        {esperando && <p className="text-ink-700/60 text-sm">Leyendo el análisis…</p>}
        {error && <p className="text-sm text-clay-700">{error}</p>}
        <div ref={finRef} />
      </div>

      <div className="px-3 py-2 border-t border-bone-200">
        <div className="flex items-end gap-2">
          <textarea
            value={pregunta}
            onChange={e => setPregunta(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); void preguntar(); }
            }}
            rows={2}
            maxLength={1000}
            placeholder="¿Por qué el déficit es tan alto en enero?"
            className="flex-1 resize-none bg-white border border-bone-200 rounded-lg px-2 py-1.5
                       text-sm text-ink-950 placeholder:text-ink-700/40
                       focus:outline-none focus:border-water-500"
          />
          <button
            type="button"
            onClick={() => void preguntar()}
            disabled={esperando || !pregunta.trim()}
            title="Preguntar"
            className="p-2 rounded-lg border border-bone-200 bg-white text-ink-700
                       hover:text-moss-700 disabled:opacity-40"
          >
            <CornerDownLeft className="w-4 h-4" />
          </button>
        </div>
        <p className="mt-1.5 text-[11px] text-ink-700/60">
          Lee lo que acequia ya calculó para este predio y cita el módulo de cada
          número. No calcula, no estima y no dimensiona obra.
        </p>
      </div>
    </div>
  );
}

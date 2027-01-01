'use client';

import { useEffect, useRef, useState } from 'react';
import { CornerDownLeft } from 'lucide-react';
import type { ClaudeMessage } from '@arteytierra/ia/claude';
import type { IdPaso } from '@/lib/guia';
import { useTextos } from '@/lib/contextoIdioma';

/**
 * «¿Cómo hago para…?», abajo de los pasos de la guía.
 *
 * Manda la pregunta y el paso, nunca el análisis: ver `lib/asistente/guia.ts`.
 * La charla vive en el panel y no acá, para que no se pierda al cambiar de solapa.
 */

interface Props {
  paso: IdPaso;
  charla: ClaudeMessage[];
  onCharla: (c: ClaudeMessage[]) => void;
  /** El servidor dijo que el asistente está apagado. */
  onApagado: () => void;
}

export function PreguntaALaGuia({ paso, charla, onCharla, onApagado }: Props) {
  const t = useTextos();
  const [pregunta, setPregunta] = useState('');
  const [esperando, setEsperando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fin = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (charla.length || esperando) fin.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [charla, esperando]);

  async function preguntar() {
    const texto = pregunta.trim();
    if (!texto || esperando) return;
    const conPregunta: ClaudeMessage[] = [...charla, { role: 'user', content: texto }];
    setPregunta(''); setError(null); setEsperando(true); onCharla(conPregunta);
    // Si falla, la pregunta vuelve al campo: una charla con una pregunta sin
    // respuesta le llegaría al modelo como dos turnos seguidos de la persona.
    const volver = (motivo: string) => { onCharla(charla); setPregunta(texto); setError(motivo); };
    try {
      const res = await fetch('/api/guia', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pregunta: texto, historial: charla, paso }),
      });
      if (res.status === 503) { onApagado(); return; }
      const data = await res.json() as { respuesta?: string; error?: string };
      if (!res.ok || !data.respuesta) { volver(data.error ?? t('No se pudo responder.')); return; }
      onCharla([...conPregunta, { role: 'assistant', content: data.respuesta }]);
    } catch {
      volver(t('Se cortó la conexión. Probá de nuevo.'));
    } finally {
      setEsperando(false);
    }
  }

  return (
    <div className="space-y-2 border-t border-bone-200 pt-3">
      {charla.map((m, i) => (
        <p key={i} className={m.role === 'user' ? 'font-medium text-ink-950' : 'whitespace-pre-wrap text-ink-700'}>
          {m.content}
        </p>
      ))}
      {esperando && <p className="text-ink-700/60">{t('Buscando en la guía…')}</p>}
      {error && <p className="text-clay-700">{error}</p>}
      <div ref={fin} className="flex items-center gap-2">
        <input
          value={pregunta}
          onChange={e => setPregunta(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); void preguntar(); } }}
          maxLength={1000}
          aria-label={t('Preguntar cómo se usa la app')}
          placeholder={t('¿Cómo importo mi plano?')}
          className="min-w-0 flex-1 rounded-lg border border-bone-200 bg-white px-2 py-1.5 text-sm text-ink-950
                     placeholder:text-ink-700/40 focus:border-water-500 focus:outline-none"
        />
        <button
          type="button" onClick={() => void preguntar()} disabled={esperando || !pregunta.trim()}
          title={t('Preguntar')}
          className="rounded-lg border border-bone-200 bg-white p-2 text-ink-700 hover:text-moss-700 disabled:opacity-40"
        >
          <CornerDownLeft className="h-4 w-4" />
        </button>
      </div>
      <p className="text-[11px] text-ink-700/60">
        {t('Explica cómo se usa la app. Para hablar de los números de este predio está la solapa Preguntar.')}
      </p>
    </div>
  );
}

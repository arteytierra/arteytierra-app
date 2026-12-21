/**
 * Cliente mínimo de la API de Claude, por HTTP directo.
 *
 * No usa el SDK a propósito: evita sumarle peso al deploy. Requiere
 * `ANTHROPIC_API_KEY`; el modelo se configura con `ANTHROPIC_MODEL`.
 * Doc: https://docs.anthropic.com/en/api/messages
 *
 * Vive en un paquete y no adentro de una app porque hay dos asistentes que lo
 * usan: el del estudio, que atiende WhatsApp, Messenger e Instagram desde
 * `apps/web`, y el del agua, que contesta sobre un proyecto desde
 * `apps/terreno`. Tener dos copias del mismo cliente es cómo se termina con dos
 * modelos distintos, dos timeouts y un arreglo aplicado a uno solo.
 *
 * No trae `server-only`: el paquete no depende de Next. Lo que no puede pasar es
 * que esto se importe desde un componente de cliente, porque la clave viaja en
 * el proceso; cada app lo importa desde un módulo que sí declara `server-only`.
 */

const ANTHROPIC_API = 'https://api.anthropic.com/v1/messages';
const ANTHROPIC_VERSION = '2023-06-01';

/**
 * El modelo por defecto.
 *
 * Se puede pisar con `ANTHROPIC_MODEL` sin tocar código, que es lo que permite
 * cambiarlo desde el panel el día que haya uno mejor.
 */
export const DEFAULT_MODEL = 'claude-sonnet-5';

export interface ClaudeMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface OpcionesClaude {
  system: string;
  messages: ClaudeMessage[];
  model?: string;
  maxTokens?: number;
  temperature?: number;
  /** Corta la espera. Sin esto, una API lenta cuelga la función hasta que la plataforma la mata. */
  timeoutMs?: number;
}

export async function askClaude(opts: OpcionesClaude): Promise<string> {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) throw new Error('ANTHROPIC_API_KEY no configurada');

  const model = opts.model ?? process.env.ANTHROPIC_MODEL ?? DEFAULT_MODEL;

  const res = await fetch(ANTHROPIC_API, {
    method: 'POST',
    headers: {
      'x-api-key': key,
      'anthropic-version': ANTHROPIC_VERSION,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      model,
      max_tokens: opts.maxTokens ?? 1024,
      temperature: opts.temperature ?? 0.4,
      system: opts.system,
      messages: opts.messages,
    }),
    ...(opts.timeoutMs ? { signal: AbortSignal.timeout(opts.timeoutMs) } : {}),
  });

  if (!res.ok) {
    throw new Error(`Anthropic ${res.status}: ${await res.text()}`);
  }

  const data = (await res.json()) as {
    content?: Array<{ type: string; text?: string }>;
  };

  return (data.content ?? [])
    .filter((b) => b.type === 'text' && b.text)
    .map((b) => b.text)
    .join('')
    .trim();
}

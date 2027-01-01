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
  /** Tope de lo que escribe, y lo que el modelo piensa antes también cuenta. */
  maxTokens?: number;
  /**
   * Cuánto piensa antes de contestar. Sin esto va el del modelo, que es alto.
   *
   * No hay `temperature`: desde Sonnet 5 la API contesta 400 si se la mandan.
   */
  esfuerzo?: 'low' | 'medium' | 'high';
  /**
   * Guarda `system` en el caché de la API por cinco minutos.
   *
   * Sirve sólo si `system` es idéntico, byte a byte, entre una llamada y la
   * siguiente: una hora o un contador adentro lo anulan sin avisar. Tampoco
   * avisa si es más corto que el mínimo del modelo (1.024 tokens en Sonnet 5).
   * Escribirlo cuesta 1,25 veces la entrada y leerlo 0,1: con una sola llamada
   * sale más caro y desde la segunda conviene.
   */
  cachear?: boolean;
  /** La parte de las instrucciones que cambia; va después de lo guardado. */
  systemVariable?: string;
  /** Corta la espera. Sin esto, una API lenta cuelga la función hasta que la plataforma la mata. */
  timeoutMs?: number;
}

/**
 * Lo que contestó la API cuando no contestó bien.
 *
 * Lleva el `status` aparte porque quien llama tiene que poder distinguir un
 * tropiezo de una clave vencida sin leer el texto del mensaje.
 */
export class ErrorDeClaude extends Error {
  constructor(readonly status: number | null, detalle: string) {
    super(detalle);
    this.name = 'ErrorDeClaude';
  }
}

/**
 * ¿Falló por cómo está configurada la cuenta, y no por un tropiezo?
 *
 * Un 401, un 403 o la clave sin cargar no se arreglan reintentando: los arregla
 * el dueño de la cuenta. Un 429, un 5xx o una demora sí pueden andar después.
 */
export const esFallaDeConfiguracion = (e: unknown): boolean =>
  e instanceof ErrorDeClaude && (e.status === null || e.status === 401 || e.status === 403);

export async function askClaude(opts: OpcionesClaude): Promise<string> {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) throw new ErrorDeClaude(null, 'ANTHROPIC_API_KEY no configurada');

  const pedido = opts.model ?? process.env.ANTHROPIC_MODEL ?? DEFAULT_MODEL;

  const llamar = (model: string) => fetch(ANTHROPIC_API, {
    method: 'POST',
    headers: {
      'x-api-key': key,
      'anthropic-version': ANTHROPIC_VERSION,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      model,
      max_tokens: opts.maxTokens ?? 1024,
      ...(opts.esfuerzo ? { output_config: { effort: opts.esfuerzo } } : {}),
      system: opts.cachear
        ? [
            { type: 'text', text: opts.system, cache_control: { type: 'ephemeral' } },
            ...(opts.systemVariable ? [{ type: 'text', text: opts.systemVariable }] : []),
          ]
        : [opts.system, opts.systemVariable].filter(Boolean).join('\n'),
      messages: opts.messages,
    }),
    ...(opts.timeoutMs ? { signal: AbortSignal.timeout(opts.timeoutMs) } : {}),
  });

  let res = await llamar(pedido);

  // Un modelo que ya no existe da 404, y ése es el modo de falla más silencioso
  // que tiene esta función: `ANTHROPIC_MODEL` se carga una vez en un panel y
  // queda ahí años, así que el día que el modelo se retira el asistente deja de
  // contestar sin que nada en la pantalla diga por qué. Si el nombre venía del
  // entorno —no de quien llama, que sabe lo que pide— se reintenta una vez con
  // el modelo por defecto y queda anotado en los logs. Un asistente que
  // responde con el modelo de hoy es mejor que uno que no responde.
  if (res.status === 404 && !opts.model && pedido !== DEFAULT_MODEL) {
    console.warn(
      `[ia] ANTHROPIC_MODEL="${pedido}" no existe; se usa ${DEFAULT_MODEL}.`,
    );
    res = await llamar(DEFAULT_MODEL);
  }

  if (!res.ok) {
    throw new ErrorDeClaude(res.status, `Anthropic ${res.status}: ${await res.text()}`);
  }

  const data = (await res.json()) as {
    content?: Array<{ type: string; text?: string }>;
    usage?: Record<string, unknown>;
  };

  // La única prueba de que el caché anda es `leidos` mayor que cero en la
  // segunda pregunta. Son cantidades: del texto no queda nada en el log.
  if (opts.cachear) {
    const u = data.usage ?? {};
    console.info(
      `[ia] cache leidos=${u.cache_read_input_tokens ?? '?'} escritos=${u.cache_creation_input_tokens ?? '?'} `
      + `sin_cache=${u.input_tokens ?? '?'} salida=${u.output_tokens ?? '?'}`,
    );
  }

  return (data.content ?? [])
    .filter((b) => b.type === 'text' && b.text)
    .map((b) => b.text)
    .join('')
    .trim();
}

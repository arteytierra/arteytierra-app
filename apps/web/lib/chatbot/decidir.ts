import 'server-only';

import { askClaude, type ClaudeMessage } from '@/lib/integrations/anthropic';
import { promptDelBot, type CanalDelBot } from './knowledge-base';

/**
 * El cerebro del asistente, sin canal.
 *
 * Esto estaba adentro de `reply.ts`, mezclado con leer el historial de la base,
 * mandar el mensaje por Meta y avisarle al equipo por mail. El 25/12/2026
 * apareció el segundo consumidor —el chat del sitio, que no tiene nada de eso—
 * y la parte que piensa se separó de la parte que entrega.
 *
 * Acá adentro no hay red más que Claude: ni Supabase, ni Meta, ni Resend. Lo
 * que entra es el hilo de la conversación y lo que sale es la decisión.
 */

export interface DecisionDelBot {
  reply: string;
  escalate?: boolean;
  reason?: string;
}

/**
 * Qué se le contesta a la persona cuando el modelo no contestó o contestó algo
 * que no se puede parsear.
 *
 * Es por canal porque la promesa no puede ser la misma: por WhatsApp alguien
 * del equipo abre la bandeja y responde, y en el chat del sitio no hay bandeja
 * ni persona a la que escribirle. Decirle «en un ratito te responde alguien» a
 * quien está en una pestaña es mandarla a esperar algo que no va a pasar.
 */
const FALLBACK: Record<CanalDelBot, DecisionDelBot> = {
  whatsapp: {
    reply:
      '¡Hola! Gracias por escribir a Arte y Tierra 🌱 En un ratito te responde alguien del equipo. Si es urgente, escribinos a info.arteytierra@gmail.com 🙏',
    escalate: true,
    reason: 'fallo técnico del asistente',
  },
  messenger: {
    reply:
      '¡Hola! Gracias por escribir a Arte y Tierra 🌱 En un ratito te responde alguien del equipo. Si es urgente, escribinos a info.arteytierra@gmail.com 🙏',
    escalate: true,
    reason: 'fallo técnico del asistente',
  },
  instagram: {
    reply:
      '¡Hola! Gracias por escribir a Arte y Tierra 🌱 En un ratito te responde alguien del equipo. Si es urgente, escribinos a info.arteytierra@gmail.com 🙏',
    escalate: true,
    reason: 'fallo técnico del asistente',
  },
  web: {
    reply:
      'Uy, se me trabó algo de este lado 🙏 Probá de nuevo en un momento, o escribinos directo por WhatsApp al +54 9 3549 431594 o a info.arteytierra@gmail.com y te respondemos.',
    escalate: false,
    reason: '',
  },
};

/**
 * Saca la decisión de lo que escribió el modelo, o `null` si no se entiende.
 *
 * El JSON se busca adentro del texto porque a veces viene con una frase adelante o
 * entre comillas triples. En el sitio, una respuesta sin JSON se muestra tal cual:
 * es lo que la persona iba a leer. Por WhatsApp, Messenger e Instagram no, porque
 * ahí falta saber si había que avisarle al equipo.
 */
function leerDecision(texto: string, canal: CanalDelBot): DecisionDelBot | null {
  const desde = texto.indexOf('{'), hasta = texto.lastIndexOf('}');
  if (desde < 0) return canal === 'web' && texto.trim() ? { reply: texto.trim(), escalate: false, reason: '' } : null;
  const d = JSON.parse(texto.slice(desde, hasta + 1)) as Partial<DecisionDelBot>;
  if (typeof d.reply !== 'string' || !d.reply.trim()) return null;
  return { reply: d.reply, escalate: d.escalate === true, reason: typeof d.reason === 'string' ? d.reason : '' };
}

/**
 * Le pide a Claude la próxima respuesta del asistente.
 *
 * `mensajes` es el hilo en orden y **tiene que terminar en el turno de la persona**.
 * Hasta el 02/01/2027 se agregaba un turno del asistente con `{` para forzar el JSON:
 * de Sonnet 4.6 en adelante la API contesta 400 a eso, y salía
 * siempre el texto de emergencia de abajo.
 *
 * No tira nunca: un fallo del modelo devuelve el fallback del canal, porque
 * dejar sin respuesta a alguien que escribió es peor que una respuesta tibia.
 */
export async function decidirRespuesta(opts: {
  canal: CanalDelBot;
  mensajes: ClaudeMessage[];
  maxTokens?: number;
}): Promise<DecisionDelBot> {
  try {
    const raw = await askClaude({
      system: promptDelBot(opts.canal),
      messages: opts.mensajes,
      // Lo que el modelo piensa antes de escribir también cuenta: con 1.024 el JSON podía llegar cortado.
      maxTokens: opts.maxTokens ?? 4096,
    });
    const decision = leerDecision(raw, opts.canal);
    if (!decision) console.error('[bot] el modelo contestó algo que no se entiende');
    return decision ?? FALLBACK[opts.canal];
  } catch (err) {
    console.error('[bot] fallo generando/parseando respuesta', err);
    return FALLBACK[opts.canal];
  }
}

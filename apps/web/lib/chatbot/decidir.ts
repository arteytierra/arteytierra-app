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
 * Le pide a Claude la próxima respuesta del asistente.
 *
 * `mensajes` es el hilo en orden, terminando en el turno de la persona. El
 * prefill con `{` fuerza el JSON: sin él el modelo a veces antepone una
 * explicación y el parseo revienta.
 *
 * No tira nunca: un fallo del modelo devuelve el fallback del canal, porque
 * dejar sin respuesta a alguien que escribió es peor que una respuesta tibia.
 */
export async function decidirRespuesta(opts: {
  canal: CanalDelBot;
  mensajes: ClaudeMessage[];
  maxTokens?: number;
}): Promise<DecisionDelBot> {
  const mensajes: ClaudeMessage[] = [...opts.mensajes, { role: 'assistant', content: '{' }];

  try {
    const raw = await askClaude({
      system: promptDelBot(opts.canal),
      messages: mensajes,
      maxTokens: opts.maxTokens ?? 1024,
    });
    const decision = JSON.parse('{' + raw) as DecisionDelBot;
    if (!decision || typeof decision.reply !== 'string' || !decision.reply.trim()) {
      return FALLBACK[opts.canal];
    }
    return decision;
  } catch (err) {
    console.error('[bot] fallo generando/parseando respuesta', err);
    return FALLBACK[opts.canal];
  }
}

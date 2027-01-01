import { SITE_ORIGIN } from '@/lib/http';
import { limitar } from '@/lib/rateLimit';
import { getCurrentUser } from '@/lib/auth/session';
import { askClaude, type ClaudeMessage } from '@arteytierra/ia/claude';
import { asistenteHabilitado, LIMITE_HISTORIAL, LIMITE_PREGUNTA } from '@/lib/asistente/contrato';
import { tomarPregunta } from '@/lib/asistente/cupo';
import { falloDelModelo } from '@/lib/asistente/falloDelModelo';
import { dondeEstaLaPersona, GUIA_FIJA } from '@/lib/asistente/guia';
import { PRIMEROS_PASOS } from '@/lib/guia';
import { decirEnLaRuta, type Decir } from '@/lib/idiomaRuta';

/**
 * Las preguntas a la guía: cómo se usa la app, no qué pasa en el predio.
 *
 * Recibe la pregunta y en qué paso está el proyecto, y **nada del análisis**:
 * es lo que garantiza que no pueda decir un número (ver `lib/asistente/guia.ts`).
 * Las puertas son las del asistente del agua —la misma bandera, porque la cuenta
 * de la API es la misma; la sesión; y los dos límites por usuario,
 * con el mensual contado junto con el del asistente—.
 */

const HDRS = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': SITE_ORIGIN };

export const runtime = 'nodejs';
export const maxDuration = 60;

interface Body {
  pregunta?: unknown;
  historial?: unknown;
  paso?: unknown;
}

export async function POST(req: Request) {
  if (!asistenteHabilitado()) {
    return err(t => t('El asistente todavía no está disponible.'), 503);
  }

  const user = await getCurrentUser();
  if (!user) return err(t => t('Necesitás iniciar sesión.'), 401);

  if (!limitar(`guia:${user.id}`, 20, 60_000)) {
    return err(t => t('Esperá unos segundos antes de la próxima pregunta.'), 429);
  }

  let body: Body;
  try { body = (await req.json() ?? {}) as Body; } catch { return err(t => t('JSON inválido.'), 400); }

  const pregunta = typeof body.pregunta === 'string' ? body.pregunta.trim() : '';
  if (!pregunta) return err(t => t('Escribí una pregunta.'), 400);
  if (pregunta.length > LIMITE_PREGUNTA) {
    return err(t => t('La pregunta no puede pasar de {tope} caracteres.', { tope: LIMITE_PREGUNTA }), 400);
  }

  const paso = PRIMEROS_PASOS.find(p => p.id === body.paso)?.id ?? null;
  const historial = (Array.isArray(body.historial) ? body.historial as ClaudeMessage[] : [])
    .filter(m => (m?.role === 'user' || m?.role === 'assistant') && typeof m.content === 'string')
    .slice(-LIMITE_HISTORIAL)
    .map(m => ({ role: m.role, content: m.content }));

  const cupo = await tomarPregunta(user.id);
  if (!cupo.ok) return err(cupo.decir, cupo.status);

  try {
    const respuesta = await askClaude({
      system: GUIA_FIJA,
      systemVariable: dondeEstaLaPersona(paso),
      cachear: true,
      messages: [...historial, { role: 'user', content: pregunta }],
      esfuerzo: 'low',
      maxTokens: 4096,
      timeoutMs: 45_000,
    });
    if (!respuesta) {
      await cupo.devolver();
      return err(t => t('El asistente no devolvió una respuesta.'), 502);
    }
    return new Response(JSON.stringify({ respuesta }), { status: 200, headers: HDRS });
  } catch (e) {
    await cupo.devolver();
    const fallo = falloDelModelo(e, 'guia');
    return err(fallo.decir, fallo.status);
  }
}

async function err(decir: Decir, status: number) {
  return new Response(JSON.stringify({ error: await decirEnLaRuta(decir) }), { status, headers: HDRS });
}

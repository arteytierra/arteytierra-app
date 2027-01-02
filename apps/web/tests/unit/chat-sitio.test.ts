import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { promptDelBot } from '@/lib/chatbot/knowledge-base';
import { chatSitioHabilitado } from '@/lib/chatbot/bandera';
import { decidirRespuesta } from '@/lib/chatbot/decidir';
import { POST } from '@/app/api/chat/route';

/**
 * El asistente atendiendo en el sitio.
 *
 * Lo que se verifica acá no es que conteste bien —eso lo decide un modelo y no
 * se puede testear— sino las tres cosas que lo rodean y que sí son del código:
 * que no hable si nadie lo prendió, que no le salga gratis a un script, y que
 * no prometa en el sitio lo que sólo puede cumplir por WhatsApp.
 */

const ENTORNO = { ...process.env };
afterEach(() => {
  process.env = { ...ENTORNO };
});
beforeEach(() => {
  delete process.env.CHAT_SITIO_ENABLED;
  process.env.NEXT_PUBLIC_SITE_URL = 'https://arteytierra.org';
});

describe('el prompt sabe por qué canal está hablando', () => {
  it('por WhatsApp dice que es WhatsApp y en el sitio dice que es el sitio', () => {
    expect(promptDelBot('whatsapp')).toContain('Es una charla de **WhatsApp**');
    expect(promptDelBot('web')).toContain('Es un chat en el sitio **arteytierra.org**');
    expect(promptDelBot('web')).not.toContain('Es una charla de **WhatsApp**');
  });

  /**
   * La diferencia que importa: por un canal de mensajería la persona llega con
   * un identificador y el equipo puede contestarle mañana; en el sitio es
   * anónima y cerrar la pestaña termina la conversación.
   */
  it('sólo en el sitio avisa que no hay por dónde contestar después', () => {
    expect(promptDelBot('web')).toContain('la persona es anónima');
    for (const canal of ['whatsapp', 'messenger', 'instagram'] as const) {
      expect(promptDelBot(canal)).not.toContain('la persona es anónima');
    }
  });

  /** La base de conocimiento es una sola: los precios no pueden diferir. */
  it('los cuatro canales comparten la base de conocimiento', () => {
    const marca = 'Mercado Pago — Alias: arte.y.tierra';
    for (const canal of ['whatsapp', 'messenger', 'instagram', 'web'] as const) {
      expect(promptDelBot(canal)).toContain(marca);
      expect(promptDelBot(canal)).toContain('Inmersión Viva');
    }
  });

  /**
   * Antes el prompt decía "WhatsApp" aunque el mensaje viniera de Messenger o
   * de Instagram. Era chico y se notaba: el bot hablaba del canal equivocado.
   */
  it('cada canal de Meta se nombra a sí mismo', () => {
    expect(promptDelBot('messenger')).toContain('**Messenger**');
    expect(promptDelBot('instagram')).toContain('**Instagram**');
  });

  /**
   * El chat del sitio no guarda nada, ni siquiera lo que la persona escriba.
   * Pedirle el teléfono ahí sería pedirle un dato para tirarlo: el escalado
   * tiene que mandarla al formulario, que sí lo registra, o al WhatsApp.
   */
  it('en el sitio el bot no pide teléfono ni mail por el chat', () => {
    const web = promptDelBot('web');
    expect(web).toContain('arteytierra.org/contacto');
    expect(web).toContain('NO le pidas el teléfono ni el mail');
    // Por mensajería sí tiene sentido pedir un contacto: la persona ya llegó
    // con uno y el equipo puede contestarle.
    for (const canal of ['whatsapp', 'messenger', 'instagram'] as const) {
      expect(promptDelBot(canal)).not.toContain('NO le pidas el teléfono');
    }
  });
});

describe('la bandera del chat del sitio', () => {
  it('falla cerrada: sólo la enciende la palabra true', () => {
    for (const valor of [undefined, '', 'false', 'TRUE', '1', 'si']) {
      if (valor === undefined) delete process.env.CHAT_SITIO_ENABLED;
      else process.env.CHAT_SITIO_ENABLED = valor;
      expect(chatSitioHabilitado()).toBe(false);
    }
    process.env.CHAT_SITIO_ENABLED = 'true';
    expect(chatSitioHabilitado()).toBe(true);
  });

  /**
   * Son dos banderas y no una a propósito: prender el bot de WhatsApp no tiene
   * por qué poner a hablar un chat público en la portada.
   */
  it('no es la misma que la del bot de Meta', () => {
    process.env.BOT_ENABLED = 'true';
    expect(chatSitioHabilitado()).toBe(false);
  });
});

describe('las puertas de /api/chat', () => {
  const pedido = (body: unknown, headers: Record<string, string> = {}) =>
    new Request('https://arteytierra.org/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', origin: 'https://arteytierra.org', ...headers },
      body: JSON.stringify(body),
    });

  it('apagada la bandera, no contesta ni mira el cuerpo', async () => {
    const r = await POST(pedido({ mensaje: 'hola' }));
    expect(r.status).toBe(503);
  });

  it('sin header de origen no contesta', async () => {
    process.env.CHAT_SITIO_ENABLED = 'true';
    const r = await POST(
      new Request('https://arteytierra.org/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mensaje: 'hola' }),
      }),
    );
    expect(r.status).toBe(403);
  });

  it('desde otro sitio no contesta', async () => {
    process.env.CHAT_SITIO_ENABLED = 'true';
    const r = await POST(pedido({ mensaje: 'hola' }, { origin: 'https://otracosa.example' }));
    expect(r.status).toBe(403);
  });

  it('un mensaje vacío o enorme se rechaza antes de llamar al modelo', async () => {
    process.env.CHAT_SITIO_ENABLED = 'true';
    expect((await POST(pedido({ mensaje: '   ' }))).status).toBe(400);
    expect((await POST(pedido({ mensaje: 'a'.repeat(601) }))).status).toBe(400);
  });

  /**
   * El orden importa: la bandera se mira antes que nada. Si el cuerpo se
   * parseara primero, un endpoint apagado seguiría contándole a quien lo sondea
   * qué forma tiene el pedido que espera.
   */
  it('la bandera se mira antes que el origen y que el cuerpo', async () => {
    const r = await POST(
      new Request('https://arteytierra.org/api/chat', { method: 'POST', body: 'no es json' }),
    );
    expect(r.status).toBe(503);
  });
});

describe('cuando el modelo falla', () => {
  /**
   * Sin ANTHROPIC_API_KEY, askClaude tira. Es la forma más barata de provocar
   * el fallo real sin pedirle nada a la red.
   */
  beforeEach(() => {
    delete process.env.ANTHROPIC_API_KEY;
  });

  it('en el sitio no promete que alguien va a responder', async () => {
    const d = await decidirRespuesta({ canal: 'web', mensajes: [{ role: 'user', content: 'hola' }] });
    expect(d.reply).toBeTruthy();
    expect(d.reply).not.toContain('te responde alguien del equipo');
    // En cambio ofrece los dos caminos que sí llegan a una persona.
    expect(d.reply).toContain('WhatsApp');
  });

  it('por WhatsApp sí, porque ahí hay una bandeja que alguien abre', async () => {
    const d = await decidirRespuesta({
      canal: 'whatsapp',
      mensajes: [{ role: 'user', content: 'hola' }],
    });
    expect(d.reply).toContain('te responde alguien del equipo');
    expect(d.escalate).toBe(true);
  });

  it('nunca devuelve una respuesta vacía', async () => {
    for (const canal of ['whatsapp', 'messenger', 'instagram', 'web'] as const) {
      const d = await decidirRespuesta({ canal, mensajes: [{ role: 'user', content: 'x' }] });
      expect(d.reply.trim().length).toBeGreaterThan(20);
    }
  });
});

describe('cuando el modelo contesta', () => {
  const pedidos: Array<{ messages: Array<{ role: string }>; max_tokens: number }> = [];
  const contesta = (texto: string) => vi.stubGlobal('fetch', vi.fn((_: string, o: RequestInit) => {
    pedidos.push(JSON.parse(String(o.body)));
    return Promise.resolve(Response.json({ content: [{ type: 'text', text: texto }] }));
  }));
  const preguntar = (canal: 'web' | 'whatsapp') =>
    decidirRespuesta({ canal, mensajes: [{ role: 'user', content: 'hola' }] });
  const BUENA = '{"reply": "Hola, {qué} tal", "escalate": true, "reason": "obra"}';

  beforeEach(() => { process.env.ANTHROPIC_API_KEY = 'de-prueba'; pedidos.length = 0; });
  afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks(); });

  /** De Sonnet 4.6 en adelante la API contesta 400 si el último turno es del asistente. */
  it('EL PEDIDO TERMINA EN EL TURNO DE LA PERSONA', async () => {
    contesta(BUENA);
    await preguntar('web');
    expect(pedidos[0]!.messages.at(-1)!.role).toBe('user');
  });

  it.each([BUENA, `Claro:\n${BUENA}`, '```json\n' + BUENA + '\n```'])('lee el JSON aunque venga acompañado: %s', async (texto) => {
    contesta(texto);
    expect(await preguntar('whatsapp')).toEqual({ reply: 'Hola, {qué} tal', escalate: true, reason: 'obra' });
  });

  it('sin JSON, en el sitio se muestra y por WhatsApp pasa al equipo', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    contesta('El próximo curso es en marzo.');
    expect((await preguntar('web')).reply).toBe('El próximo curso es en marzo.');
    expect((await preguntar('whatsapp')).escalate).toBe(true);
  });

  it('un JSON cortado o sin respuesta cae en el texto de emergencia', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    for (const roto of ['{"reply": "Hola, el cur', '{"escalate": false}', '']) {
      contesta(roto);
      expect((await preguntar('web')).reply).toContain('se me trabó');
    }
  });
});

describe('el bot de Meta y el del sitio no se desincronizan', () => {
  const lib = join(process.cwd(), 'lib', 'chatbot');

  /**
   * Si `BotChannel` volviera a ser una lista escrita a mano, un canal nuevo en
   * el tipo compartido podría no llegar nunca al archivo que entrega.
   */
  it('los canales de Meta se derivan del tipo compartido', () => {
    const reply = readFileSync(join(lib, 'reply.ts'), 'utf8');
    expect(reply).toContain("Exclude<CanalDelBot, 'web'>");
    expect(reply).not.toContain("'whatsapp' | 'messenger' | 'instagram'");
  });

  /** El pedido y el parseo del JSON viven en un solo lado. */
  it('los dos canales usan el mismo cerebro', () => {
    const reply = readFileSync(join(lib, 'reply.ts'), 'utf8');
    const ruta = readFileSync(join(process.cwd(), 'app', 'api', 'chat', 'route.ts'), 'utf8');
    expect(reply).toContain('decidirRespuesta');
    expect(ruta).toContain('decidirRespuesta');
    // Nadie llama a Claude por su cuenta con el prompt del bot.
    expect(reply).not.toContain('askClaude(');
    expect(ruta).not.toContain('askClaude(');
  });

  /**
   * El chat del sitio no guarda nada. Si algún día escribe en la base, que sea
   * una decisión y no un import que se coló.
   */
  it('la ruta del sitio no toca la base ni manda mails', () => {
    const ruta = readFileSync(join(process.cwd(), 'app', 'api', 'chat', 'route.ts'), 'utf8');
    expect(ruta).not.toContain('createSupabaseAdminClient');
    expect(ruta).not.toContain('sendEmail');
  });

  /**
   * Qué decide convertirse en enlace vive en lib/chatbot/enlaces.ts justamente
   * para poder probarse sin montar React. Si alguien vuelve a copiar la
   * función adentro del componente, los tests de enlaces siguen pasando y la
   * pantalla usa otra cosa, que es como se cuela una regresión silenciosa.
   */
  it('la pantalla no define su propia versión de pedazos()', () => {
    const comp = readFileSync(
      join(process.cwd(), 'components', 'chatbot', 'ChatAsistente.tsx'),
      'utf8',
    );
    expect(comp).toContain("from '@/lib/chatbot/enlaces'");
    expect(comp).not.toContain('function pedazos');
  });
});

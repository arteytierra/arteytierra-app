/**
 * El caché de la API compara byte a byte y no avisa cuando no acierta: la
 * respuesta llega igual y se paga entera. Acá se prueba lo que lo sostiene.
 * Que acierte de verdad sólo se ve en producción, en la línea `[ia] cache`.
 */
import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { askClaude, type OpcionesClaude } from '@arteytierra/ia/claude';
import { contextoDelProyecto } from '@/lib/asistente/contexto';
import { promptDelAsistente } from '@/lib/asistente/contrato';
import { dondeEstaLaPersona, GUIA_FIJA, promptDeLaGuia } from '@/lib/asistente/guia';
import { PRIMEROS_PASOS } from '@/lib/guia';

beforeEach(() => { vi.stubEnv('ANTHROPIC_API_KEY', 'de-prueba'); });
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); vi.restoreAllMocks(); });

async function pedido(opts: Partial<OpcionesClaude>) {
  const f = vi.fn(async (_url: string, _init: RequestInit) => new Response(JSON.stringify({
    content: [{ type: 'thinking', thinking: '' }, { type: 'text', text: 'hola' }],
    model: 'claude-de-prueba',
    usage: { input_tokens: 9, output_tokens: 5, cache_read_input_tokens: 2500, cache_creation_input_tokens: 0 },
  })));
  vi.stubGlobal('fetch', f);
  const log = vi.spyOn(console, 'info').mockImplementation(() => {});
  const texto = await askClaude({ system: 'FIJO', messages: [{ role: 'user', content: 'SECRETO' }], ...opts });
  return { texto, log, cuerpo: JSON.parse(String(f.mock.calls[0]![1].body)) };
}

describe('lo que se le manda a la API', () => {
  it('APAGADO POR OMISIÓN: quien no lo pide manda el texto de siempre', async () => {
    const { cuerpo, log } = await pedido({});
    expect(cuerpo.system).toBe('FIJO');
    expect(log).not.toHaveBeenCalled();
  });

  it('marca lo fijo y deja lo variable después de la marca, sin marcar', async () => {
    const { cuerpo } = await pedido({ cachear: true, systemVariable: 'PASO' });
    expect(cuerpo.system).toEqual([
      { type: 'text', text: 'FIJO', cache_control: { type: 'ephemeral' } },
      { type: 'text', text: 'PASO' },
    ]);
  });

  // Haiku 4.5 no guarda nada más corto que 4.096 tokens y no avisa: con las
  // instrucciones solas el caché estuvo en cero desde que se prendió.
  it('marca también la última pregunta, y sólo la última', async () => {
    const { cuerpo } = await pedido({ cachear: true, messages: [
      { role: 'user', content: 'A' }, { role: 'assistant', content: 'B' }, { role: 'user', content: 'C' },
    ] });
    expect(cuerpo.messages).toEqual([
      { role: 'user', content: 'A' }, { role: 'assistant', content: 'B' },
      { role: 'user', content: [{ type: 'text', text: 'C', cache_control: { type: 'ephemeral' } }] },
    ]);
  });

  // Un campo que el modelo configurado no acepta hace que la API rechace el
  // pedido entero: con `effort` el asistente dejó de contestar en producción.
  it('MANDA SÓLO ESTOS CAMPOS: ni temperature ni output_config', async () => {
    const { cuerpo } = await pedido({ cachear: true, systemVariable: 'PASO' });
    expect(Object.keys(cuerpo).sort()).toEqual(['max_tokens', 'messages', 'model', 'system']);
  });

  it('deja en el log cuánto leyó del caché, y nada de lo preguntado', async () => {
    const { log, texto } = await pedido({ cachear: true });
    expect(texto).toBe('hola');
    expect(log).toHaveBeenCalledWith('[ia] cache leidos=2500 escritos=0 sin_cache=9 salida=5 modelo=claude-de-prueba');
  });
});

describe('el texto guardado es idéntico entre una pregunta y la siguiente', () => {
  it('EL ASISTENTE: rearmar el informe cambia la hora y no el texto', () => {
    const a = (fecha: string) => promptDelAsistente(contextoDelProyecto({ nombre: 'P', fecha, mojones: [] }, []));
    expect(a('2027-01-01T10:00:00.001Z')).toBe(a('2027-01-01T10:04:59.872Z'));
  });

  it('LA GUÍA: el paso de cada persona queda afuera de lo compartido', () => {
    for (const p of PRIMEROS_PASOS) {
      expect(promptDeLaGuia(p.id)).toBe(`${GUIA_FIJA}\n${dondeEstaLaPersona(p.id)}`);
    }
    expect(GUIA_FIJA).not.toContain('Dónde está la persona');
  });

  it('las dos rutas lo piden', () => {
    for (const r of ['asistente', 'guia']) {
      expect(readFileSync(`app/api/${r}/route.ts`, 'utf8'), r).toContain('cachear: true');
    }
  });
});

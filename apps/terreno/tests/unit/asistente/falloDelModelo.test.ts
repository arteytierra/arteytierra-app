/**
 * Un mensaje que invita a reintentar lo que nunca va a andar multiplica las
 * llamadas fallidas y esconde el problema. Se prueba desde la respuesta de la
 * API, con el cliente de verdad, para que el `status` no se pierda en el camino.
 */
import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { askClaude } from '@arteytierra/ia/claude';
import { interpolar } from '@arteytierra/i18n/catalogo';
import { falloDelModelo } from '@/lib/asistente/falloDelModelo';

const DETALLE = 'invalid x-api-key';
let log: ReturnType<typeof vi.spyOn>;

beforeEach(() => {
  vi.stubEnv('ANTHROPIC_API_KEY', 'de-prueba');
  log = vi.spyOn(console, 'error').mockImplementation(() => {});
});
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); vi.restoreAllMocks(); });

async function pantalla(responde: () => Promise<Response>) {
  vi.stubGlobal('fetch', vi.fn(responde));
  const e = await askClaude({ system: 's', messages: [{ role: 'user', content: 'p' }] }).then(
    () => { throw new Error('tenía que fallar'); }, (x: unknown) => x);
  const { decir, status } = falloDelModelo(e, 'asistente');
  return { texto: decir(interpolar, () => ''), status };
}
const con = (status: number) => () => Promise.resolve(new Response(DETALLE, { status }));

describe('qué dice la pantalla cuando el modelo no contesta', () => {
  it.each([401, 403])('UN %i NO INVITA A REINTENTAR, ni cuenta qué falló', async s => {
    const { texto, status } = await pantalla(con(s));
    expect(texto).toMatch(/^El asistente está fuera de servicio\. Avisanos con el código [A-Z0-9]+\.$/);
    expect(texto).not.toMatch(/prob[áa] de nuevo|anthropic|claude|clave|key/i);
    // Con 503 la pantalla esconde el asistente y no muestra este texto.
    expect(status).toBe(502);
  });

  it('SIN CLAVE CARGADA ES LO MISMO: tampoco lo arregla quien pregunta', async () => {
    vi.stubEnv('ANTHROPIC_API_KEY', '');
    expect((await pantalla(con(200))).texto).toContain('fuera de servicio');
  });

  it.each([429, 500, 503, 529])('un %i sí: ahí reintentar puede andar', async s => {
    const { texto, status } = await pantalla(con(s));
    expect(texto).toContain('Probá de nuevo');
    expect(status).toBe(502);
  });

  it('una demora también', async () => {
    expect((await pantalla(() => Promise.reject(new DOMException('tarde', 'TimeoutError')))).texto).toContain('Probá de nuevo');
  });

  it('EL CÓDIGO DE LA PANTALLA ES EL DEL LOG, en los dos casos', async () => {
    for (const s of [401, 503]) {
      const { texto } = await pantalla(con(s));
      const [marca, e] = log.mock.calls.at(-1)! as [string, Error];
      const codigo = /^\[asistente ([A-Z0-9]+)\]$/.exec(marca)![1]!;
      expect(texto).toContain(codigo);
      expect(e.message).toContain(`${s}: ${DETALLE}`);
    }
  });

  it('LAS DOS RUTAS PASAN POR ACÁ', () => {
    for (const r of ['asistente', 'guia']) {
      expect(readFileSync(`app/api/${r}/route.ts`, 'utf8')).toContain(`falloDelModelo(e, '${r}')`);
    }
  });
});

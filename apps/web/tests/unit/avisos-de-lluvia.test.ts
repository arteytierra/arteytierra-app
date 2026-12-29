import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  RUTA_AVISOS, type PredioRevisado, type RespuestaDeAvisos,
} from '@arteytierra/config/avisos-lluvia';
import { CABECERA_FIRMA, firmaValida } from '@arteytierra/config/firma-interna';
import { renderTemplate } from '@/lib/email/templates';
import { wrapHtml, wrapText } from '@/lib/email/wrap';

/**
 * Los correos antes de una tormenta.
 *
 * Lo que se cuida acá no es que salgan: es que nadie quede creyendo que está
 * cubierto cuando no. Un correo que no salió no puede quedar anotado, y una
 * corrida con un predio sin revisar no puede terminar bien.
 */

const mandar = vi.hoisted(() => vi.fn());
const destinatario = vi.hoisted(() => vi.fn());
vi.mock('@/lib/email', () => ({ sendTransactional: mandar }));
vi.mock('@/lib/terreno/notificaciones-suscripcion', () => ({ destinatario }));

import { PAGINA_BAJA, correrAvisosDeLluvia } from '@/lib/terreno/avisos-lluvia';

const SECRETO = 'secreto-de-prueba';

const predio = (id: string, o: Partial<PredioRevisado> = {}): PredioRevisado => ({
  proyecto_id: id, user_id: 'ana', nombre: `Predio ${id}`, estado: 'revisado', avisos: [], ...o,
});
const LLUVIA = {
  fecha: '2026-12-29', dia: 'mar 29 dic', clase: 'lluvia' as const, aviso: 'Se pronostican 60 mm.',
};

/** Una base que sólo anota qué se le pidió. */
function base() {
  const hechos: Array<{ tabla: string; op: string; ids?: string[]; filas?: unknown }> = [];
  const admin = {
    schema: () => ({
      from: (tabla: string) => ({
        upsert: async (filas: unknown) => { hechos.push({ tabla, op: 'upsert', filas }); return { error: null }; },
        update: () => ({ in: async (_: string, ids: string[]) => { hechos.push({ tabla, op: 'update', ids }); return { error: null }; } }),
        delete: () => ({ in: async (_: string, ids: string[]) => { hechos.push({ tabla, op: 'delete', ids }); return { error: null }; } }),
      }),
    }),
  };
  return { hechos, admin: admin as never };
}

const pedido = vi.fn();
function contesta(cuerpo: RespuestaDeAvisos | string, status = 200) {
  pedido.mockResolvedValue(new Response(
    typeof cuerpo === 'string' ? cuerpo : JSON.stringify(cuerpo), { status },
  ));
}
const conPredios = (...predios: PredioRevisado[]): RespuestaDeAvisos => ({
  habilitado: true, mirar: 'Andá a mirar.', atribucion: 'Datos de MET Norway.', predios, quedan: 0,
});

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubGlobal('fetch', pedido);
  vi.stubEnv('SUPABASE_SERVICE_ROLE_KEY', SECRETO);
  vi.stubEnv('PORTON_LLAVE', 'llave-de-prueba');
  vi.spyOn(console, 'error').mockImplementation(() => {});
  mandar.mockResolvedValue({ id: 'm1', status: 'sent' });
  destinatario.mockImplementation(async (id: string) => ({ email: `${id}@ejemplo.test`, name: id }));
});

describe('el pedido a acequia', () => {
  it('va firmado, con la llave del portón, y no sigue redirecciones', async () => {
    contesta({ habilitado: false });
    await correrAvisosDeLluvia(base().admin);
    const [url, opciones] = pedido.mock.calls[0]!;
    expect(new URL(url).pathname).toBe(RUTA_AVISOS);
    expect(opciones.headers.Cookie).toBe('porton=llave-de-prueba');
    expect(opciones.redirect).toBe('error');
    expect(await firmaValida(opciones.headers[CABECERA_FIRMA], RUTA_AVISOS, SECRETO)).toBe(true);
    expect(JSON.stringify(opciones.headers)).not.toContain(SECRETO);
  });

  it('con la bandera apagada termina bien y no toca nada', async () => {
    contesta({ habilitado: false });
    const b = base();
    expect(await correrAvisosDeLluvia(b.admin)).toEqual({ habilitado: false });
    expect(mandar).not.toHaveBeenCalled();
    expect(b.hechos).toEqual([]);
  });

  it('un 404 es el portón cerrado y se dice, no pasa por apagado', async () => {
    contesta('', 404);
    await expect(correrAvisosDeLluvia(base().admin)).rejects.toThrow('PORTON_LLAVE');
  });
});

describe('qué se manda y qué se anota', () => {
  it('un solo correo por persona, con los predios que tienen algo', async () => {
    contesta(conPredios(
      predio('a', { avisos: [LLUVIA] }),
      predio('b'),
      predio('c', { avisos: [LLUVIA] }),
    ));
    const b = base();
    await correrAvisosDeLluvia(b.admin);
    expect(mandar).toHaveBeenCalledTimes(1);
    const args = mandar.mock.calls[0]![0];
    expect(args.to).toBe('ana@ejemplo.test');
    expect(args.baja).toBe(PAGINA_BAJA);
    expect(args.force).toBeUndefined();
    expect(args.vars.predios.map((p: { nombre: string }) => p.nombre)).toEqual(['Predio a', 'Predio c']);
    expect(b.hechos).toEqual([
      {
        tabla: 'avisos_correo_enviados', op: 'upsert',
        filas: ['a', 'c'].map((id) => ({ proyecto_id: id, fecha: LLUVIA.fecha, clase: 'lluvia' })),
      },
      { tabla: 'avisos_correo', op: 'update', ids: ['a', 'b', 'c'] },
    ]);
  });

  it('sin nada que avisar no escribe a nadie, y el predio queda revisado', async () => {
    contesta(conPredios(predio('a')));
    const b = base();
    await correrAvisosDeLluvia(b.admin);
    expect(mandar).not.toHaveBeenCalled();
    expect(b.hechos).toEqual([{ tabla: 'avisos_correo', op: 'update', ids: ['a'] }]);
  });

  it('un correo que no salió no queda anotado, la tarea falla y los demás reciben el suyo', async () => {
    mandar.mockResolvedValueOnce({ id: 'm1', status: 'failed' });
    contesta(conPredios(
      predio('a', { avisos: [LLUVIA] }),
      predio('z', { user_id: 'beto', avisos: [LLUVIA] }),
    ));
    const b = base();
    await expect(correrAvisosDeLluvia(b.admin)).rejects.toThrow('sin cubrir');
    expect(mandar).toHaveBeenCalledTimes(2);
    expect(b.hechos.at(-1)).toEqual({ tabla: 'avisos_correo', op: 'update', ids: ['z'] });
    expect(JSON.stringify(b.hechos)).not.toContain('"a"');
  });

  it('a quien pidió que no le escriban se le apagan, en vez de decirle que está cubierto', async () => {
    mandar.mockResolvedValue({ id: null, status: 'suppressed' });
    contesta(conPredios(predio('a', { avisos: [LLUVIA] })));
    const b = base();
    await correrAvisosDeLluvia(b.admin);
    expect(b.hechos).toEqual([{ tabla: 'avisos_correo', op: 'delete', ids: ['a'] }]);
  });

  it('un predio sin pronóstico no queda revisado y la tarea falla', async () => {
    contesta(conPredios(predio('a', { estado: 'sin_pronostico' }), predio('b')));
    const b = base();
    await expect(correrAvisosDeLluvia(b.admin)).rejects.toThrow('sin cubrir');
    expect(b.hechos).toEqual([{ tabla: 'avisos_correo', op: 'update', ids: ['b'] }]);
  });

  it('los que no entraron en la corrida también la hacen fallar', async () => {
    contesta({ ...conPredios(predio('a')), quedan: 3 } as RespuestaDeAvisos);
    await expect(correrAvisosDeLluvia(base().admin)).rejects.toThrow('sin cubrir');
  });

  it('un predio mudado no queda revisado, pero no es una falla', async () => {
    contesta(conPredios(predio('a', { estado: 'mudado' })));
    const b = base();
    expect(await correrAvisosDeLluvia(b.admin)).toMatchObject({ mudados: 1, correos: 0 });
    expect(b.hechos).toEqual([]);
  });
});

describe('el correo', () => {
  const vars = {
    predios: [{ nombre: 'La <b>Loma</b> & Cía', avisos: [{ dia: 'mar 29 dic', aviso: 'Se pronostican 60 mm.' }] }],
    mirar: 'Andá a mirar.', atribucion: 'Datos de MET Norway.', url: 'https://app.ejemplo.test/bitacora',
  };
  const meta = {
    messageId: 'id-1', siteUrl: 'https://sitio.test', locale: 'es' as const,
    category: 'transactional' as const, recipient: 'ana@ejemplo.test', baja: PAGINA_BAJA,
  };

  it('escapa el nombre del predio, que lo escribió una persona', () => {
    const { html, text } = renderTemplate('terreno-aviso-lluvia', vars, 'es');
    expect(html).not.toContain('<b>Loma</b>');
    expect(html).toContain('La &lt;b&gt;Loma&lt;/b&gt; &amp; Cía');
    expect(text).toContain('La <b>Loma</b> & Cía');
  });

  it('dice que no es una alerta oficial, de dónde sale el dato y por qué llega', () => {
    const { html, text } = renderTemplate('terreno-aviso-lluvia', vars, 'es');
    for (const cuerpo of [html, text]) {
      expect(cuerpo).toContain('no es una alerta oficial');
      expect(cuerpo).toContain('Datos de MET Norway');
      expect(cuerpo).toContain('prendiste los avisos');
    }
  });

  it('el pie lleva a apagar estos avisos y no a la lista de categorías', () => {
    const baja = `https://sitio.test${PAGINA_BAJA}?token=id-1`;
    expect(wrapHtml('<p>x</p>', meta)).toContain(`href="${baja}"`);
    expect(wrapText('x', meta)).toContain(baja);
    expect(wrapText('x', { ...meta, baja: undefined })).toContain('/preferencias/email?token=id-1&cat=transactional');
  });
});

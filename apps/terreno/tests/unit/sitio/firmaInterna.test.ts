/**
 * La firma de los pedidos entre las dos apps.
 *
 * Es lo único que separa a un desconocido de la lista de predios con avisos
 * prendidos, así que se prueba sobre todo lo que tiene que rechazar.
 */
import { describe, expect, it } from 'vitest';
import { FIRMA_VIGENCIA_MS, firmaValida, firmarPedido } from '@arteytierra/config/firma-interna';

const SECRETO = 'un-secreto-de-prueba';
const RUTA = '/api/una-ruta';
const AHORA = Date.parse('2026-12-26T10:37:00Z');
const firmar = async () => (await firmarPedido(RUTA, SECRETO, AHORA))!;

describe('la firma interna', () => {
  it('vale del otro lado, y no lleva el secreto adentro', async () => {
    const firma = await firmar();
    expect(await firmaValida(firma, RUTA, SECRETO, AHORA + 1000)).toBe(true);
    expect(firma).not.toContain(SECRETO);
  });

  it('no abre otra ruta, ni con otro secreto', async () => {
    const firma = await firmar();
    expect(await firmaValida(firma, '/api/otra', SECRETO, AHORA)).toBe(false);
    expect(await firmaValida(firma, RUTA, 'otro', AHORA)).toBe(false);
  });

  it('vence, y tampoco vale una del futuro', async () => {
    const firma = await firmar();
    expect(await firmaValida(firma, RUTA, SECRETO, AHORA + FIRMA_VIGENCIA_MS)).toBe(true);
    expect(await firmaValida(firma, RUTA, SECRETO, AHORA + FIRMA_VIGENCIA_MS + 1)).toBe(false);
    expect(await firmaValida(firma, RUTA, SECRETO, AHORA - FIRMA_VIGENCIA_MS - 1)).toBe(false);
  });

  it('cambiarle la hora la rompe', async () => {
    const [, mac] = (await firmar()).split('.');
    expect(await firmaValida(`${AHORA + 60_000}.${mac}`, RUTA, SECRETO, AHORA + 60_000)).toBe(false);
  });

  it('sin firma, con cualquier cosa o sin secreto propio no pasa', async () => {
    for (const mala of [null, undefined, '', 'x', `${AHORA}.`, `${AHORA}.${'0'.repeat(64)}`]) {
      expect(await firmaValida(mala, RUTA, SECRETO, AHORA), String(mala)).toBe(false);
    }
    const firma = await firmar();
    for (const vacio of [undefined, '', '  ', '""']) {
      expect(await firmaValida(firma, RUTA, vacio, AHORA)).toBe(false);
      expect(await firmarPedido(RUTA, vacio, AHORA)).toBeNull();
    }
  });

  it('un BOM o unas comillas en la variable de un proyecto no la rompen', async () => {
    expect(await firmaValida(await firmar(), RUTA, `\uFEFF"${SECRETO}"`, AHORA)).toBe(true);
  });
});

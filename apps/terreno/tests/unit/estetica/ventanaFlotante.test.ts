/**
 * Un panel arrastrable que se va de la pantalla no se puede volver a agarrar.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { ESQUINA, MARGEN, PASO_TECLA, acotar, conFlecha, leerPosicion } from '@/lib/ventanaFlotante';

const PANEL = { ancho: 352, alto: 480 };
const VENTANA = { ancho: 1280, alto: 800 };
const entra = (p: { derecha: number; abajo: number }, v = VENTANA) =>
  p.derecha >= MARGEN && p.abajo >= MARGEN
  && v.ancho - p.derecha - PANEL.ancho >= MARGEN && v.alto - p.abajo - PANEL.alto >= MARGEN;

describe('el panel no se escapa', () => {
  it('lo tiren para donde lo tiren, queda entero adentro', () => {
    for (const derecha of [-5000, -1, 0, 400, 5000]) for (const abajo of [-5000, 0, 200, 5000]) {
      expect(entra(acotar({ derecha, abajo }, PANEL, VENTANA)), `${derecha},${abajo}`).toBe(true);
    }
  });

  it('SI LA VENTANA SE ACHICA VUELVE SOLO, Y SI SE AGRANDA RECUPERA SU LUGAR', () => {
    const elegida = { derecha: 800, abajo: 250 };
    const chica = { ancho: 700, alto: 520 };
    expect(entra(acotar(elegida, PANEL, chica), chica)).toBe(true);
    expect(acotar(elegida, PANEL, VENTANA)).toEqual(elegida);
  });

  it('si no entra, queda en la esquina de siempre', () => {
    expect(acotar({ derecha: 90, abajo: 90 }, PANEL, { ancho: 300, alto: 300 })).toEqual(ESQUINA);
  });
});

it('las flechas mueven para el lado que dicen; las demás teclas, nada', () => {
  const p = { derecha: 100, abajo: 100 };
  expect(conFlecha(p, 'ArrowLeft')).toEqual({ derecha: 100 + PASO_TECLA, abajo: 100 });
  expect(conFlecha(p, 'ArrowRight')).toEqual({ derecha: 100 - PASO_TECLA, abajo: 100 });
  expect(conFlecha(p, 'ArrowUp')).toEqual({ derecha: 100, abajo: 100 + PASO_TECLA });
  expect(conFlecha(p, 'ArrowDown')).toEqual({ derecha: 100, abajo: 100 - PASO_TECLA });
  expect(conFlecha(p, 'Tab')).toBeNull();
});

it('lo guardado se revisa', () => {
  expect(leerPosicion('{"derecha":40,"abajo":60}')).toEqual({ derecha: 40, abajo: 60 });
  for (const malo of [null, '', '{', '3', '{"derecha":40}', '{"derecha":"40","abajo":1}']) {
    expect(leerPosicion(malo)).toEqual(ESQUINA);
  }
});

it('sigue sin salir en la impresión', () => {
  const aca = path.dirname(fileURLToPath(import.meta.url));
  const src = readFileSync(path.resolve(aca, '../../../components/AsistenteDelAgua.tsx'), 'utf8');
  const fijos = src.match(/className="[^"]*\bfixed\b[^"]*"/g) ?? [];
  expect(fijos).toHaveLength(2);
  for (const c of fijos) expect(c).toContain('no-print');
});

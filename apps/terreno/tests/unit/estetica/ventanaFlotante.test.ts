/**
 * Un panel arrastrable que se va de la pantalla no se puede volver a agarrar.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import {
  BORDES, ESQUINA, ESQUINA_LOGO, MARGEN, MAXIMO, MINIMO, PASO_TECLA, SIN_ELEGIR,
  acotar, acotarTamano, conFlecha, leerPosicion, leerTamano, redimensionar,
} from '@/lib/ventanaFlotante';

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

describe('estirar de los bordes', () => {
  const caja = { derecha: 300, abajo: 150, ancho: 352, alto: 400 };
  const bordes = (c: typeof caja) => ({
    este: VENTANA.ancho - c.derecha, oeste: VENTANA.ancho - c.derecha - c.ancho,
    sur: VENTANA.alto - c.abajo, norte: VENTANA.alto - c.abajo - c.alto,
  });

  it('TIREN DE DONDE TIREN queda entre el mínimo y el máximo, adentro de la ventana', () => {
    for (const b of BORDES) for (const dx of [-3000, -40, 0, 40, 3000]) for (const dy of [-3000, -40, 40, 3000]) {
      const q = redimensionar(caja, b, dx, dy, VENTANA);
      const caso = `${b} ${dx},${dy}`;
      expect(q.ancho, caso).toBeGreaterThanOrEqual(MINIMO.ancho);
      expect(q.ancho, caso).toBeLessThanOrEqual(MAXIMO.ancho);
      expect(q.alto, caso).toBeGreaterThanOrEqual(MINIMO.alto);
      expect(q.alto, caso).toBeLessThanOrEqual(MAXIMO.alto);
      expect(acotar(q, q, VENTANA), caso).toEqual({ derecha: q.derecha, abajo: q.abajo });
    }
  });

  it('EL BORDE DE ENFRENTE NO SE MUEVE, tampoco contra un tope', () => {
    const quietos = { n: 'sur', s: 'norte', e: 'oeste', o: 'este' } as const;
    for (const [b, quieto] of Object.entries(quietos)) for (const d of [-3000, -30, 30, 3000]) {
      const q = redimensionar(caja, b as keyof typeof quietos, d, d, VENTANA);
      expect(bordes(q)[quieto], `${b} ${d}`).toBe(bordes(caja)[quieto]);
    }
  });

  it('el borde agarrado sigue al puntero', () => {
    expect(redimensionar(caja, 'no', -50, -20, VENTANA)).toEqual({ ...caja, ancho: 402, alto: 420 });
    expect(redimensionar(caja, 'se', 50, 20, VENTANA))
      .toEqual({ derecha: 250, abajo: 130, ancho: 402, alto: 420 });
  });

  it('en una ventana chica se acomoda, y lo elegido vuelve cuando hay lugar', () => {
    const elegido = { ancho: 600, alto: 700 };
    expect(acotarTamano(elegido, { ancho: 500, alto: 400 })).toEqual({ ancho: 476, alto: 376 });
    expect(acotarTamano(elegido, VENTANA)).toEqual(elegido);
    expect(acotarTamano(SIN_ELEGIR, VENTANA)).toEqual(SIN_ELEGIR);
  });

  it('el logo sin lugar guardado arranca donde le dicen', () => {
    expect(leerPosicion(null, ESQUINA_LOGO)).toEqual(ESQUINA_LOGO);
    expect(ESQUINA_LOGO.abajo).toBeGreaterThan(ESQUINA.abajo);
  });

  it('el tamaño guardado se revisa, y uno de dos centímetros no sobrevive', () => {
    for (const malo of [null, '', '{', '3', '{"ancho":"40"}', '{"ancho":-5,"alto":0}']) {
      expect(leerTamano(malo)).toEqual(SIN_ELEGIR);
    }
    expect(acotarTamano(leerTamano('{"ancho":60,"alto":40}'), VENTANA)).toEqual(MINIMO);
  });
});

it('SI SE OCULTA, TIENE QUE PODER VOLVER: el botón está en el riel y no en un menú', () => {
  const aca = path.dirname(fileURLToPath(import.meta.url));
  const src = readFileSync(path.resolve(aca, '../../../components/MapaTerrenoApp.tsx'), 'utf8');
  const boton = src.indexOf('onMostrar={() => ocultarAsistente(false)}');
  expect(boton).toBeGreaterThan(src.indexOf('Pie del riel'));
  expect(boton).toBeLessThan(src.indexOf('Flyout Archivo'));
});

it('sigue sin salir en la impresión', () => {
  const aca = path.dirname(fileURLToPath(import.meta.url));
  const src = readFileSync(path.resolve(aca, '../../../components/AsistenteDelAgua.tsx'), 'utf8');
  const fijos = src.match(/className="[^"]*\bfixed\b[^"]*"/g) ?? [];
  expect(fijos).toHaveLength(2);
  for (const c of fijos) expect(c).toContain('no-print');
});

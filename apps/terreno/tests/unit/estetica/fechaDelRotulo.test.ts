import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { fechaDelRotulo } from '@/lib/fechaCorta';

const UNO_DE_FEBRERO = new Date(2026, 1, 1, 12);

describe('la fecha que va al plano', () => {
  it('EN INGLÉS LLEVA EL MES EN LETRAS: 1/2 es enero o febrero según quién lo lea', () => {
    expect(fechaDelRotulo(UNO_DE_FEBRERO, 'en')).toBe('Feb 1, 2026');
  });

  it('en castellano queda como estaba', () => {
    expect(fechaDelRotulo(UNO_DE_FEBRERO, 'es')).toBe('1/2/2026');
  });

  it('EL PLANO CAPTURADO DICE EL IDIOMA: sin él, el mes salía en castellano', () => {
    const captura = readFileSync('components/mapa/OverlaysCaptura.tsx', 'utf8');
    expect(captura).not.toContain('etiquetaIntl()');
  });
});

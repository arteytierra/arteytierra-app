import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PREFIJO_SISTEMA } from '@/lib/asistente/contrato';
import { PREFIJO_GUIA, promptDeLaGuia } from '@/lib/asistente/guia';
import { HERRAMIENTAS, PRIMEROS_PASOS, ROTULO_HERRAMIENTA } from '@/lib/guia';

const leer = (...r: string[]) => readFileSync(join(__dirname, '..', '..', '..', ...r), 'utf8');

describe('las dos cabezas están separadas', () => {
  it('la guía no usa el prompt del asistente del agua', () => {
    expect(promptDeLaGuia(null)).not.toContain(PREFIJO_SISTEMA.slice(0, 80));
    expect(PREFIJO_GUIA).toContain('No hablás de los números del predio');
  });

  /** La garantía de que no diga un número es que no lo recibe. */
  it('ni la ruta ni la pantalla de la guía tocan el análisis', () => {
    for (const src of [leer('app', 'api', 'guia', 'route.ts'), leer('components', 'PreguntaALaGuia.tsx')]) {
      const codigo = src.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '');
      expect(codigo).not.toMatch(/informe|contextoDelProyecto|InformeData|proyectoId/i);
    }
  });
});

describe('lo que la guía sabe', () => {
  const prompt = promptDeLaGuia('relieve');

  it('conoce todas las herramientas y todos los pasos', () => {
    for (const h of HERRAMIENTAS) expect(prompt).toContain(`- ${ROTULO_HERRAMIENTA[h.id]}: `);
    for (const p of PRIMEROS_PASOS) expect(prompt).toContain(p.ahora);
  });

  it('sabe en qué paso está la persona, y lo dice cuando no lo sabe', () => {
    expect(prompt).toContain('es «2 · Relieve y suelo»');
    expect(promptDeLaGuia(null)).toContain('No se sabe en qué paso está');
  });

  it('no le llega ninguna marca sin reemplazar', () => {
    expect(prompt).not.toMatch(/\{\w+\}/);
  });
});

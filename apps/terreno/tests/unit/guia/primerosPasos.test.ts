import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { HERRAMIENTAS, PELDANOS, PRIMEROS_PASOS } from '@/lib/guia';
import {
  herramientasDelPaso, paraQue, pasoActual, pasoSiguiente, type HechosDelProyecto,
} from '@/lib/primerosPasos';

const NADA: HechosDelProyecto = {
  ubicacion: false, clima: false, relieve: false, agua: false,
  zonas: false, prod: false, presupuesto: false,
};

describe('en qué paso está el proyecto', () => {
  it('el mapa vacío empieza por el terreno', () => {
    expect(pasoActual(NADA).id).toBe('ubicacion');
  });

  it('a quien ya cerró el predio no le pide los mojones', () => {
    expect(pasoActual({ ...NADA, ubicacion: true }).id).toBe('clima');
  });

  it('un hueco en el medio manda sobre lo que ya está más arriba', () => {
    expect(pasoActual({ ...NADA, ubicacion: true, clima: true, zonas: true }).id).toBe('relieve');
  });

  it('con todo hecho queda el informe, que es el último', () => {
    const todo = Object.fromEntries(Object.keys(NADA).map(k => [k, true])) as HechosDelProyecto;
    expect(pasoActual(todo).id).toBe('informe');
    expect(pasoSiguiente('informe')).toBeNull();
  });

  it('los pasos se encadenan en el orden de la escala', () => {
    const recorrido: string[] = ['ubicacion'];
    for (let p = pasoSiguiente('ubicacion'); p; p = pasoSiguiente(p.id)) recorrido.push(p.id);
    expect(recorrido).toEqual(
      ['ubicacion', 'clima', 'relieve', 'agua', 'zonas', 'prod', 'presupuesto', 'informe'],
    );
  });
});

describe('los pasos y los peldaños dicen lo mismo', () => {
  it('ningún peldaño queda sin primer paso, y van en el mismo orden', () => {
    expect([...new Set(PRIMEROS_PASOS.map(p => p.peldano))]).toEqual(PELDANOS.map(p => p.id));
  });

  it('el paso se llama igual que su peldaño', () => {
    for (const p of PRIMEROS_PASOS.filter(x => x.peldano !== 'entrega')) {
      expect(p.titulo).toBe(PELDANOS.find(x => x.id === p.peldano)?.titulo);
    }
  });

  it('todo paso tiene su «para qué»', () => {
    for (const p of PRIMEROS_PASOS) expect(paraQue(p).length, p.id).toBeGreaterThan(0);
  });
});

describe('lo que la guía contesta sin modelo', () => {
  it('cada paso trae sus herramientas, con la suya primera', () => {
    for (const p of PRIMEROS_PASOS) {
      const hs = herramientasDelPaso(p);
      expect(hs.length, p.id).toBeGreaterThan(0);
      if (p.abre !== 'informe') expect(hs[0]!.id, p.id).toBe(p.abre);
    }
  });

  it('entre todos los pasos no queda herramienta sin explicar', () => {
    const vistas = new Set(PRIMEROS_PASOS.flatMap(p => herramientasDelPaso(p).map(h => h.id)));
    expect(vistas.size).toBe(HERRAMIENTAS.length);
  });

  it('LAS RESPUESTAS ESCRITAS NO GASTAN: el componente no le pega a ninguna ruta', () => {
    const src = readFileSync('components/RespuestasDeLaGuia.tsx', 'utf8');
    expect(src).not.toMatch(/fetch\(|\/api\//);
  });
});

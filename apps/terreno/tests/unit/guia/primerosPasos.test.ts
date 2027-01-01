import { describe, expect, it } from 'vitest';
import { PELDANOS, PRIMEROS_PASOS } from '@/lib/guia';
import {
  paraQue, pasoActual, pasoSiguiente, type HechosDelProyecto,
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

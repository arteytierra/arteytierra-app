import { describe, expect, it } from 'vitest';
import { paraLeer, textoDeAviso } from '@/lib/aviso';

describe('un aviso escrito para leerlo', () => {
  const aviso = {
    clave: 'En {anio} el vigor fue {vigor} el {fecha}, con {mm} mm.',
    datos: { anio: 2026, vigor: 0.5, fecha: '2026-11-02', mm: 1148 },
  };

  it('los decimales van con coma, las fechas como se dicen y los años enteros', () => {
    expect(textoDeAviso(paraLeer(aviso)))
      .toBe('En 2026 el vigor fue 0,5 el 2 nov 2026, con 1148 mm.');
  });

  it('un índice se puede pedir siempre con los mismos decimales', () => {
    expect(textoDeAviso(paraLeer(aviso, { decimales: 2 })))
      .toBe('En 2026 el vigor fue 0,50 el 2 nov 2026, con 1148 mm.');
  });

  it('no toca lo que no es un número ni una fecha, ni el aviso original', () => {
    const cita = { clave: '{fuente}', datos: { fuente: 'FAO 52, §A.1.1 (2026-11)' } };
    expect(textoDeAviso(paraLeer(cita))).toBe('FAO 52, §A.1.1 (2026-11)');
    paraLeer(aviso);
    expect(aviso.datos.vigor).toBe(0.5);
    expect(paraLeer({ clave: 'Sin datos.' })).toEqual({ clave: 'Sin datos.' });
  });
});

import { describe, expect, it } from 'vitest';
import { oracion, paraLeer, sinPartir, textoDeAviso } from '@/lib/aviso';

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

  it('las cantidades grandes llevan punto de miles, y un año no', () => {
    const agua = { clave: 'En {anio} se guardaron {m3} m³.', datos: { anio: 2026, m3: 12_500 } };
    expect(textoDeAviso(paraLeer(agua))).toBe('En 2026 se guardaron 12.500 m³.');
  });

  it('no toca lo que no es un número ni una fecha, ni el aviso original', () => {
    const cita = { clave: '{fuente}', datos: { fuente: 'FAO 52, §A.1.1 (2026-11)' } };
    expect(textoDeAviso(paraLeer(cita))).toBe('FAO 52, §A.1.1 (2026-11)');
    paraLeer(aviso);
    expect(aviso.datos.vigor).toBe(0.5);
    expect(paraLeer({ clave: 'Sin datos.' })).toEqual({ clave: 'Sin datos.' });
  });
});

describe('la unidad pegada a su número', () => {
  it('no se parte el número de lo que mide', () => {
    expect(sinPartir('Con 46 % de suelo, de 104 mm entran 380 m³ en 1,2 ha.'))
      .toBe('Con 46\u00a0% de suelo, de 104\u00a0mm entran 380\u00a0m³ en 1,2\u00a0ha.');
  });

  it('una palabra que empieza como una unidad no es una unidad', () => {
    const texto = 'Hacen falta 8 meses, 2 hamacas y 3 tanques.';
    expect(sinPartir(texto)).toBe(texto);
  });

  it('la oración de pantalla junta las dos cosas', () => {
    expect(oracion({ clave: 'Entran {mm} mm.', datos: { mm: 38.5 } })).toBe('Entran 38,5\u00a0mm.');
  });
});

import { describe, expect, it } from 'vitest';
import { CATEGORIAS, type CategoriaBitacora, type EntradaBitacora } from '@/lib/bitacora';
import {
  categoriasAnotadas, ICONOS_BITACORA, lugaresAnotados, RADIO_MISMO_MARCADOR_M,
} from '@/lib/bitacoraEnMapa';

/** Un grado de latitud son 111,2 km en cualquier parte. */
const metrosAlNorte = (m: number) => -31.4 + m / 111_195;

let n = 0;
function entrada(fecha: string, lat = -31.4, categoria: CategoriaBitacora = 'agua'): EntradaBitacora {
  return {
    id: `e${++n}`, proyecto_id: 'p', fecha, lat, lng: -64.2, categoria, nota: 'algo',
    medicion_valor: null, medicion_unidad: null, fotos: [], created_at: '', updated_at: '',
  };
}

describe('la bitácora sobre el mapa', () => {
  it('LO ANOTADO EN EL MISMO PUNTO COMPARTE MARCADOR Y MANDA LO MÁS NUEVO', () => {
    const vieja = entrada('2026-01-10');
    const nueva = entrada('2026-06-02');
    const media = entrada('2026-03-05');
    expect(lugaresAnotados([vieja, nueva, media])).toEqual([[nueva, media, vieja]]);
  });

  it('NINGUNA ENTRADA SE PIERDE AL AGRUPAR', () => {
    const todas = [0, 4, 8, 12, 16, 20, 400].map((m, i) =>
      entrada(`2026-01-${10 + i}`, metrosAlNorte(m)));
    const dibujadas = lugaresAnotados(todas).flat();
    expect(dibujadas).toHaveLength(todas.length);
    expect(new Set(dibujadas)).toEqual(new Set(todas));
  });

  it('MÁS LEJOS QUE EL RADIO, CADA UNA TIENE SU MARCADOR', () => {
    const una = entrada('2026-01-10');
    expect(lugaresAnotados([una, entrada('2026-01-09', metrosAlNorte(RADIO_MISMO_MARCADOR_M - 1))]))
      .toHaveLength(1);
    expect(lugaresAnotados([una, entrada('2026-01-09', metrosAlNorte(RADIO_MISMO_MARCADOR_M + 1))]))
      .toHaveLength(2);
  });

  it('CADA CATEGORÍA TIENE SU DIBUJO, Y NO HAY DOS IGUALES', () => {
    expect(new Set(CATEGORIAS.map((c) => ICONOS_BITACORA[c])).size).toBe(CATEGORIAS.length);
  });

  it('EL PANEL NOMBRA SÓLO LAS CATEGORÍAS ANOTADAS, EN EL ORDEN DEL FORMULARIO', () => {
    expect(categoriasAnotadas([])).toEqual([]);
    expect(categoriasAnotadas([
      entrada('2026-01-01', undefined, 'suelo'),
      entrada('2026-01-02', undefined, 'obra'),
      entrada('2026-01-03', undefined, 'suelo'),
    ])).toEqual(['obra', 'suelo']);
  });
});

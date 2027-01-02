import { describe, expect, it } from 'vitest';
import type { CapasVisibles } from '@/components/MapLeaflet';
import type { DatosEscorrentia } from '@/lib/escorrentias';
import { construirVectores3D } from '@/lib/vectores3d';

const p = (lat: number, lng: number) => ({ lat, lng });
const datosEscorrentia = {
  cadenas: [
    { puntos: [p(-30, -64), p(-30.001, -64)], acum_max: 100 },
    { puntos: [p(-30, -64.001), p(-30.001, -64.001)], acum_max: 10 },
  ],
  acum_max: 100, acumulacion: new Map(), flowDir: new Map(),
} as DatosEscorrentia;
const con = (escorrentias: boolean) => ({ terreno: true, escorrentias }) as CapasVisibles;
const triangulo = [p(-30, -64), p(-30, -64.01), p(-30.01, -64)];

describe('el agua en la Vista 3D', () => {
  it('drapea las escorrentías aparte, más gruesas donde junta más agua', () => {
    const v = construirVectores3D({ mojones: [], capas: con(true), datosEscorrentia });
    expect(v.agua.features.map(f => f.properties.grosor)).toEqual([5, 1]);
    expect(v.agua.features[0]!.geometry.coordinates[0]).toEqual([-64, -30]);
    expect(v.lineas.features).toEqual([]);
  });

  it('respeta la capa apagada en el plano', () => {
    expect(construirVectores3D({ mojones: [], capas: con(false), datosEscorrentia }).agua.features).toEqual([]);
  });

  it('dibuja las cuencas archivadas con su color y la activa con línea rayada', () => {
    const v = construirVectores3D({
      mojones: [], capas: con(true),
      cuencas: [{ nombre: 'Del norte', color: '#123456', poligono: triangulo, outlet: p(-30.01, -64) }],
      cuencaActiva: { poligono: triangulo, outlet: p(-30.01, -64) },
    });
    expect(v.poligonos.features).toHaveLength(2);
    expect(v.lineas.features.map(f => f.properties.dash)).toEqual([undefined, 'rayada']);
    // MapLibre filtra por presencia: una línea continua no puede traer `dash` ni vacío.
    expect('dash' in v.lineas.features[0]!.properties).toBe(false);
    expect(v.puntos.features.map(f => f.properties.nombre)).toEqual(['Del norte · salida', 'Cuenca · salida']);
  });
});

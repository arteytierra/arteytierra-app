/**
 * Los nombres que la app le pone sola a lo que alguien archiva, exporta o mira
 * en 3D.
 *
 * Se guardan —o se van adentro de un archivo que abre otro programa—, así que
 * no hay una pantalla que los traduzca después: tienen que nacer en el idioma
 * de quien los crea. Y no pueden perder la numeración, que es lo que evita dos
 * «Represa 1» en el mismo proyecto.
 */
import { describe, expect, it } from 'vitest';
import { nombreDeMojon } from '@/lib/exportar';
import { textos } from '@/lib/textos/servidor';
import { construirVectores3D } from '@/lib/vectores3d';
import { crearRepresaGuardada, type FichaRepresa, type RepresaGuardada } from '@/lib/represasGuardadas';
import type { RepresaInputs } from '@/lib/represa';

const pt = textos('pt');

const INPUTS: RepresaInputs = {
  poligonoId: 'p1', nivel: 112.4, muroIdx: 2, tipoMuro: 'ladera',
  anchoCorona: 3, taludInterno: 2.5, taludExterno: 2, revancha: 0.5,
  longMuro: null, cobertura: 'predio', coef: '0.25', ha: '45', seep: '3',
};
const FICHA: FichaRepresa = {
  nivel_m: 112.4, capacidad_m3: 12_400, area_espejo_m2: 4_800,
  prof_max_m: 4.1, alturaMuro_m: 4.6, largoMuro_m: 84,
  compactado_m3: 2_900, banco_m3: 3_600, eficiencia: 3.44,
  viable: true, perfilUsado: true, confiabilidad_pct: 91, cuenca_ha: 45,
};
const archivar = (hay: RepresaGuardada[]) => crearRepresaGuardada(INPUTS, FICHA, 'Espejo', hay, pt);

const PREDIO = [
  { id: 'a', numero: 1, lat: -30, lng: -51 },
  { id: 'b', numero: 2, lat: -30, lng: -50.99 },
  { id: 'c', numero: 3, lat: -30.01, lng: -50.99 },
];

describe('los nombres que genera la app', () => {
  it('una represa archivada en portugués nace en portugués y sigue la numeración', () => {
    const una = archivar([]);
    expect(una.nombre).toBe('Barragem 1');
    expect(archivar([una]).nombre).toBe('Barragem 2');
  });

  it('el mojón del KML y del GPX sale en el idioma de la pantalla', () => {
    expect(nombreDeMojon(3)).toBe('Mojón 3');
    expect(nombreDeMojon(3, pt)).toBe('Marco 3');
  });

  it('los rótulos de la vista 3D también', () => {
    const v = construirVectores3D({ mojones: PREDIO }, pt);
    expect(v.poligonos.features[0]!.properties.nombre).toBe('Propriedade');
    expect(v.puntos.features.map(f => f.properties.nombre)).toEqual(['Marco 1', 'Marco 2', 'Marco 3']);
    // Sin traductor, el castellano de siempre.
    expect(construirVectores3D({ mojones: PREDIO }).poligonos.features[0]!.properties.nombre).toBe('Predio');
  });
});

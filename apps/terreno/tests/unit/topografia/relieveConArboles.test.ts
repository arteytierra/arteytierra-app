/**
 * Los modelos satelitales miden la copa de los árboles, y hay que decirlo.
 *
 * En los cinco lugares de Uruguay donde se los comparó con el modelo de terreno
 * oficial, la pendiente sale con dos veces y media más de error donde hay árboles
 * que en lo abierto (`_research/fuentes-suelo-clima/global/relieve-y-arboles.md`).
 * Nada lo delata en la pantalla: el borde de un monte se dibuja como una barranca.
 */
import { describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ModeloDeclaradoAnexo } from '@/components/ModeloDeclaradoAnexo';
import { PASO_RELIEVE, relieveMedido, type FuenteRelieve } from '@/lib/grillaElevacion';
import { avisoRelieveConArboles, avisosDeContexto, type AvisoCalculo } from '@/lib/hidrologiaPredio';
import { oracion } from '@/lib/aviso';
import type { DatosTopografia } from '@/lib/topografia';
import type { Mojon } from '@/lib/types';
import { grillaDesdeFn } from './_grilla';

const con = (fuente: FuenteRelieve, arbolado_pct: number | null) => {
  const avisos: AvisoCalculo[] = [];
  const g = { ...grillaDesdeFn(40, 40, (r, c) => 500 + r * 0.7 + c * 0.3), fuente };
  avisosDeContexto({ fuenteDem: fuente, area_ha: 400, relieve: relieveMedido(g, arbolado_pct) }, avisos);
  return avisos.filter(a => a.id === 'relieve_con_arboles');
};

describe('el aviso de árboles en el cálculo', () => {
  it('sale desde el 10 % del predio, y dice cuánto', () => {
    expect(con('glo30', 9.9)).toEqual([]);
    const [aviso] = con('glo30', 23.4);
    expect(aviso!.nivel).toBe('aviso');
    expect(oracion(aviso!.titulo)).toMatch(/^23\s% del predio/);
  });

  it('SÓLO CON LOS MODELOS QUE MIDEN LA COPA: los nacionales son de terreno', () => {
    const avisan = (Object.keys(PASO_RELIEVE) as FuenteRelieve[]).filter(f => con(f, 80).length > 0);
    expect(avisan.sort()).toEqual(['glo30', 'srtm30', 'terrarium']);
  });

  it('sin la cobertura medida no se supone nada', () => {
    expect(con('glo30', null)).toEqual([]);
    expect(avisoRelieveConArboles(undefined)).toBeNull();
  });
});

describe('en el anexo del informe', () => {
  const DICHO = /35\s% del predio tiene árboles, y este relieve mide las copas/;
  const mojones = [[-31.90, -65.00], [-31.90, -64.99], [-31.89, -64.99], [-31.89, -65.00]]
    .map(([lat, lng], i) => ({ id: `m${i}`, label: `M${i + 1}`, lat, lng })) as unknown as Mojon[];
  const topo = {
    elev_min: 500, elev_max: 540, pendiente_pct: 4,
    escurrimiento: { desde: { lat: -31.89, lng: -65.00 }, hacia: { lat: -31.90, lng: -64.99 } },
  } as unknown as DatosTopografia;
  const anexo = (fuente: FuenteRelieve, arboladoPct: number | null) => renderToStaticMarkup(createElement(
    ModeloDeclaradoAnexo, { mojones, topo: { ...topo, fuenteRelieve: fuente }, arboladoPct }));

  it('el ± publicado no incluye los árboles, y el renglón de al lado lo dice', () => {
    expect(anexo('glo30', 35)).toMatch(DICHO);
    expect(anexo('glo30', 4)).not.toMatch(DICHO);
    expect(anexo('ideuy', 35)).not.toMatch(DICHO);
    expect(anexo('gem15', 35)).not.toMatch(DICHO);
    expect(anexo('gem15', 35)).toMatch(/2,20\s?m de error cuadrático medio, y 1,55.*estimado por un modelo y no medido/);
  });

  it('con un archivo propio no hay ± publicado, y se dice por qué', () => {
    expect(anexo('usuario', 35)).toContain('La informa quien hizo el relevamiento');
    expect(anexo('usuario', 35)).not.toMatch(DICHO);
  });
});

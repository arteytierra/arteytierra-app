import { describe, expect, it } from 'vitest';
import { CATEGORIAS } from '@/lib/bitacora';
import { QUE_MIRAR, RADIO_VISTO_M, puntosAVer, separarVistos, type PuntoAVer } from '@/lib/irAVer';
import { paraMirar } from '@/lib/pines';

const M = 1 / 111_195;
const P = (id: string, metros = 0): PuntoAVer => ({ id, lat: -31.9 + metros * M, lng: -65, nombre: id, que: 'cruce', desde: '2027-01-02' });
const E = (metros: number, fecha = '2027-01-10') => ({ lat: -31.9 + metros * M, lng: -65, fecha });
const faltan = (p: PuntoAVer[], e: ReturnType<typeof E>[]) => separarVistos(p, e).faltan.map(x => x.id);

describe('cuándo un punto está visto', () => {
  it('con una anotación cerca, del mismo día o posterior', () => {
    expect(faltan([P('a')], [])).toEqual(['a']);
    expect(faltan([P('a')], [E(0, '2027-01-02')])).toEqual([]);
    expect(faltan([P('a')], [E(RADIO_VISTO_M - 2)])).toEqual([]);
  });
  it('una anotación vieja o lejana no cuenta', () => {
    expect(faltan([P('a')], [E(0, '2027-01-01')])).toEqual(['a']);
    expect(faltan([P('a')], [E(RADIO_VISTO_M + 2)])).toEqual(['a']);
  });
  it('UNA ANOTACIÓN VALE PARA UN SOLO PUNTO, EL MÁS CERCANO', () => {
    expect(faltan([P('a'), P('b', 40)], [E(35)])).toEqual(['a']);
    expect(faltan([P('a'), P('b', 40)], [E(35), E(2)])).toEqual([]);
  });
  it('dos pines encimados son un solo lugar, salvo el que se puso después de ir', () => {
    expect(faltan([P('a'), P('b', 3)], [E(20)])).toEqual([]);
    expect(faltan([P('a'), { ...P('b', 3), desde: '2027-02-01' }], [E(0)])).toEqual(['b']);
  });
});

describe('lo que viene del proyecto guardado', () => {
  const pin = { id: 'x', lat: -31.9, lng: -65, nombre: 'Puente', color: '', icono: '', notas: '' };
  it('sólo entran los pines marcados, y lo que no cierra se saltea', () => {
    const mirar = { que: 'cruce', desde: '2027-01-02' };
    expect(puntosAVer([pin, { ...pin, mirar }])).toHaveLength(1);
    expect(puntosAVer([null, { ...pin, mirar: { que: 'otra cosa', desde: '2027-01-02' } },
      { ...pin, mirar: { que: 'cruce', desde: 'ayer' } }, { ...pin, lat: null, mirar }])).toEqual([]);
    expect(puntosAVer(undefined)).toEqual([]);
  });
  it('marcar un pin lo deja pendiente desde hoy, en la fecha del lugar', () => {
    expect(paraMirar('represa', new Date(2027, 0, 2, 23, 30))).toEqual({ que: 'represa', desde: '2027-01-02' });
  });
  it('cada motivo abre el formulario en una categoría que existe', () => {
    for (const q of Object.values(QUE_MIRAR)) expect(CATEGORIAS).toContain(q.categoria);
  });
});

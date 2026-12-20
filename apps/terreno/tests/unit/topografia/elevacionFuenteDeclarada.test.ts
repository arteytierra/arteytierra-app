/**
 * Qué fuente declara la capa de elevación cuando el lote sale mezclado.
 *
 * `obtenerElevacionPuntos` devuelve UNA fuente para todo el lote, y con eso la
 * app arma la atribución legal y, río abajo, la precisión que promete. Cuando
 * GLO-30 dejaba huecos puntuales, se completaban con Open-Meteo —que sirve
 * Copernicus GLO-90, el mismo modelo remuestreado a 90 m— y el lote se devolvía
 * declarado `glo30` igual. Es decir, la app decía «Copernicus GLO-30, 30 m»
 * sobre cotas que no los tenían, y se saltaba el crédito que Open-Meteo pide.
 *
 * El criterio que lo corrige ya estaba escrito en el repo, en el comentario de
 * `PASO_RELIEVE`: «acá va el número conservador —el que se puede prometer en
 * cualquier punto de la cobertura—, no el del folleto». Aplicado a un lote de
 * fuente mixta: si una sola cota vino del respaldo, el lote se declara por el
 * respaldo. No es pesimismo, es lo único que se puede sostener para todas las
 * celdas, que es de lo que se trata declarar una fuente.
 *
 * Lo que NO se arregló acá, y queda anotado porque es una bomba con mecha:
 * `FuenteDEM` (lib/elevacion/tipos.ts) tiene `openmeteo` y `FuenteRelieve`
 * (lib/grillaElevacion.ts) no. Son dos listas de las mismas fuentes en dos
 * archivos, con conjuntos distintos. Hoy no explota porque la fuente de puntos
 * y la de grilla no se cruzan —`/api/dem` nunca cae a Open-Meteo— y porque el
 * tipo impide pasarla; el día que se crucen, `ETIQUETA_RELIEVE[f]` y
 * `PASO_RELIEVE[f]` devuelven `undefined` y la incertidumbre de cota sale sin
 * etiqueta y sin paso. El test de abajo lo deja escrito y medido.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';

const PUNTOS = [
  { lat: 66.5, lng: 145.0 },   // taiga nororiental, arriba de donde llega SRTM
  { lat: 62.0, lng: 125.0 },   // el borde de tile que devolvía null
  { lat: 69.65, lng: 18.96 },  // Tromsø
];

vi.mock('@/lib/elevacion/glo30', () => ({ puntosGlo30: vi.fn() }));
vi.mock('@/lib/elevacion/openmeteo', () => ({ puntosOpenMeteo: vi.fn() }));
vi.mock('@/lib/elevacion/srtm', () => ({ puntosSrtm: vi.fn() }));

const { obtenerElevacionPuntos } = await import('@/lib/elevacion');
const { puntosGlo30 } = await import('@/lib/elevacion/glo30');
const { puntosOpenMeteo } = await import('@/lib/elevacion/openmeteo');
const { puntosSrtm } = await import('@/lib/elevacion/srtm');

const glo30 = vi.mocked(puntosGlo30);
const openmeteo = vi.mocked(puntosOpenMeteo);
const srtm = vi.mocked(puntosSrtm);

beforeEach(() => { vi.clearAllMocks(); });

describe('la fuente que se declara para el lote', () => {
  it('con GLO-30 entero es GLO-30, y no se pide el respaldo', async () => {
    glo30.mockResolvedValue([1726, 203, 6]);

    const r = await obtenerElevacionPuntos(PUNTOS);

    expect(r.fuente).toBe('glo30');
    expect(r.elevaciones).toEqual([1726, 203, 6]);
    // Si se pidiera igual, serían tres llamadas de red por nada.
    expect(openmeteo).not.toHaveBeenCalled();
    expect(srtm).not.toHaveBeenCalled();
  });

  it('con UN hueco rellenado, el lote se declara por el respaldo', async () => {
    // El caso del bug: dos cotas de GLO-30 y una de GLO-90 salían como GLO-30.
    glo30.mockResolvedValue([1726, null, 6]);
    openmeteo.mockResolvedValue([204]);

    const r = await obtenerElevacionPuntos(PUNTOS);

    expect(r.fuente).toBe('openmeteo');
    expect(r.elevaciones).toEqual([1726, 204, 6]);
    // Sólo se le pide el hueco, no el lote entero.
    expect(openmeteo).toHaveBeenCalledWith([PUNTOS[1]]);
  });

  it('si el respaldo tampoco contesta, el hueco queda en null y la fuente no cambia', async () => {
    // La diferencia importa: acá no entró ninguna cota de 90 m al lote, así que
    // declarar GLO-90 sería mentir en la otra dirección y castigar la precisión
    // de dos cotas que sí son de 30 m.
    glo30.mockResolvedValue([1726, null, 6]);
    openmeteo.mockResolvedValue([null]);

    const r = await obtenerElevacionPuntos(PUNTOS);

    expect(r.fuente).toBe('glo30');
    expect(r.elevaciones).toEqual([1726, null, 6]);
  });

  it('si el respaldo se cae con una excepción, tampoco cambia la fuente', async () => {
    glo30.mockResolvedValue([1726, null, 6]);
    openmeteo.mockRejectedValue(new Error('red caída'));

    const r = await obtenerElevacionPuntos(PUNTOS);

    expect(r.fuente).toBe('glo30');
    expect(r.elevaciones[1]).toBeNull();
  });

  it('con GLO-30 sin cubrir nada, el lote entero sale por Open-Meteo', async () => {
    glo30.mockResolvedValue([null, null, null]);
    openmeteo.mockResolvedValue([1726, 204, 6]);

    const r = await obtenerElevacionPuntos(PUNTOS);

    expect(r.fuente).toBe('openmeteo');
    expect(srtm).not.toHaveBeenCalled();
  });

  it('SRTM es el último respaldo y sólo se pide si los dos de arriba fallan', async () => {
    // El orden no es arbitrario: OpenTopoData rate-limitea la IP compartida de
    // Vercel, así que Open-Meteo va antes aunque su dato sea más grueso.
    glo30.mockRejectedValue(new Error('S3 caído'));
    openmeteo.mockRejectedValue(new Error('Open-Meteo caído'));
    srtm.mockResolvedValue([null, null, null]);

    const r = await obtenerElevacionPuntos(PUNTOS);

    expect(r.fuente).toBe('srtm30');
    expect(srtm).toHaveBeenCalledTimes(1);
  });

  it('un lote vacío no sale a la red', async () => {
    const r = await obtenerElevacionPuntos([]);
    expect(r.elevaciones).toEqual([]);
    expect(glo30).not.toHaveBeenCalled();
  });
});

describe('las dos listas de fuentes que el repo mantiene por separado', () => {
  it('FuenteDEM tiene openmeteo y FuenteRelieve todavía no', async () => {
    // Este test no exige que estén sincronizadas: deja medido que no lo están,
    // para que el día que alguien agregue una fuente a una de las dos tablas se
    // entere de que hay otra. Si algún día se unifican, este test se borra con
    // el motivo escrito.
    const { ATRIBUCION } = await import('@/lib/elevacion/atribucion');
    const { ETIQUETA_RELIEVE } = await import('@/lib/grillaElevacion');

    const dem = Object.keys(ATRIBUCION).sort();
    const relieve = Object.keys(ETIQUETA_RELIEVE).sort();

    expect(dem).toContain('openmeteo');
    expect(relieve).not.toContain('openmeteo');

    // Y al revés: la grilla conoce una fuente que la capa de puntos no sirve.
    expect(relieve).toContain('terrarium');
    expect(dem).not.toContain('terrarium');

    // Fuera de esas dos, las listas coinciden. Si esta cuenta cambia, alguien
    // agregó una fuente a un solo lado.
    const soloDem = dem.filter(f => !relieve.includes(f));
    const soloRelieve = relieve.filter(f => !dem.includes(f));
    expect(soloDem).toEqual(['openmeteo']);
    expect(soloRelieve).toEqual(['terrarium']);
  });

  it('toda fuente que la capa de puntos puede declarar tiene atribución', async () => {
    // Ésta sí es una exigencia: Copernicus pide crédito y devolver una fuente
    // sin entrada en la tabla deja la atribución en undefined.
    const { ATRIBUCION, atribucionDe } = await import('@/lib/elevacion/atribucion');
    for (const f of ['glo30', 'openmeteo', 'srtm30'] as const) {
      expect(ATRIBUCION[f], `${f} sin atribución`).toBeTruthy();
      expect(atribucionDe(f)).toBe(ATRIBUCION[f]);
    }
  });
});

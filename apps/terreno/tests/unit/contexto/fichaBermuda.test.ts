/**
 * La ficha de Bermuda (ECO_ID 325), la que cierra el bioma 3 y el reino
 * neártico.
 *
 * TRES COSAS QUE ESTE SITIO ENSEÑÓ Y NINGÚN LOTE ANTERIOR PODÍA ENSEÑAR
 *
 * 1. Es la primera ecorregión del catálogo **más chica que la celda de sus
 *    propias fuentes**. Los seis puntos confirmados adentro del polígono caen
 *    en sólo dos celdas de NASA POWER —la isla entera no llega a distinguir un
 *    extremo del otro—, SoilGrids resuelve píxeles de 250 m cuya mayoría es
 *    océano y devuelve su clase más probable con 12 a 21 % de probabilidad, y
 *    la fuente publica la superficie redondeada a miles de hectáreas, o sea
 *    ±12 % para una ecorregión de 4.000 ha. Medimos 37 km² contra 40
 *    declarados: la diferencia está en el redondeo de la fuente, no en la
 *    medición. Donde la fuente es más gruesa que el objeto, el número se
 *    declara con su grano y no se presenta como si fuera del lugar.
 *
 * 2. **Dos cifras publicadas de la misma mortandad, y ninguna fuente las
 *    concilia.** One Earth da el 95 % de los cedros entre 1946 y 1951; la
 *    fuente botánica repite ese dato y cita además un 90 % ya en 1955 y un 99 %
 *    en 1978. No son la misma medición con otro redondeo: son fechas y
 *    porcentajes distintos. La ficha da las dos y dice que dependen de cuál se
 *    cite, porque promediarlas sería inventar una tercera que nadie midió.
 *
 * 3. **La contradicción de las fuentes secundarias sobre el aljibe era un error
 *    de unidades, no un desacuerdo.** Dos fuentes dan la capacidad legal como
 *    «100 galones por cada 10 pies cuadrados» y como «8 galones imperiales por
 *    pie cuadrado del techo total». Leído el texto de la norma, son la misma
 *    regla sobre bases distintas: los 100/10 van sobre el área prescrita de
 *    captación, que la regla 3(1) fija en cuatro quintos del techo, y
 *    10 × 4/5 = 8. Por eso la ficha nombra la base de la cifra que da, y por
 *    eso también declara de qué galón habla: con el imperial son 490 L/m², con
 *    el estadounidense 408, un 20 % menos de aljibe por la misma frase.
 *
 * Y una red que faltaba: el it del techo de reserva de `fichasDeltaNigerYSudd`
 * mira sólo África y Globales, así que no podía ver a Bermuda llegar al techo
 * desde el bloque de América. Acá el tope se mide sobre el catálogo entero.
 */
import { describe, expect, it } from 'vitest';

import { BIOMAS, componerAptitud, fichaPorId } from '@/lib/contexto';
// fichaDeEcorregion vive en lib/ecorregiones, no en lib/contexto.
import { fichaDeEcorregion } from '@/lib/ecorregiones';
import { BIOMAS_GLOBALES } from '@/lib/biomasGlobales';
import { BIOMAS_REGIONALES } from '@/lib/biomasRegionales';
import { BIOMAS_REGIONALES_AMERICA } from '@/lib/biomasRegionalesAmerica';
import type { BiomaFicha } from '@/lib/biomaTipos';

const BERMUDA = BIOMAS_REGIONALES_AMERICA.bermuda_cedro_subtropical as BiomaFicha;

const razon = (f: BiomaFicha, uso: string) =>
  (f.aptitud ?? []).find((a) => a.uso === uso)?.razon ?? '';
const delta = (f: BiomaFicha, uso: string) =>
  (f.aptitud ?? []).find((a) => a.uso === uso)?.delta;

describe('Bermuda: la ficha que cierra el bioma 3 y el reino neártico', () => {
  it('el ECO_ID 325 resuelve a la ficha y la ficha existe', () => {
    // fichaDeEcorregion devuelve el id de la ficha, no la ficha.
    expect(fichaDeEcorregion(325)).toBe('bermuda_cedro_subtropical');
    expect(fichaPorId('bermuda_cedro_subtropical')).not.toBeNull();
    expect(BERMUDA).toBeDefined();
  });

  it('compone su aptitud entera contra el bioma 3', () => {
    const bioma = BIOMAS_GLOBALES.resolve_bosque_coniferas_tropical;
    expect(bioma).toBeDefined();
    const compuesta = componerAptitud(BERMUDA.aptitud, bioma?.aptitud);
    const usos = compuesta.map((a) => a.uso).sort();
    expect(usos).toEqual(
      ['forestal', 'frutales', 'huerta', 'pasturas', 'reserva'],
    );
  });

  it('el forestal del bioma queda en negativo, y por un motivo escrito', () => {
    // El bioma 3 da forestal +15 suponiendo pinares de montaña con fuego
    // recurrente. Acá no hay fuego ni montaña: hay 40 km2 y la especie
    // dominante en peligro crítico. El neto tiene que dar negativo o la app
    // recomendaría producción forestal sobre el único lugar del mundo donde
    // vive Juniperus bermudiana.
    const bioma = BIOMAS_GLOBALES.resolve_bosque_coniferas_tropical;
    expect(delta(bioma as BiomaFicha, 'forestal')).toBe(15);
    expect(delta(BERMUDA, 'forestal')).toBe(-30);
    const compuesta = componerAptitud(BERMUDA.aptitud, bioma?.aptitud);
    const neto = compuesta.find((a) => a.uso === 'forestal');
    expect(neto?.delta).toBeLessThan(0);
    expect(razon(BERMUDA, 'forestal')).toContain('restauración');
    expect(razon(BERMUDA, 'forestal')).toContain('híbrido');
  });

  it('la regla del aljibe va con su base, su unidad y su incertidumbre', () => {
    // El número solo no sirve: 490 L/m2 es verdad sobre el área prescrita de
    // captación y falso sobre el techo total, y además depende de un galón que
    // la norma no califica. Las tres cosas tienen que estar en la razón.
    const r = razon(BERMUDA, 'huerta');
    expect(r).toContain('cuatro quintos');
    expect(r).toContain('proyección horizontal');
    expect(r).toContain('cien galones por cada diez pies cuadrados');
    expect(r).toContain('490 litros por metro cuadrado');
    expect(r).toContain('imperial');
    expect(r).toContain('408');
    // Y la conclusión que cambia la decisión: el aljibe es el agua de beber.
    expect(r).toContain('agua de beber');
  });

  it('no promete lluvia que no hay ni esconde la que hay', () => {
    // Cero meses secos y mes más frío en 18,1 grados: el clima no es el
    // límite y la ficha lo dice al derecho, para que el usuario no lea el
    // negativo de la huerta como un problema de agua de lluvia.
    expect(razon(BERMUDA, 'huerta')).toContain('25 milímetros');
    expect(razon(BERMUDA, 'huerta')).toContain('18,1');
    expect(razon(BERMUDA, 'huerta')).toContain('helada');
  });

  it('el viento es un dato de sitio y está en la aptitud, no de adorno', () => {
    const r = razon(BERMUDA, 'frutales');
    expect(r).toContain('6,6 metros por segundo');
    expect(r).toContain('8,3');
    expect(r).toContain('salino');
    // Lo que lo vuelve accionable: en una isla de 2 km no hay sotavento.
    expect(r).toContain('mar');
  });

  it('declara que la fuente es más gruesa que la ecorregión', () => {
    expect(BERMUDA.suelos).toContain('dos celdas de NASA POWER');
    expect(BERMUDA.suelos).toContain('250 metros');
    expect(BERMUDA.suelos).toContain('miles de hectáreas');
    expect(BERMUDA.suelos).toContain('37');
    expect(BERMUDA.suelos).toContain('40');
    // Los dos puntos sin probabilidad: el caso de no haber dato, que se
    // declara en vez de rellenarse con la clase que el servicio liste.
    expect(BERMUDA.suelos).toContain('sin ninguna probabilidad asociada');
  });

  it('no afirma ninguna de las clases que SoilGrids devolvió sin dato', () => {
    // En St Davids y St Georges el servicio listó Cryosoles, Chernozems,
    // Albeluvisoles, Andosoles, Alisoles y Durisoles, todas sin probabilidad.
    // Son el relleno de una lista vacía, no una predicción, y ninguna tiene
    // sentido sobre caliza eólica subtropical. Que no aparezca ni una.
    const todo = [BERMUDA.resumen, BERMUDA.vegetacion, BERMUDA.fauna,
      BERMUDA.suelos, ...(BERMUDA.aptitud ?? []).map((a) => a.razon)].join(' ');
    for (const clase of ['Cryosol', 'Chernozem', 'Albeluvisol', 'Andosol',
      'Alisol', 'Durisol']) {
      expect(todo, clase).not.toContain(clase);
    }
    // Y sí las dos que vinieron con probabilidad.
    expect(BERMUDA.suelos).toContain('Luvisoles');
    expect(BERMUDA.suelos).toContain('Cambisoles');
  });

  it('da las dos cifras de la mortandad del cedro sin promediarlas', () => {
    const v = BERMUDA.vegetacion;
    expect(v).toContain('95 por ciento');
    expect(v).toContain('90 por ciento');
    expect(v).toContain('99');
    expect(v).toContain('1955');
    expect(v).toContain('1978');
    expect(v).toContain('no promediarlas');
    // Y la cifra inventada que resultaría de promediar no está en ningún lado.
    expect(v).not.toContain('94,7');
  });

  it('sólo pone binomio donde hay fuente que lo publique', () => {
    // One Earth no da un solo nombre latino en toda la página, así que el
    // palmito, el olivillo y los mangles van con el nombre común con que ella
    // los nombra. Los dos enebros sí: están verificados en la fuente botánica,
    // con autoridad y año. Una especie con paréntesis afirma un binomio
    // citado, y acá son exactamente dos.
    const conBinomio = BERMUDA.especies.filter((e) => e.includes('('));
    expect(conBinomio).toHaveLength(2);
    expect(BERMUDA.especies).toContain(
      'Cedro de Bermuda (Juniperus bermudiana)',
    );
    expect(BERMUDA.especies.some((e) => e.includes('Juniperus virginiana')))
      .toBe(true);
    expect(BERMUDA.especies).toContain('Palmito de Bermuda, endémico');
    expect(BERMUDA.vegetacion).toContain('no publica un solo nombre latino');
  });

  it('nombra el enebro introducido porque es el que hay que evitar', () => {
    // Es la única ficha del catálogo donde una especie de la lista está para
    // no plantarla: el cedro rojo del este hibrida con el endémico y el
    // material de plantación sin procedencia mete el híbrido. Si el nombre
    // sale de la lista, el aviso de la aptitud queda sin sujeto.
    const introducido = BERMUDA.especies.find((e) =>
      e.includes('Juniperus virginiana'));
    expect(introducido).toContain('introducido');
    expect(introducido).toContain('hibridante');
  });

  it('el techo de reserva es 30 en el catálogo entero', () => {
    // La red que faltaba. El it equivalente de fichasDeltaNigerYSudd mira sólo
    // África y Globales, así que una ficha de cualquiera de los otros once
    // bloques podía pasarse del techo sin que nada lo viera. Bermuda entró al
    // techo desde América y lo confirmó: ese it no se movió.
    //
    // Desde el 21/12/2026 esta red ya no vigila un número provisorio: Jonatan
    // decidió que el techo se queda en 30 y que no hay «proteger urgente». Así
    // que un 35 acá no es una ficha que se adelantó a una discusión abierta,
    // es una ficha que se salió de la escala. Ese día las que llegaban al techo
    // eran 31 en el catálogo entero, y el número no se fija en una aserción a
    // propósito: va a crecer en cada lote y lo que importa es el tope, no el
    // recuento.
    const todas = Object.values({
      ...BIOMAS, ...BIOMAS_REGIONALES, ...BIOMAS_GLOBALES,
    }) as BiomaFicha[];
    const reservas = todas.flatMap((f) =>
      (f.aptitud ?? []).filter((a) => a.uso === 'reserva').map((a) => a.delta));
    expect(reservas.length).toBeGreaterThan(20);
    expect(Math.max(...reservas)).toBe(30);
    expect(delta(BERMUDA, 'reserva')).toBe(30);
    // Y que ninguna ficha del catálogo entero baje de cero: una reserva
    // negativa diría que conviene no proteger. El piso es 0 y lo tiene una
    // sola, el delta del Nilo, donde el 0 es deliberado y lleva su razón: no
    // hay costra de desierto que cuidar, pero sí una lámina de lavado.
    expect(Math.min(...reservas)).toBeGreaterThanOrEqual(0);
  });

  it('cada razón explica, y ninguna se queda en el adjetivo', () => {
    for (const a of BERMUDA.aptitud ?? []) {
      expect(a.razon.length, a.uso).toBeGreaterThan(200);
    }
  });

  it('las fuentes son siete, todas https y sin Markdown en el texto', () => {
    expect(BERMUDA.fuentes.length).toBeGreaterThanOrEqual(7);
    for (const f of BERMUDA.fuentes) {
      expect(f.url, f.label).toMatch(/^https:\/\//);
      expect(f.label.length, f.url).toBeGreaterThan(10);
    }
    // La norma legal y la fuente botánica son las dos que este lote sumó por
    // haberlas leído enteras; el lote anterior no tuvo ninguna primaria.
    const labels = BERMUDA.fuentes.map((f) => f.label).join(' | ');
    expect(labels).toContain('Water Storage');
    expect(labels).toContain('Juniperus bermudiana');
    const todo = [BERMUDA.resumen, BERMUDA.vegetacion, BERMUDA.fauna,
      BERMUDA.suelos, ...(BERMUDA.aptitud ?? []).map((a) => a.razon)].join(' ');
    expect(todo).not.toContain('**');
    expect(todo).not.toContain('](');
  });

  it('los saberes van vacíos, como en todo el bloque de América', () => {
    expect(BERMUDA.saberes).toEqual([]);
  });

  it('tiene cultivos y no está en SIN_CULTIVOS: acá sí se cultiva', () => {
    // A diferencia de los dieciocho manglares, Bermuda no es un sitio donde el
    // cultivo «no corresponde»: no hay estación muerta y el territorio está
    // habitado y trabajado hace cuatro siglos. Lo que limita no es la aptitud
    // del lugar sino el agua potable y la superficie, y eso se dice en las
    // razones, no sacándole los cultivos.
    expect(BERMUDA.cultivos).toBeDefined();
    expect(BERMUDA.cultivos?.length).toBeGreaterThan(0);
    expect(BERMUDA.cultivos).toContain('cebolla');
  });
});

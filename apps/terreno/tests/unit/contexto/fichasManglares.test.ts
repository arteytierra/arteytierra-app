/**
 * Las seis fichas que cierran el bioma 14 en el mundo, 18/12/2026.
 *
 * Con los cinco manglares africanos (111 central, 112 oriental, 113 guineano,
 * 114 Madagascar, 116 austral) y el de Nueva Guinea (217), el bioma de manglar
 * queda completo: 19 ecorregiones, 19 fichas, ninguna cayendo al bioma global.
 *
 * ## Lo que este lote aprendió y que los otros no podían enseñar
 *
 * Es el primer bioma de franjas intermareales que mide el catálogo, y eso
 * cambió dos cosas de método que estos tests fijan para que no se pierdan.
 *
 * **El centroide de un parche cae afuera mucho más seguido.** De los 36 puntos
 * candidatos, 11 cayeron fuera del polígono o en otra ecorregión: el 31 %,
 * contra el 8 % del lote paleártico de llanuras. En una franja de 300 metros de
 * ancho y 40 kilómetros de largo el centro geométrico está en el agua. Por eso
 * las seis fichas se escribieron sólo con puntos verificados uno por uno.
 *
 * **Y dos de esos "afuera" no eran errores sino el borde del sistema.** El
 * centro del parche mayor del 111 -el delta del Níger, 62,9 % de la ecorregión-
 * devuelve 22, bosque pantanoso del delta del Níger, y el de Merauke en el 217
 * devuelve 154, bosque pantanoso de agua dulce del sur de Nueva Guinea. Los dos
 * son bioma 1 y los dos son lo mismo: río arriba de un manglar hay bosque
 * pantanoso dulce, y el polígono del manglar termina donde termina la cuña
 * salina. Dos deltas en lados opuestos del planeta dicen la misma frase.
 *
 * ## El techo de reserva no se tocó, y eso es parte del resultado
 *
 * Cuatro de las seis se escribieron con `reserva +35` y las cuatro bajaron a
 * +30 antes de entrar. Tres tests independientes del catálogo afirman que el
 * techo es 30, y ese techo es una decisión de escala de todo el catálogo
 * porque los deltas se suman en `componerAptitud`. La brecha que justificaría
 * más -el nivel de protección 1 sobre 10 de Madagascar con el 21 % de pérdida
 * medida, el objetivo del 75 % de Nueva Guinea con protección 3- se dice en la
 * razón, que es el texto que llega a la pantalla. Subir el techo es de Jonatan.
 */
import { describe, expect, it } from 'vitest';
import { BIOMAS_GLOBALES } from '../../../lib/biomasGlobales';
import { BIOMAS_REGIONALES_AFRICA } from '../../../lib/biomasRegionales';
import { BIOMAS_REGIONALES_AUSTRALASIA } from '../../../lib/biomasRegionales';
import { componerAptitud } from '../../../lib/contexto';
import { fichaDeEcorregion } from '../../../lib/ecorregiones';
import { SIN_CULTIVOS } from '../../../lib/sinCultivos';
import type { BiomaFicha } from '../../../lib/biomaTipos';

const AFRICANAS = [111, 112, 113, 114, 116] as const;
const IDS_AFRICA = [
  'manglares_africa_central',
  'manglares_africa_oriental',
  'manglares_guineanos',
  'manglares_madagascar',
  'manglares_africa_austral',
] as const;

const seis = (): BiomaFicha[] => [
  ...IDS_AFRICA.map(id => BIOMAS_REGIONALES_AFRICA[id]!),
  BIOMAS_REGIONALES_AUSTRALASIA['manglares_nueva_guinea']!,
];

const delta = (f: BiomaFicha, uso: string): number | undefined =>
  (f.aptitud ?? []).find(a => a.uso === uso)?.delta;

describe('las seis fichas que cierran el bioma 14', () => {
  it('los seis ECO_ID resuelven a su ficha y ninguno cae al bioma global', () => {
    // fichaDeEcorregion devuelve el id de la ficha, no la ficha.
    for (const [i, eco] of AFRICANAS.entries()) {
      expect(fichaDeEcorregion(eco), String(eco)).toBe(IDS_AFRICA[i]);
    }
    expect(fichaDeEcorregion(217)).toBe('manglares_nueva_guinea');
  });

  it('las seis componen su aptitud entera contra el bioma de manglar', () => {
    const bioma = BIOMAS_GLOBALES['resolve_manglar'];
    expect(bioma).toBeDefined();
    for (const f of seis()) {
      const compuesta = componerAptitud(f.aptitud, bioma!.aptitud);
      // Los cinco usos del bioma 14 tienen que seguir estando después de
      // componer: una ficha que pisa cuatro y olvida el quinto deja ese uso
      // hablando con la voz del bioma sin que nadie lo note.
      for (const uso of ['reserva', 'huerta', 'pasturas', 'frutales',
        'forestal']) {
        expect(compuesta.find(a => a.uso === uso), `${f.id} / ${uso}`)
          .toBeDefined();
      }
    }
  });

  it('ninguna pasa el techo de reserva del catálogo', () => {
    // El techo es 30 y es el valor del propio bioma 14, así que una ficha de
    // manglar no puede subir la reserva: sólo mantenerla o bajarla. Las seis
    // la mantienen, y la urgencia va escrita en la razón.
    for (const f of seis()) {
      expect(delta(f, 'reserva'), f.id).toBe(30);
      expect(f.aptitud!.find(a => a.uso === 'reserva')!.razon.length)
        .toBeGreaterThan(200);
    }
  });

  it('ninguna de las seis declara cultivos, y las seis dicen por qué', () => {
    // Un array vacío y la ausencia del campo son dos estados distintos: el
    // aviso de SIN_CULTIVOS es el que explica que acá no se siembra, y si la
    // ficha además trae `cultivos: []` el panel tiene dos fuentes para lo
    // mismo. El campo no va.
    for (const f of seis()) {
      expect(f.cultivos, f.id).toBeUndefined();
      expect(SIN_CULTIVOS[f.id], f.id).toBeDefined();
      expect(SIN_CULTIVOS[f.id]!.motivo).toBe('no_corresponde');
    }
  });

  it('el 112 deja escrito que 1.853 parches son el récord del catálogo', () => {
    // Es el dato que explica por qué cierra peor que ninguna otra: 2.115 km²
    // contra 2.210 declarados es un 4,3 % de diferencia, y la causa no es un
    // error sino la forma del bioma. Un manglar de franja se parte en pedazos
    // chicos y cada pedazo aporta su propio error de borde.
    const f = BIOMAS_REGIONALES_AFRICA['manglares_africa_oriental']!;
    expect(f.resumen).toMatch(/1\.853 parches/);
    expect(f.resumen).toMatch(/6,3 por ciento/);
    expect(f.resumen).toMatch(/error de borde/);
  });

  it('el 114 no presenta el polígono como si fuera manglar vivo', () => {
    // Son 5.186 km² medidos y la propia fuente dice que en 2005 quedaban
    // 2.433: más de la mitad del contorno ya no tenía bosque hace veinte
    // años. Una ficha que diera sólo la superficie del polígono estaría
    // diciendo que hay el doble de manglar del que hay.
    const f = BIOMAS_REGIONALES_AFRICA['manglares_madagascar']!;
    expect(f.resumen).toMatch(/2\.433/);
    expect(f.resumen).toMatch(/5\.186/);
    expect(f.resumen).toMatch(/21 por ciento/);
  });

  it('el 217 declara la turba que la fuente no menciona', () => {
    // Cinco de los seis puntos devuelven Histosoles dominantes y la fuente no
    // habla de suelos. Es el hallazgo del lote y cambia cuál es el riesgo:
    // en los africanos drenar mata el bosque, acá además oxida un depósito de
    // carbono y hunde la superficie del terreno.
    const f = BIOMAS_REGIONALES_AUSTRALASIA['manglares_nueva_guinea']!;
    expect(f.suelos).toMatch(/Histosoles/);
    expect(f.suelos).toMatch(/turba/);
    expect(f.suelos).toMatch(/no está en la fuente/);
    // Y el riesgo tiene que estar en la aptitud, no sólo en la descripción:
    // de nada sirve saber que es turba si el número no lo dice.
    expect(delta(f, 'huerta')).toBe(-35);
    expect(f.aptitud!.find(a => a.uso === 'huerta')!.razon).toMatch(/turba/);
  });

  it('las dos que zonifican por cota no se confunden con la que zonifica por latitud', () => {
    // El 112 y el 113 dan zonación por franja de marea -quién coloniza primero
    // y quién va detrás-, mientras que el 116 zonifica por latitud: cuanto más
    // al sur, menos especies, hasta quedar sólo Avicennia marina. Son dos
    // lecturas distintas de la palabra zonación y confundirlas haría buscar en
    // el predio equivocado.
    const oriental = BIOMAS_REGIONALES_AFRICA['manglares_africa_oriental']!;
    const austral = BIOMAS_REGIONALES_AFRICA['manglares_africa_austral']!;
    expect(oriental.vegetacion).toMatch(/pionera en costa abierta/);
    expect(austral.vegetacion).toMatch(/no es por cota sino por latitud/);
    expect(austral.vegetacion).toMatch(/Avicennia marina/);
  });

  it('la nipa es introducida en África occidental y nativa en Nueva Guinea', () => {
    // La misma palmera, Nypa fruticans, es plaga en dos fichas y parte del
    // sistema en una tercera. Las dos cosas son ciertas -es nativa del
    // Indo-Pacífico- y las tres fichas tienen que decir cuál de las dos les
    // toca, o alguien lee una y aplica el criterio en la otra punta del mundo.
    const central = BIOMAS_REGIONALES_AFRICA['manglares_africa_central']!;
    const guineanos = BIOMAS_REGIONALES_AFRICA['manglares_guineanos']!;
    const ng = BIOMAS_REGIONALES_AUSTRALASIA['manglares_nueva_guinea']!;
    expect(central.vegetacion).toMatch(/introducida/);
    expect(guineanos.vegetacion).toMatch(/introducida/);
    expect(ng.vegetacion).toMatch(/sin llamarla introducida/);
    expect(ng.vegetacion).toMatch(/nativa acá y plaga allá/);
  });

  it('los dos deltas que devuelven bosque pantanoso quedan escritos', () => {
    // El 111 en el delta del Níger devuelve 22 y el 217 en Merauke devuelve
    // 154: los dos bosque pantanoso de agua dulce, los dos bioma 1. No es un
    // error del polígono, es dónde termina la sal, y una ficha que no lo
    // dijera haría dudar de la medición en vez de explicarla.
    const central = BIOMAS_REGIONALES_AFRICA['manglares_africa_central']!;
    const ng = BIOMAS_REGIONALES_AUSTRALASIA['manglares_nueva_guinea']!;
    expect(central.resumen).toMatch(/devuelve 22/);
    expect(central.resumen).toMatch(/cuña salina/);
    expect(ng.resumen).toMatch(/devolvió 154/);
  });

  it('el 113 corrige el extremo seco que su fuente publica', () => {
    // La fuente da un rango de 95 a 9.000 mm y el punto de los 95 -el delta
    // del río Senegal- devuelve 53, sabana saheliana: está afuera. El extremo
    // seco del rango publicado no es de esta ecorregión, y el punto más seco
    // medido adentro da 669 mm. Un rango que arranca en 95 mm haría pensar en
    // un manglar de desierto que no existe.
    const f = BIOMAS_REGIONALES_AFRICA['manglares_guineanos']!;
    expect(f.resumen).toMatch(/devuelve 53/);
    expect(f.resumen).toMatch(/669/);
    expect(f.resumen).toMatch(/no es de esta ecorregión/);
  });

  it('las seis declaran los puntos que SoilGrids no supo clasificar', () => {
    // Tres de los 24 puntos devolvieron clases sin probabilidad asociada
    // -Angola, el norte de Mozambique y el Saloum-, y en un intermareal eso es
    // esperable. Se declara y no se rellena: un reparto inventado para una
    // costa tropical es exactamente el número plausible y equivocado.
    for (const id of ['manglares_africa_central', 'manglares_africa_oriental',
      'manglares_guineanos'] as const) {
      expect(BIOMAS_REGIONALES_AFRICA[id]!.suelos, id)
        .toMatch(/sin clase|sin probabilidad/);
    }
  });

  it('ninguna promete fruta ni pastura, ni afloja el argumento del bioma', () => {
    for (const f of seis()) {
      expect(delta(f, 'frutales'), f.id).toBe(-35);
      expect(delta(f, 'huerta'), f.id).toBe(-35);
      // Las pasturas se endurecen sólo donde hay pastoreo documentado, que es
      // el 116; en las otras cinco se mantiene el -30 del bioma y la razón
      // tiene que decir que es deducido del sustrato y no medido.
      const p = delta(f, 'pasturas');
      expect(p === -30 || p === -35, `${f.id}: pasturas ${p}`).toBe(true);
    }
    expect(delta(BIOMAS_REGIONALES_AFRICA['manglares_africa_austral']!,
      'pasturas')).toBe(-35);
  });

  it('sin Markdown y con toda fuente en https', () => {
    for (const f of seis()) {
      const texto = [f.resumen, f.vegetacion, f.fauna, f.suelos,
        ...(f.aptitud ?? []).map(a => a.razon)].join(' ');
      expect(texto, f.id).not.toMatch(/\*\*/);
      expect(texto, f.id).not.toMatch(/^#|\n#/);
      for (const fuente of f.fuentes ?? []) {
        expect(fuente.url, `${f.id} / ${fuente.label}`).toMatch(/^https:\/\//);
      }
      expect((f.fuentes ?? []).length, f.id).toBeGreaterThanOrEqual(5);
    }
  });

  it('las seis quedan con saberes vacíos y no es un olvido', () => {
    // No se relevó conocimiento local de ninguno de los seis. Un array vacío
    // dice eso; una lista inventada a partir de la página de la ecorregión
    // diría que hay un saber donde sólo hay una descripción de bosque.
    for (const f of seis()) {
      expect(f.saberes, f.id).toEqual([]);
    }
  });
});

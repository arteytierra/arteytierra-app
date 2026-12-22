import { describe, expect, it } from 'vitest';

import { BIOMAS_GLOBALES } from '../../../lib/biomasGlobales';
import { BIOMAS_REGIONALES_AFRICA } from '../../../lib/biomasRegionales';
import { componerAptitud } from '../../../lib/contexto';
import { fichaDeEcorregion } from '../../../lib/ecorregiones';
import { prodForrajera } from '../../../lib/produccion';
import { sinCultivosDeFicha } from '../../../lib/sinCultivos';
import type { BiomaFicha, ModificadorAptitud } from '../../../lib/biomaTipos';

/**
 * El bushveld central (ECO_ID 38), cuarta ficha del reino afrotropical y la
 * primera con mediciones propias adentro del polígono: tres, las tres
 * verificadas contra RESOLVE sobre la coordenada que publica cada fuente.
 *
 * Es la segunda seguida que conserva el número del bioma y le cambia la razón,
 * y conviene que esté escrito por qué no es el mismo movimiento que el mopane.
 * En el mopane la razón del bioma era **falsa**: dice «es un bioma de gramíneas
 * y pastoreo» y ahí las gramíneas están casi ausentes. Acá la razón del bioma es
 * **verdadera y está incompleta**: esta es la sabana arquetípica sobre la que
 * está escrito ese +20, el pastoreo sí es el uso nativo y es el uso dominante
 * publicado. Lo que falta es la magnitud, y la magnitud es lo que desmiente a la
 * propia app: `prodForrajera` da 3.000 kg MS/ha/año para los 645 mm de Towoomba,
 * donde hay 1.370 medidos sobre 27 temporadas.
 *
 * Los cinco riesgos que estos tests fijan, porque son lo que se vuelve a perder:
 *
 * 1. **Que alguien complete la ficha leyendo One Earth.** La página del Central
 *    Bushveld abre diciendo que la ecorregión está dominada por rodales
 *    monoespecíficos de mopane, que es la descripción de las dos ecorregiones
 *    vecinas. La ficha declara el error y no usa esa frase; el test lo fija para
 *    que nadie «mejore» la ficha copiándola.
 * 2. **Que se agregue un modificador de huerta.** La ecorregión tiene dos suelos
 *    opuestos —la arcilla vértica fértil de los Springbok Flats y el arenal
 *    ácido con 85 % de arena y pH 5,2 de Nylsvley, a unos 150 km— y un delta
 *    único afirmaría sobre el predio algo que el predio contesta mejor, porque
 *    acequia le mide el suelo. La abstención es deliberada y el test la fija
 *    junto con su explicación.
 * 3. **Que alguien «limpie» el modificador de pasturas** por redundante, igual
 *    que en el mopane: el test exige delta igual al global y razón distinta.
 * 4. **Que la contradicción con el motor de forraje se pierda.** El test compara
 *    la escalera contra el dato medido, así que si alguien arregla
 *    `prodForrajera` el test falla y obliga a reescribir la razón de la ficha.
 * 5. **Que la lista de cultivos aparezca sin fuente, o con el motivo
 *    equivocado.** Acá hay agricultura documentada y buena —la fuente llama a
 *    esa arcilla ideal para cultivo—, así que el motivo no puede ser
 *    `otro_uso`: eso diría que la pregunta agrícola no corresponde, y
 *    corresponde.
 */

const SABANA = 'resolve_sabana_tropical';
const BUSHVELD = 'bushveld_central';

const ficha = () => BIOMAS_REGIONALES_AFRICA[BUSHVELD]!;

const buscar = (aptitud: ModificadorAptitud[], uso: ModificadorAptitud['uso']) =>
  aptitud.find((m) => m.uso === uso);

const global = (uso: ModificadorAptitud['uso']) =>
  buscar(BIOMAS_GLOBALES[SABANA]!.aptitud!, uso);

const efectiva = () => componerAptitud(ficha().aptitud, BIOMAS_GLOBALES[SABANA]?.aptitud);

const textos = (f: BiomaFicha) => [
  f.resumen, f.vegetacion, f.fauna, f.suelos,
  ...(f.aptitud ?? []).map((a) => a.razon),
];

describe('la ficha del bushveld central', () => {
  it('cubre el ECO_ID 38 y declara su id', () => {
    expect(fichaDeEcorregion(38)).toBe(BUSHVELD);
    expect(ficha().id).toBe(BUSHVELD);
    expect(ficha().nombre).toBe('Bushveld central');
  });

  it('no le atribuye saberes a ninguna cultura', () => {
    // Lo mismo que las otras tres del reino: no se relevó capa de saberes para
    // África y atribuir a esta escala sería inventar.
    expect(ficha().saberes).toEqual([]);
  });

  it('declara que su propia fuente le atribuye el mopane, y no usa esa frase', () => {
    // El reparo tiene que estar escrito en la ficha, no sólo en el commit: es lo
    // único que evita que alguien la «complete» con la página de One Earth.
    expect(ficha().vegetacion).toMatch(/monoespec[ií]ficos de mopane/i);
    expect(ficha().vegetacion).toMatch(/no se usa ac[áa]/i);
    // Y lo que sí es del bushveld, que es con lo que se reemplazó.
    expect(ficha().vegetacion).toMatch(/Terminalia sericea/);
    expect(ficha().vegetacion).toMatch(/Burkea africana/);
  });

  it('conserva el +20 de pasturas del bioma y le cambia la razón', () => {
    const regional = buscar(ficha().aptitud!, 'pasturas');
    expect(regional?.delta).toBe(20);
    expect(global('pasturas')?.delta).toBe(20);
    // El mismo número, y por eso el riesgo de que alguien lo borre.
    expect(regional?.razon).not.toBe(global('pasturas')?.razon);
    // La razón nueva dice que la del bioma no es falsa, que es lo que la
    // distingue del caso del mopane.
    expect(regional?.razon).toMatch(/tampoco es falsa/i);
    expect(regional?.razon).toMatch(/no dice es cu[áa]nto/i);
    expect(efectiva().find((m) => m.uso === 'pasturas')?.delta).toBe(20);
  });

  it('la razón de pasturas nombra las tres mediciones, con sitio y cifra', () => {
    const razon = buscar(ficha().aptitud!, 'pasturas')!.razon;
    // La carga publicada, que es lo que el encargo del reino pedía: Mara.
    expect(razon).toMatch(/Mara/);
    expect(razon).toMatch(/10 hect[áa]reas por unidad animal/);
    expect(razon).toMatch(/452,25/);
    // La producción medida, que ya estaba en forrajeMedido.ts: Towoomba.
    expect(razon).toMatch(/Towoomba/);
    expect(razon).toMatch(/1\.370 kilos/);
    expect(razon).toMatch(/27 temporadas/);
    // Y su reparo, porque el sitio está desmontado desde 1949.
    expect(razon).toMatch(/desmontado/i);
    // El reparto entre lo que crece y lo que se come: Nylsvley.
    expect(razon).toMatch(/Nylsvley/);
    expect(razon).toMatch(/76 gramos por metro cuadrado/);
    expect(razon).toMatch(/482/);
    expect(razon).toMatch(/951/);
    // Lo que la propia fuente avisa de esas tres cifras, y que es la razón por
    // la que ninguna se monta como «la» producción de la sabana.
    expect(razon).toMatch(/no se restan entre s[ií]/i);
    expect(razon).toMatch(/m[ée]todos distintos/i);
  });

  it('dice que el forraje que calcula la app contradice lo medido acá', () => {
    const razon = buscar(ficha().aptitud!, 'pasturas')!.razon;
    // La escalera, tal como está hoy. Si alguien la corrige, este test falla y
    // obliga a reescribir la razón en vez de dejarla desactualizada.
    expect(prodForrajera(645)).toBe(3000);
    expect(prodForrajera(452)).toBe(1500);
    expect(razon).toMatch(/3\.000 kilos/);
    expect(razon).toMatch(/1\.500 para los 452/);
    // Las dos cosas que el usuario necesita saber de esa contradicción.
    expect(razon).toMatch(/6 hect[áa]reas por animal/);
    expect(razon).toMatch(/lado peligroso/i);
    // Y que la cuenta que las compara es una composición propia y no un
    // resultado publicado: la misma honestidad que el archivo usa en el miombo.
    expect(razon).toMatch(/composici[óo]n m[ií]a/i);
  });

  it('no declara modificador de huerta, y dice por qué', () => {
    // La abstención es el contenido, no un olvido: dos suelos opuestos adentro
    // del mismo polígono. El bioma global tampoco nombra la huerta, así que
    // omitirlo deja la huerta sin modificador, que es lo correcto.
    expect(buscar(ficha().aptitud!, 'huerta')).toBeUndefined();
    expect(global('huerta')).toBeUndefined();
    expect(efectiva().some((m) => m.uso === 'huerta')).toBe(false);
    // Y la explicación, con los dos suelos y sus números.
    expect(ficha().suelos).toMatch(/no declara ning[úu]n modificador de huerta/i);
    expect(ficha().suelos).toMatch(/v[ée]rtica negra o roja derivada de basalto/i);
    expect(ficha().suelos).toMatch(/ustoxic quartzipsamment/i);
    expect(ficha().suelos).toMatch(/pH es 5,2/);
    expect(ficha().suelos).toMatch(/SoilGrids/);
  });

  it('conserva el −10 de forestal y lo funda en la invasión leñosa', () => {
    const regional = buscar(ficha().aptitud!, 'forestal');
    expect(regional?.delta).toBe(-10);
    expect(global('forestal')?.delta).toBe(-10);
    expect(regional?.razon).not.toBe(global('forestal')?.razon);
    // El argumento propio de esta ecorregión: el fuego es la herramienta y lo
    // que sobra son leñosas, no lo que falta.
    expect(regional?.razon).toMatch(/fuegos intencionales son esenciales/i);
    expect(regional?.razon).toMatch(/invasi[óo]n de le[ñn]osas/i);
    expect(regional?.razon).toMatch(/sobran/);
    // Y por qué no baja más de −10: la magnitud no se verificó en el primario.
    expect(regional?.razon).toMatch(/otros tipos de veld/i);
  });

  it('la regla del número no participa: el reparto de suelo no se extrajo', () => {
    expect(ficha().suelos).toMatch(/se abstiene/i);
    expect(ficha().suelos).toMatch(/HWSD v2/);
    // Ningún delta de la ficha es múltiplo de la regla por casualidad: los dos
    // que hay son los del bioma, conservados.
    for (const m of ficha().aptitud!) {
      expect(Math.abs(m.delta), m.uso).toBe(Math.abs(global(m.uso)!.delta));
    }
  });

  it('declara por qué no trae cultivos, y el motivo no es otro_uso', () => {
    expect(ficha().cultivos).toBeUndefined();
    const sin = sinCultivosDeFicha(BUSHVELD);
    // `otro_uso` diría que la pregunta agrícola no corresponde acá, y acá hay
    // agricultura documentada sobre el mejor suelo de la ecorregión.
    expect(sin?.motivo).toBe('sin_curar');
    expect(sin?.uso).toBeNull();
    expect(sin?.detalle).toMatch(/Springbok Flats/);
    expect(sin?.detalle).toMatch(/ideal para cultivo/i);
    // Y el aviso de que la lista gruesa no distingue cuál de los dos suelos
    // tiene el predio, que es el riesgo propio de esta ecorregión.
    expect(sin?.detalle).toMatch(/dos suelos opuestos/i);
  });

  it('especies es flora nativa y nada más', () => {
    // Las ocho son plantas: la fauna de la ficha vive en `fauna`, aunque el
    // emoji sea una jirafa y media ficha hable de ganado y de caza.
    expect(ficha().especies).toHaveLength(8);
    for (const e of ficha().especies) {
      expect(e, e).not.toMatch(/jirafa|cebra|leopardo|rinoceronte|topo|gecko/i);
    }
    expect(ficha().especies.join(' | ')).toMatch(/Hyparrhenia filipendula/);
  });

  it('ningún texto de la ficha lleva Markdown', () => {
    // Los textos se imprimen tal cual. En el mopane entraron tres negritas y
    // las cazó el test global; acá queda fijado también en la ficha.
    for (const t of textos(ficha())) {
      expect(t, t.slice(0, 40)).not.toMatch(/[*`]/);
    }
  });
});

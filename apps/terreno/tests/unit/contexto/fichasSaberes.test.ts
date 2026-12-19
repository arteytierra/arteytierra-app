import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';
import type { BiomaFicha } from '@/lib/biomaTipos';
import { BIOMAS_REGIONALES, BIOMAS_REGIONALES_CURADAS } from '@/lib/biomasRegionales';
import { BIOMAS_REGIONALES_AMERICA } from '@/lib/biomasRegionalesAmerica';
import { BIOMAS_REGIONALES_CANADA } from '@/lib/biomasRegionalesCanada';
import { BIOMAS_REGIONALES_EUROPA } from '@/lib/biomasRegionalesEuropa';
import { BIOMAS_REGIONALES_EUROPA_UE } from '@/lib/biomasRegionalesEuropaUE';
import { BIOMAS_REGIONALES_MEDIO_ORIENTE } from '@/lib/biomasRegionalesMedioOriente';
import { BIOMAS_REGIONALES_NORTE_AFRICA } from '@/lib/biomasRegionalesNorteAfrica';
import { BIOMAS_REGIONALES_SUDAMERICA } from '@/lib/biomasRegionalesSudamerica';

/*
 * Por qué la sección de saberes del panel de contexto casi nunca tiene nada.
 *
 * No es que falte cargarlos. Los catálogos generados desde los paquetes de
 * investigación no le atribuyen prácticas a ninguna cultura, porque a escala de
 * ecorregión eso sería inventar: una ecorregión abarca muchos pueblos y ninguno
 * la ocupa entera. Los saberes que sí se afirman viven en `lib/saberes.ts`, se
 * activan por polígono y pasan una compuerta de ocho condiciones.
 *
 * Este test fija ese criterio para que una regeneración futura no empiece a
 * llenar el campo sin que nadie lo decida. Si un día hay que llenarlo, que sea
 * cambiando este test a propósito y no descubriéndolo en producción.
 */

const GENERADOS: Record<string, Record<string, BiomaFicha>> = {
  'América': BIOMAS_REGIONALES_AMERICA,
  'Canadá': BIOMAS_REGIONALES_CANADA,
  'Europa': BIOMAS_REGIONALES_EUROPA,
  'Europa UE': BIOMAS_REGIONALES_EUROPA_UE,
  'Medio Oriente': BIOMAS_REGIONALES_MEDIO_ORIENTE,
  'Norte de África': BIOMAS_REGIONALES_NORTE_AFRICA,
  'Sudamérica': BIOMAS_REGIONALES_SUDAMERICA,
};

describe('los saberes de las fichas', () => {
  it('ningún catálogo generado le atribuye una práctica a una cultura', () => {
    for (const [bloque, catalogo] of Object.entries(GENERADOS)) {
      const conSaberes = Object.values(catalogo).filter((f) => f.saberes.length > 0);
      expect(conSaberes.map((f) => f.id), bloque).toEqual([]);
    }
  });

  it('las 22 fichas argentinas escritas a mano sí los traen', () => {
    // Son anteriores al criterio y se conservan: están escritas para un
    // territorio concreto, no para una ecorregión entera.
    const fichas = Object.values(BIOMAS_REGIONALES_CURADAS);
    expect(fichas.length).toBe(22);
    expect(fichas.every((f) => f.saberes.length > 0)).toBe(true);
  });

  it('un saber de ficha nombra a quién pertenece y qué hace', () => {
    for (const ficha of Object.values(BIOMAS_REGIONALES_CURADAS)) {
      for (const saber of ficha.saberes) {
        expect(saber.cultura.trim().length, ficha.id).toBeGreaterThan(0);
        expect(saber.practicas.trim().length, ficha.id).toBeGreaterThan(0);
      }
    }
  });

  it('en total, 22 de 349 fichas regionales tienen saberes', () => {
    // El número importa porque explica lo que se ve: en casi cualquier predio
    // del mundo esa sección del panel no tiene contenido, y no es un error.
    // BIOMAS_REGIONALES ya es la unión de los doce bloques: las 22 a mano más
    // las 238 que no atribuyen saberes a nadie.
    //
    // Eran 256 hasta el 23/11/2026, cuando `california_klamath_sierra_valle` se
    // partió en las cinco ecorregiones que cubría. Las cinco nuevas también
    // llevan `saberes: []`, por el mismo motivo que las otras 237. Y el
    // 15/12/2026 entraron 44 de Indomalaya, también sin saberes. La del
    // 17/12/2026, el 76, es la primera del bioma 9 en África y
    // tampoco los trae: el material de los lozi de Barotse y de los
    // ila y tonga de las Kafue Flats existe y está publicado, pero
    // todavía no se curó para este catálogo. Lo mismo vale para las
    // cuatro fichas del bioma 9 que entraron después: los peul y bozo
    // del delta interior del Níger y los dinka, nuer y shilluk del
    // Sudd están nombrados en las fuentes y en el cuerpo de la ficha,
    // pero nombrar un pueblo no es curar su saber.
    //
    // Y hasta el 18/12/2026 el título de este test decía un número y la
    // aserción decía otro, con un desfasaje de uno arrastrado de un lote
    // anterior: el mismo número escrito en dos lugares se corrige en uno
    // y sigue mal en el otro.
    const todas = Object.values(BIOMAS_REGIONALES);
    expect(todas.length).toBe(349);
    expect(todas.filter((f) => f.saberes.length > 0).length).toBe(22);
  });
});

describe('la pestaña de saberes existe sólo si tiene algo adentro', () => {
  const panel = readFileSync(
    join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'components', 'ContextoPanel.tsx'),
    'utf8',
  );

  /**
   * Este test decía lo contrario hasta el 28/09/2026: que la sección tenía que
   * aparecer igual y explicar por qué no atribuye. La explicación era correcta
   * —un saber se atribuye con territorio, procedencia y acuerdo verificados— y
   * aun así estaba mal puesta: se abría en 188 de 210 fichas para no decir
   * nada. Jonatan lo pidió al revés, y tiene razón: «si no está el dato, que
   * directamente no aparezca esa parte». El porqué sigue escrito, en el código.
   */
  it('si no hay prácticas, ni saberes, ni territorio documentado, no hay pestaña', () => {
    expect(panel).toContain('const haySaberes = practicas.length > 0');
    expect(panel).toContain("(ficha?.saberes.length ?? 0) > 0");
    expect(panel).toContain('saberesTerritorio.length > 0');
    expect(panel).toContain("...(haySaberes ? [{ id: 'saberes'");
    // Y la sección de adentro tampoco tiene rama de consuelo.
    expect(panel).toContain('{ficha.saberes.length > 0 && <Seccion');
    expect(panel).not.toContain('Saberes atribuidos a una cultura');
  });

  it('no nombra un ecosistema mientras la ecorregión está en vuelo', () => {
    expect(panel).toContain('if (resolviendoEco)');
    expect(panel).toContain('Identificando la ecorregión');
  });
});

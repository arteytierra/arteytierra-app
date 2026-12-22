/**
 * Las diez fichas que cierran el bioma 2 en el mundo — 19/12/2026.
 *
 * RESOLVE tiene diez ecorregiones de bosque seco tropical y subtropical y
 * ninguna tenía ficha: tres afrotropicales (Cabo Verde, el oeste de Madagascar
 * y el bosque siempreverde zambeziano) y siete del Indo-Pacífico (Sondas
 * menores, Nueva Caledonia, Sumba, Timor y Wetar, Fiji, las Marianas y Yap).
 * Es el cuarto bioma completo, tras el 3, el 6 y el 14.
 *
 * ## El hallazgo central: tres de las diez no son bosque seco
 *
 * Murphy y Lugo (1986) acotan el bosque seco tropical entre 4 y 6 meses secos.
 * La física medida en 31 puntos verificados dentro de los polígonos dice que
 * tres entradas quedan afuera, y las dos puntas:
 *
 * - Cabo Verde (31) mide 241 a 342 mm con **once o doce** meses por debajo de
 *   60 mm. Es desierto, y la propia fuente lo dice sin decirlo: la vegetación
 *   original que describe es «savanna or steppe vegetation ... with an arid
 *   shrubland at higher altitudes», no bosque.
 * - Yap (638) mide 2.578 mm y **ningún** mes por debajo de 100. Es perhúmedo.
 * - Fiji (635) mide 1.779 y 1.904 mm con **un solo** mes por debajo de 60.
 *
 * Eso importa porque el bioma 2 reparte dos modificadores con razones escritas
 * sobre el arquetipo: `pasturas +10` «el pulso estacional favorece el pastoreo»
 * y `huerta −10` «sin riego o cosecha de agua, la huerta queda parada varios
 * meses del año». En Cabo Verde no hay pulso estacional, hay un año seco con un
 * repunte de tres meses; en Yap no hay ningún mes parado. Las dos frases son
 * números plausibles y equivocados en los extremos del bioma, y las tres fichas
 * los dan vuelta explicando por qué.
 *
 * ## Tres reparos de método que valen para el próximo lote
 *
 * 1. **El centroide de un polígono con forma de banda cae en lo que la banda
 *    rodea.** El parche que concentra el 90,5 % de Nueva Caledonia (164) tiene
 *    su centro geométrico en la cadena central, y ese punto devuelve el 146,
 *    selva húmeda, que es bioma 1. Se verificó con un control explícito.
 * 2. **Dos puntos de una isla chica pueden ser una sola medición de clima.**
 *    Los dos de Sumba (165) devuelven valores mensuales idénticos porque la
 *    celda de NASA POWER es de 0,5° × 0,625° y los dos caen adentro. Las
 *    alturas sí difieren, 295 y 639 m, porque vienen de un modelo de 30 m.
 * 3. **El centroide del parche mayor de las Sondas (163) cae en el mar**, en la
 *    bahía de Saleh de Sumbawa.
 *
 * ## Y dos cosas que la fuente publica y no cierran
 *
 * - **La superficie del 166 está 8,8 veces por encima del polígono**: declara
 *   29.602 miles de hectáreas (296.020 km²) contra 33.528 medidos, mientras las
 *   otras nueve cierran todas dentro del 1 % y la medición propia coincide con
 *   el campo `Shape__Area` del propio dataset dentro del 0,2 %. Es la segunda
 *   anomalía de superficie del catálogo tras el ECO_ID 718, que iba 7,4 veces
 *   para el otro lado. La regla que dejó aquél vale igual acá: la cifra
 *   publicada no es una verificación.
 * - **El Menabe no está en el «bosque seco caducifolio de Madagascar».**
 *   Kirindy, la avenida de los baobabs y Morondava devuelven el ECO_ID 100,
 *   bosques suculentos, que es bioma 13; y la propia fuente del 32 acota el
 *   bloque occidental «to Belo-sur-Tsiribihina ... in the south», al norte de
 *   los tres. Es el cuarto sitio emblemático del catálogo fuera de la
 *   ecorregión que lleva su fama, tras Nonsuch (325), el yaéré de Waza (72) y
 *   el delta del Níger (111).
 */
import { describe, expect, it } from 'vitest';

import type { BiomaFicha } from '@/lib/biomaTipos';
import { BIOMAS, componerAptitud, fichaPorId } from '@/lib/contexto';
// fichaDeEcorregion vive en lib/ecorregiones, no en lib/contexto.
import { fichaDeEcorregion } from '@/lib/ecorregiones';
import { BIOMAS_REGIONALES } from '@/lib/biomasRegionales';
import { BIOMAS_GLOBALES } from '@/lib/biomasGlobales';

// El bioma 2 es global y vive en BIOMAS_GLOBALES, no en BIOMAS.
const BIOMA2 = BIOMAS_GLOBALES.resolve_bosque_tropical_seco as BiomaFicha;

const TODAS = { ...BIOMAS, ...BIOMAS_REGIONALES, ...BIOMAS_GLOBALES };

/** ECO_ID → id de ficha, en el orden en que los publica RESOLVE. */
const LOTE: Array<[number, string]> = [
  [31, 'cabo_verde_bosque_seco'],
  [32, 'madagascar_bosque_seco_caducifolio'],
  [33, 'zambeziano_bosque_seco_siempreverde'],
  [163, 'sondas_menores_caducifolio'],
  [164, 'nueva_caledonia_bosque_seco'],
  [165, 'sumba_caducifolio'],
  [166, 'timor_wetar_caducifolio'],
  [635, 'fiji_bosque_seco'],
  [637, 'marianas_bosque_seco'],
  [638, 'yap_bosque_seco'],
];

/** Las tres que la física saca del rango publicado del bioma. */
const FUERA_DE_RANGO = ['cabo_verde_bosque_seco', 'fiji_bosque_seco', 'yap_bosque_seco'];

function ficha(id: string): BiomaFicha {
  const f = fichaPorId(id);
  expect(f, `falta la ficha ${id}`).toBeTruthy();
  return f as BiomaFicha;
}

/** El delta que la app va a imprimir: el regional PISA al del bioma. */
function compuesta(id: string): Record<string, number> {
  const salida: Record<string, number> = {};
  for (const a of componerAptitud(ficha(id).aptitud, BIOMA2.aptitud)) {
    salida[a.uso] = a.delta;
  }
  return salida;
}

describe('bioma 2 — las diez fichas de bosque seco tropical', () => {
  it('los diez ECO_ID resuelven a su ficha', () => {
    for (const [eco, id] of LOTE) {
      expect(fichaDeEcorregion(eco), `ECO_ID ${eco}`).toBe(id);
      expect(ficha(id).id).toBe(id);
    }
  });

  it('el bioma 2 queda completo: diez fichas y ninguna repetida', () => {
    const ids = new Set(LOTE.map(([, id]) => id));
    expect(ids.size).toBe(10);
  });

  it('el delta de una ficha pisa al del bioma: no se le suma', () => {
    // La red que falta si se supone aritmética de suma. El bioma pone
    // `huerta −10`; una ficha que declara `huerta 10` imprime 10, no 0.
    const r = componerAptitud(
      [{ uso: 'huerta', delta: 10, razon: 'prueba' }],
      BIOMA2.aptitud,
    );
    expect(r.find(a => a.uso === 'huerta')?.delta).toBe(10);
    // Y el uso que la ficha no nombra se hereda tal cual.
    expect(r.find(a => a.uso === 'pasturas')?.delta).toBe(10);
  });

  it('ninguna de las diez deja en pie el +10 de pasturas del bioma', () => {
    // El bioma premia el pastoreo por el pulso estacional. En las diez
    // entradas del bioma el pastoreo es, o bien imposible, o bien la causa
    // documentada de la pérdida; ninguna lo deja positivo.
    expect(BIOMA2.aptitud?.find(a => a.uso === 'pasturas')?.delta).toBe(10);
    for (const [, id] of LOTE) {
      expect(compuesta(id).pasturas, id).toBeLessThanOrEqual(0);
    }
  });

  it('las tres fuera de rango son las que más se alejan del bioma en huerta', () => {
    // El test que ata la física al número: las tres entradas cuya lluvia
    // medida queda fuera del rango de Murphy y Lugo son exactamente las tres
    // que más corrigen el −10 de huerta, y en las dos direcciones.
    const base = -10;
    for (const [, id] of LOTE) {
      const desvio = Math.abs(compuesta(id).huerta! - base);
      if (FUERA_DE_RANGO.includes(id)) expect(desvio, id).toBeGreaterThanOrEqual(15);
      else expect(desvio, id).toBeLessThanOrEqual(10);
    }
    // Y el signo: la desértica endurece, las dos húmedas dan vuelta.
    expect(compuesta('cabo_verde_bosque_seco').huerta).toBe(-25);
    expect(compuesta('fiji_bosque_seco').huerta).toBe(5);
    expect(compuesta('yap_bosque_seco').huerta).toBe(10);
  });

  it('las tres fuera de rango citan el rango publicado que las deja afuera', () => {
    for (const id of FUERA_DE_RANGO) {
      const f = ficha(id);
      const cita = f.fuentes?.some(x => /Murphy y Lugo/.test(x.label));
      expect(cita, `${id} tiene que citar a Murphy y Lugo`).toBe(true);
      expect(f.resumen, id).toMatch(/rango publicado|Murphy y Lugo/);
    }
  });

  it('Yap declara que no tiene ningún mes seco y por qué eso cambia la huerta', () => {
    const f = ficha('yap_bosque_seco');
    expect(f.resumen).toMatch(/2\.578/);
    expect(f.resumen).toMatch(/ningún mes por debajo de 100/);
    const huerta = f.aptitud?.find(a => a.uso === 'huerta');
    expect(huerta?.razon).toMatch(/No hay déficit hídrico/);
  });

  it('Cabo Verde declara que la vegetación original no era bosque', () => {
    const f = ficha('cabo_verde_bosque_seco');
    expect(f.resumen).toMatch(/savanna or steppe vegetation/);
    expect(f.resumen).toMatch(/doce/);
  });

  it('el 166 declara que la superficie publicada no describe el polígono', () => {
    // El mismo reparo que el ECO_ID 718, al revés: acá sobra en vez de faltar.
    const f = ficha('timor_wetar_caducifolio');
    expect(f.resumen).toMatch(/296\.020/);
    expect(f.resumen).toMatch(/8,8 veces/);
    expect(f.resumen).toMatch(/718/);
  });

  it('el 32 declara que el Menabe queda fuera de esta ecorregión', () => {
    const f = ficha('madagascar_bosque_seco_caducifolio');
    expect(f.resumen).toMatch(/Kirindy/);
    expect(f.resumen).toMatch(/ECO_ID 100/);
    expect(f.resumen).toMatch(/Belo-sur-Tsiribihina/);
  });

  it('el 164 declara el centroide que cae afuera y la protección que no mide bosque', () => {
    const f = ficha('nueva_caledonia_bosque_seco');
    expect(f.resumen).toMatch(/ECO_ID 146/);
    expect(f.resumen).toMatch(/less than two percent/);
    // Y la contradicción aparente queda explicada, no escondida.
    expect(f.resumen).toMatch(/no cuánto bosque queda/);
  });

  it('el 165 recoge la contracción de la estación húmeda sin usarla como número', () => {
    // La fuente la escribe en potencial («is believed»). La ficha la cita como
    // advertencia de dirección y dimensiona sobre lo medido.
    const f = ficha('sumba_caducifolio');
    expect(f.vegetacion).toMatch(/is believed to be contracted/);
    expect(f.vegetacion).toMatch(/en potencial y atribuida/);
    const huerta = f.aptitud?.find(a => a.uso === 'huerta');
    expect(huerta?.razon).toMatch(/[Nn]o se usa como número/);
  });

  it('las tres sin píxel de suelo lo declaran en vez de rellenarlo', () => {
    // SoilGrids no cubre Lombok, Rote ni Yap: el vacío se dice.
    for (const id of ['sondas_menores_caducifolio', 'timor_wetar_caducifolio', 'yap_bosque_seco']) {
      expect(ficha(id).suelos, id).toMatch(/no se rellena|sin dato|ningún dato/);
    }
  });

  it('Yap explica su nivel de protección 0 por la tenencia y no por desidia', () => {
    const f = ficha('yap_bosque_seco');
    expect(f.resumen).toMatch(/All land is traditionally owned/);
    const reserva = f.aptitud?.find(a => a.uso === 'reserva');
    expect(reserva?.razon).toMatch(/acuerdo comunitario/);
  });

  it('el techo de reserva del catálogo sigue siendo 30', () => {
    for (const f of Object.values(TODAS)) {
      for (const a of f.aptitud ?? []) {
        if (a.uso === 'reserva') expect(a.delta, f.id).toBeLessThanOrEqual(30);
      }
    }
    // Seis de estas diez llegan al techo, y las seis por motivos distintos.
    for (const id of ['madagascar_bosque_seco_caducifolio', 'zambeziano_bosque_seco_siempreverde',
      'nueva_caledonia_bosque_seco', 'fiji_bosque_seco', 'marianas_bosque_seco', 'yap_bosque_seco']) {
      expect(compuesta(id).reserva, id).toBe(30);
    }
  });

  it('las especies sin binomio no inventan binomio', () => {
    // Un paréntesis al final tiene que ser un binomio o un trinomio reales, o
    // «spp.» cuando la fuente no baja a especie.
    const ok = /\([A-Z][a-z]+ ([a-z-]+|spp\.)( [a-z-]+)?\)$/;
    for (const [, id] of LOTE) {
      for (const e of ficha(id).especies ?? []) {
        if (e.includes('(')) expect(e, `${id}: ${e}`).toMatch(ok);
      }
    }
  });

  it('cada ficha trae razones argumentadas, fuentes y saberes vacíos', () => {
    for (const [, id] of LOTE) {
      const f = ficha(id);
      expect(f.saberes, id).toEqual([]);
      expect((f.especies ?? []).length, id).toBeGreaterThan(3);
      expect((f.fuentes ?? []).length, id).toBeGreaterThanOrEqual(6);
      for (const x of f.fuentes ?? []) {
        expect(x.url, `${id}: ${x.label}`).toMatch(/^https:\/\//);
        // Sin Markdown en el rotulo: el parentesis de una cita bibliografica si va.
        expect(x.label, id).not.toMatch(/\]\(/);
      }
      for (const a of f.aptitud ?? []) {
        expect(a.razon.length, `${id} / ${a.uso}`).toBeGreaterThan(200);
      }
    }
  });
});

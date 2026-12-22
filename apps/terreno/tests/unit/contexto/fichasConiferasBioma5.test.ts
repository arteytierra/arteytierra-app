/**
 * Las cuatro coníferas de Asia interior del bioma 5, y lo que enseñaron.
 *
 * El bioma 5 de RESOLVE tiene 48 ecorregiones y las catorce que seguían sin
 * ficha son todas paleárticas y todas asiáticas. Estas cuatro —Altái (690),
 * Khangai (700), Sayán (707) y Tian Shan (709)— son las de Asia interior, y
 * las diez que faltan quedan listadas abajo para que el próximo lote no tenga
 * que volver a cruzar el dataset.
 *
 * Cuatro hallazgos que estas redes fijan:
 *
 * 1. **El bioma global está escrito sobre Cascadia.**
 *    `resolve_bosque_coniferas_templado` promete «buena disponibilidad de
 *    humedad» y suelos «ácidos con horizonte orgánico grueso», y da forestal
 *    +15 y huerta −12. Medido en los puntos interiores de estas cuatro: de 189
 *    a 482 milímetros al año, y primeros en el reparto de suelo Criosoles,
 *    Kastanozems, Chernozems y Calcisoles. Sólo el Sayán muestra el podzol que
 *    el bioma supone. Las cuatro pisan forestal, y ninguna se queda con el
 *    +15: esa herencia es la que convierte un bosque de estepa fría en un
 *    bosque de la costa del Pacífico.
 *
 * 2. **El centro geométrico de un parche puede no estar adentro.** En una
 *    ecorregión de piso altitudinal casi nunca lo está: el parche ruso del 690
 *    es un anillo alrededor de la pradera alpina del Altái y su centro
 *    devuelve 749, bioma 10; dos de los cuatro parches grandes del 709
 *    devuelven 740 y 767. Los puntos de estas cuatro se eligieron maximizando
 *    la distancia al contorno y los ocho dieron su propia ecorregión.
 *
 * 3. **Un nivel de protección de 7 sobre 10 que no cubre el bosque.** Las dos
 *    áreas protegidas más grandes que la fuente atribuye al Tian Shan caen,
 *    medidas contra el polígono, afuera: el centro de Tomur devuelve 767 y el
 *    de Aksu-Zhabagly, 730. De la primera la propia fuente dice que protege
 *    sobre todo roca y hielo, y de la segunda declara 131 km² cuando Protected
 *    Planet reporta 1.319. Es el mismo patrón que Zhalong en el 743.
 *
 * 4. **El 700 dejó de ser una excepción al 748.** Hasta este lote el 748 decía
 *    ser el único 10 sobre 10 del catálogo; el Khangai también lo es. Una
 *    afirmación de unicidad se vence sola cuando el catálogo crece, así que
 *    acá queda una red que la vigila.
 */
import { describe, expect, it } from 'vitest';

import { componerAptitud, fichaPorId } from '@/lib/contexto';
import { fichaDeEcorregion } from '@/lib/ecorregiones';
import { BIOMAS_GLOBALES } from '@/lib/biomasGlobales';
import { BIOMAS_REGIONALES_PALEARTICO_ASIA } from '@/lib/biomasRegionalesPalearticoAsia';
import type { BiomaFicha } from '@/lib/biomaTipos';

const ECO: Record<number, string> = {
  690: 'altai_bosque_estepa_montano',
  700: 'khangai_coniferas',
  707: 'sayan_coniferas_montano',
  709: 'tian_shan_coniferas_montano',
};

/** Las que siguen sin ficha en el bioma 5, todas Palearctic. */
const SIN_FICHA_EN_EL_MUNDO: Record<number, string> = {
  693: 'Da Hinggan-Dzhagdy Mountains conifer forests',
  694: 'East Afghan montane conifer forests',
  696: 'Helanshan montane conifer forests',
  697: 'Hengduan Mountains subalpine conifer forests',
  698: 'Hokkaido montane conifer forests',
  699: 'Honshu alpine conifer forests',
  702: 'Northeast Himalayan subalpine conifer forests',
  704: 'Nujiang Langcang Gorge alpine conifer and mixed forests',
  705: 'Qilian Mountains conifer forests',
  706: 'Qionglai-Minshan conifer forests',
};

const BIOMA5 = BIOMAS_GLOBALES.resolve_bosque_coniferas_templado as BiomaFicha;

function ficha(id: string): BiomaFicha {
  const f = fichaPorId(id);
  expect(f, `falta la ficha ${id}`).toBeTruthy();
  return f as BiomaFicha;
}

function compuesta(id: string): Record<string, number> {
  const salida: Record<string, number> = {};
  for (const a of componerAptitud(ficha(id).aptitud, BIOMA5.aptitud)) {
    salida[a.uso] = a.delta;
  }
  return salida;
}

function razon(id: string, uso: string): string {
  return ficha(id).aptitud?.find((a) => a.uso === uso)?.razon ?? '';
}

describe('las cuatro coníferas de Asia interior del bioma 5', () => {
  it('los cuatro ECO_ID resuelven a su ficha', () => {
    for (const [eco, id] of Object.entries(ECO)) {
      expect(fichaDeEcorregion(Number(eco)), `ECO_ID ${eco}`).toBe(id);
      expect(fichaPorId(id), `ficha ${id}`).toBeTruthy();
    }
  });

  it('el bioma 5 queda con diez faltantes y las diez son paleárticas', () => {
    // 48 ecorregiones en RESOLVE, 34 con ficha antes de este lote.
    expect(Object.keys(SIN_FICHA_EN_EL_MUNDO)).toHaveLength(10);
    for (const eco of Object.keys(SIN_FICHA_EN_EL_MUNDO)) {
      expect(fichaDeEcorregion(Number(eco)), `ECO_ID ${eco}`).toBeFalsy();
    }
  });

  // ── Hallazgo 1: el bioma global describe la costa del Pacífico ────────────
  it('ninguna de las cuatro se queda con el forestal +15 del bioma', () => {
    // El +15 del bioma se apoya en «mucha biomasa por hectárea», que es cierto
    // en Cascadia y no acá: 189 a 482 mm en los puntos interiores.
    expect(BIOMA5.aptitud?.find((a) => a.uso === 'forestal')?.delta).toBe(15);
    for (const id of Object.values(ECO)) {
      const f = compuesta(id);
      expect(f.forestal, `forestal de ${id}`).toBeLessThanOrEqual(5);
      expect(razon(id, 'forestal'), `razón forestal de ${id}`).not.toBe('');
    }
    // El Sayán es el único que lo deja positivo, y es el único con podzol y
    // con más de 900 mm en uno de sus parches.
    expect(compuesta(ECO[707] as string).forestal).toBe(5);
    expect(ficha(ECO[707] as string).suelos).toContain('Podzoles');
  });

  it('las cuatro publican la lluvia medida, que es la que contradice al bioma', () => {
    const esperado: Record<number, string[]> = {
      690: ['189', '481'],
      700: ['282'],
      707: ['482', '952'],
      709: ['189', '333'],
    };
    for (const [eco, cifras] of Object.entries(esperado)) {
      const s = ficha(ECO[Number(eco)] as string).suelos;
      for (const c of cifras) {
        expect(s, `ficha ${eco} sin la cifra ${c}`).toContain(c);
      }
    }
  });

  // ── Hallazgo 2: el centro del parche no está adentro ──────────────────────
  it('el 690 dice que su parche es un anillo y qué hay en el centro', () => {
    const f = ficha(ECO[690] as string);
    expect(f.resumen).toContain('749');
    expect(f.resumen).toContain('anillo');
    // Y que la superficie de los hoyos está medida, porque es lo que convierte
    // la observación en una cifra: 11.156 km² que no son de la ecorregión.
    expect(f.resumen).toContain('11.156');
  });

  // ── Hallazgo 3: la protección declarada del 709 no cubre el bosque ────────
  it('el 709 no repite el 7 sobre 10 sin decir qué protege', () => {
    const f = ficha(ECO[709] as string);
    expect(f.resumen).toContain('7 sobre 10');
    // Las dos áreas más grandes que la fuente le atribuye, medidas, afuera.
    expect(f.resumen).toContain('767');
    expect(f.resumen).toContain('730');
    // Y el cero perdido de la superficie de Aksu-Zhabagly.
    expect(f.resumen).toContain('131');
    expect(f.resumen).toContain('1.319');
    // La razón de reserva tiene que arrastrar la salvedad: si el 7 queda sin
    // contexto, el usuario lee «esto ya está protegido».
    expect(razon(ECO[709] as string, 'reserva')).toContain('no cubre');
  });

  it('el 707 afirma ser la mayor del bioma con la medición al lado', () => {
    // Una afirmación de superlativo sin número es una opinión.
    const r = ficha(ECO[707] as string).resumen;
    expect(r).toContain('359.444');
    expect(r).toContain('288.654');   // Rocosas del norte, la segunda
    expect(r).toContain('254.190');   // Da Hinggan, la tercera
  });

  // ── Hallazgo 4: la unicidad del 748 se venció ─────────────────────────────
  it('ninguna ficha de la tabla se declara el único 10 del catálogo', () => {
    const t = JSON.stringify(BIOMAS_REGIONALES_PALEARTICO_ASIA);
    expect(t).not.toContain('único 10');
    // Y las dos que comparten el máximo lo dicen: el Khangai y el mar Amarillo.
    expect(ficha(ECO[700] as string).resumen).toContain('10 sobre 10');
  });

  it('las cuatro citan GLO-30 y ninguna cita SRTM', () => {
    // La altura de este lote se midió con la cadena real de `lib/elevacion/`,
    // que arranca en Copernicus GLO-30. Citar SRTM acá sería repetir el error
    // de método que el lote del bioma 6 cometió y que se corrigió el
    // 20/12/2026: el relevamiento consultaba OpenTopoData directo, que no es
    // lo que la app consulta.
    for (const id of Object.values(ECO)) {
      const labels = ficha(id).fuentes.map((f) => f.label).join(' | ');
      expect(labels, `fuentes de ${id}`).toContain('GLO-30');
      expect(labels, `fuentes de ${id}`).not.toContain('SRTM');
      expect(labels, `fuentes de ${id}`).toContain('One Earth');
    }
  });

  it('las cuatro declaran cultivos, y el límite lo dice la aptitud', () => {
    // Ponerlas en SIN_CULTIVOS diría que acá no se cultiva nada, y es falso:
    // hay cebada y papa en los valles del Altái y del Sayán, y el Tian Shan es
    // de donde viene el manzano. El límite real se dice en huerta, que es
    // negativa en tres de las cuatro.
    for (const id of Object.values(ECO)) {
      expect(ficha(id).cultivos?.length, `cultivos de ${id}`)
        .toBeGreaterThan(0);
      expect(razon(id, 'huerta'), `razón huerta de ${id}`).not.toBe('');
    }
    for (const eco of [690, 700, 707]) {
      expect(compuesta(ECO[eco] as string).huerta, `huerta de ${eco}`)
        .toBeLessThan(-12);
    }
    // El Tian Shan es el único que afloja el castigo del bioma, y el motivo
    // está medido: 1.389 y 2.964 grados-día en sus parches bajos.
    expect(compuesta(ECO[709] as string).huerta).toBe(-10);
    expect(ficha(ECO[709] as string).suelos).toContain('2.964');
  });

  it('el Tian Shan sube frutales y cita de dónde viene el manzano', () => {
    // Es el único delta positivo de frutales del lote y no sale de la ficha de
    // la ecorregión: sale de la genética del manzano, así que va con cita.
    expect(compuesta(ECO[709] as string).frutales).toBe(5);
    const f = ficha(ECO[709] as string);
    expect(f.vegetacion).toContain('Malus sieversii');
    const labels = f.fuentes.map((x) => x.label).join(' | ');
    expect(labels).toContain('Cornille');
    expect(labels).toContain('Duan');
  });

  it('ninguna de las cuatro llega al techo de reserva', () => {
    // El techo del catálogo es +30 y ya lo comparten dieciséis fichas. Estas
    // cuatro tienen brechas de protección reales -el Sayán pide 51 % y está en
    // 4 sobre 10- y aun así ninguna necesita el techo: el Khangai está en 10
    // sobre 10 y sube sólo +15.
    for (const id of Object.values(ECO)) {
      const r = compuesta(id).reserva;
      expect(r, `reserva de ${id}`).toBeLessThanOrEqual(25);
      expect(r, `reserva de ${id}`).toBeGreaterThanOrEqual(15);
    }
    expect(compuesta(ECO[700] as string).reserva).toBe(15);
  });
});

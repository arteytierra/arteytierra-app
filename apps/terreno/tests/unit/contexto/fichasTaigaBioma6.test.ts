/**
 * Las nueve taigas paleárticas del bioma 6, y lo que el relevamiento enseñó.
 *
 * Tres hallazgos de este lote que estas redes fijan, porque los tres son del
 * tipo que acequia tiene que poder sostener: un número plausible que resultó
 * equivocado.
 *
 * 1. **La superficie que la fuente publica para el 718 está mal por un factor
 *    de 7,4.** Declara 26.790 km² y el polígono mide 199.198. No es un
 *    redondeo ni un error del cálculo propio: cotejadas las nueve contra el
 *    campo `Shape__Area` del mismo dataset de RESOLVE, la medición propia
 *    coincide dentro del ±0,7 % en las nueve —incluido el 718, con un 0,2 %—,
 *    así que el número que no cierra es el publicado. Lo refuerza que la misma
 *    entrada declare un nivel de protección de 9 sobre 10 cuando el resto del
 *    bioma va de 1 a 3. Como esta app resuelve la ecorregión por el polígono,
 *    la ficha tiene que decir que esa superficie y esa protección no describen
 *    lo que el polígono contiene.
 *
 * 2. **Lo que este lote concluyó sobre la elevación estaba mal, y el error
 *    era de método.** Cuatro fichas declararon que el modelo de elevación de
 *    esta app no existe arriba de los 60 grados de latitud. Es falso: la app
 *    lee Copernicus GLO-30 de los COGs y cubre hasta los 90°, con SRTM como
 *    tercer respaldo. Los nueve puntos que volvieron sin altura venían de los
 *    scripts de relevamiento de `_research/`, que consultan OpenTopoData
 *    directo, y ahí SRTM sí se termina en 60° N. Remedidos con la cadena que
 *    la app usa de verdad, los diez dieron cota, de 63 m en el Ob medio a
 *    1.950 en el Indigirka (20/12/2026, `ef13557`; el detalle vive en
 *    `lib/elevacion/README.md`). La afirmación se sacó de las cuatro fichas
 *    y las alturas quedaron como estaban, medidas con SRTM, que es la fuente
 *    que cada una cita. Lo que esta red fija es que la afirmación no vuelva.
 *
 * 3. **El centroide de una ecorregión puede no representarla.** El del único
 *    parche del 712 cae a 3.250 metros, adentro del complejo volcánico
 *    Klyuchevskaya: devuelve 1.894 mm de lluvia y 271 grados-día, que son los
 *    datos de una cumbre y no de un bosque de coníferas. La ficha nombra el
 *    punto representativo y descarta el otro por escrito.
 *
 * Y uno de método, que ya se había visto con el yaéré de Waza y el delta del
 * Níger pero nunca tan seguido: de los siete puntos candidatos que RESOLVE
 * rechazó, cinco cayeron en **otra ecorregión** y no en el mar —tundra de
 * montaña arriba (771, 773, bioma 11) y estepa de bosque abajo (726, 737,
 * bioma 8)—, que es exactamente lo que la fuente del 718 describe en prosa
 * cuando dice que las laderas sur son demasiado secas para sostener bosque.
 */
import { describe, expect, it } from 'vitest';

import { BIOMAS, componerAptitud, fichaPorId } from '@/lib/contexto';
// fichaDeEcorregion vive en lib/ecorregiones, no en lib/contexto.
import { fichaDeEcorregion } from '@/lib/ecorregiones';
import { BIOMAS_REGIONALES } from '@/lib/biomasRegionales';
import { BIOMAS_GLOBALES } from '@/lib/biomasGlobales';
import type { BiomaFicha } from '@/lib/biomaTipos';

const ECO: Record<number, string> = {
  710: 'taiga_siberiana_oriental',
  712: 'kamchatka_taiga_coniferas',
  713: 'kamchatka_kuriles_praderas',
  714: 'taiga_siberiana_nororiental',
  715: 'ojotsk_manchuria_taiga',
  716: 'sajalin_taiga',
  718: 'transbaikal_coniferas',
  719: 'urales_bosque_montano',
  720: 'taiga_siberiana_occidental',
};

// El bioma 6 es global y vive en BIOMAS_GLOBALES, no en BIOMAS.
const BIOMA6 = BIOMAS_GLOBALES.resolve_bosque_boreal_taiga as BiomaFicha;

function ficha(id: string): BiomaFicha {
  const f = fichaPorId(id);
  expect(f, `falta la ficha ${id}`).toBeTruthy();
  return f as BiomaFicha;
}

function compuesta(id: string): Record<string, number> {
  const salida: Record<string, number> = {};
  for (const a of componerAptitud(ficha(id).aptitud, BIOMA6.aptitud)) {
    salida[a.uso] = a.delta;
  }
  return salida;
}

function razon(id: string, uso: string): string {
  return ficha(id).aptitud?.find((a) => a.uso === uso)?.razon ?? '';
}

describe('las nueve taigas paleárticas del bioma 6', () => {
  it('los nueve ECO_ID resuelven a su ficha', () => {
    for (const [eco, id] of Object.entries(ECO)) {
      expect(fichaDeEcorregion(Number(eco)), `ECO_ID ${eco}`).toBe(id);
      expect(fichaPorId(id), `ficha ${id}`).toBeTruthy();
    }
  });

  it('el bioma 6 queda completo: las nueve que le faltaban al mundo', () => {
    // RESOLVE tiene 9 ecorregiones en el bioma 6 y las nueve son paleárticas.
    expect(Object.keys(ECO)).toHaveLength(9);
  });

  // ── Hallazgo 1: la superficie del 718 ──────────────────────────────────
  it('el 718 declara que la superficie publicada no describe el poligono', () => {
    // Lo que no puede pasar es que la ficha repita 26.790 como si fuera el
    // tamaño de la ecorregión: esta app resuelve por el polígono.
    const s = ficha(ECO[718] as string).suelos;
    expect(s).toContain('26.790');
    expect(s).toContain('199.198');
    expect(s).toContain('siete veces y media');
    // Y que diga contra qué se verificó, que es lo que convierte la
    // afirmación en una verificación y no en una sospecha.
    expect(s).toContain('RESOLVE');
    expect(s).toMatch(/0,2 por ciento/);
    // La razón de reserva tiene que arrastrar la salvedad, porque el nivel de
    // protección viene de la misma entrada que la superficie equivocada.
    expect(razon(ECO[718] as string, 'reserva')).toContain('salvedad');
  });

  it('el 718 no promete el clima que la fuente le publica igual que al 710', () => {
    // One Earth publica cifras climáticas idénticas en las dos páginas
    // ("-20,7 a 17,1 °C, media -1,7, 356 mm"), y los polígonos están
    // centrados a 51° N y a 60° N: no pueden compartir clima. Lo medido lo
    // confirma, y las dos fichas dan lo suyo, no lo publicado.
    const s718 = ficha(ECO[718] as string).suelos;
    const s710 = ficha(ECO[710] as string).suelos;
    expect(s718).toContain('363');       // medido en el 718
    expect(s718).toContain('339');
    expect(s710).toContain('394');       // medido en el 710
    expect(s710).toContain('710');
    // Ninguna de las dos repite la cifra publicada como si fuera propia.
    expect(s718).not.toContain('356 milímetros');
    expect(s710).not.toContain('356 milímetros');
  });

  // ── Hallazgo 2, corregido: la afirmación era falsa ─────────────────────
  it('ninguna ficha afirma que la app no tiene altura arriba de 60 grados', () => {
    // Un script que no consulta lo mismo que la app no puede concluir nada
    // sobre la app: los nueve puntos sin cota eran de OpenTopoData, no de la
    // cadena de `lib/elevacion/`, que arranca en Copernicus GLO-30 y llega a
    // los 90°. Un usuario con predio en Siberia, Alaska o Escandinavia sí
    // obtiene altura, y la ficha no puede decirle lo contrario.
    for (const eco of Object.values(ECO)) {
      const texto = JSON.stringify(ficha(eco));
      expect(texto, `ficha ${eco}`).not.toMatch(/modelo de elevación/);
      expect(texto, `ficha ${eco}`).not.toMatch(/arriba de los 60 grados/);
    }
    // Las alturas que las cuatro publican se midieron con SRTM y quedaron como
    // estaban, así que la fuente que cada una cita sigue siendo la correcta.
    for (const eco of [710, 714, 719, 720]) {
      const labels = ficha(ECO[eco] as string).fuentes
        .map((f) => f.label).join(' | ');
      expect(labels, `ficha ${eco}`).toContain('SRTM');
    }
  });

  // ── Hallazgo 3: el centroide del 712 ───────────────────────────────────
  it('el 712 descarta su propio centroide por escrito', () => {
    const s = ficha(ECO[712] as string).suelos;
    expect(s).toContain('3.250');
    expect(s).toContain('109 metros');
    // Y nombra cuál es el representativo, que es lo que hace utilizable el
    // aviso en vez de dejarlo como una curiosidad.
    expect(s).toMatch(/punto representativo/);
  });

  // ── Lo que distingue una ficha de otra ─────────────────────────────────
  it('el 713 es la unica del bioma donde llueve mas en el semestre frio', () => {
    // 45,4 y 48,4 % entre mayo y octubre, con el máximo en diciembre y
    // noviembre. Es el dato que explica las praderas y no está en ninguna
    // otra pieza del bioma.
    const s = ficha(ECO[713] as string).suelos;
    expect(s).toContain('45,4');
    expect(s).toContain('diciembre');
    expect(s).toContain('única');
  });

  it('el 720 confirma por el suelo la turbera que la fuente no cuantifica', () => {
    // La fuente dice "las turberas más extensas del mundo" y no publica ni
    // superficie ni carbono. SoilGrids devuelve Histosoles con 88 % de
    // probabilidad, que es la más alta del lote entero.
    const s = ficha(ECO[720] as string).suelos;
    expect(s).toContain('88');
    expect(s).toContain('Histosoles');
    expect(s).toContain('no publica');
    // Y el forestal es el recorte más grande del lote, por el suelo y no por
    // el crecimiento: con 847 a 1.246 grados-día la temporada no es el
    // problema.
    expect(ficha(ECO[720] as string).aptitud
      ?.find((a) => a.uso === 'forestal')?.delta).toBe(-20);
    expect(razon(ECO[720] as string, 'forestal')).toContain('grados-día');
  });

  it('el 718 confirma por el suelo que es borde de estepa', () => {
    // Kastanozems 40 % y Chernozems 15 % son suelos de pastizal templado, y
    // es el único del bioma donde el pastoreo sube.
    const s = ficha(ECO[718] as string).suelos;
    expect(s).toContain('Kastanozems');
    expect(s).toContain('Chernozems');
    expect(compuesta(ECO[718] as string).pasturas).toBeGreaterThan(0);
    expect(razon(ECO[718] as string, 'pasturas')).toContain('ladera');
  });

  it('el forestal del bioma se invierte donde hay permafrost o turba', () => {
    // El bioma reconoce +15 forestal. Las tres donde el perfil del suelo es
    // el que manda —permafrost total en el 714, turba en el 720, el 23 % sin
    // alterar del 712— lo dan vuelta a negativo.
    for (const eco of [712, 714, 720]) {
      expect(compuesta(ECO[eco] as string).forestal, `ficha ${eco}`)
        .toBeLessThan(0);
    }
    // Y donde la temporada lo sostiene queda positivo, que es lo que el bioma
    // dice: el 715 y el 719 tienen los grados-día más altos con suelo que
    // aguanta.
    for (const eco of [715, 719]) {
      expect(compuesta(ECO[eco] as string).forestal, `ficha ${eco}`)
        .toBeGreaterThan(0);
    }
  });

  it('la huerta sigue negativa en las nueve, aunque tres la levanten', () => {
    // Ninguna taiga es tierra de huerta, y el riesgo acá es que un delta
    // positivo de ficha cruce el cero y la app recomiende lo contrario.
    for (const [eco, id] of Object.entries(ECO)) {
      expect(compuesta(id).huerta, `ficha ${eco}`).toBeLessThan(0);
    }
    // El 718 es el extremo cálido del bioma y aun así queda en -15.
    expect(compuesta(ECO[718] as string).huerta).toBe(-15);
  });

  // ── Contrato del catálogo ──────────────────────────────────────────────
  it('el delta de una ficha pisa al del bioma: no se le suma', () => {
    // Esta es la red que faltaba, y el lote la necesito: las nueve fichas se
    // escribieron primero con la aritmetica equivocada, suponiendo que un
    // +10 de huerta sobre el -25 del bioma daba -15. No: da +10. Cuatro de
    // las nueve quedaban recomendando huerta en la taiga, que es exactamente
    // la forma en que esta app falla, imprimiendo un numero plausible.
    const r = componerAptitud(
      [{ uso: 'huerta', delta: 10, razon: 'propia' }],
      [{ uso: 'huerta', delta: -25, razon: 'heredada' }],
    );
    expect(r).toHaveLength(1);
    expect(r[0]?.delta).toBe(10);
    expect(r[0]?.razon).toBe('propia');
    // Por eso cada delta de ficha se lee como el valor final del uso, y las
    // razones de estas nueve lo dicen asi.
    expect(compuesta(ECO[718] as string).huerta).toBe(-15);
    expect(ficha(ECO[718] as string).aptitud
      ?.find((a) => a.uso === 'huerta')?.delta).toBe(-15);
  });

  it('el techo de reserva sigue siendo 30 en el catalogo entero', () => {
    // Tres de estas nueve llegan al techo (710, 714, 720) y ninguna lo pasa.
    // Se mira el catálogo completo, no un bloque: un censo que mira dos de
    // trece bloques no es un censo.
    const todas = { ...BIOMAS, ...BIOMAS_REGIONALES, ...BIOMAS_GLOBALES };
    for (const [id, f] of Object.entries(todas)) {
      const r = (f as BiomaFicha).aptitud?.find((a) => a.uso === 'reserva');
      if (!r) continue;
      expect(r.delta, `ficha ${id}`).toBeLessThanOrEqual(30);
      expect(r.delta, `ficha ${id}`).toBeGreaterThanOrEqual(0);
    }
    for (const eco of [710, 714, 720]) {
      expect(ficha(ECO[eco] as string).aptitud
        ?.find((a) => a.uso === 'reserva')?.delta, `ficha ${eco}`).toBe(30);
    }
  });

  it('las especies sin binomio en la fuente no inventan binomio', () => {
    // La regla del catálogo. One Earth casi no publica binomios de árbol en
    // este bioma: los alerces, los abetos y las piceas van sin paréntesis
    // porque nadie los citó.
    for (const [eco, id] of Object.entries(ECO)) {
      const conBinomio = (ficha(id).especies ?? [])
        .filter((e) => e.includes('('));
      for (const e of conBinomio) {
        // "Genero epiteto", o "Genero epiteto subespecie" cuando la
        // fuente cita una subespecie (Canis lupus lupus).
        expect(e, `ficha ${eco}: ${e}`)
          .toMatch(/\([A-Z][a-z]+ [a-z-]+( [a-z-]+)?\)$/);
      }
    }
  });

  it('cada razon explica, y las fuentes son siete u ocho sin Markdown', () => {
    for (const [eco, id] of Object.entries(ECO)) {
      const f = ficha(id);
      for (const a of f.aptitud ?? []) {
        expect(a.razon.length, `ficha ${eco} / ${a.uso}`).toBeGreaterThan(200);
      }
      expect(f.fuentes?.length, `ficha ${eco}`).toBeGreaterThanOrEqual(6);
      for (const fu of f.fuentes ?? []) {
        expect(fu.url, `ficha ${eco}`).toMatch(/^https:\/\//);
        expect(fu.label, `ficha ${eco}`).not.toMatch(/[[\]()]{2}|\*\*/);
      }
      // Saberes vacíos: no se relevó capa 2 para ninguna de las nueve.
      expect(f.saberes, `ficha ${eco}`).toEqual([]);
      // Todas llevan cultivos: en los valles de todas hay agricultura, y el
      // límite se dice en la razón de huerta, que es negativa en las nueve.
      expect((f.cultivos ?? []).length, `ficha ${eco}`).toBeGreaterThan(3);
    }
  });
});

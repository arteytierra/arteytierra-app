/**
 * Estimador de carbono del suelo: stock actual + captura adicional por las
 * prácticas que se vayan a implementar. Orientativo, no es un inventario
 * certificable: para un crédito hace falta muestreo y una metodología
 * acreditada.
 *
 * ── Por qué este archivo se reescribió ──────────────────────────────────────
 *
 * Hasta el 24/12/2026 las cinco tasas no citaban de dónde salían y el informe
 * del comitente decía que eran «valores medios de literatura». El relevamiento
 * de las once fuentes está en
 * `_research/fuentes-suelo-clima/global/carbono-suelo-por-practica.md`
 * y encontró tres problemas de método que importaban más que los valores. Los
 * tres se arreglan acá:
 *
 * 1 · **La profundidad gobierna el número.** Las tasas publicadas se miden a
 *     profundidades distintas y no son comparables entre sí: 0,32 tC/ha/año de
 *     cobertura a 22 cm, 0,24 a 15 cm, 0,88 a 30 cm. Ahora cada práctica
 *     declara la profundidad de su fuente, y `null` cuando no está verificada
 *     —que es una respuesta honesta y no un cero disfrazado.
 *
 * 2 · **Una enmienda no es una tasa anual, es un pulso.** El compost se mide
 *     por aplicación, no por año: 2,1 ± 1,0 tC/ha el primer año tras una
 *     aplicación única (Silver et al. 2018), con el efecto creciendo unas dos
 *     décadas hasta +1,64 a 2,09 tC/ha en total (Mayer & Silver 2022).
 *     Modelado como 0,4 tC/ha/año —lo que había— a diez años acumulaba 4 tC/ha
 *     donde la literatura da unos 2 tC/ha una sola vez. Por eso ahora hay dos
 *     formas de captura, `regimen` y `pulso`, y los pulsos no se multiplican
 *     por los años.
 *
 * 3 · **La suma de prácticas no es el modelo de nadie.** El Refinamiento 2019
 *     del IPCC no suma tasas: multiplica factores (FLU × FMG × FI) sobre un
 *     stock de referencia y converge a un nuevo equilibrio en 20 años. Lo que
 *     la literatura sí muestra es sinergia entre *pares* de prácticas —siembra
 *     directa con cobertura rinde más que cada una por separado— pero nadie
 *     publicó el apilado de cinco. Mientras el método multiplicativo no esté
 *     implementado, sumar queda, pero con tres o más regímenes prendidos el
 *     resultado se declara **cota superior y no expectativa**
 *     (`cota_superior`), y la pantalla lo dice.
 *
 * Que la proyección a diez años sea lineal, en cambio, es defendible para las
 * prácticas de manejo: Poeplau & Don (2015) no observan saturación hasta los
 * 54 años de adopción.
 *
 * ── Rango de validez ────────────────────────────────────────────────────────
 *
 * Las fuentes son de Estados Unidos (pastoreo, compost), de síntesis globales
 * con sesgo templado (cobertura, no laboreo) y de agroforestería agrupada de
 * varias regiones. Ninguna es argentina. Cada práctica viaja con el rango
 * publicado, que en agroforestería abarca un factor 20: el valor central no se
 * puede leer sin el rango.
 *
 * ── Qué se rompe si cambia ──────────────────────────────────────────────────
 *
 * `CarbonoResumen` lo consume `CarbonoPanel` → `useArmarInforme` →
 * `lib/informe.ts` → `app/informe/[token]/page.tsx`, así que **cada número de
 * acá sale impreso en el informe de un comitente**. Además el resumen se
 * guarda en `metadatos.carbono` del proyecto: un proyecto guardado antes de
 * esta corrección conserva sus números viejos hasta que el dueño lo vuelva a
 * abrir y guardar. Por eso los campos nuevos son opcionales.
 */

/** t C → t CO₂ equivalente (relación de masas 44/12). */
export const C_A_CO2 = 44 / 12;

/**
 * Cómo entrega el carbono una práctica.
 *
 * - `regimen`: una tasa por año mientras la práctica dure (manejo).
 * - `pulso`: una cantidad por aplicación, que no se repite sola (enmienda).
 *
 * La distinción es la corrección más importante de este archivo: mezclarlas en
 * una sola lista de tasas anuales es lo que inflaba la proyección.
 */
export type FormaDeCaptura = 'regimen' | 'pulso';

export interface PracticaCarbono {
  id:     string;
  nombre: string;
  forma:  FormaDeCaptura;
  /** Régimen: t C/ha/año. Pulso: t C/ha por aplicación, una sola vez. */
  valor_tC_ha: number;
  /** Rango publicado [mínimo, máximo], en la misma unidad que `valor_tC_ha`. */
  rango_tC_ha: readonly [number, number];
  /**
   * Profundidad de muestreo de la fuente, en cm. `null` cuando la fuente no la
   * declara o no se verificó: no se rellena con un supuesto.
   */
  profundidad_cm: number | null;
  /** Quién lo publicó. Sin esto, el número no va. */
  fuente: string;
}

export const PRACTICAS: PracticaCarbono[] = [
  {
    id: 'pastoreo', nombre: 'Pastoreo regenerativo (AMP)',
    forma: 'regimen', valor_tC_ha: 0.51, rango_tC_ha: [0.03, 1],
    profundidad_cm: null,
    // Johnson et al. (2022), PeerJ 10:e13750: la diferencia de stock entre
    // establecimientos AMP y convencionales del sudeste de Estados Unidos,
    // repartida sobre los 17,6 años promedio de adopción. Es el único con un
    // horizonte largo declarado. El rango es el de la revisión de pastizales;
    // Stanley et al. (2018) reporta 3,59 pero sobre cuatro años, que es muy
    // poco para una tasa de equilibrio, y está discutido.
    fuente: 'Johnson et al. (2022), PeerJ — ranchos AMP del sudeste de EE. UU., 17,6 años de adopción',
  },
  {
    id: 'cobertura', nombre: 'Cobertura permanente del suelo',
    forma: 'regimen', valor_tC_ha: 0.32, rango_tC_ha: [0.24, 0.40],
    profundidad_cm: 22,
    // Poeplau & Don (2015), Agric. Ecosyst. Environ. 200:33-41, metaanálisis de
    // 33 estudios: 0,32 ± 0,08 tC/ha/año a ~22 cm, en períodos de hasta 54 años
    // sin saturación observada. Es la práctica mejor establecida de las cinco y
    // el rango de acá es el ±0,08 del propio trabajo. Jian et al. (2020) da
    // 0,56 con un dataset más grande; hay además una crítica publicada en
    // Global Change Biology (2023) sobre el sesgo de profundidad.
    fuente: 'Poeplau & Don (2015), metaanálisis de 33 estudios, 0,32 ± 0,08 tC/ha/año a 22 cm',
  },
  {
    id: 'agroforesteria', nombre: 'Agroforestería / silvopastoril',
    forma: 'regimen', valor_tC_ha: 1.4, rango_tC_ha: [0.23, 4.38],
    profundidad_cm: null,
    // Revisión con 27 estudios de suelo: 1,4 tC/ha/año agrupando toda la
    // agroforestería. Es la práctica peor acotada: el metaanálisis de China da
    // 0,23 en el horizonte superficial y Feliciano et al. 4,38 para
    // silvopastoril global (6,54 en América Latina). El rango abarca un factor
    // 20 y por eso el valor central no se puede leer solo.
    //
    // Ojo con una confusión que circula en las fuentes secundarias: 6,42
    // tC/ha/año aparece atribuido a silvopastoril, pero es biomasa aérea.
    // acequia calcula suelo.
    fuente: 'Revisión de 27 estudios de suelo, 1,4 tC/ha/año; el rango publicado va de 0,23 a 4,38',
  },
  {
    id: 'compost', nombre: 'Compost / enmiendas orgánicas',
    forma: 'pulso', valor_tC_ha: 2.1, rango_tC_ha: [1.1, 3.1],
    profundidad_cm: null,
    // Silver et al. (2018), pastizales de California: 2,1 ± 1,0 tC/ha el primer
    // año tras una aplicación única de 0,25 pulgadas de compost. Mayer & Silver
    // (2022) modelan el efecto creciendo dos décadas hasta +1,64 a 2,09 tC/ha
    // en total. Gravuer et al. (2019), 92 estudios, encuentra el aumento de
    // carbono pero también más emisión de CO₂ del suelo, que compensa parte de
    // la ganancia; y hay ensayos del oeste de EE. UU. donde el compost no
    // aumentó el stock.
    //
    // Es un pulso por aplicación: no se multiplica por los años. Si se aplica
    // todos los años, se suma una vez por aplicación, y eso lo decide quien
    // maneja el predio, no este cálculo.
    fuente: 'Silver et al. (2018), pastizales de California: 2,1 ± 1,0 tC/ha por aplicación',
  },
  {
    id: 'no_laboreo', nombre: 'Siembra directa / sin laboreo',
    forma: 'regimen', valor_tC_ha: 0, rango_tC_ha: [0, 0.57],
    profundidad_cm: 40,
    // Luo, Wang & Sun (2010), Agric. Ecosyst. Environ. 139:224-231, 69
    // experimentos pareados con muestreo más profundo que 40 cm: el carbono
    // sube +3,15 ± 2,42 t/ha en los primeros 10 cm y baja −3,30 ± 1,61 t/ha
    // entre 20 y 40 cm. Conclusión del trabajo: pasar a siembra directa no
    // aumenta el stock total hasta los 40 cm; lo **redistribuye** en el perfil.
    // Un metaanálisis de 2016 sobre suelos chinos llega a lo mismo.
    //
    // Por eso el valor es 0 y no el 0,2 que había: las tasas de 0,1 a 0,57 que
    // circulan (West & Post 2002, Ogle 2005, Virto 2012) salen casi siempre de
    // muestreo somero, y el stock que acequia calcula es del perfil. La
    // práctica se sigue ofreciendo porque tiene otros efectos —erosión,
    // infiltración, estructura— pero no suma carbono al perfil, y eso se dice.
    fuente: 'Luo, Wang & Sun (2010), 69 experimentos pareados con muestreo a más de 40 cm: redistribuye el carbono en el perfil, no lo agrega',
  },
];

/** A partir de cuántos regímenes simultáneos la suma deja de ser una expectativa. */
export const REGIMENES_PARA_COTA = 3;

export interface CarbonoResumen {
  area_ha:               number;
  stock_suelo_tCO2e:     number | null;  // stock actual 0–30 cm en todo el predio
  stock_suelo_tCO2e_ha:  number | null;
  /** Sólo los regímenes. Los pulsos no son anuales y van aparte. */
  captura_anual_tCO2e:   number;
  /** Regímenes × 10 + los pulsos, una sola vez. */
  captura_10anios_tCO2e: number;
  practicas:             string[];
  autos_equiv_anio:      number;
  // ── Campos nuevos del 24/12/2026. Opcionales porque un `CarbonoResumen`
  //    guardado antes en `metadatos.carbono` no los tiene.
  /** Los pulsos por aplicación (enmiendas), una sola vez. */
  pulso_unico_tCO2e?:    number;
  /** Con tres o más regímenes, la suma es cota superior y no expectativa. */
  cota_superior?:        boolean;
  /** Prácticas activas cuya tasa publicada es cero, para no callarlas. */
  sin_captura?:          string[];
  /**
   * Las fuentes de las prácticas activas, para que el informe las imprima al
   * pie. Son citas —nombres de autores y publicaciones— y por eso viajan como
   * dato y no se traducen, igual que el nombre de una norma.
   */
  fuentes?:              string[];
}

/**
 * Stock de carbono orgánico del suelo (t C/ha) a una profundidad dada.
 * SOC(t/ha) = SOC(g/kg) · densidad(g/cm³) · profundidad(cm) / 10.
 */
export function stockSueloTha(soc_gkg: number, bd_g_cm3: number, prof_cm = 30): number {
  return (soc_gkg * bd_g_cm3 * prof_cm) / 10;
}

export function calcularCarbono(
  area_ha: number,
  soc_gkg: number | null,
  bd_g_cm3: number | null,
  practicasActivas: string[],
): CarbonoResumen {
  const stock_ha = soc_gkg && bd_g_cm3 ? stockSueloTha(soc_gkg, bd_g_cm3) * C_A_CO2 : null;
  const stock_total = stock_ha != null ? stock_ha * area_ha : null;

  const activas = PRACTICAS.filter(p => practicasActivas.includes(p.id));
  const regimenes = activas.filter(p => p.forma === 'regimen');
  const pulsos    = activas.filter(p => p.forma === 'pulso');

  const tasaC  = regimenes.reduce((a, p) => a + p.valor_tC_ha, 0);
  const pulsoC = pulsos.reduce((a, p) => a + p.valor_tC_ha, 0);

  const captura_anual = area_ha * tasaC  * C_A_CO2;
  const pulso_unico   = area_ha * pulsoC * C_A_CO2;

  return {
    area_ha,
    stock_suelo_tCO2e: stock_total,
    stock_suelo_tCO2e_ha: stock_ha,
    captura_anual_tCO2e: captura_anual,
    // El pulso entra una vez, no diez: es la corrección que más cambia el
    // número de la proyección.
    captura_10anios_tCO2e: captura_anual * 10 + pulso_unico,
    practicas: activas.map(p => p.nombre),
    // 4,6 tCO₂e/año es el vehículo de pasajeros típico de la EPA de Estados
    // Unidos; un auto argentino promedio recorre menos.
    autos_equiv_anio: captura_anual / 4.6,
    pulso_unico_tCO2e: pulso_unico,
    cota_superior: regimenes.filter(p => p.valor_tC_ha > 0).length >= REGIMENES_PARA_COTA,
    sin_captura: activas.filter(p => p.valor_tC_ha === 0).map(p => p.nombre),
    fuentes: activas.map(p => p.fuente),
  };
}

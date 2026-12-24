/**
 * Estimador orientativo de carbono: stock actual en el suelo + potencial de
 * captura (secuestro) según prácticas regenerativas. Pensado como gancho de MRV,
 * no como inventario certificable.
 *
 * ── Las tasas de abajo no tienen fuente, y eso sale impreso ─────────────────
 *
 * Este archivo decía que los coeficientes eran «valores medios de literatura»
 * y el informe del comitente repetía esa frase. No es cierto: ninguna de las
 * cinco tasas de `PRACTICAS` cita de dónde sale, y el relevamiento del
 * 24/12/2026 —`_research/fuentes-suelo-clima/global/carbono-suelo-por-practica.md`,
 * con las once fuentes— encontró tres problemas de método que importan más
 * que los valores:
 *
 * 1 · **La profundidad gobierna el número.** Las tasas publicadas se miden a
 *     profundidades distintas (0,32 tC/ha/año de cobertura a 22 cm, 0,24 a
 *     15 cm, 0,88 a 30 cm) y no son comparables entre sí. Acá se suman cinco
 *     y se aplican a un stock calculado a 30 cm.
 *
 * 2 · **Una enmienda no es una tasa anual, es un pulso.** El compost se mide
 *     por aplicación: 2,1 ± 1,0 tC/ha el primer año tras una aplicación única
 *     (Silver et al. 2018), con el efecto creciendo dos décadas hasta
 *     +1,64–2,09 tC/ha en total (Mayer & Silver 2022). Modelado como 0,4
 *     tC/ha/año, a diez años esto acumula 4 tC/ha donde la literatura da
 *     unos 2 tC/ha una sola vez. Es el peor de los cinco.
 *
 * 3 · **La suma no es el modelo de nadie.** El Refinamiento 2019 del IPCC no
 *     suma tasas: multiplica factores (FLU × FMG × FI) sobre un stock de
 *     referencia y converge a un nuevo equilibrio en 20 años. Lo que la
 *     literatura sí muestra es sinergia entre pares de prácticas, no
 *     aditividad de cinco: la suma de las cinco de acá (2,9 tC/ha/año, o sea
 *     10,6 tCO₂e/ha/año) queda por encima de todo lo publicado.
 *
 * Que la proyección a diez años sea lineal, en cambio, es defendible para las
 * prácticas de manejo: Poeplau & Don (2015) no observan saturación hasta los
 * 54 años.
 *
 * Los números **no se cambiaron**: ya salen impresos en informes de
 * comitentes y corregirlos es una decisión de Jonatan, no del programa. Lo
 * que se sacó fue la afirmación falsa, acá y en las dos pantallas que la
 * repetían. Citar una fuente al lado de un número que no es el de esa fuente
 * sería peor que no citar ninguna.
 */

/** t C → t CO₂ equivalente (relación de masas 44/12). */
export const C_A_CO2 = 44 / 12;

export interface PracticaCarbono {
  id:              string;
  nombre:          string;
  tasa_tC_ha_anio: number;  // secuestro adicional de carbono, orientativo
}

/**
 * Tasas de secuestro (t C/ha/año), **sin fuente declarada**. Ver el
 * encabezado: el relevamiento está hecho y la corrección está pendiente de
 * decisión porque estos números ya salen impresos.
 */
export const PRACTICAS: PracticaCarbono[] = [
  { id: 'pastoreo',    nombre: 'Pastoreo regenerativo (AMP)',      tasa_tC_ha_anio: 0.5 },
  { id: 'cobertura',   nombre: 'Cobertura permanente del suelo',   tasa_tC_ha_anio: 0.3 },
  { id: 'agroforesteria', nombre: 'Agroforestería / silvopastoril', tasa_tC_ha_anio: 1.5 },
  { id: 'compost',     nombre: 'Compost / enmiendas orgánicas',    tasa_tC_ha_anio: 0.4 },
  { id: 'no_laboreo',  nombre: 'Siembra directa / sin laboreo',    tasa_tC_ha_anio: 0.2 },
];

export interface CarbonoResumen {
  area_ha:               number;
  stock_suelo_tCO2e:     number | null;  // stock actual 0–30 cm en todo el predio
  stock_suelo_tCO2e_ha:  number | null;
  captura_anual_tCO2e:   number;
  captura_10anios_tCO2e: number;
  practicas:             string[];
  autos_equiv_anio:      number;  // equivalencia orientativa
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

  const tasaC = PRACTICAS
    .filter(p => practicasActivas.includes(p.id))
    .reduce((a, p) => a + p.tasa_tC_ha_anio, 0);
  const captura_anual = area_ha * tasaC * C_A_CO2;

  return {
    area_ha,
    stock_suelo_tCO2e: stock_total,
    stock_suelo_tCO2e_ha: stock_ha,
    captura_anual_tCO2e: captura_anual,
    captura_10anios_tCO2e: captura_anual * 10,
    practicas: PRACTICAS.filter(p => practicasActivas.includes(p.id)).map(p => p.nombre),
      // 4,6 tCO₂e/año es el vehículo de pasajeros típico de la EPA de
    // Estados Unidos; un auto argentino promedio recorre menos.
    autos_equiv_anio: captura_anual / 4.6,
  };
}

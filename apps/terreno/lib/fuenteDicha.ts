/**
 * Decir en el idioma de la pantalla una fuente que se guarda armada en
 * castellano.
 *
 * La procedencia de un dato se va escribiendo mientras el dato se transforma:
 * «NASA POWER Climatology (promedio 1981–2023) · precipitación calibrada con
 * CHIRPS ~5 km (43 años) · temperatura corregida por altura (+2,5 °C)». Esa
 * cadena viaja con el proyecto, la leen los guiones de `scripts/` y la recibe
 * el asistente, así que **sigue siendo un texto y sigue en castellano**.
 *
 * Lo que hace este módulo es leerla: la parte por ` · `, reconoce las piezas
 * que escribió la app y las dice con el traductor. Se eligió leer y no guardar
 * además una versión en piezas porque los proyectos ya guardados sólo tienen el
 * texto, y dos campos para lo mismo es la forma en que uno se desactualiza.
 *
 * Una pieza que no se reconoce sale como está. Es lo correcto: es el nombre de
 * un servicio, o lo que alguien escribió a mano al calibrar la lluvia.
 *
 * Que las plantillas de acá y las de los motores que escriben la fuente no se
 * separen lo cuida `tests/unit/clima/fuenteDicha.test.ts`, que pasa por acá las
 * fuentes que arman los motores de verdad.
 */
import type { Aviso } from './aviso';

/** Con qué se separan las piezas. El mismo que escriben los motores. */
const SEPARADOR = ' · ';

/**
 * Las piezas que escribe la app. Las más largas van antes que las que son su
 * principio: gana la primera que calza entera.
 */
export const PIEZAS_DE_FUENTE: readonly string[] = [
  // Clima
  'NASA POWER Climatology (promedio {desde}–{hasta})',
  'Daymet V4 R1, celda de 1 km (promedio {desde}–{hasta}) — Thornton et al., ORNL DAAC',
  'Daymet V4 R1, celda de 1 km',
  'viento de NASA POWER',
  'CHIRPS ~5 km ({anios} años)',
  'precipitación calibrada con {fuente}',
  'precipitación calibrada',
  'temperatura corregida por altura ({delta} °C)',
  'Open-Meteo / ERA5 (reanálisis, ~10 km)',
  'lluvia escalada a {mm} mm/año ({fuente})',
  'lluvia escalada a {mm} mm/año',
  // Suelo
  'agua útil y grupo hidrológico por pedotransferencia Saxton-Rawls (2006) — orientativo',
  'el píxel del punto no tiene dato: el valor es del más cercano con dato, a {km} km',
  '{unidad} — componente {componente} ({pct}% de la unidad)',
  '{unidad} — componente {componente}',
  'unidad cartográfica sin nombre',
  'componente dominante',
  'drenaje: {clase}',
  'agua útil, conductividad y grupo hidrológico medidos a campo',
  'nitrógeno estimado con C:N ≈ 10 — orientativo',
  // Cobertura
  'ESA WorldCover 10 m (2021) vía Microsoft Planetary Computer — orientativo',
];

/** La plantilla vuelta lector: cada marca `{asi}` captura lo que haya ahí. */
const LECTORES = PIEZAS_DE_FUENTE.map(clave => {
  const marcas: string[] = [];
  const patron = clave
    .replace(/[.*+?^$()|[\]\\]/g, '\\$&')
    .replace(/\{(\w+)\}/g, (_, marca: string) => { marcas.push(marca); return '(.+?)'; });
  return { clave, marcas, lee: new RegExp(`^${patron}$`) };
});

/** Una pieza sola. Lo que captura una marca puede ser otra pieza: se lee igual. */
function decirPieza(pieza: string, decir: (a: Aviso) => string): string {
  for (const { clave, marcas, lee } of LECTORES) {
    const m = lee.exec(pieza);
    if (!m) continue;
    const datos: Record<string, string> = {};
    marcas.forEach((marca, i) => { datos[marca] = decirPieza(m[i + 1] ?? '', decir); });
    return decir({ clave, datos });
  }
  return pieza;
}

/**
 * La fuente entera, en el idioma de `decir` —que en pantalla es lo que devuelve
 * `useOracion()`—.
 */
export function decirFuente(guardada: string, decir: (a: Aviso) => string): string {
  return guardada.split(SEPARADOR).map(p => decirPieza(p, decir)).join(SEPARADOR);
}

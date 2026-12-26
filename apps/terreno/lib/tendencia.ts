/**
 * Si una serie anual corta cambió, o si sólo se mueve.
 *
 * ── Para qué existe ─────────────────────────────────────────────────────────
 *
 * El vigor de un campo sube y baja todos los años, y con ocho o diez puntos
 * cualquiera ve una tendencia donde no la hay. Este módulo contesta dos cosas
 * y las contesta con pruebas publicadas: **si hay una tendencia distinguible**
 * y **si la lluvia alcanza para explicarla**.
 *
 * ── Las fuentes ─────────────────────────────────────────────────────────────
 *
 * 1 · **La tendencia: Mann-Kendall.** Mann (1945), *Nonparametric tests against
 *     trend*, Econometrica 13, 245-259; Kendall (1975), *Rank Correlation
 *     Methods*. Es la prueba que usa el método del indicador ODS 15.3.1 para la
 *     trayectoria de la productividad, con significancia p ≤ 0,05
 *     (documentación de Trends.Earth, la herramienta de la UNCCD). Acá va con
 *     la distribución **exacta** de S y no con la aproximación normal, porque
 *     la aproximación se recomienda recién con más de diez datos (Gilbert,
 *     1987, §16.4) y las series del predio tienen entre ocho y diez.
 *
 * 2 · **La lluvia afuera: RESTREND.** Evans y Geerken (2004), *Discrimination
 *     between climate and human-induced dryland degradation*, J. Arid Environ.
 *     57, 535-554; Wessels et al. (2007), *Can human-induced land degradation be
 *     distinguished from the effects of rainfall variability?*, J. Arid Environ.
 *     68, 271-297. Los pasos son los de Wessels §3.9: se ajusta el vigor contra
 *     el **logaritmo natural** de la lluvia, se calculan los residuos
 *     —observado menos esperado— y se mira si los residuos tienen tendencia.
 *
 * ── Lo que NO se usa, y por qué ─────────────────────────────────────────────
 *
 * La **eficiencia de uso de la lluvia** —vigor dividido lluvia— es la cuenta que
 * uno haría primero y la que más circula. Wessels et al. (2007) la probaron
 * contra tierras con degradación mapeada y la descartan: se correlaciona fuerte
 * y en negativo con la lluvia misma, así que da altísima en los años secos y se
 * desploma en los húmedos. No es un indicador de degradación; es un indicador de
 * sequía con otro nombre.
 *
 * ── Rango de validez ────────────────────────────────────────────────────────
 *
 * La relación entre lluvia y vigor es de moderada a fuerte donde llueve menos de
 * unos 800 mm por año (Wessels et al., 2007, §5) y se afloja arriba de eso,
 * porque ahí el agua ya no es lo que limita. Este módulo no usa ese número como
 * corte: **prueba la relación en el propio predio** y sólo descuenta la lluvia si
 * la relación es significativa ahí. Wessels hace lo mismo píxel por píxel, y los
 * que no dan significativos quedan afuera del mapa.
 *
 * ── Qué se rompe si cambia ──────────────────────────────────────────────────
 *
 * `lib/vegetacion.ts` arma las ventanas anuales y `lib/regeneracion.ts` lee el
 * veredicto. Una tendencia mal declarada le dice a alguien que su campo mejora.
 */

/** Significancia de las dos pruebas: la del método del ODS 15.3.1. */
export const SIGNIFICANCIA = 0.05;

/**
 * Con menos años que esto no se busca tendencia.
 *
 * **No es un umbral publicado**, es una decisión y tiene su cuenta: con ocho
 * años, para que Mann-Kendall dé p ≤ 0,05 hacen falta 23 de los 28 pares de años
 * en el mismo sentido, que ya es mucho pedir. Con seis harían falta 14 de los
 * 15. Más corta que ocho, la prueba no distingue nada que no se vea a simple
 * vista, y anunciar «sin tendencia» sería decir algo del predio cuando lo único
 * que hay para decir es que faltan años.
 */
export const ANIOS_MINIMOS = 8;

/**
 * Cuánta tendencia de la propia lluvia alcanza para desconfiar.
 *
 * Tampoco es publicado. Se usa cuando la lluvia **no** explica el vigor de
 * manera significativa: con tan pocos años eso puede ser falta de datos y no
 * falta de relación, y si además la lluvia viene subiendo —o bajando— junto con
 * el vigor, ponerle nombre al cambio sería elegir una de las dos explicaciones
 * sin poder separarlas. El umbral es flojo a propósito: acá el error caro es
 * atribuirle a la obra lo que hizo el cielo.
 */
export const SOSPECHA_LLUVIA = 0.2;

// ─── Mann-Kendall ─────────────────────────────────────────────────────────────

export interface MannKendall {
  n: number;
  /** Pares que suben menos pares que bajan. */
  s: number;
  /** Probabilidad bilateral de ver un S así de lejos de cero por azar. */
  p: number;
  /** `false` cuando hubo empates y hubo que aproximar con la normal. */
  exacta: boolean;
}

/**
 * Cuántas permutaciones de `n` elementos tienen `k` inversiones, para todo k.
 *
 * Son los números mahonianos, y son la distribución exacta de S bajo la
 * hipótesis de que el orden de los años no importa: S = n(n−1)/2 − 2k. Se
 * guardan como número y no como entero grande porque hasta n = 18 entran exactos
 * y más allá el redondeo es irrelevante para una probabilidad.
 */
function inversiones(n: number): number[] {
  let fila = [1];
  for (let m = 2; m <= n; m++) {
    const largo = (m * (m - 1)) / 2 + 1;
    const nueva = new Array<number>(largo).fill(0);
    for (let k = 0; k < largo; k++) {
      let suma = 0;
      for (let j = 0; j < m; j++) suma += fila[k - j] ?? 0;
      nueva[k] = suma;
    }
    fila = nueva;
  }
  return fila;
}

/** P(S ≥ s) exacta, para una serie de n valores distintos. */
export function colaExactaKendall(n: number, s: number): number {
  const cuentas = inversiones(n);
  const maximo = (n * (n - 1)) / 2;
  let total = 0;
  let cola = 0;
  cuentas.forEach((c, k) => {
    total += c;
    if (maximo - 2 * k >= s) cola += c;
  });
  return cola / total;
}

/**
 * La cola superior de la normal estándar.
 *
 * Abramowitz y Stegun (1964), 26.2.17: error absoluto menor que 7,5 × 10⁻⁸.
 */
function colaNormal(z: number): number {
  if (z < 0) return 1 - colaNormal(-z);
  const t = 1 / (1 + 0.2316419 * z);
  const densidad = Math.exp((-z * z) / 2) / Math.sqrt(2 * Math.PI);
  return densidad * t * (0.319381530 + t * (-0.356563782
    + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
}

/**
 * La prueba de Mann-Kendall, en el orden en que viene la serie.
 *
 * `null` con menos de cuatro valores, que es el mínimo con el que la prueba
 * tiene sentido, o si alguno no es un número: un hueco no se rellena.
 */
export function mannKendall(valores: readonly number[]): MannKendall | null {
  const n = valores.length;
  if (n < 4 || valores.some((v) => !Number.isFinite(v))) return null;

  let s = 0;
  let empates = false;
  for (let i = 0; i < n - 1; i++) {
    for (let j = i + 1; j < n; j++) {
      const d = valores[j]! - valores[i]!;
      if (d > 0) s++;
      else if (d < 0) s--;
      else empates = true;
    }
  }
  if (s === 0) return { n, s, p: 1, exacta: !empates };

  if (!empates) {
    return { n, s, p: Math.min(1, 2 * colaExactaKendall(n, Math.abs(s))), exacta: true };
  }

  // Con empates la distribución exacta de arriba deja de valer. La varianza
  // lleva la corrección por grupos empatados y la de continuidad (Kendall,
  // 1975; Gilbert, 1987, §16.4.2).
  const grupos = new Map<number, number>();
  for (const v of valores) grupos.set(v, (grupos.get(v) ?? 0) + 1);
  let varianza = n * (n - 1) * (2 * n + 5);
  for (const t of grupos.values()) varianza -= t * (t - 1) * (2 * t + 5);
  varianza /= 18;
  if (varianza <= 0) return { n, s, p: 1, exacta: false };
  const z = (Math.abs(s) - 1) / Math.sqrt(varianza);
  return { n, s, p: Math.min(1, 2 * colaNormal(z)), exacta: false };
}

/**
 * La pendiente de Theil-Sen: la mediana de las pendientes entre todos los pares.
 *
 * Theil (1950) y Sen (1968), *Estimates of the regression coefficient based on
 * Kendall's tau*, J. Am. Stat. Assoc. 63, 1379-1389. Es la pareja natural de
 * Mann-Kendall: un año raro no la mueve, y una recta por mínimos cuadrados sí.
 *
 * Está en unidades del valor por paso de la serie, que acá es un año.
 */
export function pendienteTheilSen(valores: readonly number[]): number | null {
  const n = valores.length;
  if (n < 2 || valores.some((v) => !Number.isFinite(v))) return null;
  const pendientes: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    for (let j = i + 1; j < n; j++) {
      pendientes.push((valores[j]! - valores[i]!) / (j - i));
    }
  }
  return mediana(pendientes);
}

/** La mediana. `null` si no hay nada que ordenar. */
export function mediana(valores: readonly number[]): number | null {
  if (valores.length === 0) return null;
  const orden = [...valores].sort((a, b) => a - b);
  const medio = Math.floor(orden.length / 2);
  return orden.length % 2 === 1
    ? orden[medio]!
    : (orden[medio - 1]! + orden[medio]!) / 2;
}

// ─── La recta contra la lluvia ────────────────────────────────────────────────

export interface Recta {
  n: number;
  pendiente: number;
  ordenada: number;
  r2: number;
  /** Probabilidad bilateral de la pendiente, con n − 2 grados de libertad. */
  p: number;
}

/** ln Γ(x), por Lanczos (Press et al., *Numerical Recipes*, §6.1). */
function lnGamma(x: number): number {
  const c = [
    76.18009172947146, -86.50532032941677, 24.01409824083091,
    -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5,
  ];
  let y = x;
  const t = x + 5.5;
  const base = t - (x + 0.5) * Math.log(t);
  let serie = 1.000000000190015;
  for (const k of c) serie += k / ++y;
  return -base + Math.log((2.5066282746310005 * serie) / x);
}

/** La beta incompleta regularizada, por fracción continua (Press et al., §6.4). */
function betaIncompleta(a: number, b: number, x: number): number {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const frente = Math.exp(
    lnGamma(a + b) - lnGamma(a) - lnGamma(b) + a * Math.log(x) + b * Math.log(1 - x),
  );
  const fraccion = (p: number, q: number, z: number): number => {
    const minimo = 1e-300;
    const acotar = (v: number) => (Math.abs(v) < minimo ? minimo : v);
    let c = 1;
    let d = 1 / acotar(1 - ((p + q) * z) / (p + 1));
    let h = d;
    for (let m = 1; m <= 200; m++) {
      const m2 = 2 * m;
      const par = (m * (q - m) * z) / ((p - 1 + m2) * (p + m2));
      d = 1 / acotar(1 + par * d);
      c = acotar(1 + par / c);
      h *= d * c;
      const impar = (-(p + m) * (p + q + m) * z) / ((p + m2) * (p + 1 + m2));
      d = 1 / acotar(1 + impar * d);
      c = acotar(1 + impar / c);
      const paso = d * c;
      h *= paso;
      if (Math.abs(paso - 1) < 1e-12) break;
    }
    return h;
  };
  return x < (a + 1) / (a + b + 2)
    ? (frente * fraccion(a, b, x)) / a
    : 1 - (frente * fraccion(b, a, 1 - x)) / b;
}

/** La probabilidad bilateral de una t de Student. */
export function pBilateralT(t: number, gl: number): number {
  if (!Number.isFinite(t)) return 0;
  return betaIncompleta(gl / 2, 0.5, gl / (gl + t * t));
}

/**
 * La recta por mínimos cuadrados, con la significancia de su pendiente.
 *
 * `null` con menos de tres puntos o si `x` no varía: una división por cero acá
 * devolvería una pendiente infinita que después resta residuos.
 */
export function rectaMinimosCuadrados(
  x: readonly number[], y: readonly number[],
): Recta | null {
  const n = x.length;
  if (n < 3 || y.length !== n) return null;
  if ([...x, ...y].some((v) => !Number.isFinite(v))) return null;

  const mx = x.reduce((a, b) => a + b, 0) / n;
  const my = y.reduce((a, b) => a + b, 0) / n;
  let sxx = 0;
  let sxy = 0;
  let syy = 0;
  for (let i = 0; i < n; i++) {
    const dx = x[i]! - mx;
    const dy = y[i]! - my;
    sxx += dx * dx;
    sxy += dx * dy;
    syy += dy * dy;
  }
  if (sxx <= 0 || syy <= 0) return null;

  const pendiente = sxy / sxx;
  const r2 = Math.min(1, (sxy * sxy) / (sxx * syy));
  const gl = n - 2;
  const t = r2 >= 1 ? Infinity : Math.sqrt((r2 * gl) / (1 - r2));
  return { n, pendiente, ordenada: my - pendiente * mx, r2, p: pBilateralT(t, gl) };
}

// ─── El veredicto ─────────────────────────────────────────────────────────────

/** Un año de la serie: doce meses que terminan siempre en el mismo mes. */
export interface AnioDeSerie {
  /** El último mes de la ventana, `2026-11`. */
  hasta: string;
  /** El valor anual del índice. */
  valor: number;
  /** La lluvia de esos doce meses, en mm. `null` si falta algún mes. */
  lluvia_mm: number | null;
}

export type Veredicto =
  | 'mejora' | 'empeora'
  /** Se buscó y no se distingue una tendencia. No quiere decir que no haya. */
  | 'sin_tendencia'
  /** Hay un cambio, y la lluvia cambió igual: no se pueden separar. */
  | 'confundida'
  /** No hay años suficientes para buscar. */
  | 'pocos_anios';

export interface Tendencia {
  veredicto: Veredicto;
  /**
   * Sobre qué se buscó. `residuos`: lo que queda del vigor después de descontar
   * la lluvia. `directo`: el vigor tal cual, porque en este predio la lluvia no
   * lo explica o porque no hay dato de lluvia.
   */
  camino: 'residuos' | 'directo' | null;
  anios: number;
  /** Cambio por año, en unidades del índice (Theil-Sen). */
  por_anio: number | null;
  mk: MannKendall | null;
  /** La relación con la lluvia, si hubo con qué ajustarla. */
  recta: Recta | null;
}

const SIN_ANIOS = (anios: number): Tendencia => ({
  veredicto: 'pocos_anios', camino: null, anios, por_anio: null, mk: null, recta: null,
});

/**
 * Si el índice cambió con los años, descontando la lluvia cuando se puede.
 *
 * `serie` tiene que venir en orden, con los años consecutivos o no: Mann-Kendall
 * mira el orden, no la distancia.
 */
export function buscarTendencia(serie: readonly AnioDeSerie[]): Tendencia {
  if (serie.length < ANIOS_MINIMOS) return SIN_ANIOS(serie.length);

  const conLluvia = serie.filter(
    (a): a is AnioDeSerie & { lluvia_mm: number } => a.lluvia_mm !== null && a.lluvia_mm > 0,
  );
  const alcanzaLluvia = conLluvia.length >= ANIOS_MINIMOS;
  const recta = alcanzaLluvia
    ? rectaMinimosCuadrados(conLluvia.map((a) => Math.log(a.lluvia_mm)), conLluvia.map((a) => a.valor))
    : null;

  // La lluvia se descuenta sólo si explica, y si explica para el lado que tiene
  // que explicar: una relación negativa —más lluvia, menos vigor— es un predio
  // que se anega o una serie con otro problema, no algo que se corrija restando.
  if (recta && recta.p <= SIGNIFICANCIA && recta.pendiente > 0) {
    const residuos = conLluvia.map(
      (a) => a.valor - (recta.ordenada + recta.pendiente * Math.log(a.lluvia_mm)),
    );
    const mk = mannKendall(residuos);
    if (!mk) return SIN_ANIOS(conLluvia.length);
    return {
      veredicto: veredictoDe(mk),
      camino: 'residuos',
      anios: conLluvia.length,
      por_anio: pendienteTheilSen(residuos),
      mk,
      recta,
    };
  }

  const valores = serie.map((a) => a.valor);
  const mk = mannKendall(valores);
  if (!mk) return SIN_ANIOS(serie.length);
  let veredicto: Veredicto = veredictoDe(mk);

  if (veredicto !== 'sin_tendencia') {
    const lluvia = alcanzaLluvia ? mannKendall(conLluvia.map((a) => a.lluvia_mm)) : null;
    // Sin lluvia no hay con qué separar, y con la lluvia yendo para el mismo
    // lado tampoco: en los dos casos hay un cambio y no hay a quién atribuírselo.
    if (!lluvia || (Math.sign(lluvia.s) === Math.sign(mk.s) && lluvia.p <= SOSPECHA_LLUVIA)) {
      veredicto = 'confundida';
    }
  }
  return {
    veredicto, camino: 'directo', anios: serie.length,
    por_anio: pendienteTheilSen(valores), mk, recta,
  };
}

function veredictoDe(mk: MannKendall): 'mejora' | 'empeora' | 'sin_tendencia' {
  if (mk.p > SIGNIFICANCIA) return 'sin_tendencia';
  return mk.s > 0 ? 'mejora' : 'empeora';
}

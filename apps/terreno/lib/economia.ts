/**
 * Presupuesto de obras y análisis económico simple del diseño.
 *
 * Reúne las cantidades que la app ya calcula (perímetro, tuberías, riego…) en
 * un presupuesto editable, y estima un retorno (payback) a partir de un ingreso
 * anual esperado.
 *
 * ── De dónde sale un precio ─────────────────────────────────────────────────
 *
 * De una fuente publicada o de la persona, y de ningún otro lado. Hasta el
 * 28/12/2026 había acá doce precios en dólares sin fuente que además no
 * llegaban a la pantalla: vivían en `precioDefault`, el renglón se armaba con
 * un spread que leía `precioUnit`, y a un spread con una propiedad de más
 * TypeScript no le dice nada. Todo el presupuesto daba cero. Prenderlos tal
 * cual habría sido peor que el cero: el alambrado iba a US$ 3 el metro contra
 * los US$ 10,30 que publica el INTA.
 *
 * Ahora los precios son `PRECIOS_DE_REFERENCIA`, donde ninguno entra sin la nota
 * que dice qué incluye y quién lo publicó, y esa nota se imprime. Donde no hay
 * precio publicado el renglón sale **sin precio**: el total se anuncia como
 * parcial y el retorno, como un mínimo. El relevamiento está en
 * `_research/PRECIOS_PRESUPUESTO.md`.
 *
 * ── En qué moneda ───────────────────────────────────────────────────────────
 *
 * Cada importe recuerda en qué moneda se lo cargó (`Importe`). La moneda del
 * presupuesto es sólo cómo se lo mira: cambiarla convierte, con un dólar que
 * está a la vista, y volver devuelve el número original. Antes cambiaba nada
 * más que el signo, y un precio de US$ 3 pasaba a leerse $ 3.
 */
import type { Locale } from '@arteytierra/i18n/config';
import { formatearNumero } from '@arteytierra/i18n/numeros';
import { oracion, type Aviso } from './aviso';
import type { MetricasPoligono } from './geometria';
import type { RedAguaResumen }   from './hidraulica';
import type { RepresaResumen }   from './represa';
import { SISTEMAS, type RiegoResumen } from './riego';

export type Moneda = 'ARS' | 'USD';

export const SIGNO: Record<Moneda, string> = { USD: 'US$', ARS: '$' };

/** Un importe, en la moneda en la que alguien lo cargó. */
export interface Importe { valor: number; moneda: Moneda }

// ─── Los precios publicados ───────────────────────────────────────────────────

export interface PrecioDeReferencia {
  /** Dólares por unidad del renglón. */
  usd:  number;
  /** Qué incluye, quién lo publicó y cuándo. Sale impresa al pie. */
  nota: string;
}

/**
 * Los tres precios que tienen fuente. Son de Argentina y de 2026.
 *
 * **Alambrado.** INTA EEA Bordenave (M. S. Carrasco y J. Rochón), «¿Cuánto
 * cuesta el metro de alambrado rural?», marzo de 2026: $ 14.490.000 los 1.000 m,
 * 51,9 % materiales y 48,1 % mano de obra. En dólares, al vendedor del Banco
 * Nación del 31/03/2026 ($ 1.405): 14.490 / 1.405 = 10,31. La edición de marzo
 * de 2025 de la misma serie aclara que lleva IVA y que no considera tranqueras,
 * esquineros ni desarmar un alambrado viejo.
 *
 * El metro ya trae los postes, las varillas y la mano de obra. Por eso los
 * postes dejaron de ser un renglón: con precio propio se contaban dos veces.
 * Cuántos van sigue en la lista de materiales (`materiales.ts`), que supone otro
 * cierre —púa sin varillas— y no lleva precio.
 *
 * **Riego.** Relevamiento del INTA entre empresas proveedoras, publicado en
 * abril de 2026 a propósito del RIMI: pivote de dos o tres posiciones, unos
 * US$ 2.500 por hectárea; goteo enterrado, entre US$ 3.200 y 3.300 (acá, el
 * medio). Es riego de cultivos extensivos, y lo publicado no dice para qué
 * superficie vale ni si incluye la perforación y la bomba. No sirve para otro
 * sistema: el goteo superficial, la aspersión y el surco salen sin precio.
 *
 * Quien cambie un valor cambia también su nota, que es lo que se lee.
 */
export const PRECIOS_DE_REFERENCIA = {
  alambrado_7_hilos: {
    usd: 10.3,
    nota: 'Alambrado: 7 hilos de alambre liso, con postes cada 12 m, varillas cada 2 m y mano de obra; no incluye esquineros ni tranqueras. INTA Bordenave, marzo de 2026: 14.490 pesos argentinos por metro, US$ 10,30 al dólar de ese día.',
  },
  riego_goteo_enterrado: {
    usd: 3250,
    nota: 'Riego por goteo enterrado: entre US$ 3.200 y US$ 3.300 por hectárea en cultivos extensivos, según un relevamiento del INTA entre proveedores publicado en abril de 2026. No aclara si incluye la perforación y la bomba.',
  },
  riego_pivote: {
    usd: 2500,
    nota: 'Riego por pivote de dos o tres posiciones: unos US$ 2.500 por hectárea en cultivos extensivos, según un relevamiento del INTA entre proveedores publicado en abril de 2026. No aclara si incluye la perforación y la bomba.',
  },
} as const satisfies Record<string, PrecioDeReferencia>;

export type ClaveDePrecio = keyof typeof PRECIOS_DE_REFERENCIA;

/** Qué precio le toca a cada sistema de `riego.ts`, por id. El que no está, sale sin precio. */
export const PRECIO_POR_SISTEMA: Readonly<Record<string, ClaveDePrecio>> = {
  subsup: 'riego_goteo_enterrado',
  pivote: 'riego_pivote',
};

// ─── Los renglones ────────────────────────────────────────────────────────────

/**
 * Los renglones que salen solos del proyecto.
 *
 * La categoría y la unidad se guardan en castellano y se traducen al mostrar.
 * El concepto nace en el idioma de la pantalla y desde ahí es del usuario.
 */
export const RENGLONES_DEL_PROYECTO = {
  alambrado: { categoria: 'Cierres',    unidad: 'm',  concepto: 'Alambrado perimetral' },
  esquinas:  { categoria: 'Cierres',    unidad: 'u',  concepto: 'Conjuntos de esquina' },
  caneria:   { categoria: 'Agua',       unidad: 'm',  concepto: 'Cañería {diametro} PN {presion}' },
  bomba:     { categoria: 'Agua',       unidad: 'u',  concepto: 'Bomba' },
  tierra:    { categoria: 'Movimiento', unidad: 'm³', concepto: 'Movimiento de suelo (banco excavado)' },
  riego:     { categoria: 'Riego',      unidad: 'ha', concepto: 'Instalación de riego' },
} as const;

export type ClaveDeRenglon = keyof typeof RENGLONES_DEL_PROYECTO;

/**
 * El concepto de un renglón, en el idioma de quien lee.
 *
 * Sólo el que sigue como lo escribió la app en castellano; el que tocó una
 * persona sale tal cual. El del caño lleva el diámetro y la presión adentro, así
 * que se reconoce por la plantilla y no por el texto.
 */
export function conceptoDelRubro(
  t: (es: string, valores?: Record<string, string>) => string,
  r: { concepto: string; clave?: ClaveDeRenglon },
): string {
  if (!r.clave) return r.concepto;
  const { concepto } = RENGLONES_DEL_PROYECTO[r.clave];
  if (r.concepto === concepto) return t(concepto);
  const cano = r.clave === 'caneria' ? /^Cañería (.+) PN (\S+)$/.exec(r.concepto) : null;
  return cano ? t(concepto, { diametro: cano[1]!, presion: cano[2]! }) : r.concepto;
}

export interface RubroPresupuesto {
  id:         string;
  categoria:  string;
  concepto:   string;
  cantidad:   number;
  unidad:     string;
  /** Por unidad. Cero es «sin precio», que no es lo mismo que gratis. */
  precio:     Importe;
  /** Qué parte del proyecto lo trajo. Sin esto, la fila la agregó una persona. */
  clave?:     ClaveDeRenglon;
  /** De qué precio publicado sale. Se borra en cuanto alguien lo cambia. */
  precioRef?: ClaveDePrecio;
}

/** El renglón cerrado en la moneda del presupuesto: el que se guarda y se imprime. */
export interface RubroCalculado extends Omit<RubroPresupuesto, 'precio'> {
  /** Como se cargó. Falta en lo guardado antes del 28/12/2026. */
  precio?:    Importe;
  precioUnit: number;
  subtotal:   number;
}

export interface EconomiaResumen {
  moneda:              Moneda;
  total:               number;
  porCategoria:        Array<{ categoria: string; subtotal: number }>;
  rubros:              RubroCalculado[];
  ingresoAnual:        number;
  costoOperativoAnual: number;
  margenAnual:         number;
  payback_anios:       number | null;
  /** Cómo se cargaron el ingreso y el costo. Falta en lo guardado antes del 28/12/2026. */
  cargado?:            { ingreso: Importe; costoOperativo: Importe };
  /** Pesos por dólar con los que se convirtió, o `null` si no hizo falta. */
  arsPorUsd?:          number | null;
}

/** La categoría de un renglón que nadie clasificó. Se guarda así y se traduce al mostrar. */
const CATEGORIA_SIN_CLASIFICAR = 'Otros';

let _n = 0;
const nuevoId = () => `r${Date.now().toString(36)}${(_n++).toString(36)}`;

export function nuevoRubro(base: Partial<RubroPresupuesto> = {}): RubroPresupuesto {
  return {
    id: nuevoId(),
    categoria: base.categoria ?? CATEGORIA_SIN_CLASIFICAR,
    concepto:  base.concepto  ?? '',
    cantidad:  base.cantidad  ?? 0,
    unidad:    base.unidad    ?? 'u',
    precio:    base.precio    ?? { valor: 0, moneda: 'USD' },
    ...(base.clave     && { clave: base.clave }),
    ...(base.precioRef && { precioRef: base.precioRef }),
  };
}

/**
 * Sugiere rubros con cantidades tomadas de los datos ya calculados del proyecto.
 *
 * Tres cosas que estuvieron mal y no tienen que volver:
 *
 * - **El movimiento de suelo de la represa** tomaba su cantidad de
 *   `represa.capacidad_m3`, que es **el agua**. El volumen de tierra de un muro
 *   no guarda ninguna relación fija con el volumen embalsado. Ahora el renglón
 *   sale sólo si se pasa el volumen calculado (`movimientoTierra_m3`, de
 *   `balanceTierra` en `cutfill.ts`); sin eso **no sale**, porque una cantidad
 *   equivocada en el renglón más caro es peor que un renglón faltante.
 * - **Los conjuntos de esquina** faltaban. Va uno por mojón, y el precio
 *   publicado del metro de alambrado los deja afuera a propósito.
 * - **Los postes** iban aparte. El metro publicado ya los trae: ver
 *   `PRECIOS_DE_REFERENCIA`.
 *
 * El concepto sale **escrito**: por eso la función recibe con qué cerrarlo.
 */
export function rubrosDesdeProyecto(d: {
  metricas?: MetricasPoligono | null;
  redAgua?:  RedAguaResumen | null;
  represa?:  RepresaResumen | null;
  riego?:    RiegoResumen | null;
  /** Volumen de tierra del muro medido en banco (`balanceTierra.banco_m3`). */
  movimientoTierra_m3?: number | null;
}, decir: (a: Aviso) => string = a => oracion(a)): RubroPresupuesto[] {
  const out: RubroPresupuesto[] = [];
  const sumar = (
    clave: ClaveDeRenglon, cantidad: number,
    { precioRef, datos }: { precioRef?: ClaveDePrecio; datos?: Aviso['datos'] } = {},
  ) => {
    const { categoria, unidad, concepto } = RENGLONES_DEL_PROYECTO[clave];
    out.push(nuevoRubro({
      clave, categoria, unidad, cantidad, precioRef,
      concepto: decir({ clave: concepto, datos }),
      precio: { valor: precioRef ? PRECIOS_DE_REFERENCIA[precioRef].usd : 0, moneda: 'USD' },
    }));
  };

  if (d.metricas) {
    sumar('alambrado', Math.round(d.metricas.perimetro_m), { precioRef: 'alambrado_7_hilos' });
    // Los linderos pueden faltar en un proyecto viejo deserializado: sin ellos
    // no hay cuenta de esquinas, y cero es la respuesta honesta.
    const esquinas = d.metricas.linderos?.length ?? 0;
    if (esquinas > 0) sumar('esquinas', esquinas);
  }
  if (d.redAgua) {
    sumar('caneria', Math.round(d.redAgua.longitud_m), {
      datos: { diametro: d.redAgua.diametro, presion: d.redAgua.pn_recomendado },
    });
    if (d.redAgua.bomba_kw) sumar('bomba', 1);
  }
  if (d.movimientoTierra_m3 != null && d.movimientoTierra_m3 > 0) {
    sumar('tierra', Math.round(d.movimientoTierra_m3));
  }
  if (d.riego) {
    const { sistema, area_ha } = d.riego;
    const id = SISTEMAS.find(s => s.nombre === sistema)?.id;
    sumar('riego', Math.round(area_ha * 100) / 100, { precioRef: id ? PRECIO_POR_SISTEMA[id] : undefined });
  }
  return out;
}

/**
 * Si la fila `r` es la que el proyecto vuelve a traer como `s`.
 *
 * Lo guardado antes del 28/12/2026 no trae `clave` y se lo reconoce por el
 * nombre. También por el del catálogo, porque `s` viene escrito en el idioma de
 * la pantalla y lo guardado está en castellano: comparando sólo ese, abrir el
 * proyecto en portugués traía un segundo alambrado.
 */
const esElMismo = (r: RubroPresupuesto, s: RubroPresupuesto) => r.clave
  ? r.clave === s.clave
  : r.categoria === s.categoria && r.unidad === s.unidad
    && (r.concepto === s.concepto || (!!s.clave && r.concepto === RENGLONES_DEL_PROYECTO[s.clave].concepto));

/**
 * Los postes que quedaron guardados de cuando iban aparte y nadie les puso
 * precio. Se van al volver a traer las cantidades: el metro de alambrado ya los
 * incluye, y dejarlos marcados «sin precio» invita a cargarlos dos veces.
 */
const esPosteDeAntes = (r: RubroPresupuesto) =>
  !r.clave && r.precio.valor === 0 && r.categoria === 'Cierres' && r.concepto.startsWith('Postes');

/**
 * Junta lo que trae el proyecto con lo que ya está en el presupuesto.
 *
 * Traer dos veces **actualiza**, no repite. Mientras los precios salían en cero
 * daba lo mismo agregar las filas de nuevo; con precio, el segundo clic duplica
 * la inversión. Se pisa la cantidad, que es del proyecto, y se respeta el precio
 * que cargó una persona. Las filas agregadas a mano no se tocan.
 */
export function traerCantidades(
  actuales: readonly RubroPresupuesto[], delProyecto: readonly RubroPresupuesto[],
): RubroPresupuesto[] {
  const out = actuales.filter(r => !esPosteDeAntes(r));
  for (const s of delProyecto) {
    const i = out.findIndex(r => esElMismo(r, s));
    const previo = out[i];
    if (!previo) { out.push(s); continue; }
    const esPropio = !previo.precioRef && previo.precio.valor !== 0;
    out[i] = {
      ...previo,
      clave: s.clave,
      cantidad: s.cantidad,
      // El nombre puede estar editado y se respeta, salvo el del caño: lleva el
      // diámetro adentro, y con otra red el viejo describiría otro caño.
      concepto: s.clave === 'caneria' ? s.concepto : previo.concepto,
      precio: esPropio ? previo.precio : s.precio,
      precioRef: esPropio ? undefined : s.precioRef,
    };
  }
  return out;
}

// ─── La cuenta ────────────────────────────────────────────────────────────────

/** Lo que se edita. Lo que sale de acá es `EconomiaResumen`. */
export interface EntradaEconomia {
  rubros:         readonly RubroPresupuesto[];
  moneda:         Moneda;
  ingreso:        Importe;
  costoOperativo: Importe;
  /** Pesos por dólar, o `null` si no se sabe. */
  arsPorUsd:      number | null;
}

/** Un importe en la moneda pedida, o `null` si hace falta el dólar y no está. */
export function enMoneda(i: Importe, moneda: Moneda, arsPorUsd: number | null): number | null {
  if (i.valor === 0 || i.moneda === moneda) return i.valor;
  if (arsPorUsd === null || !(arsPorUsd > 0)) return null;
  return moneda === 'ARS' ? i.valor * arsPorUsd : i.valor / arsPorUsd;
}

/** Si hay algo cargado en una moneda distinta de la que se está mirando. */
export function necesitaDolar(e: EntradaEconomia): boolean {
  return [e.ingreso, e.costoOperativo, ...e.rubros.map(r => r.precio)]
    .some(i => i.valor !== 0 && i.moneda !== e.moneda);
}

const centavos = (v: number) => Math.round(v * 100) / 100;

export function calcularEconomia(e: EntradaEconomia): EconomiaResumen {
  // Sin el dólar, lo cargado en la otra moneda queda sin precio y se avisa. Lo
  // que no puede pasar es mostrar el mismo número con el otro signo.
  const en = (i: Importe) => enMoneda(i, e.moneda, e.arsPorUsd) ?? 0;

  const rubros: RubroCalculado[] = e.rubros.map(r => {
    // El subtotal sale del precio redondeado, que es el que se lee al lado.
    const precioUnit = centavos(en(r.precio));
    return { ...r, precioUnit, subtotal: r.cantidad * precioUnit };
  });
  const total = rubros.reduce((a, r) => a + r.subtotal, 0);

  const mapa = new Map<string, number>();
  for (const r of rubros) mapa.set(r.categoria, (mapa.get(r.categoria) ?? 0) + r.subtotal);
  const porCategoria = [...mapa.entries()].map(([categoria, subtotal]) => ({ categoria, subtotal }))
    .sort((a, b) => b.subtotal - a.subtotal);

  const ingresoAnual = en(e.ingreso);
  const costoOperativoAnual = en(e.costoOperativo);
  const margenAnual = ingresoAnual - costoOperativoAnual;
  const payback_anios = margenAnual > 0 && total > 0 ? total / margenAnual : null;

  return {
    moneda: e.moneda, total, porCategoria, rubros,
    ingresoAnual, costoOperativoAnual, margenAnual, payback_anios,
    cargado: { ingreso: e.ingreso, costoOperativo: e.costoOperativo },
    arsPorUsd: necesitaDolar(e) ? e.arsPorUsd : null,
  };
}

/** Lo que se estaba editando, a partir de lo guardado. */
export function entradaDesdeResumen(r: EconomiaResumen): EntradaEconomia {
  const propio = (valor: number): Importe => ({ valor, moneda: r.moneda });
  return {
    rubros: r.rubros.map(({ subtotal: _s, precioUnit, precio, ...x }) => ({ ...x, precio: precio ?? propio(precioUnit) })),
    moneda: r.moneda,
    ingreso: r.cargado?.ingreso ?? propio(r.ingresoAnual),
    costoOperativo: r.cargado?.costoOperativo ?? propio(r.costoOperativoAnual),
    arsPorUsd: r.arsPorUsd ?? null,
  };
}

/**
 * Los renglones que suman cero porque nadie les puso precio.
 *
 * Con uno solo, el total deja de ser la inversión y el retorno pasa a ser un
 * mínimo: con lo que falta sólo puede ser más largo. Las dos pantallas que los
 * muestran —el panel y el informe— lo dicen.
 */
export function rubrosSinPrecio(rubros: readonly RubroCalculado[]): RubroCalculado[] {
  return rubros.filter(r => r.cantidad !== 0 && r.precioUnit === 0);
}

/** Las notas de los precios publicados que usa este presupuesto, una vez cada una. */
export function notasDePrecio(rubros: ReadonlyArray<Pick<RubroPresupuesto, 'precioRef'>>): string[] {
  const usados = new Set<string | undefined>(rubros.map(r => r.precioRef));
  return Object.entries(PRECIOS_DE_REFERENCIA).filter(([k]) => usados.has(k)).map(([, p]) => p.nota);
}

/** Un total, redondeado a la unidad. */
export function formatearMoneda(v: number, moneda: Moneda, locale?: Locale): string {
  return `${SIGNO[moneda]} ${formatearNumero(Math.round(v), locale)}`;
}

/** Un precio unitario, con centavos si los tiene: redondeado, US$ 10,30 salía «US$ 10». */
export function formatearPrecio(v: number, moneda: Moneda, locale?: Locale): string {
  const c = centavos(v);
  return `${SIGNO[moneda]} ${formatearNumero(c, locale, { decimales: Number.isInteger(c) ? 0 : 2 })}`;
}

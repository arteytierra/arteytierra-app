import type { Traductor } from '@arteytierra/i18n/catalogo';
import { EQUINOCCIOS, nombreDelSolsticio } from './estaciones';
import { gradienteCss, PALETAS_ELEV, PALETAS_PEND, RAMPA_HUMEDAD } from './shaders';
import { CATEGORIAS_ZONA, type CategoriaZona } from './zonificacion';
import { TIPOS_SECTOR, type TipoSector } from './sectores';

/**
 * La leyenda del plano que se exporta: qué capa está prendida y cómo se llama.
 *
 * Vive acá y no adentro de `MapaTerrenoApp` por dos motivos, y el segundo es
 * el que importa. El primero: el archivo grande tiene un techo de 4.200
 * líneas y esto son setenta. El segundo: **esta leyenda tuvo durante meses
 * tres rótulos equivocados en medio planeta** y no había forma de probarlo.
 * Decía «Solsticio de verano (21 dic)» escrito a mano, que en Ámsterdam es el
 * día más corto del año. Como función pura, el test de al lado la interroga
 * con una latitud del norte y con una del trópico.
 *
 * ## Es papel, o sea pantalla
 *
 * Todo lo que sale de acá se traduce. Parece una lista de nombres de capa y no
 * lo es: la leyenda se arma al entrar en modo captura, se puede editar ahí
 * mismo y no se guarda en el proyecto. La regla de la casa —lo que se muestra
 * se traduce, lo que se guarda o se compara, no— cae del lado de la pantalla.
 *
 * Tres de estas oraciones ya estaban traducidas para el panel de capas y la
 * leyenda las repetía en literales de plantilla, al lado de las claves que ya
 * existían y ya estaban pagas. Ver el encabezado de
 * `tests/unit/estetica/textos.test.ts`.
 *
 * ## Los nombres propios y las dos tablas que todavía no hablan
 *
 * Los nombres de un camino, de una aguada, de un pin y de un dibujo los
 * escribió el usuario: van tal cual y no pasan por el traductor.
 *
 * Los rótulos de categoría de zona y de tipo de sector sí pasan por `t()`,
 * aunque hoy salgan en castellano: sus tablas —`CATEGORIAS_ZONA` y
 * `TIPOS_SECTOR`— no están declaradas como bloques traducidos todavía. Es la
 * regla de traducir lo más tarde posible: la tabla devuelve castellano y el
 * borde envuelve, así que el día que la rebanada de zonificación declare esas
 * dos tablas, esta leyenda empieza a hablar portugués sola y nadie tiene que
 * acordarse de volver acá.
 */
export interface ItemLeyenda {
  color?: string;
  dash?:  boolean;
  icon?:  string;
  label:  string;
}

/** Lo que la leyenda necesita saber del mapa. Nada más que esto. */
export interface DatosLeyenda {
  /** Qué capas están prendidas. */
  capas: {
    terreno:       boolean;
    terrariumElev: boolean;
    shaderElev:    boolean;
    shaderPend:    boolean;
    /** Prendida y con qué dibujar: sin desnivel no se pinta nada. */
    shaderHumedad: boolean;
    curvasNivel:   boolean;
    arcSolar:      boolean;
  };
  /** Si el polígono del predio está cerrado (tres mojones o más). */
  hayPredio: boolean;
  /** El rango del hipsométrico global, en metros. */
  terrarium: { min: number; max: number };
  /** El relieve calculado del predio, si se calculó. */
  shader: { elev_min: number; elev_max: number; pend_max: number } | null;
  /** Qué paleta eligió cada shader. */
  paleta: { elev: keyof typeof PALETAS_ELEV; pend: keyof typeof PALETAS_PEND };
  /** Las curvas de nivel: si hay alguna, de qué color y cada cuántos metros. */
  curvas: { hay: boolean; color: string; intervaloM: number | null };
  /**
   * La latitud **del arco solar**, que es la que decide si el solsticio de
   * diciembre es el de verano o el de invierno. Es la del arco y no la del
   * predio porque el arco se puede arrastrar: si la leyenda usara otra, el
   * dibujo y su leyenda podrían volver a contradecirse.
   */
  latArco: number | null;
  zonas:    ReadonlyArray<{ categoria: CategoriaZona; color?: string }>;
  sectores: ReadonlyArray<{ tipo: TipoSector; color?: string }>;
  caminos:  ReadonlyArray<{ color: string; nombre: string }>;
  aguadas:  ReadonlyArray<{ tipo: string; nombre: string }>;
  pines:    ReadonlyArray<{ icono?: string; nombre: string }>;
  dibujos:  ReadonlyArray<{ nombre?: string; tipo: string; color: string }>;
}

/** Los tipos de dibujo que se dibujan con línea de trazos en la leyenda. */
const LINEALES = new Set(['linea', 'curva', 'cota']);

export function construirLeyenda(d: DatosLeyenda, t: Traductor): ItemLeyenda[] {
  const items: ItemLeyenda[] = [];

  if (d.capas.terreno && d.hayPredio) {
    items.push({ color: '#D9A441', label: t('Predio') });
  }
  if (d.capas.terrariumElev) {
    items.push({
      color: 'linear-gradient(90deg,#1565C0,#66BB6A,#FFEE58,#8D6E63)',
      label: t('Hipsométrico global ({min}–{max} m)', {
        min: d.terrarium.min, max: d.terrarium.max,
      }),
    });
  }
  // Con el rango explícito: es una escala relativa a ESTE predio, así que sin
  // los números el color no dice nada (y antes, además, compartía gradiente
  // con el hipsométrico y en la leyenda quedaban indistinguibles).
  if (d.capas.shaderElev && d.shader) {
    items.push({
      color: gradienteCss(PALETAS_ELEV[d.paleta.elev].ramp),
      label: t('Elevación del predio ({min}–{max} m)', {
        min: Math.round(d.shader.elev_min), max: Math.round(d.shader.elev_max),
      }),
    });
  }
  if (d.capas.shaderPend && d.shader) {
    items.push({
      color: gradienteCss(PALETAS_PEND[d.paleta.pend].ramp),
      label: t('Pendiente (0–{max} %)', { max: Math.round(d.shader.pend_max) }),
    });
  }
  if (d.capas.shaderHumedad) {
    items.push({ color: gradienteCss(RAMPA_HUMEDAD), label: t('Dónde se junta la humedad (de seco a húmedo)') });
  }
  // Dos oraciones enteras y no una con un pedazo pegado: el intervalo es
  // opcional y el paréntesis no va en el mismo lugar en todos los idiomas.
  // La clave del intervalo es la que ya tenía el panel de capas, con
  // `{metros}`.
  if (d.capas.curvasNivel && d.curvas.hay) {
    items.push({
      color: d.curvas.color,
      dash:  true,
      label: d.curvas.intervaloM
        ? t('Curvas de nivel (cada {metros} m)', { metros: d.curvas.intervaloM })
        : t('Curvas de nivel'),
    });
  }
  // Los tres rótulos del arco salen de `lib/estaciones.ts` con la latitud,
  // igual que la leyenda del panel solar. Escritos a mano decían «verano» en
  // el PNG de un predio de Ámsterdam, y «verano» o «invierno» en el de uno
  // tropical, donde no es ninguna de las dos cosas.
  if (d.capas.arcSolar) {
    items.push({ color: '#FF5722', dash: true, label: t(nombreDelSolsticio('diciembre', d.latArco).label) });
    items.push({ color: '#43A047', dash: true, label: t(EQUINOCCIOS) });
    items.push({ color: '#1E88E5', dash: true, label: t(nombreDelSolsticio('junio', d.latArco).label) });
  }

  // Una fila por categoría y por tipo, no una por objeto: la leyenda dice qué
  // significa cada color, y diez zonas de la misma categoría son un color.
  const categorias = new Set<CategoriaZona>();
  for (const z of d.zonas) {
    if (categorias.has(z.categoria)) continue;
    categorias.add(z.categoria);
    const def = CATEGORIAS_ZONA[z.categoria];
    items.push({ color: z.color ?? def.color, label: t(def.label) });
  }
  const tipos = new Set<TipoSector>();
  for (const s of d.sectores) {
    if (tipos.has(s.tipo)) continue;
    tipos.add(s.tipo);
    const def = TIPOS_SECTOR[s.tipo];
    items.push({ color: s.color ?? def.color, dash: true, label: t(def.label) });
  }

  // Y de acá para abajo, nombres que escribió el usuario: van tal cual.
  for (const c of d.caminos) items.push({ color: c.color, label: c.nombre });
  for (const a of d.aguadas) {
    items.push(a.tipo === 'represa'
      ? { icon: '🏊', label: a.nombre }
      : { color: a.tipo === 'swale' ? '#26A69A' : '#66BB6A', dash: true, label: a.nombre });
  }
  for (const p of d.pines) items.push({ icon: p.icono, label: p.nombre });
  // Los dibujos anónimos no ensucian la leyenda.
  for (const g of d.dibujos) {
    if (!g.nombre) continue;
    items.push({ color: g.color, dash: LINEALES.has(g.tipo), label: g.nombre });
  }

  return items;
}

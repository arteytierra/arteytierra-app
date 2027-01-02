/**
 * La bitácora de campo: el vocabulario y las reglas, sin tocar la red.
 *
 * Acá viven los tipos, las listas cerradas y la validación de una entrada.
 * El acceso a la base está en `lib/bitacoraCliente.ts`, que es del navegador;
 * este módulo es puro para que lo pueda importar también el servidor, que es
 * quien arma el contexto del asistente del agua.
 *
 * ## Qué es esta bitácora y qué no
 *
 * Es lo que alguien **fue a ver**. Todo lo demás que acequia sabe de un predio
 * sale de una fuente abierta o de un motor que calcula sobre ella; esto sale de
 * una persona parada en el lugar, con la fecha en que estuvo.
 *
 * No confundir con la **bitácora de diseño**, que es la Escala de Permanencia
 * de `EscalaPermanenciaPanel.tsx`: ésa registra lo que se decidió, ésta lo que
 * pasó. Una se deshace con Ctrl+Z y la otra no.
 *
 * ## La medición, que es la parte delicada
 *
 * Una entrada puede traer un número medido en el campo. Eso **no es un
 * resultado del modelo** y no se mezcla con uno: si la varilla dice 1,20 m de
 * agua en la represa y el motor calculó 4.800 m³ de capacidad, no se restan,
 * no se promedian y no se completan entre sí. Por eso la unidad es obligatoria
 * cuando hay valor —un número sin unidad no significa nada— y por eso el
 * contexto del asistente las presenta siempre dichas como medición de campo.
 */

import type { Aviso } from './aviso';
import { distanciaMetros } from './dibujos';
import type { Mojon } from './types';
import type { PuntoAVer } from './irAVer';

/** Las categorías, con lo que cada una registra. Lista cerrada: la base la repite en un CHECK. */
export const CATEGORIAS_BITACORA = {
  obra: {
    etiqueta: 'Obra de agua',
    ejemplo: 'Cómo respondió una zanja, un camellón, un canal o el vertedero de una represa.',
  },
  agua: {
    etiqueta: 'Agua',
    ejemplo: 'Nivel de la represa, una vertiente que apareció, un bajo anegado, un pozo.',
  },
  erosion: {
    etiqueta: 'Erosión',
    ejemplo: 'Una cárcava nueva, un socavón, una barranca que se corrió.',
  },
  suelo: {
    etiqueta: 'Suelo',
    ejemplo: 'Una calicata, una capa dura, un piso de arado, dónde se encharca y no infiltra.',
  },
  vegetacion: {
    etiqueta: 'Vegetación',
    ejemplo: 'Una plantación, el rebrote después del pastoreo, cobertura muerta, una especie que apareció.',
  },
  ganado: {
    etiqueta: 'Ganado',
    ejemplo: 'Dónde pastorearon, un abrevadero, un alambrado, el estado de un potrero.',
  },
  clima: {
    etiqueta: 'Lo que pasó',
    ejemplo: 'La tormenta del sábado, una helada, granizo, una seca que se estira.',
  },
  otro: {
    etiqueta: 'Otro',
    ejemplo: 'Lo que no entra en ninguna de las anteriores.',
  },
} as const;

export type CategoriaBitacora = keyof typeof CATEGORIAS_BITACORA;

export const CATEGORIAS: CategoriaBitacora[] =
  Object.keys(CATEGORIAS_BITACORA) as CategoriaBitacora[];

/**
 * Las unidades con las que alguien mide algo en el campo.
 *
 * Son pocas a propósito: todas se pueden tomar con una cinta, una varilla, un
 * balde o un pluviómetro de plástico. Nada que necesite un instrumento que un
 * predio no tiene, porque un valor que nadie puede verificar no sirve de nada.
 */
export const UNIDADES_BITACORA = {
  mm:   'milímetros (lluvia del pluviómetro, espesor)',
  cm:   'centímetros',
  m:    'metros (profundidad, altura, largo)',
  m3:   'metros cúbicos',
  l:    'litros',
  'l/s': 'litros por segundo (caudal de una vertiente o una salida)',
  ha:   'hectáreas',
  '%':  'por ciento (cobertura, humedad declarada por un aparato)',
} as const;

export type UnidadBitacora = keyof typeof UNIDADES_BITACORA;

export const UNIDADES: UnidadBitacora[] = Object.keys(UNIDADES_BITACORA) as UnidadBitacora[];

/** Tres: lo que entra en una pantalla de teléfono sin volverse un álbum. */
export const MAX_FOTOS = 3;
export const MAX_NOTA = 2_000;
/** El lado mayor al que se achica una foto antes de subirla. */
export const LADO_MAX_FOTO = 1_600;

export interface EntradaBitacora {
  id: string;
  proyecto_id: string;
  /** La fecha del hecho (ISO, `YYYY-MM-DD`), no la de carga. */
  fecha: string;
  lat: number;
  lng: number;
  categoria: CategoriaBitacora;
  nota: string;
  medicion_valor: number | null;
  medicion_unidad: UnidadBitacora | null;
  /** Rutas dentro del bucket privado `bitacora`. No son URLs. */
  fotos: string[];
  created_at: string;
  updated_at: string;
}

export type EntradaNueva = Omit<
  EntradaBitacora, 'id' | 'created_at' | 'updated_at'
>;

/**
 * Un predio en la lista de la pantalla, con un punto para posar el primer pin.
 *
 * Vive acá y no en el componente porque lo arma el servidor: un modulo de
 * servidor no importa de uno `'use client'`.
 */
export interface UsoDeBitacora {
  hechas: number;
  tope: number;
}

export interface ProyectoDeBitacora {
  id: string;
  nombre: string;
  /** Ver `puntoDelPredio`. */
  lat: number | null;
  lng: number | null;
  /** Lo que el modelo marcó y falta ir a ver. */
  aVer: PuntoAVer[];
}

/**
 * El punto que representa a un predio: el promedio de sus mojones.
 *
 * No es el centroide del polígono —el promedio de los vértices se corre hacia el
 * lado donde hay más vértices— y por eso no sirve para calcular nada sobre el
 * terreno. Alcanza para lo que no distingue un par de kilómetros: posar el
 * primer pin y pedir el pronóstico.
 */
export function puntoDelPredio(mojones: unknown): { lat: number; lng: number } | null {
  if (!Array.isArray(mojones) || mojones.length === 0) return null;
  const m = mojones as Mojon[];
  return {
    lat: m.reduce((s, x) => s + x.lat, 0) / m.length,
    lng: m.reduce((s, x) => s + x.lng, 0) / m.length,
  };
}

/**
 * Lo anotado, agrupado por lugar: del que se anotó último al que hace más.
 *
 * Cada grupo empieza en su entrada más nueva y junta las que están a `radioM`
 * metros de ella o menos.
 */
export function agruparPorLugar<T extends { lat: number; lng: number; fecha: string }>(
  entradas: readonly T[], radioM: number,
): Array<[T, ...T[]]> {
  let quedan = [...entradas].sort((a, b) => b.fecha.localeCompare(a.fecha));
  const lugares: Array<[T, ...T[]]> = [];
  while (quedan.length > 0) {
    const [ultima, ...resto] = quedan as [T, ...T[]];
    const cerca = (e: T) => distanciaMetros(ultima.lat, ultima.lng, e.lat, e.lng) <= radioM;
    lugares.push([ultima, ...resto.filter(cerca)]);
    quedan = resto.filter((e) => !cerca(e));
  }
  return lugares;
}

export function esCategoria(v: unknown): v is CategoriaBitacora {
  return typeof v === 'string' && v in CATEGORIAS_BITACORA;
}

export function esUnidad(v: unknown): v is UnidadBitacora {
  return typeof v === 'string' && v in UNIDADES_BITACORA;
}

/** Lo que se le contesta a quien quiso guardar una entrada incompleta. */
export const PLANTILLAS_ENTRADA = {
  sin_proyecto: 'La entrada tiene que pertenecer a un proyecto guardado.',
  sin_fecha: 'Poné la fecha en que pasó.',
  fecha_inexistente: 'Esa fecha no existe.',
  futuro: 'No se puede anotar algo que todavía no pasó.',
  sin_punto: 'Falta el punto donde pasó: tocá «Estoy acá», usá el centro del predio o escribí las coordenadas.',
  sin_categoria: 'Elegí de qué se trata.',
  sin_nota: 'Escribí qué viste. Una foto sola no dice qué se estaba mirando.',
  nota_larga: 'La nota no puede pasar de {maximo} caracteres.',
  no_es_numero: 'La medición tiene que ser un número.',
  sin_unidad: 'Una medición sin unidad es un número sin significado: elegí la unidad.',
  sin_valor: 'Pusiste la unidad pero no el valor medido.',
  muchas_fotos: 'Hasta {maximo} fotos por entrada.',
} as const;

/**
 * Qué le falta o qué está mal a una entrada, o `null` si está bien.
 *
 * Es la misma regla que la base aplica con sus CHECK; acá existe para avisar antes
 * de salir a la red y para que el mensaje sea una oración y no un error de Postgres.
 *
 * @param hoy La fecha de referencia, inyectada para que el test no dependa del reloj.
 */
export function validarEntrada(e: EntradaNueva, hoy: Date = new Date()): Aviso | null {
  if (!e.proyecto_id) return { clave: PLANTILLAS_ENTRADA.sin_proyecto };

  if (!/^\d{4}-\d{2}-\d{2}$/.test(e.fecha)) return { clave: PLANTILLAS_ENTRADA.sin_fecha };
  const fecha = new Date(`${e.fecha}T12:00:00Z`);
  if (Number.isNaN(fecha.getTime())) return { clave: PLANTILLAS_ENTRADA.fecha_inexistente };
  // Una observación del futuro no es una observación. El margen de un día
  // cubre al que carga desde un huso horario adelantado al del servidor.
  const limite = new Date(hoy.getTime() + 24 * 60 * 60 * 1000);
  if (fecha > limite) return { clave: PLANTILLAS_ENTRADA.futuro };

  if (!Number.isFinite(e.lat) || e.lat < -90 || e.lat > 90
    || !Number.isFinite(e.lng) || e.lng < -180 || e.lng > 180) {
    return { clave: PLANTILLAS_ENTRADA.sin_punto };
  }

  if (!esCategoria(e.categoria)) return { clave: PLANTILLAS_ENTRADA.sin_categoria };

  const nota = e.nota.trim();
  if (!nota) return { clave: PLANTILLAS_ENTRADA.sin_nota };
  if (nota.length > MAX_NOTA) {
    return { clave: PLANTILLAS_ENTRADA.nota_larga, datos: { maximo: MAX_NOTA } };
  }

  // Las dos mitades de una medición viajan juntas o no viajan.
  const hayValor = e.medicion_valor !== null && e.medicion_valor !== undefined;
  if (hayValor && !Number.isFinite(e.medicion_valor)) {
    return { clave: PLANTILLAS_ENTRADA.no_es_numero };
  }
  if (hayValor && !esUnidad(e.medicion_unidad)) return { clave: PLANTILLAS_ENTRADA.sin_unidad };
  if (!hayValor && e.medicion_unidad) return { clave: PLANTILLAS_ENTRADA.sin_valor };

  if (e.fotos.length > MAX_FOTOS) {
    return { clave: PLANTILLAS_ENTRADA.muchas_fotos, datos: { maximo: MAX_FOTOS } };
  }

  return null;
}

/**
 * La ruta de una foto dentro del bucket.
 *
 * El primer nivel es el id del usuario porque es lo único que la política de
 * `storage.objects` puede verificar sin consultar otra tabla.
 */
export function caminoFoto(userId: string, proyectoId: string, extension: string): string {
  const ext = extension.replace(/[^a-z0-9]/gi, '').toLowerCase() || 'jpg';
  const id = globalThis.crypto.randomUUID();
  return `${userId}/${proyectoId}/${id}.${ext}`;
}

/** Una fila de PostgREST, pasada a entrada, sin confiar en lo que vino. */
export function aEntrada(r: Record<string, unknown>): EntradaBitacora {
  const valor = r['medicion_valor'];
  const unidad = r['medicion_unidad'];
  return {
    id:          String(r['id'] ?? ''),
    proyecto_id: String(r['proyecto_id'] ?? ''),
    fecha:       String(r['fecha'] ?? ''),
    lat:         Number(r['lat'] ?? 0),
    lng:         Number(r['lng'] ?? 0),
    categoria:   esCategoria(r['categoria']) ? r['categoria'] : 'otro',
    nota:        String(r['nota'] ?? ''),
    // La base los guarda juntos o ninguno; si llegara sólo uno, se descarta la
    // medición entera en vez de mostrar un número sin unidad.
    medicion_valor:  valor != null && esUnidad(unidad) ? Number(valor) : null,
    medicion_unidad: valor != null && esUnidad(unidad) ? unidad : null,
    fotos:       Array.isArray(r['fotos']) ? (r['fotos'] as unknown[]).map(String) : [],
    created_at:  String(r['created_at'] ?? ''),
    updated_at:  String(r['updated_at'] ?? ''),
  };
}

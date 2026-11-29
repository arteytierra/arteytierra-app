/**
 * Capas de usuario para los elementos de dibujo libre.
 * Los dibujos llevan capaId (opcional); los que no lo tienen caen en la capa default.
 * La visibilidad por capa NO se persiste ni entra al historial de undo
 * (mismo criterio que ocultosIds).
 */

export interface CapaUsuario {
  id:     string;
  nombre: string;
  orden:  number;
  color?: string;   // color de la capa (recolorea sus dibujos)
}

export const CAPA_DEFAULT_ID = 'default';

/**
 * Plantilla "Escala de permanencia" de P.A. Yeomans (Keyline), en orden de
 * permanencia (de lo más permanente a lo más cambiable). Es el andamiaje para
 * organizar el diseño del predio capa por capa, y viene pre-armada por defecto.
 *
 * **Estos ocho nombres no se traducen.** No son rótulos de pantalla: se
 * escriben como `nombre` de una carpeta, quedan guardados en el proyecto y
 * salen en el DXF. Traducirlos daría proyectos donde cada carpeta habla del
 * idioma que tenía puesto quien la creó, y ese nombre además se compara
 * —`crearCapasKeyline` lo usa para no duplicar—.
 */
export const PLANTILLA_KEYLINE: string[] = [
  'Clima', 'Geografía', 'Agua', 'Accesos',
  'Sistemas', 'Estructuras', 'Subdivisiones', 'Suelo',
];

/** Id estable de cada carpeta de la Escala pre-armada (idéntico entre proyectos). */
export const idKeyline = (i: number) => `keyline-${i + 1}`;

/** ¿Las 8 carpetas de la Escala ya están todas creadas? (para no ofrecer la plantilla de nuevo) */
export function tieneEscalaCompleta(capas: CapaUsuario[]): boolean {
  const ids = new Set(capas.map(c => c.id));
  return PLANTILLA_KEYLINE.every((_, i) => ids.has(idKeyline(i)));
}

/** Tipos de elemento que se archivan solos en una carpeta de la Escala. */
export type TipoElementoCapa = 'dibujo' | 'camino' | 'aguada' | 'zona' | 'sector' | 'pin' | 'cuenca';

/**
 * Carpeta de la Escala donde cae por defecto cada herramienta (auto-archivado):
 * camino→Accesos, agua/cuenca→Agua, zona→Sistemas, sector→Clima, estructura/pin→Estructuras.
 * Devuelve undefined para 'dibujo' (usa la capa activa). Si la carpeta no existe
 * (el usuario la borró), capaDeElemento cae a la carpeta default.
 */
export function carpetaEscalaPara(tipo: TipoElementoCapa): string | undefined {
  switch (tipo) {
    case 'camino': return idKeyline(3); // 4 · Accesos
    case 'aguada': return idKeyline(2); // 3 · Agua
    case 'cuenca': return idKeyline(2); // 3 · Agua
    case 'zona':   return idKeyline(4); // 5 · Sistemas
    case 'sector': return idKeyline(0); // 1 · Clima
    case 'pin':    return idKeyline(5); // 6 · Estructuras
    default:       return undefined;    // dibujo → capa activa
  }
}

/**
 * Estado inicial de capas: la carpeta catch-all "Dibujos" (default, donde caen los
 * elementos sin capa) + las 8 carpetas de la Escala de permanencia ya creadas,
 * para que el usuario organice sin tener que armarlas a mano. Quien no las quiera
 * puede borrarlas; la carpeta "Dibujos" no se puede borrar.
 */
export const CAPAS_USUARIO_INICIAL: CapaUsuario[] = [
  { id: CAPA_DEFAULT_ID, nombre: 'Dibujos', orden: 0 },
  ...PLANTILLA_KEYLINE.map((factor, i) => ({
    id:     idKeyline(i),
    nombre: `${i + 1} · ${factor}`,
    orden:  i + 1,
  })),
];

export function crearCapaUsuario(nombre: string, existentes: CapaUsuario[]): CapaUsuario {
  return {
    id:     crypto.randomUUID(),
    nombre: nombre || `Capa ${existentes.length + 1}`,
    orden:  Math.max(...existentes.map(c => c.orden), -1) + 1,
  };
}

/** Capa efectiva de un elemento (sin capaId → default). */
export function capaDeElemento(capaId: string | undefined, capas: CapaUsuario[]): string {
  if (capaId && capas.some(c => c.id === capaId)) return capaId;
  return CAPA_DEFAULT_ID;
}

/**
 * Crea las carpetas de la Escala que falten.
 *
 * **El id tiene que ser `idKeyline(i)`**, el mismo que usa
 * `CAPAS_USUARIO_INICIAL`, porque todo el resto del sistema identifica estas
 * carpetas por id y no por nombre: `tieneEscalaCompleta` decide con él si
 * ofrecer este botón, y `carpetaEscalaPara` devuelve `keyline-4` para
 * archivar un camino. Hasta ahora nacían con `crypto.randomUUID()`, y eso
 * rompía las dos cosas en silencio: el botón no desaparecía nunca —la Escala
 * jamás quedaba «completa»— y cada camino, aguada, zona o pin nuevo caía en
 * la carpeta «Dibujos» en vez de la suya, porque `capaDeElemento` no encontraba
 * el id y degradaba al default. Nada fallaba a la vista; el auto-archivado
 * simplemente dejaba de pasar.
 *
 * El resguardo por nombre se queda, y es para los proyectos que ya apretaron
 * el botón: tienen una carpeta «4 · Accesos» con otro id, y crear la de id
 * estable al lado les dejaría dos carpetas iguales en pantalla. Esos proyectos
 * siguen viendo el botón. Adoptar su carpeta —reescribirle el id y con él el
 * `capaId` de cada elemento guardado— es tocar el proyecto de alguien y se
 * decide aparte, no como efecto de otra cosa.
 */
export function crearCapasKeyline(existentes: CapaUsuario[]): CapaUsuario[] {
  let orden = Math.max(...existentes.map(c => c.orden), -1);
  const idsExistentes = new Set(existentes.map(c => c.id));
  const nombresExistentes = new Set(existentes.map(c => c.nombre.toLowerCase()));
  const nuevas: CapaUsuario[] = [];
  PLANTILLA_KEYLINE.forEach((factor, i) => {
    const nombre = `${i + 1} · ${factor}`;
    if (idsExistentes.has(idKeyline(i))) return;
    if (nombresExistentes.has(nombre.toLowerCase())) return;
    nuevas.push({ id: idKeyline(i), nombre, orden: ++orden });
  });
  return nuevas;
}

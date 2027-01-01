/**
 * Análisis de sectores: influencias externas del predio.
 * Sectores calculados (desde clima/topo) + sectores dibujados manualmente.
 * Referencia metodológica: diseño en permacultura (Mollison, Holmgren).
 */
import type { Aviso } from './aviso';
import type { DatosClima } from './clima';
import type { DatosTopografia } from './topografia';
import { azimutDeRumbo, rosaDelViento, rumboDeAzimut, vientoDeLaEstacionFria } from './viento';

export type TipoSector =
  | 'sol_verano'
  | 'sol_invierno'
  | 'viento_ppal'
  | 'viento_frio'
  | 'viento_calido'
  | 'fuego'
  | 'inundacion'
  | 'helada'
  | 'contaminacion'
  | 'fauna'
  | 'polinizadores'
  | 'privacidad'
  | 'vista_positiva'
  | 'vista_negativa'
  | 'ruido'
  | 'acceso'
  | 'personalizado';

export const TIPOS_SECTOR: Record<TipoSector, {
  label:       string;
  descripcion: string;
  color:       string;
  colorTw:     string;
  icono:       string;
}> = {
  sol_verano:     { label: 'Sol de verano',       descripcion: 'Trayectoria alta del sol, verano',       color: '#FFD54F', colorTw: 'bg-yellow-300',  icono: '☀️' },
  sol_invierno:   { label: 'Sol de invierno',     descripcion: 'Trayectoria baja del sol, invierno',     color: '#FFB300', colorTw: 'bg-amber-400',   icono: '🌤️' },
  viento_ppal:    { label: 'Viento predominante', descripcion: 'Dirección del viento principal',         color: '#81D4FA', colorTw: 'bg-sky-200',    icono: '💨' },
  // «De la estación fría» y no «frío»: lo que se mide es el viento
  // predominante del trimestre más frío, que es el que una cortina tiene que
  // frenar. De dónde entran las irrupciones de aire frío es otra pregunta y
  // este sector no la contesta. Ver la cabecera de `lib/viento.ts`.
  viento_frio:    { label: 'Viento de la estación fría', descripcion: 'Viento predominante del trimestre más frío', color: '#B3E5FC', colorTw: 'bg-sky-100', icono: '🌬️' },
  viento_calido:  { label: 'Brisa cálida',        descripcion: 'Viento cálido / brisa de verano',        color: '#FFCC80', colorTw: 'bg-orange-200', icono: '🍃' },
  fuego:          { label: 'Riesgo de incendio',  descripcion: 'Zona de mayor riesgo de incendio',       color: '#FF7043', colorTw: 'bg-orange-500', icono: '🔥' },
  inundacion:     { label: 'Riesgo de inundación',descripcion: 'Área susceptible a anegamiento',         color: '#29B6F6', colorTw: 'bg-blue-400',   icono: '💧' },
  helada:         { label: 'Bolsón de helada',    descripcion: 'Acumulación de aire frío / heladas',     color: '#B39DDB', colorTw: 'bg-indigo-200', icono: '❄️' },
  contaminacion:  { label: 'Deriva / contaminación', descripcion: 'Agroquímicos, humo, polvo de vecinos', color: '#A1887F', colorTw: 'bg-stone-400', icono: '☣️' },
  fauna:          { label: 'Corredor de fauna',   descripcion: 'Paso de fauna nativa, biodiversidad',    color: '#8D6E63', colorTw: 'bg-amber-800',  icono: '🦌' },
  polinizadores:  { label: 'Polinizadores',       descripcion: 'Flujo de abejas y polinizadores',        color: '#FFD54F', colorTw: 'bg-yellow-300', icono: '🐝' },
  privacidad:     { label: 'Privacidad / miradas',descripcion: 'Miradas externas a tapar con vegetación',color: '#90A4AE', colorTw: 'bg-slate-400',  icono: '👁️' },
  vista_positiva: { label: 'Vista positiva',      descripcion: 'Paisaje, cerros, vegetación linda',      color: '#A5D6A7', colorTw: 'bg-green-200',  icono: '🏔️' },
  vista_negativa: { label: 'Vista negativa',      descripcion: 'Ruta, industria, construcción fea',      color: '#BDBDBD', colorTw: 'bg-gray-300',   icono: '🏭' },
  ruido:          { label: 'Fuente de ruido',     descripcion: 'Ruta, vecinos, actividad industrial',    color: '#CE93D8', colorTw: 'bg-purple-200', icono: '📢' },
  acceso:         { label: 'Acceso al predio',    descripcion: 'Entrada, caminos, portal',               color: '#8D6E63', colorTw: 'bg-stone-400',  icono: '🚪' },
  personalizado:  { label: 'Personalizado',       descripcion: 'Sector de uso personalizado',            color: '#90A4AE', colorTw: 'bg-slate-300',  icono: '📍' },
};

// ─── Tipos ────────────────────────────────────────────────────────────────────

export interface Sector {
  id:       string;
  tipo:     TipoSector;
  nombre:   string;
  vertices: Array<{ lat: number; lng: number }>;
  notas:    string;
  auto:     boolean;   // true = generado automáticamente desde datos
  color?:   string;   // hex personalizado; si no se define usa TIPOS_SECTOR[tipo].color
  capaId?:  string;   // carpeta de usuario (Escala de permanencia) donde está archivado
}

// ─── Sectores automáticos desde datos ────────────────────────────────────────

/**
 * Un sector que propone la app. El nombre y la nota no son texto todavía: la
 * pantalla los cierra en su idioma, y al aplicarlo al plano se guardan escritos,
 * porque desde ahí el sector es de quien lo puso y lo puede editar.
 */
export interface SectorAuto extends Omit<Sector, 'nombre' | 'notas'> {
  nombre: Aviso;
  /** La nota, oración por oración. */
  notas:  Aviso[];
}

export const PLANTILLAS_SECTOR = {
  viento: 'Viento {rumbo}',
  viento_de_donde: 'Dirección predominante del viento: {rumbo} ({azimut}°), media de los {meses} meses medidos.',
  viento_partido: 'La rosa está partida (concentración {concentracion}): en el año el viento entra por más de un lado y una sola flecha no lo describe.',
  viento_parejo: 'Concentración {concentracion} de 1: el viento entra casi siempre por el mismo lado.',
  viento_frio: 'Viento de la estación fría ({rumbo})',
  trimestre_frio: 'Trimestre más frío: {meses}.',
  anio_entero: 'Esos meses no traen dirección, así que se usó el año entero.',
  viento_entra: 'El viento entra del {rumbo} ({azimut}°), medido.',
  dos_cortinas: 'La rosa de esos meses está partida: una sola cortina perpendicular no alcanza, hacen falta dos con orientaciones distintas.',
  una_cortina: 'Una cortina forestal perpendicular a ese rumbo es la que más resguardo da.',
  solsticio_alto: 'Sol del solsticio alto',
  noche_polar: 'Noche polar',
  sin_sol: 'En esta latitud el sol no sale ese día: no hay recorrido que dibujar.',
  sol_verano: 'Sol de verano (trayectoria alta)',
  sol_invierno: 'Sol de invierno (trayectoria baja)',
  verano: 'En el solsticio de verano el sol sale por el {salida} y se pone por el {puesta}, y pasa por el {lado} a máxima elevación.',
  verano_sin_puesta: 'En el solsticio de verano el sol no se pone: da la vuelta completa al horizonte, y pasa por el {lado} a máxima elevación.',
  invierno: 'En el solsticio de invierno el sol sale por el {salida} y se pone por el {puesta}, con una trayectoria baja hacia el {lado}. Es la que manda para invernaderos, termosifones y sombra de invierno.',
  fuego: 'Riesgo de fuego (ladera {rumbo})',
  escurre: 'Escurrimiento hacia el {rumbo}.',
  ladera_al_sol: 'Ladera expuesta al sol → mayor desecación → riesgo alto.',
  ladera_umbria: 'Ladera umbría → menor desecación → riesgo moderado.',
  pendiente: 'Pendiente: {pct} %.',
} as const;

export function calcularSectoresAuto(
  lat: number,
  clima: DatosClima | null,
  topo: DatosTopografia | null,
): SectorAuto[] {
  const T = PLANTILLAS_SECTOR;
  const sectores: SectorAuto[] = [];

  // Sectores de viento desde la serie medida. Los dos salen de `lib/viento.ts`
  // con media vectorial: una dirección no se promedia sumando grados, y el
  // viento frío ya no lo decide la latitud. Ver la cabecera de ese archivo.
  if (clima) {
    const anual = rosaDelViento(clima.meses);
    if (anual) {
      sectores.push({
        id:       'auto-viento',
        tipo:     'viento_ppal',
        nombre:   { clave: T.viento, rotulos: { rumbo: anual.rumbo } },
        vertices: [],  // no tiene geometría — mostrar como flecha/info
        notas: [
          { clave: T.viento_de_donde, rotulos: { rumbo: anual.rumbo }, datos: { azimut: anual.az_deg, meses: anual.n } },
          {
            clave: anual.disperso ? T.viento_partido : T.viento_parejo,
            datos: { concentracion: anual.concentracion },
          },
        ],
        auto:     true,
      });
    }

    const fria = vientoDeLaEstacionFria(clima.meses);
    if (fria) {
      sectores.push({
        id:    'auto-viento-frio',
        tipo:  'viento_frio',
        nombre: { clave: T.viento_frio, rotulos: { rumbo: fria.rumbo } },
        vertices: [],
        notas: [
          fria.periodo === 'trimestre_frio'
            ? { clave: T.trimestre_frio, rotulos: { meses: fria.meses } }
            : { clave: T.anio_entero },
          { clave: T.viento_entra, rotulos: { rumbo: fria.rumbo }, datos: { azimut: fria.az_deg } },
          { clave: fria.disperso ? T.dos_cortinas : T.una_cortina },
        ],
        auto: true,
      });
    }
  }

  // Sectores de sol. Estaban detrás de un `if (lat < 0)`: un predio de España,
  // Canadá o los Países Bajos no recibía ninguno y nada avisaba por qué. Y el
  // texto del sur estaba copiado de bibliografía del norte: decía que en verano
  // el sol sale por el NE y se pone por el NO, que es el recorrido de verano del
  // hemisferio NORTE. Medido con el propio motor en Córdoba, el 21 de diciembre
  // el sol sale con azimut 116° (ESE) y se pone con 244° (OSO). El recorrido
  // NE→NO es, en el sur, el de INVIERNO. Estaban al revés.
  //
  // Ahora los rumbos se calculan y no se afirman.
  for (const cual of ['verano', 'invierno'] as const) {
    const doy = doyDelSolsticio(cual, lat);
    const s = azimutsSolsticio(lat, doy);
    const alto = cual === 'verano';
    const comun = {
      id: `auto-sol-${cual}`,
      tipo: alto ? 'sol_verano' as const : 'sol_invierno' as const,
      vertices: [], auto: true,
    };

    if (s.siempreAbajo) {
      sectores.push({
        ...comun,
        nombre: { clave: alto ? T.solsticio_alto : T.noche_polar },
        notas: [{ clave: T.sin_sol }],
      });
      continue;
    }

    const rotulos = { lado: s.porElNorte ? 'norte' : 'sur' };
    sectores.push({
      ...comun,
      nombre: { clave: alto ? T.sol_verano : T.sol_invierno },
      notas: [alto && s.siempreArriba
        ? { clave: T.verano_sin_puesta, rotulos }
        : {
          clave: alto ? T.verano : T.invierno,
          rotulos: { ...rotulos, salida: rumboDeAzimut(s.amanecer), puesta: rumboDeAzimut(s.atardecer) },
        }],
    });
  }

  // Sector fuego desde topografía
  if (topo) {
    sectores.push({
      id:    'auto-fuego',
      tipo:  'fuego',
      nombre: { clave: T.fuego, rotulos: { rumbo: topo.orientacion } },
      vertices: [],
      notas: [
        { clave: T.escurre, rotulos: { rumbo: topo.orientacion } },
        { clave: laderaAlSol(topo.orientacion, lat) ? T.ladera_al_sol : T.ladera_umbria },
        { clave: T.pendiente, datos: { pct: topo.pendiente_pct } },
      ],
      auto: true,
    });
  }

  return sectores;
}

// ─── Generación de vértices (geometría aproximada) ────────────────────────────

const DEG_S = Math.PI / 180;
const RAD_S = 180 / Math.PI;

/**
 * La rosa de los vientos vive en `lib/viento.ts`, que es el único lugar donde se
 * decide un rumbo. Había tres copias —una de 8 puntas en `cortinas.ts` y dos de
 * 16 acá y en `clima.ts`—, así que el mismo azimut salía rotulado «NE» en un
 * panel y «ENE» en otro. Se re-exporta porque medio repo la importa de acá.
 */
export { azimutDeRumbo, rumboDeAzimut };

/** Rumbo → azimut para los sectores que lo reciben como texto (orientación de
 *  ladera). Un texto que no es un rumbo cae al norte, como antes. */
function dirAzimut(dir: string): number { return azimutDeRumbo(dir) ?? 0; }

/**
 * Qué día del año es el solsticio de verano y cuál el de invierno.
 *
 * En el norte el sol está más alto el 21 de junio (doy 172) y más bajo el 21 de
 * diciembre (355); en el sur es al revés. La geometría mapeaba `sol_verano` al
 * 21 de diciembre siempre, así que en el norte el sector "de verano" dibujaba el
 * arco de invierno.
 */
export function doyDelSolsticio(cual: 'verano' | 'invierno', lat: number): number {
  const junio = 172;
  const diciembre = 355;
  const alto = lat >= 0 ? junio : diciembre;
  return cual === 'verano' ? alto : (alto === junio ? diciembre : junio);
}

/** Genera una cuña (pie-slice) desde centro hacia un arco azimutal. */
function arcoPolar(
  centro: { lat: number; lng: number },
  azDesde: number,   // inicio del arco (horario desde N)
  azHasta: number,   // fin del arco (avanzando en sentido horario)
  radio_m: number,
  nPts = 30,
): Array<{ lat: number; lng: number }> {
  const cosLat = Math.cos(centro.lat * DEG_S);
  const hasta  = azHasta <= azDesde ? azHasta + 360 : azHasta;
  const pts: Array<{ lat: number; lng: number }> = [{ ...centro }];
  for (let i = 0; i <= nPts; i++) {
    const az = ((azDesde + (hasta - azDesde) * i / nPts) % 360 + 360) % 360;
    const r  = az * DEG_S;
    pts.push({
      lat: centro.lat + radio_m * Math.cos(r) / 111320,
      lng: centro.lng + radio_m * Math.sin(r) / (111320 * cosLat),
    });
  }
  return pts;
}

/**
 * Cuña centrada en un azimut con amplitud dada.
 *
 * Exportada para el generador de la pieza A del encargo 04: el sector del
 * viento mes a mes tiene que ser la MISMA geometría que dibuja este panel
 * —misma amplitud, mismo barrido horario— o el video mostraría una cuña que la
 * app no dibuja.
 */
export function cuña(
  centro: { lat: number; lng: number },
  azCentro: number,
  amplitud: number,
  radio_m: number,
): Array<{ lat: number; lng: number }> {
  return arcoPolar(centro, azCentro - amplitud / 2, azCentro + amplitud / 2, radio_m);
}

/** Azimuts de amanecer y atardecer para un día del año. */
/**
 * Azimuts de salida y puesta del sol, y por qué lado del cielo pasa.
 *
 * `porElNorte` no es el hemisferio: es si la declinación del día queda al norte
 * de la latitud del predio. En Córdoba el sol pasa por el norte los 365 días; en
 * Ámsterdam, por el sur; en Quito depende del mes. De eso depende para qué lado
 * se dibuja el arco, y dibujarlo para el lado que no es pone la sombra de la casa
 * enfrente en vez de detrás.
 *
 * Arriba del círculo polar el sol puede no ponerse o no salir. Antes devolvía un
 * arco de este a oeste, que no es ninguna de las dos cosas.
 */
export function azimutsSolsticio(lat: number, doy: number): {
  amanecer: number;
  atardecer: number;
  porElNorte: boolean;
  siempreArriba: boolean;
  siempreAbajo: boolean;
} {
  const phi  = lat * DEG_S;
  const decl = 23.45 * DEG_S * Math.sin(2 * Math.PI * (284 + doy) / 365);
  const porElNorte = decl > phi;
  const cosWs = -Math.tan(phi) * Math.tan(decl);
  if (cosWs <= -1) {
    return { amanecer: 0, atardecer: 360, porElNorte, siempreArriba: true, siempreAbajo: false };
  }
  if (cosWs >= 1) {
    return { amanecer: 0, atardecer: 0, porElNorte, siempreArriba: false, siempreAbajo: true };
  }

  const Hs = Math.acos(cosWs);

  function az(H: number) {
    const sinAlt = Math.sin(phi) * Math.sin(decl) + Math.cos(phi) * Math.cos(decl) * Math.cos(H);
    const alt    = Math.asin(Math.max(-1, Math.min(1, sinAlt)));
    const r = Math.atan2(
      -Math.cos(decl) * Math.sin(H),
      Math.sin(decl) * Math.cos(phi) - Math.cos(decl) * Math.cos(H) * Math.sin(phi),
    );
    void alt; // horizon approximation — ignores refraction
    return ((r * RAD_S) + 360) % 360;
  }

  return { amanecer: az(-Hs), atardecer: az(+Hs), porElNorte, siempreArriba: false, siempreAbajo: false };
}

/**
 * El arco que recorre el sol ese día, barrido por el lado correcto.
 *
 * `arcoPolar` barre en sentido horario del primer azimut al segundo. Yendo del
 * atardecer al amanecer se pasa por el norte, que es lo que corresponde cuando
 * el sol culmina al norte; en el hemisferio norte hay que ir del amanecer al
 * atardecer para pasar por el sur. Con el orden fijo, un predio de Ámsterdam
 * recibía el arco espejado: el sol dibujado detrás de la casa y no delante.
 */
function arcoDelSol(
  centro: { lat: number; lng: number },
  lat: number,
  doy: number,
  radio_m: number,
): Array<{ lat: number; lng: number }> {
  const s = azimutsSolsticio(lat, doy);
  if (s.siempreAbajo) return [];
  if (s.siempreArriba) return arcoPolar(centro, 0, 359.9, radio_m, 60);
  return s.porElNorte
    ? arcoPolar(centro, s.atardecer, s.amanecer, radio_m)
    : arcoPolar(centro, s.amanecer, s.atardecer, radio_m);
}

/**
 * Genera vértices aproximados para un sector automático.
 * Devuelve un polígono (cuña/arco) centrado en (lat, lng) con radio radio_m.
 */
export function generarVerticesSector(
  tipo: TipoSector,
  lat: number,
  lng: number,
  radio_m: number,
  clima: DatosClima | null,
  topo: DatosTopografia | null,
): Array<{ lat: number; lng: number }> {
  const centro = { lat, lng };

  switch (tipo) {
    case 'sol_verano': {
      return arcoDelSol(centro, lat, doyDelSolsticio('verano', lat), radio_m);
    }
    case 'sol_invierno': {
      return arcoDelSol(centro, lat, doyDelSolsticio('invierno', lat), radio_m);
    }
    case 'viento_ppal': {
      // Sin clima no hay dirección, y una cuña al norte por defecto es una
      // afirmación sobre el predio que nadie midió.
      const anual = clima ? rosaDelViento(clima.meses) : null;
      if (!anual) return [];
      return cuña(centro, anual.az_deg, 70, radio_m);
    }
    case 'viento_frio': {
      // Este módulo decía SO en el sur y NO en el norte —el Pampero—, y
      // `cortinas.ts` decía S y N: dos respuestas para la misma pregunta, y la
      // cuña del sector caía en un lado mientras la cortina sugerida iba en el
      // otro. Ahora las dos leen el mismo dato medido, y las TRES respuestas
      // anteriores estaban mal: la serie de POWER da NO en Córdoba, SO en
      // Ámsterdam y NE en Chiapas para el trimestre más frío de cada uno.
      const fria = clima ? vientoDeLaEstacionFria(clima.meses) : null;
      if (!fria) return [];
      return cuña(centro, fria.az_deg, 55, radio_m);
    }
    case 'fuego': {
      const az = topo ? dirAzimut(topo.orientacion) : (lat < 0 ? 0 : 180);
      return cuña(centro, az, 90, radio_m);
    }
    case 'inundacion': {
      // El agua fluye en la dirección de la pendiente (orientacion)
      const az = topo ? dirAzimut(topo.orientacion) : 180;
      return cuña(centro, az, 80, radio_m);
    }
    default:
      return cuña(centro, 0, 90, radio_m);
  }
}

/** Si la ladera mira al ecuador: es la que más se seca y la de más riesgo. */
function laderaAlSol(orient: string, lat: number): boolean {
  return lat < 0
    ? ['N', 'NNE', 'NE', 'NNO', 'NO'].includes(orient)
    : ['S', 'SSE', 'SE', 'SSO', 'SO'].includes(orient);
}

/**
 * Contexto vivo del predio (D1) — datos abiertos (GBIF, OSM/Nominatim, Overpass).
 * Ubicación administrativa, biodiversidad observada en el radio (reinos, especies,
 * categorías de amenaza IUCN) y entorno OSM (agua, áreas protegidas, poblados).
 * Orientativo — depende de la densidad de observaciones ciudadanas (iNaturalist,
 * eBird…) agregadas por GBIF.
 */
import { formatearNumero } from '@arteytierra/i18n/numeros';
import { oracion } from './aviso';
import { Falla } from './falla';
import type { Mojon } from './types';
import { titulo, ubicacionTexto, type ContextoActual } from './contextoActual';

export interface Ubicacion {
  localidad:    string | null;
  departamento: string | null;
  provincia:    string | null;
  pais:         string | null;
  /**
   * La división que Nominatim pone en `suburb` dentro de una conurbación.
   *
   * En Chile es la **comuna**, que es la unidad del censo: un punto en Ñuñoa
   * devuelve `city: "Santiago"` y `suburb: "Ñuñoa"`, así que sin este campo la
   * capa de pueblos originarios habría contestado con la comuna de Santiago.
   * En otros países acá viene un barrio y ninguna capa lo mira.
   *
   * Opcional porque los payloads de `/api/entorno` cacheados desde antes no lo
   * traen: quien lo use tiene que poder contestar sin él.
   */
  comuna?:      string | null;
}

export interface Biodiversidad {
  total:     number;
  especies:  Array<{ nombre: string; obs: number }>;
  reinos:    Record<string, number>;   // kingdomKey → count
  iucn:      Record<string, number>;   // categoría IUCN → count
}

export interface EntornoOSM {
  cursos_agua:      string[];
  cuerpos_agua:     string[];
  areas_protegidas: string[];
  poblados:         Array<{ nombre: string; tipo: string; dist_km: number }>;
}

export interface DatosEntorno {
  ubicacion:     Ubicacion | null;
  biodiversidad: Biodiversidad | null;
  osm:           EntornoOSM | null;
  /** Qué actividad e infraestructura hay alrededor. `null` si el payload es de antes. */
  contexto_actual: ContextoActual | null;
  radio_km:      number;
  // Derivados
  fauna:         number;
  flora:         number;
  hongos:        number;
  amenazadas:    number;   // VU + EN + CR + NT
  especies_top:  Array<{ nombre: string; obs: number }>;   // nombre sin autor
  resumen_texto: string[];
  fuente:        string;
}

/** De dónde sale todo esto. La pantalla la traduce: `t(datos.fuente)`. */
const FUENTE_ENTORNO = 'GBIF (biodiversidad) · OpenStreetMap/Nominatim + Overpass (ubicación, entorno y contexto actual) — datos abiertos, orientativos';

const REINOS: Record<string, string> = { '1': 'Animalia', '5': 'Fungi', '6': 'Plantae' };
const IUCN_LABEL: Record<string, string> = {
  CR: 'En peligro crítico', EN: 'En peligro', VU: 'Vulnerable',
  NT: 'Casi amenazada', LC: 'Preocupación menor', DD: 'Datos insuficientes',
};

/** Radio (km) sugerido según el tamaño del predio (mín 2, según su diagonal). */
export function radioEntorno(mojones: Mojon[]): number {
  if (mojones.length < 2) return 3;
  const lats = mojones.map(m => m.lat), lngs = mojones.map(m => m.lng);
  const dLat = (Math.max(...lats) - Math.min(...lats)) * 111;
  const dLng = (Math.max(...lngs) - Math.min(...lngs)) * 111 * Math.cos((lats[0]! * Math.PI) / 180);
  const diag = Math.hypot(dLat, dLng);
  return Math.max(2, Math.min(10, Math.round(diag + 2)));
}

/** Quita el autor/año del nombre científico ("Genus species (Autor, 1800)" → "Genus species"). */
export function nombreLimpio(sci: string): string {
  const m = sci.match(/^([A-Z][a-zä-ÿ]+(?:\s[a-zä-ÿ-]+){1,2})/);
  return m ? m[1]! : sci.replace(/\s*\(.*$/, '').trim();
}

/** Por qué no hay contexto del entorno. */
export const FALLAS_ENTORNO = {
  sin_predio: 'Marcá al menos 3 mojones para ubicar el predio.',
  codigo: 'El servicio de contexto respondió {codigo}.',
} as const;

export async function obtenerEntorno(mojones: Mojon[]): Promise<DatosEntorno> {
  if (mojones.length < 3) throw new Falla({ clave: FALLAS_ENTORNO.sin_predio });
  const lat = mojones.reduce((s, m) => s + m.lat, 0) / mojones.length;
  const lng = mojones.reduce((s, m) => s + m.lng, 0) / mojones.length;
  const radio_km = radioEntorno(mojones);

  const res = await fetch('/api/entorno', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ lat, lng, radio_km }),
    signal: AbortSignal.timeout(50_000),
  });
  const json = await res.json() as (Partial<DatosEntorno> & { error?: string });
  if (json.error) throw new Error(json.error);
  if (!res.ok) throw new Falla({ clave: FALLAS_ENTORNO.codigo, datos: { codigo: res.status } });

  const bio = json.biodiversidad ?? null;
  const fauna  = bio?.reinos?.['1'] ?? 0;
  const flora  = bio?.reinos?.['6'] ?? 0;
  const hongos = bio?.reinos?.['5'] ?? 0;
  const amenazadas = ['CR', 'EN', 'VU', 'NT'].reduce((s, k) => s + (bio?.iucn?.[k] ?? 0), 0);
  const especies_top = (bio?.especies ?? []).map(e => ({ nombre: nombreLimpio(e.nombre), obs: e.obs }));

  const resumen_texto: string[] = [];
  const u = json.ubicacion;
  if (u) {
    const partes = [u.localidad, u.departamento, u.provincia, u.pais].filter(Boolean);
    if (partes.length) resumen_texto.push(`Ubicación: ${partes.join(', ')}.`);
  }
  if (bio && bio.total > 0) {
    resumen_texto.push(`${formatearNumero(bio.total)} registros de biodiversidad en ${formatearNumero(radio_km)} km: ${formatearNumero(fauna)} de fauna, ${formatearNumero(flora)} de flora${hongos ? `, ${formatearNumero(hongos)} de hongos` : ''}.`);
    if (amenazadas > 0) {
      const criticas = ['CR', 'EN'].reduce((s, k) => s + (bio.iucn?.[k] ?? 0), 0);
      resumen_texto.push(`${amenazadas} registros de especies con algún grado de amenaza (IUCN)${criticas ? `, ${criticas} en peligro o crítico` : ''}. Verificá presencia de especies protegidas antes de intervenir.`);
    }
  } else {
    resumen_texto.push('Pocas o ninguna observación de biodiversidad en la zona (área poco muestreada). Sumá tus registros en iNaturalist/eBird.');
  }
  const osm = json.osm;
  if (osm) {
    if (osm.areas_protegidas.length) resumen_texto.push(`Áreas protegidas cercanas: ${osm.areas_protegidas.slice(0, 3).join(', ')}.`);
    if (osm.cursos_agua.length) resumen_texto.push(`Cursos de agua próximos: ${osm.cursos_agua.slice(0, 4).join(', ')}.`);
  }

  const ctx = json.contexto_actual ?? null;
  if (ctx?.consultado && ctx.presencias.length) {
    const tres = ctx.presencias.slice(0, 3).map(p => `${oracion(titulo(p)).toLowerCase()} ${oracion(ubicacionTexto(p))}`);
    resumen_texto.push(`Actividad e infraestructura mapeadas en ${formatearNumero(ctx.radio_km)} km: ${tres.join('; ')}.`);
  }

  return {
    ubicacion: u ?? null,
    biodiversidad: bio,
    osm: osm ?? null,
    contexto_actual: ctx,
    radio_km,
    fauna, flora, hongos, amenazadas, especies_top,
    resumen_texto,
    fuente: FUENTE_ENTORNO,
  };
}

export function etiquetaReino(key: string): string { return REINOS[key] ?? `Reino ${key}`; }
export function etiquetaIUCN(cat: string): string { return IUCN_LABEL[cat] ?? cat; }

// ─── Resumen para el informe ────────────────────────────────────────────────────
export interface EntornoResumen {
  ubicacion:  string | null;
  /**
   * La ubicación sin armar, campo por campo. `ubicacion` ya es una frase y no
   * se puede volver a partir, y el registro de comunidades indígenas del INAI
   * se resuelve por provincia y departamento. `null` en un proyecto guardado
   * antes de que existiera esta capa.
   */
  admin:      Ubicacion | null;
  total_bio:  number;
  fauna:      number;
  flora:      number;
  amenazadas: number;
  especies_top: Array<{ nombre: string; obs: number }>;
  areas_protegidas: string[];
  radio_km:   number;
  contexto_actual: ContextoActual | null;
}

export function resumirEntorno(d: DatosEntorno): EntornoResumen {
  const u = d.ubicacion;
  const ubic = u ? [u.localidad, u.departamento, u.provincia, u.pais].filter(Boolean).join(', ') : null;
  return {
    ubicacion: ubic || null,
    admin: u ?? null,
    total_bio: d.biodiversidad?.total ?? 0,
    fauna: d.fauna, flora: d.flora, amenazadas: d.amenazadas,
    especies_top: d.especies_top.slice(0, 6),
    areas_protegidas: d.osm?.areas_protegidas ?? [],
    radio_km: d.radio_km,
    // Un proyecto guardado antes de que existiera esta capa no lo trae.
    contexto_actual: d.contexto_actual ?? null,
  };
}

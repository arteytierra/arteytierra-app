/**
 * Exportación de datos del predio a GeoJSON, KML y GPX.
 * Todo corre en el browser — genera strings descargables con URL.createObjectURL.
 */
import type { Mojon } from './types';
import type { Zona } from './zonificacion';
import type { Pin } from './pines';
import type { Camino } from './caminos';
import type { Sector } from './sectores';
import { planillaCSV, type Planilla } from './planilla';
import { interpolar, type Traductor } from '@arteytierra/i18n/catalogo';
import { formatearNumero } from '@arteytierra/i18n/numeros';
import type { Locale } from '@arteytierra/i18n/config';
import { oracionEn } from './textos';
import { PLANTILLAS_NIVEL, ROTULO_NIVEL, nivelDeRelieve } from './nivelRelieve';
import { PLANTILLAS_TRAZA, avisosDeTraza, type TrazaGuardada } from './trazaPendiente';

// ─── Helpers ──────────────────────────────────────────────────────────────────

function descargar(contenido: string, nombre: string, mime: string) {
  const blob = new Blob([contenido], { type: mime });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href = url; a.download = nombre; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

/** Un nombre con `&` o `<` rompe el XML entero: el GPS no abre el archivo. */
const xml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ─── GeoJSON ──────────────────────────────────────────────────────────────────

export function exportarGeoJSON(params: {
  mojones:  Mojon[];
  zonas?:   Zona[];
  sectores?: Sector[];
  pines?:   Pin[];
  caminos?: Camino[];
  nombre?:  string;
}): void {
  const { mojones, zonas = [], sectores = [], pines = [], caminos = [], nombre = 'predio' } = params;
  const features: object[] = [];

  // Polígono del predio
  if (mojones.length >= 3) {
    const coords = [...mojones.map(m => [m.lng, m.lat]), [mojones[0]!.lng, mojones[0]!.lat]];
    features.push({ type: 'Feature', geometry: { type: 'Polygon', coordinates: [coords] }, properties: { tipo: 'predio', nombre } });
  }
  // Mojones como puntos
  mojones.forEach(m => features.push({ type: 'Feature', geometry: { type: 'Point', coordinates: [m.lng, m.lat] }, properties: { tipo: 'mojon', numero: m.numero } }));
  // Zonas
  zonas.forEach(z => {
    if (z.vertices.length < 3) return;
    const coords = [...z.vertices.map(v => [v.lng, v.lat]), [z.vertices[0]!.lng, z.vertices[0]!.lat]];
    features.push({ type: 'Feature', geometry: { type: 'Polygon', coordinates: [coords] }, properties: { tipo: 'zona', nombre: z.nombre, categoria: z.categoria } });
  });
  // Sectores
  sectores.forEach(s => {
    if (s.vertices.length < 3) return;
    const coords = [...s.vertices.map(v => [v.lng, v.lat]), [s.vertices[0]!.lng, s.vertices[0]!.lat]];
    features.push({ type: 'Feature', geometry: { type: 'Polygon', coordinates: [coords] }, properties: { tipo: 'sector', nombre: s.nombre } });
  });
  // Pines
  pines.forEach(p => features.push({ type: 'Feature', geometry: { type: 'Point', coordinates: [p.lng, p.lat] }, properties: { tipo: 'pin', nombre: p.nombre, icono: p.icono } }));
  // Caminos
  caminos.forEach(c => {
    if (c.vertices.length < 2) return;
    features.push({ type: 'Feature', geometry: { type: 'LineString', coordinates: c.vertices.map(v => [v.lng, v.lat]) }, properties: { tipo: 'camino', nombre: c.nombre } });
  });

  const geojson = { type: 'FeatureCollection', features };
  descargar(JSON.stringify(geojson, null, 2), `${nombre}.geojson`, 'application/geo+json');
}

/**
 * Cómo se llama un mojón en el archivo que se abre en otro programa.
 *
 * Sale en el idioma de la pantalla: el KML y el GPX los abre una persona en
 * Google Earth o en un GPS. El GeoJSON, en cambio, lleva los `tipo` tal cual,
 * porque lo vuelve a leer acequia.
 */
export function nombreDeMojon(numero: number, t: Traductor = interpolar): string {
  return t('Mojón {n}', { n: numero });
}

// ─── KML ──────────────────────────────────────────────────────────────────────

export function exportarKML(mojones: Mojon[], nombre = 'predio', t: Traductor = interpolar): void {
  const placemarks = mojones.map(m =>
    `  <Placemark><name>${nombreDeMojon(m.numero, t)}</name><Point><coordinates>${m.lng},${m.lat},0</coordinates></Point></Placemark>`,
  ).join('\n');

  let polygon = '';
  if (mojones.length >= 3) {
    const coords = [...mojones, mojones[0]!].map(m => `${m.lng},${m.lat},0`).join(' ');
    polygon = `  <Placemark><name>${xml(nombre)}</name><Polygon><outerBoundaryIs><LinearRing><coordinates>${coords}</coordinates></LinearRing></outerBoundaryIs></Polygon></Placemark>`;
  }

  const kml = `<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
<Document><name>${xml(nombre)}</name>
${polygon}
${placemarks}
</Document></kml>`;
  descargar(kml, `${nombre}.kml`, 'application/vnd.google-earth.kml+xml');
}

// ─── GPX ──────────────────────────────────────────────────────────────────────

export function exportarGPX(mojones: Mojon[], nombre = 'predio', t: Traductor = interpolar): void {
  const wpts = mojones.map(m =>
    `  <wpt lat="${m.lat}" lon="${m.lng}"><name>${nombreDeMojon(m.numero, t)}</name></wpt>`,
  ).join('\n');

  let rte = '';
  if (mojones.length >= 2) {
    const rtepts = mojones.map(m => `    <rtept lat="${m.lat}" lon="${m.lng}"><name>${nombreDeMojon(m.numero, t)}</name></rtept>`).join('\n');
    rte = `  <rte><name>${xml(nombre)}</name>\n${rtepts}\n  </rte>`;
  }

  const gpx = `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="Arte y Tierra" xmlns="http://www.topografix.com/GPX/1/1">
${wpts}
${rte}
</gpx>`;
  descargar(gpx, `${nombre}.gpx`, 'application/gpx+xml');
}

/**
 * Una línea a pendiente fija, para el GPS.
 *
 * Un GPX promete precisión de estaca y el relieve casi nunca la tiene. Por eso para
 * qué alcanza va en el **nombre del trazo**, que es lo único que muestra un GPS de
 * mano, y con qué relieve se hizo va en la descripción. Las cotas del modelo no
 * salen: lo que sirve en el campo es cuánto más abajo que el arranque va cada estaca.
 */
export function gpxDeTraza(
  camino: Pick<Camino, 'nombre' | 'vertices'>, traza: TrazaGuardada, t: Traductor = interpolar, locale: Locale = 'es',
): string {
  const P = PLANTILLAS_TRAZA;
  const nivel = traza.relieve && nivelDeRelieve(traza.relieve);
  const rotulo = t(ROTULO_NIVEL[nivel?.nivel ?? 'reconocimiento']);
  const alcance = nivel?.nivel === 'replanteo' ? rotulo : t(P.no_estacar, { nivel: rotulo });
  const nombre = xml(`${alcance} · ${camino.nombre} · ${formatearNumero(traza.pendiente_pct, locale)} %`);
  const largo = (camino.vertices.length - 1) * traza.paso_m;
  const desc = xml([
    ...(nivel ? [nivel.alcanza, ...nivel.porque] : [{ clave: PLANTILLAS_NIVEL.sin_anotar }]),
    ...avisosDeTraza(traza, largo),
  ].map(a => oracionEn(t, a, { locale })).join(' '));
  const grado = (x: number) => Math.round(x * 1e7) / 1e7;
  const en = (v: { lat: number; lng: number }) => `lat="${grado(v.lat)}" lon="${grado(v.lng)}"`;
  const estacas = camino.vertices.map((v, i) => {
    const d = i * traza.paso_m;
    const caida = Math.round(d * traza.pendiente_pct);
    const baja = i === 0 ? { clave: P.arranque } : caida > 0 ? { clave: P.estacion, datos: { caida } } : { clave: P.estacion_nivel };
    return `  <wpt ${en(v)}><name>${Math.round(d)} m</name><desc>${xml(oracionEn(t, baja, { locale }))}</desc></wpt>`;
  }).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="acequia" xmlns="http://www.topografix.com/GPX/1/1">
  <metadata><name>${nombre}</name><desc>${desc}</desc></metadata>
${estacas}
  <trk>
    <name>${nombre}</name><desc>${desc}</desc>
    <trkseg>
${camino.vertices.map(v => `      <trkpt ${en(v)}/>`).join('\n')}
    </trkseg>
  </trk>
</gpx>`;
}

export function exportarTrazaGPX(camino: Camino, traza: TrazaGuardada, t: Traductor, locale: Locale): void {
  descargar(gpxDeTraza(camino, traza, t, locale), `${camino.nombre}.gpx`, 'application/gpx+xml');
}

// ─── Import GeoJSON ───────────────────────────────────────────────────────────

export function importarGeoJSON(text: string): Array<{ lat: number; lng: number }> {
  const puntos: Array<{ lat: number; lng: number }> = [];
  try {
    const fc = JSON.parse(text) as { type: string; features?: unknown[]; coordinates?: unknown };
    const features: unknown[] = fc.type === 'FeatureCollection'
      ? (fc.features ?? [])
      : fc.type === 'Feature' ? [fc] : [{ type: 'Feature', geometry: fc }];

    for (const feat of features) {
      const geom = (feat as { geometry?: { type?: string; coordinates?: unknown } }).geometry;
      if (!geom) continue;
      if (geom.type === 'Point') {
        const [lng, lat] = geom.coordinates as [number, number];
        if (!isNaN(lat) && !isNaN(lng)) puntos.push({ lat, lng });
      } else if (geom.type === 'Polygon') {
        const ring = (geom.coordinates as [number, number][][])[0] ?? [];
        const poly = ring.map(([lng, lat]) => ({ lat, lng })).filter(p => !isNaN(p.lat) && !isNaN(p.lng));
        // Quitar punto de cierre si repite el primero
        if (poly.length > 1) {
          const f = poly[0]!, l = poly[poly.length - 1]!;
          if (Math.abs(f.lat - l.lat) < 1e-9 && Math.abs(f.lng - l.lng) < 1e-9) poly.pop();
        }
        puntos.push(...poly);
        return puntos; // para polígono tomamos los vértices del primer feature
      } else if (geom.type === 'LineString') {
        const pts = (geom.coordinates as [number, number][]).map(([lng, lat]) => ({ lat, lng }));
        puntos.push(...pts);
        return puntos;
      }
    }
  } catch { /* JSON inválido */ }
  return puntos;
}

// ─── Import GPX ───────────────────────────────────────────────────────────────

export function importarGPX(text: string): Array<{ lat: number; lng: number }> {
  const puntos: Array<{ lat: number; lng: number }> = [];
  const parser = new DOMParser();
  const doc = parser.parseFromString(text, 'application/xml');

  // Waypoints
  doc.querySelectorAll('wpt').forEach(el => {
    const lat = parseFloat(el.getAttribute('lat') ?? '');
    const lng = parseFloat(el.getAttribute('lon') ?? '');
    if (!isNaN(lat) && !isNaN(lng)) puntos.push({ lat, lng });
  });

  // Track points (si no hay wpts)
  if (puntos.length === 0) {
    doc.querySelectorAll('trkpt, rtept').forEach(el => {
      const lat = parseFloat(el.getAttribute('lat') ?? '');
      const lng = parseFloat(el.getAttribute('lon') ?? '');
      if (!isNaN(lat) && !isNaN(lng)) puntos.push({ lat, lng });
    });
  }

  return puntos;
}

// ─── La planilla de replanteo ──────────────────────────────────────

/**
 * Baja la planilla de replanteo como CSV.
 *
 * En el informe la planilla se imprime; en un panel de diseño no hay página, y
 * una tabla de doscientas progresivas que hay que copiar a mano es una tabla que
 * se copia mal. El archivo sale con las dos columnas de campo vacías, que es
 * como tiene que salir: se llenan midiendo.
 *
 * El armado del texto vive en `lib/planilla.ts`, que es una función pura y
 * tiene test; acá queda sólo la descarga.
 *
 * El traductor viaja porque el archivo que se baja es una hoja que alguien
 * lee: desde la 2d-38 sale en el idioma de la pantalla desde la que se pidió.
 */
export function exportarPlanillaCSV(
  planilla: Planilla, t: Traductor, nombre = 'planilla',
): void {
  const limpio = nombre.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w.-]+/g, '_');
  descargar(planillaCSV(planilla, t), `${limpio || 'planilla'}_replanteo.csv`, 'text/csv;charset=utf-8');
}

'use client';

import { useCallback, useEffect, useMemo, useState, type RefObject } from 'react';
import type maplibregl from 'maplibre-gl';
import { armarRedDeFlujo } from '@/lib/recorridoAgua';
import {
  ID_REPRESA, obrasDelPredio, prepararRed, simularTormenta, tormentaDelDia, type RedPreparada, type TramoTormenta,
} from '@/lib/tormentaPredio';
import { calcularMetricas } from '@/lib/geometria';
import type { DatosEscorrentia } from '@/lib/escorrentias';
import type { HidrologiaPredio } from '@/lib/hidrologiaPredio';
import type { RepresaResumen } from '@/lib/represa';
import type { DatosShader } from '@/lib/shaders';
import type { ResultadoSwalesMulti } from '@/lib/swales';
import type { Mojon } from '@/lib/types';

/** Lo que la tormenta necesita del proyecto, además del relieve. */
export interface DatosTormenta {
  hidro?: HidrologiaPredio | null;
  swales?: ResultadoSwalesMulti | null;
  represa?: RepresaResumen | null;
  /** El polígono del espejo de esa represa. */
  espejo?: Array<{ lat: number; lng: number }> | null;
}

interface Params extends DatosTormenta {
  mapRef: RefObject<maplibregl.Map | null>;
  /** Las fuentes y capas del estilo ya existen. */
  listo: boolean;
  mojones: Mojon[];
  datosShader?: DatosShader | null;
  datosEscorrentia?: DatosEscorrentia | null;
}

/** Cuánto se ve cada media hora de lluvia: el día entero pasa en unos 17 s. */
const TRAMO_MS = 350;
/** Cuántos pasos de agua se dibujan como mucho: los que más llevan. */
const MAX_TRAZOS = 2500;
/** Abajo de esta cantidad de celdas aguas arriba no hay curso, hay ladera mojada. */
const CELDAS_CURSO = 5;
const FUENTE = 'tormenta-agua', FUENTE_OBRAS = 'tormenta-obras';

interface Trazo { celda: number; coords: [number, number][] }

/** Los pasos de celda a celda que se dibujan. */
function cursos(p: RedPreparada): Trazo[] {
  const { g, salida } = p.red;
  const acum = new Float64Array(g.rows * g.cols);
  const celdas: number[] = [];
  for (const i of p.orden) {
    if (g.dentro && g.dentro[i] !== 1) continue;
    acum[i]! += 1;
    if (salida[i]! >= 0) { acum[salida[i]!]! += acum[i]!; if (acum[i]! >= CELDAS_CURSO) celdas.push(i); }
  }
  celdas.sort((a, b) => acum[b]! - acum[a]!).splice(MAX_TRAZOS);
  const punto = (i: number): [number, number] => [
    g.lngMin + (i % g.cols) * ((g.lngMax - g.lngMin) / (g.cols - 1)),
    g.latMin + ((i / g.cols) | 0) * ((g.latMax - g.latMin) / (g.rows - 1)),
  ];
  return celdas.map(celda => ({ celda, coords: [punto(celda), punto(salida[celda]!)] }));
}

/**
 * Líneas con su fuerza `f`, de 0 a 1. Va en las propiedades y no en el
 * `feature-state`: con el relieve puesto, MapLibre dibuja las líneas sobre una
 * textura que no se rehace cuando sólo cambia el estado, y el agua no aparecía.
 */
const lineas = (xs: Array<{ f: number; coords: [number, number][] }>): GeoJSON.FeatureCollection => ({
  type: 'FeatureCollection',
  features: xs.map(x => ({ type: 'Feature', properties: { f: x.f }, geometry: { type: 'LineString', coordinates: x.coords } })),
});
const FUERZA = ['get', 'f'] as unknown as maplibregl.ExpressionSpecification;

/**
 * La tormenta de diseño corriendo sobre la Vista 3D, con y sin las obras.
 *
 * Dueño del modo, del momento y de las capas; la cuenta vive en
 * `lib/tormentaPredio.ts` y los números los escribe `TormentaDock`.
 */
export function useTormenta({
  mapRef, listo, mojones, datosShader, datosEscorrentia, hidro, swales, represa, espejo,
}: Params) {
  const [activo, setActivo]     = useState(false);
  const [momento, setMomento]   = useState(0);
  const [andando, setAndando]   = useState(false);
  const [conObras, setConObras] = useState(true);
  /**
   * Cuánta agua tiene la represa cuando empieza a llover. No se sabe, y cambia el
   * número entero: se elige en el panel y se dice al lado.
   */
  const [lleno, setLleno] = useState(0.5);

  const disponible = !!datosShader && !!datosEscorrentia && !!hidro;
  const red = useMemo(
    () => (activo && datosShader && datosEscorrentia ? armarRedDeFlujo(datosShader, datosEscorrentia) : null),
    [activo, datosShader, datosEscorrentia]);
  const obras = useMemo(
    () => obrasDelPredio({ swales, represa, espejo, lleno }), [swales, represa, espejo, lleno]);

  const cuenta = useMemo(() => {
    const ha = calcularMetricas(mojones)?.area_ha ?? 0;
    const prep = red && hidro ? prepararRed(red, obras, ha * 10_000) : null;
    if (!prep || !hidro) return null;
    const lluvia = tormentaDelDia(hidro.precip_mm);
    const sin = simularTormenta(prep, [], lluvia, hidro.cn);
    const con = obras.length ? simularTormenta(prep, obras, lluvia, hidro.cn) : sin;
    return { lluvia, sin, con, trazos: cursos(prep) };
  }, [red, hidro, obras, mojones]);

  const apagar = useCallback(() => { setActivo(false); setAndando(false); setMomento(0); }, []);
  const alternar = useCallback(() => {
    setMomento(0); setActivo(!activo); setAndando(!activo);
  }, [activo]);

  const ultimo = (cuenta?.lluvia.length ?? 1) - 1;
  useEffect(() => {
    if (!andando || !cuenta) return;
    if (momento >= ultimo) { setAndando(false); return; }
    const id = setTimeout(() => setMomento(m => m + 1), TRAMO_MS);
    return () => clearTimeout(id);
  }, [andando, cuenta, momento, ultimo]);

  const alternarMarcha = useCallback(() => {
    setMomento(m => (!andando && m >= ultimo ? 0 : m));
    setAndando(a => !a);
  }, [andando, ultimo]);
  const irA = useCallback((m: number) => { setAndando(false); setMomento(m); }, []);

  const trazos = cuenta?.trazos ?? null;
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !listo || !trazos) return;
    map.addSource(FUENTE, { type: 'geojson', data: lineas([]) });
    map.addLayer({
      id: FUENTE, type: 'line', source: FUENTE, layout: { 'line-cap': 'round' },
      paint: {
        'line-color': ['interpolate', ['linear'], FUERZA, 0, '#90CAF9', 0.5, '#1E88E5', 1, '#0D47A1'],
        'line-width': ['interpolate', ['linear'], FUERZA, 0, 0.5, 1, 9],
        'line-opacity': 0.9,
      },
    });
    return () => {
      // Si el mapa ya se destruyó no queda nada que sacar.
      if (mapRef.current !== map) return;
      map.removeLayer(FUENTE); map.removeSource(FUENTE);
    };
  }, [mapRef, listo, trazos]);

  // Las obras, de pálido a azul según cuánto juntaron.
  const dibujarObras = activo && conObras && obras.length > 0;
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !listo || !dibujarObras) return;
    map.addSource(FUENTE_OBRAS, { type: 'geojson', data: lineas([]) });
    const layout = { 'line-cap': 'round', 'line-join': 'round' } as const;
    map.addLayer({ id: `${FUENTE_OBRAS}-borde`, type: 'line', source: FUENTE_OBRAS, layout, paint: { 'line-color': '#ffffff', 'line-width': 6, 'line-opacity': 0.8 } });
    map.addLayer({
      id: FUENTE_OBRAS, type: 'line', source: FUENTE_OBRAS, layout,
      paint: { 'line-color': ['interpolate', ['linear'], FUERZA, 0, '#D7CCC8', 0.02, '#80DEEA', 1, '#006064'], 'line-width': 4 },
    });
    return () => {
      if (mapRef.current !== map) return;
      map.removeLayer(FUENTE_OBRAS); map.removeLayer(`${FUENTE_OBRAS}-borde`); map.removeSource(FUENTE_OBRAS);
    };
  }, [mapRef, listo, dibujarObras, obras]);

  // El grosor se mide siempre contra el mayor paso SIN obras: así, al prenderlas,
  // se ve adelgazar el agua y no cambiar la escala.
  const techo = useMemo(
    () => cuenta?.sin.reduce((m, k) => cuenta.trazos.reduce((x, c) => Math.max(x, k.pasa_m3[c.celda]!), m), 0) ?? 0,
    [cuenta]);
  const tramos: TramoTormenta[] | null = cuenta ? (conObras ? cuenta.con : cuenta.sin) : null;
  useEffect(() => {
    const map = mapRef.current, k = tramos?.[momento];
    if (!map || !listo || !trazos || !k) return;
    const poner = (id: string, xs: Parameters<typeof lineas>[0]) =>
      (map.getSource(id) as maplibregl.GeoJSONSource | undefined)?.setData(lineas(xs));
    poner(FUENTE, trazos
      .map(c => ({ coords: c.coords, f: techo > 0 ? Math.sqrt(k.pasa_m3[c.celda]! / techo) : 0 }))
      .filter(x => x.f > 0.02));
    poner(FUENTE_OBRAS, obras.map((o, n) => ({
      coords: o.traza.map((v): [number, number] => [v.lng, v.lat]),
      f: o.libre_m3 > 0 ? (k.obras_m3[n] ?? 0) / o.libre_m3 : 1,
    })));
  }, [mapRef, listo, trazos, tramos, momento, techo, obras, dibujarObras]);

  return {
    disponible, activo, alternar, apagar, cuenta, momento, irA, andando, alternarMarcha,
    conObras, setConObras, lleno, setLleno,
    zanjas: obras.filter(o => o.id !== ID_REPRESA).length, hayRepresa: obras.some(o => o.id === ID_REPRESA),
  };
}

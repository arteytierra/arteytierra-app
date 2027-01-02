'use client';

import { useCallback, useEffect, useMemo, useState, type RefObject } from 'react';
import type maplibregl from 'maplibre-gl';
import { grillaDesdeShader } from '@/lib/grillaElevacion';
import { llenarDesdeVacia, mojado, vasoParaDibujar } from '@/lib/llenadoRepresa';
import { simularRepresaAnual, type RepresaResumen } from '@/lib/represa';
import type { DatosShader } from '@/lib/shaders';

interface Params {
  mapRef: RefObject<maplibregl.Map | null>;
  /** Las fuentes y capas del estilo ya existen. */
  listo: boolean;
  datosShader?: DatosShader | null;
  represa?: RepresaResumen | null;
  espejo?: Array<{ lat: number; lng: number }> | null;
}

/** Cuánto se ve cada mes. */
const MES_MS = 700;
const FUENTE = 'llenado-agua', BORDE = 'llenado-borde';

/**
 * La represa llenándose mes a mes sobre la Vista 3D.
 *
 * Dueño del modo, del mes y de las capas; la cuenta vive en
 * `lib/llenadoRepresa.ts` y los números los escribe `LlenadoDock`.
 */
export function useLlenado({ mapRef, listo, datosShader, represa, espejo }: Params) {
  const [activo, setActivo]     = useState(false);
  const [momento, setMomento]   = useState(0);
  const [andando, setAndando]   = useState(false);
  /** Recién hecha y vacía, o un año cualquiera cuando ya lleva varios. */
  const [nueva, setNueva]       = useState(true);
  const [mesInicio, setMesInicio] = useState(0);

  const datos = represa?.llenado ?? null;
  const disponible = !!datos;

  const desdeVacia = useMemo(
    () => (activo && datos ? llenarDesdeVacia(datos.params, mesInicio) : null), [activo, datos, mesInicio]);
  const unAnio = useMemo(() => (activo && datos ? simularRepresaAnual(datos.params) : null), [activo, datos]);
  const meses = (nueva ? desdeVacia?.meses : unAnio?.meses) ?? null;

  const vaso = useMemo(() => {
    const g = activo && datosShader ? grillaDesdeShader(datosShader) : null;
    return g && datos && espejo ? vasoParaDibujar(g, espejo, datos.nivel_m, datos.params.capacidad_m3) : null;
  }, [activo, datosShader, datos, espejo]);

  const apagar = useCallback(() => { setActivo(false); setAndando(false); setMomento(0); }, []);
  const alternar = useCallback(() => { setMomento(0); setActivo(!activo); setAndando(!activo); }, [activo]);

  const ultimo = (meses?.length ?? 1) - 1;
  useEffect(() => {
    if (!andando || !meses) return;
    if (momento >= ultimo) { setAndando(false); return; }
    const id = setTimeout(() => setMomento(m => m + 1), MES_MS);
    return () => clearTimeout(id);
  }, [andando, meses, momento, ultimo]);

  const alternarMarcha = useCallback(() => {
    setMomento(m => (!andando && m >= ultimo ? 0 : m));
    setAndando(a => !a);
  }, [andando, ultimo]);
  const irA = useCallback((m: number) => { setAndando(false); setMomento(m); }, []);
  const elegir = useCallback((n: boolean) => { setNueva(n); setMomento(0); setAndando(true); }, []);
  const empezarEn = useCallback((m: number) => { setMesInicio(m); setMomento(0); setAndando(true); }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !listo || !activo || !espejo || espejo.length < 3) return;
    const anillo = [...espejo, espejo[0]!].map(p => [p.lng, p.lat]);
    map.addSource(FUENTE, { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
    map.addSource(BORDE, { type: 'geojson', data: { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: anillo } } });
    map.addLayer({
      id: FUENTE, type: 'fill', source: FUENTE,
      paint: {
        'fill-color': ['interpolate', ['linear'], ['get', 'f'], 0, '#64B5F6', 1, '#0D47A1'],
        'fill-opacity': 0.85, 'fill-antialias': false,
      },
    });
    map.addLayer({ id: BORDE, type: 'line', source: BORDE, paint: { 'line-color': '#ffffff', 'line-width': 2, 'line-dasharray': [2, 2] } });
    const lngs = espejo.map(p => p.lng), lats = espejo.map(p => p.lat);
    map.fitBounds([[Math.min(...lngs), Math.min(...lats)], [Math.max(...lngs), Math.max(...lats)]], {
      padding: { top: 110, left: 110, right: 110, bottom: 300 }, pitch: map.getPitch(), bearing: map.getBearing(), maxZoom: 16.5, duration: 900,
    });
    return () => {
      // Si el mapa ya se destruyó no queda nada que sacar.
      if (mapRef.current !== map) return;
      for (const id of [BORDE, FUENTE]) { map.removeLayer(id); map.removeSource(id); }
    };
  }, [mapRef, listo, activo, espejo]);

  const ahora = meses?.[Math.min(momento, ultimo)] ?? null;
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !listo || !activo || !vaso || !datos || !ahora) return;
    const agua = mojado(vaso, datos.nivel_m, ahora.volumen_m3 / datos.params.capacidad_m3);
    // Lo más hondo de la represa llena, para que el color no cambie de escala.
    const hondo = datos.nivel_m - vaso.muestras[0]!.elev_m;
    const a = vaso.dLng / 2, b = vaso.dLat / 2;
    (map.getSource(FUENTE) as maplibregl.GeoJSONSource | undefined)?.setData({
      type: 'FeatureCollection',
      features: agua.map(({ lat, lng, prof_m }) => ({
        type: 'Feature', properties: { f: prof_m / hondo },
        geometry: { type: 'Polygon', coordinates: [[[lng - a, lat - b], [lng + a, lat - b], [lng + a, lat + b], [lng - a, lat + b], [lng - a, lat - b]]] },
      })),
    });
  }, [mapRef, listo, activo, vaso, datos, ahora]);

  return {
    disponible, activo, alternar, apagar, momento: Math.min(momento, ultimo), irA, andando, alternarMarcha,
    nueva, elegir, mesInicio, empezarEn, desdeVacia, meses, ahora, seDibuja: !!vaso, datos,
  };
}

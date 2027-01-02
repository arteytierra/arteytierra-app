'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import maplibregl from 'maplibre-gl';
import { armarRedDeFlujo, puntoDelRecorrido, seguirAgua, type RecorridoAgua } from '@/lib/recorridoAgua';
import type { DatosEscorrentia } from '@/lib/escorrentias';
import type { DatosShader } from '@/lib/shaders';

type Punto = { lat: number; lng: number };

interface Params {
  mapRef: RefObject<maplibregl.Map | null>;
  /** Las fuentes y capas del estilo ya existen. */
  listo: boolean;
  datosShader?: DatosShader | null;
  datosEscorrentia?: DatosEscorrentia | null;
}

/**
 * Cuánto tarda en recorrerse entero, sea de 200 m o de 5 km. Es el ritmo de la
 * pantalla y no el del agua: la velocidad no se calcula en ningún lado.
 */
const RECORRIDO_MS = 14_000;
const FUENTE = 'agua-recorrido';

/**
 * Seguir el agua en la Vista 3D: un toque en el terreno y se dibuja por dónde
 * corre, con el punto que lo recorre en sincronía con el perfil.
 *
 * Dueño del modo, del recorrido y de la posición; la cuenta vive en
 * `lib/recorridoAgua.ts` y el perfil lo dibuja `RecorridoAguaDock`.
 */
export function useSeguirAgua({ mapRef, listo, datosShader, datosEscorrentia }: Params) {
  const [activo, setActivo]       = useState(false);
  const [recorrido, setRecorrido] = useState<RecorridoAgua | null>(null);
  /** El último toque cayó donde no hay relieve calculado. */
  const [sinRelieve, setSinRelieve] = useState(false);
  const [posicion, setPosicion]   = useState(0);
  const [andando, setAndando]     = useState(false);
  /** Donde está el cursor sobre el perfil, que manda sobre la posición. */
  const [puntoPerfil, setPuntoPerfil] = useState<Punto | null>(null);
  const posicionRef = useRef(0);
  posicionRef.current = posicion;

  const disponible = !!datosShader && !!datosEscorrentia;
  // Rellenar la grilla es lo caro: se hace al entrar al modo y no al abrir el 3D.
  const red = useMemo(
    () => (activo && datosShader && datosEscorrentia ? armarRedDeFlujo(datosShader, datosEscorrentia) : null),
    [activo, datosShader, datosEscorrentia],
  );

  const limpiar = useCallback(() => {
    setRecorrido(null); setSinRelieve(false); setPosicion(0); setAndando(false); setPuntoPerfil(null);
  }, []);
  const alternar = useCallback(() => { limpiar(); setActivo(a => !a); }, [limpiar]);

  // Si cambia el relieve, el recorrido dibujado es de otro terreno.
  useEffect(() => { limpiar(); }, [red, limpiar]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !listo || !red) return;
    const alTocar = (e: maplibregl.MapMouseEvent) => {
      const r = seguirAgua(red, e.lngLat);
      limpiar();
      setRecorrido(r);
      setSinRelieve(!r);
      setAndando(!!r);
    };
    const lienzo = map.getCanvas();
    lienzo.style.cursor = 'crosshair';
    map.on('click', alTocar);
    return () => { map.off('click', alTocar); lienzo.style.cursor = ''; };
  }, [mapRef, listo, red, limpiar]);

  // El trazo, sobre las escorrentías: borde blanco para que se lea en el verde.
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !listo || !recorrido) return;
    const data: GeoJSON.Feature = {
      type: 'Feature', properties: {},
      geometry: { type: 'LineString', coordinates: recorrido.vertices.map(v => [v.lng, v.lat]) },
    };
    const layout = { 'line-cap': 'round', 'line-join': 'round' } as const;
    map.addSource(FUENTE, { type: 'geojson', data });
    map.addLayer({ id: `${FUENTE}-borde`, type: 'line', source: FUENTE, layout, paint: { 'line-color': '#ffffff', 'line-width': 7, 'line-opacity': 0.8 } });
    map.addLayer({ id: FUENTE, type: 'line', source: FUENTE, layout, paint: { 'line-color': '#00ACC1', 'line-width': 4 } });
    return () => {
      // Si el mapa ya se destruyó no queda nada que sacar.
      if (mapRef.current !== map) return;
      map.removeLayer(FUENTE); map.removeLayer(`${FUENTE}-borde`); map.removeSource(FUENTE);
    };
  }, [mapRef, listo, recorrido]);

  const punto = recorrido ? (puntoPerfil ?? puntoDelRecorrido(recorrido, posicion)) : null;
  const marcaRef = useRef<maplibregl.Marker | null>(null);
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !listo || !recorrido) return;
    const el = document.createElement('div');
    el.style.cssText = 'width:16px;height:16px;border-radius:9999px;background:#00ACC1;border:3px solid #fff;box-shadow:0 1px 5px rgba(0,0,0,.6);pointer-events:none;';
    marcaRef.current = new maplibregl.Marker({ element: el }).setLngLat(recorrido.vertices[0]!).addTo(map);
    return () => { marcaRef.current?.remove(); marcaRef.current = null; };
  }, [mapRef, listo, recorrido]);
  useEffect(() => { if (punto) marcaRef.current?.setLngLat(punto); }, [punto]);

  const largo = recorrido?.distancias_m.at(-1) ?? 0;
  useEffect(() => {
    if (!andando || largo <= 0) return;
    let raf = 0, previo = performance.now();
    const paso = (ahora: number) => {
      const d = Math.min(largo, posicionRef.current + ((ahora - previo) / RECORRIDO_MS) * largo);
      previo = ahora;
      posicionRef.current = d;
      setPosicion(d);
      if (d >= largo) { setAndando(false); return; }
      raf = requestAnimationFrame(paso);
    };
    raf = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(raf);
  }, [andando, largo]);

  /** Arranca, pausa, o vuelve a empezar si ya había llegado. */
  const alternarMarcha = useCallback(() => {
    if (!andando && posicionRef.current >= largo) { posicionRef.current = 0; setPosicion(0); }
    setAndando(a => !a);
  }, [andando, largo]);

  return {
    disponible, activo, alternar, recorrido, sinRelieve, limpiar,
    posicion, andando, alternarMarcha, setPuntoPerfil,
  };
}

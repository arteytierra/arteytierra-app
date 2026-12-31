'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { DEMImportado } from '@/lib/demImport';
import type { Aviso } from '@/lib/aviso';
import { avisoDeArchivo } from '@/lib/falla';
import { claveDePredio } from '@/lib/grillaElevacion';
import { shaderDesdeDEM, type DatosShader } from '@/lib/shaders';

type Punto = { lat: number; lng: number };

/** Cuánto se espera a que los mojones queden quietos antes de volver a leer. */
const ESPERA_MS = 500;

/** En castellano, que es la clave del catálogo: las traduce quien arma el cartel. */
export const AVISOS_RELIEVE_PROPIO = {
  no_se_lee: 'No se pudo leer el modelo de elevación.',
  se_saco: 'Dejamos de usarlo, y el mapa sigue con el relieve de la app.',
} as const;

/**
 * El relieve propio —un vuelo, un relevamiento, una hoja oficial— mientras está
 * cargado. No se guarda con el proyecto: el archivo pesa demasiado.
 *
 * Lo que se lee del archivo es la grilla de UN predio (`lib/demImport.ts`), así
 * que cuando los mojones cambian se vuelve a leer. Si el archivo ya no cubre el
 * terreno se saca y se avisa: seguir con la grilla vieja sería dibujar las curvas
 * de otro lugar.
 */
export function useRelievePropio({ mojones, datosShader, ponerRelieve, avisar }: {
  mojones:      Punto[];
  /** El sombreado que está en el mapa: al sacar el archivo se vacía si salió de él. */
  datosShader:  DatosShader | null;
  ponerRelieve: (datos: DatosShader | null) => void;
  avisar:       (avisos: Aviso[]) => void;
}) {
  const [demPropio, setDemPropio] = useState<DEMImportado | null>(null);
  /** Un vuelo grande puede tardar varios segundos en leerse. */
  const [leyendoRelieve, setLeyendo] = useState(false);

  // En una ref para que las funciones que devuelve el hook no cambien en cada
  // render: el que carga un proyecto las tiene de dependencia.
  const actual = useRef({ mojones, datosShader, ponerRelieve, avisar });
  useEffect(() => { actual.current = { mojones, datosShader, ponerRelieve, avisar }; });

  const poner = useCallback((dem: DEMImportado) => {
    setDemPropio(dem);
    const sombreado = shaderDesdeDEM(dem.grilla, actual.current.mojones);
    if (sombreado) actual.current.ponerRelieve(sombreado);
  }, []);

  const quitarRelievePropio = useCallback(() => {
    setDemPropio(null);
    if (actual.current.datosShader?.fuente === 'usuario') actual.current.ponerRelieve(null);
  }, []);

  /** Devuelve si se pudo cargar. Lo que haya para decir ya lo dijo `avisar`. */
  const cargarRelievePropio = useCallback(async (file: File): Promise<boolean> => {
    setLeyendo(true);
    try {
      const { cargarDEM, avisosDeCarga } = await import('@/lib/demImport');
      const dem = await cargarDEM(file, actual.current.mojones);
      poner(dem);
      actual.current.avisar(avisosDeCarga(dem));
      return true;
    } catch (e) {
      actual.current.avisar([avisoDeArchivo(e, AVISOS_RELIEVE_PROPIO.no_se_lee)]);
      return false;
    } finally {
      setLeyendo(false);
    }
  }, [poner]);

  const clave = claveDePredio(mojones);
  useEffect(() => {
    if (!demPropio || !clave || demPropio.clave === clave) return;
    let vigente = true;
    const espera = setTimeout(() => {
      demPropio.paraPredio(actual.current.mojones).then(
        dem => { if (vigente) poner(dem); },
        e => {
          if (!vigente) return;
          quitarRelievePropio();
          actual.current.avisar([
            avisoDeArchivo(e, AVISOS_RELIEVE_PROPIO.no_se_lee), { clave: AVISOS_RELIEVE_PROPIO.se_saco },
          ]);
        },
      );
    }, ESPERA_MS);
    return () => { vigente = false; clearTimeout(espera); };
  }, [demPropio, clave, poner, quitarRelievePropio]);

  return { demPropio, leyendoRelieve, cargarRelievePropio, quitarRelievePropio };
}

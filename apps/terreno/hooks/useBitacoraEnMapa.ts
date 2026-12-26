'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import type { EntradaBitacora } from '@/lib/bitacora';
import { listarBitacora } from '@/lib/bitacoraCliente';
import { claveDeCategoria } from '@/lib/bitacoraEnMapa';

const NADA: EntradaBitacora[] = [];

interface Leido {
  id:       string;
  vuelta:   number;
  entradas: EntradaBitacora[];
  fallo:    boolean;
}

export interface BitacoraEnMapa {
  entradas: EntradaBitacora[];
  /** Las que hay que dibujar: la capa prendida y su categoría sin esconder. */
  visibles: EntradaBitacora[];
  leyendo:  boolean;
  /** No se pudo leer. No es lo mismo que no haber anotado nada, y el panel lo dice. */
  fallo:    boolean;
  releer:   () => void;
}

/**
 * Las entradas de la bitácora del proyecto abierto en el mapa.
 *
 * Se vuelven a leer cada vez que se vuelve a la pestaña: se anotan en otra
 * pantalla, casi siempre desde un teléfono, y el mapa queda abierto días. Y se leen
 * aunque la capa esté apagada, porque sin entradas el panel no la muestra y no
 * habría cómo volver a prenderla.
 */
export function useBitacoraEnMapa(
  proyectoId: string | undefined,
  prendida: boolean,
  ocultas: ReadonlySet<string>,
): BitacoraEnMapa {
  const [leido, setLeido] = useState<Leido | null>(null);
  const [vuelta, setVuelta] = useState(0);
  const releer = useCallback(() => setVuelta((v) => v + 1), []);

  useEffect(() => {
    const alVolver = () => { if (document.visibilityState === 'visible') releer(); };
    document.addEventListener('visibilitychange', alVolver);
    return () => document.removeEventListener('visibilitychange', alVolver);
  }, [releer]);

  useEffect(() => {
    if (!proyectoId) return;
    let vivo = true;
    listarBitacora(proyectoId)
      .then((entradas) => {
        if (vivo) setLeido({ id: proyectoId, vuelta, entradas, fallo: false });
      })
      .catch(() => {
        // Si ya se había leído, se deja lo que había: una relectura que falla por
        // falta de señal no tiene que vaciar el mapa.
        if (vivo) {
          setLeido((p) => (p?.id === proyectoId
            ? { ...p, vuelta }
            : { id: proyectoId, vuelta, entradas: NADA, fallo: true }));
        }
      });
    return () => { vivo = false; };
  }, [proyectoId, vuelta]);

  // Mientras llega lo de este proyecto no se muestra lo del anterior.
  const propio = leido && leido.id === proyectoId ? leido : null;
  const entradas = propio?.entradas ?? NADA;
  const visibles = useMemo(
    () => (prendida ? entradas.filter((e) => !ocultas.has(claveDeCategoria(e.categoria))) : NADA),
    [prendida, entradas, ocultas],
  );
  return {
    entradas, visibles, releer,
    leyendo: propio?.vuelta !== vuelta,
    fallo:   propio?.fallo ?? false,
  };
}

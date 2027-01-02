'use client';

import { useEffect, useState } from 'react';
import { textoDeAviso } from '@/lib/aviso';
import type { Plan } from '@/lib/entitlements';
import { avisoDeFalla } from '@/lib/falla';
import { FaltaPlan } from '@/lib/faltaPlan';
import { obtenerEspejo, type SerieEspejo } from '@/lib/satelite';
import { obtenerVegetacion, type SerieVegetacion } from '@/lib/vegetacion';

/**
 * Las dos series del satélite, pedidas una sola vez.
 *
 * Las leen tres bloques de la bitácora: el espejo de agua, el vigor y el
 * indicador de regeneración. Con un pedido adentro de cada uno se gastaría dos
 * veces la cuota de la app para dibujar la misma pantalla.
 */

export type Pedido<T> =
  | { estado: 'cargando' }
  /** La ruta contestó que la medición satelital está apagada. No es una falla. */
  | { estado: 'no_hay' }
  /** La cuenta no lo tiene incluido. Tampoco es una falla: lleva el plan que lo trae. */
  | { estado: 'plan'; plan: Plan }
  | { estado: 'error'; mensaje: string }
  | { estado: 'listo'; serie: T };

export interface PedidosDelSatelite {
  agua: Pedido<SerieEspejo>;
  vegetacion: Pedido<SerieVegetacion>;
}

const EMPEZANDO: PedidosDelSatelite = {
  agua: { estado: 'cargando' }, vegetacion: { estado: 'cargando' },
};

export async function resolver<T>(pedir: Promise<T | null>, sino: string): Promise<Pedido<T>> {
  try {
    const serie = await pedir;
    return serie === null ? { estado: 'no_hay' } : { estado: 'listo', serie };
  } catch (e) {
    if (e instanceof FaltaPlan) return { estado: 'plan', plan: e.plan };
    return { estado: 'error', mensaje: textoDeAviso(avisoDeFalla(e, sino)) };
  }
}

export function useSatelite(proyectoId: string | null): PedidosDelSatelite {
  const [pedidos, setPedidos] = useState<PedidosDelSatelite>(EMPEZANDO);

  useEffect(() => {
    let vivo = true;
    setPedidos(EMPEZANDO);
    if (!proyectoId) return;

    // Van a la vez y no una detrás de la otra: el espejo tarda segundos y el
    // vigor puede tardar casi un minuto la primera vez.
    void resolver(obtenerEspejo(proyectoId), 'No se pudo medir el espejo de agua.')
      .then((agua) => { if (vivo) setPedidos((p) => ({ ...p, agua })); });
    void resolver(obtenerVegetacion(proyectoId), 'No se pudo medir el vigor de la vegetación.')
      .then((vegetacion) => { if (vivo) setPedidos((p) => ({ ...p, vegetacion })); });

    return () => { vivo = false; };
  }, [proyectoId]);

  return pedidos;
}

/**
 * Tipos y helpers para el informe de análisis de terreno.
 * Los datos del borrador se guardan en localStorage para pasarlos entre tabs.
 */
import type { DatosClima }       from './clima';
import type { NivelDeclarado } from './nivelRelieve';
import type { DatosTopografia }  from './topografia';
import type { CaptacionSnapshot } from './captacion';
import type { DatosSuelo }       from './suelos';
import type { Extremos }         from './climaExtremos';
import type { RedAguaResumen }   from './hidraulica';
import type { RepresaResumen }   from './represa';
import type { RiegoResumen }     from './riego';
import type { CoberturaResumen } from './cobertura';
import type { EntornoResumen }   from './entorno';
import type { Zona }             from './zonificacion';
import type { Mojon }            from './types';
import type { MetricasPoligono } from './geometria';
import type { PerfilProfesional } from './profesional';
import type { EconomiaResumen }  from './economia';
import type { CarbonoResumen }   from './carbono';
import type { CamellonResumen }  from './camellon';

export interface InformeData {
  nombre:     string;
  fecha:      string;           // ISO date string
  mojones:    Mojon[];
  metricas?:  MetricasPoligono;
  clima?:     DatosClima;
  extremos?:  Extremos;
  topo?:      DatosTopografia;
  /** Para qué alcanza el relieve con que se trazó. El mismo que muestra el panel. */
  nivelRelieve?: NivelDeclarado;
  captacion?: CaptacionSnapshot;
  suelo?:     DatosSuelo;
  redAgua?:   RedAguaResumen;
  /**
   * El sistema de camellones, si se trazó. Lo lee la lista de materiales, que
   * saca de acá el surco, la yunta, la excavación de las dos salidas y el
   * empastado.
   */
  camellon?:  CamellonResumen;
  represa?:   RepresaResumen;
  riego?:     RiegoResumen;
  cobertura?: CoberturaResumen;
  entorno?:   EntornoResumen;
  economia?:  EconomiaResumen;
  carbono?:   CarbonoResumen;
  zonas?:     Zona[];
  mapaDataUrl?: string;         // PNG del mapa capturado (base64)
  profesional?: PerfilProfesional; // white-label: marca del consultor que firma
  conMarca?: boolean;           // plan Semilla → marca de agua no removible
  sinRumbos?: boolean;          // sin `catastro.rumbos` → tabla de linderos sin azimut/rumbo
  /**
   * Sin `informe.descarga` → el informe se mira en pantalla y se comparte por
   * link, pero no se baja como archivo.
   *
   * Va en los datos y no se resuelve dentro de la vista por la misma razón que
   * `sinRumbos`: el informe se abre en dos lugares —el borrador que viaja por
   * localStorage y el link público, que lo arma el servidor— y en el segundo el
   * plan que manda es el del DUEÑO del proyecto, no el de quien está mirando.
   * Decidirlo en la vista obligaría a leer una sesión que ahí no existe.
   */
  sinDescarga?: boolean;
  /**
   * Sin `informe.aprobacion` en el plan del dueño → el enlace muestra las etapas
   * que ya se aprobaron y no deja aprobar otras. El candado que vale es el de la
   * base (migración 0075); esto evita ofrecer un botón que va a fallar.
   */
  sinAprobacion?: boolean;
}

const LS_KEY = 'terreno_informe_borrador';

export function guardarInformeBorrador(data: InformeData): void {
  try { localStorage.setItem(LS_KEY, JSON.stringify(data)); } catch { /* sin soporte */ }
}

export function leerInformeBorrador(): InformeData | null {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? (JSON.parse(raw) as InformeData) : null;
  } catch { return null; }
}

export function urlInforme(token: string): string {
  const base =
    (typeof window !== 'undefined' ? window.location.origin : null) ??
    process.env.NEXT_PUBLIC_SITE_URL ??
    'https://terreno.arteytierra.org';
  return `${base}/informe/${token}`;
}

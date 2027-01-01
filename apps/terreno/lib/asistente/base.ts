import type { Tab } from '@/components/mapa/riel';
import type { InformeData } from '../informe';
import { tabBloqueadaConArea, type Plan } from '../entitlements';

/**
 * Qué tiene que estar calculado antes de gastar una pregunta.
 *
 * Decisión de Jonatan, 01/01/2027: clima, relieve, suelo y agua. Sin esa base la
 * respuesta es «falta correr tal cosa», y eso se puede decir sin pagar un modelo.
 * Lo aplica la ruta y lo muestra la pantalla, con esta misma función.
 *
 * ## A cada plan se le pide lo que su plan puede correr
 *
 * Semilla no tiene Suelo ni las herramientas de Agua, y el relieve sólo hasta
 * media hectárea. Pedirle los cuatro sería venderle un cupo de preguntas
 * (`ACEQUIA_PREGUNTAS_MES`) que no puede usar nunca.
 *
 * ## Lo que esta puerta no puede ver
 *
 * El análisis viaja en el pedido, así que un cuerpo armado a mano puede decir que
 * lo tiene. A ése lo frena el cupo mensual, igual que antes.
 */
export interface PiezaDeLaBase {
  nombre: 'clima' | 'relieve' | 'suelo' | 'agua';
  /** Con una de estas herramientas alcanza. */
  abre: Tab[];
  hay: (i: InformeData) => boolean;
}

export const BASE_PARA_PREGUNTAR: PiezaDeLaBase[] = [
  { nombre: 'clima',   abre: ['clima'], hay: i => !!i.clima },
  { nombre: 'relieve', abre: ['topo'],  hay: i => !!i.topo },
  { nombre: 'suelo',   abre: ['suelo'], hay: i => !!i.suelo },
  // Sólo lo que el asistente lee con sus números. La cuenca delimitada no está:
  // no viaja en el informe, así que no podría contestar nada con ella.
  {
    nombre: 'agua', abre: ['agua', 'aguadas', 'riego'],
    hay: i => !!i.captacion?.resultado || !!i.represa || !!i.riego,
  },
];

/** Lo que falta para poder preguntar, en el orden en que conviene cargarlo. */
export function faltaParaPreguntar(informe: InformeData, plan: Plan): PiezaDeLaBase[] {
  const ha = informe.metricas?.area_ha ?? null;
  return BASE_PARA_PREGUNTAR.filter(p =>
    !p.hay(informe) && p.abre.some(tab => !tabBloqueadaConArea(plan, tab, ha)));
}

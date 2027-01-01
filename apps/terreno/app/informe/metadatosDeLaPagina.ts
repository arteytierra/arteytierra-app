import type { Metadata } from 'next';
import type { Traductor } from '@arteytierra/i18n/catalogo';

/** El título y la descripción del informe, el compartido y el borrador. */
export const metadatosDelInforme = (t: Traductor): Metadata => ({
  // El layout raíz ya antepone 'acequia · '.
  title: t('Informe'),
  description: t('Análisis de terreno — datos orientativos generados con la herramienta de Arte y Tierra.'),
});

import type { FuenteDEM } from './tipos';

/** Crédito legal por fuente de relieve. Copernicus EXIGE atribución. */
export const ATRIBUCION: Record<FuenteDEM, string> = {
  usuario:  'DEM propio del usuario',
  glo30:    'Copernicus GLO-30 · © DLR e.V. 2010-2014 y © Airbus Defence and Space GmbH 2014-2018, provisto bajo COPERNICUS por la UE y la ESA',
  openmeteo:'Copernicus GLO-90 · vía Open-Meteo Elevation API (CC-BY 4.0)',
  srtm30:   'SRTM 30 m · NASA / USGS (OpenTopoData)',
  usgs3dep: 'USGS 3DEP · U.S. Geological Survey (The National Map, dominio público)',
  ignfr:    'RGE ALTI · © IGN France (Géoplateforme, Licence Ouverte / Etalab 2.0)',
  ignes:    'MDT PNOA-LiDAR · © Instituto Geográfico Nacional de España (CC-BY 4.0, scne.es)',
  hrdemca:  'HRDEM · CanElevation / Ressources naturelles Canada (Open Government Licence – Canada)',
  ahnnl:    'AHN (Actueel Hoogtebestand Nederland) · PDOK / Rijkswaterstaat (dominio público)',
  swisstopo:'swissALTI3D · © swisstopo (datos abiertos)',
  // La licencia uruguaya pide tres cosas siempre —proveedor, licencia y conjunto
  // de datos— y que se diga qué se modificó. Son las cuatro partes del renglón.
  ideuy:    'Modelo Digital de Terreno, cobertura nacional 2,5 m · AGESIC / IDE Uruguay · Licencia de Datos Abiertos – Uruguay · remuestreado',
  // La frase en inglés es la atribución que pide la ficha: no se traduce.
  gem15:    'GEM-15 v1.1, modelo de terreno de 15 m (experimental) · This dataset is produced by Google · CC BY 4.0 · remuestreado',
};

/** Etiqueta corta para la esquina del mapa. */
export const ATRIBUCION_CORTA: Record<FuenteDEM, string> = {
  usuario:  'DEM propio',
  glo30:    'Copernicus GLO-30',
  openmeteo:'Copernicus GLO-90',
  srtm30:   'SRTM 30 m',
  usgs3dep: 'USGS 3DEP',
  ignfr:    'IGN RGE ALTI',
  ignes:    'IGN España MDT',
  hrdemca:  'HRDEM Canadá',
  ahnnl:    'AHN Países Bajos',
  swisstopo:'swissALTI3D',
  ideuy:    'IDE Uruguay MDT',
  gem15:    'GEM-15',
};

export function atribucionDe(f: FuenteDEM): string { return ATRIBUCION[f]; }

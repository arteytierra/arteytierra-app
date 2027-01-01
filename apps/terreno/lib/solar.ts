/**
 * Análisis solar: trayectoria del sol, radiación, horas de luz.
 * 100% calculado a partir de latitud + datos de NASA POWER (DatosClima).
 * Sin APIs adicionales.
 *
 * Fórmulas: FAO-56 / algoritmos astronómicos estándar.
 */
import type { DatosClima } from './clima';
import { MESES } from './clima';
import { estacionDelMes } from './estaciones';
import { inclinacionPanel } from './alero';

// ─── Tipos ────────────────────────────────────────────────────────────────────

export interface MesSolar {
  mes:              string;
  horas_luz:        number;   // horas de luz solar (amanecer → puesta)
  radiacion_mj:     number;   // Radiación extraterrestre MJ/m²/día
  elev_solar_noon:  number;   // Elevación solar al mediodía (°)
  amanecer_hh:      string;   // hora aprox. "06:32"
  atardecer_hh:     string;   // hora aprox. "19:45"
  estacion:         string;   // Verano / Otoño / Invierno / Primavera
}

export interface DatosSolar {
  lat:                  number;
  lng:                  number;
  /**
   * Inclinación estimada para el máximo ANUAL, en grados desde la horizontal.
   *
   * Sale de `lib/alero.ts`, que implementa el ajuste publicado por Jacobson &
   * Jadhav (2018) sobre los datos de PVWatts. Antes acá había `|lat| + 12`,
   * declarado «regla general» y sin cita: esa familia de reglas optimiza el
   * INVIERNO, y para el año el óptimo queda por debajo de la latitud, no por
   * encima. En Buenos Aires la regla vieja daba 47° contra 30° publicados.
   *
   * Es una estimación por latitud y no un óptimo: dos ciudades a la misma
   * latitud pueden tener óptimos separados por once grados según la nubosidad.
   * Por eso el panel la rotula «estimada» y el bloque de alero muestra la
   * salvedad entera.
   */
  angulo_optimo_panel:  number;
  /** Lo que la app publicaba antes de tener fuente, para poder contrastar. */
  angulo_regla_vieja:   number;
  /** `true` si se levantó al piso de 10° para que la lluvia lave el panel. */
  angulo_piso_lluvia:   boolean;
  orientacion_optima:   string;   // "Norte" en hemisferio sur
  meses:                MesSolar[];
  mes_max_radiacion:    number;   // índice 0-11
  mes_min_radiacion:    number;
  horas_luz_max:        number;
  horas_luz_min:        number;
  interpretacion:       InterpSolar;
}

export interface InterpSolar {
  potencial:      string;
  descripcion:    string;
  color:          'verde' | 'amarillo' | 'rojo';
  usos_optimos:   string[];
}

// ─── Días del año medianos para cada mes ─────────────────────────────────────

const DOY_MID = [17, 47, 75, 105, 135, 162, 198, 228, 259, 289, 319, 345] as const;

// ─── Cálculo astronómico ──────────────────────────────────────────────────────

function angHorarioSolar(lat_deg: number, doy: number): number {
  const phi   = (lat_deg * Math.PI) / 180;
  const delta = 0.409 * Math.sin((2 * Math.PI * doy) / 365 - 1.39);
  const cosWs = -Math.tan(phi) * Math.tan(delta);
  return Math.acos(Math.max(-1, Math.min(1, cosWs)));
}

function radiacionExtraterrestre(lat_deg: number, doy: number): number {
  const Gsc = 0.082;
  const phi  = (lat_deg * Math.PI) / 180;
  const dr   = 1 + 0.033 * Math.cos((2 * Math.PI * doy) / 365);
  const delta = 0.409 * Math.sin((2 * Math.PI * doy) / 365 - 1.39);
  const ws   = angHorarioSolar(lat_deg, doy);
  const Ra   =
    (24 * 60) / Math.PI * Gsc * dr *
    (ws * Math.sin(phi) * Math.sin(delta) + Math.cos(phi) * Math.cos(delta) * Math.sin(ws));
  return Math.max(Ra, 0);
}

function horasLuz(lat_deg: number, doy: number): number {
  const ws = angHorarioSolar(lat_deg, doy);
  return (24 / Math.PI) * ws;
}

function elevacionMedioDia(lat_deg: number, doy: number): number {
  const phi   = (lat_deg * Math.PI) / 180;
  const delta = 0.409 * Math.sin((2 * Math.PI * doy) / 365 - 1.39);
  const elev  = (Math.PI / 2) - Math.abs(phi - delta);
  return Math.max(0, (elev * 180) / Math.PI);
}

function formatHora(horasDesdeMedianoche: number): string {
  const h = Math.floor(horasDesdeMedianoche);
  const m = Math.round((horasDesdeMedianoche - h) * 60);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}


// ─── Función principal ────────────────────────────────────────────────────────

export function calcularSolar(lat: number, lng: number, _clima?: DatosClima): DatosSolar {
  const meses: MesSolar[] = DOY_MID.map((doy, i) => {
    const hl    = horasLuz(lat, doy);
    const Ra    = radiacionExtraterrestre(lat, doy);
    const elev  = elevacionMedioDia(lat, doy);
    const amanecer  = 12 - hl / 2;
    const atardecer = 12 + hl / 2;

    return {
      mes:             MESES[i] ?? '',
      horas_luz:       Math.round(hl * 10) / 10,
      radiacion_mj:    Math.round(Ra * 10) / 10,
      elev_solar_noon: Math.round(elev * 10) / 10,
      amanecer_hh:     formatHora(amanecer),
      atardecer_hh:    formatHora(atardecer),
      estacion:        estacionDelMes(i, lat),
    };
  });

  // Índices extremos
  const raValues    = meses.map(m => m.radiacion_mj);
  const hlValues    = meses.map(m => m.horas_luz);
  const mes_max     = raValues.indexOf(Math.max(...raValues));
  const mes_min     = raValues.indexOf(Math.min(...raValues));
  const horas_max   = Math.max(...hlValues);
  const horas_min   = Math.min(...hlValues);

  // Inclinación de panel con fuente. Ver `lib/alero.ts`.
  const panel = inclinacionPanel(lat);
  const angulo_optimo_panel = Math.round(panel?.grados ?? Math.abs(lat));
  const angulo_regla_vieja = Math.round(Math.abs(lat) + 12);
  const angulo_piso_lluvia = panel?.piso_de_lluvia ?? false;

  // En hemisferio sur, paneles apuntan al NORTE
  const orientacion_optima = lat < 0
    ? HACIA_EL_ECUADOR.sur
    : HACIA_EL_ECUADOR.norte;

  // Interpretación del potencial solar
  const ra_anual_prom = raValues.reduce((s, v) => s + v, 0) / 12;
  const interp = interpretarSolar(ra_anual_prom, lat);

  return {
    lat, lng,
    angulo_optimo_panel,
    angulo_regla_vieja,
    angulo_piso_lluvia,
    orientacion_optima,
    meses,
    mes_max_radiacion: mes_max,
    mes_min_radiacion: mes_min,
    horas_luz_max: Math.round(horas_max * 10) / 10,
    horas_luz_min: Math.round(horas_min * 10) / 10,
    interpretacion: interp,
  };
}

/**
 * Los rótulos y las oraciones de la interpretación, declarados.
 *
 * Estaban adentro de tres cadenas de ternarios y de dos `push`, que es el
 * mismo problema de la 2d-1: el guardia de cobertura no puede recortar un
 * bloque que no tiene nombre, así que no podía exigir estas oraciones
 * traducidas. Castellano siempre: se traducen en el borde, con `t()`.
 */
const POTENCIAL = {
  muyAlto: 'Muy alto',
  alto:    'Alto',
  medio:   'Medio',
  bajo:    'Bajo',
} as const;

const DESCRIPCION = {
  muyAlto: 'Zona de altísimo recurso solar. Condiciones excelentes para tecnologías solares.',
  alto:    'Buen recurso solar todo el año. Viable para paneles FV y calentadores solares.',
  medio:   'Recurso solar moderado. Inviernos con menor disponibilidad.',
  bajo:    'Recurso solar limitado. Evaluar otras fuentes energéticas.',
} as const;

const USOS = {
  secado:       'Secado solar de alimentos y semillas',
  termotanque:  'Calentador solar de agua (termotanque)',
  fvAutoconsumo: 'Paneles fotovoltaicos para autoconsumo',
  // Sin nombrar el norte: en el otro hemisferio el sol del mediodía está al sur.
  invernadero:  'Invernadero solar pasivo orientado al sol del mediodía',
  ventanas:     'Diseño de espacios con ventanas al sol del mediodía',
  fvSeguidor:   'Paneles FV con seguidor o ángulo optimizado',
  aves:         'Cría de aves con aprovechamiento solar (pollos pastoriles)',
} as const;

/** Los dos rumbos a los que puede mirar un panel. Ver `orientacion_optima`. */
const HACIA_EL_ECUADOR = {
  sur:   'Norte',
  norte: 'Sur',
} as const;

function interpretarSolar(ra_prom: number, lat: number): InterpSolar {
  // Ra promedio > 25 MJ/m²/día → zona muy soleada (ej. NOA, Córdoba)
  const usos: string[] = ra_prom > 22
    ? [USOS.secado, USOS.termotanque, USOS.fvAutoconsumo, USOS.invernadero]
    : [USOS.termotanque, USOS.ventanas, USOS.fvSeguidor];
  if (Math.abs(lat) < 35) usos.push(USOS.aves);

  const banda = ra_prom > 28 ? 'muyAlto'
    : ra_prom > 22 ? 'alto'
    : ra_prom > 16 ? 'medio' : 'bajo';

  const color: InterpSolar['color'] =
    ra_prom > 22 ? 'verde' : ra_prom > 16 ? 'amarillo' : 'rojo';

  return {
    potencial:    POTENCIAL[banda],
    descripcion:  DESCRIPCION[banda],
    color,
    usos_optimos: usos,
  };
}

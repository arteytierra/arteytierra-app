/**
 * arco_solar.ts — Trayectoria del sol proyectada sobre el mapa.
 * 3 fechas clave: los dos solsticios (21 dic y 21 jun) y los equinoccios. Cual de
 * los dos solsticios es el de verano lo decide la latitud, no el calendario.
 * Proyección azimutal equidistante: centro = cénit, borde = horizonte.
 *
 * Fórmulas: Cooper (1969) para declinación, hora solar verdadera.
 * Azimut: atan2 desde norte, sentido horario (0=N, 90=E, 180=S, 270=O).
 */

import {
  EQUINOCCIOS, EQUINOCCIO_CORTO, nombreDelSolsticio,
} from './estaciones';

const DEG = Math.PI / 180;
const RAD = 180 / Math.PI;

export type FechaArco = 'solsticio_verano' | 'equinoccio' | 'solsticio_invierno';

export interface PuntoArco {
  lat:       number;
  lng:       number;
  hora:      number;   // hora solar decimal
  azimut:    number;   // 0=N, 90=E, 180=S, 270=O
  elevacion: number;   // grados sobre horizonte
}

export interface ArcoSolar {
  fecha:      FechaArco;
  /**
   * El día del año que dibuja este arco: 355, 80 o 172. Lo fija `fechasMeta` y
   * se devuelve porque quien recibe el arco no tiene otra forma de saberlo sin
   * volver a escribir esa tabla, y una tabla escrita dos veces es una tabla que
   * un día deja de coincidir.
   */
  doy:        number;
  label:      string;
  labelCorto: string;
  color:      string;
  puntos:     PuntoArco[];
  amanecer:   PuntoArco;
  atardecer:  PuntoArco;
  mediodia:   PuntoArco;
  horas_luz:  number;
}

export interface DatosArcoSolar {
  centro:  { lat: number; lng: number };
  radio_m: number;
  arcos:   ArcoSolar[];
  brujula: { N: LL; E: LL; S: LL; O: LL };
}

type LL = { lat: number; lng: number };

// ─── Metadatos de cada fecha ──────────────────────────────────────────────────

/**
 * Las tres fechas del arco, con su nombre resuelto por la latitud.
 *
 * Las claves siguen diciendo `solsticio_verano` y `solsticio_invierno` porque
 * nombran el día del año —355 y 172— y eso no se mueve. Lo que se mueve es qué
 * estación es cada uno: en el norte el del 21 de junio es el de verano, y el
 * panel lo rotulaba "Invierno" encima del arco más alto del año.
 */
function fechasMeta(lat: number): Record<FechaArco, { doy: number; label: string; labelCorto: string; color: string }> {
  const dic = nombreDelSolsticio('diciembre', lat);
  const jun = nombreDelSolsticio('junio', lat);
  return {
    solsticio_verano:   { doy: 355, ...dic, color: '#FF5722' },
    equinoccio:         { doy: 80,  label: EQUINOCCIOS, labelCorto: EQUINOCCIO_CORTO, color: '#43A047' },
    solsticio_invierno: { doy: 172, ...jun, color: '#1E88E5' },
  };
}

// ─── Astronomía ───────────────────────────────────────────────────────────────

/**
 * Declinación solar en radianes. Exportada porque `alero.ts` necesita la MISMA
 * efemérides que el arco que se dibuja en el mapa: si el alero y el arco usaran
 * dos aproximaciones distintas, la sombra calculada no coincidiría con la
 * trayectoria que el usuario ve, y nadie podría decidir cuál de las dos miente.
 */
export function declinacion(doy: number): number {
  // Cooper (1969): error < 0.5°
  return 23.45 * DEG * Math.sin(2 * Math.PI * (284 + doy) / 365);
}

/** Elevación y azimut del sol, o `null` si está bajo el horizonte. */
export function posicionSolar(
  lat_deg: number,
  doy: number,
  hora_solar: number,
): { elevacion: number; azimut: number } | null {
  const phi  = lat_deg * DEG;
  const decl = declinacion(doy);
  const H    = (hora_solar - 12) * 15 * DEG;  // ángulo horario

  const sinAlt = Math.sin(phi) * Math.sin(decl) + Math.cos(phi) * Math.cos(decl) * Math.cos(H);
  const elev   = Math.asin(Math.max(-1, Math.min(1, sinAlt))) * RAD;

  if (elev < 0) return null;

  // Azimut desde norte, sentido horario
  const azRad = Math.atan2(
    -Math.cos(decl) * Math.sin(H),
    Math.sin(decl) * Math.cos(phi) - Math.cos(decl) * Math.cos(H) * Math.sin(phi),
  );
  return {
    elevacion: elev,
    azimut:    ((azRad * RAD) + 360) % 360,
  };
}

function horasSalida(lat_deg: number, doy: number): { salida: number; puesta: number } {
  const phi    = lat_deg * DEG;
  const decl   = declinacion(doy);
  const cosWs  = -Math.tan(phi) * Math.tan(decl);
  if (cosWs <= -1) return { salida: 0,  puesta: 24 };  // día polar
  if (cosWs >=  1) return { salida: 12, puesta: 12 };  // noche polar
  const ws_h = Math.acos(cosWs) * RAD / 15;
  return { salida: 12 - ws_h, puesta: 12 + ws_h };
}

// ─── Proyección sobre el mapa ─────────────────────────────────────────────────

function proyectar(centro: LL, azimut_deg: number, elevacion_deg: number, radio_m: number): LL {
  // Proyección azimutal equidistante: cénit → horizonte
  const r      = radio_m * Math.max(0, 1 - elevacion_deg / 90);
  const az_rad = azimut_deg * DEG;
  const dN     = r * Math.cos(az_rad);
  const dE     = r * Math.sin(az_rad);
  return {
    lat: centro.lat + dN / 111320,
    lng: centro.lng + dE / (111320 * Math.cos(centro.lat * DEG)),
  };
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function horaStr(horaDecimal: number): string {
  // Redondeamos sobre el total de minutos. Redondeando sólo los minutos, 18.9995 h
  // daba 60 → `60 % 60 = 0` sin arrastrar la hora, y se mostraba "18:00".
  const total = Math.round(horaDecimal * 60);
  const h = Math.floor(total / 60) % 24;
  const m = total % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

// ─── Función principal ────────────────────────────────────────────────────────

export function calcularArcoSolar(lat: number, lng: number, radio_m: number): DatosArcoSolar {
  const centro: LL = { lat, lng };

  const META = fechasMeta(lat);
  const arcos: ArcoSolar[] = (Object.keys(META) as FechaArco[]).map(fecha => {
    const { doy, label, labelCorto, color } = META[fecha]!;
    const { salida, puesta } = horasSalida(lat, doy);
    const horas_luz = puesta - salida;

    // Muestrear cada 10 minutos
    const puntos: PuntoArco[] = [];
    for (let h = salida - 0.02; h <= puesta + 0.02; h += 1 / 6) {
      const pos = posicionSolar(lat, doy, h);
      if (!pos || pos.elevacion < 0) continue;
      puntos.push({ ...proyectar(centro, pos.azimut, pos.elevacion, radio_m), hora: h, ...pos });
    }

    // Punto de amanecer: azimut proyectado en el horizonte
    const posAman = posicionSolar(lat, doy, salida + 0.25) ?? posicionSolar(lat, doy, salida + 0.5);
    const azAman  = posAman?.azimut ?? 90;
    const amanecer: PuntoArco = { ...proyectar(centro, azAman, 0, radio_m), hora: salida, azimut: azAman, elevacion: 0 };

    const posPuesta = posicionSolar(lat, doy, puesta - 0.25) ?? posicionSolar(lat, doy, puesta - 0.5);
    const azPuesta  = posPuesta?.azimut ?? 270;
    const atardecer: PuntoArco = { ...proyectar(centro, azPuesta, 0, radio_m), hora: puesta, azimut: azPuesta, elevacion: 0 };

    const posMedio  = posicionSolar(lat, doy, 12) ?? { elevacion: 60, azimut: 0 };
    const mediodia: PuntoArco = { ...proyectar(centro, posMedio.azimut, posMedio.elevacion, radio_m), hora: 12, ...posMedio };

    return { fecha, doy, label, labelCorto, color, puntos, amanecer, atardecer, mediodia, horas_luz };
  });

  // Puntos cardinales en la circunferencia del horizonte
  const cosLat = Math.cos(lat * DEG);
  const brujula = {
    N: { lat: centro.lat + radio_m / 111320,                            lng: centro.lng },
    S: { lat: centro.lat - radio_m / 111320,                            lng: centro.lng },
    E: { lat: centro.lat,  lng: centro.lng + radio_m / (111320 * cosLat) },
    O: { lat: centro.lat,  lng: centro.lng - radio_m / (111320 * cosLat) },
  };

  return { centro, radio_m, arcos, brujula };
}

/** Radio automático basado en el tamaño del terreno */
export function calcularRadioArco(
  mojones: Array<{ lat: number; lng: number }>,
  lat_centro: number,
): number {
  if (mojones.length < 2) return 200;
  const lats   = mojones.map(m => m.lat);
  const lngs   = mojones.map(m => m.lng);
  const dLat   = (Math.max(...lats) - Math.min(...lats)) * 111320;
  const dLng   = (Math.max(...lngs) - Math.min(...lngs)) * 111320 * Math.cos(lat_centro * DEG);
  const diag   = Math.sqrt(dLat ** 2 + dLng ** 2);
  return Math.max(150, Math.min(5000, Math.round(diag * 0.35)));
}

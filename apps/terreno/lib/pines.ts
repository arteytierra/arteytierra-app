/** Qué dijo el modelo de este punto, para saber qué mirar. Ver `lib/irAVer.ts`. */
export type QueMirar = 'cruce' | 'represa' | 'keypoint' | 'otro';

export interface Pin {
  id:     string;
  lat:    number;
  lng:    number;
  nombre: string;
  color:  string;
  icono:  string;
  notas:  string;
  /** Origen automático (para poder ocultar en bloque las sugerencias generadas). */
  origen?: 'analisis';
  /** Sub-capa a la que pertenece (categoría dentro de la carpeta de origen). */
  capa?:  string;
  /** Carpeta de usuario (Escala de permanencia) donde está archivado. */
  capaId?: string;
  /** Falta ir a verlo después de la lluvia, desde qué día (ISO). Sale en la bitácora. */
  mirar?: { que: QueMirar; desde: string };
}

export const ICONOS_PIN = ['📍', '🏠', '💧', '🌳', '⛏️', '🔥', '🌾', '🐄', '🐓', '⚡', '🚪', '📸'] as const;

/** Marca un pin para ir a verlo, desde hoy en la fecha de quien lo mira y no en la de Greenwich. */
export function paraMirar(que: QueMirar, hoy: Date = new Date()): NonNullable<Pin['mirar']> {
  const dos = (n: number) => String(n).padStart(2, '0');
  return { que, desde: `${hoy.getFullYear()}-${dos(hoy.getMonth() + 1)}-${dos(hoy.getDate())}` };
}

export function crearPin(lat: number, lng: number): Pin {
  return {
    id:     crypto.randomUUID(),
    lat,
    lng,
    nombre: 'Punto de interés',
    color:  '#D9A441',
    icono:  '📍',
    notas:  '',
  };
}

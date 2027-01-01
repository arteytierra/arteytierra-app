'use client';

import { getSupabaseBrowserClient } from './db/browser';
import { Falla } from './falla';
import {
  aEntrada, caminoFoto, validarEntrada, LADO_MAX_FOTO,
  type EntradaBitacora, type EntradaNueva,
} from './bitacora';

/**
 * El acceso a la bitácora de campo desde el navegador.
 *
 * Va directo a PostgREST con la sesión del usuario, igual que
 * `lib/proyectos.ts`: la política de `terreno.bitacora` resuelve el dueño
 * contra el proyecto, así que no hace falta ninguna ruta de API en el medio
 * ni la clave de service-role.
 *
 * Lo mismo con las fotos: el bucket `bitacora` es privado y su política deja
 * escribir sólo adentro de la carpeta del propio usuario, así que el archivo
 * sube del teléfono a Supabase sin pasar por una función serverless. Eso no es
 * sólo más corto: una foto de teléfono pasa holgado el límite de 4,5 MB que
 * tiene el cuerpo de una request en Vercel.
 */

const COLUMNAS =
  'id, proyecto_id, fecha, lat, lng, categoria, nota, medicion_valor, medicion_unidad, fotos, created_at, updated_at';

// Acceso al schema 'terreno' sin tipos generados, igual que en lib/proyectos.ts.
/* eslint-disable @typescript-eslint/no-explicit-any */
const tabla = (): any =>
  (getSupabaseBrowserClient() as any).schema('terreno').from('bitacora');
/* eslint-enable @typescript-eslint/no-explicit-any */

const deposito = () => getSupabaseBrowserClient().storage.from('bitacora');

/** Lo que devuelve la base cuando la migración 0065 todavía no corrió. */
export function faltaLaTabla(e: unknown): boolean {
  const msg = (e as { message?: string } | null)?.message ?? '';
  const code = (e as { code?: string } | null)?.code ?? '';
  // 42P01 = undefined_table; PGRST205 = PostgREST no la encuentra en su caché.
  return code === '42P01' || code === 'PGRST205' || /does not exist/i.test(msg);
}

/** El trigger `terreno.limite_bitacora()` (migración 0077) rechazó sumar una más. */
export function llegoAlTope(e: unknown): boolean {
  return /^limite_bitacora:/.test((e as { message?: string } | null)?.message ?? '');
}

export async function listarBitacora(proyectoId: string): Promise<EntradaBitacora[]> {
  const { data, error } = await tabla()
    .select(COLUMNAS)
    .eq('proyecto_id', proyectoId)
    .order('fecha', { ascending: false })
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data as Record<string, unknown>[]).map(aEntrada);
}

export async function crearEntrada(entrada: EntradaNueva): Promise<EntradaBitacora> {
  const problema = validarEntrada(entrada);
  if (problema) throw new Falla(problema);

  const { data, error } = await tabla()
    .insert({
      proyecto_id: entrada.proyecto_id,
      fecha: entrada.fecha,
      lat: entrada.lat,
      lng: entrada.lng,
      categoria: entrada.categoria,
      nota: entrada.nota.trim(),
      medicion_valor: entrada.medicion_valor,
      medicion_unidad: entrada.medicion_unidad,
      fotos: entrada.fotos,
    })
    .select(COLUMNAS)
    .single();
  if (error) throw error;
  return aEntrada(data as Record<string, unknown>);
}

/**
 * Borra la entrada y después sus fotos.
 *
 * En ese orden: si falla el borrado de los archivos queda un archivo huérfano
 * en el bucket, que no se le muestra a nadie; al revés quedaría una entrada
 * apuntando a una foto que ya no está, que sí se ve.
 */
export async function borrarEntrada(entrada: EntradaBitacora): Promise<void> {
  const { error } = await tabla().delete().eq('id', entrada.id);
  if (error) throw error;
  if (entrada.fotos.length) {
    await deposito().remove(entrada.fotos);
  }
}

/** Una URL firmada para mirar una foto. Dura una hora: es para esta pantalla, no para compartir. */
export async function urlDeFoto(camino: string): Promise<string | null> {
  const { data } = await deposito().createSignedUrl(camino, 3_600);
  return data?.signedUrl ?? null;
}

/**
 * Achica la foto y la sube. Devuelve la ruta dentro del bucket.
 *
 * ## Por qué se achica en el navegador
 *
 * Porque la foto se saca en el campo, con la señal que haya. Un teléfono
 * moderno entrega entre 3 y 8 MB por foto y eso, con una barra de señal, es la
 * diferencia entre cargar la entrada ahí mismo o no cargarla nunca. Achicada
 * al lado mayor de 1.600 px pesa entre 150 y 400 kB, que es de sobra para ver
 * una cárcava o la marca del agua en el muro.
 *
 * ## Dos efectos del canvas que conviene saber
 *
 * - **Se pierde el EXIF**, y con él el GPS y el modelo del teléfono. Es
 *   deseable: la ubicación de la entrada se toma aparte y queda en la base, no
 *   escondida adentro del archivo.
 * - **La orientación hay que pedirla.** Una foto vertical de teléfono viene
 *   marcada con una rotación en el EXIF; sin `imageOrientation: 'from-image'`
 *   el canvas la dibuja acostada.
 *
 * Si el navegador no puede hacer nada de esto, se sube el original: una foto
 * grande es mejor que ninguna, y el bucket tiene su propio tope de 8 MB.
 */
export async function subirFoto(
  archivo: File,
  userId: string,
  proyectoId: string,
): Promise<string> {
  const achicada = await achicar(archivo);
  const extension = achicada.type === 'image/webp' ? 'webp'
    : achicada.type === 'image/png' ? 'png' : 'jpg';
  const camino = caminoFoto(userId, proyectoId, extension);

  const { error } = await deposito().upload(camino, achicada, {
    contentType: achicada.type,
    upsert: false,
  });
  if (error) throw error;
  return camino;
}

async function achicar(archivo: File): Promise<Blob> {
  if (typeof createImageBitmap !== 'function') return archivo;
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(archivo, { imageOrientation: 'from-image' });
  } catch {
    return archivo;
  }

  const lado = Math.max(bitmap.width, bitmap.height);
  const escala = lado > LADO_MAX_FOTO ? LADO_MAX_FOTO / lado : 1;
  const ancho = Math.round(bitmap.width * escala);
  const alto = Math.round(bitmap.height * escala);

  const lienzo = document.createElement('canvas');
  lienzo.width = ancho;
  lienzo.height = alto;
  const ctx = lienzo.getContext('2d');
  if (!ctx) { bitmap.close(); return archivo; }
  ctx.drawImage(bitmap, 0, 0, ancho, alto);
  bitmap.close();

  const blob = await new Promise<Blob | null>(resolve => {
    lienzo.toBlob(resolve, 'image/webp', 0.82);
  });
  // Un navegador sin WebP devuelve PNG igual, que puede pesar más que el
  // original: ahí conviene el original.
  if (!blob || blob.size >= archivo.size) return archivo;
  return blob;
}

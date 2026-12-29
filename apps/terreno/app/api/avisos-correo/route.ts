import {
  RUTA_AVISOS,
  type ClaseDeLluvia, type PredioRevisado, type RespuestaDeAvisos,
} from '@arteytierra/config/avisos-lluvia';
import { CABECERA_FIRMA, firmaValida } from '@arteytierra/config/firma-interna';
import { adminClient } from '@/lib/db/admin';
import { oracion } from '@/lib/aviso';
import {
  avisosCorreoHabilitados, avisosPorMandar, hoyEn, sigueEnSuLugar,
  type UmbralesDeLluvia,
} from '@/lib/avisosCorreo';
import { puntoDelPredio } from '@/lib/bitacora';
import { diaCorto } from '@/lib/fechaCorta';
import { ATRIBUCION_DEL_CORREO, PLANTILLAS_MIRAR } from '@/lib/pronostico';
import { traerPronostico } from '@/lib/pronosticoServidor';

/**
 * Qué lluvias hay que avisar hoy, predio por predio.
 *
 * La llama una vez por día la tarea `acequia-avisos-lluvia` de arteytierra.org.
 * No manda nada ni anota nada: contesta, y anota quien mandó. Al revés, un
 * correo que no salió quedaría como avisado.
 *
 * Contesta predios de otra gente sin que haya sesión de nadie, así que lo que
 * decide es la firma (`packages/config/src/firma-interna.ts`). El portón sigue
 * puesto: la tarea trae la llave, y esta ruta no está exenta.
 *
 * Con la bandera apagada contesta que está apagada, y no un 404: del otro lado
 * un 404 es el portón cerrado, que es una falla, y esto no lo es.
 */

export const maxDuration = 60;

/** Cuántos predios entran en una corrida. Los que no, se cuentan y se dicen. */
const TOPE = 200;

/** De a cuántos se pregunta: el servicio pide menos de 20 pedidos por segundo. */
const A_LA_VEZ = 4;

interface Fila extends UmbralesDeLluvia {
  proyecto_id: string;
  lat: number;
  lng: number;
  proyectos: { nombre: string | null; user_id: string; mojones: unknown };
}

interface Dicho { proyecto_id: string; fecha: string; clase: ClaseDeLluvia }

function contestar(cuerpo: RespuestaDeAvisos | { error: string }, status = 200): Response {
  return Response.json(cuerpo, { status, headers: { 'Cache-Control': 'no-store' } });
}

async function revisar(f: Fila, dichos: Dicho[], ahora: Date, preguntar: boolean): Promise<PredioRevisado> {
  const predio = {
    proyecto_id: f.proyecto_id,
    user_id: f.proyectos.user_id,
    nombre: f.proyectos.nombre || 'Sin nombre',
    avisos: [],
  };
  const punto = puntoDelPredio(f.proyectos.mojones);
  if (!punto || !sigueEnSuLugar(f, punto)) return { ...predio, estado: 'mudado' };

  const { pronostico } = preguntar
    ? await traerPronostico(punto.lat, punto.lng)
    : { pronostico: null };
  if (!pronostico) return { ...predio, estado: 'sin_pronostico' };

  const avisos = avisosPorMandar({
    dias: pronostico.dias,
    umbrales: f,
    hoy: hoyEn(punto.lng, ahora),
    enviados: dichos.filter(d => d.proyecto_id === f.proyecto_id),
  });
  return {
    ...predio,
    estado: 'revisado',
    avisos: avisos.map(a => ({
      fecha: a.fecha, dia: diaCorto(a.fecha), clase: a.clase, aviso: oracion(a.aviso),
    })),
  };
}

export async function GET(req: Request) {
  const firma = req.headers.get(CABECERA_FIRMA);
  if (!await firmaValida(firma, RUTA_AVISOS, process.env.SUPABASE_SERVICE_ROLE_KEY)) {
    return contestar({ error: 'Pedido sin firma válida.' }, 401);
  }
  if (!avisosCorreoHabilitados()) return contestar({ habilitado: false });

  const ahora = new Date();
  const ayer = new Date(ahora.getTime() - 86_400_000).toISOString().slice(0, 10);
  const terreno = adminClient().schema('terreno');
  const [avisos, enviados] = await Promise.all([
    terreno.from('avisos_correo')
      .select(
        'proyecto_id, lat, lng, lluvia_t2_mm, lluvia_t100_mm, proyectos(nombre, user_id, mojones)',
        { count: 'exact' },
      )
      // El que hace más que no se revisa va primero.
      .order('revisado_en', { ascending: true, nullsFirst: true })
      .limit(TOPE),
    terreno.from('avisos_correo_enviados').select('proyecto_id, fecha, clase').gte('fecha', ayer),
  ]);
  // Sin saber qué se avisó no se puede seguir: saldría todo de nuevo.
  const problema = avisos.error ?? enviados.error;
  if (problema) {
    console.error('[avisos-correo]', problema);
    return contestar({ error: `No se pudo leer la base: ${problema.message}` }, 500);
  }

  const filas = avisos.data as unknown as Fila[];
  const dichos = enviados.data as Dicho[];
  const predios: PredioRevisado[] = [];
  let anda = true;
  for (let i = 0; i < filas.length; i += A_LA_VEZ) {
    const grupo = await Promise.all(
      filas.slice(i, i + A_LA_VEZ).map(f => revisar(f, dichos, ahora, anda)),
    );
    predios.push(...grupo);
    // Un grupo entero sin respuesta es el servicio caído: no se le insiste.
    if (grupo.every(p => p.estado === 'sin_pronostico')) anda = false;
  }

  return contestar({
    habilitado: true,
    mirar: oracion({ clave: PLANTILLAS_MIRAR.lluvia }),
    atribucion: ATRIBUCION_DEL_CORREO,
    predios,
    quedan: Math.max(0, (avisos.count ?? 0) - filas.length),
  });
}

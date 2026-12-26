import { SITE_ORIGIN } from '@/lib/http';
import { cacheGet, cacheSet } from '@/lib/db/cache';
import { requierePlan } from '@/lib/auth/apiGuard';
import {
  leerPredio, pedirEstadistica, PLANTILLAS_SATELITE, type RespuestaEstadistica,
} from '@/lib/sateliteServidor';
import {
  cuerpoEstadistica, sateliteHabilitado, ATRIBUCION_SATELITE, TTL_SATELITE_S,
} from '@/lib/satelite';
import {
  correrMes, evalscriptVegetacion, interpretarVegetacion, lluviaMensual, mesDeLectura,
  mesPorMes, resolucionPara,
  FUENTE_LLUVIA_MENSUAL, FUENTE_VEGETACION, PRIMER_ANIO,
  type FechaVegetacion, type SerieVegetacion,
} from '@/lib/vegetacion';
import { decirEnLaRuta, type Decir } from '@/lib/idiomaRuta';

/**
 * El vigor y la humedad de la vegetación del predio, y la lluvia para leerlos.
 *
 * Es la hermana de `/api/satelite` y comparte con ella las tres razones de ser
 * un proxy —la credencial, la cuota y el caché— y el código que las resuelve, en
 * `lib/sateliteServidor.ts`.
 *
 * ## Un pedido por año, y por qué
 *
 * La serie son unos diez años de pasadas cada cinco días. En un solo pedido no
 * entra en el minuto que tiene la función, y si falla se pierde entero. De a un
 * año, cada uno se guarda por separado: un año **terminado** no vuelve a cambiar
 * y se guarda por un año, y sólo el que corre se pide de nuevo cada semana. La
 * segunda visita cuesta un pedido en vez de diez.
 *
 * Además el año calendario tiene 365 días, que son 73 intervalos de cinco
 * justos: los intervalos caen en las mismas fechas todos los años.
 *
 * ## Lo que no llega se dice
 *
 * Si el tiempo no alcanza, la respuesta sale con los años que sí llegaron y los
 * otros nombrados en `faltan`. Una serie a la que le faltan años en silencio se
 * lee como una serie corta, y no es lo mismo.
 */

const HDRS = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': SITE_ORIGIN };

/** El techo del plan Hobby. El presupuesto de abajo es más corto a propósito. */
export const maxDuration = 60;

/** Cuánto se espera al servicio en total antes de contestar con lo que haya. */
const PRESUPUESTO_MS = 45_000;
/** Con menos que esto no vale la pena arrancar otro año: no llegaría. */
const MINIMO_POR_ANIO_MS = 6_000;
const POR_ANIO_MS = 30_000;
/** Cuántos años se piden a la vez. El límite del servicio es de 300 por minuto. */
const A_LA_VEZ = 4;

const TTL_ANIO_CERRADO_S = 365 * 24 * 60 * 60;

async function err(decir: Decir, status: number): Promise<Response> {
  return new Response(JSON.stringify({ error: await decirEnLaRuta(decir) }), { status, headers: HDRS });
}

/** Corre `tarea` sobre la lista, de a `cuantas` a la vez. */
async function deAVarias<T>(
  lista: readonly T[], cuantas: number, tarea: (x: T) => Promise<void>,
): Promise<void> {
  const cola = [...lista];
  await Promise.all(Array.from({ length: Math.min(cuantas, cola.length) }, async () => {
    for (let x = cola.shift(); x !== undefined; x = cola.shift()) await tarea(x);
  }));
}

/**
 * La lluvia mes por mes del punto, desde NASA POWER.
 *
 * Es una grilla de medio grado: sirve para decir si llovió más o menos que otros
 * años en la zona, no cuánto llovió en este predio. Si no contesta, la lectura
 * sale sin lluvia y lo dice; no se guarda el fracaso.
 */
async function traerLluvia(lat: number, lng: number, hoy: Date): Promise<Record<string, number>> {
  const la = lat.toFixed(1);
  const ln = lng.toFixed(1);
  const hasta = hoy.toISOString().slice(0, 10).replaceAll('-', '');
  const clave = `lluvia-mensual-v1:${la},${ln}`;
  const guardada = (await cacheGet<{ meses: Record<string, number> }>(clave))?.meses;
  // Lo guardado sirve si ya trae el mes que se va a leer: una serie bajada el
  // día 3 no tiene el mes anterior completo, y una semana después sí hace falta.
  if (guardada?.[mesDeLectura(hoy)] !== undefined) return guardada;

  // Desde octubre del año anterior al primero: enero se lee con noviembre y
  // diciembre, y el primer año móvil empieza en diciembre.
  const url = 'https://power.larc.nasa.gov/api/temporal/daily/point'
    + `?parameters=PRECTOTCORR&community=AG&longitude=${ln}&latitude=${la}`
    + `&start=${PRIMER_ANIO - 1}1001&end=${hasta}&format=JSON`;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(30_000) });
    if (!res.ok) return guardada ?? {};
    const cuerpo = (await res.json()) as {
      properties?: { parameter?: { PRECTOTCORR?: Record<string, unknown> } };
    };
    const meses = lluviaMensual(cuerpo.properties?.parameter?.PRECTOTCORR ?? {});
    if (Object.keys(meses).length === 0) return guardada ?? {};
    await cacheSet(clave, { meses }, TTL_SATELITE_S);
    return meses;
  } catch {
    return guardada ?? {};
  }
}

export async function GET(req: Request) {
  if (!sateliteHabilitado()) {
    return err(t => t('La medición satelital todavía no está disponible.'), 404);
  }

  const bloqueo = await requierePlan('analisis.cobertura');
  if (bloqueo) return bloqueo;

  const proyecto = (new URL(req.url).searchParams.get('proyecto') ?? '').trim();
  if (!/^[0-9a-f-]{36}$/i.test(proyecto)) return err(t => t('Falta el proyecto.'), 400);

  const predio = await leerPredio(proyecto);
  if (!predio.ok) return err((_, aviso) => aviso(predio.aviso), predio.status);

  const inicio = Date.now();
  const queda = () => PRESUPUESTO_MS - (Date.now() - inicio);
  const hoy = new Date(inicio);
  const anioActual = hoy.getUTCFullYear();
  const lado = resolucionPara(predio.mojones);

  // Del más nuevo al más viejo: si el tiempo no alcanza, que falten los viejos.
  const anios = Array.from({ length: anioActual - PRIMER_ANIO + 1 }, (_, i) => anioActual - i);
  const porAnio = new Map<number, FechaVegetacion[]>();
  const claveDe = (anio: number) => `satelite-vegetacion-v1:${predio.huella}:${lado}:${anio}`;

  await Promise.all(anios.map(async (anio) => {
    const g = await cacheGet<{ fechas: FechaVegetacion[] }>(claveDe(anio));
    if (g?.fechas) porAnio.set(anio, g.fechas);
  }));

  let corte: Extract<RespuestaEstadistica, { ok: false }> | null = null;

  const traerAnio = async (anio: number): Promise<void> => {
    if (corte?.definitivo || queda() < MINIMO_POR_ANIO_MS) return;
    // Un año recién terminado espera diez días antes de darse por cerrado: las
    // últimas pasadas de diciembre tardan en publicarse.
    const cerrado = inicio > Date.UTC(anio + 1, 0, 10);
    const hasta = anio === anioActual
      ? new Date(Date.UTC(anio, hoy.getUTCMonth() + 1, 1))
      : new Date(Date.UTC(anio + 1, 0, 1));
    const r = await pedirEstadistica(
      cuerpoEstadistica(predio.mojones, `${anio}-01-01T00:00:00Z`, `${hasta.toISOString().slice(0, 19)}Z`, {
        evalscript: evalscriptVegetacion(), resolucion_m: lado,
      }),
      Math.min(POR_ANIO_MS, queda()),
    );
    if (!r.ok) {
      corte = r;
      return;
    }
    const fechas = interpretarVegetacion(r.crudo);
    porAnio.set(anio, fechas);
    await cacheSet(claveDe(anio), { fechas }, cerrado ? TTL_ANIO_CERRADO_S : TTL_SATELITE_S);
  };

  const n = predio.mojones.length;
  const [lluvia] = await Promise.all([
    traerLluvia(
      predio.mojones.reduce((s, m) => s + m.lat, 0) / n,
      predio.mojones.reduce((s, m) => s + m.lng, 0) / n,
      hoy,
    ),
    deAVarias(anios.filter((a) => !porAnio.has(a)), A_LA_VEZ, traerAnio),
  ]);

  // Ni un año: eso no es una serie corta, es una falla, y se dice cuál.
  const falla = corte as Extract<RespuestaEstadistica, { ok: false }> | null;
  if (porAnio.size === 0) {
    return err(
      (_, aviso) => aviso(falla?.aviso ?? { clave: PLANTILLAS_SATELITE.sin_respuesta }),
      falla?.status ?? 503,
    );
  }

  const fechas = [...porAnio.keys()].sort((a, b) => a - b).flatMap((a) => porAnio.get(a)!);
  const desdeLaTabla = correrMes(hoy.toISOString().slice(0, 7), -11);
  const serie: SerieVegetacion = {
    fechas: fechas.filter((f) => f.desde.slice(0, 7) >= desdeLaTabla),
    meses: mesPorMes(fechas),
    lluvia,
    faltan: anios.filter((a) => !porAnio.has(a)).sort((a, b) => a - b),
    anios: [...new Set(fechas.map((f) => Number(f.desde.slice(0, 4))))].sort((a, b) => a - b),
    resolucion_m: lado,
    pixeles: Math.floor((predio.area_ha * 10_000) / (lado * lado)),
    fuente: FUENTE_VEGETACION,
    fuente_lluvia: FUENTE_LLUVIA_MENSUAL,
    atribucion: ATRIBUCION_SATELITE,
  };
  return new Response(JSON.stringify(serie), { status: 200, headers: HDRS });
}

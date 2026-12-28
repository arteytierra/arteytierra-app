import { SITE_ORIGIN } from '@/lib/http';
import { cacheGet, cacheSet } from '@/lib/db/cache';
import { limitar, ipDe, demasiadasSolicitudes } from '@/lib/rateLimit';
import { formatearNumero } from '@arteytierra/i18n/numeros';
import { mesesDePower } from '@/lib/clima';
import {
  cerrarPrediagnostico, prediagnosticoDelPunto, SUPERFICIE_MAX_HA, SUPERFICIE_MIN_HA,
} from '@/lib/prediagnostico';
import { decirEnLaRuta, vozDeLaRuta, type Decir } from '@/lib/idiomaRuta';
import { ecorregionDelPuntoServidor } from '@/lib/ecorregionServidor';
import { ATRIBUCION_RESOLVE, biomaGlobal, fichaDeEcorregion } from '@/lib/ecorregiones';
import { fichaPorId } from '@/lib/contexto';
import type { PracticaHistorica } from '@/lib/biomaTipos';
import type {
  EcorregionDelPunto, FichaResumida, RespuestaPrediagnostico,
} from '@arteytierra/types/prediagnostico';

/**
 * Prediagnóstico hídrico de un punto — la única ruta de acequia que contesta
 * sin cuenta.
 *
 * Qué la hace distinta de las demás `/api/*`: todas las otras pasan por
 * `requierePlan`, porque cuestan una llamada a un servicio externo y el bloqueo
 * del cliente no alcanza. Ésta no puede: su razón de ser es que alguien que
 * todavía no es usuario obtenga un resultado propio de su predio en segundos.
 * Lo que la protege, entonces, es otra cosa:
 *
 * - **Dos límites por IP**, como `/api/geocoder` y `/api/terrarium`, que son las
 *   otras dos sin candado de plan. Uno general y otro, mucho más corto, para
 *   los pedidos que de verdad salen a la red: un punto ya consultado no le
 *   cuesta nada a NASA ni a RESOLVE, así que no tiene por qué gastar cupo, y lo
 *   que hay que frenar es el barrido de puntos nuevos. Es el mismo criterio que
 *   el geocoder aplica poniendo su límite después de la caché, y acá importa
 *   además por otra razón: la página gemela de arteytierra.org pide este
 *   mismo cálculo desde su servidor, así que muchas visitas distintas pueden
 *   llegar con una sola IP de salida. Un cupo corto para todo dejaría afuera a
 *   gente que no abusó de nada.
 * - **La caché compartida**: la climatología y la ecorregión se guardan con la
 *   misma clave que usan `/api/clima` y `/api/bioma`, así que un punto ya
 *   consultado no sale a la red de nuevo, venga de donde venga el pedido.
 * - **Un solo punto y una superficie.** No hay bbox, ni polígono, ni serie
 *   diaria: lo caro de las otras rutas es el área, y acá no hay área que pedir.
 *
 * Lo que devuelve es deliberadamente menos que el análisis del predio: no hay
 * cuenca, ni pendiente, ni líneas clave, ni sitios de represa. Ésa es la
 * diferencia entre la puerta y la casa, y está dicha en los avisos para que
 * nadie confunda una cosa con la otra.
 *
 * Degrada avisando: si RESOLVE no contesta, el agua se calcula igual y la
 * ecorregión viene en `null` con el motivo escrito. Nunca se completa con el
 * vecino más cercano ni con un promedio regional.
 *
 * Todo lo que devuelve está escrito en el idioma de quien pregunta, rótulos
 * incluidos. La página gemela pide sin cookie y sin sesión, así que recibe
 * castellano, que es el idioma en que está escrita. La ficha, el bioma y la
 * práctica son contenido y salen en castellano en cualquier idioma: ver
 * `lib/textos/index.ts`.
 */

const HDRS = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': SITE_ORIGIN };

/** 90 días, el mismo que `/api/clima`: es climatología 1981-2023, no pronóstico. */
const CLIMA_TTL = 60 * 60 * 24 * 90;

const PARAMS_POWER =
  'PRECTOTCORR,T2M,T2M_MAX,T2M_MIN,WS10M,WS10M_MAX,WD10M,RH2M,T2MDEW,T2M_RANGE,ALLSKY_SFC_SW_DWN';

/**
 * Igual que `/api/clima`: NASA POWER puede tardar 10-25 s en un punto sin
 * caché, y el techo de la plataforma tiene que dejarle lugar al mensaje que
 * esta ruta sabe dar. El plan Hobby no admite más de 60.
 */
export const runtime = 'nodejs';
export const maxDuration = 60;

interface Body {
  lat?: number;
  lng?: number;
  superficie_ha?: number;
}

interface PowerResponse {
  properties: { parameter: Record<string, Record<string, number>> };
}

/**
 * Qué práctica se muestra, cuando la ficha tiene varias.
 *
 * El agua primero, porque es lo que esta página contesta y porque el que entra
 * buscando agua no quiere leer sobre caza. Después el suelo, que es el vecino
 * más cercano del agua en una ladera. Si no hay ninguna de las dos, la primera
 * que haya: una práctica del lugar vale más que ninguna.
 */
function practicaElegida(practicas: PracticaHistorica[] | undefined): PracticaHistorica | null {
  if (!practicas?.length) return null;
  return practicas.find(p => p.tipo === 'agua')
    ?? practicas.find(p => p.tipo === 'suelo')
    ?? practicas[0]
    ?? null;
}

/**
 * Las dos puertas.
 *
 * `POST` es la que usa el formulario de la app, que manda un cuerpo JSON.
 * `GET` existe para la página gemela de arteytierra.org, que pide este cálculo
 * desde su servidor y lo dibuja en el HTML: con los parámetros en la dirección,
 * Next puede guardar la respuesta por URL y un punto repetido no vuelve ni
 * siquiera hasta acá. Un POST no se puede guardar así.
 *
 * Las dos hacen exactamente lo mismo y no hay una segunda copia de la lógica.
 */
export async function GET(req: Request) {
  const p = new URL(req.url).searchParams;
  return responder(req, {
    lat: Number(p.get('lat')),
    lng: Number(p.get('lng')),
    superficie_ha: Number(p.get('superficie_ha')),
  });
}

export async function POST(req: Request) {
  let body: Body;
  try { body = await req.json() as Body; } catch { return err(t => t('JSON inválido.'), 400); }
  return responder(req, body);
}

async function responder(req: Request, body: Body) {
  const ip = ipDe(req);
  if (!limitar(`prediag:${ip}`, 60, 60_000)) return demasiadasSolicitudes();

  const lat = Number(body.lat);
  const lng = Number(body.lng);
  const superficieHa = Number(body.superficie_ha);

  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return err(t => t('Faltan lat/lng.'), 400);
  if (lat < -90 || lat > 90 || lng < -180 || lng > 180) {
    return err(t => t('Coordenadas fuera de rango.'), 400);
  }
  if (!Number.isFinite(superficieHa)) return err(t => t('Falta la superficie en hectáreas.'), 400);
  if (superficieHa < SUPERFICIE_MIN_HA || superficieHa > SUPERFICIE_MAX_HA) {
    return err(
      t => t('La superficie tiene que estar entre {min} y {max} ha. Abajo del piso el resultado es ruido; arriba del techo un punto solo ya no describe al predio.', {
        min: formatearNumero(SUPERFICIE_MIN_HA), max: formatearNumero(SUPERFICIE_MAX_HA),
      }),
      400,
    );
  }

  // Dos decimales: ~10 km, que es la resolución de la grilla climática. La
  // clave es la misma de `/api/clima` a propósito — las dos rutas piden el
  // mismo dato al mismo servicio y no tiene sentido pagarlo dos veces.
  const latR = lat.toFixed(2);
  const lngR = lng.toFixed(2);
  const dbKey = `clima:${latR},${lngR}`;

  let crudo: string | null = null;
  const dbHit = await cacheGet<{ raw: string }>(dbKey);
  if (dbHit?.raw) crudo = dbHit.raw;

  if (!crudo) {
    // Acá recién se gasta cupo de verdad: lo de arriba pudo haberlo servido la
    // caché compartida con `/api/clima`.
    if (!limitar(`prediag-red:${ip}`, 10, 60_000)) return demasiadasSolicitudes();
    const url = 'https://power.larc.nasa.gov/api/temporal/climatology/point'
      + `?parameters=${PARAMS_POWER}&community=AG&longitude=${lngR}&latitude=${latR}&format=JSON`;
    let res: Response;
    try {
      res = await fetch(url, { signal: AbortSignal.timeout(30_000) });
    } catch {
      return err(t => t('El servidor de clima (NASA POWER) no respondió. Reintentá en unos segundos.'), 503);
    }
    if (!res.ok) {
      const codigo = res.status;
      return err(t => t('El servidor de clima respondió {codigo}. Reintentá en unos segundos.', { codigo }), 502);
    }
    crudo = await res.text();
    await cacheSet(dbKey, { raw: crudo }, CLIMA_TTL);
  }

  let power: PowerResponse;
  try {
    power = JSON.parse(crudo) as PowerResponse;
  } catch {
    return err(t => t('El servidor de clima devolvió una respuesta que no se pudo leer.'), 502);
  }

  const param = power.properties?.parameter;
  if (!param) return err(t => t('El servidor de clima no devolvió los parámetros esperados.'), 502);

  const meses = mesesDePower(lat, param);
  const delMotor = prediagnosticoDelPunto(lat, lng, superficieHa, meses);
  if (!delMotor) {
    return err(t => t('No se pudo calcular el prediagnóstico con esos datos.'), 422);
  }

  const { t, aviso } = await vozDeLaRuta();
  const prediagnostico = cerrarPrediagnostico(delMotor, t, aviso);

  // La ecorregión es la única parte que puede faltar sin que el resto se caiga.
  const r = await ecorregionDelPuntoServidor(lat, lng);
  const avisos = [...prediagnostico.avisos];

  // Los tres tipos salen de `@arteytierra/types`, que es el contrato que lee
  // también la página de arteytierra.org: así el compilador avisa si esta ruta
  // empieza a mandar otra forma.
  let ecorregion: EcorregionDelPunto | null = null;
  let ficha: FichaResumida | null = null;
  let practica: PracticaHistorica | null = null;

  if (r.ok) {
    const global = biomaGlobal(r.eco.bioma_num);
    const fichaId = fichaDeEcorregion(r.eco.eco_id);
    ecorregion = {
      eco_id:    r.eco.eco_id,
      eco_name:  r.eco.eco_name,
      bioma_num: r.eco.bioma_num,
      // El nombre del bioma en el idioma del pedido; RESOLVE lo publica en inglés.
      bioma:     global ? t(global.nombre) : r.eco.bioma_name,
      emoji:     global?.emoji ?? '',
      ficha_id:  fichaId,
    };

    // La ficha de la ecorregión si existe, y si no la del bioma global, que es
    // más gruesa pero nunca deja la sección vacía. Lo que no se hace es
    // inventar una: si no hay ninguna de las dos, el campo viene en `null`.
    const f = fichaId ? fichaPorId(fichaId) : (global ? fichaPorId(global.id) : null);
    if (f) {
      ficha = { nombre: f.nombre, emoji: f.emoji, resumen: f.resumen, suelos: f.suelos };
      practica = practicaElegida(f.practicas);
    }
    if (fichaId === null) {
      avisos.push(t('Esta ecorregión todavía no tiene ficha propia en el catálogo, así que lo que se muestra es el bioma global, que es más grueso.'));
    }
  } else {
    avisos.push(t('No se pudo determinar la ecorregión: {detalle}', { detalle: aviso(r.detalle) }));
  }

  const respuesta: RespuestaPrediagnostico = {
    prediagnostico: { ...prediagnostico, avisos },
    ecorregion,
    ficha,
    practica,
    atribuciones: [t(ATRIBUCION_RESOLVE)],
  };

  return new Response(JSON.stringify(respuesta), { status: 200, headers: HDRS });
}

async function err(decir: Decir, status: number) {
  return new Response(JSON.stringify({ error: await decirEnLaRuta(decir) }), { status, headers: HDRS });
}

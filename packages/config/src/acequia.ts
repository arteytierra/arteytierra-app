/** Cuantos dias dura la prueba del plan que se puede probar.
 *
 *  No son "los dias de prueba de acequia": son los dias de la prueba de
 *  Personal, que desde el 23/11/2026 es el unico plan que se prueba sin pagar.
 *  Quien necesite saber si un plan tiene prueba pregunta por
 *  `acequiaTrialDays(plan)`, que es cero para los demas. */
export const ACEQUIA_TRIAL_DAYS = 3;

/** Los planes de acequia. El identificador es el mismo puertas adentro y de cara
 *  al publico: hasta el 11/09/2026 el plan "Profesional" se llamaba `disenador`
 *  internamente, y esa doble denominacion obligaba a traducir en los dos
 *  sentidos en cada borde del sistema (checkout, webhooks, codigos, informes).
 *  Ningun registro de la base usaba el valor viejo cuando se renombro, asi que
 *  el unico rastro que queda es `resolveAcequiaPaidPlan`, que sigue aceptando
 *  `disenador` por si vuelve en un link viejo o en la metadata de un pago que
 *  ya estaba en vuelo. */
export type AcequiaPlanId = 'semilla' | 'personal' | 'profesional' | 'estudio';
export type AcequiaPaidPlanId = Exclude<AcequiaPlanId, 'semilla'>;
export type AcequiaBillingPeriod = 'mensual' | 'anual';

/** @deprecated Quedan como alias para no romper importaciones; son el mismo tipo. */
export type AcequiaPublicPlanId = AcequiaPlanId;
/** @deprecated idem. */
export type AcequiaInternalPlanId = AcequiaPlanId;

export interface AcequiaPlanDefinition {
  id: AcequiaPlanId;
  name: string;
  monthlyUsd: number | null;
  annualUsd: number | null;
  /** Proyectos activos por cuenta. */
  projects: number;
  /** Cuentas de usuario que incluye el plan. Solo Estudio trae mas de una: son
   *  cinco cuentas independientes, cada una con su propio tope de proyectos, no
   *  cinco personas sobre el mismo proyecto. */
  seats: number;
  /** El plan se contrata solo, de punta a punta, sin que nadie intervenga.
   *
   *  Falso no significa "no se vende": significa que el alta pasa por una
   *  persona. Semilla es gratis y se resuelve con el registro.
   *
   *  Estudio estuvo en falso porque sus cinco asientos se daban de alta a
   *  mano, y ofrecerlo igual con un boton de pago fue un problema de verdad:
   *  la vidriera de arteytierra.org/acequia lo anunciaba a 35/350 y mandaba al
   *  checkout, que lo rechazaba. El visitante recorria la confirmacion del plan
   *  mas caro para recibir un error al final. Los asientos existen desde el
   *  24/12/2026 (migraciones 0069 a 0072) y el checkout ya sabe cobrarlo, asi
   *  que lo unico que decide si se vende solo es este valor: la vidriera, el
   *  checkout, la guia y el bot lo leen de aca.
   *
   *  Es una regla de VENTA y no de cobro. Pasarlo a falso deja de ofrecer el
   *  plan; a quien ya lo paga se le sigue renovando, y por eso los webhooks
   *  preguntan `isAcequiaPaidPlan` y nunca esto. */
  selfCheckout: boolean;
}

export const ACEQUIA_PLANS: Record<AcequiaPlanId, AcequiaPlanDefinition> = {
  semilla:      { id: 'semilla',      name: 'Semilla',      monthlyUsd: null, annualUsd: null, projects: 1,  seats: 1, selfCheckout: false },
  personal:     { id: 'personal',     name: 'Personal',     monthlyUsd: 7,    annualUsd: 70,   projects: 2,  seats: 1, selfCheckout: true  },
  profesional:  { id: 'profesional',  name: 'Profesional',  monthlyUsd: 20,   annualUsd: 200,  projects: 10, seats: 1, selfCheckout: true  },
  estudio:      { id: 'estudio',      name: 'Estudio',      monthlyUsd: 40,   annualUsd: 400,  projects: 10, seats: 5, selfCheckout: true  },
};

/** Los planes que una persona puede contratar sin que intervenga nadie. */
export function acequiaSelfCheckout(plan: string): boolean {
  const resuelto = resolveAcequiaPaidPlan(plan);
  return resuelto !== null && ACEQUIA_PLANS[resuelto].selfCheckout;
}

export function isAcequiaPaidPlan(value: string): value is AcequiaPaidPlanId {
  return value === 'personal' || value === 'profesional' || value === 'estudio';
}

export function isAcequiaBillingPeriod(value: string): value is AcequiaBillingPeriod {
  return value === 'mensual' || value === 'anual';
}

/** Acepta el identificador actual y el viejo `disenador`. */
export function resolveAcequiaPaidPlan(value: string): AcequiaPaidPlanId | null {
  if (isAcequiaPaidPlan(value)) return value;
  if (value === 'disenador') return 'profesional';
  return null;
}

export function acequiaPlanPrice(plan: AcequiaPaidPlanId, period: AcequiaBillingPeriod): number {
  const definition = ACEQUIA_PLANS[plan];
  return period === 'anual' ? definition.annualUsd! : definition.monthlyUsd!;
}

/* ─── Quién puede probar sin pagar ───────────────────────────────────
 *
 * Decisión de Jonatan del 23/11/2026, y es un cambio de dónde vive la regla.
 *
 * Hasta hoy la prueba era del CHECKOUT y no del plan: el alta de cualquier plan
 * contratable arrancaba con tres días en cero y el primer cobro se corría tres
 * días, así que Profesional —que cuesta el triple— se probaba igual que
 * Personal. Ahora la prueba es de Personal. Profesional y Estudio se cobran
 * desde el primer día.
 *
 * Por qué eso no deja a nadie sin poder mirar antes de pagar: Personal ya
 * habilita TODO el análisis y TODO el diseño —las 27 funciones con candado que
 * arrancan en `personal`—. Lo que Profesional agrega encima son los diez
 * proyectos, el informe con marca propia y la aprobación de etapas por el
 * cliente, que son cosas de cartera y de entrega y no de
 * herramienta. Así que la prueba de Personal muestra el producto completo, y al
 * terminarla se contrata el plan que se quiera, incluido uno superior: eso lo
 * resuelve el checkout, que cierra la suscripción anterior antes de abrir la
 * nueva.
 *
 * Esta regla vive acá y no en una variable de entorno a propósito.
 * `ACEQUIA_TRIAL_ENABLED` decide si hay prueba en absoluto —es una bandera de
 * despliegue, y vive donde están las credenciales de cobro—; de qué plan es la
 * prueba es una decisión de producto, y por lo tanto del catálogo.
 */

/** El único plan que se prueba sin pagar. */
export const ACEQUIA_TRIAL_PLAN: AcequiaPaidPlanId = 'personal';

/** Días de prueba de un plan. Cero significa que se cobra desde el primer día. */
export function acequiaTrialDays(plan: AcequiaPaidPlanId): number {
  return plan === ACEQUIA_TRIAL_PLAN ? ACEQUIA_TRIAL_DAYS : 0;
}

/** ¿Este plan se puede probar sin pagar? Acepta también el viejo `disenador`. */
export function acequiaTienePrueba(plan: string): boolean {
  const resuelto = resolveAcequiaPaidPlan(plan);
  return resuelto !== null && acequiaTrialDays(resuelto) > 0;
}

/**
 * Cuándo termina la prueba de un plan, o null si ese plan no tiene prueba.
 *
 * Reemplaza a `addAcequiaTrialDays`, que sumaba los días sin preguntar de qué
 * plan se trataba. El null no es un detalle de estilo: es lo que hace que el
 * checkout de Profesional no pueda arrancar con una fecha de primer cobro
 * corrida por descuido.
 */
export function acequiaFinDePrueba(plan: AcequiaPaidPlanId, from = new Date()): Date | null {
  const dias = acequiaTrialDays(plan);
  if (dias <= 0) return null;
  const end = new Date(from);
  end.setUTCDate(end.getUTCDate() + dias);
  return end;
}


/* ─── Qué habilita cada plan ──────────────────────────────────────────────────
 *
 * La matriz vivía en `apps/terreno/lib/entitlements.ts`, que es donde se
 * aplica. Se mudó acá el 23/09/2026 por la razón de siempre en este repo: la
 * vidriera de arteytierra.org describe los planes en prosa escrita a mano, y la
 * prosa y el candado no tenían ningún punto de contacto por donde compararse.
 *
 * Los precios, los topes y los asientos ya salían de `ACEQUIA_PLANS`. Esto
 * termina el trabajo: también sale de acá QUÉ incluye cada plan.
 *
 * Por qué cada cosa está donde está. El plan pago mínimo es Personal, que
 * desbloquea todo el análisis y el diseño; Profesional hereda lo mismo y suma
 * proyectos y el informe con marca propia; lo de Estudio queda en el tier de
 * arriba. La regla de costo (26/07/2026) es que todo lo que llama a una API
 * externa está bloqueado en Semilla, con una excepción declarada el 15/08/2026:
 * clima, topografía, cuenca y sectores se abren como MUESTRA gratis del
 * producto aunque usen API.
 *
 * Ojo con esa excepción al escribir la vidriera: `analisis.topo` incluye las
 * curvas de nivel, el relieve y la vista 3D —el botón de 3D pregunta por ese
 * mismo permiso—, así que las tres están en Semilla, pero SÓLO hasta
 * `ACEQUIA_TOPO_SEMILLA_HA`. De ahí para arriba las pide
 * `analisis.topo_sin_limite`, que es lo que Personal vende de verdad.
 */

/** Cada cosa que un plan puede habilitar. Las claves son jerárquicas para que
 *  la telemetría del candado se lea sola. */
export type AcequiaFeature =
  | 'catastro.rumbos'
  | 'analisis.topo'
  | 'analisis.topo_sin_limite'
  | 'analisis.clima'
  | 'analisis.contexto'
  | 'analisis.entorno'
  | 'analisis.suelo'
  | 'analisis.cobertura'
  | 'analisis.hidrico'
  | 'analisis.solar'
  | 'analisis.sombras'
  | 'analisis.visibilidad'
  | 'analisis.produccion'
  | 'analisis.aptitud'
  | 'analisis.carbono'
  | 'diseno.agua'
  | 'diseno.zonas'
  | 'diseno.sectores'
  | 'diseno.aguadas'
  | 'diseno.caminos'
  | 'diseno.red'
  | 'diseno.cuenca'
  | 'diseno.pastoreo'
  | 'diseno.riego'
  | 'diseno.keyline'
  | 'diseno.economia'
  | 'sugerencias'
  | 'informe.descarga'
  | 'informe.sin_marca'
  | 'informe.white_label'
  | 'informe.aprobacion'
  | 'export.imagen'
  | 'export.gis'
  | 'export.dxf'
  | 'colaboracion';

/** Orden de los planes: uno habilita todo lo de los inferiores. */
export const ACEQUIA_PLAN_ORDER: Record<AcequiaPlanId, number> = {
  semilla: 0, personal: 1, profesional: 2, estudio: 3,
};

/** El mejor de dos planes, o de uno y nada.
 *
 *  Existe por los asientos de Estudio: una persona puede tener un plan propio
 *  y, al mismo tiempo, un asiento del Estudio de otra. Un asiento nunca le
 *  puede bajar el plan que paga, asi que lo que vale es el mas alto de los
 *  dos. El trigger `terreno.limite_proyectos()` (migracion 0070) hace lo mismo
 *  comparando los topes.
 *
 *  `null` significa "no hay plan por ese lado", que no es lo mismo que
 *  Semilla: alguien sin suscripcion ni asiento igual queda en Semilla, pero
 *  esa decision la toma quien llama y no esta funcion. */
export function acequiaMejorPlan(
  a: AcequiaPlanId | null, b: AcequiaPlanId | null,
): AcequiaPlanId | null {
  if (a === null) return b;
  if (b === null) return a;
  return ACEQUIA_PLAN_ORDER[a] >= ACEQUIA_PLAN_ORDER[b] ? a : b;
}

/** El plan MÍNIMO que habilita cada feature. Lo que no está acá es libre. */
export const ACEQUIA_FEATURES: Record<AcequiaFeature, AcequiaPlanId> = {
  'catastro.rumbos':     'personal',
  // Análisis.
  'analisis.topo':       'semilla',   // muestra gratis (DEM), acotada por ACEQUIA_TOPO_SEMILLA_HA
  'analisis.topo_sin_limite': 'personal', // la misma topografía, en un predio de cualquier tamaño
  'analisis.clima':      'semilla',   // muestra gratis (Open-Meteo)
  'analisis.contexto':   'personal',
  'analisis.entorno':    'personal',
  'analisis.suelo':      'personal',
  'analisis.cobertura':  'personal',
  'analisis.hidrico':    'personal',
  'analisis.solar':      'personal',
  'analisis.sombras':    'personal',
  'analisis.visibilidad':'personal',
  'analisis.produccion': 'personal',
  'analisis.aptitud':    'personal',
  'analisis.carbono':    'personal',
  // Diseño.
  'diseno.agua':         'personal',
  'diseno.zonas':        'personal',
  'diseno.sectores':     'semilla',   // muestra gratis
  'diseno.aguadas':      'personal',
  'diseno.caminos':      'personal',
  'diseno.red':          'personal',
  'diseno.cuenca':       'semilla',   // muestra gratis (usa el DEM)
  'diseno.pastoreo':     'personal',
  'diseno.riego':        'personal',
  'diseno.keyline':      'personal',
  'diseno.economia':     'personal',
  'sugerencias':         'personal',
  // Entrega.
  //
  // Decisión de Jonatan, 01/10/2026: Semilla deja de LLEVARSE el trabajo.
  // Hasta hoy la muestra gratis incluía bajar el informe entero en PDF y
  // exportar el plano en PNG, que es el entregable — con marca de agua, pero
  // el entregable. Con eso una persona resolvía su predio sin pagar nunca, y
  // la marca de agua no cambiaba nada porque el plano se recorta.
  //
  // Lo que Semilla conserva es ver y compartir: el informe sigue publicándose
  // con link (`informe_publico`) y ahí la marca de agua sí trabaja a favor,
  // porque el que lo recibe ve de dónde salió. Lo que pasa a Personal es
  // sacarlo de la app en un archivo.
  'informe.descarga':    'personal',
  'informe.sin_marca':   'personal',
  'informe.white_label': 'profesional',
  // Decisión de Jonatan, 31/12/2026. Lo repite `terreno.aprobar_etapa()` en la
  // migración 0075, porque al botón del cliente se entra sin cuenta.
  'informe.aprobacion':  'profesional',
  // Capturar el plano: el PNG y el editor de plano con rótulo y leyenda. Es la
  // única exportación que además CUESTA: compone la imagen pidiendo teselas
  // satelitales de Esri, así que cada captura es tráfico contra un servicio de
  // terceros que no es nuestro.
  'export.imagen':       'personal',
  'export.gis':          'personal',
  'export.dxf':          'estudio',
  'colaboracion':        'estudio',
};

/** ¿El plan habilita la feature? Es la misma cuenta que hace `can()` en la app. */
export function acequiaPlanHabilita(plan: AcequiaPlanId, feature: AcequiaFeature): boolean {
  return ACEQUIA_PLAN_ORDER[plan] >= ACEQUIA_PLAN_ORDER[ACEQUIA_FEATURES[feature]];
}

/* ─── El tope de superficie de la muestra de topografía ───────────────────────
 *
 * Decisión comercial de Jonatan, 24/09/2026, y la salida a una divergencia que
 * apareció al atar la vidriera con el candado: el sitio vendía "Curvas de
 * nivel, relieve y vista 3D" como beneficio de Personal mientras
 * `analisis.topo` era muestra gratis en Semilla desde el 15/08/2026. O sea que
 * se cobraba algo que la app ya regalaba.
 *
 * En vez de sacar la muestra o de bajar el renglón, la muestra se acota por
 * TAMAÑO: media hectárea alcanza para que se entienda qué hace la herramienta,
 * y un predio de verdad —que es donde esto sirve para diseñar— pide Personal.
 * Así los dos renglones de la vidriera dicen la verdad y ninguno pisa al otro.
 *
 * Qué hay que saber antes de moverlo. Media hectárea es un cuadrado de 70 m de
 * lado, y el modelo de elevación global tiene 30 m de paso: son 2,4 celdas por
 * lado. Con el intervalo confiable de 2 m hace falta más de 3% de pendiente
 * para que aparezca UNA sola curva, así que en terreno plano la muestra sale
 * vacía. Está medido y dicho; si algún día la muestra se siente pobre, el
 * número a mover es éste y no el candado.
 */
export const ACEQUIA_TOPO_SEMILLA_HA = 0.5;

/**
 * ¿Este plan puede ver la topografía de un predio de `ha` hectáreas?
 *
 * Es la única pregunta que hay que hacer: el tope y la feature juntos. Tanto el
 * candado de la app como los guards de `/api/dem` y `/api/elevacion` pasan por
 * acá, para que no haya dos versiones de la regla.
 *
 * `ha` null significa que todavía no se sabe la superficie —el predio no está
 * cerrado— y entonces no se bloquea: el usuario no puede quedar trabado por un
 * dato que la app aún no calculó. El guard del servidor sí tiene siempre un
 * bbox, así que ahí nunca llega null.
 */
export function acequiaTopoPermitida(plan: AcequiaPlanId, ha: number | null): boolean {
  if (acequiaPlanHabilita(plan, 'analisis.topo_sin_limite')) return true;
  if (!acequiaPlanHabilita(plan, 'analisis.topo')) return false;
  return ha == null || ha <= ACEQUIA_TOPO_SEMILLA_HA;
}

/* ─── Cuántas preguntas al asistente trae cada plan ───────────────────────────
 *
 * Decisión de Jonatan, 31/12/2026. Por mes y por cuenta, sumando las preguntas
 * al asistente del agua y a la guía: las dos se pagan de la misma cuenta. En
 * Estudio es por cada una de las cinco cuentas.
 *
 * Es el único lugar donde están los números: el servidor se los pasa a la base
 * en cada pedido, así que cambiarlos no pide una migración.
 */
export const ACEQUIA_PREGUNTAS_MES: Record<AcequiaPlanId, number> = {
  semilla: 15,
  personal: 150,
  profesional: 400,
  estudio: 400,
};

/* ─── Cuántas anotaciones de bitácora entran en Semilla ───────────────────────
 *
 * Decisión de Jonatan, 01/01/2027: la bitácora es de cualquier cuenta, con un
 * tope chico en Semilla y sin tope en los planes pagos. Veinte es una por
 * quincena durante diez meses, o sea un ciclo de lluvias entero en un predio, y
 * es también lo que el asistente lee de una vez (`LIMITE_BITACORA`).
 *
 * Lo aplica un trigger de la base (`terreno.limite_bitacora()`, migración 0077),
 * que tiene el mismo número escrito: cambiarlo pide otra migración.
 */
export const ACEQUIA_BITACORA_SEMILLA = 20;

/* ─── Cómo se dice cada cosa en una vidriera ──────────────────────────────────
 *
 * Esto existe por una falla concreta y repetida: la vidriera de `acequia.app`
 * vive en otro repositorio, escribe sus renglones a mano y ya mintió tres
 * veces. Anunció USD 12 mientras el cobro salía 15, «proyectos ilimitados» con
 * un tope de 10, y el 15/10/2026 seguía ofreciéndole a Semilla «Informe con
 * marca de agua» —que un visitante lee como «me llevo el informe»— dos semanas
 * después de que `informe.descarga` pasara a Personal.
 *
 * Publicar los precios no alcanzó para evitarlo, porque el renglón equivocado
 * no era un número: era una FRASE. Así que las frases también viven acá, al
 * lado del candado que las hace verdaderas, y salen por
 * `/api/terreno/estado-pagos`.
 *
 * La `salvedad` es la parte que no se puede omitir al anunciar la feature. No
 * es letra chica: es lo que separa un renglón verdadero de uno que promete de
 * más. Si una feature tiene salvedad y la vidriera la muestra sin ella, el
 * renglón está mal aunque la feature sea correcta.
 */

export interface AcequiaFeatureVitrina {
  /** Cómo se nombra en una lista de plan. En infinitivo o sustantivo, corto. */
  etiqueta: string;
  /** Lo que hay que decir junto con la etiqueta, o null si no hace falta. */
  salvedad: string | null;
  /** Si va en la tarjeta corta del plan; el resto vive en la tabla comparativa. */
  tarjeta: boolean;
}

export const ACEQUIA_FEATURES_VITRINA: Record<AcequiaFeature, AcequiaFeatureVitrina> = {
  'catastro.rumbos':    { etiqueta: 'Rumbos y distancias de cada lado del perímetro', salvedad: null, tarjeta: false },
  // Análisis.
  'analisis.topo':      {
    etiqueta: 'Muestra de topografía: curvas de nivel y relieve',
    // Sin esto el renglón promete la herramienta y entrega media hectárea.
    salvedad: 'La muestra gratis se limita a predios de hasta 0,5 ha, que es un cuadrado de 70 m de lado.',
    tarjeta: true,
  },
  'analisis.topo_sin_limite': {
    etiqueta: 'Topografía de un predio de cualquier tamaño, también con tu propio relevamiento',
    salvedad: 'Sin relevamiento propio, la precisión depende del modelo que haya en tu zona. Donde no hay uno nacional se usan modelos globales de 15 o 30 m, que bajo el monte se equivocan más.',
    tarjeta: true,
  },
  'analisis.clima':     { etiqueta: 'Muestra de clima: temperatura, lluvia y calendario local', salvedad: null, tarjeta: true },
  'analisis.contexto':  { etiqueta: 'Ecorregión, bioma y ficha del lugar', salvedad: null, tarjeta: false },
  'analisis.entorno':   { etiqueta: 'Qué hay alrededor del predio y a qué distancia', salvedad: 'Sale de OpenStreetMap: vacío significa «no mapeado», no «no hay».', tarjeta: false },
  'analisis.suelo':     { etiqueta: 'Suelo: textura, carbono, pH y agua útil por horizonte', salvedad: null, tarjeta: false },
  'analisis.cobertura': { etiqueta: 'Cobertura del suelo y usos actuales', salvedad: null, tarjeta: false },
  'analisis.hidrico':   { etiqueta: 'Balance hídrico mes por mes', salvedad: null, tarjeta: false },
  'analisis.solar':     { etiqueta: 'Recorrido solar y radiación', salvedad: null, tarjeta: false },
  'analisis.sombras':   { etiqueta: 'Sombras propias y del relieve', salvedad: null, tarjeta: false },
  'analisis.visibilidad': { etiqueta: 'Cuencas visuales: qué se ve desde dónde', salvedad: null, tarjeta: false },
  'analisis.produccion':{ etiqueta: 'Producción, carga animal y agua de la hacienda', salvedad: null, tarjeta: false },
  'analisis.aptitud':   { etiqueta: 'Aptitud por especie y por uso', salvedad: null, tarjeta: false },
  'analisis.carbono':   { etiqueta: 'Carbono del suelo y de la biomasa', salvedad: null, tarjeta: false },
  // Diseño.
  'diseno.agua':        { etiqueta: 'Obras de agua: swales, zanjas y represas', salvedad: null, tarjeta: false },
  'diseno.zonas':       { etiqueta: 'Zonificación por frecuencia de visita', salvedad: null, tarjeta: false },
  'diseno.sectores':    { etiqueta: 'Muestra de sectores: vientos, sol y heladas', salvedad: null, tarjeta: true },
  'diseno.aguadas':     { etiqueta: 'Aguadas y bebederos', salvedad: null, tarjeta: false },
  'diseno.caminos':     { etiqueta: 'Trazado de caminos', salvedad: null, tarjeta: false },
  'diseno.red':         { etiqueta: 'Red de conducción y riego por gravedad', salvedad: null, tarjeta: false },
  'diseno.cuenca':      { etiqueta: 'Muestra de cuenca: hacia dónde va el agua', salvedad: null, tarjeta: true },
  'diseno.pastoreo':    { etiqueta: 'Parcelas de pastoreo y rotación', salvedad: null, tarjeta: false },
  'diseno.riego':       { etiqueta: 'Dimensionado del riego', salvedad: null, tarjeta: false },
  'diseno.keyline':     {
    etiqueta: 'Patrón keyline y camellones, con aviso de si el relieve alcanza para replantear',
    salvedad: 'El camellón necesita entre 0,8 % y 8 % de pendiente: por debajo, el método publicado no se puede trazar.',
    tarjeta: false,
  },
  'diseno.economia':    { etiqueta: 'Presupuesto de obra y movimiento de suelo', salvedad: null, tarjeta: false },
  'sugerencias':        { etiqueta: 'Plan maestro sugerido para el predio', salvedad: null, tarjeta: false },
  // Entrega.
  'informe.descarga':   {
    etiqueta: 'Descargar el informe en PDF',
    // La frase que faltaba. Semilla NO se lleva el archivo, y decir «informe
    // con marca de agua» en su tarjeta hace creer que sí.
    salvedad: 'Semilla no descarga el informe: lo publica por link, con marca de agua, y se comparte así.',
    tarjeta: true,
  },
  'informe.sin_marca':  { etiqueta: 'Informe sin marca de agua', salvedad: null, tarjeta: true },
  'informe.white_label':{ etiqueta: 'Informe con tu logo, tu marca y tu matrícula', salvedad: null, tarjeta: true },
  'informe.aprobacion': {
    etiqueta: 'Tu cliente aprueba cada etapa de la obra desde el enlace del informe',
    salvedad: 'Deja constancia con nombre y fecha; no verifica la identidad ni vale como firma.',
    tarjeta: true,
  },
  'export.imagen':      {
    etiqueta: 'Capturar el plano en PNG, con rótulo y leyenda',
    salvedad: 'Es la única exportación que compone la imagen pidiendo teselas satelitales a un tercero.',
    tarjeta: true,
  },
  'export.gis':         { etiqueta: 'Exportar a GeoJSON, KML y GPX', salvedad: null, tarjeta: true },
  'export.dxf':         { etiqueta: 'Exportar a DXF/CAD por capas', salvedad: null, tarjeta: true },
  'colaboracion':       {
    etiqueta: 'Cuentas para tu equipo, que invitás vos',
    // Decía «Varias cuentas sobre la misma cartera», que es exactamente lo que
    // Estudio no es: las cinco cuentas son independientes y ninguna ve los
    // proyectos de otra. Quien paga el plan más caro por un trabajo compartido
    // que no existe tiene razón en pedir la plata de vuelta.
    salvedad: 'Son cuentas independientes: cada una tiene sus propios proyectos y no ve los de las demás. No son varias personas trabajando sobre el mismo predio.',
    tarjeta: true,
  },
};

/**
 * Lo que no pide ningún plan, y por eso no está en `ACEQUIA_FEATURES`.
 *
 * Hace falta publicarlo porque es **de lo que está hecha la tarjeta de
 * Semilla**, y una vidriera que sólo conoce las features con candado no tiene
 * con qué armarla: termina inventando renglones, que es exactamente lo que
 * pasó. Lo que no tiene candado no es un detalle: es la oferta gratis entera.
 */
export const ACEQUIA_LIBRE: readonly { id: string; etiqueta: string; salvedad: string | null }[] = [
  { id: 'dibujo',            etiqueta: 'Herramientas de dibujo del predio', salvedad: null },
  { id: 'superficie',        etiqueta: 'Superficie y perímetro mientras trazás', salvedad: null },
  { id: 'satelital',         etiqueta: 'Mapa satelital', salvedad: null },
  { id: 'informe_publico',   etiqueta: 'Informe publicado por link, con marca de agua', salvedad: 'Se ve y se comparte; bajarlo en archivo pide Personal.' },
  // Decía «sin cuenta», y con el portón armado la guía no se abre desde afuera.
  { id: 'guia',              etiqueta: 'La guía de uso completa, paso a paso', salvedad: null },
  {
    id: 'asistente',
    etiqueta: 'Preguntale al asistente sobre tu predio o sobre cómo se usa la app',
    salvedad: `Hasta ${ACEQUIA_PREGUNTAS_MES.semilla} preguntas por mes en Semilla, ${ACEQUIA_PREGUNTAS_MES.personal} en Personal, ${ACEQUIA_PREGUNTAS_MES.profesional} en Profesional y ${ACEQUIA_PREGUNTAS_MES.estudio} por cuenta en Estudio. Contesta con lo que la app ya calculó; no reemplaza a un profesional en obra.`,
  },
  {
    id: 'avisos',
    etiqueta: 'Avisos por correo antes de una lluvia grande o una helada',
    salvedad: 'Sale de un pronóstico de nueve días: avisa para ir a mirar, no reemplaza una alerta oficial.',
  },
  {
    id: 'bitacora',
    etiqueta: 'Bitácora de campo: lo que viste, con fecha, lugar, foto y medición',
    salvedad: `Hasta ${ACEQUIA_BITACORA_SEMILLA} anotaciones en Semilla; en los planes pagos, sin tope.`,
  },
  { id: 'idiomas',           etiqueta: 'En castellano, portugués e inglés', salvedad: 'Las fichas de cada territorio están en castellano.' },
] as const;

/** Las features que un plan habilita, con la frase y la salvedad de cada una. */
export function acequiaVitrinaDePlan(plan: AcequiaPlanId): Array<
  { feature: AcequiaFeature } & AcequiaFeatureVitrina
> {
  return (Object.keys(ACEQUIA_FEATURES) as AcequiaFeature[])
    .filter(f => acequiaPlanHabilita(plan, f))
    .map(f => ({ feature: f, ...ACEQUIA_FEATURES_VITRINA[f] }));
}

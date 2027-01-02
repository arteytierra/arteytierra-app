/**
 * Lo que el asistente del agua tiene permitido saber de un proyecto.
 *
 * Arma, desde los resultados que el proyecto ya calculó y guardó, el texto que
 * el modelo lee antes de contestar. Es una función pura: entra un `InformeData`
 * y sale un texto más dos listas —qué módulos corrieron y cuáles no—.
 *
 * ## Por qué el contexto declara los huecos
 *
 * Ésta es la pieza central del contrato y la razón de que este módulo exista en
 * vez de pasarle el JSON crudo al modelo. Un modelo que recibe datos incompletos
 * completa: si el análisis de suelo no corrió, dirá que el suelo «probablemente
 * sea franco» y seguirá, y eso en acequia es la peor falla posible —un número
 * plausible y equivocado, que acá además suena a respuesta de experto—.
 *
 * Por eso el texto termina siempre con la lista de lo que falta, escrita no como
 * una ausencia sino como una **consecuencia**: no «no hay análisis de suelo»,
 * sino «sin análisis de suelo no hay grupo hidrológico, así que no se puede
 * decir cuánto infiltra». Al modelo no se le pide que adivine qué implica un
 * hueco: se le dice.
 *
 * ## Qué NO entra acá
 *
 * - **Ningún dato de otro proyecto ni de otra persona.** El contexto se arma con
 *   el proyecto que el usuario tiene abierto y nada más.
 * - **Ninguna magnitud que no haya calculado un motor.** Este módulo no promedia,
 *   no convierte y no deriva: copia lo que el motor dejó, con su unidad.
 *
 * ## La bitácora de campo entra, pero aparte
 *
 * Desde la migración 0065 el predio tiene además lo que alguien fue a ver. Eso
 * viaja en el segundo parámetro, lo lee el servidor de la base —no el cliente—
 * y se escribe en su propio bloque, al final y con su propia advertencia: una
 * medición de campo y un resultado de motor son datos de distinta naturaleza y
 * el contrato prohíbe mezclarlos. El bloque distingue cuatro estados y los dice
 * distinto, porque «no hay entradas» y «no se pudo leer la bitácora» son dos
 * afirmaciones diferentes y confundirlas es decirle a alguien que no anotó nada
 * cuando anotó.
 */

import type { InformeData } from '../informe';
import {
  CATEGORIAS_BITACORA, type EntradaBitacora,
} from '../bitacora';
import { formatearNumero } from '@arteytierra/i18n/numeros';
import { balanceDelPredio, fechaDeDekada, rotuloDelPeriodo } from '../balanceHidrico';
import { textoDeAviso, textoDeParrafo } from '../aviso';
import { avisosNivelSobreMuro } from '../represa';

/** Un número con su unidad, escrito como lo lee una persona. */
function n(valor: number | null | undefined, unidad: string, decimales = 0): string {
  if (valor === null || valor === undefined || !Number.isFinite(valor)) return 'sin dato';
  return `${formatearNumero(valor, undefined, { decimalesMax: decimales })} ${unidad}`;
}

export interface ContextoAsistente {
  /** El texto que lee el modelo. */
  texto: string;
  /** Qué módulos corrieron en este proyecto. */
  presentes: string[];
  /** Qué módulos no corrieron, y por eso no se pueden responder. */
  ausentes: string[];
}

/**
 * Lo que cada módulo que falta impide contestar.
 *
 * Es una tabla y no una frase armada al vuelo porque es lo que el modelo lee
 * para saber dónde callarse, y una consecuencia mal escrita acá es una
 * respuesta inventada allá.
 */
const SIN_MODULO: Record<string, string> = {
  clima:
    'Sin el análisis de clima no hay lluvia, ni evapotranspiración, ni balance '
    + 'hídrico: no se puede decir cuánta agua entra al predio ni en qué meses.',
  topo:
    'Sin el relieve no hay pendiente, ni desnivel, ni dirección de escurrimiento: '
    + 'no se puede decir por dónde corre el agua, ni dónde da el nivel para una '
    + 'represa, ni trazar líneas clave.',
  suelo:
    'Sin el análisis de suelo no hay textura, ni grupo hidrológico, ni agua útil: '
    + 'no se puede decir cuánto infiltra, cuánto escurre ni cuánta agua guarda el '
    + 'perfil, y por lo tanto tampoco dimensionar una represa ni un tanque.',
  captacion:
    'Sin la captación cargada no hay superficies de cosecha ni consumos, así que '
    + 'no se puede decir cuánta agua se junta ni si alcanza.',
  represa:
    'Sin un sitio de represa estudiado no hay capacidad, ni cuenca de aporte, ni '
    + 'confiabilidad: no se puede decir si el agua alcanza el año entero.',
  riego:
    'Sin el riego dimensionado no hay lámina, ni caudal, ni intervalo.',
  cobertura:
    'Sin la cobertura del suelo no se sabe qué hay creciendo arriba, que es la '
    + 'mitad de lo que decide cuánto escurre.',
  carbono:
    'Sin el estimador de carbono no hay stock ni captura.',
  entorno:
    'Sin el entorno no se sabe qué hay alrededor del predio.',
  redAgua:
    'Sin la red de agua trazada no hay cañerías, ni pérdidas de carga, ni caudales por tramo.',
  camellon:
    'Sin camellones trazados no hay surcos ni volúmenes de esa obra.',
  zonas:
    'Sin zonificación no hay usos asignados a cada parte del predio.',
};

/**
 * @param bitacora Las entradas de campo del proyecto. `undefined` si el
 *   proyecto todavía no está guardado (y entonces no puede tener ninguna),
 *   `null` si no se pudieron leer, una lista —acaso vacía— si se leyeron.
 * @param territorio Los bloques de `bloquesDelTerritorio`. Van antes de los
 *   huecos, para que se lea primero lo que hay.
 */
export function contextoDelProyecto(
  informe: InformeData,
  bitacora?: EntradaBitacora[] | null,
  territorio: readonly string[] = [],
): ContextoAsistente {
  const bloques: string[] = [];
  const presentes: string[] = [];
  const ausentes: string[] = [];

  const balance = balanceDelPredio(informe.extremos?.dekadal, informe.suelo?.agua_util?.total_mm_100);

  function marcar(clave: string, hay: boolean): boolean {
    (hay ? presentes : ausentes).push(clave);
    return hay;
  }

  bloques.push(
    `# El predio\n`
    + `Nombre del proyecto: ${informe.nombre || 'sin nombre'}\n`
    // Sólo el día: la hora cambia cada vez que se rearma el informe, y con ella
    // el texto deja de ser idéntico y la API no puede leerlo del caché.
    + `Fecha del análisis: ${informe.fecha.slice(0, 10)}\n`
    + (informe.metricas
      ? `Superficie: ${n(informe.metricas.area_ha, 'ha', 2)} `
        + `(${n(informe.metricas.area_m2, 'm²')})\n`
        + `Perímetro: ${n(informe.metricas.perimetro_m, 'm')}\n`
        + `Mojones del polígono: ${informe.mojones.length}\n`
        + 'Módulo: geometría del polígono (lib/geometria.ts).'
      : 'El predio todavía no está cerrado como polígono, así que no hay superficie.'),
  );

  if (marcar('clima', !!informe.clima)) {
    const c = informe.clima!;
    const lineas = [
      '# Clima del lugar',
      `Fuente: ${c.fuente}`,
      `Lluvia anual: ${n(c.precip_anual_mm, 'mm')}`,
      `Evapotranspiración potencial anual: ${n(c.etp_anual_mm, 'mm')}`,
      `Temperatura media anual: ${n(c.tmean_anual_c, '°C', 1)}`,
      c.aridez ? `Índice de aridez (P/ETP): ${formatearNumero(c.aridez.valor)} — ${c.aridez.clase}` : '',
      c.koppen ? `Clase Köppen: ${c.koppen.codigo} — ${c.koppen.descripcion}` : '',
      c.mes_mas_seco ? `Mes más seco: ${c.mes_mas_seco}` : '',
      c.mes_mas_humedo ? `Mes más húmedo: ${c.mes_mas_humedo}` : '',
      `Viento predominante: ${c.viento_dir_ppal}`,
      c.calibracion
        ? 'La lluvia fue calibrada con un dato local: '
          + `${c.calibracion.fuente ?? 'fuente no declarada'}.`
        : 'La lluvia NO fue calibrada con ninguna estación: es la de la grilla, '
          + 'que en montaña puede diferir bastante de la del predio.',
      'Lluvia y ETP mes a mes (mm):',
      c.meses.map(m => `  ${m.mes}: lluvia ${formatearNumero(m.precip_mm)}, ETP ${formatearNumero(m.etp_mm)}`).join('\n'),
      'Módulo: clima (lib/clima.ts). La ETP sale de Hargreaves.',
      'El BALANCE HÍDRICO no se saca restando estas dos columnas: necesita el '
      + 'agua útil del suelo y correr año por año. '
      + (balance
        ? 'Va en su propio bloque.'
        : 'Falta la serie diaria, que se pide en Clima con el botón de los '
          + 'extremos: sin ella no hay déficit ni excedente que dar.'),
    ];
    bloques.push(lineas.filter(Boolean).join('\n'));
  }

  if (balance) {
    const { porAnios, periodo } = balance;
    bloques.push([
      '# Balance hídrico del suelo',
      `Serie: ${balance.desde}–${balance.hasta}. Agua útil del suelo: ${n(balance.awc_mm, 'mm')} `
      + (balance.awcDelSuelo ? '(del análisis de suelo)' : '(valor por defecto: el suelo no se calculó)'),
      `Déficit anual, año del medio: ${n(porAnios.deficit.p50, 'mm')} `
      + `(de ${n(porAnios.deficit.p10, 'mm')} a ${n(porAnios.deficit.p90, 'mm')} en ocho de cada diez años)`,
      `Excedente anual, año del medio: ${n(porAnios.excedente.p50, 'mm')} `
      + `(de ${n(porAnios.excedente.p10, 'mm')} a ${n(porAnios.excedente.p90, 'mm')})`,
      `Período de crecimiento sin riego: ${periodo.dias} días — ${rotuloDelPeriodo(periodo)}`,
      ...periodo.tramos.map(x => `  desde el ${fechaDeDekada(x.desde_dekada)} hasta los diez días que arrancan el ${fechaDeDekada(x.hasta_dekada)}, inclusive`),
      'Módulo: balance hídrico (lib/balanceHidrico.ts), Thornthwaite-Mather año '
      + 'por año. El excedente es agua que el suelo no retiene: no es recarga de '
      + 'napa ni caudal de un arroyo.',
    ].join('\n'));
  }

  if (marcar('topo', !!informe.topo)) {
    const t = informe.topo!;
    bloques.push([
      '# Relieve',
      `Fuente del modelo de elevación: ${t.fuente} (${t.resolucion})`,
      `Elevación mínima: ${n(t.elev_min, 'm')}`,
      `Elevación máxima: ${n(t.elev_max, 'm')}`,
      `Desnivel: ${n(t.desnivel, 'm', 1)}`,
      `Pendiente general del predio: ${n(t.pendiente_pct, '%', 1)}`,
      `El agua corre hacia el ${t.orientacion}.`,
      'Módulo: topografía (lib/topografia.ts). La pendiente general es el '
      + 'desnivel entre el punto más alto y el más bajo sobre la distancia entre '
      + 'ellos, y suele ser menor que la pendiente media celda a celda.',
    ].join('\n'));
  }

  if (marcar('suelo', !!informe.suelo)) {
    const s = informe.suelo!;
    bloques.push([
      '# Suelo',
      `Textura (0–5 cm): ${s.clase_textura} — arcilla ${formatearNumero(s.arcilla)} %, `
      + `limo ${formatearNumero(s.limo)} %, arena ${formatearNumero(s.arena)} %`,
      `pH en agua: ${n(s.ph, '', 1)}`,
      `Carbono orgánico: ${n(s.carbono_org, 'g/kg', 1)}`,
      `Grupo hidrológico: ${s.grupo_hidro.grupo} — ${s.grupo_hidro.descripcion}`,
      `Infiltración: ${s.grupo_hidro.infiltracion}. Capa más limitante: `
      + `${s.grupo_hidro.capa_limitante}, con ${n(s.grupo_hidro.ksat_min, 'mm/h', 1)}.`,
      `Agua útil del perfil 0–100 cm: ${n(s.agua_util.total_mm_100, 'mm')} `
      + `(${s.agua_util.clase})`,
      s.expansivo
        ? 'ATENCIÓN: el suelo da indicios de ser expansivo, y eso contradice al '
          + 'grupo hidrológico: un suelo que se agrieta infiltra mucho al '
          + 'principio de la temporada y nada después, así que el coeficiente '
          + 'anual que alimenta la represa queda sobreestimado.'
        : '',
      s.organico ? 'El perfil da indicios de suelo orgánico o turba.' : '',
      'Módulo: suelo (lib/suelos.ts), sobre SoilGrids y, en Estados Unidos, SSURGO.',
    ].filter(Boolean).join('\n'));
  }

  if (marcar('captacion', !!informe.captacion?.resultado)) {
    const r = informe.captacion!.resultado!;
    bloques.push([
      '# Cosecha de agua',
      `Superficies de captación cargadas: ${informe.captacion!.superficies.length}`,
      `Categorías de consumo cargadas: ${informe.captacion!.consumoCategorias.length}`,
      `Captación anual: ${n(r.captacion_anual_m3, 'm³')}`,
      `Consumo anual: ${n(r.consumo_anual_m3, 'm³')}`,
      `Tanque recomendado por la curva de masa: ${n(r.tanque_recomendado_m3, 'm³')}`,
      r.tanque_cierra
        ? `Con ese tanque la cobertura mínima es de ${formatearNumero(r.cobertura_minima_dias)} días.`
        : 'ATENCIÓN: el año NO cierra — entra menos agua de la que sale, así que ese '
          + 'número no es un tanque sino el faltante del año con su margen. Un tanque '
          + 'más grande no arregla esto: hace falta más superficie de captación o '
          + 'menos consumo.',
      'Módulo: captación (lib/captacion.ts). V = P × A × C / 1000; el tanque, '
      + 'por el método de la curva de masa (Rippl, 1883).',
    ].join('\n'));
  }

  if (marcar('represa', !!informe.represa)) {
    const r = informe.represa!;
    bloques.push([
      '# Represa',
      `Capacidad: ${n(r.capacidad_m3, 'm³')}`,
      ...(r.sobre_muro ? [`OJO: ${textoDeParrafo(avisosNivelSobreMuro(r.sobre_muro))}`] : []),
      `Cuenca de aporte: ${n(r.cuenca_ha, 'ha', 1)}`,
      `Aporte anual: ${n(r.aporte_anual_m3, 'm³')}`,
      `Demanda media mensual: ${n(r.demanda_m3_mes, 'm³')}`,
      `Confiabilidad: ${n(r.confiabilidad_pct, '%')}`,
      r.aguanta ? 'Con esa demanda, el vaso aguanta el año.' : 'Con esa demanda, el vaso NO aguanta el año.',
      `Volumen mínimo del año: ${n(r.volumen_min_m3, 'm³')}, en el mes ${r.mes_critico}.`,
      'Módulo: represa (lib/represa.ts) y vaso (lib/vaso.ts).',
    ].join('\n'));
  }

  if (marcar('riego', !!informe.riego)) {
    const r = informe.riego!;
    bloques.push([
      '# Riego',
      `Cultivo: ${r.cultivo} · sistema: ${r.sistema} · superficie: ${n(r.area_ha, 'ha', 2)}`,
      `Mes pico: ${r.mes_pico}, con ${n(r.neto_pico_mm_dia, 'mm/día', 1)} netos.`,
      `Caudal continuo necesario: ${n(r.caudal_continuo_ls, 'L/s', 2)}`,
      `Volumen anual: ${n(r.volumen_anual_m3, 'm³')}`,
      r.conduccion
        ? `Cómo llega el agua: ${textoDeAviso(r.conduccion.como)}. De lo que sale de la fuente llega al sector el ${n(r.conduccion.eficiencia * 100, '%')}, así que hay que sacar ${n(r.conduccion.volumen_toma_m3, 'm³')} por año.`
        : 'El caudal y el volumen son los de la cabecera del sector: no se cargó cómo llega el agua, así que no descuentan lo que se pierde desde la fuente.',
      `Riego cada ${formatearNumero(r.intervalo_dias)} días con una lámina de ${n(r.lamina_neta_mm, 'mm', 1)}.`,
      'Módulo: riego (lib/riego.ts), sobre la evapotranspiración del cultivo (FAO-56).',
    ].join('\n'));
  }

  if (marcar('cobertura', !!informe.cobertura)) {
    const c = informe.cobertura!;
    bloques.push([
      '# Cobertura del suelo',
      `Dominante: ${c.dominante} (año ${c.anio})`,
      `Vegetación ${formatearNumero(c.veg_pct)} %, arbolado ${formatearNumero(c.arbolado_pct)} %, `
      + `suelo desnudo ${formatearNumero(c.suelo_pct)} %, construido ${formatearNumero(c.artificial_pct)} %`,
      'Módulo: cobertura (lib/cobertura.ts), sobre ESA WorldCover.',
    ].join('\n'));
  }

  if (marcar('carbono', !!informe.carbono)) {
    const c = informe.carbono!;
    bloques.push([
      '# Carbono',
      `Stock en el suelo: ${c.stock_suelo_tCO2e === null ? 'sin dato' : n(c.stock_suelo_tCO2e, 't CO2e')}`,
      `Captura anual estimada: ${n(c.captura_anual_tCO2e, 't CO2e/año', 1)}`,
      `Prácticas consideradas: ${c.practicas.join(', ') || 'ninguna'}`,
      'Módulo: carbono (lib/carbono.ts).',
    ].join('\n'));
  }

  // De éstos alcanza con saber si existen: el asistente no responde sobre el
  // detalle de una obra trazada, responde sobre el agua del predio.
  marcar('redAgua', !!informe.redAgua);
  marcar('camellon', !!informe.camellon);
  marcar('entorno', !!informe.entorno);
  marcar('zonas', !!informe.zonas?.length);

  bloques.push(...territorio);

  if (ausentes.length > 0) {
    bloques.push([
      '# Lo que este proyecto todavía no tiene',
      'Cada línea de acá es un dato que NO tenés. Si te piden justo ese dato, '
      + 'decí que no lo podés dar, cuál falta y por qué, y no lo estimes. Lo que '
      + 'falta no te frena para contestar el resto: si la pregunta se responde '
      + 'con lo de arriba, respondela.',
      ...ausentes.map(k => `- ${SIN_MODULO[k] ?? `Falta el módulo ${k}.`}`),
    ].join('\n'));
  }

  bloques.push(bloqueBitacora(bitacora));

  return { texto: bloques.join('\n\n'), presentes, ausentes };
}

/** Lo que se escribe de cada entrada, recortado. */
const LIMITE_NOTA_CONTEXTO = 600;

/**
 * El bloque de la bitácora, en sus cuatro estados.
 *
 * Los cuatro se dicen distinto a propósito. Un proyecto sin guardar no puede
 * tener entradas; uno guardado y vacío no tiene ninguna; una lectura fallida
 * no sabe si las hay. Las tres cosas suenan parecido y significan lo opuesto:
 * si el asistente contesta «no anotaste nada» cuando en realidad la consulta
 * falló, está afirmando algo sobre el trabajo de la persona que no le consta.
 */
function bloqueBitacora(entradas: EntradaBitacora[] | null | undefined): string {
  const titulo = '# La bitácora de campo';

  if (entradas === undefined) {
    return `${titulo}\n`
      + 'Este proyecto todavía no está guardado, y las entradas de campo se '
      + 'anotan sobre un predio guardado. Así que de este predio no hay '
      + 'ninguna observación hecha en el lugar, y no la hay porque todavía no '
      + 'se puede: no es que nadie haya ido.';
  }

  if (entradas === null) {
    return `${titulo}\n`
      + 'No se pudo leer la bitácora de este proyecto. NO digas que no hay '
      + 'entradas, porque puede haberlas: decí que la bitácora no se pudo leer '
      + 'y que conviene abrirla en la pantalla de bitácora de la app.';
  }

  if (entradas.length === 0) {
    return `${titulo}\n`
      + 'El proyecto está guardado y todavía no tiene ninguna entrada: nadie '
      + 'anotó una observación de campo de este predio. Si te preguntan cómo '
      + 'respondió una obra después de una tormenta, o qué nivel tiene la '
      + 'represa hoy, la respuesta es que no está registrado y que se anota en '
      + 'la bitácora de campo de la app.';
  }

  const filas = entradas.map(e => {
    const nota = e.nota.length > LIMITE_NOTA_CONTEXTO
      ? `${e.nota.slice(0, LIMITE_NOTA_CONTEXTO)}… (nota recortada acá; está entera en la bitácora)`
      : e.nota;
    const partes = [
      e.fecha,
      CATEGORIAS_BITACORA[e.categoria].etiqueta,
      `«${nota.replace(/\s+/g, ' ').trim()}»`,
    ];
    if (e.medicion_valor !== null && e.medicion_unidad !== null) {
      // Dicho así y no como «1,2 m» a secas: lo que sigue es una medición de
      // una persona, con su método y su error, y tiene que leerse distinto de
      // los números de los bloques de arriba.
      partes.push(`MEDIDO EN EL CAMPO ese día: ${n(e.medicion_valor, e.medicion_unidad, 2)}`);
    }
    if (e.fotos.length > 0) {
      partes.push(`${e.fotos.length} foto(s) adjunta(s), que vos NO ves: no describas lo que muestran`);
    }
    return `- ${partes.join(' · ')}`;
  });

  return [
    titulo,
    `${entradas.length} entrada(s), de la más nueva a la más vieja. Esto lo `
    + 'anotó una persona parada en el predio, y es de otra naturaleza que todo '
    + 'lo de arriba, que lo calculó un motor sobre datos abiertos. Las dos '
    + 'cosas no se mezclan: no restes una medición de un cálculo, no las '
    + 'promedies y no corrijas un resultado del modelo con una medición. Lo que '
    + 'sí podés hacer es ponerlas una al lado de la otra y decir si coinciden o '
    + 'no, que muchas veces es lo más útil que hay para decir. Cada entrada '
    + 'vale para su fecha: citala siempre.',
    ...filas,
  ].join('\n');
}

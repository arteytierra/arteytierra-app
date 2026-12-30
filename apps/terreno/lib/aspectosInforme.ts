/**
 * Los «aspectos a considerar» del resumen ejecutivo del informe.
 *
 * Es la página 2 del PDF, la que se lee, y lo que sale de acá no es un número:
 * son las frases que recomiendan una obra. Vivían dentro del JSX de
 * `InformeView.tsx`, sin un test que las cubriera, y salieron de ahí el
 * 13/11/2026 por una razón concreta: sobre un suelo expansivo dos de ellas
 * recomendaban lo contrario de lo que publica la bibliografía.
 *
 * ## El caso que las sacó del componente
 *
 * Un vertisol del Decán es semiárido y de grupo hidrológico D. Con esos dos
 * datos, y nada más, el resumen escribía «priorizar captación, almacenamiento
 * y retención de agua (represas, keyline, cobertura)» y, pasando el 8 % de
 * pendiente, «manejar el escurrimiento con trazados a nivel». Las dos empujan
 * a retener a nivel, y el diseño publicado para este suelo hace lo opuesto: el
 * camellón ancho del ICRISAT lleva el surco a pendiente del 0,4 al 0,8 %,
 * enunciado por sus propios autores como «shaping land to promote disposal of
 * excess water» (Swindale 1988, capítulo del volumen de la ILCA *Management of
 * Vertisols in sub-Saharan Africa*, https://www.fao.org/4/x5493e/x5493e03.htm;
 * las dos corroboraciones etíopes del mismo volumen están citadas en
 * `saludCalculo.ts`).
 *
 * Desde el 12/11/2026 los paneles de Swales y de líneas clave lo avisan en
 * pantalla. Pero quien lee el PDF no abre la app, y el informe tenía el
 * diagnóstico de suelo en la sección 5 y la recomendación equivocada en la
 * página 2: el orden de lectura es justamente el inverso.
 *
 * ## Límite declarado: los umbrales de las otras frases son editoriales
 *
 * Hay que decirlo, porque mudar código a `lib/` lo hace parecer un motor de
 * cálculo. El 8 % y el 15 % de pendiente, los 100 mm de agua útil, los 30 días
 * de racha seca y el 30 % de suelo descubierto **no tienen fuente publicada**:
 * son cortes editoriales heredados del componente, elegidos para decidir si
 * una frase aparece, no para calcular una magnitud. Quedan tal como estaban,
 * con el texto palabra por palabra, y hay un test que lo fija. Lo único con
 * fuente acá es la rama de suelo expansivo.
 *
 * Qué se rompe si cambia: el resumen ejecutivo del informe, en pantalla y en
 * PDF. No alimenta ningún cálculo.
 *
 * ## El contrato de aviso (2d-34)
 *
 * Desde que el informe habla más de un idioma, este módulo no devuelve
 * oraciones: declara sus plantillas en `ASPECTOS`, una por línea, y devuelve
 * la plantilla más los valores. Ver `lib/aviso.ts`.
 *
 * Cada elemento del arreglo que sale de acá es **un renglón de la lista**, y
 * un renglón puede tener varias oraciones enteras: por eso es `Aviso[][]` y la
 * pantalla lo cierra con `traducirParrafo`. Un párrafo de oraciones enteras no
 * es una oración partida —cada una tiene sujeto y punto final y se puede
 * traducir sola—, que es la distinción del encabezado de `lib/aviso.ts`.
 *
 * Y la clase de aridez viaja como **rótulo**, no pegada en la oración. Antes
 * se escribía «Clima ${clase.toLowerCase()}: …», y bajarle la mayúscula a un
 * rótulo que se va a traducir es una decisión de idioma tomada en el motor: el
 * rótulo en minúscula es otra clave del catálogo, y en portugués puede no ser
 * la que corresponde.
 *
 * La 2d-34 salió de eso dejando que la clase abriera la oración con su
 * mayúscula —«Semiárido: priorizar captación…»—, y el 12/12/2026 Jonatan
 * eligió el castellano de antes: la oración vuelve a decir «Clima semiárido:
 * …». Lo que no vuelve es el `toLowerCase()`. La forma en minúscula está
 * **escrita** en `CLASE_ARIDEZ_EN_ORACION`, al lado de las clases, y de ahí
 * sale el rótulo: una tabla de seis líneas que el catálogo puede traducir,
 * en vez de una clave fabricada al correr que no existe en ningún archivo.
 */
import { formatearDecimales } from '@arteytierra/i18n/numeros';
import type { DatosClima }       from './clima';
import type { DatosTopografia }  from './topografia';
import type { DatosSuelo }       from './suelos';
import type { Extremos }         from './climaExtremos';
import type { CoberturaResumen } from './cobertura';
import { CLASE_ARIDEZ_EN_ORACION } from './clima';
import { BBF_SURCO_MIN_PCT, BBF_SURCO_MAX_PCT } from './saludCalculo';
import type { Aviso } from './aviso';

/**
 * Los campos del informe que estas frases leen, y ninguno más. Son `Pick` de
 * los tipos reales para que `InformeData` entre sin adaptador y para que un
 * test no tenga que fabricar un `DatosClima` entero.
 */
export interface EntradaAspectos {
  clima?:     Pick<DatosClima, 'aridez' | 'heladas'>;
  topo?:      Pick<DatosTopografia, 'pendiente_pct'>;
  suelo?:     Pick<DatosSuelo, 'agua_util' | 'grupo_hidro' | 'expansivo'>;
  extremos?:  Pick<Extremos, 'sequia'>;
  cobertura?: Pick<CoberturaResumen, 'suelo_pct'>;
}

/** Umbrales editoriales, no publicados. Ver el límite declarado arriba. */
export const PENDIENTE_PRONUNCIADA_PCT = 15;
export const PENDIENTE_MODERADA_PCT    = 8;
export const AGUA_UTIL_BAJA_MM         = 100;
export const RACHA_SECA_LARGA_DIAS     = 30;
export const SUELO_DESCUBIERTO_PCT     = 30;

/** Un número escrito como se lee en el informe: con coma decimal. */
const coma = (n: number) => String(n).replace('.', ',');

/** La pendiente del surco publicada, como se imprime. */
const SURCO_MIN = coma(BBF_SURCO_MIN_PCT);
const SURCO_MAX = coma(BBF_SURCO_MAX_PCT);

/**
 * Las plantillas, una oración por línea.
 *
 * Nadie las arma al correr: toda oración de pantalla tiene que estar escrita
 * entera en algún lado, aunque no tenga marcas. Ver `lib/textos/index.ts`.
 *
 * Y **entera en un solo literal**, sin cortarla con `+`, aunque la línea
 * quede larga: el guardia lee los literales de uno en uno, así que una
 * oración partida en cuatro pedazos le llega como cuatro claves que el
 * catálogo no tiene y ninguna de las cuatro es traducible.
 */
export const ASPECTOS = {
  EXPANSIVO_MEDIDO:
    'Suelo expansivo: la obra de agua acá no va a nivel.',
  EXPANSIVO_POSIBLE:
    'Puede ser suelo expansivo: la obra de agua acá no va a nivel.',
  EXPANSIVO_DISENO:
    'El diseño publicado para este suelo es el camellón ancho con el surco a pendiente, entre {min} y {max} %, que termina en desagües de parcela y cauces empastados; el surco saca el exceso y evita el encharcamiento, y el lomo del camellón es el que conserva humedad.',
  EXPANSIVO_CONTRARIO:
    'Una zanja a nivel hace lo contrario.',
  EXPANSIVO_DONDE:
    'El detalle, en «Análisis de suelo».',

  SECO_SOBRE_EXPANSIVO:
    'Clima {clase}: la reserva de agua sigue siendo lo primero, pero sobre este suelo se guarda en represa o tanque y no en obras a nivel.',
  SECO_SOBRE_EXPANSIVO_PATRON:
    'El patrón de líneas clave sirve igual, con la deriva en pendiente para mover el agua, no para retenerla.',
  SECO:
    'Clima {clase}: priorizar captación, almacenamiento y retención de agua (represas, keyline, cobertura).',

  HELADAS:
    'Riesgo de heladas ({meses}): elegir especies y fechas de siembra acordes.',

  PENDIENTE_PRONUNCIADA:
    'Pendiente general pronunciada ({pct} %): riesgo de erosión; considerar terrazas, keyline o cobertura permanente.',
  PENDIENTE_PRONUNCIADA_EXPANSIVO:
    'Pendiente general pronunciada ({pct} %): riesgo de erosión; el trazado va con pendiente —el surco publicado corre entre {min} y {max} %— y la cobertura permanente es lo que más rinde.',
  PENDIENTE_MODERADA:
    'Pendiente general moderada ({pct} %): manejar el escurrimiento con trazados a nivel.',
  PENDIENTE_MODERADA_EXPANSIVO:
    'Pendiente general moderada ({pct} %): manejar el escurrimiento con trazados a pendiente suave, del orden de {min} a {max} %, y no a nivel.',

  AGUA_UTIL_BAJA:
    'Baja capacidad de agua útil ({mm} mm): suelos de poca retención; aportar materia orgánica.',

  GRUPO_HIDRO:
    'Grupo hidrológico {grupo}: baja infiltración y mayor escurrimiento; dimensionar drenajes y reservorios en consecuencia.',
  GRUPO_HIDRO_EXPANSIVO:
    'Grupo hidrológico {grupo}: la tabla le pone baja infiltración todo el año, y este suelo infiltra mucho más recién agrietado y mucho menos sellado.',
  GRUPO_HIDRO_EXPANSIVO_MARGEN:
    'El escurrimiento anual que sale de ahí queda del lado optimista; dimensionar el reservorio con ese margen.',

  RACHA_SECA:
    'Racha seca histórica de {dias} días: prever reserva de agua para el período crítico.',

  SUELO_DESCUBIERTO:
    'Suelo descubierto en {pct} % del predio: oportunidad de aumentar la cobertura vegetal.',
} as const;

/** Todas las plantillas de este motor, para la red del test de idioma. */
export const AVISOS_DECLARADOS: readonly string[] = Object.values(ASPECTOS);

/**
 * Las frases del resumen ejecutivo, en el orden en que se imprimen.
 *
 * Cada elemento es un renglón de la lista y puede tener más de una oración.
 *
 * El suelo expansivo va primero y cambia tres de las otras: la del clima seco,
 * la de la pendiente y la del grupo hidrológico. No repite acá el `cautela` ni
 * el `efecto_hidrologico` del diagnóstico, que el informe imprime completos en
 * «Análisis de suelo»: en esta página la frase decide una obra, no explica un
 * suelo.
 */
export function aspectosAConsiderar(d: EntradaAspectos): Aviso[][] {
  const notas: Aviso[][] = [];
  const exp = d.suelo?.expansivo ?? null;
  // «Puede ser» cuando el dato es inferido, el mismo criterio que el panel de
  // suelo y los dos avisos de obra.
  const medido = exp?.nivel === 'medido';

  if (exp) {
    notas.push([
      { clave: medido ? ASPECTOS.EXPANSIVO_MEDIDO : ASPECTOS.EXPANSIVO_POSIBLE },
      { clave: ASPECTOS.EXPANSIVO_DISENO, datos: { min: SURCO_MIN, max: SURCO_MAX } },
      { clave: ASPECTOS.EXPANSIVO_CONTRARIO },
      { clave: ASPECTOS.EXPANSIVO_DONDE },
    ]);
  }

  const ar = d.clima?.aridez?.clase?.toLowerCase() ?? '';
  if (d.clima?.aridez && (ar.includes('árid') || ar.includes('arid') || ar.includes('semi'))) {
    // El rótulo es la forma de la clase que abre una oración, no la clase
    // misma. El `??` está por `noUncheckedIndexedAccess`: una clase que no
    // esté en la tabla sale con su mayúscula, que es visible y se arregla.
    const bruta = d.clima.aridez.clase;
    const clase = CLASE_ARIDEZ_EN_ORACION[bruta] ?? bruta;
    notas.push(exp
      ? [
          { clave: ASPECTOS.SECO_SOBRE_EXPANSIVO, rotulos: { clase } },
          { clave: ASPECTOS.SECO_SOBRE_EXPANSIVO_PATRON },
        ]
      : [{ clave: ASPECTOS.SECO, rotulos: { clase } }]);
  }

  // Los meses viajan sueltos: una lista ya unida no se traduce. Ver
  // `lib/aviso.ts`.
  const mh = d.clima?.heladas?.meses_riesgo;
  if (mh && mh.length) notas.push([{ clave: ASPECTOS.HELADAS, rotulos: { meses: mh } }]);

  if (d.topo) {
    const p = d.topo.pendiente_pct;
    if (p > PENDIENTE_PRONUNCIADA_PCT) {
      notas.push([exp
        ? {
            clave: ASPECTOS.PENDIENTE_PRONUNCIADA_EXPANSIVO,
            datos: { pct: formatearDecimales(p, 0), min: SURCO_MIN, max: SURCO_MAX },
          }
        : { clave: ASPECTOS.PENDIENTE_PRONUNCIADA, datos: { pct: formatearDecimales(p, 0) } }]);
    } else if (p > PENDIENTE_MODERADA_PCT) {
      notas.push([exp
        ? {
            clave: ASPECTOS.PENDIENTE_MODERADA_EXPANSIVO,
            datos: { pct: formatearDecimales(p, 0), min: SURCO_MIN, max: SURCO_MAX },
          }
        : { clave: ASPECTOS.PENDIENTE_MODERADA, datos: { pct: formatearDecimales(p, 0) } }]);
    }
  }

  if (d.suelo) {
    if (d.suelo.agua_util.total_mm_100 < AGUA_UTIL_BAJA_MM)
      notas.push([{
        clave: ASPECTOS.AGUA_UTIL_BAJA,
        datos: { mm: Math.round(d.suelo.agua_util.total_mm_100) },
      }]);
    const grupo = d.suelo.grupo_hidro.grupo;
    if (grupo === 'C' || grupo === 'D') {
      notas.push(exp
        ? [
            { clave: ASPECTOS.GRUPO_HIDRO_EXPANSIVO, datos: { grupo } },
            { clave: ASPECTOS.GRUPO_HIDRO_EXPANSIVO_MARGEN },
          ]
        : [{ clave: ASPECTOS.GRUPO_HIDRO, datos: { grupo } }]);
    }
  }

  if (d.extremos && d.extremos.sequia.racha_max_dias > RACHA_SECA_LARGA_DIAS)
    notas.push([{
      clave: ASPECTOS.RACHA_SECA,
      datos: { dias: d.extremos.sequia.racha_max_dias },
    }]);

  if (d.cobertura && d.cobertura.suelo_pct > SUELO_DESCUBIERTO_PCT)
    notas.push([{
      clave: ASPECTOS.SUELO_DESCUBIERTO,
      datos: { pct: Math.round(d.cobertura.suelo_pct) },
    }]);

  return notas;
}

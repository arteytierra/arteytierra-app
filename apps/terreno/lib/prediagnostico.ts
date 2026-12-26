/**
 * Prediagnóstico hídrico de un punto, sin registro y sin dibujar el predio.
 *
 * Es la puerta de entrada de acequia: con un punto en el mapa y una superficie
 * devuelve lo que ya sabemos calcular del agua de ese lugar —cuánto llueve, en
 * qué parte del año, cuánto falta, cuánto se podría juntar y en qué ecorregión
 * está— sin pedirle a nadie que cree una cuenta.
 *
 * ## Qué calcula y con qué
 *
 * No hay ningún método nuevo acá: todo sale de motores que ya existen y que ya
 * tienen su fuente y su test. Este módulo los compone y declara de dónde viene
 * cada número.
 *
 * - Lluvia y ETP mensuales: NASA POWER, climatología 1981–2023, grilla de
 *   ~50 km. La ETP la calcula Hargreaves dentro de `lib/clima.ts`.
 * - Déficit y excedente: balance hídrico cíclico de Thornthwaite-Mather, en
 *   `lib/balanceHidrico.ts`, con la capacidad de agua útil por defecto.
 * - Índice de aridez: `clasificarAridez` (P/ETP anual).
 * - Cosecha de agua: `V = P × A × C / 1000`, la misma de `lib/captacion.ts`, con
 *   el coeficiente de escorrentía anual de `lib/cuenca.ts` por grupo
 *   hidrológico.
 *
 * ## Las dos cosas que este prediagnóstico NO sabe, y por eso declara
 *
 * **El suelo.** Sin análisis de suelo no hay grupo hidrológico, y el
 * coeficiente de escurrimiento de una ladera depende del suelo más que de lo
 * que crece arriba: entre el grupo A y el D hay un factor 3,5. Por eso la
 * cosecha de agua **se devuelve como rango y no como número**. Fincabout, que
 * es lo que esta página contesta, imprime un número solo; un número solo acá
 * sería del lado peligroso, porque de ese número sale el tamaño del tanque.
 *
 * **La altura.** La celda de POWER promedia unos 50 km, así que en montaña la
 * lluvia de la grilla puede no ser la del predio. Medido en Aguas Buenas (PR):
 * la grilla da 1.121 mm donde llueven ~1.879 mm, un 0,60×. El sesgo no tiene
 * signo fijo —entre 0,58× y 1,42× en cinco climas probados— así que no se
 * corrige con un factor: se avisa, y adentro de la app se calibra con la
 * estación que conoce el profesional (ver `CalibracionPrecip`).
 *
 * Nada de esto se rellena en silencio con un promedio regional. Si un dato no
 * está, el campo no viene y el aviso lo dice.
 *
 * ## Rango de validez
 *
 * La superficie se acota entre `SUPERFICIE_MIN_HA` y `SUPERFICIE_MAX_HA`: abajo
 * del piso el resultado es ruido y arriba del techo un punto solo deja de
 * representar al predio, porque el clima, el suelo y hasta la ecorregión
 * cambian adentro.
 *
 * ## Qué se rompe si cambia
 *
 * Los números de acá los imprime una página pública —`/prediagnostico` en la
 * app y la misma en arteytierra.org— y ninguna de las dos pide cuenta, así que
 * cualquier cambio sale a la vista de cualquiera sin pasar por un login. Es el
 * único cálculo de acequia del que eso es cierto.
 */

import { clasificarAridez, MESES, type MesDato } from './clima';
import { balanceCiclico, AWC_POR_DEFECTO_MM, FUENTE_TM } from './balanceHidrico';
import { coefEscorrentiaAnual } from './cuenca';
import { COBERTURA_SCS_DE_SUPERFICIE } from './captacion';
import { ETIQUETAS_TRIMESTRE, MESES_POR_TRIMESTRE, nombresDeTemporada } from './estaciones';
import type { Traductor } from '@arteytierra/i18n/catalogo';
import type { Aviso } from './aviso';
import type {
  BalanceDelPunto, CosechaDeAgua, FuenteCitada, Prediagnostico, TemporadaLluvia,
} from '@arteytierra/types/prediagnostico';

/**
 * El contrato de la respuesta vive en `@arteytierra/types/prediagnostico`,
 * porque lo leen las dos apps: esta página y su gemela de arteytierra.org. Se
 * re-exporta acá para que quien trabaje con el motor no tenga que saber de qué
 * paquete sale cada tipo.
 */
export type {
  BalanceDelPunto, CosechaDeAgua, EcorregionDelPunto, FichaResumida, FuenteCitada,
  PracticaCitada, Prediagnostico, RespuestaPrediagnostico, TemporadaLluvia,
} from '@arteytierra/types/prediagnostico';

/** Abajo de esto el número es ruido: media hectárea mal dibujada. */
export const SUPERFICIE_MIN_HA = 0.1;

/**
 * Arriba de esto un punto solo deja de describir al predio.
 *
 * No es un límite comercial: es el tamaño a partir del cual la celda climática,
 * la ecorregión y el suelo ya no son uno solo adentro del campo, y entonces el
 * prediagnóstico contestaría por una parte y firmaría por el todo.
 */
export const SUPERFICIE_MAX_HA = 10_000;

/** Metros cuadrados en una hectárea. Es una definición, no un coeficiente. */
export const M2_POR_HA = 10_000;

/**
 * La cobertura con la que se estima la cosecha de agua cuando nadie dijo qué
 * hay en el predio: pastura en estado regular, que es el centro de la tabla de
 * `lib/cuenca.ts` (factor 1,0) y lo que más se parece a un campo cualquiera.
 */
export const COBERTURA_SUPUESTA = COBERTURA_SCS_DE_SUPERFICIE.suelo_pasto!;

/**
 * Lo que este motor tiene para decir, una oración entera por línea.
 *
 * No las termina: devuelve la plantilla con sus valores y el idioma lo pone la
 * ruta, con `cerrarPrediagnostico`. Es el contrato de `lib/aviso.ts`.
 */
export const PLANTILLAS_PREDIAGNOSTICO = {
  rango: 'Es un rango porque el coeficiente de escurrimiento lo decide el suelo, y este prediagnóstico no lo mide: entre un suelo arenoso y uno arcilloso hay un factor {factor}, sobre pastura en estado regular. En suelos que se agrietan —vertisoles— hasta el extremo bajo puede quedar alto: con escurrimiento medido durante años en Patancheru, un vertisol escurrió entre el 7 y el 11 % de la lluvia donde esta tabla da 32 %. Para dimensionar un tanque o una represa hace falta el análisis de suelo del predio.',
  grilla: 'La lluvia y la temperatura salen de una grilla de unos 50 km, así que en montaña o cerca de la costa pueden diferir bastante de las del predio. Adentro de acequia se calibran con el dato de una estación cercana.',
  awc: 'El déficit se calculó suponiendo una capacidad de agua útil de {awc} mm, que es un valor medio: el suelo real del predio puede guardar la mitad o el doble, y eso mueve el déficit.',
  punto: 'Es el prediagnóstico de un punto, no el análisis del predio: todavía no hay cuenca de aporte, ni pendiente, ni líneas clave, ni sitios de represa.',
} as const;

/** Las fuentes que son una descripción y no una cita: ésas sí se traducen. */
export const FUENTES_PREDIAGNOSTICO = {
  power: 'NASA POWER — climatología 1981-2023, grilla de ~50 km, consultada por punto',
  coef: 'Coeficiente de escorrentía anual orientativo por grupo hidrológico y cobertura (tabla de lib/cuenca.ts; es una fracción media del año y no el CN de una tormenta, y en suelos que se agrietan se sabe alta)',
} as const;

const FUENTE_POWER: FuenteCitada = {
  label: FUENTES_PREDIAGNOSTICO.power,
  url: 'https://power.larc.nasa.gov/',
};

const FUENTE_BALANCE: FuenteCitada = { label: FUENTE_TM };

const FUENTE_COEF: FuenteCitada = { label: FUENTES_PREDIAGNOSTICO.coef };

/** La cosecha como la arma el motor: con su aviso sin cerrar. */
export interface CosechaDelMotor extends Omit<CosechaDeAgua, 'aviso'> {
  aviso: Aviso;
}

/**
 * El prediagnóstico como lo arma el motor.
 *
 * Difiere del contrato que sale por la red en una sola cosa: las oraciones
 * vienen sin terminar. `cerrarPrediagnostico` las escribe en un idioma y
 * devuelve la forma del contrato.
 */
export interface PrediagnosticoDelMotor extends Omit<Prediagnostico, 'avisos' | 'cosecha'> {
  cosecha: CosechaDelMotor;
  avisos: Aviso[];
}

/**
 * El prediagnóstico escrito en un idioma: la forma que sale por la red.
 *
 * Los rótulos —la temporada, los meses, la clase de aridez— se traducen acá
 * junto con las oraciones, para que la respuesta hable un solo idioma de punta
 * a punta: la leen esta app y arteytierra.org, y la segunda no tiene el
 * catálogo. La cita de Thornthwaite y Mather pasa por el traductor y sale
 * igual, porque no tiene entrada: una cita no se traduce.
 */
export function cerrarPrediagnostico(
  p: PrediagnosticoDelMotor,
  t: Traductor,
  decir: (a: Aviso) => string,
): Prediagnostico {
  return {
    ...p,
    temporadas: p.temporadas.map(x => ({ ...x, nombre: t(x.nombre), meses: t(x.meses) })),
    mes_mas_seco: t(p.mes_mas_seco),
    mes_mas_humedo: t(p.mes_mas_humedo),
    aridez: { ...p.aridez, clase: t(p.aridez.clase) },
    cosecha: { ...p.cosecha, aviso: decir(p.cosecha.aviso) },
    avisos: p.avisos.map(decir),
    fuentes: p.fuentes.map(f => ({ ...f, label: t(f.label) })),
  };
}

/**
 * El agua de cosecha de un año, en metros cúbicos.
 *
 * `V (m³) = P (mm) × A (m²) × C / 1000`. Un milímetro sobre un metro cuadrado
 * es un litro, y mil litros son un metro cúbico: de ahí el 1000, que no es un
 * factor de ajuste sino la conversión de unidades.
 *
 * Es la misma cuenta de `lib/captacion.ts` y está escrita acá porque el
 * prediagnóstico no arma superficies ni consumos: tiene una sola área y un
 * coeficiente.
 */
export function volumenCosechaM3(
  precipAnualMm: number,
  superficieHa: number,
  coef: number,
): number {
  return (precipAnualMm * superficieHa * M2_POR_HA * coef) / 1000;
}

/**
 * El rango de cosecha de agua de un predio del que no se sabe el suelo.
 *
 * Los extremos salen de `coefEscorrentiaAnual` con el grupo hidrológico más
 * liviano (A, arenoso) y el más pesado (D, arcilloso) sobre la cobertura
 * supuesta, así que si esa tabla cambia este rango cambia con ella y no queda
 * un número viejo escrito acá.
 */
export function cosechaDeAgua(precipAnualMm: number, superficieHa: number): CosechaDelMotor {
  const coefMin = coefEscorrentiaAnual('A', COBERTURA_SUPUESTA);
  const coefMax = coefEscorrentiaAnual('D', COBERTURA_SUPUESTA);

  return {
    superficie_ha: superficieHa,
    coef_min: coefMin,
    coef_max: coefMax,
    volumen_min_m3: Math.round(volumenCosechaM3(precipAnualMm, superficieHa, coefMin)),
    volumen_max_m3: Math.round(volumenCosechaM3(precipAnualMm, superficieHa, coefMax)),
    aviso: {
      clave: PLANTILLAS_PREDIAGNOSTICO.rango,
      datos: { factor: Math.round((coefMax / coefMin) * 10) / 10 },
    },
  };
}

/** Cuánta lluvia cae en cada trimestre, con el nombre que le corresponde al lugar. */
export function temporadasDeLluvia(lat: number, meses: MesDato[]): TemporadaLluvia[] {
  const nombres = nombresDeTemporada(lat);
  const anual = meses.reduce((s, m) => s + m.precip_mm, 0);

  return MESES_POR_TRIMESTRE.map((indices, i) => {
    const precip = indices.reduce((s, idx) => s + (meses[idx]?.precip_mm ?? 0), 0);
    return {
      nombre: nombres[i] ?? ETIQUETAS_TRIMESTRE[i] ?? '',
      meses: ETIQUETAS_TRIMESTRE[i] ?? '',
      precip_mm: Math.round(precip * 10) / 10,
      fraccion: anual > 0 ? Math.round((precip / anual) * 1000) / 1000 : 0,
    };
  });
}

/**
 * Compone el prediagnóstico de un punto.
 *
 * Devuelve `null` si los meses no son doce o si la superficie está fuera de
 * rango: un prediagnóstico con once meses no es uno con un mes menos, es un
 * número equivocado, y es la misma razón por la que `balanceCiclico` devuelve
 * `null` en lugar de completar el año.
 */
export function prediagnosticoDelPunto(
  lat: number,
  lng: number,
  superficieHa: number,
  meses: MesDato[],
): PrediagnosticoDelMotor | null {
  if (meses.length !== 12) return null;
  if (!Number.isFinite(superficieHa)) return null;
  if (superficieHa < SUPERFICIE_MIN_HA || superficieHa > SUPERFICIE_MAX_HA) return null;

  const precipMensual = meses.map(m => m.precip_mm);
  const etpMensual = meses.map(m => m.etp_mm);
  const balance = balanceCiclico(precipMensual, etpMensual, AWC_POR_DEFECTO_MM);
  if (!balance) return null;

  const lluviaAnual = precipMensual.reduce((s, v) => s + v, 0);

  // El nombre del mes sale del propio `MesDato`, que es el mismo que arma la
  // tabla que el usuario ve: así no hay dos recorridos distintos que puedan
  // decir meses distintos.
  let iSeco = 0;
  let iHumedo = 0;
  meses.forEach((m, i) => {
    if (m.precip_mm < (meses[iSeco]?.precip_mm ?? Infinity)) iSeco = i;
    if (m.precip_mm > (meses[iHumedo]?.precip_mm ?? -Infinity)) iHumedo = i;
  });

  const avisos: Aviso[] = [
    { clave: PLANTILLAS_PREDIAGNOSTICO.grilla },
    { clave: PLANTILLAS_PREDIAGNOSTICO.awc, datos: { awc: AWC_POR_DEFECTO_MM } },
    { clave: PLANTILLAS_PREDIAGNOSTICO.punto },
  ];

  return {
    lat,
    lng,
    superficie_ha: superficieHa,
    lluvia_anual_mm: Math.round(lluviaAnual),
    temporadas: temporadasDeLluvia(lat, meses),
    mes_mas_seco: meses[iSeco]?.mes ?? MESES[iSeco] ?? '',
    mes_mas_humedo: meses[iHumedo]?.mes ?? MESES[iHumedo] ?? '',
    balance: {
      etp_anual_mm: Math.round(balance.etp_mm),
      deficit_anual_mm: Math.round(balance.deficit_mm),
      excedente_anual_mm: Math.round(balance.excedente_mm),
      meses_con_deficit: balance.meses.filter(m => m.deficit_mm > 0.5).length,
      awc_mm: balance.awc_mm,
    },
    aridez: clasificarAridez(lluviaAnual, balance.etp_mm),
    cosecha: cosechaDeAgua(lluviaAnual, superficieHa),
    avisos,
    fuentes: [FUENTE_POWER, FUENTE_BALANCE, FUENTE_COEF],
  };
}

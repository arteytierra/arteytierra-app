/**
 * El corte de pasto del predio, que es de dónde sale el forraje medido.
 *
 * El campo «Forraje (kg MS/ha·año)» del panel arranca con una **escalera de
 * cinco escalones por lluvia anual que no tiene ninguna fuente**, y ese número
 * multiplica todo lo que viene después: la oferta de pasto, la carga animal, el
 * tamaño del rodeo y el agua que hay que almacenar. Este bloque es la vía para
 * reemplazarlo por una medición del propio campo.
 *
 * Pide un corte y hace tres cosas con él:
 *
 * 1. **Lo revisa.** Lo que el modelo necesita es una magnitud estrecha —materia
 *    en pie herbácea, a nivel del suelo, una sola vez, al llegar las gramíneas a
 *    madurez, seca en estufa— y cualquier otra cosecha devuelve un número
 *    equivocado por un factor. Las reglas y los rechazos están en
 *    `lib/forrajeCorte.ts`, con la magnitud medida de cada error.
 * 2. **Calcula cuánta sed tuvo esa temporada**, con el balance hídrico diario de
 *    Wight y Hanks sobre la serie del punto y el agua útil del perfil de suelo.
 * 3. **Despeja el potencial del sitio**, `Yp = Y·Tp/T`, que es el techo: lo que
 *    ese campo daría en un año en que el agua no limite.
 *
 * Lo que el bloque **no** hace es escribir el potencial en el campo de forraje.
 * El `Yp` es el techo y no el pasto de un año; lo que se ofrece para el campo es
 * el corte, que es el forraje medido de esa temporada.
 */
'use client';

import { formatearDecimales, formatearHasta, formatearNumero } from '@arteytierra/i18n/numeros';
import { useMemo, useState } from 'react';
import {
  type Distribucion,
  type ForrajeDeUnAnio,
  type IndiceDeUnAnio,
  anioDelPercentil,
  forrajePorAnio,
  avisosPropiosDeLaSerie,
  AVISO_DEL_ANIO_SECO,
  EL_PROMEDIO_SOBREESTOCA,
} from '@/lib/forrajeAnios';
import type { CoeficientesEo } from '@/lib/eoJensenHaise';
import { Scissors, TriangleAlert, Loader2, ArrowDownToLine, CalendarRange } from 'lucide-react';
import {
  evaluarCorte, aguaUtilEnTresCapas, ventanaDeBalance, ypDelCorte, kgHaDeAro,
  EL_PICO_NO_ES_LA_PRODUCCION_ANUAL,
  type CorteDeclarado, type CuandoSeCorto, type QueSeCorto, type BaseDePeso,
  type QueHabia, type DiaDeSerie, type YpDelCorte, type DichoDeForraje, type AvisoDeCorte,
} from '@/lib/forrajeCorte';
import { aguaInicialPorCapaMm } from '@/lib/aguaDelPerfil';
import { cnDePastizal } from '@/lib/escurrimientoForraje';
import type { Insumos } from '@/lib/forrajeMedido';
import type { DatosSuelo } from '@/lib/suelos';
import { avisoGuardado } from '@/lib/aviso';
import { useLocale, useOracion, useTextos, useTextosRicos } from '@/lib/contextoIdioma';
import { EntradaNumero } from './EntradaNumero';

/**
 * Cuántos días antes del rebrote se trae la serie para calentar el perfil.
 *
 * Son 180 porque es donde está medido que la banda del `Yp` se cierra del todo
 * en una temporada húmeda (1,00×). En una temporada seca no se cierra con
 * ningún plazo —a 270 días sigue en 2,82×— así que pedir más días no compra
 * nada y sí cuesta serie. Ver `EL_AGUA_INICIAL_NO_SE_OLVIDA`.
 */
const DIAS_CALENTAMIENTO = 180;

const CUANDO: Array<{ v: CuandoSeCorto; t: string }> = [
  { v: 'madurez_de_las_gramineas', t: 'En madurez de las gramíneas' },
  { v: 'antes_del_pico', t: 'Antes, todavía crecía' },
  { v: 'despues_de_la_senescencia', t: 'Después, ya estaba seco' },
  { v: 'no_se', t: 'No sé' },
];

const QUE_SE_CORTO: Array<{ v: QueSeCorto; t: string }> = [
  { v: 'todo_lo_herbaceo', t: 'Todo lo herbáceo' },
  { v: 'solo_las_forrajeras', t: 'Sólo las forrajeras' },
  { v: 'incluye_lenosas', t: 'Incluye ramas de arbustos' },
];

const PESO: Array<{ v: BaseDePeso; t: string }> = [
  { v: 'estufa', t: 'Seco en estufa' },
  { v: 'aire_seco', t: 'Seco al aire' },
  { v: 'verde', t: 'Verde, recién cortado' },
];

const QUE_HABIA: Array<{ v: QueHabia; t: string }> = [
  { v: 'pastizal_natural', t: 'Pastizal natural' },
  { v: 'pastura_sembrada', t: 'Pastura sembrada' },
  { v: 'verdeo_anual', t: 'Verdeo anual' },
];

const INSUMOS: Array<{ v: Insumos; t: string }> = [
  { v: 'secano', t: 'Nada: secano' },
  { v: 'fertilizado', t: 'Fertilizado' },
  { v: 'riego', t: 'Riego' },
  { v: 'riego_y_fertilizado', t: 'Riego y fertilizante' },
  { v: 'desconocido', t: 'No sé' },
];

function sumarDias(iso: string, dias: number): string {
  const t = Date.parse(`${iso}T00:00:00Z`);
  if (!Number.isFinite(t)) return iso;
  return new Date(t + dias * 86_400_000).toISOString().slice(0, 10);
}

/** Lo que devuelve `/api/clima-diario/indices`. */
interface RespuestaDeAnios {
  anios: IndiceDeUnAnio[];
  distribucion: Distribucion | null;
  anios_descartados: number;
  anios_sin_serie: number[];
  /** Una respuesta que quedó en caché puede traer la oración ya armada: sale tal cual. */
  advertencias: DichoDeForraje[];
  /** Qué sesgo tiene la serie según con qué corrió: lo decide el motor. */
  avisos?: AvisoDeCorte[];
  serie: { desde: string; hasta: string };
  /**
   * Los coeficientes de la `Eo` con los que corrió la cadena, o `null` si la ruta
   * no los pudo calcular y cayó a la ETo de FAO-56. Se comparan contra los del
   * corte: **si no son los mismos, los kilos no se muestran.**
   */
  coeficientes_eo: { ct: number; tx_f: number } | null;
  /**
   * Si la cadena restringió la extracción de las capas profundas por
   * temperatura de suelo. Se compara igual que los coeficientes: con factor y
   * sin factor los dos índices tampoco son comparables.
   */
  actividad_radicular: boolean;
  /**
   * Si cada temporada arrancó con el agua del perfil medida —la humedad de suelo
   * del reanálisis— en vez de con la que dejó el invierno simulado. Se compara
   * igual que lo demás: en Sidney la mediana del índice se mueve 0,10 entre una
   * cosa y la otra, y el forraje del año seco hasta un 39 %.
   */
  agua_inicial_medida: boolean;
  /**
   * Si la cadena le restó a cada día el escurrimiento de la curva número. Se
   * compara contra lo que corrió el corte: es la única de las cuatro
   * degradaciones que mueve el índice para abajo, así que mezclarlas se paga en
   * los dos sentidos.
   */
  escurrimiento: boolean;
  /**
   * La clase de textura de H-TESSEL con la que la cadena pasó de contenido
   * volumétrico a agua útil. **Las dos rutas la identifican por separado**, cada
   * una del máximo de su propio pedido, y los máximos no son el mismo: la
   * ventana del corte son unos meses y la serie son sesenta años, así que la
   * ventana puede no haberse acercado a ningún techo. Si cada una eligió una
   * clase distinta, los dos índices salieron de dos suelos distintos.
   */
  textura_del_pixel: {
    clase: string;
    agua_util_m3_m3: number;
    maximo_de_la_serie: number;
    acercamiento: number;
    en_duda: string[];
    discrepancia: number;
    advertencia: string | null;
  } | null;
}

interface Props {
  datosSuelo: DatosSuelo | null;
  /** Lo que hoy dice el campo de forraje, para poder contrastar. */
  forrajeActual: number;
  /** Escribe el corte medido en el campo de forraje del panel. */
  onForraje: (kg_ha: number) => void;
  onIrASuelo: () => void;
}

export function CorteDeForrajeBloque({ datosSuelo, forrajeActual, onForraje, onIrASuelo }: Props) {
  const locale = useLocale();
  const t  = useTextos();
  const tr = useTextosRicos();
  const oracion = useOracion();
  const [modo, setModo] = useState<'kg_ha' | 'aro'>('aro');
  const [kgHa, setKgHa] = useState(2000);
  const [gramos, setGramos] = useState(60);
  const [areaAro, setAreaAro] = useState(0.25);

  const [cuando, setCuando] = useState<CuandoSeCorto>('madurez_de_las_gramineas');
  const [cortes, setCortes] = useState(1);
  const [esSuma, setEsSuma] = useState(false);
  const [orden, setOrden] = useState(1);
  const [queSeCorto, setQueSeCorto] = useState<QueSeCorto>('todo_lo_herbaceo');
  const [peso, setPeso] = useState<BaseDePeso>('estufa');
  const [remanente, setRemanente] = useState(0);
  const [queHabia, setQueHabia] = useState<QueHabia>('pastizal_natural');
  const [insumos, setInsumos] = useState<Insumos>('secano');

  const [desde, setDesde] = useState('');
  const [hasta, setHasta] = useState('');

  const [cargando, setCargando] = useState(false);
  const [errorSerie, setErrorSerie] = useState<string | null>(null);
  const [res, setRes] = useState<(YpDelCorte & { lluvia_mm: number; dias: number }) | null>(null);
  /** Los coeficientes de la `Eo` con los que se corrió el corte. */
  const [coefDelCorte, setCoefDelCorte] = useState<CoeficientesEo | null>(null);
  /** Si la ventana del corte corrió con el factor de actividad radicular. */
  const [factorDelCorte, setFactorDelCorte] = useState<boolean | null>(null);
  /** Si la ventana del corte arrancó con el agua del perfil medida. */
  const [aguaDelCorte, setAguaDelCorte] = useState<boolean | null>(null);
  /** Con qué clase de textura corrió la ventana del corte, si pudo identificarla. */
  const [texturaDelCorte, setTexturaDelCorte] = useState<string | null>(null);

  // El segundo pedido: la serie entera, para repartir el techo del sitio en los
  // años que de verdad pasaron.
  const [cargandoAnios, setCargandoAnios] = useState(false);
  const [errorAnios, setErrorAnios] = useState<string | null>(null);
  const [anios, setAnios] = useState<RespuestaDeAnios | null>(null);

  const rendimiento = modo === 'aro' ? (kgHaDeAro(gramos, areaAro) ?? 0) : kgHa;

  const corte: CorteDeclarado = useMemo(() => ({
    rendimiento_kg_ha: rendimiento,
    cuando,
    cortes_en_la_temporada: Math.max(1, Math.round(cortes)),
    informa: esSuma
      ? { es: 'la_suma_de_la_temporada' }
      : { es: 'un_corte', orden: Math.max(1, Math.round(orden)) },
    que_se_corto: queSeCorto,
    peso,
    remanente_cm: Math.max(0, remanente),
    que_habia: queHabia,
    insumos,
  }), [rendimiento, cuando, cortes, esSuma, orden, queSeCorto, peso, remanente, queHabia, insumos]);

  // La compuerta corre sola, sin pedir la serie: si el corte no es la magnitud
  // del modelo no tiene sentido gastar un pedido a la API para enterarse.
  const compuerta = useMemo(() => evaluarCorte(corte), [corte]);

  const agua = useMemo(
    () => (datosSuelo ? aguaUtilEnTresCapas(datosSuelo.perfil) : null),
    [datosSuelo],
  );

  /**
   * El número de curva del predio, que es lo que hace que el balance deje de
   * asumir escurrimiento nulo.
   *
   * Sale del grupo hidrológico del suelo con la cobertura **pastizal en condición
   * regular**, que es la misma decisión neutra que toma el motor hidrológico del
   * predio: es un predio y un CN. Se le pasa a las dos rutas, y después se compara
   * que las dos lo hayan usado. Ver `escurrimientoForraje.ts`.
   */
  const cnDelPredio = useMemo(
    () => (datosSuelo ? cnDePastizal(datosSuelo.grupo_hidro.grupo) : null),
    [datosSuelo],
  );

  const fechasListas = desde !== '' && hasta !== '' && desde < hasta;

  async function calcular() {
    if (!datosSuelo || agua === null || !fechasListas) return;
    setCargando(true);
    setErrorSerie(null);
    setRes(null);
    try {
      const arranque = sumarDias(desde, -DIAS_CALENTAMIENTO);
      const url = `/api/clima-diario/ventana?lat=${datosSuelo.lat}&lng=${datosSuelo.lng}`
        + `&desde=${arranque}&hasta=${hasta}`;
      const r = await fetch(url);
      const j = await r.json() as {
        dias?: DiaDeSerie[];
        error?: string;
        nulos?: number;
        coeficientes_eo?: CoeficientesEo | null;
        actividad_radicular?: boolean;
        agua_inicial_medida?: boolean;
        textura_del_pixel?: { clase: string } | null;
      };
      if (!r.ok || !j.dias) {
        setErrorSerie(j.error ?? t('No se pudo traer la serie diaria de este punto.'));
        return;
      }
      if ((j.nulos ?? 0) > 0) {
        setErrorSerie(t('La serie tiene {nulos} días incompletos en esa ventana. El reanálisis llega con unos días de atraso, así que si el corte es muy reciente hay que esperar; rellenar esos días con cero convertiría un hueco en una seca.', { nulos: j.nulos ?? 0 }));
        return;
      }

      // Los coeficientes de la `Eo` de Jensen-Haise, que la ruta calcula sobre el
      // mismo tramo que la ruta de índices para que el `Yp` del corte y los
      // índices de los otros años no salgan de dos `Eo` distintas. Si vienen en
      // `null`, `ventanaDeBalance` cae a la ETo de FAO-56 y el aviso lo dice.
      const coefEo = j.coeficientes_eo ?? null;
      setCoefDelCorte(coefEo);
      const temporada = ventanaDeBalance(j.dias, desde, hasta, coefEo);
      setFactorDelCorte(temporada?.actividad_radicular ?? null);
      setAguaDelCorte(temporada === null ? null : temporada.agua_inicial_util !== null);
      setTexturaDelCorte(j.textura_del_pixel?.clase ?? null);
      const previos = ventanaDeBalance(j.dias, arranque, sumarDias(desde, -1), coefEo);
      if (temporada === null) {
        setErrorSerie(t('La serie no cubre completa la temporada que declaraste.'));
        return;
      }

      // El agua del perfil el día del rebrote. Si el reanálisis la trae, el `Yp`
      // es un punto y no una banda, y no hace falta calentar el perfil: ver
      // `aguaDelPerfil.ts`.
      const aguaInicial = temporada.agua_inicial_util === null
        ? null
        : aguaInicialPorCapaMm(temporada.agua_inicial_util, agua);

      const salida = ypDelCorte({
        corte,
        dias: temporada.dias,
        aw_por_capa_mm: agua,
        ...(aguaInicial !== null
          ? { agua_inicial_por_capa_mm: aguaInicial }
          : previos !== null ? { dias_previos: previos.dias } : {}),
        avisos_previos: temporada.avisos,
        ...(cnDelPredio !== null ? { opciones: { cn_arc_ii: cnDelPredio } } : {}),
      });
      setRes({
        ...salida,
        lluvia_mm: temporada.dias.reduce((s, d) => s + d.pptn_mm, 0),
        dias: temporada.dias.length,
      });
    } catch {
      setErrorSerie(t('Falló el pedido de la serie diaria. Reintentá en unos segundos.'));
    } finally {
      setCargando(false);
    }
  }

  /**
   * Pide la serie entera y devuelve el índice de cada temporada.
   *
   * La ventana de temporada es **la misma que el usuario declaró para su corte**:
   * el mes y el día del rebrote, y la cantidad de días. Repetirla en los otros
   * años es una declaración y no un dato —el pastizal no rebrota el mismo día
   * siempre— y el aviso que vuelve lo dice.
   */
  async function pedirAnios() {
    if (!datosSuelo || agua === null || !fechasListas) return;
    setCargandoAnios(true);
    setErrorAnios(null);
    setAnios(null);
    try {
      const arranque = desde.slice(5);
      const dias = Math.round((Date.parse(`${hasta}T00:00:00Z`) - Date.parse(`${desde}T00:00:00Z`)) / 86_400_000) + 1;
      const url = `/api/clima-diario/indices?lat=${datosSuelo.lat}&lng=${datosSuelo.lng}`
        + `&arranque=${arranque}&dias=${dias}&aw=${agua.map(x => x.toFixed(1)).join(',')}`
        + (cnDelPredio !== null ? `&cn=${cnDelPredio}` : '');
      const r = await fetch(url);
      const j = await r.json() as RespuestaDeAnios & { error?: string };
      if (!r.ok || !j.anios) {
        setErrorAnios(j.error ?? t('No se pudo traer la serie completa de este punto.'));
        return;
      }
      setAnios(j);
    } catch {
      setErrorAnios(t('Falló el pedido de la serie completa. Reintentá en unos segundos.'));
    } finally {
      setCargandoAnios(false);
    }
  }

  const banda = res?.banda_kg_ha ?? null;
  const anchoBanda = banda && banda.perfil_lleno > 0 ? banda.perfil_seco / banda.perfil_lleno : null;

  /**
   * El `Yp` que se usa para repartir, y de dónde salió.
   *
   * Acá pasa lo mejor de pedir la serie: **la cadena mide el agua que el perfil
   * tenía el año del corte** en vez de suponerla, así que si ese año está en la
   * serie y convergió, la banda del `Yp` se cierra en un punto. Si el corte es de
   * un año que la serie no alcanza, se usa la punta conservadora de la banda y se
   * dice.
   */
  /**
   * Que las dos rutas hayan usado la misma `Eo`.
   *
   * El forraje de un año es `Yp · índice`, con el `Yp` despejado de **otro**
   * índice. Si el corte corrió con la `Eo` de Jensen-Haise y la serie con la ETo
   * de FAO-56, o al revés, los dos índices no son comparables y el producto sale
   * mal por un 16 % que nadie ve. Pasa si una de las dos rutas no pudo calcular
   * los coeficientes —Open-Meteo caído a mitad de camino, por ejemplo—, así que
   * se compara en vez de suponerlo.
   */
  const mismaEo = useMemo(() => {
    if (anios === null) return true;
    const a = anios.coeficientes_eo;
    const b = coefDelCorte;
    if (a === null && b === null) return true;
    if (a === null || b === null) return false;
    return Math.abs(a.ct - b.ct) < 1e-9 && Math.abs(a.tx_f - b.tx_f) < 1e-9;
  }, [anios, coefDelCorte]);

  /**
   * Y lo mismo con el factor de actividad radicular, por el mismo motivo.
   *
   * Si una de las dos corridas restringió la extracción de las capas de 30-60 y
   * 60-90 cm por temperatura de suelo y la otra no, los índices no son
   * comparables: en Sidney la mediana se mueve de 0,999 a 0,935 y el forraje de
   * un año hasta un 17 %. Pasa si Open-Meteo entrega la temperatura de suelo en
   * un pedido y no en el otro.
   */
  const mismoFactor = useMemo(() => {
    if (anios === null || factorDelCorte === null) return true;
    return anios.actividad_radicular === factorDelCorte;
  }, [anios, factorDelCorte]);

  /**
   * Y con qué agua arrancó cada corrida, que es el tercero del mismo guardarrail
   * y el que más pesa: entre arrancar la temporada con el agua medida y con la
   * que deja el invierno simulado, en Sidney la mediana del índice va de 0,83 a
   * 0,93 y el forraje del año seco cambia hasta un 39 %. Pasa si la humedad de
   * suelo llega en un pedido y no en el otro.
   */
  const mismaAgua = useMemo(() => {
    if (anios === null || aguaDelCorte === null) return true;
    return anios.agua_inicial_medida === aguaDelCorte;
  }, [anios, aguaDelCorte]);

  /**
   * Y el cuarto: que las dos corridas hayan escurrido igual.
   *
   * Es el que se paga en los dos sentidos. El escurrimiento baja el índice, y el
   * `Yp` se despeja **dividiendo** por el índice del año del corte: si el corte
   * escurrió y la serie no, el `Yp` viene inflado y se reparte sobre índices sin
   * escurrir, así que todos los años salen con más pasto del que corresponde. Al
   * revés, con menos.
   */
  const mismoEscurrimiento = useMemo(() => {
    if (anios === null) return true;
    return anios.escurrimiento === (cnDelPredio !== null);
  }, [anios, cnDelPredio]);

  /**
   * Y el quinto: que las dos corridas hayan usado la misma clase de textura.
   *
   * Las dos rutas la identifican por separado, cada una del máximo de su propio
   * pedido, y el máximo de unos meses no es el de sesenta años. Mezclar dos
   * clases es mezclar dos suelos: entre `media` y `media-fina`, que es el par que
   * la huella no separa, la fracción de agua útil del mismo día difiere hasta
   * 0,144 —unos 22 mm sobre 150—. Si una de las dos no identificó nada no hay
   * nada que comparar, porque entonces esa corrida no arrancó con el agua medida
   * y eso ya lo agarra `mismaAgua`.
   */
  const mismaTextura = useMemo(() => {
    if (anios === null || texturaDelCorte === null) return true;
    const suya = anios.textura_del_pixel?.clase ?? null;
    if (suya === null) return true;
    return suya === texturaDelCorte;
  }, [anios, texturaDelCorte]);

  const ypParaRepartir = useMemo(() => {
    if (anios === null || banda === null) return null;
    const anioDelCorte = Number(desde.slice(0, 4));
    const suyo = anios.anios.find(a => a.anio === anioDelCorte);
    if (suyo && !suyo.el_arranque_todavia_pesa && suyo.indice !== null && suyo.indice > 0) {
      return { yp: rendimiento / suyo.indice, indice: suyo.indice };
    }
    return { yp: banda.perfil_lleno, indice: null };
  }, [anios, banda, desde, rendimiento]);

  const forrajes = useMemo<ForrajeDeUnAnio[] | null>(
    () => (anios !== null && ypParaRepartir !== null
      && mismaEo && mismoFactor && mismaAgua && mismoEscurrimiento && mismaTextura
      ? forrajePorAnio(ypParaRepartir.yp, anios.anios)
      : null),
    [anios, ypParaRepartir, mismaEo, mismoFactor, mismaAgua, mismoEscurrimiento, mismaTextura],
  );

  return (
    <details className="bg-white rounded-xl border border-bone-200 overflow-hidden">
      <summary className="px-3 py-2 text-[11px] font-medium text-ink-700 cursor-pointer select-none flex items-center gap-1.5 hover:bg-bone-50">
        <Scissors className="w-3 h-3 text-moss-700" />
        {t('¿Cortaste pasto en el predio? El forraje puede salir de ahí')}
      </summary>

      <div className="px-3 pb-3 space-y-3">
        <p className="text-[10px] text-ink-700/60 leading-relaxed">
          {tr('Los {kg} kg MS/ha·año de arriba salen de una escalera por lluvia anual *sin fuente*, y ese número multiplica la carga, el rodeo y el agua. Un corte de pasto de este campo lo reemplaza por una medición, y además deja despejar el techo del sitio con el balance hídrico diario de Wight y Hanks.', {
            kg: formatearNumero(forrajeActual, locale),
          }, texto => <b>{texto}</b>)}
        </p>

        {!datosSuelo && (
          <p className="text-[10px] text-ink-700/55 flex gap-1.5">
            <TriangleAlert className="w-3.5 h-3.5 shrink-0 text-sun-500" />
            {tr('Hace falta el *suelo*: el balance necesita el agua útil del perfil, capa por capa.',
              undefined,
              texto => <button onClick={onIrASuelo} className="underline text-moss-700">{texto}</button>)}
          </p>
        )}
        {datosSuelo && agua === null && (
          <p className="text-[10px] text-clay-700 flex gap-1.5">
            <TriangleAlert className="w-3.5 h-3.5 shrink-0" />
            {t('El perfil de este punto no llega a los 90 cm que el modelo reparte en tres capas, o alguna capa quedó sin agua útil. No se puede correr el balance acá.')}
          </p>
        )}

        {/* ── Cuánto ── */}
        <div className="space-y-2">
          <div className="flex gap-1">
            {([['aro', t('Pesé aros')], ['kg_ha', t('Tengo kg/ha')]] as const).map(([v, rotulo]) => (
              <button key={v} onClick={() => setModo(v)}
                className={`flex-1 text-[10px] rounded-lg border px-2 py-1 ${
                  modo === v ? 'bg-moss-50 border-moss-200 text-moss-700' : 'bg-bone-50 border-bone-200 text-ink-700/60'
                }`}>{rotulo}</button>
            ))}
          </div>
          {modo === 'aro' ? (
            <div className="grid grid-cols-2 gap-2">
              <Campo label={t('Materia seca del aro (g)')}>
                <Num v={gramos} set={setGramos} step={5} />
              </Campo>
              <Campo label={t('Superficie del aro (m²)')}>
                <Num v={areaAro} set={setAreaAro} step={0.05} max={100} />
              </Campo>
            </div>
          ) : (
            <Campo label={t('Materia seca cosechada (kg/ha)')}>
              <Num v={kgHa} set={setKgHa} step={100} />
            </Campo>
          )}
          {modo === 'aro' && (
            <p className="text-[9px] text-ink-700/50">
              {t('Son {kg} kg MS/ha. Un aro solo no alcanza: cortá varios y promedialos antes de cargar el número.', {
                kg: formatearHasta(rendimiento, 0, locale),
              })}
            </p>
          )}
        </div>

        {/* ── Qué corte fue ── */}
        <div className="grid grid-cols-2 gap-2">
          <Campo label={t('¿Cuándo se cortó?')}>
            <Sel v={cuando} set={setCuando} ops={CUANDO} />
          </Campo>
          <Campo label={t('Cortes del paño en la temporada')}>
            <Num v={cortes} set={n => { setCortes(n); if (n <= 1) { setEsSuma(false); setOrden(1); } }} step={1} />
          </Campo>
          {cortes > 1 && (
            <>
              <Campo label={t('El número de arriba es…')}>
                <select value={esSuma ? 'suma' : 'uno'} onChange={e => setEsSuma(e.target.value === 'suma')}
                  className="w-full px-2 py-1.5 text-xs rounded-lg border border-bone-200 bg-white">
                  <option value="uno">{t('Un corte solo')}</option>
                  <option value="suma">{t('La suma de la temporada')}</option>
                </select>
              </Campo>
              {!esSuma && (
                <Campo label={t('¿Qué corte de la temporada?')}>
                  <Num v={orden} set={setOrden} step={1} />
                </Campo>
              )}
            </>
          )}
          <Campo label={t('¿Qué se levantó?')}>
            <Sel v={queSeCorto} set={setQueSeCorto} ops={QUE_SE_CORTO} />
          </Campo>
          <Campo label={t('¿Cómo se pesó?')}>
            <Sel v={peso} set={setPeso} ops={PESO} />
          </Campo>
          <Campo label={t('Remanente en pie (cm)')}>
            <Num v={remanente} set={setRemanente} step={1} />
          </Campo>
          <Campo label={t('¿Qué había en el paño?')}>
            <Sel v={queHabia} set={setQueHabia} ops={QUE_HABIA} />
          </Campo>
          <Campo label={t('¿Recibió algo?')}>
            <Sel v={insumos} set={setInsumos} ops={INSUMOS} />
          </Campo>
        </div>

        {/* ── Las dos fechas ── */}
        <div className="grid grid-cols-2 gap-2">
          <Campo label={t('Arrancó a crecer')}>
            <input type="date" value={desde} onChange={e => setDesde(e.target.value)}
              className="w-full px-2 py-1.5 text-xs rounded-lg border border-bone-200 bg-white" />
          </Campo>
          <Campo label={t('Día del corte')}>
            <input type="date" value={hasta} onChange={e => setHasta(e.target.value)}
              className="w-full px-2 py-1.5 text-xs rounded-lg border border-bone-200 bg-white" />
          </Campo>
        </div>
        <p className="text-[9px] text-ink-700/50 leading-relaxed">
          {t('Esas dos fechas son la temporada que el balance va a correr día por día. Además se traen los {dias} días anteriores para arrancar el perfil con la lluvia real que hubo, en vez de suponer cuánta agua tenía.', {
            dias: DIAS_CALENTAMIENTO,
          })}
        </p>

        {/* ── Lo que la compuerta ya puede decir sin la serie ── */}
        {!compuerta.sirve && (
          <div className="rounded-lg border border-clay-200 bg-clay-100/40 p-2.5 space-y-2">
            <p className="text-[10px] font-medium text-clay-700 flex items-center gap-1">
              <TriangleAlert className="w-3 h-3" />
              {t('Ese corte no es la magnitud que el modelo necesita')}
            </p>
            {compuerta.rechazos.map(r => (
              <div key={r.motivo} className="space-y-0.5">
                <p className="text-[9px] text-clay-700 leading-relaxed">{oracion(avisoGuardado(r.por_que))}</p>
                <p className="text-[9px] text-ink-700/70 leading-relaxed">
                  <b>{t('Qué medir:')}</b> {t(r.que_medir)}
                </p>
              </div>
            ))}
          </div>
        )}

        <button onClick={calcular}
          disabled={cargando || !compuerta.sirve || !datosSuelo || agua === null || !fechasListas}
          className="w-full text-xs rounded-lg bg-moss-700 text-bone-50 px-3 py-2 disabled:opacity-40 flex items-center justify-center gap-1.5">
          {cargando ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Scissors className="w-3.5 h-3.5" />}
          {cargando ? t('Corriendo el balance día por día…') : t('Correr el balance de esa temporada')}
        </button>

        {errorSerie && (
          <p className="text-[10px] text-clay-700 leading-relaxed flex gap-1.5">
            <TriangleAlert className="w-3.5 h-3.5 shrink-0" />{errorSerie}
          </p>
        )}

        {/* ── El resultado ── */}
        {res && (
          <div className="space-y-2.5">
            <div className="grid grid-cols-2 gap-2">
              <Dato label={t('El corte medido')}
                valor={`${formatearNumero(Math.round(rendimiento), locale)} kg/ha`}
                sub={t('{dias} días, {lluvia} mm de lluvia', {
                  dias: res.dias, lluvia: Math.round(res.lluvia_mm),
                })} />
              <Dato label={t('Sed de la temporada')} valor={res.indice !== null ? formatearDecimales(res.indice, 2, locale) : '—'}
                sub={t('T/Tp: 1,00 es agua sin limitar')} />
            </div>

            {banda && (
              <div className="rounded-lg border border-bone-200 bg-bone-50 p-2.5 space-y-1">
                <p className="text-[10px] text-ink-700/60">{t('El techo del sitio (Yp), según el agua que tuviera el perfil')}</p>
                <p className="font-mono text-sm text-ink-900">
                  {t('{desde} a {hasta} kg MS/ha', {
                    desde: formatearNumero(Math.round(banda.perfil_lleno), locale),
                    hasta: formatearNumero(Math.round(banda.perfil_seco), locale),
                  })}
                </p>
                <p className="text-[9px] text-ink-700/60 leading-relaxed">
                  {t('La punta baja es la conservadora.')}
                  {anchoBanda !== null && anchoBanda > 1.3 && (
                    <>
                      {' '}
                      {tr('La banda salió *{ancho} veces ancha* porque la temporada fue seca: ahí el perfil no se recarga y recuerda con qué empezó, así que ningún mes extra de historia la cierra. Lo que la cierra es medir el agua del suelo cuando arranca el rebrote.', {
                        ancho: formatearDecimales(anchoBanda, 1, locale),
                      }, texto => <b>{texto}</b>)}
                    </>
                  )}
                </p>
              </div>
            )}

            <button onClick={() => onForraje(Math.round(rendimiento))}
              className="w-full text-[11px] rounded-lg border border-moss-200 bg-moss-50 text-moss-700 px-3 py-1.5 flex items-center justify-center gap-1.5">
              <ArrowDownToLine className="w-3 h-3" />
              {t('Usar los {kg} kg/ha del corte arriba', {
                kg: formatearNumero(Math.round(rendimiento), locale),
              })}
            </button>
            <p className="text-[9px] text-ink-700/50 leading-relaxed">
              {t('Se ofrece el corte y no el techo: el Yp es lo que el campo daría con el agua sin limitar, y cargarlo como forraje del año dimensionaría el rodeo para un año que puede no llegar. Y un corte es una temporada: con la de otro año el número cambia.')}
            </p>
            <p className="text-[9px] text-ink-700/50 leading-relaxed">
              {tr('*El campo dice «por año» y esto es materia en pie*, que no es lo mismo: un pico de materia en pie es el {minima} a {maxima} % de lo que el pastizal produjo en la temporada, porque el resto murió o se cayó antes del corte. *Igual no hay que multiplicarlo*: el uso admisible que viene después está calibrado contra ensayos definidos por el forraje que dejan en pie, y corregir hacia arriba sumaría a la carga el pasto que se descompuso antes de que llegara el animal.', {
                minima: Math.round(EL_PICO_NO_ES_LA_PRODUCCION_ANUAL.fraccion.minima * 100),
                maxima: Math.round(EL_PICO_NO_ES_LA_PRODUCCION_ANUAL.fraccion.maxima * 100),
              }, texto => <b>{texto}</b>)}
            </p>

            {/* ── El tercer paso: el forraje año por año ── */}
            <div className="rounded-lg border border-bone-200 bg-white p-2.5 space-y-2">
              <p className="text-[10px] text-ink-700/70 leading-relaxed">
                {tr('*Ese corte es de un año.* El techo del sitio repartido en las temporadas que de verdad pasaron dice cuánto forraje hubo en cada una, y con eso se puede elegir para qué año dimensionar el rodeo. En el sitio donde este modelo está validado, un año bueno dio *{ancho} veces* el forraje de uno malo.', {
                  ancho: formatearDecimales(EL_PROMEDIO_SOBREESTOCA.medido_en_sidney.ancho, 1, locale),
                }, texto => <b>{texto}</b>)}
              </p>

              {anios === null ? (
                <button onClick={pedirAnios} disabled={cargandoAnios}
                  className="w-full text-[11px] rounded-lg border border-moss-200 bg-moss-50 text-moss-700 px-3 py-1.5 disabled:opacity-40 flex items-center justify-center gap-1.5">
                  {cargandoAnios
                    ? <Loader2 className="w-3 h-3 animate-spin" />
                    : <CalendarRange className="w-3 h-3" />}
                  {cargandoAnios
                    ? t('Corriendo el balance de sesenta temporadas…')
                    : t('Repartir el techo en los años que pasaron')}
                </button>
              ) : (
                <>
                  {!mismaEo ? (
                    <p className="text-[10px] text-clay-700 leading-relaxed flex gap-1.5">
                      <TriangleAlert className="w-3.5 h-3.5 shrink-0" />
                      {t('El corte y la serie se corrieron con dos demandas atmosféricas distintas —una con la Eo de Jensen-Haise y la otra con la ETo de FAO-56— y los dos índices no son comparables: multiplicarlos daría kilos con un 16 % de error que no se ve. Volvé a pedir las dos cosas en un rato.')}
                    </p>
                  ) : !mismoFactor ? (
                    <p className="text-[10px] text-clay-700 leading-relaxed flex gap-1.5">
                      <TriangleAlert className="w-3.5 h-3.5 shrink-0" />
                      {t('Una de las dos corridas restringió la extracción de las capas profundas por temperatura de suelo y la otra no, así que los dos índices no son comparables. Volvé a pedir las dos cosas en un rato.')}
                    </p>
                  ) : !mismaAgua ? (
                    <p className="text-[10px] text-clay-700 leading-relaxed flex gap-1.5">
                      <TriangleAlert className="w-3.5 h-3.5 shrink-0" />
                      {t('Una de las dos corridas arrancó la temporada con el agua del perfil medida y la otra con la que deja el balance de invierno, y entre las dos los kilos del año seco cambian hasta un 39 %. Volvé a pedir las dos cosas en un rato.')}
                    </p>
                  ) : !mismaTextura ? (
                    <p className="text-[10px] text-clay-700 leading-relaxed flex gap-1.5">
                      <TriangleAlert className="w-3.5 h-3.5 shrink-0" />
                      {t('Las dos corridas identificaron una clase de textura distinta para el mismo píxel, así que pasaron la humedad del reanalísis a agua útil con dos suelos distintos: entre las dos clases más parecidas el agua del mismo día cambia hasta 22 mm sobre 150. Volvé a pedir las dos cosas en un rato.')}
                    </p>
                  ) : !mismoEscurrimiento ? (
                    <p className="text-[10px] text-clay-700 leading-relaxed flex gap-1.5">
                      <TriangleAlert className="w-3.5 h-3.5 shrink-0" />
                      {t('Una de las dos corridas le restó el escurrimiento a la lluvia de cada día y la otra no. El escurrimiento baja el índice y sube el Yp que se despeja dividiendo por él, así que mezclarlos se paga dos veces. Volvé a pedir las dos cosas en un rato.')}
                    </p>
                  ) : anios.distribucion === null || forrajes === null || forrajes.length === 0 ? (
                    <p className="text-[10px] text-clay-700 leading-relaxed flex gap-1.5">
                      <TriangleAlert className="w-3.5 h-3.5 shrink-0" />
                      {t('Ninguna temporada de la serie sirve: en este punto el perfil nunca se llena, así que el agua con la que arranca cada año no se puede saber y la distribución no existe. Lo que la daría es medir el agua del suelo.')}
                    </p>
                  ) : (
                    <>
                      <p className="text-[10px] text-ink-700/70 leading-relaxed">
                        {anios.anios_descartados > 0
                          ? t('{n} temporadas de {desde} a {hasta} ({afuera} quedaron afuera porque todavía arrastraban el agua con la que arrancó la cadena).', {
                            n: anios.distribucion.n,
                            desde: anios.serie.desde.slice(0, 4),
                            hasta: anios.serie.hasta.slice(0, 4),
                            afuera: anios.anios_descartados,
                          })
                          : t('{n} temporadas de {desde} a {hasta}.', {
                            n: anios.distribucion.n,
                            desde: anios.serie.desde.slice(0, 4),
                            hasta: anios.serie.hasta.slice(0, 4),
                          })}{' '}
                        {ypParaRepartir!.indice !== null
                          ? tr('El techo que se reparte son *{kg} kg/ha*, y sale de la cadena: el balance continuo midió el agua que el perfil tenía cuando arrancó *tu* temporada, así que la banda se cierra en un punto.', {
                            kg: formatearNumero(Math.round(ypParaRepartir!.yp), locale),
                          }, texto => <b>{texto}</b>)
                          : tr('El techo que se reparte son *{kg} kg/ha*, y sale de la punta conservadora de la banda.', {
                            kg: formatearNumero(Math.round(ypParaRepartir!.yp), locale),
                          }, texto => <b>{texto}</b>)}
                      </p>

                      <div className="space-y-1">
                        {([
                          { q: 0.1, rotulo: t('Un año malo (p10)'), glosa: t('uno de cada diez años da esto o menos') },
                          { q: 0.5, rotulo: t('La mediana'),         glosa: t('la mitad de los años queda por debajo') },
                          { q: 0.9, rotulo: t('Un año bueno (p90)'), glosa: t('sólo uno de cada diez lo supera') },
                        ] as const).map(({ q, rotulo, glosa }) => {
                          const a = anioDelPercentil(forrajes, q);
                          if (a === null) return null;
                          return (
                            <button key={q} onClick={() => onForraje(Math.round(a.forraje_kg_ha))}
                              className="w-full text-left rounded-lg border border-bone-200 hover:border-moss-200 hover:bg-moss-50/40 px-2.5 py-1.5 flex items-baseline justify-between gap-2">
                              <span className="min-w-0">
                                <span className="text-[10px] text-ink-700/70">{rotulo}</span>
                                <span className="block text-[9px] text-ink-700/50 leading-tight">
                                  {t('{glosa} — fue {anio}, índice {indice}', {
                                    glosa, anio: a.anio, indice: formatearDecimales(a.indice, 2, locale),
                                  })}
                                </span>
                              </span>
                              <span className="font-mono text-xs font-bold text-ink-900 shrink-0">
                                {formatearNumero(Math.round(a.forraje_kg_ha), locale)}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <p className="text-[9px] text-ink-700/55 leading-relaxed">
                        {tr('*Cuál de los tres cargar es una decisión tuya y no hay un percentil publicado para tomarla.* Lo que sí está publicado es que la carga calculada con el año promedio «{cita}» —{fuente}—, y acá medido: en el sitio de validación {bajo} de {anios} temporadas quedaron por debajo del año promedio.', {
                          cita:   EL_PROMEDIO_SOBREESTOCA.cita,
                          fuente: EL_PROMEDIO_SOBREESTOCA.fuente,
                          bajo:   EL_PROMEDIO_SOBREESTOCA.medido_en_sidney.anios_bajo_el_promedio,
                          anios:  EL_PROMEDIO_SOBREESTOCA.medido_en_sidney.anios,
                        }, texto => <b>{texto}</b>)}
                      </p>
                      <p className="text-[9px] text-clay-700/90 leading-relaxed flex gap-1">
                        <span className="shrink-0">·</span><span>{oracion(avisoGuardado(AVISO_DEL_ANIO_SECO.aviso))}</span>
                      </p>
                      {avisosPropiosDeLaSerie(anios.avisos ?? [], res.avisos).map((a, i) => (
                        <p key={i} className="text-[9px] text-clay-700/90 leading-relaxed flex gap-1">
                          <span className="shrink-0">·</span><span>{oracion(avisoGuardado(a.aviso))}</span>
                        </p>
                      ))}

                      {anios.advertencias.length > 0 && (
                        <details className="text-[9px]">
                          <summary className="text-ink-700/55 cursor-pointer select-none">
                            {t('Los {cuantos} supuestos de la serie completa', {
                              cuantos: anios.advertencias.length,
                            })}
                          </summary>
                          <div className="pt-1 space-y-1">
                            {anios.advertencias.map((a, i) => (
                              <p key={i} className="text-ink-700/60 leading-relaxed flex gap-1">
                                <span className="shrink-0">·</span><span>{oracion(avisoGuardado(a))}</span>
                              </p>
                            ))}
                          </div>
                        </details>
                      )}
                    </>
                  )}
                </>
              )}

              {errorAnios && (
                <p className="text-[10px] text-clay-700 leading-relaxed flex gap-1.5">
                  <TriangleAlert className="w-3.5 h-3.5 shrink-0" />{errorAnios}
                </p>
              )}
            </div>

            {res.avisos.length > 0 && (
              <div className="space-y-1">
                {res.avisos.map((a, i) => (
                  <p key={i} className="text-[9px] text-clay-700/90 leading-relaxed flex gap-1">
                    <span className="shrink-0">·</span>
                    <span>{oracion(avisoGuardado(a.aviso))}</span>
                  </p>
                ))}
              </div>
            )}

            {res.advertencias.length > 0 && (
              <details className="text-[9px]">
                <summary className="text-ink-700/55 cursor-pointer select-none">
                  {t('Los {cuantos} supuestos que el balance no pudo traer', {
                    cuantos: res.advertencias.length,
                  })}
                </summary>
                <div className="pt-1 space-y-1">
                  {res.advertencias.map((a, i) => (
                    <p key={i} className="text-ink-700/60 leading-relaxed flex gap-1">
                      <span className="shrink-0">·</span><span>{oracion(avisoGuardado(a))}</span>
                    </p>
                  ))}
                </div>
              </details>
            )}
          </div>
        )}
      </div>
    </details>
  );
}

// ─── Internos ─────────────────────────────────────────────────────────────────

function Campo({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <label className="text-[10px] text-ink-700/60 block leading-tight">{label}</label>
      {children}
    </div>
  );
}

function Num({ v, set, step, max }: { v: number; set: (n: number) => void; step: number; max?: number }) {
  return (
    <EntradaNumero valor={v} alCambiar={n => { if (n !== null) set(n); }} min={0} max={max} paso={step}
      className="w-full text-xs rounded-lg border border-bone-200 px-2 py-1.5 font-mono" />
  );
}

function Sel<T extends string>({ v, set, ops }: {
  v: T; set: (x: T) => void; ops: Array<{ v: T; t: string }>;
}) {
  const t = useTextos();
  return (
    <select value={v} onChange={e => set(e.target.value as T)}
      className="w-full px-2 py-1.5 text-xs rounded-lg border border-bone-200 bg-white">
      {/* El rótulo se traduce acá y no en la tabla: el `v` de cada opción se
          guarda en el proyecto y se compara, y el `t` es lo único que se
          muestra. Las cinco tablas están declaradas en el guardia. */}
      {ops.map(o => <option key={o.v} value={o.v}>{t(o.t)}</option>)}
    </select>
  );
}

function Dato({ label, valor, sub }: { label: string; valor: string; sub: string }) {
  return (
    <div className="rounded-xl border border-bone-200 bg-white p-2.5">
      <p className="text-[10px] text-ink-700/60 mb-0.5">{label}</p>
      <p className="font-mono text-sm font-bold text-ink-900 leading-tight">{valor}</p>
      <p className="text-[9px] text-ink-700/55 mt-0.5">{sub}</p>
    </div>
  );
}

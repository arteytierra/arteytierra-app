'use client';

/**
 * Pastoreo rotativo: el menú de manejos de un predio.
 *
 * El panel no elige el manejo. Muestra **todos los que cumplen el descanso que
 * la pastura necesita** y lo que cada uno cuesta de alambre, de agua y de
 * tiempo, porque esa decisión es de bolsillo y de vida y no de agronomía.
 *
 * Las reglas, con sus fuentes, están en `lib/manejos.ts`. Acá se dibujan.
 */
import { formatearDecimales, formatearNumero } from '@arteytierra/i18n/numeros';
import { useMemo, useState, useEffect, useRef } from 'react';
import { TriangleAlert, Fence, Droplet, Grid3x3, Eraser, Route, Loader2, Ruler } from 'lucide-react';
import {
  calcularPastoreo, forrajePorLluvia,
  type ResultadoPastoreo, type PastoreoInputs,
} from '@/lib/pastoreo';
import {
  diagnosticoPastura, calendarioRotacion, menuDeManejos, etapasIntensificacion,
  fusibleSequia, descansoObjetivo, pastura,
  ALTURAS_PASTOREO, ROTULO_PASTURA, remanente_cm, AGUA_INTENSIVA_M, TOPE_CONDUCTA_D, RELACION_MAX,
  FUENTE_A3529, FUENTE_GERRISH, FUENTE_ILLINOIS, FUENTE_HOLECHEK_99, FUENTE_COLLATZ, FUENTE_FOX,
  type TipoPastura, type Manejo, type TemporadaManejo,
} from '@/lib/manejos';
import { bandaUso, noPastoreable } from '@/lib/modulacion';
import {
  forrajePorCobertura, CLASES_WC, type ItemCobertura,
} from '@/lib/cobertura';
import { forrajeDeCobertura } from '@/lib/produccion';
import { subdividirPotreros, type PotrerosLayout } from '@/lib/potreros';
import type { DatosClima } from '@/lib/clima';
import type { DatosSuelo } from '@/lib/suelos';
import type { Mojon } from '@/lib/types';
import { ElectrificadorBloque } from './ElectrificadorBloque';
import { EntradaNumero } from './EntradaNumero';
import { CorteDeForrajeBloque } from './CorteDeForrajeBloque';
import { useLocale, useOracion, useTextos, useTextosRicos } from '@/lib/contextoIdioma';

interface AreaSubdividible { id: string; nombre: string; vertices: Array<{ lat: number; lng: number }> }

interface Props {
  areaHa:     number;
  datosClima: DatosClima | null;
  mojones?:   Mojon[];
  tieneDibujo?: boolean;
  onDibujar?: (layout: PotrerosLayout | null) => void;
  onIrAClima: () => void;
  /** Para el bloque de corte: el agua útil del perfil y la coordenada del punto. */
  datosSuelo?: DatosSuelo | null;
  onIrASuelo?: () => void;
  /** Polígonos ya dibujados (parcelas/zonas/sectores) para subdividir en vez de todo el predio. */
  parcelas?:  AreaSubdividible[];
  /** Traza caminos de acceso/servicio a los bebederos por lomas. Devuelve un aviso. */
  onCaminosAcceso?: (layout: PotrerosLayout) => Promise<{ ok: boolean; msg: string }>;
  /** Cobertura del predio, para descontar lo que no es tierra de pastoreo. */
  cobertura?: Array<{ valor: number; nombre: string; pct: number }> | null;
  /** Campos cargados antes: al cambiar de pestaña el panel se desmonta, así
   *  vuelve con lo que había en vez de reiniciarse a los valores por defecto. */
  inicial?:   PastoreoInputs | null;
  onInputs?:  (i: PastoreoInputs) => void;
}

/**
 * «7» o «7-10»: el rango de días dicho en un solo pedazo.
 *
 * Se arma en la pantalla y no en el motor porque no tiene ninguna palabra:
 * son dos números y un guión, y un guión entre dos números se escribe igual
 * en los cuatro idiomas. Como clave de catálogo sería una entrada idéntica a
 * su traducción en todos, que es el caso que la 2d-30 dejó nombrado.
 */
function rangoDeDias(r: readonly [number, number]): string {
  return r[0] === r[1] ? String(r[0]) : `${r[0]}-${r[1]}`;
}

export function PastoreoPanel({
  areaHa, datosClima, mojones = [], tieneDibujo = false, onDibujar, onIrAClima,
  parcelas = [], onCaminosAcceso, cobertura = null, inicial, onInputs,
  datosSuelo = null, onIrASuelo,
}: Props) {
  const locale = useLocale();
  const t  = useTextos();
  const tr = useTextosRicos();
  const oracion = useOracion();
  /**
   * La sugerencia de forraje, que acá siempre fue editable y nunca un dato.
   *
   * Lo que cambió el 22/11/2026 es de dónde sale el valor que se sugiere: si la
   * cobertura del predio está cargada, del **piso de la banda medida** de las
   * clases pastoreables —cortes de pasto publicados de sitios con la misma
   * clase de ESA WorldCover—; si no, de la escalera por lluvia anual, que no
   * tiene fuente. El campo sigue editable y el usuario sigue mandando.
   */
  const forrajeDelPredio = useMemo(() => {
    if (!cobertura || cobertura.length === 0) return null;
    const items: ItemCobertura[] = cobertura
      .map(c => ({ clase: CLASES_WC[c.valor], pct: c.pct }))
      .filter((it): it is ItemCobertura => it.clase !== undefined);
    const banda = forrajePorCobertura(items);
    return banda ? forrajeDeCobertura(banda) : null;
  }, [cobertura]);
  const forrajeSugerido = forrajeDelPredio
    ? forrajeDelPredio.ef_kg_ha
    : datosClima ? forrajePorLluvia(datosClima.precip_anual_mm) : 3000;
  // El uso admisible sale de la banda de lluvia del predio (etapa A), no del
  // 50 % de «take half, leave half», que su propia fuente limita al pastizal
  // húmedo. Es el mismo número que usa la receptividad: una sola fuente.
  const banda = datosClima ? bandaUso(datosClima.precip_anual_mm) : null;
  const eficSugerida = banda ? Math.round(banda.inicial * 100) : 50;
  // Lo que no es tierra de pastoreo se resta en hectáreas; lo que el ganado no
  // usa igual —pendiente, distancia— es un factor y vive en la pestaña Producción.
  const noPast = useMemo(() => noPastoreable(cobertura), [cobertura]);
  const haPastoreables = useMemo(
    () => (areaHa > 0 ? Math.round(areaHa * (1 - noPast.fraccion) * 10) / 10 : 0),
    [areaHa, noPast.fraccion],
  );

  const diag = useMemo(() => diagnosticoPastura(datosClima?.meses ?? null), [datosClima]);
  const tipoSugerido: TipoPastura =
    diag?.sugerencia === 'tropical' ? 'tropical'
    : diag?.sugerencia === 'templada' ? 'templada'
    : 'templada';

  const [area,     setArea]     = useState(inicial?.area ?? (haPastoreables > 0 ? haPastoreables : 50));
  const [animales, setAnimales] = useState(inicial?.animales ?? 30);
  const [peso,     setPeso]     = useState(inicial?.peso ?? 400);
  const [consumo,  setConsumo]  = useState(inicial?.consumo ?? 2.8);
  const [forraje,  setForraje]  = useState(inicial?.forraje ?? forrajeSugerido);
  const [efic,     setEfic]     = useState(inicial?.efic ?? eficSugerida);
  const [ocup,     setOcup]     = useState(inicial?.ocup ?? 2);
  const [tipo,     setTipo]     = useState<TipoPastura>(inicial?.tipo ?? tipoSugerido);
  const [grupos,   setGrupos]   = useState(inicial?.grupos ?? 1);

  // Fase 4: área a subdividir (todo el predio o una parcela dibujada) + caminos de acceso.
  const [areaSel,      setAreaSel]      = useState<string>('predio');
  const [ultimoLayout, setUltimoLayout] = useState<PotrerosLayout | null>(null);
  const [trazando,     setTrazando]     = useState(false);
  const [caminosMsg,   setCaminosMsg]   = useState<{ ok: boolean; msg: string } | null>(null);

  // Los autocompletados (área, forraje, uso admisible, tipo de pastura) sólo
  // corren en un panel nuevo; con datos guardados mandan ellos y no se pisan.
  const autoLlenar = useRef(inicial == null);
  useEffect(() => { if (autoLlenar.current && haPastoreables > 0) setArea(haPastoreables); }, [haPastoreables]);
  useEffect(() => { if (autoLlenar.current) setForraje(forrajeSugerido); }, [forrajeSugerido]);
  useEffect(() => { if (autoLlenar.current) setEfic(eficSugerida); }, [eficSugerida]);
  useEffect(() => { if (autoLlenar.current) setTipo(tipoSugerido); }, [tipoSugerido]);

  useEffect(() => { onInputs?.({ area, animales, peso, consumo, forraje, efic, ocup, tipo, grupos }); },
    [area, animales, peso, consumo, forraje, efic, ocup, tipo, grupos, onInputs]);

  // El calendario, con las estaciones del hemisferio del predio.
  const calendario = useMemo<TemporadaManejo[]>(() => {
    if (!datosClima) return [];
    return calendarioRotacion({
      meses: datosClima.meses, lat: datosClima.lat, tipo,
      parcelas: Math.max(grupos + 1, 2), grupos,
    });
  }, [datosClima, tipo, grupos]);

  // Las parcelas las dimensiona la temporada más lenta: el descanso más largo.
  const descansoLargo = useMemo(() => {
    const porClima = calendario.length > 0 ? Math.max(...calendario.map(c => c.descanso_objetivo_d)) : 0;
    return porClima > 0 ? porClima : Math.max(descansoObjetivo(tipo, false), descansoObjetivo(tipo, true));
  }, [calendario, tipo]);

  const descansoCorto = useMemo(() => {
    const porClima = calendario.length > 0 ? Math.min(...calendario.map(c => c.descanso_objetivo_d)) : 0;
    return porClima > 0 ? porClima : Math.min(descansoObjetivo(tipo, false), descansoObjetivo(tipo, true));
  }, [calendario, tipo]);

  const res: ResultadoPastoreo | null = useMemo(() => calcularPastoreo({
    area_ha: area, n_animales: animales, peso_prom_kg: peso, consumo_pct_peso: consumo,
    prod_forraje_kg_ha: forraje, eficiencia: efic / 100, dias_ocupacion: ocup,
    descanso_objetivo_d: descansoLargo, grupos,
  }), [area, animales, peso, consumo, forraje, efic, ocup, descansoLargo, grupos]);

  const menu = useMemo(() => menuDeManejos({
    ha_pastoreables: area, descanso_objetivo_d: descansoLargo, grupos,
  }), [area, descansoLargo, grupos]);

  const etapas = useMemo(() => res ? etapasIntensificacion({
    ha_pastoreables: area, parcelas_objetivo: res.n_potreros, ocupacion_d: ocup, grupos,
  }) : [], [res, area, ocup, grupos]);

  const fusible = useMemo(() => res ? fusibleSequia({
    parcelas_total: res.n_potreros, descanso_rapido_d: descansoCorto,
    ocupacion_d: ocup, ha_pastoreables: area, grupos,
  }) : null, [res, descansoCorto, ocup, area, grupos]);

  const balColor = !res ? 'ink' : res.balance_pct >= 130 ? 'verde' : res.balance_pct >= 100 ? 'amarillo' : 'rojo';
  const alturas = ALTURAS_PASTOREO;
  const remanente = remanente_cm(tipo);

  return (
    <div className="space-y-4">
      <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide">
        {t('Pastoreo rotativo')}
      </p>

      {/* ── Lo primero, porque es lo que dice la literatura ── */}
      <p className="text-[10px] text-ink-700/60 leading-relaxed bg-bone-50 rounded-lg px-2.5 py-2 border border-bone-200">
        {tr('Antes de gastar en alambre: los estudios de pastizal de larga duración encontraron que *acertarle a la carga rinde más que rotar*. La rotación resuelve otras cosas —el parejo del pastoreo y la calidad de la dieta— pero si hay plata para una sola, va a ajustar la carga.',
          undefined, texto => <b>{texto}</b>)}{' '}
        {tr('Eso se hace en *{donde}*.', { donde: t('Producción → Ganadería') },
          texto => <span className="text-moss-700">{texto}</span>)}
      </p>

      {/* ── Qué pastura es ── */}
      <div className="bg-white rounded-xl border border-bone-200 p-2.5 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[10px] font-semibold text-ink-700">{t('Qué pastura tenés')}</p>
          <div className="flex rounded-md overflow-hidden border border-bone-200">
            {(['templada', 'tropical', 'leguminosa'] as const).map(v => (
              <button key={v} onClick={() => { autoLlenar.current = false; setTipo(v); }}
                className={`px-1.5 py-0.5 text-[9px] font-medium transition-colors ${
                  tipo === v ? 'bg-moss-700 text-bone-50' : 'bg-white text-ink-700/60 hover:bg-bone-50'
                }`}>
                {t(ROTULO_PASTURA[v])}
              </button>
            ))}
          </div>
        </div>
        <p className="text-[9px] text-ink-700/55 leading-relaxed">
          {tr('Es la decisión que más mueve de esta pestaña, porque *las templadas y las tropicales piden lo contrario*: la templada necesita más descanso con calor —se frena— y la tropical menos, porque el calor es cuando crece. Un calendario copiado de un campo con una y aplicado a la otra queda exactamente al revés.',
            undefined, texto => <b>{texto}</b>)}
        </p>
        <p className="text-[9px] text-ink-700/55 leading-relaxed">
          {t('Vos tenés: {ejemplos}. Descanso de {fresco} días con tiempo fresco y {caluroso} con calor.', {
            ejemplos: t(pastura(tipo).ejemplos),
            fresco:   rangoDeDias(pastura(tipo).fresco_d),
            caluroso: rangoDeDias(pastura(tipo).caluroso_d),
          })}
        </p>
        {diag && (
          <div className="border-t border-bone-100 pt-1.5 space-y-0.5">
            <p className="text-[9px] text-moss-700 leading-relaxed">
              {tr('Por el clima de este punto, acequia sugiere *{pastura}*: de los {meses} meses con lluvia suficiente para crecer, {calurosos} llegan a los 22 °C a los que las gramíneas tropicales le ganan a las templadas.', {
                pastura:   t(ROTULO_PASTURA[diag.sugerencia]),
                meses:     diag.meses_crecimiento,
                calurosos: diag.meses_c4,
              }, texto => <b>{texto}</b>)}
            </p>
            {diag.cautelas.map((c, i) => (
              <p key={i} className="text-[9px] text-clay-700/80 leading-relaxed flex gap-1">
                <span className="shrink-0">·</span><span>{oracion(c)}</span>
              </p>
            ))}
          </div>
        )}
      </div>

      {/* Parámetros */}
      <div className="bg-white rounded-xl border border-bone-200 p-3 grid grid-cols-2 gap-2.5">
        <Campo label={t('Superficie de pastoreo (ha)')}><Num v={area} set={n => { autoLlenar.current = false; setArea(n); }} step={1} /></Campo>
        <Campo label={t('Animales')}><Num v={animales} set={setAnimales} step={5} /></Campo>
        <Campo label={t('Peso prom. (kg)')}><Num v={peso} set={setPeso} step={20} /></Campo>
        <Campo label={t('Consumo (% peso)')}><Num v={consumo} set={setConsumo} step={0.1} max={100} /></Campo>
        <Campo label={t('Forraje (kg MS/ha·año)')}><Num v={forraje} set={n => { autoLlenar.current = false; setForraje(n); }} step={250} /></Campo>
        <Campo label={t('Uso admisible (%)')}><Num v={efic} set={n => { autoLlenar.current = false; setEfic(n); }} step={5} max={100} /></Campo>
        <Campo label={t('Ocupación (días)')}><Num v={ocup} set={setOcup} step={1} /></Campo>
        <Campo label={t('Rodeos en la secuencia')}><Num v={grupos} set={setGrupos} step={1} /></Campo>
      </div>

      {/* El forraje medido del propio campo, que es lo que reemplaza a la escalera */}
      <CorteDeForrajeBloque
        datosSuelo={datosSuelo}
        forrajeActual={forraje}
        onForraje={n => { autoLlenar.current = false; setForraje(n); }}
        onIrASuelo={() => onIrASuelo?.()}
      />

      {noPast.exclusiones.length > 0 && (
        <p className="text-[9px] text-ink-700/55 leading-relaxed">
          {t('Del plano salen {pct} % que no es tierra de pastoreo ({cuales}), así que la superficie arranca en {ha} ha y no en {total}.', {
            pct:    Math.round(noPast.fraccion * 100),
            cuales: noPast.exclusiones
              .map(e => t('{clase} {pct} %', { clase: t(e.nombre).toLowerCase(), pct: e.pct }))
              .join(', '),
            ha:    formatearNumero(haPastoreables, locale),
            total: formatearNumero(areaHa, locale),
          })}
        </p>
      )}
      {banda && (
        <p className="text-[9px] text-ink-700/55 leading-relaxed">
          {t('El uso admisible del {pct} % sale de la banda «{banda}» de este predio. La regla de cosechar la mitad vale, dice su propia fuente, sólo para pastizal húmedo y de anuales.', {
            pct: eficSugerida, banda: t(banda.nombre).toLowerCase(),
          })}
        </p>
      )}
      {!datosClima && (
        <p className="text-[10px] text-ink-700/55 flex gap-1.5">
          <TriangleAlert className="w-3.5 h-3.5 shrink-0 text-sun-500" />
          {tr('Cargá el *clima* para que el descanso, el uso admisible y el tipo de pastura salgan de este punto. Mientras, editalos a mano.',
            undefined,
            texto => <button onClick={onIrAClima} className="underline text-moss-700">{texto}</button>)}
        </p>
      )}

      {res && (
        <>
          {/* Balance + carga */}
          <div className="grid grid-cols-2 gap-2">
            <Stat label={t('Balance forrajero')} value={`${formatearNumero(res.balance_pct, locale)}%`} color={balColor}
              sub={res.balance_pct >= 100 ? t('oferta cubre demanda') : t('sobrepastoreo')} />
            <Stat label={t('Carga instantánea')} value={`${formatearNumero(res.carga_ins_ev_ha, locale)} EV/ha`} sub={t('en la parcela ocupada')} />
            <Stat label={t('Parcelas')} value={String(res.n_potreros)} color="moss" sub={t('descanso {dias} d', { dias: res.descanso_logrado_d })} />
            <Stat label={t('Cada una')} value={`${formatearNumero(res.area_potrero_ha, locale)} ha`} sub={`${res.grilla.filas} × ${res.grilla.columnas}`} />
          </div>

          {/* ── El calendario ── */}
          {calendario.length > 0 && (
            <div className="bg-white rounded-xl border border-bone-200 p-3 space-y-2">
              <p className="text-xs font-medium text-ink-700">{t('El año de esta pastura')}</p>
              <div className="grid grid-cols-4 gap-1.5 text-center">
                {calendario.map(temporada => (
                  <div key={temporada.nombre} className={`rounded-lg p-1.5 ${temporada.caluroso ? 'bg-sun-300/20' : 'bg-bone-50'}`}>
                    {/* El nombre de la temporada sale de `lib/pastoreo.ts`. */}
                    <p className="text-[9px] text-ink-700/60">{t(temporada.nombre)}</p>
                    <p className="font-mono text-xs font-bold text-moss-700">{temporada.descanso_objetivo_d} d</p>
                    <p className="text-[8px] text-ink-700/50">{t('descanso')}</p>
                    <p className={`text-[8px] mt-0.5 ${temporada.excede_rebrote ? 'text-clay-700 font-semibold' : 'text-ink-700/50'}`}>
                      {t('tope {dias} d', { dias: temporada.tope_rebrote_d })}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-[9px] text-ink-700/55 leading-relaxed">
                {tr('*Lo que nadie espera: el tope de días en la parcela es más corto cuando el pasto crece más rápido.* En plena temporada de crecimiento la planta vuelve a tener hoja a los cuatro días, y si el rodeo todavía está ahí se la come por segunda vez antes de que haya rearmado nada. Eso —comerla corta y comerle el rebrote— es lo único que la fuente llama forma segura de matar una pastura.',
                  undefined, texto => <b>{texto}</b>)}
              </p>
              <p className="text-[9px] text-ink-700/50 leading-relaxed">
                {t('Las parcelas se dimensionan con el descanso más largo del año ({dias} días), que es la temporada más lenta. Las temporadas en amarillo son las que pasan los 22 °C.', {
                  dias: descansoLargo,
                })}
              </p>
            </div>
          )}

          {/* ── El menú ── */}
          {menu.length > 0 && (
            <div className="bg-white rounded-xl border border-bone-200 p-3 space-y-2">
              <p className="text-xs font-medium text-ink-700">{t('El menú: todos cumplen, cuestan distinto')}</p>
              <div className="space-y-1">
                {menu.map(m => (
                  <FilaManejo key={m.ocupacion_d} m={m} elegido={m.ocupacion_d === ocup}
                    onElegir={() => setOcup(m.ocupacion_d)} />
                ))}
              </div>
              <p className="text-[9px] text-ink-700/55 leading-relaxed">
                {t('No hay una opción correcta: todas dan el mismo descanso. Lo que cambia es cuánto alambre, cuántos puntos de agua y cuántas veces al año hay que ir a abrir un portón. Arriba del menú no hay nada: pasar el tope de rebrote no es una opción más agresiva, es daño.')}
              </p>
            </div>
          )}

          {/* ── Las etapas ── */}
          {etapas.length > 1 && (
            <div className="bg-white rounded-xl border border-bone-200 p-3 space-y-2">
              <p className="text-xs font-medium text-ink-700">{t('No hace falta hacerlo todo de una')}</p>
              {etapas.map((e, i) => (
                <div key={e.parcelas} className="flex items-start gap-2">
                  <span className="shrink-0 w-4 h-4 rounded-full bg-moss-700 text-bone-50 text-[8px] font-bold flex items-center justify-center mt-0.5">{i + 1}</span>
                  <div className="min-w-0">
                    <p className="text-[10px] text-ink-900">
                      {tr('*{parcelas} parcelas* · descanso de {dias} días · {alambre} m de alambre', {
                        parcelas: e.parcelas, dias: e.descanso_d,
                        alambre: formatearNumero(e.alambre_m, locale),
                      }, texto => <b>{texto}</b>)}
                    </p>
                    <p className="text-[9px] text-ink-700/55 leading-relaxed">{t(e.nota)}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ── El fusible del año seco ── */}
          {fusible && (
            <div className="bg-white rounded-xl border border-bone-200 p-3 space-y-2">
              <p className="text-xs font-medium text-ink-700">{t('El fusible del año seco')}</p>
              {fusible.parcelas_sobrantes > 0 ? (
                <p className="text-[10px] text-ink-700/70 leading-relaxed">
                  {tr('En la temporada de crecimiento rápido la rotación sólo necesita *{enUso} de las {total} parcelas* para cubrir un descanso de {dias} días. Las otras {sobrantes} —{ha} ha, un {pct} %— no sobran: *ésas son el heno*, y vuelven a la rotación cuando el crecimiento cae. Es el mismo potrero cumpliendo dos funciones según la época.', {
                    enUso:     fusible.parcelas_en_uso,
                    total:     res.n_potreros,
                    dias:      descansoCorto,
                    sobrantes: fusible.parcelas_sobrantes,
                    ha:        formatearNumero(fusible.ha_sobrantes, locale),
                    pct:       fusible.pct_sobrante,
                  }, texto => <b>{texto}</b>)}
                </p>
              ) : (
                <p className="text-[10px] text-clay-700 leading-relaxed">
                  {t('Con este manejo no sobra ninguna parcela ni en la temporada más rápida: no hay de dónde sacar heno ni con qué amortiguar un año seco. Es señal de carga ajustada.')}
                </p>
              )}
              <p className="text-[9px] text-ink-700/55 leading-relaxed">
                {t('La otra mitad del fusible no es superficie, es carga, y tiene números: el uso conservador del forraje —{uso} %— resigna del {resignaDesde} al {resignaHasta} % de la ganancia en años normales y devuelve del {ganaDesde} al {ganaHasta} % más en una sequía severa. Se paga poco todos los años y se cobra mucho el año que importa.', {
                  uso:          fusible.uso_conservador_pct,
                  resignaDesde: fusible.resigna_pct[0],
                  resignaHasta: fusible.resigna_pct[1],
                  ganaDesde:    fusible.gana_en_sequia_pct[0],
                  ganaHasta:    fusible.gana_en_sequia_pct[1],
                })}
              </p>
            </div>
          )}

          {/* ── Las alturas, que es lo único que se mide ── */}
          <div className="bg-white rounded-xl border border-bone-200 p-3 space-y-2">
            <p className="text-xs font-medium text-ink-700 flex items-center gap-1.5">
              <Ruler className="w-3 h-3" /> {t('Con qué se mide de verdad')}
            </p>
            <p className="text-[10px] text-ink-700/70 leading-relaxed">
              {tr('El descanso en días es una estimación; *la altura es una medición*. La fuente lo pone en una frase: movelo según el pasto y no según el calendario. Entrá y salí con estas alturas y el calendario se acomoda solo.',
                undefined, texto => <b>{texto}</b>)}
            </p>
            <div className="space-y-0.5">
              {alturas.map(a => (
                <div key={a.grupo} className="flex items-baseline justify-between gap-2 text-[9px]">
                  <span className="text-ink-700/70 min-w-0 truncate">{t(a.grupo)}</span>
                  <span className="font-mono shrink-0 text-ink-900">
                    {formatearNumero(a.entrar_cm[0], locale)}–{formatearNumero(a.entrar_cm[1], locale)} → {formatearNumero(a.salir_cm[0], locale)}
                    {a.salir_cm[1] !== a.salir_cm[0] ? `–${formatearNumero(a.salir_cm[1], locale)}` : ''} cm
                  </span>
                </div>
              ))}
            </div>
            <p className="text-[9px] text-ink-700/55 leading-relaxed">
              {tr('La altura de salida es el fusible: comerla más abajo no ahorra superficie, *alarga el descanso*. En tu pastura dejá {cm} cm de hoja en pie.', {
                cm: remanente[1] === remanente[0] ? remanente[0] : `${formatearNumero(remanente[0], locale)}–${formatearNumero(remanente[1], locale)}`,
              })}
            </p>
          </div>

          {/* Infraestructura */}
          <div className="grid grid-cols-3 gap-2">
            <Stat label={t('Alambrado')} value={`${formatearNumero(res.alambrado_m, locale)} m`} sub={t('subdivisión')} icon="fence" />
            <Stat label={t('Forma')} value={`${formatearDecimales(res.grilla.relacion, 1, locale)} : 1`}
              sub={res.grilla.relacion > RELACION_MAX ? t('pasa el tope') : t('largo / ancho')} icon="fence" />
            <Stat label={t('Puntos de agua')} value={String(res.bebederos)} sub={t('radio {metros} m', { metros: AGUA_INTENSIVA_M })} icon="water" />
          </div>
          <p className="text-[9px] text-ink-700/50 leading-relaxed">
            {tr('La grilla más cuadrada no es sólo prolija: gasta menos alambre y se pastorea más pareja. Tanto que *dieciséis parcelas cuadradas pueden salir más baratas que doce en tiras* —un cuadrado tiene menos perímetro que un rectángulo de la misma superficie—. El agua se cuenta con un radio de {radio} m, que es el criterio del pastoreo manejado; los 1,6 km de la pestaña Producción contestan otra pregunta —si la hectárea cuenta para la carga— y por eso no se contradicen. Un bebedero en un cruce de alambres sirve a las cuatro parcelas que se tocan.', {
              radio: AGUA_INTENSIVA_M,
            }, texto => <b>{texto}</b>)}
          </p>

          {/* El equipo que sostiene ese alambre: ver
              `components/ElectrificadorBloque.tsx`. */}
          <ElectrificadorBloque alambrado_m={res.alambrado_m} />

          {/* Dibujar sobre el mapa */}
          {onDibujar && mojones.length >= 3 && (
            <div className="space-y-2">
              {parcelas.length > 0 && (
                <label className="block">
                  <span className="text-[10px] text-ink-700/60 block mb-0.5">{t('Área a subdividir')}</span>
                  <select
                    value={areaSel}
                    onChange={e => setAreaSel(e.target.value)}
                    className="w-full text-[11px] rounded-lg border border-bone-200 px-2 py-1.5 bg-white cursor-pointer">
                    <option value="predio">{t('Todo el predio')}</option>
                    {parcelas.map(p => <option key={p.id} value={p.id}>{p.nombre}</option>)}
                  </select>
                </label>
              )}

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    const sel = areaSel === 'predio' ? null : parcelas.find(p => p.id === areaSel);
                    const verts = sel ? sel.vertices : mojones;
                    const layout = subdividirPotreros(verts, res.n_potreros, res.bebederos, AGUA_INTENSIVA_M);
                    setUltimoLayout(layout);
                    setCaminosMsg(null);
                    onDibujar(layout);
                  }}
                  className="flex-1 flex items-center justify-center gap-1.5 text-[11px] font-medium bg-moss-700 text-bone-50 rounded-lg px-3 py-2 hover:bg-moss-800 transition-colors">
                  <Grid3x3 className="w-3.5 h-3.5" />
                  {tieneDibujo ? t('Redibujar parcelas') : t('Dibujar parcelas en el mapa')}
                </button>
                {tieneDibujo && (
                  <button
                    onClick={() => { onDibujar(null); setUltimoLayout(null); setCaminosMsg(null); }}
                    className="flex items-center justify-center gap-1 text-[11px] text-clay-700 bg-clay-100 border border-clay-200 rounded-lg px-3 py-2 hover:bg-clay-200 transition-colors">
                    <Eraser className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <p className="text-[9px] text-ink-700/50 leading-relaxed">
                {areaSel === 'predio'
                  ? t('Divide el predio en {parcelas} parcelas de superficie parecida.', { parcelas: res.n_potreros })
                  : t('Divide la parcela elegida en {parcelas} parcelas de superficie parecida.', { parcelas: res.n_potreros })}{' '}
                {tr('*Y acá hay algo que el dibujo no puede hacer todavía:* lo que conviene igualar no es la superficie sino la comida —la parcela de bajo dulce tiene que llevar menos hectáreas que la de loma arenosa para dar lo mismo—. Para repartir así hace falta producción de forraje por ambiente, que es el número que a acequia le falta. El esquema es orientativo: corregí a ojo con lo que sabés de tu campo.',
                  undefined, texto => <b>{texto}</b>)}
              </p>

              {onCaminosAcceso && tieneDibujo && ultimoLayout && (
                <button
                  onClick={async () => {
                    if (trazando) return;
                    setTrazando(true); setCaminosMsg(null);
                    try { setCaminosMsg(await onCaminosAcceso(ultimoLayout)); }
                    catch { setCaminosMsg({ ok: false, msg: t('Error al trazar los caminos.') }); }
                    finally { setTrazando(false); }
                  }}
                  disabled={trazando}
                  className="w-full flex items-center justify-center gap-1.5 text-[11px] font-medium bg-orange-700 text-white rounded-lg px-3 py-2 hover:bg-orange-900 disabled:opacity-50 transition-colors">
                  {trazando ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Route className="w-3.5 h-3.5" />}
                  {trazando ? t('Trazando caminos…') : t('Trazar caminos de acceso (por lomas)')}
                </button>
              )}
              {caminosMsg && (
                <p className={`text-[10px] leading-tight rounded-lg px-2 py-1.5 ${caminosMsg.ok ? 'bg-moss-50 text-moss-800 border border-moss-200' : 'bg-clay-50 text-clay-700 border border-clay-200'}`}>
                  {caminosMsg.msg}
                </p>
              )}
            </div>
          )}

          {/* Advertencias */}
          <div className={`rounded-xl border p-3 space-y-1.5 ${res.balance_pct < 100 ? 'bg-clay-100 border-clay-200' : 'bg-moss-50 border-moss-200'}`}>
            {res.advertencias.map((a, i) => (
              <p key={i} className={`text-[11px] flex gap-1.5 ${res.balance_pct < 100 ? 'text-clay-700' : 'text-moss-700'}`}>
                <span className="shrink-0 mt-0.5">→</span>{oracion(a)}
              </p>
            ))}
          </div>

          <details className="text-[9px]">
            <summary className="cursor-pointer select-none text-ink-700/45 hover:text-ink-700/70">{t('de dónde salen estos números')}</summary>
            <div className="pt-1 space-y-1 text-ink-700/55 leading-relaxed">
              <p>
                <b>{t('Parcelas, descanso, tope de rebrote y alturas:')}</b> {FUENTE_A3529}{' '}
                {t('De ahí sale la cuenta —parcelas = descanso ÷ ocupación + rodeos en la secuencia—, los rangos de descanso por tipo de pastura, los cuatro y diez días de rebrote, la tabla 7 de alturas y la regla de igualar las parcelas por comida y no por superficie.')}
              </p>
              <p>
                <b>{t('El tope de {dias} días, la forma y el alambre:', { dias: TOPE_CONDUCTA_D })}</b> {FUENTE_GERRISH}{' '}
                {t('El rodeo arma querencia a los tres días y la repite en las vueltas siguientes; la parcela larga se come por el frente; el cuadrado gasta menos alambre.')}
              </p>
              <p>
                <b>{t('El trazado y la distancia al agua:')}</b> {FUENTE_ILLINOIS}{' '}
                {t('El agua a menos de 800 pies y las parcelas lo más cuadradas posible, entre otros doce principios.')}
              </p>
              <p>
                <b>{t('Que la carga importa más que la rotación, y el fusible del año seco:')}</b>
                {' '}{FUENTE_HOLECHEK_99}
              </p>
              <p>
                <b>{t('Qué pastura sugiere el clima:')}</b> {FUENTE_COLLATZ}{' '}
                {t('Un mes favorece a las gramíneas tropicales cuando su media llega a 22 °C y llueven 25 mm o más. El rango de validez —y que la temperatura de cruce se mueve con el CO2 de la atmósfera— sale de')}
                {' '}{FUENTE_FOX}
              </p>
              <p>
                <b>{t('Lo que falta y conviene saber:')}</b>{' '}
                {t('la producción de forraje por hectárea es una escalera por lluvia sin fuente, y multiplica el balance de arriba. Está marcada como sugerencia editable por eso. El tope de ocupación interpolado entre los cuatro y los diez días es un puente de acequia entre dos párrafos de A3529: lo publicado son los extremos.')}
              </p>
            </div>
          </details>
        </>
      )}
    </div>
  );
}

// ─── Internos ─────────────────────────────────────────────────────────────────

function FilaManejo({ m, elegido, onElegir }: { m: Manejo; elegido: boolean; onElegir: () => void }) {
  const locale = useLocale();
  const t = useTextos();
  const oracion = useOracion();
  const EXIGENCIA: Record<Manejo['exigencia'], string> = {
    alta: t('todos los días'), media: t('cada pocos días'), baja: t('una vez por semana'),
  };
  return (
    <button onClick={onElegir}
      className={`w-full text-left rounded-lg border px-2 py-1.5 transition-colors ${
        elegido ? 'bg-moss-50 border-moss-200' : 'bg-bone-50 border-bone-200 hover:border-moss-200'
      }`}>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-[10px] font-semibold text-ink-900">
          {m.ocupacion_d === 1
            ? t('{dias} día · {parcelas} parcelas', { dias: m.ocupacion_d, parcelas: m.parcelas })
            : t('{dias} días · {parcelas} parcelas', { dias: m.ocupacion_d, parcelas: m.parcelas })}
        </span>
        <span className="font-mono text-[9px] text-ink-700/60 shrink-0">
          {formatearNumero(m.ha_parcela, locale)} ha · {formatearNumero(m.alambre_m, locale)} m
        </span>
      </div>
      <p className="text-[9px] text-ink-700/55">
        {m.grilla.filas} × {m.grilla.columnas} ·{' '}
        {m.bebederos === 1
          ? t('1 punto de agua · mover {cuando}', { cuando: EXIGENCIA[m.exigencia] })
          : t('{n} puntos de agua · mover {cuando}', { n: m.bebederos, cuando: EXIGENCIA[m.exigencia] })}
      </p>
      {m.avisos.map((a, i) => (
        <p key={i} className="text-[9px] text-clay-700/80 leading-relaxed mt-0.5">· {oracion(a)}</p>
      ))}
    </button>
  );
}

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

function Stat({ label, value, sub, color, icon }: {
  label: string; value: string; sub?: string;
  color?: 'verde' | 'amarillo' | 'rojo' | 'moss' | 'ink'; icon?: 'fence' | 'water';
}) {
  const cls =
    color === 'verde' ? 'bg-moss-50 border-moss-200 text-moss-700' :
    color === 'amarillo' ? 'bg-sun-300/20 border-sun-300 text-clay-700' :
    color === 'rojo' ? 'bg-clay-100 border-clay-200 text-clay-700' :
    color === 'moss' ? 'bg-moss-700 border-moss-700 text-bone-50' :
    'bg-white border-bone-200 text-ink-900';
  const Ico = icon === 'fence' ? Fence : icon === 'water' ? Droplet : null;
  return (
    <div className={`rounded-xl border p-2.5 ${cls}`}>
      <p className="text-[10px] opacity-70 mb-0.5 flex items-center gap-1">
        {Ico ? <Ico className="w-2.5 h-2.5" /> : <span className="text-[10px] leading-none">🐄</span>}
        {label}
      </p>
      <p className="font-mono text-sm font-bold leading-tight">{value}</p>
      {sub && <p className="text-[9px] opacity-70 mt-0.5">{sub}</p>}
    </div>
  );
}

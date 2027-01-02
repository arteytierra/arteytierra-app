'use client';

import { formatearHasta, formatearNumero } from '@arteytierra/i18n/numeros';
import { useState, useMemo } from 'react';
import { Cloud, Droplets, Wheat } from 'lucide-react';
import {
  CULTIVOS_KC, calcularBalanceProductivo,
  calcularReceptividad, forrajeDeCobertura, EV_MCAL_EM_DIA,
} from '@/lib/produccion';
import {
  forrajePorCobertura, CLASES_WC, type ItemCobertura,
} from '@/lib/cobertura';
import type { DatosClima } from '@/lib/clima';
import { MESES } from '@/lib/clima';
import type { Mojon } from '@/lib/types';
import {
  perfilRodeo, aguaHacienda_l_dia, demandaMensual_m3, cabezasTotal, evTotal,
  evPorCabeza, nuevoLote, type Rodeo,
} from '@/lib/rodeo';
import {
  distribucionPendiente, distribucionAguaCuadrado, noPastoreable, superficieEfectiva,
  modulacion, areaMaxima_ha, rodeoMaximoPorAgua,
  FUENTE_HOLECHEK, FUENTE_B829, FUENTE_GPS, MILLA_M,
  type AguaEn, type SuperficieEfectiva, type Modulacion,
} from '@/lib/modulacion';
import type { GrillaElevacion } from '@/lib/grillaElevacion';
import { RodeoEditor } from './mapa/RodeoEditor';
import { SombraGanadoBloque } from './SombraGanadoBloque';
import { EntradaNumero } from './EntradaNumero';
import { useLocale, useOracion, useTextos, useTextosRicos } from '@/lib/contextoIdioma';

interface Props {
  datosClima:  DatosClima | null;
  mojones:     Mojon[];
  areaHa:      number;
  onIrAClima:  () => void;
  /** Rodeo compartido con Represa: lo que se cambia acá se ve allá, y al revés. */
  rodeo:       Rodeo;
  onRodeo:     (r: Rodeo) => void;
  /** Relieve del predio: de acá sale el reparto por bandas de pendiente. */
  grilla?:     GrillaElevacion | null;
  /** Cobertura por clase: de acá sale lo que no es tierra de pastoreo. */
  cobertura?:  Array<{ valor: number; nombre: string; pct: number }> | null;
  /** Al balance de agua, que es donde esta demanda se cruza con la reserva. */
  onIrABalance?: () => void;
}

export function ProduccionPanel({ datosClima, mojones, areaHa, onIrAClima, rodeo, onRodeo, grilla, cobertura, onIrABalance }: Props) {
  const locale = useLocale();
  const t  = useTextos();
  const tr = useTextosRicos();
  const oracion = useOracion();
  const [tab,       setTab]       = useState<'balance' | 'ganaderia'>('balance');
  const [cultivoId, setCultivoId] = useState('huerta');
  const [areaCult,  setAreaCult]  = useState(areaHa > 0 ? Math.round(areaHa * 10) / 10 : 1);

  const cultivo  = CULTIVOS_KC.find(c => c.id === cultivoId) ?? CULTIVOS_KC[0]!;
  // Memoizado porque `perfilRodeo` devuelve un objeto nuevo cada vez y la
  // receptividad no tiene por qué recalcularse en cada render.
  /**
   * El mes de más calor, que es el que manda el agua. Tiene que ser el mismo
   * criterio que usa Represa: si una pestaña muestra el agua con la temperatura
   * y la otra con el valor declarado, el mismo rodeo tiene dos consumos distintos
   * según dónde lo mires, y eso es exactamente lo que esta capa vino a evitar.
   */
  const mesCaluroso = useMemo(() => {
    if (!datosClima) return null;
    let i = 0;
    for (let m = 1; m < 12; m++) if (datosClima.meses[m]!.tmean_c > datosClima.meses[i]!.tmean_c) i = m;
    return { mes: i, t: datosClima.meses[i]!.tmean_c };
  }, [datosClima]);

  const perfil = useMemo(() => perfilRodeo(rodeo, mesCaluroso?.t), [rodeo, mesCaluroso]);

  const balance = useMemo(
    () => datosClima ? calcularBalanceProductivo(datosClima.meses, cultivo, areaCult) : null,
    [datosClima, cultivo, areaCult],
  );

  // ── Etapa A: la superficie que el ganado realmente usa ──
  // Lo que el productor declara y la app no puede saber: cuántas aguadas hay,
  // dónde cae el agua dentro del potrero, cuánto entrega la cañería y si él se
  // pone un tope de cabezas por rodeo. Los defaults son los conservadores.
  const [aguadas,        setAguadas]        = useState(1);
  const [aguaEn,         setAguaEn]         = useState<AguaEn>('centro');
  const [caudalAguada,   setCaudalAguada]   = useState(0);
  const [rodeoManejable, setRodeoManejable] = useState(0);

  const distPend = useMemo(() => distribucionPendiente(grilla ?? null, mojones), [grilla, mojones]);
  const noPast   = useMemo(() => noPastoreable(cobertura ?? null), [cobertura]);

  /**
   * La cadena, en este orden y no en otro: se descuenta lo que no es campo, se
   * mira cuánta superficie le toca a cada aguada que HAY HOY, y de ahí sale el
   * ajuste por distancia. La receptividad tiene que reflejar el campo como está,
   * no como quedaría con el diseño puesto.
   */
  const superficie = useMemo(() => {
    const haBrutas = areaHa || areaCult;
    const haPast = haBrutas * (1 - noPast.fraccion);
    const porAguada = haPast / Math.max(1, aguadas);
    return superficieEfectiva({
      ha_brutas: haBrutas,
      noPastoreable: noPast,
      pendiente: distPend,
      agua: porAguada > 0 ? distribucionAguaCuadrado(porAguada, aguaEn) : null,
      aguadas,
    });
  }, [areaHa, areaCult, noPast, distPend, aguadas, aguaEn]);

  /**
   * El forraje medido de la cobertura del predio, que es lo que reemplaza a la
   * escalera por lluvia anual.
   *
   * La banda sale de los sitios con la misma clase de ESA WorldCover que tiene
   * el predio —cortes de pasto publicados— y se recalcula al mostrarla, no se
   * guarda: así un proyecto guardado antes también la recibe. Sin cobertura
   * cargada queda `null` y la receptividad cae a la escalera, avisando.
   */
  const forrajeMedido = useMemo(() => {
    if (!cobertura || cobertura.length === 0) return null;
    const items: ItemCobertura[] = cobertura
      .map(c => ({ clase: CLASES_WC[c.valor], pct: c.pct }))
      .filter((it): it is ItemCobertura => it.clase !== undefined);
    const banda = forrajePorCobertura(items);
    return banda ? forrajeDeCobertura(banda) : null;
  }, [cobertura]);

  const ganaderia = useMemo(
    () => datosClima
      ? calcularReceptividad(areaHa || areaCult, datosClima.precip_anual_mm, perfil, undefined, {
          ha_pastoreables: superficie.ha_pastoreables,
          factor_distribucion: superficie.factor,
          temp_media_c: datosClima.tmean_anual_c,
        }, forrajeMedido)
      : null,
    [datosClima, areaHa, areaCult, perfil, superficie, forrajeMedido],
  );

  const modul = useMemo(() => modulacion({
    ha_pastoreables: superficie.ha_pastoreables,
    cabezas: cabezasTotal(rodeo),
    caudal_l_min: caudalAguada > 0 ? caudalAguada : null,
    litros_cabeza_dia: perfil.agua_l_dia > 0 ? perfil.agua_l_dia : null,
    aguaEn,
    rodeoManejable: rodeoManejable > 0 ? rodeoManejable : null,
  }), [superficie, rodeo, caudalAguada, perfil, aguaEn, rodeoManejable]);

  if (!datosClima) {
    return (
      <div className="text-center py-8 px-4 space-y-3">
        <Wheat className="w-8 h-8 text-moss-700/40 mx-auto" />
        <p className="text-xs text-ink-700/60 leading-relaxed">
          {t('Necesitás cargar los datos climáticos para el módulo de producción.')}
        </p>
        <button onClick={onIrAClima} className="mx-auto flex items-center gap-1.5 px-4 py-2 bg-moss-700 hover:bg-moss-900 text-bone-50 rounded-lg text-xs font-medium transition-colors">
          <Cloud className="w-3.5 h-3.5" />{t('Ir a Clima')}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide">{t('Producción agropecuaria')}</p>

      {/* Sub-tabs */}
      <div className="flex gap-0.5 bg-bone-100 p-1 rounded-lg text-[10px]">
        {([['balance', t('Balance hídrico')], ['ganaderia', t('Ganadería')]] as const).map(([id, rotulo]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`flex-1 py-1 rounded font-semibold transition-colors ${tab === id ? 'bg-white text-moss-700 shadow-sm' : 'text-ink-700/60 hover:text-ink-700'}`}
          >{rotulo}</button>
        ))}
      </div>

      {/* ── 7.1 Balance hídrico productivo ── */}
      {tab === 'balance' && balance && (
        <div className="space-y-3">
          <div className="flex gap-2 flex-wrap">
            <select
              value={cultivoId}
              onChange={e => setCultivoId(e.target.value)}
              className="flex-1 min-w-0 text-[10px] border border-bone-200 rounded px-2 py-1 bg-white focus:outline-none focus:ring-1 focus:ring-moss-500"
            >
              {CULTIVOS_KC.map(c => <option key={c.id} value={c.id}>{t(c.nombre)} (Kc {formatearNumero(c.kc, locale)})</option>)}
            </select>
            <div className="flex items-center gap-1 border border-bone-200 rounded px-2 py-1">
              <span className="text-[9px] text-ink-700/75">{t('Área:')}</span>
              <EntradaNumero
                valor={areaCult} min={0.1} paso={0.1}
                alCambiar={n => setAreaCult(n || 1)}
                className="w-16 text-[10px] text-right focus:outline-none"
              />
              <span className="text-[9px] text-ink-700/75">ha</span>
            </div>
          </div>

          {/* Resumen */}
          <div className="grid grid-cols-2 gap-2">
            <Chip label={t('Déficit anual')} value={`${formatearNumero(balance.deficit_anual_mm, locale)} mm`} sub={t('{meses} meses con déficit', { meses: balance.meses_deficit })} color={balance.meses_deficit <= 3 ? 'verde' : balance.meses_deficit <= 6 ? 'amarillo' : 'rojo'} />
            <Chip label={t('Reservorio necesario')} value={`${formatearNumero(balance.reservorio_m3, locale)} m³`} sub={t('para {ha} ha de {cultivo}', { ha: areaCult, cultivo: t(cultivo.nombre) })} color={balance.reservorio_m3 > 0 ? 'amarillo' : 'verde'} />
          </div>

          {/* Gráfico de barras mensual */}
          <div className="bg-white rounded-xl border border-bone-200 p-3">
            <p className="text-[10px] font-medium text-ink-700 mb-2">{t('Lluvia vs ETc mensual')}</p>
            <div className="flex items-end gap-0.5 h-20">
              {balance.meses.map((m, i) => {
                const maxVal = Math.max(...balance.meses.map(x => Math.max(x.precip_mm, x.etc_mm)), 1);
                return (
                  <div key={i} className="flex-1 flex flex-col items-center gap-0.5" title={t('{mes}: Lluvia {lluvia} mm · ETc {etc} mm', {
                    mes: t(MESES[i] ?? ''), lluvia: m.precip_mm, etc: m.etc_mm,
                  })}>
                    <div className="w-full flex gap-px items-end" style={{ height: 60 }}>
                      <div className="flex-1 bg-water-400/60 rounded-t-sm" style={{ height: `${Math.round(m.precip_mm / maxVal * 56)}px` }} />
                      <div className={`flex-1 rounded-t-sm ${m.deficit_mm > 0 ? 'bg-clay-400/80' : 'bg-moss-400/60'}`} style={{ height: `${Math.round(m.etc_mm / maxVal * 56)}px` }} />
                    </div>
                    <span className="text-[7px] text-ink-700/40">{t(m.mes)[0]}</span>
                  </div>
                );
              })}
            </div>
            <div className="flex gap-3 mt-1 text-[9px] text-ink-700/75">
              <span className="flex items-center gap-1"><span className="w-2 h-2 bg-water-400/60 rounded-sm inline-block"/>{t('Lluvia')}</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 bg-moss-400/60 rounded-sm inline-block"/>{t('ETc (sin déficit)')}</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 bg-clay-400/80 rounded-sm inline-block"/>{t('ETc (déficit)')}</span>
            </div>
          </div>

          {/* Tabla mensual */}
          <div className="bg-white rounded-xl border border-bone-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-[9px] min-w-[300px]">
                <thead>
                  <tr className="bg-bone-50 border-b border-bone-200">
                    <th className="text-left px-2 py-1.5 text-ink-700/50 font-medium">{t('Mes')}</th>
                    <th className="text-right px-2 py-1.5 text-water-500 font-medium">{t('Lluvia')}</th>
                    <th className="text-right px-2 py-1.5 text-moss-600 font-medium">{t('ETc')}</th>
                    <th className="text-right px-2 py-1.5 text-clay-600 font-medium">{t('Déficit')}</th>
                    <th className="text-right px-2 py-1.5 text-ink-700/40 font-medium">{t('Vol. m³')}</th>
                  </tr>
                </thead>
                <tbody>
                  {balance.meses.map((m, i) => (
                    <tr key={i} className={`border-t border-bone-200/50 ${i % 2 === 0 ? '' : 'bg-bone-50/40'}`}>
                      <td className="px-2 py-1 font-medium text-ink-700">{t(m.mes)}</td>
                      <td className="px-2 py-1 text-right font-mono text-water-500">{formatearNumero(m.precip_mm, locale)}</td>
                      <td className="px-2 py-1 text-right font-mono text-moss-600">{formatearNumero(m.etc_mm, locale)}</td>
                      <td className={`px-2 py-1 text-right font-mono font-semibold ${m.deficit_mm > 0 ? 'text-clay-600' : 'text-ink-700/30'}`}>{m.deficit_mm > 0 ? formatearNumero(m.deficit_mm, locale) : '—'}</td>
                      <td className={`px-2 py-1 text-right font-mono ${m.volumen_deficit_m3 > 0 ? 'text-clay-600' : 'text-ink-700/30'}`}>{m.volumen_deficit_m3 > 0 ? formatearNumero(m.volumen_deficit_m3, locale) : '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="px-3 py-1.5 text-[8px] text-ink-700/75 italic">{t('ETc = ETP × Kc {kc} (FAO-56 simplificado). Valores promedio históricos NASA POWER.', { kc: cultivo.kc })}</p>
          </div>
        </div>
      )}

      {/* ── 7.3 Receptividad ganadera ── */}
      {tab === 'ganaderia' && ganaderia && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <Chip
              label={t('Prod. forrajera')}
              value={`${formatearNumero(ganaderia.ef_kg_ha, locale)} kg/ha`}
              sub={ganaderia.forraje.origen === 'cobertura_medida'
                ? t('kg MS/ha·año — piso de la banda medida, techo {techo}', {
                  techo: formatearNumero(ganaderia.forraje.max_kg_ha!, locale),
                })
                : t('kg MS/ha·año — escalera por lluvia, sin fuente')}
              color={ganaderia.forraje.origen === 'cobertura_medida' ? 'neutro' : 'amarillo'}
            />
            <Chip label={t('Aguanta el pasto')} value={`${formatearNumero(ganaderia.carga_ev, locale)} EV`} sub={t('{min}–{max} según la calidad del forraje', {
              min: ganaderia.carga_ev_min, max: ganaderia.carga_ev_max,
            })} color={ganaderia.carga_ev > 0 ? 'verde' : 'rojo'} />
            <Chip label={t('Rodeo del predio')} value={`${formatearNumero(evTotal(rodeo), locale)} EV`} sub={rodeo.origen === 'receptividad'
              ? t('{cabezas} cabezas · de la receptividad', { cabezas: cabezasTotal(rodeo) })
              : t('{cabezas} cabezas · cargado a mano', { cabezas: cabezasTotal(rodeo) })} color="neutro" />
            <Chip label={t('Agua necesaria')} value={t('{agua} L/día', { agua: formatearNumero(aguaHacienda_l_dia(rodeo, mesCaluroso?.t), locale) })}
              sub={mesCaluroso
                ? t('en {mes}, el mes de más calor · {litros} L por cabeza', {
                  mes: t(MESES[mesCaluroso.mes] ?? ''),
                  litros: formatearHasta(perfil.agua_l_dia, 0, locale),
                })
                : t('{litros} L por cabeza en promedio', {
                  litros: formatearHasta(perfil.agua_l_dia, 0, locale),
                })}
              color="neutro" />
          </div>

          {/* De dónde sale la receptividad, dicho de frente.
              Hasta el 01/10/2026 esta pantalla mostraba un solo número —el del
              forraje de mejor calidad— como si fuera EL número, y la cuenta de
              atrás no estaba escrita en ninguna parte. Ahora se dice el
              supuesto, porque es el supuesto el que mueve el resultado: el
              requerimiento del animal está bien medido, lo que no se sabe es
              cuánta energía tiene el pasto de ESTE campo. */}
          <p className="text-[9px] text-ink-700/75 leading-relaxed bg-bone-100 rounded-lg px-2.5 py-1.5">
            {tr('Un equivalente vaca pide *{mcal} Mcal* de energía por día (vaca de 400 kg criando un ternero hasta el destete; Cocimano, Lange y Menvielle, 1975). Con un pastizal natural de {calidad} Mcal/kg eso son *{kilos} kg de materia seca por día*. De lo que crece se le asigna al animal el *{uso} %*, que es el uso admisible publicado para un {banda} de {lluvia} mm de lluvia: el resto queda en pie para que la planta rebrote. Si tu pasto es mejor o más grosero, el campo aguanta entre {min} y {max} EV: por eso el número de arriba es una referencia y no un permiso.', {
              mcal: EV_MCAL_EM_DIA, calidad: ganaderia.em_mcal_kg,
              kilos: ganaderia.consumo_ev_kg_dia,
              uso: Math.round(ganaderia.uso_admisible * 100),
              banda: t(ganaderia.banda_uso).toLowerCase(),
              lluvia: datosClima.precip_anual_mm,
              min: ganaderia.carga_ev_min, max: ganaderia.carga_ev_max,
            }, texto => <b>{texto}</b>)}
          </p>

          {/* El contraste climático, desde el 17/10/2026.
              La producción forrajera sale de una escalera por lluvia que no mira
              la temperatura, y ese es su punto ciego: con 900 mm dice 7.000
              kg/ha tanto a 20 °C como a −10. El Miami Model pone al lado toda la
              materia seca que ese clima produce y nombra la limitante. Es un
              test de una sola dirección —puede desmentir, no confirmar—, así que
              cuando el número entra, el aviso lo dice con esas palabras y no se
              presenta como un visto bueno. Ver `lib/miamiModel.ts`. */}
          {/* De dónde salió el kilo de forraje. Va antes del contraste del Miami
              Model porque esto dice qué se está contrastando. */}
          <p className={`text-[10px] leading-relaxed rounded-lg px-2 py-1.5 ${
            ganaderia.forraje.origen === 'cobertura_medida'
              ? 'bg-moss-50 border border-moss-200 text-ink-800'
              : 'bg-sun-300/20 border border-sun-300 text-clay-800'
          }`}>
            <b>{ganaderia.forraje.origen === 'cobertura_medida'
              ? t('De dónde sale este número: cortes de pasto medidos.')
              : t('De dónde sale este número: de una escalera sin fuente.')}</b>{' '}
            {oracion(ganaderia.forraje.nota)}
            {ganaderia.forraje.fuente && <> {t('Fuente: {fuente}.', {
              fuente: oracion(ganaderia.forraje.fuente),
            })}</>}
          </p>

          {ganaderia.contraste && (
            <div className={`text-[9px] leading-relaxed rounded-lg px-2.5 py-1.5 ${
              ganaderia.contraste.veredicto === 'imposible' ? 'bg-clay-100 text-clay-800'
              : ganaderia.contraste.veredicto === 'alto'    ? 'bg-sun-200 text-clay-800'
              :                                               'bg-bone-100 text-ink-700/55'}`}>
              <b>
                {ganaderia.contraste.veredicto === 'imposible' ? t('El clima desmiente esta cifra.')
                 : ganaderia.contraste.veredicto === 'alto'    ? t('Esta cifra queda arriba de lo que el clima explica.')
                 :                                               t('Contraste con el clima:')}
              </b>{' '}
              {oracion(ganaderia.contraste.frase)}{' '}
              <span className="opacity-70">
                {t('Miami Model (Lieth, 1975) sobre {lluvia} mm y {temp} °C de medias anuales. Es NPP total del ecosistema, no forraje: en un bosque la capa herbácea medida es del 0,4 % al 10 % de ese número.', {
                  lluvia: datosClima.precip_anual_mm,
                  temp: formatearHasta(datosClima.tmean_anual_c, 1, locale),
                })}
              </span>
            </div>
          )}

          {/* El rodeo es uno solo para toda la app: acá se declara y Represa lo usa.
              Se carga por lotes porque un campo no se carga con «bovinos adultos»:
              se carga con 40 vacas con cría, 12 vaquillonas y 2 toros, y cada
              categoría come distinto (`categorias.ts`, tabla de AACREA). */}
          <div className="bg-white rounded-xl border border-bone-200 p-2.5 space-y-2">
            <p className="text-[10px] font-semibold text-ink-700">{t('El rodeo del predio')}</p>
            <RodeoEditor rodeo={rodeo} onRodeo={onRodeo} />

            {ganaderia.carga_animales > 0 && cabezasTotal(rodeo) !== ganaderia.carga_animales && (
              <button
                onClick={() => {
                  // Se respeta la composición cargada: la sugerencia reparte las
                  // cabezas entre los lotes que ya existen, en la misma
                  // proporción. Si no hay ninguno, arranca con un lote de vacas.
                  const total = cabezasTotal(rodeo);
                  const lotes = total > 0
                    ? rodeo.lotes.map(l => ({ ...l, cabezas: Math.round(l.cabezas / total * ganaderia.carga_animales) }))
                    : [{ ...nuevoLote('bovino_vaca_prom', ganaderia.carga_animales) }];
                  onRodeo({ ...rodeo, lotes, origen: 'receptividad' });
                }}
                className="w-full text-[10px] font-medium text-moss-700 border border-moss-300 rounded-lg py-1 hover:bg-moss-50 transition-colors"
              >
                {t('Llevarlo a las {cabezas} cabezas que aguanta el pasto', {
                  cabezas: ganaderia.carga_animales,
                })}
              </button>
            )}
            {evTotal(rodeo) > ganaderia.carga_ev && ganaderia.carga_ev > 0 && (
              <p className="text-[9px] text-clay-700 leading-relaxed">
                {t('El rodeo declarado pide {ev} EV más que la receptividad estimada. O el campo produce más forraje del que estima el modelo, o hace falta suplementar.', {
                  ev: formatearHasta(evTotal(rodeo) - ganaderia.carga_ev, 1, locale),
                })}
              </p>
            )}
            <p className="text-[9px] text-ink-700/75 leading-relaxed">
              {t('Este rodeo también dimensiona el agua de la represa: {m3} m³ en el mes de más calor entre bebida y riego. Una cabeza promedio de este rodeo pesa {ev} EV.', {
                m3: formatearNumero(demandaMensual_m3(rodeo, mesCaluroso?.t), locale),
                ev: formatearHasta(evPorCabeza(rodeo), 2, locale),
              })}
            </p>
          </div>

          {/* Etapa A — modulación. Va DESPUÉS del rodeo porque los módulos
              dependen de cuántas cabezas hay, y ANTES de los potreros Voisin
              porque un potrero es la subdivisión de adentro de un módulo: el
              módulo es la unidad de manejo completa, con su rodeo y su agua. */}
          <SuperficieYModulos
            superficie={superficie} modul={modul}
            aguadas={aguadas} onAguadas={setAguadas}
            aguaEn={aguaEn} onAguaEn={setAguaEn}
            caudal={caudalAguada} onCaudal={setCaudalAguada}
            rodeoMax={rodeoManejable} onRodeoMax={setRodeoManejable}
            litrosCabeza={perfil.agua_l_dia}
            usoPct={Math.round(ganaderia.uso_admisible * 100)}
            bandaUso={ganaderia.banda_uso}
          />

          {/* Etapa D — sombra. Va acá porque se dimensiona con el rodeo ya
              declarado y porque la decisión de dónde ponerla es del mismo orden
              que la del agua: las dos reparten el pastoreo, y juntarlas en un
              punto concentra el pisoteo y el estiércol en ese punto. */}
          <SombraGanadoBloque rodeo={rodeo} meses={datosClima.meses} lat={datosClima.lat} />

          <div className="grid grid-cols-1 gap-2">
            <Chip label={t('Potreros Voisin')} value={t('{n} potreros', { n: ganaderia.potreros_voisin })} sub={t('~{area} ha c/u · {dias} días ocup.', {
              area: ganaderia.area_potrero_ha, dias: ganaderia.dias_ocupacion,
            })} color="neutro" />
          </div>

          <div className="bg-bone-50 rounded-xl border border-bone-200 p-3 space-y-1.5">
            <p className="text-[10px] font-semibold text-ink-700">{t('Pastoreo rotativo Voisin')}</p>
            <p className="text-[9px] text-ink-700/75 leading-relaxed">
              {t('Con {potreros} potreros de ~{ha} ha, el ganado rota cada {ocupacion} días y el pasto descansa ~{descanso} días entre pastoreos.', {
                potreros: ganaderia.potreros_voisin,
                ha: ganaderia.area_potrero_ha,
                ocupacion: ganaderia.dias_ocupacion,
                descanso: ganaderia.potreros_voisin * ganaderia.dias_ocupacion - ganaderia.dias_ocupacion,
              })}
            </p>
          </div>

          <p className="text-[8px] text-ink-700/75 italic px-1">{t('Basado en producción forrajera natural estimada por precipitación anual ({lluvia} mm). No reemplaza análisis de suelo ni asesoramiento.', {
            lluvia: datosClima.precip_anual_mm,
          })}</p>
        </div>
      )}

      {/* ── Al balance de agua ──
          Jonatan propuso repetir acá la herramienta entera. No se duplica la
          pestaña y el motivo es estructural: `GRUPO_DE_TAB` mapea cada tab a UN
          grupo del riel, así que la misma tab en dos peldaños dejaría el
          acordeón marcando el grupo equivocado al abrirla desde Agua. Lo que sí
          corresponde es el puntero: el rodeo se carga acá y el agua que pide se
          cruza allá, sin volver a escribirla. Es el mismo idioma que usa Clima
          para mandar a Bioconstrucción. */}
      <button
        onClick={onIrABalance}
        disabled={!onIrABalance}
        className="w-full text-left rounded-xl border border-water-500/30 bg-water-500/5 px-3 py-2 hover:bg-water-500/10 transition-colors disabled:opacity-60 disabled:hover:bg-water-500/5"
      >
        <p className="text-[10px] font-semibold text-ink-700 flex items-center gap-1.5">
          <Droplets className="w-3 h-3 text-water-700" /> {t('¿Alcanza el agua para todo esto?')}
        </p>
        <p className="text-[9px] text-ink-700/75 leading-relaxed mt-0.5">
          {tr('Lo que este rodeo toma por día ya viaja solo a *{destino}*, junto con el riego, los consumos de Captación y las represas dimensionadas. Ahí se compara contra la racha seca de este predio, que es la única pregunta que ninguna de estas pestañas puede contestar sola.', {
            destino: t('Agua · Balance de agua'),
          }, texto => <b>{texto}</b>)}
        </p>
      </button>
    </div>
  );
}

// ─── Chip de estadística ──────────────────────────────────────────────────────
function Chip({ label, value, sub, color }: { label: string; value: string; sub: string; color: 'verde' | 'amarillo' | 'rojo' | 'neutro' }) {
  const cls = { verde: 'bg-moss-50 border-moss-200', amarillo: 'bg-sun-300/20 border-sun-300', rojo: 'bg-clay-100 border-clay-200', neutro: 'bg-white border-bone-200' }[color];
  const txt = { verde: 'text-moss-700', amarillo: 'text-clay-700', rojo: 'text-clay-700', neutro: 'text-ink-900' }[color];
  return (
    <div className={`rounded-xl border p-2.5 ${cls}`}>
      <p className="text-[10px] text-ink-700/75 mb-0.5">{label}</p>
      <p className={`font-mono text-sm font-bold ${txt}`}>{value}</p>
      <p className="text-[9px] text-ink-700/75 mt-0.5">{sub}</p>
    </div>
  );
}


// ─── Etapa A: la superficie que el ganado usa, y en cuántos módulos ───────────

/**
 * Dos cosas que la receptividad calculaba mal y ahora salen de tablas publicadas.
 *
 * 1. **Las hectáreas del polígono no son hectáreas de pastoreo.** Una parte no es
 *    campo —el espejo, el humedal, lo construido— y eso se resta. Del resto, el
 *    ganado no usa todo igual: en terreno quebrado se queda en los bajos y lejos
 *    del agua no camina. Eso **no es una resta de superficie**, es un factor sobre
 *    la capacidad, y los dos ajustes **no se multiplican**: manda el peor. La
 *    regla es de la fuente y es contraintuitiva, así que está escrita acá.
 * 2. **El uso admisible no es el 50 % en todas partes.** La regla de dejar la
 *    mitad en pie vale, dice su propia fuente, para pastizales húmedos. En el
 *    semiárido el número publicado es 30 %.
 *
 * Y lo que la etapa agrega como diseño: cuántos módulos de manejo pide el campo,
 * y **cuál es la restricción que obliga a ese número**, que es la única que vale
 * la pena discutir.
 */
function SuperficieYModulos({
  superficie, modul, aguadas, onAguadas, aguaEn, onAguaEn,
  caudal, onCaudal, rodeoMax, onRodeoMax, litrosCabeza, usoPct, bandaUso,
}: {
  superficie:   SuperficieEfectiva;
  modul:        Modulacion;
  aguadas:      number;
  onAguadas:    (n: number) => void;
  aguaEn:       AguaEn;
  onAguaEn:     (a: AguaEn) => void;
  caudal:       number;
  onCaudal:     (n: number) => void;
  rodeoMax:     number;
  onRodeoMax:   (n: number) => void;
  litrosCabeza: number;
  usoPct:       number;
  bandaUso:     string;
}) {
  const locale = useLocale();
  const t  = useTextos();
  const tr = useTextosRicos();
  const oracion = useOracion();
  const perdidoPct = superficie.ha_pastoreables > 0
    ? Math.round((1 - superficie.ha_equivalentes / superficie.ha_pastoreables) * 100)
    : 0;
  const topeHa = areaMaxima_ha(MILLA_M, aguaEn);
  const maxPorAgua = caudal > 0 && litrosCabeza > 0 ? rodeoMaximoPorAgua(caudal, litrosCabeza) : null;

  const TRABA_TEXTO: Record<Modulacion['traba'], string> = {
    agua:      t('el caudal de la aguada: no alcanza a abrevar todo el rodeo junto en las dos horas que pide la norma'),
    distancia: t('la distancia al agua: una aguada sola no puede servir más superficie sin que el ganado deje de usar lo lejano'),
    rodeo:     t('el tope de cabezas por rodeo que declaraste'),
    ninguna:   t('ninguna, con los datos cargados'),
  };

  return (
    <div className="bg-white rounded-xl border border-bone-200 p-2.5 space-y-2">
      <p className="text-[10px] font-semibold text-ink-700">{t('La superficie que el ganado usa')}</p>

      <div className="grid grid-cols-3 gap-1.5 text-[10px]">
        <Mini label={t('Del plano')} valor={`${formatearNumero(superficie.ha_brutas, locale)} ha`} />
        <Mini label={t('De pastoreo')} valor={`${formatearNumero(superficie.ha_pastoreables, locale)} ha`} />
        <Mini label={t('Equivalente')} valor={`${formatearNumero(superficie.ha_equivalentes, locale)} ha`} />
      </div>

      {superficie.exclusiones.length > 0 && (
        <p className="text-[9px] text-ink-700/75 leading-relaxed">
          {t('Sale del plano un {pct} % que no es tierra de pastoreo: {cuales}. El suelo desnudo no se descuenta: sigue siendo campo, lo que pasa es que produce poco.', {
            pct: Math.round(superficie.exclusiones.reduce((suma, e) => suma + e.pct, 0)),
            cuales: superficie.exclusiones
              .map(e => t('{clase} {pct} %', {
                clase: t(e.nombre).toLowerCase(), pct: e.pct,
              }))
              .join(', '),
          })}
        </p>
      )}

      {superficie.manda !== 'ninguno' && (
        <p className="text-[9px] text-ink-700/75 leading-relaxed">
          {/* Dos formas enteras, no una con un parentesis opcional pegado:
              el parentesis lleva adentro los dos factores y en portugues no
              cae en el mismo lugar de la oracion. */}
          {superficie.factor_pendiente !== null && superficie.factor_agua !== null
            ? tr('De lo que queda, el ganado usa el equivalente a un *{factor} %*: las hectáreas siguen ahí y siguen produciendo pasto, pero el animal no las camina todas igual. Lo que más pesa es *{manda}* (pendiente {pendiente} %, agua {agua} %), y de los dos se toma el peor y *no el producto*: las dos reducciones describen al mismo animal que no camina, así que multiplicarlas lo descontaría dos veces. Son {perdido} % menos de carga que calcular sobre el plano.', {
              factor: Math.round(superficie.factor * 100),
              manda: superficie.manda === 'pendiente' ? t('la pendiente') : t('la distancia al agua'),
              pendiente: Math.round(superficie.factor_pendiente * 100),
              agua: Math.round(superficie.factor_agua * 100),
              perdido: perdidoPct,
            }, texto => <b>{texto}</b>)
            : tr('De lo que queda, el ganado usa el equivalente a un *{factor} %*: las hectáreas siguen ahí y siguen produciendo pasto, pero el animal no las camina todas igual. Lo que más pesa es *{manda}*, y de los dos se toma el peor y *no el producto*: las dos reducciones describen al mismo animal que no camina, así que multiplicarlas lo descontaría dos veces. Son {perdido} % menos de carga que calcular sobre el plano.', {
              factor: Math.round(superficie.factor * 100),
              manda: superficie.manda === 'pendiente' ? t('la pendiente') : t('la distancia al agua'),
              perdido: perdidoPct,
            }, texto => <b>{texto}</b>)}
        </p>
      )}

      {/* ── Lo que el productor declara ── */}
      <div className="border-t border-bone-100 pt-1.5 space-y-1.5">
        <div className="grid grid-cols-2 gap-1.5">
          <Campo label={t('Aguadas')} valor={aguadas} onValor={onAguadas} min={1} sufijo="" />
          <Campo label={t('Caudal')} valor={caudal} onValor={onCaudal} min={0} sufijo="L/min" />
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] text-ink-700/75">{t('El agua cae')}</span>
          <div className="flex rounded-md overflow-hidden border border-bone-200">
            {([['centro', 'al medio'], ['borde', 'en un lado'], ['esquina', 'en una punta']] as const).map(([v, rotulo]) => (
              <button
                key={v}
                onClick={() => onAguaEn(v)}
                className={`px-1.5 py-0.5 text-[9px] font-medium transition-colors ${
                  aguaEn === v ? 'bg-moss-700 text-bone-50' : 'bg-white text-ink-700/60 hover:bg-bone-50'
                }`}
              >
                {t(rotulo)}
              </button>
            ))}
          </div>
        </div>
        <Campo label={t('Tope de cabezas por rodeo (opcional)')} valor={rodeoMax} onValor={onRodeoMax} min={0} sufijo="cab." />
      </div>

      {/* ── Los módulos ── */}
      <div className="border-t border-bone-100 pt-1.5 space-y-1">
        <div className="grid grid-cols-3 gap-1.5 text-[10px]">
          <Mini label={t('Módulos')} valor={`${modul.modulos}`} />
          <Mini label={t('Cada uno')} valor={`${formatearNumero(modul.ha_modulo, locale)} ha`} />
          <Mini label={t('Camina hasta')} valor={`${formatearNumero(modul.distancia_maxima_m, locale)} m`} />
        </div>
        <p className="text-[9px] text-ink-700/75 leading-relaxed">
          {tr('Es *el número más chico que cumple*, no el que queda lindo: cada subdivisión es alambre, portón y recorrido. Lo que obliga a ese número es *{traba}*.', {
            traba: TRABA_TEXTO[modul.traba],
          }, texto => <b>{texto}</b>)}
          {/* Tres formas enteras del reparto por restriccion, porque el tope
              por rodeo es opcional y una oracion con un pedazo pegado al final
              no se puede traducir. */}
          {modul.por_agua !== null && modul.por_distancia !== null && (
            modul.por_rodeo !== null
              ? <> {t('Por caudal pide {agua}, por distancia {distancia} y por tamaño de rodeo {rodeo}.', {
                agua: modul.por_agua, distancia: modul.por_distancia,
                rodeo: modul.por_rodeo,
              })}</>
              : <> {t('Por caudal pide {agua} y por distancia {distancia}.', {
                agua: modul.por_agua, distancia: modul.por_distancia,
              })}</>
          )}
        </p>
        {maxPorAgua !== null && maxPorAgua > 0 && (
          <p className="text-[9px] text-ink-700/75 leading-relaxed">
            {tr('Una aguada de {caudal} L/min abreva *{cabezas} cabezas* de {litros} L por día, porque el ganado va dos veces y cada tanda tiene que entrar en dos horas. El tamaño del rodeo lo pone el agua, no el pasto.', {
              caudal, cabezas: maxPorAgua, litros: Math.round(litrosCabeza),
            }, texto => <b>{texto}</b>)}
          </p>
        )}
        <p className="text-[9px] text-ink-700/75 leading-relaxed">
          {tr('Con el agua {donde} del potrero, un módulo de hasta *{ha} ha* no obliga a nadie a caminar más de 1,6 km, que es donde la tabla empieza a descontar.', {
            donde: aguaEn === 'centro' ? t('al medio') : aguaEn === 'borde' ? t('en un lado') : t('en una punta'),
            ha: formatearNumero(topeHa, locale),
          }, texto => <b>{texto}</b>)}
          {aguaEn !== 'centro' && (
            <> {t('Al medio serían {ha} ha: mover el bebedero es más barato que un alambrado.', {
              ha: formatearNumero(areaMaxima_ha(MILLA_M, 'centro'), locale),
            })}</>
          )}
        </p>
        {superficie.factor_agua !== null && superficie.factor_agua < 1 && (
          <p className="text-[9px] text-moss-700 leading-relaxed">
            {tr('Hoy, con {cuantas}, la distancia te saca {pct} % de la carga. Con *{hacen_falta} aguadas* ese descuento desaparece: no es un destino del campo, es una consecuencia de cuánta agua hay.', {
              cuantas: aguadas === 1
                ? t('una sola aguada')
                : t('{n} aguadas', { n: aguadas }),
              pct: Math.round((1 - superficie.factor_agua) * 100),
              hacen_falta: Math.max(1, Math.ceil(superficie.ha_pastoreables / topeHa)),
            }, texto => <b>{texto}</b>)}
          </p>
        )}
      </div>

      {(superficie.cautelas.length > 0 || modul.avisos.length > 0) && (
        <div className="border-t border-bone-100 pt-1.5 space-y-0.5">
          {[...modul.avisos, ...superficie.cautelas].map((aviso, i) => (
            <p key={i} className="text-[9px] text-clay-700/80 leading-relaxed flex gap-1">
              <span className="shrink-0">·</span><span>{oracion(aviso)}</span>
            </p>
          ))}
        </div>
      )}

      <details className="text-[9px]">
        <summary className="cursor-pointer select-none text-ink-700/45 hover:text-ink-700/70">{t('de dónde salen estos números')}</summary>
        <div className="pt-1 space-y-1 text-ink-700/55 leading-relaxed">
          <p>
            <b>{t('Uso admisible, pendiente y distancia al agua:')}</b> {FUENTE_HOLECHEK}{' '}
            {t('Acá el uso es del {pct} % porque el predio cae en la banda «{banda}»; la regla de dejar la mitad en pie, dice esa misma fuente, vale sólo para pastizales húmedos y de anuales.', {
              pct: usoPct, banda: t(bandaUso).toLowerCase(),
            })}
          </p>
          <p><b>{t('Cómo se combinan los dos ajustes:')}</b> {FUENTE_B829}{' '}
            {t('De ahí sale que se toma el peor y no el producto.')}</p>
          <p>
            <b>{t('Hasta dónde valen:')}</b> {FUENTE_GPS}{' '}
            {tr('Con collares GPS en seis campos encontraron que el ajuste por pendiente se sostiene —y que donde falla es por conservador— pero que el descuento por distancia *no se sostiene donde el agua es escasa*: con una sola aguada el ganado camina bastante más de la milla. Son guías para una carga inicial, no mediciones de este campo.', {}, texto => <b>{texto}</b>)}
          </p>
        </div>
      </details>
    </div>
  );
}

function Mini({ label, valor }: { label: string; valor: string }) {
  return (
    <div className="bg-bone-50 rounded-lg px-2 py-1">
      <p className="text-[9px] text-ink-700/75">{label}</p>
      <p className="font-mono text-[11px] font-bold text-ink-900">{valor}</p>
    </div>
  );
}

function Campo({ label, valor, onValor, min, sufijo }: {
  label: string; valor: number; onValor: (n: number) => void; min: number; sufijo: string;
}) {
  return (
    <label className="flex items-center justify-between gap-1 border border-bone-200 rounded px-2 py-1">
      <span className="text-[9px] text-ink-700/75 truncate">{label}</span>
      <span className="flex items-center gap-1 shrink-0">
        <EntradaNumero
          valor={valor} min={min}
          alCambiar={n => onValor(Math.max(min, Math.round(n ?? 0)))}
          className="w-14 text-[10px] text-right focus:outline-none bg-transparent"
        />
        {sufijo && <span className="text-[9px] text-ink-700/75">{sufijo}</span>}
      </span>
    </label>
  );
}

/**
 * Dos piezas que cuelgan de la misma traza de cañería: la manguera móvil y las
 * trampas de aire.
 *
 * Van juntas en un bloque porque comparten la fuente —la norma de cañerías de
 * riego del NRCS— y porque se leen una después de la otra: primero qué diámetro
 * llega, después dónde se va a tapar con aire.
 *
 * Ver `lib/manguera.ts` y `lib/ventosas.ts`.
 *
 * ## Lo que no se traduce acá (2d-29)
 *
 * El `pulgadas` de cada diámetro —«1½"»— es la medida con la que la manguera
 * se pide en la ferretería, y el `tipo` de cada ventosa —CAV, AVR— son las
 * siglas con las que se compra la válvula: las dos cosas se escriben igual en
 * cualquier idioma. Las dos citas de fuente viajan adentro de una marca, sin
 * traducir, porque una cita traducida deja de poder buscarse.
 *
 * El `motivo` de cada ventosa sí es texto, y por eso tiene tabla: el motor
 * devuelve un identificador —`punto_alto`— y el rótulo lo pone acá
 * `ROTULO_MOTIVO`, declarado como bloque indirecto en el guardia de
 * `tests/unit/estetica/textos.test.ts`.
 *
 * Lo que los dos motores tienen para decir —los avisos y el detalle de cada
 * ventosa— viene como `Aviso`: plantilla más valores, y la oración se cierra
 * acá con `traducirAviso`. Ver `lib/aviso.ts`.
 */
'use client';

import { formatearDecimales, formatearNumero } from '@arteytierra/i18n/numeros';
import { useMemo, useState } from 'react';
import { Wind, Waves, TriangleAlert } from 'lucide-react';
import type { PuntoPerfilElevacion } from '@/lib/caminos';
import { useLocale, useTextos, useTextosRicos } from '@/lib/contextoIdioma';
import { EntradaNumero } from './EntradaNumero';
import { traducirAviso } from '@/lib/textos';
import {
  dimensionarManguera, C_CATALOGO_PLASTICO, C_MEDIDO, VEL_MAX_NRCS_MS,
  FUENTE_TAJRISHY,
} from '@/lib/manguera';
import {
  ventosasEnPerfil, PROMINENCIA_MIN_M, ESPACIADO_MAX_M, QUIEBRE_DESCENDENTE_GRADOS,
  ORIFICIO_CAV_MM, FUENTE_NRCS_430,
} from '@/lib/ventosas';

const ROTULO_MOTIVO: Record<string, string> = {
  punto_alto:          'Punto alto',
  quiebre_descendente: 'Quiebre hacia abajo',
  tramo_largo:         'Tramo largo',
  entrada:             'Entrada de la línea',
  extremo:             'Extremo',
};

export function MangueraVentosasBloque({ perfil, caudal_m3s, carga_origen_m }: {
  perfil:          readonly PuntoPerfilElevacion[];
  caudal_m3s:      number;
  carga_origen_m:  number;
}) {
  const locale = useLocale();
  const t  = useTextos();
  const tr = useTextosRicos();
  const [largo, setLargo] = useState<number | null>(200);
  const [prom, setProm]   = useState<number | null>(PROMINENCIA_MIN_M);

  const desnivel = useMemo(() => {
    if (perfil.length < 2) return 0;
    return perfil[perfil.length - 1]!.elevation - perfil[0]!.elevation;
  }, [perfil]);

  const mang = useMemo(() => dimensionarManguera({
    caudal_m3s,
    largo_m:            Math.max(1, largo || 200),
    carga_disponible_m: Math.max(0, carga_origen_m),
    desnivel_m:         desnivel,
    carga_min_punta_m:  2,
  }), [caudal_m3s, largo, carga_origen_m, desnivel]);

  const vent = useMemo(() => ventosasEnPerfil({
    perfil,
    prominencia_min_m: Math.max(0.05, prom || PROMINENCIA_MIN_M),
  }), [perfil, prom]);

  return (
    <div className="space-y-2">
      {/* ── Manguera móvil ─────────────────────────────────── */}
      {caudal_m3s > 0 && (
        <details className="bg-white rounded-xl border border-bone-200 overflow-hidden">
          <summary className="px-3 py-2 text-[11px] font-medium text-ink-700 cursor-pointer select-none flex items-center gap-1.5 hover:bg-bone-50">
            <Waves className="w-3 h-3 text-[#1565C0]" />
            {t('Si el tramo final es manguera móvil')}
          </summary>
          <div className="px-3 pb-3 space-y-2">
            <p className="text-[10px] text-ink-700/70 leading-relaxed">
              {tr('Una manguera no es un caño nuevo de catálogo. El único ensayo publicado que la midió da un coeficiente de rugosidad más desfavorable que el del caño, y la diferencia no es menor: la fórmula va a la potencia 1,852, así que pasar de {catalogo} a {medido} es un *21 % más de pérdida* sobre la misma manguera. Y el error está del lado peligroso: el número de catálogo hace parecer suficiente una manguera que no alcanza.', {
                catalogo: C_CATALOGO_PLASTICO, medido: C_MEDIDO[0]!.C,
              })}
            </p>

            <div className="space-y-1">
              <label className="text-[10px] text-ink-700/60 block">{t('Largo de la manguera (m)')}</label>
              <EntradaNumero valor={largo} alCambiar={setLargo} min={1} paso={10}
                className="w-full px-2 py-1.5 text-xs rounded-lg border border-bone-200 bg-white" />
            </div>

            {mang.elegida ? (
              <div className="grid grid-cols-3 gap-2">
                <Caja label={t('Diámetro')} valor={mang.elegida.diametro.pulgadas}
                  sub={t('{mm} mm interior', { mm: mang.elegida.diametro.interior_mm })} fuerte />
                <Caja label={t('Pierde')} valor={`${formatearDecimales(mang.elegida.perdida.perdida_m, 1, locale)} m`}
                  sub={t('con el caño de catálogo daría {m} m', {
                    m: formatearDecimales(mang.elegida.perdida.perdida_catalogo_m, 1, locale),
                  })} />
                <Caja label={t('Queda en la punta')} valor={`${formatearDecimales(mang.elegida.carga_final_m, 1, locale)} m`}
                  sub={t('a {v} m/s · techo {tope}', {
                    v: formatearDecimales(mang.elegida.perdida.velocidad_ms, 2, locale),
                    tope: formatearDecimales(VEL_MAX_NRCS_MS, 2, locale),
                  })} />
              </div>
            ) : (
              <p className="text-[10px] text-ink-700/70 bg-amber-50 rounded-lg px-2.5 py-2 leading-relaxed">
                {t('Con esa carga y ese largo no llega ningún diámetro de la serie.')}
              </p>
            )}

            {mang.avisos.map((a, i) => (
              <p key={i} className="text-[10px] text-ink-700/70 leading-relaxed flex gap-1.5">
                <TriangleAlert className="w-3 h-3 shrink-0 mt-0.5 text-amber-600" />{traducirAviso(t, a)}
              </p>
            ))}

            <p className="text-[9px] text-ink-700/75 italic leading-relaxed">
              {t('{tajrishy}. El ensayo midió 76 y 102 mm: para una manguera más fina acequia usa el más desfavorable de los dos en vez de extrapolar un valor que nadie midió. Los límites de velocidad y de presión de trabajo son de {nrcs}.', {
                tajrishy: FUENTE_TAJRISHY, nrcs: FUENTE_NRCS_430,
              })}
            </p>
          </div>
        </details>
      )}

      {/* ── Trampas de aire ────────────────────────────────── */}
      {perfil.length >= 3 && (
        <details className="bg-white rounded-xl border border-bone-200 overflow-hidden">
          <summary className="px-3 py-2 text-[11px] font-medium text-ink-700 cursor-pointer select-none flex items-center gap-1.5 hover:bg-bone-50">
            <Wind className="w-3 h-3 text-moss-700" />
            {vent.puntos.length === 1
              ? t('Trampas de aire: 1 ventosa sobre esta traza')
              : t('Trampas de aire: {n} ventosas sobre esta traza', { n: vent.puntos.length })}
          </summary>
          <div className="px-3 pb-3 space-y-2">
            <p className="text-[10px] text-ink-700/70 leading-relaxed">
              {t('Una cañería que sube y baja junta aire en los puntos altos, y una burbuja atrapada estrangula la sección: la línea pierde caudal sin que se rompa nada y sin que haya nada que ver. Es la falla más difícil de encontrar de una red rural, porque el síntoma es «llega menos que antes» y la causa está enterrada en una loma. La norma da tres criterios geométricos y acequia los aplica sobre este perfil.')}
            </p>

            <div className="space-y-1">
              <label className="text-[10px] text-ink-700/60 block">
                {t('Prominencia mínima para contar como punto alto (m)')}
              </label>
              <EntradaNumero valor={prom} alCambiar={setProm} min={0.05} max={100} paso={0.1}
                className="w-full px-2 py-1.5 text-xs rounded-lg border border-bone-200 bg-white" />
              <p className="text-[9px] text-ink-700/75 leading-relaxed">
                {t('Este umbral es de acequia, no de la norma: la norma dice «todos los puntos altos» porque quien la escribió tenía un plano, no un modelo de elevación con ruido. Con un DEM de 30 m, bajarlo mucho marca ventosas que no existen; con un DEM de dron se puede bajar.')}
              </p>
            </div>

            <div className="rounded-xl border border-bone-200 overflow-hidden">
              {vent.puntos.map((q, i) => (
                <div key={i} className={`px-2.5 py-1.5 text-[10px] flex items-baseline gap-2 ${i % 2 ? 'bg-bone-50' : 'bg-white'}`}>
                  <span className="font-mono text-ink-900 tabular-nums w-16 shrink-0">
                    {formatearNumero(Math.round(q.distancia_m), locale)} m
                  </span>
                  <span className="font-medium text-moss-800 w-10 shrink-0">{q.tipo}</span>
                  <span className="text-ink-700/75 leading-snug">
                    {/* El rótulo del motivo y el detalle del motor, pegados por
                        una plantilla sin palabras propias. Es el caso de
                        `{categoria}: {nota}` de la sombra para el ganado: los dos
                        pedazos se traducen cada uno por su lado y unirlos con un
                        guión es una decisión de idioma, así que se toma del lado
                        del idioma y no acá en el JSX. */}
                    {tr('*{motivo}* — {detalle}', {
                      motivo:  t(ROTULO_MOTIVO[q.motivo] ?? q.motivo),
                      detalle: traducirAviso(t, q.detalle),
                    })}
                  </span>
                </div>
              ))}
            </div>

            {vent.avisos.map((a, i) => (
              <p key={i} className="text-[10px] text-ink-700/70 leading-relaxed flex gap-1.5">
                <TriangleAlert className="w-3 h-3 shrink-0 mt-0.5 text-amber-600" />{traducirAviso(t, a)}
              </p>
            ))}

            <p className="text-[9px] text-ink-700/75 italic leading-relaxed">
              {tr('{nrcs}: ventosa en todos los puntos altos; una cada {espaciado} m (2.500 pies) en tramos parejos; y de doble efecto en los quiebres hacia abajo de más de {grados}°. El orificio de purga continua va de {orificioMin} a {orificioMax} mm. *CAV* purga aire con la línea en presión, *AVR* lo saca al llenar y lo deja entrar al vaciar. Si en un punto alto ya hay un bebedero o un hidrante, la salida ventea y la norma no pide ventosa. El perfil es el del terreno: la cañería se supone enterrada a tapada constante.', {
                nrcs:        FUENTE_NRCS_430,
                espaciado:   Math.round(ESPACIADO_MAX_M),
                grados:      QUIEBRE_DESCENDENTE_GRADOS,
                orificioMin: ORIFICIO_CAV_MM[0],
                orificioMax: ORIFICIO_CAV_MM[1],
              })}
            </p>
          </div>
        </details>
      )}
    </div>
  );
}

function Caja({ label, valor, sub, fuerte }: {
  label: string; valor: string; sub: string; fuerte?: boolean;
}) {
  return (
    <div className={`rounded-xl border p-2.5 ${fuerte ? 'bg-[#1565C0] border-[#1565C0] text-bone-50' : 'bg-white border-bone-200 text-ink-900'}`}>
      <p className="text-[10px] opacity-70 mb-0.5">{label}</p>
      <p className="font-mono text-sm font-bold leading-tight">{valor}</p>
      <p className="text-[9px] opacity-70 mt-0.5 leading-tight">{sub}</p>
    </div>
  );
}

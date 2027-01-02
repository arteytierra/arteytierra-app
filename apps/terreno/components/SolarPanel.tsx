'use client';

/**
 * El recurso solar del predio (H): cuánto sol hay, cuándo y desde dónde.
 *
 * ── Lo que no se traduce, y ninguna es un olvido ────────────────────────────
 *
 * 1. **Los rumbos de la rosa.** `solar.orientacion_optima` devuelve «Norte» o
 *    «Sur» y eso sí se traduce, porque es un rótulo suelto; lo que no se toca
 *    son los rumbos de dieciséis puntas de `lib/viento.ts`, que `azimutDeRumbo`
 *    vuelve a leer para orientar una cortina. Acá no aparecen.
 * 2. **Las horas y los grados.** Son números y van tal cual.
 *
 * ── Y una cosa que esta rebanada arregló, que no era de idioma ──────────────
 *
 * La leyenda del arco solar tenía las tres fechas escritas a mano: «Solsticio
 * de verano (21 dic)», «Equinoccios», «Solsticio de invierno (21 jun)». En el
 * hemisferio norte eso está al revés —el 21 de junio es el día más largo del
 * año en Ámsterdam, no el más corto— y en el trópico no es ninguna de las dos
 * cosas. `lib/estaciones.ts` ya resolvía esto para el arco que se dibuja en el
 * mapa; el panel que lo explicaba no lo usaba, así que el mapa y su leyenda
 * decían cosas distintas en medio planeta. Ahora los dos salen de
 * `nombreDelSolsticio`, con la latitud del predio.
 *
 * El color sigue atado a la **fecha** y no a la estación —diciembre naranja,
 * junio azul— porque es lo que hace `fechasMeta` en `lib/arco_solar.ts`, que
 * es quien pinta el arco. Si acá se atara a la estación, en el norte la
 * leyenda y el dibujo se cruzarían los colores.
 */

import { formatearNumero } from '@arteytierra/i18n/numeros';
import { useMemo } from 'react';
import { Sun, MapPin, Map } from 'lucide-react';
import { useLocale, useTextos } from '@/lib/contextoIdioma';
import { calcularSolar, type DatosSolar } from '@/lib/solar';
import { EQUINOCCIOS, nombreDelSolsticio } from '@/lib/estaciones';
import { AleroBloque } from './AleroBloque';
import { centroide } from '@/lib/clima';
import { MESES } from '@/lib/clima';
import type { Mojon } from '@/lib/types';
import type { DatosClima } from '@/lib/clima';

interface Props {
  mojones:           Mojon[];
  datosClima:        DatosClima | null;
  arcSolarVisible?:  boolean;
  onMostrarEnMapa?:  () => void;
}

export function SolarPanel({ mojones, datosClima, arcSolarVisible, onMostrarEnMapa }: Props) {
  const locale = useLocale();
  const t = useTextos();
  const centro = mojones.length > 0 ? centroide(mojones) : null;

  const solar: DatosSolar | null = useMemo(() => {
    if (!centro) return null;
    return calcularSolar(centro.lat, centro.lng, datosClima ?? undefined);
  }, [centro, datosClima]);

  if (!centro) {
    return (
      <div className="text-center py-8 px-4 space-y-2">
        <MapPin className="w-8 h-8 text-moss-700/40 mx-auto" />
        <p className="text-xs text-ink-700/60">
          {t('Agregá mojones al terreno para calcular el recurso solar.')}
        </p>
      </div>
    );
  }

  if (!solar) return null;

  const { interpretacion: interp } = solar;
  const colorCls = {
    verde:    'bg-moss-50 border-moss-200 text-moss-700',
    amarillo: 'bg-sun-300/20 border-sun-300 text-clay-700',
    rojo:     'bg-clay-100 border-clay-200 text-clay-700',
  }[interp.color];

  // Las tres fechas del arco, con el nombre resuelto por la latitud del predio
  // y el color atado a la fecha, igual que en `lib/arco_solar.ts`.
  const fechasDelArco = [
    { color: '#FF5722', label: nombreDelSolsticio('diciembre', centro.lat).label },
    { color: '#43A047', label: EQUINOCCIOS },
    { color: '#1E88E5', label: nombreDelSolsticio('junio', centro.lat).label },
  ];

  return (
    <div className="space-y-4">
      <p className="text-xs font-semibold text-ink-700 uppercase tracking-wide">
        {t('Análisis solar')}
      </p>

      {/* ── Potencial y recomendaciones de diseño ──────────────────────────── */}
      <div className={`rounded-xl border p-3 space-y-1 ${colorCls}`}>
        <p className="text-xs font-bold flex items-center gap-1.5">
          <Sun className="w-3.5 h-3.5" />
          {t('Potencial solar: {nivel}', { nivel: t(interp.potencial) })}
        </p>
        <p className="text-[10px] leading-relaxed opacity-90">{t(interp.descripcion)}</p>
      </div>

      {/* ── Parámetros clave ─────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 gap-2">
<div className="bg-white rounded-xl border border-bone-200 p-2.5">
          {/* Decía «óptimo» de un número sin fuente que era |lat| + 12. Ahora sale
              del ajuste publicado sobre PVWatts, y sigue siendo una estimación:
              dos ciudades a la misma latitud pueden diferir once grados. */}
          <p className="text-[10px] text-ink-700/60 mb-0.5">{t('Inclinación de panel estimada')}</p>
          <p className="font-mono text-base font-bold text-ink-900">{formatearNumero(solar.angulo_optimo_panel, locale)}°</p>
          <p className="text-[9px] text-ink-700/75">
            {/* Dos oraciones enteras y no una con un pedazo pegado: en otro
                idioma el pedazo no cae en el mismo lugar de la frase. */}
            {solar.angulo_piso_lluvia
              ? t('desde la horizontal, para el año · piso de 10° para que la lave la lluvia')
              : t('desde la horizontal, para el año')}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-bone-200 p-2.5">
          <p className="text-[10px] text-ink-700/60 mb-0.5">{t('Orientación óptima')}</p>
          <p className="font-mono text-base font-bold text-ink-900">{t(solar.orientacion_optima)}</p>
          <p className="text-[9px] text-ink-700/75">{t('paneles, ventanas, invernáculos')}</p>
        </div>
        <div className="bg-white rounded-xl border border-bone-200 p-2.5">
          <p className="text-[10px] text-ink-700/60 mb-0.5">{t('Horas de luz máx.')}</p>
          <p className="font-mono text-base font-bold text-ink-900">{formatearNumero(solar.horas_luz_max, locale)} h</p>
          <p className="text-[9px] text-ink-700/75">
            {t('{mes} (solsticio de verano)', { mes: t(MESES[solar.mes_max_radiacion] ?? '') })}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-bone-200 p-2.5">
          <p className="text-[10px] text-ink-700/60 mb-0.5">{t('Horas de luz mín.')}</p>
          <p className="font-mono text-base font-bold text-ink-900">{formatearNumero(solar.horas_luz_min, locale)} h</p>
          <p className="text-[9px] text-ink-700/75">
            {t('{mes} (solsticio de invierno)', { mes: t(MESES[solar.mes_min_radiacion] ?? '') })}
          </p>
        </div>
      </div>

      {/* ── Gráfico de horas de luz ──────────────────────────────────────────── */}
      <GraficoSolar meses={solar.meses} />

      {/* ── Etapa H — el control solar de las aberturas ────────────────────────
          Va después del recurso y no antes: primero el panel dice cuánto sol
          hay, y después cómo se lo deja entrar o no. Y necesita la serie de
          temperaturas, porque el período a sombrear sale del clima del predio
          y no del solsticio. */}
      <AleroBloque lat={centro.lat} lng={centro.lng} datosClima={datosClima} />

      {/* ── Tabla mensual ────────────────────────────────────────────────────── */}
      <div className="bg-white rounded-xl border border-bone-200 overflow-hidden">
        <div className="px-3 py-2 border-b border-bone-200">
          <p className="text-xs font-medium text-ink-700">{t('Datos solares mensuales')}</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs min-w-[360px]">
            <thead>
              <tr className="bg-bone-50 border-b border-bone-200">
                <th className="text-left px-3 py-1.5 text-ink-700/60 font-medium">{t('Mes')}</th>
                <th className="text-right px-2 py-1.5 text-sun-600 font-medium">{t('Hs luz')}</th>
                <th className="text-right px-2 py-1.5 text-sun-600 font-medium">Ra (MJ)</th>
                <th className="text-right px-2 py-1.5 text-ink-700/60 font-medium">{t('El. mediodia')}</th>
                <th className="text-right px-3 py-1.5 text-ink-700/60 font-medium">{t('Amanecer')}</th>
              </tr>
            </thead>
            <tbody>
              {solar.meses.map((m, i) => (
                <tr key={i} className={`border-t border-bone-200/50 ${i % 2 === 0 ? '' : 'bg-bone-50/60'}`}>
                  <td className="px-3 py-1.5 font-medium text-ink-700">
                    {t(m.mes)}
                    {/* La estación se abrevia DESPUÉS de traducirse: cortar el
                        castellano y traducir el pedazo no da nada. */}
                    <span className="text-[9px] text-ink-700/75 ml-1">({t(m.estacion).slice(0, 3)})</span>
                  </td>
                  <td className="px-2 py-1.5 text-right font-mono text-sun-600">{formatearNumero(m.horas_luz, locale)}</td>
                  <td className="px-2 py-1.5 text-right font-mono text-sun-600">{formatearNumero(m.radiacion_mj, locale)}</td>
                  <td className="px-2 py-1.5 text-right font-mono text-ink-700/70">{formatearNumero(m.elev_solar_noon, locale)}°</td>
                  <td className="px-3 py-1.5 text-right font-mono text-ink-700/50">
                    {m.amanecer_hh} – {m.atardecer_hh}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Usos recomendados ─────────────────────────────────────────────────── */}
      <div className="bg-sun-300/10 rounded-xl border border-sun-300/40 p-3 space-y-1.5">
        <p className="text-xs font-medium text-clay-700">
          <Sun className="w-3 h-3 inline mr-1" />
          {t('Usos óptimos del recurso solar')}
        </p>
        {interp.usos_optimos.map((u, i) => (
          <p key={i} className="text-xs text-ink-700 flex gap-1.5">
            <span className="shrink-0 text-sun-600">→</span>{t(u)}
          </p>
        ))}
      </div>

      {/* ── Arco solar en mapa ──────────────────────────────────────────────── */}
      <div className="bg-sun-300/10 rounded-xl border border-sun-300/40 p-3 space-y-2">
        <p className="text-xs font-medium text-clay-700 flex items-center gap-1.5">
          <Map className="w-3.5 h-3.5" />
          {t('Arco solar en el mapa')}
        </p>
        <p className="text-[10px] text-ink-700/70 leading-relaxed">
          {t('Trayectoria del sol para solsticios y equinoccios, proyectada sobre el terreno. Mostrá cuándo y dónde entra luz a cada punto del predio en distintas épocas del año.')}
        </p>
        {/* Leyenda de colores */}
        <div className="flex flex-col gap-1">
          {fechasDelArco.map(({ color, label }) => (
            <div key={color} className="flex items-center gap-2">
              <span className="w-6 h-0 border-t-2 shrink-0" style={{ borderColor: color }} />
              <span className="text-[10px] text-ink-700/80">{t(label)}</span>
            </div>
          ))}
        </div>
        <button
          onClick={onMostrarEnMapa}
          disabled={!onMostrarEnMapa}
          className={`w-full flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
            arcSolarVisible
              ? 'bg-sun-500 text-ink-950 hover:bg-sun-400'
              : 'bg-ink-950 hover:bg-ink-700 text-bone-50'
          } disabled:opacity-40`}
        >
          <Map className="w-3.5 h-3.5" />
          {arcSolarVisible ? t('Visible en el mapa ✓') : t('Ver en el mapa')}
        </button>
      </div>

      <p className="text-[9px] text-ink-700/75 italic">
        {t('Cálculo astronómico puro basado en latitud ({lat}°). Radiación extraterrestre — no incluye nubosidad local.',
           { lat: centro.lat.toFixed(3) })}
      </p>
    </div>
  );
}

// ─── Gráfico horas de luz ─────────────────────────────────────────────────────

function GraficoSolar({ meses }: { meses: DatosSolar['meses'] }) {
  const t = useTextos();
  const maxHl = Math.max(...meses.map(m => m.horas_luz));
  const HEIGHT = 60;

  return (
    <div className="bg-white rounded-xl border border-bone-200 overflow-hidden">
      <div className="px-3 py-2 border-b border-bone-200">
        <p className="text-xs font-medium text-ink-700">{t('Horas de luz diaria por mes')}</p>
      </div>
      <div className="px-2 pt-2 pb-1">
        <div className="flex items-end gap-0.5" style={{ height: HEIGHT }}>
          {meses.map((m, i) => (
            <div key={i} className="flex-1 flex flex-col justify-end"
                 title={t('{mes}: {horas} h', { mes: t(m.mes), horas: m.horas_luz })}>
              <div
                className="bg-sun-400 rounded-t-sm opacity-80 relative"
                style={{ height: (m.horas_luz / maxHl) * HEIGHT, minHeight: 2 }}
              />
            </div>
          ))}
        </div>
        <div className="flex mt-1">
          {MESES.map((m, i) => (
            <div key={i} className="flex-1 text-center">
              {/* La inicial sale del nombre TRADUCIDO: en otro idioma el mes
                  puede empezar con otra letra. */}
              <span className="text-[9px] text-ink-700/75">{t(m).slice(0, 1)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

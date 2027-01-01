'use client';

/**
 * Anexo B del informe: el modelo declarado.
 *
 * El anexo A dice de dónde salió cada dato. Este dice otra cosa, que hasta hoy
 * el informe no decía en ninguna parte: **cuánto puede valer cada número**.
 *
 * Son dos magnitudes, elegidas porque son las que están arriba de todo el resto:
 * la superficie del predio —de la que cuelgan la receptividad, el agua, el
 * presupuesto— y el desnivel —del que cuelgan la pendiente, las curvas, los
 * swales, la represa—. Si estas dos tienen un intervalo, todo lo que se
 * multiplica por ellas lo hereda.
 *
 * Está pensado para imprimirse: nada se despliega, todo se ve. El informe se
 * baja en PDF y se lleva al campo, y un panel cerrado en el papel es un panel
 * que no existe.
 *
 * ## Qué cambió en la 2d-37, y por qué importaba
 *
 * Desde la 2d-34 el informe habla portugués, y el idioma lo resuelve el
 * **lector** —cookie, `Accept-Language`, castellano— porque es la única pantalla
 * que se comparte con alguien de afuera. Este anexo era una de las dos que
 * seguían imprimiéndose en castellano adentro de esa hoja; la otra son las tres
 * entregas de papel. Una hoja impresa que cambia de idioma a la mitad no es una
 * traducción incompleta: es un error visible, y en la única página que el
 * usuario le muestra a un tercero.
 *
 * Lo que había que mover no era esta pantalla sino `lib/modeloDeclarado.ts`,
 * que armaba sus oraciones con los números adentro. Ahora declara plantillas y
 * esta pantalla las cierra con `traducirAviso`, que es el contrato de
 * `lib/aviso.ts`. Las **citas** —el GUM, el manual de Copernicus, el paper de
 * SRTM— no se traducen nunca: una cita traducida deja de poder buscarse.
 */
import { formatearDecimales, formatearNumero, reescribirNumero } from '@arteytierra/i18n/numeros';
import { Ruler, MountainSnow, ClipboardCheck, Scale } from 'lucide-react';

import {
  declararSuperficie, declararDesnivel, incertidumbreDeCota, leerDeclaracion,
  FUENTE_GUM, K_95, MAGNITUD,
  type ModeloDeclarado, type RenglonRelevamiento,
} from '../lib/modeloDeclarado';
import { useTextos, useTextosRicos } from '../lib/contextoIdioma';
import { arboladoQueTapa } from '../lib/grillaElevacion';
import { NivelRelieveBloque } from './NivelRelieveBloque';
import type { NivelDeclarado } from '../lib/nivelRelieve';
import { avisoRelieveConArboles } from '../lib/hidrologiaPredio';
import { traducirAviso, traducirParrafo } from '../lib/textos';
import type { Traductor } from '@arteytierra/i18n/catalogo';
import type { DatosTopografia } from '../lib/topografia';
import type { Mojon } from '../lib/types';
import { useLocale } from '@/lib/contextoIdioma';
import type { Locale } from '@arteytierra/i18n/config';

/**
 * Cuánto puede estar corrido cada mojón dibujado sobre la imagen satelital.
 *
 * **Esto es un supuesto, no un dato publicado**, y por eso va impreso: no
 * existe una exactitud publicada para «un clic sobre una imagen satelital», que
 * mezcla el error de georreferenciación del mosaico con el pulso de quien
 * dibuja y con el zoom al que dibujó. Dos metros es del orden del píxel de la
 * imagen a los zooms con los que se trabaja.
 *
 * Va declarado para que se pueda discutir. Quien tenga la mensura del lote sabe
 * que su error es de centímetros y puede decirlo; quien dibujó a ojo sobre una
 * imagen vieja sabe que son más de dos metros. Con un supuesto escrito hay algo
 * que mover; sin él, no.
 */
const SIGMA_MOJON_ASUMIDO_M = 2;

/**
 * El nombre de cada magnitud cuando va adentro de una oración.
 *
 * La tabla del relevamiento dice «la posición de cada mojón · para superficie
 * del predio», con minúscula, y hasta la 2d-37 esa minúscula salía de un
 * `.toLowerCase()` sobre el nombre de la magnitud. Eso no se puede hacer con un
 * rótulo traducido: **bajarle la mayúscula es una decisión de idioma**, la
 * cadena que sale no existe en ningún archivo y nadie la puede traducir. Es la
 * misma falla que la clase de aridez de la 2d-34 y la forma corta de la
 * meteorización, y se arregla igual: la forma en oración está escrita, al lado
 * del nombre, y hay un test que las ata.
 *
 * La llave es el nombre tal como lo declara el motor, que es también su clave
 * de catálogo.
 */
export const MAGNITUD_EN_ORACION: Readonly<Record<string, string>> = {
  [MAGNITUD.superficie]: 'superficie del predio',
  [MAGNITUD.desnivel]:   'desnivel entre los dos puntos',
  [MAGNITUD.vaso]:       'volumen del vaso',
};

interface Props {
  mojones:  readonly Mojon[];
  topo?:    DatosTopografia | null;
  /** Qué parte del predio tiene árboles, si se midió la cobertura. */
  arboladoPct?: number | null;
  /** Para qué alcanza el relieve, si el informe no lo dijo ya en Topografía. */
  nivel?: NivelDeclarado | null;
  /** número o letra de la sección, para encajar con la numeración del informe */
  numero?:  string;
}

export function ModeloDeclaradoAnexo({ mojones, topo, arboladoPct = null, nivel = null, numero = 'B' }: Props) {
  const locale = useLocale();
  const t = useTextos();
  const tr = useTextosRicos();

  const superficie = declararSuperficie({
    mojones, sigma_vertice_m: SIGMA_MOJON_ASUMIDO_M,
  });

  const inc = incertidumbreDeCota(topo?.fuenteRelieve, topo?.pendiente_pct, topo?.pasoFuenteM);
  // El ± publicado es el del modelo contra lo que mide, y donde hay árboles lo que
  // mide es la copa: la distancia hasta el suelo no está adentro de ese intervalo.
  const conArboles = avisoRelieveConArboles(arboladoQueTapa(topo?.fuenteRelieve, arboladoPct));
  const desnivel = topo
    ? declararDesnivel({
        cota_alta_m: topo.elev_max,
        cota_baja_m: topo.elev_min,
        // La distancia entre el punto más alto y el más bajo del muestreo, que
        // es sobre lo que el desnivel del informe está medido.
        distancia_m: distanciaM(topo.escurrimiento.desde, topo.escurrimiento.hacia),
        fuente: topo.fuenteRelieve,
        pendiente_pct: topo.pendiente_pct,
      })
    : null;

  const declaradas = [superficie, desnivel].filter((d): d is ModeloDeclarado => d != null);
  if (declaradas.length === 0 && !topo) return null;

  // El pedido de relevamiento es uno solo: el productor hace un viaje, no dos.
  // Se juntan los renglones de las dos magnitudes y se ordenan por lo que cada
  // medición gana, que es lo que decide qué vale la pena cargar en la camioneta.
  const relevamiento: Array<RenglonRelevamiento & { de: string }> = declaradas.flatMap(d =>
    d.relevamiento.map(r => ({ ...r, de: d.magnitud })),
  );
  relevamiento.sort((a, b) => b.ganancia - a.ganancia);

  return (
    <section className="space-y-3">
      <div className="flex items-baseline gap-2 border-b border-bone-200 pb-2">
        <span className="text-xs font-bold text-moss-700 bg-moss-100 rounded px-1.5 py-0.5">{numero}</span>
        <h2 className="font-semibold text-base text-ink-950 uppercase tracking-wide">
          {t('Anexo — el modelo declarado')}
        </h2>
      </div>

      <p className="text-xs text-ink-700/70 leading-relaxed">
        {t('El anexo anterior dice de dónde salió cada dato. Este dice cuánto puede valer cada número. Los dos de abajo están arriba de todo el resto del informe: la superficie, de la que cuelgan la receptividad, el agua y el presupuesto, y el desnivel, del que cuelgan la pendiente, las curvas de nivel, los swales y la represa. Todo lo que se multiplica por ellos hereda su intervalo.')}
      </p>

      {/* ── La fuente de relieve y su exactitud, o la falta de ella ── */}
      <div className="rounded-lg border border-bone-200 bg-bone-50 p-3 space-y-1.5">
        <p className="text-xs font-semibold text-ink-900 flex items-center gap-1.5">
          <Scale className="w-3.5 h-3.5 text-moss-700 shrink-0" />
          {t('Lo que se asumió')}
        </p>
        <ul className="text-xs text-ink-700/70 leading-relaxed list-disc pl-4 space-y-1">
          <li>
            <span className="font-medium text-ink-800">{t('Modelo de elevación:')}</span>{' '}
            {t('{modelo}, celdas de {paso} m.', { modelo: t(inc.etiqueta), paso: inc.paso_m })}{' '}
            {inc.motivo
              ? <span className="text-clay-800">{traducirAviso(t, inc.motivo)}</span>
              : inc.exactitud!.rmse_publicado
              ? t('Error publicado contra LiDAR aéreo: {absoluta} m de error cuadrático medio, y {relativa} m al descontar el corrimiento medio de cada zona. Son las incertidumbres típicas que se usan acá.', {
                  absoluta: formatearDecimales(inc.exactitud!.rmse_publicado.abs_m, 2, locale),
                  relativa: formatearDecimales(inc.exactitud!.rmse_publicado.rel_m, 2, locale),
                })
              : t('Exactitud vertical publicada: {absoluta} m absoluta y {relativa} m punto a punto, las dos al 90 % ({base}). Convertidas a incertidumbre típica: {uAbsoluta} m y {uRelativa} m.', {
                  absoluta:   inc.exactitud!.le90_abs_m,
                  relativa:   inc.exactitud!.le90_rel_m!,
                  base:       t(inc.exactitud!.base_declarada!),
                  uAbsoluta:  formatearDecimales(inc.u_absoluta!, 2, locale),
                  uRelativa:  formatearDecimales(inc.u_relativa!, 2, locale),
                })}
            {inc.exactitud?.salvedad && <> {t(inc.exactitud.salvedad)}</>}
          </li>
          {conArboles && (
            <li className="text-clay-800">
              {traducirAviso(t, conArboles.titulo)}. {traducirParrafo(t, conArboles.detalle)}
            </li>
          )}
          <li>
            <span className="font-medium text-ink-800">{t('Corrimiento de cada mojón:')}</span>{' '}
            {tr(
              '{metros} m. *Es un supuesto y no un dato publicado*: no existe una exactitud publicada para un clic sobre una imagen satelital. Va escrito para que se pueda corregir — con la mensura del lote son centímetros.',
              { metros: SIGMA_MOJON_ASUMIDO_M },
              texto => <span className="italic">{texto}</span>,
            )}
          </li>
          <li>
            <span className="font-medium text-ink-800">{t('Factor de cobertura:')}</span>{' '}
            {t('k = {k}, que da un intervalo de ≈95 % de confianza.', { k: K_95 })}
          </li>
        </ul>
      </div>

      {nivel && <NivelRelieveBloque nivel={nivel} enPapel />}

      {/* ── Las magnitudes ── */}
      {declaradas.map(d => (
        <Magnitud key={d.magnitud} d={d} t={t} icono={
          d.unidad === 'm²'
            ? <Ruler className="w-3.5 h-3.5 text-moss-700 shrink-0" />
            : <MountainSnow className="w-3.5 h-3.5 text-moss-700 shrink-0" />
        } />
      ))}

      {/* ── El pedido de relevamiento ── */}
      {relevamiento.length > 0 && (
        <div className="rounded-lg border border-water-500/30 bg-water-500/5 p-3 space-y-2">
          <p className="text-xs font-semibold text-ink-900 flex items-center gap-1.5">
            <ClipboardCheck className="w-3.5 h-3.5 text-water-500 shrink-0" />
            {t('Lo que hay que ir a medir, y en qué orden')}
          </p>
          <p className="text-xs text-ink-700/70 leading-relaxed">
            {t('El orden no es una preferencia: sale de la cuenta. Para cada medición se vuelve a propagar todo el modelo con la incertidumbre que quedaría después de medirla, y lo que se informa es cuánto baja el intervalo. Medir algo que pone el 2 % de la varianza es un viaje al campo que no cambia el resultado, y por eso no está en esta lista.')}
          </p>
          <div className="rounded-lg border border-bone-200 overflow-hidden bg-white">
            <table className="w-full">
              <thead>
                <tr className="bg-bone-100">
                  <th className="py-1.5 px-3 text-xs font-semibold text-ink-700/60 text-left">{t('Qué medir')}</th>
                  <th className="py-1.5 px-3 text-xs font-semibold text-ink-700/60 text-left">{t('Con qué')}</th>
                  <th className="py-1.5 px-3 text-xs font-semibold text-ink-700/60 text-right">{t('Baja el intervalo')}</th>
                </tr>
              </thead>
              <tbody>
                {relevamiento.map((r, i) => (
                  <tr key={`${r.de}-${r.id}`} className={`border-t border-bone-100 ${i % 2 === 1 ? 'bg-bone-50/60' : ''}`}>
                    <td className="py-1.5 px-3 text-xs text-ink-800">
                      {t(r.medicion.que)}
                      <span className="block text-ink-700/50">
                        {t('para {magnitud}', { magnitud: t(enOracion(r.de)) })}
                      </span>
                    </td>
                    <td className="py-1.5 px-3 text-xs text-ink-800">
                      {t(r.medicion.como)}
                      {r.medicion.esfuerzo && (
                        <span className="block text-ink-700/50">{t(r.medicion.esfuerzo)}</span>
                      )}
                    </td>
                    <td className="py-1.5 px-3 text-xs font-mono text-ink-800 text-right align-top">
                      −{Math.round(r.ganancia * 100)} %
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-ink-700/60 leading-relaxed">
            {t('Con eso medido, el cálculo siguiente no es el mismo cálculo con más decimales: es otro cálculo. Es lo que convierte esta entrega en un ciclo.')}
          </p>
        </div>
      )}

      {/* ── Cómo se declara ── */}
      <div className="rounded-lg border border-bone-200 bg-white p-3 space-y-2">
        <p className="text-xs font-semibold text-ink-900">{t('Por qué los números vienen con un ±')}</p>
        <p className="text-xs text-ink-700/70 leading-relaxed">
          {t('Porque hay un estándar internacional que dice cómo se declara un resultado medido, y es el mismo que usa un laboratorio de calibración. De ahí sale todo: una cota publicada como «±a» se convierte en incertidumbre típica dividiendo por √3; un intervalo publicado al 90 % se divide por 1,64; las incertidumbres de las entradas se combinan por la ley de propagación, que compone las derivadas del modelo y no los números sueltos; el resultado se expande por k para dar un intervalo de confianza; y la incertidumbre se imprime con dos cifras significativas y el valor se redondea al mismo lugar.')}
        </p>
        <p className="text-xs text-ink-700/70 leading-relaxed">
          {t('Ese último punto es el que más cambia lo que se ve en pantalla. Escribir «1.247,38 m³» cuando la incertidumbre es de 600 m³ no es más preciso: es menos honesto, porque las cifras de la derecha son ruido con aspecto de dato. Y cuando el intervalo termina siendo más ancho que el propio valor, el número sirve para saber el orden de magnitud y para decidir qué medir, no para dimensionar una obra.')}
        </p>
        <p className="text-xs text-ink-700/50 leading-relaxed border-t border-bone-100 pt-2">
          {FUENTE_GUM}
          {inc.exactitud && <> · {inc.exactitud.fuente}</>}
        </p>
      </div>
    </section>
  );
}

/**
 * La forma en oración de una magnitud, o su nombre si no la tiene declarada.
 *
 * El `??` no es defensivo de más: el motor puede declarar una magnitud nueva
 * —el movimiento de suelo, la receptividad— antes de que alguien escriba su
 * forma en minúscula, y entonces sale con mayúscula adentro de la oración, que
 * es raro pero legible. Lo que no puede pasar es que salga en castellano, y el
 * test de la tabla lo controla.
 */
function enOracion(magnitud: string): string {
  return MAGNITUD_EN_ORACION[magnitud] ?? magnitud;
}

// ─── Una magnitud declarada ───────────────────────────────────────────────────

function Magnitud({ d, icono, t }: { d: ModeloDeclarado; icono: React.ReactNode; t: Traductor }) {
  const locale = useLocale();
  const r = d.redondeo;
  return (
    <div className="rounded-lg border border-bone-200 bg-white p-3 space-y-2">
      <div className="flex items-baseline justify-between gap-3 flex-wrap">
        <p className="text-xs font-semibold text-ink-900 flex items-center gap-1.5">
          {icono}
          {t(d.magnitud)}
        </p>
        <p className="font-mono text-sm font-bold text-ink-950">
          {reescribirNumero(r.valorTexto, locale)} ± {reescribirNumero(r.uTexto, locale)} {d.unidad}
          {d.relativa != null && (
            <span className="font-sans font-normal text-xs text-ink-700/50">
              {' '}({formatearDecimales(d.relativa * 100, 0, locale)} %, k = {formatearNumero(d.k, locale)})
            </span>
          )}
        </p>
      </div>

      {/* Los metros cuadrados son la unidad en la que trabaja la fórmula; las
          hectáreas son la unidad del campo, y el informe habla en hectáreas. */}
      {d.unidad === 'm²' && Math.abs(r.valor) >= 10_000 && (
        <p className="font-mono text-xs text-ink-700/60">
          = {formatearDecimales(r.valor / 10_000, 2, locale)} ± {formatearDecimales(r.u / 10_000, 2, locale)} ha
        </p>
      )}

      <p className="text-xs text-ink-700/60 leading-relaxed">
        <span className="font-medium text-ink-800">{t('El modelo:')}</span> {traducirAviso(t, d.modelo)}.
      </p>

      <div className="rounded-lg border border-bone-200 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-bone-100">
              <th className="py-1 px-2.5 text-xs font-semibold text-ink-700/60 text-left">{t('Entrada')}</th>
              <th className="py-1 px-2.5 text-xs font-semibold text-ink-700/60 text-right">u</th>
              <th className="py-1 px-2.5 text-xs font-semibold text-ink-700/60 text-right">{t('Aporta')}</th>
              <th className="py-1 px-2.5 text-xs font-semibold text-ink-700/60 text-left">{t('De dónde sale')}</th>
            </tr>
          </thead>
          <tbody>
            {d.propagacion.contribuciones.map((c, i) => {
              const e = d.entradas.find(x => x.id === c.id);
              return (
                <tr key={c.id} className={`border-t border-bone-100 ${i % 2 === 1 ? 'bg-bone-50/60' : ''}`}>
                  <td className="py-1 px-2.5 text-xs text-ink-800">
                    {t(c.rotulo)}
                    <span className="text-ink-700/40"> {t('· tipo {tipo}', { tipo: e?.tipo ?? 'B' })}</span>
                  </td>
                  <td className="py-1 px-2.5 text-xs font-mono text-ink-800 text-right">
                    {e ? `${fmt(e.u, locale)} ${e.unidad}` : '—'}
                  </td>
                  <td className={`py-1 px-2.5 text-xs font-mono text-right ${
                    c.fraccion < 0.005 ? 'text-moss-800' : 'text-ink-800'
                  }`}>
                    {c.fraccion < 0.005 ? '0 %' : `${formatearDecimales(c.fraccion * 100, 0, locale)} %`}
                  </td>
                  <td className="py-1 px-2.5 text-xs text-ink-700/60 leading-snug">
                    {e ? traducirAviso(t, e.origen) : '—'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {d.advertencias.length > 0 && (
        <ul className="text-xs text-clay-800 leading-relaxed list-disc pl-4 space-y-1">
          {d.advertencias.map((a, i) => <li key={i}>{traducirAviso(t, a)}</li>)}
        </ul>
      )}

      <p className="text-xs text-ink-700/40 leading-relaxed">
        {traducirAviso(t, leerDeclaracion(d))}
      </p>
    </div>
  );
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function fmt(n: number, locale: Locale): string {
  if (!Number.isFinite(n)) return '—';
  if (n === 0) return '0';
  const dec = n < 0.1 ? 3 : n < 10 ? 2 : n < 1000 ? 1 : 0;
  return formatearDecimales(n, dec, locale);
}

function distanciaM(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number },
): number {
  const latMedia = ((a.lat + b.lat) / 2) * Math.PI / 180;
  const dx = (b.lng - a.lng) * 111_320 * Math.cos(latMedia);
  const dy = (b.lat - a.lat) * 111_320;
  return Math.hypot(dx, dy);
}

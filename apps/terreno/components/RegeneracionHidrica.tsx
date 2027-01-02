'use client';

import { useEffect, useMemo, useState } from 'react';
import { CircleHelp, Equal, Info, TrendingDown, TrendingUp, type LucideIcon } from 'lucide-react';
import type { EntradaBitacora } from '@/lib/bitacora';
import { NOMBRE_PLAN } from '@/lib/entitlements';
import { useOracion, useTextos, useTextosRicos } from '@/lib/contextoIdioma';
import {
  indicadorRegeneracion, obtenerDatosDelProyecto,
  CAMBIO_MINIMO_SUELO, DIAS_MISMA_EPOCA, FUENTES_REGENERACION, PUNTOS_AL_PASO,
  RADIO_MISMO_LUGAR_M, TITULOS_LINEA,
  type DatosDelProyecto, type LineaRegeneracion, type Naturaleza, type Sentido,
} from '@/lib/regeneracion';
import { tendenciaDelVigor } from '@/lib/vegetacion';
import type { PedidosDelSatelite } from '@/hooks/useSatelite';

/**
 * El indicador de regeneración hídrica.
 *
 * La última pieza del plan de seis, y va al final de lo que se lee y antes de lo
 * que se escribe: junta el agua y la vegetación que están arriba con lo que
 * alguien anota abajo, y lo que pide —salir a medir— se hace en ese formulario.
 *
 * ## Lo que no hace
 *
 * No pone una nota. Qué se califica, qué sólo se muestra y por qué está en el
 * encabezado de `lib/regeneracion.ts`; acá se escribe en el desplegable del pie,
 * porque quien lo lee tiene derecho a preguntarse dónde está el número.
 *
 * ## Por qué espera al satélite
 *
 * El vigor puede tardar casi un minuto la primera vez. Dar el resultado sin él y
 * cambiarlo después haría que alguien lea «todavía no hay con qué decirlo», cierre
 * la pantalla y se quede con eso.
 */

const DISTINTIVOS: Readonly<Record<Sentido, { texto: string; icono: LucideIcon; clase: string }>> = {
  mejora:   { texto: 'Mejora', icono: TrendingUp, clase: 'bg-moss-100 text-moss-800' },
  empeora:  { texto: 'Empeora', icono: TrendingDown, clase: 'bg-clay-100 text-clay-800' },
  igual:    { texto: 'No se distingue un cambio', icono: Equal, clase: 'bg-bone-200 text-ink-800' },
  sin_base: { texto: 'Todavía no se sabe', icono: CircleHelp, clase: 'bg-sun-100 text-ink-800' },
  dato:     { texto: 'No se califica', icono: Info, clase: 'bg-bone-100 text-ink-700' },
};

const RECUADRO: Readonly<Record<Exclude<Sentido, 'dato'>, string>> = {
  mejora: 'border-moss-200 bg-moss-50/60',
  empeora: 'border-clay-200 bg-clay-50/60',
  igual: 'border-bone-300 bg-bone-50',
  sin_base: 'border-sun-200 bg-sun-50/60',
};

const DE_DONDE: Readonly<Record<Naturaleza, string>> = {
  satelite: 'Desde el satélite',
  campo: 'Medido a pie',
  calculado: 'Calculado',
};

function Linea({ linea }: { linea: LineaRegeneracion }) {
  const t = useTextos();
  const decir = useOracion();
  const { texto, icono: Icono, clase } = DISTINTIVOS[linea.sentido];
  return (
    <li className="border-bone-200 border-t py-4">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <h3 className="text-ink-950 text-base font-semibold">{t(TITULOS_LINEA[linea.id])}</h3>
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${clase}`}>
          <Icono className="h-3.5 w-3.5" aria-hidden />
          {t(texto)}
        </span>
      </div>
      {linea.lecturas.map((a) => (
        <p key={a.clave} className="text-ink-700 mt-1.5 text-sm leading-relaxed">{decir(a)}</p>
      ))}
      {linea.datos.length > 0 && (
        <ul className="text-ink-700 mt-2 space-y-1 text-sm leading-relaxed">
          {linea.datos.map((d, i) => (
            <li key={i}>
              <span className="text-ink-700/70 text-xs">{t(DE_DONDE[d.naturaleza])} · </span>
              {decir(d.aviso)}
            </li>
          ))}
        </ul>
      )}
      {linea.aclaraciones.map((a) => (
        <p key={a.clave} className="text-ink-700/80 mt-2 text-xs leading-relaxed">{decir(a)}</p>
      ))}
    </li>
  );
}

export function RegeneracionHidrica({
  proyectoId, satelite, entradas, onMedir,
}: {
  proyectoId: string;
  satelite: PedidosDelSatelite;
  /** Las de este predio, ya leídas. */
  entradas: readonly EntradaBitacora[];
  /** Abre en el formulario la guía para medir el suelo cubierto. */
  onMedir: () => void;
}) {
  const t = useTextos();
  const tr = useTextosRicos();
  const decir = useOracion();
  const [hoy] = useState(() => new Date());
  const [proyecto, setProyecto] = useState<DatosDelProyecto | null>(null);
  const [fallo, setFallo] = useState(false);

  useEffect(() => {
    let vivo = true;
    setProyecto(null);
    setFallo(false);
    obtenerDatosDelProyecto(proyectoId)
      .then((d) => { if (vivo) setProyecto(d); })
      .catch(() => { if (vivo) setFallo(true); });
    return () => { vivo = false; };
  }, [proyectoId]);

  const { agua, vegetacion } = satelite;
  const midiendo = agua.estado === 'cargando' || vegetacion.estado === 'cargando';
  const sinSatelite = agua.estado === 'error' || vegetacion.estado === 'error';

  const indicador = useMemo(() => {
    if (!proyecto || midiendo) return null;
    return indicadorRegeneracion({
      ...proyecto,
      espejo: agua.estado === 'listo' ? agua.serie.mediciones : null,
      vigor: vegetacion.estado === 'listo' ? tendenciaDelVigor(vegetacion.serie, hoy) : null,
      bitacora: entradas,
      hoy,
    });
  }, [proyecto, midiendo, agua, vegetacion, entradas, hoy]);

  return (
    <section className="border-bone-200 mt-6 rounded-xl border bg-white p-5 shadow-paper">
      <p className="eyebrow">{t('Regeneración hídrica')}</p>
      <h2 className="font-display text-ink-950 mt-2 text-2xl leading-tight">
        {t('¿El predio se está regenerando?')}
      </h2>

      {!indicador && (
        <p className="text-ink-700/75 mt-3 text-sm leading-relaxed">
          {fallo
            ? t('No se pudieron leer los datos del proyecto. Volvé a abrir esta pantalla en un rato.')
            : midiendo
              ? t('Esperando lo que mide el satélite. El resultado sale cuando llega todo, para no decir una cosa ahora y otra en un minuto.')
              : t('Leyendo el proyecto…')}
        </p>
      )}

      {indicador && (
        <>
          <p className={`text-ink-950 mt-4 rounded-lg border p-4 text-sm leading-relaxed ${RECUADRO[indicador.sentido]}`}>
            {decir(indicador.titular)}
          </p>
          {agua.estado === 'plan' && (
            <p className="text-ink-700/80 mt-3 text-sm leading-relaxed">
              {t('Falta lo que mide el satélite, que está incluido en el plan {plan}.', { plan: NOMBRE_PLAN[agua.plan] })}
            </p>
          )}
          {sinSatelite && (
            <p className="text-ink-700/80 mt-3 text-sm leading-relaxed">
              {t('El satélite no contestó del todo, así que falta parte de lo que mide.')}
            </p>
          )}

          <ul className="mt-5">
            {indicador.lineas.map((l) => <Linea key={l.id} linea={l} />)}
          </ul>

          <div className="border-bone-200 border-t pt-4">
            <h3 className="text-ink-950 text-base font-semibold">{t('Para saberlo mejor')}</h3>
            <ul className="text-ink-700 mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed">
              {indicador.pasos.map((a) => <li key={a.clave}>{decir(a)}</li>)}
            </ul>
            <button
              type="button" onClick={onMedir}
              className="border-moss-600 text-moss-700 mt-3 rounded-lg border px-3 py-1.5 text-sm"
            >
              {t('Medir el suelo cubierto')}
            </button>
          </div>

          <details className="mt-5 text-sm">
            <summary className="text-moss-700 cursor-pointer">{t('Cómo se arma y de dónde sale')}</summary>
            <div className="text-ink-700/80 mt-3 space-y-2 text-xs leading-relaxed">
              <p>
                {tr('*No hay una nota, y es a propósito.* Para sumar todo en un número habría que decidir cuánto carbono vale un milímetro de agua, y eso no lo publicó nadie. Se usa la regla del indicador ODS 15.3.1 de Naciones Unidas para juntar partes que no se suman: si una empeora, el conjunto empeora. Las partes son otras, así que esto no es ese indicador.', undefined,
                  (x) => <strong className="text-ink-950">{x}</strong>)}
              </p>
              <p>{t('Se califican la cobertura y el agua que entra al suelo, porque se pueden volver a medir y se sabe cuánto error tienen. El agua guardada y el carbono se muestran sin calificar.')}</p>
              <p>
                {t('El suelo cubierto se compara con el mismo lugar, a menos de {radio} m, y en la misma época de otro año, con hasta {dias} días de diferencia. Esos dos números son criterio de acequia. Un cambio se nombra desde {cambio} puntos: es lo que pueden diferir dos caminatas de {puntos} puntos sin que haya cambiado nada. Si mediste en varios lugares, cuenta el que más cayó.', {
                  radio: RADIO_MISMO_LUGAR_M, dias: DIAS_MISMA_EPOCA,
                  cambio: CAMBIO_MINIMO_SUELO, puntos: PUNTOS_AL_PASO,
                })}
              </p>
              <p>{t('Las mediciones salen de esta bitácora: son las que traen un porcentaje y dicen «suelo cubierto» en la nota.')}</p>
              <ul className="list-disc space-y-1 pl-4">
                {FUENTES_REGENERACION.map((f) => <li key={f}>{t(f)}</li>)}
              </ul>
            </div>
          </details>
        </>
      )}
    </section>
  );
}

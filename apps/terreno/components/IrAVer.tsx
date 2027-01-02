'use client';

/** Los puntos que marcó el modelo y falta ir a ver, en la pantalla que se abre en el campo. */
import type { EntradaBitacora } from '@/lib/bitacora';
import { useTextos } from '@/lib/contextoIdioma';
import { QUE_MIRAR, separarVistos, type PuntoAVer } from '@/lib/irAVer';

export function IrAVer({ puntos, entradas, onAnotar }: {
  puntos: readonly PuntoAVer[];
  entradas: readonly EntradaBitacora[];
  onAnotar: (p: PuntoAVer) => void;
}) {
  const t = useTextos();
  if (puntos.length === 0) return null;
  const { faltan, vistos } = separarVistos(puntos, entradas);
  return (
    <section className="border-bone-200 mt-6 rounded-xl border bg-white p-5 shadow-paper">
      <p className="eyebrow">{t('Para ir a ver después de la lluvia')}</p>
      <p className="text-ink-700 mt-2 text-sm leading-relaxed">
        {faltan.length === 0
          ? t('Ya fuiste a ver todo lo que marcaste en el mapa.')
          : t('Son puntos marcados en el mapa. Andá cuando haya bajado el agua y anotá qué encontraste.')}
      </p>
      <ul className="divide-bone-200 mt-2 divide-y">
        {faltan.map(p => (
          <li key={p.id} className="py-3">
            <p className="text-ink-950 text-sm font-medium">{p.nombre}</p>
            <p className="text-ink-700 mt-1 text-sm leading-relaxed">{t(QUE_MIRAR[p.que].texto)}</p>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              <span className="text-ink-700/70 text-xs">{p.lat.toFixed(5)}, {p.lng.toFixed(5)}</span>
              <button type="button" onClick={() => onAnotar(p)} className="border-water-500 text-water-700 rounded-lg border px-3 py-1.5 text-sm">
                {t('Anotar lo que vi')}
              </button>
            </div>
          </li>
        ))}
      </ul>
      {faltan.length > 0 && vistos.length > 0 && (
        <p className="text-ink-700/70 mt-2 text-xs">{t('Ya vistos: {vistos} de {total}.', { vistos: vistos.length, total: puntos.length })}</p>
      )}
    </section>
  );
}

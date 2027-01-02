'use client';

/** Qué dice la capa de humedad, qué no, y qué se hace con los bajos en esta ecorregión. */
import { useOracion, useTextos } from '@/lib/contextoIdioma';
import type { BiomaFicha } from '@/lib/biomaTipos';
import { saberesDeLosBajos, type HumedadDelPredio } from '@/lib/humedadTopografica';
import { MarcaCastellano } from '../MarcaCastellano';

export function LecturaHumedad({ humedad, ficha }: { humedad: HumedadDelPredio; ficha: BiomaFicha | null }) {
  const t = useTextos();
  const oracion = useOracion();
  const saberes = saberesDeLosBajos(ficha);
  const laminar = ficha?.flujoLaminar;
  return (
    <div className="mx-3 mb-2 space-y-1.5 text-[10px] leading-snug text-ink-700">
      {humedad.orden && <p>{t('Compara lugares de este predio entre sí según el relieve. No es humedad medida: supone suelo parejo y agua que corre cerca de la superficie.')}</p>}
      {humedad.avisos.map(a => <p key={a.clave} className="text-clay-800">{oracion(a)}</p>)}
      {humedad.orden && (laminar || saberes.length > 0) && (
        <div className="rounded-lg border border-bone-200 bg-bone-50 p-2 space-y-1.5">
          <p className="font-semibold text-moss-900">{t('Los bajos en esta ecorregión')}<MarcaCastellano /></p>
          {laminar && <p>{laminar.mecanismo}</p>}
          {saberes.map(s => <p key={s.cultura}><span className="font-semibold">{s.cultura}.</span> {s.practicas}</p>)}
        </div>
      )}
    </div>
  );
}

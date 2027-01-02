'use client';

/**
 * El perfil del recorrido del agua, al pie de la Vista 3D, con lo que hay que
 * saber para leerlo: dónde sale del predio, qué hoyas cruza y de qué relieve
 * sale la cota.
 */
import { Pause, Play } from 'lucide-react';
import { formatearDecimales } from '@arteytierra/i18n/numeros';
import { useLocale, useTextos } from '@/lib/contextoIdioma';
import { useTextoRelieve } from '@/lib/contextoRelieve';
import { formatearLongitud } from '@/lib/dibujos';
import type { RecorridoAgua } from '@/lib/recorridoAgua';
import { PerfilPanel } from './PerfilPanel';

interface Props {
  recorrido: RecorridoAgua;
  posicion: number;
  andando: boolean;
  onMarcha: () => void;
  onHover: (p: { lat: number; lng: number } | null) => void;
  onClose: () => void;
}

export function RecorridoAguaDock({ recorrido, posicion, andando, onMarcha, onHover, onClose }: Props) {
  const t = useTextos();
  const locale = useLocale();
  const relieve = useTextoRelieve(t('el modelo de elevación'));
  const metros = (m: number) => formatearLongitud(m, locale);
  const { hoyas, sale_del_predio_m: sale } = recorrido;
  const honda = hoyas.reduce<RecorridoAgua['hoyas'][number] | null>(
    (a, b) => (a && a.profundidad_m >= b.profundidad_m ? a : b), null);

  return (
    <PerfilPanel
      perfil={recorrido.perfil}
      vertices={recorrido.vertices}
      nombre={t('Por dónde corre el agua')}
      color="#00838F"
      tono="agua"
      posicion_m={posicion}
      onHover={onHover}
      onClose={onClose}
      acciones={
        <button onClick={onMarcha} title={andando ? t('Pausar el recorrido') : t('Recorrer el cauce')}
          className="flex items-center justify-center w-6 h-6 rounded-full border border-ink-200 text-ink-800 hover:bg-bone-100 transition-colors">
          {andando ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>
      }
      nota={
        <>
          {sale != null && <>{t('Sale del predio a los {distancia}.', { distancia: metros(sale) })}{' '}</>}
          {honda && <>{t('Hoyas en el camino: {n}; la más honda tiene {profundidad} m y está a los {distancia}. Puede ser un bajo donde el agua se junta o un error del modelo: se resuelve yendo a verla.', {
            n: hoyas.length, profundidad: formatearDecimales(honda.profundidad_m, 1, locale), distancia: metros(honda.distancia_m),
          })}{' '}</>}
          {t('Cotas de {relieve}. Es un recorrido: no dice cuánta agua pasa ni a qué velocidad.', { relieve })}
        </>
      }
    />
  );
}

'use client';

import { useEffect, useMemo, useState } from 'react';
import { Marker, Popup } from 'react-leaflet';
import { formatearNumero } from '@arteytierra/i18n/numeros';
import { CATEGORIAS_BITACORA, type EntradaBitacora } from '@/lib/bitacora';
import { urlDeFoto } from '@/lib/bitacoraCliente';
import { ICONOS_BITACORA, lugaresAnotados } from '@/lib/bitacoraEnMapa';
import { useLocale, useTextos } from '@/lib/contextoIdioma';
import { fechaCorta } from '@/lib/fechaCorta';
import { crearIconoBitacora } from './iconos';

/**
 * Lo anotado en el campo, sobre el mapa. Sólo para mirar.
 *
 * Adentro del globo no hay ningún `<p>`: la hoja de estilos de Leaflet le pone un
 * margen de más de una línea a cada uno, con más especificidad que una clase.
 */
export function BitacoraLayer({ entradas, interactivo }: {
  entradas: readonly EntradaBitacora[];
  /**
   * Falso mientras el próximo clic va a poner algo en el mapa. Lo anotado cae
   * justo encima de las obras, y un marcador que se queda con el clic no deja
   * dibujar donde más hace falta.
   */
  interactivo: boolean;
}) {
  const t = useTextos();
  const lugares = useMemo(() => lugaresAnotados(entradas), [entradas]);
  return (
    <>
      {lugares.map((lugar) => {
        const [ultima] = lugar;
        return (
          // `interactive` sólo se lee al crear el marcador: por eso va en la llave.
          <Marker
            key={`${ultima.id}-${interactivo}`}
            position={[ultima.lat, ultima.lng]}
            icon={crearIconoBitacora(ICONOS_BITACORA[ultima.categoria], lugar.length)}
            title={`${fechaCorta(ultima.fecha, t)} · ${t(CATEGORIAS_BITACORA[ultima.categoria].etiqueta)}`}
            interactive={interactivo}
            keyboard={interactivo}
          >
            {interactivo && (
              <Popup minWidth={210} maxWidth={270} maxHeight={300}>
                <ul className="space-y-2.5 font-sans">
                  {lugar.map((e) => <Entrada key={e.id} entrada={e} />)}
                </ul>
              </Popup>
            )}
          </Marker>
        );
      })}
    </>
  );
}

function Entrada({ entrada: e }: { entrada: EntradaBitacora }) {
  const locale = useLocale();
  const t = useTextos();
  return (
    <li className="border-bone-200 border-t pt-2.5 text-xs leading-relaxed first:border-t-0 first:pt-0">
      <div className="text-ink-950 font-semibold">
        {fechaCorta(e.fecha, t)} · {t(CATEGORIAS_BITACORA[e.categoria].etiqueta)}
      </div>
      <div className="text-ink-700 mt-1 whitespace-pre-line">{e.nota}</div>
      {e.medicion_valor !== null && e.medicion_unidad && (
        <div className="text-water-700 mt-1">
          {t('Medido en el campo: {valor} {unidad}', {
            valor:  formatearNumero(e.medicion_valor, locale, { decimalesMax: 2 }),
            unidad: e.medicion_unidad,
          })}
        </div>
      )}
      {e.fotos.length > 0 && <Fotos caminos={e.fotos} />}
    </li>
  );
}

/** Se piden recién al abrir el globo: cada una necesita su URL firmada. */
function Fotos({ caminos }: { caminos: readonly string[] }) {
  const t = useTextos();
  const [urls, setUrls] = useState<ReadonlyArray<string | null> | null>(null);

  useEffect(() => {
    let vivo = true;
    void Promise.all(caminos.map((c) => urlDeFoto(c).catch(() => null)))
      .then((u) => { if (vivo) setUrls(u); });
    return () => { vivo = false; };
  }, [caminos]);

  return (
    <>
      <div className="mt-1.5 flex gap-1.5">
        {caminos.map((c, i) => {
          const url = urls?.[i];
          // El hueco mide lo mismo que la foto: el globo ya se acomodó cuando llega.
          if (!url) return <span key={c} className="bg-bone-200 h-16 w-16 rounded" />;
          return (
            <a key={c} href={url} target="_blank" rel="noopener noreferrer">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={url} alt={t('Foto de campo')} className="h-16 w-16 rounded object-cover" />
            </a>
          );
        })}
      </div>
      {urls?.includes(null) && (
        <div className="text-ink-700/75 mt-1">{t('No se pudieron traer todas las fotos.')}</div>
      )}
    </>
  );
}

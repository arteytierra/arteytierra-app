'use client';

import { useState } from 'react';
import { ShieldCheck, TriangleAlert, OctagonAlert, ChevronDown } from 'lucide-react';
import type { Confianza, FuenteDato, NivelAviso } from '@/lib/hidrologiaPredio';
import { useTextos } from '@/lib/contextoIdioma';
import { traducirAviso, traducirParrafo } from '@/lib/textos';

/**
 * Salud del cálculo (H2).
 *
 * El patrón que InfoDrainage llama "health check" y que acá no existía: la app
 * siempre devuelve un número, y hasta ahora no decía cuánto valía ese número.
 * Un swale dimensionado con la lluvia real de 40 años de serie y un swale
 * dimensionado con los 50 mm inventados por defecto se veían exactamente igual.
 *
 * Este bloque muestra qué datos entraron de verdad, qué se asumió y qué avisos
 * hay sobre la validez del método. Se estrenó en Swales y hoy corre también en
 * Cuenca, Represa y Erosión: el contrato es `Confianza`, así que cada
 * herramienta le pasa el suyo (`lib/saludCalculo.ts`).
 *
 * Cada una declara sólo las fuentes que de verdad usa —la erosión no mira el
 * clima, la represa no compone un CN— para que un casillero tachado signifique
 * siempre lo mismo: "esto le falta a ESTE cálculo".
 *
 * **Lo que traduce y lo que no.** El marco es de acá y está en el catálogo: el
 * nivel de confianza, los casilleros de fuente, el recuento de observaciones.
 * El texto de cada aviso lo escribe `lib/saludCalculo.ts`, y desde la 2d-22 no
 * llega como una oración terminada sino como `Aviso`: un título y un párrafo
 * de plantillas con sus valores, que se cierran acá con `traducirAviso` y
 * `traducirParrafo`. Así que este bloque ya no decide nada sobre el idioma de
 * los avisos: los imprime en el que haya. Que salgan en portugués depende de
 * que el catálogo tenga esas oraciones, que es la rebanada siguiente.
 */

interface EstiloNivel {
  label: string;
  borde: string;
  fondo: string;
  texto: string;
  Icono: typeof ShieldCheck;
}

// Los `label` son la clave y se traducen donde se dibujan: este record se
// evalúa al importar, antes de que exista una request. El tipo vive aparte
// porque el guardia de traducción recorta el bloque declarado hasta el primer
// `}` de la primera columna, y un tipo escrito ací adentro lo cerraba antes
// de llegar a los rótulos.
const ESTILO: Record<Confianza['nivel'], EstiloNivel> = {
  alta:  { label: 'Confianza alta',  borde: 'border-teal-200',  fondo: 'bg-teal-50/60',  texto: 'text-teal-800',  Icono: ShieldCheck },
  media: { label: 'Confianza media', borde: 'border-amber-200', fondo: 'bg-amber-50/60', texto: 'text-amber-800', Icono: TriangleAlert },
  baja:  { label: 'Confianza baja',  borde: 'border-orange-300', fondo: 'bg-orange-50/70', texto: 'text-orange-800', Icono: OctagonAlert },
};

const ICONO_AVISO: Record<NivelAviso, { Icono: typeof ShieldCheck; color: string }> = {
  ok:     { Icono: ShieldCheck,  color: 'text-teal-600' },
  aviso:  { Icono: TriangleAlert, color: 'text-amber-600' },
  alerta: { Icono: OctagonAlert,  color: 'text-orange-600' },
};

export function SaludCalculo({ confianza, titulo = 'Salud del cálculo', plegada = false }: {
  confianza: Confianza;
  titulo?: string;
  /** Arranca cerrada aunque haya observaciones: el nivel y cuántas son se ven igual. */
  plegada?: boolean;
}) {
  const t = useTextos();
  const [abierto, setAbierto] = useState(!plegada && confianza.nivel !== 'alta');
  const est = ESTILO[confianza.nivel];
  const { Icono } = est;

  const pendientes = confianza.avisos.filter(a => a.nivel !== 'ok').length;

  return (
    <div className={`rounded-lg border ${est.borde} ${est.fondo} overflow-hidden`}>
      <button
        onClick={() => setAbierto(v => !v)}
        className="w-full flex items-center gap-2 px-3 py-2 text-left"
        aria-expanded={abierto}
      >
        <Icono className={`w-3.5 h-3.5 shrink-0 ${est.texto}`} />
        <span className={`text-[11px] font-semibold ${est.texto}`}>{t(est.label)}</span>
        <span className="text-[10px] text-ink-700/75 ml-auto mr-1">
          {/* Tres oraciones y no una con una `s` pegada: el plural es
              gramática, no interpolación. */}
          {pendientes === 0
            ? t('sin observaciones')
            : pendientes === 1
            ? t('1 observación')
            : t('{cuantas} observaciones', { cuantas: pendientes })}
        </span>
        <ChevronDown className={`w-3 h-3 text-ink-700/45 transition-transform ${abierto ? 'rotate-180' : ''}`} />
      </button>

      {abierto && (
        <div className="px-3 pb-3 space-y-2">
          <Fuentes fuentes={confianza.fuentes} />
          <p className="text-[9px] uppercase tracking-wide text-ink-700/75 font-semibold pt-0.5">{t(titulo)}</p>
          <ul className="space-y-1.5">
            {confianza.avisos.map(a => {
              const { Icono: I, color } = ICONO_AVISO[a.nivel];
              return (
                <li key={a.id} className="flex gap-1.5">
                  <I className={`w-3 h-3 shrink-0 mt-[2px] ${color}`} />
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold text-ink-900 leading-snug">{traducirAviso(t, a.titulo)}</p>
                    <p className="text-[9px] text-ink-700/75 leading-snug mt-0.5">{traducirParrafo(t, a.detalle)}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

/** Orden fijo, de lo más estructural a lo más variable. */
const NOMBRE_FUENTE: Array<[FuenteDato, string]> = [
  ['relieve', 'Relieve'],
  ['suelo', 'Suelo'],
  ['cobertura', 'Cobertura'],
  ['clima', 'Clima'],
];

function Fuentes({ fuentes }: { fuentes: Confianza['fuentes'] }) {
  const t = useTextos();
  // Sólo los casilleros que la herramienta declaró: los que no usa ni aparecen.
  const items = NOMBRE_FUENTE
    .filter(([k]) => fuentes[k] !== undefined)
    .map(([k, nombre]) => [nombre, fuentes[k]!] as const);
  if (items.length === 0) return null;
  return (
    <div className="flex gap-1.5">
      {items.map(([nombre, ok]) => (
        <span
          key={nombre}
          title={ok
            ? t('{fuente}: dato del predio', { fuente: t(nombre) })
            : t('{fuente}: sin cargar, se asumió un valor neutro', { fuente: t(nombre) })}
          className={`text-[9px] font-semibold px-1.5 py-0.5 rounded ${
            ok ? 'bg-teal-100 text-teal-800' : 'bg-bone-200 text-ink-700/50 line-through'
          }`}
        >
          {t(nombre)}
        </span>
      ))}
    </div>
  );
}

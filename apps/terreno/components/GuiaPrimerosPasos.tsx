'use client';

import { useState, type ReactNode } from 'react';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { PRIMEROS_PASOS, ROTULO_HERRAMIENTA, type IdPaso, type PrimerPaso } from '@/lib/guia';
import {
  estaHecho, paraQue, pasoActual, pasoSiguiente, type HechosDelProyecto,
} from '@/lib/primerosPasos';
import { useTextos } from '@/lib/contextoIdioma';
import { RespuestasDeLaGuia } from './RespuestasDeLaGuia';

/**
 * La solapa «Guía» del panel flotante: los primeros pasos, en el orden de la
 * Escala de Permanencia.
 *
 * Explica cómo se usa la app y no dice ningún número del predio; de eso se
 * ocupa la otra solapa. No escribe contenido propio: los pasos y sus porqués
 * salen de `lib/guia.ts`, igual que la página `/guia`.
 */

interface Props {
  hechos: HechosDelProyecto;
  /** Todavía no dijo si conoce la app. */
  presentando: boolean;
  onPresentada: (conoce: boolean) => void;
  onAbrir: (destino: PrimerPaso['abre']) => void;
  /** El campo para preguntar, si hay quien conteste. */
  children?: ReactNode;
}

export function GuiaPrimerosPasos({ hechos, presentando, onPresentada, onAbrir, children }: Props) {
  const t = useTextos();
  const actual = pasoActual(hechos);
  /** El paso que la persona fue a mirar, y cuál era el actual en ese momento. */
  const [mirando, setMirando] = useState<{ id: IdPaso; desde: IdPaso } | null>(null);
  /** El paso con el «mostrar más» abierto: al cambiar de paso se cierra solo. */
  const [masDe, setMasDe] = useState<IdPaso | null>(null);

  if (presentando) {
    return (
      <div className="space-y-3">
        <p className="font-display text-base text-ink-950">{t('¿Ya conocés acequia?')}</p>
        <p className="text-ink-700/80">
          {t('Si es tu primera vez, te acompaño paso a paso: del mapa vacío al informe.')}
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button" onClick={() => onPresentada(false)}
            className="rounded-lg bg-moss-700 px-3 py-2 text-xs font-semibold text-bone-50 hover:bg-moss-900"
          >
            {t('No, mostrame cómo empezar')}
          </button>
          <button
            type="button" onClick={() => onPresentada(true)}
            className="rounded-lg border border-bone-200 bg-white px-3 py-2 text-xs font-semibold text-ink-700 hover:border-moss-700/40"
          >
            {t('Sí, ya la conozco')}
          </button>
        </div>
        <p className="text-[11px] text-ink-700/60">
          {t('La guía queda siempre a mano en el logo que está sobre el mapa.')}
        </p>
      </div>
    );
  }

  // Cuando un paso se completa, la guía vuelve a seguir al proyecto.
  const idVisible = mirando?.desde === actual.id ? mirando.id : actual.id;
  const paso = PRIMEROS_PASOS.find(p => p.id === idVisible) ?? actual;
  const hecho = estaHecho(paso.id, hechos);
  const siguiente = pasoSiguiente(paso.id);
  const mas = masDe === paso.id;
  const ir = (id: IdPaso) => setMirando({ id, desde: actual.id });
  const destino = paso.abre === 'informe' || paso.id === 'presupuesto'
    ? paso.titulo : ROTULO_HERRAMIENTA[paso.abre];

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-1">
        {PRIMEROS_PASOS.map(p => (
          <button
            key={p.id} type="button" onClick={() => ir(p.id)}
            title={t(p.titulo)} aria-label={t(p.titulo)}
            aria-current={p.id === paso.id ? 'step' : undefined}
            className="flex-1 py-1.5"
          >
            <span className={`block h-1.5 rounded-full ${
              p.id === paso.id ? 'bg-water-500' : estaHecho(p.id, hechos) ? 'bg-moss-500' : 'bg-bone-200'
            }`} />
          </button>
        ))}
      </div>

      <div>
        <p className="flex items-center gap-1.5 text-[11px] text-ink-700/60">
          {hecho
            ? <><Check className="h-3 w-3 text-moss-700" />{t('Ya lo tenés')}</>
            : paso.id === actual.id ? t('Lo que sigue') : t('Más adelante')}
        </p>
        <h3 className="font-display text-base text-ink-950">{t(paso.titulo)}</h3>
        <p className="mt-1 text-ink-700">{t(paso.ahora)}</p>
      </div>

      <div>
        <button
          type="button" onClick={() => setMasDe(mas ? null : paso.id)} aria-expanded={mas}
          className="inline-flex items-center gap-1 text-xs font-medium text-water-700 hover:underline"
        >
          <ChevronDown className={`h-3.5 w-3.5 transition-transform ${mas ? 'rotate-180' : ''}`} />
          {mas ? t('Mostrar menos') : t('Mostrar más')}
        </button>
        {mas && paraQue(paso).map(p => (
          <p key={p} className="mt-1.5 text-xs leading-relaxed text-ink-700/80">{t(p)}</p>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button" onClick={() => onAbrir(paso.abre)}
          className={`rounded-lg px-3 py-2 text-xs font-semibold ${
            hecho
              ? 'border border-bone-200 bg-white text-ink-700 hover:border-moss-700/40'
              : 'bg-moss-700 text-bone-50 hover:bg-moss-900'
          }`}
        >
          {t('Abrir {herramienta}', { herramienta: t(destino) })}
        </button>
        {siguiente && (
          <button
            type="button" onClick={() => ir(siguiente.id)}
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-semibold ${
              hecho ? 'bg-moss-700 text-bone-50 hover:bg-moss-900' : 'text-ink-700 hover:text-moss-700'
            }`}
          >
            {t('Sigue: {paso}', { paso: t(siguiente.titulo) })}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <RespuestasDeLaGuia key={paso.id} paso={paso} onAbrir={onAbrir} />

      <a href="/guia" target="_blank" rel="noopener" className="inline-block text-[11px] text-ink-700/60 underline hover:text-ink-950">
        {t('Abrir la guía de uso')}
      </a>

      {children}
    </div>
  );
}

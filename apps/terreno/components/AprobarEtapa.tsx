'use client';

/**
 * El control con el que el comitente aprueba una etapa del master plan, sobre
 * el informe que ya recibió por su enlace.
 *
 * ── Qué vale esta aprobación ────────────────────────────────────────────────
 *
 * Jonatan decidió el 24/12/2026 que el enlace alcanza para **dejar
 * constancia** y no para firmar. Quien abre el informe escribe su nombre y
 * queda registrado con la fecha; no hay identidad verificada. Por eso el
 * recuadro lo dice con todas las letras: una aprobación que no identifica a
 * nadie y se presenta como si lo hiciera es peor que no tenerla.
 *
 * De la misma decisión sale que **no haya un botón de deshacer**: cualquiera
 * con el enlace podría tachar la aprobación de otro. La quita el dueño desde
 * su cuenta.
 *
 * La etapa se aprueba aprobando cada una de sus obras, porque el número de
 * etapa se recalcula y el id de obra no. Ver `lib/aprobacion.ts`.
 */

import { useState } from 'react';
import { Check, PenLine, Loader2 } from 'lucide-react';
import { useTextos } from '@/lib/contextoIdioma';
import { fechaCorta } from '@/lib/fechaCorta';
import { nombreValido, NOMBRE_MAX, type EstadoDeEtapa } from '@/lib/aprobacion';

interface Props {
  estado: EstadoDeEtapa;
  /** Aprueba las obras de esta etapa. Devuelve si salió bien. */
  onAprobar: (nombre: string) => Promise<boolean>;
}

export function AprobarEtapa({ estado, onAprobar }: Props) {
  const t = useTextos();
  const [abierto, setAbierto] = useState(false);
  const [nombre, setNombre]   = useState('');
  const [yendo, setYendo]     = useState(false);
  const [falla, setFalla]     = useState(false);

  if (estado.aprobada) {
    return (
      <div className="flex items-center gap-1.5 text-[11px] text-moss-900">
        <Check className="w-3.5 h-3.5 shrink-0" />
        <span>
          {t('Aprobada por {nombre} el {fecha}', {
            nombre: estado.nombre ?? '',
            fecha:  estado.fecha ? fechaCorta(estado.fecha, t) : '',
          })}
        </span>
      </div>
    );
  }

  async function confirmar() {
    if (!nombreValido(nombre)) return;
    setYendo(true);
    setFalla(false);
    try {
      const bien = await onAprobar(nombre.trim());
      if (bien) { setAbierto(false); setNombre(''); }
      else setFalla(true);
    } catch {
      setFalla(true);
    } finally {
      setYendo(false);
    }
  }

  if (!abierto) {
    return (
      <div className="space-y-1">
        <button
          type="button"
          onClick={() => setAbierto(true)}
          className="flex items-center gap-1.5 text-[11px] text-ink-800 border border-bone-200 rounded-lg px-2 py-1 hover:bg-bone-100 print:hidden"
        >
          <PenLine className="w-3.5 h-3.5 shrink-0" />
          {t('Aprobar esta etapa')}
        </button>
        {estado.aprobadas > 0 && (
          <p className="text-[10px] text-ink-700/75">
            {t('Aprobadas {hechas} de {total} obras de esta etapa.', {
              hechas: String(estado.aprobadas),
              total:  String(estado.total),
            })}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-1.5 print:hidden">
      <label className="block">
        <span className="block text-[10px] uppercase tracking-wide text-ink-700/75 mb-1">
          {t('Tu nombre, o el de tu empresa')}
        </span>
        <input
          type="text"
          value={nombre}
          maxLength={NOMBRE_MAX}
          onChange={e => setNombre(e.target.value)}
          className="w-full text-xs border border-bone-200 rounded-lg px-2 py-1.5"
        />
      </label>
      <div className="flex gap-1.5">
        <button
          type="button"
          disabled={yendo || !nombreValido(nombre)}
          onClick={confirmar}
          className="flex items-center gap-1.5 text-[11px] text-bone-100 bg-ink-950 rounded-lg px-2 py-1 disabled:opacity-40"
        >
          {yendo && <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />}
          {t('Confirmar la aprobación')}
        </button>
        <button
          type="button"
          onClick={() => { setAbierto(false); setFalla(false); }}
          className="text-[11px] text-ink-700 px-2 py-1"
        >
          {t('Cancelar')}
        </button>
      </div>
      {falla && (
        <p className="text-[10px] text-clay-700">
          {t('No se pudo registrar la aprobación. Puede que el informe ya no esté compartido.')}
        </p>
      )}
      <p className="text-[10px] text-ink-700/75 leading-snug">
        {t('Queda registrado el nombre que escribas y la fecha, sin verificar de quién es: cualquiera con este enlace puede aprobar. Sirve como constancia, no como firma.')}
      </p>
    </div>
  );
}

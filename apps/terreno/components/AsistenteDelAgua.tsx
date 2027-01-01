'use client';

import { useState, useRef, useEffect } from 'react';
import { GripVertical, Minus, X, CornerDownLeft } from 'lucide-react';
import type { InformeData } from '@/lib/informe';
import type { ClaudeMessage } from '@arteytierra/ia/claude';
import { useVentanaFlotante, type ModoVentana } from '@/hooks/useVentanaFlotante';
import { BORDES, type Borde } from '@/lib/ventanaFlotante';
import { useTextos } from '@/lib/contextoIdioma';
import type { PrimerPaso } from '@/lib/guia';
import { pasoActual, type HechosDelProyecto } from '@/lib/primerosPasos';
import { faltaParaPreguntar } from '@/lib/asistente/base';
import type { Plan } from '@/lib/entitlements';
import { marcarGuiaVista } from '@/lib/guiaCuenta';
import { GuiaPrimerosPasos } from './GuiaPrimerosPasos';
import { PreguntaALaGuia } from './PreguntaALaGuia';
import { FaltaParaPreguntar } from './FaltaParaPreguntar';
import { Isotipo } from './Isotipo';

/**
 * El asistente del agua: la ventanita que pregunta sobre ESTE predio.
 *
 * No sabe nada por su cuenta. Le manda al servidor el análisis que la app ya
 * calculó —el mismo objeto con el que se arma el informe— y el servidor arma el
 * contexto y aplica el contrato (`lib/asistente/contrato.ts`), que es lo que le
 * prohíbe calcular, lo obliga a citar el módulo de cada número y lo manda a
 * decir «no lo sé» cuando el módulo no corrió.
 *
 * ## Dos decisiones de esta pantalla
 *
 * **El pie que dice qué es.** Un chat al lado de una app de cálculo invita a
 * preguntarle cuentas, y la respuesta correcta a casi todas esas es «eso lo hace
 * tal panel». Que esté escrito abajo, siempre visible, ahorra la mitad de esas
 * preguntas y deja claro de dónde sale lo que contesta.
 *
 * **Los módulos leídos se muestran.** Cada respuesta viene con la lista de lo
 * que el asistente tenía delante y de lo que le faltaba. Es lo que permite
 * discutirle: si contestó sobre el agua sin tener el suelo, se ve.
 *
 * ## Dos solapas, dos cabezas
 *
 * «Guía» explica cómo se usa la app y «Preguntar» habla de este predio. Comparten
 * el panel y nada más: la guía no recibe el análisis, así que no puede decir un
 * número, y sigue estando aunque el asistente no esté prendido.
 *
 * ## El idioma
 *
 * El asistente contesta en el idioma en el que se le pregunta, y eso lo decide
 * el modelo leyendo la pregunta; lo que escribe esta pantalla pasa por el
 * traductor como en cualquier otra.
 */

interface Props {
  /** El análisis del proyecto abierto, armado por `MapaTerrenoApp`. */
  informe: InformeData;
  /**
   * El id del proyecto guardado, si está guardado.
   *
   * Es lo único que el servidor necesita para leer la bitácora de campo, que
   * es el único pedazo del contexto que no viaja en el análisis: las entradas
   * se cargan desde el teléfono y esta pantalla no las tiene.
   */
  proyectoId?: string;
  /** Decide qué análisis se le piden antes de dejarlo preguntar. */
  plan: Plan;
  /** Qué pasos de la guía ya están resueltos en el proyecto abierto. */
  hechos: HechosDelProyecto;
  /** La cuenta todavía no contestó si conoce la app: la guía se abre sola. */
  primeraVez: boolean;
  onAbrir: (destino: PrimerPaso['abre']) => void;
  /**
   * La persona lo escondió. Lo guarda `MapaTerrenoApp` porque el botón que lo
   * trae de vuelta está en el riel; el componente sigue montado para que la
   * charla no se pierda.
   */
  oculto: boolean;
  onOcultar: () => void;
}

/** Dónde va cada borde y con qué cursor. Salen un poco del panel a propósito:
 *  adentro taparían la barra de desplazamiento. */
const TIRADOR: Record<Borde, string> = {
  n:  'inset-x-3 -top-1.5 h-2.5 cursor-ns-resize',
  s:  'inset-x-3 -bottom-1.5 h-2.5 cursor-ns-resize',
  e:  'inset-y-3 -right-1.5 w-2.5 cursor-ew-resize',
  o:  'inset-y-3 -left-1.5 w-2.5 cursor-ew-resize',
  ne: '-right-1.5 -top-1.5 h-4 w-4 cursor-nesw-resize',
  no: '-left-1.5 -top-1.5 h-4 w-4 cursor-nwse-resize',
  se: '-bottom-1.5 -right-1.5 h-4 w-4 cursor-nwse-resize',
  so: '-bottom-1.5 -left-1.5 h-4 w-4 cursor-nesw-resize',
};

/**
 * Cómo se nombra cada módulo en el pie de una respuesta.
 *
 * El servidor devuelve las claves del informe (`redAgua`, `topo`), que son
 * nombres de campo y no de pantalla. Mostrarlas crudas obligaría a quien lee a
 * traducir del esquema a la app.
 */
const NOMBRE_MODULO: Record<string, string> = {
  clima: 'clima',
  topo: 'relieve',
  suelo: 'suelo',
  captacion: 'captación',
  represa: 'represa',
  riego: 'riego',
  cobertura: 'cobertura',
  carbono: 'carbono',
  entorno: 'entorno',
  redAgua: 'red de servicios',
  camellon: 'camellones',
  zonas: 'zonificación',
};

interface Turno {
  rol: 'user' | 'assistant';
  texto: string;
  /** Qué módulos leyó para contestar. Sólo en las respuestas. */
  leidos?: string[];
  faltaron?: string[];
}

export default function AsistenteDelAgua({ informe, proyectoId, plan, hechos, primeraVez, onAbrir, oculto, onOcultar }: Props) {
  const t = useTextos();
  const nombrar = (claves: string[]) => claves.map(k => t(NOMBRE_MODULO[k] ?? k)).join(', ');
  const [abierto, setAbierto] = useState(primeraVez);
  const [solapa, setSolapa] = useState<'guia' | 'preguntar'>('guia');
  const [presentando, setPresentando] = useState(primeraVez);
  const [turnos, setTurnos] = useState<Turno[]>([]);
  const [charlaGuia, setCharlaGuia] = useState<ClaudeMessage[]>([]);
  const [pregunta, setPregunta] = useState('');
  const [esperando, setEsperando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  /** El servidor dijo que el asistente no está prendido: queda sólo la guía. */
  const [noDisponible, setNoDisponible] = useState(false);
  const finRef = useRef<HTMLDivElement>(null);
  const modo: ModoVentana = oculto ? 'oculta' : abierto ? 'abierta' : 'mini';
  const ventana = useVentanaFlotante('acequia:asistente:lugar', modo);

  const faltan = faltaParaPreguntar(informe, plan);
  const abrirHerramienta = (destino: PrimerPaso['abre']) => {
    // En el teléfono el panel tapa la herramienta que acaba de abrir.
    if (!ventana.seMueve) setAbierto(false);
    onAbrir(destino);
  };

  useEffect(() => {
    finRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [turnos, esperando]);

  function presentada() {
    if (!presentando) return;
    setPresentando(false);
    void marcarGuiaVista();
  }

  async function preguntar() {
    const texto = pregunta.trim();
    if (!texto || esperando) return;

    setPregunta('');
    setError(null);
    setEsperando(true);
    const nuevos: Turno[] = [...turnos, { rol: 'user', texto }];
    setTurnos(nuevos);

    // El historial va sin los metadatos de pantalla: al modelo le llega lo que
    // se dijo, no de qué módulos salió.
    const historial: ClaudeMessage[] = turnos.map(x => ({ role: x.rol, content: x.texto }));

    try {
      const res = await fetch('/api/asistente', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ informe, proyectoId, pregunta: texto, historial }),
      });
      const data = await res.json() as {
        respuesta?: string; error?: string;
        modulos_presentes?: string[]; modulos_ausentes?: string[];
      };

      if (res.status === 503) { setNoDisponible(true); setSolapa('guia'); return; }
      if (!res.ok || !data.respuesta) {
        setError(data.error ?? t('No se pudo responder.'));
        return;
      }

      setTurnos([...nuevos, {
        rol: 'assistant',
        texto: data.respuesta,
        leidos: data.modulos_presentes,
        faltaron: data.modulos_ausentes,
      }]);
    } catch {
      setError(t('Se cortó la conexión. Probá de nuevo.'));
    } finally {
      setEsperando(false);
    }
  }

  if (modo === 'oculta') return null;

  if (modo === 'mini') {
    return (
      <button
        ref={ventana.panel} style={ventana.estilo}
        type="button"
        {...ventana.arrastre}
        onKeyDown={ventana.teclas}
        onClick={() => { if (!ventana.fueArrastre()) setAbierto(true); }}
        aria-label={t('Abrir la guía y el asistente')}
        title={t('Guía y asistente: clic para abrir, arrastrá para mover')}
        className="no-print fixed bottom-[52px] right-3 z-[1200] flex h-11 w-11 touch-none select-none items-center
                   justify-center rounded-full border border-bone-200 bg-white text-water-500 shadow-raised
                   hover:border-water-500 hover:text-water-700"
      >
        <Isotipo className="h-7 w-7" />
      </button>
    );
  }

  return (
    <div ref={ventana.panel} style={ventana.estilo}
         className="no-print fixed bottom-3 right-3 z-[1200] w-[22rem] max-w-[calc(100vw-1.5rem)]
                    max-h-[calc(100dvh-1.5rem)]
                    flex flex-col bg-bone-50 border border-bone-200 rounded-xl shadow-raised">
      {ventana.seMueve && BORDES.map(b => (
        <div key={b} aria-hidden {...ventana.estirar(b)}
             className={`absolute z-10 touch-none select-none ${TIRADOR[b]}`} />
      ))}
      <header
        {...ventana.arrastre}
        className={`flex items-center gap-1 px-3 py-2 border-b border-bone-200
                    ${ventana.seMueve ? 'cursor-move touch-none select-none' : ''}`}
      >
        {ventana.seMueve && (
          <button
            type="button"
            onKeyDown={ventana.teclas}
            title={t('Mover: arrastrá, o usá las flechas del teclado. Con Mayúsculas, las flechas cambian el tamaño.')}
            className="-ml-1.5 cursor-move rounded text-ink-700/40 hover:text-ink-700"
          >
            <GripVertical className="w-4 h-4" />
          </button>
        )}
        <Isotipo className="w-4 h-4 shrink-0 text-water-500" />
        <div role="tablist" className="mr-auto flex items-center gap-1 pl-1">
          {(noDisponible ? ['guia'] as const : ['guia', 'preguntar'] as const).map(s => (
            <button
              key={s}
              type="button"
              role="tab"
              aria-selected={solapa === s}
              data-no-arrastra
              onClick={() => setSolapa(s)}
              title={s === 'guia' ? t('Primeros pasos') : t('Asistente del agua')}
              className={`rounded-lg px-2 py-1 text-xs font-semibold ${s === 'preguntar' && faltan.length > 0 ? 'opacity-50' : ''} ${
                solapa === s ? 'bg-water-50 text-water-700' : 'text-ink-700/60 hover:text-ink-950'
              }`}
            >
              {s === 'guia' ? t('Guía') : t('Preguntar')}
            </button>
          ))}
        </div>
        <button
          type="button"
          data-no-arrastra
          onClick={() => { presentada(); setAbierto(false); }}
          title={t('Achicar al logo')}
          className="rounded p-1 text-ink-700/60 hover:bg-bone-200/60 hover:text-ink-950"
        >
          <Minus className="w-4 h-4" />
        </button>
        <button
          type="button"
          data-no-arrastra
          onClick={() => { presentada(); setAbierto(false); onOcultar(); }}
          title={t('Ocultar: vuelve con el logo de la barra de la izquierda')}
          className="rounded p-1 text-ink-700/60 hover:bg-bone-200/60 hover:text-ink-950"
        >
          <X className="w-4 h-4" />
        </button>
      </header>

      {solapa === 'guia' ? (
        <div role="tabpanel" className={`min-h-0 flex-1 overflow-y-auto px-3 py-3 text-sm ${ventana.altoFijo ? '' : 'max-h-[28rem]'}`}>
          <GuiaPrimerosPasos
            hechos={hechos}
            presentando={presentando}
            onPresentada={conoce => { presentada(); if (conoce) setAbierto(false); }}
            onAbrir={abrirHerramienta}
          >
            {!noDisponible && (
              <PreguntaALaGuia
                paso={pasoActual(hechos).id}
                charla={charlaGuia} onCharla={setCharlaGuia}
                onApagado={() => setNoDisponible(true)}
              />
            )}
          </GuiaPrimerosPasos>
        </div>
      ) : (<>
      <div role="tabpanel" className={`min-h-0 flex-1 overflow-y-auto px-3 py-2 space-y-3 text-sm ${ventana.altoFijo ? '' : 'max-h-[22rem]'}`}>
        {faltan.length > 0 && <FaltaParaPreguntar faltan={faltan} onAbrir={abrirHerramienta} />}
        {turnos.length === 0 && faltan.length === 0 && (
          <p className="text-ink-700/70">
            {t('Preguntá sobre el análisis de este predio: qué significa un número, de dónde sale, qué conviene correr después.')}
          </p>
        )}

        {turnos.map((x, i) => (
          <div key={i} className={x.rol === 'user' ? 'text-ink-950' : 'text-ink-700'}>
            {x.rol === 'user'
              ? <p className="font-medium">{x.texto}</p>
              : (
                <>
                  <p className="whitespace-pre-wrap">{x.texto}</p>
                  {x.leidos && x.leidos.length > 0 && (
                    <p className="mt-1 text-[11px] text-ink-700/60">
                      {x.faltaron && x.faltaron.length > 0
                        ? t('Leyó: {leidos} · le faltó: {faltaron}', {
                            leidos: nombrar(x.leidos), faltaron: nombrar(x.faltaron),
                          })
                        : t('Leyó: {leidos}', { leidos: nombrar(x.leidos) })}
                    </p>
                  )}
                </>
              )}
          </div>
        ))}

        {esperando && <p className="text-ink-700/60 text-sm">{t('Leyendo el análisis…')}</p>}
        {error && <p className="text-sm text-clay-700">{error}</p>}
        <div ref={finRef} />
      </div>

      {faltan.length === 0 && <div className="px-3 py-2 border-t border-bone-200">
        <div className="flex items-end gap-2">
          <textarea
            value={pregunta}
            onChange={e => setPregunta(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); void preguntar(); }
            }}
            rows={2}
            maxLength={1000}
            placeholder={t('¿Por qué el déficit es tan alto en enero?')}
            className="flex-1 resize-none bg-white border border-bone-200 rounded-lg px-2 py-1.5
                       text-sm text-ink-950 placeholder:text-ink-700/40
                       focus:outline-none focus:border-water-500"
          />
          <button
            type="button"
            onClick={() => void preguntar()}
            disabled={esperando || !pregunta.trim()}
            title={t('Preguntar')}
            className="p-2 rounded-lg border border-bone-200 bg-white text-ink-700
                       hover:text-moss-700 disabled:opacity-40"
          >
            <CornerDownLeft className="w-4 h-4" />
          </button>
        </div>
        <p className="mt-1.5 text-[11px] text-ink-700/60">
          {t('Lee lo que acequia ya calculó para este predio y cita el módulo de cada número. No calcula, no estima y no dimensiona obra.')}
        </p>
      </div>}
      </>)}
    </div>
  );
}

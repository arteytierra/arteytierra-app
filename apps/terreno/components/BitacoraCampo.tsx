'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ACEQUIA_PLANS } from '@arteytierra/config/acequia';
import { formatearNumero } from '@arteytierra/i18n/numeros';
import {
  CATEGORIAS, CATEGORIAS_BITACORA, UNIDADES, UNIDADES_BITACORA, MAX_FOTOS, MAX_NOTA,
  esUnidad, validarEntrada,
  type CategoriaBitacora, type EntradaBitacora, type ProyectoDeBitacora,
  type UnidadBitacora, type UsoDeBitacora,
} from '@/lib/bitacora';
import {
  borrarEntrada, crearEntrada, faltaLaTabla, listarBitacora, llegoAlTope, subirFoto, urlDeFoto,
} from '@/lib/bitacoraCliente';
import { useFalla, useLocale, useOracion, useTextos, useTextosRicos } from '@/lib/contextoIdioma';
import { parsearDecimal } from '@/lib/coordenadaDecimal';
import { leerNumeroEscrito } from '@arteytierra/i18n/numeroEscrito';
import { hablaDeSueloCubierto, NOTA_DE_SUELO, PUNTOS_AL_PASO } from '@/lib/regeneracion';
import { useSatelite } from '@/hooks/useSatelite';
import { ComoVieneElAgua } from './ComoVieneElAgua';
import { ComoVieneLaVegetacion } from './ComoVieneLaVegetacion';
import { QUE_MIRAR, type PuntoAVer } from '@/lib/irAVer';
import { IrAVer } from './IrAVer';
import { GuiaSueloCubierto } from './GuiaSueloCubierto';
import { LoQueViene } from './LoQueViene';
import { RegeneracionHidrica } from './RegeneracionHidrica';

/**
 * La pantalla de carga de la bitácora de campo.
 *
 * ## Por qué no está adentro del mapa
 *
 * Porque se usa en el campo. `/mapa` arrastra Leaflet, las teselas, el modelo
 * de elevación y el resto del análisis, y eso con una barra de señal no abre.
 * Esta pantalla no carga ningún mapa: toma el punto del GPS del teléfono, o del
 * centro del predio, o de dos números escritos a mano. La capa de pines sobre
 * el plano es otra cosa y va en `/mapa`, para mirar, no para cargar.
 */

function hoyISO(): string {
  const d = new Date();
  const mes = String(d.getMonth() + 1).padStart(2, '0');
  const dia = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mes}-${dia}`;
}

function fechaLegible(iso: string): string {
  const [a = '', m = '', d = ''] = iso.split('-');
  return `${d}/${m}/${a}`;
}

export function BitacoraCampo({
  userId, proyectos, uso, correoAvisos,
}: {
  userId: string;
  proyectos: ProyectoDeBitacora[];
  /** Lo anotado contra el tope del plan, o `null` si el plan no tiene. */
  uso: UsoDeBitacora | null;
  /** A dónde llegan los avisos de lluvia. `null` si la función está apagada. */
  correoAvisos: string | null;
}) {
  const t = useTextos();
  const tr = useTextosRicos();
  const locale = useLocale();
  const decir = useOracion();
  const falla = useFalla();
  const [proyectoId, setProyectoId] = useState(proyectos[0]?.id ?? '');
  /** `null` mientras no se leyeron. Una lista vacía dice otra cosa: que no hay. */
  const [entradas, setEntradas] = useState<EntradaBitacora[] | null>(null);
  const [urls, setUrls] = useState<Record<string, string>>({});
  const [leyendo, setLeyendo] = useState(proyectos.length > 0);
  const [error, setError] = useState<string | null>(null);
  const [sinTabla, setSinTabla] = useState(false);

  const [fecha, setFecha] = useState(hoyISO());
  const [categoria, setCategoria] = useState<CategoriaBitacora>('obra');
  const [nota, setNota] = useState('');
  const [lat, setLat] = useState('');
  const [lng, setLng] = useState('');
  const [valor, setValor] = useState('');
  const [unidad, setUnidad] = useState<UnidadBitacora | ''>('');
  const [archivos, setArchivos] = useState<File[]>([]);
  const [guardando, setGuardando] = useState(false);
  const [listo, setListo] = useState<string | null>(null);
  const [ubicando, setUbicando] = useState(false);
  const [guia, setGuia] = useState(false);
  const [hechas, setHechas] = useState(uso?.hechas ?? 0);
  const lleno = uso !== null && hechas >= uso.tope;

  const proyecto = proyectos.find(p => p.id === proyectoId) ?? null;
  const satelite = useSatelite(proyecto?.id ?? null);

  const formulario = useRef<HTMLDivElement>(null);
  const campoNota = useRef<HTMLTextAreaElement>(null);
  /** El predio que se está mirando, para no mezclar lo que llega tarde de otro. */
  const predioActual = useRef('');

  const irAlFormulario = () =>
    formulario.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  /**
   * Deja el formulario listo y lleva hasta él.
   *
   * Los avisos quedan varias pantallas más arriba que el formulario: elegir la
   * categoría sin moverse hacía que tocar «Anotar lo que viste» pareciera no
   * hacer nada.
   */
  const anotar = (c: CategoriaBitacora) => {
    setCategoria(c);
    irAlFormulario();
    campoNota.current?.focus({ preventScroll: true });
  };

  /** Anota sobre un punto del mapa: el lugar ya se sabe, y con ese lugar queda visto. */
  const anotarPunto = (p: PuntoAVer) => {
    setLat(p.lat.toFixed(6));
    setLng(p.lng.toFixed(6));
    anotar(QUE_MIRAR[p.que].categoria);
  };

  /**
   * Abre la guía para medir el suelo cubierto, con lo que se pueda ya puesto.
   *
   * La nota y la unidad son las que después reconoce el indicador. Lo que alguien
   * ya había escrito no se pisa: la nota se agrega abajo y la unidad no se cambia
   * si hay un número cargado. No se enfoca ningún campo porque en un teléfono el
   * teclado taparía la guía, que es lo que hay que leer.
   */
  const medirSuelo = () => {
    setGuia(true);
    setCategoria('vegetacion');
    if (!valor.trim()) setUnidad('%');
    if (!hablaDeSueloCubierto(nota)) {
      setNota([nota.trim(), t(NOTA_DE_SUELO, { puntos: PUNTOS_AL_PASO })].filter(Boolean).join('\n'));
    }
    irAlFormulario();
  };

  const cargar = useCallback(async (id: string) => {
    predioActual.current = id;
    setEntradas(null);
    if (!id) return;
    setLeyendo(true);
    setError(null);
    try {
      const filas = await listarBitacora(id);
      if (predioActual.current !== id) return;
      setEntradas(filas);
      // Las fotos del bucket son privadas: cada una necesita su URL firmada.
      const pares = await Promise.all(
        filas.flatMap(e => e.fotos).map(async c => [c, await urlDeFoto(c)] as const),
      );
      if (predioActual.current !== id) return;
      setUrls(Object.fromEntries(pares.filter((p): p is [string, string] => !!p[1])));
    } catch (e) {
      // Si no se pudo leer, `entradas` queda en `null` y la lista lo dice.
      if (faltaLaTabla(e)) setSinTabla(true);
    } finally {
      if (predioActual.current === id) setLeyendo(false);
    }
  }, []);

  useEffect(() => { void cargar(proyectoId); }, [proyectoId, cargar]);

  function ubicar() {
    if (!navigator.geolocation) {
      setError(t('Este navegador no sabe dónde está. Escribí las coordenadas.'));
      return;
    }
    setUbicando(true);
    navigator.geolocation.getCurrentPosition(
      pos => {
        setLat(pos.coords.latitude.toFixed(6));
        setLng(pos.coords.longitude.toFixed(6));
        setUbicando(false);
      },
      () => {
        setUbicando(false);
        setError(t('No se pudo tomar la ubicación. Escribí las coordenadas o usá el centro del predio.'));
      },
      { enableHighAccuracy: true, timeout: 15_000 },
    );
  }

  function usarCentro() {
    if (proyecto?.lat == null || proyecto?.lng == null) return;
    setLat(proyecto.lat.toFixed(6));
    setLng(proyecto.lng.toFixed(6));
  }

  function elegirFotos(e: React.ChangeEvent<HTMLInputElement>) {
    const nuevos = Array.from(e.target.files ?? []);
    setArchivos(a => [...a, ...nuevos].slice(0, MAX_FOTOS));
    e.target.value = '';
  }

  async function guardar(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setListo(null);

    // Sin punto van dos `NaN`, que `validarEntrada` rechaza con su oración.
    const punto = parsearDecimal(lat, lng);
    // Una medición ilegible va como `NaN` por lo mismo: un `null` se guardaría
    // como si no hubiera medido nada.
    const entrada = {
      proyecto_id: proyectoId,
      fecha,
      lat: punto?.lat ?? NaN,
      lng: punto?.lng ?? NaN,
      categoria,
      nota,
      medicion_valor: valor.trim() === '' ? null : leerNumeroEscrito(valor, locale) ?? NaN,
      medicion_unidad: esUnidad(unidad) ? unidad : null,
      fotos: [] as string[],
    };

    const problema = validarEntrada(entrada);
    if (problema) { setError(decir(problema)); return; }

    setGuardando(true);
    try {
      // Las fotos primero: si después falla el insert, queda un archivo sin
      // dueño en el bucket, que no se le muestra a nadie. Al revés quedaría
      // una entrada apuntando a una foto que no existe, que sí se ve.
      const caminos: string[] = [];
      for (const archivo of archivos) {
        caminos.push(await subirFoto(archivo, userId, proyectoId));
      }
      const creada = await crearEntrada({ ...entrada, fotos: caminos });
      setHechas(n => n + 1);
      if (predioActual.current === proyectoId) {
        setEntradas(prev => prev && [creada, ...prev]);
        if (!entradas) void cargar(proyectoId);
      }
      const pares = await Promise.all(caminos.map(async c => [c, await urlDeFoto(c)] as const));
      setUrls(u => ({ ...u, ...Object.fromEntries(pares.filter((p): p is [string, string] => !!p[1])) }));
      setNota('');
      setValor('');
      setUnidad('');
      setArchivos([]);
      setGuia(false);
      setListo(t('Anotado.'));
    } catch (err) {
      if (faltaLaTabla(err)) setSinTabla(true);
      // Se llenó desde otro lado con la pantalla abierta: lo escrito se queda.
      else if (llegoAlTope(err)) setError(t('No se guardó: ya llegaste al tope de anotaciones del plan {plan}. Con {pago} no tienen tope.', { plan: ACEQUIA_PLANS.semilla.name, pago: ACEQUIA_PLANS.personal.name }));
      else setError(falla(err, 'No se pudo guardar la entrada.'));
    } finally {
      setGuardando(false);
    }
  }

  async function borrar(entrada: EntradaBitacora) {
    if (!window.confirm(t('¿Borrar esta entrada y su foto? No se puede deshacer.'))) return;
    try {
      await borrarEntrada(entrada);
      setHechas(n => Math.max(0, n - 1));
      setEntradas(prev => prev && prev.filter(e => e.id !== entrada.id));
    } catch {
      setError(t('No se pudo borrar la entrada.'));
    }
  }

  if (proyectos.length === 0) {
    return (
      <p className="border-bone-200 text-ink-700/75 rounded-xl border bg-white p-6 text-sm leading-relaxed shadow-paper">
        {tr('La bitácora se anota sobre un proyecto guardado, porque lo que se registra es lo que pasó en *ese* predio. Dibujá el terreno en el mapa y guardalo; después volvé acá.', undefined,
          (x) => <em>{x}</em>)}
      </p>
    );
  }

  if (sinTabla) {
    return (
      <p className="border-clay-200 text-ink-700/75 rounded-xl border bg-white p-6 text-sm leading-relaxed shadow-paper">
        {tr('*La bitácora todavía no está instalada en la base.* La pantalla está publicada, pero la tabla que guarda las entradas no se creó. Nada de lo que cargues acá se guardaría, así que el formulario no se muestra.', undefined,
          (x) => <strong className="text-ink-950">{x}</strong>)}
      </p>
    );
  }

  return (
    <>
      {proyectos.length > 1 && (
        <label className="mt-8 block">
          <span className="text-ink-700/75 text-sm">{t('Predio')}</span>
          <select
            value={proyectoId}
            onChange={e => setProyectoId(e.target.value)}
            className="border-bone-200 focus:border-water-500 mt-1 w-full rounded-lg border bg-white px-3 py-2"
          >
            {proyectos.map(p => <option key={p.id} value={p.id}>{p.nombre}</option>)}
          </select>
        </label>
      )}

      <a href="#anotar" className="text-moss-700 mt-6 inline-block text-sm underline underline-offset-2">
        {t('Ir a anotar lo que viste')}
      </a>

      {proyecto && proyecto.lat !== null && proyecto.lng !== null && (
        <LoQueViene
          lat={proyecto.lat}
          lng={proyecto.lng}
          onAnotar={anotar}
          avisosDe={correoAvisos ? { proyectoId: proyecto.id, correo: correoAvisos } : null}
        />
      )}

      {proyecto && entradas && <IrAVer puntos={proyecto.aVer} entradas={entradas} onAnotar={anotarPunto} />}

      {/*
        El satélite no necesita el punto: necesita el predio, y lo lee del
        proyecto del lado del servidor. Por eso no pide lat/lng y por eso un
        proyecto sin polígono devuelve un aviso en vez de una medición.
      */}
      {proyecto && (
        <>
          <ComoVieneElAgua pedido={satelite.agua} onAnotar={anotar} />
          <ComoVieneLaVegetacion pedido={satelite.vegetacion} onAnotar={anotar} />
          {entradas && (
            <RegeneracionHidrica
              proyectoId={proyecto.id} satelite={satelite} entradas={entradas} onMedir={medirSuelo}
            />
          )}
        </>
      )}

      <div id="anotar" ref={formulario} className="mt-6 scroll-mt-4">
      {lleno ? (
        <div className="border-sun-500/40 text-ink-700 rounded-xl border bg-white p-5 text-sm leading-relaxed shadow-paper">
          <p className="text-ink-950 font-medium">
            {t('Ya hiciste las {tope} anotaciones que trae el plan {plan}.', { tope: uso.tope, plan: ACEQUIA_PLANS.semilla.name })}
          </p>
          <p className="mt-2">
            {t('Todo lo que anotaste sigue acá abajo y no se borra. Para seguir sumando, con {pago} la bitácora no tiene tope.', { pago: ACEQUIA_PLANS.personal.name })}
          </p>
          <a href="/suscribir?plan=personal&periodo=anual" className="text-moss-700 mt-3 inline-block underline underline-offset-2">
            {t('Ver planes')}
          </a>
        </div>
      ) : (
      <form
        onSubmit={guardar}
        className="border-bone-200 rounded-xl border bg-white p-5 shadow-paper"
      >
        <p className="eyebrow">{t('Anotar lo que viste')}</p>
        {uso && (
          <p className="text-ink-700/60 mt-1 text-xs">
            {t('Llevás {hechas} de las {tope} anotaciones del plan {plan}.', { hechas, tope: uso.tope, plan: ACEQUIA_PLANS.semilla.name })}
          </p>
        )}

        {guia && <GuiaSueloCubierto onCerrar={() => setGuia(false)} />}

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-ink-700/75 text-sm">{t('¿Cuándo pasó?')}</span>
            <input
              type="date" value={fecha} max={hoyISO()}
              onChange={e => setFecha(e.target.value)}
              className="border-bone-200 focus:border-water-500 mt-1 w-full rounded-lg border px-3 py-2"
            />
          </label>

          <label className="block">
            <span className="text-ink-700/75 text-sm">{t('¿De qué se trata?')}</span>
            <select
              value={categoria}
              onChange={e => setCategoria(e.target.value as CategoriaBitacora)}
              className="border-bone-200 focus:border-water-500 mt-1 w-full rounded-lg border bg-white px-3 py-2"
            >
              {CATEGORIAS.map(c => (
                <option key={c} value={c}>{t(CATEGORIAS_BITACORA[c].etiqueta)}</option>
              ))}
            </select>
          </label>
        </div>

        <p className="text-ink-700/60 mt-2 text-xs leading-relaxed">
          {t(CATEGORIAS_BITACORA[categoria].ejemplo)}
        </p>

        <label className="mt-4 block">
          <span className="text-ink-700/75 text-sm">{t('¿Qué viste?')}</span>
          <textarea
            ref={campoNota} value={nota} onChange={e => setNota(e.target.value)} rows={4} maxLength={MAX_NOTA}
            placeholder={t('La zanja de la loma trabajó toda la tormenta y desbordó por el extremo norte, donde el camellón quedó bajo.')}
            className="border-bone-200 focus:border-water-500 mt-1 w-full rounded-lg border px-3 py-2 text-sm leading-relaxed"
          />
        </label>

        <fieldset className="border-bone-200 mt-4 rounded-lg border p-4">
          <legend className="text-ink-700/75 px-1 text-sm">{t('¿Dónde?')}</legend>
          <div className="flex flex-wrap gap-2">
            <button
              type="button" onClick={ubicar} disabled={ubicando}
              className="border-water-500 text-water-700 rounded-lg border px-3 py-1.5 text-sm disabled:opacity-50"
            >
              {ubicando ? t('Buscando…') : t('Estoy acá (GPS)')}
            </button>
            {proyecto?.lat != null && (
              <button
                type="button" onClick={usarCentro}
                className="border-bone-200 text-ink-700 rounded-lg border px-3 py-1.5 text-sm"
              >
                {t('El centro del predio')}
              </button>
            )}
          </div>
          {/* Sin `inputMode="decimal"`: el teclado decimal del iPhone no tiene el
              signo menos, y acá casi todas las coordenadas lo llevan. */}
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <input
              value={lat} onChange={e => setLat(e.target.value)} placeholder={t('Latitud')}
              className="border-bone-200 focus:border-water-500 w-full rounded-lg border px-3 py-2 text-sm"
            />
            <input
              value={lng} onChange={e => setLng(e.target.value)} placeholder={t('Longitud')}
              className="border-bone-200 focus:border-water-500 w-full rounded-lg border px-3 py-2 text-sm"
            />
          </div>
        </fieldset>

        <fieldset className="border-bone-200 mt-4 rounded-lg border p-4">
          <legend className="text-ink-700/75 px-1 text-sm">{t('¿Mediste algo? (opcional)')}</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              value={valor} onChange={e => setValor(e.target.value)} inputMode="decimal"
              placeholder="1,20"
              className="border-bone-200 focus:border-water-500 w-full rounded-lg border px-3 py-2 text-sm"
            />
            <select
              value={unidad} onChange={e => setUnidad(e.target.value as UnidadBitacora | '')}
              className="border-bone-200 focus:border-water-500 w-full rounded-lg border bg-white px-3 py-2 text-sm"
            >
              <option value="">{t('Unidad…')}</option>
              {UNIDADES.map(u => <option key={u} value={u}>{t(UNIDADES_BITACORA[u])}</option>)}
            </select>
          </div>
          <p className="text-ink-700/60 mt-2 text-xs leading-relaxed">
            {t('Lo que midas queda guardado como medición tuya, con la fecha, y no se mezcla nunca con lo que calcularon los análisis: son dos cosas distintas y la app las muestra separadas.')}
          </p>
          {!guia && (
            <button
              type="button" onClick={medirSuelo}
              className="text-moss-700 mt-2 text-sm underline underline-offset-2"
            >
              {t('Cómo medir el suelo cubierto')}
            </button>
          )}
        </fieldset>

        <div className="mt-4">
          <label className="text-ink-700/75 text-sm">
            {t('Fotos (hasta {maximo})', { maximo: MAX_FOTOS })}
            <input
              type="file" accept="image/*" capture="environment" multiple
              onChange={elegirFotos}
              className="text-ink-700 mt-1 block w-full text-sm"
            />
          </label>
          {archivos.length > 0 && (
            <ul className="text-ink-700/75 mt-2 space-y-1 text-xs">
              {archivos.map((a, i) => (
                <li key={`${a.name}-${i}`} className="flex items-center justify-between gap-3">
                  <span className="truncate">{a.name}</span>
                  <button
                    type="button" onClick={() => setArchivos(l => l.filter((_, j) => j !== i))}
                    className="text-clay-700 shrink-0 underline"
                  >
                    {t('sacar')}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {error && <p className="text-clay-700 mt-4 text-sm">{error}</p>}
        {listo && <p className="text-moss-700 mt-4 text-sm">{listo}</p>}

        <button
          type="submit" disabled={guardando}
          className="bg-moss-700 mt-5 rounded-lg px-5 py-2.5 text-sm font-medium text-white disabled:opacity-50"
        >
          {guardando ? t('Guardando…') : t('Anotar')}
        </button>
      </form>
      )}
      </div>

      <h2 className="font-display text-ink-950 mt-12 text-2xl">{t('Lo anotado')}</h2>
      {leyendo && <p className="text-ink-700/60 mt-3 text-sm">{t('Leyendo…')}</p>}
      {!leyendo && !entradas && (
        <p className="text-clay-700 mt-3 text-sm leading-relaxed">
          {t('No se pudo leer lo anotado.')}{' '}
          <button type="button" onClick={() => void cargar(proyectoId)} className="underline">
            {t('Probar de nuevo')}
          </button>
        </p>
      )}
      {entradas?.length === 0 && (
        <p className="text-ink-700/75 mt-3 text-sm leading-relaxed">
          {t('Todavía no hay ninguna entrada en este predio. La primera suele ser la foto de una obra después de la primera lluvia fuerte: es la única forma de saber si funcionó.')}
        </p>
      )}

      <ul className="mt-4 space-y-4">
        {entradas?.map(e => (
          <li key={e.id} className="border-bone-200 rounded-xl border bg-white p-4 shadow-paper">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-ink-950 text-sm font-medium">
                {fechaLegible(e.fecha)} · {t(CATEGORIAS_BITACORA[e.categoria].etiqueta)}
              </p>
              <button onClick={() => void borrar(e)} className="text-ink-700/50 text-xs underline">
                {t('borrar')}
              </button>
            </div>
            <p className="text-ink-700 mt-2 text-sm leading-relaxed whitespace-pre-line">{e.nota}</p>
            {e.medicion_valor !== null && e.medicion_unidad && (
              <p className="text-water-700 mt-2 text-sm">
                {t('Medido en el campo: {valor} {unidad}', {
                  valor: formatearNumero(e.medicion_valor, locale, { decimalesMax: 2 }),
                  unidad: e.medicion_unidad,
                })}
              </p>
            )}
            <p className="text-ink-700/50 mt-2 text-xs">
              {e.lat.toFixed(5)}, {e.lng.toFixed(5)}
            </p>
            {e.fotos.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {e.fotos.map(c => {
                  const url = urls[c];
                  if (!url) return null;
                  return (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={c} src={url} alt={t('Foto de campo')}
                      className="border-bone-200 h-28 w-auto rounded-lg border object-cover"
                    />
                  );
                })}
              </div>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}

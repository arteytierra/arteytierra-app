'use client';

import { useState } from 'react';
import Link from 'next/link';
import { formatearNumero } from '@arteytierra/i18n/numeros';
import type { RespuestaPrediagnostico } from '@arteytierra/types/prediagnostico';

/**
 * El formulario del prediagnóstico y su resultado.
 *
 * Es cliente porque el resultado cambia sin recargar la página y porque la
 * búsqueda de lugar escribe mientras se tipea. La página que lo contiene es
 * servidor puro y no sabe nada del resultado.
 *
 * ## Cómo se elige el punto, y por qué todavía no es un mapa
 *
 * Hoy se elige por nombre de lugar —el mismo buscador que usa el mapa, que sale
 * de Nominatim— o escribiendo las coordenadas. Un mapa de selección es lo que
 * corresponde y es lo que sigue; no está en esta primera vuelta porque arrastra
 * Leaflet, sus teselas y su peso a la única página de acequia que tiene que
 * abrir rápido y sin cuenta, y eso es una decisión de interfaz que merece su
 * propio turno.
 *
 * ## El idioma
 *
 * Esta pantalla está escrita en castellano y **no** está declarada traducida en
 * el guardia de `tests/unit/estetica/textos.test.ts`. Es deuda anotada, no un
 * olvido: sumarla es agregar el archivo a esa lista y traducir sus oraciones,
 * y el guardia dirá exactamente cuáles faltan.
 */

interface Lugar {
  nombre: string;
  lat: number;
  lng: number;
}

/**
 * Un número redondeado, escrito en el idioma de quien lo lee.
 *
 * La etiqueta del idioma no se escribe acá ni en ningún otro archivo de la
 * app: sale de `@arteytierra/i18n`, y hay un test que lo exige. En castellano
 * el punto separa los miles y en inglés es el decimal, así que un `'es-AR'`
 * clavado adentro de una pantalla pública le escribiría «6.400 m³» a un lector
 * que leería «6,4».
 */
function miles(n: number): string {
  return formatearNumero(n, undefined, { decimalesMax: 0 });
}

export function PrediagnosticoForm() {
  const [consulta, setConsulta] = useState('');
  const [lugares, setLugares] = useState<Lugar[]>([]);
  const [buscando, setBuscando] = useState(false);
  const [punto, setPunto] = useState<Lugar | null>(null);
  const [superficie, setSuperficie] = useState('10');
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resultado, setResultado] = useState<RespuestaPrediagnostico | null>(null);

  async function buscar(e: React.FormEvent) {
    e.preventDefault();
    if (consulta.trim().length < 3) return;
    setBuscando(true);
    setError(null);
    try {
      const r = await fetch(`/api/geocoder?q=${encodeURIComponent(consulta.trim())}`);
      const j = await r.json() as { resultados?: Lugar[]; error?: string };
      if (j.error) setError(j.error);
      setLugares(j.resultados ?? []);
    } catch {
      setError('No se pudo buscar el lugar. Probá de nuevo o escribí las coordenadas.');
    } finally {
      setBuscando(false);
    }
  }

  async function calcular(lat: number, lng: number, ha: number) {
    setCargando(true);
    setError(null);
    setResultado(null);
    try {
      const r = await fetch('/api/prediagnostico', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lat, lng, superficie_ha: ha }),
      });
      const j = await r.json() as RespuestaPrediagnostico & { error?: string };
      if (!r.ok || j.error) {
        setError(j.error ?? `El servidor respondió ${r.status}.`);
        return;
      }
      setResultado(j);
    } catch {
      setError('No se pudo calcular el prediagnóstico. Reintentá en unos segundos.');
    } finally {
      setCargando(false);
    }
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const ha = Number(superficie.replace(',', '.'));
    if (!punto) {
      setError('Elegí primero un lugar o escribí las coordenadas.');
      return;
    }
    if (!Number.isFinite(ha) || ha <= 0) {
      setError('Escribí la superficie en hectáreas.');
      return;
    }
    void calcular(punto.lat, punto.lng, ha);
  }

  const p = resultado?.prediagnostico;

  return (
    <div className="mt-10">
      <form onSubmit={buscar} className="flex flex-wrap items-end gap-3">
        <label className="flex-1 min-w-[16rem]">
          <span className="text-ink-700/75 block text-sm font-medium">Dónde está el predio</span>
          <input
            type="text"
            value={consulta}
            onChange={e => setConsulta(e.target.value)}
            placeholder="Localidad, paraje o departamento"
            className="border-bone-200 text-ink-950 mt-1 w-full rounded-lg border bg-white px-3 py-2"
          />
        </label>
        <button
          type="submit"
          disabled={buscando}
          className="bg-moss-700 rounded-lg px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
        >
          {buscando ? 'Buscando…' : 'Buscar'}
        </button>
      </form>

      {lugares.length > 0 && (
        <ul className="border-bone-200 mt-3 divide-y divide-bone-200 rounded-lg border bg-white">
          {lugares.map(l => (
            <li key={`${l.lat},${l.lng}`}>
              <button
                type="button"
                onClick={() => { setPunto(l); setLugares([]); setConsulta(l.nombre); }}
                className="text-ink-700/75 hover:text-moss-700 w-full px-3 py-2 text-left text-sm"
              >
                {l.nombre}
              </button>
            </li>
          ))}
        </ul>
      )}

      <form onSubmit={onSubmit} className="mt-6 flex flex-wrap items-end gap-3">
        <label>
          <span className="text-ink-700/75 block text-sm font-medium">Latitud</span>
          <input
            type="number"
            step="any"
            value={punto?.lat ?? ''}
            onChange={e => setPunto({
              nombre: punto?.nombre ?? 'Coordenadas',
              lat: Number(e.target.value),
              lng: punto?.lng ?? 0,
            })}
            className="border-bone-200 text-ink-950 mt-1 w-36 rounded-lg border bg-white px-3 py-2"
          />
        </label>
        <label>
          <span className="text-ink-700/75 block text-sm font-medium">Longitud</span>
          <input
            type="number"
            step="any"
            value={punto?.lng ?? ''}
            onChange={e => setPunto({
              nombre: punto?.nombre ?? 'Coordenadas',
              lat: punto?.lat ?? 0,
              lng: Number(e.target.value),
            })}
            className="border-bone-200 text-ink-950 mt-1 w-36 rounded-lg border bg-white px-3 py-2"
          />
        </label>
        <label>
          <span className="text-ink-700/75 block text-sm font-medium">Superficie (ha)</span>
          <input
            type="text"
            inputMode="decimal"
            value={superficie}
            onChange={e => setSuperficie(e.target.value)}
            className="border-bone-200 text-ink-950 mt-1 w-28 rounded-lg border bg-white px-3 py-2"
          />
        </label>
        <button
          type="submit"
          disabled={cargando}
          className="bg-water-500 rounded-lg px-5 py-2 text-sm font-medium text-white disabled:opacity-50"
        >
          {cargando ? 'Calculando…' : 'Ver el agua de este lugar'}
        </button>
      </form>

      {cargando && (
        <p className="text-ink-700/75 mt-4 text-sm">
          Pidiendo la climatología del punto. La primera consulta de un lugar
          nuevo puede tardar hasta medio minuto.
        </p>
      )}

      {error && (
        <p className="border-water-200 text-ink-950 mt-4 rounded-lg border bg-white p-4 text-sm">
          {error}
        </p>
      )}

      {p && (
        <div className="mt-10 space-y-8">
          <section className="border-bone-200 rounded-2xl border bg-white p-6 shadow-paper">
            <h2 className="font-display text-ink-950 text-2xl leading-tight">
              El agua que cae
            </h2>
            <p className="text-ink-700/75 mt-2 text-sm">
              {p.lat.toFixed(4)}, {p.lng.toFixed(4)} · {p.superficie_ha} ha
            </p>
            <dl className="mt-5 grid gap-5 sm:grid-cols-3">
              <div>
                <dt className="text-ink-700/75 text-sm">Lluvia del año</dt>
                <dd className="font-display text-ink-950 text-3xl">{miles(p.lluvia_anual_mm)} mm</dd>
              </div>
              <div>
                <dt className="text-ink-700/75 text-sm">Lo que la atmósfera pide</dt>
                <dd className="font-display text-ink-950 text-3xl">{miles(p.balance.etp_anual_mm)} mm</dd>
              </div>
              <div>
                <dt className="text-ink-700/75 text-sm">Clima, por aridez</dt>
                <dd className="font-display text-ink-950 text-3xl">{p.aridez.clase}</dd>
              </div>
            </dl>
            <table className="mt-6 w-full text-sm">
              <thead>
                <tr className="text-ink-700/75 text-left">
                  <th className="py-1 font-medium">Temporada</th>
                  <th className="py-1 font-medium">Meses</th>
                  <th className="py-1 text-right font-medium">Lluvia</th>
                  <th className="py-1 text-right font-medium">Del año</th>
                </tr>
              </thead>
              <tbody className="text-ink-950">
                {p.temporadas.map(t => (
                  <tr key={t.meses} className="border-bone-200 border-t">
                    <td className="py-1.5">{t.nombre}</td>
                    <td className="py-1.5">{t.meses}</td>
                    <td className="py-1.5 text-right">{miles(t.precip_mm)} mm</td>
                    <td className="py-1.5 text-right">{Math.round(t.fraccion * 100)} %</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-ink-700/75 mt-4 text-sm">
              El mes más seco es {p.mes_mas_seco} y el más húmedo {p.mes_mas_humedo}.
            </p>
          </section>

          <section className="border-bone-200 rounded-2xl border bg-white p-6 shadow-paper">
            <h2 className="font-display text-ink-950 text-2xl leading-tight">
              El agua que falta
            </h2>
            <dl className="mt-5 grid gap-5 sm:grid-cols-3">
              <div>
                <dt className="text-ink-700/75 text-sm">Déficit del año</dt>
                <dd className="font-display text-ink-950 text-3xl">{miles(p.balance.deficit_anual_mm)} mm</dd>
              </div>
              <div>
                <dt className="text-ink-700/75 text-sm">Excedente del año</dt>
                <dd className="font-display text-ink-950 text-3xl">{miles(p.balance.excedente_anual_mm)} mm</dd>
              </div>
              <div>
                <dt className="text-ink-700/75 text-sm">Meses con déficit</dt>
                <dd className="font-display text-ink-950 text-3xl">{p.balance.meses_con_deficit} de 12</dd>
              </div>
            </dl>
            <p className="text-ink-700/75 mt-4 text-sm leading-relaxed">
              Balance mensual de Thornthwaite-Mather, iterado hasta que el año
              cierra, con una capacidad de agua útil supuesta de {p.balance.awc_mm} mm.
            </p>
          </section>

          <section className="border-bone-200 rounded-2xl border bg-white p-6 shadow-paper">
            <h2 className="font-display text-ink-950 text-2xl leading-tight">
              El agua que se podría juntar
            </h2>
            <p className="font-display text-ink-950 mt-4 text-3xl">
              {miles(p.cosecha.volumen_min_m3)} a {miles(p.cosecha.volumen_max_m3)} m³ por año
            </p>
            <p className="text-ink-700/75 mt-2 text-sm">
              Con un coeficiente de escurrimiento de {p.cosecha.coef_min} a {p.cosecha.coef_max}
              {' '}sobre {p.superficie_ha} ha.
            </p>
            <p className="text-ink-700/75 mt-4 text-sm leading-relaxed">{p.cosecha.aviso}</p>
          </section>

          {resultado.ecorregion && (
            <section className="border-bone-200 rounded-2xl border bg-white p-6 shadow-paper">
              <h2 className="font-display text-ink-950 text-2xl leading-tight">
                Dónde está parado
              </h2>
              <p className="text-ink-950 mt-3 text-base">
                {resultado.ecorregion.emoji} {resultado.ecorregion.eco_name}
              </p>
              <p className="text-ink-700/75 mt-1 text-sm">{resultado.ecorregion.bioma}</p>
              {resultado.ficha && (
                <p className="text-ink-700/75 mt-4 text-sm leading-relaxed">
                  {resultado.ficha.resumen}
                </p>
              )}
            </section>
          )}

          {resultado.practica && (
            <section className="border-water-200 rounded-2xl border bg-white p-6 shadow-paper">
              <h2 className="font-display text-ink-950 text-2xl leading-tight">
                Acá ya se hizo antes
              </h2>
              <p className="text-ink-950 mt-3 text-base font-medium">
                {resultado.practica.practica}
              </p>
              <p className="text-ink-700/75 mt-1 text-sm">{resultado.practica.periodo}</p>
              <p className="text-ink-700/75 mt-4 text-sm leading-relaxed">
                {resultado.practica.detalle}
              </p>
              <ul className="text-ink-700/75 mt-3 text-xs">
                {resultado.practica.fuentes.map(f => (
                  <li key={f.url}>
                    <a href={f.url} target="_blank" rel="noreferrer" className="text-moss-700 hover:underline">
                      {f.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="border-bone-200 rounded-2xl border bg-white p-6">
            <h2 className="font-display text-ink-950 text-xl leading-tight">
              Lo que hay que saber de estos números
            </h2>
            <ul className="text-ink-700/75 mt-3 space-y-2 text-sm leading-relaxed">
              {p.avisos.map(a => <li key={a}>· {a}</li>)}
            </ul>
            <h3 className="text-ink-950 mt-5 text-sm font-medium">De dónde salen</h3>
            <ul className="text-ink-700/75 mt-2 space-y-1 text-xs">
              {p.fuentes.map(f => (
                <li key={f.label}>
                  {f.url
                    ? <a href={f.url} target="_blank" rel="noreferrer" className="text-moss-700 hover:underline">{f.label}</a>
                    : f.label}
                </li>
              ))}
              {resultado.atribuciones.map(a => <li key={a}>{a}</li>)}
            </ul>
          </section>

          <section className="border-water-200 rounded-2xl border bg-white p-6 shadow-paper">
            <h2 className="font-display text-ink-950 text-2xl leading-tight">
              Y esto es sólo el punto
            </h2>
            <p className="text-ink-700/75 mt-3 text-sm leading-relaxed">
              Dibujando el predio, acequia calcula por dónde corre el agua: la
              cuenca que aporta a cada punto, cuánto escurre, dónde da el nivel
              para una represa y cuánta tierra hay que mover, las líneas clave
              con los criterios de Yeomans, el riego desde la
              evapotranspiración, el suelo con datos y el master plan por
              etapas. Eso ya necesita una cuenta, y la primera es gratis.
            </p>
            <div className="mt-5 flex flex-wrap gap-3 text-sm">
              <Link href="/registro" className="bg-moss-700 rounded-lg px-4 py-2 font-medium text-white">
                Dibujar el predio
              </Link>
              <Link href="/guia" className="text-moss-700 px-2 py-2 hover:underline">
                Cómo se lee un predio
              </Link>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

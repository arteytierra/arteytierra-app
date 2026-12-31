'use client';

import { useState } from 'react';
import Link from 'next/link';
import { formatearNumero } from '@arteytierra/i18n/numeros';
import type { RespuestaPrediagnostico } from '@arteytierra/types/prediagnostico';
import { parsearDecimal } from '@/lib/coordenadaDecimal';
import { leerNumeroEscrito } from '@arteytierra/i18n/numeroEscrito';
import { MarcaCastellano } from '@/components/MarcaCastellano';
import { useLocale, useTextos } from '@/lib/contextoIdioma';
import type { Locale } from '@arteytierra/i18n/config';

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
 * Lo que llega de `/api/prediagnostico` ya viene en el idioma de quien
 * pregunta, rótulos incluidos: acá se traduce sólo lo que escribe la pantalla.
 * La ficha de la ecorregión y la práctica son contenido y salen en castellano;
 * cuando el visitante lee otro idioma, `MarcaCastellano` lo dice al lado.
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
function escribirMiles(n: number, locale: Locale): string {
  return formatearNumero(n, locale, { decimalesMax: 0 });
}

export function PrediagnosticoForm() {
  const t = useTextos();
  const locale = useLocale();
  const miles = (n: number) => escribirMiles(n, locale);
  const [consulta, setConsulta] = useState('');
  const [lugares, setLugares] = useState<Lugar[]>([]);
  const [buscando, setBuscando] = useState(false);
  const [lat, setLat] = useState('');
  const [lng, setLng] = useState('');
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
      setError(t('No se pudo buscar el lugar. Probá de nuevo o escribí las coordenadas.'));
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
        setError(j.error ?? t('El servidor respondió {codigo}.', { codigo: r.status }));
        return;
      }
      setResultado(j);
    } catch {
      setError(t('No se pudo calcular el prediagnóstico. Reintentá en unos segundos.'));
    } finally {
      setCargando(false);
    }
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const ha = leerNumeroEscrito(superficie, locale);
    const punto = parsearDecimal(lat, lng);
    if (!punto) {
      setError(t('Elegí un lugar de la lista o escribí la latitud y la longitud, por ejemplo -31,42 y -64,18.'));
      return;
    }
    if (ha === null || ha <= 0) {
      setError(t('Escribí la superficie en hectáreas.'));
      return;
    }
    void calcular(punto.lat, punto.lng, ha);
  }

  const p = resultado?.prediagnostico;

  return (
    <div className="mt-10">
      <form onSubmit={buscar} className="flex flex-wrap items-end gap-3">
        <label className="flex-1 min-w-[16rem]">
          <span className="text-ink-700/75 block text-sm font-medium">{t('Dónde está el predio')}</span>
          <input
            type="text"
            value={consulta}
            onChange={e => setConsulta(e.target.value)}
            placeholder={t('Localidad, paraje o departamento')}
            className="border-bone-200 text-ink-950 mt-1 w-full rounded-lg border bg-white px-3 py-2"
          />
        </label>
        <button
          type="submit"
          disabled={buscando}
          className="bg-moss-700 rounded-lg px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
        >
          {buscando ? t('Buscando…') : t('Buscar')}
        </button>
      </form>

      {lugares.length > 0 && (
        <ul className="border-bone-200 mt-3 divide-y divide-bone-200 rounded-lg border bg-white">
          {lugares.map(l => (
            <li key={`${l.lat},${l.lng}`}>
              <button
                type="button"
                onClick={() => {
                  setLat(String(l.lat)); setLng(String(l.lng));
                  setLugares([]); setConsulta(l.nombre);
                }}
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
          <span className="text-ink-700/75 block text-sm font-medium">{t('Latitud')}</span>
          <input
            type="text"
            value={lat}
            onChange={e => setLat(e.target.value)}
            className="border-bone-200 text-ink-950 mt-1 w-36 rounded-lg border bg-white px-3 py-2"
          />
        </label>
        <label>
          <span className="text-ink-700/75 block text-sm font-medium">{t('Longitud')}</span>
          <input
            type="text"
            value={lng}
            onChange={e => setLng(e.target.value)}
            className="border-bone-200 text-ink-950 mt-1 w-36 rounded-lg border bg-white px-3 py-2"
          />
        </label>
        <label>
          <span className="text-ink-700/75 block text-sm font-medium">{t('Superficie (ha)')}</span>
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
          {cargando ? t('Calculando…') : t('Ver el agua de este lugar')}
        </button>
      </form>

      {cargando && (
        <p className="text-ink-700/75 mt-4 text-sm">
          {t('Pidiendo la climatología del punto. La primera consulta de un lugar nuevo puede tardar hasta medio minuto.')}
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
              {t('El agua que cae')}
            </h2>
            <p className="text-ink-700/75 mt-2 text-sm">
              {p.lat.toFixed(4)}, {p.lng.toFixed(4)} · {formatearNumero(p.superficie_ha, locale)} ha
            </p>
            <dl className="mt-5 grid gap-5 sm:grid-cols-3">
              <div>
                <dt className="text-ink-700/75 text-sm">{t('Lluvia del año')}</dt>
                <dd className="font-display text-ink-950 text-3xl">{miles(p.lluvia_anual_mm)} mm</dd>
              </div>
              <div>
                <dt className="text-ink-700/75 text-sm">{t('Lo que la atmósfera pide')}</dt>
                <dd className="font-display text-ink-950 text-3xl">{miles(p.balance.etp_anual_mm)} mm</dd>
              </div>
              <div>
                <dt className="text-ink-700/75 text-sm">{t('Clima, por aridez')}</dt>
                <dd className="font-display text-ink-950 text-3xl">{p.aridez.clase}</dd>
              </div>
            </dl>
            <table className="mt-6 w-full text-sm">
              <thead>
                <tr className="text-ink-700/75 text-left">
                  <th className="py-1 font-medium">{t('Temporada')}</th>
                  <th className="py-1 font-medium">{t('Meses')}</th>
                  <th className="py-1 text-right font-medium">{t('Lluvia')}</th>
                  <th className="py-1 text-right font-medium">{t('Del año')}</th>
                </tr>
              </thead>
              <tbody className="text-ink-950">
                {p.temporadas.map(x => (
                  <tr key={x.meses} className="border-bone-200 border-t">
                    <td className="py-1.5">{x.nombre}</td>
                    <td className="py-1.5">{x.meses}</td>
                    <td className="py-1.5 text-right">{miles(x.precip_mm)} mm</td>
                    <td className="py-1.5 text-right">{Math.round(x.fraccion * 100)} %</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-ink-700/75 mt-4 text-sm">
              {t('El mes más seco es {seco} y el más húmedo {humedo}.', {
                seco: p.mes_mas_seco, humedo: p.mes_mas_humedo,
              })}
            </p>
          </section>

          <section className="border-bone-200 rounded-2xl border bg-white p-6 shadow-paper">
            <h2 className="font-display text-ink-950 text-2xl leading-tight">
              {t('El agua que falta')}
            </h2>
            <dl className="mt-5 grid gap-5 sm:grid-cols-3">
              <div>
                <dt className="text-ink-700/75 text-sm">{t('Déficit del año')}</dt>
                <dd className="font-display text-ink-950 text-3xl">{miles(p.balance.deficit_anual_mm)} mm</dd>
              </div>
              <div>
                <dt className="text-ink-700/75 text-sm">{t('Excedente del año')}</dt>
                <dd className="font-display text-ink-950 text-3xl">{miles(p.balance.excedente_anual_mm)} mm</dd>
              </div>
              <div>
                <dt className="text-ink-700/75 text-sm">{t('Meses con déficit')}</dt>
                <dd className="font-display text-ink-950 text-3xl">{t('{meses} de 12', { meses: p.balance.meses_con_deficit })}</dd>
              </div>
            </dl>
            <p className="text-ink-700/75 mt-4 text-sm leading-relaxed">
              {t('Balance mensual de Thornthwaite-Mather, iterado hasta que el año cierra, con una capacidad de agua útil supuesta de {awc} mm.', {
                awc: p.balance.awc_mm,
              })}
            </p>
          </section>

          <section className="border-bone-200 rounded-2xl border bg-white p-6 shadow-paper">
            <h2 className="font-display text-ink-950 text-2xl leading-tight">
              {t('El agua que se podría juntar')}
            </h2>
            <p className="font-display text-ink-950 mt-4 text-3xl">
              {t('{min} a {max} m³ por año', {
                min: miles(p.cosecha.volumen_min_m3), max: miles(p.cosecha.volumen_max_m3),
              })}
            </p>
            <p className="text-ink-700/75 mt-2 text-sm">
              {t('Con un coeficiente de escurrimiento de {min} a {max} sobre {superficie} ha.', {
                min: formatearNumero(p.cosecha.coef_min, locale),
                max: formatearNumero(p.cosecha.coef_max, locale),
                superficie: formatearNumero(p.superficie_ha, locale),
              })}
            </p>
            <p className="text-ink-700/75 mt-4 text-sm leading-relaxed">{p.cosecha.aviso}</p>
          </section>

          {resultado.ecorregion && (
            <section className="border-bone-200 rounded-2xl border bg-white p-6 shadow-paper">
              <h2 className="font-display text-ink-950 text-2xl leading-tight">
                {t('Dónde está parado')}{resultado.ficha && <MarcaCastellano />}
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
                {t('Acá ya se hizo antes')}<MarcaCastellano />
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
              {t('Lo que hay que saber de estos números')}
            </h2>
            <ul className="text-ink-700/75 mt-3 space-y-2 text-sm leading-relaxed">
              {p.avisos.map(a => <li key={a}>· {a}</li>)}
            </ul>
            <h3 className="text-ink-950 mt-5 text-sm font-medium">{t('De dónde salen')}</h3>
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
              {t('Y esto es sólo el punto')}
            </h2>
            <p className="text-ink-700/75 mt-3 text-sm leading-relaxed">
              {t('Dibujando el predio, acequia calcula por dónde corre el agua: la cuenca que aporta a cada punto, cuánto escurre, dónde da el nivel para una represa y cuánta tierra hay que mover, las líneas clave con los criterios de Yeomans, el riego desde la evapotranspiración, el suelo con datos y el master plan por etapas. Eso ya necesita una cuenta, y la primera es gratis.')}
            </p>
            <div className="mt-5 flex flex-wrap gap-3 text-sm">
              <Link href="/registro" className="bg-moss-700 rounded-lg px-4 py-2 font-medium text-white">
                {t('Dibujar el predio')}
              </Link>
              <Link href="/guia" className="text-moss-700 px-2 py-2 hover:underline">
                {t('Cómo se lee un predio')}
              </Link>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

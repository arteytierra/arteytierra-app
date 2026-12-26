'use client';

import { useEffect, useRef, useState } from 'react';
import { formatearNumero } from '@arteytierra/i18n/numeros';
import { useLocale, useTextos } from '@/lib/contextoIdioma';
import { MESES_ABR } from '@/lib/fechaCorta';
import { dominioIndice, escribirIndice, rotulosDelEje, tramosSeguidos } from '@/lib/graficoIndice';
import type { PuntoDelAnio } from '@/lib/vegetacion';

/**
 * Los últimos doce meses de un índice, sobre lo que dieron los mismos meses en
 * los años anteriores.
 *
 * La banda es el dato que hace legible la línea: un índice solo no dice nada, y
 * ésa es la regla de `lib/vegetacion.ts` llevada al dibujo. Donde un mes no tuvo
 * una pasada despejada la línea **se corta**; unir los dos lados sería dibujar
 * una medición que no existe.
 *
 * Un eje solo. La lluvia no entra como segundo eje —dos escalas en un mismo
 * gráfico hacen ver relaciones según cómo se estiren— y va en el recuadro y en
 * la tabla.
 *
 * El ancho se mide en vez de escalar un `viewBox` para que el texto tenga el
 * mismo cuerpo en el teléfono que en la computadora.
 */

const ALTO = 208;
/** A la derecha entra la etiqueta del último valor: ahí no hay banda ni línea que pisar. */
const MARGEN = { arriba: 14, derecha: 44, abajo: 38, izquierda: 36 };

const TONOS = {
  vigor: { linea: 'stroke-moss-700', punto: 'fill-moss-700', muestra: 'bg-moss-700' },
  humedad: { linea: 'stroke-water-500', punto: 'fill-water-500', muestra: 'bg-water-500' },
} as const;

export function BandaAnual({
  puntos, titulo, medida,
}: {
  puntos: readonly PuntoDelAnio[];
  titulo: string;
  medida: keyof typeof TONOS;
}) {
  const t = useTextos();
  const locale = useLocale();
  const nombreMes = (mes: string) => t(MESES_ABR[Number(mes.slice(5, 7)) - 1] ?? mes);
  const caja = useRef<HTMLDivElement>(null);
  const [ancho, setAncho] = useState(560);
  /** El mes marcado, con el dedo, el puntero o las flechas. */
  const [activo, setActivo] = useState<number | null>(null);

  useEffect(() => {
    const el = caja.current;
    if (!el) return;
    const medir = () => setAncho(Math.max(240, el.clientWidth));
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const tono = TONOS[medida];
  const { desde, hasta, marcas } = dominioIndice(
    puntos.flatMap((p) => [p.valor, p.min, p.max].filter((v): v is number => v !== null)),
  );
  const largo = ancho - MARGEN.izquierda - MARGEN.derecha;
  const alto = ALTO - MARGEN.arriba - MARGEN.abajo;
  const x = (i: number) => MARGEN.izquierda + (i / Math.max(1, puntos.length - 1)) * largo;
  const y = (v: number) => MARGEN.arriba + (1 - (v - desde) / (hasta - desde)) * alto;
  const linea = (is: number[], v: (p: PuntoDelAnio) => number) =>
    is.map((i, k) => `${k ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v(puntos[i]!)).toFixed(1)}`).join(' ');

  const conBanda = tramosSeguidos(puntos.length, (i) => puntos[i]!.min !== null);
  const medidos = tramosSeguidos(puntos.length, (i) => puntos[i]!.valor !== null);
  const ultimo = medidos.at(-1)?.at(-1) ?? null;
  const marcado = activo === null ? null : puntos[activo] ?? null;

  const apuntar = (clientX: number) => {
    const izquierda = caja.current?.getBoundingClientRect().left ?? 0;
    const i = Math.round(((clientX - izquierda - MARGEN.izquierda) / largo) * (puntos.length - 1));
    setActivo(Math.max(0, Math.min(puntos.length - 1, i)));
  };

  const conTeclado = (e: React.KeyboardEvent) => {
    const paso = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0;
    if (e.key === 'Escape') setActivo(null);
    if (!paso) return;
    e.preventDefault();
    setActivo((i) => Math.max(0, Math.min(puntos.length - 1, (i ?? puntos.length) + paso)));
  };

  return (
    <figure>
      <figcaption className="text-ink-950 text-sm font-semibold">{titulo}</figcaption>

      <ul className="text-ink-700/80 mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs">
        <li className="flex items-center gap-1.5">
          <span className={`inline-block h-0.5 w-4 ${tono.muestra}`} />
          {t('Los últimos doce meses')}
        </li>
        {conBanda.length > 0 && (
          <>
            <li className="flex items-center gap-1.5">
              <span className="bg-bone-300 inline-block h-2.5 w-4 rounded-sm" />
              {t('Entre qué valores anduvo en los años anteriores')}
            </li>
            <li className="flex items-center gap-1.5">
              <span className="bg-ink-400 inline-block h-px w-4" />
              {t('El del medio')}
            </li>
          </>
        )}
      </ul>

      <div
        ref={caja}
        tabIndex={0}
        role="group"
        aria-label={t('{titulo}. Con las flechas se recorre mes por mes; los mismos datos están en la tabla de abajo.', { titulo })}
        className="focus-visible:ring-water-500 relative mt-2 cursor-crosshair touch-pan-y rounded outline-none focus-visible:ring-2"
        onPointerMove={(e) => apuntar(e.clientX)}
        onPointerDown={(e) => apuntar(e.clientX)}
        onPointerLeave={() => setActivo(null)}
        onFocus={() => setActivo((i) => i ?? ultimo)}
        onBlur={() => setActivo(null)}
        onKeyDown={conTeclado}
      >
        <svg width={ancho} height={ALTO} className="block max-w-full" aria-hidden="true">
          {marcas.map((v) => (
            <g key={v}>
              <line
                x1={MARGEN.izquierda} x2={ancho - MARGEN.derecha} y1={y(v)} y2={y(v)}
                className="stroke-bone-200" strokeWidth={1}
              />
              <text
                x={MARGEN.izquierda - 8} y={y(v)} dy="0.32em" textAnchor="end"
                className="fill-ink-700/70 text-[11px] tabular-nums"
              >
                {formatearNumero(v, locale, { decimales: 1 })}
              </text>
            </g>
          ))}

          {conBanda.map((is) => (is.length === 1
            ? (
              // Un mes suelto no hace área: se dibuja como una barra.
              <rect
                key={is[0]} x={x(is[0]!) - 4} width={8} rx={2} y={y(puntos[is[0]!]!.max!)}
                height={Math.max(2, y(puntos[is[0]!]!.min!) - y(puntos[is[0]!]!.max!))}
                className="fill-bone-300"
              />
            ) : (
              <path
                key={is[0]}
                d={`${linea(is, (p) => p.max!)} ${linea([...is].reverse(), (p) => p.min!).replace('M', 'L')} Z`}
                className="fill-bone-300"
              />
            )
          ))}
          {conBanda.filter((is) => is.length > 1).map((is) => (
            <path
              key={is[0]} d={linea(is, (p) => p.mediana!)}
              className="stroke-ink-400" fill="none" strokeWidth={1}
            />
          ))}

          {rotulosDelEje(puntos.map((p) => p.mes), ancho < 400).map(({ i, anio }) => (
            <text
              key={i} x={x(i)} y={ALTO - MARGEN.abajo + 16} textAnchor="middle"
              className="fill-ink-700/70 text-[11px]"
            >
              {nombreMes(puntos[i]!.mes)}
              {anio && <tspan x={x(i)} dy={13}>{anio}</tspan>}
            </text>
          ))}

          {marcado && (
            <line
              x1={x(activo!)} x2={x(activo!)} y1={MARGEN.arriba} y2={ALTO - MARGEN.abajo}
              className="stroke-ink-700/50" strokeWidth={1}
            />
          )}

          {medidos.map((is) => (is.length === 1
            ? (
              <circle
                key={is[0]} cx={x(is[0]!)} cy={y(puntos[is[0]!]!.valor!)} r={3}
                className={tono.punto}
              />
            ) : (
              <path
                key={is[0]} d={linea(is, (p) => p.valor!)} fill="none" strokeWidth={2}
                strokeLinejoin="round" strokeLinecap="round" className={tono.linea}
              />
            )
          ))}

          {ultimo !== null && (
            <>
              <circle
                cx={x(ultimo)} cy={y(puntos[ultimo]!.valor!)} r={4.5}
                className={`stroke-white ${tono.punto}`} strokeWidth={2}
              />
              <text
                x={x(ultimo) + 9} y={y(puntos[ultimo]!.valor!)} dy="0.35em"
                className="fill-ink-950 stroke-white text-xs font-semibold tabular-nums"
                strokeWidth={3} paintOrder="stroke"
              >
                {escribirIndice(puntos[ultimo]!.valor!, locale)}
              </text>
            </>
          )}
          {marcado && marcado.valor !== null && activo !== ultimo && (
            <circle
              cx={x(activo!)} cy={y(marcado.valor)} r={4.5}
              className={`stroke-white ${tono.punto}`} strokeWidth={2}
            />
          )}
        </svg>

        {marcado && (
          <div
            role="status"
            className="border-bone-300 text-ink-700 pointer-events-none absolute top-1 rounded-lg border bg-white px-3 py-2 text-xs leading-relaxed shadow-raised"
            style={x(activo!) < ancho / 2
              ? { left: x(activo!) + 12 }
              : { right: ancho - x(activo!) + 12 }}
          >
            <p className="text-ink-950 font-semibold">
              {nombreMes(marcado.mes)} {marcado.mes.slice(0, 4)}
              {' · '}
              {marcado.valor === null ? t('sin una pasada despejada') : escribirIndice(marcado.valor, locale)}
            </p>
            {marcado.min !== null && (
              <p>
                {t('Otros años: {min} a {max}', {
                  min: escribirIndice(marcado.min, locale), max: escribirIndice(marcado.max!, locale),
                })}
              </p>
            )}
            {marcado.lluvia_mm !== null && (
              <p>{t('Lluvia: {mm} mm', { mm: formatearNumero(Math.round(marcado.lluvia_mm), locale) })}</p>
            )}
          </div>
        )}
      </div>
    </figure>
  );
}

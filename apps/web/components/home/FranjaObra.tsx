'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

/**
 * La obra desde arriba: catorce segundos cenitales sobre la cisterna de Tay
 * Pichín, **adentro de «El territorio como obra»**.
 *
 * Vivía suelta entre Tay Pichín y los testimonios. Es obra realizada, así que
 * va en la sección que muestra obra realizada: las tarjetas de arriba son seis
 * fichas vistas de frente y esto es la única pieza del sitio vista desde
 * arriba, que es la escala donde un sistema de agua se entiende. Las fotos de
 * `/proyectos` muestran paredes; esto muestra el predio.
 *
 * Por eso tampoco se trae su propio fondo ni su propio ancho: hereda los de la
 * sección y se separa con una línea. Y el título es un `h3`, porque el `h2` de
 * esa sección ya existe y está arriba.
 *
 * **El texto habla de cómo diseñamos, no de cómo se lee un predio.** Hasta el
 * 28/11/2026 decía que las líneas del video son «el mismo gesto que hacemos en
 * papel» y aclaraba por qué no publicamos los litros que junta: es el argumento
 * de `acequia.app`, que es otro producto y otra página. Acá lo que tiene que
 * quedar es el enfoque —el agua primero, y la obra como pieza de un sistema— y
 * una puerta a `/diseno#hidrologia`, que es donde eso se contrata.
 *
 * **Lo que sigue sin decir es cuántos litros junta**, y esa ausencia se queda:
 * para que un número de captación signifique algo hacen falta la escala —la
 * toma no trae altura de vuelo— y saber que esos techos desaguan en ese espejo,
 * que además es una biopiscina y se llena de otra manera. Un área con 25 % de
 * error multiplicada por una lluvia real da litros falsos con cara de medidos.
 *
 * ── Las tres trampas del video en una página, todas medidas ───────────────
 *
 * **1 · Acá no va `loop`.** El primer cuadro y el último no son el mismo: no es
 * un bucle, es un recorrido que sube, se detiene a leer y vuelve a bajar. Corre
 * una vez y queda en reposo sobre su último cuadro, con las cinco superficies
 * puestas.
 *
 * **2 · Con `preload="none"` no alcanza con colgar la `<source>`.** El
 * navegador no pide nada hasta que alguien llama a `load()`. Por eso hay un
 * observador ancho —una pantalla y media para cada lado— que sólo dispara la
 * descarga, y otro pegado a la vista real que recién ahí reproduce: a la
 * distancia de descarga los catorce segundos se consumen antes de que la franja
 * llegue a la pantalla, y como la pieza corre una sola vez, arrancarla tarde no
 * se arregla después.
 *
 * **3 · Quien pidió menos movimiento se queda con el póster**, que no es un
 * hueco: es la obra ya leída, con las líneas puestas. Y como en el servidor la
 * respuesta a `prefers-reduced-motion` es siempre «sí», el primer dibujo del
 * navegador es idéntico al del HTML que llegó; el video aparece después.
 */
const PIEZA = '/video/cisterna-tay-pichin.mp4';
const POSTER = '/video/cisterna-tay-pichin-poster.jpg';
const DESCRIPCION =
  'Vista cenital de la Ecoescuela Tay Pichín: cinco techos entre el monte, el espejo de agua de la cisterna y el deck de madera, con el perímetro de cada superficie dibujado encima.';

/**
 * El proceso, fechado por los metadatos de cada toma.
 *
 * Una foto sola de la cisterna terminada no prueba nada: podría ser de
 * cualquiera. Estas tres muestran lo que una foto sola no puede —que se cavó a
 * mano entre todos, que al día siguiente ya tenía membrana y agua, y que trece
 * meses después seguía viva— y las fechas no las escribió nadie: salen del EXIF
 * de cada archivo.
 *
 * **Y son fechas, no mediciones.** Por eso acá no hay ningún número que pueda
 * salir plausible y equivocado, que es justo lo que no se puede decir de un
 * cálculo de litros hecho desde el aire.
 */
const PROCESO = [
  {
    src: '/img/hidrologia/cisterna-proceso-2024-02-02.webp',
    fecha: '2024-02-02',
    cuando: '2 de febrero de 2024',
    que: 'El vaso se cava a mano, entre todos.',
    alt: 'Vista cenital de una excavación circular en la tierra con alrededor de veinte personas trabajando adentro del pozo',
  },
  {
    src: '/img/hidrologia/cisterna-proceso-2024-02-03.webp',
    fecha: '2024-02-03',
    cuando: '3 de febrero de 2024',
    que: 'Al día siguiente, la membrana puesta y el vaso con agua.',
    alt: 'La misma excavación al día siguiente, forrada con una membrana negra y con agua adentro, rodeada de gente',
  },
  {
    src: '/img/hidrologia/cisterna-proceso-2025-03-12.webp',
    fecha: '2025-03-12',
    cuando: '12 de marzo de 2025',
    que: 'Trece meses después: el espejo cubierto de plantas acuáticas y el deck de madera.',
    alt: 'El mismo espejo de agua cubierto de plantas flotantes, con un deck de madera a un costado',
  },
] as const;

export function FranjaObra() {
  const caja = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [quieto, setQuieto] = useState(true);
  const [cerca, setCerca] = useState(false);
  const [aLaVista, setALaVista] = useState(false);

  useEffect(() => {
    const consulta = window.matchMedia('(prefers-reduced-motion: reduce)');
    const leer = () => setQuieto(consulta.matches);
    leer();
    consulta.addEventListener('change', leer);
    return () => consulta.removeEventListener('change', leer);
  }, []);

  useEffect(() => {
    const nodo = caja.current;
    if (quieto || !nodo || typeof IntersectionObserver === 'undefined') return;

    const pedir = new IntersectionObserver(
      entradas => {
        if (!entradas.some(e => e.isIntersecting)) return;
        setCerca(true);
        pedir.disconnect();
      },
      { rootMargin: '150% 0px' },
    );
    const reproducir = new IntersectionObserver(
      entradas => {
        if (!entradas.some(e => e.isIntersecting)) return;
        setALaVista(true);
        reproducir.disconnect();
      },
      { threshold: 0.4 },
    );

    pedir.observe(nodo);
    reproducir.observe(nodo);
    return () => { pedir.disconnect(); reproducir.disconnect(); };
  }, [quieto]);

  // Sin esto la `<source>` queda colgada y el navegador no pide el archivo.
  useEffect(() => { if (cerca) video.current?.load(); }, [cerca]);

  // Puede fallar —una pestaña en segundo plano, una política de reproducción
  // automática— y no pasa nada: queda el póster, que es la obra leída.
  useEffect(() => { if (aLaVista) void video.current?.play().catch(() => {}); }, [aLaVista]);

  return (
    <section
      className="mt-20 md:mt-24 border-t border-bone-50/10 pt-16 md:pt-20"
      aria-labelledby="obra-agua-titulo"
    >
      <div className="mb-10 md:mb-14">
        <p className="text-xs font-sans font-bold uppercase tracking-widest text-clay-300 mb-3">
          La obra, desde arriba
        </p>
        <h3 id="obra-agua-titulo" className="font-display text-4xl md:text-5xl text-bone-50">
          Del techo al<br /><em>espejo de agua.</em>
        </h3>
        <p className="mt-6 font-sans text-lg text-bone-200 leading-relaxed max-w-2xl">
          El agua de lluvia de estos cinco techos termina en una cisterna excavada a mano, que
          hoy es un espejo con plantas y un deck. Desde arriba se ve lo que desde el suelo no se
          nota: que los techos, el terreno y el agua son una sola pieza, y que fue pensada así
          antes de levantar la primera pared.
        </p>
      </div>

      <div ref={caja} className="relative aspect-video overflow-hidden bg-ink-800">
        {quieto ? (
          <Image
            src={POSTER}
            alt={DESCRIPCION}
            fill
            className="object-cover"
            sizes="(max-width: 1440px) 100vw, 1440px"
          />
        ) : (
          <video
            ref={video}
            muted
            playsInline
            preload="none"
            poster={POSTER}
            aria-label={DESCRIPCION}
            className="w-full h-full object-cover"
          >
            {cerca && <source src={PIEZA} type="video/mp4" />}
          </video>
        )}
      </div>

      <div className="mt-8">
        <p className="font-sans text-base text-bone-200/80 leading-relaxed max-w-2xl">
          Así diseñamos: el agua primero. Antes de dibujar un techo miramos qué hace la lluvia
          cuando cae —por dónde entra, por dónde se va y dónde conviene que se quede—, porque de
          eso dependen el suelo que se queda o se pierde, lo que crece y dónde conviene construir
          y dónde no. Una casa, una cisterna o una huerta son piezas de ese sistema; apoyadas
          encima del terreno sin leerlo, duran lo que dura la primera tormenta grande.
        </p>

        <ol className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-5">
          {PROCESO.map(({ src, fecha, cuando, que, alt }) => (
            <li key={fecha}>
              <figure className="flex flex-col gap-3">
                <div className="relative aspect-video overflow-hidden bg-ink-800">
                  <Image
                    src={src}
                    alt={alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                </div>
                <figcaption className="flex flex-col gap-1">
                  <time
                    dateTime={fecha}
                    className="font-sans text-xs font-bold uppercase tracking-widest text-clay-300"
                  >
                    {cuando}
                  </time>
                  <span className="font-sans text-sm text-bone-200/80 leading-relaxed">{que}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ol>

        <p className="mt-8 font-sans text-sm text-bone-200/60 leading-relaxed">
          Ecoescuela Tay Pichín · San Marcos Sierras, Córdoba · Imágenes de Arte y Tierra ·
          Las fechas salen de los metadatos de cada toma
        </p>

        {/* Al ancla del agua y no al principio de /diseno: quien llega hasta
            acá leyó tres párrafos de hidrología y lo que sigue es esa área,
            con sus ocho técnicas y el formulario abajo. */}
        <Link
          href="/diseno#hidrologia"
          className="mt-10 inline-flex font-sans text-sm font-semibold text-clay-300 hover:text-clay-100 underline underline-offset-4 transition-colors"
        >
          Cómo diseñamos el agua de un predio →
        </Link>
      </div>
    </section>
  );
}

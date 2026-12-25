/**
 * De lo que contesta el modelo a lo que se pinta en pantalla.
 *
 * Vive fuera del componente por dos razones. Una: es la pieza con filo del
 * chat, porque decide qué se convierte en un enlace, y una pieza así tiene que
 * poder probarse sin montar React. Dos: el componente es `'use client'` y los
 * tests del sitio corren en Node sobre archivos `.ts`.
 *
 * El principio es que **el modelo no elige a dónde apunta un enlace**. Lo que
 * vuelve de Claude se muestra como texto —nunca como HTML— y de ese texto sólo
 * se vuelven enlaces los dominios propios de la lista de abajo; el `href` se
 * arma acá, concatenando `https://` con lo que la expresión regular reconoció.
 * Un `javascript:`, un `data:` o el dominio de un tercero quedan como texto
 * plano, aunque el modelo los escriba con la mejor de las intenciones.
 */

/** Los dominios cuyos enlaces esta pantalla arma sola. */
const DOMINIOS = /\b((?:www\.)?arteytierra\.org|app\.acequia\.app|acequia\.app)((?:\/[\w\-./]*)?)/g;

export interface PedazoDeTexto {
  t: string;
  /** Presente sólo en los pedazos que son un enlace a un dominio propio. */
  href?: string;
}

/**
 * Parte el texto del modelo en pedazos planos y pedazos con enlace.
 *
 * De paso saca los asteriscos del markdown: el prompt pide negritas porque en
 * WhatsApp se ven, y acá no hay dónde ponerlas.
 */
export function pedazos(texto: string): PedazoDeTexto[] {
  const limpio = texto.replace(/\*\*(.+?)\*\*/g, '$1');
  const salida: PedazoDeTexto[] = [];
  let ultimo = 0;

  for (const m of limpio.matchAll(DOMINIOS)) {
    const i = m.index ?? 0;
    if (i > ultimo) salida.push({ t: limpio.slice(ultimo, i) });

    const host = m[1] ?? '';
    // La puntuación que cierra una oración no es parte de la dirección: sin
    // esto, «mirá arteytierra.org/contacto.» linkea a un camino con un punto.
    const ruta = (m[2] ?? '').replace(/[.,;:)]+$/, '');
    salida.push({ t: `${host}${ruta}`, href: `https://${host}${ruta}` });
    ultimo = i + host.length + ruta.length;
  }

  if (ultimo < limpio.length) salida.push({ t: limpio.slice(ultimo) });
  return salida;
}

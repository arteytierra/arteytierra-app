'use client';

import { use, useMemo } from 'react';
import { traductor, type Catalogo, type Traductor } from '@arteytierra/i18n/catalogo';
import type { Locale } from '@arteytierra/i18n/config';

/**
 * Los catálogos del lado del navegador: cada uno es un archivo aparte.
 *
 * El portugués pesa más de un mega. Mientras se importaba de forma estática
 * viajaba en el paquete de toda pantalla traducida, así que lo bajaba también
 * quien lee en castellano. Con `import()` el empaquetador lo separa y lo pide
 * únicamente la pantalla que se muestra en ese idioma; el navegador y el
 * service worker lo guardan como a cualquier otro archivo de la app, de modo
 * que en el campo y sin señal sigue estando.
 */
const APARTE: Partial<Record<Locale, () => Promise<Catalogo>>> = {
  en: async () => (await import('./en')).en,
  pt: async () => (await import('./pt')).pt,
};

const enMemoria: Partial<Record<Locale, Catalogo>> = {};

/** Una promesa con la marca que React lee para no esperar lo que ya llegó. */
type Espera = Promise<void> & { status?: 'fulfilled' };

const enCamino: Partial<Record<Locale, Espera>> = {};

async function traer(locale: Locale): Promise<void> {
  try {
    enMemoria[locale] = (await APARTE[locale]?.()) ?? {};
  } catch {
    enMemoria[locale] = {};
  }
}

/**
 * Trae el catálogo de un idioma y lo deja en memoria. Se pide una sola vez.
 *
 * Nunca rechaza: si el archivo no llega queda un catálogo vacío, y entonces
 * cada oración sale con su clave, que es el castellano. Una pantalla en el
 * idioma de la casa es mejor que una pantalla que no abre.
 */
export function cargarCatalogo(locale: Locale): Promise<void> {
  const ya = enCamino[locale];
  if (ya) return ya;
  const espera: Espera = traer(locale);
  void espera.then(() => { espera.status = 'fulfilled'; });
  return (enCamino[locale] = espera);
}

/** La función `t` con lo que haya en memoria. Para después de `cargarCatalogo`. */
export function textosEnMemoria(locale: Locale): Traductor {
  return traductor(locale, enMemoria);
}

/**
 * La función `t` del componente que recibe el `locale` por prop.
 *
 * Si el catálogo todavía no llegó, `use` hace esperar a la pantalla: en el
 * servidor demora el primer byte, y en el navegador deja a la vista el HTML
 * que ya vino traducido hasta que el archivo está. Lo que no pasa nunca es
 * que se dibuje primero en castellano y cambie a la vista de quien lee.
 *
 * `use` se llama **aunque el catálogo ya esté en memoria**. Después de una
 * espera React vuelve a dibujar el componente y cuenta con encontrar la misma
 * llamada; preguntar antes «¿ya llegó?» y saltearla se ve bien y es el error
 * 467 en producción: React se recupera dibujando todo de nuevo y, de paso, le
 * devuelve al `<html>` el `lang` castellano. Con la promesa ya cumplida no
 * espera nada.
 *
 * En castellano no se pide ni se espera, y en un idioma sin catálogo tampoco.
 */
export function useTextosDe(locale: Locale): Traductor {
  if (APARTE[locale]) use(cargarCatalogo(locale));
  return useMemo(() => textosEnMemoria(locale), [locale]);
}

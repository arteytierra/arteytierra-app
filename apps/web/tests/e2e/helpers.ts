import type { Page } from '@playwright/test';

/**
 * Junta los errores de JavaScript sin capturar de la página. Si la hidratación
 * revienta en un navegador (pasa distinto en WebKit que en Chromium), la prueba
 * que lo usa falla diciendo el error, en vez de un timeout esperando algo que
 * nunca se va a montar.
 */
export function juntarErroresDePagina(page: Page): string[] {
  const errores: string[] = [];
  page.on('pageerror', (e) => errores.push(`${e.name}: ${e.message}`));
  return errores;
}

/**
 * Espera a que React termine de hidratar: los listeners de teclado, los
 * useEffect y los debounce del cliente recién existen después. `load` no
 * alcanza; en WebKit sobre CI la hidratación llega bastante después.
 */
export async function esperarHidratacion(page: Page): Promise<void> {
  await page.waitForLoadState('networkidle');
}

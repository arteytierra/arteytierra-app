import { test, expect } from '@playwright/test';
import { esperarHidratacion, juntarErroresDePagina } from './helpers';

test.describe('Centro de ayuda', () => {
  test('index carga con buscador y categorías', async ({ page }) => {
    await page.goto('/ayuda');
    await expect(page.locator('h1')).toContainText(/ayuda/i);
    await expect(page.getByPlaceholder(/cómo descargo|cómo cancelo/i)).toBeVisible();
  });

  test('búsqueda actualiza URL con ?q=', async ({ page }) => {
    const errores = juntarErroresDePagina(page);
    await page.goto('/ayuda');
    // El debounce que escribe ?q= es del cliente: sin hidratar, tipear no hace nada.
    await esperarHidratacion(page);
    expect(errores).toEqual([]);
    const input = page.getByPlaceholder(/cómo/i);
    await input.fill('certificado');
    // Debounce 240ms
    await page.waitForURL(/\/ayuda\?q=certificado/, { timeout: 2000 });
  });

  test('categoría devuelve 200 o 404 (sin seed)', async ({ request }) => {
    const r = await request.get('/ayuda/categoria/cursos');
    expect([200, 404]).toContain(r.status());
  });
});

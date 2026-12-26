import { test, expect } from '@playwright/test';
import { esperarHidratacion, juntarErroresDePagina } from './helpers';

test.describe('Búsqueda', () => {
  test('/buscar?q= renderiza página de resultados', async ({ page }) => {
    await page.goto('/buscar?q=permacultura');
    await expect(page.locator('h1, h2').first()).toBeVisible();
  });

  // El buscador contestaba «sin resultados» a todo y ninguna prueba lo notaba:
  // la de arriba sólo mira que haya un título. Esta mira que encuentre.
  for (const q of ['taller', 'adobe', 'bioconstruccion']) {
    test(`/buscar?q=${q} encuentra algo`, async ({ page }) => {
      await page.goto(`/buscar?q=${q}`);
      const resultados = page.getByRole('region', { name: 'Resultados' }).getByRole('link');
      expect(await resultados.count()).toBeGreaterThan(2);
    });
  }

  test('API /api/search devuelve JSON estructurado', async ({ request }) => {
    const r = await request.get('/api/search?q=curso&grouped=1');
    expect([200, 401]).toContain(r.status());
    if (r.status() === 200) {
      const body = await r.json();
      // Acepta tanto grouped {course,product,...} como flat {results:[...]}
      expect(typeof body).toBe('object');
    }
  });

  test('CommandK shortcut (Cmd/Ctrl+K) abre overlay', async ({ page }) => {
    const errores = juntarErroresDePagina(page);
    await page.goto('/');
    // El listener de teclado se registra en un useEffect: sin hidratar no existe.
    await esperarHidratacion(page);
    expect(errores).toEqual([]);
    const meta = process.platform === 'darwin' ? 'Meta' : 'Control';
    await page.keyboard.press(`${meta}+k`);
    // Espera el dialog
    await expect(page.locator('[role="dialog"]')).toBeVisible({ timeout: 2000 });
  });
});

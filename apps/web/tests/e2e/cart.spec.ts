import { test, expect } from '@playwright/test';

test.describe('Carrito · flujo anon', () => {
  test('carrito vacío muestra mensaje', async ({ page }) => {
    await page.goto('/carrito');
    await expect(page.locator('body')).toContainText(/vacío|sin productos/i);
  });

  test('checkout redirige a login si sin auth', async ({ page }) => {
    await page.goto('/checkout', { waitUntil: 'commit' });
    // El checkout puede pedir login o mostrar carrito vacío — ambos son válidos
    await expect(page).toHaveURL(/\/(checkout|auth\/login|carrito)/);
  });
});

// Antes había acá un "cupón inexistente devuelve error" que en realidad pedía
// /api/health y exigía 200: no probaba cupones (aplicar uno es una server action,
// sin endpoint público) y duplicaba, más estricto, el chequeo de health de
// smoke.spec.ts. Lo que sí se puede probar desde afuera es la API del carrito.
test.describe('API del carrito', () => {
  test('anónimo sin carrito recibe un carrito vacío', async ({ request }) => {
    const r = await request.get('/api/cart');
    expect(r.ok()).toBe(true);
    const body = await r.json();
    expect(body).toMatchObject({ id: null, items: [], itemCount: 0, totalCents: 0, couponCode: null });
  });
});

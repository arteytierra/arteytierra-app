import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));

/**
 * Tests unitarios de terreno — Fase 0 de modularización.
 *
 * La lógica de dominio vive en `lib/` como funciones puras (68 de 69 archivos
 * no importan React): entra un dato, sale un dato. Esos son el blanco de estos
 * tests. Se agrupan por dominio en `tests/unit/<dominio>/` para poder correr
 * de a grupos cuando se hace mantenimiento en una sola área:
 *
 *   pnpm --filter @arteytierra/terreno test tests/unit/diseno
 *
 * La excepción es `tests/unit/estetica/contextoIdioma.test.ts`, que monta un
 * componente para comprobar que el idioma llega al fondo del árbol: eso no se
 * puede verificar con una función pura. De ahí el `jsx: 'automatic'` de abajo.
 */
export default defineConfig({
  // El runtime automático de JSX, el mismo que usa Next. Con el clásico,
  // esbuild compila el JSX a `React.createElement` y los archivos de la app no
  // importan React, así que importar cualquier `.tsx` desde un test revienta
  // con «React is not defined».
  esbuild: { jsx: 'automatic' },
  test: {
    environment: 'node',
    include: ['tests/unit/**/*.test.ts'],
    globals: false,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      include: ['lib/**'],
      exclude: ['**/*.d.ts', '**/node_modules/**', 'lib/db/**', 'lib/auth/**'],
    },
  },
  resolve: {
    alias: {
      '@': here,
      '@arteytierra/config': path.resolve(here, '../../packages/config/src'),
      '@arteytierra/i18n': path.resolve(here, '../../packages/i18n/src'),
      '@arteytierra/types': path.resolve(here, '../../packages/types/src'),
      // El mismo módulo vacío con que Next resuelve `server-only` del lado del
      // servidor. Sin esto no se puede probar nada que lo importe.
      'server-only': path.resolve(here, 'node_modules/next/dist/compiled/server-only/empty.js'),
    },
  },
});

import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * El idioma es un parámetro con castellano por defecto, así que olvidarlo no
 * falla: la fecha sale a la argentina en medio de una pantalla en portugués.
 * Pasó en los escenarios, en la lista de proyectos y en la aprobación de etapas.
 *
 * `app/api` queda afuera: el correo de los avisos se escribe sólo en castellano.
 */
const SIN_IDIOMA =
  /\betiquetaIntl\(\)|\b(?:formatearFechaLarga|formatearFechaHoraCorta|fechaCorta|diaCorto|haceCuanto)\((?:[^(),]|\([^()]*\))*\)/g;

function pantallas(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.posix.join(dir, e.name);
    if (e.isDirectory()) return p === 'app/api' ? [] : pantallas(p);
    return /\.tsx?$/.test(p) ? [p] : [];
  });
}

describe('las fechas de las pantallas dicen en qué idioma van', () => {
  it('NINGUNA SE ESCRIBE SIN PASAR EL IDIOMA', () => {
    const archivos = [...pantallas('components'), ...pantallas('app'), ...pantallas('hooks')];
    expect(archivos.length).toBeGreaterThan(50);
    const culpables = archivos.flatMap((p) =>
      (fs.readFileSync(p, 'utf8').match(SIN_IDIOMA) ?? []).map((m) => `${p}: ${m}`),
    );
    expect(culpables).toEqual([]);
  });

  it('y el patrón reconoce las tres que se habían escapado', () => {
    for (const mala of ['formatearFechaHoraCorta(esc.creado)', 'etiquetaIntl()', 'fechaCorta(estado.fecha)']) {
      expect(mala.match(SIN_IDIOMA)).not.toBeNull();
    }
    expect('fechaCorta(estado.fecha, t)'.match(SIN_IDIOMA)).toBeNull();
  });
});

/**
 * El nivel de agua es una cota, y una cota sólo vale en el relieve en que se midió.
 *
 * Un vuelo de dron suele medir desde el elipsoide y el satélite desde el nivel
 * del mar: en la Argentina son unos veinte o treinta metros de diferencia. El
 * nivel elegido en uno y puesto en el otro llena el vaso hasta el borde o lo deja
 * seco, y en los dos casos sale un volumen que parece un volumen.
 */
import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  AVISOS_RELIEVE_REPRESA, avisoOtroRelieve, mismoRelieve, nivelDeArranque, nivelEnElEspejo,
  relieveDeRepresa, type RelieveDeRepresa,
} from '@/lib/represa';

const VUELO: RelieveDeRepresa = { fuente: 'usuario', archivo: 'bajo.tif' };
const SATELITE: RelieveDeRepresa = { fuente: 'glo30' };

describe('en qué relieve se eligió el nivel', () => {
  it('es la fuente, y el archivo cuando es propio', () => {
    expect(relieveDeRepresa({ fuente: 'glo30' })).toEqual(SATELITE);
    expect(relieveDeRepresa({ fuente: 'usuario' }, 'bajo.tif')).toEqual(VUELO);
    expect(relieveDeRepresa(null)).toBeNull();
    expect(relieveDeRepresa({})).toBeNull();
  });

  it('dos vuelos distintos son dos relieves', () => {
    expect(mismoRelieve(VUELO, { ...VUELO })).toBe(true);
    expect(mismoRelieve(VUELO, { ...VUELO, archivo: 'loma.tif' })).toBe(false);
    expect(mismoRelieve(SATELITE, { fuente: 'ideuy' })).toBe(false);
  });

  it('UNA REPRESA VIEJA NO DICE CUÁL USÓ, y era siempre el de la app', () => {
    expect(mismoRelieve(undefined, SATELITE)).toBe(true);
    expect(mismoRelieve(undefined, VUELO)).toBe(false);
    expect(mismoRelieve(null, undefined)).toBe(true);
  });
});

describe('con qué nivel arranca el cálculo', () => {
  const rango = { min: 512.34, max: 518.27 };

  it('con el que se había elegido, si es el mismo relieve', () => {
    expect(nivelDeArranque({ nivel: 515.2, relieve: SATELITE }, SATELITE, rango)).toBe(515.2);
    expect(nivelDeArranque({ nivel: 515.2 }, SATELITE, rango)).toBe(515.2);
  });

  it('EL DE OTRO RELIEVE NO SE USA AUNQUE CAIGA ADENTRO DEL VASO', () => {
    // 60 % del desnivel, que es con el que arranca una represa nueva.
    expect(nivelDeArranque({ nivel: 517, relieve: SATELITE }, VUELO, rango)).toBe(515.9);
    expect(nivelDeArranque({ nivel: 517, relieve: VUELO }, SATELITE, rango)).toBe(515.9);
    expect(nivelDeArranque({ nivel: null }, SATELITE, rango)).toBe(515.9);
  });

  it('uno que quedó fuera del espejo tampoco: abajo no guarda agua y arriba se desborda', () => {
    expect(nivelDeArranque({ nivel: 490, relieve: SATELITE }, SATELITE, rango)).toBe(515.9);
    expect(nivelDeArranque({ nivel: 530, relieve: SATELITE }, SATELITE, rango)).toBe(515.9);
  });

  it('el nivel más alto se guarda redondeado y al reabrir tiene que seguir valiendo', () => {
    // 518,27 se guarda como 518,3, que pasa del punto más alto por tres centímetros.
    expect(nivelEnElEspejo(518.3, rango)).toBe(true);
    expect(nivelEnElEspejo(518.4, rango)).toBe(false);
    expect(nivelEnElEspejo(512.34, rango)).toBe(false);
    expect(nivelEnElEspejo(512.4, rango)).toBe(true);
  });
});

describe('qué se avisa', () => {
  it('falta el archivo con que se calculó, y se dice cuál', () => {
    for (const ahora of [SATELITE, null]) {
      expect(avisoOtroRelieve({ nivel: 515, relieve: VUELO }, ahora))
        .toEqual({ clave: AVISOS_RELIEVE_REPRESA.falta_archivo, datos: { archivo: 'bajo.tif' } });
    }
  });

  it('el relieve es otro', () => {
    const cambio = { clave: AVISOS_RELIEVE_REPRESA.cambio };
    expect(avisoOtroRelieve({ nivel: 515, relieve: SATELITE }, VUELO)).toEqual(cambio);
    expect(avisoOtroRelieve({ nivel: 515 }, VUELO)).toEqual(cambio);
    expect(avisoOtroRelieve({ nivel: 515, relieve: { ...VUELO, archivo: 'loma.tif' } }, VUELO)).toEqual(cambio);
  });

  it('nada, si no hay nada que haya cambiado', () => {
    expect(avisoOtroRelieve({ nivel: 515, relieve: VUELO }, VUELO)).toBeNull();
    expect(avisoOtroRelieve({ nivel: 515 }, SATELITE)).toBeNull();
    // Todavía no llegó el relieve: no se sabe, y no se asusta a nadie.
    expect(avisoOtroRelieve({ nivel: 515, relieve: SATELITE }, null)).toBeNull();
    // Una represa sin calcular no tiene nivel que cuidar.
    expect(avisoOtroRelieve({ nivel: null, relieve: VUELO }, SATELITE)).toBeNull();
  });
});

/**
 * Del 07/07 al 31/12/2026 el panel de la represa avisaba «no hay resultado» al
 * cerrarse. Cambiar de pestaña la sacaba del informe, de lo que se guarda y de
 * Economía, y volver a entrar la reponía: quien calculaba la represa y después
 * imprimía desde otra pestaña, imprimía sin represa.
 */
it('CERRAR UN PANEL NO BORRA LO QUE CALCULÓ', () => {
  const raiz = join(__dirname, '..', '..', '..', 'components');
  const borran = readdirSync(raiz, { recursive: true, encoding: 'utf8' })
    .filter(rel => rel.endsWith('.tsx'))
    .filter(rel => {
      const codigo = readFileSync(join(raiz, rel), 'utf8');
      // Lo que devuelve un efecto corre cuando el panel se cierra: ahí se sueltan
      // oyentes y relojes, y no se le avisa nada a quien lo contiene.
      const alCerrar = [
        ...codigo.matchAll(/useEffect\(\(\) => \(\) => (.*)/g),
        ...codigo.matchAll(/return \(\) => (\{[\s\S]*?\n {0,4}\};|.*)/g),
      ].map(m => m[1]!);
      return alCerrar.some(c => /\bon(Resumen|Inputs|Datos|Cambio)\w*\??\.?\(/.test(c));
    });
  expect(borran).toEqual([]);
});

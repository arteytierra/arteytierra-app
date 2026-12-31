import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { marcasDe } from '@arteytierra/i18n/catalogo';
import { avisosGuardados, textoDeAviso, type Aviso } from '../../../lib/aviso';
import { calcularEscorrentias } from '../../../lib/escorrentias';
import {
  AVISOS, EQUIV_EV, TIPOS_ITEM, calcularMasterPlan, dimensionarItem,
  type ElementoMasterPlan, type ItemPrograma,
} from '../../../lib/masterplan';
import type { CeldaShader, DatosShader } from '../../../lib/shaders';
import { textos, traducirAviso } from '../../../lib/textos/servidor';
import { pt as CATALOGO } from '../../../lib/textos/pt';

/**
 * Que el master plan se lea entero en portugués.
 *
 * El guardia de `tests/unit/estetica/textos.test.ts` cubre la cobertura y las
 * marcas de todo lo que el panel y los tres bloques declarados del motor le
 * piden al traductor. Lo que no puede ver es lo que esta rebanada trajo:
 *
 * 1. **Una marca sin valor.** Es el modo de falla propio del contrato de
 *    `lib/aviso.ts`: si la plantilla dice `{pct}` y el motor no manda `pct`,
 *    la pantalla imprime `{pct}` tal cual, en los dos idiomas y con toda la
 *    cobertura en verde. Acá la red corre sobre un plan de verdad, calculado
 *    sobre una grilla sintética con todos los tipos de ítem adentro.
 * 2. **Que toda plantilla declarada se use.** Una que ningún camino devuelve
 *    es prosa traducida que se paga y no se usa. Los motivos del terreno no
 *    se pueden alcanzar todos con una grilla —son veintitrés y cada uno pide
 *    su combinación de pendiente, acumulación y exposición—, así que lo que
 *    se exige es lo que sí se puede exigir barato: que cada plantilla esté
 *    nombrada en el código del motor.
 * 3. **Qué viaja como rótulo y qué como dato.** Es la diferencia que el
 *    contrato hace con dos campos en vez de uno, y es invisible para el
 *    guardia. El rótulo del tipo se traduce; **el nombre que escribió el
 *    usuario, no**, y el caso filoso es el de quien le puso a su elemento
 *    personalizado una palabra que está en el catálogo.
 * 4. **Que el castellano no se haya movido**, salvo las dos mayúsculas que
 *    sí, con el porqué al lado de su caso.
 * 5. **Que un plan guardado antes se siga leyendo.** Lo que viaja en
 *    `master_plan` de un proyecto viejo son oraciones ya terminadas en
 *    castellano, y la pantalla las imprime tal cual.
 */

const trad = textos('pt');
const dice = (a: Aviso) => traducirAviso(trad, a);

// ─── Una grilla sintética con de todo ────────────────────────────────────────

/** ~55 m de lado: el orden del paso con el que la app arma la grilla gruesa. */
const PASO = 0.0005;
const FILAS = 14;
const COLS  = 14;

/**
 * Una ladera que baja al norte con un valle en el medio.
 *
 * Así hay celdas casi planas arriba, pendiente media, pendiente alta abajo, un
 * eje de drenaje por donde el agua acumula y dos laderas con exposición
 * opuesta. No alcanza para los veintitrés motivos del terreno —ver el punto 2
 * del encabezado— pero sí para que el motor corra de verdad y devuelva avisos
 * de las tres clases: terreno, conjunto y dimensionado.
 */
function grillaDePrueba(): DatosShader {
  const celdas: CeldaShader[] = [];
  for (let row = 0; row < FILAS; row++) {
    for (let col = 0; col < COLS; col++) {
      const valle = Math.abs(col - (COLS - 1) / 2);
      celdas.push({
        row,
        col,
        latMin: -31 - (row + 1) * PASO,
        latMax: -31 - row * PASO,
        lngMin: -64 + col * PASO,
        lngMax: -64 + (col + 1) * PASO,
        elevation: 400 - row * 3 + valle * 2,
        pendiente_pct: row < 4 ? 1.5 : row < 8 ? 5 : row < 11 ? 9 : 22,
      });
    }
  }
  const elevs = celdas.map(c => c.elevation);
  return {
    celdas,
    elev_min: Math.min(...elevs),
    elev_max: Math.max(...elevs),
    pend_max: 22,
  };
}

/** Un programa con un ítem de cada forma de dimensionar, y dos casas. */
const PROGRAMA: ItemPrograma[] = [
  { id: 'a', tipo: 'casa',          cantidad: 2 },
  { id: 'b', tipo: 'galpon',        cantidad: 1 },
  { id: 'c', tipo: 'colmenas',      cantidad: 1 },
  { id: 'd', tipo: 'reservorio',    cantidad: 1, hectareas: 2 },
  { id: 'e', tipo: 'huerta',        cantidad: 1, hectareas: 0.5 },
  // El caso filoso del punto 3: el usuario le puso a su elemento un nombre
  // que está en el catálogo.
  { id: 'f', tipo: 'personalizado', cantidad: 1, nombre: 'Galpón' },
  { id: 'g', tipo: 'pastoreo',      cantidad: 1, cabezas: 20, especie: 'bovino', receptividad: 0.7 },
  { id: 'h', tipo: 'cultivo',       cantidad: 1, hectareas: 1.5 },
  { id: 'i', tipo: 'frutales',      cantidad: 1, hectareas: 1 },
];

function planDePrueba(): ElementoMasterPlan[] {
  const shader = grillaDePrueba();
  return calcularMasterPlan(
    PROGRAMA,
    shader,
    calcularEscorrentias(shader),
    undefined,
    { lat: -31 - 2 * PASO, lng: -64 + 7 * PASO },
    { lat: -31 - (FILAS - 1) * PASO, lng: -64 + 1 * PASO },
  );
}

const PLAN = planDePrueba();

/** Todo lo que el motor dice en una corrida: los nombres y los motivos. */
function avisosDelPlan(): Aviso[] {
  const out: Aviso[] = [];
  for (const el of PLAN) {
    out.push(el.nombre);
    out.push(...el.motivos);
  }
  for (const item of PROGRAMA) out.push(dimensionarItem(item).detalle);
  // La huerta sin hectáreas declaradas cae en el dimensionado por huella.
  out.push(dimensionarItem({ id: 'z', tipo: 'huerta', cantidad: 1 }).detalle);
  return out;
}

describe('el master plan habla portugués', () => {
  it('EL PLAN DE PRUEBA UBICA TODO EL PROGRAMA', () => {
    // Si la grilla quedara chica el resto de los tests pasaría sin mirar
    // nada: diez unidades, porque la casa son dos.
    expect(PLAN).toHaveLength(10);
  });

  it('TODO AVISO ALCANZABLE TIENE VALOR PARA CADA MARCA', () => {
    const huecos: string[] = [];
    for (const a of avisosDelPlan()) {
      const tiene = new Set([
        ...Object.keys(a.datos ?? {}),
        ...Object.keys(a.rotulos ?? {}),
      ]);
      for (const marca of marcasDe(a.clave)) {
        if (!tiene.has(marca)) huecos.push(`{${marca}} en: ${a.clave}`);
      }
    }
    expect(huecos, `marcas sin valor:\n${huecos.join('\n')}`).toEqual([]);
  });

  it('TODO AVISO ALCANZABLE ESTÁ DECLARADO', () => {
    const declarados = new Set<string>(Object.values(AVISOS));
    const sueltos = avisosDelPlan()
      .map(a => a.clave)
      .filter(c => !declarados.has(c));
    expect([...new Set(sueltos)], `sin declarar:\n${sueltos.join('\n')}`).toEqual([]);
  });

  it('TODA PLANTILLA DECLARADA SE USA EN EL MOTOR', () => {
    const fuente = fs.readFileSync(
      path.resolve(__dirname, '../../../lib/masterplan.ts'), 'utf8',
    );
    // Después de la tabla: adentro de ella cada nombre está escrito una vez
    // por definición, así que mirarla no diría nada.
    const cuerpo = fuente.slice(fuente.indexOf('} as const;'));
    const sinUsar = Object.keys(AVISOS).filter(n => !cuerpo.includes(`AVISOS.${n}`));
    expect(sinUsar, `declaradas y nunca devueltas:\n${sinUsar.join('\n')}`).toEqual([]);
  });

  it('LOS DIECISIETE TIPOS Y LAS CUATRO ESPECIES ESTÁN EN EL CATÁLOGO', () => {
    const tipos = Object.values(TIPOS_ITEM);
    expect(tipos).toHaveLength(17);
    for (const def of tipos) expect(def.label in CATALOGO, def.label).toBe(true);
    const especies = Object.values(EQUIV_EV);
    expect(especies).toHaveLength(4);
    for (const e of especies) expect(e.label in CATALOGO, e.label).toBe(true);
  });

  it('EL RÓTULO DEL TIPO VIAJA COMO RÓTULO Y SE TRADUCE', () => {
    const casa = PLAN.find(el => el.tipo === 'casa')!;
    expect(casa.nombre.rotulos?.['que']).toBe('Casa / vivienda');
    expect(casa.nombre.datos?.['que']).toBeUndefined();
    expect(dice(casa.nombre)).toBe('Casa / moradia 1');

    const pasto = PLAN.find(el => el.tipo === 'pastoreo')!;
    expect(pasto.nombre.rotulos?.['que']).toBe('Pastoreo / ganadería');
    expect(dice(pasto.nombre)).toMatch(/^Pastoreio \/ pecuária \(\d+,\d ha\)$/);

    // Y el del vecino afín, armado a mano: el motor sólo lo devuelve cuando
    // dos elementos afines caen cerca, y lo que importa acá es que la palabra
    // vuelva a pasar por el traductor.
    expect(dice({ clave: AVISOS.juntoA, rotulos: { que: 'Monte frutal' } }))
      .toBe('ao lado de Pomar');
  });

  it('EL NOMBRE QUE ESCRIBIÓ EL USUARIO VIAJA COMO DATO Y NO SE TRADUCE', () => {
    // «Galpón» está en el catálogo, así que si viajara como rótulo la app le
    // cambiaría la palabra al usuario que llamó así a su elemento.
    const propio = PLAN.find(el => el.tipo === 'personalizado')!;
    expect(propio.nombre.datos?.['que']).toBe('Galpón');
    expect(propio.nombre.rotulos?.['que']).toBeUndefined();
    expect(dice(propio.nombre)).toBe('Galpón');
    expect(trad('Galpón')).toBe('Galpão');
  });

  it('EL CASTELLANO DEL DIMENSIONADO NO SE MOVIÓ', () => {
    const detalle = (item: ItemPrograma) => textoDeAviso(dimensionarItem(item).detalle);
    expect(detalle({ id: '1', tipo: 'cultivo', cantidad: 1, hectareas: 1.5 }))
      .toBe('1,5 ha declaradas');
    expect(detalle({ id: '2', tipo: 'reservorio', cantidad: 1, hectareas: 2 }))
      .toBe('riego de 2 ha ≈ 3.000 m³ → espejo 0,12 ha (prof. 2,5 m)');
    expect(detalle({ id: '3', tipo: 'galpon', cantidad: 3 }))
      .toBe('3 × 600 m² (huella + entorno)');
    expect(detalle({ id: '4', tipo: 'huerta', cantidad: 1 }))
      .toBe('1 × 1000 m² (huella + entorno)');
  });

  it('LAS DOS MAYÚSCULAS CAMBIARON, Y SE SABE POR QUÉ', () => {
    // Antes el motor decía «20 cab. bovino ≈ …» y «junto a casa / vivienda»,
    // con `.toLowerCase()` adentro. Bajarle la mayúscula a un rótulo
    // traducido es una decisión de idioma y no va en el motor (2d-26), y el
    // rótulo en minúscula es **otra** clave: tenerla pediría una segunda
    // copia a mano de los diecisiete rótulos de `TIPOS_ITEM`. Así que la
    // oración se dice con la mayúscula puesta, que además es lo que
    // corresponde: nombra el elemento tal como está escrito en la lista del
    // programa, no la palabra común.
    const pastoreo: ItemPrograma = {
      id: '5', tipo: 'pastoreo', cantidad: 1, cabezas: 20, especie: 'bovino', receptividad: 0.7,
    };
    expect(textoDeAviso(dimensionarItem(pastoreo).detalle))
      .toBe('20 cab. Bovino ≈ 20,0 EV ÷ 0,7 EV/ha = 28,6 ha');
    expect(textoDeAviso(dimensionarItem({ ...pastoreo, cabezas: 1200 }).detalle))
      .toBe('1.200 cab. Bovino ≈ 1.200,0 EV ÷ 0,7 EV/ha = 1.714,3 ha');
    expect(textoDeAviso({ clave: AVISOS.juntoA, rotulos: { que: 'Casa / vivienda' } }))
      .toBe('junto a Casa / vivienda');
  });

  it('EL LADO ASOLEADO VIAJA COMO RÓTULO: ES UN RUMBO, NO UN DATO', () => {
    expect(dice({ clave: AVISOS.laderaAlSol, rotulos: { lado: 'norte' } }))
      .toBe('encosta ao norte, ao sol');
    expect(dice({ clave: AVISOS.laderaAlSol, rotulos: { lado: 'sur' } }))
      .toBe('encosta ao sul, ao sol');
  });

  it('UN PLAN GUARDADO ANTES SE IMPRIME TAL CUAL', () => {
    // Lo que trae `master_plan` de un proyecto guardado antes del 10/12/2026:
    // oraciones ya terminadas en castellano, sin clave que buscar. Se imprimen
    // como están —traducirlas no se puede y recalcular el plan movería las
    // sugerencias de lugar—. La primera coincide con una plantilla de ahora y
    // se traduce; la segunda es la vieja, en minúscula, y sale como está.
    const viejo = ['terreno casi plano', 'junto a casa / vivienda'];
    const leidos = avisosGuardados(viejo as unknown as Aviso[]);
    expect(leidos.map(a => dice(a)))
      .toEqual(['terreno quase plano', 'junto a casa / vivienda']);
  });

  it('TODO AVISO DEL PLAN SE LEE EN PORTUGUÉS', () => {
    const crudos = avisosDelPlan().map(a => a.clave).filter(c => !(c in CATALOGO));
    expect([...new Set(crudos)], `sin portugués:\n${crudos.join('\n')}`).toEqual([]);
  });
});

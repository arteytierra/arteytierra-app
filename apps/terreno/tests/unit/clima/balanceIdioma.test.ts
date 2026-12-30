import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { marcasDe } from '@arteytierra/i18n/catalogo';
import {
  balanceCiclico, balanceDeLosAnios, compararReglas, contrastarEtp, contrastarPrecip,
  lluviasDependientes, periodoDeCrecimiento, regimenDeHumedad, textoDeAviso,
  EXCEDENTE_NO_ES_RECARGA, MESES_CORTOS, DEKADAS_ANIO,
  type AnioMensual, type Aviso, type SerieDekadal,
} from '../../../lib/balanceHidrico';
import { textos, traducirAviso } from '../../../lib/textos/servidor';

/**
 * Que el balance hídrico se lea entero en un idioma, y que el motor siga
 * hablando castellano.
 *
 * El motor dejó de escribir oraciones: devuelve `Aviso`, que es la plantilla
 * en castellano más los valores. Eso abre tres maneras nuevas de romper algo,
 * y ninguna de las tres la ve el guardia de `tests/unit/estetica/textos.ts`:
 *
 * 1. **Una marca sin valor.** Si la plantilla dice `{ciclos}` y el motor no
 *    manda `ciclos`, la pantalla imprime `{ciclos}` tal cual. El guardia
 *    compara las marcas del castellano con las del portugués, que es otra
 *    cosa: las dos pueden coincidir y faltar el dato igual.
 * 2. **Un aviso que nadie alcanza.** Una plantilla declarada y nunca devuelta
 *    es prosa traducida que se paga y no se usa. Acá se exige que los avisos
 *    que el motor puede devolver sean **todos** los declarados.
 * 3. **Un rótulo que quedó en castellano adentro de una oración portuguesa.**
 *    El nombre del mes va en `rotulos` justamente para que se traduzca; si
 *    alguien lo pasa a `datos`, la oración sale mitad y mitad.
 *
 * Y la otra mitad del contrato, que es la que protege un informe: ni
 * `regimenDeHumedad` ni `MESES_CORTOS` ni el `para` de los niveles de lluvia
 * traducen. La traducción pasa en el borde, cuando la pantalla dibuja.
 */

const pt = textos('pt');
const es = textos('es');

const enPt = (a: Aviso) => traducirAviso(pt, a);

// ─── Climas sintéticos, los mismos que usa el test del motor ────────────────

const plano = (v: number) => new Array(DEKADAS_ANIO).fill(v) as number[];
const dekadal = (precip: number[], etp: number[], tmean: number[]): SerieDekadal =>
  ({ precip, etp, tmean });

/** Lluvia estival del hemisferio sur: el año hidrológico no arranca en enero. */
const P_ESTIVAL = [110, 100, 120, 85, 55, 35, 30, 35, 60, 95, 110, 115];
const E_ESTIVAL = [150, 125, 100, 65, 38, 25, 28, 45, 65, 95, 120, 145];

function anios(cuantos: number, salteados: number[] = []): AnioMensual[] {
  const out: AnioMensual[] = [];
  let anio = 1991;
  for (let y = 0; y < cuantos; y++) {
    if (salteados.includes(y)) anio++;
    // Un factor que cambia año a año y no necesita aleatoriedad: alcanza para
    // que los años existan de a uno, que es lo que el balance mira.
    const f = 0.7 + 0.12 * (y % 5);
    out.push({
      anio: anio++,
      precip: P_ESTIVAL.map(p => p * f),
      etp:    [...E_ESTIVAL],
    });
  }
  return out;
}

/**
 * Todos los avisos que el motor puede devolver, cada rama al menos una vez.
 *
 * Es la lista que el test de cobertura compara contra la tabla declarada en
 * el código. Si se agrega un aviso y no se agrega acá la llamada que lo
 * dispara, el test lo dice por nombre.
 */
function todosLosAvisos(): Aviso[] {
  const out: Aviso[] = [EXCEDENTE_NO_ES_RECARGA];

  // El balance cíclico: sin converger y sin suelo.
  out.push(...balanceCiclico(P_ESTIVAL, E_ESTIVAL, 125, { ciclosMax: 1 })!.advertencias);
  out.push(...balanceCiclico(P_ESTIVAL, E_ESTIVAL, 0)!.advertencias);

  // Las dos reglas: con suelo somero coinciden, con suelo profundo se separan.
  const somero = compararReglas(P_ESTIVAL, E_ESTIVAL, 50)!;
  const profundo = compararReglas(P_ESTIVAL, E_ESTIVAL, 400)!;
  out.push(...somero.advertencias, somero.porque, profundo.porque);

  // Los años: pocos, con un hueco y con varios.
  out.push(...balanceDeLosAnios(anios(6), 150)!.advertencias);
  out.push(...balanceDeLosAnios(anios(8, [3]), 150)!.advertencias);
  out.push(...balanceDeLosAnios(anios(9, [3, 6]), 150)!.advertencias);

  // El período de crecimiento: dos temporadas, frío, y sin suelo.
  const dosTemporadas = plano(2);
  for (let i = 3; i < 9; i++)   dosTemporadas[i] = 90;
  for (let i = 21; i < 27; i++) dosTemporadas[i] = 90;
  out.push(...periodoDeCrecimiento(dekadal(dosTemporadas, plano(50), plano(22)), 80)!.advertencias);
  const frio = plano(18);
  for (let i = 0; i < 6; i++) frio[i] = 2;
  out.push(...periodoDeCrecimiento(dekadal(plano(60), plano(25), frio), 150)!.advertencias);
  out.push(...periodoDeCrecimiento(dekadal(plano(60), plano(25), plano(20)), 0)!.advertencias);

  // Las dos ETP: con viento, con humedad, y con una diferencia grande.
  const viento = contrastarEtp(900, 1100, 4.5, 55)!;
  const humedad = contrastarEtp(1150, 1000, 1.5, 85)!;
  out.push(...viento.advertencias, viento.sesgo_esperado!, humedad.sesgo_esperado!);

  // Las dos lluvias: calibrada y sin calibrar, las dos con discrepancia.
  out.push(...contrastarPrecip(595, 943, true)!.advertencias);
  out.push(...contrastarPrecip(595, 943, false)!.advertencias);

  return out;
}

/** Las oraciones declaradas en la tabla del motor, leídas del archivo. */
function avisosDeclarados(): string[] {
  const fuente = fs.readFileSync(
    path.resolve(__dirname, '../../../lib/balanceHidrico.ts'), 'utf8');
  const i = fuente.indexOf('const AVISOS = {');
  expect(i, 'la tabla de avisos del motor').toBeGreaterThan(0);
  const j = fuente.indexOf('\n} as const;', i);
  const bloque = fuente.slice(i, j);
  return [...bloque.matchAll(/^  [a-zA-Z]+: '((?:[^'\\]|\\.)*)',$/gm)]
    .map(m => m[1]!);
}

describe('los avisos del motor del balance', () => {
  const avisos = todosLosAvisos();

  it('TODO AVISO QUE EL MOTOR DEVUELVE TIENE TODAS SUS MARCAS CON VALOR', () => {
    // El que miente en vez de degradar: sin el valor, la pantalla imprime
    // «{ciclos}» y el que lee no sabe que faltaba un número.
    const huecos: string[] = [];
    for (const a of avisos) {
      const tiene = new Set([
        ...Object.keys(a.datos ?? {}),
        ...Object.keys(a.rotulos ?? {}),
      ]);
      for (const marca of marcasDe(a.clave)) {
        if (!tiene.has(marca)) huecos.push(`{${marca}} en «${a.clave.slice(0, 50)}…»`);
      }
    }
    expect(huecos, `marcas sin valor:\n${huecos.join('\n')}`).toEqual([]);
  });

  it('NINGÚN AVISO SOBRA EN LA TABLA NI FALTA EN ESTE TEST', () => {
    // Las dos direcciones. Una plantilla declarada y nunca devuelta es prosa
    // que se paga y no se usa; una devuelta y no declarada es una oración
    // escrita en el medio del cálculo, que es lo que esta fase vino a sacar.
    const declarados = avisosDeclarados();
    expect(declarados.length, 'oraciones en la tabla').toBeGreaterThan(20);
    const alcanzados = new Set(avisos.map(a => a.clave));
    const sinAlcanzar = declarados.filter(d => !alcanzados.has(d));
    expect(sinAlcanzar, `declarados y nunca devueltos:\n${sinAlcanzar.join('\n')}`)
      .toEqual([]);
    const sinDeclarar = [...alcanzados].filter(k => !declarados.includes(k));
    expect(sinDeclarar, `devueltos y no declarados:\n${sinDeclarar.join('\n')}`)
      .toEqual([]);
  });

  it('TODO AVISO QUE EL MOTOR DEVUELVE TIENE PORTUGUÉS', () => {
    const sinTraducir = [...new Set(avisos.map(a => a.clave))]
      .filter(k => pt(k) === k);
    expect(sinTraducir, `sin traducir:\n${sinTraducir.join('\n')}`).toEqual([]);
  });

  it('EN CASTELLANO EL AVISO SALE EXACTAMENTE COMO SE IMPRIMÍA ANTES', () => {
    // La red de la regresión. Estas tres oraciones son las que la pantalla
    // imprimía armadas con una plantilla de JavaScript, copiadas acá tal como
    // salían; si el castellano de la tabla se mueve una coma, se ve.
    const c = contrastarPrecip(595, 943, true)!;
    expect(textoDeAviso(c.advertencias[1]!)).toBe(
      'Las dos lluvias difieren 58 % (595 mm contra 943 mm). No es un redondeo: '
      + 'la aridez, la receptividad, el escurrimiento y la captación se calculan '
      + 'con la primera, y el período de crecimiento y las lluvias dependientes '
      + 'de esta pantalla, con la segunda.',
    );
    const e = contrastarEtp(900, 1100, 4.5, 55)!;
    expect(textoDeAviso(e.sesgo_esperado!)).toBe(
      'Con viento medio de 4,5 m/s —arriba de los 3 m/s que marca FAO-56— la '
      + 'ecuación 52 tiende a quedarse corta.',
    );
    const b = balanceCiclico(P_ESTIVAL, E_ESTIVAL, 125, { ciclosMax: 1 })!;
    expect(textoDeAviso(b.advertencias[0]!)).toBe(
      'El almacenaje del suelo no se estabilizó en 1 vueltas al año. El balance '
      + 'que se muestra es el de la última vuelta y puede arrastrar el arranque.',
    );
  });

  it('LA CITA NO SE TRADUCE Y EL NOMBRE DEL MES SÍ', () => {
    // Las dos clases de valor que no son un número, una en cada campo.
    const r = balanceDeLosAnios(anios(6), 150)!;
    const promedio = r.advertencias.find(a => a.datos && 'fuente' in a.datos)!;
    expect(enPt(promedio)).toContain('FAO Soils Bulletin 52');
    expect(enPt(promedio)).toContain('média dos balanços');

    const corte = r.advertencias.find(a => a.rotulos && 'mes' in a.rotulos)!;
    expect(r.mesInicio, 'el año no arranca en enero').not.toBe(0);
    // El mes está en castellano en el aviso y en portugués en la pantalla.
    // El rotulo puede ser uno o varios desde que el alero manda listas de
    // meses; aca es uno, y el test lo fija.
    const mes = corte.rotulos!.mes! as string;
    expect(MESES_CORTOS).toContain(mes);
    expect(enPt(corte)).toContain(pt(mes));
    expect(enPt(corte)).not.toContain(mes);
  });
});

describe('las tres tablas que se traducen en el borde', () => {
  it('LOS DOCE MESES ENTEROS TIENEN PORTUGUÉS Y DIEZ CAMBIAN', () => {
    // La red que el guardia no puede tender: son una palabra en minúscula, y
    // para su filtro de prosa eso es indistinguible de un identificador. El
    // únicos que se escriben igual son abril y agosto.
    expect(MESES_CORTOS).toHaveLength(12);
    const sinTraducir = MESES_CORTOS.filter(m => pt(m) === m);
    expect(sinTraducir, `meses sin portugués:\n${sinTraducir.join(', ')}`)
      .toEqual(['abril', 'agosto']);
    expect(pt('enero')).toBe('janeiro');
    expect(pt('septiembre')).toBe('setembro');
  });

  it('EL NOMBRE DEL MES QUE SE GUARDA SIGUE EN CASTELLANO', () => {
    // `MESES_CORTOS` es rótulo y dato a la vez: `lib/etapas.ts` lo guarda como
    // `nombre` de cada mes del calendario del plan, que termina en el informe.
    expect([...MESES_CORTOS]).toEqual([
      'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
      'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
    ]);
    expect(es('enero')).toBe('enero');
  });

  it('LOS SIETE REGÍMENES DE HUMEDAD TIENEN PORTUGUÉS', () => {
    const casos: Array<[number, string, string]> = [
      [0,   'Hiperárido',       'Hiperárido'],
      [30,  'Árido',            'Árido'],
      [90,  'Semiárido seco',   'Semiárido seco'],
      [150, 'Semiárido húmedo', 'Semiárido úmido'],
      [200, 'Subhúmedo',        'Subúmido'],
      [300, 'Húmedo',           'Úmido'],
      [365, 'Perhúmedo',        'Perúmido'],
    ];
    for (const [dias, regimenEs, regimenPt] of casos) {
      expect(regimenDeHumedad(dias), `${dias} días`).toBe(regimenEs);
      expect(pt(regimenEs), regimenEs).toBe(regimenPt);
    }
  });

  it('LOS CUATRO NIVELES DE LLUVIA DEPENDIENTE TIENEN PORTUGUÉS', () => {
    const niveles = lluviasDependientes([400, 500, 600, 700, 800]);
    expect(niveles).toHaveLength(4);
    for (const n of niveles) {
      expect(pt(n.para), n.para).not.toBe(n.para);
    }
    expect(niveles.map(n => n.chance_pct)).toEqual([90, 80, 50, 20]);
  });

  it('LOS DOS RÓTULOS DE LAS CAJAS TIENEN PORTUGUÉS, Y NO SON LA MISMA PALABRA', () => {
    // El déficit hídrico en portugués se publica como «deficiência», no como
    // «déficit»: es la terminología del balance de Thornthwaite-Mather tal
    // como se escribe en portugués, y por eso vale declararla.
    expect(pt('Déficit')).toBe('Deficiência');
    expect(pt('Excedente')).toBe('Excedente');
    expect(pt('Déficit (ETP − ETR)')).toBe('Deficiência (ETP − ETR)');
  });
});

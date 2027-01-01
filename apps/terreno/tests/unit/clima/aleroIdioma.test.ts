import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { marcasDe } from '@arteytierra/i18n/catalogo';
import { textoDeAviso, type Aviso } from '../../../lib/aviso';
import {
  AVISOS_DECLARADOS, MESES_NOMBRE, ORIENTACIONES,
  aleroDeUnaPared, controlSolar, costoDeLaSimetria, desempenoAlero,
  fechaDeDoy, inclinacionPanel, partesDeFecha, periodoSobrecalentado,
  solDeLosDosLados,
} from '../../../lib/alero';
import {
  EQUINOCCIOS, EQUINOCCIO_CORTO, SOLSTICIOS_CORTOS_TODOS, SOLSTICIOS_TODOS,
  ETIQUETAS_TRIMESTRE, nombreDelSolsticio,
} from '../../../lib/estaciones';
import { RUMBOS } from '../../../lib/viento';
import { calcularSolar } from '../../../lib/solar';
import { textos, traducirAviso } from '../../../lib/textos/servidor';

/**
 * Que el sol se lea entero en un idioma, y que el motor siga en castellano.
 *
 * Es la misma red que la del balance hídrico, por los mismos tres agujeros que
 * el guardia de `tests/unit/estetica/textos.test.ts` no puede ver —una marca
 * sin valor, un aviso que nadie alcanza, un rótulo que quedó en castellano
 * adentro de una oración portuguesa— y con dos agregados propios de esta
 * rebanada:
 *
 * 4. **Una clave que nadie escribió.** Las seis oraciones del solsticio se
 *    armaban con una concatenación, así que no existían hasta que el código
 *    corría. El catálogo tenía las tres del hemisferio sur, que son las que
 *    alguien vio en pantalla; las otras tres salían en castellano en Manaos y
 *    en Ciudad de México, y los tests estaban en verde porque no había dónde
 *    leer la clave. Acá se exigen las seis.
 *
 * 5. **Un rótulo que el guardia no puede ver.** «norte» y «sur» son una
 *    palabra en minúscula y sin acento, y para su filtro de prosa eso es
 *    indistinguible de un `id`. Van adentro de tres oraciones de este motor,
 *    así que se nombran acá. Es la misma regla que dejaron los doce meses del
 *    balance: cuando el guardia no puede ver un rótulo, hay que nombrarlo en
 *    un test.
 */

const pt = textos('pt');
const enPt = (a: Aviso) => traducirAviso(pt, a);

// ─── Climas sintéticos, los mismos que usa el test del motor ────────────────

/** Buenos Aires: verano caliente, invierno templado, hemisferio sur. */
const BA_TMEAN = [24.9, 23.6, 21.9, 17.7, 14.4, 11.6, 11.0, 12.6, 14.8, 17.9, 20.9, 23.3];
const BA_TMAX = [30.4, 28.9, 26.9, 22.9, 19.4, 16.3, 15.6, 17.8, 19.9, 23.0, 26.1, 28.7];

/** Garissa, Kenia: ecuatorial y caliente los doce meses. */
const GAR_TMEAN = [28.4, 29.3, 30.1, 29.3, 28.1, 26.8, 26.0, 26.3, 27.4, 28.6, 28.3, 28.1];
const GAR_TMAX = [35.1, 36.2, 37.0, 35.8, 34.1, 32.6, 31.7, 32.1, 33.6, 35.0, 34.6, 34.4];

/** Un clima templado donde ningún mes pasa el techo de confort. */
const BAR_TMEAN = [15.0, 14.6, 12.3, 8.7, 5.3, 2.9, 2.4, 3.6, 6.1, 9.3, 11.8, 13.9];
const BAR_TMAX = [22.6, 22.1, 19.3, 14.7, 10.2, 7.1, 6.8, 8.6, 11.8, 15.6, 18.7, 21.2];

/**
 * Todos los avisos que el motor puede devolver, cada rama al menos una vez.
 *
 * Es la lista que se compara contra la tabla declarada en el código. Si se
 * agrega un aviso y no se agrega acá la llamada que lo dispara, el test lo
 * dice por su texto.
 */
function todosLosAvisos(): Aviso[] {
  const out: Aviso[] = [];

  // Buenos Aires: el período existe y no es el año entero.
  const ba = controlSolar(-34.6, -58.5, BA_TMEAN, BA_TMAX, 1.5, { meridiano: -45 })!;
  out.push(...ba.advertencias);
  if (ba.simetria) out.push(ba.simetria.nota);
  out.push(ba.dosLados.nota);

  // Mendoza con el huso de 45° O: el mediodía solar se corre más de media hora.
  const mza = controlSolar(-32.89, -68.85, BA_TMEAN, BA_TMAX, 1.5, { meridiano: -45 })!;
  out.push(...mza.advertencias);

  // Garissa: los doce meses piden sombra, y el sol pasa de los dos lados.
  const gar = controlSolar(-0.46, 39.64, GAR_TMEAN, GAR_TMAX, 1.5)!;
  out.push(...gar.advertencias);
  out.push(gar.dosLados.nota);

  // Un clima donde ningún mes supera el techo.
  const frio = periodoSobrecalentado(BAR_TMEAN, BAR_TMAX)!;
  out.push(...frio.advertencias);

  // Un solo mes fuera del rango calibrado del modelo adaptativo, y varios.
  const unoAfuera = BA_TMEAN.map((t, i) => (i === 6 ? 2 : t));
  out.push(...periodoSobrecalentado(unoAfuera, BA_TMAX)!.advertencias);
  const variosAfuera = BA_TMEAN.map(t => t - 10);
  out.push(...periodoSobrecalentado(variosAfuera, BA_TMAX)!.advertencias);

  // La pared al oeste de Buenos Aires: no la decide el mediodía y el alero
  // sale más profundo que el alto.
  const oeste = aleroDeUnaPared(-34.6, -58.5, 270, 1.5,
    { meses: ba.periodo.indices, meridiano: -45 })!;
  out.push(...oeste.advertencias);

  // El alero que ya está.
  out.push(desempenoAlero(-34.6, -58.5, 0, 1.5, 0.6,
    { meses: ba.periodo.indices, meridiano: -45 })!.nota);

  // El panel: el piso de lluvia en el trópico, y la latitud muy alta.
  out.push(...inclinacionPanel(4.7)!.advertencias);
  out.push(...inclinacionPanel(70)!.advertencias);

  // El templado: el sol del mediodía queda siempre del mismo lado.
  out.push(solDeLosDosLados(-34.6)!.nota);

  return out;
}

describe('el motor del alero no escribe oraciones', () => {
  it('TODO AVISO DEVUELTO TIENE VALOR PARA CADA MARCA', () => {
    // El agujero que el guardia no ve: si la plantilla dice `{hora}` y el
    // motor no manda `hora`, la pantalla imprime `{hora}` tal cual.
    const huecos: string[] = [];
    for (const a of todosLosAvisos()) {
      const dados = new Set([
        ...Object.keys(a.datos ?? {}),
        ...Object.keys(a.rotulos ?? {}),
      ]);
      for (const m of marcasDe(a.clave)) {
        if (!dados.has(m)) huecos.push(`{${m}} en «${a.clave.slice(0, 50)}…»`);
      }
    }
    expect(huecos, `marcas sin valor:\n${huecos.join('\n')}`).toEqual([]);
  });

  it('NINGÚN AVISO DEVUELTO SALE CON UNA MARCA SIN INTERPOLAR', () => {
    for (const a of todosLosAvisos()) {
      expect(textoDeAviso(a), a.clave).not.toMatch(/\{[a-zA-Z]+\}/);
      expect(enPt(a), a.clave).not.toMatch(/\{[a-zA-Z]+\}/);
    }
  });

  it('LOS AVISOS DECLARADOS Y LOS ALCANZABLES SON LOS MISMOS', () => {
    const alcanzables = new Set(todosLosAvisos().map(a => a.clave));
    const declarados = new Set(AVISOS_DECLARADOS);

    // Una plantilla declarada y nunca devuelta es prosa traducida que se paga
    // y no se usa.
    const nuncaDevueltos = [...declarados].filter(c => !alcanzables.has(c));
    expect(nuncaDevueltos, `declarados y nunca devueltos:\n${nuncaDevueltos.join('\n')}`)
      .toEqual([]);

    // Y uno devuelto y no declarado es una oración escrita en el medio del
    // cálculo, que es lo que esta rebanada vino a sacar.
    const sinDeclarar = [...alcanzables].filter(c => !declarados.has(c));
    expect(sinDeclarar, `devueltos y sin declarar:\n${sinDeclarar.join('\n')}`)
      .toEqual([]);

    expect(declarados.size).toBe(15);
  });

  it('TODO AVISO DEL MOTOR TIENE PORTUGUÉS', () => {
    const sinPt = AVISOS_DECLARADOS.filter(c => enPt({ clave: c }) === c);
    expect(sinPt, `sin traducir:\n${sinPt.join('\n')}`).toEqual([]);
  });

  it('EL CASTELLANO NO SE MOVIÓ: TRES ORACIONES, CARÁCTER POR CARÁCTER', () => {
    const ba = controlSolar(-34.6, -58.5, BA_TMEAN, BA_TMAX, 1.5, { meridiano: -45 })!;

    expect(textoDeAviso(ba.dosLados.nota)).toBe(
      'El sol del mediodía queda siempre del lado del norte: la pared del sur '
      + 'nunca lo recibe al mediodía, pero sí de mañana y de tarde.',
    );

    const panel = inclinacionPanel(4.7)!;
    expect(textoDeAviso(panel.advertencias[0]!)).toBe(
      'El óptimo anual cae en 6,7°, casi plano. Se lleva a 10° porque un panel '
      + 'más acostado no se lava con la lluvia y el polvo cuesta más que los grados.',
    );

    const frio = periodoSobrecalentado(BAR_TMEAN, BAR_TMAX)!;
    const ninguno = frio.advertencias.find(a => a.clave.startsWith('Ning'))!;
    expect(textoDeAviso(ninguno)).toBe(
      'Ningún mes supera el techo de confort: en este predio el alero no está '
      + 'para tapar calor sino para no tapar el sol de invierno, y el criterio '
      + 'de dimensionamiento es el opuesto.',
    );
  });

  it('UNA LISTA DE RÓTULOS SE TRADUCE RÓTULO POR RÓTULO', () => {
    // «y 2 meses del predio quedan afuera (enero, febrero)». La lista va
    // suelta justamente porque «enero, febrero» no puede ser una entrada de
    // catálogo: las combinaciones de doce meses son cuatro mil noventa y seis.
    const variosAfuera = BA_TMEAN.map(t => t - 10);
    const p = periodoSobrecalentado(variosAfuera, BA_TMAX)!;
    const rango = p.advertencias.find(a => a.rotulos && 'meses' in a.rotulos)!;
    const meses = rango.rotulos!.meses as readonly string[];
    expect(meses.length).toBeGreaterThan(1);
    for (const m of meses) expect(MESES_NOMBRE).toContain(m);

    const es = textoDeAviso(rango);
    expect(es).toContain(meses.join(', '));

    const port = enPt(rango);
    for (const m of meses) {
      expect(port, `${m} sin traducir en la lista`).toContain(pt(m));
      // «abril» y «agosto» se escriben igual en portugués, así que de esos dos
      // no se puede exigir que el castellano desaparezca.
      if (pt(m) !== m) expect(port).not.toContain(m);
    }
  });

  it('EL MES VA COMO RÓTULO Y SE TRADUCE ADENTRO DE LA ORACIÓN', () => {
    const ba = controlSolar(-34.6, -58.5, BA_TMEAN, BA_TMAX, 1.5, { meridiano: -45 })!;
    const nota = ba.simetria!.nota;
    const mes = nota.rotulos!.mes as string;
    expect(MESES_NOMBRE).toContain(mes);
    expect(enPt(nota)).toContain(pt(mes));
    expect(enPt(nota)).not.toContain(mes);
  });

  it('LA FECHA PARTIDA COMPONE EXACTAMENTE LA FECHA ENTERA', () => {
    for (let doy = 1; doy <= 365; doy++) {
      const { dia, mes } = partesDeFecha(doy);
      expect(fechaDeDoy(doy)).toBe(`${dia} de ${mes}`);
    }
  });
});

describe('las tablas de rótulos del sol', () => {
  it('LOS DOCE MESES ENTEROS TIENEN PORTUGUÉS', () => {
    // Son la misma tabla que `MESES_CORTOS` del balance, en otro archivo: una
    // palabra en minúscula y sin acento, que el guardia no puede ver.
    expect(MESES_NOMBRE).toHaveLength(12);
    // Diez cambian y dos no: «abril» y «agosto» se escriben igual.
    expect(MESES_NOMBRE.filter(m => pt(m) === m)).toEqual(['abril', 'agosto']);
  });

  it('«NORTE» Y «SUR» TIENEN PORTUGUÉS EN LAS DOS FORMAS', () => {
    // Con mayúscula son el rótulo de un campo; en minúscula van adentro de
    // una oración. Las dos minúsculas el guardia no las ve.
    expect(pt('Sur')).toBe('Sul');
    expect(pt('sur')).toBe('sul');
    // «Norte» se escribe igual en portugués, así que lo único que se puede
    // exigir es que esté en el catálogo y no degrade por ausencia.
    expect(pt('Norte')).toBe('Norte');
    expect(pt('norte')).toBe('norte');
  });

  it('LAS SEIS ORACIONES DEL SOLSTICIO TIENEN PORTUGUÉS', () => {
    // La red que faltaba. Antes de la 2d-3 el catálogo tenía tres de las seis
    // y nadie podía notarlo: la clave se armaba al correr.
    expect(SOLSTICIOS_TODOS).toHaveLength(6);
    for (const s of SOLSTICIOS_TODOS) expect(pt(s), s).not.toBe(s);
    for (const c of SOLSTICIOS_CORTOS_TODOS) expect(pt(c), c).not.toBe(c);
    expect(pt(EQUINOCCIOS)).not.toBe(EQUINOCCIOS);
    expect(pt(EQUINOCCIO_CORTO)).not.toBe(EQUINOCCIO_CORTO);
  });

  it('Y LAS SEIS SON ALCANZABLES: TRES HEMISFERIOS POR DOS MESES', () => {
    const vistas = new Set<string>();
    //            Ámsterdam   Córdoba   Manaos
    for (const lat of [52.4, -31.4, -3.1]) {
      for (const mes of ['diciembre', 'junio'] as const) {
        vistas.add(nombreDelSolsticio(mes, lat).label);
      }
    }
    expect([...vistas].sort()).toEqual([...SOLSTICIOS_TODOS].sort());
  });

  it('EL HEMISFERIO DECIDE EL NOMBRE, Y LA FECHA NO SE MUEVE', () => {
    // El bug que esta rebanada arregló en la leyenda del arco: en Ámsterdam
    // el 21 de junio es el día más largo del año.
    expect(nombreDelSolsticio('junio', 52.4).label)
      .toBe('Solsticio de verano (21 jun)');
    expect(nombreDelSolsticio('junio', -31.4).label)
      .toBe('Solsticio de invierno (21 jun)');
    // Y en el trópico no se afirma ninguna estación.
    expect(nombreDelSolsticio('junio', -3.1).label)
      .toBe('Solsticio de junio (21 jun)');
  });

  it('LAS CUATRO ESTACIONES Y LOS CUATRO TRIMESTRES TIENEN PORTUGUÉS', () => {
    expect(pt('Verano')).toBe('Verão');
    expect(pt('Otoño')).toBe('Outono');
    expect(pt('Invierno')).toBe('Inverno');
    expect(pt('Primavera')).toBe('Primavera');
    for (const e of ETIQUETAS_TRIMESTRE) expect(pt(e), e).toBeTruthy();
    expect(pt('Dic · Ene · Feb')).toBe('Dez · Jan · Fev');
    expect(pt('Sep · Oct · Nov')).toBe('Set · Out · Nov');
  });

  it('LA ROSA: EL NOMBRE LARGO SE TRADUCE Y LA SIGLA SE GUARDA EN CASTELLANO', () => {
    expect(ORIENTACIONES).toHaveLength(16);
    // Once de las dieciséis cambian; las cinco que no llevan «este» ni «sur»
    // adentro se escriben igual.
    const cambian = ORIENTACIONES.filter(o => pt(o.nombre) !== o.nombre);
    expect(cambian).toHaveLength(11);
    expect(pt('Estenordeste')).toBe('Lés-nordeste');
    expect(pt('Sur')).toBe('Sul');

    // Y la sigla no se traduce en el dato, porque `azimutDeRumbo` la vuelve a leer: la
    // sigla portuguesa de «Lés-nordeste» sería LNE, y una cortina orientada
    // con eso apuntaría al norte.
    for (const o of ORIENTACIONES) expect(RUMBOS).toContain(o.corto);
    expect(ORIENTACIONES.map(o => o.corto)).toEqual([...RUMBOS]);
  });

  it('LA INTERPRETACIÓN DEL RECURSO SOLAR TIENE PORTUGUÉS', () => {
    // Las cuatro bandas y los siete usos, por las cuatro combinaciones que
    // el motor puede devolver.
    const vistos = new Set<string>();
    for (const lat of [-24, -34.6, -54.8, 70]) {
      const s = calcularSolar(lat, -64)!;
      vistos.add(s.interpretacion.potencial);
      vistos.add(s.interpretacion.descripcion);
      vistos.add(s.orientacion_optima);
      for (const u of s.interpretacion.usos_optimos) vistos.add(u);
      for (const m of s.meses) vistos.add(m.estacion);
    }
    // «Alto», «Norte» y «Primavera» se escriben igual en portugués.
    const IGUALES = new Set(['Alto', 'Norte', 'Primavera']);
    const sinPt = [...vistos].filter(v => pt(v) === v && !IGUALES.has(v));
    expect(sinPt, `sin traducir:\n${sinPt.join('\n')}`).toEqual([]);
  });
});

describe('los usos del sol no suponen el hemisferio', () => {
  it.each([-54.8, -34.6, -24, 24, 40, 60])('a %s° de latitud no nombran un rumbo', lat => {
    // En el hemisferio norte las ventanas al norte son las de la sombra.
    for (const u of calcularSolar(lat, -64)!.interpretacion.usos_optimos) {
      expect(u).not.toMatch(/norte|sur|orientación [NS]/i);
    }
  });
});

describe('lo que el motor NO traduce', () => {
  it('LAS SIETE FUENTES SALEN EN CASTELLANO, PORQUE SON CITAS', () => {
    const ba = controlSolar(-34.6, -58.5, BA_TMEAN, BA_TMAX, 1.5, { meridiano: -45 })!;
    expect(ba.fuentes).toHaveLength(7);
    for (const f of ba.fuentes) {
      // Una cita traducida deja de poder buscarse, que es para lo único que
      // está. Ninguna pasa por el catálogo.
      expect(pt(f), f).toBe(f);
    }
    expect(ba.fuentes[0]).toContain('Canadian Building Digest');
  });

  it('LA TABLA DE AVISOS ESTÁ DECLARADA UNA ORACIÓN POR LÍNEA', () => {
    // El extractor del guardia no cruza saltos de línea: si alguien parte una
    // plantilla en dos, el guardia deja de pedirla y nadie se entera.
    const fuente = fs.readFileSync(
      path.resolve(__dirname, '../../../lib/alero.ts'), 'utf8',
    );
    const tabla = /const AVISOS = \{\n([\s\S]*?)\n\} as const;/.exec(fuente);
    expect(tabla, 'no encontré la tabla AVISOS').not.toBeNull();
    const lineas = tabla![1]!.split('\n').filter(l => l.trim());
    expect(lineas).toHaveLength(15);
    for (const l of lineas) {
      expect(l, l.slice(0, 40)).toMatch(/^ {2}[a-zA-Z]+: '(?:[^'\\]|\\.)*',$/);
    }
  });
});

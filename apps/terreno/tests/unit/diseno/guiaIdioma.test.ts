/**
 * La guía de uso en portugués, en lo que el guardia no puede ver.
 *
 * `tests/unit/estetica/textos.test.ts` lee `lib/guia.ts` con una expresión
 * regular y le exige portugués a todo lo que **parece** prosa. Esa heurística
 * tiene un agujero exacto y conocido: un literal escrito todo en minúscula y
 * sin acentos no es prosa para ella. En esta tabla eso son `'mojones'`,
 * `'clima'` y `'caminos'` —lo que cada herramienta necesita calculado antes—,
 * que se imprimen en pantalla igual que cualquier otra oración.
 *
 * Así que esta red no usa heurística: recorre las tablas **importadas**,
 * campo por campo, y le pide catálogo a cada valor. Lo que no se traduce se
 * declara acá abajo con el motivo, que es la forma de que dejar algo afuera
 * cueste una línea y una explicación en vez de un silencio.
 *
 * Y mira tres cosas más que no son cobertura:
 *
 * 1. Que la página traduzca en el borde. Una tabla declarada en el guardia y
 *    con el catálogo completo igual sale en castellano si el JSX imprime
 *    `{h.que}` en vez de `{tg(h.que)}`: el guardia no distingue las dos
 *    formas.
 * 2. Que la marca `{paso}` sobreviva y la llene `DATOS_GUIA`. Es la única
 *    oración del manual con un dato adentro, y una traducción que se la coma
 *    imprime «uma estimativa de satélite de» y se queda sin número.
 * 3. Que la guía y el mapa le digan lo mismo a la misma herramienta. Los
 *    treinta y cinco rótulos están escritos dos veces a propósito —el riel es
 *    cliente y arrastra los íconos—, y en castellano eso ya lo vigila
 *    `tests/unit/guia/guia.test.ts`. En portugués hay que volver a mirarlo:
 *    una copia traducida y la otra no es la misma falla, un paso después.
 */
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  PERFILES, PELDANOS, HERRAMIENTAS, REGLAS_DE_LECTURA, LIMITES, SINTOMAS,
  GLOSARIO, ROTULO_FEATURE, ROTULO_HERRAMIENTA, TERRITORIO_DEM,
  DEM_PARA_IMPORTAR, CAPTURAS, DATOS_GUIA,
} from '@/lib/guia';
import { pt } from '@/lib/textos/pt';
import { textos } from '@/lib/textos';

const t = textos('pt');

const RAIZ = join(__dirname, '..', '..', '..');
const PAGINA = readFileSync(join(RAIZ, 'app', 'guia', 'page.tsx'), 'utf8');
const RIEL = readFileSync(
  join(RAIZ, 'components', 'mapa', 'riel.tsx'), 'utf8',
);

/**
 * Lo que no lleva entrada en el catálogo, con el motivo.
 *
 * Son dos clases de cosa y ninguna es un olvido. El nombre de cada modelo
 * oficial de elevación es el nombre del producto del instituto que lo publica
 * —por el §4.2 del plan de idiomas eso se escribe como se publicó—, y la
 * dirección donde se baja es una dirección. `'clima'` es la tercera: se
 * escribe igual en los dos idiomas y una entrada idéntica a su clave manda
 * bytes al navegador para no decir nada.
 */
const SIN_ENTRADA = new Map<string, string>([
  ['clima', 'se escribe igual en portugués'],
  ['IGN — MDE-Ar, 5 m', 'nombre del producto del instituto'],
  ['INPE — TOPODATA, 30 m', 'nombre del producto del instituto'],
  ['INEGI — Continuo de Elevaciones Mexicano, 15 m', 'nombre del producto'],
  ['ALOS PALSAR, 12,5 m', 'nombre del producto'],
  ['INGV — TINITALY, 10 m', 'nombre del producto del instituto'],
  ['DGT — MDT, 0,5 a 2 m por zonas', 'nombre del producto del instituto'],
  ['dsr.inpe.br/topodata', 'es una dirección'],
  ['inegi.org.mx', 'es una dirección'],
  ['search.asf.alaska.edu', 'es una dirección'],
  ['tinitaly.pi.ingv.it', 'es una dirección'],
  ['dgterritorio.gov.pt', 'es una dirección'],
]);

/** Cada oración del manual, con el nombre del campo de donde salió. */
function todoElContenido(): Array<[string, string]> {
  const out: Array<[string, string]> = [];
  const poner = (campo: string, v: string | null) => {
    if (v) out.push([campo, v]);
  };
  for (const p of PERFILES) {
    poner(`PERFILES.${p.id}.titulo`, p.titulo);
    poner(`PERFILES.${p.id}.llega`, p.llega);
    poner(`PERFILES.${p.id}.recorrido`, p.recorrido);
    poner(`PERFILES.${p.id}.ojo`, p.ojo);
  }
  for (const p of PELDANOS) {
    poner(`PELDANOS.${p.id}.titulo`, p.titulo);
    poner(`PELDANOS.${p.id}.que`, p.que);
    poner(`PELDANOS.${p.id}.porque`, p.porque);
  }
  for (const h of HERRAMIENTAS) {
    poner(`HERRAMIENTAS.${h.id}.que`, h.que);
    poner(`HERRAMIENTAS.${h.id}.necesita`, h.necesita);
    poner(`HERRAMIENTAS.${h.id}.produce`, h.produce);
  }
  for (const r of REGLAS_DE_LECTURA) {
    poner(`REGLAS_DE_LECTURA.${r.titulo}.titulo`, r.titulo);
    poner(`REGLAS_DE_LECTURA.${r.titulo}.texto`, r.texto);
  }
  LIMITES.forEach((l, i) => poner(`LIMITES[${i}]`, l));
  for (const s of SINTOMAS) {
    poner(`SINTOMAS.${s.sintoma}.sintoma`, s.sintoma);
    poner(`SINTOMAS.${s.sintoma}.porque`, s.porque);
    poner(`SINTOMAS.${s.sintoma}.hacer`, s.hacer);
  }
  for (const g of GLOSARIO) {
    poner(`GLOSARIO.${g.termino}.termino`, g.termino);
    poner(`GLOSARIO.${g.termino}.definicion`, g.definicion);
  }
  for (const [k, v] of Object.entries(ROTULO_FEATURE)) {
    poner(`ROTULO_FEATURE.${k}`, v);
  }
  for (const [k, v] of Object.entries(ROTULO_HERRAMIENTA)) {
    poner(`ROTULO_HERRAMIENTA.${k}`, v);
  }
  for (const [k, v] of Object.entries(TERRITORIO_DEM)) {
    poner(`TERRITORIO_DEM.${k}`, v);
  }
  for (const d of DEM_PARA_IMPORTAR) {
    poner(`DEM_PARA_IMPORTAR.${d.pais}.pais`, d.pais);
    poner(`DEM_PARA_IMPORTAR.${d.pais}.fuente`, d.fuente);
    poner(`DEM_PARA_IMPORTAR.${d.pais}.donde`, d.donde);
  }
  for (const c of CAPTURAS) poner(`CAPTURAS.${c.archivo}.alt`, c.alt);
  return out;
}

describe('la guía de uso en portugués', () => {
  it('TODA ORACIÓN DEL MANUAL TIENE PORTUGUÉS, CAMPO POR CAMPO', () => {
    const sin = todoElContenido()
      .filter(([, v]) => pt[v] === undefined && !SIN_ENTRADA.has(v))
      .map(([campo, v]) => `${campo}: ${v}`);
    expect(sin, `sin portugués:\n${sin.join('\n')}`).toEqual([]);
  });

  it('LO QUE NO SE TRADUCE SIGUE EXISTIENDO', () => {
    // La lista de excepciones falla del lado bueno sólo si envejece con el
    // archivo: una excepción que ya no corresponde a ningún valor es una
    // puerta abierta para la próxima oración que se escriba igual.
    const valores = new Set(todoElContenido().map(([, v]) => v));
    for (const [v, motivo] of SIN_ENTRADA) {
      expect(valores.has(v), `sobra la excepción «${v}» (${motivo})`).toBe(true);
    }
  });

  it('NINGUNA EXCEPCIÓN ESTÁ ADEMÁS EN EL CATÁLOGO', () => {
    // Si alguien le pone entrada a una de las excepciones, la excepción deja
    // de ser cierta y hay que borrarla: dos fuentes para la misma decisión.
    for (const [v, motivo] of SIN_ENTRADA) {
      expect(pt[v], `«${v}» está declarada sin entrada (${motivo})`)
        .toBeUndefined();
    }
  });

  it('LA PÁGINA TRADUCE EN EL BORDE Y NO IMPRIME NINGÚN CAMPO CRUDO', () => {
    // Todo campo de las tablas se imprime con `{tg(x.campo)}`. Un
    // `{x.campo}` a secas sale en castellano adentro de una página
    // portuguesa, y eso el guardia no lo ve: para él la clave está en el
    // catálogo y la pantalla está declarada.
    //
    // La única excepción es el nombre del producto de cada instituto, que no
    // se traduce y por eso se imprime crudo.
    //
    // Mira sólo los hijos del JSX: un `key={c.archivo}`, un `href` y un
    // `${c.archivo}` adentro de una plantilla tienen la misma forma y no son
    // texto que alguien lea. De ahí el `(?<![=$])`.
    const crudos = [
      ...PAGINA.matchAll(/(?<![=$])\{\s*([a-z]{1,3})\.([a-zA-Z]+)\s*\}/g),
    ]
      .map((m) => `${m[1]}.${m[2]}`)
      .filter((x) => x !== 'd.fuente');
    expect(crudos, `impresos sin t():\n${crudos.join('\n')}`).toEqual([]);
  });

  it('LA MARCA DEL PASO DE SUELO SOBREVIVE Y SE LLENA', () => {
    const conMarca = todoElContenido()
      .filter(([, v]) => v.includes('{paso}'));
    // Son dos: el «ojo» del perfil agrónomo y el síntoma del laboratorio. Si
    // mañana son una o tres, está bien; si son cero, alguien pegó el número
    // adentro de la oración otra vez.
    expect(conMarca.length).toBeGreaterThan(0);
    for (const [campo, v] of conMarca) {
      expect(pt[v], campo).toContain('{paso}');
      const salida = t(v, DATOS_GUIA);
      expect(salida, campo).not.toContain('{');
      expect(salida, campo).toContain(DATOS_GUIA.paso);
    }
  });

  it('LA GUÍA Y EL RIEL NOMBRAN IGUAL A CADA HERRAMIENTA, TAMBIÉN EN PORTUGUÉS', () => {
    const bloque = RIEL.match(/export const TAB_DEFS[^=]*= \[([\s\S]*?)\n\];/);
    expect(bloque?.[1], 'no se encontró `TAB_DEFS` en riel.tsx').toBeTruthy();
    const delRiel: Record<string, string> = {};
    for (const m of (bloque?.[1] ?? '')
      .matchAll(/\{\s*id:\s*'([a-z0-9]+)',\s*label:\s*'([^']+)'/g)) {
      delRiel[m[1]!] = m[2]!;
    }
    expect(Object.keys(delRiel).length).toBe(
      Object.keys(ROTULO_HERRAMIENTA).length,
    );
    for (const [id, rotulo] of Object.entries(ROTULO_HERRAMIENTA)) {
      expect(t(rotulo), id).toBe(t(delRiel[id] ?? ''));
    }
  });

  it('LA PÁGINA RESUELVE EL IDIOMA UNA SOLA VEZ Y ESTAMPA EL `lang`', () => {
    // El título de la pestaña lo arma `generateMetadata` y el cuerpo la
    // página: son dos funciones y tienen que preguntar lo mismo, o la
    // pestaña dice «Guía de uso» arriba de un manual en portugués.
    expect(PAGINA.match(/await idiomaDeRenderizado\(\)/g)).toHaveLength(2);
    // Y el `lang` del documento lo corrige el script, porque el layout
    // sirve `es-AR` fijo para que las páginas estáticas sigan estáticas.
    expect(PAGINA).toContain('<ScriptIdioma locale={locale} />');
  });
});

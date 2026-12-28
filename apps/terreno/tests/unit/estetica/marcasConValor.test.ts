import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';
import { marcasDe } from '@arteytierra/i18n/catalogo';
import { pt } from '../../../lib/textos/pt';

/**
 * Toda marca de una plantilla tiene quien le ponga el valor.
 *
 * El motor declara «El vaso entra en {celdas} celdas de {paso} m» y manda los
 * números aparte. Si se olvida uno, no se cae nada: la pantalla imprime
 * `{paso}` con las llaves puestas. El guardia de `textos.test.ts` no lo puede
 * ver, porque compara la plantilla con su traducción y las dos están bien; y
 * los tests de cada motor lo ven sólo en las ramas que alguien ejercitó, que es
 * justo donde no estaba el olvido.
 *
 * Acá se lee el código en vez de correrlo. Por cada aviso que se arma —en un
 * motor, en una ruta o en una pantalla— se busca la plantilla de su `clave` y se
 * comparan sus marcas con los nombres que se le pasan en `datos` y en `rotulos`.
 * Vale para la rama que ningún test alcanza.
 *
 * Y de paso se miran los rótulos escritos ahí mismo: «norte» y «sur» son una
 * palabra en minúscula y sin acento, y para el filtro de prosa del guardia eso
 * no se distingue de un `id`.
 *
 * Lo que no se puede resolver leyendo —una clave que llega por parámetro, unos
 * datos que arma otra función— se cuenta y no se juzga. El último test pone un
 * piso a lo que sí se juzgó, para que un cambio de estilo no deje a éste en
 * verde por no haber mirado nada.
 */

const APP = path.resolve(__dirname, '../../..');

function archivos(dir: string, out: string[] = []): string[] {
  for (const e of fs.readdirSync(path.join(APP, dir), { withFileTypes: true })) {
    const rel = `${dir}/${e.name}`;
    if (e.isDirectory()) {
      if (!['node_modules', '.next', 'textos'].includes(e.name)) archivos(rel, out);
    } else if (/\.tsx?$/.test(e.name) && !/censoIndigena/.test(e.name)) {
      out.push(rel);
    }
  }
  return out;
}

const RUTAS = ['lib', 'components', 'app', 'hooks'].flatMap(d => archivos(d));

const arboles = new Map<string, ts.SourceFile>();
function arbol(rel: string): ts.SourceFile | null {
  const hecho = arboles.get(rel);
  if (hecho) return hecho;
  const abs = path.join(APP, rel);
  if (!fs.existsSync(abs)) return null;
  const f = ts.createSourceFile(rel, fs.readFileSync(abs, 'utf8'), ts.ScriptTarget.Latest, true,
    rel.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  arboles.set(rel, f);
  return f;
}

/** Saca los envoltorios que no cambian el valor: `(x)`, `x as const`, `x!`. */
function pelar(n: ts.Expression): ts.Expression {
  return ts.isParenthesizedExpression(n) || ts.isAsExpression(n)
    || ts.isSatisfiesExpression(n) || ts.isNonNullExpression(n)
    ? pelar(n.expression) : n;
}

/** El valor con el que se declara un nombre, mirando de adentro hacia afuera. */
function declarado(nombre: string, desde: ts.Node): { valor: ts.Expression; en: ts.Node } | null {
  for (let n: ts.Node | undefined = desde; n; n = n.parent) {
    if (!ts.isBlock(n) && !ts.isSourceFile(n) && !ts.isCaseClause(n)) {
      // Un parámetro con ese nombre tapa lo de afuera, y no se sabe qué trae.
      if (ts.isFunctionLike(n) && n.parameters.some(p => ts.isIdentifier(p.name) && p.name.text === nombre)) return null;
      continue;
    }
    for (const s of n.statements) {
      if (!ts.isVariableStatement(s)) continue;
      for (const d of s.declarationList.declarations) {
        if (ts.isIdentifier(d.name) && d.name.text === nombre) {
          return d.initializer ? { valor: d.initializer, en: d } : null;
        }
      }
    }
  }
  return null;
}

/** Lo mismo, y si el nombre es importado lo busca en el archivo de donde viene. */
function buscar(nombre: string, desde: ts.Node): { valor: ts.Expression; en: ts.Node } | null {
  const aca = declarado(nombre, desde);
  if (aca) return aca;
  const f = desde.getSourceFile();
  for (const s of f.statements) {
    if (!ts.isImportDeclaration(s) || !ts.isStringLiteral(s.moduleSpecifier)) continue;
    const el = s.importClause?.namedBindings;
    if (!el || !ts.isNamedImports(el)) continue;
    const uno = el.elements.find(e => e.name.text === nombre);
    if (!uno) continue;
    const de = s.moduleSpecifier.text;
    const base = de.startsWith('@/') ? de.slice(2)
      : de.startsWith('.') ? path.posix.join(path.posix.dirname(f.fileName), de) : null;
    if (!base) return null;
    for (const cola of ['.ts', '.tsx', '/index.ts']) {
      const otro = arbol(base + cola);
      if (otro) return declarado((uno.propertyName ?? uno.name).text, otro.endOfFileToken.parent);
    }
  }
  return null;
}

function propiedad(o: ts.ObjectLiteralExpression, nombre: string): ts.Expression | null {
  for (const p of o.properties) {
    if (ts.isPropertyAssignment(p) && p.name.getText().replace(/['"]/g, '') === nombre) return p.initializer;
    if (ts.isShorthandPropertyAssignment(p) && p.name.text === nombre) return p.name;
  }
  return null;
}

/** Las plantillas que puede valer una expresión, o `null` si no se sabe leyendo. */
function plantillas(n: ts.Expression, tope = 6): string[] | null {
  const e = pelar(n);
  if (tope === 0) return null;
  if (ts.isStringLiteral(e) || ts.isNoSubstitutionTemplateLiteral(e)) return [e.text];
  if (ts.isConditionalExpression(e)) {
    const a = plantillas(e.whenTrue, tope - 1);
    const b = plantillas(e.whenFalse, tope - 1);
    return a && b ? [...a, ...b] : null;
  }
  if (ts.isIdentifier(e)) {
    const d = buscar(e.text, e);
    return d ? plantillas(d.valor, tope - 1) : null;
  }
  if (ts.isPropertyAccessExpression(e)) {
    const o = objeto(e.expression, tope - 1);
    const v = o && propiedad(o, e.name.text);
    return v ? plantillas(v, tope - 1) : null;
  }
  return null;
}

function objeto(n: ts.Expression, tope = 6): ts.ObjectLiteralExpression | null {
  const e = pelar(n);
  if (tope === 0) return null;
  if (ts.isObjectLiteralExpression(e)) return e;
  if (ts.isIdentifier(e)) {
    const d = buscar(e.text, e);
    return d ? objeto(d.valor, tope - 1) : null;
  }
  if (ts.isPropertyAccessExpression(e)) {
    const o = objeto(e.expression, tope - 1);
    const v = o && propiedad(o, e.name.text);
    return v ? objeto(v, tope - 1) : null;
  }
  return null;
}

/**
 * Los nombres que lleva un `datos` o un `rotulos`, o `null` si no se sabe.
 *
 * Los que entran por una rama —`...(stock === null ? {} : { stock })`— cuentan
 * como puestos: la condición que los pone es la misma que elige la plantilla, y
 * leyendo no se puede saber más que eso.
 */
function nombres(n: ts.Expression | null): string[] | null {
  if (!n) return [];
  const e = pelar(n);
  if (e.kind === ts.SyntaxKind.UndefinedKeyword || (ts.isIdentifier(e) && e.text === 'undefined')) return [];
  if (ts.isConditionalExpression(e)) {
    const a = nombres(e.whenTrue);
    const b = nombres(e.whenFalse);
    return a && b ? [...new Set([...a, ...b])] : null;
  }
  const o = objeto(e);
  if (!o) return null;
  const out: string[] = [];
  for (const p of o.properties) {
    if (ts.isSpreadAssignment(p)) {
      const mas = nombres(p.expression);
      if (!mas) return null;
      out.push(...mas);
    } else if (p.name && !ts.isComputedPropertyName(p.name)) {
      out.push(p.name.getText().replace(/['"]/g, ''));
    } else {
      return null;
    }
  }
  return out;
}

/** Los textos escritos ahí mismo como rótulo: `lado: norte ? 'norte' : 'sur'`. */
function rotulosEscritos(n: ts.Expression | null): string[] {
  const o = n && objeto(n);
  if (!o) return [];
  const de = (v: ts.Expression): string[] => {
    const e = pelar(v);
    if (ts.isStringLiteral(e)) return [e.text];
    if (ts.isConditionalExpression(e)) return [...de(e.whenTrue), ...de(e.whenFalse)];
    if (ts.isArrayLiteralExpression(e)) return e.elements.flatMap(x => de(x as ts.Expression));
    return [];
  };
  return o.properties.flatMap(p => (ts.isPropertyAssignment(p) ? de(p.initializer) : []));
}

/** Los objetos que un aviso se trae con `...(cond ? { rotulos } : {})`. */
function traidos(o: ts.ObjectLiteralExpression): ts.ObjectLiteralExpression[] {
  const de = (n: ts.Expression): ts.ObjectLiteralExpression[] => {
    const e = pelar(n);
    if (ts.isConditionalExpression(e)) return [...de(e.whenTrue), ...de(e.whenFalse)];
    const x = objeto(e);
    return x ? [x] : [];
  };
  return o.properties.flatMap(p => (ts.isSpreadAssignment(p) ? de(p.expression) : []));
}

interface Armado {
  donde: string;
  plantillas: string[];
  /** La clave llega en una variable que vale una u otra: alcanza con que cierre una. */
  alguna: boolean;
  datos: string[];
  rotulos: string[];
  escritos: string[];
}

/** El nombre y los parámetros de una función declarada en el archivo. */
function parametrosDe(llamada: ts.CallExpression): string[] | null {
  if (!ts.isIdentifier(llamada.expression)) return null;
  const nombre = llamada.expression.text;
  for (let n: ts.Node | undefined = llamada; n; n = n.parent) {
    if (!ts.isBlock(n) && !ts.isSourceFile(n)) continue;
    for (const s of n.statements) {
      if (ts.isFunctionDeclaration(s) && s.name?.text === nombre) {
        return s.parameters.map(p => p.name.getText());
      }
    }
  }
  const d = declarado(nombre, llamada);
  const v = d && pelar(d.valor);
  return v && (ts.isArrowFunction(v) || ts.isFunctionExpression(v))
    ? v.parameters.map(p => p.name.getText()) : null;
}

let sinResolver = 0;

function armados(): Armado[] {
  const out: Armado[] = [];
  for (const rel of RUTAS) {
    const f = arbol(rel)!;
    const anotar = (
      nodo: ts.Node, clave: ts.Expression,
      datos: Array<ts.Expression | null>, rotulos: Array<ts.Expression | null>,
    ) => {
      const p = plantillas(clave);
      const d = datos.map(nombres);
      const r = rotulos.map(nombres);
      if (!p || d.includes(null) || r.includes(null)) { sinResolver++; return; }
      out.push({
        donde: `${rel}:${f.getLineAndCharacterOfPosition(nodo.getStart()).line + 1}`,
        plantillas: p, alguna: p.length > 1 && ts.isIdentifier(pelar(clave)),
        datos: (d as string[][]).flat(), rotulos: (r as string[][]).flat(),
        escritos: rotulos.flatMap(rotulosEscritos),
      });
    };
    const mirar = (n: ts.Node): void => {
      if (ts.isObjectLiteralExpression(n)) {
        const clave = propiedad(n, 'clave');
        // `{ clave, datos }` adentro de un ayudante: la clave es su parámetro,
        // y lo que se mira son las llamadas.
        if (clave) {
          const todos = [n, ...traidos(n)];
          anotar(n, clave, todos.map(o => propiedad(o, 'datos')), todos.map(o => propiedad(o, 'rotulos')));
        }
      } else if (ts.isCallExpression(n)) {
        // `decir(T.no_drena, { pct, minimo })`: un ayudante del propio motor.
        const ps = parametrosDe(n);
        const [clave] = n.arguments;
        if (ps?.[0] === 'clave' && ps[1] === 'datos' && clave) {
          anotar(n, clave, [n.arguments[1] ?? null], [ps[2] === 'rotulos' ? n.arguments[2] ?? null : null]);
        }
      }
      ts.forEachChild(n, mirar);
    };
    mirar(f);
  }
  return out;
}

const TODOS = armados();

describe('cada aviso manda lo que su plantilla pide', () => {
  it('NINGUNA MARCA QUEDA SIN VALOR', () => {
    const huecos = TODOS.flatMap((a) => {
      const por = a.plantillas.map(p => marcasDe(p)
        .filter(m => !a.datos.includes(m) && !a.rotulos.includes(m))
        .map(m => `${a.donde} · {${m}} en «${p.slice(0, 80)}»`));
      return a.alguna && por.some(x => x.length === 0) ? [] : por.flat();
    });
    expect(huecos).toEqual([]);
  });

  it('y ningún valor viaja de más: suele ser una marca mal escrita', () => {
    const sobran = TODOS.flatMap((a) => {
      const pedidas = new Set(a.plantillas.flatMap(marcasDe));
      return [...a.datos, ...a.rotulos]
        .filter(n => !pedidas.has(n))
        .map(n => `${a.donde} · ${n} no está en «${a.plantillas[0]?.slice(0, 80)}»`);
    });
    expect(sobran).toEqual([]);
  });

  it('un valor no va dos veces, como número y como rótulo', () => {
    const dobles = TODOS.flatMap(a => a.datos
      .filter(n => a.rotulos.includes(n)).map(n => `${a.donde} · ${n}`));
    expect(dobles).toEqual([]);
  });

  it('TODA PLANTILLA QUE ARMA UN AVISO TIENE PORTUGUÉS, SIN DECLARARLA', () => {
    // El guardia de `textos.test.ts` mira lo que alguien anotó en su lista. Acá
    // no hay lista: alcanza con que el código arme el aviso. Una plantilla sin
    // letras —«{alto} × {largo} m»— se escribe igual en los dos idiomas, y una
    // palabra pegada con guion bajo es un `id` de una tabla que no es un aviso.
    const faltan = [...new Set(TODOS.flatMap(a => a.plantillas))]
      .filter(p => !/^[a-z0-9_]+$/.test(p))
      .filter(p => /[a-záéíóúñ]{2}/i.test(p.replace(/\{\w+\}/g, '')) && !(p in pt));
    expect(faltan, `sin traducir:\n${faltan.join('\n')}`).toEqual([]);
  });

  it('LOS RÓTULOS ESCRITOS AHÍ MISMO TIENEN PORTUGUÉS', () => {
    const faltan = [...new Set(TODOS.flatMap(a => a.escritos))].filter(r => r !== '' && !(r in pt));
    expect(faltan, `sin traducir:\n${faltan.join('\n')}`).toEqual([]);
  });

  it('se miraron de verdad: si esto baja, el test dejó de entender el código', () => {
    expect(TODOS.length, `${TODOS.length} armados, ${sinResolver} sin resolver`).toBeGreaterThan(700);
    expect(sinResolver).toBeLessThan(TODOS.length / 4);
  });
});

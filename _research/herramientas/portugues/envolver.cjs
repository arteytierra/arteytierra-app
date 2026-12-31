// Envuelve en t()/tr() los textos de un componente. Uso:
//   node envolver.cjs [--escribir] ruta/relativa.tsx ...
// Sin --escribir sólo cuenta lo que haría. Lo que no puede resolver solo lo
// lista como MANUAL: no adivina oraciones partidas ni tablas de módulo.
const RAIZ = 'C:/Arte y Tierra/0. Claude/.claude/worktrees/arranque-acequia-bb4563/apps/terreno/';
const ts = require(RAIZ + 'node_modules/typescript');
const fs = require('fs');
const K = ts.SyntaxKind;

const args = process.argv.slice(2);
const ESCRIBIR = args.includes('--escribir');
const SALIDA = (args.find((a) => a.startsWith('--a=')) || '').slice(4);
const archivos = args.filter((a) => !a.startsWith('--'));

const INLINE = new Set(['b', 'strong', 'em', 'i', 'code', 'a', 'Link', 'u', 'span', 'sup', 'sub', 'button']);
const NO_TEXTO = new Set([
  'className', 'id', 'href', 'src', 'key', 'type', 'name', 'd', 'fill', 'stroke', 'viewBox', 'role', 'htmlFor',
  'target', 'rel', 'style', 'xmlns', 'transform', 'strokeLinecap', 'strokeLinejoin', 'inputMode', 'autoComplete',
  'method', 'action', 'encType', 'accept', 'lang', 'dir', 'textAnchor', 'dominantBaseline', 'fontFamily', 'points',
  'preserveAspectRatio', 'strokeDasharray', 'color', 'as', 'variant', 'size', 'align', 'tone', 'gradientUnits', 'offset',
  'stopColor', 'clipPath', 'mask', 'filter', 'fontWeight', 'crossOrigin', 'loading', 'decoding', 'sizes', 'fuente_id',
]);
const TW = /\b(flex|grid|text-|bg-|px-|py-|mt-|mb-|rounded|border|hover:|sm:|md:|lg:|absolute|relative|w-\d|h-\d|gap-)/;
const ACENTO = /[áéíóúñ¿¡ÁÉÍÓÚÑ]/;
const FUNC = /\b(de|la|el|que|los|las|un|una|con|por|para|del)\b/;
const UNIDADES = new Set(['mm', 'm', 'km', 'cm', 'ha', 'm²', 'm³', 'l', 'ls', 'kw', 'kwh', 'kwp', 'kg', 't', 'g', 'v', 'w',
  'wh', 'j', 'kpa', 'bar', 'mca', 's', 'h', 'min', 'co₂', 'co', 'x', 'n', 'pt', 'px', 'ph', 'usd', 'ars', 'mj', 'cv', 'hp', 'ms', 'kmh', 'ug', 'ev', 'co₂e', 'tco₂e', 'tc', 'joules', 'mca', 'snm', 'cn', 'ph', 'lps', 'kn', 'dc', 'ac', 'kml', 'csv', 'pdf', 'png', 'dxf', 'svg', 'gps', 'utm', 'acequia']);

const letras = (s) => (s.match(/[\p{L}²³₂]+/gu) || []);
/** ¿Hay algo que leer acá, o son sólo unidades y signos? */
function hayPalabras(s) {
  return letras(s).some((w) => !UNIDADES.has(w.toLowerCase()) && !(w.length === 1 && w !== 'y' && w !== 'o' && w !== 'a' && w !== 'e'));
}
function esProsa(t) {
  t = t.trim();
  if (t.length < 2) return false;
  if (TW.test(t) || /^(https?:|\/|#|\.|@)/.test(t)) return false;
  if (/^[a-z0-9_.\-:/]+$/.test(t)) return false;
  if (!hayPalabras(t)) return false;
  return ACENTO.test(t) || FUNC.test(t) || t.includes(' ') || /^[A-ZÁÉÍÓÚÑ]/.test(t);
}
const esc = (s) => "'" + s.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n') + "'";
const ENT = { '&nbsp;': '\u00a0', '&gt;': '>', '&lt;': '<', '&amp;': '&', '&quot;': '"', '&apos;': "'", '&middot;': '·', '&times;': '×', '&ldquo;': '“', '&rdquo;': '”', '&mdash;': '—', '&ndash;': '–', '&hellip;': '…', '&deg;': '°', '&sup2;': '²', '&sup3;': '³' };
const decodificar = (s) => s.replace(/&[a-z0-9]+;/g, (e) => ENT[e] ?? e);
function colapsar(raw) {
  const ls = raw.split(/\r?\n/);
  if (ls.length === 1) return decodificar(raw);
  const out = [];
  ls.forEach((l, i) => {
    let s = l;
    if (i > 0) s = s.replace(/^[ \t]+/, '');
    if (i < ls.length - 1) s = s.replace(/[ \t]+$/, '');
    if (s) out.push(s);
  });
  return decodificar(out.join(' '));
}

for (const rel of archivos) procesar(rel);

function procesar(rel) {
  const ruta = RAIZ + rel;
  const src = fs.readFileSync(ruta, 'utf8');
  const sf = ts.createSourceFile(rel, src, ts.ScriptTarget.Latest, true, rel.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const manual = [], claves = [], ediciones = [], usan = new Map(), choques = [];
  const linea = (n) => sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1;
  const texto = (n) => src.slice(n.getStart(sf), n.getEnd());
  const nota = (n, que) => manual.push(`  ${linea(n)} ${que}: ${texto(n).replace(/\s+/g, ' ').slice(0, 170)}`);

  const esNombreComponente = (x) => /^[A-Z]/.test(x) || /^use[A-Z]/.test(x);
  /** La función de módulo que contiene al nodo, si es un componente o un hook. */
  function componente(n) {
    let f = null, nombre = null;
    for (let p = n; p; p = p.parent) {
      if (ts.isFunctionDeclaration(p) && p.parent === sf) { f = p; nombre = p.name ? p.name.text : 'Default'; }
      if ((ts.isArrowFunction(p) || ts.isFunctionExpression(p))) {
        let v = p.parent;
        while (v && !ts.isVariableDeclaration(v) && v !== sf && !ts.isBlock(v)) v = v.parent;
        if (v && ts.isVariableDeclaration(v) && v.parent.parent.parent === sf) { f = p; nombre = v.name.getText(sf); }
        if (ts.isExportAssignment(p.parent)) { f = p; nombre = 'Default'; }
      }
    }
    return f && esNombreComponente(nombre) ? f : null;
  }
  /** ¿Algún `t` propio tapa al traductor entre el nodo y su componente? */
  function tapado(n, f, cual) {
    for (let p = n.parent; p && p !== f; p = p.parent) {
      if (ts.isFunctionLike(p) && p.parameters.some((q) => q.name.getText(sf).match(new RegExp(`(^|[{,\\s:])${cual}($|[},\\s])`)))) return p;
      if (ts.isBlock(p)) {
        for (const st of p.statements) {
          if (ts.isVariableStatement(st) && st.declarationList.declarations.some((d) => d.name.getText(sf) === cual)) return st;
        }
      }
    }
    return null;
  }
  function usar(n, cual) {
    const f = componente(n);
    if (!f) return false;
    if (!usan.has(f)) usan.set(f, new Set());
    usan.get(f).add(cual);
    const c = tapado(n, f, cual);
    if (c) choques.push(`  ${linea(n)} «${cual}» tapado en la línea ${linea(c)}`);
    return true;
  }

  // ── Nombres para las marcas ────────────────────────────────────────────────
  function nombreDe(e) {
    if (ts.isIdentifier(e)) return e.text;
    if (ts.isPropertyAccessExpression(e)) {
      if (['length'].includes(e.name.text)) return nombreDe(e.expression);
      return e.name.text;
    }
    if (ts.isElementAccessExpression(e)) return nombreDe(e.expression);
    if (ts.isNonNullExpression(e) || ts.isParenthesizedExpression(e) || ts.isAsExpression(e)) return nombreDe(e.expression);
    if (ts.isCallExpression(e)) {
      if (ts.isPropertyAccessExpression(e.expression) && !(ts.isIdentifier(e.expression.expression) && /^(Math|Object|Number|JSON|String)$/.test(e.expression.expression.text))) {
        return nombreDe(e.expression.expression);
      }
      return e.arguments[0] ? nombreDe(e.arguments[0]) : nombreDe(e.expression);
    }
    if (ts.isBinaryExpression(e)) return nombreDe(e.left);
    if (ts.isPrefixUnaryExpression(e)) return nombreDe(e.operand);
    if (ts.isConditionalExpression(e)) return nombreDe(e.whenTrue);
    if (ts.isTemplateExpression(e)) return nombreDe(e.templateSpans[0].expression);
    return 'valor';
  }
  const limpio = (x) => {
    let s = x.replace(/_(m3|m2|mm|ha|pct|m|km|c|kg|tco2e|usd|ls|lps|kpa|kwh|dias|anios)$/i, '');
    if (!/^[a-zA-Z][a-zA-Z0-9_]*$/.test(s) || s.length < 2) s = x.length > 1 ? x : 'valor';
    if (/^[A-Z0-9_]+$/.test(s)) s = s.toLowerCase();
    return s;
  };
  function repartirNombres(exprs) {
    const usados = new Map(), out = [];
    for (const e of exprs) {
      const fuente = emitir(e);
      if (usados.has(fuente)) { out.push(usados.get(fuente)); continue; }
      let n = limpio(nombreDe(e)), base = n, i = 2;
      while ([...usados.values()].includes(n)) n = base + i++;
      usados.set(fuente, n); out.push(n);
    }
    return { nombres: out, pares: [...usados].map(([f, n]) => (f === n ? n : `${n}: ${f}`)) };
  }

  // ── Literales dentro de una expresión ──────────────────────────────────────
  function contextoExcluido(n) {
    let p = n.parent, h = n;
    if (!p) return true;
    if (ts.isImportDeclaration(p) || ts.isExportDeclaration(p) || ts.isLiteralTypeNode(p) || ts.isExternalModuleReference(p)) return true;
    if (ts.isPropertyAssignment(p) && p.name === n) return true;
    if (ts.isElementAccessExpression(p) && p.argumentExpression === n) return true;
    if (ts.isCaseClause(p)) return true;
    if (ts.isBinaryExpression(p) && [K.EqualsEqualsEqualsToken, K.ExclamationEqualsEqualsToken, K.EqualsEqualsToken, K.ExclamationEqualsToken, K.InKeyword].includes(p.operatorToken.kind)) return true;
    for (; p; h = p, p = p.parent) {
      if (ts.isJsxAttribute(p)) return NO_TEXTO.has(p.name.getText(sf));
      if (ts.isCallExpression(p) && p.expression !== h) {
        const f = p.expression.getText(sf);
        if (/^(t|tr|rico|fetch|require|console\.\w+|document\.\w+|.*\.(querySelector|querySelectorAll|addEventListener|removeEventListener|getItem|setItem|includes|startsWith|endsWith|indexOf|split|replace|get|set|has|append|from|select|eq|order|match|test|createElement))$/.test(f)) return true;
        if (/^(captureError|capturarError|dynamic|falla|avisoDeFalla)$/.test(f)) return true;
      }
      if (ts.isTypeNode(p)) return true;
      if (ts.isStatement(p) || ts.isJsxElement(p) || ts.isJsxFragment(p)) return false;
    }
    return false;
  }
  /** El texto de una expresión, con sus literales ya envueltos. */
  function emitir(e) {
    const ed = [];
    (function v(n) {
      if (ts.isJsxElement(n) || ts.isJsxSelfClosingElement(n) || ts.isJsxFragment(n)) { return; }
      const r = literal(n);
      if (r !== null) { ed.push([n.getStart(sf), n.getEnd(), r]); return; }
      ts.forEachChild(n, v);
    })(e);
    return aplicar(e.getStart(sf), e.getEnd(), ed);
  }
  function aplicar(ini, fin, ed) {
    ed.sort((a, b) => a[0] - b[0]);
    let s = '', i = ini;
    for (const [a, b, r] of ed) { s += src.slice(i, a) + r; i = b; }
    return s + src.slice(i, fin);
  }
  /** La traducción de un literal, o null si no es texto de pantalla. */
  function literal(n) {
    if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) {
      if (!esProsa(n.text) || contextoExcluido(n)) return null;
      if (/\n/.test(n.text)) { nota(n, 'MANUAL literal con salto'); return null; }
      if (!usar(n, 't')) { nota(n, 'MANUAL módulo'); return null; }
      claves.push(n.text);
      return `t(${esc(n.text)})`;
    }
    if (ts.isTemplateExpression(n)) {
      const junto = n.head.text + n.templateSpans.map((s) => ' ' + s.literal.text).join('');
      if (!esProsa(junto.trim() || 'x') || !hayPalabras(junto) || contextoExcluido(n) || TW.test(junto) || /https?:|^\/|=/.test(junto)) return null;
      if (n.templateSpans.some((s) => tieneTexto(s.expression))) { nota(n, 'MANUAL plantilla con texto adentro'); return null; }
      if (!usar(n, 't')) { nota(n, 'MANUAL módulo'); return null; }
      const { nombres, pares } = repartirNombres(n.templateSpans.map((s) => s.expression));
      const clave = n.head.text + n.templateSpans.map((s, i) => `{${nombres[i]}}${s.literal.text}`).join('');
      claves.push(clave);
      return `t(${esc(clave)}, { ${pares.join(', ')} })`;
    }
    return null;
  }
  const tieneTexto = (e) => {
    let hay = false;
    (function v(n) {
      if (hay) return;
      if ((ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) && !contextoExcluido(n)
        && /\p{L}/u.test(n.text) && !UNIDADES.has(n.text.trim().toLowerCase())) { hay = true; return; }
      if (ts.isTemplateExpression(n) && hayPalabras(n.getText(sf).replace(/\$\{[^}]*\}/g, ' '))) { hay = true; return; }
      ts.forEachChild(n, v);
    })(e);
    return hay;
  };
  const tieneJsx = (e) => {
    let hay = false;
    (function v(n) {
      if (hay) return;
      if (ts.isJsxElement(n) || ts.isJsxSelfClosingElement(n) || ts.isJsxFragment(n)) { hay = true; return; }
      ts.forEachChild(n, v);
    })(e);
    return hay;
  };

  // ── Hijos de un elemento ───────────────────────────────────────────────────
  function etiqueta(n) { return ts.isJsxElement(n) ? n.openingElement.tagName.getText(sf) : n.tagName ? n.tagName.getText(sf) : ''; }
  function inlineSimple(n) {
    if (!ts.isJsxElement(n) || !INLINE.has(etiqueta(n))) return false;
    return n.children.every((c) => ts.isJsxText(c)
      || (ts.isJsxExpression(c) && c.expression && !tieneJsx(c.expression)));
  }
  function hijos(padre, children) {
    const directo = children.some((c) => ts.isJsxText(c) && hayPalabras(colapsar(c.text)));
    let tramo = [];
    const tramos = [];
    const cortar = () => { if (tramo.length) tramos.push(tramo); tramo = []; };
    for (const c of children) {
      if (ts.isJsxText(c)) { tramo.push({ tipo: 'texto', n: c, v: colapsar(c.text) }); continue; }
      if (ts.isJsxExpression(c)) {
        if (!c.expression) { cortar(); continue; }
        if (ts.isStringLiteral(c.expression) && !hayPalabras(c.expression.text)) { tramo.push({ tipo: 'texto', n: c, v: c.expression.text }); continue; }
        if (tieneJsx(c.expression)) { cortar(); visitar(c.expression); continue; }
        tramo.push({ tipo: 'dato', n: c, e: c.expression }); continue;
      }
      if (directo && inlineSimple(c)) { tramo.push({ tipo: 'fuerte', n: c }); continue; }
      cortar(); visitar(c);
    }
    cortar();
    for (const tr of tramos) resolver(padre, tr, children);
  }
  function resolver(padre, tramo, children) {
    while (tramo.length && tramo[0].tipo === 'texto' && !tramo[0].v.trim()) tramo = quitar(tramo, 0);
    while (tramo.length && tramo[tramo.length - 1].tipo === 'texto' && !tramo[tramo.length - 1].v.trim()) tramo = quitar(tramo, -1);
    function quitar(x, d) { return d === 0 ? x.slice(1) : x.slice(0, -1); }
    if (!tramo.length) return;
    const suelto = tramo.filter((x) => x.tipo === 'texto').map((x) => x.v).join(' ');
    const conFuerte = tramo.some((x) => x.tipo === 'fuerte');
    if (!hayPalabras(suelto)) {
      // Sólo datos y signos: cada uno se mira por su cuenta.
      for (const x of tramo) {
        if (x.tipo === 'dato') visitar(x.e);
        if (x.tipo === 'fuerte') hijos(x.n, x.n.children);
      }
      return;
    }
    const n0 = tramo[0].n;
    const problemas = [];
    const datos = [];
    const piezas = [];
    const envoltorios = [];
    const dato = (e) => {
      if (tieneTexto(e)) problemas.push(e);
      datos.push(e); piezas.push({ dato: datos.length - 1 });
    };
    for (const x of tramo) {
      if (x.tipo === 'texto') { if (x.v.includes('*')) problemas.push(x.n); piezas.push(x.v); }
      if (x.tipo === 'dato') dato(x.e);
      if (x.tipo === 'fuerte') {
        const o = x.n.openingElement;
        envoltorios.push({ abre: src.slice(o.getStart(sf), o.getEnd()), cierra: src.slice(x.n.closingElement.getStart(sf), x.n.closingElement.getEnd()), attrs: o.attributes.properties });
        const dentro = [];
        for (const c of x.n.children) {
          if (ts.isJsxText(c)) dentro.push(colapsar(c.text));
          else if (ts.isStringLiteral(c.expression)) dentro.push(c.expression.text);
          else { if (tieneTexto(c.expression)) problemas.push(c.expression); datos.push(c.expression); dentro.push({ dato: datos.length - 1 }); }
        }
        // El espacio del borde va afuera del asterisco.
        if (typeof dentro[0] === 'string') { const m = /^\s*/.exec(dentro[0])[0]; if (m) { piezas.push(' '); dentro[0] = dentro[0].slice(m.length); } }
        let cola = '';
        const u = dentro.length - 1;
        if (typeof dentro[u] === 'string') { const m = /\s*$/.exec(dentro[u])[0]; if (m) { cola = ' '; dentro[u] = dentro[u].slice(0, dentro[u].length - m.length); } }
        piezas.push('*', ...dentro, '*' + cola);
      }
    }
    if (problemas.length) {
      nota(n0, 'MANUAL oración con texto en el dato'); 
      for (const x of tramo) if (x.tipo === 'dato') visitar(x.e);
      return;
    }
    const cual = conFuerte ? 'tr' : 't';
    if (!usar(n0, cual)) { nota(n0, 'MANUAL fuera de un componente'); return; }
    const { nombres, pares } = repartirNombres(datos);
    let clave = piezas.map((p) => (typeof p === 'string' ? p : `{${nombres[p.dato]}}`)).join('').replace(/[ \t]+/g, ' ');
    // Los bordes: el espacio que separa del vecino se conserva afuera.
    const izq = /^\s/.test(clave), der = /\s$/.test(clave);
    clave = clave.trim();
    const iPrim = children.indexOf(tramo[0].n), iUlt = children.indexOf(tramo[tramo.length - 1].n);
    const antes = izq && iPrim > 0, despues = der && iUlt < children.length - 1;
    claves.push(clave);
    const ini = primero(tramo[0]), fin = ultimo(tramo[tramo.length - 1]);
    const col = sf.getLineAndCharacterOfPosition(ini).character;
    let fuerteArg = '';
    if (conFuerte) {
      const uno = envoltorios.every((e) => e.abre === envoltorios[0].abre);
      const enc = (e) => `${e.abre}{x}${e.cierra}`;
      if (envoltorios.some((e) => /onClick|href/.test(e.abre))) { /* botones y enlaces también se dibujan igual */ }
      if (uno && envoltorios[0].abre === '<b>') fuerteArg = '';
      else if (uno) fuerteArg = `(x) => ${enc(envoltorios[0])}`;
      else fuerteArg = `(x, i) => (${envoltorios.slice(0, -1).map((e, i) => `i === ${i} ? ${enc(e)} : `).join('')}${enc(envoltorios[envoltorios.length - 1])})`;
    }
    const valores = pares.length ? `{ ${pares.join(', ')} }` : fuerteArg ? 'undefined' : '';
    let cuerpo = `${cual}(${[esc(clave), valores, fuerteArg].filter(Boolean).join(', ')})`;
    if (col + cuerpo.length > 110 && (pares.length || fuerteArg)) {
      const s = ' '.repeat(sangria(ini));
      const v = pares.length ? `{\n${partir(pares, s + '  ')}\n${s}}` : fuerteArg ? 'undefined' : '';
      cuerpo = `${cual}(${esc(clave)}${v ? ', ' + v : ''}${fuerteArg ? `, ${fuerteArg}` : ''})`;
    }
    ediciones.push([ini, fin, `${antes ? "{' '}" : ''}{${cuerpo}}${despues ? "{' '}" : ''}`]);
  }
  const sangria = (pos) => { const l = src.lastIndexOf('\n', pos - 1) + 1; return /^[ ]*/.exec(src.slice(l))[0].length; };
  function partir(pares, s) {
    const ls = []; let l = '';
    for (const p of pares) { if (l && (s + l + p).length > 96) { ls.push(l.trimEnd()); l = ''; } l += p + ', '; }
    if (l) ls.push(l.trimEnd());
    return ls.map((x) => s + x).join('\n');
  }
  // El texto JSX arranca y termina en la primera y la última letra, no en el salto.
  function primero(x) {
    if (x.tipo !== 'texto' || !ts.isJsxText(x.n)) return x.n.getStart(sf);
    const p = x.n.getFullStart(), m = /^\s*/.exec(src.slice(p, x.n.getEnd()))[0];
    return p + (m.includes('\n') ? m.length : 0);
  }
  function ultimo(x) {
    if (x.tipo !== 'texto' || !ts.isJsxText(x.n)) return x.n.getEnd();
    const m = /\s*$/.exec(src.slice(x.n.getFullStart(), x.n.getEnd()))[0];
    return x.n.getEnd() - (m.includes('\n') ? m.length : 0);
  }

  // ── Recorrido ──────────────────────────────────────────────────────────────
  function visitar(n) {
    if (n.parent === sf && ts.isExpressionStatement(n)) return;
    if (ts.isTypeNode(n) || ts.isImportDeclaration(n) || ts.isInterfaceDeclaration(n) || ts.isTypeAliasDeclaration(n)) return;
    if (ts.isJsxElement(n)) { n.openingElement.attributes.properties.forEach(visitar); hijos(n, n.children); return; }
    if (ts.isJsxFragment(n)) { hijos(n, n.children); return; }
    if (ts.isJsxAttribute(n)) {
      const nom = n.name.getText(sf);
      if (!n.initializer || NO_TEXTO.has(nom)) return;
      if (ts.isStringLiteral(n.initializer)) {
        const v = decodificar(n.initializer.text);
        if (!hayPalabras(v) || TW.test(v) || /^(https?:|\/|#)/.test(v)) return;
        if (/^[a-z0-9_\-]+$/.test(v) && !['title', 'placeholder', 'alt', 'aria-label', 'label', 'titulo', 'etiqueta', 'unidad', 'nota'].includes(nom)) return;
        if (!usar(n, 't')) { nota(n, 'MANUAL atributo'); return; }
        claves.push(v);
        ediciones.push([n.initializer.getStart(sf), n.initializer.getEnd(), `{t(${esc(v)})}`]);
        return;
      }
      visitar(n.initializer); return;
    }
    const r = literal(n);
    if (r !== null) { ediciones.push([n.getStart(sf), n.getEnd(), r]); return; }
    if (ts.isTemplateExpression(n) && manual.length && manual[manual.length - 1].includes('plantilla con texto adentro')) return;
    ts.forEachChild(n, visitar);
  }
  visitar(sf);

  // ── El hook y su import ────────────────────────────────────────────────────
  const hooks = new Set();
  for (const [f, cuales] of usan) {
    const cuerpo = f.body;
    if (!cuerpo || !ts.isBlock(cuerpo)) { manual.push(`  ${linea(f)} MANUAL componente sin llaves`); cuales.forEach((c) => hooks.add(c === 't' ? 'useTextos' : 'useTextosRicos')); continue; }
    const ya = new Set(cuerpo.statements.filter(ts.isVariableStatement).flatMap((s) => s.declarationList.declarations.map((d) => d.name.getText(sf))));
    let ins = '';
    for (const c of ['t', 'tr']) {
      if (!cuales.has(c) || ya.has(c)) continue;
      const h = c === 't' ? 'useTextos' : 'useTextosRicos';
      hooks.add(h); ins += `\n  const ${c} = ${h}();`;
    }
    if (ins) ediciones.push([cuerpo.getStart(sf) + 1, cuerpo.getStart(sf) + 1, ins]);
  }
  if (hooks.size) {
    const imps = sf.statements.filter(ts.isImportDeclaration);
    const ya = imps.find((i) => /contextoIdioma/.test(i.moduleSpecifier.text));
    if (ya) {
      const el = ya.importClause.namedBindings.elements;
      const faltan = [...hooks].filter((h) => !el.some((x) => x.name.text === h));
      if (faltan.length) ediciones.push([el[el.length - 1].getEnd(), el[el.length - 1].getEnd(), ', ' + faltan.join(', ')]);
    } else if (imps.length) {
      const u = imps[imps.length - 1];
      ediciones.push([u.getEnd(), u.getEnd(), `\nimport { ${[...hooks].sort().join(', ')} } from '@/lib/contextoIdioma';`]);
    }
  }
  const salida = aplicar(0, src.length, ediciones);
  if (ESCRIBIR) fs.writeFileSync(ruta, salida);
  if (SALIDA) { fs.mkdirSync(SALIDA, { recursive: true }); fs.writeFileSync(SALIDA + '/' + rel.replace(/\//g, '__'), salida); }
  console.log(`===== ${rel}: ${claves.length} textos, ${ediciones.length} ediciones, ${manual.length} a mano${src.includes("'use client'") ? '' : ' (SERVIDOR)'}`);
  manual.forEach((m) => console.log(m));
  choques.forEach((m) => console.log('  CHOQUE' + m));
}

// Lista lo que un componente imprime y NO pasa por t(): para mirar a mano si es
// un número, un nombre propio o un rótulo en castellano que viene de otro lado.
const RAIZ = 'C:/Arte y Tierra/0. Claude/.claude/worktrees/arranque-acequia-bb4563/apps/terreno/';
const ts = require(RAIZ + 'node_modules/typescript'); const fs = require('fs'); const K = ts.SyntaxKind;
for (const rel of process.argv.slice(2)) {
  const src = fs.readFileSync(RAIZ + rel, 'utf8');
  const sf = ts.createSourceFile(rel, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const L = (n) => sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1;
  const out = [];
  const txt = (n) => src.slice(n.getStart(sf), n.getEnd()).replace(/\s+/g, ' ');
  const inocente = (s) => /^(children|icon|extra|className)$/.test(s) || /^(t|tr|decir|oracion\w*|fmt\w*|formatear\w*|miles|num\w*|Math\.\w+|fecha\w*)\(/.test(s) || /^-?[\d.]+$/.test(s) || /\.(toFixed|length)\b/.test(s) || /^['"`][^a-zA-Záéíóúñ]*['"`]$/.test(s);
  function hojas(e, cb) {
    if (ts.isParenthesizedExpression(e) || ts.isNonNullExpression(e) || ts.isAsExpression(e)) return hojas(e.expression, cb);
    if (ts.isConditionalExpression(e)) { hojas(e.whenTrue, cb); hojas(e.whenFalse, cb); return; }
    if (ts.isBinaryExpression(e) && [K.AmpersandAmpersandToken].includes(e.operatorToken.kind)) return hojas(e.right, cb);
    if (ts.isBinaryExpression(e) && [K.BarBarToken, K.QuestionQuestionToken, K.PlusToken].includes(e.operatorToken.kind)) { hojas(e.left, cb); hojas(e.right, cb); return; }
    if (ts.isJsxElement(e) || ts.isJsxFragment(e) || ts.isJsxSelfClosingElement(e)) return;
    if (ts.isTemplateExpression(e)) { e.templateSpans.forEach((s) => hojas(s.expression, cb)); return; }
    if (ts.isArrowFunction(e) || ts.isFunctionExpression(e)) return;
    if (ts.isCallExpression(e) && ts.isPropertyAccessExpression(e.expression) && ['map', 'filter', 'flatMap'].includes(e.expression.name.text)) return;
    cb(e);
  }
  (function v(n) {
    if (ts.isJsxExpression(n) && n.expression && (ts.isJsxElement(n.parent) || ts.isJsxFragment(n.parent))) {
      hojas(n.expression, (e) => { const s = txt(e); if (!inocente(s) && !['null', 'undefined', 'false', 'true'].includes(s)) out.push([L(e), '{} ' + s]); });
    }
    if (ts.isJsxAttribute(n) && n.initializer && ts.isJsxExpression(n.initializer) && n.initializer.expression
      && /^(title|placeholder|alt|aria-label|label|titulo|etiqueta|nota|sub|valor|value|texto|motivo|unidad|unit|desc|hint|ayuda|detalle|resumen|nombre)$/.test(n.name.getText(sf))) {
      hojas(n.initializer.expression, (e) => { const s = txt(e); if (!inocente(s) && !['null', 'undefined', 'false', 'true'].includes(s) && !(n.name.getText(sf) === 'value')) out.push([L(e), n.name.getText(sf) + '= ' + s]); });
    }
    // Lo que entra como valor de una marca también se imprime.
    if (ts.isCallExpression(n) && /^(t|tr)$/.test(n.expression.getText(sf)) && n.arguments[1] && ts.isObjectLiteralExpression(n.arguments[1])) {
      for (const p of n.arguments[1].properties) {
        const e = ts.isPropertyAssignment(p) ? p.initializer : ts.isShorthandPropertyAssignment(p) ? p.name : null;
        if (e) hojas(e, (h) => { const s = txt(h); if (!inocente(s)) out.push([L(h), 'dato ' + s]); });
      }
    }
    if (ts.isCallExpression(n) && /^(onError|setError|onAviso|setAviso|alert|confirm|setMensaje|onToast|window\.confirm|window\.alert|setMsg)$/.test(n.expression.getText(sf)) && n.arguments[0]) {
      hojas(n.arguments[0], (e) => { const s = txt(e); if (!inocente(s) && !['null', "''"].includes(s)) out.push([L(e), n.expression.getText(sf) + '() ' + s]); });
    }
    ts.forEachChild(n, v);
  })(sf);
  console.log('===== ' + rel);
  for (const [l, s] of out) console.log('  ' + l + ' ' + s.slice(0, 150));
}

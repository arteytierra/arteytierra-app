# -*- coding: utf-8 -*-
"""Cuanta prosa traducible lleva magnitudes adentro.

Es la pregunta que decide el diseno. acequia no falla estrellandose:
falla imprimiendo un numero plausible y equivocado. Un texto con
«1.418,4 mm» adentro, pasado por un traductor, puede volver como
«1,418.4 mm» o «1.418.4 mm»: mil veces mas, y nadie que lea castellano
lo va a ver nunca.
"""
import io
import os
import re
import sys
import collections

RAIZ = sys.argv[1]
BLOQUE = re.compile(r'/\*.*?\*/', re.S)
LINEA = re.compile(r'(?<![:/])//[^\n]*')
LIT = re.compile(
    r"'((?:[^'\\\n]|\\.)*)'"
    r'|"((?:[^"\\\n]|\\.)*)"'
    r'|`((?:[^`\\]|\\.)*)`', re.S)
TW = re.compile(r'\b(flex|grid|text-|bg-|px-|py-|mt-|mb-|rounded|border'
                r'|hover:|sm:|md:|lg:|absolute|relative|w-\d|h-\d|gap-)')
ACENTO = re.compile(u'[áéíóúñ¿¡'
                    u'ÁÉÍÓÚÑ]')
FUNC = re.compile(r'\b(de|la|el|que|los|las|un|una|con|por|para|del)\b')

# Una magnitud: decimal con coma, miles con punto, o entero con unidad.
DECIMAL = re.compile(r'\d+,\d')
MILES = re.compile(r'\d\.\d{3}\b')
UNIDAD = re.compile(r'\d+(?:[.,]\d+)?\s?(?:mm|cm|m\b|km|ha\b|%|kg|t\b|L\b'
                    r'|m3|m³|°C|US\$|hab)')
# Interpolacion: el numero ya viene del codigo, no del texto.
INTERP = re.compile(r'\$\{')


def prosa(t):
    if len(t) < 25 or t.count(' ') < 3:
        return False
    if TW.search(t) or t.startswith('http') or t.startswith('/'):
        return False
    return bool(ACENTO.search(t) or FUNC.search(t))


c = collections.Counter()
peor = []
for base, dirs, files in os.walk(RAIZ):
    dirs[:] = [d for d in dirs
               if d not in ('node_modules', '.next', '.git', 'dist')]
    for f in files:
        if not f.endswith(('.ts', '.tsx')):
            continue
        p = os.path.join(base, f)
        rel = os.path.relpath(p, RAIZ).replace(os.sep, '/')
        if '/tests/' in rel or rel.startswith('tests/'):
            continue
        s = sin = io.open(p, encoding='utf-8', errors='replace').read()
        s = LINEA.sub(' ', BLOQUE.sub(' ', s))
        for m in LIT.finditer(s):
            t = m.group(1) or m.group(2) or m.group(3) or ''
            if not prosa(t):
                continue
            c['literales'] += 1
            c['caracteres'] += len(t)
            dur = bool(DECIMAL.search(t) or MILES.search(t)
                       or UNIDAD.search(t))
            itp = bool(INTERP.search(t))
            if dur:
                c['con magnitud escrita a mano'] += 1
                c['car con magnitud'] += len(t)
                if len(t) > 400:
                    peor.append((len(t), rel, t))
            if itp:
                c['con interpolacion ${}'] += 1
            if dur and not itp:
                c['magnitud literal y sin interpolar'] += 1

print('=== magnitudes adentro de la prosa, en %s ===' % RAIZ)
tot = c['literales']
for k in ('literales', 'caracteres', 'con magnitud escrita a mano',
          'car con magnitud', 'con interpolacion ${}',
          'magnitud literal y sin interpolar'):
    v = c[k]
    if k.startswith('car'):
        print('%-36s %8d' % (k, v))
    else:
        print('%-36s %8d  (%.1f %% de los literales)'
              % (k, v, 100.0 * v / tot))
print()
print('=== los 5 parrafos mas largos con magnitudes adentro ===')
peor.sort(reverse=True)
for n, rel, t in peor[:5]:
    print('--- %d car  %s' % (n, rel))
    mm = DECIMAL.findall(t) + MILES.findall(t) + UNIDAD.findall(t)
    print('    magnitudes: %s' % ', '.join(mm[:14]))

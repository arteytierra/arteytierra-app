# -*- coding: utf-8 -*-
"""Prosa que VE el usuario, separada de la prosa que solo ven los que
tocan el codigo.

En este repo los comentarios son enormes y estan en castellano, pero
traducirlos no es parte del trabajo: no los lee nadie que use la app. El
numero que importa es el de los literales de cadena, y para contarlos hay
que sacar los comentarios primero, porque un apostrofo dentro de un
comentario abre una cadena falsa.
"""
import io
import os
import re
import sys
import collections

RAIZ = sys.argv[1]
SOLO = sys.argv[2] if len(sys.argv) > 2 else None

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


def sin_comentarios(s):
    """Saca comentarios. No es un parser: alcanza para contar."""
    s = BLOQUE.sub(' ', s)
    return LINEA.sub(' ', s)


def prosa(t):
    if len(t) < 25 or t.count(' ') < 3:
        return False
    if TW.search(t) or t.startswith('http') or t.startswith('/'):
        return False
    if t.startswith('M ') or t.startswith('m '):
        return False
    return bool(ACENTO.search(t) or FUNC.search(t))


def zona(rel):
    if '/tests/' in rel or rel.startswith('tests/'):
        return 'TESTS (fijan cadenas)'
    if rel.startswith('lib/'):
        return 'lib (contenido y motores)'
    if rel.startswith('components/'):
        return 'components (interfaz)'
    if rel.startswith('app/api/'):
        return 'app/api (servidor)'
    if rel.startswith('app/'):
        return 'app (paginas)'
    return 'otros'


tot = collections.Counter()
arch = collections.Counter()
nlit = collections.Counter()
for base, dirs, files in os.walk(RAIZ):
    dirs[:] = [d for d in dirs
               if d not in ('node_modules', '.next', '.git', 'dist')]
    for f in files:
        if not f.endswith(('.ts', '.tsx')):
            continue
        p = os.path.join(base, f)
        rel = os.path.relpath(p, RAIZ).replace(os.sep, '/')
        s = sin_comentarios(
            io.open(p, encoding='utf-8', errors='replace').read())
        n = c = 0
        for m in LIT.finditer(s):
            t = m.group(1) or m.group(2) or m.group(3) or ''
            if prosa(t):
                n += len(t)
                c += 1
        if n:
            arch[rel] = n
            nlit[rel] = c
            tot[zona(rel)] += n

print('=== prosa VISIBLE (sin comentarios) en %s ===' % RAIZ)
for k, v in tot.most_common():
    print('%-27s %9d car  (~%6d palabras)' % (k, v, v / 6))
print('%-27s %9d car  (~%6d palabras)' % ('TOTAL', sum(tot.values()),
                                          sum(tot.values()) / 6))
print('literales de prosa: %d' % sum(nlit.values()))
print()
print('=== los 25 archivos con mas prosa visible ===')
for k, v in arch.most_common(25):
    print('%8d car  %4d literales  %s' % (v, nlit[k], k))

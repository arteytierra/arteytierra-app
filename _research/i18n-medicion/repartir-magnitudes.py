# -*- coding: utf-8 -*-
"""Los 788 literales con magnitud escrita a mano, repartidos por fase.

La pregunta que decide el alcance de la fase 1: sacar una magnitud de la
prosa sirve para que un traductor no la toque. Si esa prosa no se va a
traducir nunca -el contenido territorial de la fase 4 se declara en
castellano-, el refactor no protege de nada y mueve 260 fichas.
"""
import io
import os
import re
import sys
import collections

RAIZ = sys.argv[1] if len(sys.argv) > 1 else 'C:/Arte y Tierra/0. Claude/apps/terreno'
BLOQUE = re.compile(r'/\*.*?\*/', re.S)
LINEA = re.compile(r'(?<![:/])//[^\n]*')
LIT = re.compile(
    r"'((?:[^'\\\n]|\\.)*)'"
    r'|"((?:[^"\\\n]|\\.)*)"'
    r'|`((?:[^`\\]|\\.)*)`', re.S)
TW = re.compile(r'\b(flex|grid|text-|bg-|px-|py-|mt-|mb-|rounded|border'
                r'|hover:|sm:|md:|lg:|absolute|relative|w-\d|h-\d|gap-)')
ACENTO = re.compile(u'[\u00e1\u00e9\u00ed\u00f3\u00fa\u00f1\u00bf\u00a1'
                    u'\u00c1\u00c9\u00cd\u00d3\u00da\u00d1]')
FUNC = re.compile(r'\b(de|la|el|que|los|las|un|una|con|por|para|del)\b')
DECIMAL = re.compile(r'\d+,\d')
MILES = re.compile(r'\d\.\d{3}\b')
UNIDAD = re.compile(r'\d+(?:[.,]\d+)?\s?(?:mm|cm|m\b|km|ha\b|%|kg|t\b|L\b'
                    r'|m3|m\u00b3|\u00b0C|US\$|hab)')
INTERP = re.compile(r'\$\{')
TERRITORIO = re.compile(
    r'^lib/(biomasRegionales|practicasHistoricas|saberesTerritoriales'
    r'|pueblosOriginarios|censoIndigena|forrajeMedido|ecorregiones'
    r'|biomasGlobales)')


def prosa(t):
    if len(t) < 25 or t.count(' ') < 3:
        return False
    if TW.search(t) or t.startswith('http') or t.startswith('/'):
        return False
    return bool(ACENTO.search(t) or FUNC.search(t))


def fase(rel):
    if rel.startswith('components/') or rel.startswith('app/'):
        return 'FASE 2 cascara (interfaz y paginas)'
    if TERRITORIO.match(rel):
        return 'FASE 4 contenido territorial'
    if rel.startswith('lib/'):
        return 'FASE 3 motores, informe y guia'
    return 'FASE 2 cascara (interfaz y paginas)'


lit = collections.Counter()
car = collections.Counter()
arch = collections.Counter()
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
        s = io.open(p, encoding='utf-8', errors='replace').read()
        s = LINEA.sub(' ', BLOQUE.sub(' ', s))
        for m in LIT.finditer(s):
            t = m.group(1) or m.group(2) or m.group(3) or ''
            if not prosa(t):
                continue
            if not (DECIMAL.search(t) or MILES.search(t) or UNIDAD.search(t)):
                continue
            if INTERP.search(t):
                continue
            lit[fase(rel)] += 1
            car[fase(rel)] += len(t)
            arch[rel] += 1

print('=== los literales con magnitud a mano y SIN interpolar, por fase ===')
for k in sorted(lit):
    print('%-38s %5d literales  %8d car' % (k, lit[k], car[k]))
print('%-38s %5d literales  %8d car' % ('TOTAL', sum(lit.values()),
                                        sum(car.values())))
print()
print('=== archivos de la FASE 2 y 3 (los que se traducen completos) ===')
for k, v in sorted(arch.items(), key=lambda x: -x[1]):
    if fase(k) != 'FASE 4 contenido territorial':
        print('%4d  %s' % (v, k))

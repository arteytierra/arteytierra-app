# -*- coding: utf-8 -*-
"""Magnitudes escritas en la prosa que el codigo del mismo archivo ya conoce.

Es el subconjunto de los 788 literales que NO es un problema de traduccion
sino una duplicacion que ya puede estar mintiendo hoy: el numero esta dos
veces en el mismo archivo, una como constante y otra escrita a mano en un
texto. Si alguien cambia la constante, el texto queda diciendo lo viejo y
nada se pone rojo. Es la misma forma de fallar que la fase 0 encontro en
los precios de los cursos.

No incluye el contenido territorial (fase 4): ahi el numero ES el dato y
no tiene constante al lado.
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
TERRITORIO = re.compile(
    r'^lib/(biomasRegionales|practicasHistoricas|saberesTerritoriales'
    r'|pueblosOriginarios|censoIndigena|forrajeMedido|ecorregiones'
    r'|biomasGlobales)')
# Una magnitud con unidad: el numero y la unidad pegados o con un espacio.
CON_UNIDAD = re.compile(
    r'(\d+(?:[.,]\d+)?)\s?(mm/m|mm|cm|km|m\u00b3|m2|m\b|ha\b|%|kg|t\b|L\b|\u00b0C)')
NUM_EN_CODIGO = re.compile(r'(?<![\w.,\'"])(\d+(?:\.\d+)?)(?![\w.,])')
INTERP = re.compile(r'\$\{')


def prosa(t):
    if len(t) < 25 or t.count(' ') < 3:
        return False
    if TW.search(t) or t.startswith('http') or t.startswith('/'):
        return False
    return bool(ACENTO.search(t) or FUNC.search(t))


hallazgos = collections.defaultdict(list)
for base, dirs, files in os.walk(RAIZ):
    dirs[:] = [d for d in dirs
               if d not in ('node_modules', '.next', '.git', 'dist')]
    for f in sorted(files):
        if not f.endswith(('.ts', '.tsx')):
            continue
        p = os.path.join(base, f)
        rel = os.path.relpath(p, RAIZ).replace(os.sep, '/')
        if '/tests/' in rel or rel.startswith('tests/') or TERRITORIO.match(rel):
            continue
        s = io.open(p, encoding='utf-8', errors='replace').read()
        s = LINEA.sub(' ', BLOQUE.sub(' ', s))
        # El codigo sin ningun literal: ahi viven las constantes.
        codigo = LIT.sub(' ', s)
        numeros = set()
        for m in NUM_EN_CODIGO.finditer(codigo):
            v = m.group(1)
            numeros.add(v)
            if v.endswith('.0'):
                numeros.add(v[:-2])
        for m in LIT.finditer(s):
            t = m.group(1) or m.group(2) or m.group(3) or ''
            if not prosa(t) or INTERP.search(t):
                continue
            linea = s.count('\n', 0, m.start()) + 1
            for mm in CON_UNIDAD.finditer(t):
                crudo, unidad = mm.group(1), mm.group(2)
                # 0,8 en la prosa es 0.8 en el codigo.
                punto = crudo.replace(',', '.')
                if punto in numeros or (punto.endswith('.0')
                                        and punto[:-2] in numeros):
                    hallazgos[rel].append((linea, crudo + ' ' + unidad, t[:150]))

n = sum(len(v) for v in hallazgos.values())
print('=== magnitudes de la prosa que el mismo archivo ya tiene en codigo ===')
print('%d, en %d archivos\n' % (n, len(hallazgos)))
for rel in sorted(hallazgos, key=lambda r: -len(hallazgos[r])):
    print('#### %s  (%d)' % (rel, len(hallazgos[rel])))
    for linea, mag, t in hallazgos[rel]:
        print('  L%-5d [%-10s] %s' % (linea, mag, t.replace('\n', ' ')))
    print()

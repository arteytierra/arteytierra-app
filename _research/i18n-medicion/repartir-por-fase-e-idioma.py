# -*- coding: utf-8 -*-
"""Partir lib/ en contenido territorial y motores, para que las fases
del plan tengan numero.

El contenido territorial se elige por ECO_ID o por pais: ningun idioma
necesita todo. Los motores los lee cualquier proyecto del mundo, asi que
se traducen una vez y completos.
"""
import io
import os
import re
import collections

RAIZ = 'C:/Arte y Tierra/0. Claude/apps/terreno'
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

# Contenido elegido por territorio.
TERRITORIO = re.compile(
    r'^lib/(biomasRegionales|practicasHistoricas|saberesTerritoriales'
    r'|pueblosOriginarios|censoIndigena|forrajeMedido|ecorregiones'
    r'|biomasGlobales)')

# A que idioma le hace falta cada archivo de fichas, por donde cae el
# territorio. Un mismo archivo puede hacerle falta a dos.
IDIOMA = {
    'biomasRegionalesSudamerica': ['pt'],
    'biomasRegionalesAmerica': ['en'],
    'biomasRegionalesCanada': ['en', 'fr'],
    'biomasRegionalesAustralasia': ['en'],
    'biomasRegionalesIndomalaya': ['en'],
    'biomasRegionalesMedioOriente': ['en'],
    'biomasRegionalesEuropaUE': ['en', 'fr', 'pt'],
    'biomasRegionalesEuropa': ['en', 'fr'],
    'biomasRegionalesNorteAfrica': ['fr'],
    'biomasRegionalesAfrica': ['en', 'pt'],
}


def prosa(t):
    if len(t) < 25 or t.count(' ') < 3:
        return False
    if TW.search(t) or t.startswith('http') or t.startswith('/'):
        return False
    return bool(ACENTO.search(t) or FUNC.search(t))


def medir(p):
    s = io.open(p, encoding='utf-8', errors='replace').read()
    s = LINEA.sub(' ', BLOQUE.sub(' ', s))
    return sum(len(m.group(1) or m.group(2) or m.group(3) or '')
               for m in LIT.finditer(s)
               if prosa(m.group(1) or m.group(2) or m.group(3) or ''))


c = collections.Counter()
porid = collections.Counter()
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
        n = medir(p)
        if not n:
            continue
        if rel.startswith('components/') or rel.startswith('app/'):
            c['FASE 2 cascara (interfaz y paginas)'] += n
        elif TERRITORIO.match(rel):
            c['FASE 4 contenido territorial'] += n
            stem = rel[4:-3]
            for idi in IDIOMA.get(stem, []):
                porid[idi] += n
        elif rel.startswith('lib/'):
            c['FASE 3 motores, informe y guia'] += n
        else:
            c['FASE 2 cascara (interfaz y paginas)'] += n

print('=== prosa por fase (caracteres y palabras) ===')
t = 0
for k, v in sorted(c.items()):
    t += v
    print('%-38s %8d car  ~%6d pal  x3 = %7d pal'
          % (k, v, v / 6, 3 * v / 6))
print('%-38s %8d car  ~%6d pal' % ('TOTAL visible, sin tests', t, t / 6))
print()
print('=== fase 4: lo que le hace falta a CADA idioma ===')
print('(un archivo puede hacerle falta a dos: el total no suma el 100 %)')
for k, v in porid.most_common():
    print('  %s  %8d car  ~%6d palabras' % (k, v, v / 6))
print()
print('comparado con traducir las 260 fichas a los tres idiomas:')
print('  %d palabras contra %d' % (sum(porid.values()) / 6,
                                   3 * c['FASE 4 contenido territorial'] / 6))

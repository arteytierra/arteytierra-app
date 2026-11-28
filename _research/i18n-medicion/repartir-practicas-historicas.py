# -*- coding: utf-8 -*-
"""Repartir practicasHistoricas.ts por idioma.

Es el archivo mas grande del repo (339.739 caracteres de prosa visible) y
esta indexado por id de ficha, asi que se parte por territorio igual que
las fichas. Para saber que territorio es cada id hay que ir a buscar en
que archivo de biomasRegionales esta definido.
"""
import io
import os
import re
import collections

LIB = 'C:/Arte y Tierra/0. Claude/apps/terreno/lib'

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
    'biomasRegionales': [],          # el global, le hace falta a los tres
}

# id de ficha -> archivo que la define
duenio = {}
for f in os.listdir(LIB):
    if not f.startswith('biomasRegionales') or not f.endswith('.ts'):
        continue
    stem = f[:-3]
    s = io.open(os.path.join(LIB, f), encoding='utf-8',
                errors='replace').read()
    for m in re.finditer(r"^    id: '([^']+)'", s, re.M):
        duenio[m.group(1)] = stem

print('fichas con dueno: %d' % len(duenio))

# El bloque de cada clave de PRACTICAS_POR_FICHA: desde la clave hasta la
# siguiente clave al mismo nivel de indentacion.
s = io.open(os.path.join(LIB, 'practicasHistoricas.ts'), encoding='utf-8',
            errors='replace').read()
ini = s.index('PRACTICAS_POR_FICHA')
cuerpo = s[ini:]
claves = [(m.start(), m.group(1))
          for m in re.finditer(r"^  ([a-z_0-9]+):", cuerpo, re.M)]
print('claves en PRACTICAS_POR_FICHA: %d' % len(claves))

porid = collections.Counter()
sin = collections.Counter()
tot = 0
for i, (pos, k) in enumerate(claves):
    fin = claves[i + 1][0] if i + 1 < len(claves) else len(cuerpo)
    n = fin - pos
    tot += n
    d = duenio.get(k)
    if d is None:
        sin[k] = n
        continue
    for idi in IDIOMA.get(d, []):
        porid[idi] += n

print()
print('=== practicasHistoricas repartido (caracteres de bloque) ===')
print('total del Record: %d' % tot)
for k, v in porid.most_common():
    print('  %s  %8d car de bloque' % (k, v))
print('sin dueno (%d claves): %d car' % (len(sin), sum(sin.values())))
if sin:
    print('  ejemplos: %s' % ', '.join(list(sin)[:10]))

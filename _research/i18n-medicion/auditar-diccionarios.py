# -*- coding: utf-8 -*-
"""Compara los juegos de claves de los diccionarios de apps/web/lib/i18n.

El castellano es la referencia: lo que esta en es.ts y no esta en otro idioma
es una traduccion que falta, y al reves es una clave huerfana.
"""
import io
import os
import re
import sys

RAIZ = sys.argv[1] if len(sys.argv) > 1 else 'C:/Arte y Tierra/0. Claude'
DIR = os.path.join(RAIZ, 'apps', 'web', 'lib', 'i18n', 'dictionaries')
IDIOMAS = ['es', 'en', 'fr', 'pt']

ABRE = re.compile(r"^(\s*)([a-zA-Z_][\w]*)\s*:\s*\{\s*$")
HOJA = re.compile(r"^(\s*)([a-zA-Z_][\w]*)\s*:\s*(.+?),?\s*$")
CIERRA = re.compile(r"^(\s*)\}")


def claves(ruta):
    """Devuelve {ruta.con.puntos: valor} recorriendo por indentacion."""
    fuera = {}
    pila = []
    for linea in io.open(ruta, encoding='utf-8'):
        if not linea.strip() or linea.lstrip().startswith('//'):
            continue
        m = ABRE.match(linea.rstrip('\n'))
        if m:
            ind = len(m.group(1))
            while pila and pila[-1][0] >= ind:
                pila.pop()
            pila.append((ind, m.group(2)))
            continue
        m = CIERRA.match(linea)
        if m:
            ind = len(m.group(1))
            while pila and pila[-1][0] >= ind:
                pila.pop()
            continue
        m = HOJA.match(linea.rstrip('\n'))
        if m:
            ind = len(m.group(1))
            vivos = [n for (i, n) in pila if i < ind]
            fuera['.'.join(vivos + [m.group(2)])] = m.group(3).rstrip(',')
    return fuera


juegos = {}
for idioma in IDIOMAS:
    ruta = os.path.join(DIR, idioma + '.ts')
    juegos[idioma] = claves(ruta)
    print('%s: %d claves' % (idioma, len(juegos[idioma])))

ref = juegos['es']
print('')
for idioma in IDIOMAS[1:]:
    faltan = sorted(set(ref) - set(juegos[idioma]))
    sobran = sorted(set(juegos[idioma]) - set(ref))
    print('--- %s ---' % idioma)
    print('  faltan %d: %s' % (len(faltan), ', '.join(faltan) or '(ninguna)'))
    print('  sobran %d: %s' % (len(sobran), ', '.join(sobran) or '(ninguna)'))
    # Una clave traducida que quedo identica al castellano suele ser un olvido.
    iguales = sorted(k for k in set(ref) & set(juegos[idioma])
                     if ref[k] == juegos[idioma][k] and len(ref[k]) > 6)
    print('  identicas al castellano %d: %s'
          % (len(iguales), ', '.join(iguales) or '(ninguna)'))

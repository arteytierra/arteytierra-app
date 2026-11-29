# -*- coding: utf-8 -*-
"""Cuanta prosa castellana hay en la cascara de acequia (fase 2).

La leccion de la fase 1: medir antes de prometer. El plan dice ~8.600
palabras de interfaz; aca se cuenta donde estan, para saber si es una
tarea o son varias.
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
# Texto JSX suelto: >Hola que tal< entre etiquetas.
#
# Este patron se equivoco dos veces, una para cada lado, y la historia
# importa porque de el sale el presupuesto.
#
# Primero fue codicioso y cruzaba lineas, asi que un generico de TypeScript
# -useState<Foo>(null)- dejaba un >...< que arrancaba como texto y se tragaba
# bloques enteros de declaraciones: contaba de mas.
#
# Despues se le prohibieron los saltos de linea. Eso arreglo los genericos, y
# de paso dejo de contar la prosa larga, porque el formateador parte las
# oraciones en varias lineas: contaba de menos, y justo las oraciones mas
# caras -las notas de metodo, las citas de fuente, las advertencias-. En
# ContextoPanel.tsx veia 78 palabras de texto JSX donde hay 906.
#
# Lo que distingue el codigo del texto no es el salto de linea: es el punto y
# coma y el signo igual. Asi que el patron vuelve a cruzar lineas, pero NO
# codicioso -se queda con el tramo mas corto- y lo filtra CODIGO.
JSX = re.compile(r'>([^<>{}]{4,}?)<', re.S)
# Lo que delata al codigo ahora que el patron cruza lineas: un tramo
# que abre o cierra un parentesis de JSX, o que trae un operador
# logico. Sin esto entran 949 palabras de ') : (' y '0 && ('. El '?'
# final y los dos puntos iniciales NO van en la lista: son
# puntuacion castellana -'Tu pais no esta en la lista?'-.
CODIGO = re.compile(r'[;=]|\)\s*$|^\s*\(|&&|\|\||=>|^\s*\)|\(\s*$')

# Lo que sigue sin contarse, a proposito:
#
# - La prosa con una interpolacion en el medio -{dato}-, porque las llaves
#   cortan el tramo. Es la misma razon por la que el guardia de cobertura
#   pide que la oracion sea un literal entero.
# - Las palabras sueltas capitalizadas: Bajo, Severo, Exportar. Contarlas
#   seria peor: en esta app son 6.367 apariciones y la enorme mayoria son
#   nombres propios -Kaqchikel, Mapuche, Valparaiso- que no se traducen. Un
#   medidor no sabe distinguir un rotulo de un nombre de pueblo.


def prosa(t):
    t = t.strip()
    if len(t) < 4:
        return False
    if TW.search(t) or t.startswith('http') or t.startswith('/'):
        return False
    if re.match(r'^[a-z0-9_.\-]+$', t):      # ids, claves, slugs
        return False
    return bool(ACENTO.search(t) or FUNC.search(t) or ' ' in t)


def palabras(t):
    return len([w for w in re.split(r'\s+', t.strip()) if w])


def grupo(rel):
    if rel.startswith('app/'):
        p = rel.split('/')
        return 'app/' + (p[1] if len(p) > 2 else p[1].replace('.tsx', ''))
    return rel


pal = collections.Counter()
lit = collections.Counter()
total_pal = 0
total_lit = 0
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
        if not (rel.startswith('components/') or rel.startswith('app/')
                or rel.startswith('hooks/')):
            continue
        s = io.open(p, encoding='utf-8', errors='replace').read()
        # Los comentarios se borran dejando los saltos de linea donde
        # estaban: si se colapsan a un espacio, dos textos JSX separados
        # por un comentario se leen como uno solo.
        s = LINEA.sub(lambda m: ' ' * len(m.group(0)),
                      BLOQUE.sub(
                          lambda m: re.sub(r'[^\n]', ' ', m.group(0)), s))
        vistos = 0
        pw = 0
        for m in LIT.finditer(s):
            t = m.group(1) or m.group(2) or m.group(3) or ''
            if prosa(t):
                vistos += 1
                pw += palabras(t)
        for m in JSX.finditer(s):
            t = ' '.join(m.group(1).split())
            if prosa(t) and not CODIGO.search(t):
                vistos += 1
                pw += palabras(t)
        if vistos:
            g = grupo(rel)
            lit[g] += vistos
            pal[g] += pw
            total_lit += vistos
            total_pal += pw

print('TOTAL: %d literales, %d palabras' % (total_lit, total_pal))
print('')
print('%-52s %7s %8s' % ('donde', 'lits', 'palabras'))
acum = 0
for g, n in pal.most_common():
    acum += n
    print('%-52s %7d %8d  %5.1f%%' % (g, lit[g], n, 100.0 * acum / total_pal))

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

RAIZ = sys.argv[1] if len(sys.argv) > 1 else 'C:/Arte y Tierra/0. Claude/.claude/worktrees/arranque-acequia-bb4563/apps/terreno'

# La lista de pantallas declaradas traducidas, leida del guardia: es la unica
# fuente de eso y copiarla aca seria la falla por duplicacion. Lo que FALTA es
# el total menos esos archivos, y se cuenta por archivo y no por grupo: un
# grupo de `app/` junta varias paginas y puede tener una traducida y otra no
# -`app/cuenta` tiene las dos-, asi que restar grupos enteros miente para los
# dos lados.
GUARDIA = os.path.join(RAIZ, 'tests/unit/estetica/textos.test.ts')


def declarados():
    try:
        s = io.open(GUARDIA, encoding='utf-8').read()
    except IOError:
        return None
    i = s.index('const TRADUCIDOS = [')
    return set(re.findall(r"^\s*'([^']+)',", s[i:s.index('\n];', i)], re.M))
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
#
# Y la tercera vez fue la clase negada [^<>{}], que descartaba el nodo entero
# si tenia una interpolacion adentro. Estaba escrito abajo como limite
# conocido, en la lista de "lo que sigue sin contarse a proposito", y ahi
# estuvo mal: no era una palabra suelta, eran 7.133 palabras, el 26 % de la
# cascara. En un panel que dice "son {n} personas, el {p} % de las {m} que
# viven ahi" NO hay ninguna oracion sin marca, asi que de ContextoPanel.tsx
# veia 1.118 palabras donde hay 2.499.
#
# Peor: el error se curaba solo al traducir, y eso lo escondio dos veces. Una
# oracion partida en nodos JSX con un {dato} en el medio es invisible; la
# misma oracion vuelta t('... {dato} ...') es un literal, y los literales si
# se cuentan. Asi que cada rebanada traducida "subia" el total -la 2d-1 de
# 26.835 a 27.062, la 2d-2 a 27.485- y eso se leyo como que traducir
# recuperaba prosa que el medidor no veia. La direccion era correcta y la
# explicacion no: no subia el piso, se curaba la ceguera, y solo en los
# archivos tocados. El control es que los cuatro archivos ya traducidos miden
# +0, +0, +3 y +4 con el patron nuevo, y los 128 que faltan, +7.133.
#
# Ahora el nodo se acepta con grupos {...} adentro -que es toda interpolacion
# que no abre otro JSX- y cada grupo se reemplaza por un espacio antes de
# contar. Lo que lleva JSX anidado adentro de la llave sigue afuera, porque
# ahi el nodo de adentro se mide por su cuenta.
#
# Y la cuarta vez fue la anidacion de esas llaves, que admitia un nivel solo:
# `\{[^{}]*\}`. Una interpolacion con un literal de plantilla adentro
# -{xs.map(x => `${x.a} ${x.b}`)}- lleva llaves propias, asi que el rango no
# podia cruzarla, partia la oracion en pedazos y los pedazos se caian por el
# filtro de CODIGO. Es EL MISMO error que la 2d-31 encontro en el guardia, y
# esta es la segunda vez que el mismo criterio escrito en dos archivos se
# corrige en uno y sigue mal en el otro -la primera fue al reves, la 2d-3 lo
# arreglo aca y no alla-.
#
# La anidacion va SIN angulos adentro, y eso importa: con el `<` permitido,
# una interpolacion que abre otro JSX -{cond && <p>Texto</p>}- entra en el
# rango, un nodo de afuera se la come entera y el borrado de marcas se lleva
# el texto de adentro. Medido: con angulos el medidor pierde 889 palabras de
# prosa de verdad y gana 514; sin angulos pierde 75 y gana 454. Y en el
# guardia el mismo agujero escondia siete oraciones de CutFillPanel.tsx.
JSX = re.compile(r'>((?:[^<>{}]|\{(?:[^<>{}]|\{[^<>{}]*\})*\})+)<', re.S)
# Cada interpolacion, borrada antes de contar palabras: el dato no se traduce.
MARCA = re.compile(r'\{(?:[^<>{}]|\{[^<>{}]*\})*\}')
# Lo que delata al codigo ahora que el patron cruza lineas: un tramo
# que abre o cierra un parentesis de JSX, o que trae un operador
# logico. Sin esto entran 949 palabras de ') : (' y '0 && ('. El '?'
# final y los dos puntos iniciales NO van en la lista: son
# puntuacion castellana -'Tu pais no esta en la lista?'-.
CODIGO = re.compile(r'[;=]|\)\s*$|^\s*\(|&&|\|\||=>|^\s*\)|\(\s*$')

# Lo que sigue sin contarse, a proposito:
#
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
por_archivo = {}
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
            t = ' '.join(MARCA.sub(' ', m.group(1)).split())
            if prosa(t) and not CODIGO.search(t):
                vistos += 1
                pw += palabras(t)
        if vistos:
            g = grupo(rel)
            lit[g] += vistos
            pal[g] += pw
            total_lit += vistos
            total_pal += pw
            por_archivo[rel] = pw

print('TOTAL: %d literales, %d palabras' % (total_lit, total_pal))
hechos = declarados()
if hechos is not None:
    falta = {r: n for r, n in por_archivo.items() if r not in hechos}
    print('FALTA: %d palabras en %d archivos (lo demas esta declarado)'
          % (sum(falta.values()), len(falta)))
print('')
print('%-52s %7s %8s' % ('donde', 'lits', 'palabras'))
acum = 0
for g, n in pal.most_common():
    acum += n
    print('%-52s %7d %8d  %5.1f%%' % (g, lit[g], n, 100.0 * acum / total_pal))

print('')
print('---- LO QUE FALTA, POR ARCHIVO')
for r,n in sorted(falta.items(), key=lambda x:-x[1]): print('%5d  %s'%(n,r))

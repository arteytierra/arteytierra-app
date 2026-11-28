# -*- coding: utf-8 -*-
"""Busca la deriva entre las páginas de `apps/web` traducidas y el castellano.

El método es el único que funciona cuando hay dos mil líneas de prosa por
idioma y nadie tiene tiempo de leerlas: los datos duros —importes, cantidades,
plazos, años— se extraen de cada página y se comparan contra la fuente
castellana equivalente. Si el inglés nombra un número que el castellano ya no
nombra, eso es deriva: alguien cambió el castellano y la traducción quedó
diciendo otra cosa. Nadie que lea castellano lo va a ver nunca.

Para las fichas de curso cuya página castellana ya es una cáscara que lee
`lib/courses/data.ts`, la fuente de comparación es el bloque de ese curso en el
catálogo, no la página.

Lo que encontró el 28/11/2026, antes de arreglarlo: la ficha de Gírgolas
cobrando $60.000 por módulo y $150.000 el ciclo, con conversión fija a dólares
y euros en la francesa, cuando el catálogo dice «Consultanos»; un tercer
producto de asesoría de USD 40 por sesión que no existe en castellano; y
«Nosotros» en inglés anunciando +10.000 personas formadas donde el castellano
dice +500.

Uso:
    python -I auditar-deriva-paginas.py "C:/Arte y Tierra/0. Claude"
    python -I auditar-deriva-paginas.py --contexto <archivo> 60000,150000
"""
import io
import os
import re
import sys

PAGINAS = [
    'page.tsx',
    'arte-y-tierra/page.tsx',
    'asesorias/page.tsx',
    'becas/page.tsx',
    'biocosmetica/page.tsx',
    'blog/page.tsx',
    'contacto/page.tsx',
    'cursos/page.tsx',
    'diseno/page.tsx',
    'ebooks/page.tsx',
    'hospedaje/page.tsx',
    'nosotros/page.tsx',
    'proyectos/page.tsx',
    'tay-pichin/page.tsx',
    'tienda/page.tsx',
    'cursos/alquimia-natural/page.tsx',
    'cursos/bioarquitectura/page.tsx',
    'cursos/cultivo-girgolas/page.tsx',
    'cursos/inmersion-viva/page.tsx',
    'cursos/mi-tierra-mi-casa/page.tsx',
]

NUM = re.compile(r"\d[\d.,]*")

# Las clases de tailwind son números y no son datos. Se filtran por el prefijo
# que las precede, porque `className` con template literal no se puede sacar
# con una expresión regular sola.
SOLO_TAILWIND = re.compile(
    r"(?:^|[\s\"'`])(?:w|h|p|m|px|py|pt|pb|pl|pr|mx|my|mt|mb|ml|mr|gap|top|left"
    r"|right|bottom|text|leading|rounded|border|z|grid-cols|col-span|max-w"
    r"|min-h|max-h|inset|opacity|duration|delay|translate|scale|basis|flex"
    r"|aspect|tracking|space|size|order|ring|blur|brightness)-")

# Los que aparecen en cualquier grilla y no distinguen nada.
RUIDO = frozenset(('', '0', '1', '2', '3', '4', '100'))


def desnudar(fuente):
    """Saca comentarios, clases, rutas de imagen, enlaces y svg."""
    fuente = re.sub(r"/\*.*?\*/", ' ', fuente, flags=re.S)
    fuente = re.sub(r"(?<![:\w])//[^\n]*", ' ', fuente)
    for atributo in ('className', 'sizes', 'src', 'href'):
        fuente = re.sub(r"%s=\{?[\"'`][^\"'`]*[\"'`]\}?" % atributo, ' ', fuente)
    fuente = re.sub(r"<path[^>]*>", ' ', fuente)
    fuente = re.sub(r"viewBox=[\"'][^\"']*[\"']", ' ', fuente)
    return fuente


def normalizar(texto):
    """2.000.000 y 2,000,000 valen igual; 1.5 y 1,5 también."""
    t = texto.rstrip('.,')
    if re.match(r"^\d{1,3}(?:[.,]\d{3})+$", t):
        return t.replace('.', '').replace(',', '')
    return t.replace(',', '.')


def numeros(fuente):
    """Los números que quedan después de desnudar, con su posición."""
    limpio = desnudar(fuente)
    for m in NUM.finditer(limpio):
        crudo = m.group(0)
        antes = limpio[max(0, m.start() - 12):m.start()]
        if SOLO_TAILWIND.search(antes + crudo):
            continue
        n = normalizar(crudo)
        if n in RUIDO:
            continue
        try:
            float(n)
        except ValueError:
            continue
        yield n, m.start(), m.end(), limpio


def hechos(fuente):
    return set(n for n, _i, _j, _s in numeros(fuente))


def leer(ruta):
    return io.open(ruta, encoding='utf-8').read() if os.path.exists(ruta) else None


def bloque_de_curso(data_ts, slug):
    """El bloque de `data.ts` de un curso, de su llave de apertura al cierre."""
    fuente = io.open(data_ts, encoding='utf-8').read()
    m = re.search(r"^  '?%s'?: \{$" % re.escape(slug), fuente, re.M)
    if not m:
        return None
    i, nivel = m.end(), 1
    while i < len(fuente) and nivel > 0:
        if fuente[i] == '{':
            nivel += 1
        elif fuente[i] == '}':
            nivel -= 1
        i += 1
    return fuente[m.start():i]


def contexto(ruta, buscados):
    """Dónde aparece cada número, para poder juzgarlo en vez de adivinar."""
    fuente = io.open(ruta, encoding='utf-8').read()
    for n, i, j, limpio in numeros(fuente):
        if n not in buscados:
            continue
        ctx = limpio[max(0, i - 90):j + 60]
        print('%-10s | %s' % (n, re.sub(r'\s+', ' ', ctx)))


def auditar(raiz):
    app = os.path.join(raiz, 'apps', 'web', 'app')
    data_ts = os.path.join(raiz, 'apps', 'web', 'lib', 'courses', 'data.ts')
    lee_catalogo = re.compile(r"courses/data")

    print('deriva entre el castellano de hoy y las paginas traducidas')
    print('=' * 70)
    total = 0
    for pag in PAGINAS:
        es = leer(os.path.join(app, pag))
        if es is None:
            print('%-42s (no existe en castellano)' % pag)
            continue
        fuente = 'pagina es'
        if lee_catalogo.search(es) and pag.startswith('cursos/'):
            bloque = bloque_de_curso(data_ts, pag.split('/')[1])
            if bloque:
                es, fuente = bloque, 'data.ts[%s]' % pag.split('/')[1]
        hes = hechos(es)
        print('%-42s [%s]' % (pag, fuente))
        for loc in ('en', 'fr', 'pt'):
            otra = leer(os.path.join(app, loc, pag))
            if otra is None:
                continue
            if lee_catalogo.search(otra):
                print('   %s: lee del catalogo' % loc)
                continue
            huerfanos = sorted(hechos(otra) - hes, key=lambda x: -float(x))
            total += len(huerfanos)
            print('   %s: %d numeros propios%s'
                  % (loc, len(huerfanos),
                     (' -> ' + ', '.join(huerfanos[:14])) if huerfanos else ''))
    print('=' * 70)
    print('numeros que la traduccion dice y el castellano de hoy no: %d' % total)
    print('Ojo: no todos son deriva. Un degradado CSS tiene numeros y una ficha')
    print('puede repetir legitimamente una cifra del sitio. Para juzgar cada uno:')
    print('    python -I %s --contexto <archivo> <numeros>'
          % os.path.basename(__file__))


if __name__ == '__main__':
    if len(sys.argv) > 1 and sys.argv[1] == '--contexto':
        contexto(sys.argv[2], set(sys.argv[3].split(',')))
    else:
        auditar(sys.argv[1] if len(sys.argv) > 1 else 'C:/Arte y Tierra/0. Claude')

# -*- coding: utf-8 -*-
"""Un punto que esta ADENTRO de cada parche de una ecorregion.

    python -I -X utf8 punto-interior.py 690 4

El centro geometrico de un parche no esta necesariamente adentro, y en una
ecorregion de piso altitudinal casi nunca lo esta: el parche es un anillo
alrededor de la alta montana y su centro cae en el hoyo, que es otra
ecorregion. Medido el 21/12/2026: el centro del parche ruso del 690 devuelve
749 (pradera alpina del Altai, bioma 10) y dos de los cuatro parches grandes
del 709 devuelven 740 y 767.

Toma el geojson que deja resolve-area-por-parche.py, reconstruye los parches
(cada anillo viene como parte propia y los hoyos se reconocen por la
orientacion), y para cada uno de los N mayores devuelve el punto de una grilla
que maximiza la distancia al contorno, descartando los hoyos.

La distancia al borde se aproxima por la distancia al vertice mas cercano del
contorno, que la sobreestima donde los vertices estan separados; alcanza para
elegir un punto bien adentro, que es lo unico que se le pide.
"""
import io
import json
import math
import os
import sys

# Mismo nombre y mismo directorio que usa resolve-area-por-parche.py: se
# corre parado en esta carpeta, despues de aquel.
BASE = 'eco_%s_geom.json'
GRILLA = 140


def area_firmada(anillo):
    s = 0.0
    for i in range(len(anillo) - 1):
        x1, y1 = anillo[i]
        x2, y2 = anillo[i + 1]
        s += x1 * y2 - x2 * y1
    return s / 2


def km2(anillo):
    lat = sum(p[1] for p in anillo) / len(anillo)
    g = 111.32
    return abs(area_firmada(anillo)) * g * g * math.cos(math.radians(lat))


def adentro(x, y, anillo):
    dentro = False
    n = len(anillo)
    j = n - 1
    for i in range(n):
        xi, yi = anillo[i]
        xj, yj = anillo[j]
        if ((yi > y) != (yj > y)) and \
           (x < (xj - xi) * (y - yi) / (yj - yi + 1e-18) + xi):
            dentro = not dentro
        j = i
    return dentro


def main(eco, cuantos):
    if not os.path.exists(BASE % eco):
        raise SystemExit('falta %s: corre antes resolve-area-por-parche.py %s'
                         % (BASE % eco, eco))
    d = json.load(io.open(BASE % eco, encoding='utf-8'))
    anillos = []
    for f in d['features']:
        g = f['geometry']
        partes = (g['coordinates'] if g['type'] == 'Polygon'
                  else [p for mp in g['coordinates'] for p in mp])
        for a in partes:
            if len(a) > 3:
                anillos.append(a)
    # La orientacion de los exteriores la marca el anillo mas grande: en este
    # dataset vienen en sentido horario, asi que suponer positivo mide hoyos.
    signo = 1.0 if area_firmada(max(anillos, key=lambda a: abs(
        area_firmada(a)))) >= 0 else -1.0
    positivos = [a for a in anillos if area_firmada(a) * signo > 0]
    negativos = [a for a in anillos if area_firmada(a) * signo <= 0]
    print('%d anillos: %d parches, %d hoyos' % (len(anillos), len(positivos),
                                                len(negativos)))
    positivos.sort(key=km2, reverse=True)

    for k, ext in enumerate(positivos[:int(cuantos)]):
        xs = [p[0] for p in ext]
        ys = [p[1] for p in ext]
        hoyos = [h for h in negativos if adentro(h[0][0], h[0][1], ext)]
        mejor, mejor_d = None, -1.0
        for i in range(GRILLA):
            x = min(xs) + (max(xs) - min(xs)) * (i + 0.5) / GRILLA
            for j in range(GRILLA):
                y = min(ys) + (max(ys) - min(ys)) * (j + 0.5) / GRILLA
                if not adentro(x, y, ext):
                    continue
                if any(adentro(x, y, h) for h in hoyos):
                    continue
                dmin = min((x - px) ** 2 + (y - py) ** 2 for px, py in ext)
                if dmin > mejor_d:
                    mejor, mejor_d = (x, y), dmin
        if mejor is None:
            print('parche %d: %.0f km2 — ningun punto de la grilla cayo dentro'
                  % (k + 1, km2(ext)))
            continue
        print('parche %d: %7.0f km2  punto interior  %.4f E  %.4f N  '
              '(a ~%.0f km del vertice mas cercano, %d hoyos)'
              % (k + 1, km2(ext), mejor[0], mejor[1],
                 math.sqrt(mejor_d) * 111.32 *
                 math.cos(math.radians(mejor[1])), len(hoyos)))


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else 3)

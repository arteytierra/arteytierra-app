# -*- coding: utf-8 -*-
"""A que ecorregion de RESOLVE pertenece un punto, sin falsos negativos.

    python -I resolve-punto.py -15.00 23.05
    python -I resolve-punto.py -15.00 23.05 "Barotse centro"

EL SERVICIO DEVUELVE SUS ERRORES CON HTTP 200. Cuando limita por exceso de
consultas contesta {"error": {"code": 429, "message": "Unable to perform
query. Too many requests."}} y el codigo HTTP sigue siendo 200, asi que leer
la respuesta con un "features or lista vacia" convierte el fallo
del servidor
en "este punto no cae en ninguna ecorregion". Es un falso negativo silencioso
y del lado peligroso: el relevamiento concluye que un lugar esta fuera del
poligono cuando nadie lo midio.

El 17/12/2026, relevando el ECO_ID 76, ocho de veintiun coordenadas salieron
como "sin poligono" y al reintentarlas con espera dieron las ocho una
ecorregion: Mongu el 64, Liuwa Plain el 76, Senanga el 64, Namwala el 66. La
llanura de Barotse entera parecia un agujero del dataset y era el limite de
tasa. Los lotes del 47 y del 97 ya habian visto lo mismo y lo habian dejado
anotado en sus registros de _research, pero la regla no estaba en ningun
codigo, asi que el lote del 48 volvio a tropezar con ella. De ahi este archivo:
UNA REGLA QUE NO ESTA EN CODIGO NO ES UNA REGLA.

La diferencia entre las dos respuestas tambien importa y aca se distingue: un
punto realmente fuera de todo poligono -mar abierto, una isla que el dataset no
mapea- devuelve features vacio sin campo error, y eso se informa como FUERA DE
TODO POLIGONO (verificado), que es una afirmacion; un error que no cede tras
los reintentos se informa como ERROR, que no afirma nada.

Fuente: RESOLVE Ecoregions 2017 (Dinerstein et al.), CC BY 4.0, via el
FeatureServer publico de ArcGIS. Sin API key.
"""
import json
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

URL = ('https://services.arcgis.com/P3ePLMYs2RVChkJx/ArcGIS/rest/services/'
       'Resolve_Ecoregions/FeatureServer/0/query')

PAUSA = 2.0          # segundos entre consultas distintas
ESPERAS = [4, 8, 16, 32, 60]   # backoff de reintento


class Limitado(Exception):
    pass


def _una_vez(lat, lon):
    params = {
        'geometry': '%f,%f' % (lon, lat),
        'geometryType': 'esriGeometryPoint',
        'inSR': '4326',
        'spatialRel': 'esriSpatialRelIntersects',
        'outFields': 'ECO_ID,ECO_NAME,BIOME_NUM,BIOME_NAME,REALM',
        'returnGeometry': 'false',
        'f': 'json',
    }
    url = URL + '?' + urllib.parse.urlencode(params)
    with urllib.request.urlopen(url, timeout=60) as r:
        d = json.loads(r.read().decode('utf-8'))
    if 'error' in d:
        raise Limitado(str(d['error'].get('message', 'sin mensaje')))
    if 'features' not in d:
        raise Limitado('respuesta sin campo features: %s' % sorted(d))
    fs = d['features']
    if not fs:
        return {'ECO_ID': 0, 'ECO_NAME': '(fuera de todo poligono)',
                'BIOME_NUM': 0, 'BIOME_NAME': '', 'REALM': ''}
    return fs[0]['attributes']


def punto(lat, lon):
    """Devuelve los atributos, o levanta Limitado si el servicio no cede."""
    ultimo = None
    for espera in [0] + ESPERAS:
        if espera:
            time.sleep(espera)
        try:
            return _una_vez(lat, lon)
        except Limitado as e:
            ultimo = e
        except (urllib.error.URLError, TimeoutError) as e:
            ultimo = Limitado('red: %s' % e)
    raise ultimo


def medir(puntos, salida=sys.stdout):
    """puntos: lista de (nombre, lat, lon). Imprime una linea por punto."""
    filas = []
    for i, (nombre, lat, lon) in enumerate(puntos):
        if i:
            time.sleep(PAUSA)
        try:
            a = punto(lat, lon)
        except Limitado as e:
            salida.write('%-28s  ERROR  %s\n' % (nombre, e))
            salida.flush()
            filas.append((nombre, None))
            continue
        if a['ECO_ID'] == 0:
            salida.write('%-28s  FUERA DE TODO POLIGONO (verificado)\n'
                         % nombre)
        else:
            salida.write('%-28s %4s  %-44s b%-3s %s\n' % (
                nombre, a['ECO_ID'], a['ECO_NAME'], a['BIOME_NUM'],
                a['REALM']))
        salida.flush()
        filas.append((nombre, a))
    return filas


if __name__ == '__main__':
    import sys
    if len(sys.argv) < 3:
        print(__doc__)
        raise SystemExit(2)
    lat, lon = float(sys.argv[1]), float(sys.argv[2])
    nombre = sys.argv[3] if len(sys.argv) > 3 else '%s,%s' % (lat, lon)
    medir([(nombre, lat, lon)])

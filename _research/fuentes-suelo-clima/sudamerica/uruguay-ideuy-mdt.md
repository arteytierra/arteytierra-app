# Uruguay — Modelo Digital de Terreno de cobertura nacional, 2,5 m (IDE Uruguay)

**Tipo:** relieve
**Estado:** VIVA · **implementada** el 31/12/2026 (`apps/terreno/lib/elevacion/proveedores/ideuy.ts`)

## Qué mejora sobre la fuente global

Terreno (y no superficie) cada 2,5 m en todo el país, contra los ~30 m de
Copernicus GLO-30. Es la primera fuente nacional de relieve de Sudamérica que
usa acequia.

## Qué es, según sus propios metadatos

Metadato leído: `MDTCN_2019_G27B1_Remesa_01`, registro
`1009cc9b-ed1c-7b49-bf77-20f844d80999` del GeoNetwork de la IDE
(https://visualizador.ide.uy/geonetwork).

- «Modelo Digital de Terreno Hidrológicamente Consistente», 17/06/2019. Lo
  hicieron Topocart y la Dirección de Cartografía.
- 6.597 hojas de unos 5 × 5 km sobre los ~176.000 km² del país.
- **No es LiDAR.** Sale de correlacionar pares de fotos aéreas (UltraCam Eagle
  Prime, píxel de 32 cm), editado a mano con líneas de quiebre y la hidrografía
  restituida.
- Donde no se puede medir la cota está **estimada**; el ejemplo que da el
  metadato son las zonas forestadas de más de 10 ha.
- Cotas ortométricas EGM2008. Sistema SIRGAS-ROU98, UTM 21 y 22 sur.
- Exactitud absoluta: **1,5 m vertical y 1,0 m horizontal, al 95 %.** No publica
  una exactitud relativa, así que acequia no puede declarar la incertidumbre de
  un desnivel con ella.

## Licencia

**Licencia de Datos Abiertos – Uruguay, versión 0.1** (titular: AGESIC). Permite
el uso comercial y no comercial, adaptar, fusionar e integrar en productos.
Obliga a citar siempre al proveedor, la licencia y el conjunto de datos, y a
mencionar los cambios. Texto:
https://visualizador.ide.uy/descargas/datos/00_Licencia_de_datos_abiertos.pdf

El crédito que imprime la app está en `CREDITO_RELIEVE` y `ATRIBUCION`: tiene las
cuatro partes y no se acorta.

## Acceso técnico

Sin clave ni registro. Dos pasos:

1. **Qué hojas tocan el predio.** WFS de grillas. La dirección de la página
   oficial (`mapas.ide.uy/geoservicios/WFS/WFS_Uruguay_IDEuy_Grillas`) sólo
   contesta las capacidades; las operaciones van a la que esas capacidades
   declaran:

   `https://mapas.ide.uy/geoserver-raster/ortofotos/wfs?service=WFS&version=2.0.0&request=GetFeature&typeNames=ortofotos:grilla_nacional&propertyName=nombre,remesa&outputFormat=application/json&count=17&bbox=<latMin>,<lngMin>,<latMax>,<lngMax>,urn:ogc:def:crs:EPSG::4326`

   Devuelve `nombre` (`G27B1`) y `remesa` (`01` a `12`).

2. **El archivo.** La dirección es regular:

   `https://visualizador.ide.uy/descargas/datos/CN_Remesa_{RR}/01_MDT/02_MDT_GeoTIFF_Resolucion_250cm/{HOJA}_MDT_Remesa_{RR}.tif`

   Unos 20 MB por hoja, pero el servidor atiende pedidos parciales y no hace
   falta bajarla entera.

El WCS del mismo servidor existe y no publica ninguna cobertura.

### El formato

Medido en 30 hojas, todas iguales: float32 little-endian, **sin comprimir**, una
fila por tira y las tiras contiguas desde el byte 8 (el directorio va al final),
«sin dato» −32767, `GTRasterTypeGeoKey` 2 (el origen es el centro del píxel),
`ProjectionGeoKey` 16121 o 16122. El 22 aparece sólo en la remesa 09.

Con eso la posición de cada fila se calcula y se piden exactamente las que hacen
falta. El proveedor verifica todo esto antes de leer: si algún día las
republican comprimidas, tira y el predio cae a GLO-30.

### Lo que aguanta el servidor

| Tramos por pedido | Respuesta |
|---:|---|
| 2 | 132 ms |
| 20 | 429 ms |
| 100 | 954 ms |
| 200 | 1.354 ms |
| 400 | manda el archivo entero (200 en vez de 206) |

La app usa 150 como tope.

## Verificación (31/12/2026)

- **48 de 48** hojas probadas, de las 12 remesas, están en la dirección calculada.
- **Cerro Catedral**, el punto más alto del país: máximo leído 513,1 m contra
  513,66 publicados.
- **Costuras:** en cinco cruces de hojas, con remesas y husos distintos, la
  diferencia media entre vecinas es de 0,000 a 0,001 m y la mayor de 0,355 m. Se
  pisan unos 100 m por lado.
- **Contra GLO-30**, la mediana de la diferencia en siete lugares de tierra firme va
  de −0,85 a +0,56 m. Sobre el embalse de Rincón del Bonete es de 1,66 m: el nivel
  del agua cambia de un año a otro.
- **Leer filas salteadas** en vez de todas, con nodos cada 10 a 37 m, cambia la
  cota 0,08 a 0,56 m de media cuadrática y no la corre (media 0,000 a 0,019 m).
- **Tiempos** desde Argentina: 2 a 6 s un predio, 9 s un campo de 15 km de lado.

## Qué falta o qué no da

- Fuera del país no hay hojas. Un predio pegado a la frontera sale con GLO-30 si
  le falta más de la mitad, y con huecos si le falta menos: una cuenca que llega
  a esos huecos se informa como incompleta.
- El modelo es de 2019: una represa o una nivelación posterior no están.
- La estimación bajo monte no viene marcada celda por celda. Se avisa en la guía
  y en el anexo del modelo declarado, no sobre el mapa.

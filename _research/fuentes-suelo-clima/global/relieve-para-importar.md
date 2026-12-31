# Global — Modelos de relieve que conviene bajar e importar a mano

**Tipo:** relieve
**Estado:** VERIFICADO el 31/12/2026. Es el respaldo de `DEM_PARA_IMPORTAR`
(`apps/terreno/lib/guia.ts`), la lista de la guía de uso.

## Qué tiene que cumplir un renglón

Que **mida** mejor que GLO-30, no que tenga píxeles más chicos. Un modelo cargado a
mano reemplaza al de la app en las curvas, los swales, el keyline y la represa: si es
peor, el análisis empeora sin que nada lo muestre. Hay una prueba que no deja volver a
poner los dos que se sacaron (`tests/unit/guia/guia.test.ts`).

## Los que se sacaron

| Modelo | Por qué |
|---|---|
| **ALOS PALSAR, 12,5 m** | No lo midió ALOS. La elevación que acompaña a las imágenes corregidas es el SRTM (o el NED en Estados Unidos) remuestreado a 12,5 m, que se usó para corregirlas ([guía del producto, ASF](https://docs.asf.alaska.edu/datasets/palsar/); [respuesta en el foro de Earthdata](https://forum.earthdata.nasa.gov/viewtopic.php?p=17929)) |
| **TOPODATA, 30 m** (INPE, Brasil) | Es el SRTM de 90 m llevado a 30 m por kriging. La interpolación no agrega información ([Embrapa, p. 1](https://www.alice.cnptia.embrapa.br/alice/bitstream/doc/974950/1/identifying.pdf)) |

El SRTM, además, es del año 2000, y las comparaciones entre modelos globales ponen a
GLO-30 primero (las resume [Coelho y otros, 2026](https://doi.org/10.1002/gdj3.70057)).

## Los que están

| País | Modelo | Cómo se midió | Formato y acceso | De dónde sale |
|---|---|---|---|---|
| Argentina | IGN, MDE-Ar de 5 m | fotos aéreas | `.img`; se pide y se cotiza por superficie | [ficha aparte](../sudamerica/argentina-ign-mde.md) |
| Brasil, Pernambuco | PE3D, 1 m | LiDAR; publica terreno y superficie | pe3d.pe.gov.br | [Coelho y otros, 2026](https://doi.org/10.1002/gdj3.70057) |
| Brasil, Espírito Santo | GEOBASES, 2 m | fotos aéreas | geobases.es.gov.br | la misma |
| Brasil, Santa Catarina | SIGSC, 2 m | fotos aéreas | sigsc.sc.gov.br | la misma |
| México | INEGI, 1,5 y 5 m | LiDAR, fotos aéreas o las dos, según la hoja; publica terreno y superficie por separado | ASCII y GRID, por hoja, en UTM | [fichas técnicas](https://inegi.org.mx/contenidos/temas/relieve/continental/doc/fichas_tecnicas.pdf) |
| Italia | TINITALY, 10 m | une los modelos de terreno de cada región; no publica exactitud vertical | GeoTIFF, UTM 32, CC BY 4.0 | [INGV](https://tinitaly.pi.ingv.it/) |
| Portugal | DGT, 0,5 y 2 m | LiDAR | bloques de 1 km, EPSG 3763, CC BY 4.0; pide una cuenta gratuita | [DGT, julio de 2025](https://www.dgterritorio.gov.pt/sites/default/files/ficheiros-artigos/Apresentacoes/2025/5-Webinar_LiDAR_15jul2025.pdf) |

- **México:** el LiDAR de 5 m cubría el 17 % del país en 2020
  ([INEGI](https://www.inegi.org.mx/contenidos/saladeprensa/aproposito/2020/EAP_Montanas20.pdf)).
  El Continuo de Elevaciones Mexicano, que estaba en la lista, cubre todo pero sale de
  las curvas 1:50.000, con 4,9 m de error medio cuadrático
  ([INEGI](https://inegi.org.mx/contenidos/temas/relieve/continental/doc/continuo_elevaciones.pdf)):
  por eso se cambió por el LiDAR.
- **Brasil:** Bahia y Amapá tienen 5 m en una parte del estado. São Paulo tiene 5 m en
  todo el estado, con escalones entre hojas y marcas de interpolación, según el mismo
  artículo: no se recomienda.
- **Chile** quedó sin renglón: lo único que había era ALOS PALSAR.

Los tres renglones de Brasil salen del artículo, que consultó los portales en noviembre
de 2025. Desde acá el de Pernambuco no contestó, el de Santa Catarina rechaza la
lectura automática y la portada del de Espírito Santo abre sin nombrar los modelos.
IDECOR, de Córdoba, queda sin verificar y no se publica.

## Qué puede leer acequia

GeoTIFF de una banda, en grados o en una proyección métrica. Las proyecciones que
reconoce están en `apps/terreno/lib/geotiffUbicacion.ts`, cada una comprobada contra
[epsg.io](https://epsg.io/). Un `.img`, un ASCII o un GRID se convierten antes con QGIS.

Campo Inchauspe (EPSG 22191 a 22197) se rechaza a propósito: sin el cambio de datum
queda corrido más de cien metros, y eso no se nota en la pantalla.

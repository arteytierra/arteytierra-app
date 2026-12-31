# Global — Cuánto se equivoca Copernicus GLO-30 donde hay árboles

**Tipo:** relieve
**Estado:** MEDIDO el 31/12/2026. De acá sale el aviso `relieve_con_arboles`
(`apps/terreno/lib/hidrologiaPredio.ts`), con umbral en 10 % del predio.

## La pregunta

GLO-30 mide la **superficie**: donde hay árboles, la cota es la de la copa. Eso ya
lo decían la guía y el anexo del modelo declarado. Lo que faltaba era saber desde
cuántos árboles conviene avisarlo al lado del resultado, con una medición detrás y
no con un número elegido a ojo.

## Cómo se midió

- **Referencia:** el modelo oficial de terreno de Uruguay, cada 2,5 m
  ([ficha](../sudamerica/uruguay-ideuy-mdt.md)), promediado a 30 m.
- **Lo que se prueba:** GLO-30, leído con el mismo proveedor que usa la app.
- **Árboles:** clase 10 de ESA WorldCover 2021 (10 m), promediada a 30 m. Es el
  mismo dato del que sale el porcentaje de árboles del panel de Cobertura.
- **Dónde:** 13 lugares de Uruguay de 2,4 × 2,4 km: sierra, campo, monte nativo y
  plantaciones. Uno más, Tacuarembó, no se pudo leer.
- **Qué se compara:** la diferencia entre las dos pendientes como vectores (también
  cuenta que apunte para otro lado), en puntos de porcentaje.

## Lo que dio

Error de pendiente por cuadro de 300 × 300 m, 637 cuadros:

| Árboles en el cuadro | Cuadros | Error de pendiente, mediana | La mitad central |
|---|---:|---:|---|
| 0 a 0,5 % | 194 | 0,67 | 0,52 a 0,95 |
| 0,5 a 2 % | 37 | 1,29 | 0,88 a 1,84 |
| 2 a 5 % | 40 | 1,86 | 1,43 a 2,67 |
| 5 a 10 % | 29 | 1,75 | 1,39 a 2,56 |
| 10 a 20 % | 47 | 2,14 | 1,56 a 3,02 |
| 20 a 35 % | 47 | 3,24 | 2,21 a 4,48 |
| 35 a 60 % | 54 | 4,03 | 2,20 a 8,54 |
| 60 a 85 % | 62 | 5,66 | 2,47 a 13,48 |
| 85 a 100 % | 127 | 8,17 | 2,98 a 14,60 |

La tabla sola no alcanza: donde hay más monte también hay más sierra. Por eso se
comparó cada lugar consigo mismo, en los cinco que tienen cuadros de las dos clases:

| Lugar | Menos de 2 % de árboles | 10 % o más | Cuántas veces |
|---|---:|---:|---:|
| Piedras Coloradas | 0,69 | 5,77 | 8,4 |
| Rocha | 1,46 | 4,59 | 3,1 |
| Cerro Largo | 0,77 | 1,91 | 2,5 |
| Sierra de Maldonado | 1,24 | 2,86 | 2,3 |
| Soriano | 0,87 | 1,77 | 2,0 |

**La mediana es 2,5 veces, entre 2,0 y 8,4.** Es lo que dice el aviso: «entre dos y
ocho veces más que en campo abierto».

El borde es lo que más molesta. Ahí la cota sube varios metros en dos celdas, y las
curvas, la pendiente y el camino del agua siguen un escalón que no existe.

## Por qué 10 %

Es donde el error ya se duplicó en los cinco lugares. Con 5 % el salto está pero se
confunde con el ruido del propio modelo.

El umbral se aplica al predio entero y la medición es por cuadro: un predio con el
10 % de árboles en un rincón tiene el resto bien. Por eso es un aviso y no corrige
ningún número.

## Rango de validez

- Sólo con las fuentes que miden la superficie (`glo30`, `srtm30`, `terrarium`). Las
  nacionales son de terreno. Con un archivo propio no se puede saber: un vuelo
  de dron procesado con fotos también ve las copas, y el aviso lo dice.
- Se midió en un solo país. Los árboles de Uruguay son sobre todo plantaciones y monte
  de ribera; en una selva alta el escalón es mayor.
- La referencia no es perfecta: abajo de los montes de más de 10 ha el modelo uruguayo
  está estimado. Los cuadros con más del 60 % de árboles comparan contra eso.
- WorldCover 2021 no ve un árbol aislado ni lo plantado después.

## ANADEM: probado y no adoptado

[ANADEM](https://doi.org/10.3390/rs16132321) (UFRGS y ANA, 2024) es GLO-30 con la
altura de la vegetación descontada, para toda Sudamérica, a 30 m. Se publica con
CC BY 4.0 en [OpenTopography](https://doi.org/10.5069/G9736P4G). Sobre los mismos 13
lugares, contra el mismo modelo oficial:

| | GLO-30 | ANADEM |
|---|---:|---:|
| Campo abierto, error de cota (RMSE, m) | **0,64** | 0,82 |
| Campo abierto, error de pendiente (RMSE, puntos) | **1,52** | 1,72 |
| Borde de monte, cota | 4,31 | **3,50** |
| Borde de monte, pendiente | 8,12 | **6,14** |
| Adentro del monte, cota | 8,95 | **7,32** |
| Adentro del monte, pendiente | 10,73 | **8,66** |
| Cauces encontrados en su lugar | **82,5 %** | 80,6 % |

Donde hay monte se equivoca entre un 18 y un 24 % menos, y empeora donde no lo hay: en las sierras abiertas
de Lavalleja y Maldonado el error de pendiente casi se duplica. Los cauces, que es
para lo que más se usa, salen un poco peor. Cambiar el relieve de todo el continente
por eso no se justifica, y mezclar los dos según haya árboles metería otro escalón
justo en el borde del monte.

## Qué falta

Una zona con selva alta (Misiones, Yungas) contra un modelo LiDAR. En la Argentina no
encontramos uno abierto; Pernambuco, en Brasil, sí tiene
([relieve-para-importar.md](relieve-para-importar.md)).

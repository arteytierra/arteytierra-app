# `lib/elevacion/` — DEM multi-fuente (server-side)

Capa de proveedores de elevación. Dado un punto/bbox, **rutea a la mejor fuente
disponible** para esa ubicación (nacionales de alta resolución donde existen;
global GLO-30 en el resto; SRTM como último respaldo) y devuelve una grilla
densa uniforme, ocultando al resto de la app de qué servicio vino cada celda.

Todo corre **server-side** (lee COGs y APIs de agencias). El consumidor pide una
grilla; no elige proveedor.

## Flujo

```
index.ts ──▶ router.ts ──▶ proveedor nacional (si aplica)
   │                    └─▶ proveedores/gem15.ts (casi global 15 m, sólo la grilla)
   │                    └─▶ glo30.ts / grilla.ts (global 30 m)
   │                    └─▶ srtm.ts (respaldo OpenTopoData)
   └──▶ atribucion.ts  (crédito legal obligatorio por fuente)
```

## Núcleo

| Archivo | Qué hace |
|---|---|
| `index.ts` | Punto de entrada. Rutea la fuente y garantiza una grilla válida. |
| `router.ts` | Elige la fuente por ubicación (regla del audit: donde hay servicio nacional, se usa). |
| `tipos.ts` | Tipos compartidos de la capa de proveedores. |
| `grilla.ts` | Grilla densa GLO-30 leída server-side de los COGs de Copernicus. |
| `glo30.ts` | Proveedor Copernicus GLO-30 (DEM global 30 m) directo de los COGs. |
| `openmeteo.ts` | Respaldo Copernicus GLO-90 (90 m) vía Open-Meteo. |
| `srtm.ts` | Respaldo SRTM 30 m vía OpenTopoData (lo que usaba `/api/elevacion`). |
| `atribucion.ts` | Crédito legal por fuente. **Copernicus exige atribución** — no quitar. |

## Hasta dónde llega cada una

De las tres fuentes globales, **la única con borde geográfico es SRTM**: cubre de
60° N a 56° S porque hasta ahí voló el transbordador. GLO-30 y GLO-90 llegan a
los 90°. Por eso SRTM es el **último** respaldo y no la fuente: un predio en
Alaska, el norte de Escandinavia o Siberia obtiene cota por GLO-30.

Está escrito acá porque ya se concluyó lo contrario una vez: un relevamiento de
`_research/` que consultaba OpenTopoData directo midió nueve puntos sin altura
arriba de 60° N y de ahí se dedujo que la app no tenía fuente para esas
latitudes. **Un script que no consulta lo mismo que la app no puede concluir
nada sobre la app.** Verificado el 20/12/2026 leyendo el píxel: 66,5° N → 1.726
m, 69,65° N → 6 m, 78,22° N (Svalbard) → 20 m, con SRTM en `null` en los tres.

## Proveedores nacionales (`proveedores/`)

Alta resolución donde el país publica LiDAR/DTM abierto. Cada uno pide una grilla
ya resuelta para el bbox y la normaliza al formato común.

| Archivo | País / fuente | Resolución · licencia |
|---|---|---|
| `usgs3dep.ts` | EE.UU. — USGS 3DEP | 1 m / 10 m · dominio público |
| `ignfr.ts` | Francia — IGN RGE ALTI | 1 m / 5 m |
| `ignes.ts` | España — IGN MDT (PNOA-LiDAR) | 5 m / 25 m · CC-BY 4.0 |
| `hrdemca.ts` | Canadá — HRDEM (CanElevation) | 1–2 m · OGL-Canada |
| `ahnnl.ts` | Países Bajos — AHN | 0,5 m · datos abiertos |
| `swisstopo.ts` | Suiza — swissALTI3D | 0,5 m / 2 m · © swisstopo |
| `ideuy.ts` | Uruguay — MDT de cobertura nacional (IDE Uruguay) | 2,5 m · Licencia de Datos Abiertos – Uruguay |

`ideuy.ts` es distinta en dos cosas. No es LiDAR sino fotogrametría, así que
abajo de los montes de más de 10 ha la cota está estimada. Y no hay un servicio
que devuelva la grilla hecha: se leen por tramos de bytes los GeoTIFF que la IDE
publica para bajar. La trazabilidad está en
`_research/fuentes-suelo-clima/sudamerica/uruguay-ideuy-mdt.md`.

## GEM-15, el escalón del medio

`proveedores/gem15.ts` no está en `COBERTURAS` porque no es de un país: se prueba
después de las nacionales y antes de GLO-30. Estima el suelo y no la copa, a 15 m.
Es un modelo de aprendizaje automático publicado como experimental, no una medición.

Devuelve `null` —y sigue GLO-30— si el archivo no existe (mar, Rusia, China,
Groenlandia) o si le falta **una sola** cota en el recuadro, que es lo que pasa en
los espejos de agua. Los puntos sueltos (`obtenerElevacionPuntos`) no pasan por acá.

El contraste contra modelos oficiales y contra los pilares de nivelación del IGN
argentino está en `_research/fuentes-suelo-clima/global/gem-15.md`.

## Al agregar un proveedor nacional

1. Nuevo archivo en `proveedores/` que devuelva la grilla normalizada del bbox.
2. Registrar su cobertura geográfica en `router.ts`.
3. Agregar el crédito legal en `atribucion.ts` (obligatorio).
4. Degradar con gracia al global si la fuente nacional falla o no cubre el bbox.
   No son lo mismo: `null` es «acá no corresponde» y se guarda treinta días; una
   **excepción** es «no contestó» y se guarda una hora (`deRespaldo`). Las seis
   primeras fuentes todavía se tragan la falla y devuelven `null`.
5. Declarar su exactitud publicada en `EXACTITUD_DEM` (`lib/modeloDeclarado.ts`).

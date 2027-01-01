# GEM-15 v1.1 (Google) — terreno estimado, 15 m

**Tipo:** relieve
**Estado:** VIVA · en el router desde el 31/12/2026, entre los modelos nacionales y GLO-30
**Código:** `apps/terreno/lib/elevacion/proveedores/gem15.ts`

## Qué es

Un modelo casi global de 15 m con dos capas: superficie (`dsm`) y terreno (`dtm`). acequia
usa la de terreno. Un modelo de aprendizaje automático la estima a partir de imágenes
estéreo, radar (Sentinel-1, NISAR) y GEDI, entrenado con el LiDAR de 1 m de Estados
Unidos. **No es una medición del suelo**, y la ficha lo llama experimental y en revisión.

- Cotas ortométricas sobre EGM2008, el mismo geoide que GLO-30.
- De 60° S a 84° N. No están Rusia, China, Mongolia, Groenlandia ni la Antártida.
- Sin dato en los espejos de agua con 9 m de orilla, la nieve, los salares y algunas selvas.
- **Licencia CC BY 4.0**, con esta atribución textual: «This dataset is produced by Google».

Fuentes: [ficha en Earth Engine](https://developers.google.com/earth-engine/datasets/catalog/projects_climate-and-sustainability_assets_gem-15_v1_1),
leída el 31/12/2026; Batchu et al. 2026, doi:10.31223/X55N75; Elkhrachy 2026,
doi:10.31223/X5DV5N. Los dos son preprints.

## Cómo se lee

Un COG por celda de 1°, público, sin cuenta ni clave:

`storage.googleapis.com/climate-and-sustainability/gem-15_v1.1.0/{decenas}/{celda}/dtm/zall/mosaic.tif`

San Marcos Sierras es `m40_m70/wm65sm31`. En la decena el signo es `m` o `p`; en la celda,
`m` si es negativa y nada si es positiva. Float32, UTM del huso de la celda, hueco = `NaN`,
cinco copias reducidas que promedian.

## Exactitud publicada

Terreno v1.1 contra nueve vuelos LiDAR (100 millones de píxeles): RMSE 2,20 m; 1,55 m al
sacar el corrimiento medio (DRMSE); NMAD 0,69 m. FABDEM, en lo mismo: 4,22, 3,40 y 1,49.
Parte de los vuelos está en Estados Unidos, donde también se entrenó. El informe declara
2,20 y 1,55 como incertidumbres típicas.

## Lo que se midió acá (31/12/2026)

### Contra los pilares de nivelación del IGN, en la Argentina

204 pilares de las redes de alta precisión y de precisión, en 17 celdas de 1° tomadas al
azar, de Formosa a Santa Cruz. Cotas del WFS del IGN (`wms.ign.gob.ar`), lectura bilineal.
Entran los que tienen la coordenada con seis decimales o más.

| | mediana | NMAD | 90 % de los errores, menos de | RMSE |
|---|---|---|---|---|
| GEM-15 | −0,02 m | **0,50 m** | 2,43 m | 3,37 m |
| GLO-30 | 0,19 m | 0,87 m | 3,08 m | 3,48 m |

- Tres pilares difieren más de 20 m con alguno de los dos modelos. Sin ellos el RMSE es
  1,94 contra 1,98: lo dominan los lugares con pendiente, donde la posición del pilar
  también pesa.
- En el llano la diferencia es grande: por celda, GEM-15 queda entre 0,25 y 0,47 m de RMSE
  donde GLO-30 queda entre 0,72 y 2,64.
- En la montaña no gana siempre: en 31° S, 69° O dio 3,42 contra 1,71 m, y en 31° S, 67° O,
  3,72 contra 2,17, con 12 y 10 pilares.
- El pilar sobresale algo del suelo y su datum no es EGM2008. Las dos cosas son de
  decímetros y no se corrigieron. Los pilares están a la vera de caminos: no dicen nada de
  lo que pasa adentro de un monte.

### Contra modelos oficiales, según los árboles

18 cuadros de 2,4 km con nodos de 30 m: 10 en Uruguay (IDE), 6 en España (IGN) y 2 en Suiza
(swisstopo). Árboles de WorldCover 2021. RMSE, GEM-15 / GLO-30:

| | nodos | cota (m) | pendiente (puntos de %) |
|---|---|---|---|
| abierto, menos de 2 % de árboles | 55.677 | 0,75 / 1,04 | 1,20 / 2,10 |
| borde, 2 a 85 % | 15.077 | 1,30 / 3,67 | 3,31 / 9,72 |
| monte, 85 % o más | 41.511 | 2,71 / 10,37 | 6,36 / 11,86 |

- En España, en campo abierto, GLO-30 dio algo mejor en cota: 0,82 contra 0,90 m.
- El corrimiento medio de un lugar llega a −1,7 m (Girona, Cerro Largo, Galicia).
- El modelo de Uruguay también está estimado abajo de los montes de más de 10 ha.

### ¿El agua va por el mismo lugar?

20 lugares, nodos de 20 m, tolerancia de dos celdas. Parte del cauce del modelo oficial que
el otro encuentra:

| | GEM-15 | GLO-30 |
|---|---|---|
| 3 % de celdas con más acumulación, rellenando hoyas | 92,5 % | 87,4 % |
| 1 %, rellenando hoyas | 88,0 % | 86,8 % |
| sin rellenar (13 lugares) | 73,5 % | 76,2 % |

Mejora los cauces chicos; en los grandes la diferencia es poca, y sin rellenar hoyas GLO-30
salió algo mejor.

### Huecos

Un arroyo que llega a un hueco se corta ahí y la cuenca de aguas abajo sale de menos. Por
eso **un solo nodo sin cota alcanza para usar GLO-30**. De 60 recuadros al azar de unas
150 ha (pampa, mesopotamia, sierras de Córdoba, Andes cafeteros), 45 salieron enteros.

## Lo que queda por saber

- Un salto de 36,9 m entre dos nodos vecinos en las Yungas de Salta, sin contrastar.
- Completar los huecos chicos con la cota de la orilla daría GEM-15 en más predios. Hay que
  medir antes qué le hace al recorrido del agua.
- Los puntos sueltos (`/api/elevacion`) siguen en GLO-30.

Los scripts no quedaron en el repo; el método alcanza para rehacerlos.

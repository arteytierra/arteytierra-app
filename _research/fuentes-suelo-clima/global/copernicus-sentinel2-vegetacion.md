# Sentinel-2 para el vigor y la humedad de la vegetación

Relevado el 26/12/2026, para la segunda mitad de la etapa 5 del plan de seis.
La primera —el espejo de agua— está en `copernicus-sentinel2-agua.md`, y de ahí
vale todo lo que es común: la licencia, la atribución, las cuotas, la cuenta
única y por qué el servicio se pide desde el servidor.

Es la mitad que más fácil imprime un número plausible y equivocado. Una represa
llena se puede ir a mirar; un índice de vigor mal calibrado sale igual de
prolijo que uno bueno. Por eso el motor no imprime nunca el índice solo.

## Qué se usa

| | |
|---|---|
| Producto | Copernicus Sentinel-2 Level-2A |
| Vigor | NDVI = (B08 − B04) / (B08 + B04). B04: 664,6 nm; B08: 832,8 nm; las dos a 10 m |
| Humedad | NDMI = (B8A − B11) / (B8A + B11). B8A: 864,7 nm; B11: 1613,7 nm; las dos a 20 m |
| Máscara | SCL, 20 m: se excluyen 0, 1, 3, 8, 9, 10, 11 y además la 6 (agua) |
| Resolución pedida | 20 m, o más si la caja del predio pasa de 40.000 píxeles |
| Período | desde 2017, un pedido por año calendario, intervalos `P5D` |
| Lluvia | NASA POWER diaria, `PRECTOTCORR`, comunidad AG |

Por qué desde 2017 y no desde 2015: el archivo L2A reprocesado llega al
29/09/2015, pero la segunda nave empezó a observar en 2017; antes hay la mitad
de las pasadas. S2C reemplazó a S2A el 21/01/2025.

Por qué se saca el agua: un espejo tiene NDVI negativo. Sin excluir la clase 6,
la represa que se llena baja el vigor del predio.

## De dónde sale cada número del motor

**El cambio mínimo que se nombra, 0,05.** El requisito de incertidumbre de la
ESA para la reflectancia de superficie es 0,05·ρ + 0,005 por banda. Propagado
por la fórmula del índice:

| Cobertura | Bandas (ρ) | Incertidumbre |
|---|---|---|
| Vegetación densa | rojo 0,04 / NIR 0,35 | ±0,03 de NDVI |
| Pasto ralo | rojo 0,06 / NIR 0,18 | ±0,06 de NDVI |
| Vegetación con agua | NIR 0,30 / SWIR 0,20 | ±0,05 de NDMI |

El propio informe de calidad de la ESA dice que el producto estaba apenas fuera
de ese requisito, así que 0,05 es un piso y no un margen holgado. El test
`tests/unit/clima/vegetacion.test.ts` hace la propagación.

**La lluvia de tres meses.** Nicholson, Davenport y Malo (1990): el NDVI
correlaciona mejor con la lluvia del mes más la de los dos anteriores que con la
del propio mes. Es de zonas secas de África.

**El vigor dividido la lluvia no se usa.** Es la cuenta que uno haría primero.
Wessels et al. (2007) la probaron contra tierras con degradación mapeada: se
correlaciona fuerte y en negativo con la lluvia misma. Lo que se usa es RESTREND
—ajustar el vigor contra el logaritmo natural de la lluvia anual y buscar
tendencia en lo que sobra—, y sólo donde el ajuste es significativo en ese
predio.

**La tendencia, Mann-Kendall con p ≤ 0,05.** Es la prueba de la trayectoria de
productividad del indicador ODS 15.3.1 en Trends.Earth, la herramienta de la
UNCCD. Con diez años o menos va la distribución exacta y no la aproximación
normal (Gilbert, 1987). Mínimo ocho años: criterio propio, porque con ocho hacen
falta 23 de los 28 pares para el mismo lado.

**Criterios propios, declarados en el código como tales:** 80 % del predio a la
vista, 25 píxeles como mínimo, tres años anteriores para decir «lo habitual», un
quinto de diferencia para llamar distinta a la lluvia, nueve meses medidos para
que un año entre en la serie y seis meses en común entre todos los años.

## La lluvia: qué se puede decir con ella y qué no

NASA POWER es una grilla de medio grado (unos 50 km), de reanálisis. Sirve para
decir si en la zona llovió más o menos que otros años, que es lo único que se le
pide. **No dice cuánto llovió en el predio**, y la pantalla lo aclara. Probada
el 26/12/2026 sin clave: 58 KB para diez años, mm por día, los dos últimos días
en −999.

Open-Meteo gratis no es para uso comercial y por eso no se usa acá.

## Dónde miente

- **Una cosecha, un corte, un arado o un cambio de cultivo** mueven el índice
  igual que una seca. Desde arriba no se distinguen.
- **Más verde no siempre es mejor.** Un arbusto que invade un pastizal sube el
  NDVI. El motor no lo ve; por eso manda a mirar dónde está más verde.
- **En vegetación muy cerrada el NDVI se satura** y deja de responder.
- **El NDMI es el agua de la hoja y del suelo a la vista**, no la del perfil.
- **La media del predio entero esconde los lotes.** Uno que mejora y otro que
  empeora dan un predio sin novedades.
- **Donde llueve más de unos 800 mm** la relación entre lluvia y vigor se afloja
  (Wessels et al., 2007): el agua ya no es lo que limita.

## Cuotas

Un año de un predio de 100 ha son 50 × 50 píxeles —el piso de 0,01 de factor de
área—, cinco bandas y 73 intervalos: 1,2 PU. La serie entera, unas 12 PU y diez
pedidos la primera vez; después, uno por semana, porque un año terminado se
guarda por un año. Un predio en el tope de 40.000 píxeles cuesta unas 19 PU por
año.

## Qué se leyó y qué no

Leídos: la documentación del CDSE (bandas L2A, Statistical API, disponibilidad),
Wessels et al. (2007) entero, los metadatos del indicador 15.3.1 de la ONU, y la
página de Trends.Earth.

**Sólo por su resumen o por una cita:** Rouse et al. (1974), Gao (1996), Wilson
y Sader (2002), Nicholson et al. (1990), Evans y Geerken (2004), Gilbert (1987)
y el informe de calidad L2A de la ESA.

**No se pudo leer** la guía de buenas prácticas de la UNCCD (versión 2): el
código no la cita.

**La respuesta real del servicio no está verificada**: hace falta la cuenta y el
cliente OAuth, que los crea una persona. El primer dato real va a ser la primera
prueba de verdad.

## Fuentes

- Bandas y clases del L2A en el CDSE:
  https://documentation.dataspace.copernicus.eu/APIs/SentinelHub/Data/S2L2A.html
- ESA, *Sentinel-2 L2A Data Quality Report*, diciembre de 2020:
  https://sentinel.esa.int/documents/247904/685211/Sentinel-2-L2A-Data-Quality-Report-December-2020
- Rouse, J. W., Haas, R. H., Schell, J. A. y Deering, D. W. (1974). Monitoring
  vegetation systems in the Great Plains with ERTS. NASA SP-351, 309-317.
- Gao, B.-C. (1996). NDWI — A normalized difference water index for remote
  sensing of vegetation liquid water from space. *Remote Sensing of Environment*
  58, 257-266.
- Wilson, E. H. y Sader, S. A. (2002). Detection of forest harvest type using
  multiple dates of Landsat TM imagery. *Remote Sensing of Environment* 80,
  385-396.
- Nicholson, S. E., Davenport, M. L. y Malo, A. R. (1990). A comparison of the
  vegetation response to rainfall in the Sahel and East Africa, using NDVI from
  NOAA AVHRR. *Climatic Change* 17, 209-241.
- Evans, J. y Geerken, R. (2004). Discrimination between climate and
  human-induced dryland degradation. *Journal of Arid Environments* 57, 535-554.
- Wessels, K. J. et al. (2007). Can human-induced land degradation be
  distinguished from the effects of rainfall variability? A case study in South
  Africa. *Journal of Arid Environments* 68, 271-297.
- Wessels, K. J., van den Bergh, F. y Scholes, R. J. (2012). Limits to
  detectability of land degradation by trend analysis of vegetation index data.
  *Remote Sensing of Environment* 125, 10-22.
- Gilbert, R. O. (1987). *Statistical Methods for Environmental Pollution
  Monitoring*, cap. 16.
- Trends.Earth, indicador 15.3.1:
  https://trendsearth.readthedocs.io/en/latest/for_users/features/unccdreporting.html
- NASA POWER, API diaria: https://power.larc.nasa.gov/docs/services/api/temporal/daily/

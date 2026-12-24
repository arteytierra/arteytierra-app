# Sentinel-2 para medir el espejo de agua del predio

Relevado el 22/12/2026, para la etapa 5 del plan de seis: *verificar la obra*.

La pregunta que esta fuente contesta es una sola y es chica a propósito:
**cuántas hectáreas de agua hay adentro del predio, fecha por fecha**. Es la
mitad verificable de la etapa —la otra, el vigor y la humedad por píxel, queda
para después— porque una superficie de agua se puede ir a mirar: alguien camina
hasta la represa y ve si está llena. Un índice de vigor no se puede verificar
parado en el lote, y por eso va segundo.

## Qué se usa

| | |
|---|---|
| Producto | Copernicus Sentinel-2 Level-2A (reflectancia de superficie) |
| Bandas | B03 (verde, 560 nm, 10 m), B08 (NIR, 842 nm, 10 m), SCL (clasificación de escena, 20 m) |
| Revisita | 5 días con las dos naves (S2A + S2B), en el ecuador; menos en latitudes altas |
| Servicio | Sentinel Hub **Statistical API** en el Copernicus Data Space Ecosystem |
| Endpoint | `https://sh.dataspace.copernicus.eu/statistics/v1` |
| Autenticación | OAuth2 `client_credentials` contra `https://identity.dataspace.copernicus.eu/auth/realms/CDSE/protocol/openid-connect/token` |

La Statistical API **no devuelve imágenes**: devuelve estadísticas calculadas
del lado del servidor sobre la geometría que uno manda. Eso es lo que hace
viable medir desde una función serverless: no se bajan 100 MB de bandas para
contar píxeles de agua, se manda un *evalscript* y vuelve un JSON con la media,
el conteo de muestras y el conteo de muestras excluidas, por intervalo de
tiempo.

## La licencia, que es la razón por la que este código se puede escribir

Los datos Sentinel se rigen por la **Legal Notice on the use of Copernicus
Sentinel Data and Service Information** (Comisión Europea, DG GROW), bajo el
Reglamento (UE) 377/2014 y el Reglamento Delegado (UE) 1159/2013. Lo que la
nota concede, en sus palabras, es acceso libre para «reproduction;
distribution; communication to the public; adaptation, modification and
combination with other data and information» y cualquier combinación de esas
cosas. **No distingue uso comercial de no comercial**: no hay cláusula que lo
limite, así que acequia puede cobrarse usando estos datos.

A cambio pide dos cosas, y las dos están en el código:

1. **Atribución al comunicar o distribuir.** Como acequia *modifica* los datos
   (calcula un índice sobre ellos), la fórmula que corresponde es la segunda de
   la nota: `Contains modified Copernicus Sentinel data [Year]`. Va en la
   pantalla y en el informe, con el año de la imagen, no el del día de hoy.
2. **Renuncia a reclamos.** La nota dice que los datos se entregan «without any
   express or implied warranty, including as regards quality and suitability
   for any purpose». Eso no es una formalidad para un producto que calcula
   obras: es exactamente la razón de que el motor declare cobertura de nube,
   área mínima detectable y los casos en que el índice miente.

Los **Terms and Conditions** del CDSE agregan una distinción que es fácil leer
al revés: su cláusula 3 dice que los datos Sentinel se rigen por la Legal
Notice, y que «any other contents of the Copernicus Data Space Ecosystem portal
are intended for non-commercial use». Eso último es el contenido *del portal*
—sus imágenes, sus documentos, sus materiales—, no los datos. Hay resúmenes de
terceros que citan esa frase como si prohibiera el uso comercial de Sentinel;
no es lo que dice el documento.

Y su cláusula 9 fija algo que condiciona el diseño: no se pueden crear varias
cuentas para esquivar la cuota. Entonces acequia usa **un solo cliente OAuth
para toda la app**, y la cuota es compartida entre todos los usuarios. De ahí
que el caché sea parte del contrato y no una optimización.

## Cuotas (Copernicus General Users, 22/12/2026)

| | |
|---|---|
| Pedidos a las Sentinel Hub APIs | 10 000 por mes |
| Pedidos por minuto | 300 |
| Processing Units (PU) | 10 000 por mes, 300 por minuto |
| Clientes OAuth activos | 10 |

Una PU equivale a procesar 512 × 512 píxeles con tres bandas de entrada. El
factor de área es `(ancho × alto) / (512 × 512)` con piso de 0,01, el de bandas
es `bandas / 3` —`dataMask` no cuenta— y el mínimo por pedido a la Statistical
API es 0,01 PU.

La cuenta para un predio típico: 100 ha es 1 km², o 100 × 100 píxeles a 10 m, o
sea 0,04 de factor de área; con tres bandas el factor es 1; con intervalos de 5
días a lo largo de un año son 73 intervalos. Del orden de **3 PU por consulta
anual de predio**. Con 10 000 PU por mes eso es espacio para unas 3 000
consultas mensuales: el límite que primero aprieta no es el de procesamiento
sino el de **10 000 pedidos**, y lo cuida el caché.

## El método, y dónde deja de valer

**NDWI = (verde − NIR) / (verde + NIR)**, con agua donde NDWI > 0.

Es el índice de McFeeters (1996), *The use of the Normalized Difference Water
Index (NDWI) in the delineation of open water features*, International Journal
of Remote Sensing 17(7), 1425–1432. El umbral 0 es el que propone el trabajo
original. En Sentinel-2 el verde es B03 y el NIR es B08, las dos a 10 m.

Funciona porque el agua absorbe casi todo el infrarrojo cercano y refleja algo
de verde, así que da positivo; la vegetación hace lo contrario y da muy
negativo. Las reflectancias típicas lo muestran: agua clara ronda 0,05 en verde
y 0,01 en NIR (NDWI ≈ +0,67), la vegetación sana 0,05 y 0,35 (NDWI ≈ −0,75), el
suelo desnudo 0,20 y 0,30 (NDWI ≈ −0,20).

**Dónde miente, que es lo que hay que decirle al usuario:**

- **Techos, asfalto y sombras** dan falso positivo. En el campo pesa poco, pero
  un galpón con techo metálico nuevo adentro del predio puede contar como agua.
  Xu (2006) propuso el MNDWI con SWIR justamente por esto; no se usa acá porque
  el SWIR de Sentinel-2 (B11) es de 20 m y una represa chica se pierde.
- **Nieve y hielo** dan positivo. Para un predio con cobertura de nieve la
  medición no sirve, y el filtro de la clase 11 del SCL la descarta.
- **Agua turbia o con vegetación flotante** baja el índice: subestima.
- **La resolución manda el piso.** Un píxel es 100 m². Un espejo de menos de
  unos 10 píxeles —0,1 ha— cae dentro del error de borde y no se informa como
  medición.
- **Las nubes tapan.** Con poca superficie despejada la fracción de agua se
  calcula sobre una muestra que no representa al predio, así que el motor mide
  cuánto del predio quedó despejado y calla cuando no alcanza.

Las nubes se descartan con la **Scene Classification Layer** del producto L2A:
se excluyen las clases 0 (sin dato), 1 (saturado o defectuoso), 3 (sombra de
nube), 8 y 9 (nube media y alta probabilidad), 10 (cirrus) y 11 (nieve).

## Por qué la superficie sale de una fracción y no de contar píxeles

El motor no multiplica píxeles por 100 m². Toma la **fracción** de píxeles con
agua que devuelve la API —que es exactamente la media de un canal que vale 1 o
0— y la multiplica por la superficie del predio, que acequia ya conoce de los
mojones.

Así el tamaño real del píxel se cancela. Importa porque la geometría viaja en
grados (CRS84) y la resolución se pide como su equivalente aproximado en
grados: el píxel efectivo no mide 10,000 m de lado sino algo cercano, distinto
según la latitud. Contando píxeles ese desvío entraría en el resultado;
multiplicando una fracción por un área conocida, no.

## Qué se verificó y qué no

El 22/12/2026, sin credenciales:

- `POST` al endpoint de token sin cliente → **401** con
  `{"error":"invalid_client"}`. La URL existe y es la que la documentación
  publica.
- `POST` a `https://sh.dataspace.copernicus.eu/statistics/v1` sin token →
  **401**. Igual.

**Lo que no se pudo verificar es la respuesta real**, porque hace falta una
cuenta en el Copernicus Data Space Ecosystem y un cliente OAuth creado en su
panel, y una cuenta la crea una persona. Por eso la etapa nace apagada: la
bandera `SATELITE_ENABLED` y las credenciales `CDSE_CLIENT_ID` y
`CDSE_CLIENT_SECRET` las carga Jonatan, después de leer y aceptar los términos
del CDSE, que es también algo que tiene que hacer una persona.

La forma de la respuesta que el motor parsea está tomada de los ejemplos
publicados en la documentación de la Statistical API, no de una corrida propia.
El primer dato real va a ser la primera prueba de verdad.

## Fuentes

- Legal Notice on the use of Copernicus Sentinel Data and Service Information:
  https://sentinels.copernicus.eu/documents/247904/690755/Sentinel_Data_Legal_Notice
- Terms and Conditions del CDSE: https://dataspace.copernicus.eu/terms-and-conditions
- Cuotas y limitaciones: https://documentation.dataspace.copernicus.eu/Quotas.html
- Statistical API: https://documentation.dataspace.copernicus.eu/APIs/SentinelHub/Statistical.html
- Ejemplos de la Statistical API:
  https://documentation.dataspace.copernicus.eu/APIs/SentinelHub/Statistical/Examples.html
- Autenticación: https://documentation.dataspace.copernicus.eu/APIs/SentinelHub/Overview/Authentication.html
- Definición de Processing Unit:
  https://documentation.dataspace.copernicus.eu/APIs/SentinelHub/Overview/ProcessingUnit.html
- McFeeters, S. K. (1996). The use of the Normalized Difference Water Index
  (NDWI) in the delineation of open water features. *International Journal of
  Remote Sensing*, 17(7), 1425–1432.
- Xu, H. (2006). Modification of normalised difference water index (NDWI) to
  enhance open water features in remotely sensed imagery. *International
  Journal of Remote Sensing*, 27(14), 3025–3033.

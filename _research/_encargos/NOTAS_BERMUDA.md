# Bermuda (ECO_ID 325) — la ficha que cierra dos cosas

19/12/2026. Una sola ficha, y cierra el bioma 3 (Tropical & Subtropical
Coniferous Forests, 15 de 15) y el reino neártico (115 de 115). Es el segundo
bioma completo del catálogo después del 14, y el primer reino completo que no
es Indomalaya.

## Por qué ésta

El medidor (`node _research/medir-cobertura-fichas.mjs`) daba doce biomas con
faltantes y uno solo con un faltante: coníferas tropicales, 14 de 15. Ese
faltante resultó ser además el único hueco del reino neártico, que estaba en
114 de 115. Dos cierres por una ficha.

## Relevamiento

### Áreas por parche

`python -I resolve-area-por-parche.py 325` → **37 km² en 3 parches**, contra
**40 km² declarados** (One Earth publica «Ecoregion Size (1000 ha): 4»).

| parche | km² | % | centro |
|---|---|---|---|
| 1 (isla principal) | 29 | 77,7 % | 32,301 N  −64,766 E |
| 2 (noreste, St. George's) | 4 | 11,6 % | 32,360 N  −64,653 E |
| 3 (oeste, Somerset) | 4 | 10,7 % | 32,287 N  −64,860 E |

**La diferencia del 7,5 % no es un desacuerdo: es el redondeo de la fuente.**
One Earth publica la superficie en miles de hectáreas con una sola cifra
significativa, así que «4» significa cualquier cosa entre 3.500 y 4.500 ha, o
sea ±12 % para esta ecorregión. Es el primer caso del catálogo donde **nuestra
medición es más precisa que el dato declarado**, y por eso la ficha dice que la
diferencia cae adentro del redondeo de la fuente en vez de presentarla como una
discrepancia.

### Puntos contra RESOLVE

12 candidatos, **6 adentro y 6 afuera: el 50 %**, el peor del catálogo (el
récord anterior era el 31 % de los manglares, y el lote paleártico había dado
8 %). El motivo es geométrico y no hay forma de evitarlo: Bermuda es un gancho
de islas de unos 2 km de ancho dibujado a escala global, así que la mitad de
los puntos razonables caen en el mar.

Adentro: Devonshire, Warwick, Walsingham (parche 1); St. David's, St. George's
(parche 2); Somerset Village (parche 3).

**Fuera de todo polígono (verificado):** Paget Marsh, Southampton, Spittal Pond,
el centro del parche 3, Ireland Island y Nonsuch Island. Ninguno devolvió un
ECO_ID ajeno —a diferencia de los manglares, donde dos puntos de borde cayeron
en bosque pantanoso de agua dulce— porque alrededor de Bermuda no hay otra
ecorregión: hay océano.

Vale anotar que **Nonsuch Island quedó afuera**. Es la isla donde se recuperó la
cahow, o sea el sitio de conservación emblemático de la ecorregión, y el
polígono no la contiene. No es un error del polígono: es lo que pasa cuando un
mapa global dibuja un archipiélago.

### Física (6 puntos, cero errores de servicio)

| punto | altura | mm/año | T media | viento 10 m | SoilGrids |
|---|---|---|---|---|---|
| p1 Devonshire | 64 m | 1.246,6 | 22,35 | 6,63 m/s | Luvisoles 21 % |
| p1 Warwick | 35 m | 1.246,6 | 22,35 | 6,63 | Cambisoles 12 % |
| p1 Walsingham | 6 m | 1.246,6 | 22,35 | 6,63 | Cambisoles 14 % |
| p2 St. David's | 0 m | 1.204,6 | 22,37 | 6,65 | **sin probabilidad** |
| p2 St. George's | 0 m | 1.204,6 | 22,37 | 6,65 | **sin probabilidad** |
| p3 Somerset | 26 m | 1.246,6 | 22,35 | 6,63 | Cambisoles 17 % |

Altura máxima declarada por la fuente: 79 m. SRTM da 64 m en el punto más alto
medido, que es coherente.

**Los seis puntos devuelven sólo dos climas.** La celda de NASA POWER es de
0,5° × 0,625°, que a 32° N son unos 56 × 59 km: la isla entera entra en una
celda y sobra océano. Cuatro puntos caen en una celda y dos en otra, y adentro
de cada una el dato es idéntico hasta el decimal. **Ésta es la primera
ecorregión del catálogo más chica que la celda de su propia fuente climática**,
y medir «por punto» acá no agrega nada salvo la confirmación de que no agrega
nada. Hay que declararlo, que es lo que hace la ficha.

Lo que el clima sí dice, y es notable:

- **Cero meses por debajo de 25 mm en los seis puntos.** El mes más bajo es
  abril con 72-73 mm y el más alto agosto con 123-125.
- **El reparto más parejo del catálogo**: 51,2 % may-oct contra 48,8 % nov-abr.
  No hay estación seca, así que un aljibe acá no se dimensiona por déficit
  estacional sino por variabilidad interanual y por la tormenta.
- Mes más frío 18,1 °C, mes más cálido 27,5, extremos medios 11,0 y 29,8 °C. La
  fuente dice «sin heladas ni congelamientos registrados» y la fuente botánica
  da zona 9 de rusticidad (límite de frío de −6,6 a −1,1 °C).
- **Viento medio de 6,6 m/s a 10 m, todo el año, con 8,3 en el mes más
  ventoso, y 78 % de humedad relativa.** Es viento de costa expuesta
  permanente, y en una isla de 2 km de ancho no hay sotavento del que valerse.

### Suelo: dos hallazgos, los dos de la misma causa

1. **Dos de los seis puntos devuelven clases SIN probabilidad asociada**
   (St. David's: Arenosols, Albeluvisols, Alisols, Cryosols; St. George's:
   Andosols, Alisols, Durisols, Chernozems). Eso no es una predicción: es el
   relleno de una lista vacía. Ninguna de esas clases tiene el menor sentido
   sobre caliza eólica subtropical —Cryosoles son suelos de permafrost y
   Chernozems de estepa continental—, y la ficha **no nombra ni una**. Hay un
   test que lo verifica clase por clase, porque es exactamente el caso en el que
   esta app imprimiría un número plausible y equivocado.
2. **Donde sí hay dato, la probabilidad máxima es del 12 al 21 %.** SoilGrids
   trabaja a 250 m sobre píxeles cuya mayoría es océano. Las clases que propone
   (Luvisoles, Cambisoles) no contradicen lo que dice la fuente botánica
   —«suelos derivados de caliza, en laderas»— pero tampoco lo confirman, y con
   esa probabilidad no se puede afirmar nada más fino.

## Las fuentes, y las dos que este lote sumó por haberlas leído enteras

El lote de manglares quedó anotado sin ninguna fuente primaria. Éste tiene dos.

1. **One Earth 325** (la ficha de la ecorregión). HTTP 200, leída entera.
2. **The Gymnosperm Database** — `Juniperus bermudiana` L. (1753). HTTP 200,
   leída entera. Es la que da el binomio con autoridad, las dos especies de
   insecto, la hibridación y las reservas.
3. **Public Health (Water Storage) Regulations 1951** (SR&O 69/1951, revisión
   de 1989), vía FAOLEX de la FAO. PDF escaneado con OCR: la herramienta Read no
   lo abre (falta poppler) y el agente de fetch sólo veía los streams
   comprimidos. Se extrajo el texto con `pypdf`, 4 páginas, y se leyeron las
   reglas 3 y 4 en su redacción propia.

### La norma del aljibe, que es lo más útil que esta ficha tiene para decir

Bermuda no tiene río ni lago de agua dulce. El abastecimiento es por captación
de techo **y es obligación legal**, no una recomendación. Las reglas, leídas en
el texto:

- **Regla 3(1):** todo edificio de ocupación humana, o donde se fabrique o se
  sirva comida o bebida, debe tener «not less than four-fifths of its roof
  adequately guttered for catching rain water», o bien una captación de suelo de
  área no menor a 4/5 del techo. Esos cuatro quintos son el **área prescrita de
  captación**.
- **Regla 3(2):** la capacidad de almacenamiento no puede ser menor a «one
  hundred gallons for every ten square feet of the prescribed area».
- **Regla 3(4):** el área de captación «shall be deemed to be its area measured
  horizontally» — proyección en planta, no superficie real del techo.
- **Regla 3(3):** sólo el Ministro puede eximir, y sólo si acepta que no es
  practicable *y* que el edificio puede abastecerse de red.
- **Regla 4:** el tanque se construye de piedra, hormigón o hierro galvanizado,
  va cubierto, y lleva una abertura suficiente para entrar a inspeccionarlo o
  limpiarlo.

**La contradicción de las fuentes secundarias era un error de unidades.** Antes
de leer el texto, dos fuentes daban la regla como «100 galones por cada 10 pies
cuadrados» y como «8 galones imperiales por pie cuadrado del techo total», que
parecen números distintos. Son la misma regla sobre bases distintas:
10 gal/ft² × 4/5 = 8 gal/ft². Una va sobre el área prescrita y la otra sobre el
techo entero. Por eso la ficha nombra la base de la cifra que da.

**Y el galón importa un 20 %.** La norma dice «gallons» sin calificar:

| galón | L/m² de captación prescrita | L/m² de techo total |
|---|---|---|
| imperial (4,54609 L) | **489,3** | 391,5 |
| estadounidense (3,7854 L) | 407,5 | 326,0 |

La ficha da 490 L/m² asumiendo el imperial —que es lo que corresponde a una
norma de Bermuda de 1951— **y dice que la norma no lo califica y que con el
otro serían 408**. Un aljibe dimensionado con el galón equivocado queda un 20 %
chico y no avisa.

Para dar escala: con 489,3 L/m² y 1.246,6 mm/año, el aljibe que la norma exige
guarda el **39 % de lo que esa misma superficie cosecha en un año**, que son
unos 4,7 meses de la lluvia media. Un techo de 100 m² en planta tiene 80 m² de
captación prescrita y le corresponden **39 m³ de aljibe**, contra una cosecha
bruta anual de unos 100 m³. Es un dimensionado enorme comparado con cualquier
aljibe de campo, y tiene sentido: no hay otra fuente.

## Las dos cifras de la mortandad del cedro

Hay **dos respuestas publicadas a la misma pregunta** y ninguna fuente las
concilia:

- **One Earth** (citando a Rueger y von Wallmenich 1996): el 95 % de los cedros
  que quedaban, destruido **entre 1946 y 1951**.
- **La fuente botánica** repite ese dato y cita además a **Adams 1995**: el 90 %
  de los árboles muerto ya **en 1955**, y el 99 % **en 1978**.

No son la misma medición con otro redondeo: son fechas y porcentajes distintos,
y seguramente universos distintos (los que quedaban contra todos los árboles).
La ficha **da las dos y dice que la cifra depende de cuál se cite**, con un test
que verifica que no aparezca ningún promedio. Promediarlas sería inventar una
tercera que nadie midió.

Las dos especies de insecto, que One Earth no nombra: **Lepidosaphes newsteadi**
y **Carulaspis minima**, introducidas del continente norteamericano antes de
1942. La reforestación con una cepa resistente devolvió la especie del 1 % a
cerca del 10 % de su distribución original.

## Lo que la fuente botánica tiene y la de la ecorregión no

- **La hibridación con *Juniperus virginiana* introducido** (Adams y Wingate
  2008). Es el riesgo que decidió el delta forestal: plantar «cedro de Bermuda»
  sin procedencia verificada mete el híbrido en el único lugar del mundo donde
  vive la especie. One Earth no lo menciona.
- **Dónde está el reservorio genético**: «Most old pure strain junipers that
  survived the great scale epidemic are found in cemeteries, parks and private
  gardens» (Wingate et al. 2011). Los viejos de cepa pura no están en las
  reservas: están en los jardines. No entró en la ficha por espacio, pero es el
  dato que haría falta para cualquier trabajo de propagación.
- **12 reservas naturales que suman unas 48 ha**, más 63 parques. Paget Marsh
  (25 acres) es el mejor remanente de cedro, palmito y manglar juntos. One Earth
  dice sólo que las áreas protegidas son «limitadas en superficie pero completas
  y bien gestionadas», y su campo de nivel de protección es N/A.

## Decisiones

**Reserva en +30, el techo del catálogo.** Es la novena ficha en el techo y la
primera fuera de África. Lo pide el recuento: queda cerca del 10 % de la
vegetación nativa, el árbol que le da nombre al bioma está en peligro crítico,
las turberas interiores pasaron de 1,16 a 0,48 km² y ya se extinguieron al menos
16 insectos endémicos. El techo sigue siendo una decisión abierta de Jonatan
(ver el lote de manglares): Bermuda es otro caso que querría decir «proteger
urgente» y sólo puede decir «proteger».

**Forestal en −30, que neto da −15.** El +15 del bioma 3 supone pinares de
montaña con fuego recurrente y manejo de combustible. Acá no hay fuego ni
montaña: hay 40 km² y la especie dominante en CR. El neto tiene que dar
negativo, con un test que lo verifica, o la app recomendaría producción forestal
sobre el único hábitat de la especie.

**Binomio sólo donde hay fuente que lo publique.** One Earth no da un solo
nombre latino en toda la página. Los dos enebros llevan binomio porque están
verificados en la fuente botánica; el palmito, el olivillo y los mangles van con
el nombre común con que ella los nombra. Es la regla que ya fijó el lote de las
salinas: una especie con paréntesis afirma un binomio citado.

**Tiene cultivos y no va a `SIN_CULTIVOS`.** A diferencia de los manglares, acá
el cultivo no es algo que «no corresponde»: no hay estación muerta y el
territorio está trabajado hace cuatro siglos. Lo que limita es el agua potable y
la superficie, y eso se dice en las razones, no sacándole el campo.

## Una red que faltaba y que este lote encontró

El it «el techo de reserva sigue siendo 30» de `fichasDeltaNigerYSudd.test.ts`
mira **sólo `BIOMAS_REGIONALES_AFRICA` y `BIOMAS_GLOBALES`**: dos de los trece
bloques del catálogo. Bermuda entró al techo desde el bloque de América y ese
test no se movió, que es justo la prueba de que no veía nada afuera de África.
Una ficha de cualquiera de los otros once bloques podía poner reserva 40 sin que
nada lo notara.

Quedó arreglado así: el it africano conserva su lista por bloque pero su nombre
ahora dice lo que de verdad mide («ocho fichas africanas»), y la verificación
del tope sobre `{ ...BIOMAS, ...BIOMAS_REGIONALES, ...BIOMAS_GLOBALES }` vive en
`fichaBermuda.test.ts`. De paso apareció que el piso del catálogo es 0 y lo
tiene una sola ficha, el delta del Nilo, donde el 0 es deliberado y lleva razón
escrita.

Es el cuarto caso registrado del mismo patrón: un criterio escrito para una
parte del catálogo que se lee como si valiera para todo.

## Lo medido y no usado

- La humedad relativa (78 % media) y el mes más ventoso por separado: entraron
  sólo como cifra en la razón de frutales.
- La descripción morfológica del cedro (hasta 15 m, corteza exfoliante en tiras,
  conos azules pruinosos de 4-5 × 6-8 mm con 1-2(-3) semillas) y sus cuatro
  sinónimos: no entraron. La ficha de ecorregión no es una ficha de especie.
- Que la especie plantada es «more hurricane resistant» (Wingate et al. 2011) y
  que está naturalizada en Santa Elena.
- Los ejemplares notables cultivados de Sídney y Auckland, y que de los
  silvestres no hay datos publicados («I have seen no data on trees in
  habitat»).
- Que la norma exige que el tanque permita entrar a limpiarlo, y la frecuencia
  de limpieza que una fuente secundaria da como seis años: **no está en las
  reglas 3 y 4 que leí** y no se afirmó.

## Pendientes que deja

- **Nonsuch Island queda fuera del polígono**, igual que el yaéré de Waza en el
  72 y el delta del Níger en el 111. Van tres sitios emblemáticos afuera de su
  propia ecorregión.
- La frecuencia de limpieza del aljibe: habría que leer el resto del
  instrumento o el Public Health Act 1949 para confirmarla.
- Si la norma de 1951 fue enmendada después de la revisión de 1989. El PDF es la
  revisión del 89 y no se encontró texto oficial más nuevo en gov.bm.

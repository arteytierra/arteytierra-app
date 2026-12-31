# Relevamiento de las cinco paleárticas que cierran el bioma 9

Medido el 18/12/2026. Las cinco fichas se escribieron el 18/12/2026 en
`biomasRegionalesPalearticoAsia.ts`. Esto es el relevamiento del que salieron.

Las cinco son humedales templados del este de Asia (China, Rusia), reino
Palearctic, y son las últimas del bioma 9 en el mundo sin ficha. El test
`fichasSalinasBioma9.test.ts` ya fija sus ECO_ID en `SIN_FICHA_EN_EL_MUNDO`,
así que al escribirlas hay que **sacarlas de esa lista y corregir la resta**
(hoy dice `8 + 1 + 8 + 8 - 5 === 20`).

## Dónde van

No hay tabla para el Paleártico asiático: los ECO_ID del bioma 9 están
repartidos por región (744 y 745 en Norte de África, 747 en Medio Oriente, 735
en Europa UE). Hace falta un archivo nuevo, `ecorregionesPalearticoAsia.ts`,
exportando `ECO_ID_PALEARTICO_ASIA`, agregado a `RESTO_DEL_MUNDO` en
`ecorregiones.ts` (hay un test que verifica que los bloques son disjuntos).

## Superficie medida contra la declarada

El `%` es la diferencia entre lo que mide el polígono de RESOLVE y lo que
declara One Earth.

| ECO_ID | Nombre | Medido km² | Declarado km² | Dif. | Parches |
|---|---|---|---|---|---|
| 741 | Amur meadow steppe | 123.352 | 123.510 | 0,13 % | 2 (59 % / 41 %) |
| 742 | Bohai Sea saline meadow | 11.538 | 11.580 | 0,36 % | 2 (74 % / 26 %) |
| 743 | Nenjiang River grassland | 23.173 | 23.250 | 0,33 % | 2 (93 % / 7 %) |
| 746 | Suiphun-Khanka meadows | 33.812 | 33.830 | **0,05 %** | 1 |
| 748 | Yellow Sea saline meadow | 5.331 | 5.330 | **0,02 %** | 1 |

Las dos últimas son las mediciones más ajustadas de todo el catálogo (la marca
anterior era el Makgadikgadi con 0,17 %). Total: 197.206 km², más que las ocho
fichas afrotropicales del bioma 9 juntas.

## Los 25 puntos contra RESOLVE

25 consultas, cero errores de servicio. Dos hallazgos:

**La boca del Huang He cae fuera de todo polígono.** Es el mismo patrón que el
75 con la boca del Zambeze: el polígono de una ecorregión costera no llega al
mar, justo donde se mide el sedimento que la construye. La fuente dice que el
río aporta mil millones de toneladas al año y que la tierra avanza más de
30 km²/año; ese punto no es de la ecorregión según RESOLVE.

**Zhalong NNR devuelve 734, otra ecorregión y otro bioma.** One Earth dice que
«dos reservas dentro de la ecorregión protegen el hábitat de humedal restante:
Zhalong (2.100 km²) y Jilin Momoge (1.440 km²)». Momoge sí da 743; Zhalong da
734, Mongolian-Manchurian grassland, bioma 8. La mitad más grande de la
protección declarada del 743 está, medida, afuera. Esto hay que escribirlo en
la ficha: es la diferencia entre lo que la fuente atribuye y lo que el polígono
contiene.

Resto de los puntos: el 741 da 741 en los **7 de 7**, Khabarovsk incluido
(estaba puesto como control de borde). El 746 da 746 en los **5 de 5**,
incluido el centro de la lámina del lago Khanka, la única salida del lago
(Song'acha) y el corredor del tigre de Dongfanghong. En el 748 los dos
controles acotan bien: la boca del Yangtze da 657 (bosque siempreverde de la
llanura del Changjiang, bioma 4) y la península de Shandong queda fuera de todo
polígono — la ecorregión es la franja de Yancheng y nada más.

## Lo que dice la fuente (One Earth, las cinco páginas leídas)

- **741** PA46 · Rusia y China · objetivo 34 % · protección **4** (el más bajo
  de las cinco). Media anual 1,0 °C, máx. 26,6 °C, 608,3 mm/año, 126 m de
  altitud media. Más del 35 % convertido a cultivo, 0,25 hab/ha. Esturión
  kaluga (*Huso dauricus*) como especie bandera; tigre siberiano «possibly
  extinct» en la parte oriental. **La fuente publica un «minimum yearly average
  of 129.0 ºC»**, que no existe en ningún clima de la Tierra: es un error de
  signo o de tipeo, y el relevamiento de NASA POWER que quedó corriendo da el
  número real.
- **742** PA49 · China · objetivo 21 % · protección 8. *Imperata cylindrica*
  tierra adentro, *Suaeda salsa* hacia el mar. Reserva del delta del Amarillo:
  1.530 km², 131 km de costa, tres cuartos humedal. 300 cigüeñas orientales
  (~10 % mundial). Reserva creada en 1992 sin fondos; en 2002 se desvió agua y
  se ajustó el sedimento para crear bancos e islas. **No da clima ni suelos.**
- **743** PA44 · China · objetivo 10 % · protección 9. Seis de las quince
  especies de grulla del mundo, más del 95 % de las grullas siberianas. El dato
  de manejo: la restauración por inundación controlada tiene que acertar la
  profundidad, porque *Scirpus planiculmis* —el junco del que se alimentan—
  declina tanto si el agua es muy somera como si es muy profunda. Salinización
  por desvío de agua para riego. Escribe *Phragmites communis*, sinónimo
  antiguo de *P. australis*. **No da clima.**
- **746** PA46 · Rusia y China · objetivo 27 % · protección 8. Media 5,4 °C,
  mensuales de −18,3 a 21,5 °C, ~600 mm con pico en agosto. Más de 700 plantas
  terrestres y 525 acuáticas; refugio del Pleistoceno tardío. **El 80 % de los
  humedales de tierras bajas convertido a agricultura, y del lado chino quedan
  menos de 200 km² inalterados.** Mayor población reproductora mundial de grulla
  de corona roja.
- **748** PA50 · China · objetivo 45 % · protección **10** (el único del
  catálogo con el máximo). 800–1.200 mm, enero 2–4 °C, julio 26–29 °C, tifones.
  Yancheng 3.690 km² con núcleo de 234 km²; 381 especies de ave; 40 % de la
  población mundial de grulla de corona roja. Dafeng Milu, 27 km², con el ciervo
  del padre David reintroducido (950 cabezas en 2006, llegados del Reino Unido
  en 1986). Más de 2.000 años como principal centro de producción de sal de
  China. *Psephurus gladius* sin registro hace más de diez años.

Dos erratas más de la fuente, para no copiarlas: el 748 escribe «Huai He
(Yellow)» como si el Huai He fuera el río Amarillo (es el Huang He), y el 742 y
el 748 se contradicen sobre la colonia de *Saunders's gull* (uno dice «uno de
los cuatro sitios de cría del mundo», el otro «la mayor colonia del mundo»).

## El maíz templado falta en el catálogo de especies

Los cultivos reales de las cinco son arroz, soja, maíz, trigo, sorgo, mijo y
colza. De ésos, `arroz`, `soja`, `trigo`, `sorgo`, `mijo`, `colza`, `cebada`,
`avena`, `girasol` y `alfalfa` existen como id. **El maíz no**: el único id es
`maiz_tropical`, y el maíz de Heilongjiang es templado, de otro ciclo y otra
variedad. Poner `maiz_tropical` en estas fichas sería el error que el contrato
prohíbe —un id plausible y equivocado—, así que queda afuera y se suma a los
faltantes del catálogo junto con sandía, mijo africano, poroto arbustivo y
tabaco. Manchuria es la cuna de la soja, así que ese sí va.

## Qué falta

1. La física por punto: quedó corriendo (18 puntos × altura, clima y suelo) y
   su salida va a `fisico5.txt` en el mismo directorio. Es lo que da la
   temperatura real del 741 y el reparto de suelos de las cinco, que la fuente
   no publica para el 742 ni el 743.
2. Escribir las cinco fichas, el archivo de mapeo y el test.
3. Sacar los cinco ECO_ID de `SIN_FICHA_EN_EL_MUNDO` y corregir la resta.
4. Compuerta, commit, push y verificar los dos dominios.

## Corrección del 31/12/2026: en el 748 sí hiela

La ficha del mar Amarillo decía «tampoco hay helada: cero meses con la media bajo
cero», y de ahí sacaba que «la ventana de huerta es todo el año». **La primera
mitad no se sigue de la segunda**: una media mensual sobre cero no es una noche
sobre cero. Con la serie diaria de NASA POWER (T2M_MIN, 1991-2020):

| Punto | Noches bajo cero por año | Mínimo medio de enero | Mínimo absoluto |
|---|---|---|---|
| 33,55 N / 120,50 E (Yancheng) | 25,7 | 0,8 °C | −11,4 °C |
| 33,00 N / 120,80 E (Dafeng Milu) | 52,2 | −0,8 °C | −13,7 °C |
| 33,80 N / 120,45 E (costa) | 7,2 | 2,5 °C | −8,7 °C |

Casi todas caen de diciembre a febrero. Los puntos están sobre el borde del mar y
la celda mezcla agua, así que tierra adentro hiela más, no menos. El puntaje de
huerta (−15) no se movió: lo que cambió es lo que la ficha dice que se puede
hacer en invierno.

**Regla para el próximo lote:** «no hiela» se afirma con mínimas diarias, no con
medias mensuales.

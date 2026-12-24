# Carbono del suelo por práctica: qué publica la literatura

Relevado el 24/12/2026, para `apps/terreno/lib/carbono.ts`, que hoy imprime
una captura anual y una proyección a diez años en el informe del comitente
**con cinco tasas sin una sola fuente citada**.

Este archivo no cambia ningún número. Dice qué dicen las fuentes, con qué
profundidad de muestreo y sobre qué horizonte, para que la corrección se
decida mirando la literatura y no la opinión del programa. Las cifras se
tomaron de resúmenes y abstracts, no de los artículos completos: donde eso
importa está dicho.

## Lo que hay hoy en el código

```ts
pastoreo        0,5   tC/ha/año
cobertura       0,3
agroforesteria  1,5
compost         0,4
no_laboreo      0,2
```

`calcularCarbono` **suma** las tasas de las prácticas activas, multiplica por
la superficie y por 44/12, y proyecta `captura_anual × 10`. Con las cinco
prendidas da 2,9 tC/ha/año, o sea 10,6 tCO₂e/ha/año, que está por encima de
todo lo publicado para cualquier combinación de prácticas.

El stock actual se calcula a **30 cm** (`prof_cm = 30`).

## Qué publica cada práctica

### Pastoreo regenerativo (AMP) — hoy 0,5

No hay metaanálisis formal. Son estudios sueltos y se contradicen por un
orden de magnitud:

- **Johnson et al. (2022)**, PeerJ, ranchos del sudeste de Estados Unidos:
  la diferencia entre establecimientos AMP y convencionales, repartida sobre
  los 17,6 años promedio de adopción, da **0,51 tC/ha/año**. Es el que más se
  parece al 0,5 del código, y el único con un horizonte largo declarado.
- **Mehre et al. (2024)**, Journal of Environmental Management, Ontario:
  **0,957 tC/ha/año** para AMP contra 0,507 para pastoreo continuo.
- **Stanley et al. (2018)**, Agricultural Systems: **3,59 tC/ha/año** sobre
  cuatro años. Es la cifra más citada y la más discutida; cuatro años es muy
  poco para una tasa de equilibrio.
- **Mosier et al. (2021)**: reporta una diferencia de stock, no una tasa:
  9 tC/ha más bajo AMP.

Una revisión del conjunto ubica las tasas de pastizales entre **0,03 y 1
tC/ha/año** y califica el potencial de AMP como disputado.

### Cobertura permanente del suelo — hoy 0,3

Es la práctica mejor establecida de las cinco.

- **Poeplau & Don (2015)**, Agriculture, Ecosystems & Environment, 33
  estudios: **0,32 ± 0,08 tC/ha/año**, a unos **22 cm** de profundidad, sobre
  períodos de hasta 54 años **sin saturación observada**. Es el valor de
  referencia y es el que el código ya tiene, por casualidad o por memoria.
- **Jian et al. (2020)**, Soil Biology and Biochemistry, dataset global más
  grande: **0,56 tC/ha/año**.
- Experimentos de largo plazo de América del Norte: **0,24 tC/ha/año** a
  0–15 cm, con el clima como principal predictor de la variación.
- Metaanálisis en sistemas de maíz, a 0–30 cm: **0,88 tC/ha/año**.

El rango 0,24–0,88 se explica sobre todo por la profundidad de muestreo. Hay
además una crítica publicada —«Cover crops do not increase soil organic
carbon stocks as much as has been claimed» (Global Change Biology, 2023)—
que vale leer antes de defender cualquiera de estos números.

### Agroforestería / silvopastoril — hoy 1,5

La dispersión es de un factor 20 y es la práctica peor acotada:

- Metaanálisis de China, 43 estudios: **0,23 tC/ha/año** en el horizonte
  superficial, 0,08 en el subsuelo superior, 0,02 más abajo.
- Revisión con 27 estudios de suelo: **1,4 tC/ha/año** agrupando toda la
  agroforestería; los sistemas agrosilvopastoriles son los más altos con una
  mediana de 2,2.
- **Feliciano et al.**: **4,38 tC/ha/año** para silvopastoril a nivel global,
  y **6,54** en América Latina. Está muy por encima del resto.
- Modelación mediterránea: **0,14–0,68 tC/ha/año**.

Cuidado con una confusión que aparece en las fuentes secundarias: 6,42
tC/ha/año circula atribuido a silvopastoril, pero es **biomasa aérea**, no
suelo. acequia calcula suelo.

### Compost y enmiendas orgánicas — hoy 0,4

**Acá está el error de forma, y es el más serio de los cinco: no es una tasa
anual, es un pulso.**

- **Silver et al. (2018)**, California: una aplicación única de 0,25 pulgadas
  de compost dio **2,1 ± 1,0 tC/ha el primer año**. Es un valor de primer
  año, no una tasa sostenida.
- **Mayer & Silver (2022)**, Ecological Applications: el efecto de la
  enmienda sigue creciendo unas dos décadas hasta un máximo de **+1,64 a
  2,09 tC/ha** respecto del testigo. Es el total acumulado, no por año.
- Una aplicación única de 14 tC/ha mantuvo entre 1,8 y 2,6 tC/ha de más a
  los tres años.
- **Gravuer et al. (2019)**, Global Change Biology, 92 estudios en pastizales
  áridos, semiáridos y mediterráneos: encuentra aumento de carbono y de
  capacidad de retención de agua, pero también **más emisión de CO₂ del
  suelo**, que compensa parte de la ganancia. Los resúmenes no dan tasa
  anual; para obtenerla hay que ir al artículo (10.1111/gcb.14535).
- Ensayos del oeste de Estados Unidos donde el compost **no** aumentó el
  stock.

Modelado como 0,4 tC/ha/**año**, a diez años el código acumula 4 tC/ha donde
la literatura reporta unos 2 tC/ha **en total** y por una sola aplicación.

### Siembra directa / sin laboreo — hoy 0,2

- **Luo, Wang & Sun (2010)**, Agriculture, Ecosystems & Environment, 69
  experimentos pareados con muestreo **más profundo que 40 cm**: el carbono
  sube **+3,15 ± 2,42 t/ha en los primeros 10 cm** y baja **−3,30 ± 1,61
  t/ha entre 20 y 40 cm**. Conclusión del trabajo: pasar a siembra directa
  **no aumenta el stock total hasta los 40 cm**; lo redistribuye en el
  perfil.
- Un metaanálisis de 2016 sobre suelos chinos llega a lo mismo: las
  ganancias que se ven muestreando sólo la superficie desaparecen al incluir
  muestras profundas.
- Las tasas que circulan para no laboreo van de **0,1 a 0,57 t/ha/año** (West
  y Post 2002, VandenBygaart 2003, Ogle 2005, Virto 2012), casi siempre con
  muestreo somero.

El 0,2 del código no es absurdo **si se declara que se mide a 0–30 cm**. Lo
que no se puede hacer es presentarlo como carbono agregado al suelo sin
decir que debajo de esa profundidad el efecto se cancela.

## Los tres problemas de método, que importan más que los valores

**1 · La profundidad gobierna el número, y acá se suman tasas de
profundidades distintas.** 0,32 es a 22 cm, 0,24 a 15 cm, 0,88 a 30 cm, y el
dato de no laboreo cambia de signo según se mida a 10 o a 40 cm. Sumar cinco
tasas medidas a profundidades distintas, y aplicarlas a un stock calculado a
30 cm, no tiene sentido dimensional aunque el resultado parezca razonable.

**2 · Una enmienda no es una tasa.** El compost es un evento con un efecto
que se acumula y satura; el resto son regímenes de manejo con una tasa
mientras duran. Mezclarlos en la misma lista y multiplicar todo por los años
es lo que produce el número más inflado.

**3 · La suma no es el modelo que usa nadie.** El Refinamiento 2019 de las
Guías del IPCC no suma tasas: multiplica factores (FLU × FMG × FI) sobre un
stock de referencia y converge a un **nuevo equilibrio en 20 años** por
defecto. Lo que la literatura sí muestra es **sinergia** entre pares de
prácticas —siembra directa con cobertura rinde más que cada una por
separado, y en trigo de secano la combinación da +28,5 % de carbono orgánico,
amplificado a partir de los diez años de adopción— pero nadie publicó el
apilado de cinco, y la suma de las cinco de acequia queda por encima de todo
lo publicado.

Que la proyección sea lineal a diez años, en cambio, **es defendible** para
las prácticas de manejo: Poeplau & Don no observan saturación hasta los 54
años. El problema no es la linealidad: es el valor de partida y la mezcla de
pulsos con regímenes.

## El equivalente en autos

`autos_equiv_anio: captura_anual / 4.6` usa 4,6 tCO₂e por auto y año, que es
la cifra de la **EPA de Estados Unidos** para un vehículo de pasajeros
típico. Es correcta y está sin citar; además es de allá, y un auto argentino
promedio recorre menos kilómetros.

## Qué hacer, en orden de cuánto corrige

1. **Sacar el compost de la lista de tasas anuales.** Es el cambio que más
   corrige y el único que arregla un error de forma y no de valor.
2. **Declarar la profundidad de cada tasa** en la estructura, y no aplicar
   ninguna a un stock de otra profundidad sin decirlo.
3. **Citar las cinco fuentes** en el código y mostrarlas en el informe, como
   ya hacen los demás motores de acequia.
4. **Acotar la suma.** O un tope declarado, o el método multiplicativo del
   IPCC, que es el que tiene estatus oficial.
5. Declarar de dónde sale el 4,6 del equivalente en autos.

Los puntos 1, 2 y 4 **cambian un número que ya sale impreso en el informe de
un comitente**, así que no se tocaron sin que Jonatan lo decidiera.

## Qué quedó implementado, el 24/12/2026

Jonatan decidió corregir todo y citar las fuentes. `lib/carbono.ts` quedó así:

| práctica | forma | valor | rango publicado | profundidad | fuente |
|---|---|---|---|---|---|
| Pastoreo AMP | régimen | 0,51 tC/ha/año | 0,03–1 | sin verificar | Johnson et al. (2022) |
| Cobertura | régimen | 0,32 tC/ha/año | 0,24–0,40 | 22 cm | Poeplau & Don (2015) |
| Agroforestería | régimen | 1,4 tC/ha/año | 0,23–4,38 | sin verificar | revisión de 27 estudios |
| Compost | **pulso** | 2,1 tC/ha por aplicación | 1,1–3,1 | sin verificar | Silver et al. (2018) |
| Siembra directa | régimen | **0** tC/ha/año | 0–0,57 | 40 cm | Luo, Wang & Sun (2010) |

Las cuatro decisiones que esa tabla contiene:

- **El compost dejó de ser una tasa anual.** Hay dos formas de captura,
  `regimen` y `pulso`, y los pulsos entran una sola vez en la proyección a
  diez años en vez de multiplicarse por diez.
- **La siembra directa quedó en cero** y la práctica se sigue ofreciendo: con
  muestreo profundo redistribuye el carbono en el perfil en vez de agregarlo,
  y el informe lo dice con todas las letras. Vale por la erosión, la
  infiltración y la estructura.
- **La profundidad se declara, y `null` cuando no se verificó.** No se rellena
  con un supuesto, que es la regla de degradar avisando.
- **Con tres o más regímenes a la vez el total se declara techo y no
  expectativa** (`cota_superior`), porque la literatura muestra sinergia entre
  pares de prácticas pero nadie publicó el apilado de cinco. El método
  multiplicativo del IPCC queda pendiente; mientras tanto, sumar con el aviso
  puesto es menos malo que sumar en silencio.

Cómo cambian los números, con las cinco prácticas prendidas y por hectárea:
la captura anual pasa de 10,6 a **8,2 tCO₂e/ha/año**, y el total a diez años
de 106,3 a **89,5 tCO₂e/ha** (81,7 de los regímenes más 7,7 del pulso del
compost, contado una vez). Con el par que viene prendido por defecto
—pastoreo y cobertura— el cambio es casi nulo: de 2,93 a 3,04 tCO₂e/ha/año.

Lo que **no** se hizo: implementar el método multiplicativo del IPCC,
verificar la profundidad de muestreo de Johnson et al. y de la revisión de
agroforestería, y leer los artículos completos de Gravuer et al. y Feliciano
et al. Las tres cosas están pendientes y ninguna invalida lo de arriba.

## Fuentes

- Poeplau, C. & Don, A. (2015). Carbon sequestration in agricultural soils
  via cultivation of cover crops — a meta-analysis. *Agriculture, Ecosystems
  & Environment* 200: 33–41.
- Jian, J. et al. (2020). A meta-analysis of global cropland soil carbon
  changes due to cover cropping. *Soil Biology and Biochemistry* 143: 107735.
- Luo, Z., Wang, E. & Sun, O. J. (2010). Can no-tillage stimulate carbon
  sequestration in agricultural soils? A meta-analysis of paired
  experiments. *Agriculture, Ecosystems & Environment* 139: 224–231.
  doi:10.1016/j.agee.2010.08.006
- Johnson, D. et al. (2022). Adaptive multi-paddock grazing management's
  influence on soil food web community structure. *PeerJ* 10: e13750.
- Mehre et al. (2024). Adaptive multi-paddock grazing increases soil carbon
  stocks and decreases the carbon footprint of beef production in Ontario,
  Canada. *Journal of Environmental Management*.
- Stanley, P. L. et al. (2018). Impacts of soil carbon sequestration on life
  cycle greenhouse gas emissions in Midwestern USA beef finishing systems.
  *Agricultural Systems* 162: 249–258.
- Gravuer, K. et al. (2019). Organic amendment additions to rangelands: a
  meta-analysis of multiple ecosystem outcomes. *Global Change Biology*.
  doi:10.1111/gcb.14535
- Silver, W. L. et al. (2018). Carbon sequestration and greenhouse gas
  mitigation potential of composting and soil amendments on California's
  rangelands.
- Mayer, A. & Silver, W. L. (2022). The climate change mitigation potential
  of annual grasslands under future climates. *Ecological Applications*.
- IPCC (2019). *2019 Refinement to the 2006 IPCC Guidelines for National
  Greenhouse Gas Inventories*, vol. 4, cap. 2 y 5.
- US EPA. Greenhouse Gas Emissions from a Typical Passenger Vehicle.

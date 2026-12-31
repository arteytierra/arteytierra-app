# El indicador de regeneración hídrica

Relevado el 26/12/2026, para la última pieza del plan de seis. El motor es
`apps/terreno/lib/regeneracion.ts` y se ve en `/bitacora`.

El plan pedía agua retenida e infiltrada, cobertura y carbono, con método y
fuentes declarados, y avisaba del riesgo: sin una serie detrás sería una nota de
la A a la F con otro nombre.

## Por qué no da una nota

Para sumar las cuatro partes hay que decidir cuánto carbono vale un milímetro de
agua. No se encontró ninguna publicación que lo decida. Lo que sí está publicado
es cómo juntar partes que no se suman: el principio «One Out, All Out» del
indicador ODS 15.3.1 de Naciones Unidas, donde alcanza con que una empeore.

Las partes de aquel indicador son cobertura de la tierra, productividad y
carbono orgánico. Las de éste son otras, así que **no es el ODS 15.3.1** y la
pantalla lo dice.

## Qué se califica

| Parte | De dónde sale | ¿Se califica? |
|---|---|---|
| Cobertura | Tendencia del vigor sin la lluvia (`tendencia.ts`) y suelo cubierto contado a pie | Sí |
| Agua que entra al suelo | Número de curva según el suelo cubierto que se contó | Sí, pero no es una segunda prueba: sale de la misma caminata |
| Agua guardada | Espejo por satélite y volumen útil de las reservas del proyecto | No: sube y baja con la lluvia y el uso |
| Carbono | Mapa mundial y tasas publicadas | No: ninguno se entera de lo que pasó en ese suelo |

## Las tablas

**TR-55, tabla 2-2c, pastizal (zona húmeda).** Condición pobre con menos de 50 %
de suelo cubierto, regular entre 50 y 75, buena con más de 75.

| Condición | A | B | C | D |
|---|---|---|---|---|
| Pobre | 68 | 79 | 86 | 89 |
| Regular | 49 | 69 | 79 | 84 |
| Buena | 39 | 61 | 74 | 80 |

**TR-55, tabla 2-2d, «Herbaceous» (zona árida y semiárida).** Pobre con menos de
30 %, regular entre 30 y 70, buena con más de 70. El grupo A no está publicado,
y ahí el motor no da número.

| Condición | A | B | C | D |
|---|---|---|---|---|
| Pobre | – | 80 | 87 | 93 |
| Regular | – | 71 | 81 | 89 |
| Buena | – | 62 | 74 | 85 |

Qué tabla corresponde lo decide el índice de aridez del PNUMA: debajo de 0,5 es
semiárido o más seco.

## Qué se leyó y cómo

| Fuente | Cómo se leyó |
|---|---|
| Naciones Unidas, metadatos del ODS 15.3.1 | Entero |
| TR-55, 2.ª ed. (1986), tablas 2-1, 2-2c y 2-2d | El texto escaneado del ejemplar de govinfo.gov. El test las transcribe aparte y las compara celda por celda con las del motor |
| TR-55, límites del método (p. 2-11): menos exacto con menos de media pulgada de escurrimiento o con un número de curva menor que 40 | La página, en el texto del mismo ejemplar de govinfo.gov (31/12/2026). Desde ese día los dos límites se avisan también en Cuenca y en Swales |
| Evans y Love (1957), el punto al paso | **Sólo el resumen del artículo** |

## Qué es criterio propio

- **Cien puntos por caminata.** De ahí sale el cambio mínimo que se nombra: dos
  proporciones con cien puntos cada una difieren hasta 14 puntos por azar, con
  95 % de confianza. Supone puntos independientes; en un campo de manchones
  grandes el error es mayor.
- **El mismo lugar son 200 m:** cien puntos cada dos pasos son unos 150 m de
  caminata, más el error del teléfono.
- **La misma época son 45 días** alrededor del aniversario.
- **Si hay varios lugares, manda el que más cayó.** Es el mismo principio de
  arriba, aplicado adentro del predio.

## Qué queda flojo

- El suelo cubierto representa el lugar donde se caminó y no el predio. Por eso
  el agua se da por hectárea y no se multiplica por la superficie.
- El método supone un pastizal. En un cultivo o en un monte no vale.
- En un suelo que se agrieta, la cuenta es para cuando ya está mojado.
- Pasar un cultivo a pastizal cambia el vigor sin que el campo se regenere. El
  satélite no lo distingue, y la pantalla manda a mirar qué creció.

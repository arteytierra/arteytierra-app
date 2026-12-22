# Las nueve taigas paleárticas — bioma 6 completo

19/12/2026. ECO_ID 710, 712, 713, 714, 715, 716, 718, 719 y 720: las nueve
ecorregiones del bioma 6 (bosque boreal / taiga) que tiene RESOLVE en el mundo
entero. Con este lote el bioma queda cerrado, y es el tercer bioma completo del
catálogo después del 3 (coníferas tropicales, cerrado ayer con Bermuda) y del 14
(manglares).

## Por qué este bioma

El medidor (`node _research/medir-cobertura-fichas.mjs`) lo listaba con nueve
faltantes, que eran todas las que tiene. Las nueve son paleárticas y ninguna
tenía ficha: un lote cierra un bioma entero.

## Áreas: la medición propia contra la del dataset y contra la publicada

Medido con `resolve-area-por-parche.py`, cotejado contra el campo `Shape__Area`
del propio FeatureServer de RESOLVE (viene en grados cuadrados; se convierte con
el coseno de la latitud del centro) y contra el `Ecoregion Size (1000 ha)` que
publica One Earth.

| ECO | parches | medido km² | dataset km² | One Earth km² | vs dataset | vs One Earth |
|---|---|---|---|---|---|---|
| 710 | 3 (hoyos −183.607) | 4.093.273 | 4.113.741 | 3.908.790 | −0,5 % | **+4,7 %** |
| 712 | 1 | 15.214 | 15.248 | 15.260 | −0,2 % | −0,3 % |
| 713 | 15 | 146.280 | 147.350 | 146.770 | −0,7 % | −0,3 % |
| 714 | 2 (hoyos −290.815) | 1.179.444 | 1.178.112 | 1.128.410 | +0,1 % | **+4,5 %** |
| 715 | 3 (hoyos −20.757) | 396.330 | 397.327 | 402.910 | −0,3 % | −1,6 % |
| 716 | 1 | 68.306 | 68.459 | 68.860 | −0,2 % | −0,8 % |
| **718** | 2 | **199.198** | **199.523** | **26.790** | **−0,2 %** | **+643,6 %** |
| 719 | 1 | 173.843 | 174.257 | 175.000 | −0,2 % | −0,7 % |
| 720 | 1 | 1.689.803 | 1.693.603 | 1.674.260 | −0,2 % | +0,9 % |

**Total ≈ 7,96 millones de km².**

Lo que esta tabla demuestra, y es el hallazgo central del lote: la medición
propia coincide con el dataset dentro del ±0,7 % en las nueve. Por lo tanto el
script lee bien el polígono, y donde One Earth difiere, el número que no cierra
es el publicado. El 718 difiere por un factor de 7,4.

Se intentó una cuarta fuente y no se pudo: DOPA Explorer del JRC redirige
(HTTP 302 a una página general de biodiversidad) y worldwildlife.org devuelve
403 a clientes automatizados. No se insistió.

## Las dos anomalías de la fuente

**1. La superficie del 718.** Declara 26.790 km² para un polígono de 199.523.
Lo refuerza que la misma entrada declare `Protection Level 9` sobre 10 cuando
el resto del bioma va de 1 a 3, y `Conservation Target 41 %` cuando el resto va
de 67 a 93. Los tres números anómalos juntos sugieren que la ficha de One Earth
del 718 describe otra entidad —plausiblemente sólo la porción mongola, donde
Khan Khentii, Gorkhi-Terelj y Onon-Balj cubren más de la mitad—. Como esta app
resuelve la ecorregión por el polígono, la ficha dice que esa superficie y esa
protección no describen lo que el polígono contiene, y la razón de reserva
arrastra la salvedad.

**2. El clima repetido entre el 710 y el 718.** One Earth publica cifras
climáticas idénticas en las dos páginas: «suroeste −20,7 a 17,1 °C, media anual
−1,7 °C, 356 mm; noreste media anual −11,2 °C, −37,2 a 15,9 °C, 288 mm». El 718
está centrado en 51° N a 1.100 m y el 710 va de 55 a 67° N: no pueden compartir
clima. Era una predicción falsable antes de medir, y la física la confirmó: el
710 da medias de −1,9 a −9,5 °C con 394 a 710 mm, y el 718 da −1,2 y +0,2 °C
con 339 y 363 mm. Las dos fichas publican lo medido, no lo repetido.

## RESOLVE: 34 candidatos, 27 confirmados

Siete puntos quedaron afuera y **cinco de los siete cayeron en otra ecorregión,
no en el mar**:

- `712 sur` → 713 (la vecina del mismo lote).
- `713 p1` y `713 p3` → **773 Kamchatka tundra**, bioma 11.
- `714 Kolyma sur` → **771 Cherskii-Kolyma mountain tundra**, bioma 11: es el
  hoyo que One Earth describe en prosa cuando dice que las partes altas quedan
  en esa otra ecorregión, confirmado espacialmente.
- `718 norte` → **737 Selenge-Orkhon forest steppe**, bioma 8.
- `718 Selenga` → **726 Daurian forest steppe**, bioma 8.
- `715 norte` → fuera de todo polígono (mar de Ojotsk).

Los dos del 718 son la confirmación espacial de lo que la fuente dice en prosa:
«the southern sides are too dry to sustain forests». El borde sur de la taiga
está donde la estepa empieza.

Puntos confirmados por ecorregión: 710→6, 712→2, 713→2, 714→3, 715→2, 716→3,
718→2, 719→3, 720→4.

## Física de los 27 puntos

Tres índices propios de este bioma, porque acá la temporada no la corta la
sequía sino el hielo: **meses con media bajo cero** (gobierna el permafrost),
**amplitud térmica** (continentalidad) y **grados-día base 5**.

| ECO | lluvia mm | T media °C | mes frío °C | amplitud | meses <0 | GDD5 | suelo dominante |
|---|---|---|---|---|---|---|---|
| 710 | 394–710 | −1,9 a −9,5 | −22,5 a −37,4 | 41,0–**57,2** | 7 | 594–1.240 | Criosoles 46–94 % |
| 712 | 951–1.894 | −2,9 a −5,5 | −16,3 a −17,9 | 27,4–29,5 | 7–8 | **271**–601 | Andosoles 32 % |
| 713 | 843–907 | −0,5 a +0,1 | −11,5 a −12,3 | **24,4**–26,0 | 6 | 660–732 | Andosoles 31–32 % |
| 714 | 436–603 | **−11,3 a −12,5** | −32,2 a −35,7 | 44,7–50,0 | 7–9 | 466–667 | Criosoles 59–75 %, Histosoles 29–31 % |
| 715 | 719–736 | −1,7 a −3,4 | −23,8 a −26,0 | 42,7–43,5 | 6–7 | 1.189–**1.405** | Cambisoles 24–31 % |
| 716 | 748–851 | −1,4 a **+2,0** | −12,7 a −19,5 | 29,3–35,2 | 6 | 999–1.138 | Podzoles 36–53 % |
| 718 | **339–363** | −1,2 a +0,2 | −20,1 a −22,0 | 39,6–41,0 | 5–6 | 1.287–**1.468** | **Kastanozems 40 %**, Chernozems 15 % |
| 719 | 771–**1.023** | −2,8 a +0,6 | −16,2 a −19,7 | 33,3–34,9 | 5–7 | 760–1.247 | Podzoles 30–37 %, Albeluvisoles 31 % |
| 720 | 649–795 | −0,6 a −4,9 | −20,9 a −24,9 | 38,4–40,7 | 5–7 | 847–1.246 | **Histosoles 74 y 88 %** |

Cero errores de servicio en NASA POWER y SoilGrids. Cero clases devueltas sin
probabilidad (a diferencia de Bermuda).

### Los tres hallazgos de la física

**El modelo de elevación no existe arriba de los 60 grados.** Nueve de los
veintisiete puntos quedaron sin altura: los tres del 714 (64 a 67° N), cuatro
del 710 y del 720, y el norte del 719. No es una falla de red: SRTM cubre de
60° N a 56° S porque la misión del transbordador no llegó más al norte, y buena
parte del bioma boreal está arriba de esa línea. Las cuatro fichas con puntos
ahí lo declaran. **Queda como pendiente de la app**: para latitudes altas haría
falta otra fuente de elevación (ASTER GDEM llega a 83° N, Copernicus DEM a 90°),
y hoy `/mapa` no tiene nada que ofrecer arriba de los 60°.

> **CORRECCIÓN del 20/12/2026 — este hallazgo estaba mal, y el error era de
> método.** La app sí tiene elevación arriba de los 60°: `/api/elevacion` dejó
> de usar SRTM cuando se escribió `lib/elevacion/`, y hoy lee Copernicus GLO-30
> de los COGs de AWS, que cubre hasta los 90°. SRTM quedó como **tercer**
> respaldo, detrás de Open-Meteo. Los nueve `null` no venían de la app: venían
> de este relevamiento, que consulta `api.opentopodata.org/v1/srtm30m` directo
> desde un script, y ése sí tiene el borde en 60° N.
>
> Medidos de nuevo por el camino real de la app, **los diez puntos de estas
> cuatro ecorregiones que están arriba de 60° devuelven cota, los diez por
> GLO-30**, mientras SRTM devuelve `null` en los diez:
>
> | punto | lat | GLO-30 | SRTM |
> |---|---|---|---|
> | 710 centro | 60,127 | 391 m | null |
> | 710 Vilyuy / Mirny | 63,5 | 225 m | null |
> | 710 Tunguska oeste | 64,0 | 524 m | null |
> | 710 Lena / Yakutsk | 62,0 | 99 m | null |
> | 714 centro | 64,366 | 720 m | null |
> | 714 Indigirka | 65,5 | **1.950 m** | null |
> | 714 norte | 67,0 | 86 m | null |
> | 719 norte | 62,5 | 398 m | null |
> | 720 centro, Ob medio | 61,004 | 63 m | null |
> | 720 noreste | 63,5 | 68 m | null |
>
> **La lección es sobre el relevamiento, no sobre la app: un script de
> relevamiento que no consulta lo mismo que la app no puede concluir nada sobre
> la app.** Los scripts de `_research/` pegan a los servicios directo, que es lo
> correcto para medir una ecorregión, pero convierte cualquier límite del
> servicio en una afirmación falsa sobre el producto si no se verifica.
>
> La verificación, además, destapó un bug real en `glo30.ts`, ya arreglado: un
> punto que caía exactamente en el borde sur u oeste del tile de 1°×1° volvía
> sin cota, porque daba el índice de píxel `H` o `W`, que no existen. No era un
> problema de latitud —pasa en todo grado entero— y `grilla.ts` no lo tenía
> porque acota el píxel antes de leer. Y un segundo bug: cuando GLO-30 dejaba un
> hueco y Open-Meteo lo llenaba, el lote salía declarado `glo30`, o sea 30 m
> sobre una cota de GLO-90 a 90 m.
>
> **Las cuatro fichas decían lo que este hallazgo decía**, y eso era texto
> impreso en `/mapa` y en el informe. Corregirlas del todo implicaba remedir con
> GLO-30 los puntos que sí tenían altura, para no citar dos fuentes distintas
> en la misma ficha, o sea cambiar números publicados. **Jonatan decidió el
> 20/12/2026: se saca la afirmación falsa y las alturas quedan como están.**
> Hecho: el 710, el 714 y el 719 perdieron la oración entera; el 720 conserva
> lo único que esa oración aportaba, que la fuente describe una llanura
> extensa. Las alturas publicadas siguen siendo las de SRTM, que es la fuente
> que las cuatro fichas citan, así que no hay dos fuentes en ninguna. Y el test
> `fichasTaigaBioma6.test.ts` pasó de exigir la afirmación a prohibirla: el
> hallazgo 2 ahora verifica que ninguna de las nueve fichas diga que esta app no
> tiene altura arriba de los 60 grados.
>
> **Lo que sigue sin medirse es lo que esas cuatro fichas no publican**: las
> diez cotas remedidas con GLO-30 están en la tabla de arriba y no entraron al
> catálogo. Si alguna vez se reescriben los pasajes de altura de estas fichas,
> se remiden todos los puntos con GLO-30 de una vez, no de a uno.

**El centroide del 712 cae a 3.250 m, adentro del complejo volcánico
Klyuchevskaya.** Devuelve 1.894 mm y 271 grados-día, que son los datos de una
cumbre y no de un bosque de coníferas. La ficha nombra el punto representativo
—el otro, a 109 m— y descarta el centroide por escrito. Un centroide no
representa a su ecorregión cuando el parche es montañoso.

**Los Histosoles del 720 confirman por el suelo la turbera que la fuente no
cuantifica.** One Earth dice «the world's most extensive peatlands» sin publicar
ni superficie ni carbono; SoilGrids devuelve Histosoles con 74 % en el Ob medio
y 88 % en el noreste, que es la probabilidad más alta de todo el lote para
cualquier clase. La medición respalda la afirmación sin necesitar la cifra que
falta.

Y la cuarta, menor pero útil: **los Kastanozems del 718** (40 %, con Chernozems
15 %) son suelos de estepa en una ecorregión llamada «conifer forests», y
convergen con lo que dice la fuente y con los dos puntos que cayeron en estepa.
Tres evidencias independientes del mismo hecho.

## El error que casi sale impreso

Las nueve fichas se escribieron suponiendo que el delta de aptitud de una ficha
**se suma** al del bioma. No se suma: **lo pisa**. `componerAptitud` devuelve el
modificador propio entero cuando hay uno para ese uso, de modo que un +10 de
huerta sobre el −25 del bioma da +10, no −15.

Con la aritmética equivocada, cuatro de las nueve (715, 716, 718 y 719) quedaban
**recomendando huerta en positivo en la taiga**, y las razones estaban escritas
describiendo un número que no era el que la app iba a imprimir. Lo agarró el
test propio del lote en la primera corrida, y se corrigieron los veintidós
deltas y las aperturas de razón afectadas.

La red que faltaba quedó escrita: el `it` «el delta de una ficha pisa al del
bioma: no se le suma» de `fichasTaigaBioma6.test.ts`, que verifica la semántica
contra `componerAptitud` directamente y no contra una ficha.

Se barrió el catálogo entero buscando el mismo error en fichas anteriores
(deltas positivos con razones que hablan de «neto», «sin sacarlo de negativo»,
«hunde», «profundiza») y **no hay ninguno**: el error era de este lote.

## Qué llevó cada ficha

| ECO | id | reserva | forestal | huerta | otros |
|---|---|---|---|---|---|
| 710 | `taiga_siberiana_oriental` | 30 | +5 | −30 | frutales −35 |
| 712 | `kamchatka_taiga_coniferas` | 25 | −10 | −35 | |
| 713 | `kamchatka_kuriles_praderas` | 25 | −10 | −35 | pasturas +10 |
| 714 | `taiga_siberiana_nororiental` | 30 | −15 | −40 | pasturas −20 |
| 715 | `ojotsk_manchuria_taiga` | 25 | +10 | −15 | |
| 716 | `sajalin_taiga` | 25 | +5 | −20 | frutales −15 |
| 718 | `transbaikal_coniferas` | 20 | −5 | −15 | pasturas +10 |
| 719 | `urales_bosque_montano` | 20 | +10 | −20 | frutales −15 |
| 720 | `taiga_siberiana_occidental` | 30 | −20 | −35 | pasturas −30 |

El bioma 6 global da huerta −25, frutales −20 y forestal +15, y no declara
reserva ni pasturas.

Tres llegan al techo de reserva (710, 714, 720): las tres grandes de Siberia,
dos por permafrost y una por turba. Con estas, doce fichas del catálogo están en
el techo de 30. ~~**Sigue pendiente la decisión de Jonatan**~~ **decidida el
21/12/2026**: el techo se queda en 30 y no hay «proteger urgente», porque es el
tope de una escala de aptitud y no una escala de urgencia; lo que un caso
extremo tiene de más se dice en la `razon`. (Y el recuento de acá era de un
subconjunto: las fichas en el techo son 31, no doce.)

El forestal se invierte exactamente donde el suelo manda y no donde la
temporada: el 720 tiene 847 a 1.246 grados-día (de los mejores del bioma) y
lleva el forestal más bajo del lote, −20, porque la vía de saca sobre un
Histosol oxida un depósito de milenios. El 714 lo mismo con permafrost. Y al
revés, el 718 tiene la temporada más larga del bioma (1.468 grados-día) y el
forestal igual queda en −5, por el fuego y la tala ilegal de frontera.

## Decisiones

- **El 719 (Urales) vive en `ecorregionesPalearticoAsia.ts`** aunque sea el
  límite entre Europa y Asia. El resto del lote es asiático, la bioregión PA8
  que la fuente le asigna cruza los dos continentes, y abrir una tabla europea
  para una sola ficha no se justifica. Queda escrito en el comentario.
- **Las nueve llevan cultivos.** Ponerlas en `SIN_CULTIVOS` diría que ahí no se
  cultiva nada, y es falso: en los valles de Yakutia hay papa y cebada. El
  límite real se dice en la razón de huerta, que es negativa en las nueve.
- **Los árboles van sin binomio**, porque One Earth casi no publica binomios de
  árbol en este bioma: los alerces, abetos y piceas se nombran como ella los
  nombra. Un paréntesis afirma un binomio citado.
- **Saberes vacíos en las nueve.** No se relevó capa 2 para ningún pueblo de la
  taiga; los nenets, komi, mansi y jantis aparecen nombrados en la ficha de los
  Urales porque la fuente los nombra, pero eso no es una ficha de saberes.

## Pendientes que abre este lote

- ~~**Elevación arriba de 60° N**~~ **cerrado el 20/12/2026.** La app tenía
  cota ahí desde siempre y el que midió mal fue el relevamiento (ver la
  corrección más arriba). El texto de las cuatro fichas también quedó
  resuelto: por decisión de Jonatan se sacó la afirmación falsa y las alturas
  quedaron como estaban.
- **Dos cifras de superficie de One Earth quedan sin explicar**: el +4,7 % del
  710 y el +4,5 % del 714. Las dos son las que tienen hoyos de escala de país
  (183.607 y 290.815 km² descontados), así que la hipótesis es que One Earth
  publique el área bruta sin descontar los interiores; no se verificó y no se
  escribió como explicación.
- **Si la anomalía del 718 está en One Earth o aguas arriba.** No se pudo
  cotejar contra DOPA ni contra WWF.
- `lib/categorias.ts` sigue sin traducir, así que el nombre de la categoría sale
  en castellano adentro de oraciones portuguesas.

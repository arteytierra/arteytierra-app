# De dónde salen los precios del presupuesto de acequia

Relevado el 28/12/2026. El código está en `apps/terreno/lib/economia.ts`
(`PRECIOS_DE_REFERENCIA`), y cada precio imprime su nota al pie del panel y del
informe.

**Decisión de Jonatan (28/12/2026):** se usan los precios publicados por el INTA
y lo que no tiene fuente queda vacío. No se estima ni se rellena.

## Qué había antes

Doce precios en dólares sin fuente en `CONCEPTOS_SUGERIDOS`, desde el commit
`48be94c`. No se veían: el renglón se armaba leyendo `precioUnit` y el catálogo
los guardaba en `precioDefault`, así que el presupuesto entero daba cero. El del
alambrado era US$ 3 por metro, menos de un tercio de lo publicado.

## Los tres que quedaron

| Concepto | Precio | Fuente | Qué incluye |
|---|---|---|---|
| Alambrado de 7 hilos | US$ 10,30 por metro | INTA EEA Bordenave (Carrasco y Rochón), marzo de 2026: $ 14.490.000 los 1.000 m | Materiales (51,9 %) y mano de obra (48,1 %) |
| Riego por goteo enterrado | US$ 3.250 por hectárea | Relevamiento del INTA entre proveedores, abril de 2026: entre US$ 3.200 y 3.300 | La nota no lo dice |
| Riego por pivote | US$ 2.500 por hectárea | El mismo relevamiento: pivote de 2 o 3 posiciones, unos US$ 2.500 | La nota no lo dice |

**El dólar del alambrado.** $ 14.490 dividido $ 1.405, que es el vendedor del
Banco Nación del 31/03/2026, da US$ 10,31. Se guarda en dólares porque en pesos
envejece en meses: la misma serie daba $ 9.700 por metro un año antes.

**Qué alambrado es.** 7 hilos lisos de alta resistencia 17/15, postes de
quebracho cada 12 m y varillas cada 2 m, como lo mide la serie desde 2021. La
edición de marzo de 2025 aclara en su nota 1 que el valor lleva IVA y que no
considera tranqueras, esquineros ni desarmar un alambrado viejo. Las notas de
2026 no repiten esa aclaración, y el PDF original de marzo de 2026 no se
encontró: se leyó por cuatro medios que lo reproducen.

De ahí salen dos reglas del código: los postes y las varillas **no** van en
renglones propios, porque el metro ya los trae; y los conjuntos de esquina
**sí**, porque el metro los deja afuera.

La lista de materiales del informe (`materiales.ts`) supone **otro** cierre —de
púa, sin varillas y con postes cada 6,1 m— y no lleva precio. No son el mismo
alambrado.

**Qué límites tiene lo del riego.** Es riego de cultivos extensivos (trigo,
maíz, soja), a propósito del régimen de inversiones. No dice para qué superficie
vale ni si incluye la perforación, la bomba o la electrificación. No sirve para
una huerta ni para otro sistema: el goteo superficial, la aspersión, la
microaspersión y el surco salen sin precio.

## Lo que quedó sin precio

Se buscó y no apareció un precio publicado por un organismo:

- **Cañería**, por metro. Sólo listas de comercios, por diámetro y marca.
- **Bomba.** Sólo comercios; un kit solar de una marca puntual no es un precio de
  referencia.
- **Conjunto de esquina.** El INTA lo deja afuera de su cuenta, sin darle valor.
- **Movimiento de suelo**, por metro cúbico. Depende de la máquina, la distancia
  y el suelo. El comparador de cotas de represa arrancaba en US$ 4 por metro
  cúbico, también sin fuente: ahora arranca vacío.

## Vistos y no usados

- Alambrado eléctrico suspendido de 3 hilos: $ 4.620 por metro, misma serie,
  marzo de 2026. acequia no sugiere un cierre eléctrico perimetral.
- INTA, octubre de 2026, sin IVA: 10 postes de quebracho $ 423.000, tranquera
  $ 370.000, electrificador $ 270.000, bebedero $ 765.000. Son insumos sueltos,
  sin mano de obra.
- Jornal de peón general, diciembre de 2026: $ 55.849,98 más $ 879,86.

## Pasar de una moneda a otra

Cada importe guarda en qué moneda se lo cargó. Para mirarlo en la otra se usa un
dólar que está a la vista y se puede cambiar; arranca en el que usa acequia para
cobrar (`ACEQUIA_ARS_PER_USD`, en la web), y el presupuesto guardado conserva el
suyo. Si no hay dólar, el precio queda en blanco: nunca se muestra el mismo
número con el otro signo.

## Cuándo volver a mirarlo

La serie del alambrado sale todos los años entre marzo y abril. Al actualizar un
valor hay que cambiar también su nota: `tests/unit/economia/economia.test.ts`
falla si la nota dice otro número.

## Enlaces

- INTA Bordenave, marzo de 2025 (PDF, leído entero):
  <https://lavozdelpueblocdn.eleco.com.ar/media/2025/03/Costo-Alambrado.-Marzo-2025-1.pdf>
- Edición de marzo de 2026, en la prensa del sector:
  <https://www.motivar.com.ar/produccion-agropecuaria/el-inta-informo-cuanto-cuesta-el-metro-alambrado-rural-2026-n5335319>,
  <https://bichosdecampo.com/cuanto-cuesta-levanta-1-kilometro-de-alambrado-siete-hilos-en-granos-mucho-mas-que-antes-pero-en-ganado-bastante-menos/>,
  <https://www.agrolatam.com/actualidad/costo-alambrado-rural-argentina-2026/>,
  <https://news.agrofy.com.ar/noticia/215590/alambrado-vs-cerco-electrico-casi-15000000-4600000-asi-evoluciona-costo-cercar-campo>
- Riego, abril de 2026:
  <https://bichosdecampo.com/tras-la-aprobacion-del-rimi-especialistas-del-inta-sacaron-la-calculadora-y-evaluaron-cuanto-cuesta-y-como-impacta-la-incorporacion-de-equipos-de-riego/>,
  <https://opcionrural.com.ar/2026/04/23/cuanto-cuesta-incorporar-riego-tras-la-aprobacion-del-rimi/>
- Dólar del 31/03/2026:
  <https://dolarhistorico.com/dolar-banco-nacion/cotizacion/31-marzo-2026>,
  <https://www.rava.com/cotizaciones/historico/dolar-oficial/2026/03/31>
- Insumos de octubre de 2026:
  <https://www.sudoesteba.com/2026-10-26/la-capacidad-de-compra-del-agro-cuanto-grano-y-carne-se-precisan-para-equipar-un-campo-14631/>

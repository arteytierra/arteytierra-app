# Lo que falta en acequia, al 31/12/2026

Reemplaza como lista a `PENDIENTES_ACEQUIA.md` (08/09) y a
`PENDIENTES_AL_02_11_2026.md`, que quedan como detalle de lo que ya se hizo.
Cada punto se comprobó hoy contra el código. Lo que no se comprobó, lo dice.

## Los números

`node _research/medir-cobertura-fichas.mjs` y `node _research/medir-espesor-fichas.mjs`,
sin red:

| Reino | Con ficha | Total |
|---|---|---|
| Nearctic | 115 | 115 |
| Indomalayan | 106 | 106 |
| Neotropic | 174 | 179 |
| Palearctic | 122 | 205 |
| Afrotropic | 34 | 116 |
| Oceania | 9 | 24 |
| Australasia | 7 | 83 |
| Antarctica | 0 | 18 |
| **Total** | **567** | **846** |

Son 382 fichas: una puede cubrir más de una ecorregión. Las 279 que faltan, por
bioma: 78 de bosque húmedo tropical, 40 de desierto, 33 de pastizal de montaña,
33 de bosque templado latifoliado, 32 de tundra, 31 de sabana, 19 de pastizal
templado y 13 mediterráneas.

## 1. Esperan una decisión de Jonatan, porque cambian un número impreso

| Qué | Hoy | Propuesta |
|---|---|---|
| Equivalente vaca del caprino en `lib/categorias.ts` | 0,12, sin fuente | 0,17, que es lo que ya usa el plan (`lib/masterplan.ts`) y lo que publica INTA Bariloche (Somlo y Bonvissuto, 2006) |
| «El goteo puede ahorrar 30–40 %» en `lib/riego.ts` | sin fuente | lo que da la tabla de eficiencias de la propia app: 17 % contra aspersión, 28 % contra cañón, 39 % contra surco |
| Día pico del riego en `lib/balanceAgua.ts` | sale de la lámina neta, y el total del año de la bruta | la bruta en los dos: en surco, hoy el pico sale casi a la mitad |
| Red de agua | se dimensiona con el caudal repartido en 24 horas, y la casilla de las horas de riego arranca apagada | prenderla por defecto |

## 2. Sólo los puede hacer Jonatan

- Que alguien del oficio, brasileño, lea el portugués. Después se prende
  `ENABLE_LOCALES=pt` en `terreno` y se vuelve a deployar.
- Cuándo se abre acequia: sacar `PORTON_LLAVE`, o sumar gente a `PORTON_CUENTAS`.
- Volver privado el repositorio `arteytierra-app`.
- El segundo registro A del dominio en GoDaddy.
- Probar una compra real y el anual de Estudio por Mercado Pago, y confirmar la
  URL de los avisos de pago en los dos paneles.
- Las banderas que faltan: `CHAT_SITIO_ENABLED` en la web, y `SATELITE_ENABLED`
  con las dos claves de Copernicus en `terreno`.
- Los 22 mensajes a los pilotos, y las cartas a los organismos de estadística.
- Pasar Open-Meteo al plan pago con el primer suscriptor.
- Un tercer espejo de Overpass: le manda coordenadas de predios a un tercero.

## 3. Con código

### Cálculo

- **Carbono**: el método del IPCC multiplica factores (`FLU × FMG × FI`) sobre una
  existencia de referencia, y la app suma tasas. Está explicado en la cabecera de
  `lib/carbono.ts`. Cambia el número que sale.
- **Swales adentro de un polígono**: hoy sólo se recortan al predio.
- **Swales y keyline no miran la ficha** de la ecorregión. Sí avisan por suelo
  expansivo.
- **El comparador de represas arranca sin precio** aunque el presupuesto ya tenga
  uno por metro cúbico, y la lista de materiales supone un alambrado distinto del
  que tiene precio de INTA.
- **Captación** redondea mes por mes antes de sumar: 116,8 contra 116,7 m³ al año.
- **Riesgo sísmico**: no aparece en el informe.
- **TR-55, p. 2-11**: los límites del método están tomados de un resumen.

### Datos

- **Relieve nacional fino** para Uruguay (IDEuy, 2,5 m), Noruega, Austria y
  Portugal. Falta mirar licencia y forma de acceso. Hoy están Estados Unidos,
  Canadá, España, Francia, Suiza y Países Bajos.
- **Cultivos que las fichas piden y `lib/especies.ts` no tiene**: mijo dedo,
  porotos urad y mung, *horsegram*, cártamo, tabaco, repollo, poroto arbustivo,
  trigo sarraceno tartárico y goji. Ver `CULTIVOS_SIN_CURAR.md`.
- **`java_bali_montano` cubre dos ecorregiones**, la 229 y la 288, a mil
  kilómetros una de la otra.
- **Fichas flacas**: 232 con cinco especies o menos, 93 de ellas de Indomalaya, y
  45 con menos de 250 caracteres de suelos: 23 de América y 22 de la base global.
- **Saberes territoriales**: dos con geometría.

### Código e infraestructura

- **`terreno.limite_proyectos_semilla()` cuenta sin bloquear**: dos altas a la vez
  pueden pasar el tope. Es una migración; la próxima libre es la 0075.
- **`/api/terrarium` no mira el plan**: es el camino por el que se esquiva el tope
  de superficie. Cerrarlo sin romper el mapa base es un trabajo propio.
- **`MapaTerrenoApp.tsx`** tiene 4.185 líneas de un techo de 4.200. Lo que sigue
  son los reducers del sombreado y del dibujo libre.
- **Dependencias con salto de versión mayor**: zod 4 y maplibre 5.
- **Pedidos de cambio superados** en GitHub: 11, 12, 13, 22 y 26.
- **El esquema `respaldo_20260908`** sigue en la base. Borrarlo lo decide Jonatan.
- **El admin de arteytierra.org** guarda «14.490» como 14,49: los montos se piden
  con un campo nativo de número. Está separado como tarea.

## 4. Cerrado desde noviembre

Para no volver a abrirlo:

- los kilos de forraje: salen de un corte medido, y la escalera por lluvia quedó
  como último recurso, avisado;
- los asientos de Estudio, los precios del presupuesto con fuente y los términos
  de acequia.app;
- el balance hídrico en el informe, la pérdida por conducción en el riego y el
  aviso de suelo expansivo;
- el portugués, completo y apagado; el pronóstico y los avisos por correo;
- los números con coma, y los campos que no leían lo que se tipeaba.

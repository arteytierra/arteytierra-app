# Lo que falta en acequia, al 31/12/2026

Reemplaza como lista a `PENDIENTES_ACEQUIA.md` (08/09) y a
`PENDIENTES_AL_02_11_2026.md`, que quedan como detalle de lo que ya se hizo.
Cada punto se comprobó hoy contra el código.

Cuatro que esas listas daban por abiertos ya estaban resueltos:

- **Swales adentro de un polígono**: el panel traza varias áreas a la vez, cada una
  con la separación que pide su pendiente, desde agosto.
- **Swales y keyline con la ficha de la ecorregión**: desde noviembre los dos
  reciben de la ficha el aviso de flujo laminar, y del suelo el de arcilla expansiva.
- **El candado de plan en `/api/terrarium`**: el 01/10 se decidió que no corresponde.
  El motivo está escrito en la ruta.
- **El cierre automático del trazo**: no pierde el sello del espejo ni el del
  elemento, porque cambiar de herramienta ya los había borrado.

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
| Redondeo de las alturas en `/api/dem` | a 10 cm en todas las fuentes menos Uruguay | al milímetro en todas |

Lo del redondeo se midió el 31/12/2026 con GLO-30 en tres lugares (Traslasierra,
Pergamino y Junín) y la grilla que la app usa por defecto, de 100 nodos por lado. En
un predio chico los nodos quedan tan juntos que varios vecinos comparten la misma
altura redondeada, y ahí el agua se para:

| Predio | Celdas sin salida de agua, hoy | Con las alturas al milímetro |
|---|---|---|
| 0,5 ha | 50 a 72 % | casi ninguna |
| 2 ha | 20 a 39 % | casi ninguna |
| 10 ha | 5 a 14 % | casi ninguna |
| 20 ha | 3 a 9 % | casi ninguna |
| 100 ha | 2 a 5 % | casi ninguna |

La línea principal de escurrimiento sale cortada: en 2 ha de pampa ondulada junta 149
celdas en vez de 3.305. La pendiente media casi no cambia, y la máxima se exagera (en
media hectárea, 24,9 % en vez de 14,1 %). Mueve swales, keyline, sitios de represa y
la pendiente máxima de los predios de menos de unas 20 ha, incluidos informes ya
hechos. Es una línea en `app/api/dem/route.ts`; las grillas guardadas se renuevan
solas a los treinta días.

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
- Medir un embalse que ya exista: el volumen, o la cota y el contorno del espejo
  lleno. Con eso el número principal de la represa puede pasar del polígono dibujado
  al vaso que encierra el muro (`apps/terreno/PLAN-embalse-vaso-real.md`, pasos 3 a 5).
- Un tercer espejo de Overpass: le manda coordenadas de predios a un tercero.

## 3. Con código

### Cálculo

- **Carbono**: el método del IPCC multiplica factores (`FLU × FMG × FI`) sobre una
  existencia de referencia, y la app suma tasas. Está explicado en la cabecera de
  `lib/carbono.ts`. Cambia el número que sale.
- **El comparador de represas pide el precio del metro cúbico de tierra** aunque la
  persona ya lo haya cargado en el presupuesto, y no lo guarda.
- **La lista de materiales supone otro alambrado** (púa, sin varillas) que el del
  precio de INTA (siete hilos lisos, con varillas).
- **Captación** redondea mes por mes antes de sumar: 116,8 contra 116,7 m³ al año.
- **Riesgo sísmico**: no aparece en el informe. Bioconstrucción lo nombra como límite
  y avisa que la app no conoce la amenaza del lugar.

### Datos

- **Relieve nacional fino** para Noruega y Austria. Falta mirar licencia y forma de
  acceso. Hoy están Estados Unidos, Canadá, España, Francia, Suiza, Países Bajos y,
  desde el 31/12, Uruguay. Portugal tiene LiDAR abierto de 2 m, pero pide una cuenta
  para bajarlo. En la Argentina el de 5 m se cotiza por superficie y los términos no
  dejan claro el uso comercial (`fuentes-suelo-clima/sudamerica/argentina-ign-mde.md`).
- **Cultivos que las fichas piden y `lib/especies.ts` no tiene**: mijo dedo,
  porotos urad y mung, *horsegram*, cártamo, tabaco, repollo, poroto arbustivo,
  trigo sarraceno tartárico y goji. Ver `CULTIVOS_SIN_CURAR.md`.
- **`java_bali_montano` cubre dos ecorregiones**, la 229 y la 288: el talún de
  bambú de una punta de Java y el *subak* de Bali salen en la misma ficha.
- **Fichas flacas**: 232 con cinco especies o menos, 93 de ellas de Indomalaya, y
  45 con menos de 250 caracteres de suelos: 23 de América y 22 de la base global.
- **Saberes territoriales**: dos con geometría.

### Código e infraestructura

- **`terreno.limite_proyectos()` cuenta sin bloquear**: dos altas a la vez pueden
  pasar el tope. En los asientos la 0072 lo arregló bloqueando la suscripción del
  titular; acá no alcanza, porque una cuenta gratis no tiene esa fila. Es una
  migración; la próxima libre es la 0075.
- **`MapaTerrenoApp.tsx`** tiene unas 4.160 líneas de un techo de 4.200: lo próximo que
  se le agregue obliga a sacar algo a un hook. El plan está en
  `apps/terreno/PLAN-fase1-modularizacion.md`.
- **Dependencias con salto de versión mayor**: zod 4 y maplibre 5.
- **Pedidos de cambio superados** en GitHub: 11, 12, 13, 22 y 26.
- **El esquema `respaldo_20260908`** sigue en la base. Borrarlo lo decide Jonatan.
- **En arteytierra.org, dos tareas separadas**: hay acciones que sólo piden tener
  cuenta (las clases en vivo, y los destinos de los avisos automáticos, que reciben los
  de todos), y los formularios que se vacían cuando el envío falla.
- **Un movimiento de Finanzas no puede pasar de $21.474.836,47**: la columna guarda
  centavos en un entero. Ampliarla es una migración.
- **El CSV de Finanzas** separa con comas y pone punto decimal: un Excel en español lo
  abre todo en una columna. Y la fecha que propone un movimiento nuevo es la de
  Greenwich: después de las 21 dice mañana.

## 4. Cerrado desde noviembre

Para no volver a abrirlo:

- los kilos de forraje: salen de un corte medido, y la escalera por lluvia quedó
  como último recurso, avisado;
- los asientos de Estudio, los precios del presupuesto con fuente y los términos
  de acequia.app;
- el balance hídrico en el informe, la pérdida por conducción en el riego y el
  aviso de suelo expansivo;
- el portugués, completo y apagado; el pronóstico y los avisos por correo;
- los números con coma, y los campos que no leían lo que se tipeaba;
- el relieve de Uruguay cada 2,5 m, y el aviso de que una cuenca se corta donde el
  modelo se termina;
- los dos límites que se pone el método del número de curva (CN menor que 40, o menos
  de 12,7 mm de escurrimiento), avisados al lado del resultado;
- los montos del admin de arteytierra.org: «14.490» se guarda como 14.490;
- el aviso de que el relieve satelital mide las copas, desde el 10 % de árboles
  (`fuentes-suelo-clima/global/relieve-y-arboles.md`). Se probó ANADEM, que les
  descuenta la altura, y no se adoptó: en campo abierto mide peor;
- el relieve propio, que quedaba corrido hasta 10 m en un vuelo de 1 km y hasta 106 m en
  una hoja de 10 km, y que el keyline y la represa no usaban;
- la represa, que desaparecía del informe y de lo guardado al cambiar de pestaña;
- el vaso que encuentra el terreno, que con el muro en diagonal se vaciaba por las
  esquinas y al llegar al derrame sumaba el valle seco; y el aviso, en el panel y en
  el informe, de que el nivel elegido está arriba de lo que el muro retiene.

# Lo que el informe imprime en castellano cuando se pide en otro idioma

Medido el 01/01/2027 recorriendo los catálogos que lee `InformeView`. **Jonatan decidió
el mismo día:** el aviso sube al principio del capítulo, en inglés y portugués, y no se
traduce nada. Lo que sigue describe cómo estaba antes de ese cambio.

## Lo que se encontró

1. **No es una sobra: está decidido y avisado, pero el aviso llega tarde.** El último párrafo
   del capítulo ya dice, en inglés y en portugués, que la ficha del territorio «está en
   castellano: todavía no se tradujo». Va en letra chica, **después** del bloque entero. El
   panel del mapa marca cada sección con «ES»; el informe no marca nada.
2. **Pasa igual en portugués.** Es el mismo código y la misma nota.
3. **No está «en el idioma de la fuente».** Son resúmenes escritos por nosotros. De las 489
   citas de las prácticas, unas 293 tienen título en inglés, 119 en castellano y 9 en
   portugués (conteo por palabras del título, aproximado). Un cartel que diga «en el idioma
   de la fuente» sería falso para la mayoría.

## Cuánto es

| qué sale en el informe | textos distintos | palabras |
|---|---|---|
| fichas regionales: nombre, resumen, vegetación, fauna y suelos (382 fichas) | 1.910 | 130.982 |
| especies clave | 1.650 | 6.140 |
| saberes de pueblos, dentro de 22 fichas | 84 | 1.332 |
| prácticas fechadas: nombre, período y detalle (474, en 242 fichas) | 1.407 | 52.500 |
| fichas globales (15) | 75 | 1.708 |
| análogos en el mundo | 160 | 524 |
| saberes con polígono propio | 10 | 237 |
| **total** | **5.296** | **193.423** |

**Un informe imprime una sola ficha**: la mediana son 437 palabras y la más larga, 1.895.

No salen en el informe: las razones de la aptitud (unas 46.000 palabras) y 288 textos de
saberes sin polígono (3.225). Las citas no se traducen nunca.

Las 47 fichas de Sudamérica, con sus 92 prácticas, son 18.152 palabras.

## Qué estructura hay

Para estos textos, ninguna: las fichas tienen un solo idioma y se eligen sin mirar el
locale. El catálogo `t()` no sirve, porque su clave es la oración entera. Sí está escrita la
regla, en `PLAN_IDIOMAS_ACEQUIA.md`: se referencia por `id` de ficha y no por posición, y lo
que falta se declara.

## Recomendación

1. **Subir el aviso al principio del capítulo, ya, en los dos idiomas.** Que diga que el
   bloque es un resumen nuestro, en castellano, y que las fuentes están citadas. Es un texto
   nuevo y un lugar; no toca contenido.
2. **No traducir todo.** Son 193.000 palabras por idioma, y el riesgo no es la cantidad: la
   cita queda firmando lo que diga la traducción.
3. **Traducir por ficha y a pedido**, cuando haya un cliente o un piloto en ese territorio.
   Cada práctica se coteja con la fuente abierta y no sólo con nuestro castellano, y la lee
   alguien del oficio.
4. **Si se empieza**, un archivo por idioma con la ficha por `id`, y junto a cada traducción
   la huella del castellano del que salió. Si el castellano cambia, vuelve a mostrarse el
   castellano con el aviso, en vez de una traducción vieja que parece buena.

## Lo que no se midió

Si las traducciones serían fieles, ni si cada resumen en castellano dice lo que dice su
fuente. Tampoco se buscaron restos en castellano en otros capítulos del informe.

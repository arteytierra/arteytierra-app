# Argentina — Modelo Digital de Elevaciones del IGN (MDE-Ar)

**Tipo:** relieve
**Estado:** VIVA · **no se puede rutear** (verificado el 31/12/2026). Se le dice a la
persona que lo consiga e importe.
**Responde a:** encargo B4 (`_encargos/ENCARGO_FASE_1_LICENCIAS_Y_VIAS.md`), la mitad
argentina. La de Ecuador sigue abierta.

## Qué publica

| Producto | Cobertura | De qué sale | Exactitud vertical publicada |
|---|---|---|---|
| MDE-Ar v2.1, 30 m | todo el continente | SRTM y ALOS | «aproximadamente 2 m», sin estadístico |
| MDE y MDT, 5 m | polígonos sueltos | vuelos con cámara digital | «submétrica», sin valor |
| MDE y MDT, 0,5 m | puntual | dron | no la dice |

[Introducción](https://www.ign.gob.ar/NuestrasActividades/Geodesia/ModeloDigitalElevaciones/Introduccion).
El de 30 m no mejora a GLO-30: el paso es el mismo y el dato de origen es más viejo.
El que interesa es el de 5 m.

## Por qué no se rutea

1. **No hay cómo pedirlo.** No hay servicio de alturas ni direcciones de archivos: se
   elige sobre un mapa o se llena un formulario, y viene en `.img`
   ([Búsqueda](https://www.ign.gob.ar/NuestrasActividades/Geodesia/ModeloDigitalElevaciones/Busqueda)).
2. **Los de 5 m y 0,5 m se cotizan por kilómetro cuadrado**
   ([Consultas frecuentes](https://www.ign.gob.ar/NuestrasActividades/Geodesia/ModeloDigitalElevaciones/faq)).
   La introducción dice que los modelos se distribuyen gratis: las dos páginas no
   coinciden.
3. **La licencia lo deja a medias.** Los
   [términos](https://www.ign.gob.ar/descargas/tyc1.html) son generales, para todo lo que
   se baja del sitio, y no nombran a los modelos de elevación. Sobre el uso comercial:
   «Se permite su uso comercial únicamente en el caso de obras derivadas», con el dato
   como insumo de un producto nuevo. No define qué es un producto nuevo, y pide que los
   datos se compartan gratis. La página no tiene fecha ni versión.

Atribución que piden: «FUENTE: Instituto Geográfico Nacional de la República Argentina»,
con la fecha del dato, y sin sugerir que el IGN patrocina el uso.

Desde el 31/12/2026 la Argentina sale de GEM-15 (15 m, terreno estimado), contrastado
con los pilares de nivelación del propio IGN: [`gem-15.md`](../global/gem-15.md). El MDE-Ar
de 5 m sigue siendo mejor para quien lo consiga.

## Qué lo destrabaría

Que el IGN conteste por escrito dos cosas: si servir el recorte de un predio adentro de
una app paga es una obra derivada, y si hay una vía de acceso por programa. La
dirección que publican para consultas técnicas es asesoriatecnica@ign.gob.ar. La carta
la manda Jonatan.

Que cada uno importe el archivo que le dieron no tiene ese problema: lo pidió esa
persona, lo usa en su proyecto y no sale de su navegador.

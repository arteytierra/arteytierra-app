# Global — MET Norway, Locationforecast 2.0 (pronóstico)

**Tipo:** clima — **pronóstico**, no climatología
**Estado:** VIVA, verificada el 22/12/2026
**Uso comercial:** **sí**, con atribución · **sin costo** y sin plan pago
**Prioridad sugerida:** la fuente de la etapa 3 (pronóstico y avisos)

## Por qué esta y no Open-Meteo

La etapa 3 necesita pronóstico, y acequia ya le pega a Open-Meteo para la serie
histórica. Lo natural habría sido sumar un tercer uso del mismo servicio, y es
justo lo que no se puede hacer: `global/open-meteo-licencia.md` dice que la API
gratuita de Open-Meteo **prohíbe el uso comercial** y que acequia ya la está
usando fuera de los términos en dos lugares. Agregar un tercero agranda un
problema abierto que todavía decide Jonatan.

MET Norway (el servicio meteorológico de Noruega, el que está atrás de Yr)
publica el mismo tipo de producto —pronóstico global por punto— y **sí** permite
usarlo en un producto que factura.

## Qué entrega

`https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=&lon=&altitude=`

- Pronóstico para **cualquier punto de la Tierra**, **nueve días**, en JSON.
- Resolución temporal decreciente: horaria los primeros ~2,5 días, después cada
  6 horas, y cada 12 al final. En el pedido de prueba, 88 pasos.
- Por paso: `instant.details` con temperatura (°C), viento (m/s), dirección,
  humedad y presión; y ventanas `next_1_hours`, `next_6_hours`, `next_12_hours`
  con `precipitation_amount` (mm) y un `symbol_code`.
- `properties.meta.updated_at`: cuándo corrió el modelo. Va en pantalla: quien
  mira tiene que poder ver si está viendo un dato viejo (lo pide el TOS).

El modelo es global; el detalle fino es para la región nórdica. Para el resto
del mundo son los seis días y pico de un modelo global, que es exactamente lo
que hace falta para decidir si ir a ver una obra el jueves.

## Licencia

De https://api.met.no/doc/License, leído el 22/12/2026:

> Unless specified otherwise, all data and products are licensed under the
> Norwegian Licence for Open Government Data (NLOD) 2.0 and Creative Commons
> 4.0 BY International licences.

Las dos permiten uso comercial. La atribución es obligatoria y la propia página
sugiere la forma: «Data from MET Norway», «Based on data from MET Norway». En
la app va dicha al pie del bloque que muestra el pronóstico y en el correo de
los avisos, con tres partes: de quién es el dato, el enlace a la licencia y que
los totales y los avisos los calcula acequia.

Los **iconos** de Yr son MIT y no se usan: acequia dibuja lo suyo.

## Cuánto cuesta

Nada, y no hay plan pago. Lo dice su FAQ (https://api.met.no/doc/FAQ), leída el
29/12/2026: el dato y el servicio se pueden usar para cualquier fin, también en
aplicaciones pagas o con publicidad. No venden un nivel de servicio mejor porque
lo financian los contribuyentes noruegos.

Lo que se resigna es la garantía: no firman un acuerdo de nivel de servicio,
pueden bloquear a quien no cumple, y una versión deprecada se apaga en un mes más
o menos. Arriba de 20 pedidos por segundo hay que pedirles un acuerdo especial;
no dicen que tenga costo. Con tres horas de caché, un predio pide a lo sumo ocho
veces por día.

## Lo que el TOS obliga, y dónde está cumplido

De https://api.met.no/doc/TermsOfService, revisión del 05/11/2026, leído el
22/12/2026 y de nuevo el 29/12/2026 junto con la FAQ. Cada regla con el lugar del
código que la cumple; las dos primeras tienen prueba en
`tests/unit/aguas/pronosticoServidor.test.ts`.

| Regla del TOS | Dónde se cumple |
|---|---|
| **Identificarse** con un `User-Agent` propio que lleve un correo o una página donde encontrar contacto. Sin él, 403; si no pueden ubicar a nadie, bloqueo sin aviso | `lib/pronosticoServidor.ts`, el único lugar que le pega: `acequia/1.0 (+https://arteytierra.org/contacto)`. La página, no un correo: un correo personal no se le manda a un servicio ajeno |
| **Aclarar que lo derivado no es de ellos** (FAQ), enlazar la licencia y decir que hubo cambios (CC BY 4.0) | `lib/pronostico.ts` (`ATRIBUCION_PRONOSTICO`, `LICENCIA_PRONOSTICO`, `DERIVADO_PRONOSTICO`), al pie de `LoQueViene.tsx` y del correo |
| **Máximo 4 decimales** en lat/lon; 5 o más dan 403 | Se redondea a 2 decimales (~1 km), que además es la clave de caché |
| **No repetir un pedido idéntico** antes de 3 horas fuera de la región nórdica (la documentación del producto manda sobre el `Expires`, que vino en ~32 minutos) | TTL de caché de 3 horas, en la caché del navegador y en la de la base |
| Repetir con `If-Modified-Since` (recomendado, no obligatorio) | No se manda: la respuesta pesa 3 KB y se repite a lo sumo ocho veces por día por predio |
| **No pegarle desde el navegador**: proxy propio («backend for frontend») | Es el patrón de todo `app/api/` de acequia; el componente le pega a la ruta, no a MET |
| **gzip y HTTPS** | `fetch` de Node manda `accept-encoding` solo; HTTPS en la URL |
| **No programar pedidos en la hora en punto** | Sale cuando alguien abre la pantalla y, desde el 26/12/2026, una vez por día para los predios con los avisos por correo prendidos. Esa tarea está puesta a las 10:37 UTC; en el plan Hobby Vercel la corre en algún momento de esa hora |
| **Menos de 20 pedidos por segundo** en toda la aplicación | La tarea diaria pregunta por 4 predios a la vez y hasta 200 por corrida, y deja de preguntar si un grupo entero falla |
| **203 en vez de 200** = versión deprecada, hay que registrarlo | Se loguea y se sigue sirviendo el dato |
| **No llamarse Yr ni parecer de Yr/NRK/MET** | Nada de la marca de ellos entra en la app |

Y una que no es técnica:

> The Terms of Service constitute a legally binding agreement which must be
> read, understood and accepted by a human in authority before using our
> service. When using AI tools for code generation it is your responsibility to
> ensure that the code follows the TOS.

Por eso el pronóstico nace **apagado por bandera** (`PRONOSTICO_ENABLED`, que
falla cerrada, como el asistente): el código cumple el TOS línea por línea, pero
quien lo acepta tiene que ser Jonatan, no el agente que lo escribió. Mientras la
bandera esté apagada la ruta contesta 404 y no sale ni un pedido.

**Prendido el 30/12/2026:** Jonatan cargó `PRONOSTICO_ENABLED` y
`AVISOS_CORREO_ENABLED` en el proyecto `terreno` de Vercel. Para frenar todo
alcanza con sacar la primera y volver a deployar: sin ella tampoco salen los
correos.

### Dos reglas que esta ficha daba por cumplidas y no lo estaban

Aparecieron el 29/12/2026, al releer los términos antes de que Jonatan los
acepte. La función seguía apagada, así que no salió ningún pedido mal hecho.

- **El contacto** llevaba a `acequia.app`, que desde el 21/12/2026 está detrás
  del portón y contesta un 404 en blanco. El enlace se escribió un día después
  sin abrirlo. Ahora una prueba comprueba que lleve a una página del sitio que
  existe y que dice cómo escribir.
- **La atribución** nombraba a MET Norway y nada más: faltaban la licencia
  enlazada y la aclaración de qué calcula acequia.

## Lo que hay que mirar al usarla

**La lluvia se puede contar dos veces.** `next_1_hours`, `next_6_hours` y
`next_12_hours` **se solapan** en el mismo paso: sumar todas las ventanas de un
día da hasta el triple de la lluvia real, y el resultado no se estrella, sale
impreso. El motor elige una sola ventana por paso, la que llega hasta el paso
siguiente, y declara el día como incompleto si queda un hueco.

**No hay zona horaria en la respuesta.** Los tiempos son UTC. El día local se
arma con el desfase por longitud (`lon/15`, a la hora), que es el día solar; con
husos civiles corridos puede mover una lluvia de madrugada de un día al otro.
Está dicho en el motor y verificado con un test.

**La mínima se escapa en los días lejanos.** Con pasos cada 12 horas, la
temperatura del amanecer puede no estar en la serie. Por eso el aviso de helada
sale solo mientras los pasos vienen cada 6 horas o menos; más allá, el día se
muestra sin aviso.

## Verificación

El 22/12/2026, para un punto de Córdoba (Argentina):

```
curl -s -D - --compressed -H "User-Agent: acequia/1.0 (+https://acequia.app)" \
  "https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=-31.42&lon=-64.18&altitude=425"
```

→ `HTTP/1.1 200 OK`, 3.031 bytes gzip, `Last-Modified` del momento, `Expires`
32 minutos después, `properties.meta.updated_at` = `2026-12-22T05:17:12Z`,
88 pasos hasta el 31/12.

- Términos: https://api.met.no/doc/TermsOfService
- Licencia: https://api.met.no/doc/License
- Preguntas frecuentes: https://api.met.no/doc/FAQ
- Producto: https://api.met.no/weatherapi/locationforecast/2.0/documentation
- Ley aplicable: Noruega.

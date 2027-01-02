# `apps/terreno/lib/` — motores de análisis y dominio

Toda la lógica de dominio de Terreno (análisis catastral/territorial de `/mapa`):
motores de cálculo puros, clientes de datos abiertos, interoperabilidad GIS y la
capa de planes/auth. Los componentes y hooks orquestan; **el cómputo vive acá**.

Casi todo es TypeScript puro y testeable de forma aislada. Los índices por
dominio de abajo son para ubicar un motor sin abrir 70 archivos.

## ⚠️ Zona sensible — no romper

Estos archivos gobiernan **quién puede hacer qué y quién paga**. Inspeccionar
libremente; tocar sólo con intención explícita y validación:

| Archivo | Rol |
|---|---|
| `entitlements.ts` | Matriz de permisos por plan (Semilla/Personal/Profesional/Estudio); nombres y precios canónicos viven en `@arteytierra/config/acequia`. |
| `auth/apiGuard.ts` | Guard de las rutas API (verifica sesión + plan). |
| `auth/plan.ts`, `auth/session.ts` | Resolución de plan y sesión del usuario. |
| `suscribir.ts` | Inicia el checkout de suscripción (la app terreno **no** tiene credenciales de pago; delega). |
| `telemetria.ts` | Telemetría de candados (best-effort, client-side). |

## Tipos base y proyecto

| Archivo | Qué es |
|---|---|
| `types.ts` | Tipos núcleo (`Mojon`, etc.). |
| `pines.ts` | Tipo `Pin` y helpers de pines. |
| `irAVer.ts` | Los pines que falta ir a ver después de la lluvia, y cuáles ya están vistos: los que tienen una anotación de la bitácora a 50 m o menos. |
| `informe.ts` | Tipos y helpers del informe de análisis. |
| `proyectos.ts` | Acceso al schema `terreno` en Supabase (cast a `any`, sin tipos generados). |
| `profesional.ts` | Perfil del profesional que firma el informe (white-label). |

## Geometría, dibujo y zonificación

| Archivo | Qué es |
|---|---|
| `geometria.ts` | Cálculos geodésicos del polígono con `@turf/turf` (WGS84). |
| `coordenadas.ts` | Conversión decimal ↔ GMS ↔ UTM. |
| `transformaciones.ts` | Transformaciones geométricas tipo CAD sobre elementos. |
| `dibujos.ts` | Elementos de dibujo libre + helpers (distancias, áreas, snap geométrico). |
| `elementos.ts` | Símbolos vista-planta **a escala** que se estampan con un clic. |
| `bloques.ts` | Biblioteca de bloques: símbolos reutilizables. |
| `capasUsuario.ts` | Capas de usuario para los elementos de dibujo libre. |
| `zonificacion.ts` | Zonas dibujadas con área calculada. |
| `sectores.ts` | Análisis de sectores: influencias externas del predio. |

## Elevación · DEM · topografía

| Archivo | Qué es |
|---|---|
| `elevacion/` | **Subsistema DEM multi-fuente** (ver README propio si existe): router + proveedores (GLO-30 global, SRTM, nacionales), grilla, atribución, tipos. |
| `grillaElevacion.ts` | Grilla densa de elevación desde tiles Terrarium (AWS). |
| `shaders.ts` | Shaders topográficos: elevación + pendiente. |
| `curvasNivel.ts` | Curvas de nivel vectoriales (Marching Squares) sobre `GrillaElevacion`. |
| `topografia.ts` | Elevaciones desde OpenTopoData (SRTM 30m). |
| `geotiffUbicacion.ts` | **Dónde cae cada píxel de un GeoTIFF.** Cada nodo se proyecta de ida y se lee en su lugar: antes se ubicaba por las cuatro esquinas, y en una faja de POSGAR un vuelo de 1 km quedaba corrido hasta 10 m y una hoja de 10 km hasta 106 m. Una proyección que no está en la lista se rechaza, no se adivina. |
| `elevacion/remuestreo.ts` | De píxeles a nodos: bilineal si el archivo es más grueso que la grilla, promedio si es más fino. Pegado a un hueco promedia de a pares opuestos, para no correr la cota hacia el lado que tiene dato. |
| `demImport.ts` | El relieve propio. `abrirDEM` lee sólo lo que cubre el predio, por tandas, y dice cuánto cubre, qué paso le quedó y si hay que recalcular; `paraPredio` rearma la grilla si se cambia de proyecto. No se guarda con el proyecto. |
| `demExport.ts` | Exportar el DEM activo a GeoTIFF y XYZ. Lo que sale vuelve a entrar en el mismo lugar: hay una prueba de ida y vuelta. |
| `geotiffImport.ts` | La ortofoto de fondo, enderezada con la misma cuenta que el relieve. |
| `keyline.ts` | Análisis Keyline (P.A. Yeomans) orientativo desde grilla densa. |
| `keylineGeometria.ts` | Los criterios publicados del patrón Keyline: la banda de deriva del surco, el giro del tractor, el headland, la aptitud de la pendiente y la simplificación de la directriz. |
| `modeloDeclarado.ts` | **Cuanto puede valer cada numero**, y que habria que ir a medir para que valga menos. Implementa JCGM 100:2008 (el GUM): de una cota publicada a incertidumbre tipica (a/√3), de un intervalo al 90 % a incertidumbre tipica (÷1,64), la **ley de propagacion** con las derivadas evaluadas numericamente, el aporte de cada entrada a la varianza, la expansion por k y el redondeo —dos cifras en la incertidumbre y el valor al mismo lugar—. Trae la exactitud vertical **publicada** de los modelos de elevacion, separada en absoluta y punto a punto, porque el sesgo se cancela en una resta y no se cancela en una suma: propagar la absoluta en un desnivel lo duplica, e ignorar que la cota del agua es UNA celda deja la incertidumbre del vaso cinco veces corta. Y el **pedido de relevamiento** sale de la cuenta: cada medicion se vuelve a propagar y se informa cuanto baja el intervalo. Donde el proveedor no publica exactitud punto a punto con su base, no declara nada. |
| `validacionPatron.ts` | El patrón de cultivo **verificado** contra el terreno en vez de afirmado. La dirección del agua se resuelve por las **ocho facetas triangulares** de Tarboton (1997), que no redondea a ocho rumbos como la acumulación D8 de la que salía el «hacia qué lado» —sobre un plano devuelve el rumbo exacto, y ahí D8 se equivoca hasta 22,5°—. El informe es **fila por fila** porque el estándar limita cada surco y no un promedio: un surco entero fuera de grado pesa 1/N del patrón. Encuentra lo que el valor absoluto de la deriva no puede ver —un surco que baja hacia un punto de su propio recorrido tiene toda la deriva en banda y no desagua— y declara el límite del dato: con 2 m de resolución vertical, el piso publicado de 0,2 % necesita un kilómetro de surco para distinguirse de cero, y por debajo de eso acequia no imprime el número. |
| `ladoDeObra.ts` | Las dos decisiones de lado de una represa, con sus criterios publicados: de qué lado del espejo va el muro —por la relación de almacenamiento, m³ de agua por m³ de tierra movida— y de qué lado va el vertedero —por la pendiente del terreno natural y el recorrido de vuelta al cauce—. |
| `cutfill.ts` | Cut & fill de represas/embalses: volumen almacenable + movimiento de tierra. `perfilDeEje` muestrea el terreno bajo el eje del muro y **devuelve siempre `n` valores alineados** con el eje: hasta el 07/10/2026 las muestras sin dato se salteaban y el arreglo salia mas corto, mientras que `dimensionarMuro` lo lee como si cubriera el eje entero a paso regular, asi que un hueco del modelo —lo que hay sobre un espejo de agua, o sea arriba de un sitio de represa— corria las muestras de lugar y estiraba el paso de integracion. Los huecos interiores se interpolan, los extremos se extienden, y el resultado informa cuantos rellenó. |
| `vaso.ts` | El vaso del embalse deducido del muro y del terreno (Priority-Flood): volumen, espejo, cota de derrame y por dónde se derrama. El muro no deja pasar el agua en diagonal, y el volumen termina donde el agua se va, aunque el valle siga. |

## Agua e hidrología

| Archivo | Qué es |
|---|---|
| `aguadas.ts` | **Solo el tipo `ElementoAguada`**: la aguada que el usuario dibujó en el mapa. El motor que tenía —coeficiente anual de 0,25 sin fuente, «1 m de lluvia», «3 m² por m³» y un área de aporte que era la envolvente convexa de los puntos más altos— se borró: su único consumidor, `AguadasPanel`, había dejado de montarse, y cada una de esas cuentas ya existía citada en `cuenca.ts`, `cuencaHidro.ts`, `vaso.ts` y `keyline.ts`. |
| `swales.ts` | Zanjas de infiltración (swales) a nivel, siguiendo la curva. |
| `cortafuegos.ts` | Cortafuegos sobre líneas de cresta (divisorias). |
| `represa.ts` | Simulación mensual de represa/embalse. |
| `represaDiseno.ts` | Criterios publicados del muro de tierra (corona, taludes, revancha, asentamiento, zanja), la profundidad de agua que pide el clima y la evaporación del espejo. |
| `cuenca.ts` | Cuenca de aporte por clic. |
| `cuencaHidro.ts` | Delineación de cuenca sobre DEM propio de hidrología (el motor grande). |
| `escorrentias.ts` | Escorrentías superficiales por algoritmo D8. |
| `recorridoAgua.ts` | Por dónde corre el agua desde un punto hasta el borde del relieve: D8 sobre el terreno, y al llegar a una hoya la cruza por donde desborda y anota su profundidad. Lo usa «Seguir el agua» de la Vista 3D. No da caudal, velocidad ni superficie de aporte. |
| `humedadTopografica.ts` | Dónde se junta la humedad: el índice ln(a/tan β) con el agua repartida entre vecinas (MFD-md). Entrega un orden entre lugares del mismo predio, no un valor; no dibuja si el desnivel no supera el error del relieve. | Beven y Kirkby 1979 · Quinn et al. 1991 · Qin et al. 2007 y 2009 (reparto y plano resueltos) |
| `trazaPendiente.ts` | Una línea a pendiente fija, punto por punto: sobre la circunferencia de un paso, el que tiene la cota de diseño contada desde el arranque. Guarda con qué relieve se trazó, y el GPX (`exportar.ts`) lo dice en el nombre del trazo. De 0 a 15 %. | FAO, «Water harvesting» (Critchley y Siegert 1991), apéndice A.1: cuerda de 8 m y su tabla de caídas |
| `tormentaPredio.ts` | La tormenta de diseño sobre el predio, con y sin obras: cuánta agua se queda. Bloques alternos, CN acumulado (NEH 630, ej. 10-6) y cada obra como un balde que se llena al cruzarla el agua. Lo usa «Tormenta» de la Vista 3D. No da caudal ni hora de llegada, ni cuenta el agua que entra de los vecinos. |
| `llenadoRepresa.ts` | La represa recién hecha, desde vacía: en cuántos meses promedio se llena y hasta dónde llega el agua cada mes. El balance es el de `represa.ts` y el contorno sale de la curva cota–volumen del espejo. Lo usa «Llenar la represa» de la Vista 3D. |
| `captacion.ts` | Captación pluvial + dimensionamiento de tanque. |
| `aguaGanado.ts` | Cuánta agua toma cada categoría de hacienda según la temperatura del mes. Los bovinos salen de la tabla del NASEM; ovinos y porcinos, del extremo alto de un rango; equinos y caprinos conservan el valor declarado, con lo publicado al lado (`PUBLICADO`) sin entrar en la cuenta. |
| `reservaPredio.ts` | **¿Alcanza el agua?** Cruza todo lo que el predio guarda y recibe contra todo lo que gasta. Lo importante es lo que evita: **la autonomía NO es volumen sobre consumo**. La evaporación del espejo y la infiltración del vaso son superficie por lámina y no les importa cuánta agua haya debajo, así que en una represa somera de verano pueden superar el consumo de todo el predio —500 m² de espejo a 9 mm/día son 4,5 m³ diarios— y una división da un número grande del lado peligroso. De ahí sale también que el ORDEN DE USO cambie el resultado con la misma agua: el litro que queda en una represa abierta se evapora en parte y el de una cisterna no, así que gastar primero el espejo rinde más días, y el módulo calcula los dos órdenes en vez de suponer uno. El volumen Útil descuenta la lámina permanente de AH-590, el caudal de una naciente **no cuenta en la crisis si no se midió en la seca**, y el período de diseño sale de la racha seca medida de la serie diaria del propio predio —p50, p90 y máximo, tres decisiones distintas— porque no se leyó ninguna norma que publique cuántos días de reserva debe tener un predio. |
| `hidraulica.ts` | Hidráulica de redes de agua por tubería. |
| `artefactos.ts` | Qué agua pide una instalación, con los **dos** niveles de simultaneidad: cuántos artefactos de una vivienda se abren juntos (Hunter, y K = 1/√(n−1) de contraste) y cuántas viviendas iguales de una red tienen el pico a la misma hora (`simultaneidadConjunto`, con su piso publicado de 0,25). |
| `manguera.ts` | Manguera móvil: el coeficiente medido en manguera, no el del caño de catálogo. |
| `ventosas.ts` | Trampas de aire: dónde va una ventosa sobre el perfil de una cañería. |
| `alcantarilla.ts` | Alcantarilla de un cruce de camino: del caudal de la cuenca al diámetro del caño. |
| `riego.ts` | Riego por sector desde la evapotranspiración. Distingue **tres eficiencias que no son la misma**: la de aplicación, que es del sistema (`SISTEMAS`, cada una con el rango publicado y su fuente); la de conducción, que es del canal (`eficienciaConduccion`, tabla 7 del anexo I del Training Manual n.º 4 de la FAO); y el producto de las dos. Los números del sector son los de la cabecera; lo que hay que sacar de la fuente sale aparte y sólo si se dijo cómo llega el agua. |
| `erosion.ts` | Riesgo de erosión hídrica (pendiente + cobertura). |

## Clima · solar · sombras

| Archivo | Qué es |
|---|---|
| `clima.ts` | Clima histórico vía NASA POWER (climatología 1981–2023). |
| `climaExtremos.ts` | Extremos y clima de riesgo sobre la serie diaria. |
| `calendario.ts` | Calendario agroclimático: ventanas de siembra, GDD, balance por cultivo. |
| `sinCultivos.ts` | **Por qué 29 ecorregiones no llevan lista de cultivos**, con el motivo tipado. Cierra un hueco que imprimía dos afirmaciones falsas: hasta el 22/11/2026 toda ficha sin `cultivos` recibía el aviso de que «todavía» faltaba curar, y el balance hídrico del calendario le ofrecía los diez genéricos del Cono Sur —soja, girasol, olivo— **sin ningún cartel**. En un manglar, en el Rub al-Jali o en el desierto polar de Ellesmere la app calculaba cuánta agua le falta al olivo en la planicie de marea. Lo evitable del error es que la ficha ya lo sabía: veintidós de esas veintinueve declaran −30 a −40 en huerta y +30 en reserva, o sea que la aptitud decía «acá no se produce» mientras el calendario ofrecía tomate. El motivo **no se deduce** de la aptitud —el Decán sur tiene −10 y agricultura plena— y la lista genérica **no se saca**, porque el borde de un polígono de RESOLVE no es el borde de un sistema productivo: lo que cambia es que ahora dice de dónde salió, y el detalle nombra la excepción donde la ficha la tiene documentada (los oasis de Siwa, la pradera de ceniza de las Aleutianas). Es además el inventario del pendiente: las tres entradas `sin_curar` son lo que falta. |
| `solar.ts` | Trayectoria del sol, radiación, horas de luz. La inclinación de panel sale de `alero.ts` desde el 05/10/2026: el `|lat| + 12` que había era una regla sin fuente que optimiza el invierno. |
| `arco_solar.ts` | Trayectoria del sol proyectada sobre el mapa. |
| `insolacion.ts` | Horas de sol acumuladas por punto en un día. |
| `sombras.ts` | Sombras del relieve por fecha/hora. |
| `objetosSombra.ts` | Objetos con altura propia que proyectan sombra. |
| `viewshed.ts` | Visibilidad / viewshed desde un punto de observación. |

## Suelo · cobertura · ecología

| Archivo | Qué es |
|---|---|
| `suelos.ts` | Análisis de suelo vía SoilGrids (ISRIC). |
| `textura.ts` | Las doce clases del triángulo textural USDA, del Soil Survey Manual 2017 (cap. 3, p. 124). **Único clasificador**: lo usan `suelos.ts` y `emplazamiento.ts`, y `usle.ts` indexa la erodabilidad por su nombre. |
| `aptitud.ts` | Aptitud de uso del suelo por celda de la grilla. La exposición al sol sale de `emplazamiento.ts` desde el 05/10/2026: antes premiaba la ladera que baja al norte en todo el planeta, que en el hemisferio norte es la sombría. |
| `cobertura.ts` | Cobertura del suelo — ESA WorldCover 10 m. |
| `carbono.ts` | Estimador orientativo de carbono (stock + potencial). |
| `contexto.ts` | Contexto ecológico y cultural del predio. |
| `entorno.ts` | Contexto vivo (datos abiertos: GBIF, OSM/Nominatim, Overpass). |
| `sugerencias.ts` | Sugerencias de ubicación por principios de permacultura. Mismo arreglo de hemisferio que `aptitud.ts`. |

## Lo que pasa en el predio: campo, pronóstico y satélite

Las etapas 2, 3, 5 y 6 del plan de seis. Lo que las une es la pantalla `/bitacora`:
el pronóstico avisa, la persona va a ver, el satélite dice qué cambió y el
indicador junta las tres cosas.

| Archivo | Qué es |
|---|---|
| `bitacora.ts` | El vocabulario y las reglas de una entrada de campo. **Lo medido en el campo no se mezcla con lo calculado**: no se restan, no se promedian y no se completan entre sí. |
| `bitacoraCliente.ts`, `bitacoraServidor.ts` | El acceso a `terreno.bitacora` desde el navegador (con la sesión) y desde el servidor. |
| `bitacoraEnMapa.ts` | Lo anotado, sobre el mapa: qué entradas comparten marcador y con qué dibujo. Es para mirar; se carga en `/bitacora`. |
| `pronostico.ts` | Lo que viene, de MET Norway, comparado con la tormenta de 24 h del propio punto. |
| `pronosticoServidor.ts` | El único lugar que le pega a MET Norway: identificación, redondeo y caché, como piden sus términos. |
| `avisosCorreo.ts` | Qué lluvia amerita un correo y cuándo ya se avisó. Decide con las dos lluvias guardadas en `terreno.avisos_correo`, para no pedir la serie de 35 años todos los días. El correo lo manda `apps/web`, que pregunta por `/api/avisos-correo` con una firma. |
| `avisosCorreoCliente.ts` | Prender y apagar esos avisos desde `/bitacora`, con la sesión. |
| `satelite.ts` | El espejo de agua por fecha (Sentinel-2, NDWI de McFeeters). Una fecha nublada se declara tapada y no cuenta como cero. |
| `vegetacion.ts` | El vigor y la humedad de la vegetación por fecha (NDVI y NDMI). **Nunca un índice solo**: siempre contra los mismos meses de otros años y con la lluvia al lado, porque un índice mal calibrado sale igual de prolijo que uno bueno. |
| `tendencia.ts` | Si una serie anual cambió: Mann-Kendall (exacto con diez años o menos), Theil-Sen y RESTREND. Cuando la lluvia cambió para el mismo lado dice `confundida` y no atribuye. |
| `sateliteServidor.ts` | Lo común de las dos rutas del satélite: la credencial, el predio y el pedido. La cuota es una para toda la app. |
| `graficoIndice.ts` | El gráfico de un índice sin dibujar: eje, tramos y rótulos. El eje tiene un alto mínimo para que dos centésimas no se vean como un derrumbe. |
| `regeneracion.ts` | El indicador de regeneración hídrica: cobertura, agua que entra al suelo, agua guardada y carbono. **No da una nota**: si una parte empeora, el conjunto empeora («One Out, All Out», ODS 15.3.1). Se califican sólo las dos que se pueden volver a medir. |
| `regeneracionProyecto.ts` | Los números que ese indicador toma del proyecto guardado. Corre en el servidor (`/api/regeneracion`) para no bajar todos los metadatos al teléfono. |
| `climaProyecto.ts` | El clima de un proyecto con la lluvia ya calibrada. Lo usan el informe y el indicador; si uno leyera la cruda, los dos darían números distintos del mismo predio. |
| `coordenadaDecimal.ts` | Leer una coordenada escrita a mano, o una línea pegada. Un campo vacío no es 0°, 0°, y «-31,42 -64,18» no es latitud -31, longitud 42. |

## Producción agropecuaria y diseño del predio

| Archivo | Qué es |
|---|---|
| `planilla.ts` | **La planilla de replanteo**: el papel que va al lado del plano y se llena con un nivel. Replantear es pasar el plano al suelo, y para eso hacen falta cuatro numeros publicados que la app no tenia: la estaca cada 100 pies o menos (30,48 m), la progresiva escrita en estaciones de 100 m —del ejemplo resuelto del EFH: 3+05 mas 94,24 m da 3+99,24—, el mojon de referencia cada 150 m o menos, y la precision de anotacion: 0,1 pie para movimiento de suelo, 0,01 pie para una rasante de estructura. Con eso se puede comparar lo que la norma pide con lo que el dato trae, y el DEM global sale **40 veces mas grueso**, asi que la planilla imprime la geometria y deja la cota para el campo. La columna que se usa es la **altura sobre el mojon**, que es una resta y por lo tanto no arrastra el sesgo del modelo (ver `modeloDeclarado.ts`); de ahi sale la varilla de rasante sin necesidad de ningun datum. El umbral de «quiebre significativo» no esta publicado y se deriva de la precision de anotacion. **Y hay una planilla por obra**, porque lo que cambia entre una y otra es la rasante: `planillaDeMuro` replantea la corona **construida** —con el sobrealto por asentamiento, que es el primer renglon de lo que TR-62 entrega al dueno— y mete el eje del vertedero como renglon propio (CPS 378); `planillaDeSwale` replantea el fondo a nivel, donde el mojon se cancela del todo y la zanja se replantea sin ningun datum; `planillaDeDirectriz` no lleva rasante y no le falta nada, porque el surco sigue el terreno con la deriva del metodo. Trae ademas `corrimientoDeTraza`: el error de un swale **no es vertical**, es horizontal —la curva de nivel esta dibujada en otro lugar— y vale `u / pendiente`, que con el DEM global y una ladera del 5 % son **24 m**. En terreno plano devuelve `null`, porque ahi una curva de nivel no tiene posicion definida. |
| `materiales.ts` | **La lista de materiales**, que no es el presupuesto: CPS 378 la pide como «Quantities – bill of materials» y AH-590 dice que lleva «quantity **and kind**» mas la calidad del material. De ahi las tres columnas que faltaban: la **base de medicion** —AH-590: «define the method of measurement and the unit of payment»—, la **calidad requerida** publicada, y el estado por renglon. Corrige dos numeros: el movimiento de suelo de la represa tomaba su cantidad de la **capacidad embalsada**, que es el agua, y los postes iban «cada 8 m» para todo el planeta cuando la separacion maxima esta publicada por especie y por tipo de cierre (6,10 m en pua para bovinos, 4,57 en caprinos, 30,48 en un electrico liso) y los conjuntos de esquina no existian. Y los tres volumenes de tierra son tres: compactado en obra, banco excavado, y **disponible en el prestamo**, que AH-590 fija en un minimo de 1,5 veces el compactado con su ejemplo resuelto (8.099 → 12.148 yd³). El 1,5 no es un factor de contraccion. |
| `etapas.ts` | **El master plan por etapas**: `masterplan.ts` contesta donde, esto contesta cuando. El orden sale de la escala de permanencia mas las precedencias publicadas, cada una con su fuente —el replanteo antes de la maquina, el destape acopiado y devuelto, la cama de siembra «as soon after construction as practicable»—. Y los meses salen del balance hidrico con **una asimetria que no se ve venir**: la especificacion de terraplen contesta «mojar por aspersion» al suelo seco y «esperar» al mojado, asi que un mes con excedente queda **bloqueado** y un mes por debajo del agua facilmente aprovechable solo **pide agua**. Ademas, tres fuentes distintas dicen que una obra de tierra no termina cuando se termina de mover la tierra, de donde sale la **ventana compuesta**: hace falta un mes bueno para compactar **y** que la cobertura prenda enseguida, que es un subconjunto y a veces esta vacio. |
| `masterplan.ts` | Master Plan: programa declarado del predio → zonas + relaciones + optimización (el motor grande de esta familia). Su tabla de puntaje **no descarta nada**: las prohibiciones viven en `emplazamiento.ts`. |
| `zonificacionGuiada.ts` | Lo que el terreno le dice a las zonas dibujadas. Empieza por corregir un número: `calcularResumenZonificacion` **suma** las áreas, así que dos zonas que se pisan cuentan dos veces y los porcentajes salen de un total que no existe; acá van la **suma**, la **unión** y el **recorte al predio** juntas. Después, las zonas 0 a 5 de la permacultura están definidas por **frecuencia de visita y no por distancia**, así que el número de zona declara un presupuesto de viajes por año: una zona 1 a 150 m camina más que una zona 3 a 500 m, y el factor entre la zona 1 y la 4 a igual distancia va de 61 a 365 veces. Con la función de Tobler, cuyo máximo está en una **bajada del 5 %** y no en el llano, así que **la ida y vuelta no es el doble de la ida**. Y la USLE aplicada a cada zona destapa que **λ es la dimensión de la zona medida pendiente abajo**: la misma hectárea girada 90° cambia su pérdida de suelo por la raíz de la relación de lados. No inventa pendientes máximas por categoría: las que no tienen cifra publicada lo dicen. |
| `emplazamiento.ts` | Dónde **no** puede ir una construcción, y qué cuesta ponerla donde se la quiere poner. Las exclusiones —retiro de curso de agua, cauce, posición cóncava, sin camino posible— son reglas de sí o no y no penalizaciones de puntaje, que es la estructura que a `masterplan.ts` le faltaba. Y para lo que sí es cuestión de grado, da la magnitud física en vez de un puntaje: corte, volumen de tierra, cuánto más grande que el edificio es el movimiento de suelo, largo de camino, y la superficie de terreno que el desagüe de la casa necesita (que en el peor suelo pasa los 800 m² que el master plan reserva para la casa entera). Corre sobre la **grilla densa**: con las celdas de 63 m del shader no se puede aplicar un retiro de 10,7 m. |
| `produccion.ts` | Sistemas productivos agropecuarios. |
| `manejos.ts` | El menú de manejos de pastoreo: parcelas, ocupación, descanso, forma y el fusible del año seco. |
| `pastoreo.ts` | Balance forrajero de un manejo elegido y lo que cuesta armarlo. |
| `forrajeMedido.ts` | **Lo que está medido** de producción forrajera natural, bioma por bioma. Desde el 22/11/2026 es lo que **decide** la carga: `calcularReceptividad` recibe la cifra de forraje por parámetro con su origen declarado y los paneles le pasan la banda medida de la cobertura del predio (piso de la banda), así que la escalera de cinco escalones por lluvia anual de `prodForrajera` quedó como último recurso declarado y no como respuesta. Las mediciones demuestran que la escalera se equivoca **en las dos direcciones** —hasta 11× alta en el altiplano y 2,3× baja en Dakota—, así que el problema no es calibrarla sino que mira una sola variable. Trae además el despeje de `Yp` que cierra el modelo de Wight y Hanks: la columna `High` de las fichas ecológicas del NRCS **no es `Yp`** —lee 1,6 a 2,0 veces alto porque responde otra pregunta— y lo que sí funciona es `Yp = Y·Tp/T` de la propia Tabla 1, que reproduce el valor publicado a **0,02 %** y no arrastra la sequía de la temporada medida. |
| `forrajeBalance.ts` | El balance hídrico **diario** de Wight y Hanks (1981) y la fracción que devuelve: `T/Tp`, un índice de suficiencia hídrica del forraje. **No devuelve kg/ha a propósito**, porque el kilo necesita un `Yp` que este modelo no da. El `b` del dosel era una **figura** del artículo y se despejó de la Tabla 1 (`Tp/(Kc·Eo)` de los doce años: 0,435 ± 0,014). Las degradaciones están nombradas una por una **con su dirección**, y hasta el 10/11/2026 todas empujaban el índice para arriba, o sea hacia la respuesta optimista, que para dimensionar una carga animal es la cara. Tres de ellas ya están pagadas: el **factor de actividad radicular** (`actividadRadicular.ts`), el **agua con la que arranca la temporada** (`aguaDelPerfil.ts`) y el **escurrimiento** (`escurrimientoForraje.ts`), que es el primero que empuja para el otro lado. Queda el agua bajo el límite inferior de la capa superficial. |
| `forrajeCorte.ts` | La **compuerta** entre el corte de pasto del usuario y ese modelo. Lo que `Yp` necesita es una magnitud estrecha —materia en pie herbácea, a nivel del suelo, una sola vez, en madurez de las gramíneas, seca en estufa— y cualquier otra cosecha devuelve un `Yp` equivocado **por un factor**: un corte de una temporada de varios es un tercio de la temporada, la suma de todos es 1,33 a 1,42 veces el pico, y cortar sólo las forrajeras deja afuera un 36 %. Las tres están medidas. No convierte nada: rechaza y dice qué medir. Y trae tres hallazgos propios —que la sustitución de `Eo` por la ETo de FAO-56 **no se cancela** donde el agua limita, que es por lo que esa sustitución ya no es el camino principal sino el respaldo de `eoJensenHaise.ts`; que el agua inicial del perfil **no se puede simular** en una temporada seca —desde el 10/11/2026 tampoco hace falta: si la serie trae humedad de suelo, `ypDelCorte` la recibe en `agua_inicial_por_capa_mm` y la banda se cierra en un punto, ver `aguaDelPerfil.ts`—, y que la serie **dekadal no alcanza** porque la ecuación 6 cuenta días desde que la superficie se mojó—. |
| `eoJensenHaise.ts` | La **`Eo` que pide el modelo de forraje**, calculada como la calcularon sus autores: Jensen-Haise modificada, con `CT` y `Tx` de la altitud y de la aridez del sitio (Jensen y Haise 1963; Jensen 1966 y Jensen et al. 1970; formulación del USBR AgriMet, con el FORTRAN en los apéndices, igual a la del WWRC 87-06). Existe porque `b = 0,435` se despejó con la `Eo` **del trabajo**, así que aplicarlo con la ETo de referencia de FAO-56 rompe la derivación: medido, la ETo **infla la `Tp` publicada un 16,5 % y hasta un 35,6 %**, y esta `Eo` la reproduce con **+1,3 %**. El arreglo no es un factor de conversión —un cociente de un sitio no viaja— sino el método. Caso resuelto doble: las 51 estaciones de `CLIMAT.DAT` con coeficientes publicados, de las que **49 cierran** y una de las dos que no es un dígito perdido en la tabla de origen, y dos temporadas de la Tabla 1 de Wight y Hanks. |
| `actividadRadicular.ts` | El **factor de actividad radicular por temperatura de suelo**, que es la pieza del modelo de Wight y Hanks que faltaba y la tercera degradación declarada del balance. La Figura 1 del trabajo **trae su ecuación impresa adentro del recuadro** —`Y = 0,0408·e^(0,19·T)`, fracción, saturada en 1 a 16,84 °C— así que la curva no hubo que inventarla ni buscar la fuente de origen, que es literatura gris canadiense de 1974 sin digitalizar. Caso resuelto doble: la **curva dibujada**, digitalizada píxel por píxel de la página escaneada, cae a 0,59 puntos porcentuales de la ecuación impresa en 1.092 columnas; y la **Figura 3** —la actividad estacional publicada para Swift Current— contra lo que da el camino de acequia en ese mismo píxel, que lee **+4,2 puntos y 7 a 13 días adelantada**. La temperatura sale de **ERA5-Land, capa de 28 a 100 cm**, que contiene a las dos capas del modelo que llevan factor y por lo tanto les da la misma: la figura publicada dice que la de 60-90 debería ser 0,57 a 0,81 de la de 30-60 en primavera. El sesgo del dato se midió contra MERRA-2 (NASA POWER, TSOIL3): +0,34 °C adentro de la ventana. |
| `aguaDelPerfil.ts` | **Con cuánta agua arranca la temporada**, que es la entrada que más mueve el modelo de Wight y Hanks y la que ellos medían con sonda de neutrones. Sale de la **humedad de suelo de ERA5-Land** —tres capas, m³/m³, diarias desde 1940, en el mismo pedido que ya trae la lluvia— convertida a **fracción de agua útil** con la Tabla 8.9 del IFS Documentation CY45R1, que publica el punto de marchitez y la capacidad de campo de las seis clases de textura de H-TESSEL. La clase del píxel no viaja por Open-Meteo —ni está en el catálogo de ERA5-Land, dice el ECMWF— y se **identifica de la propia serie**: el contenido volumétrico no puede pasar la saturación de su clase, y en décadas la roza. Esa huella se reescribió el **11/11/2026** porque tenía tres fallas: decía «la roza» y no lo verificaba —un píxel de arena del Kalahari con máximo 0,360 salía `gruesa` con el techo 43 milésimas arriba, y errar ahí cuesta 0,556 de fracción de agua útil—; medía el margen entre *diferencias* de distancia, cosa que no puede separar dos clases más juntas que el margen, así que **`media-fina` era inalcanzable** y `media` salía sólo en una ventana de 8,5 milésimas; y por eso en Sidney —el sitio de calibración— la textura devolvía `null` y el camino quedaba apagado. Ahora el techo descarta, gana el techo más bajo, **tiene que rozarlo** (20 milésimas, cinco veces el ruido de ±4 que mete el huso horario sobre una media diaria) y la duda que no se puede resolver se **declara** en `en_duda` en vez de anular: el único par que el techo no separa —`media` y `media-fina`, a nueve milésimas— cuesta 0,144, contra 0,308 del par que le sigue, y aguas abajo mueve los kilos de la cola seca un 2 % contra el 33 % que cuesta caerse a la cadena. Ver `_research/FORRAJE_TEXTURA.md`. Caso resuelto: la **Figura 5** del trabajo publica el agua medida con sonda por capa de 30 cm en cuatro temporadas de Sidney, y las 158 mediciones digitalizadas dan **sesgo +0,046 de agua útil** (lee húmedo, el doble en la superficie) y **9,65 mm sobre 150** en el día del rebrote, contra **+43,1 mm** del invierno simulado que esto reemplaza. Control independiente que **no confirma** y está declarado: MERRA-2 correlaciona r = 0,70 y de los seis arranques más secos de 44 años no comparte ninguno. |
| `escurrimientoForraje.ts` | **Cuánta lluvia no entra al perfil**, que el trabajo de 1981 asumió en cero —corrió en una planicie glaciada arenosa— y acequia heredó en cualquier pendiente y cualquier suelo. No hubo que inventar nada: **el propio Wight** publicó en 1987 `ERHYM-II` (USDA-ARS ARS-59), que es este mismo balance con escurrimiento diario por **curva número modificada**, y las ecuaciones están publicadas textualmente en la evaluación independiente del modelo (Weltz y Blackburn 1993). La clave es que la **retención potencial se liga al agua del perfil** —`S = Smx·(UL−Sm)/UL`— en vez de ser una constante de tormenta de diseño, que es lo que también hace SWAT por defecto. Caso resuelto: los ejemplos 10-1 y 10-2 del NEH-630, que publican `Q` para las tres condiciones antecedentes de la misma lluvia. Rango de validez declarado con las palabras del manual: usar la curva número como función de pérdida en simulación continua **no está dentro del uso previsto**, y la única evaluación independiente midió **dos a tres veces de más** en pastizal semiárido —ocho a doce con el CN de tabla sin calibrar—. Así que es una **cota superior** del escurrimiento, y el índice una cota inferior: es la primera degradación del bloque que mueve el índice **para abajo** y el `Yp` para arriba. **El CN no tiene término de pendiente** (las tablas suponen 5 %) y eso queda declarado, no resuelto. En Sidney, que es plano y arenoso, **no mueve la cola seca**: el `p10` sale 0,452 con los cuatro grupos hidrológicos y sin escurrir. |
| `forrajeAnios.ts` | El índice **año por año**, que es lo que convierte el `Yp` en el forraje de una temporada concreta por la ecuación 1. Dos caminos, y cuál corre **lo decide el dato**: si la serie trae la humedad de suelo, cada temporada arranca con el agua medida (`aguaDelPerfil.ts`) y **no se corre ningún invierno**, que es lo que hacía el trabajo original; si no la trae, corre la **cadena continua** sobre décadas —`b = 0` fuera de la temporada— y cuántas temporadas tarda en olvidarse el arranque se mide por corrida. Las nueve mediciones de Sidney se rehicieron tres veces: con la `Eo` del modelo (`eoJensenHaise.ts`), que hizo **desaparecer la tendencia por década** que parecía una señal climática; con el factor de actividad radicular (`actividadRadicular.ts`), que **destapó el techo del índice** —de 10 de 12 temporadas saturadas a 4—; y con el agua inicial medida, que **partió el error al medio**: contra los doce índices publicados el sesgo baja de +0,132 a **+0,061**, la correlación sube a **0,86** y de las tres temporadas que quedaban lejos se acomodan dos. De arriba se cayeron dos degradaciones declaradas: el **invierno** —el `p10` se movía 3,3 veces según cómo se tratara la demanda de fuera de temporada y ahora se mueve 1,2— y la **nieve**, que pasa a mover 0,00 %. Lo que queda es 1971, el escurrimiento nulo y el agua bajo el límite inferior. Las actas están en `_research/FORRAJE_INDICE_ANUAL.md`, `_research/FORRAJE_EO_JENSEN_HAISE.md`, `_research/FORRAJE_ACTIVIDAD_RADICULAR.md` y `_research/FORRAJE_AGUA_INICIAL.md`. |
| `miamiModel.ts` | El Miami Model de Lieth, que entró **de contraste** y en una sola dirección: lee 1,75× bajo contra lo medido y discrepa 75 % en el reparto arriba/abajo. |
| `electrificador.ts` | El equipo del alambrado eléctrico, la puesta a tierra y la resistencia del alambre. |
| `potreros.ts` | Subdivisión geométrica de potreros. |
| `silvopastura.ts` | Líneas de árboles/forraje leñoso a nivel. |
| `sombraGanado.ts` | Cuánta sombra pide el rodeo (tres tablas publicadas que **no coinciden**, con el óptimo al lado), en qué meses la pide (índice temperatura-humedad con la humedad de la hora de calor, no la media del día), con qué se hace y dónde va. |
| `alero.ts` | El control solar de una abertura: cuánto alero pide **cada rumbo de pared** (el peor pide el doble que el que mira al ecuador), en qué meses hay que dar sombra según la serie del predio y no según el solsticio, qué hace el alero ya construido, y el límite duro del alero fijo —**da la misma sombra en dos fechas espejadas respecto del solsticio, y el clima no es simétrico**—. Reproduce las seis tablas publicadas de UN-Habitat, y de paso corrige la inclinación de panel de `solar.ts`. |
| `bioconstruccion.ts` | Qué técnica de tierra o de paja admite el clima del predio, y con qué condición. **Ninguno de los códigos que regulan estas técnicas condiciona nada a una clase de Köppen**: condicionan a la categoría de diseño sísmico, a la zona climática del IECC, a los ciclos de hielo-deshielo, a la zona inundable y a la exposición a la lluvia batiente. acequia puede calcular tres de las cinco y nombra las otras dos en vez de rellenarlas. De paso queda demostrado con aritmética que la línea de aridez del código y la de Köppen **son la misma con lluvia repartida y se separan exactamente 140 mm cuando es estacional**, con el signo dado por la estación en que llueve. |
| `balanceHidrico.ts` | El balance hídrico del suelo mes a mes —excedente, déficit y evapotranspiración real, que **no** son `lluvia − ETP`—, con las **dos reglas publicadas** de agotamiento del suelo (difieren por un factor 5 en suelo profundo), el período de crecimiento con los dos criterios de FAO, y la variabilidad entre años: **el balance del año promedio no es el promedio de los balances** y esconde el déficit y el excedente a la vez. El panel de Clima llama a cada motor por separado porque deja cambiar el suelo; el informe y el asistente usan `balanceDelPredio`, que corre los mismos sobre la serie ya guardada con los extremos y devuelve `null` si le falta un dato. |
| `viento.ts` | De dónde sopla, con qué estadística y con cuánta confianza. Una dirección se promedia por **vectores** y no sumando grados —el promedio aritmético de 350° y 10° es 180°, el norte al revés— y el viento a frenar es el **predominante del trimestre más frío**, medido, y no el lado del polo: el default por hemisferio que había en `cortinas.ts` erraba 51° en Chiapas, 136° en Córdoba y 136° en Ámsterdam, cada uno contra su propia serie de POWER. Publica la **concentración** de la rosa, que es lo único que avisa cuando una sola flecha no describe el año. |
| `cortinas.ts` | Cortinas rompevientos como franja multiestrato. La dirección la decide `viento.ts` y **es obligatoria**: sin viento medido y sin un rumbo elegido por quien conoce el predio, no se dibuja nada. Avisa cuando la cortina mide menos de **diez veces su altura**, que es cuando el aire da la vuelta por las puntas y las hectáreas resguardadas quedan sobreestimadas. Los estratos son alturas y funciones, **no especies**: las nativas las pone la ficha del ecosistema del predio, y la lista del espinal argentino que salía para cualquier predio del mundo se borró. |
| `caminos.ts` | Trazado de caminos con perfil de elevación. |
| `economia.ts` | Presupuesto de obras + análisis económico simple. Un precio sale de una fuente publicada o de la persona: son **tres** los que tienen fuente (`PRECIOS_DE_REFERENCIA`, trazados en `_research/PRECIOS_PRESUPUESTO.md`) y el resto sale vacío, con el total anunciado como **parcial** y el retorno como un mínimo. Cada importe recuerda en qué moneda se cargó: cambiar la moneda convierte, no cambia el signo. No cobra la capacidad embalsada como movimiento de suelo, ni los postes aparte del metro de alambrado que ya los incluye. |
| `packages/i18n/src/numeroEscrito.ts` | Leer un número escrito a mano. `parseFloat` lee «17.046» como diecisiete: mil veces menos, sin avisar. Un `<input type="number">` hace lo mismo, así que los campos de número van con `components/EntradaNumero.tsx`. Está en el paquete porque lo usa también el sitio. |

## Import · export · interoperabilidad

| Archivo | Qué es |
|---|---|
| `importar.ts` | Importar coordenadas desde KML/KMZ/CSV. |
| `exportar.ts` | Exportar a GeoJSON/KML/GPX, y la planilla de replanteo a CSV (`exportarPlanillaCSV`): el armado del texto es puro y vive en `planilla.ts`, aca queda solo la descarga. |
| `dxf.ts` | Interop DXF (AutoCAD): writer + parser propios, sin deps. |
| `capturaMapa.ts` | Compositor de mapa estático para el informe. |
| `wayback.ts` | Imagen histórica — ESRI World Imagery Wayback. |
| `vectores3d.ts` | Vectores para la Vista 3D. |

## Persistencia · estado · infraestructura

| Archivo | Qué es |
|---|---|
| `db/` | Clientes Supabase por contexto: `browser.ts`, `server.ts`, `admin.ts`, `cache.ts`. |
| `autosave.ts` | Autoguardado local (localStorage `terreno_autosave_v1`). |
| `useHistory.ts` | Hook genérico undo/redo (vive en lib, no en `hooks/`). |

## Convenciones

- Preferir **funciones puras**: entrada → salida, sin efectos, fáciles de testear.
- Los clientes de datos abiertos (NASA POWER, SoilGrids, OpenTopoData, GBIF,
  WorldCover, Wayback) son de **solo lectura** y deben degradar con gracia si la
  fuente falla.
- Para el subsistema DEM ver `lib/elevacion/` (router multi-proveedor).
- Antes de tocar la zona sensible (entitlements/auth/pagos), inspeccionar sin
  romper el sistema de planes y validar el cambio explícitamente.
